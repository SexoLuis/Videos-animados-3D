import { addDays, addMonthsClamped, daysInMonth, diffDays, parts, ymd, type ISODate } from "@/lib/dates";

export const FREQUENCIES = [
  { value: "mensual", label: "Cada mes" },
  { value: "quincenal", label: "Dos veces al mes (día 15 y último día)" },
  { value: "cada_2_semanas", label: "Cada 2 semanas" },
  { value: "semanal", label: "Cada semana" },
  { value: "anual", label: "Cada año" },
  { value: "unica", label: "Una sola vez" },
] as const;

export type Frequency = (typeof FREQUENCIES)[number]["value"];

export function frequencyLabel(f: string): string {
  return FREQUENCIES.find((x) => x.value === f)?.label ?? f;
}

export type ScheduleRule = { frequency: Frequency; startOn: ISODate; endOn?: ISODate | null };

/**
 * Fechas en que vence (o se cobra) algo programado, entre `from` y `to` inclusive.
 * Determinístico: mismas entradas → mismas fechas. Nunca recorre más de lo necesario.
 */
export function occurrencesBetween(rule: ScheduleRule, from: ISODate, to: ISODate, limit = 400): ISODate[] {
  const start = rule.startOn;
  const end = rule.endOn && rule.endOn < to ? rule.endOn : to;
  const lo = from > start ? from : start;
  if (lo > end) return [];
  const out: ISODate[] = [];
  const push = (d: ISODate) => {
    if (d >= lo && d <= end && out.length < limit) out.push(d);
  };

  switch (rule.frequency) {
    case "unica":
      push(start);
      break;
    case "semanal":
    case "cada_2_semanas": {
      const step = rule.frequency === "semanal" ? 7 : 14;
      const k0 = Math.max(0, Math.ceil(diffDays(start, lo) / step));
      for (let d = addDays(start, k0 * step); d <= end && out.length < limit; d = addDays(d, step)) push(d);
      break;
    }
    case "mensual":
    case "anual": {
      const stepMonths = rule.frequency === "mensual" ? 1 : 12;
      const anchor = parts(start).d;
      const s = parts(start);
      const l = parts(lo);
      const monthsAhead = (l.y - s.y) * 12 + (l.m - s.m);
      let k = Math.max(0, Math.floor(monthsAhead / stepMonths) - 1);
      for (;;) {
        const d = addMonthsClamped(start, k * stepMonths, anchor);
        if (d > end || out.length >= limit) break;
        push(d);
        k++;
      }
      break;
    }
    case "quincenal": {
      let { y, m } = parts(lo);
      for (;;) {
        const fifteenth = ymd(y, m, 15);
        if (fifteenth > end) break;
        push(fifteenth);
        const last = ymd(y, m, daysInMonth(y, m));
        if (last > end) break;
        push(last);
        m++;
        if (m > 12) {
          m = 1;
          y++;
        }
        if (out.length >= limit) break;
      }
      break;
    }
  }
  return out;
}

/** Próxima fecha en o después de `onOrAfter`, o null si ya no hay. */
export function nextOccurrence(rule: ScheduleRule, onOrAfter: ISODate): ISODate | null {
  return occurrencesBetween(rule, onOrAfter, addDays(onOrAfter, 400), 1)[0] ?? null;
}
