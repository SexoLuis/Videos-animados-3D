const styles = {
  available: { label: 'Available', cls: 'bg-lime text-navy', dot: 'bg-navy' },
  pending: { label: 'Pending', cls: 'bg-white text-navy ring-1 ring-navy/10', dot: 'bg-amber-400' },
  claimed: { label: 'Claimed', cls: 'bg-navy text-white', dot: 'bg-white/60' },
}

export default function StatusBadge({ status }) {
  const s = styles[status] ?? styles.available
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}
