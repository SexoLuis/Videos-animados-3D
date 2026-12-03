"use client";

import { useState } from "react";
import { formatRate4 } from "@/lib/finance/fx";
import type { RatePoint } from "@/lib/finance/fx-history";

const W = 320;
const H = 96;
const PAD = 6;

const dateFmt = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", timeZone: "UTC" });
const label = (d: string) => dateFmt.format(new Date(`${d}T00:00:00Z`)).replace(".", "");

/** Línea del tipo de cambio con cruz y etiqueta al tocar o pasar el cursor. */
export function RateChart({ points }: { points: RatePoint[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const min = Math.min(...points.map((p) => p.ratePpm));
  const max = Math.max(...points.map((p) => p.ratePpm));
  const span = Math.max(1, max - min);
  const x = (i: number) => PAD + (i * (W - 2 * PAD)) / Math.max(1, points.length - 1);
  const y = (v: number) => PAD + ((max - v) * (H - 2 * PAD)) / span;
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.ratePpm).toFixed(1)}`).join(" ");
  const area = `${line} L${x(points.length - 1).toFixed(1)},${H} L${x(0).toFixed(1)},${H} Z`;
  const h = hover === null ? null : points[hover];

  const pick = (clientX: number, el: SVGSVGElement) => {
    const r = el.getBoundingClientRect();
    const rel = ((clientX - r.left) / r.width) * W;
    const i = Math.round(((rel - PAD) / (W - 2 * PAD)) * (points.length - 1));
    setHover(Math.min(points.length - 1, Math.max(0, i)));
  };

  return (
    <div className="relative" data-no-swipe>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-24 w-full touch-none overflow-visible"
        preserveAspectRatio="none"
        role="img"
        aria-label={`Tipo de cambio de ${label(points[0].date)} a ${label(points[points.length - 1].date)}: entre ${formatRate4(min)} y ${formatRate4(max)} pesos por dólar`}
        onPointerMove={(e) => pick(e.clientX, e.currentTarget)}
        onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="fx-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#b7f34a" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#b7f34a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#fx-area)" />
        <path d={line} fill="none" stroke="#b7f34a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {h ? (
          <>
            <line x1={x(hover!)} x2={x(hover!)} y1={0} y2={H} stroke="#f4f7ef" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <circle cx={x(hover!)} cy={y(h.ratePpm)} r="4" fill="#b7f34a" stroke="#1c2124" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </>
        ) : (
          <circle cx={x(points.length - 1)} cy={y(points[points.length - 1].ratePpm)} r="4" fill="#b7f34a" stroke="#1c2124" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        )}
      </svg>
      {h ? (
        <div
          className="pointer-events-none absolute -top-9 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-graphite shadow-card"
          style={{ left: `clamp(0px, calc(${((x(hover!) / W) * 100).toFixed(2)}% - 48px), calc(100% - 96px))` }}
        >
          <span className="num">{formatRate4(h.ratePpm)}</span> <span className="font-normal text-muted">{label(h.date)}</span>
        </div>
      ) : null}
      <div className="mt-1 flex justify-between text-[11px] text-hero-muted">
        <span>{label(points[0].date)}</span>
        <span>{label(points[points.length - 1].date)}</span>
      </div>
    </div>
  );
}
