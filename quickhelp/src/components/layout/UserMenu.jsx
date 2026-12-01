import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Gift, LogOut, Wrench } from 'lucide-react'
import { signOut } from '../../services/api'
import { useApp } from '../../context/AppContext'

export const displayName = (profile, user) => profile?.display_name ?? user?.user_metadata?.full_name ?? user?.email ?? 'Neighbor'

export function Avatar({ name, className = 'h-9 w-9 text-sm' }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-lime font-semibold text-navy ${className}`}>
      {name.trim()[0]?.toUpperCase()}
    </span>
  )
}

/** Desktop dropdown for a signed-in user. */
export default function UserMenu() {
  const { user, profile, openModal, notify } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const name = displayName(profile, user)

  useEffect(() => {
    if (!open) return
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  const doSignOut = async () => {
    setOpen(false)
    try {
      await signOut()
      notify('You’re signed out', 'See you soon, neighbor.')
    } catch (e) {
      notify('Couldn’t sign out', e.message)
    }
  }

  const item = 'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-mist'

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 ring-1 ring-navy/10 transition hover:ring-navy/25"
      >
        <Avatar name={name} className="h-8 w-8 text-sm" />
        <span className="max-w-[140px] truncate text-sm font-semibold">{name.split(' ')[0]}</span>
        <ChevronDown className={`h-4 w-4 text-navy/50 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white p-2 shadow-lift ring-1 ring-navy/8">
          <div className="px-3 pb-3 pt-2">
            <p className="truncate font-semibold">{name}</p>
            <p className="truncate text-xs text-navy/55">{user.email}</p>
          </div>
          <div className="border-t border-navy/8 pt-2">
            <button role="menuitem" className={item} onClick={() => { setOpen(false); openModal('post', { type: 'item' }) }}>
              <Gift className="h-4 w-4" /> Post a free item
            </button>
            <button role="menuitem" className={item} onClick={() => { setOpen(false); openModal('post', { type: 'service' }) }}>
              <Wrench className="h-4 w-4" /> Offer a service
            </button>
            <button role="menuitem" className={item} onClick={doSignOut}>
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
