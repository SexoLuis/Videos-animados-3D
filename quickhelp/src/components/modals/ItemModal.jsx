import { useState } from 'react'
import { AlertCircle, Clock, MapPin, Star } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import itemIcon from '../../lib/itemIcon'
import SmartImage from '../ui/SmartImage'
import StatusBadge from '../ui/StatusBadge'
import { formatDistance, timeAgo } from '../../lib/format'
import { requestItem } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function ItemModal({ item, onClose }) {
  const { notify, user, requireAuth } = useApp()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const claimed = item.status === 'claimed'
  const isOwn = user && item.ownerId === user.id
  const where = [item.location.neighborhood, item.location.city, item.location.state].filter(Boolean).join(', ')

  const request = () => {
    if (item.isSample) return notify('This is a sample listing', 'Real items from your neighbors will appear here soon.')
    requireAuth(async () => {
      setError('')
      setBusy(true)
      try {
        await requestItem(item.id, message.trim())
        onClose()
        notify('Request sent', `${item.postedBy.name} can see your request now.`)
      } catch (err) {
        setError(err.message)
      } finally {
        setBusy(false)
      }
    }, 'Create a free account to request items from your neighbors.')
  }

  return (
    <Modal open onClose={onClose} title={item.title} size="lg">
      <div className="overflow-hidden rounded-2xl">
        <SmartImage src={item.image} alt={item.title} Icon={itemIcon(item.title)} className="aspect-[16/10] w-full" />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <StatusBadge status={item.status} />
        {item.isSample && <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-navy/60">Sample listing</span>}
        <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium">
          <MapPin className="h-3.5 w-3.5" /> {where}
          {item.distanceMi != null && ` · ${formatDistance(item.distanceMi)}`}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium">
          <Clock className="h-3.5 w-3.5" /> {timeAgo(item.postedAt)}
        </span>
      </div>
      {item.description && <p className="mt-4 text-navy/75">{item.description}</p>}
      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-mist p-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
          {item.postedBy.name[0]}
        </span>
        <div>
          <p className="text-sm font-semibold">{isOwn ? 'You posted this' : item.postedBy.name}</p>
          <p className="flex items-center gap-1 text-xs text-navy/60">
            {item.postedBy.rating != null ? (
              <>
                <Star className="h-3 w-3 fill-navy" /> {item.postedBy.rating.toFixed(1)} neighbor rating
              </>
            ) : (
              'QuickHelp neighbor'
            )}
          </p>
        </div>
      </div>

      {!isOwn && !claimed && !item.isSample && (
        <label className="mt-5 block">
          <span className="mb-1.5 block text-sm font-medium">Message (optional)</span>
          <textarea
            id="item-message"
            rows={2}
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hi! I’d love this. I can pick it up this weekend."
            className="w-full rounded-xl border border-navy/12 px-4 py-3 text-[15px] outline-none focus:border-navy/40 focus:ring-4 focus:ring-lime/40"
          />
        </label>
      )}

      {error && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
        </p>
      )}

      <Button variant="navy" size="lg" className="mt-6 w-full" onClick={request} disabled={busy || claimed || isOwn}>
        {isOwn ? 'This is your item' : claimed ? 'Already claimed' : busy ? 'Sending…' : 'Request this item'}
      </Button>
    </Modal>
  )
}
