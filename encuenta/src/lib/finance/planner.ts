import { splitEvenly } from "@/lib/money";
import type { ISODate } from "@/lib/dates";
import type { Occurrence } from "./occurrences";

/**
 * Reparto de un cheque (o de dinero libre) entre los pagos pendientes.
 * Determinístico y en centavos enteros: mismas entradas → mismo plan.
 *
 * Modos:
 *   completo   → aparta TODO lo que falta de cada pago del horizonte.
 *   progresivo → aparta solo la parte que toca a este cheque:
 *                lo que falta ÷ cheques que llegan antes del vencimiento.
 *   mixto      → obligatorios completos; flexibles progresivos.
 *
 * Orden de prioridad (el dinero se acaba de arriba hacia abajo):
 *   1. vencidos  2. prioridad alta → media → baja  3. obligatorios antes que flexibles
 *   4. vence antes  5. nombre (desempate estable)
 */
export type PlanMode = "completo" | "progresivo" | "mixto";

export const PLAN_MODES: { value: PlanMode; label: string; hint: string }[] = [
  { value: "mixto", label: "Mixto", hint: "Los pagos obligatorios se apartan completos; los flexibles, poco a poco." },
  { value: "progresivo", label: "Poco a poco", hint: "Cada cheque aparta solo su parte de cada pago." },
  { value: "completo", label: "Todo de una vez", hint: "Aparta completo cada pago que viene." },
];

export type PlanLine = {
  key: string;
  itemId: string;
  dueOn: ISODate;
  name: string;
  priority: "alta" | "media" | "baja";
  isEssential: boolean;
  overdue: boolean;
  amountMinor: number;
  reservedMinor: number;
  missingMinor: number;
  /** Cheques que llegan antes del vencimiento, contando este. */
  checksUntilDue: number;
  /** Lo que el modo pide apartar ahora. */
  targetMinor: number;
  /** Lo que alcanza a apartarse con el dinero disponible. */
  proposedMinor: number;
};

export type Plan = {
  lines: PlanLine[];
  budgetMinor: number;
  allocatedMinor: number;
  leftoverMinor: number;
  /** Lo que el modo pedía y no alcanzó. */
  shortfallMinor: number;
};

const PRIORITY_RANK = { alta: 0, media: 1, baja: 2 } as const;

export function comparePriority(a: Occurrence, b: Occurrence): number {
  return (
    Number(b.overdue) - Number(a.overdue) ||
    PRIORITY_RANK[a.item.priority] - PRIORITY_RANK[b.item.priority] ||
    Number(b.item.isEssential) - Number(a.item.isEssential) ||
    (a.dueOn < b.dueOn ? -1 : a.dueOn > b.dueOn ? 1 : 0) ||
    a.item.name.localeCompare(b.item.name)
  );
}

export function planDistribution(input: {
  budgetMinor: number;
  occurrences: readonly Occurrence[];
  /** Fechas futuras de cheques esperados (después de hoy), en cualquier orden. */
  paydays: readonly ISODate[];
  mode: PlanMode;
  today: ISODate;
}): Plan {
  const { mode, today } = input;
  if (!Number.isSafeInteger(input.budgetMinor) || input.budgetMinor < 0) throw new Error("Presupuesto inválido.");
  const paydays = [...new Set(input.paydays)].filter((d) => d > today).sort();
  let remaining = input.budgetMinor;

  const open = input.occurrences
    .filter((o) => o.item.direction === "pago" && !o.settlement && o.state !== "omitido" && o.missingMinor > 0)
    .sort(comparePriority);

  const lines: PlanLine[] = open.map((o) => {
    const checksUntilDue = o.overdue ? 1 : 1 + paydays.filter((p) => p < o.dueOn).length;
    const progressive = mode === "progresivo" || (mode === "mixto" && !o.item.isEssential);
    const targetMinor = progressive ? splitEvenly(o.missingMinor, checksUntilDue)[0] : o.missingMinor;
    const proposedMinor = Math.min(targetMinor, remaining);
    remaining -= proposedMinor;
    return {
      key: o.key,
      itemId: o.item.id,
      dueOn: o.dueOn,
      name: o.item.name,
      priority: o.item.priority,
      isEssential: o.item.isEssential,
      overdue: o.overdue,
      amountMinor: o.item.amountMinor,
      reservedMinor: o.reservedMinor,
      missingMinor: o.missingMinor,
      checksUntilDue,
      targetMinor,
      proposedMinor,
    };
  });

  const allocatedMinor = input.budgetMinor - remaining;
  const shortfallMinor = lines.reduce((s, l) => s + (l.targetMinor - l.proposedMinor), 0);
  return { lines, budgetMinor: input.budgetMinor, allocatedMinor, leftoverMinor: remaining, shortfallMinor };
}
