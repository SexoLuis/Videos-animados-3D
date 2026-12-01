export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="112" fill="#101827" />
      <path d="M196 148 L368 256 L196 364 Z" fill="#24D6B3" stroke="#24D6B3" strokeWidth="40" strokeLinejoin="round" />
      <circle cx="196" cy="256" r="34" fill="#101827" />
    </svg>
  );
}

export function Logo({ size = 28, light = false }: { size?: number; light?: boolean }) {
  return (
    <span className="logo" style={{ color: light ? '#fff' : 'var(--navy)' }}>
      <LogoMark size={size} />
      <span className="logo-word" style={{ fontSize: size * 0.68 }}>
        FARE<span className="logo-accent">PLAY</span>
      </span>
    </span>
  );
}
