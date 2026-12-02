import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Info } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { getUserContext, loadAccounts, loadDebts, loadMovements } from "@/lib/data/finance";
import { loadRate } from "@/lib/data/fx";
import { categoryLabel } from "@/lib/finance/categories";
import { FX_SOURCE_LABEL, convert, formatRate } from "@/lib/finance/fx";
import { formatShort, monthKey, monthRange, shiftMonth } from "@/lib/dates";
import { CURRENCY_CODES, type CurrencyCode } from "@/lib/money";

export const metadata: Metadata = { title: "Reportes" };

const MONTHS = 6;
const shortFmt = new Intl.DateTimeFormat("es-MX", { month: "short", year: "2-digit", timeZone: "UTC" });
/** "2026-12" → "dic 26" */
const shortMonth = (key: string) => shortFmt.format(new Date(`${key}-01T00:00:00Z`)).replace(".", "");

export default async function ReportesPage() {
  const { primary, today } = await getUserContext();
  const current = monthKey(today);
  const firstKey = shiftMonth(current, -(MONTHS - 1));
  const [movements, accounts, debts, rate] = await Promise.all([
    loadMovements(monthRange(firstKey).from, today, 10000),
    loadAccounts(),
    loadDebts(),
    loadRate(),
  ]);
  const months = Array.from({ length: MONTHS }, (_, i) => shiftMonth(firstKey, i)).reverse();
  const used = CURRENCY_CODES.filter((c) => movements.some((m) => m.currency === c) || accounts.some((a) => a.currency === c));
  const ordered = [...used].sort((a) => (a === primary ? -1 : 1));

  // Patrimonio = dinero en cuentas − lo que debes, por moneda.
  const worth = ordered.map((c) => {
    const cash = accounts.filter((a) => a.currency === c).reduce((s, a) => s + a.balance_minor, 0);
    const owed = debts.filter((d) => d.currency === c).reduce((s, d) => s + d.balance_minor, 0);
    return { currency: c, cash, owed, net: cash - owed };
  });
  const combinedNet = worth.length > 1 && rate ? worth.reduce((s, w) => s + convert(w.net, w.currency, primary, rate), 0) : null;

  return (
    <>
      <PageHeader title="Reportes" subtitle={`Tus últimos ${MONTHS} meses: cuánto entra, cuánto sale y en qué se va.`} />
      {!movements.length && !accounts.length ? (
        <Card>
          <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
            <BarChart3 size={18} className="mt-0.5 shrink-0" />
            Cuando registres ingresos y gastos, aquí verás tus números por mes.
          </p>
        </Card>
      ) : (
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader title="Lo que tienes menos lo que debes" eyebrow="Patrimonio" />
            <div className="grid gap-4 sm:grid-cols-2">
              {worth.map((w) => (
                <div key={w.currency} className="rounded-xl bg-surface-2 p-4">
                  <p className="text-sm text-muted">{w.currency}</p>
                  <p className="mt-1 font-display text-[26px] font-extrabold tracking-[-0.03em]">
                    <MoneyText amountMinor={w.net} currency={w.currency} className={w.net < 0 ? "text-danger" : undefined} />
                  </p>
                  <p className="text-[13px] text-muted">
                    En cuentas <MoneyText amountMinor={w.cash} currency={w.currency} className="font-medium text-ink-2" /> · deudas{" "}
                    <MoneyText amountMinor={w.owed} currency={w.currency} className="font-medium text-ink-2" />
                  </p>
                </div>
              ))}
            </div>
            {worth.length > 1 ? (
              combinedNet !== null && rate ? (
                <p className="mt-4 text-sm text-ink-2">
                  Todo junto ≈ <MoneyText amountMinor={combinedNet} currency={primary} className="font-semibold" />
                  <span className="block text-xs text-muted">
                    1 USD = {formatRate(rate.ratePpm)} MXN · {FX_SOURCE_LABEL[rate.source]} · {formatShort(rate.date)}
                  </span>
                </p>
              ) : (
                <p className="mt-4 flex items-start gap-2 text-[13px] text-muted">
                  <Info size={15} className="mt-0.5 shrink-0" />
                  La suma de USD y MXN está pendiente: falta un tipo de cambio.{" "}
                  <Link href="/configuracion#tipo-de-cambio" className="font-semibold text-accent-ink hover:underline">Agregar uno</Link>
                </p>
              )
            ) : null}
          </Card>

          {ordered.map((c) => (
            <CurrencyReport key={c} currency={c} months={months} current={current} movements={movements.filter((m) => m.currency === c && m.occurred_on <= today)} />
          ))}
        </div>
      )}
    </>
  );
}

function CurrencyReport({
  currency,
  months,
  current,
  movements,
}: {
  currency: CurrencyCode;
  months: string[];
  current: string;
  movements: { kind: string; amount_minor: number; occurred_on: string; category: string }[];
}) {
  const rows = months.map((k) => {
    const list = movements.filter((m) => m.occurred_on.startsWith(k));
    const income = list.filter((m) => m.kind === "ingreso").reduce((s, m) => s + m.amount_minor, 0);
    const spent = -list.filter((m) => m.kind === "gasto").reduce((s, m) => s + m.amount_minor, 0);
    return { key: k, income, spent, net: income - spent, count: list.filter((m) => m.kind !== "ajuste").length };
  }).filter((r) => r.count > 0);
  const byCat = new Map<string, number>();
  for (const m of movements) if (m.kind === "gasto") byCat.set(m.category, (byCat.get(m.category) ?? 0) - m.amount_minor);
  const cats = [...byCat.entries()].sort((a, b) => b[1] - a[1]);
  const totalSpent = cats.reduce((s, [, v]) => s + v, 0);
  const max = cats[0]?.[1] ?? 0;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader title={`Por mes · ${currency}`} />
        {rows.length ? (
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] sm:text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.06em] text-muted">
                <th className="pb-2 font-medium">Mes</th>
                <th className="pb-2 text-right font-medium">Entró</th>
                <th className="pb-2 text-right font-medium">Salió</th>
                <th className="pb-2 text-right font-medium">Quedó</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.key}>
                  <td className="py-2.5 pr-2 whitespace-nowrap first-letter:uppercase">{shortMonth(r.key)}{r.key === current ? <span className="text-muted"> (va)</span> : null}</td>
                  <td className="py-2.5 pl-2 text-right"><MoneyText amountMinor={r.income} currency={currency} /></td>
                  <td className="py-2.5 pl-2 text-right"><MoneyText amountMinor={r.spent} currency={currency} /></td>
                  <td className={`py-2.5 pl-2 text-right font-semibold ${r.net < 0 ? "text-danger" : ""}`}>
                    <MoneyText amountMinor={r.net} currency={currency} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        ) : (
          <p className="text-sm text-muted">Sin ingresos ni gastos en estos meses.</p>
        )}
      </Card>
      <Card>
        <CardHeader title={`En qué se va · ${currency}`} eyebrow={`Gastos de ${MONTHS} meses`} />
        {cats.length ? (
          <ul className="flex flex-col gap-3">
            {cats.map(([cat, v]) => (
              <li key={cat}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="truncate">{categoryLabel(cat)}</span>
                  <span className="shrink-0">
                    <MoneyText amountMinor={v} currency={currency} className="font-semibold" />
                    <span className="ml-1.5 text-xs text-muted">{totalSpent ? Math.round((v * 100) / totalSpent) : 0}%</span>
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-surface-2" aria-hidden>
                  <div className="h-full rounded-full bg-accent" style={{ width: `${max ? Math.max(2, Math.round((v * 100) / max)) : 0}%` }} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">Sin gastos en estos meses.</p>
        )}
      </Card>
    </div>
  );
}
