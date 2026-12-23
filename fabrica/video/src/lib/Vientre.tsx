/**
 * Vientre (23-dic-2026): FondoTejido, UteroReal (útero en corte por capas), ColonMarco (colon con haustras que se contrae),
 * Prosta (prostaglandina mensajera), Megafono, Ondas (gritos) y Cien (100 personitas).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd, shake } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsV: React.FC = () => (
  <defs>
    <radialGradient id="vt-tej" cx="50%" cy="45%" r="72%"><stop offset="0" stopColor="#ffa8a0" /><stop offset="1" stopColor="#8a2a52" /></radialGradient>
    <linearGradient id="vt-mio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9ab0" /><stop offset="0.5" stopColor="#e85a78" /><stop offset="1" stopColor="#a82a50" /></linearGradient>
    <radialGradient id="vt-endo" cx="45%" cy="30%" r="80%"><stop offset="0" stopColor="#ffe0e6" /><stop offset="1" stopColor="#ff8aa4" /></radialGradient>
    <radialGradient id="vt-ova" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff4e0" /><stop offset="1" stopColor="#f0a890" /></radialGradient>
    <radialGradient id="vt-pro" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#ffe08a" /><stop offset="0.55" stopColor="#ff9a3c" /><stop offset="1" stopColor="#d85a1a" /></radialGradient>
    <linearGradient id="vt-meg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a6a" /><stop offset="1" stopColor="#c0202e" /></linearGradient>
    <filter id="vt-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
  </defs>
);

export const FondoTejido: React.FC = () => (
  <g>
    <DefsV />
    <rect x={-900} y={-700} width={2880} height={3400} fill="url(#vt-tej)" />
    {Array.from({ length: 46 }).map((_, i) => { const x = -200 + rnd(i) * 1500, y = 300 + rnd(i + 11) * 1600; return <ellipse key={i} cx={x} cy={y} rx={24 + rnd(i + 2) * 22} ry={16 + rnd(i + 5) * 12} fill="#ffd0c8" opacity={0.26} transform={`rotate(${rnd(i) * 90},${x},${y})`} />; })}
    <path d="M-300,1560 Q160,1480 300,1680 T700,1760 T1400,1600" stroke="#c02a4a" strokeWidth={16} fill="none" opacity={0.5} /><path d="M-300,560 Q200,480 420,620 T1400,520" stroke="#4a5ac0" strokeWidth={14} fill="none" opacity={0.35} />
  </g>
);

/** Ondas de grito desde (x,y) hacia el ángulo r (0 = derecha) */
export const Ondas: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = '#fff27a' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1, 2].map((k) => { const p = ((f + k * 6) % 18) / 18, d = 30 + p * 170, h = 34 + p * 90; const pa = `M${d},${-h} Q${d + h * 0.6},0 ${d},${h}`; return <g key={k} opacity={1 - p * p} fill="none" strokeLinecap="round"><path d={pa} stroke={INK} strokeWidth={22} /><path d={pa} stroke={c} strokeWidth={12} /></g>; })}
    </g>
  );
};

/** Megáfono que apunta a la derecha; (0,0) = mango */
export const Megafono: React.FC<{ x: number; y: number; s?: number; r?: number; grita?: boolean; c?: string }> = ({ x, y, s = 1, r = 0, grita = true, c }) => {
  const f = useCurrentFrame();
  const v = grita ? Math.sin(f * 2.1) * 3 : 0;
  return (
    <g transform={`translate(${x},${y}) rotate(${r + v}) scale(${s})`}>
      <path d="M-10,16 L-22,80 L12,80 L20,16 Z" fill="#3a3a4a" {...P} />
      <path d="M-50,-26 L110,-86 L110,86 L-50,26 Z" fill={c ?? 'url(#vt-meg)'} {...P} />
      <ellipse cx={110} cy={0} rx={24} ry={88} fill="#fff4e0" {...P} /><ellipse cx={112} cy={0} rx={12} ry={56} fill="#7a1a2a" />
      <rect x={-78} y={-32} width={34} height={64} rx={10} fill="#ffd23f" {...P} />
      <path d="M-34,-18 L92,-64" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.55} />
      {grita && <Ondas x={126} y={0} />}
    </g>
  );
};

/**
 * Útero en corte: trompas y ovarios con folículos, miometrio con fibras y endometrio acolchado.
 * aprieta 0-1 contracción · capa 0-1 grosor del endometrio · cae 0-1 pedacitos que se desprenden · brilla 0-1 halo del músculo
 */
export const UteroReal: React.FC<{ x: number; y: number; s?: number; aprieta?: number; capa?: number; cae?: number; brilla?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; cara?: boolean }> =
  ({ x, y, s = 1, aprieta = 0, capa = 1, cae = 0, brilla = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], cara = true }) => {
    const f = useCurrentFrame();
    const id = 'ut' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const k = aprieta * (0.65 + 0.35 * Math.sin(f / 2.6));
    const [hx, hy] = shake(f, 5 * aprieta);
    const cuerpo = 'M-190,-170 Q-204,-238 -110,-244 Q0,-266 110,-244 Q204,-238 190,-170 Q196,20 78,130 L62,246 Q0,276 -62,246 L-78,130 Q-196,20 -190,-170 Z';
    const cav = 'M-118,-134 Q0,-170 118,-134 Q104,6 30,108 L18,226 L-18,226 L-30,108 Q-104,6 -118,-134 Z';
    return (
      <g transform={`translate(${x + hx},${y + hy}) scale(${s})`}>
        <ellipse cx={16} cy={20} rx={210} ry={250} fill="#000" opacity={0.25} filter="url(#vt-bl)" />
        {brilla > 0 && <ellipse cx={0} cy={-40} rx={260} ry={270} fill="#fff27a" opacity={0.5 * brilla} filter="url(#vt-bl)" />}
        {[-1, 1].map((sg) => { const d = `M${sg * 150},-196 Q${sg * 250},-290 ${sg * 320},-210 Q${sg * 350},-160 ${sg * 318},-110`; return (
          <g key={sg}>
            <path d={`M${sg * 160},-70 L${sg * 236},-70`} stroke={INK} strokeWidth={20} /><path d={`M${sg * 160},-70 L${sg * 236},-70`} stroke="#ffc8b8" strokeWidth={10} />
            <path d={d} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={d} fill="none" stroke="#f27a94" strokeWidth={33} strokeLinecap="round" /><path d={d} transform="translate(-4,-7)" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={8} strokeLinecap="round" />
            {[-30, -10, 10, 30].map((a) => <path key={a} d="M0,0 L0,34" transform={`translate(${sg * 316},-104) rotate(${a + sg * 16 + Math.sin(f / 8 + a) * 5})`} stroke={INK} strokeWidth={17} strokeLinecap="round" />)}
            {[-30, -10, 10, 30].map((a) => <path key={a} d="M0,0 L0,34" transform={`translate(${sg * 316},-104) rotate(${a + sg * 16 + Math.sin(f / 8 + a) * 5})`} stroke="#ff9ab0" strokeWidth={8} strokeLinecap="round" />)}
            <ellipse cx={sg * 264} cy={-62} rx={48} ry={36} fill="url(#vt-ova)" {...P} strokeWidth={5} />
            {[[-16, -6, 9], [10, 8, 12], [18, -12, 7]].map(([a, b, r], i) => <circle key={i} cx={sg * 264 + a} cy={-62 + b} r={r} fill="#ffd23f" stroke="#c86a4a" strokeWidth={3} />)}
          </g>); })}
        <g transform={`scale(${1 - k * 0.13},${1 + k * 0.05})`}>
          <defs><clipPath id={id}><path d={cuerpo} /></clipPath></defs>
          <path d={cuerpo} fill="url(#vt-mio)" {...P} strokeWidth={9} />
          <g clipPath={`url(#${id})`}>
            {Array.from({ length: 13 }).map((_, i) => { const q = 0.72 + i * 0.026; return <path key={i} d={cuerpo} transform={`translate(0,${-6 + i}) scale(${q})`} fill="none" stroke={i % 2 ? '#ffc0cc' : '#a02848'} strokeWidth={4 + k * 2} strokeDasharray={`${34 + i * 5} 13`} strokeDashoffset={i * 21} opacity={0.55} />; })}
            <path d="M-178,-150 Q-190,-226 -90,-232" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.65} />
          </g>
          <path d={cav} fill="#7a1638" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <g transform={`translate(0,${-50 * (1 - capa)}) scale(${0.62 + 0.38 * capa},${0.68 + 0.32 * capa})`}>
            <path d="M-108,-124 Q0,-158 108,-124 Q94,4 24,100 L12,140 L-12,140 L-24,100 Q-94,4 -108,-124 Z" fill="url(#vt-endo)" stroke="#a83058" strokeWidth={5} />
            {Array.from({ length: 13 }).map((_, i) => { const t = i / 12; return <circle key={i} cx={-92 + t * 184} cy={-126 - Math.sin(t * Math.PI) * 14 + 6} r={12} fill="#ffb4c4" stroke="#d05a7a" strokeWidth={3} />; })}
            {[[-78, -60], [-62, -10], [-36, 40], [78, -60], [62, -10], [36, 40]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill="#ffb4c4" stroke="#d05a7a" strokeWidth={3} />)}
          </g>
          {cara && <g><Ojitos x={0} y={-66} sep={46} r={31} tipo={ojos} mira={mira} piel="#ffb8c6" /><Boquita y={2} tipo={boca} w={30} /></g>}
        </g>
        {cae > 0 && Array.from({ length: 12 }).map((_, i) => { const p = ((f * 1.5 + i * 13) % 60) / 60; return <path key={i} transform={`translate(${Math.sin(i * 2.1) * (20 + p * 70)},${120 + p * 330}) rotate(${p * 200 + i * 40}) scale(${0.8 + rnd(i) * 0.5})`} opacity={cae * (1 - p * 0.5)} d="M-18,-8 Q-6,-22 12,-14 Q26,0 10,14 Q-14,20 -18,-8 Z" fill={i % 3 ? '#ff7a98' : '#e8405e'} stroke={INK} strokeWidth={4} />; })}
      </g>
    );
  };

const RUTA: [number, number][] = (() => {
  const v: [number, number][] = [[190, 1500], [190, 850], [230, 760], [320, 720], [760, 720], [850, 760], [890, 850], [890, 1320], [850, 1440], [740, 1500], [620, 1540]];
  const o: [number, number][] = [];
  for (let i = 0; i < v.length - 1; i++) { const [a, b] = [v[i], v[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 19)); for (let k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
  return o;
})();
/** Colon que enmarca la barriga, con haustras. onda 0-1: por dónde va la contracción (−1 = ninguna). ojos en la parte de arriba. */
export const ColonMarco: React.FC<{ onda?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; c?: string }> = ({ onda = -1, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], c = '#f0805e' }) => {
  const n = RUTA.length;
  const r = (i: number) => 62 + 13 * Math.abs(Math.sin(i * 0.52)) - (onda < 0 ? 0 : 36 * Math.exp(-((i / n - onda) ** 2) / 0.0022));
  return (
    <g>
      {RUTA.map(([x, y], i) => <circle key={'o' + i} cx={x} cy={y} r={r(i) + 8} fill={INK} />)}
      {RUTA.map(([x, y], i) => <circle key={'s' + i} cx={x} cy={y} r={r(i)} fill={mix(c, '#7a1a2a', 0.42)} />)}
      {RUTA.map(([x, y], i) => <circle key={'c' + i} cx={x - 4} cy={y - 6} r={r(i) * 0.84} fill={onda >= 0 && Math.abs(i / n - onda) < 0.06 ? '#ffb04a' : c} />)}
      {RUTA.map(([x, y], i) => <circle key={'l' + i} cx={x - 14} cy={y - 18} r={r(i) * 0.4} fill="#ffc0a0" opacity={0.75} />)}
      <Ojitos x={540} y={708} sep={50} r={32} tipo={ojos} mira={mira} piel={c} /><Boquita x={540} y={762} tipo={boca} w={28} />
    </g>
  );
};

/** Prostaglandina mensajera: anillo de cinco lados, dos colas (como piernas) y gorra de repartidora */
export const Prosta: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mega?: number; seed?: number; gorra?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'grande', mega = 0, seed = 0, gorra = true }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 3 + seed) * 12;
  const b = Math.abs(Math.sin(f / 3.4 + seed)) * 14;
  return (
    <g transform={`translate(${x},${y - b}) rotate(${r}) scale(${s})`}>
      {[-1, 1].map((sg) => { const d = `M${sg * 34},58 q${sg * 16 + w * 0.4},22 ${-sg * 2},42 q${sg * 20},16 ${sg * 14 - w * 0.5},40`; return <g key={sg} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={24} /><path d={d} stroke="#ffc84a" strokeWidth={13} /></g>; })}
      <path d="M0,-88 L88,-24 L54,72 L-54,72 L-88,-24 Z" fill="url(#vt-pro)" stroke={INK} strokeWidth={20} strokeLinejoin="round" /><path d="M0,-88 L88,-24 L54,72 L-54,72 L-88,-24 Z" fill="url(#vt-pro)" stroke="#ff9a3c" strokeWidth={8} strokeLinejoin="round" />
      <path d="M-66,-20 L-8,-64" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      <Ojitos y={-10} sep={34} r={23} tipo={ojos} piel="#ff9a3c" /><Boquita y={38} tipo={boca} w={22} />
      {gorra && <g transform="translate(0,-66)"><path d="M-62,6 Q-58,-56 0,-58 Q58,-56 62,6 Z" fill="#3f7fe0" {...P} strokeWidth={5} /><path d="M-66,4 Q0,-14 96,10 Q40,24 -66,18 Z" fill="#2a5ab8" {...P} strokeWidth={5} /><rect x={-20} y={-40} width={40} height={26} rx={4} fill="#fff" stroke={INK} strokeWidth={3} /><path d="M-20,-40 L0,-24 L20,-40" fill="none" stroke={INK} strokeWidth={3} /></g>}
      {mega !== 0 && <g transform={`translate(${mega * 92},30) scale(${mega},1)`}><Megafono x={0} y={0} s={0.72} /></g>}
    </g>
  );
};

/** 100 personitas; las primeras n se encienden conforme t 0-1 */
export const Cien: React.FC<{ x: number; y: number; n: number; t: number; w?: number; on?: string }> = ({ x, y, n, t, w = 62, on: con = '#ff9a3c' }) => (
  <g>{Array.from({ length: 100 }).map((_, i) => { const on = i < n && t * n > i; return <g key={i} transform={`translate(${x + (i % 10) * w},${y + Math.floor(i / 10) * w}) scale(${on ? 1.08 : 0.92})`}><circle r={25} fill={on ? con : '#b8a0d8'} stroke={INK} strokeWidth={5} /><circle cx={-8} cy={-3} r={3.6} fill={INK} /><circle cx={8} cy={-3} r={3.6} fill={INK} /><path d={on ? 'M-9,11 q4,-8 9,0 q5,8 9,0' : 'M-8,7 q8,8 16,0'} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; })}</g>
);
