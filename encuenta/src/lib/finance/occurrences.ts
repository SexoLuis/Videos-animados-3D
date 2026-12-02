import { addDays, type ISODate } from "@/lib/dates";
import type { CurrencyCode } from "@/lib/money";
import { occurrencesBetween, type Frequency } from "./schedule";

export type PlannedItem = {
  id: string;
  direction: "pago" | "ingreso";
  name: string;
  category: string;
  amountMinor: number;
  currency: CurrencyCode;
  frequency: Frequency;
  startOn: ISODate;
  endOn: ISODate | null;
  accountId: string | null;
  priority: "alta" | "media" | "baja";
  isEssential: boolean;
  isActive: boolean;
  notes: string | null;
};

export type Settlement = { id: string; itemId: string; dueOn: ISODate; amountMinor: number; occurredOn: ISODate; accountId: string };
export type ActiveReservation = { id: string; itemId: string; dueOn: ISODate; amountMinor: number; accountId: string };
export type Skip = { itemId: string; dueOn: ISODate };

export type OccurrenceState =
  | "pagado" // pago registrado
  | "recibido" // ingreso registrado
  | "omitido"
  | "apartado" // reserva completa
  | "parcial" // reserva parcial
  | "pendiente" // pago sin reserva, aún no vence
  | "esperado" // ingreso aún no llega
  | "vencido" // pago sin registrar y la fecha ya pasó
  | "atrasado"; // ingreso esperado que no se ha registrado

export type Occurrence = {
  key: string;
  item: PlannedItem;
  dueOn: ISODate;
  state: OccurrenceState;
  /** Lo apartado para este pago (reserva activa), en la moneda del pago. */
  reservedMinor: number;
  /** Lo que falta apartar (pagos no registrados). */
  missingMinor: number;
  reservation: ActiveReservation | null;
  settlement: Settlement | null;
  overdue: boolean;
};

export type OccurrenceContext = {
  today: ISODate;
  settlements: readonly Settlement[];
  reservations: readonly ActiveReservation[];
  skips: readonly Skip[];
};

const k = (itemId: string, dueOn: string) => `${itemId}|${dueOn}`;

export function buildOccurrences(
  items: readonly PlannedItem[],
  from: ISODate,
  to: ISODate,
  ctx: OccurrenceContext,
  opts: { includeInactive?: boolean } = {},
): Occurrence[] {
  const settled = new Map(ctx.settlements.map((s) => [k(s.itemId, s.dueOn), s]));
  const reserved = new Map(ctx.reservations.map((r) => [k(r.itemId, r.dueOn), r]));
  const skipped = new Set(ctx.skips.map((s) => k(s.itemId, s.dueOn)));
  const out: Occurrence[] = [];

  for (const item of items) {
    if (!item.isActive && !opts.includeInactive) continue;
    for (const dueOn of occurrencesBetween(item, from, to)) {
      const key = k(item.id, dueOn);
      const settlement = settled.get(key) ?? null;
      const reservation = settlement ? null : (reserved.get(key) ?? null);
      const reservedMinor = reservation?.amountMinor ?? 0;
      const past = dueOn < ctx.today;
      let state: OccurrenceState;
      if (settlement) state = item.direction === "pago" ? "pagado" : "recibido";
      else if (skipped.has(key)) state = "omitido";
      else if (item.direction === "ingreso") state = past ? "atrasado" : "esperado";
      else if (reservedMinor >= item.amountMinor) state = "apartado";
      else if (reservedMinor > 0) state = "parcial";
      else state = past ? "vencido" : "pendiente";

      const open = !settlement && state !== "omitido";
      out.push({
        key,
        item,
        dueOn,
        state,
        reservedMinor,
        missingMinor: open && item.direction === "pago" ? Math.max(0, item.amountMinor - reservedMinor) : 0,
        reservation,
        settlement,
        overdue: open && past,
      });
    }
  }
  return out.sort((a, b) => (a.dueOn === b.dueOn ? a.item.name.localeCompare(b.item.name) : a.dueOn < b.dueOn ? -1 : 1));
}

/** Pagos/cobros que requieren atención: atrasados (hasta `lookbackDays`) y los próximos `windowDays`. */
export function upcomingWindow(today: ISODate, windowDays: number, lookbackDays = 60) {
  return { from: addDays(today, -lookbackDays), to: addDays(today, windowDays) };
}

export const STATE_LABEL: Record<OccurrenceState, string> = {
  pagado: "Pagado",
  recibido: "Recibido",
  omitido: "Omitido",
  apartado: "Apartado",
  parcial: "Apartado en parte",
  pendiente: "Sin apartar",
  esperado: "Esperado",
  vencido: "Vencido",
  atrasado: "No ha llegado",
};
