import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { useApp } from '../../context/AppContext'
import UserMenu, { Avatar, displayName } from './UserMenu'
import { signOut } from '../../services/api'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#free-stuff', label: 'Free Stuff' },
  { href: '#services', label: 'Services' },
  { href: '#how-it-works', label: 'How it works' },
]

export default function Navbar() {
  const { openModal, user, profile, authReady, notify } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.querySelector(l.href)
      el && io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const auth = (mode) => {
    setOpen(false)
    openModal('auth', { mode })
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-navy/5 bg-white/90 backdrop-blur-xl' : 'bg-white'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8" aria-label="Main">
        <a href="#home" className="rounded-lg" aria-label="QuickHelp home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                  active === l.href ? 'text-navy' : 'text-navy/60 hover:text-navy'
                }`}
              >
                {l.label}
                {active === l.href && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-lime" />}
              </a>
            </li>
          ))}
        </ul>

        <div className={`hidden items-center gap-2 transition-opacity lg:flex ${authReady ? 'opacity-100' : 'opacity-0'}`}>
          {user ? (
            <UserMenu />
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => auth('signin')}>
                Sign in
              </Button>
              <Button variant="navy" size="sm" onClick={() => auth('signup')}>
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          className="-mr-2 rounded-full p-2.5 text-navy hover:bg-mist lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden ${open ? 'max-h-[calc(100dvh-4rem)] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="border-t border-navy/5 bg-white px-4 pb-6 pt-3 sm:px-6">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-medium ${
                    active === l.href ? 'bg-mist text-navy' : 'text-navy/75'
                  }`}
                >
                  {l.label}
                  {active === l.href && <span className="h-2 w-2 rounded-full bg-lime" />}
                </a>
              </li>
            ))}
          </ul>
          {user ? (
            <div className="mt-4 rounded-2xl bg-mist p-3">
              <div className="flex items-center gap-3 px-1 pb-3">
                <Avatar name={displayName(profile, user)} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{displayName(profile, user)}</p>
                  <p className="truncate text-xs text-navy/55">{user.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="navy" size="sm" onClick={() => { setOpen(false); openModal('post', { type: 'item' }) }}>
                  Post an item
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    setOpen(false)
                    try { await signOut(); notify('You’re signed out') } catch (e) { notify('Couldn’t sign out', e.message) }
                  }}
                >
                  Sign out
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => auth('signin')}>
                Sign in
              </Button>
              <Button variant="navy" onClick={() => auth('signup')}>
                Get started
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
