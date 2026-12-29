/**
 * Piezas de «rojo-al-tomar» (29-dic-2026): Toxi (acetaldehído = basura tóxica con cara), EnzimaE (enzima barrendera; `rota`, `barre`), EscobaP (`rota`), HeliceE (ADN),
 * VasoAbre (vaso de la piel que se ensancha; `d` 0-1), FoquitoN (foquito de Navidad; `on`), SerieN (serie de foquitos), GloboT (planeta con el este de Asia marcado),
 * EsofagoR (esófago en corte; `dano`), CuentaH (nota de la cuenta), BoteB (bote que se desborda; `llena`), PastiP (antialérgico; `brocha`). Poner <DefsEs /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { BocaP } from './Piezas';
import { GloboRojo } from './Anatomia';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const DefsEs: React.FC = () => (
  <defs>
    <radialGradient id="eb-to" cx="35%" cy="28%" r="85%"><stop offset="0" stopColor="#eaff8a" /><stop offset="0.5" stopColor="#9ad02a" /><stop offset="1" stopColor="#3f7a10" /></radialGradient>
    <radialGradient id="eb-en" cx="35%" cy="28%" r="85%"><stop offset="0" stopColor="#e0c8ff" /><stop offset="0.5" stopColor="#9a6af0" /><stop offset="1" stopColor="#4a24a0" /></radialGradient>
    <linearGradient id="eb-pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#d08a1a" /></linearGradient>
    <linearGradient id="eb-va" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a0e2a" /><stop offset="0.5" stopColor="#d8283e" /><stop offset="1" stopColor="#7a0a22" /></linearGradient>
    <radialGradient id="eb-fo" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#ffd0c0" /><stop offset="0.45" stopColor="#ff3a3a" /><stop offset="1" stopColor="#a00a1e" /></radialGradient>
    <radialGradient id="eb-ma" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#8ae0ff" /><stop offset="1" stopColor="#1a6ac8" /></radialGradient>
    <linearGradient id="eb-me" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8eef8" /><stop offset="0.5" stopColor="#a8b4c8" /><stop offset="1" stopColor="#6a768c" /></linearGradient>
    <filter id="eb-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);

/** Acetaldehído: bolita tóxica con picos y vapor */
export const Toxi: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; seed?: number; brazos?: boolean }> = ({ ojos = 'enojo', boca = 'grande', mira = [0, 0], seed = 0, brazos = false, ...b }) => {
  const f = useCurrentFrame(), k = Math.sin(f / 5 + seed) * 5, w = Math.sin(f / 4 + seed) * 18;
  const d = Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * 6.283, R = i % 2 ? 98 + k : 134 - k; return `${i ? 'L' : 'M'}${Math.cos(a) * R},${Math.sin(a) * R}`; }).join(' ') + ' Z';
  return <g transform={T(b)}>{[0, 1].map((i) => { const p = ((f + i * 22 + seed * 9) % 44) / 44; return <path key={i} d={`M${-40 + i * 80},${-120 - p * 90} q-26,-34 0,-60 q26,-30 0,-60`} stroke="#c8f06a" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.8 * (1 - p)} />; })}
    {brazos && [-1, 1].map((g) => <Ln key={g} d={`M${g * 90},20 Q${g * 190},10 ${g * 180},${-90 + g * w}`} w={26} c="#7ab81a" />)}
    <path d={d} fill="url(#eb-to)" {...P} strokeWidth={12} /><path d="M-66,-36 Q-54,-72 -18,-80" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} /><Ojitos y={-10} sep={38} r={30} tipo={ojos} mira={mira} piel="#9ad02a" /><Boquita y={46} tipo={boca} w={30} /></g>;
};

/** Escoba; (0,0) = mitad del palo. rota: palo quebrado y cerdas caídas */
export const EscobaP: React.FC<Base & { rota?: boolean }> = ({ rota = false, ...b }) => <g transform={T(b)}>
  {rota ? <g><Ln d="M0,-260 L-8,-40 L14,-20" w={26} c="#c87a3a" /><g transform="rotate(38,10,10)"><Ln d="M4,20 L-10,40 L0,190" w={26} c="#c87a3a" /><path d="M-70,180 L70,180 L96,300 L50,280 L34,330 L-6,276 L-30,340 L-60,286 L-104,310 Z" fill="url(#eb-pa)" {...P} strokeWidth={12} /><rect x={-80} y={160} width={160} height={40} rx={12} fill="#e8303a" {...P} strokeWidth={11} /></g>{[[-60, 330, 30], [120, 350, -40], [40, 380, 80]].map(([x, y, a], i) => <path key={i} d="M-34,0 L34,0" stroke="#e0a83a" strokeWidth={13} strokeLinecap="round" transform={`translate(${x},${y}) rotate(${a})`} />)}</g>
    : <g><Ln d="M0,-280 L0,180" w={26} c="#c87a3a" /><path d="M-76,180 L76,180 L124,370 Q0,400 -124,370 Z" fill="url(#eb-pa)" {...P} strokeWidth={12} />{[-60, -20, 20, 60].map((x) => <path key={x} d={`M${x * 0.7},210 L${x * 1.4},360`} stroke="#a8620e" strokeWidth={9} />)}<rect x={-86} y={160} width={172} height={44} rx={12} fill="#e8303a" {...P} strokeWidth={11} /></g>}</g>;

/** Enzima barrendera (morada, con gorra). barre: mueve la escoba */
export const EnzimaE: React.FC<Base & { rota?: boolean; barre?: boolean; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; escoba?: boolean }> = ({ rota = false, barre = false, ojos = 'feliz', boca = 'grande', mira = [0, 0], escoba = true, ...b }) => {
  const f = useCurrentFrame(), a = barre ? Math.sin(f / 2.6) * 20 : rota ? 6 : 10;
  return <g transform={T(b)}><ellipse cy={300} rx={190} ry={26} fill="#000" opacity={0.3} />{[-1, 1].map((g) => <g key={g}><Ln d={`M${g * 62},150 L${g * 70},262`} w={36} c="#8a5ae0" /><ellipse cx={g * 88} cy={280} rx={54} ry={24} fill="#3a2470" {...P} strokeWidth={10} /></g>)}
    <Ln d="M-140,30 Q-250,70 -190,150" w={34} c="#8a5ae0" />
    <path d="M-30,-170 Q-180,-170 -176,0 Q-180,176 0,176 Q180,176 176,0 Q180,-150 60,-168 Q50,-112 10,-112 Q-26,-116 -30,-170 Z" fill="url(#eb-en)" {...P} strokeWidth={13} /><path d="M-134,-40 Q-124,-100 -76,-126" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.75} />
    <Ojitos y={-20} sep={58} r={44} tipo={ojos} mira={mira} piel="#9a6af0" /><Boquita y={66} tipo={boca} w={46} />
    <g transform="translate(-4,-150) rotate(-4)"><path d="M-130,6 Q-120,-110 0,-114 Q120,-110 130,6 Z" fill="#ffd23f" {...P} strokeWidth={12} /><path d="M100,-10 Q220,-16 240,30 Q160,24 -130,16 L-130,-8 Z" fill="#e8a81a" {...P} strokeWidth={11} /></g>
    {escoba && <g transform={`rotate(${a},220,60)`}><EscobaP x={230} y={30} s={0.86} rota={rota} /></g>}<Ln d={`M140,30 Q210,20 ${226 + (barre ? a * 0.4 : 0)},50`} w={34} c="#8a5ae0" /></g>;
};

/** Hélice de ADN vertical; marca = tramo cambiado en rojo */
export const HeliceE: React.FC<Base & { marca?: number }> = ({ marca = 0, ...b }) => {
  const f = useCurrentFrame(), n = 15, X = (i: number, g: number) => g * 150 * Math.sin(i * 0.55 + f / 14), Y = (i: number) => -560 + i * 80;
  const d = (g: number) => Array.from({ length: n * 4 - 3 }).map((_, i) => `${i ? 'L' : 'M'}${X(i / 4, g)},${Y(i / 4)}`).join(' ');
  return <g transform={T(b)}>{Array.from({ length: n }).map((_, i) => { const m = marca > 0 && (i === 7 || i === 8); return <g key={i}>{m && <circle cy={Y(i)} r={130} fill="#ff3a2a" opacity={0.5 * marca} filter="url(#eb-bl)" />}<path d={`M${X(i, 1)},${Y(i)} L${X(i, -1)},${Y(i)}`} stroke={INK} strokeWidth={38} strokeLinecap="round" /><path d={`M${X(i, 1)},${Y(i)} L0,${Y(i)}`} stroke={m ? '#ff4a3a' : ['#ffd23f', '#7ed957'][i % 2]} strokeWidth={22} /><path d={`M0,${Y(i)} L${X(i, -1)},${Y(i)}`} stroke={m ? '#a01020' : ['#ff8ac0', '#6ec8ff'][i % 2]} strokeWidth={22} /></g>; })}<Ln d={d(1)} w={36} c="#8a7ae0" /><Ln d={d(-1)} w={36} c="#4ac0e8" /></g>;
};

/** Vaso sanguíneo de la piel que se ensancha con d 0-1 (mundo fijo) */
export const VasoAbre: React.FC<{ d: number; children?: React.ReactNode }> = ({ d, children }) => {
  const f = useCurrentFrame(), h = 90 + d * 230, y0 = 1180, bor = (g: number, e: number) => `M-300,${y0 + g * (h + e)} ${Array.from({ length: 9 }).map((_, i) => `q105,${(i % 2 ? 26 : -26) + Math.sin(f / 9 + i) * 5} 210,0`).join(' ')}`;
  return <g>
    <rect x={-400} y={-300} width={1900} height={2700} fill={mix('#ffb898', '#ff6a5a', d)} /><path d="M-400,-300 L1500,-300 L1500,700 Q1100,740 540,700 T-400,700 Z" fill={mix('#ffd8b8', '#ff8a74', d)} {...P} strokeWidth={14} />
    {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 11 }).map((__, c) => <g key={r + '-' + c} transform={`translate(${-60 + c * 120 + (r % 2) * 60},${500 + r * 74})`}><ellipse rx={52} ry={30} fill={mix('#fff0dc', '#ffb4a0', d)} stroke="#c8704a" strokeWidth={7} /><circle r={10} fill="#c8704a" /></g>))}
    <path d={`${bor(-1, 44)} L1600,${y0 + h + 44} ${''}`} fill="none" /><path d={bor(0, 0)} stroke={INK} strokeWidth={h * 2 + 104} fill="none" /><path d={bor(0, 0)} stroke="#ff8a9a" strokeWidth={h * 2 + 76} fill="none" /><path d={bor(0, 0)} stroke="#c83a54" strokeWidth={h * 2 + 18} fill="none" /><path d={bor(0, 0)} stroke="#a01a34" strokeWidth={h * 2} fill="none" />
    {Array.from({ length: 6 + Math.round(d * 12) }).map((_, i) => <GloboRojo key={i} x={((rnd(i) * 1500 + f * (13 + rnd(i + 2) * 8)) % 1500) - 200} y={y0 + (rnd(i + 5) - 0.5) * h * 1.5} s={0.95 + d * 0.35} r={f * 3 + i * 40} cara={i % 3 === 0} />)}
    {children}</g>;
};

/** Foquito de Navidad con cara; c = color del vidrio */
export const FoquitoN: React.FC<Base & { on?: number; ojos?: Ojos; boca?: BocaP; c?: string }> = ({ on = 1, ojos = 'feliz', boca = 'grande', c = 'url(#eb-fo)', ...b }) => <g transform={T(b)}>{on > 0 && <circle cy={40} r={330} fill="#ff4a3a" opacity={0.55 * on} filter="url(#eb-bl)" />}<rect x={-70} y={-210} width={140} height={120} rx={18} fill="#2a8a4a" {...P} strokeWidth={13} /><path d="M-70,-170 L70,-170 M-70,-134 L70,-134" stroke="#0e4a24" strokeWidth={11} /><path d="M-66,-96 Q-190,0 -150,130 Q-100,240 0,290 Q100,240 150,130 Q190,0 66,-96 Z" fill={on > 0.3 ? c : '#5a3a44'} {...P} strokeWidth={14} /><path d="M-112,20 Q-116,-30 -66,-66" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.8} /><Ojitos y={50} sep={56} r={42} tipo={ojos} piel="#e8303a" /><Boquita y={138} tipo={boca} w={42} /></g>;
/** Serie de foquitos de colores que parpadean */
export const SerieN: React.FC<{ y: number; n?: number }> = ({ y, n = 8 }) => { const f = useCurrentFrame(), C = ['#ff3a4a', '#ffd23f', '#4ccf6a', '#3f8fe0', '#ff8ac0']; return <g><path d={`M-60,${y} ${Array.from({ length: n }).map(() => `q${1200 / n / 2},70 ${1200 / n},0`).join(' ')}`} fill="none" stroke="#1a6a3a" strokeWidth={13} />{Array.from({ length: n }).map((_, i) => { const x = -60 + (i + 0.5) * (1200 / n), on = Math.floor(f / 8 + i) % 2; return <g key={i} transform={`translate(${x},${y + 56})`}>{on ? <circle r={64} fill={C[i % 5]} opacity={0.4} filter="url(#eb-bl)" /> : null}<path d="M-20,-20 Q-40,20 0,60 Q40,20 20,-20 Z" fill={on ? C[i % 5] : mix(C[i % 5], '#1a1218', 0.5)} {...P} strokeWidth={8} /></g>; })}</g>; };

/** Planeta con Asia de frente y el este marcado con k 0-1 */
export const GloboT: React.FC<Base & { k?: number }> = ({ k = 1, ...b }) => { const f = useCurrentFrame(), p = (f % 30) / 30, id = 'gl' + React.useId().replace(/[^a-zA-Z0-9]/g, ''); return <g transform={T(b)}><circle r={440} fill="#6ec8ff" opacity={0.35} filter="url(#eb-bl)" /><circle r={400} fill="url(#eb-ma)" {...P} strokeWidth={16} /><clipPath id={id}><circle r={392} /></clipPath><g clipPath={`url(#${id})`}>
  <path d="M-420,-180 Q-300,-330 -60,-330 Q180,-340 330,-240 Q300,-170 240,-180 Q250,-110 190,-90 Q214,-40 176,-30 Q160,-70 120,-70 Q150,10 110,70 Q60,110 30,100 Q50,170 20,220 Q-20,190 -30,120 Q-70,90 -110,100 Q-140,190 -180,250 Q-220,160 -240,80 Q-320,70 -350,140 Q-430,150 -460,40 Z" fill="#6ad06a" {...P} strokeWidth={12} />
  <path d="M250,-120 Q300,-90 270,-20 Q230,20 220,-10 Q250,-50 236,-100 Z" fill="#6ad06a" {...P} strokeWidth={10} /><ellipse cx={90} cy={270} rx={90} ry={32} fill="#6ad06a" {...P} strokeWidth={10} transform="rotate(12,90,270)" /><ellipse cx={170} cy={360} rx={120} ry={60} fill="#e8c86a" {...P} strokeWidth={10} />
  <path d="M40,-190 Q180,-230 240,-180 Q250,-110 190,-90 Q214,-40 176,-30 Q160,-70 120,-70 Q150,10 110,70 Q40,60 10,-20 Q-10,-120 40,-190 Z" fill="#ff5a4a" opacity={k} stroke={INK} strokeWidth={9} /><path d="M250,-120 Q300,-90 270,-20 Q230,20 220,-10 Q250,-50 236,-100 Z" fill="#ff5a4a" opacity={k} stroke={INK} strokeWidth={9} /></g>
  <path d="M-330,-150 Q-270,-270 -150,-330" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.6} />{k > 0 && <g transform="translate(130,-60)"><circle r={60 + p * 130} fill="none" stroke="#fff27a" strokeWidth={14} opacity={(1 - p) * k} /><g transform={`translate(0,${-Math.abs(Math.sin(f / 6)) * 24}) scale(${k})`}><path d="M0,0 Q-86,-100 -70,-170 Q-54,-236 0,-236 Q54,-236 70,-170 Q86,-100 0,0 Z" fill="#ffd23f" {...P} strokeWidth={13} /><circle cy={-164} r={28} fill="#fff" {...P} strokeWidth={9} /></g></g>}</g>; };

/** Esófago en corte vertical (mundo fijo). dano 0-1: células que se dañan */
export const EsofagoR: React.FC<{ dano?: number; children?: React.ReactNode }> = ({ dano = 0, children }) => { const f = useCurrentFrame(); return <g>
  {[-1, 1].map((g) => <g key={g}><rect x={g < 0 ? -400 : 770} y={-300} width={710} height={2700} fill="#b83a54" {...P} strokeWidth={14} />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${540 + g * (430 + i * 40)},-300 L${540 + g * (430 + i * 40)},2300`} stroke="#e8708a" strokeWidth={12} strokeDasharray="90 26" strokeDashoffset={i * 40} />)}
    {Array.from({ length: 13 }).map((_, i) => { const m = dano > 0 && (i === 5 || i === 6 || i === 7) && (g > 0 || i === 6), k = m ? dano : 0; return <g key={i} transform={`translate(${540 + g * 290},${330 + i * 118}) scale(${1 + k * 0.28})`}><rect x={-76} y={-52} width={152} height={104} rx={34} fill={mix('#ffb0b8', '#6a7a2a', k)} {...P} strokeWidth={11} /><circle r={26} fill={mix('#c8486a', '#2a3a0a', k)} {...P} strokeWidth={7} />{(m || i % 4 === 1) && <Ojitos y={-4} sep={20} r={16} tipo={m && dano > 0.4 ? 'enojo' : 'normal'} piel={mix('#ffb0b8', '#6a7a2a', k)} />}</g>; })}</g>)}
  {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${440 + i * 50},${((f * 12 + i * 420) % 2200) - 200} l0,150`} stroke="#ffd45a" strokeWidth={18} strokeLinecap="round" opacity={0.6} />)}{children}</g>; };

/** Nota de la cuenta con carita; total = cifra */
export const CuentaH: React.FC<Base & { sale?: number }> = ({ sale = 1, ...b }) => <g transform={T(b)}><g transform={`scale(1,${sale})`}><path d={`M-150,-260 L150,-260 L150,270 ${Array.from({ length: 6 }).map((_, i) => `L${125 - i * 50},${i % 2 ? 270 : 230}`).join(' ')} L-150,270 Z`} fill="#fffaf0" {...P} strokeWidth={13} /><g transform="translate(0,-190) scale(0.42)"><path d="M-112,-60 L112,-60 Q80,80 0,90 Q-80,80 -112,-60 Z M0,90 L0,150 M-60,154 L60,154" fill="#ffc83a" stroke={INK} strokeWidth={22} strokeLinejoin="round" /></g>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-114} y={-100 + i * 56} width={120} height={20} rx={8} fill="#8a94a8" /><rect x={50} y={-100 + i * 56} width={64} height={20} rx={8} fill="#5a647c" /></g>)}<path d="M-114,136 L114,136" stroke={INK} strokeWidth={9} /><rect x={-14} y={160} width={130} height={36} rx={10} fill="#e8303a" {...P} strokeWidth={8} /></g></g>;

/** Bote de basura que se desborda de Toxi; llena 0-1 */
export const BoteB: React.FC<Base & { llena?: number }> = ({ llena = 1, ...b }) => <g transform={T(b)}><ellipse cy={330} rx={280} ry={36} fill="#000" opacity={0.3} />{([[-110, -170, 0.8], [90, -180, 0.85], [-10, -270, 0.8], [-190, -110, 0.6], [180, -120, 0.62]] as number[][]).map(([x, y, s], i) => llena * 5 > i && <Toxi key={i} x={x} y={y} s={s * Math.min(1, llena * 5 - i)} seed={i} ojos={i % 2 ? 'feliz' : 'enojo'} />)}<path d="M-230,-120 L230,-120 L190,320 L-190,320 Z" fill="url(#eb-me)" {...P} strokeWidth={15} />{[-120, -40, 40, 120].map((x) => <path key={x} d={`M${x},-60 L${x * 0.86},270`} stroke="#5a647c" strokeWidth={16} strokeLinecap="round" />)}<rect x={-256} y={-146} width={512} height={56} rx={22} fill="#c8d0e0" {...P} strokeWidth={14} /></g>;

/** Pastilla antialérgica con cara; brocha: lleva brocha con pintura color piel */
export const PastiP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; brocha?: boolean }> = ({ ojos = 'feliz', boca = 'grande', brocha = false, ...b }) => { const f = useCurrentFrame(), w = Math.sin(f / 3) * 20; return <g transform={T(b)}><Ln d="M-130,40 Q-220,70 -200,160" w={32} c="#e8f0fa" /><rect x={-160} y={-190} width={320} height={400} rx={160} fill="#fff" {...P} strokeWidth={14} /><path d="M-160,10 L160,10 L160,50 A160,160 0 0 1 -160,50 Z" fill="#3fb8d8" {...P} strokeWidth={12} /><path d="M-108,-60 Q-100,-130 -46,-150" stroke="#bfe8ff" strokeWidth={18} fill="none" strokeLinecap="round" /><Ojitos y={-50} sep={58} r={42} tipo={ojos} piel="#fff" /><Boquita y={66} tipo={boca} w={42} />{brocha ? <g transform={`translate(250,-40) rotate(${30 + w})`}><Ln d="M0,60 L0,-60" w={26} c="#c87a3a" /><rect x={-60} y={-130} width={120} height={70} rx={12} fill="#c8d0e0" {...P} strokeWidth={11} /><path d="M-56,-130 L-60,-220 Q0,-244 60,-220 L56,-130 Z" fill="#f4c09a" {...P} strokeWidth={11} /></g> : null}<Ln d={brocha ? 'M130,40 Q200,50 244,-10' : 'M130,40 Q220,70 200,160'} w={32} c="#e8f0fa" /></g>; };
