import { MapPin } from 'lucide-react'
import Logo from '../ui/Logo'
import { useApp } from '../../context/AppContext'

// `href` = section on this page; `page` = future route (shows a "coming soon" note for now)
const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Free Stuff', href: '#free-stuff' },
      { label: 'Services', href: '#services' },
      { label: 'How it works', href: '#how-it-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', page: '/about' },
      { label: 'Contact', href: 'mailto:hello@quickhelp.com' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', page: '/privacy' },
      { label: 'Terms of Service', page: '/terms' },
    ],
  },
]

export default function Footer() {
  const { notify } = useApp()
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo variant="dark" markClassName="h-10 w-10" />
            <p className="mt-5 text-2xl font-semibold tracking-tight">
              Good people<span className="text-lime">.</span> Nearby<span className="text-lime">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-white/60">
              A local community for sharing help and giving things a second life.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
              <MapPin className="h-3.5 w-3.5 text-lime" /> Now live in Virginia
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">{col.title}</p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.href ? (
                        <a href={l.href} className="text-[15px] text-white/80 transition hover:text-lime">
                          {l.label}
                        </a>
                      ) : (
                        <a
                          href={l.page}
                          onClick={(e) => {
                            e.preventDefault()
                            notify(`${l.label} is coming soon`, 'This page will be published before launch.')
                          }}
                          className="text-[15px] text-white/80 transition hover:text-lime"
                        >
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} QuickHelp. All rights reserved.</p>
          <p>Made for neighbors in Virginia, USA.</p>
        </div>
      </div>
    </footer>
  )
}
