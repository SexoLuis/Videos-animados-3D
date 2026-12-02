import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { OccurrenceRow } from "@/components/finance/occurrence-row";
import { PlannedItemForm } from "@/components/finance/planned-item-form";
import { PlannedItemList } from "@/components/finance/planned-item-list";
import { getUserContext, loadAccounts, loadOccurrenceContext, loadPlannedItems, toAccountOptions } from "@/lib/data/finance";
import { buildOccurrences } from "@/lib/finance/occurrences";
import { nextOccurrence } from "@/lib/finance/schedule";
import { addDays } from "@/lib/dates";
import { CURRENCY_CODES } from "@/lib/money";

export const metadata: Metadata = { title: "Mis obligaciones" };

const AHEAD_DAYS = 35;

export default async function ObligacionesPage() {
  const { primary, today } = await getUserContext();
  const from = addDays(today, -60);
  const to = addDays(today, AHEAD_DAYS);
  const [accounts, allItems, ctx] = await Promise.all([loadAccounts(), loadPlannedItems(), loadOccurrenceContext(from, to)]);
  const items = allItems.filter((i) => i.direction === "pago");
  const options = toAccountOptions(accounts);

  const recentFrom = addDays(today, -7);
  const occurrences = buildOccurrences(items, from, to, ctx).filter(
    (o) => o.overdue || o.dueOn >= today || (o.dueOn >= recentFrom && (o.state === "pagado" || o.state === "omitido")),
  );
  const nextDates = Object.fromEntries(items.map((i) => [i.id, nextOccurrence(i, today)]));

  // Resumen por moneda de lo que falta pagar en la ventana.
  const summary = CURRENCY_CODES.map((c) => {
    const open = occurrences.filter((o) => o.item.currency === c && (o.overdue || o.dueOn >= today) && !o.settlement && o.state !== "omitido");
    return {
      currency: c,
      count: open.length,
      total: open.reduce((s, o) => s + o.item.amountMinor, 0),
      reserved: open.reduce((s, o) => s + o.reservedMinor, 0),
      missing: open.reduce((s, o) => s + o.missingMinor, 0),
    };
  }).filter((s) => s.count > 0);

  return (
    <>
      <PageHeader title="Mis obligaciones" subtitle="Renta, servicios, envíos, préstamos y todo lo que pagas seguido." />

      {summary.length ? (
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          {summary.map((s) => (
            <section key={s.currency} className="rise rounded-[var(--radius-card)] bg-hero p-5 text-hero-ink shadow-card" aria-label={`Por pagar en ${s.currency}`}>
              <p className="text-sm text-hero-muted">Por pagar en los próximos {AHEAD_DAYS} días · {s.currency}</p>
              <p className="mt-1 font-display text-[30px] font-extrabold tracking-[-0.03em] text-lime">
                <MoneyText amountMinor={s.total} currency={s.currency} codeClassName="text-hero-ink" />
              </p>
              <p className="mt-1 text-[13px] text-hero-muted">
                Apartado <MoneyText amountMinor={s.reserved} currency={s.currency} className="font-semibold text-hero-ink" /> · falta apartar{" "}
                <MoneyText amountMinor={s.missing} currency={s.currency} className="font-semibold text-hero-ink" />
              </p>
            </section>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="Próximos pagos" eyebrow={`Vencidos y próximos ${AHEAD_DAYS} días`} />
            {occurrences.length ? (
              <ul className="divide-y divide-line">
                {occurrences.map((o) => (
                  <OccurrenceRow key={o.key} occ={o} accounts={options} today={today} />
                ))}
              </ul>
            ) : (
              <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
                <CalendarClock size={18} className="mt-0.5 shrink-0" />
                {items.length ? "No tienes pagos en los próximos días." : "Agrega tus pagos fijos y aquí verás cuándo vence cada uno y cuánto llevas apartado."}
              </p>
            )}
          </Card>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title={items.length ? "Agregar otro pago" : "Agrega tu primer pago"} />
            <PlannedItemForm direction="pago" accounts={options} primary={primary} today={today} />
          </Card>
          {items.length ? (
            <Card>
              <CardHeader title="Tus pagos fijos" eyebrow={`${items.length} registrado${items.length === 1 ? "" : "s"}`} />
              <PlannedItemList items={items} nextDates={nextDates} accounts={options} primary={primary} today={today} />
            </Card>
          ) : null}
        </div>
      </div>
    </>
  );
}
