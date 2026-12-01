export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', action, dark = false }) {
  const center = align === 'center'
  return (
    <div className={`reveal mb-10 flex flex-col gap-5 md:mb-12 ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className={center ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] ${dark ? 'text-lime' : 'text-navy/60'}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {eyebrow}
          </p>
        )}
        <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
        {subtitle && <p className={`mt-3 text-base sm:text-lg ${dark ? 'text-white/70' : 'text-navy/65'}`}>{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
