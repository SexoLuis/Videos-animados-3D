"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { formatRate4 } from "@/lib/finance/fx";
import { formatDelta } from "@/lib/finance/fx-history";

type Tick = { ratePpm: number; at: string };

/**
 * Precio en vivo: se consulta cada 60 s mientras la pantalla está a la vista.
 * Verde si subió (llegan más pesos), rojo si bajó, siempre con flecha y texto.
 */
export function LiveRate({ initial, timezone }: { initial: Tick | null; timezone: string }) {
  const [tick, setTick] = useState<Tick | null>(initial);
  const [first] = useState<Tick | null>(initial);
  const [flash, setFlash] = useState<"sube" | "baja" | null>(null);
  const [down, setDown] = useState(false);
  const prev = useRef<Tick | null>(initial);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const r = await fetch("/transferencias/vivo", { cache: "no-store" });
        if (!r.ok) throw new Error();
        const t = (await r.json()) as Tick;
        if (!alive || typeof t.ratePpm !== "number") return;
        const p = prev.current;
        if (p && t.ratePpm !== p.ratePpm) {
          setFlash(t.ratePpm > p.ratePpm ? "sube" : "baja");
          setTimeout(() => alive && setFlash(null), 1200);
        }
        prev.current = t;
        setTick(t);
        setDown(false);
      } catch {
        if (alive) setDown(true);
      }
    };
    const id = setInterval(load, 60_000);
    const onVis = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      alive = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (!tick) return <p className="mt-2 text-sm text-hero-muted">El precio en vivo no respondió. No mostramos números sin fuente.</p>;

  const fmt = new Intl.DateTimeFormat("es-MX", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: timezone });
  const delta = first ? tick.ratePpm - first.ratePpm : 0;
  return (
    <div>
      <p
        className={`mt-2 inline-block rounded-xl font-display text-[44px] font-extrabold leading-none tracking-[-0.035em] transition-colors duration-700 ${
          flash === "sube" ? "bg-[#7fd483]/20 text-[#7fd483]" : flash === "baja" ? "bg-[#ff8a7a]/20 text-[#ff8a7a]" : "text-lime"
        }`}
        aria-live="polite"
      >
        <span className="num">{formatRate4(tick.ratePpm)}</span>
        <span className="ml-1.5 text-base font-semibold text-hero-ink/70">MXN</span>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff5a4a]/15 px-2.5 py-1 font-semibold text-[#ff8a7a]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff5a4a]" aria-hidden /> EN VIVO
        </span>
        {delta !== 0 ? (
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${delta > 0 ? "bg-[#7fd483]/15 text-[#7fd483]" : "bg-[#ff8a7a]/15 text-[#ff8a7a]"}`}>
            {delta > 0 ? <ArrowUpRight size={15} aria-hidden /> : <ArrowDownRight size={15} aria-hidden />}
            <span className="num">{formatDelta(delta)}</span> <span className="font-normal opacity-80">desde que abriste</span>
          </span>
        ) : null}
        <span className="text-hero-muted">
          {fmt.format(new Date(tick.at))}
          {down ? " · sin conexión, reintentando" : ""}
        </span>
      </div>
    </div>
  );
}
