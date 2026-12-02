import type { Metadata } from "next";
import { PiggyBank } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { GoalForm } from "@/components/phase4/goal-form";
import { GoalList, type GoalView } from "@/components/phase4/goal-list";
import { loadAccounts, loadGoals, getUserContext, toAccountOptions } from "@/lib/data/finance";
import { parts } from "@/lib/dates";
import { CURRENCY_CODES } from "@/lib/money";

export const metadata: Metadata = { title: "Ahorros" };

/** Meses completos que quedan hasta la fecha meta (mínimo 1 si aún no llega). */
function monthsUntil(today: string, target: string): number {
  if (target < today) return 0;
  const a = parts(today);
  const b = parts(target);
  return Math.max(1, (b.y - a.y) * 12 + (b.m - a.m));
}

export default async function AhorrosPage() {
  const { today } = await getUserContext();
  const [goals, accounts] = await Promise.all([loadGoals(), loadAccounts()]);
  const active = goals.filter((g) => g.is_active);
  const names = new Map(accounts.map((a) => [a.id, a.name]));

  const rows: GoalView[] = active.map((g) => {
    const missing = Math.max(0, g.target_minor - g.saved_minor);
    const left = g.target_date ? monthsUntil(today, g.target_date) : null;
    return {
      goal: g,
      accountName: names.get(g.account_id) ?? "otra cuenta",
      monthsLeft: left,
      // Redondeo hacia arriba en centavos enteros para no quedarse corto.
      monthlyNeededMinor: left && left > 0 ? Math.ceil(missing / left) : null,
    };
  });

  const totals = CURRENCY_CODES.map((c) => {
    const list = active.filter((g) => g.currency === c);
    return { currency: c, count: list.length, saved: list.reduce((s, g) => s + g.saved_minor, 0), target: list.reduce((s, g) => s + g.target_minor, 0) };
  }).filter((t) => t.count > 0);

  return (
    <>
      <PageHeader title="Ahorros" subtitle="Metas con dinero apartado. Sigue en tu cuenta, pero ya no lo cuentas como libre." />
      {totals.length ? (
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          {totals.map((t) => (
            <section key={t.currency} className="rise rounded-[var(--radius-card)] bg-hero p-5 text-hero-ink shadow-card" aria-label={`Ahorrado en ${t.currency}`}>
              <p className="text-sm text-hero-muted">Ahorrado para tus metas · {t.currency}</p>
              <p className="mt-1 font-display text-[30px] font-extrabold tracking-[-0.03em] text-lime">
                <MoneyText amountMinor={t.saved} currency={t.currency} codeClassName="text-hero-ink" />
              </p>
              <p className="mt-1 text-[13px] text-hero-muted">
                De <MoneyText amountMinor={t.target} currency={t.currency} className="font-semibold text-hero-ink" /> en {t.count} meta{t.count === 1 ? "" : "s"}
              </p>
            </section>
          ))}
        </div>
      ) : null}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardHeader title="Tus metas" />
          {rows.length ? (
            <GoalList rows={rows} />
          ) : (
            <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
              <PiggyBank size={18} className="mt-0.5 shrink-0" />
              Crea una meta y aparta dinero para ella. Así no lo gastas sin darte cuenta.
            </p>
          )}
        </Card>
        <Card>
          <CardHeader title={rows.length ? "Nueva meta" : "Crea tu primera meta"} />
          <GoalForm accounts={toAccountOptions(accounts)} />
        </Card>
      </div>
    </>
  );
}
