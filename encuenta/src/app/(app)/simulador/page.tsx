import type { Metadata } from "next";
import { CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { MoneyText } from "@/components/ui/money";
import { getUserContext, loadAccounts, loadMovements, loadOccurrenceContext, loadPlannedItems } from "@/lib/data/finance";
import { buildOccurrences } from "@/lib/finance/occurrences";
import { applyPercent, project, type ProjectionEvent } from "@/lib/finance/projection";
import { addDays, formatShort, isISODate } from "@/lib/dates";
import { CURRENCY_CODES, isCurrencyCode, parseAmount, type CurrencyCode } from "@/lib/money";
import { cx } from "@/components/ui/cx";

export const metadata: Metadata = { title: "Simulador" };

const HORIZONS = [30, 60, 90] as const;

function list(v: string | string[] | undefined): string[] {
  return v === undefined ? [] : Array.isArray(v) ? v : [v];
}

export default async function SimuladorPage({ searchParams }: PageProps<"/simulador">) {
  const sp = await searchParams;
  const { primary, today } = await getUserContext();
  const days = HORIZONS.find((h) => String(h) === sp.dias) ?? 30;
  const to = addDays(today, days);

  // Supuestos del simulador (no se guardan).
  const extraCurrency: CurrencyCode = isCurrencyCode(sp.moneda) ? sp.moneda : primary;
  let extraMinor = 0;
  let extraError: string | null = null;
  if (typeof sp.gasto === "string" && sp.gasto.trim()) {
    try {
      extraMinor = parseAmount(sp.gasto, extraCurrency);
    } catch (e) {
      extraError = (e as Error).message;
    }
  }
  const extraDate = isISODate(sp.fecha) && sp.fecha >= today ? sp.fecha : today;
  const extraLabel = typeof sp.que === "string" && sp.que.trim() ? sp.que.trim().slice(0, 40) : "Gasto simulado";
  const pctRaw = Number(sp.ingresos ?? 0);
  const incomePct = Number.isInteger(pctRaw) && pctRaw >= -100 && pctRaw <= 100 ? pctRaw : 0;
  const paused = new Set(list(sp.sin));

  const [accounts, items, ctx, scheduled] = await Promise.all([
    loadAccounts(),
    loadPlannedItems(),
    loadOccurrenceContext(addDays(today, -60), to),
    loadMovements(addDays(today, 1), to),
  ]);
  const occ = buildOccurrences(items.filter((i) => !paused.has(i.id)), addDays(today, -60), to, ctx);

  const baseEvents: ProjectionEvent[] = [
    ...scheduled.map((m) => ({
      date: m.occurred_on,
      currency: m.currency,
      amountMinor: m.amount_minor,
      label: m.description || "Movimiento programado",
      source: "programado" as const,
    })),
    ...occ
      .filter((o) => !o.settlement && o.state !== "omitido")
      // Los ingresos atrasados no se cuentan: no se sabe si llegarán.
      .filter((o) => o.item.direction === "pago" || o.dueOn >= today)
      .map((o) => ({
        date: o.dueOn,
        currency: o.item.currency,
        amountMinor: o.item.direction === "pago" ? -o.item.amountMinor : applyPercent(o.item.amountMinor, incomePct),
        label: o.item.name + (o.overdue ? " (vencido)" : ""),
        source: o.item.direction,
      })),
  ];
  const simEvents: ProjectionEvent[] = extraMinor
    ? [...baseEvents, { date: extraDate, currency: extraCurrency, amountMinor: -extraMinor, label: extraLabel, source: "simulado" }]
    : baseEvents;

  const currencies = CURRENCY_CODES.filter(
    (c) => accounts.some((a) => a.currency === c) || simEvents.some((e) => e.currency === c),
  ).sort((a) => (a === primary ? -1 : 1));
  const start = (c: CurrencyCode) => accounts.filter((a) => a.currency === c).reduce((s, a) => s + a.balance_minor, 0);
  const results = currencies.map((c) => ({
    base: project(c, start(c), today, baseEvents),
    sim: project(c, start(c), today, simEvents),
  }));
  const simulating = extraMinor > 0 || incomePct !== 0 || paused.size > 0;

  return (
    <>
      <PageHeader title="Simulador" subtitle="¿Cómo va a estar tu dinero? ¿Te alcanza para algo antes de comprarlo?" />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_1.25fr]">
        <Card>
          <CardHeader title="¿Qué pasaría si…?" />
          <form method="get" className="flex flex-col gap-4">
            <Field label="¿Qué quieres comprar o pagar? (opcional)" htmlFor="sim-que">
              <Input id="sim-que" name="que" maxLength={40} defaultValue={typeof sp.que === "string" ? sp.que : ""} placeholder="Ej.: llantas, boleto de avión" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Cantidad" htmlFor="sim-gasto" error={extraError ?? undefined}>
                <Input id="sim-gasto" name="gasto" inputMode="decimal" placeholder="0.00" defaultValue={typeof sp.gasto === "string" ? sp.gasto : ""} />
              </Field>
              <Field label="Moneda" htmlFor="sim-moneda">
                <Select id="sim-moneda" name="moneda" defaultValue={extraCurrency}>
                  {CURRENCY_CODES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Select>
              </Field>
            </div>
            <Field label="¿Cuándo?" htmlFor="sim-fecha">
              <Input id="sim-fecha" name="fecha" type="date" defaultValue={extraDate} min={today} />
            </Field>
            <Field label="Si mis ingresos cambian…" htmlFor="sim-ing" hint="Ej.: si te recortan horas, prueba −20%.">
              <Select id="sim-ing" name="ingresos" defaultValue={String(incomePct)}>
                {[-50, -30, -20, -10, 0, 10, 20].map((p) => (
                  <option key={p} value={p}>{p === 0 ? "Sin cambio" : `${p > 0 ? "+" : "−"}${Math.abs(p)}%`}</option>
                ))}
              </Select>
            </Field>
            {items.length ? (
              <fieldset>
                <legend className="mb-1.5 text-sm font-medium text-ink-2">Quitar de la cuenta (si dejara de pagarlo o cobrarlo)</legend>
                <div className="flex flex-wrap gap-2">
                  {items.filter((i) => i.isActive).map((i) => (
                    <label key={i.id} className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm has-[:checked]:border-accent-ink has-[:checked]:bg-lime-soft/40">
                      <input type="checkbox" name="sin" value={i.id} defaultChecked={paused.has(i.id)} className="h-4 w-4 accent-[var(--accent-ink)]" />
                      {i.name}
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
            <Field label="Ver los próximos" htmlFor="sim-dias">
              <Select id="sim-dias" name="dias" defaultValue={String(days)}>
                {HORIZONS.map((h) => (
                  <option key={h} value={h}>{h} días</option>
                ))}
              </Select>
            </Field>
            <Button type="submit" className="self-start">Simular</Button>
          </form>
          <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-muted">
            <Info size={15} className="mt-0.5 shrink-0" />
            La simulación usa tu saldo de hoy, tus pagos fijos, tus ingresos esperados y tus movimientos programados. No guarda nada
            ni mueve dinero. Los ingresos que ya se atrasaron no se cuentan.
          </p>
        </Card>

        <div className="flex min-w-0 flex-col gap-5">
          {results.length ? (
            results.map(({ base, sim }) => {
              const c = sim.currency;
              const extraHere = extraMinor > 0 && c === extraCurrency;
              const ok = sim.lowest.balanceMinor >= 0;
              return (
                <Card key={c} aria-label={`Proyección ${c}`}>
                  <CardHeader title={`Tu dinero en ${c}`} eyebrow={`Próximos ${days} días${simulating ? " · con tus supuestos" : ""}`} />
                  <div
                    className={cx(
                      "mb-4 flex items-start gap-3 rounded-2xl px-4 py-3 text-[14.5px] leading-snug",
                      ok ? "bg-lime-soft text-graphite" : "bg-danger-bg text-danger",
                    )}
                  >
                    {ok ? <CheckCircle2 size={19} className="mt-0.5 shrink-0" /> : <TriangleAlert size={19} className="mt-0.5 shrink-0" />}
                    <p>
                      {ok ? (
                        extraHere ? (
                          <>
                            <strong>Sí te alcanza</strong> para “{extraLabel}”. Lo más bajo que quedarías es{" "}
                            <MoneyText amountMinor={sim.lowest.balanceMinor} currency={c} className="font-bold" /> el {formatShort(sim.lowest.date)}.
                          </>
                        ) : (
                          <>
                            <strong>Te alcanza.</strong> Lo más bajo que llegarías es{" "}
                            <MoneyText amountMinor={sim.lowest.balanceMinor} currency={c} className="font-bold" /> el {formatShort(sim.lowest.date)}.
                          </>
                        )
                      ) : (
                        <>
                          <strong>{extraHere && base.lowest.balanceMinor >= 0 ? `No te alcanza para “${extraLabel}”.` : "No te alcanza."}</strong> El{" "}
                          {formatShort(sim.firstNegative!.date)} quedarías en{" "}
                          <MoneyText amountMinor={sim.firstNegative!.balanceMinor} currency={c} className="font-bold" /> (por “{sim.firstNegative!.label}”).
                        </>
                      )}
                    </p>
                  </div>

                  <dl className="mb-4 grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <dt className="text-muted">Hoy</dt>
                      <dd className="mt-0.5 font-semibold"><MoneyText amountMinor={sim.startMinor} currency={c} /></dd>
                    </div>
                    <div>
                      <dt className="text-muted">Lo más bajo</dt>
                      <dd className={cx("mt-0.5 font-semibold", sim.lowest.balanceMinor < 0 && "text-danger")}>
                        <MoneyText amountMinor={sim.lowest.balanceMinor} currency={c} />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">En {days} días</dt>
                      <dd className={cx("mt-0.5 font-semibold", sim.endMinor < 0 && "text-danger")}>
                        <MoneyText amountMinor={sim.endMinor} currency={c} />
                      </dd>
                    </div>
                  </dl>
                  {simulating && base.endMinor !== sim.endMinor ? (
                    <p className="mb-4 text-[13px] text-muted">
                      Sin tus supuestos terminarías en <MoneyText amountMinor={base.endMinor} currency={c} className="font-semibold text-ink-2" />.
                    </p>
                  ) : null}

                  {sim.steps.length ? (
                    <ol className="divide-y divide-line border-t border-line">
                      {sim.steps.map((s, i) => (
                        <li key={i} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                          <div className="min-w-0">
                            <p className="flex min-w-0 items-center gap-2 font-medium">
                              <span className="truncate">{s.label}</span>
                              {s.source === "simulado" ? (
                                <span className="shrink-0 rounded-full bg-warning-bg px-2 py-0.5 text-[11px] font-semibold text-warning">simulado</span>
                              ) : null}
                            </p>
                            <p className="text-xs text-muted">{formatShort(s.date)}</p>
                          </div>
                          <div className="text-right">
                            <MoneyText amountMinor={s.amountMinor} currency={c} className={s.amountMinor > 0 ? "text-accent-ink" : ""} />
                            <p className={cx("text-xs", s.balanceMinor < 0 ? "font-semibold text-danger" : "text-muted")}>
                              queda <MoneyText amountMinor={s.balanceMinor} currency={c} />
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-sm text-muted">No hay pagos ni ingresos en estos días.</p>
                  )}
                </Card>
              );
            })
          ) : (
            <Card>
              <p className="text-sm text-muted">Agrega una cuenta para poder simular.</p>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
