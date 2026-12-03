import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { FX_SOURCE_LABEL, formatRate4, type FxRate } from "@/lib/finance/fx";
import { formatDelta, summarize, type RatePoint, type RateChange } from "@/lib/finance/fx-history";
import { formatBp } from "@/lib/finance/remittance";
import { formatShort } from "@/lib/dates";
import { RateChart } from "./rate-chart";
import { AutoRefresh } from "./auto-refresh";
import { LiveRate } from "./live-rate";

/** Sube = llegan más pesos por cada dólar (verde). Baja = llegan menos (rojo). Siempre con flecha y texto. */
function Change({ c, label }: { c: RateChange; label: string }) {
  const up = c.direction === "sube";
  const down = c.direction === "baja";
  const Icon = up ? ArrowUpRight : down ? ArrowDownRight : Minus;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-semibold ${
        up ? "bg-[#7fd483]/15 text-[#7fd483]" : down ? "bg-[#ff8a7a]/15 text-[#ff8a7a]" : "bg-white/10 text-hero-ink"
      }`}
    >
      <Icon size={15} strokeWidth={2.4} aria-hidden />
      <span className="num">{formatDelta(c.deltaPpm)}</span>
      <span className="num opacity-80">({formatBp(c.bp).replace(/^(\d)/, c.bp > 0 ? "+$1" : "$1")})</span>
      <span className="font-normal opacity-80">{label}</span>
    </span>
  );
}

export function RateTicker({
  history,
  rate,
  timezone,
  live,
  liveOn,
}: {
  live: { ratePpm: number; at: string } | null;
  liveOn: boolean;
  history: { points: RatePoint[]; source: "banxico" | "bce" } | null;
  rate: FxRate | null;
  timezone: string;
}) {
  const s = history ? summarize(history.points) : null;
  return (
    <section className="rise rounded-[1.75rem] bg-hero p-6 text-hero-ink shadow-card" aria-label="Tipo de cambio del dólar">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-hero-muted">{liveOn ? "Dólar ahora" : "Dólar hoy"} · pesos por 1 USD</p>
        <span className="text-[11px] text-hero-muted"><AutoRefresh timezone={timezone} /></span>
      </div>
      {liveOn ? (
        <>
          <LiveRate initial={live} timezone={timezone} />
          <p className="mt-2 text-[11.5px] text-hero-muted">Precio del mercado de divisas (Twelve Data), se revisa cada 2 minutos. Las casas de envío dan un precio más bajo.</p>
        </>
      ) : null}
      {s && history ? (
        <>
          {liveOn ? (
            <p className="mt-5 border-t border-white/10 pt-4 text-sm text-hero-muted">
              Oficial: <b className="num text-hero-ink">{formatRate4(s.last.ratePpm)}</b> · {formatShort(s.last.date)}
            </p>
          ) : (
            <p className="mt-2 font-display text-[44px] font-extrabold leading-none tracking-[-0.035em] text-lime">
              <span className="num">{formatRate4(s.last.ratePpm)}</span>
              <span className="ml-1.5 text-base font-semibold text-hero-ink/70">MXN</span>
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <Change c={s.day} label="vs. día anterior" />
            <Change c={s.period} label={`en ${history.points.length} días`} />
          </div>
          <p className="mt-2 text-[13px] text-hero-muted">
            {s.day.direction === "sube"
              ? "Hoy llegan más pesos por cada dólar que el día anterior."
              : s.day.direction === "baja"
                ? "Hoy llegan menos pesos por cada dólar que el día anterior."
                : "Igual que el día anterior."}
          </p>
          <div className="mt-6">
            <RateChart points={history.points} />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-[13px]">
            <div>
              <dt className="text-hero-muted">Más bajo</dt>
              <dd className="num font-semibold">{formatRate4(s.min.ratePpm)} <span className="font-normal text-hero-muted">· {formatShort(s.min.date)}</span></dd>
            </div>
            <div>
              <dt className="text-hero-muted">Más alto</dt>
              <dd className="num font-semibold">{formatRate4(s.max.ratePpm)} <span className="font-normal text-hero-muted">· {formatShort(s.max.date)}</span></dd>
            </div>
          </dl>
          <p className="mt-3 text-[11.5px] leading-relaxed text-hero-muted">
            Fuente: {FX_SOURCE_LABEL[history.source]} · publicado {formatShort(s.last.date)}. Se publica una vez por día hábil; es de referencia, no el
            precio al que te cambian.{liveOn ? "" : " Tiempo real: pendiente de integración."}
          </p>
        </>
      ) : (
        <p className="mt-3 text-sm text-hero-muted">
          El historial está pendiente: la fuente oficial no respondió. No mostramos números sin fuente.
        </p>
      )}
      {rate?.source === "manual" ? (
        <p className="mt-3 rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-[13px] text-hero-muted">
          Para comparar usas tu tipo de cambio: <b className="num text-hero-ink">{formatRate4(rate.ratePpm)}</b> · {formatShort(rate.date)}
        </p>
      ) : null}
    </section>
  );
}
