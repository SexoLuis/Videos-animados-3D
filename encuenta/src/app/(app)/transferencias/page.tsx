import type { Metadata } from "next";
import { ArrowLeftRight, Info } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/phase5/quote-form";
import { QuoteList, type QuoteView } from "@/components/phase5/quote-list";
import { getUserContext, loadAccounts, toAccountOptions } from "@/lib/data/finance";
import { loadRate } from "@/lib/data/fx";
import { loadQuotes, loadWiseQuote, wiseConfigured } from "@/lib/data/remittance";
import { FX_SOURCE_LABEL, formatRate } from "@/lib/finance/fx";
import { PROVIDERS, costVsReference, effectiveRatePpm, formatBp, isStale, rankQuotes, type Quote } from "@/lib/finance/remittance";
import { formatShort } from "@/lib/dates";
import { parseAmount, toDecimalString } from "@/lib/money";

export const metadata: Metadata = { title: "Transferencias" };

export default async function TransferenciasPage({ searchParams }: PageProps<"/transferencias">) {
  const sp = await searchParams;
  const { profile, today } = await getUserContext();
  const wiseOn = wiseConfigured();

  let sendMinor: number | null = null;
  if (typeof sp.enviar === "string" && sp.enviar) {
    try {
      const v = parseAmount(sp.enviar, "USD");
      if (v > 0 && v <= 10_000_000) sendMinor = v;
    } catch {}
  }

  const [saved, rate, accounts, wise] = await Promise.all([
    loadQuotes(),
    loadRate(),
    loadAccounts(),
    wiseOn && sendMinor ? loadWiseQuote(sendMinor) : Promise.resolve(null),
  ]);

  const all: Quote[] = [...(wise?.ok ? [wise.quote] : []), ...saved];
  const ranked = rankQuotes(all);
  const now = new Date();
  const fresh = ranked.filter((q) => !isStale(q.quotedAt, now));
  const bestId = fresh[0]?.id;
  const timeFmt = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: profile.timezone });

  const rows: QuoteView[] = ranked.map((q) => {
    const c = rate ? costVsReference(q, rate) : null;
    return {
      id: q.id,
      provider: q.provider,
      live: q.source === "wise_api",
      payMinor: q.payMinor,
      feeMinor: q.feeMinor,
      receiveMinor: q.receiveMinor,
      rateText: formatRate(effectiveRatePpm(q)),
      when: timeFmt.format(new Date(q.quotedAt)),
      stale: isStale(q.quotedAt, now),
      best: fresh.length > 1 && q.id === bestId,
      note: q.note,
      cost: c ? { mxn: c.costMxnMinor, usd: c.costUsdMinor, pct: formatBp(c.costBp) } : null,
    };
  });
  const usdAccounts = toAccountOptions(accounts).filter((a) => a.currency === "USD");

  return (
    <>
      <PageHeader title="Transferencias" subtitle="Compara cuánto llega a México con cada servicio antes de enviar." />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="Comparación" eyebrow="Dólares a pesos" />
            {rate ? (
              <p className="mb-4 rounded-xl bg-surface-2 px-3.5 py-2.5 text-[13px] leading-relaxed text-ink-2">
                Referencia: 1 USD = {formatRate(rate.ratePpm)} MXN · {FX_SOURCE_LABEL[rate.source]} · {formatShort(rate.date)}.
                El costo de cada servicio se mide contra este número.
              </p>
            ) : (
              <p className="mb-4 flex items-start gap-2 text-[13px] text-muted">
                <Info size={15} className="mt-0.5 shrink-0" />
                Sin tipo de cambio de referencia no podemos calcular cuánto te cobra cada servicio; sí podemos ordenarlos por lo que llega.
              </p>
            )}
            {rows.length ? (
              <QuoteList rows={rows} accounts={usdAccounts} today={today} />
            ) : (
              <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
                <ArrowLeftRight size={18} className="mt-0.5 shrink-0" />
                Guarda las cotizaciones de 2 o más servicios y aquí verás cuál deja llegar más pesos.
              </p>
            )}
            {rows.length ? (
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Compara cotizaciones del mismo monto y del mismo día. Los precios cambian; confirma en la app antes de enviar.
              </p>
            ) : null}
          </Card>

          <Card>
            <CardHeader title="Servicios" eyebrow="Conexión" />
            <ul className="divide-y divide-line">
              {PROVIDERS.map((p) => {
                const on = p.integration === "wise_api" && wiseOn;
                return (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <span>{p.name}</span>
                    <span className={on ? "rounded-full bg-lime-soft px-2 py-0.5 text-[11px] font-semibold text-graphite" : "rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted"}>
                      {on ? "Conectado" : "Pendiente de integración"}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              No mostramos precios de un servicio sin acceso autorizado. Mientras tanto, copia la cotización que te da su app.
            </p>
            {wiseOn ? (
              <form className="mt-4 flex flex-wrap items-end gap-2" action="/transferencias">
                <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm font-medium text-ink-2" htmlFor="enviar">
                  Cotizar con Wise en vivo (USD)
                  <Input id="enviar" name="enviar" inputMode="decimal" placeholder="500.00" defaultValue={sendMinor ? toDecimalString(sendMinor, "USD") : ""} />
                </label>
                <Button type="submit" variant="secondary">Cotizar</Button>
                {wise && !wise.ok ? <p className="w-full text-sm text-danger">Wise: {wise.reason}. No se muestra ninguna cifra.</p> : null}
              </form>
            ) : null}
          </Card>
        </div>
        <Card>
          <CardHeader title="Agregar una cotización" />
          <QuoteForm />
        </Card>
      </div>
    </>
  );
}
