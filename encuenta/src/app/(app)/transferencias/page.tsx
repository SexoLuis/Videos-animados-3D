import type { Metadata } from "next";
import { ArrowLeftRight, Info, PlugZap } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/phase5/quote-form";
import { QuoteList, type QuoteView } from "@/components/phase5/quote-list";
import { RateTicker } from "@/components/phase5/rate-ticker";
import { ProviderBadge } from "@/components/phase5/provider-badge";
import { getUserContext, loadAccounts, toAccountOptions } from "@/lib/data/finance";
import { loadRate, loadRateHistory } from "@/lib/data/fx";
import { loadQuotes, loadWiseQuote, wiseConfigured } from "@/lib/data/remittance";
import { liveConfigured, loadLiveRate } from "@/lib/data/fx-live";
import { formatRate } from "@/lib/finance/fx";
import { PROVIDERS, costVsReference, effectiveRatePpm, formatBp, isStale, rankQuotes, type Quote } from "@/lib/finance/remittance";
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

  const liveOn = liveConfigured();
  const [saved, rate, history, accounts, wise, live] = await Promise.all([
    loadQuotes(),
    loadRate(),
    loadRateHistory(),
    loadAccounts(),
    wiseOn && sendMinor ? loadWiseQuote(sendMinor) : Promise.resolve(null),
    liveOn ? loadLiveRate() : Promise.resolve(null),
  ]);

  const all: Quote[] = [...(wise?.ok ? [wise.quote] : []), ...saved];
  const ranked = rankQuotes(all);
  const now = new Date();
  const fresh = ranked.filter((q) => !isStale(q.quotedAt, now));
  const bestId = fresh[0]?.id;
  // "Llega más" en pesos solo es justo entre cotizaciones del mismo monto; si no, se compara por dólar.
  const sameAmount = fresh.length > 1 && fresh.every((q) => q.payMinor === fresh[0].payMinor);
  const bestReceive = sameAmount ? fresh[0].receiveMinor : null;
  const timeFmt = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: profile.timezone });

  const rows: QuoteView[] = ranked.map((q) => {
    const c = rate ? costVsReference(q, rate) : null;
    const stale = isStale(q.quotedAt, now);
    return {
      id: q.id,
      provider: q.provider,
      live: q.source === "wise_api",
      payMinor: q.payMinor,
      feeMinor: q.feeMinor,
      receiveMinor: q.receiveMinor,
      rateText: formatRate(effectiveRatePpm(q)),
      when: timeFmt.format(new Date(q.quotedAt)),
      stale,
      best: fresh.length > 1 && q.id === bestId,
      bestLabel: sameAmount ? "Llega más" : "Más pesos por dólar",
      vsBestMinor: bestReceive !== null && !stale && q.id !== bestId ? q.receiveMinor - bestReceive : null,
      note: q.note,
      cost: c ? { mxn: c.costMxnMinor, usd: c.costUsdMinor, pct: formatBp(c.costBp) } : null,
    };
  });
  const usdAccounts = toAccountOptions(accounts).filter((a) => a.currency === "USD");

  return (
    <>
      <PageHeader title="Transferencias" subtitle="El dólar hoy y cuánto llega a México con cada servicio." />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <RateTicker history={history} rate={rate} timezone={profile.timezone} live={live} liveOn={liveOn} />

          <Card>
            <CardHeader title="Tus cotizaciones" eyebrow="Dólares a pesos · mejor primero" />
            {!rate ? (
              <p className="mb-4 flex items-start gap-2 text-[13px] text-muted">
                <Info size={15} className="mt-0.5 shrink-0" />
                Sin tipo de cambio de referencia no podemos calcular el costo de cada servicio; sí los ordenamos por lo que llega.
              </p>
            ) : null}
            {rows.length ? (
              <QuoteList rows={rows} accounts={usdAccounts} today={today} />
            ) : (
              <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
                <ArrowLeftRight size={18} className="mt-0.5 shrink-0" />
                Guarda las cotizaciones de 2 o más servicios y aquí verás cuál deja llegar más pesos.
              </p>
            )}
            {rows.length > 1 && !sameAmount ? (
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Tus cotizaciones son de montos distintos: las ordenamos por pesos por dólar. Para comparar cuánto llega, cotiza el mismo monto.
              </p>
            ) : null}
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="Agregar una cotización" />
            <QuoteForm />
          </Card>
          <Card>
            <CardHeader title="Servicios" eyebrow="Conexión" />
            <ul className="grid grid-cols-2 gap-2.5">
              {PROVIDERS.map((p) => {
                const on = p.integration === "wise_api" && wiseOn;
                return (
                  <li key={p.id} className="flex items-center gap-2.5 rounded-2xl border border-line p-2.5">
                    <ProviderBadge name={p.name} size={34} />
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold">{p.name}</p>
                      <p className={on ? "text-[11px] font-semibold text-success" : "text-[11px] text-muted"}>
                        {on ? "● Conectado" : "Pendiente de integración"}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <PlugZap size={14} className="mt-0.5 shrink-0" />
              Sin acceso autorizado no mostramos precios de un servicio. Mientras, copia la cotización que te da su app.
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
      </div>
    </>
  );
}
