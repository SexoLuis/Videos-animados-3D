import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { OccurrenceRow } from "@/components/finance/occurrence-row";
import { getUserContext, loadAccounts, loadOccurrenceContext, loadPlannedItems, toAccountOptions } from "@/lib/data/finance";
import { buildOccurrences, type Occurrence } from "@/lib/finance/occurrences";
import { addDays, formatLong, formatMonth, isMonthKey, monthKey, monthRange, parts, shiftMonth } from "@/lib/dates";
import { cx } from "@/components/ui/cx";
import { MoneyText } from "@/components/ui/money";
import { CURRENCY_CODES } from "@/lib/money";

export const metadata: Metadata = { title: "Calendario" };

const WEEKDAYS = ["L", "M", "M", "J", "V", "S", "D"];

export default async function CalendarioPage({ searchParams }: PageProps<"/calendario">) {
  const sp = await searchParams;
  const { today } = await getUserContext();
  const key = isMonthKey(sp.mes) ? sp.mes : monthKey(today);
  const { from, to } = monthRange(key);
  const [accounts, items, ctx] = await Promise.all([loadAccounts(), loadPlannedItems(), loadOccurrenceContext(from, to)]);
  const options = toAccountOptions(accounts);
  const occ = buildOccurrences(items, from, to, ctx);
  const byDay = new Map<string, Occurrence[]>();
  for (const o of occ) byDay.set(o.dueOn, [...(byDay.get(o.dueOn) ?? []), o]);

  // Cuadrícula con semanas que empiezan en lunes.
  const lead = (parts(from).dow + 6) % 7;
  const cells: (string | null)[] = [...Array(lead).fill(null)];
  for (let d = from; d <= to; d = addDays(d, 1)) cells.push(d);
  while (cells.length % 7) cells.push(null);

  const totals = CURRENCY_CODES.map((c) => {
    const list = occ.filter((o) => o.item.currency === c && o.state !== "omitido");
    return {
      currency: c,
      pagos: list.filter((o) => o.item.direction === "pago").reduce((s, o) => s + (o.settlement?.amountMinor ?? o.item.amountMinor), 0),
      ingresos: list.filter((o) => o.item.direction === "ingreso").reduce((s, o) => s + (o.settlement?.amountMinor ?? o.item.amountMinor), 0),
    };
  }).filter((t) => t.pagos || t.ingresos);

  return (
    <>
      <PageHeader title="Calendario" subtitle="Cuándo vence cada pago y cuándo llega cada ingreso." />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_1fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <Link href={`/calendario?mes=${shiftMonth(key, -1)}`} className="grid h-9 w-9 place-items-center rounded-full bg-surface-2" aria-label="Mes anterior">
              <ChevronLeft size={18} />
            </Link>
            <h2 className="font-display text-[17px] font-bold first-letter:uppercase">{formatMonth(key)}</h2>
            <Link href={`/calendario?mes=${shiftMonth(key, 1)}`} className="grid h-9 w-9 place-items-center rounded-full bg-surface-2" aria-label="Mes siguiente">
              <ChevronRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted" aria-hidden>
            {WEEKDAYS.map((d, i) => (
              <span key={i} className="py-1">{d}</span>
            ))}
          </div>
          <ol className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              if (!d) return <li key={`x${i}`} aria-hidden />;
              const list = byDay.get(d) ?? [];
              const overdue = list.some((o) => o.overdue && o.item.direction === "pago");
              const hasPago = list.some((o) => o.item.direction === "pago" && o.state !== "omitido");
              const hasIngreso = list.some((o) => o.item.direction === "ingreso" && o.state !== "omitido");
              const inner = (
                <>
                  <span>{parts(d).d}</span>
                  <span className="flex h-1.5 gap-0.5">
                    {hasPago ? <span className={cx("h-1.5 w-1.5 rounded-full", overdue ? "bg-danger" : "bg-ink-2")} /> : null}
                    {hasIngreso ? <span className="h-1.5 w-1.5 rounded-full bg-accent-ink" /> : null}
                  </span>
                </>
              );
              const cls = cx(
                "flex aspect-square flex-col items-center justify-center gap-1 rounded-xl text-sm",
                d === today ? "bg-accent font-bold text-on-accent" : list.length ? "bg-surface-2 font-semibold" : "text-ink-2",
              );
              return (
                <li key={d}>
                  {list.length ? (
                    <a href={`#d-${d}`} className={cls} aria-label={`${formatLong(d)}: ${list.length} registro${list.length === 1 ? "" : "s"}`}>
                      {inner}
                    </a>
                  ) : (
                    <span className={cls}>{inner}</span>
                  )}
                </li>
              );
            })}
          </ol>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-ink-2" /> Pago</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-ink" /> Ingreso</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-danger" /> Vencido</span>
          </div>
          {totals.length ? (
            <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
              {totals.map((t) => (
                <div key={t.currency} className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted">Programado en {t.currency}</dt>
                  <dd>
                    Pagos <MoneyText amountMinor={t.pagos} currency={t.currency} className="font-semibold" /> · Ingresos{" "}
                    <MoneyText amountMinor={t.ingresos} currency={t.currency} className="font-semibold" />
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          {byDay.size ? (
            [...byDay.entries()].map(([d, list]) => (
              <Card key={d} id={`d-${d}`} className="scroll-mt-6">
                <h3 className="mb-3 font-display text-[15px] font-bold first-letter:uppercase">{formatLong(d)}</h3>
                <ul className="divide-y divide-line">
                  {list.map((o) => (
                    <OccurrenceRow key={o.key} occ={o} accounts={options} today={today} />
                  ))}
                </ul>
              </Card>
            ))
          ) : (
            <Card>
              <p className="text-sm text-muted">
                No hay pagos ni ingresos programados este mes. Agrégalos en{" "}
                <Link href="/obligaciones" className="font-semibold text-accent-ink hover:underline">Obligaciones</Link> o{" "}
                <Link href="/ingresos" className="font-semibold text-accent-ink hover:underline">Ingresos</Link>.
              </p>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
