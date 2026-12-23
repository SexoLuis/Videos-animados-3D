/**
 * Chile y nariz (23-dic-2026): DefsH, NarizP (nariz de frente con cara, casco, sombrero o moco), ChileP (chile entero con cara), ChileCorte (por dentro),
 * Capsa (capsaicina, molécula con antifaz), MembranaTRP (receptor TRPV1), Trigemino (ramas del nervio sobre CabezaCorte), MucosaNasal (glándulas y moco),
 * Leche (cartón o vaso), Caseina, Pozole y Mocos (sobre un <Persona>).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Tubo } from './Piezas';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export const MOCO = '#a8e04a';

export const DefsH: React.FC = () => (
  <defs>
    <linearGradient id="ch-rojo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7a5a" /><stop offset="0.45" stopColor="#e8222e" /><stop offset="1" stopColor="#8a0a1a" /></linearGradient>
    <radialGradient id="ch-cap" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#ffc89a" /><stop offset="0.55" stopColor="#ff6a2a" /><stop offset="1" stopColor="#b8300a" /></radialGradient>
    <linearGradient id="ch-moco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcffa0" /><stop offset="1" stopColor="#8ac83a" /></linearGradient>
    <linearGradient id="ch-memb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd0dc" /><stop offset="1" stopColor="#d86a90" /></linearGradient>
    <linearGradient id="ch-barro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e08a4a" /><stop offset="1" stopColor="#8a4418" /></linearGradient>
    <filter id="ch-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
  </defs>
);

/** Gota o hilo de moco desde (0,0) */
export const Hilo: React.FC<{ x: number; y: number; l: number; w?: number }> = ({ x, y, l, w = 30 }) => (
  <g transform={`translate(${x},${y})`}><path d={`M${-w * 0.5},0 L${w * 0.5},0 Q${w * 0.35},${l * 0.6} ${w * 0.75},${l} A${w * 0.8},${w * 0.8} 0 0 1 ${-w * 0.75},${l} Q${-w * 0.35},${l * 0.6} ${-w * 0.5},0 Z`} fill="url(#ch-moco)" {...P} strokeWidth={6} /><path d={`M${-w * 0.14},8 L${-w * 0.2},${l * 0.8}`} stroke="#fff" strokeWidth={w * 0.18} strokeLinecap="round" opacity={0.8} /></g>
);

export const NarizP: React.FC<{ x: number; y: number; s?: number; piel?: string; ojos?: Ojos; boca?: BocaP; moco?: number; acc?: 'bombera' | 'elegante' | 'ninguno'; roja?: number; mira?: [number, number] }> = ({ x, y, s = 1, piel = '#e8a878', ojos = 'normal', boca, moco = 0, acc = 'ninguno', roja = 0, mira = [0, 0] }) => {
  const f = useCurrentFrame();
  const id = 'nz' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const c = mix(piel, '#ff3a3a', roja * 0.5);
  const l = moco * (110 + Math.sin(f / 5) * 18);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id={id} cx="42%" cy="40%" r="75%"><stop offset="0" stopColor={mix(c, '#fff', 0.4)} /><stop offset="0.6" stopColor={c} /><stop offset="1" stopColor={mix(c, '#5a2010', 0.4)} /></radialGradient></defs>
      <ellipse cx={14} cy={190} rx={190} ry={24} fill="#000" opacity={0.25} />
      {moco > 0 && <g><Hilo x={-76} y={122} l={l} w={34} /><Hilo x={76} y={122} l={l * 0.75} w={34} /></g>}
      <path d="M-78,-210 Q-80,-60 -140,20 Q-206,70 -164,146 Q-120,184 -62,150 Q0,196 62,150 Q120,184 164,146 Q206,70 140,20 Q80,-60 78,-210 Q0,-256 -78,-210 Z" fill={`url(#${id})`} {...P} strokeWidth={9} />
      <path d="M-40,-200 Q-46,-70 -40,20" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.5} /><path d="M-132,60 Q-150,96 -128,124 M132,60 Q150,96 128,124" stroke={mix(c, '#5a2010', 0.5)} strokeWidth={8} fill="none" strokeLinecap="round" />
      {[-1, 1].map((k) => <ellipse key={k} cx={k * 76} cy={128} rx={44} ry={25} fill="#4a1420" {...P} strokeWidth={6} />)}{moco > 0 && [-1, 1].map((k) => <ellipse key={k} cx={k * 76} cy={134} rx={26} ry={15} fill={MOCO} />)}
      <Ojitos y={-64} sep={40} r={32} tipo={ojos} mira={mira} piel={c} />{boca && <Boquita y={24} tipo={boca} w={36} />}
      {acc === 'bombera' && <g transform="translate(0,-190)"><path d="M-120,30 Q-116,-104 0,-112 Q116,-104 120,30 Z" fill="#e8303f" {...P} strokeWidth={9} /><path d="M-172,44 Q0,-18 172,44 L160,64 Q0,14 -160,64 Z" fill="#b81a2a" {...P} strokeWidth={8} /><path d="M0,-92 L40,-30 L0,18 L-40,-30 Z" fill="#ffd23f" {...P} /></g>}
      {acc === 'elegante' && <g><g transform="translate(0,-206)"><rect x={-86} y={-190} width={172} height={190} rx={12} fill="#1a1a2a" {...P} strokeWidth={8} /><rect x={-86} y={-46} width={172} height={34} fill="#e8303f" /><rect x={-150} y={-12} width={300} height={28} rx={14} fill="#1a1a2a" {...P} strokeWidth={7} /><path d="M-60,-170 L-60,-60" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.35} /></g><circle cx={40} cy={-64} r={46} fill="none" stroke={INK} strokeWidth={17} /><circle cx={40} cy={-64} r={46} fill="#fff" fillOpacity={0.15} stroke="#ffd23f" strokeWidth={9} /><path d="M84,-50 Q130,40 110,150" stroke="#ffd23f" strokeWidth={6} fill="none" /></g>}
    </g>
  );
};

export const ChileP: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; maracas?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'grande', maracas = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {maracas && [-1, 1].map((k) => <g key={k} transform={`translate(${k * 96},-10) rotate(${k * (34 + Math.sin(f / 1.8 + k) * 22)})`}><path d="M0,0 L0,-80" stroke={INK} strokeWidth={28} strokeLinecap="round" /><path d="M0,0 L0,-80" stroke="#e8222e" strokeWidth={16} strokeLinecap="round" /><rect x={-8} y={-150} width={16} height={74} fill="#a8703a" {...P} strokeWidth={4} /><ellipse cy={-176} rx={36} ry={46} fill="#ffd23f" {...P} /><path d="M-34,-176 L34,-176" stroke="#3fb8a8" strokeWidth={13} /></g>)}
      <path d="M-10,-196 Q-20,-250 26,-270" stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M-10,-196 Q-20,-250 26,-270" stroke="#4cba4a" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M-104,-150 Q-60,-206 0,-200 Q70,-206 104,-150 Q130,-20 70,100 Q30,190 -60,250 Q-26,150 -60,70 Q-128,-40 -104,-150 Z" fill="url(#ch-rojo)" {...P} strokeWidth={9} />
      <path d="M-104,-146 Q-70,-120 -40,-150 Q0,-110 40,-150 Q70,-120 104,-146 Q70,-214 0,-206 Q-70,-214 -104,-146 Z" fill="#4cba4a" {...P} strokeWidth={7} /><path d="M-76,-100 Q-84,-30 -50,30" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.65} />
      <Ojitos y={-56} sep={42} r={31} tipo={ojos} piel="#e8222e" /><Boquita y={14} tipo={boca} w={34} />
    </g>
  );
};

/** Capsaicina: cabeza redonda con antifaz y cola de cadena; coqueta y tramposa */
export const Capsa: React.FC<{ x: number; y: number; s?: number; r?: number; antifaz?: boolean; ojos?: Ojos; boca?: BocaP; seed?: number }> = ({ x, y, s = 1, r = 0, antifaz = true, ojos = 'feliz', boca = 'grande', seed = 0 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 4 + seed) * 10;
  const d = `M60,30 l44,${-28 + w} l44,34 l44,${-30 - w} l44,34`;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 7 + seed) * 6}) rotate(${r}) scale(${s})`}>
      <path d={d} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#ffb04a" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />{[[104, 2 + w], [148, 36 + w], [192, 6], [236, 40]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={15} fill={i === 1 ? '#6a8aff' : '#ffd23f'} {...P} strokeWidth={4} />)}
      <circle cx={-66} cy={-50} r={24} fill="#ff4a5a" {...P} strokeWidth={5} /><circle cx={-76} cy={38} r={20} fill="#fff" {...P} strokeWidth={5} />
      <path d="M0,-82 L71,-41 L71,41 L0,82 L-71,41 L-71,-41 Z" fill="url(#ch-cap)" stroke={INK} strokeWidth={16} strokeLinejoin="round" /><path d="M0,-82 L71,-41 L71,41 L0,82 L-71,41 L-71,-41 Z" fill="url(#ch-cap)" /><path d="M-50,-28 L-8,-54" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.7} />
      {antifaz && <path d="M-72,-28 Q-36,-46 0,-24 Q36,-46 72,-28 Q66,22 34,20 Q12,16 0,2 Q-12,16 -34,20 Q-66,22 -72,-28 Z" fill={INK} />}
      <Ojitos y={-8} sep={32} r={21} tipo={ojos} piel={antifaz ? '#5a3a6a' : '#ff6a2a'} /><Boquita y={42} tipo={boca} w={22} />
    </g>
  );
};

/** Membrana de una neurona con canales TRPV1. abre 0-1: canal central abierto e iones que entran */
export const MembranaTRP: React.FC<{ y0?: number; abre?: number; ojos?: Ojos; xs?: number[] }> = ({ y0 = 1080, abre = 0, ojos = 'normal', xs = [540] }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <DefsH />
      <rect x={-500} y={y0} width={2100} height={1500} fill="#7a4ab8" /><rect x={-500} y={y0 + 140} width={2100} height={1300} fill="#5a3098" opacity={0.5} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-200 + rnd(i) * 1500} cy={y0 + 240 + rnd(i + 5) * 600} r={12 + rnd(i + 2) * 22} fill="#c8a0f0" opacity={0.25} />)}
      {[0, 1].map((r) => Array.from({ length: 36 }).map((_, i) => { const x = -460 + i * 56, y = y0 + (r ? 118 : 0) + Math.sin(i / 2 + f / 12) * 5; const sg = r ? -1 : 1; return <g key={r + '-' + i}><path d={`M${x - 9},${y + sg * 18} q-8,${sg * 18} 0,${sg * 40} M${x + 9},${y + sg * 18} q8,${sg * 18} 0,${sg * 40}`} stroke={INK} strokeWidth={11} fill="none" /><path d={`M${x - 9},${y + sg * 18} q-8,${sg * 18} 0,${sg * 40} M${x + 9},${y + sg * 18} q8,${sg * 18} 0,${sg * 40}`} stroke="#ffe08a" strokeWidth={5} fill="none" /><circle cx={x} cy={y} r={25} fill="url(#ch-memb)" {...P} strokeWidth={5} /></g>; }))}
      {xs.map((x) => <g key={x} transform={`translate(${x},${y0 + 60})`}>
        {abre > 0 && <circle r={250} fill="#ffd23f" opacity={0.35 * abre} filter="url(#ch-bl)" />}
        <rect x={-30 - abre * 24} y={-150} width={60 + abre * 48} height={330} fill={abre > 0.3 ? '#fff0a0' : '#2a1048'} />
        {[-1, 1].map((k) => <path key={k} d={`M${k * (18 + abre * 36)},-170 Q${k * (150 + abre * 36)},-200 ${k * (150 + abre * 36)},-90 L${k * (128 + abre * 36)},120 Q${k * (120 + abre * 36)},196 ${k * (18 + abre * 36)},180 L${k * (24 + abre * 36)},20 Z`} fill="#3fc8b8" {...P} strokeWidth={8} />)}
        {[-1, 1].map((k) => <path key={k} d={`M${k * (118 + abre * 36)},-150 Q${k * (126 + abre * 36)},-60 ${k * (110 + abre * 36)},60`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6} />)}
        {[-1, 1].map((k) => <Ojitos key={k} x={k * (82 + abre * 36)} y={-60} sep={0} r={31} tipo={ojos} piel="#3fc8b8" />)}
        {abre > 0.3 && [0, 1, 2, 3, 4].map((k) => { const p = ((f * 1.8 + k * 9) % 45) / 45; return <g key={k} transform={`translate(${Math.sin(k * 2 + p * 5) * 26},${-330 + p * 720})`}><circle r={24} fill="#ffd23f" {...P} strokeWidth={5} /><path d="M-10,0 L10,0 M0,-10 L0,10" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>; })}
      </g>)}
    </g>
  );
};

/** Ramas del trigémino en coordenadas de CabezaCorte (usar dentro de su mismo translate/scale). p = pulsos 0-1 */
export const Trigemino: React.FC<{ p?: number; inverso?: boolean }> = ({ p = 1 }) => {
  const f = useCurrentFrame();
  const R: [number, number][][] = [[[150, -66], [90, -30], [20, 26]], [[212, 44], [120, 50], [20, 34]], [[150, 138], [90, 100], [20, 42]], [[20, 34], [-30, 30], [-44, -20]]];
  return (
    <g>
      {R.map((r, i) => { const d = `M${r[0]} Q${r[1]} ${r[2]}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={21} /><path d={d} stroke="#ffd23f" strokeWidth={12} /><path d={d} stroke="#fff" strokeWidth={5} strokeDasharray="10 26" strokeDashoffset={-f * 4} opacity={p} /></g>; })}
      <circle cx={20} cy={34} r={30} fill="#fff27a" opacity={0.6 * p} /><ellipse cx={20} cy={34} rx={21} ry={16} fill="#ffb03a" {...P} strokeWidth={5} />
    </g>
  );
};

/** Mucosa nasal en corte: cilios, células caliciformes, glándulas y vasos; moco 0-1 */
export const MucosaNasal: React.FC<{ y0?: number; moco?: number }> = ({ y0 = 900, moco = 1 }) => {
  const f = useCurrentFrame();
  const gx = [180, 540, 900];
  return (
    <g>
      <DefsH />
      <rect x={-500} y={-400} width={2100} height={y0 + 450} fill="#ffc8b8" />
      <path d={`M-500,${y0 - 40 - moco * 110} ${Array.from({ length: 15 }).map((_, i) => `Q${-430 + i * 140},${y0 - 70 - moco * 130 + Math.sin(f / 7 + i) * 16} ${-360 + i * 140},${y0 - 40 - moco * 110}`).join(' ')} L1600,${y0 + 20} L-500,${y0 + 20} Z`} fill="url(#ch-moco)" stroke={INK} strokeWidth={6} opacity={0.95} />
      {Array.from({ length: 19 }).map((_, i) => { const x = -440 + i * 108, cal = i % 3 === 0; return <g key={i}>{!cal && [-32, -12, 8, 28].map((k) => <path key={k} d={`M${x + 52 + k},${y0} q${Math.sin(f / 4 + i) * 12},-22 ${Math.sin(f / 4 + i) * 16},-44`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />)}<rect x={x} y={y0} width={104} height={190} rx={22} fill={cal ? '#c8f07a' : '#ff9ab0'} {...P} strokeWidth={6} /><ellipse cx={x + 52} cy={y0 + 142} rx={24} ry={18} fill={cal ? '#6a9a2a' : '#c04a70'} />{cal && [0, 1, 2, 3].map((k) => <circle key={k} cx={x + 34 + (k % 2) * 34} cy={y0 + 36 + Math.floor(k / 2) * 40} r={15} fill="#efffc8" stroke="#6a9a2a" strokeWidth={3} />)}</g>; })}
      <rect x={-500} y={y0 + 190} width={2100} height={900} fill="#f07a90" {...P} />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-300 + rnd(i) * 1700},${y0 + 230 + rnd(i + 3) * 600} q30,-14 70,4`} stroke="#ffc0cc" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />)}
      <Tubo d={`M-300,${y0 + 640} Q200,${y0 + 570} 560,${y0 + 640} T1400,${y0 + 610}`} w={52} c="#e0303f" />
      {gx.map((x, i) => <g key={x}><path d={`M${x},${y0 + 330} L${x},${y0 - 10}`} stroke={INK} strokeWidth={54} /><path d={`M${x},${y0 + 330} L${x},${y0 - 14}`} stroke="#c8f07a" strokeWidth={38} />{[0, 1, 2].map((k) => { const p = ((f * 1.8 + k * 14 + i * 5) % 42) / 42; return <circle key={k} cx={x} cy={y0 + 330 - p * 340} r={14} fill="#efffc8" stroke="#6a9a2a" strokeWidth={4} opacity={moco} />; })}
        {[[-66, 370], [0, 410], [66, 370], [-40, 320], [40, 320]].map(([a, b], k) => <circle key={k} cx={x + a} cy={y0 + b} r={52 + Math.sin(f / 4 + k + i) * 4 * moco} fill={k % 2 ? '#a8d84a' : '#bce860'} {...P} />)}<Ojitos x={x} y={y0 + 360} sep={36} r={25} tipo="feliz" piel="#bce860" /><Boquita x={x} y={y0 + 402} tipo="grande" w={24} /></g>)}
    </g>
  );
};

/** Cartón de leche con cara; banda = color de la franja */
export const Leche: React.FC<{ x: number; y: number; s?: number; r?: number; banda?: string; ojos?: Ojos; boca?: BocaP; flaca?: boolean }> = ({ x, y, s = 1, r = 0, banda = '#3f7fe0', ojos = 'feliz', boca = 'grande', flaca = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * (flaca ? 0.78 : 1)},${s})`}>
    <ellipse cx={10} cy={226} rx={170} ry={24} fill="#000" opacity={0.28} /><path d="M-130,-110 L-90,-230 L90,-230 L130,-110 Z" fill="#dfe8f4" {...P} strokeWidth={8} /><rect x={-100} y={-272} width={200} height={50} rx={8} fill="#fff" {...P} strokeWidth={8} /><rect x={-130} y={-110} width={260} height={330} rx={12} fill="#fff" {...P} strokeWidth={8} /><path d="M80,-106 L126,-106 L126,216 L80,216 Z" fill="#c8d4e4" opacity={0.8} />
    <path d="M-126,130 Q-60,96 0,130 T126,130 L126,216 L-126,216 Z" fill={banda} stroke={INK} strokeWidth={5} /><path d="M-106,-84 L-106,90" stroke={banda} strokeWidth={11} strokeLinecap="round" opacity={0.5} />
    <Ojitos y={-22} sep={46} r={32} tipo={ojos} piel="#fff" /><Boquita y={44} tipo={boca} w={36} />
  </g>
);

export const Caseina: React.FC<{ x: number; y: number; s?: number; seed?: number; abraza?: boolean }> = ({ x, y, s = 1, seed = 0, abraza = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6 + seed) * 8}) scale(${s})`}>
      {abraza && [-1, 1].map((k) => <Tubo key={k} d={`M${k * 60},10 Q${k * 130},50 ${k * 70},110`} w={26} c="#e8f0ff" />)}
      {Array.from({ length: 9 }).map((_, i) => { const a = i / 9 * Math.PI * 2 + seed; return <circle key={i} cx={Math.cos(a) * 58} cy={Math.sin(a) * 54} r={32} fill={i % 2 ? '#fff' : '#d8e8ff'} {...P} strokeWidth={5} />; })}<circle r={58} fill="#f4f8ff" /><ellipse cx={-26} cy={-34} rx={20} ry={9} fill="#fff" />
      <Ojitos y={-6} sep={30} r={22} tipo="feliz" piel="#f4f8ff" /><Boquita y={30} tipo="grande" w={24} />
    </g>
  );
};

export const Pozole: React.FC<{ x: number; y: number; s?: number; cara?: boolean }> = ({ x, y, s = 1, cara = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-80, 0, 80].map((k, i) => <path key={k} d={`M${k},-130 q-20,-34 0,-66 q20,-34 0,-66`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} transform={`translate(0,${Math.sin(f / 5 + i) * 10})`} />)}
      <ellipse cy={138} rx={220} ry={26} fill="#000" opacity={0.3} /><path d="M-230,-60 Q-220,110 -90,130 L90,130 Q220,110 230,-60 Z" fill="url(#ch-barro)" {...P} strokeWidth={9} /><ellipse cy={-60} rx={232} ry={54} fill="#8a4418" {...P} strokeWidth={9} /><ellipse cy={-58} rx={204} ry={40} fill="#d8321e" />
      {[[-140, -60], [-90, -44], [-30, -66], [40, -40], [110, -58], [150, -48], [-60, -34], [80, -74]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={19} fill="#fff4d0" {...P} strokeWidth={4} /><circle cx={a - 5} cy={b - 5} r={5} fill="#fff" /></g>)}
      {[[-10, -82, '#ff5a7a'], [18, -88, '#ff5a7a'], [-104, -80, '#4cba4a'], [-84, -88, '#7ed957']].map(([a, b, c], i) => <ellipse key={i} cx={a as number} cy={b as number} rx={20} ry={11} fill={c as string} {...P} strokeWidth={4} />)}
      <path d="M-196,16 L-160,-8 L-124,16 L-88,-8 L-52,16 L-16,-8 L20,16 L56,-8 L92,16 L128,-8 L164,16 L196,-6" stroke="#ffe0a0" strokeWidth={9} fill="none" strokeLinejoin="round" />{cara && <g><Ojitos y={48} sep={48} r={28} tipo="feliz" piel="#c06a34" /><Boquita y={88} tipo="sonrisa" w={34} /></g>}
    </g>
  );
};

/** Moco sobre la cara de un <Persona x y s> */
export const Mocos: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}><DefsH />{[-1, 1].map((g) => <Hilo key={g} x={g * 13} y={34} l={k * (g < 0 ? 62 + Math.sin(f / 5) * 14 : 38 + Math.sin(f / 4) * 10)} w={16} />)}</g>;
};
