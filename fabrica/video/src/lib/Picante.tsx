/**
 * Piezas de «chile-dos-veces» (29-dic-2026): SensorP (sensor TRPV1 con cara y sirena; `alarma`, `lentes`, `brazos`), BocaMacro (boca abierta con lengua, papilas y sensores),
 * CuerpoRuta + puntoR (silueta con el tubo digestivo de la entrada a la salida), PuertaSal (última puerta con flecha de salida y sensores), TrenC (tren de comida con polizón),
 * TermoP (termómetro), CascoB (casco de bombero), CajaAl (caja de alarma), Cartel (retrato de «se busca», sin texto). Poner <DefsPi /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const DefsPi: React.FC = () => (
  <defs>
    <linearGradient id="pi-se" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a8fff0" /><stop offset="0.45" stopColor="#3fc8b8" /><stop offset="1" stopColor="#12706a" /></linearGradient>
    <radialGradient id="pi-le" cx="50%" cy="30%" r="80%"><stop offset="0" stopColor="#ff9aa8" /><stop offset="0.6" stopColor="#f0607a" /><stop offset="1" stopColor="#b02a4a" /></radialGradient>
    <linearGradient id="pi-la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f07a80" /><stop offset="1" stopColor="#c0384e" /></linearGradient>
    <linearGradient id="pi-me" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c8d0de" /><stop offset="1" stopColor="#7a8498" /></linearGradient>
    <linearGradient id="pi-tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8824a" /><stop offset="1" stopColor="#7a401a" /></linearGradient>
    <filter id="pi-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);

/** Sensor de calor/picante (TRPV1): dos lóbulos con poro en medio y una sirena arriba */
export const SensorP: React.FC<Base & { alarma?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; lentes?: boolean; brazos?: 'no' | 'arriba' | 'jarras' | 'saluda'; gorro?: boolean }> = ({ alarma = 0, ojos = 'normal', boca = 'plana', mira = [0, 0], lentes = false, brazos = 'no', gorro = false, ...b }) => {
  const f = useCurrentFrame(), on = alarma > 0 && Math.floor(f / 4) % 2 === 0, t = alarma * Math.sin(f * 2.3) * 6, w = Math.sin(f / 3) * 16;
  const B: Record<string, string[]> = { arriba: [`M-150,20 Q-250,-20 ${-240 + w},-150`, `M150,20 Q250,-20 ${240 - w},-150`], jarras: ['M-150,20 Q-260,70 -150,130', 'M150,20 Q260,70 150,130'], saluda: ['M-150,20 Q-260,70 -150,130', `M150,20 Q250,0 ${250 + w},-120`] };
  return <g transform={T(b)}><g transform={`translate(${t},0)`}>
    {alarma > 0 && <circle r={300} fill={on ? '#ff3a2a' : '#ffb03a'} opacity={0.45 * alarma} filter="url(#pi-bl)" />}
    {brazos !== 'no' && B[brazos].map((d) => <Ln key={d} d={d} w={34} c="#3fc8b8" />)}
    {[-1, 1].map((g) => <path key={g} d={`M${g * 16},-190 Q${g * 176},-226 ${g * 182},-60 Q${g * 190},60 ${g * 150},170 Q${g * 110},234 ${g * 16},204 L${g * 24},0 Z`} fill="url(#pi-se)" {...P} strokeWidth={13} />)}
    <rect x={-22} y={-184} width={44} height={386} rx={20} fill={alarma > 0 ? '#fff27a' : '#0e4a48'} {...P} strokeWidth={9} />
    <path d="M-150,-90 Q-146,-160 -90,-180" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.8} />
    <Ojitos y={-30} sep={74} r={48} tipo={ojos} mira={mira} piel="#5ad8c8" /><Boquita y={74} tipo={boca} w={46} />
    {lentes && <g><path d="M-150,-66 L150,-66 L138,8 Q74,44 22,-24 L-22,-24 Q-74,44 -138,8 Z" fill="#141020" {...P} strokeWidth={9} /><path d="M-116,-50 L-84,4 M44,-50 L76,4" stroke="#fff" strokeWidth={11} opacity={0.6} strokeLinecap="round" /></g>}
    {gorro ? <g transform="translate(0,-196) rotate(6)"><path d="M-130,10 Q-110,-140 80,-150 Q170,-130 210,-40 Q130,-80 130,10 Z" fill="#5a6ae0" {...P} strokeWidth={12} /><rect x={-150} y={-8} width={300} height={46} rx={23} fill="#fff" {...P} strokeWidth={11} /><circle cx={212} cy={-30} r={32} fill="#fff" {...P} strokeWidth={9} /></g>
      : <g transform="translate(0,-206)"><path d="M-56,0 Q-56,-96 0,-98 Q56,-96 56,0 Z" fill={on ? '#ff3a2a' : '#a8202a'} {...P} strokeWidth={11} /><rect x={-76} y={-8} width={152} height={34} rx={12} fill="#3a4060" {...P} strokeWidth={10} />{on && [-60, 0, 60].map((a) => <path key={a} d="M0,-130 L0,-184" stroke="#fff27a" strokeWidth={15} strokeLinecap="round" transform={`rotate(${a},0,-40)`} />)}</g>}
  </g></g>;
};

/** Boca abierta enorme: labios, dientes, campanilla y lengua con papilas (mundo fijo). children = lo que está sobre la lengua */
export const BocaMacro: React.FC<{ piel?: string; rojo?: number; children?: React.ReactNode }> = ({ piel = '#e8b088', rojo = 0, children }) => {
  const f = useCurrentFrame(), id = 'pb' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), M = 'M20,1000 Q140,520 540,560 Q940,520 1060,1000 Q1000,1680 540,1690 Q80,1680 20,1000 Z', L = `M190,1760 Q150,1180 330,1080 Q440,1030 540,1090 Q640,1030 750,1080 Q930,1180 890,1760 Z`;
  return (
    <g>
      <rect x={-400} y={-300} width={1900} height={2700} fill={mix(piel, '#ff4a3a', rojo * 0.35)} />
      <path d={M} fill="#e0506a" stroke={INK} strokeWidth={96} strokeLinejoin="round" /><path d={M} fill="#e0506a" stroke="#e8607a" strokeWidth={70} strokeLinejoin="round" /><path d={M} fill="#5a0e26" {...P} strokeWidth={14} />
      <defs><clipPath id={id}><path d={M} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <path d="M200,1100 Q220,700 540,690 Q860,700 880,1100 Z" fill="#8a1a3a" /><path d="M500,690 Q490,850 540,860 Q590,850 580,690 Z" fill="#f0607a" {...P} strokeWidth={11} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${120 + i * 106},500 L${222 + i * 106},500 L${216 + i * 106},${690 - Math.abs(i - 3.5) * 14} Q${171 + i * 106},${722 - Math.abs(i - 3.5) * 14} ${126 + i * 106},${690 - Math.abs(i - 3.5) * 14} Z`} fill="#fffdf4" {...P} strokeWidth={9} />)}
        <path d={L} fill="url(#pi-le)" {...P} strokeWidth={15} />{rojo > 0 && <path d={L} fill="#ff2a1a" opacity={rojo * (0.35 + 0.1 * Math.sin(f / 3))} />}
        <path d="M540,1110 Q530,1400 540,1760" stroke="#a02a48" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
        {Array.from({ length: 34 }).map((_, i) => { const x = 270 + (i % 7) * 90 + (Math.floor(i / 7) % 2) * 40, y = 1210 + Math.floor(i / 7) * 96; return <g key={i}><circle cx={x} cy={y} r={20} fill="#ffb0bc" stroke="#c03a58" strokeWidth={6} /><circle cx={x - 6} cy={y - 7} r={5} fill="#fff" /></g>; })}
        {children}
      </g>
    </g>
  );
};

const RT: [number, number][] = [[540, 640], [540, 800], [590, 930], [470, 1010], [630, 1090], [450, 1160], [620, 1220], [540, 1300], [540, 1420]];
/** Punto del recorrido 0 (boca) … 1 (salida) */
export const puntoR = (t: number): [number, number] => { const n = RT.length - 1, q = Math.max(0, Math.min(0.9999, t)) * n, i = Math.floor(q), u = q - i; return [RT[i][0] + (RT[i + 1][0] - RT[i][0]) * u, RT[i][1] + (RT[i + 1][1] - RT[i][1]) * u]; };
/** Silueta translúcida con el tubo digestivo; arriba y abajo 0-1 = sensores encendidos */
export const CuerpoRuta: React.FC<{ arriba?: number; abajo?: number; t?: number; children?: React.ReactNode }> = ({ arriba = 0, abajo = 0, t = -1, children }) => {
  const f = useCurrentFrame(), d = RT.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' '), pul = 0.7 + 0.3 * Math.sin(f / 2.5);
  return (
    <g>
      <path d="M430,760 Q280,790 240,900 L170,1330 Q160,1400 220,1400 Q262,1400 276,1340 L330,1080 L330,1340 Q300,1470 310,1560 L330,2100 L516,2100 L530,1560 L550,1560 L564,2100 L750,2100 L770,1560 Q780,1470 750,1340 L750,1080 L804,1340 Q818,1400 860,1400 Q920,1400 910,1330 L840,900 Q800,790 650,760 Z" fill="#8ad4ff" fillOpacity={0.35} stroke="#d8f4ff" strokeWidth={14} strokeLinejoin="round" />
      <ellipse cx={540} cy={610} rx={148} ry={170} fill="#8ad4ff" fillOpacity={0.45} stroke="#d8f4ff" strokeWidth={14} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={92} /><path d={d} stroke="#ff9aa0" strokeWidth={70} /><path d={d} stroke="#a8304a" strokeWidth={34} /><path d={d} stroke="#ffd8d0" strokeWidth={8} strokeDasharray="20 30" strokeDashoffset={-f * 5} opacity={0.8} /></g>
      {([[540, 650, arriba], [540, 1420, abajo]] as number[][]).map(([x, y, k], i) => k > 0 && <g key={i}><circle cx={x} cy={y} r={190 * k * pul} fill="#ff4a2a" opacity={0.6} filter="url(#pi-bl)" /><circle cx={x} cy={y} r={66 * k} fill="#ff5a2a" {...P} strokeWidth={13} /><circle cx={x} cy={y} r={34 * k} fill="#fff27a" /></g>)}
      {t >= 0 && (() => { const [x, y] = puntoR(t); return <circle cx={x} cy={y} r={30} fill="#ff8a2a" {...P} strokeWidth={9} />; })()}
      {children}
    </g>
  );
};

/** La última puerta del cuerpo: pasillo, puerta doble con ventanas redondas y flecha verde de salida. abre 0-1 */
export const PuertaSal: React.FC<{ abre?: number; children?: React.ReactNode; dentro?: React.ReactNode }> = ({ abre = 0, children, dentro }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1900} height={2700} fill="url(#pi-la)" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400,${520 + i * 200} Q-120,${440 + i * 200} 170,${520 + i * 200} M910,${520 + i * 200} Q1200,${440 + i * 200} 1480,${520 + i * 200}`} stroke="#8a1a34" strokeOpacity={0.55} strokeWidth={22} fill="none" strokeLinecap="round" />)}
      <path d="M-400,1600 L1480,1600 L1480,2500 L-400,2500 Z" fill="#8a2440" {...P} strokeWidth={14} />
      <path d="M190,1610 L190,860 Q190,650 540,650 Q890,650 890,860 L890,1610 Z" fill="#ffb0b8" {...P} strokeWidth={18} /><clipPath id="pi-hu"><path d="M250,1610 L250,880 Q250,714 540,714 Q830,714 830,880 L830,1610 Z" /></clipPath>
      <g clipPath="url(#pi-hu)"><rect x={200} y={640} width={700} height={1000} fill="#2a0a1e" />{abre > 0.05 && <rect x={200} y={640} width={700} height={1000} fill="#bff0ff" opacity={abre} />}{dentro}
        {[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * abre * 250},0)`}><rect x={g < 0 ? -292 : 0} y={700} width={292} height={920} fill="#f0a83a" {...P} strokeWidth={13} /><circle cx={g * 146} cy={960} r={70} fill="#8ad4ff" {...P} strokeWidth={12} /><path d={`M${g * 146 - 34},${970} L${g * 146 + 14},${918}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" /><rect x={g * 40 - 14} y={1160} width={28} height={170} rx={14} fill="url(#pi-me)" {...P} strokeWidth={9} /></g>)}</g>
      <g transform="translate(540,560)"><rect x={-170} y={-70} width={340} height={140} rx={26} fill="#1aa85a" {...P} strokeWidth={13} /><g transform={`translate(${Math.sin(f / 5) * 12},0)`}><path d="M-104,0 L70,0 M22,-40 L76,0 L22,40" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>
      {children}
    </g>
  );
};

/** Tren de comida que corre por el intestino. children = pasajero escondido en el vagón de atrás (0,0 = centro del vagón) */
export const TrenC: React.FC<Base & { vel?: number; ojos?: Ojos; boca?: BocaP; children?: React.ReactNode }> = ({ vel = 1, ojos = 'feliz', boca = 'sonrisa', children, ...b }) => {
  const f = useCurrentFrame(), v = Math.sin(f * 1.3 * vel) * 6 * vel;
  const rueda = (x: number) => <g key={x} transform={`translate(${x},128) rotate(${f * 14 * vel})`}><circle r={46} fill="#3a4060" {...P} strokeWidth={11} /><path d="M-30,0 L30,0 M0,-30 L0,30" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" /></g>;
  return <g transform={T(b)}><g transform={`translate(0,${v})`}>
    <g transform="translate(-300,0)"><g transform="translate(0,-60)">{children}</g><path d="M-190,-60 L190,-60 L166,110 L-166,110 Z" fill="#e8453a" {...P} strokeWidth={14} /><path d="M-150,-20 L150,-20" stroke="#fff" strokeWidth={16} opacity={0.6} strokeLinecap="round" />{rueda(-94)}{rueda(94)}</g>
    <path d="M-110,70 L10,70" stroke={INK} strokeWidth={24} strokeLinecap="round" />
    <g transform="translate(210,0)"><rect x={-200} y={-250} width={170} height={360} rx={24} fill="#3f7fe0" {...P} strokeWidth={14} /><rect x={-168} y={-206} width={106} height={110} rx={14} fill="#bff0ff" {...P} strokeWidth={10} /><rect x={-224} y={-282} width={220} height={50} rx={18} fill="#22347a" {...P} strokeWidth={12} /><path d="M-60,-110 L170,-110 Q236,-106 236,-10 Q236,110 170,110 L-60,110 Z" fill="#3f7fe0" {...P} strokeWidth={14} /><path d="M60,-110 L46,-210 L134,-210 L120,-110 Z" fill="#22347a" {...P} strokeWidth={12} />
      {[0, 1, 2].map((k) => { const p = ((f * vel + k * 12) % 36) / 36; return <circle key={k} cx={90 - p * 210} cy={-240 - p * 130} r={24 + p * 44} fill="#fff" stroke={INK} strokeWidth={6} opacity={0.9 * (1 - p)} />; })}<Ojitos x={100} y={-24} sep={50} r={36} tipo={ojos} piel="#3f7fe0" /><Boquita x={100} y={46} tipo={boca} w={34} />{rueda(-114)}{rueda(20)}{rueda(140)}</g></g></g>;
};

/** Termómetro (v 0-1) con carita en el bulbo */
export const TermoP: React.FC<Base & { v: number; ojos?: Ojos; boca?: BocaP }> = ({ v, ojos = 'normal', boca = 'plana', ...b }) => <g transform={T(b)}><path d="M-62,-420 Q-62,-486 0,-486 Q62,-486 62,-420 L62,90 Q134,140 134,226 A134,134 0 0 1 -134,226 Q-134,140 -62,90 Z" fill="#f4faff" {...P} strokeWidth={14} /><rect x={-28} y={140 - v * 540} width={56} height={v * 540 + 60} rx={26} fill="#ff3a2a" /><circle cy={226} r={98} fill="#ff3a2a" {...P} strokeWidth={9} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M62,${60 - i * 90} l-34,0`} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}<path d="M-42,-410 L-42,60" stroke="#8ad4ff" strokeWidth={12} strokeLinecap="round" /><Ojitos y={214} sep={38} r={28} tipo={ojos} piel="#ff3a2a" /><Boquita y={262} tipo={boca} w={28} /></g>;

/** Casco de bombero */
export const CascoB: React.FC<Base> = (b) => <g transform={T(b)}><path d="M-130,30 Q-126,-116 0,-124 Q126,-116 130,30 Z" fill="#e8303f" {...P} strokeWidth={13} /><path d="M-196,46 Q0,-20 196,46 L180,74 Q0,16 -180,74 Z" fill="#b81a2a" {...P} strokeWidth={12} /><path d="M0,-100 L46,-34 L0,20 L-46,-34 Z" fill="#ffd23f" {...P} strokeWidth={9} /><path d="M-96,-20 Q-84,-80 -44,-96" stroke="#fff" strokeOpacity={0.6} strokeWidth={14} fill="none" strokeLinecap="round" /></g>;

/** Caja de alarma de pared con campana; on = sonando */
export const CajaAl: React.FC<Base & { on?: boolean; ojos?: Ojos; boca?: BocaP }> = ({ on = true, ojos = 'susto', boca = 'grande', ...b }) => { const f = useCurrentFrame(), v = on ? Math.sin(f * 2.6) * 5 : 0; return <g transform={T(b)}>{on && <circle r={400} fill="#ff3a2a" opacity={0.25 + 0.2 * Math.sin(f / 2)} filter="url(#pi-bl)" />}<g transform={`rotate(${v})`}><rect x={-210} y={-130} width={420} height={420} rx={40} fill="#e8303a" {...P} strokeWidth={16} /><circle cy={-150} r={130} fill="url(#pi-me)" {...P} strokeWidth={14} /><circle cy={-150} r={40} fill="#ffd23f" {...P} strokeWidth={10} /><Ojitos y={70} sep={74} r={48} tipo={ojos} piel="#e8303a" /><Boquita y={170} tipo={boca} w={52} /></g>{on && [-1, 1].map((g) => [0, 1].map((k) => <path key={g + '' + k} d={`M${g * (190 + k * 60)},-270 Q${g * (250 + k * 70)},-160 ${g * (190 + k * 60)},-50`} stroke="#fff27a" strokeWidth={18} fill="none" strokeLinecap="round" opacity={(Math.floor(f / 4) + k) % 2 ? 1 : 0.25} />))}</g>; };

/** Pared de fichaje policial con líneas de estatura */
export const Fichaje: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-400} y={-300} width={1900} height={2700} fill="#c8d4dc" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-400,${480 + i * 100} L1480,${480 + i * 100}`} stroke="#4a5a74" strokeWidth={i % 2 ? 7 : 15} opacity={0.6} />)}<rect x={-400} y={1560} width={1900} height={900} fill="#4a5a74" {...P} strokeWidth={15} />{children}</g>;
