import "server-only";
import { requireUser, getProfile } from "@/lib/auth/session";
import { computeSnapshot, orderByPrimary } from "@/lib/finance/snapshot";
import { isCurrencyCode, type CurrencyCode } from "@/lib/money";
import type { ActivityLogRow, FinancialAccountRow } from "@/lib/database.types";

export type DashboardData = Awaited<ReturnType<typeof loadDashboard>>;

export async function loadDashboard() {
  const { supabase } = await requireUser();
  const profile = await getProfile();

  const [accountsRes, activityRes] = await Promise.all([
    supabase
      .from("financial_accounts")
      .select("*")
      .eq("is_archived", false)
      .order("created_at", { ascending: true }),
    supabase.from("activity_log").select("*").order("created_at", { ascending: false }).limit(8),
  ]);

  if (accountsRes.error) throw new Error("No se pudieron cargar tus cuentas.");

  const accounts = (accountsRes.data ?? []).filter((a): a is FinancialAccountRow & { currency: CurrencyCode } =>
    isCurrencyCode(a.currency),
  );
  const primary: CurrencyCode = isCurrencyCode(profile.primary_currency) ? profile.primary_currency : "USD";

  // Fase 1: aún no hay reservas registradas (llegan en la Fase 2 con las obligaciones).
  const snapshots = orderByPrimary(
    computeSnapshot(
      accounts.map((a) => ({ id: a.id, currency: a.currency, balanceMinor: a.opening_balance_minor })),
      [],
    ),
    primary,
  );

  return {
    profile,
    primary,
    accounts,
    snapshots,
    activity: (activityRes.data ?? []) as ActivityLogRow[],
  };
}
