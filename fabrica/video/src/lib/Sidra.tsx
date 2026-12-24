/**
 * Piezas de «sidra-burbujas» (24-dic-2026): copa y botella de sidra, molécula de alcohol fiestera, burbuja de CO₂, estómago en corte con píloro,
 * vellosidades con capilares, curva de alcohol en sangre, pista de baile y coche. Poner <DefsS /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { BocaP } from './Piezas';
import { GloboRojo } from './Anatomia';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsS: React.FC = () => (
  <defs>
    <linearGradient id="sd-oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2a0" /><stop offset="0.5" stopColor="#ffc83a" /><stop offset="1" stopColor="#e0881a" /></linearGradient>
    <linearGradient id="sd-bot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5ad08a" /><stop offset="0.4" stopColor="#2a8a52" /><stop offset="1" stopColor="#0e4a2a" /></linearGradient>
    <radialGradient id="sd-bur" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c8f0ff" /><stop offset="1" stopColor="#5ab8f0" /></radialGradient>
    <radialGradient id="sd-eta" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#ffc0f0" /><stop offset="0.55" stopColor="#f05ab8" /><stop offset="1" stopColor="#a01a88" /></radialGradient>
    <linearGradient id="sd-mus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a8a" /><stop offset="1" stopColor="#c83a50" /></linearGradient>
    <radialGradient id="sd-lum" cx="50%" cy="40%" r="75%"><stop offset="0" stopColor="#b83a5a" /><stop offset="1" stopColor="#5a1030" /></radialGradient>
    <linearGradient id="sd-vil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd0c0" /><stop offset="0.5" stopColor="#ff9a9a" /><stop offset="1" stopColor="#d85a78" /></linearGradient>
    <linearGradient id="sd-coc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a6a" /><stop offset="1" stopColor="#c01e30" /></linearGradient>
    <filter id="sd-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);

/** Burbuja de CO₂ */
export const Burb: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; cara?: boolean; seed?: number; o?: number }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], cara = true, seed = 0, o = 1 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4 + seed) * 0.05;
  return <g opacity={o} transform={`translate(${x},${y}) scale(${s * (1 + w)},${s * (1 - w)})`}><circle r={70} fill="url(#sd-bur)" fillOpacity={0.88} {...P} strokeWidth={7} /><path d="M-46,-18 Q-38,-48 -8,-54" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" /><circle cx={42} cy={34} r={8} fill="#fff" />{cara && <g><Ojitos y={-2} sep={25} r={18} tipo={ojos} mira={mira} piel="#c8f0ff" /><Boquita y={32} tipo={boca} w={17} /></g>}</g>;
};

/** Molécula de alcohol fiestera (rosa, con gorrito) */
export const Etanol: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; gorro?: boolean; seed?: number; anda?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', mira = [0, 0], gorro = true, seed = 0, anda = true }) => {
  const f = useCurrentFrame(), b = anda ? Math.abs(Math.sin(f / 4 + seed)) * 14 : 0, k = Math.sin(f / 4 + seed) * 16 * (anda ? 1 : 0);
  return (
    <g transform={`translate(${x},${y - b}) rotate(${r}) scale(${s})`}>
      {[-1, 1].map((g) => <g key={g}><path d={`M${g * 24},50 L${g * 26 + k * g},96`} stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d={`M${g * 24},50 L${g * 26 + k * g},96`} stroke="#f05ab8" strokeWidth={8} strokeLinecap="round" /><path d={`M${g * 54},4 L${g * 94},${-22 + k}`} stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d={`M${g * 54},4 L${g * 94},${-22 + k}`} stroke="#f05ab8" strokeWidth={8} strokeLinecap="round" /></g>)}
      <circle r={62} fill="url(#sd-eta)" {...P} strokeWidth={8} /><path d="M-40,-18 Q-32,-44 -6,-48" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.85} />
      <Ojitos y={-2} sep={23} r={18} tipo={ojos} mira={mira} piel="#f05ab8" /><Boquita y={28} tipo={boca} w={17} />
      {gorro && <g transform="translate(6,-54) rotate(8)"><path d="M-32,6 L0,-72 L32,6 Q0,18 -32,6 Z" fill="#ffd23f" {...P} /><path d="M-18,-24 L18,-14 M-25,-4 L26,2" stroke="#3f7fe0" strokeWidth={9} /><circle cy={-74} r={13} fill="#7ed957" {...P} strokeWidth={5} /></g>}
    </g>
  );
};

/** Copa flauta. (0,0) = centro del cáliz. gas: con burbujas */
export const Copa: React.FC<{ x: number; y: number; s?: number; r?: number; gas?: boolean; caras?: boolean; ojos?: Ojos; nivel?: number }> = ({ x, y, s = 1, r = 0, gas = true, caras = false, ojos = 'feliz', nivel = 1 }) => {
  const f = useCurrentFrame(), id = 'cp' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const C = 'M-112,-300 L112,-300 Q128,60 62,190 Q34,240 0,240 Q-34,240 -62,190 Q-128,60 -112,-300 Z', yl = -210 + (1 - nivel) * 380;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <ellipse cy={474} rx={140} ry={20} fill="#000" opacity={0.28} />
      <path d="M-9,236 L-9,440 Q-20,452 -112,462 L112,462 Q20,452 9,440 L9,236 Z" fill="#dff4ff" {...P} strokeWidth={8} />
      <defs><clipPath id={id}><path d={C} /></clipPath></defs>
      <path d={C} fill="#eafaff" fillOpacity={0.35} />
      <g clipPath={`url(#${id})`}><path d={`M-200,${yl + Math.sin(f / 5) * 5} Q0,${yl - Math.sin(f / 5) * 12} 200,${yl + Math.sin(f / 5) * 5} L200,300 L-200,300 Z`} fill="url(#sd-oro)" />
        {gas && Array.from({ length: 26 }).map((_, i) => { const p = ((f * (1.1 + rnd(i)) + rnd(i + 3) * 90) % 90) / 90, b = 230 - p * (230 - yl); return <circle key={i} cx={(rnd(i + 7) - 0.5) * (120 + p * 80) + Math.sin(f / 5 + i) * 5} cy={b} r={5 + rnd(i + 1) * 9 * (0.5 + p)} fill="#fff" fillOpacity={0.55} stroke="#fff" strokeWidth={3} />; })}
        {gas && Array.from({ length: 11 }).map((_, i) => <circle key={'e' + i} cx={-110 + i * 22} cy={yl + Math.sin(f / 4 + i) * 4} r={15} fill="#fffbe8" stroke="#e8c870" strokeWidth={3} />)}
        {caras && [[-34, 130, 0.5], [38, 20, 0.62], [-42, -70, 0.7]].map(([a, b, k], i) => <Burb key={i} x={a} y={b + Math.sin(f / 7 + i) * 10} s={k} ojos={ojos} boca={ojos === 'susto' ? 'o' : 'grande'} seed={i} />)}</g>
      <path d={C} fill="none" {...P} strokeWidth={10} /><path d="M-84,-262 Q-92,0 -50,150" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** Botella de sidra con corcho que salta. (0,0) = centro */
export const Botella: React.FC<{ x: number; y: number; s?: number; r?: number; corcho?: number }> = ({ x, y, s = 1, r = 0, corcho = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cy={330} rx={130} ry={20} fill="#000" opacity={0.28} />
    <path d="M-40,-330 L40,-330 L40,-180 Q112,-110 112,0 L112,300 Q112,326 86,326 L-86,326 Q-112,326 -112,300 L-112,0 Q-112,-110 -40,-180 Z" fill="url(#sd-bot)" {...P} strokeWidth={10} />
    <path d="M-46,-336 L46,-336 L46,-216 L-46,-216 Z" fill="#ffc83a" {...P} strokeWidth={8} />
    <rect x={-112} y={30} width={224} height={180} fill="#fff4dc" {...P} strokeWidth={8} /><path d="M0,72 q-54,-32 -54,22 q0,56 54,86 q54,-30 54,-86 q0,-54 -54,-22 Z" fill="#e8323c" {...P} /><path d="M0,72 q0,-28 18,-36" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M10,50 q34,-18 44,6 q-30,14 -44,-6 Z" fill="#7ed957" {...P} strokeWidth={4} />
    <path d="M-82,-20 L-82,280" stroke="#fff" strokeOpacity={0.4} strokeWidth={14} strokeLinecap="round" />
    <g transform={`translate(${corcho * 60},${-360 - corcho * 420}) rotate(${corcho * 300})`}><path d="M-34,24 L-28,-16 Q-48,-24 -40,-52 Q0,-80 40,-52 Q48,-24 28,-16 L34,24 Z" fill="#d8a060" {...P} /></g>
  </g>
);

const BLOB = 'M600,700 C690,570 930,620 940,880 C948,1150 780,1330 580,1330 C450,1330 390,1260 420,1180 C450,1100 570,1110 610,1000 C640,900 560,800 600,700 Z';
const ESO = 'M640,470 Q640,620 680,740', PIL = 'M500,1230 Q360,1220 270,1290 Q190,1350 190,1480 L190,1900';
/** Estómago en corte (mundo fijo 1080×1920): esófago arriba, píloro abajo a la izquierda (≈330,1245), duodeno que baja. abre 0-1 · nivel = y del líquido */
export const EstomagoX: React.FC<{ abre?: number; nivel?: number; hincha?: number; cara?: Ojos; caraBoca?: BocaP; children?: React.ReactNode }> = ({ abre = 0, nivel = 1010, hincha = 0, cara, caraBoca = 'plana', children }) => {
  const f = useCurrentFrame(), id = 'es' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const capa = (w: number, c: string) => <g key={w} stroke={c} fill={c} strokeLinejoin="round" strokeLinecap="butt"><path d={BLOB} strokeWidth={w} transform={`translate(${-hincha * 760 * 0.08},${-hincha * 1000 * 0.08}) scale(${1 + hincha * 0.08})`} /><path d={ESO} fill="none" strokeWidth={64 + w} /><path d={PIL} fill="none" strokeWidth={92 + w} /></g>;
  return (
    <g>
      <g transform="translate(18,30)" opacity={0.3} filter="url(#sd-bl)">{capa(110, '#000')}</g>
      {capa(118, INK)}{capa(98, 'url(#sd-mus)')}{capa(58, '#ffd8c8')}{capa(40, '#d8486a')}{capa(26, '#ffa8b0')}{capa(0, 'url(#sd-lum)')}
      <ellipse cx={640} cy={470} rx={88} ry={22} fill="url(#sd-mus)" {...P} strokeWidth={9} /><ellipse cx={640} cy={470} rx={38} ry={10} fill="#5a1030" />
      <defs><clipPath id={id}><path d={BLOB} transform={`translate(${-hincha * 760 * 0.08},${-hincha * 1000 * 0.08}) scale(${1 + hincha * 0.08})`} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${650 + i * 44},640 Q${700 + i * 40 + Math.sin(f / 12 + i) * 10},900 ${600 + i * 40},1330`} fill="none" stroke="#e06a84" strokeWidth={15} strokeLinecap="round" opacity={0.42} />)}
        <path d={`M300,${nivel + Math.sin(f / 6) * 9} Q680,${nivel - Math.sin(f / 6) * 24} 1100,${nivel + Math.sin(f / 6) * 9} L1100,1500 L300,1500 Z`} fill="url(#sd-oro)" opacity={0.82} />
        <path d={`M300,${nivel + Math.sin(f / 6) * 9} Q680,${nivel - Math.sin(f / 6) * 24} 1100,${nivel + Math.sin(f / 6) * 9}`} fill="none" stroke="#fff6c8" strokeWidth={9} />
      </g>
      <path d="M690,590 Q880,560 966,730" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
      {/* píloro: dos labios de músculo */}
      {[-1, 1].map((g) => <g key={g} transform={`translate(${345 + g * -4},${1236 + g * (24 + abre * 44)}) rotate(-16)`}><rect x={-30} y={g < 0 ? -64 : 0} width={60} height={64} rx={24} fill="url(#sd-mus)" {...P} strokeWidth={8} /><path d={`M-12,${g < 0 ? -48 : 14} L-12,${g < 0 ? -18 : 46}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={7} strokeLinecap="round" /></g>)}
      {cara && <g><Ojitos x={770} y={800} sep={54} r={38} tipo={cara} piel="#b83a5a" /><Boquita x={770} y={872} tipo={caraBoca} w={34} /></g>}
      {children}
    </g>
  );
};

/** Vellosidades del intestino con capilares y un vaso abajo. entra 0-1: moléculas que pasan de la luz a la sangre */
export const Villi: React.FC<{ entra?: number; children?: React.ReactNode }> = ({ entra = 0, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-500} y={-400} width={2080} height={2900} fill="url(#sd-lum)" /><rect x={-500} y={1330} width={2080} height={1200} fill="#e88a90" />
      {Array.from({ length: 9 }).map((_, i) => { const x = -240 + i * 195, k = Math.sin(f / 14 + i) * 10; return (
        <g key={i}>
          <path d={`M${x - 86},1420 L${x - 74 + k},900 Q${x - 66 + k},790 ${x + k},790 Q${x + 66 + k},790 ${x + 74 + k},900 L${x + 86},1420 Z`} fill="url(#sd-vil)" {...P} strokeWidth={9} />
          <path d={`M${x - 74 + k},900 Q${x - 66 + k},790 ${x + k},790 Q${x + 66 + k},790 ${x + 74 + k},900`} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="5 9" opacity={0.8} />
          {Array.from({ length: 6 }).map((_, j) => [-1, 1].map((g) => <circle key={j + '' + g} cx={x + g * 60 + k * (1 - j / 7)} cy={910 + j * 84} r={10} fill="#a83a7a" opacity={0.7} />))}
          <path d={`M${x - 32},1440 L${x - 28 + k},930 Q${x + k},850 ${x + 28 + k},930 L${x + 32},1440`} fill="none" stroke={INK} strokeWidth={30} /><path d={`M${x - 32},1440 L${x - 28 + k},930 Q${x - 14 + k},880 ${x + k},880`} fill="none" stroke="#ff4a4a" strokeWidth={18} /><path d={`M${x + k},880 Q${x + 14 + k},880 ${x + 28 + k},930 L${x + 32},1440`} fill="none" stroke="#5a6ae0" strokeWidth={18} />
        </g>); })}
      <rect x={-500} y={1420} width={2080} height={230} fill="#ff6a6a" {...P} strokeWidth={12} /><rect x={-500} y={1448} width={2080} height={174} fill="#c8203a" stroke="#8a1024" strokeWidth={6} />
      {Array.from({ length: 13 }).map((_, i) => <GloboRojo key={i} x={((i * 130 + f * 7) % 1690) - 300} y={1500 + rnd(i) * 80} s={1} r={i * 40 + f * 2} />)}
      {entra > 0 && Array.from({ length: 9 }).map((_, i) => <Etanol key={i} x={((i * 190 + f * 7) % 1700) - 300} y={1535 + Math.sin(i * 2) * 26} s={0.62} seed={i} gorro ojos="feliz" />)}
      {children}
    </g>
  );
};

/** Curva esquemática de alcohol en sangre con y sin gas. t 0-1 */
export const CurvaGas: React.FC<{ x: number; y: number; w: number; h: number; t: number }> = ({ x, y, w, h, t }) => {
  const cur = (pico: number, m: number) => Array.from({ length: 80 }).map((_, i) => { const u = i / 79, v = pico * (u / m) * Math.exp(1 - u / m); return `${i ? 'L' : 'M'}${x + u * w},${y - Math.min(1, v) * h}`; }).join(' ');
  const T = (a: number, b: number, s: string, c: string, k = 46, r = 0) => <text transform={`translate(${a},${b}) rotate(${r})`} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={10} paintOrder="stroke">{s}</text>;
  return (
    <g>
      <rect x={x - 130} y={y - h - 90} width={w + 200} height={h + 220} rx={44} fill="#000" opacity={0.3} transform="translate(10,16)" /><rect x={x - 130} y={y - h - 90} width={w + 200} height={h + 220} rx={44} fill="#1a2450" {...P} strokeWidth={12} />
      {[0.25, 0.5, 0.75, 1].map((k) => <line key={k} x1={x} x2={x + w} y1={y - h * k} y2={y - h * k} stroke="#fff" strokeOpacity={0.12} strokeWidth={5} />)}
      <path d={`M${x},${y - h - 30} L${x},${y} L${x + w + 20},${y}`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" />
      {[[cur(0.62, 0.42), '#6ec8ff'], [cur(0.94, 0.3), '#ff5ab0']].map(([d, c], i) => <g key={i} fill="none" strokeLinecap="round" strokeDasharray={2400} strokeDashoffset={2400 * (1 - t)}><path d={d} stroke={INK} strokeWidth={30} /><path d={d} stroke={c} strokeWidth={18} /></g>)}
      {T(x + w / 2, y + 74, 'Tiempo', '#fff')}{T(x - 60, y - h / 2, 'Alcohol en sangre', '#fff', 42, -90)}
      <g opacity={t > 0.5 ? 1 : 0}>{T(x + w * 0.7, y - h * 0.86, 'Con gas', '#ff8ac8', 52)}{T(x + w * 0.66, y - h * 0.24, 'Sin gas', '#8ad8ff', 52)}</g>
    </g>
  );
};

/** Pista de baile con bola disco, haces y piso de colores */
export const Disco: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame(), C = ['#ff5aa0', '#6ec8ff', '#ffd23f', '#7ed957', '#b07aff'];
  return (
    <g>
      <rect x={-500} y={-400} width={2080} height={2900} fill="#1a0a40" />
      {Array.from({ length: 8 }).map((_, i) => { const a = Math.sin(f / 9 + i) * 14 + (i - 3.5) * 22; return <path key={i} d="M-14,0 L14,0 L190,1700 L-190,1700 Z" fill={C[i % 5]} opacity={0.24} transform={`translate(540,560) rotate(${a})`} />; })}
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={300 + rnd(i + 4) * 1000} r={6 + 8 * Math.abs(Math.sin(f / 4 + i))} fill="#fff" opacity={0.6} />)}
      {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 9 }).map((_, k) => { const y0 = 1390 + r * r * 22 + r * 40, y1 = 1390 + (r + 1) ** 2 * 22 + (r + 1) * 40, X = (q: number, y: number) => 540 + (q - 4.5) * (170 + (y - 1390) * 0.42); return <path key={r + '-' + k} d={`M${X(k, y0)},${y0} L${X(k + 1, y0)},${y0} L${X(k + 1, y1)},${y1} L${X(k, y1)},${y1} Z`} fill={mix(C[(r + k + Math.floor(f / 8)) % 5], '#1a0a40', (r * k + Math.floor(f / 8)) % 2 ? 0.1 : 0.55)} stroke={INK} strokeWidth={6} />; }))}
      <g transform="translate(-290,90)"><line x1={540} x2={540} y1={-500} y2={470} stroke="#fff" strokeWidth={7} /><circle cx={540} cy={545} r={100} fill="#c8d4f0" {...P} strokeWidth={9} />{[-60, -20, 20, 60].map((k) => <g key={k} stroke="#6a7aa8" strokeWidth={5} fill="none"><path d={`M${540 - Math.sqrt(9600 - k * k)},${545 + k} L${540 + Math.sqrt(9600 - k * k)},${545 + k}`} /><ellipse cx={540} cy={545} rx={Math.abs(k)} ry={98} /></g>)}<circle cx={505} cy={505} r={18} fill="#fff" /></g>
      {children}
    </g>
  );
};

/** Coche de frente con carita. (0,0) = centro */
export const Coche: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, ojos = 'enojo', boca = 'plana' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={250} rx={400} ry={36} fill="#000" opacity={0.35} />
    {[-1, 1].map((g) => <rect key={g} x={g * 260 - 56} y={130} width={112} height={122} rx={26} fill="#22222c" {...P} strokeWidth={9} />)}
    <path d="M-210,-60 Q-180,-250 -120,-262 L120,-262 Q180,-250 210,-60 Z" fill="url(#sd-coc)" {...P} strokeWidth={11} /><path d="M-172,-70 Q-150,-214 -104,-222 L104,-222 Q150,-214 172,-70 Z" fill="#bfe8ff" {...P} strokeWidth={8} /><path d="M-120,-90 L-70,-206 L-20,-206 L-70,-90 Z" fill="#fff" opacity={0.6} />
    <path d="M-340,0 Q-330,-76 -220,-80 L220,-80 Q330,-76 340,0 L340,130 Q340,176 294,176 L-294,176 Q-340,176 -340,130 Z" fill="url(#sd-coc)" {...P} strokeWidth={11} /><path d="M-300,-20 Q-280,-52 -200,-54" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
    <Ojitos y={24} sep={210} r={58} tipo={ojos} piel="#e03a40" /><rect x={-110} y={30} width={220} height={78} rx={24} fill="#3a1018" {...P} strokeWidth={8} /><Boquita y={70} tipo={boca} w={54} /><rect x={-330} y={128} width={660} height={36} rx={16} fill="#d0d8e8" {...P} strokeWidth={8} /></g>
);
