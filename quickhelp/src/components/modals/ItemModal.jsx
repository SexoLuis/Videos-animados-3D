import { useState } from 'react'
import { Clock, MapPin, Package, Star } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import itemIcon from '../../lib/itemIcon'
import SmartImage from '../ui/SmartImage'
import StatusBadge from '../ui/StatusBadge'
import { formatDistance, timeAgo } from '../../lib/format'
import { requestItem } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function ItemModal({ item, onClose }) {
  const { notify } = useApp()
  const [busy, setBusy] = useState(false)
  const claimed = item.status === 'claimed'

  const request = async () => {
    setBusy(true)
    await requestItem(item.id) // TODO: claim flow + messaging
    setBusy(false)
    onClose()
    notify('Request sent', `${item.postedBy.name} will be notified once messaging is live.`)
  }

  return (
    <Modal open onClose={onClose} title={item.title} size="lg">
      <div className="overflow-hidden rounded-2xl">
        <SmartImage src={item.image} alt={item.title} Icon={itemIcon(item.title)} className="aspect-[16/10] w-full" />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <StatusBadge status={item.status} />
        <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium">
          <MapPin className="h-3.5 w-3.5" /> {item.location.neighborhood}, {item.location.city}, {item.location.state} · {formatDistance(item.distanceMi)}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium">
          <Clock className="h-3.5 w-3.5" /> {timeAgo(item.postedAt)}
        </span>
      </div>
      <p className="mt-4 text-navy/75">{item.description}</p>
      <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-mist p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
            {item.postedBy.name[0]}
          </span>
          <div>
            <p className="text-sm font-semibold">{item.postedBy.name}</p>
            <p className="flex items-center gap-1 text-xs text-navy/60">
              <Star className="h-3 w-3 fill-navy" /> {item.postedBy.rating.toFixed(1)} neighbor rating
            </p>
          </div>
        </div>
      </div>
      <Button variant="navy" size="lg" className="mt-6 w-full" onClick={request} disabled={busy || claimed}>
        {claimed ? 'Already claimed' : busy ? 'Sending…' : 'Request this item'}
      </Button>
    </Modal>
  )
}
