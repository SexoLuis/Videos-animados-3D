import { currencyDecimals, type CurrencyCode } from "@/lib/money";
import type { ISODate } from "@/lib/dates";

/**
 * Tipo de cambio identificado: siempre con fuente y fecha.
 * El valor se guarda como entero (pesos por dólar × 1,000,000) para no usar floats.
 */
export type FxSource = "banxico" | "bce" | "manual";

export type FxRate = {
  base: "USD";
  quote: "MXN";
  ratePpm: number;
  date: ISODate;
  source: FxSource;
  note?: string | null;
};

export const FX_SOURCE_LABEL: Record<FxSource, string> = {
  banxico: "Banco de México (FIX)",
  bce: "Banco Central Europeo",
  manual: "Ingresado por ti",
};

const PPM = 1_000_000n;

/** "17.1234" → 17123400. Hasta 6 decimales; sin floats. */
export function parseRateText(text: string): number {
  const s = text.trim().replace(/,/g, "");
  const m = /^(\d{1,6})(?:\.(\d{1,6}))?$/.exec(s);
  if (!m) throw new Error("Escribe el tipo de cambio así: 17.25");
  const value = Number(m[1]) * 1_000_000 + Number((m[2] ?? "").padEnd(6, "0"));
  if (value <= 0) throw new Error("El tipo de cambio debe ser mayor a cero.");
  return value;
}

export function formatRate(ppm: number): string {
  const int = Math.floor(ppm / 1_000_000);
  const frac = String(ppm % 1_000_000).padStart(6, "0").replace(/0+$/, "").padEnd(2, "0");
  return `${int}.${frac}`;
}

/** División entera con redondeo a la mitad hacia arriba (lejos de cero). */
function divRound(n: bigint, d: bigint): bigint {
  const neg = n < 0n !== d < 0n;
  const an = n < 0n ? -n : n;
  const ad = d < 0n ? -d : d;
  const q = (an * 2n + ad) / (2n * ad);
  return neg ? -q : q;
}

/** Convierte una cantidad entre USD y MXN con un tipo de cambio identificado. */
export function convert(amountMinor: number, from: CurrencyCode, to: CurrencyCode, rate: FxRate): number {
  if (from === to) return amountMinor;
  const a = BigInt(amountMinor);
  const scale = 10n ** BigInt(currencyDecimals(to)) * PPM;
  const fromScale = 10n ** BigInt(currencyDecimals(from));
  const r = BigInt(rate.ratePpm);
  let out: bigint;
  if (from === rate.base && to === rate.quote) out = divRound(a * r * 10n ** BigInt(currencyDecimals(to)), fromScale * PPM);
  else if (from === rate.quote && to === rate.base) out = divRound(a * scale, fromScale * r);
  else throw new Error(`No hay tipo de cambio para ${from}→${to}.`);
  const n = Number(out);
  if (!Number.isSafeInteger(n)) throw new Error("Cantidad fuera de rango.");
  return n;
}

/** Siempre 4 decimales, redondeo a la mitad hacia arriba: 17203000 → "17.2030". */
export function formatRate4(ppm: number): string {
  const q = Math.floor((ppm + 50) / 100); // diezmilésimas
  return `${Math.floor(q / 10000)}.${String(q % 10000).padStart(4, "0")}`;
}
