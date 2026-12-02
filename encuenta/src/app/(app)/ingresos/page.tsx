import type { Metadata } from "next";
import Link from "next/link";
import { Wallet } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { OccurrenceRow } from "@/components/finance/occurrence-row";
import { PlannedItemForm } from "@/components/finance/planned-item-form";
import { PlannedItemList } from "@/components/finance/planned-item-list";
import { MovementList } from "@/components/finance/movement-list";
import { getUserContext, loadAccounts, loadMovements, loadOccurrenceContext, loadPlannedItems, toAccountOptions } from "@/lib/data/finance";
import { buildOccurrences } from "@/lib/finance/occurrences";
import { nextOccurrence } from "@/lib/finance/schedule";
import { addDays, monthKey, monthRange, formatMonth } from "@/lib/dates";
import { CURRENCY_CODES } from "@/lib/money";

export const metadata: Metadata = { title: "Mis ingresos" };

export default async function IngresosPage() {
  const { primary, today } = await getUserContext();
  const from = addDays(today, -30);
  const to = addDays(today, 35);
  const month = monthRange(monthKey(today));
  const [accounts, allItems, ctx, movements] = await Promise.all([
    loadAccounts(),
    loadPlannedItems(),
    loadOccurrenceContext(from, to),
    loadMovements(month.from, month.to),
  ]);
  const items = allItems.filter((i) => i.direction === "ingreso");
  const options = toAccountOptions(accounts);
  const occurrences = buildOccurrences(items, from, to, ctx).filter(
    (o) => o.overdue || o.dueOn >= today || o.dueOn >= addDays(today, -7),
  );
  const nextDates = Object.fromEntries(items.map((i) => [i.id, nextOccurrence(i, today)]));
  const received = movements.filter((m) => m.kind === "ingreso" && m.occurred_on <= today);
  const totals = CURRENCY_CODES.map((c) => ({
    currency: c,
    total: received.filter((m) => m.currency === c).reduce((s, m) => s + m.amount_minor, 0),
  })).filter((t) => t.total > 0);

  return (
    <>
      <PageHeader title="Mis ingresos" subtitle="Tus cheques y lo que esperas recibir. Lo esperado no cuenta como dinero hasta que llega." />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="Recibido este mes" eyebrow={formatMonth(monthKey(today))} />
            {totals.length ? (
              <div className="mb-4 flex flex-wrap gap-x-8 gap-y-2">
                {totals.map((t) => (
                  <p key={t.currency} className="font-display text-[26px] font-extrabold tracking-[-0.03em]">
                    <MoneyText amountMinor={t.total} currency={t.currency} />
                  </p>
                ))}
              </div>
            ) : (
              <p className="mb-2 text-sm text-muted">Todavía no registras ingresos este mes.</p>
            )}
            {received.length ? <MovementList movements={received} accounts={accounts} today={today} /> : null}
          </Card>
          <Card>
            <CardHeader title="Próximos ingresos esperados" />
            {occurrences.length ? (
              <ul className="divide-y divide-line">
                {occurrences.map((o) => (
                  <OccurrenceRow key={o.key} occ={o} accounts={options} today={today} />
                ))}
              </ul>
            ) : (
              <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
                <Wallet size={18} className="mt-0.5 shrink-0" />
                {items.length
                  ? "No esperas ingresos en los próximos días."
                  : "Agrega tu cheque o ingreso fijo para ver cuándo llega el próximo. Cuando llegue, toca “Ya llegó”."}
              </p>
            )}
          </Card>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title={items.length ? "Agregar otro ingreso fijo" : "Agrega tu ingreso fijo"} />
            <PlannedItemForm direction="ingreso" accounts={options} primary={primary} today={today} />
          </Card>
          {items.length ? (
            <Card>
              <CardHeader title="Tus ingresos fijos" />
              <PlannedItemList items={items} nextDates={nextDates} accounts={options} primary={primary} today={today} />
            </Card>
          ) : null}
          <p className="px-1 text-[13px] text-muted">
            ¿Un ingreso que no se repite? Regístralo en{" "}
            <Link href="/movimientos" className="font-semibold text-accent-ink hover:underline">Movimientos</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
