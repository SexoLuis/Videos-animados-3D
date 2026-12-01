import { useEffect, useMemo, useRef, useState } from 'react';
import type { LatLng } from '../lib/geo';

/**
 * Stylized DEMO map of Richmond, VA drawn in SVG.
 * It is NOT a live map: no map provider is connected yet (Stage 5).
 * Geometry is approximate and only meant to visualize the flow.
 */

const ORIGIN = { lat: 37.54, lng: -77.46 };
const MI_PER_DEG_LAT = 69;
const MI_PER_DEG_LNG = 69 * Math.cos((ORIGIN.lat * Math.PI) / 180);

/** Project lat/lng to map units (miles, y grows downward). */
export function project(p: LatLng) {
  return { x: (p.lng - ORIGIN.lng) * MI_PER_DEG_LNG, y: -(p.lat - ORIGIN.lat) * MI_PER_DEG_LAT };
}

const RIVER: LatLng[] = [
  { lat: 37.585, lng: -77.66 }, { lat: 37.565, lng: -77.6 }, { lat: 37.552, lng: -77.55 },
  { lat: 37.541, lng: -77.505 }, { lat: 37.535, lng: -77.475 }, { lat: 37.531, lng: -77.452 },
  { lat: 37.527, lng: -77.432 }, { lat: 37.518, lng: -77.415 }, { lat: 37.5, lng: -77.405 },
  { lat: 37.47, lng: -77.4 }, { lat: 37.44, lng: -77.38 },
];

const PARKS: { c: LatLng; w: number; h: number }[] = [
  { c: { lat: 37.5465, lng: -77.4512 }, w: 0.35, h: 0.25 },
  { c: { lat: 37.5363, lng: -77.4762 }, w: 0.6, h: 0.4 },
  { c: { lat: 37.5355, lng: -77.444 }, w: 0.3, h: 0.12 },
  { c: { lat: 37.5741, lng: -77.5397 }, w: 0.7, h: 0.5 },
  { c: { lat: 37.523, lng: -77.51 }, w: 0.9, h: 0.35 },
];

export interface MapMarker {
  id: string;
  at: LatLng;
  kind: 'me' | 'pickup' | 'dropoff' | 'driver';
  label?: string;
}

interface Props {
  markers: MapMarker[];
  route?: LatLng[];
  /** Points the view should fit. Defaults to markers. */
  fit?: LatLng[];
  /** Minimum width of the view in miles. */
  minSpan?: number;
  /** Fraction of the map's height (from the top) not covered by the bottom sheet. */
  visible?: number;
}

export function DemoMap({ markers, route, fit, minSpan = 2.2, visible = 0.45 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 390, h: 844 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e!.contentRect;
      if (width && height) setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const view = useMemo(() => {
    const pts = (fit ?? markers.map((m) => m.at)).map(project);
    if (!pts.length) pts.push({ x: 0, y: 0 });
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const visH = size.h * visible;
    const topPad = 70; // room for floating top controls
    // map units per pixel so the points fit in the visible area
    const upp = Math.max(
      minSpan / size.w,
      (Math.max(...xs) - Math.min(...xs)) / (size.w * 0.7),
      (Math.max(...ys) - Math.min(...ys)) / Math.max(80, (visH - topPad) * 0.75),
    );
    const centerPx = topPad + (visH - topPad) / 2;
    return { x: cx - (size.w / 2) * upp, y: cy - centerPx * upp, w: size.w * upp, h: size.h * upp, upp };
  }, [fit, markers, minSpan, size, visible]);

  const grid = useMemo(() => {
    const lines: { d: string; major: boolean }[] = [];
    const step = 0.25;
    for (let x = -20; x <= 20; x += step) {
      const major = Math.abs(x % 1) < 1e-6;
      lines.push({ d: `M${x} -16V16`, major });
    }
    for (let y = -16; y <= 16; y += step) {
      const major = Math.abs(y % 1) < 1e-6;
      lines.push({ d: `M-20 ${y}H20`, major });
    }
    return lines;
  }, []);

  const river = RIVER.map(project).map((p) => `${p.x},${p.y}`).join(' ');
  const routePts = route?.map(project).map((p) => `${p.x},${p.y}`).join(' ');
  const px = view.upp; // one screen pixel in map units

  return (
    <div className="demo-map" ref={ref}>
      <svg
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Demo map (not live)"
      >
        <rect x={-60} y={-60} width={120} height={120} fill="#EEF1F5" />
        {PARKS.map((p, i) => {
          const c = project(p.c);
          return <rect key={i} x={c.x - p.w / 2} y={c.y - p.h / 2} width={p.w} height={p.h} rx={0.06} fill="#D7F2E9" />;
        })}
        {grid.map((l, i) => (
          <path key={i} d={l.d} stroke="#FFFFFF" strokeWidth={l.major ? 0.07 : 0.03} />
        ))}
        <polyline points={river} fill="none" stroke="#C9DDF0" strokeWidth={0.28} strokeLinecap="round" strokeLinejoin="round" />
        {routePts && (
          <>
            <polyline points={routePts} fill="none" stroke="#101827" strokeWidth={8 * px} strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />
            <polyline points={routePts} fill="none" stroke="#24D6B3" strokeWidth={3.5 * px} strokeLinejoin="round" strokeLinecap="round" />
          </>
        )}
        {markers.map((m) => {
          const p = project(m.at);
          const r = 8 * px;
          if (m.kind === 'me')
            return (
              <g key={m.id}>
                <circle cx={p.x} cy={p.y} r={r * 2.4} fill="#24D6B3" opacity={0.18} className="pulse" />
                <circle cx={p.x} cy={p.y} r={r} fill="#24D6B3" stroke="#fff" strokeWidth={r * 0.45} />
              </g>
            );
          if (m.kind === 'pickup')
            return <circle key={m.id} cx={p.x} cy={p.y} r={r * 1.1} fill="#fff" stroke="#101827" strokeWidth={r * 0.7} />;
          if (m.kind === 'dropoff')
            return <rect key={m.id} x={p.x - r * 1.1} y={p.y - r * 1.1} width={r * 2.2} height={r * 2.2} fill="#24D6B3" stroke="#101827" strokeWidth={r * 0.6} />;
          return (
            <g key={m.id}>
              <circle cx={p.x} cy={p.y} r={r * 1.7} fill="#101827" stroke="#fff" strokeWidth={r * 0.4} />
              <path d={`M${p.x - r * 0.7} ${p.y + r * 0.6} L${p.x} ${p.y - r * 0.9} L${p.x + r * 0.7} ${p.y + r * 0.6} L${p.x} ${p.y + r * 0.2} Z`} fill="#24D6B3" />
            </g>
          );
        })}
      </svg>
      <span className="map-badge">Demo map · not live</span>
    </div>
  );
}
