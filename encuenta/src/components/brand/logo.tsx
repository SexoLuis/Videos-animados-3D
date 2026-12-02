/**
 * Símbolo EnCuenta: tres franjas alineadas que forman una "E" y, a la vez,
 * una distribución de dinero. La franja central (lima) es el dinero disponible
 * avanzando hacia su punto: "cada peso en su lugar".
 */
export function LogoMark({ size = 32, className = "", title }: { size?: number; className?: string; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="64" height="64" rx="18" fill="#171A1D" />
      <rect x="15" y="16" width="34" height="7.5" rx="3.75" fill="#E8F0DC" />
      <rect x="15" y="28.25" width="21" height="7.5" rx="3.75" fill="#B7F34A" />
      <circle cx="45.25" cy="32" r="3.75" fill="#B7F34A" />
      <rect x="15" y="40.5" width="34" height="7.5" rx="3.75" fill="#E8F0DC" />
    </svg>
  );
}

export function Logo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      <span
        className="font-display font-bold tracking-[-0.02em] text-ink"
        style={{ fontSize: Math.round(size * 0.62) }}
      >
        En<span className="font-extrabold">Cuenta</span>
      </span>
      <span className="sr-only">EnCuenta</span>
    </span>
  );
}
