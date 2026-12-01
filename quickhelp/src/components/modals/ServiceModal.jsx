import { useEffect, useState } from 'react'
import { AlertCircle, BadgeCheck, MapPin, Star } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { getHelpersByCategory, requestHelp } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function ServiceModal({ category, sample, onClose }) {
  const { notify, user, requireAuth, openModal } = useApp()
  const [helpers, setHelpers] = useState(null)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)

  useEffect(() => {
    getHelpersByCategory(category.id, { sample })
      .then(setHelpers)
      .catch((e) => { setHelpers([]); setError(e.message) })
  }, [category.id, sample])

  const contact = (h) => {
    if (h.isSample) return notify('This is a sample helper', 'Real helpers in your area will appear here soon.')
    requireAuth(async () => {
      setError('')
      setBusyId(h.id)
      try {
        await requestHelp(h.id)
        onClose()
        notify(`Request sent to ${h.name}`, 'They can see your request now.')
      } catch (e) {
        setError(e.message)
      } finally {
        setBusyId(null)
      }
    }, 'Create a free account to ask neighbors for help.')
  }

  const initials = (name) => name.split(' ').map((p) => p[0]).join('').slice(0, 2)

  return (
    <Modal open onClose={onClose} title={category.name} size="lg">
      <div className="-mt-2 mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lime">
          <Icon name={category.icon} className="h-5 w-5" />
        </span>
        <p className="text-sm text-navy/65">
          {sample ? 'Sample helpers shown until neighbors in your area join.' : `${category.helpersNearby} neighbor${category.helpersNearby === 1 ? '' : 's'} offer this service.`}
        </p>
      </div>

      {error && (
        <p role="alert" className="mb-4 flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
        </p>
      )}

      {helpers && helpers.length === 0 && !error && (
        <div className="rounded-2xl bg-mist px-6 py-10 text-center">
          <p className="font-semibold">No one offers this nearby yet</p>
          <p className="mt-1 text-sm text-navy/60">Be the first neighbor to help with {category.name.toLowerCase()}.</p>
          <Button variant="navy" size="sm" className="mt-5" onClick={() => requireAuth(() => openModal('post', { type: 'service' }), 'Create a free account to offer a service.')}>
            Offer this service
          </Button>
        </div>
      )}

      <ul className="space-y-3">
        {(helpers ?? [0, 1]).map((h, i) =>
          !helpers ? (
            <li key={i} className="h-28 animate-pulse rounded-2xl bg-mist" />
          ) : (
            <li key={h.id} className="rounded-2xl p-4 ring-1 ring-navy/8">
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-semibold text-white">{initials(h.name)}</span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-semibold">
                    {h.name} {h.verified && <BadgeCheck className="h-4 w-4 fill-lime text-navy" aria-label="Verified" />}
                    {h.isSample && <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-semibold text-navy/60">Sample</span>}
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-navy/60">
                    {h.rating != null && (
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-navy text-navy" /> {h.rating.toFixed(1)} ({h.reviews})
                      </span>
                    )}
                    {h.jobsDone != null && <span>{h.jobsDone} jobs done</span>}
                    {h.distanceMi != null && (
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {h.distanceMi} mi</span>
                    )}
                    {h.city && (
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {h.city}</span>
                    )}
                  </p>
                  {h.title && h.title !== h.about && <p className="mt-2 text-sm font-medium">{h.title}</p>}
                  <p className="mt-1 text-sm text-navy/70">{h.about}</p>
                </div>
              </div>
              {user && h.ownerId === user.id ? (
                <p className="mt-4 text-sm font-medium text-navy/50">This is your offer</p>
              ) : (
                <Button variant="navy" size="sm" className="mt-4 w-full sm:w-auto" disabled={busyId === h.id} onClick={() => contact(h)}>
                  {busyId === h.id ? 'Sending…' : 'Ask for help'}
                </Button>
              )}
            </li>
          ),
        )}
      </ul>
    </Modal>
  )
}
