import { useState } from 'react'
import { ImageOff } from 'lucide-react'

/**
 * Image with a graceful branded fallback. When a photo fails to load
 * (offline, broken URL, not uploaded yet) it shows a soft tile with an icon
 * instead of a broken-image glyph.
 */
export default function SmartImage({ src, alt, className = '', Icon = ImageOff, tone = 'light' }) {
  const [failed, setFailed] = useState(!src)
  const [loaded, setLoaded] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center ${tone === 'dark' ? 'bg-[#0f2a57] text-lime' : 'bg-[linear-gradient(135deg,#F2F5F7,#e6ebef)] text-navy'} ${className}`}
      >
        <span className={`flex h-20 w-20 items-center justify-center rounded-full ${tone === 'dark' ? 'bg-white/5' : 'bg-lime/40'}`}>
          <Icon className="h-9 w-9" strokeWidth={1.5} />
        </span>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`bg-mist object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
