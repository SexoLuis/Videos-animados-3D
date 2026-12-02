import type { ISODate } from "@/lib/dates";
import type { CurrencyCode } from "@/lib/money";

/**
 * Proyección del saldo día a día (por moneda, sin mezclar monedas).
 * Parte del saldo de hoy y aplica eventos futuros conocidos en orden de fecha.
 * No inventa nada: solo usa lo que registraste (pagos, ingresos esperados,
 * movimientos programados) más los supuestos que escribas en el simulador.
 */
export type ProjectionEvent = {
  date: ISODate;
  currency: CurrencyCode;
  amountMinor: number; // + entra, − sale
  label: string;
  source: "pago" | "ingreso" | "programado" | "simulado";
};

export type ProjectionStep = ProjectionEvent & { balanceMinor: number };

export type Projection = {
  currency: CurrencyCode;
  startMinor: number;
  endMinor: number;
  lowest: { balanceMinor: number; date: ISODate };
  firstNegative: ProjectionStep | null;
  steps: ProjectionStep[];
  totalInMinor: number;
  totalOutMinor: number;
};

const SOURCE_ORDER = { ingreso: 0, programado: 1, pago: 2, simulado: 3 } as const;

export function project(currency: CurrencyCode, startMinor: number, today: ISODate, events: readonly ProjectionEvent[]): Projection {
  const sorted = events
    .filter((e) => e.currency === currency && e.amountMinor !== 0)
    .map((e) => ({ ...e, date: e.date < today ? today : e.date }))
    // Mismo día: primero lo que entra (como pasa con un depósito en la mañana).
    .sort((a, b) =>
      a.date === b.date
        ? Math.sign(b.amountMinor) - Math.sign(a.amountMinor) || SOURCE_ORDER[a.source] - SOURCE_ORDER[b.source] || a.label.localeCompare(b.label)
        : a.date < b.date ? -1 : 1,
    );
  let balance = startMinor;
  let lowest = { balanceMinor: startMinor, date: today };
  let firstNegative: ProjectionStep | null = null;
  let totalIn = 0;
  let totalOut = 0;
  const steps: ProjectionStep[] = [];
  for (const e of sorted) {
    balance += e.amountMinor;
    if (!Number.isSafeInteger(balance)) throw new Error("Cantidad fuera de rango.");
    if (e.amountMinor > 0) totalIn += e.amountMinor;
    else totalOut -= e.amountMinor;
    const step = { ...e, balanceMinor: balance };
    steps.push(step);
    if (balance < lowest.balanceMinor) lowest = { balanceMinor: balance, date: e.date };
    if (balance < 0 && !firstNegative) firstNegative = step;
  }
  return { currency, startMinor, endMinor: balance, lowest, firstNegative, steps, totalInMinor: totalIn, totalOutMinor: totalOut };
}

/** Cambia una cantidad por un porcentaje entero (ej. −20) sin floats; redondea hacia abajo. */
export function applyPercent(amountMinor: number, pct: number): number {
  if (!Number.isInteger(pct)) throw new Error("Porcentaje inválido.");
  const v = (BigInt(amountMinor) * BigInt(100 + pct)) / BigInt(100);
  return Number(v);
}
