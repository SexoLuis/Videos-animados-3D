import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Receipt } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { MovementForm } from "@/components/finance/movement-form";
import { MovementList } from "@/components/finance/movement-list";
import { getUserContext, loadAccounts, loadMovements, toAccountOptions } from "@/lib/data/finance";
import { formatMonth, isMonthKey, monthKey, monthRange, shiftMonth } from "@/lib/dates";
import { categoryLabel } from "@/lib/finance/categories";
import { CURRENCY_CODES } from "@/lib/money";

export const metadata: Metadata = { title: "Movimientos" };

export default async function MovimientosPage({ searchParams }: PageProps<"/movimientos">) {
  const sp = await searchParams;
  const { today } = await getUserContext();
  const current = monthKey(today);
  const key = isMonthKey(sp.mes) && sp.mes <= current ? sp.mes : current;
  const { from, to } = monthRange(key);
  const [accounts, movements] = await Promise.all([loadAccounts(), loadMovements(from, to)]);
  // Para mostrar nombres de cuentas archivadas también.
  const options = toAccountOptions(accounts);

  const totals = CURRENCY_CODES.map((c) => {
    const list = movements.filter((m) => m.currency === c && m.kind !== "ajuste" && m.occurred_on <= today);
    const scheduledOut = -movements
      .filter((m) => m.currency === c && m.occurred_on > today && m.amount_minor < 0)
      .reduce((s, m) => s + m.amount_minor, 0);
    const income = list.filter((m) => m.kind === "ingreso").reduce((s, m) => s + m.amount_minor, 0);
    const spent = -list.filter((m) => m.kind === "gasto").reduce((s, m) => s + m.amount_minor, 0);
    const byCat = new Map<string, number>();
    for (const m of list) if (m.kind === "gasto") byCat.set(m.category, (byCat.get(m.category) ?? 0) - m.amount_minor);
    const top = [...byCat.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
    return { currency: c, income, spent, net: income - spent, top, count: list.length + (scheduledOut ? 1 : 0), scheduledOut };
  }).filter((t) => t.count > 0);

  return (
    <>
      <PageHeader title="Movimientos" subtitle="Todo lo que entra y sale de tus cuentas." />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="Registrar" />
            <MovementForm accounts={options} today={today} />
          </Card>
          {totals.map((t) => (
            <Card key={t.currency} aria-label={`Resumen ${t.currency}`}>
              <CardHeader title={`Resumen del mes · ${t.currency}`} />
              <dl className="grid grid-cols-3 gap-3">
                <div>
                  <dt className="text-[13px] text-muted">Entró</dt>
                  <dd className="mt-0.5 font-semibold"><MoneyText amountMinor={t.income} currency={t.currency} /></dd>
                </div>
                <div>
                  <dt className="text-[13px] text-muted">Salió</dt>
                  <dd className="mt-0.5 font-semibold"><MoneyText amountMinor={t.spent} currency={t.currency} /></dd>
                </div>
                <div>
                  <dt className="text-[13px] text-muted">Diferencia</dt>
                  <dd className={"mt-0.5 font-semibold " + (t.net < 0 ? "text-danger" : "text-accent-ink")}>
                    <MoneyText amountMinor={t.net} currency={t.currency} />
                  </dd>
                </div>
              </dl>
              {t.scheduledOut > 0 ? (
                <p className="mt-3 text-[13px] text-muted">
                  Programado para después de hoy: <MoneyText amountMinor={t.scheduledOut} currency={t.currency} className="font-semibold text-ink-2" />{" "}
                  (aún no se descuenta de tu saldo).
                </p>
              ) : null}
              {t.top.length ? (
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {t.top.map(([cat, amount]) => (
                    <li key={cat} className="flex items-center justify-between gap-3 text-sm">
                      <span className="truncate text-ink-2">{categoryLabel(cat)}</span>
                      <MoneyText amountMinor={amount} currency={t.currency} className="font-medium" />
                    </li>
                  ))}
                </ul>
              ) : null}
            </Card>
          ))}
        </div>
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <Link href={`/movimientos?mes=${shiftMonth(key, -1)}`} className="grid h-9 w-9 place-items-center rounded-full bg-surface-2 text-ink" aria-label="Mes anterior">
              <ChevronLeft size={18} />
            </Link>
            <h2 className="font-display text-[17px] font-bold first-letter:uppercase">{formatMonth(key)}</h2>
            {key < current ? (
              <Link href={`/movimientos?mes=${shiftMonth(key, 1)}`} className="grid h-9 w-9 place-items-center rounded-full bg-surface-2 text-ink" aria-label="Mes siguiente">
                <ChevronRight size={18} />
              </Link>
            ) : (
              <span className="h-9 w-9" />
            )}
          </div>
          {movements.length ? (
            <MovementList movements={movements} accounts={accounts} groupByDay today={today} />
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted">
              <Receipt size={16} /> No hay movimientos en este mes.
            </p>
          )}
        </Card>
      </div>
    </>
  );
}
