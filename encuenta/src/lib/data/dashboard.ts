import "server-only";
import { requireUser } from "@/lib/auth/session";
import { computeSnapshot, orderByPrimary } from "@/lib/finance/snapshot";
import { buildOccurrences } from "@/lib/finance/occurrences";
import { addDays, monthKey, monthRange } from "@/lib/dates";
import { CURRENCY_CODES } from "@/lib/money";
import type { ActivityLogRow } from "@/lib/database.types";
import { convert } from "@/lib/finance/fx";
import { loadRate } from "./fx";
import {
  getUserContext,
  loadAccounts,
  loadActiveReservations,
  loadMovements,
  loadOccurrenceContext,
  loadPlannedItems,
  toAccountOptions,
} from "./finance";

export type DashboardData = Awaited<ReturnType<typeof loadDashboard>>;

export async function loadDashboard() {
  const { supabase } = await requireUser();
  const { profile, primary, today } = await getUserContext();
  const windowDays = profile.upcoming_window_days;
  const from = addDays(today, -60);
  const to = addDays(today, windowDays);
  const month = monthRange(monthKey(today));

  const [accounts, reservations, items, ctx, movements, activityRes, rate] = await Promise.all([
    loadAccounts(),
    loadActiveReservations(),
    loadPlannedItems(),
    loadOccurrenceContext(from, to),
    loadMovements(month.from, month.to),
    supabase.from("activity_log").select("*").order("created_at", { ascending: false }).limit(8),
    loadRate(),
  ]);

  // Disponible = saldo actual − dinero apartado (cada reserva cuenta una sola vez).
  const snapshots = orderByPrimary(
    computeSnapshot(
      accounts.map((a) => ({ id: a.id, currency: a.currency, balanceMinor: a.balance_minor })),
      [
        ...reservations,
        // Gastos con fecha futura: comprometen dinero sin tocar el saldo hasta su día.
        ...accounts
          .filter((a) => a.scheduled_out_minor > 0)
          .map((a) => ({ id: `programado:${a.id}`, currency: a.currency, amountMinor: a.scheduled_out_minor, status: "activa" as const })),
        // Dinero guardado en metas de ahorro: sigue en la cuenta pero no está libre.
        ...accounts
          .filter((a) => a.goals_minor > 0)
          .map((a) => ({ id: `meta:${a.id}`, currency: a.currency, amountMinor: a.goals_minor, status: "activa" as const })),
      ],
    ),
    primary,
  );

  // Suma de USD + MXN en la moneda principal, solo con un tipo de cambio identificado (fuente y fecha).
  const combined =
    snapshots.length > 1 && rate
      ? {
          currency: primary,
          totalMinor: snapshots.reduce((s, x) => s + convert(x.total.amountMinor, x.currency, primary, rate), 0),
          availableMinor: snapshots.reduce((s, x) => s + convert(x.available.amountMinor, x.currency, primary, rate), 0),
          rate,
        }
      : null;

  const occurrences = buildOccurrences(items, from, to, ctx);
  const open = occurrences.filter((o) => !o.settlement && o.state !== "omitido");
  const upcomingPayments = open.filter((o) => o.item.direction === "pago").slice(0, 6);
  const expectedIncome = open.filter((o) => o.item.direction === "ingreso" && o.dueOn >= today).slice(0, 3);
  const lateIncome = open.filter((o) => o.item.direction === "ingreso" && o.overdue);

  const alerts = {
    overdue: open.filter((o) => o.item.direction === "pago" && o.overdue),
    unfunded: open.filter((o) => o.item.direction === "pago" && !o.overdue && o.missingMinor > 0),
    lateIncome,
  };

  const applied = movements.filter((m) => m.occurred_on <= today);
  const monthly = CURRENCY_CODES.map((c) => {
    const list = applied.filter((m) => m.currency === c);
    return {
      currency: c,
      income: list.filter((m) => m.kind === "ingreso").reduce((s, m) => s + m.amount_minor, 0),
      spent: -list.filter((m) => m.kind === "gasto").reduce((s, m) => s + m.amount_minor, 0),
      count: list.filter((m) => m.kind !== "ajuste").length,
    };
  }).filter((m) => m.count > 0);

  const lastIncome = applied.find((m) => m.kind === "ingreso") ?? null;
  const scheduled = movements.filter((m) => m.occurred_on > today);

  return {
    profile,
    primary,
    today,
    windowDays,
    accounts,
    accountOptions: toAccountOptions(accounts),
    snapshots,
    combined,
    upcomingPayments,
    expectedIncome,
    alerts,
    monthly,
    lastIncome,
    scheduled,
    hasPlannedItems: items.length > 0,
    activity: (activityRes.data ?? []) as ActivityLogRow[],
  };
}
