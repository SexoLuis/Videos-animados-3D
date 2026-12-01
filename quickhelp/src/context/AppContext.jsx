import { createContext, useCallback, useContext, useRef, useState } from 'react'

/**
 * App-wide UI state: modals, toasts and the current search.
 * When auth is added, the session/user will live here too.
 */
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [modal, setModal] = useState(null) // { name, props }
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState({ query: '', location: 'Richmond, VA' })
  const timer = useRef()

  const openModal = useCallback((name, props = {}) => setModal({ name, props }), [])
  const closeModal = useCallback(() => setModal(null), [])
  const notify = useCallback((title, message) => {
    clearTimeout(timer.current)
    setToast({ title, message })
    timer.current = setTimeout(() => setToast(null), 4500)
  }, [])

  return (
    <AppContext.Provider value={{ modal, openModal, closeModal, toast, setToast, notify, search, setSearch }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
