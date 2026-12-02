import type { Metadata } from "next";
import { CreditCard } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { DebtForm } from "@/components/phase4/debt-form";
import { DebtList, type DebtView } from "@/components/phase4/debt-list";
import { getUserContext, loadAccounts, loadDebts, toAccountOptions } from "@/lib/data/finance";
import { avalancheOrder, payoff } from "@/lib/finance/debt";
import { CURRENCY_CODES } from "@/lib/money";

export const metadata: Metadata = { title: "Deudas" };

export default async function DeudasPage() {
  const { primary, today } = await getUserContext();
  const [debts, accounts] = await Promise.all([loadDebts(), loadAccounts()]);
  const open = debts.filter((d) => d.balance_minor > 0);

  // Orden avalancha por moneda: la de interés más alto primero.
  const rankById = new Map<string, number>();
  for (const c of CURRENCY_CODES) {
    const withRate = open.filter((d) => d.currency === c && d.apr_bp != null);
    if (withRate.length < 2) continue;
    avalancheOrder(withRate.map((d) => ({ id: d.id, aprBp: d.apr_bp, balanceMinor: d.balance_minor, name: d.name }))).forEach((d, i) =>
      rankById.set(d.id, i + 1),
    );
  }

  const rows: DebtView[] = [...debts]
    .sort((a, b) => (rankById.get(a.id) ?? 99) - (rankById.get(b.id) ?? 99) || b.balance_minor - a.balance_minor)
    .map((d) => ({
      debt: d,
      rank: rankById.get(d.id) ?? null,
      payoff:
        d.balance_minor <= 0
          ? { status: "pagada" as const }
          : d.apr_bp != null && d.min_payment_minor != null
            ? payoff(d.balance_minor, d.apr_bp, d.min_payment_minor, today)
            : null,
    }));

  const totals = CURRENCY_CODES.map((c) => {
    const list = debts.filter((d) => d.currency === c);
    return {
      currency: c,
      count: list.length,
      owed: list.reduce((s, d) => s + d.balance_minor, 0),
      minimum: list.reduce((s, d) => s + (d.balance_minor > 0 ? (d.min_payment_minor ?? 0) : 0), 0),
    };
  }).filter((t) => t.count > 0);

  return (
    <>
      <PageHeader title="Deudas" subtitle="Lo que debes, cuánto llevas pagado y cuándo terminas." />
      {totals.length ? (
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          {totals.map((t) => (
            <section key={t.currency} className="rise rounded-[var(--radius-card)] bg-hero p-5 text-hero-ink shadow-card" aria-label={`Deuda total en ${t.currency}`}>
              <p className="text-sm text-hero-muted">Debes en total · {t.currency}</p>
              <p className="mt-1 font-display text-[30px] font-extrabold tracking-[-0.03em] text-lime">
                <MoneyText amountMinor={t.owed} currency={t.currency} codeClassName="text-hero-ink" />
              </p>
              <p className="mt-1 text-[13px] text-hero-muted">
                Pagos mínimos al mes <MoneyText amountMinor={t.minimum} currency={t.currency} className="font-semibold text-hero-ink" />
              </p>
            </section>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardHeader title="Tus deudas" eyebrow={rankById.size ? "Primero la de interés más alto" : undefined} />
          {rows.length ? (
            <DebtList rows={rows} accounts={toAccountOptions(accounts)} primary={primary} today={today} />
          ) : (
            <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
              <CreditCard size={18} className="mt-0.5 shrink-0" />
              Agrega tus tarjetas o préstamos y verás cuánto debes y cuándo terminas de pagar.
            </p>
          )}
          {rows.length ? (
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Las fechas e intereses son una estimación con interés mensual fijo. Tu banco puede calcular distinto.
            </p>
          ) : null}
        </Card>
        <Card>
          <CardHeader title={debts.length ? "Agregar otra deuda" : "Agrega tu primera deuda"} />
          <DebtForm primary={primary} />
        </Card>
      </div>
    </>
  );
}
