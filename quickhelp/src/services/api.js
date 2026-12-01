/**
 * Data access layer — the ONLY place that talks to the backend (Supabase).
 *
 * UI components call these functions and receive plain objects in the
 * "UI shape" documented in data/freeItems.js and data/services.js.
 *
 * Sample data: until the first real listings exist (or if the backend env
 * vars are missing), the site shows the sample listings from /data, marked
 * with `isSample: true` so they can't be requested.
 *
 * Not implemented yet: messaging, notifications, real distance (needs geolocation).
 */
import { supabase } from '../lib/supabase'
import { freeItems as sampleItems } from '../data/freeItems'
import { serviceCategories, helpers as sampleHelpers } from '../data/services'

const norm = (s = '') => s.toLowerCase().trim()
const markSample = (list) => list.map((x) => ({ ...x, isSample: true }))

/** Turns a Supabase error into a sentence a person can act on. */
function friendlyError(error) {
  const msg = error?.message ?? 'Something went wrong.'
  if (error?.code === '23505') return 'You already sent this request.'
  if (/Invalid login credentials/i.test(msg)) return 'That email and password don’t match. Check them and try again.'
  if (/Email not confirmed/i.test(msg)) return 'Please confirm your email first. Check your inbox for the link we sent.'
  if (/already registered/i.test(msg)) return 'An account with this email already exists. Try signing in instead.'
  if (/rate limit/i.test(msg)) return 'Too many attempts. Wait a minute and try again.'
  if (/row-level security/i.test(msg)) return 'You don’t have permission to do that.'
  return msg
}
function fail(error) {
  throw new Error(friendlyError(error))
}

/* ------------------------------------------------------------------ */
/* Auth                                                                */
/* ------------------------------------------------------------------ */

export async function signUp({ name, email, password, city }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name, city }, emailRedirectTo: window.location.origin },
  })
  if (error) fail(error)
  // When email confirmation is on, there is no session until the user clicks the link.
  return { needsConfirmation: !data.session, user: data.user }
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) fail(error)
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) fail(error)
}

export async function getProfile(userId) {
  const { data, error } = await supabase.from('profiles').select('id, display_name, city, avatar_url').eq('id', userId).maybeSingle()
  if (error) fail(error)
  return data
}

/* ------------------------------------------------------------------ */
/* Free items                                                          */
/* ------------------------------------------------------------------ */

const photoUrl = (path) => (path ? supabase.storage.from('item-photos').getPublicUrl(path).data.publicUrl : null)

const toItem = (row) => ({
  id: row.id,
  ownerId: row.owner_id,
  title: row.title,
  description: row.description ?? '',
  category: row.category,
  image: photoUrl(row.image_path),
  location: { neighborhood: row.neighborhood, city: row.city, state: row.state },
  distanceMi: null, // TODO: compute from user location once items store coordinates
  postedAt: row.created_at,
  status: row.status,
  postedBy: { name: row.owner?.display_name ?? 'Neighbor', rating: null },
})

function filterSamples(list, { category, query }) {
  const q = norm(query)
  return list
    .filter((i) => category === 'all' || i.category === category)
    .filter((i) => !q || norm(`${i.title} ${i.description} ${i.category} ${i.location.city}`).includes(q))
}

/** Returns { items, isSample }. */
export async function getFreeItems({ category = 'all', query = '' } = {}) {
  if (!supabase) return { items: markSample(filterSamples(sampleItems, { category, query })), isSample: true }

  const { count, error: countError } = await supabase.from('free_items').select('id', { count: 'exact', head: true })
  if (countError) fail(countError)
  if (!count) return { items: markSample(filterSamples(sampleItems, { category, query })), isSample: true }

  let req = supabase
    .from('free_items')
    .select('*, owner:profiles(display_name)')
    .order('created_at', { ascending: false })
    .limit(60)
  if (category !== 'all') req = req.eq('category', category)
  const q = query.trim().replace(/[%,()]/g, ' ')
  if (q) req = req.or(`title.ilike.%${q}%,description.ilike.%${q}%,city.ilike.%${q}%`)
  const { data, error } = await req
  if (error) fail(error)
  return { items: data.map(toItem), isSample: false }
}

export async function createFreeItem({ title, description, category, city, neighborhood, photo }) {
  const { data: auth } = await supabase.auth.getUser()
  const uid = auth.user?.id
  if (!uid) throw new Error('Sign in to post an item.')

  let image_path = null
  if (photo && photo.size > 0) {
    if (photo.size > 5 * 1024 * 1024) throw new Error('That photo is larger than 5 MB. Choose a smaller one.')
    const ext = (photo.name.split('.').pop() || 'jpg').toLowerCase()
    image_path = `${uid}/${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage.from('item-photos').upload(image_path, photo, { contentType: photo.type })
    if (error) fail(error)
  }

  const { data, error } = await supabase
    .from('free_items')
    .insert({ title, description, category, city, neighborhood: neighborhood || null, image_path })
    .select('*, owner:profiles(display_name)')
    .single()
  if (error) fail(error)
  return toItem(data)
}

export async function requestItem(itemId, message = '') {
  const { error } = await supabase.from('item_requests').insert({ item_id: itemId, message: message || null })
  if (error) fail(error)
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

/** Returns { categories, isSample }. Categories are fixed; counts come from real offers. */
export async function getServiceCategories() {
  if (!supabase) return { categories: serviceCategories, isSample: true }
  const { data, error } = await supabase.from('service_offers').select('category').eq('is_active', true)
  if (error) fail(error)
  if (!data.length) return { categories: serviceCategories, isSample: true }
  const counts = data.reduce((acc, r) => ({ ...acc, [r.category]: (acc[r.category] ?? 0) + 1 }), {})
  return {
    categories: serviceCategories.map((c) => ({ ...c, helpersNearby: counts[c.id] ?? 0, avgResponseMin: null })),
    isSample: false,
  }
}

const toHelper = (row) => ({
  id: row.id,
  ownerId: row.owner_id,
  name: row.owner?.display_name ?? 'Neighbor',
  categoryId: row.category,
  title: row.title,
  about: row.description || row.title,
  city: row.city,
  rating: null,
  verified: false,
})

/** Real offers for a category, or sample helpers while there are none at all. */
export async function getHelpersByCategory(categoryId, { sample = false } = {}) {
  if (!supabase || sample) return markSample(sampleHelpers.filter((h) => h.categoryId === categoryId))
  const { data, error } = await supabase
    .from('service_offers')
    .select('*, owner:profiles(display_name)')
    .eq('category', categoryId)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
  if (error) fail(error)
  return data.map(toHelper)
}

export async function createServiceOffer({ title, description, category, city }) {
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) throw new Error('Sign in to offer a service.')
  const { error } = await supabase.from('service_offers').insert({ title, description, category, city })
  if (error) fail(error)
}

export async function requestHelp(offerId, message = '') {
  const { error } = await supabase.from('service_requests').insert({ offer_id: offerId, message: message || null })
  if (error) fail(error)
}
