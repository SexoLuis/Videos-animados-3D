import { useEffect, useState } from 'react'
import { ChevronDown, PackageOpen, X } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import ItemCard from '../components/cards/ItemCard'
import Button from '../components/ui/Button'
import { FREE_CATEGORIES } from '../data/freeItems'
import { getFreeItems } from '../services/api'
import { useApp } from '../context/AppContext'
import useReveal from '../hooks/useReveal'

const INITIAL = 8

export default function FreeStuff() {
  const { search, setSearch, openModal, requireAuth, dataVersion } = useApp()
  const [category, setCategory] = useState('all')
  const [items, setItems] = useState([])
  const [isSample, setIsSample] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setLoadError('')
    getFreeItems({ category, query: search.query })
      .then((res) => {
        if (!alive) return
        setItems(res.items)
        setIsSample(res.isSample)
      })
      .catch((e) => alive && (setItems([]), setLoadError(e.message)))
      .finally(() => alive && setLoading(false))
    return () => (alive = false)
  }, [category, search.query, dataVersion])

  const post = () => requireAuth(() => openModal('post', { type: 'item' }), 'Create a free account to give things away.')

  useReveal([items.length])

  const visible = showAll ? items : items.slice(0, INITIAL)

  return (
    <section id="free-stuff" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Free Stuff"
          title="Free stuff near you"
          subtitle="Give things a second life. Find something you need."
          action={
            <Button variant="outline" onClick={post}>
              Post a free item
            </Button>
          }
        />

        {search.query && (
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-navy/60">
              Showing results for <strong className="text-navy">“{search.query}”</strong> near {search.location}
            </span>
            <button
              onClick={() => setSearch((s) => ({ ...s, query: '' }))}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-medium ring-1 ring-navy/10 hover:ring-navy/25"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
        )}

        {isSample && !loading && (
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-navy/70 ring-1 ring-navy/8">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Sample listings shown until neighbors post in your area.{' '}
            <button onClick={post} className="font-semibold text-navy underline decoration-lime decoration-2 underline-offset-2">Post the first item</button>
          </p>
        )}
        {loadError && (
          <p role="alert" className="mb-5 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">We couldn’t load items right now: {loadError}</p>
        )}

        {/* Filters */}
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter by category">
          {FREE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={category === c.id}
              onClick={() => setCategory(c.id)}
              className={`h-10 shrink-0 rounded-full px-4 text-sm font-medium transition ${
                category === c.id ? 'bg-navy text-white' : 'bg-white text-navy/70 ring-1 ring-navy/8 hover:text-navy hover:ring-navy/20'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-[300px] animate-pulse rounded-3xl bg-white" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-navy/8">
            <PackageOpen className="h-10 w-10 text-navy/30" />
            <p className="mt-4 font-semibold">No free items match your search yet</p>
            <p className="mt-1 max-w-sm text-sm text-navy/60">Try another keyword or category — new items are posted every day.</p>
            <Button variant="navy" size="sm" className="mt-6" onClick={() => { setCategory('all'); setSearch((s) => ({ ...s, query: '' })) }}>
              Show all items
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((item) => (
              <ItemCard key={item.id} item={item} onOpen={(it) => openModal('item', { item: it })} />
            ))}
          </div>
        )}

        {!loading && items.length > INITIAL && (
          <div className="mt-10 flex justify-center">
            <Button variant="navy" size="lg" onClick={() => setShowAll((v) => !v)}>
              {showAll ? 'Show fewer items' : 'View all free items'}
              <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
