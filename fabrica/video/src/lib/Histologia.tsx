/**
 * Láminas científicas realistas en SVG para los planos «dentro del cuerpo» (pedido del usuario, 12-dic-2026:
 * "la explicación científica se ve muy infantil, hazla más realista"). Mismo lenguaje que la skill ilustracion-cientifica-realista:
 * fondo negro-gris #111113 con cuadrícula, cortes tipo histología (H&E), células con degradados, sombras y brillos,
 * etiquetas con punto + línea guía (Callout) y pie «FIG. n — …» (FigCap). Sin caritas ni colores planos.
 * Coordenadas del mundo 1080×1920 (dentro de <Cam>), salvo Rejilla y FigCap que van fijos en pantalla.
 */
import React, { useId, createContext, useContext } from 'react';
import { useCurrentFrame } from 'remotion';
import { rnd, INK } from './base';

const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');
export const LINEA = 'rgba(40,18,36,0.65)';
export const FONDO_LAMINA: [string, string] = ['#26262b', '#0d0d0f'];

/** Modo caricatura (pedido del usuario, 12-dic-2026): misma lámina y colores, pero con contorno de tinta grueso,
 * sombras de corte y brillos marcados, sin desenfoque ni texturas fotográficas, y con animación elástica. */
const CariCtx = createContext(false);
export const Caricatura: React.FC<{ on?: boolean; children: React.ReactNode }> = ({ on = true, children }) => <CariCtx.Provider value={on}>{children}</CariCtx.Provider>;
const useCari = () => useContext(CariCtx);

/** Líneas de impacto de caricatura alrededor de (x,y); t 0..1 */
export const Impacto: React.FC<{ x: number; y: number; t: number; r?: number; c?: string }> = ({ x, y, t, r = 120, c = '#fff' }) => {
  if (t <= 0 || t >= 1) return null;
  return (
    <g opacity={1 - t}>
      {Array.from({ length: 10 }).map((_, k) => {
        const a = (k / 10) * Math.PI * 2 + 0.3, r0 = r * (0.6 + t * 0.6), r1 = r * (0.9 + t * 0.9);
        return <line key={k} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={10} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Cuadrícula tenue de lámina (fija en pantalla, debajo de la cámara) */
export const Rejilla: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#111113" />
    <radialGradient id="rejG" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#3a3a40" stopOpacity={0.55} /><stop offset="1" stopColor="#111113" stopOpacity={0} /></radialGradient>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#rejG)" />
    {Array.from({ length: 21 }).map((_, i) => <line key={'v' + i} x1={i * 54} x2={i * 54} y1={0} y2={1920} stroke="#fff" strokeOpacity={0.045} strokeWidth={1.5} />)}
    {Array.from({ length: 36 }).map((_, i) => <line key={'h' + i} y1={i * 54} y2={i * 54} x1={0} x2={1080} stroke="#fff" strokeOpacity={0.045} strokeWidth={1.5} />)}
  </g>
);

/** Viñeta y grano suave encima de todo (fijo) */
export const Acabado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g pointerEvents="none">
      <radialGradient id="vinG" cx="50%" cy="50%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.7} /></radialGradient>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vinG)" />
      <linearGradient id="luzG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.07} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.18} /></linearGradient>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#luzG)" />
      {Array.from({ length: 140 }).map((_, i) => <rect key={i} x={rnd(i + f * 0.37) * 1080} y={rnd(i * 3 + f * 0.71) * 1920} width={2} height={2} fill="#fff" opacity={0.05} />)}
    </g>
  );
};

/** Pie de lámina fijo: «FIG. n — texto» */
export const FigCap: React.FC<{ n: number; t: string; o?: number }> = ({ n, t, o = 1 }) => (
  <g opacity={o}>
    <rect x={0} y={1586} width={1080} height={70} fill="#000" opacity={0.55} />
    <text x={540} y={1632} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={30} fill="#d8d8de" letterSpacing={1}>
      <tspan fontWeight={800} fill="#ffcf5a">FIG. {n}</tspan> — {t}
    </text>
  </g>
);

/** Etiqueta técnica: punto + línea guía + texto */
export const Callout: React.FC<{ x: number; y: number; tx: number; ty: number; t: string; o?: number; s?: number }> = ({ x, y, tx, ty, t, o = 1, s = 1 }) => {
  const der = tx >= x;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={7 * s} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={2} />
      <circle cx={x} cy={y} r={14 * s} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      <path d={`M${x},${y} L${tx},${ty} L${tx + (der ? 30 : -30)},${ty}`} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={2.5 * s} />
      <text x={tx + (der ? 40 : -40)} y={ty + 12 * s} textAnchor={der ? 'start' : 'end'} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={34 * s}
        fill="#fff" stroke="#0b0b0d" strokeWidth={7 * s} paintOrder="stroke">{t}</text>
    </g>
  );
};

/** Regla de capas a la izquierda */
export const ReglaCapas: React.FC<{ x: number; capas: [number, number, string][]; o?: number }> = ({ x, capas, o = 1 }) => (
  <g opacity={o}>
    {capas.map(([y0, y1, t], i) => (
      <g key={i}>
        <path d={`M${x + 16},${y0 + 4} L${x},${y0 + 4} L${x},${y1 - 4} L${x + 16},${y1 - 4}`} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={3} />
        <text x={x - 14} y={(y0 + y1) / 2} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={26} fill="#e8e8ee"
          stroke="#0b0b0d" strokeWidth={6} paintOrder="stroke" transform={`rotate(-90,${x - 14},${(y0 + y1) / 2})`}>{t}</text>
      </g>
    ))}
  </g>
);

/** Corte de piel tipo histología (H&E). Epidermis arriba en y0; la dermis llega hasta y1. vaso: capilar en (vx, vy). */
export const CortePiel: React.FC<{ y0: number; y1: number; vaso?: [number, number]; inflama?: number; dof?: number }> = ({ y0, y1, vaso = [800, y0 + 760], inflama = 0, dof = 2.4 }) => {
  const f = useCurrentFrame();
  const id = 'cp' + uid(useId());
  const c = useCari();
  const yu = y0 + 190; // unión dermoepidérmica media
  const union = (k: number) => yu + Math.sin(k * 0.9) * 26 + Math.sin(k * 2.3) * 8;
  const pts = Array.from({ length: 26 }).map((_, k) => [-200 + k * 60, union(k)] as [number, number]);
  const ondas = 'M' + pts.map(([x, y]) => `${x},${y}`).join(' L');
  return (
    <g>
      <defs>
        <linearGradient id={id + 'd'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c2d1" /><stop offset="1" stopColor={inflama > 0 ? '#ecaab9' : '#e3a6ba'} />
        </linearGradient>
        <linearGradient id={id + 'e'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6a3bd" /><stop offset="1" stopColor="#c87da2" /></linearGradient>
        <clipPath id={id + 'c'}><path d={`${ondas} L1360,${y0 - 40} L-200,${y0 - 40} Z`} /></clipPath>
        <filter id={id + 's'} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx={0} dy={6} stdDeviation={8} floodColor="#000" floodOpacity={0.45} /></filter>
        <filter id={id + 'dof'} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={dof} /></filter>
        <filter id={id + 'fib'} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.045" numOctaves={3} seed={7} />
          <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.22  0 0 0 0 0.38  0 0 0 1.6 -0.55" />
        </filter>
        <filter id={id + 'gr'} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={3} />
          <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.1  0 0 0 0 0.25  0 0 0 0.9 -0.35" />
        </filter>
      </defs>
      <g filter={c ? undefined : `url(#${id}dof)`}>
      {/* dermis */}
      <rect x={-200} y={y0} width={1560} height={y1 - y0} fill={`url(#${id}d)`} />
      {Array.from({ length: 34 }).map((_, i) => {
        const yy = yu + 40 + (i / 34) * (y1 - yu - 60), xx = -220 + rnd(i) * 300, w = 10 + rnd(i + 4) * 14;
        const d = `M${xx},${yy} C${xx + 300},${yy - 40 + rnd(i + 1) * 80} ${xx + 700},${yy + 50 - rnd(i + 2) * 100} ${xx + 1500},${yy + (rnd(i + 3) - 0.5) * 60}`;
        return <g key={i}><path d={d} fill="none" stroke="#c98aa3" strokeOpacity={0.5} strokeWidth={w + 4} /><path d={d} fill="none" stroke="#fbe2ea" strokeOpacity={0.55} strokeWidth={w} /></g>;
      })}
      {Array.from({ length: 22 }).map((_, i) => (
        <ellipse key={'fb' + i} cx={-100 + rnd(i + 9) * 1300} cy={yu + 70 + rnd(i + 11) * (y1 - yu - 120)} rx={16} ry={5} fill="#6a3a86" opacity={0.75}
          transform={`rotate(${(rnd(i + 2) - 0.5) * 40},${-100 + rnd(i + 9) * 1300},${yu + 70 + rnd(i + 11) * (y1 - yu - 120)})`} />
      ))}
      {/* capilar en corte con glóbulos rojos */}
      <g filter={`url(#${id}s)`}>
        <ellipse cx={vaso[0]} cy={vaso[1]} rx={150 + inflama * 25} ry={92 + inflama * 15} fill="#d98aa0" stroke={c ? INK : LINEA} strokeWidth={c ? 6 : 1.5} />
        <ellipse cx={vaso[0]} cy={vaso[1]} rx={126 + inflama * 25} ry={70 + inflama * 15} fill="#f6dede" stroke={c ? INK : 'none'} strokeWidth={c ? 4 : 0} />
        {Array.from({ length: 6 }).map((_, k) => {
          const a = (k / 6) * Math.PI * 2 + f / 40;
          const ex = vaso[0] + Math.cos(a) * 70, ey = vaso[1] + Math.sin(a) * 34;
          return <g key={k}><ellipse cx={ex} cy={ey} rx={28} ry={18} fill="#c62a34" stroke={c ? INK : '#7a121c'} strokeWidth={c ? 3.5 : 1.5} /><ellipse cx={ex} cy={ey} rx={13} ry={8} fill="#e2545c" />{c && <ellipse cx={ex - 10} cy={ey - 7} rx={7} ry={3} fill="#fff" opacity={0.7} />}</g>;
        })}
        {[0, 1, 2, 3].map((k) => { const a = (k / 4) * Math.PI * 2; return <ellipse key={'en' + k} cx={vaso[0] + Math.cos(a) * 138} cy={vaso[1] + Math.sin(a) * 81} rx={12} ry={5} fill="#5a2a76" transform={`rotate(${(a * 180) / Math.PI + 90},${vaso[0] + Math.cos(a) * 138},${vaso[1] + Math.sin(a) * 81})`} />; })}
      </g>
      {inflama > 0 && <ellipse cx={vaso[0]} cy={vaso[1]} rx={330} ry={220} fill="#ff5a6a" opacity={0.12 * inflama} />}
      {/* epidermis */}
      <g clipPath={`url(#${id}c)`}>
        <rect x={-200} y={y0} width={1560} height={yu + 60 - y0} fill={`url(#${id}e)`} />
        {Array.from({ length: 6 }).map((_, row) => Array.from({ length: 22 }).map((_, c) => {
          const cx = -190 + c * 66 + (row % 2) * 33, cy = y0 + 40 + row * 34;
          const basal = row === 5;
          return (
            <g key={row + '-' + c}>
              <path d={`M${cx - 30},${cy - 14} L${cx - 10},${cy - 18} L${cx + 26},${cy - 14} L${cx + 32},${cy + 6} L${cx + 14},${cy + 17} L${cx - 22},${cy + 15} Z`}
                fill={basal ? '#c47aa3' : '#e4a2c0'} stroke={c ? INK : '#b06c92'} strokeWidth={c ? 2.5 : 1.2} opacity={0.95} />
              <ellipse cx={cx + (rnd(row * 30 + c) - 0.5) * 8} cy={cy} rx={basal ? 9 : 8} ry={basal ? 11 : 7} fill={basal ? '#4a1e62' : '#6a3a86'} />
              {basal && rnd(c + 3) > 0.5 && <circle cx={cx + 12} cy={cy - 8} r={4} fill="#6b4224" opacity={0.8} />}
            </g>
          );
        }))}
        {/* capa córnea */}
        {Array.from({ length: 4 }).map((_, k) => <path key={k} d={`M-200,${y0 + 6 + k * 6} Q${200 + k * 40},${y0 + 2 + k * 7} 600,${y0 + 6 + k * 6} T1360,${y0 + 6 + k * 6}`} fill="none" stroke="#f6d8d0" strokeWidth={5} opacity={0.9} />)}
      </g>
      <path d={ondas} fill="none" stroke={c ? INK : '#8a4a72'} strokeWidth={c ? 6 : 2.5} opacity={c ? 1 : 0.8} />
      {c && <rect x={-200} y={y0 - 6} width={1560} height={6} fill={INK} />}
      <rect x={-200} y={y0 - 4} width={1560} height={6} fill="#f8e6e0" opacity={0.6} />
      {/* textura real: fibras de colágeno y grano del tejido */}
      {!c && <rect x={-200} y={yu} width={1560} height={y1 - yu} filter={`url(#${id}fib)`} opacity={0.55} />}
      {!c && <rect x={-200} y={y0} width={1560} height={y1 - y0} filter={`url(#${id}gr)`} opacity={0.35} />}
      </g>
    </g>
  );
};

/** Grupito de gránulos de tinta (agregado) */
export const TintaR: React.FC<{ x: number; y: number; s?: number; n?: number; seed?: number; o?: number }> = ({ x, y, s = 1, n = 7, seed = 0, o = 1 }) => {
  const c = useCari();
  return (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={4} cy={10} rx={26} ry={10} fill="#000" opacity={0.25} />
    <circle r={30} fill="#1a2250" opacity={0.18} />
    {Array.from({ length: n }).map((_, k) => {
      const a = rnd(seed * 13 + k) * Math.PI * 2, r = rnd(seed * 7 + k + 1) * 16, rr = 6 + rnd(seed + k * 3) * 6;
      const cx = Math.cos(a) * r, cy = Math.sin(a) * r * 0.8;
      const sq = 0.7 + rnd(seed + k * 5) * 0.5;
      return <g key={k}><ellipse cx={cx} cy={cy} rx={rr} ry={rr * sq} transform={`rotate(${rnd(k + seed) * 180},${cx},${cy})`} fill={k % 3 ? '#14162a' : '#1e2c66'} stroke={c ? INK : '#05060c'} strokeWidth={c ? 2.5 : 0.8} /><circle cx={cx - rr * 0.35} cy={cy - rr * 0.4} r={rr * (c ? 0.3 : 0.22)} fill={c ? '#fff' : '#b8c4ff'} opacity={c ? 0.75 : 0.3} /></g>;
    })}
  </g>
  );
};

/** Polvo de tinta (fragmentos tras el láser) */
export const PolvoTinta: React.FC<{ x: number; y: number; t: number; n?: number; seed?: number; o?: number }> = ({ x, y, t, n = 40, seed = 0, o = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: n }).map((_, k) => {
      const a = rnd(seed + k) * Math.PI * 2, d = (20 + rnd(seed + k * 2) * 170) * t;
      return <circle key={k} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.75} r={1.5 + rnd(k + 5) * 2.5} fill={k % 3 ? '#16182c' : '#24346e'} />;
    })}
  </g>
);

/**
 * Macrófago realista: membrana irregular con seudópodos, núcleo arriñonado, vacuolas, lisosomas y fagosomas con tinta.
 * tinta: 0..1 cantidad de gránulos dentro. apo: 0..1 apoptosis (se encoge, burbujea, se apaga, núcleo fragmentado).
 * pseudo: [ángulo en grados, extensión 0..1] seudópodo dirigido. lis: 0..1 lisosomas acercándose a la tinta.
 */
export const MacrofagoR: React.FC<{ x: number; y: number; s?: number; seed?: number; tinta?: number; apo?: number; pseudo?: [number, number]; lis?: number; o?: number }> =
  ({ x, y, s = 1, seed = 0, tinta = 0, apo = 0, pseudo = [0, 0], lis = 0, o = 1 }) => {
    const f = useCurrentFrame();
    const id = 'mf' + uid(useId());
    const c = useCari();
    const sq = c ? Math.sin(f / 5 + seed) * 0.05 : 0;
    const N = 16;
    const pa = (pseudo[0] * Math.PI) / 180;
    const pts = Array.from({ length: N }).map((_, k) => {
      const a = (k / N) * Math.PI * 2;
      let r = 92 + (rnd(seed * 31 + k) - 0.5) * 34 + Math.sin(f / 18 + k * 1.7 + seed) * 6;
      const dA = Math.atan2(Math.sin(a - pa), Math.cos(a - pa));
      r += pseudo[1] * 90 * Math.exp(-(dA * dA) / 0.12);
      if (k % 5 === 2) r += 18 * (1 - apo);
      return [Math.cos(a) * r, Math.sin(a) * r * 0.82] as [number, number];
    });
    const mid = (i: number) => { const [ax, ay] = pts[i % N], [bx, by] = pts[(i + 1) % N]; return `${((ax + bx) / 2).toFixed(1)},${((ay + by) / 2).toFixed(1)}`; };
    const d = `M${mid(N - 1)} ` + pts.map(([px, py], k) => `Q${px.toFixed(1)},${py.toFixed(1)} ${mid(k)}`).join(' ') + ' Z';
    const nTinta = Math.round(tinta * 9);
    const esc = s * (1 - apo * 0.3);
    return (
      <g transform={`translate(${x},${y}) scale(${esc * (1 + sq)},${esc * (1 - sq)})`} opacity={o * (1 - apo * 0.55)}>
        <defs>
          <radialGradient id={id + 'g'} cx="42%" cy="38%" r="70%">
            <stop offset="0" stopColor={apo > 0.4 ? '#d8d0d6' : '#f4e9f2'} /><stop offset="0.6" stopColor={apo > 0.4 ? '#b8acb6' : '#dcc2dc'} /><stop offset="1" stopColor={apo > 0.4 ? '#8e838c' : '#ae8cb2'} />
          </radialGradient>
          <radialGradient id={id + 'n'} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#9a6ab8" /><stop offset="1" stopColor="#40185e" /></radialGradient>
          <filter id={id + 'k'} x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx={6} dy={12} stdDeviation={6} floodColor="#000" floodOpacity={0.45} /></filter>
          <filter id={id + 'f'} x="-40%" y="-40%" width="180%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={seed + 1} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={16} xChannelSelector="R" yChannelSelector="G" result="d" />
            <feDropShadow in="d" dx={4} dy={10} stdDeviation={10} floodColor="#000" floodOpacity={0.5} />
          </filter>
          <filter id={id + 'l'} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves={3} seed={seed + 5} result="t" />
            <feDiffuseLighting in="t" surfaceScale={4} lightingColor="#fff" result="luz"><feDistantLight azimuth={225} elevation={48} /></feDiffuseLighting>
            <feComposite in="luz" in2="SourceAlpha" operator="in" />
          </filter>
          <clipPath id={id + 'c'}><path d={d} /></clipPath>
        </defs>
        {/* filopodios */}
        {Array.from({ length: 18 }).map((_, k) => {
          const [px, py] = pts[k % N]; const a = Math.atan2(py, px) + (rnd(seed + k) - 0.5) * 0.5; const L = (18 + rnd(seed + k * 3) * 40) * (1 - apo);
          const dd = `M${px * 0.96},${py * 0.96} q${Math.cos(a + 0.4) * L * 0.5},${Math.sin(a + 0.4) * L * 0.5} ${Math.cos(a) * L},${Math.sin(a) * L}`;
          return c ? <g key={'fp' + k}><path d={dd} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={dd} fill="none" stroke="#d8bcd8" strokeWidth={4} strokeLinecap="round" /></g>
            : <path key={'fp' + k} d={dd} fill="none" stroke="#c8a8c8" strokeWidth={3} strokeLinecap="round" opacity={0.8} />;
        })}
        {c ? (
          <g>
            <g filter={`url(#${id}k)`}><path d={d} fill={`url(#${id}g)`} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>
            {/* sombra de corte abajo a la derecha y brillo arriba a la izquierda */}
            <g clipPath={`url(#${id}c)`}>
              <path d={d} fill="#9c74a6" opacity={0.55} transform="translate(22,20)" />
              <path d={d} fill="none" stroke="#fff" strokeWidth={14} opacity={0.35} transform="translate(-14,-12)" />
              {Array.from({ length: 18 }).map((_, k) => <circle key={'g' + k} cx={(rnd(seed * 3 + k) - 0.5) * 170} cy={(rnd(seed * 5 + k + 9) - 0.5) * 130} r={3} fill="#8a6a90" opacity={0.45} />)}
            </g>
            <ellipse cx={-38} cy={-46} rx={26} ry={12} fill="#fff" opacity={0.7} transform="rotate(-20,-38,-46)" />
            <path d={d} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          </g>
        ) : (
          <g>
            <g filter={`url(#${id}f)`}><path d={d} fill={`url(#${id}g)`} stroke={LINEA} strokeWidth={1.6} /></g>
            <path d={d} fill="#b090b0" filter={`url(#${id}l)`} opacity={0.32} style={{ mixBlendMode: 'multiply' }} />
            <g clipPath={`url(#${id}c)`}>{Array.from({ length: 70 }).map((_, k) => <circle key={'g' + k} cx={(rnd(seed * 3 + k) - 0.5) * 190} cy={(rnd(seed * 5 + k + 9) - 0.5) * 150} r={1.4 + rnd(k) * 1.8} fill="#7a5a80" opacity={0.35} />)}</g>
            <path d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} transform="translate(-4,-5) scale(0.95)" />
          </g>
        )}
        {/* vacuolas */}
        {Array.from({ length: 7 }).map((_, k) => <circle key={k} cx={(rnd(seed + k * 5) - 0.5) * 120} cy={(rnd(seed + k * 7 + 2) - 0.5) * 90} r={5 + rnd(k + seed) * 6} fill="#fff" fillOpacity={0.25} stroke="#8a6a90" strokeOpacity={0.5} strokeWidth={1} />)}
        {/* núcleo */}
        {apo < 0.5
          ? <g><path d="M-48,-6 C-52,-36 -10,-44 6,-26 C14,-18 24,-30 36,-20 C52,-6 40,26 8,30 C-24,34 -44,22 -48,-6 Z" fill={`url(#${id}n)`} stroke={c ? INK : '#2a0c40'} strokeWidth={c ? 4 : 1.2} />
              {c && <ellipse cx={-26} cy={-20} rx={12} ry={6} fill="#fff" opacity={0.55} transform="rotate(-20,-26,-20)" />}
              {Array.from({ length: 9 }).map((_, k) => <circle key={k} cx={-34 + rnd(seed + k * 11) * 66} cy={-22 + rnd(seed + k * 13) * 44} r={2.5} fill="#2a0c40" opacity={0.6} />)}
              <circle cx={-6} cy={-2} r={6} fill="#c08ad8" opacity={0.7} /></g>
          : [[-30, -10], [4, 12], [24, -16]].map(([nx, ny], k) => <circle key={k} cx={nx} cy={ny} r={12} fill="#40185e" stroke="#2a0c40" strokeWidth={1} />)}
        {/* fagosomas con tinta */}
        {Array.from({ length: nTinta }).map((_, k) => {
          const cx = -50 + (k % 3) * 46 + (rnd(seed + k) - 0.5) * 10, cy = 34 + Math.floor(k / 3) * 26 - 40 * (k > 5 ? 1 : 0) + (k > 5 ? -30 : 0);
          return (
            <g key={k}>
              <circle cx={cx} cy={cy} r={17} fill="#efe2f0" fillOpacity={0.35} stroke={c ? INK : '#a088a8'} strokeWidth={c ? 2.5 : 1} />
              <TintaR x={cx} y={cy} s={0.55} n={5} seed={seed + k} />
            </g>
          );
        })}
        {/* lisosomas que se acercan pero no deshacen la tinta */}
        {lis > 0 && Array.from({ length: 6 }).map((_, k) => {
          const a = (k / 6) * Math.PI * 2 + seed;
          const r = 70 - lis * 34;
          return <circle key={'l' + k} cx={Math.cos(a) * r - 4} cy={Math.sin(a) * r * 0.8 + 40} r={c ? 9 : 7} fill="#e8a040" stroke={c ? INK : '#8a5010'} strokeWidth={c ? 2.5 : 1} opacity={0.95} />;
        })}
        {/* burbujas de apoptosis */}
        {apo > 0.2 && Array.from({ length: 7 }).map((_, k) => { const a = (k / 7) * Math.PI * 2; return <circle key={'b' + k} cx={Math.cos(a) * 92} cy={Math.sin(a) * 76} r={10 + apo * 14} fill="#c8bcc6" stroke={c ? INK : LINEA} strokeWidth={c ? 4 : 1.2} />; })}
      </g>
    );
  };

/** Aguja de tatuar (agrupación de agujas de acero) que entra y sale */
export const AgujaR: React.FC<{ x: number; y: number; prof: number; s?: number }> = ({ x, y, prof, s = 1 }) => {
  const id = 'ag' + uid(useId());
  const c = useCari();
  const L = c ? INK : LINEA, LW = c ? 5 : 1.5;
  return (
    <g transform={`translate(${x},${y + prof}) scale(${s})`}>
      <defs>
        <linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#6e7884" /><stop offset="0.35" stopColor="#f2f6fa" /><stop offset="0.7" stopColor="#9aa4b0" /><stop offset="1" stopColor="#5a626e" /></linearGradient>
        <filter id={id + 'f'} x="-50%" y="-10%" width="200%" height="120%"><feDropShadow dx={8} dy={6} stdDeviation={6} floodColor="#000" floodOpacity={0.5} /></filter>
      </defs>
      <g filter={`url(#${id}f)`}>
        <rect x={-46} y={-900} width={92} height={460} rx={12} fill={`url(#${id})`} stroke={L} strokeWidth={LW} />
        {[-22, 0, 22].map((dx) => <path key={dx} d={`M${dx - 7},-440 L${dx - 7},-40 L${dx},0 L${dx + 7},-40 L${dx + 7},-440 Z`} fill={`url(#${id})`} stroke={L} strokeWidth={LW * 0.8} />)}
        {[-22, 0, 22].map((dx) => <path key={'t' + dx} d={`M${dx - 7},-70 L${dx - 7},-40 L${dx},0 L${dx + 7},-40 L${dx + 7},-70 Z`} fill="#1a1e3a" opacity={0.85} />)}
      </g>
    </g>
  );
};

/** Vaso linfático: tubo translúcido con válvulas, de (x0,y0) a (x1,y1) en curva */
export const VasoLinfatico: React.FC<{ d: string; w?: number }> = ({ d, w = 90 }) => {
  const c = useCari();
  return (
  <g>
    <path d={d} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={w + 18} transform="translate(6,10)" />
    {c && <path d={d} fill="none" stroke={INK} strokeWidth={w + 22} />}
    <path d={d} fill="none" stroke="#a8c6cc" strokeWidth={w + 8} />
    <path d={d} fill="none" stroke="#eef5e4" strokeWidth={w} />
    <path d={d} fill="none" stroke="#fff" strokeOpacity={c ? 0.6 : 0.35} strokeWidth={w * 0.2} transform="translate(-6,-8)" />
  </g>
  );
};

/** Ganglio linfático en corte: cápsula, folículos, médula; tinta = 0..1 pigmento acumulado en el seno subcapsular */
export const GanglioR: React.FC<{ x: number; y: number; s?: number; tinta?: number }> = ({ x, y, s = 1, tinta = 0 }) => {
  const id = 'gl' + uid(useId());
  const c = useCari();
  const forma = 'M-330,-20 C-330,-190 -120,-250 40,-200 C120,-176 170,-230 250,-190 C350,-130 360,60 260,170 C160,260 -60,270 -200,200 C-300,150 -330,80 -330,-20 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <radialGradient id={id + 'g'} cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#e8c8dc" /><stop offset="1" stopColor="#b88aaa" /></radialGradient>
        <clipPath id={id + 'c'}><path d={forma} /></clipPath>
        <filter id={id + 'f'} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx={8} dy={14} stdDeviation={14} floodColor="#000" floodOpacity={0.55} /></filter>
      </defs>
      <g filter={`url(#${id}f)`}><path d={forma} fill={`url(#${id}g)`} stroke={c ? INK : LINEA} strokeWidth={c ? 7 : 2} /></g>
      <g clipPath={`url(#${id}c)`}>
        {/* médula (cordones claros hacia el hilio) */}
        {Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M${-60 + k * 30},${40 + (k % 3) * 20} C${40 + k * 10},${60 + k * 8} ${140},${110} ${270},${120}`} fill="none" stroke="#f4e0ea" strokeWidth={14} opacity={0.75} />)}
        {/* folículos de la corteza */}
        {Array.from({ length: 9 }).map((_, k) => {
          const a = Math.PI * (0.95 + (k / 8) * 1.15);
          const fx = Math.cos(a) * 240, fy = Math.sin(a) * 160 + 10;
          return <g key={'f' + k}><circle cx={fx} cy={fy} r={56} fill="#7a4a9e" opacity={0.85} stroke={c ? INK : 'none'} strokeWidth={c ? 3 : 0} /><circle cx={fx + 6} cy={fy + 4} r={28} fill="#b88ad0" opacity={0.8} />
            {Array.from({ length: 10 }).map((_, j) => <circle key={j} cx={fx + (rnd(k * 20 + j) - 0.5) * 90} cy={fy + (rnd(k * 20 + j + 7) - 0.5) * 90} r={3} fill="#3a1458" opacity={0.6} />)}</g>;
        })}
        {/* seno subcapsular que se oscurece con la tinta */}
        <path d={forma} fill="none" stroke="#1a1e3a" strokeWidth={70} opacity={0.75 * tinta} />
        {Array.from({ length: Math.round(tinta * 40) }).map((_, k) => {
          const t = rnd(k + 3) * Math.PI * 2;
          return <circle key={'p' + k} cx={Math.cos(t) * 300 * 0.95} cy={Math.sin(t) * 200 * 0.95} r={5 + rnd(k) * 5} fill="#14162a" />;
        })}
      </g>
      <path d={forma} fill="none" stroke="#f2dbe6" strokeWidth={10} opacity={0.7} />
      <path d={forma} fill="none" stroke={c ? INK : LINEA} strokeWidth={c ? 7 : 2} />
      {c && <ellipse cx={-180} cy={-150} rx={70} ry={22} fill="#fff" opacity={0.5} transform="rotate(-20,-180,-150)" />}
    </g>
  );
};

/** Pulso láser vertical que cae en (x, y) */
export const PulsoLaser: React.FC<{ x: number; y: number; i: number }> = ({ x, y, i }) => {
  const id = 'lz' + uid(useId());
  const c = useCari();
  if (i <= 0) return null;
  return (
    <g opacity={i}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#ff3048" stopOpacity={0} /><stop offset="0.5" stopColor="#ff6070" /><stop offset="1" stopColor="#ff3048" stopOpacity={0} /></linearGradient></defs>
      <rect x={x - 60} y={-300} width={120} height={y + 300} fill={`url(#${id})`} opacity={0.6} />
      <rect x={x - 6} y={-300} width={12} height={y + 300} fill="#fff" opacity={0.9} />
      <circle cx={x} cy={y} r={120} fill="#ff8090" opacity={0.35} />
      <circle cx={x} cy={y} r={44} fill="#fff" opacity={0.8} />
      {c && <path transform={`translate(${x},${y}) scale(${1 + i * 0.4})`} d="M0,-110 L22,-30 L100,-40 L36,10 L70,90 L0,40 L-70,90 L-36,10 L-100,-40 L-22,-30 Z" fill="#fff6a0" stroke={INK} strokeWidth={5} opacity={0.9} />}
    </g>
  );
};
