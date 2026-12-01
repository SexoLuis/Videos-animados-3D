import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** Supabase client, or null when the env vars are missing (the site then runs on sample data only). */
export const supabase = url && key ? createClient(url, key) : null
export const isBackendConfigured = Boolean(supabase)
