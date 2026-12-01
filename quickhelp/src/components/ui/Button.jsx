const variants = {
  primary: 'bg-lime text-navy hover:bg-[#a9e85a] shadow-[0_6px_20px_-8px_rgb(184_243_107/0.9)]',
  navy: 'bg-navy text-white hover:bg-[#13305f]',
  outline: 'border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-mist',
  ghost: 'text-navy hover:bg-mist',
  'outline-dark': 'border border-white/25 text-white hover:bg-white/10',
}
const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

/** Shared button. Renders an <a> when `href` is given, otherwise a <button>. */
export default function Button({ variant = 'primary', size = 'md', href, className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`
  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  )
}
