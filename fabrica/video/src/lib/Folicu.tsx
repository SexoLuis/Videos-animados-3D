/**
 * Folicu (27-dic-2026, granitos en las pompis): Hoyito (corte de piel con el folículo; `irrita`, `abre`, `bulto`, `pus`), GranoP (granito con cara), Pantalon (mezclilla que aprieta o floja),
 * SillaO (silla de oficina con cara), Leuco (defensa con casco y escudo), DuraznoA (durazno aplastado), Pasto (pelitos en fila) y DefsFo.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Durazno } from './Comezon';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsFo: React.FC = () => (
  <defs>
    <linearGradient id="fo-de" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb4ac" /><stop offset="0.6" stopColor="#f08a92" /><stop offset="1" stopColor="#b84a6a" /></linearGradient>
    <linearGradient id="fo-pe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b8784a" /><stop offset="0.4" stopColor="#6a3a1e" /><stop offset="1" stopColor="#2a140a" /></linearGradient>
    <radialGradient id="fo-gr" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#ff9a8a" /><stop offset="0.5" stopColor="#f0404a" /><stop offset="1" stopColor="#a01830" /></radialGradient>
    <radialGradient id="fo-pu" cx="38%" cy="28%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#fff2b0" /><stop offset="1" stopColor="#e8c060" /></radialGradient>
    <linearGradient id="fo-me" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a62b8" /><stop offset="0.35" stopColor="#6a9ae8" /><stop offset="1" stopColor="#26438a" /></linearGradient>
    <radialGradient id="fo-le" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#cfe4ff" /><stop offset="1" stopColor="#7a9ae0" /></radialGradient>
    <linearGradient id="fo-si" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a6a8a" /><stop offset="1" stopColor="#2a2a40" /></linearGradient>
    <radialGradient id="fo-fa" cx="38%" cy="30%" r="75%"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.7" stopColor="#ffe060" /><stop offset="1" stopColor="#ffb020" /></radialGradient>
    <filter id="fo-bl" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);

/**
 * Corte de piel con UN folículo en x=540. Superficie en y=900, bulbo en (540,1470).
 * irrita 0-1 = rojo; abre 0-1 = embudo más ancho; bulto px = loma hinchada; pus 0-1; largo = pelo que sale; dobla = inclinación del pelo
 */
export const Hoyito: React.FC<{ irrita?: number; abre?: number; bulto?: number; pus?: number; largo?: number; dobla?: number; ojos?: Ojos; boca?: BocaP; cara?: boolean; children?: React.ReactNode }> =
  ({ irrita = 0, abre = 0, bulto = 0, pus = 0, largo = 300, dobla = 0, ojos = 'feliz', boca = 'sonrisa', cara = true, children }) => {
    const f = useCurrentFrame(), S = 900, w = 84 + abre * 90, top = S - bulto, bw = Math.sin(f / 12) * 18 + dobla;
    const borde = `M-600,${S} L120,${S} C300,${S} 360,${top} ${540 - w},${top} C${540 - w + 34},${top + 20} 482,${S + 90} 480,${S + 220}`;
    const pelo = `M540,1420 L540,${S + 60} C540,${S - largo * 0.3} ${540 + bw * 0.5},${S - largo * 0.6} ${540 + bw},${S - largo}`;
    const mitad = (
      <g>
        <path d={`${borde} L470,${S + 230} C420,${S + 190 - bulto * 0.5} 330,${S + 170 - bulto * 0.4} 120,${S + 160} L-600,${S + 160} Z`} fill={mix('#f2b684', '#ff5a5a', irrita * 0.75)} {...P} strokeWidth={13} />
        {Array.from({ length: 2 }).map((_, r) => Array.from({ length: 12 }).map((_, i) => { const x = -480 + i * 74 + r * 37; return x > 330 ? null : <g key={r + '-' + i}><ellipse cx={x} cy={S + 62 + r * 50} rx={32} ry={19} fill={mix('#ffd8b0', '#ff9a8a', irrita * 0.7)} stroke="#8a4a26" strokeWidth={5} /><circle cx={x} cy={S + 62 + r * 50} r={8} fill="#a85a30" /></g>; }))}
        <path d={`M-600,${S + 20} L120,${S + 20} C300,${S + 20} 350,${top + 22} ${520 - w},${top + 22}`} stroke="#fff" strokeOpacity={0.7} strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>);
    return (
      <g><DefsFo />
        <rect x={-600} y={S + 100} width={2280} height={1700} fill="url(#fo-de)" />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-600,${S + 260 + i * 82} ${Array.from({ length: 24 }).map((_, k) => `q50,${(k % 2 ? 1 : -1) * (18 + rnd(i) * 12)} 100,0`).join(' ')}`} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={10} />)}
        {Array.from({ length: 20 }).map((_, i) => <circle key={'g' + i} cx={-420 + (i % 10) * 200 + (Math.floor(i / 10) % 2) * 100} cy={S + 840 + Math.floor(i / 10) * 160} r={102} fill="url(#fo-fa)" stroke="#b87818" strokeWidth={6} />)}
        {[-1, 1].map((g) => { const d = `M${540 + g * 460},2300 C${540 + g * 420},1900 ${540 + g * 300},1720 ${540 + g * 400},1420 Q${540 + g * 440},1260 ${540 + g * 330},1140`, c = g < 0 ? '#e8404e' : '#4a6ae0'; return <g key={g} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={56 + irrita * 20} /><path d={d} stroke={c} strokeWidth={36 + irrita * 20} /><path d={d} stroke="#fff" strokeOpacity={0.55} strokeWidth={10} strokeDasharray="30 60" strokeDashoffset={-f * 5} /></g>; })}
        {irrita > 0 && <ellipse cx={540} cy={S + 180} rx={330} ry={360} fill="#ff1a2a" opacity={irrita * (0.45 + 0.12 * Math.sin(f / 4))} filter="url(#fo-bl)" />}
        {/* vaina y hueco */}
        <path d={`M${540 - w},${top} C${540 - w + 34},${top + 20} 482,${S + 90} 480,${S + 220} L462,1330 Q380,1390 396,1490 Q420,1590 540,1592 Q660,1590 684,1490 Q700,1390 618,1330 L600,${S + 220} C598,${S + 90} ${540 + w - 34},${top + 20} ${540 + w},${top} Z`} fill={mix('#ffd8b8', '#ffa090', irrita * 0.6)} {...P} strokeWidth={13} />
        <path d={`M${540 - w + 16},${top + 10} C${540 - w + 50},${top + 36} 504,${S + 90} 504,${S + 220} L500,1380 L580,1380 L576,${S + 220} C576,${S + 90} ${540 + w - 50},${top + 36} ${540 + w - 16},${top + 10} Z`} fill={mix('#9a4a34', '#8a1424', irrita)} opacity={0.75} />
        {largo > 0 && <g fill="none" strokeLinecap="round"><path d={pelo} stroke={INK} strokeWidth={58} /><path d={pelo} stroke="#6a3a1e" strokeWidth={38} /><path d={pelo} stroke="#d89a6a" strokeWidth={9} transform="translate(-9,0)" /></g>}
        <circle cx={540} cy={1470} r={104} fill="#ffb25a" {...P} strokeWidth={12} /><path d="M466,1430 Q486,1386 530,1380" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.8} />
        {cara && <><Ojitos x={540} y={1456} sep={40} r={30} tipo={ojos} piel="#ffb25a" /><Boquita x={540} y={1514} tipo={boca} w={28} /></>}
        {pus > 0 && <g><path d={`M${540 - w * 0.9},${top + 30} Q540,${top - 120 * pus} ${540 + w * 0.9},${top + 30} L${540 + 54},${S + 200} Q540,${S + 250} ${540 - 54},${S + 200} Z`} fill="url(#fo-pu)" {...P} strokeWidth={12} opacity={pus} /><path d={`M${540 - w * 0.5},${top + 10 - 30 * pus} Q${540 - w * 0.2},${top - 40 * pus} 540,${top - 44 * pus}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" /></g>}
        {mitad}<g transform="translate(1080,0) scale(-1,1)">{mitad}</g>
        {children}
      </g>
    );
  };

/** Granito rojo con cara y punta blanca. Base en (x,y) */
export const GranoP: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; brazos?: boolean; base?: boolean; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'grande', mira = [0, 0], brazos = false, base = true, seed = 0 }) => {
  const f = useCurrentFrame(), k = 1 + Math.sin(f / 5 + seed) * 0.03, b = Math.sin(f / 4 + seed) * 14;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * k},${s / k})`}><circle cy={-90} r={210} fill="#ff3a3a" opacity={0.35} filter="url(#fo-bl)" />
    {brazos && [-1, 1].map((g) => <g key={g} fill="none" strokeLinecap="round"><path d={`M${g * 150},-80 Q${g * 240},-90 ${g * 226},${-200 + b}`} stroke={INK} strokeWidth={44} /><path d={`M${g * 150},-80 Q${g * 240},-90 ${g * 226},${-200 + b}`} stroke="#f0404a" strokeWidth={26} /></g>)}
    {base && <ellipse rx={250} ry={40} fill="#ff7a70" {...P} strokeWidth={9} />}<path d="M-190,6 Q-180,-150 -70,-200 Q0,-236 70,-200 Q180,-150 190,6 Q0,44 -190,6 Z" fill="url(#fo-gr)" {...P} strokeWidth={12} />
    <path d="M-76,-196 Q-70,-262 0,-268 Q70,-262 76,-196 Q0,-160 -76,-196 Z" fill="url(#fo-pu)" {...P} strokeWidth={11} /><path d="M-146,-60 Q-136,-126 -96,-156" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.8} />
    <Ojitos y={-92} sep={54} r={38} tipo={ojos} mira={mira} piel="#f0404a" /><Boquita y={-26} tipo={boca} w={34} /></g>;
};

/** Pantalón con cara. Cintura en (x,y). floja 0-1; aprieta 0-1 lo hace vibrar y marca pliegues */
export const Pantalon: React.FC<{ x: number; y: number; s?: number; floja?: number; aprieta?: number; ojos?: Ojos; boca?: BocaP; c?: string; cara?: boolean }> = ({ x, y, s = 1, floja = 0, aprieta = 0, ojos = 'enojo', boca = 'grande', c = 'url(#fo-me)', cara = true }) => {
  const f = useCurrentFrame(), a = Math.sin(f / 2.5) * 8 * aprieta, w = 230 - a, p = 40 + floja * 110, o = Math.sin(f / 7) * 22 * floja;
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d={`M${-w},0 L${w},0 L${w + 34 + p * 0.5 + o},700 L${60 - p * 0.1 + o},700 L10,300 L-10,300 L${-60 + p * 0.1 + o},700 L${-w - 34 - p * 0.5 + o},700 Z`} fill={c} {...P} strokeWidth={14} />
    <path d={`M${-w + 26},90 L${-w + 4},620 M${w - 26},90 L${w - 4},620`} stroke="#ffc060" strokeWidth={9} strokeDasharray="24 15" fill="none" /><path d={`M${-w},90 Q${-w + 100},130 ${-w + 120},14 M${w},90 Q${w - 100},130 ${w - 120},14`} stroke="#ffc060" strokeWidth={9} strokeDasharray="20 13" fill="none" />
    <rect x={-w - 12} y={-40} width={w * 2 + 24} height={76} rx={16} fill="#26438a" {...P} strokeWidth={12} />{[-150, -70, 70, 150].map((q) => <rect key={q} x={q - 13} y={-50} width={26} height={96} rx={8} fill="#4a72c8" {...P} strokeWidth={7} />)}<circle r={27} fill="#ffc83a" {...P} strokeWidth={9} />
    {aprieta > 0 && [-1, 1].map((g) => [0, 1, 2].map((i) => <path key={g + '' + i} d={`M${g * (w - 20)},${200 + i * 60} q${-g * 60},16 ${-g * 110},-6`} stroke="#1a2f6a" strokeWidth={12} fill="none" strokeLinecap="round" />))}
    {cara && <><Ojitos y={136} sep={70} r={44} tipo={ojos} piel="#5a86d8" /><Boquita y={214} tipo={boca} w={42} /></>}</g>;
};

/** Silla de oficina con cara; el asiento queda en (x,y). hunde 0-1 */
export const SillaO: React.FC<{ x: number; y: number; s?: number; hunde?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; respaldo?: boolean }> = ({ x, y, s = 1, hunde = 0, ojos = 'susto', boca = 'triste', mira = [0, 0], respaldo = true }) => {
  const h = hunde * 34;
  return <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={470} rx={330} ry={36} fill="#000" opacity={0.3} />
    {respaldo && <g><rect x={-30} y={-160} width={60} height={200} fill="#8a90a8" {...P} strokeWidth={11} /><rect x={-250} y={-640} width={500} height={520} rx={90} fill="url(#fo-si)" {...P} strokeWidth={14} /><path d="M-206,-560 Q-216,-400 -200,-240" stroke="#fff" strokeOpacity={0.4} strokeWidth={20} strokeLinecap="round" fill="none" /></g>}
    <rect x={-28} y={120} width={56} height={230} fill="#a8b0c4" {...P} strokeWidth={11} />{[-1, 1].map((g) => <g key={g}><path d={`M0,340 L${g * 250},420`} stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d={`M0,340 L${g * 250},420`} stroke="#6a7088" strokeWidth={32} strokeLinecap="round" /><circle cx={g * 256} cy={446} r={30} fill="#2a2a36" {...P} strokeWidth={9} /></g>)}<circle cy={446} r={30} fill="#2a2a36" {...P} strokeWidth={9} />
    <path d={`M-310,30 Q-316,${-20} -250,-22 Q0,${-20 + h * 2} 250,-22 Q316,-20 310,30 L300,130 Q290,170 240,170 L-240,170 Q-290,170 -300,130 Z`} fill="url(#fo-si)" {...P} strokeWidth={14} /><Ojitos y={66 + h * 0.4} sep={76} r={40} tipo={ojos} mira={mira} piel="#4a4a66" /><Boquita y={134} tipo={boca} w={36} /></g>;
};

/** Glóbulo blanco con casco y escudo o espada */
export const Leuco: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; arma?: 'escudo' | 'espada' | 'no'; g?: number; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'grande', mira = [0, 0], arma = 'espada', g = 1, seed = 0 }) => {
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 4 + seed)) * 18, w = Math.sin(f / 3 + seed) * 24;
  const bl = Array.from({ length: 13 }).map((_, i) => { const a = (i / 13) * 6.283, q = 118 + Math.sin(f / 7 + i * 2) * 7; return [Math.cos(a) * q, Math.sin(a) * q]; });
  return <g transform={`translate(${x},${y - b * s}) rotate(${r}) scale(${s * g},${s})`}>{bl.map(([a, c], i) => <circle key={i} cx={a} cy={c} r={32} fill="#a8c4f4" {...P} strokeWidth={11} />)}<circle r={124} fill="url(#fo-le)" /><path d="M-86,-30 Q-74,-84 -26,-98" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" />
    {[[-50, 74], [40, 82], [0, 60]].map(([a, c], i) => <circle key={i} cx={a} cy={c} r={20} fill="#8a7ae0" opacity={0.5} />)}<Ojitos y={-6} sep={46} r={34} tipo={ojos} mira={mira} piel="#cfe4ff" /><Boquita y={52} tipo={boca} w={34} />
    <path d="M-116,-60 Q-108,-160 0,-164 Q108,-160 116,-60 Q0,-92 -116,-60 Z" fill="#ffc83a" {...P} strokeWidth={11} /><path d="M-10,-160 Q30,-240 110,-214 Q80,-170 20,-158 Z" fill="#e8303a" {...P} strokeWidth={9} />
    {arma === 'espada' && <g transform={`translate(150,20) rotate(${30 + w})`}><path d="M-15,-20 L-15,-210 L0,-246 L15,-210 L15,-20 Z" fill="#e8f0fa" {...P} strokeWidth={9} /><rect x={-48} y={-26} width={96} height={24} rx={10} fill="#ffc83a" {...P} strokeWidth={8} /><rect x={-12} y={-4} width={24} height={58} rx={9} fill="#8a4a2a" {...P} strokeWidth={8} /></g>}
    {arma === 'escudo' && <g transform="translate(140,30)"><path d="M-74,-90 Q0,-116 74,-90 Q80,40 0,104 Q-80,40 -74,-90 Z" fill="#3f8fe0" {...P} strokeWidth={11} /><path d="M0,-70 L0,66 M-50,-14 L50,-14" stroke="#fff" strokeWidth={22} strokeLinecap="round" /></g>}</g>;
};

/** Durazno que se aplasta contra una superficie: ap 0-1; base fija en y */
export const DuraznoA: React.FC<Omit<React.ComponentProps<typeof Durazno>, 'r'> & { ap?: number }> = ({ x, y, s = 1, ap = 0, ...p }) => <g transform={`translate(${x},${y}) scale(${s * (1 + ap * 0.24)},${s * (1 - ap * 0.3)}) translate(0,-262)`}><Durazno x={0} y={0} {...p} /></g>;
