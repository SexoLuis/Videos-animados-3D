/**
 * Fechas de calendario sin hora ("2026-12-02"). Se manejan como texto ISO y
 * la aritmética se hace en UTC para que no influyan zonas horarias ni horario de verano.
 */
export type ISODate = string;

const RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isISODate(s: unknown): s is ISODate {
  if (typeof s !== "string" || !RE.test(s)) return false;
  const d = toUTC(s);
  return fromUTC(d) === s;
}

export function toUTC(s: ISODate): Date {
  const m = RE.exec(s);
  if (!m) throw new Error(`Fecha inválida: ${s}`);
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
}

export function fromUTC(d: Date): ISODate {
  return d.toISOString().slice(0, 10);
}

export function ymd(y: number, m1: number, d: number): ISODate {
  return fromUTC(new Date(Date.UTC(y, m1 - 1, d)));
}

export function parts(s: ISODate) {
  const d = toUTC(s);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), dow: d.getUTCDay() };
}

export function daysInMonth(y: number, m1: number): number {
  return new Date(Date.UTC(y, m1, 0)).getUTCDate();
}

export function addDays(s: ISODate, n: number): ISODate {
  const d = toUTC(s);
  d.setUTCDate(d.getUTCDate() + n);
  return fromUTC(d);
}

/** Diferencia en días (b − a). */
export function diffDays(a: ISODate, b: ISODate): number {
  return Math.round((toUTC(b).getTime() - toUTC(a).getTime()) / 86_400_000);
}

/** Mismo día del mes `k` meses después; si no existe (31, 29 feb) usa el último día. */
export function addMonthsClamped(s: ISODate, k: number, anchorDay?: number): ISODate {
  const { y, m, d } = parts(s);
  const total = y * 12 + (m - 1) + k;
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  return ymd(ny, nm, Math.min(anchorDay ?? d, daysInMonth(ny, nm)));
}

/** Fecha de hoy en la zona horaria del usuario. */
export function todayIn(timeZone: string, now: Date = new Date()): ISODate {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function monthKey(s: ISODate): string {
  return s.slice(0, 7);
}

export function isMonthKey(s: unknown): s is string {
  return typeof s === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
}

export function monthRange(key: string): { from: ISODate; to: ISODate } {
  const [y, m] = key.split("-").map(Number);
  return { from: ymd(y, m, 1), to: ymd(y, m, daysInMonth(y, m)) };
}

export function shiftMonth(key: string, k: number): string {
  return monthKey(addMonthsClamped(`${key}-01`, k));
}

const longFmt = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const shortFmt = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric", timeZone: "UTC" });

export const formatLong = (s: ISODate) => longFmt.format(toUTC(s));
export const formatShort = (s: ISODate) => shortFmt.format(toUTC(s)).replace(".", "");
export const formatMonth = (key: string) => monthFmt.format(toUTC(`${key}-01`));

/** "hoy", "mañana", "en 3 días", "hace 2 días". */
export function relativeDay(target: ISODate, today: ISODate): string {
  const n = diffDays(today, target);
  if (n === 0) return "hoy";
  if (n === 1) return "mañana";
  if (n === -1) return "ayer";
  return n > 0 ? `en ${n} días` : `hace ${-n} días`;
}
