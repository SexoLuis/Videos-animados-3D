import { useEffect, useState } from 'react'
import { ArrowUpRight, Clock, Users } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { getServiceCategories } from '../services/api'
import { useApp } from '../context/AppContext'
import useReveal from '../hooks/useReveal'

export default function Services() {
  const { openModal, search, requireAuth, dataVersion } = useApp()
  const [cats, setCats] = useState([])
  const [isSample, setIsSample] = useState(false)

  useEffect(() => {
    let alive = true
    getServiceCategories()
      .then(({ categories, isSample }) => {
        if (!alive) return
        // Categories matching the search go first and are highlighted
        const q = search.query.toLowerCase().trim()
        const isMatch = (c) => q && `${c.name} ${c.description}`.toLowerCase().includes(q)
        setCats([...categories.filter(isMatch), ...categories.filter((c) => !isMatch(c))].map((c) => ({ ...c, match: isMatch(c) })))
        setIsSample(isSample)
      })
      .catch(() => {})
    return () => (alive = false)
  }, [search.query, dataVersion])

  const offer = () => requireAuth(() => openModal('post', { type: 'service' }), 'Create a free account to offer your help.')

  useReveal([cats.length])

  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Services"
        title="Local services"
        subtitle="Get help with the things that matter."
        action={
          <Button variant="outline" onClick={offer}>
            Offer a service
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {cats.map((c, i) => (
          <button
            key={c.id}
            onClick={() => openModal('service', { category: c, sample: isSample })}
            style={{ transitionDelay: `${(i % 4) * 60}ms` }}
            className={`reveal group flex flex-col rounded-2xl p-4 text-left sm:rounded-3xl sm:p-6 ring-1 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6 ${
              c.match ? 'bg-lime/25 ring-lime' : 'bg-white ring-navy/8'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-navy transition-colors group-hover:bg-lime">
                <Icon name={c.icon} className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <ArrowUpRight className="h-5 w-5 text-navy/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy" />
            </div>
            <h3 className="mt-4 text-[15px] font-semibold leading-snug sm:mt-5 sm:text-lg">{c.name}</h3>
            <p className="mt-1 hidden text-sm text-navy/60 sm:block">{c.description}</p>
            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3 text-xs font-medium sm:pt-5 text-navy/55">
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> {c.helpersNearby ? `${c.helpersNearby} ${isSample ? 'nearby' : c.helpersNearby === 1 ? 'helper' : 'helpers'}` : 'Be the first'}
              </span>
              {c.avgResponseMin != null && (
                <span className="hidden items-center gap-1 sm:flex">
                  <Clock className="h-3.5 w-3.5" /> ~{c.avgResponseMin} min reply
                </span>
              )}
            </div>
          </button>
        ))}

        {/* Become a helper tile */}
        {cats.length > 0 && (
          <div className="reveal flex flex-col justify-between rounded-2xl bg-navy p-4 text-white sm:rounded-3xl sm:p-6">
            <div>
              <p className="text-[15px] font-semibold leading-snug sm:text-lg">Good with your hands?</p>
              <p className="mt-1 hidden text-sm text-white/65 sm:block">Help neighbors and get discovered in your area.</p>
            </div>
            <Button variant="primary" size="sm" className="mt-4 self-start !px-3 sm:mt-6 sm:!px-4" onClick={offer}>
              Become a helper
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
