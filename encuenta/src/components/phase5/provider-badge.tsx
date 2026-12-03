import { PROVIDERS } from "@/lib/finance/remittance";
import { cx } from "@/components/ui/cx";

/**
 * Distintivo con iniciales. No usamos logotipos de las empresas: no tenemos su autorización
 * y no queremos que parezca que hay una alianza. Cada servicio tiene un color fijo.
 */
const COLORS = ["#2f6bc4", "#23805a", "#a9650f", "#7346c2", "#b8344a", "#177c88"];

export function ProviderBadge({ name, size = 40 }: { name: string; size?: number }) {
  const i = PROVIDERS.findIndex((p) => p.name.toLowerCase() === name.trim().toLowerCase());
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "?").slice(0, 2)).toUpperCase();
  return (
    <span
      aria-hidden
      className={cx("grid shrink-0 place-items-center rounded-2xl font-display font-extrabold tracking-[-0.02em] text-white", i < 0 && "bg-carbon")}
      style={{ width: size, height: size, fontSize: size * 0.36, background: i >= 0 ? COLORS[i % COLORS.length] : undefined }}
    >
      {initials}
    </span>
  );
}
