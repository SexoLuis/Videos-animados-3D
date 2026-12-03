import { isISODate, type ISODate } from "@/lib/dates";
import { parseRateText } from "./fx";

/** Historial del tipo de cambio USD→MXN de una fuente oficial. Enteros (ppm), sin floats. */
export type RatePoint = { date: ISODate; ratePpm: number };

/** Banco Central Europeo vía Frankfurter: {"rates":{"2026-12-01":{"MXN":17.1234},...}} */
export function parseFrankfurterSeries(text: string): RatePoint[] {
  const out: RatePoint[] = [];
  const re = /"(\d{4}-\d{2}-\d{2})"\s*:\s*\{\s*"MXN"\s*:\s*([\d.]+)\s*\}/g;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (!isISODate(m[1])) continue;
    try {
      out.push({ date: m[1], ratePpm: parseRateText(m[2]) });
    } catch {}
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/** Banco de México SIE: {"datos":[{"fecha":"02/12/2026","dato":"17.1234"},...]}. "N/E" = sin dato. */
export function parseBanxicoSeries(text: string): RatePoint[] {
  const out: RatePoint[] = [];
  const re = /"fecha"\s*:\s*"(\d{2})\/(\d{2})\/(\d{4})"\s*,\s*"dato"\s*:\s*"([^"]+)"/g;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    const date = `${m[3]}-${m[2]}-${m[1]}`;
    if (!isISODate(date)) continue;
    try {
      out.push({ date, ratePpm: parseRateText(m[4]) });
    } catch {}
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

export type RateChange = { deltaPpm: number; bp: number; direction: "sube" | "baja" | "igual"; from: RatePoint; to: RatePoint };

/** Cambio entre dos publicaciones. bp = puntos base (1% = 100), redondeo a la mitad hacia arriba. */
export function rateChange(from: RatePoint, to: RatePoint): RateChange {
  const delta = to.ratePpm - from.ratePpm;
  const n = BigInt(delta) * 10000n;
  const d = BigInt(from.ratePpm);
  const abs = n < 0n ? -n : n;
  const q = Number((abs * 2n + d) / (2n * d));
  return { deltaPpm: delta, bp: delta < 0 ? -q : q, direction: delta > 0 ? "sube" : delta < 0 ? "baja" : "igual", from, to };
}

/** Último cambio diario y cambio en todo el periodo. */
export function summarize(points: RatePoint[]) {
  if (points.length < 2) return null;
  const last = points[points.length - 1];
  const min = points.reduce((a, p) => (p.ratePpm < a.ratePpm ? p : a));
  const max = points.reduce((a, p) => (p.ratePpm > a.ratePpm ? p : a));
  return { last, day: rateChange(points[points.length - 2], last), period: rateChange(points[0], last), min, max };
}

/** "+0.1234" / "−0.0500" con 4 decimales a partir de ppm. */
export function formatDelta(ppm: number): string {
  const sign = ppm > 0 ? "+" : ppm < 0 ? "−" : "";
  const a = Math.abs(ppm);
  const units = Math.floor(a / 1_000_000);
  const frac = Math.round((a % 1_000_000) / 100);
  return `${sign}${units}.${String(Math.min(frac, 9999)).padStart(4, "0")}`;
}
