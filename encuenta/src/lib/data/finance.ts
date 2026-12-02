import "server-only";
import { cache } from "react";
import { getProfile, requireUser } from "@/lib/auth/session";
import { todayIn, type ISODate } from "@/lib/dates";
import { isCurrencyCode, type CurrencyCode } from "@/lib/money";
import type { AccountBalanceRow, DebtBalanceRow, GoalProgressRow, PlannedItemRow, TransactionRow } from "@/lib/database.types";
import type { ActiveReservation, PlannedItem, Settlement, Skip, OccurrenceContext } from "@/lib/finance/occurrences";

export type Account = Omit<AccountBalanceRow, "currency"> & { currency: CurrencyCode };
export type Movement = Omit<TransactionRow, "currency"> & { currency: CurrencyCode };

/** Contexto del usuario: perfil, hoy en su zona horaria y moneda principal. */
export const getUserContext = cache(async () => {
  const profile = await getProfile();
  const primary: CurrencyCode = isCurrencyCode(profile.primary_currency) ? profile.primary_currency : "USD";
  return { profile, primary, today: todayIn(profile.timezone) };
});

/** Cuentas activas con su saldo actual (inicial + movimientos) y lo apartado. */
export const loadAccounts = cache(async (): Promise<Account[]> => {
  const { supabase } = await requireUser();
  const { data, error } = await supabase
    .from("account_balances")
    .select("*")
    .eq("is_archived", false)
    .order("created_at", { ascending: true });
  if (error) throw new Error("No se pudieron cargar tus cuentas.");
  return (data ?? []).filter((a): a is Account => isCurrencyCode(a.currency));
});

function toItem(r: PlannedItemRow): PlannedItem | null {
  if (!isCurrencyCode(r.currency)) return null;
  return {
    id: r.id,
    direction: r.direction,
    name: r.name,
    category: r.category,
    amountMinor: r.amount_minor,
    currency: r.currency,
    frequency: r.frequency,
    startOn: r.start_on,
    endOn: r.end_on,
    accountId: r.account_id,
    priority: r.priority,
    isEssential: r.is_essential,
    isActive: r.is_active,
    notes: r.notes,
  };
}

export const loadPlannedItems = cache(async (): Promise<PlannedItem[]> => {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from("planned_items").select("*").order("created_at", { ascending: true });
  if (error) throw new Error("No se pudieron cargar tus pagos programados.");
  return (data ?? []).map(toItem).filter((x): x is PlannedItem => x !== null);
});

/** Movimientos registrados, reservas activas y omisiones que afectan un rango de fechas. */
export const loadOccurrenceContext = cache(async (from: ISODate, to: ISODate): Promise<OccurrenceContext> => {
  const { supabase } = await requireUser();
  const { today } = await getUserContext();
  const [tx, res, skips] = await Promise.all([
    supabase
      .from("transactions")
      .select("id, planned_item_id, due_on, amount_minor, occurred_on, account_id")
      .not("planned_item_id", "is", null)
      .gte("due_on", from)
      .lte("due_on", to),
    supabase
      .from("reservations")
      .select("id, planned_item_id, due_on, amount_minor, account_id")
      .eq("status", "activa"),
    supabase.from("planned_item_skips").select("item_id, due_on").gte("due_on", from).lte("due_on", to),
  ]);
  if (tx.error || res.error || skips.error) throw new Error("No se pudo cargar tu calendario de pagos.");
  const settlements: Settlement[] = (tx.data ?? []).map((t) => ({
    id: t.id,
    itemId: t.planned_item_id!,
    dueOn: t.due_on!,
    amountMinor: Math.abs(t.amount_minor),
    occurredOn: t.occurred_on,
    accountId: t.account_id,
  }));
  const reservations: ActiveReservation[] = (res.data ?? []).map((r) => ({
    id: r.id,
    itemId: r.planned_item_id,
    dueOn: r.due_on,
    amountMinor: r.amount_minor,
    accountId: r.account_id,
  }));
  const skipList: Skip[] = (skips.data ?? []).map((s) => ({ itemId: s.item_id, dueOn: s.due_on }));
  return { today, settlements, reservations, skips: skipList };
});

/** Todas las reservas activas (para lo comprometido por moneda). */
export const loadActiveReservations = cache(async () => {
  const { supabase } = await requireUser();
  const { data, error } = await supabase
    .from("reservations")
    .select("id, currency, amount_minor, account_id")
    .eq("status", "activa");
  if (error) throw new Error("No se pudieron cargar tus reservas.");
  return (data ?? [])
    .filter((r) => isCurrencyCode(r.currency))
    .map((r) => ({ id: r.id, currency: r.currency as CurrencyCode, amountMinor: r.amount_minor, status: "activa" as const, accountId: r.account_id }));
});

export async function loadMovements(from: ISODate, to: ISODate, limit = 500): Promise<Movement[]> {
  const { supabase } = await requireUser();
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .gte("occurred_on", from)
    .lte("occurred_on", to)
    .order("occurred_on", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error("No se pudieron cargar tus movimientos.");
  return (data ?? []).filter((m): m is Movement => isCurrencyCode(m.currency));
}

/** Opciones de cuenta para formularios: lo libre = saldo − apartado. */
export function toAccountOptions(accounts: Account[]) {
  return accounts.map((a) => ({ id: a.id, name: a.name, currency: a.currency, freeMinor: a.balance_minor - a.reserved_minor - a.scheduled_out_minor - a.goals_minor }));
}

export type Debt = Omit<DebtBalanceRow, "currency"> & { currency: CurrencyCode };
export type Goal = Omit<GoalProgressRow, "currency"> & { currency: CurrencyCode };

export const loadDebts = cache(async (): Promise<Debt[]> => {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from("debt_balances").select("*").order("created_at", { ascending: true });
  if (error) throw new Error("No se pudieron cargar tus deudas.");
  return (data ?? []).filter((d): d is Debt => isCurrencyCode(d.currency));
});

export const loadGoals = cache(async (): Promise<Goal[]> => {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from("goal_progress").select("*").order("created_at", { ascending: true });
  if (error) throw new Error("No se pudieron cargar tus metas.");
  return (data ?? []).filter((g): g is Goal => isCurrencyCode(g.currency));
});
