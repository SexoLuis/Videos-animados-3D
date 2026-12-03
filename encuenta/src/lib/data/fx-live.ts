import "server-only";
import { parseRateText } from "@/lib/finance/fx";

/**
 * Precio en vivo USD/MXN (mercado de divisas) con la clave TWELVEDATA_API_KEY, solo en el servidor.
 * Se guarda 2 min en caché para todos los usuarios, así no se gastan consultas de más.
 * Sin clave o si falla → null: la app no muestra ningún número.
 */
// Solo para pruebas locales se puede apuntar a otro servidor; en producción no se define.
const BASE = process.env.FX_LIVE_BASE_URL || "https://api.twelvedata.com";

export function liveConfigured(): boolean {
  return Boolean(process.env.TWELVEDATA_API_KEY);
}

export type LiveRate = { ratePpm: number; at: string; source: "twelvedata" };

export async function loadLiveRate(): Promise<LiveRate | null> {
  const key = process.env.TWELVEDATA_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch(`${BASE}/price?symbol=USD/MXN&apikey=${encodeURIComponent(key)}`, {
      next: { revalidate: 120 }, // plan gratis: 800 consultas al día → máx. 720
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const text = await res.text();
    // {"price":"17.20540"}; los errores traen "status":"error".
    if (/"status"\s*:\s*"error"/.test(text)) return null;
    const m = /"price"\s*:\s*"?(\d+(?:\.\d+)?)"?/.exec(text);
    if (!m) return null;
    const [int, frac = ""] = m[1].split(".");
    return { ratePpm: parseRateText(`${int}.${frac.slice(0, 6)}`), at: new Date().toISOString(), source: "twelvedata" };
  } catch {
    return null;
  }
}
