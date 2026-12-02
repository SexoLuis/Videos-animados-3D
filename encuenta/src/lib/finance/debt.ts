import { addMonthsClamped, type ISODate } from "@/lib/dates";

/**
 * Plan para terminar de pagar una deuda con un pago fijo mensual.
 * Interés mensual = saldo × tasa anual ÷ 12, en centavos enteros (redondeo a la mitad hacia arriba).
 * Es una estimación: el banco puede calcular el interés diario o cobrar comisiones.
 */
export type Payoff =
  | { status: "pagada" }
  | { status: "nunca"; firstMonthInterestMinor: number }
  | { status: "ok"; months: number; totalInterestMinor: number; totalPaidMinor: number; finishOn: ISODate };

export function monthlyInterest(balanceMinor: number, aprBp: number): number {
  const n = BigInt(balanceMinor) * BigInt(aprBp);
  const d = 120000n; // 10,000 (puntos base) × 12 meses
  return Number((n * 2n + d) / (2n * d));
}

export function payoff(balanceMinor: number, aprBp: number, paymentMinor: number, from: ISODate, maxMonths = 600): Payoff {
  if (balanceMinor <= 0) return { status: "pagada" };
  const first = monthlyInterest(balanceMinor, aprBp);
  if (paymentMinor <= first) return { status: "nunca", firstMonthInterestMinor: first };
  let balance = balanceMinor;
  let interest = 0;
  let paid = 0;
  let months = 0;
  while (balance > 0 && months < maxMonths) {
    const i = monthlyInterest(balance, aprBp);
    interest += i;
    balance += i;
    const pay = Math.min(paymentMinor, balance);
    balance -= pay;
    paid += pay;
    months++;
  }
  if (balance > 0) return { status: "nunca", firstMonthInterestMinor: first };
  return { status: "ok", months, totalInterestMinor: interest, totalPaidMinor: paid, finishOn: addMonthsClamped(from, months) };
}

/** Orden "avalancha": primero la tasa más alta (ahorra más intereses). Empate: menor saldo. */
export function avalancheOrder<T extends { aprBp: number | null; balanceMinor: number; name: string }>(debts: T[]): T[] {
  return [...debts].sort(
    (a, b) => (b.aprBp ?? 0) - (a.aprBp ?? 0) || a.balanceMinor - b.balanceMinor || a.name.localeCompare(b.name),
  );
}
