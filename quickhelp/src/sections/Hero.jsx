import { useState } from 'react'
import { ArrowRight, Crosshair, Gift, MapPin, Search, ShieldCheck, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { LogoMark } from '../components/ui/Logo'

const suggestions = ['Sofa', 'Moving help', 'TV', 'Yard work', 'Table']

export default function Hero() {
  const { search, setSearch, notify } = useApp()
  const [query, setQuery] = useState(search.query)
  const [location, setLocation] = useState(search.location)
  const [locating, setLocating] = useState(false)

  const submit = (e, q = query) => {
    e?.preventDefault()
    setQuery(q)
    setSearch({ query: q.trim(), location: location.trim() || 'Richmond, VA' })
    document.querySelector('#free-stuff')?.scrollIntoView({ behavior: 'smooth' })
  }

  const useMyLocation = () => {
    if (!navigator.geolocation) return notify('Location not available', 'Type your city or ZIP code instead.')
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      () => {
        // TODO: reverse-geocode coordinates to a city name once a maps API is connected
        setLocation('Current location')
        setLocating(false)
      },
      () => {
        setLocating(false)
        notify('We couldn’t get your location', 'Type your city or ZIP code instead.')
      },
      { timeout: 8000 },
    )
  }

  return (
    <section id="home" className="px-3 pt-2 sm:px-4 lg:px-6">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-navy text-white sm:rounded-[36px]">
        {/* soft background shapes */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-lime/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:px-12 lg:pb-20 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/85 ring-1 ring-white/10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Now live across Virginia
            </p>

            <h1 className="mt-6 text-[2.75rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              Good people<span className="text-lime">.</span>
              <br />
              Nearby<span className="text-lime">.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-white/75 sm:text-lg">
              Find local help, discover free items, and connect with people in your community.
            </p>

            {/* Search */}
            <form
              onSubmit={submit}
              role="search"
              className="mt-8 rounded-[22px] bg-white p-2 text-navy shadow-lift sm:rounded-full"
            >
              <div className="flex flex-col sm:flex-row sm:items-center">
                <label className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-4 py-3 sm:rounded-full">
                  <Search className="h-5 w-5 shrink-0 text-navy/40" />
                  <span className="sr-only">What are you looking for?</span>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="What are you looking for?"
                    className="w-full min-w-0 bg-transparent text-[15px] outline-none placeholder:text-navy/45"
                  />
                </label>
                <div className="mx-4 h-px bg-navy/10 sm:mx-0 sm:h-8 sm:w-px" />
                <label className="flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3 sm:w-48 sm:rounded-full">
                  <MapPin className="h-5 w-5 shrink-0 text-navy/40" />
                  <span className="sr-only">Your location</span>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Your location"
                    className="w-full min-w-0 bg-transparent text-[15px] outline-none placeholder:text-navy/45"
                  />
                  <button
                    type="button"
                    onClick={useMyLocation}
                    className={`shrink-0 rounded-full p-1.5 text-navy/45 hover:bg-mist hover:text-navy ${locating ? 'animate-pulse' : ''}`}
                    aria-label="Use my current location"
                    title="Use my current location"
                  >
                    <Crosshair className="h-4 w-4" />
                  </button>
                </label>
                <button
                  type="submit"
                  className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-lime px-6 font-semibold text-navy transition hover:bg-[#a9e85a] active:scale-[0.98] sm:mt-0 sm:rounded-full"
                >
                  <Search className="h-4 w-4" /> Search
                </button>
              </div>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-white/50">Popular:</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={(e) => submit(e, s)}
                  className="rounded-full bg-white/8 px-3 py-1 text-white/80 ring-1 ring-white/10 transition hover:bg-white/15 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#categories"
                className="group inline-flex items-center gap-2 text-base font-semibold text-lime"
              >
                Explore nearby
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-navy transition group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <ShieldCheck className="h-4 w-4 text-lime" /> Verified neighbors
              </div>
            </div>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  )
}

/** Illustrated "neighborhood map" with floating activity cards. */
function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden="true">
      <div className="relative aspect-[5/4.4] overflow-hidden rounded-[28px] bg-[#0f2a57] ring-1 ring-white/10">
        <svg viewBox="0 0 500 440" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="blocks" width="70" height="70" patternUnits="userSpaceOnUse">
              <rect x="6" y="6" width="58" height="58" rx="10" fill="#ffffff" fillOpacity="0.035" />
            </pattern>
          </defs>
          <rect width="500" height="440" fill="url(#blocks)" />
          {/* park */}
          <rect x="286" y="216" width="128" height="128" rx="18" fill="#B8F36B" fillOpacity="0.12" />
          {/* main roads */}
          <path d="M-10 150 C120 140 200 200 260 200 S420 160 520 180" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="14" fill="none" />
          <path d="M150 -10 C160 120 120 260 170 450" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="10" fill="none" />
          <path d="M-10 330 C140 320 300 380 520 350" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="8" fill="none" />
          {/* route between neighbors */}
          <path d="M120 300 C170 250 220 230 260 200 S340 120 370 110" stroke="#B8F36B" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" fill="none" />
          {/* radius around user */}
          <circle cx="260" cy="200" r="92" fill="#B8F36B" fillOpacity="0.06" stroke="#B8F36B" strokeOpacity="0.3" strokeDasharray="4 6" />
        </svg>

        {/* user location */}
        <div className="absolute left-[52%] top-[45.5%] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 -m-3 animate-ping rounded-full bg-lime/30" />
          <span className="relative block h-5 w-5 rounded-full border-[3px] border-white bg-lime shadow-lg" />
        </div>

        <Pin className="left-[24%] top-[68%]" />
        <Pin className="left-[74%] top-[25%]" />
        <Pin className="left-[34%] top-[18%]" small />
        <Pin className="left-[80%] top-[70%]" small />
      </div>

      {/* floating cards */}
      <div className="absolute -left-2 top-6 w-[210px] animate-float rounded-2xl bg-white p-3 text-navy shadow-lift sm:-left-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime">
            <Gift className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Free: Green sofa</p>
            <p className="text-xs text-navy/55">0.8 mi · 2 hrs ago</p>
          </div>
        </div>
      </div>

      <div
        className="absolute -right-2 bottom-8 w-[230px] animate-float rounded-2xl bg-white p-3.5 text-navy shadow-lift sm:-right-6"
        style={{ animationDelay: '1.5s' }}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">JB</span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Jordan can help</p>
            <p className="flex items-center gap-1 text-xs text-navy/55">
              <Star className="h-3 w-3 fill-navy text-navy" /> 4.9 · Moving help
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-mist px-3 py-2 text-xs">
          <span className="text-navy/60">Replies in</span>
          <span className="font-semibold">~10 min</span>
        </div>
      </div>

      <div className="absolute bottom-[-14px] left-6 hidden items-center gap-2 rounded-full bg-lime px-3.5 py-2 text-xs font-semibold text-navy shadow-lift sm:flex">
        <LogoMark className="h-5 w-5" /> 128 neighbors active near you
      </div>
    </div>
  )
}

function Pin({ className, small }) {
  return (
    <div className={`absolute -translate-x-1/2 -translate-y-full ${className}`}>
      <div className={`flex items-center justify-center rounded-full rounded-bl-none bg-white shadow-lg ${small ? 'h-6 w-6 -rotate-45' : 'h-9 w-9 -rotate-45'}`}>
        <span className={`rotate-45 rounded-full bg-navy ${small ? 'h-2 w-2' : 'h-3 w-3'}`} />
      </div>
    </div>
  )
}
