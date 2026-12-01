import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { getProfile } from '../services/api'

/**
 * App-wide state: signed-in user, modals, toasts, current search,
 * and a `dataVersion` counter that sections watch to reload after a new post.
 */
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [modal, setModal] = useState(null) // { name, props }
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState({ query: '', location: 'Richmond, VA' })
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [authReady, setAuthReady] = useState(!supabase)
  const [dataVersion, setDataVersion] = useState(0)
  const timer = useRef()

  const openModal = useCallback((name, props = {}) => setModal({ name, props }), [])
  const closeModal = useCallback(() => setModal(null), [])
  const notify = useCallback((title, message) => {
    clearTimeout(timer.current)
    setToast({ title, message })
    timer.current = setTimeout(() => setToast(null), 5000)
  }, [])
  const refreshData = useCallback(() => setDataVersion((v) => v + 1), [])

  // Keep the session in sync (sign in, sign out, email-confirmation redirect, token refresh)
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setAuthReady(true)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!user) return setProfile(null)
    getProfile(user.id)
      .then(setProfile)
      .catch(() => setProfile(null))
  }, [user])

  /** Runs `action` if signed in; otherwise opens sign-up and explains why. */
  const requireAuth = useCallback(
    (action, reason) => {
      if (user) return action()
      openModal('auth', { mode: 'signup', reason })
    },
    [user, openModal],
  )

  return (
    <AppContext.Provider
      value={{
        modal, openModal, closeModal,
        toast, setToast, notify,
        search, setSearch,
        user, profile, authReady, requireAuth,
        dataVersion, refreshData,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
