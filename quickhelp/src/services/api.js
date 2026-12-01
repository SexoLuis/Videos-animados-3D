/**
 * Data access layer.
 *
 * Every component reads data through these functions only. Today they return
 * mock data; later replace each body with a real call (REST, Supabase, etc.)
 * without touching the UI. All functions are async on purpose.
 *
 * Planned integrations (not implemented yet):
 *  - auth:          signUp, signIn, signOut, getSession
 *  - profiles:      getProfile, updateProfile
 *  - items:         createFreeItem (with photo upload), claimItem
 *  - services:      createServiceOffer, requestService
 *  - messaging:     listConversations, sendMessage
 *  - notifications: listNotifications, markRead
 */
import { freeItems } from '../data/freeItems'
import { serviceCategories, helpers } from '../data/services'

const delay = (ms = 150) => new Promise((r) => setTimeout(r, ms))
const norm = (s = '') => s.toLowerCase().trim()

export async function getFreeItems({ category = 'all', query = '' } = {}) {
  await delay()
  const q = norm(query)
  return freeItems
    .filter((i) => category === 'all' || i.category === category)
    .filter((i) => !q || norm(`${i.title} ${i.description} ${i.category} ${i.location.city}`).includes(q))
    .sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt))
}

export async function getServiceCategories({ query = '' } = {}) {
  await delay()
  const q = norm(query)
  return serviceCategories.filter((c) => !q || norm(`${c.name} ${c.description}`).includes(q))
}

export async function getHelpersByCategory(categoryId) {
  await delay()
  return helpers.filter((h) => h.categoryId === categoryId)
}

/** Placeholder: will POST to the backend. */
export async function createFreeItem(payload) {
  await delay(400)
  return { ok: true, id: `draft-${Date.now()}`, ...payload }
}

/** Placeholder: will POST to the backend. */
export async function createServiceOffer(payload) {
  await delay(400)
  return { ok: true, id: `draft-${Date.now()}`, ...payload }
}

/** Placeholder: will create a claim request + start a conversation. */
export async function requestItem(itemId) {
  await delay(300)
  return { ok: true, itemId }
}

/** Placeholder: will create a service request + start a conversation. */
export async function requestHelp(helperId) {
  await delay(300)
  return { ok: true, helperId }
}

/** Placeholder auth. */
export async function signIn({ email }) {
  await delay(400)
  return { ok: true, user: { email } }
}
export async function signUp({ name, email }) {
  await delay(400)
  return { ok: true, user: { name, email } }
}
