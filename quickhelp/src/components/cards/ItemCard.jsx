import { Clock, MapPin, Package } from 'lucide-react'
import itemIcon from '../../lib/itemIcon'
import SmartImage from '../ui/SmartImage'
import StatusBadge from '../ui/StatusBadge'
import { formatDistance, timeAgo } from '../../lib/format'

export default function ItemCard({ item, onOpen }) {
  const claimed = item.status === 'claimed'
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 sm:rounded-3xl ring-navy/8 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button onClick={() => onOpen(item)} className="flex flex-1 flex-col text-left" aria-label={`View ${item.title}`}>
        <div className="relative overflow-hidden">
          <SmartImage
            src={item.image}
            alt={item.title}
            Icon={itemIcon(item.title)}
            className={`aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.04] ${claimed ? 'grayscale-[60%]' : ''}`}
          />
          <div className="absolute left-2 top-2 sm:left-3 sm:top-3">
            <StatusBadge status={item.status} />
          </div>
          <span className="absolute right-2 top-2 hidden rounded-full sm:block sm:right-3 sm:top-3 bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            FREE
          </span>
        </div>
        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <h3 className="text-sm font-semibold leading-snug sm:text-base">{item.title}</h3>
          <p className="mt-1 line-clamp-2 hidden text-sm text-navy/60 sm:block">{item.description}</p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-xs sm:pt-4 text-navy/55">
            <span className="flex min-w-0 items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {item.location.neighborhood && <span className="hidden sm:inline">{item.location.neighborhood}, </span>}
                {item.location.city}
              </span>
            </span>
            {item.distanceMi != null && (
              <span className="shrink-0 rounded-full bg-mist px-2 py-0.5 font-semibold text-navy">{formatDistance(item.distanceMi)}</span>
            )}
          </div>
          <p className="mt-2 flex items-center gap-1 text-xs text-navy/45">
            <Clock className="h-3.5 w-3.5" /> {timeAgo(item.postedAt)}
          </p>
        </div>
      </button>
    </article>
  )
}
