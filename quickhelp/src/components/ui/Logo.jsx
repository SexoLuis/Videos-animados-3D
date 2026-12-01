/**
 * QuickHelp logo — provisional vector version of the brand mark.
 * An open "Q" ring holding two people; the lime figure flows into the Q's tail.
 * Replace the <LogoMark> paths with the original artwork when the final SVG is available.
 *
 * variant: "light" (on white backgrounds) | "dark" (on navy backgrounds)
 */
export function LogoMark({ variant = 'light', className = 'h-9 w-9', title = 'QuickHelp' }) {
  const base = variant === 'dark' ? '#FFFFFF' : '#0A1F44'
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={title}>
      <path d="M38.6 53.2A23 23 0 1 1 53.6 40.6" fill="none" stroke={base} strokeWidth="7" strokeLinecap="round" />
      <circle cx="22.5" cy="22" r="4.6" fill={base} />
      <path d="M13 41.5C13 34 17 29 22.5 29c4.5 0 7.5 2.5 8.5 5.5-4 1-7.5 4-9 8-1 2.5-9 2.5-9-1z" fill={base} />
      <circle cx="39" cy="20.5" r="4.6" fill="#B8F36B" />
      <path
        d="M31 38.5C31.5 31 35 27.2 39.6 27.2c4.8 0 7.2 3.6 6.4 8.2-.4 2.6-1.4 4.4.2 6.6 3.3 4.5 7.8 8.5 12.8 14.5 1.4 1.7-.4 3.9-2.4 2.9-7.6-3.9-15.1-7.9-20.6-11.9-3.6-2.7-5.3-5.5-5-9z"
        fill="#B8F36B"
      />
    </svg>
  )
}

export default function Logo({ variant = 'light', className = '', markClassName = 'h-9 w-9' }) {
  const word = variant === 'dark' ? 'text-white' : 'text-navy'
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark variant={variant} className={markClassName} title="" />
      <span className={`text-xl font-bold tracking-tight ${word}`}>
        Quick<span className="text-lime">Help</span>
      </span>
    </span>
  )
}
