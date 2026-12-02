import { type CurrencyCode } from "@/lib/money/currencies";
import { type Money, add, money, subtract, zero } from "@/lib/money/money";

/**
 * Fotografía financiera por moneda.
 *
 *   total        = saldo registrado en las cuentas (lo que realmente tienes).
 *   comprometido = dinero APARTADO para obligaciones/metas (reservas activas).
 *                  Una reserva NO reduce el saldo: el dinero sigue en tu cuenta.
 *   disponible   = total − comprometido  → lo que puedes gastar sin afectar compromisos.
 *
 * Reglas:
 *   * Nunca se mezclan monedas: cada moneda tiene su propia fotografía.
 *   * Cada reserva se cuenta UNA sola vez (se deduplica por id).
 *   * Las reservas liberadas o ya pagadas no cuentan como comprometidas
 *     (el pago ya redujo el saldo de la cuenta).
 */
export type AccountBalance = { id: string; currency: CurrencyCode; balanceMinor: number; isArchived?: boolean };

export type ReservationStatus = "activa" | "liberada" | "pagada";
export type Reservation = { id: string; currency: CurrencyCode; amountMinor: number; status: ReservationStatus };

export type CurrencySnapshot = {
  currency: CurrencyCode;
  total: Money;
  committed: Money;
  available: Money;
  /** Hay más dinero apartado que el saldo registrado. */
  overCommitted: boolean;
  accountCount: number;
};

export function computeSnapshot(
  accounts: readonly AccountBalance[],
  reservations: readonly Reservation[] = [],
): CurrencySnapshot[] {
  const byCurrency = new Map<CurrencyCode, { total: Money; committed: Money; accountCount: number }>();
  const ensure = (c: CurrencyCode) => {
    let entry = byCurrency.get(c);
    if (!entry) {
      entry = { total: zero(c), committed: zero(c), accountCount: 0 };
      byCurrency.set(c, entry);
    }
    return entry;
  };

  for (const acc of accounts) {
    if (acc.isArchived) continue;
    const entry = ensure(acc.currency);
    entry.total = add(entry.total, money(acc.balanceMinor, acc.currency));
    entry.accountCount += 1;
  }

  const seen = new Set<string>();
  for (const r of reservations) {
    if (r.status !== "activa" || seen.has(r.id)) continue;
    if (r.amountMinor < 0) throw new Error("Una reserva no puede ser negativa.");
    seen.add(r.id);
    const entry = ensure(r.currency);
    entry.committed = add(entry.committed, money(r.amountMinor, r.currency));
  }

  return [...byCurrency.entries()]
    .map(([currency, e]) => {
      const available = subtract(e.total, e.committed);
      return {
        currency,
        total: e.total,
        committed: e.committed,
        available,
        overCommitted: e.committed.amountMinor > e.total.amountMinor,
        accountCount: e.accountCount,
      };
    })
    .sort((a, b) => a.currency.localeCompare(b.currency));
}

/** Ordena para que la moneda principal del usuario aparezca primero. */
export function orderByPrimary(snaps: CurrencySnapshot[], primary: CurrencyCode): CurrencySnapshot[] {
  return [...snaps].sort((a, b) => (a.currency === primary ? -1 : b.currency === primary ? 1 : 0));
}
