import { useEffect, useState } from 'react'
import { BadgeCheck, MapPin, Star } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { getHelpersByCategory, requestHelp } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function ServiceModal({ category, onClose }) {
  const { notify } = useApp()
  const [helpers, setHelpers] = useState(null)

  useEffect(() => {
    getHelpersByCategory(category.id).then(setHelpers)
  }, [category.id])

  const contact = async (h) => {
    await requestHelp(h.id) // TODO: service request + messaging
    onClose()
    notify(`Request sent to ${h.name}`, 'You’ll be able to chat once messaging is live.')
  }

  return (
    <Modal open onClose={onClose} title={category.name} size="lg">
      <div className="-mt-2 mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime">
          <Icon name={category.icon} className="h-5 w-5" />
        </span>
        <p className="text-sm text-navy/65">
          {category.helpersNearby} neighbors offer this nearby · usually reply in ~{category.avgResponseMin} min
        </p>
      </div>

      <ul className="space-y-3">
        {(helpers ?? [0, 1]).map((h, i) =>
          !helpers ? (
            <li key={i} className="h-28 animate-pulse rounded-2xl bg-mist" />
          ) : (
            <li key={h.id} className="rounded-2xl p-4 ring-1 ring-navy/8">
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-semibold text-white">
                  {h.name.split(' ').map((p) => p[0]).join('')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-semibold">
                    {h.name} {h.verified && <BadgeCheck className="h-4 w-4 fill-lime text-navy" aria-label="Verified" />}
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-navy/60">
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-navy text-navy" /> {h.rating.toFixed(1)} ({h.reviews})
                    </span>
                    <span>{h.jobsDone} jobs done</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {h.distanceMi} mi
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-navy/70">{h.about}</p>
                </div>
              </div>
              <Button variant="navy" size="sm" className="mt-4 w-full sm:w-auto" onClick={() => contact(h)}>
                Ask for help
              </Button>
            </li>
          ),
        )}
      </ul>
    </Modal>
  )
}
