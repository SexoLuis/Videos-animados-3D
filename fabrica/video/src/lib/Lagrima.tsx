/**
 * Lagrima (26-dic-2026): Lagri (lágrima con cara; `flota` = salvavidas, `gorro`, `lentes`), Chorritos (lágrimas que ruedan por la cara de un <Persona>), OjoMacro (ojo enorme
 * con los dos puntos lagrimales junto a la nariz), CaraDrenaje (cara de frente en corte: puntos → canalículos → saco → conducto → nariz), RUTA/rutaLag, Caverna (nariz por dentro),
 * MocoP (moco con cara; `agua` 0-1 lo aguada), Tapon, TeleA (tele de frente), PanueloA y Romance (escena de película).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Tubo } from './Piezas';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export const LAG = '#6ec8ff';

export const DefsLg: React.FC = () => (
  <defs>
    <radialGradient id="lg-go" cx="36%" cy="40%" r="75%"><stop offset="0" stopColor="#e4f9ff" /><stop offset="0.5" stopColor="#7ad2ff" /><stop offset="1" stopColor="#2a86d8" /></radialGradient>
    <radialGradient id="lg-pi" cx="45%" cy="40%" r="75%"><stop offset="0" stopColor="#c08a5c" /><stop offset="1" stopColor="#7c4a28" /></radialGradient>
    <radialGradient id="lg-ir" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5a2e12" /><stop offset="0.6" stopColor="#b0702e" /><stop offset="1" stopColor="#4a240c" /></radialGradient>
    <radialGradient id="lg-bl" cx="42%" cy="38%" r="70%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.75" stopColor="#f2f0f6" /><stop offset="1" stopColor="#c4b4c8" /></radialGradient>
    <linearGradient id="lg-ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8506e" /><stop offset="1" stopColor="#6a1432" /></linearGradient>
    <linearGradient id="lg-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8f0ff" /><stop offset="1" stopColor="#3a9ae0" /></linearGradient>
    <filter id="lg-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16" /></filter>
  </defs>
);

export const Lagri: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; acc?: 'flota' | 'gorro' | 'lentes' | 'maleta' | 'ninguno'; cara?: boolean; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', mira = [0, 0], acc = 'ninguno', cara = true, seed = 0 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4 + seed) * 0.04;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * (1 - w)},${s * (1 + w)})`}>
      <path d="M0,-130 C24,-74 84,-20 84,36 A84,84 0 0 1 -84,36 C-84,-20 -24,-74 0,-130 Z" fill="url(#lg-go)" {...P} strokeWidth={8} /><path d="M-52,20 Q-46,-20 -18,-56" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
      {cara && <><Ojitos y={18} sep={32} r={23} tipo={ojos} mira={mira} piel="#7ad2ff" /><Boquita y={62} tipo={boca} w={22} /></>}
      {acc === 'flota' && <g><path d="M-116,66 A116,40 0 0 0 116,66 L104,104 A106,40 0 0 1 -104,104 Z" fill="#fff" {...P} strokeWidth={7} />{[-80, 0, 80].map((k) => <path key={k} d={`M${k - 16},${92 - Math.abs(k) * 0.1} l32,0 l0,34 l-32,0 Z`} fill="#e8303a" transform={`translate(0,${k ? -6 : 2})`} />)}</g>}
      {acc === 'gorro' && <g><path d="M-58,-44 Q-40,-112 0,-122 Q40,-112 58,-44 Q0,-66 -58,-44 Z" fill="#ff5aa0" {...P} strokeWidth={7} /><path d="M-30,-90 L-22,-62 M0,-104 L0,-70 M30,-90 L22,-62" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>}
      {acc === 'lentes' && <g><path d="M-64,0 h54 v22 a27,22 0 0 1 -54,0 Z M10,0 h54 v22 a27,22 0 0 1 -54,0 Z" fill={INK} /><path d="M-12,8 L12,8" stroke={INK} strokeWidth={9} /><path d="M-52,10 l18,0 M22,10 l18,0" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>}
      {acc === 'maleta' && <g transform="translate(96,70)"><path d="M-18,-34 q0,-22 18,-22 q18,0 18,22" stroke={INK} strokeWidth={9} fill="none" /><rect x={-42} y={-36} width={84} height={66} rx={10} fill="#e89a3a" {...P} strokeWidth={7} /></g>}
    </g>
  );
};

/** Chorros de lágrimas sobre la cara de un <Persona x y s> (ojos en ±54,-28 de la cabeza). lados: -1 izquierda, 1 derecha */
export const Chorritos: React.FC<{ x: number; y: number; s?: number; k?: number; lados?: number[]; w?: number }> = ({ x, y, s = 1, k = 1, lados = [-1, 1], w = 24 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}><DefsLg />{lados.map((g) => { const l = k * 150, d = `M${g * 62},-6 Q${g * 84},${l * 0.35} ${g * 88},${l}`; return <g key={g}><path d={d} stroke={INK} strokeWidth={w + 9} fill="none" strokeLinecap="round" /><path d={d} stroke="#7ad2ff" strokeWidth={w} fill="none" strokeLinecap="round" /><path d={d} stroke="#fff" strokeWidth={6} strokeDasharray="16 30" strokeDashoffset={-f * 6} fill="none" strokeLinecap="round" />{[0, 1].map((i) => { const p = ((f * 2.6 + i * 40 + g * 13) % 80) / 80; return <path key={i} d="M0,-22 C10,-6 16,4 16,13 A16,16 0 0 1 -16,13 C-16,4 -10,-6 0,-22 Z" fill="#7ad2ff" stroke={INK} strokeWidth={4} transform={`translate(${g * (92 + p * 16)},${l + 10 + p * 150})`} opacity={1 - p * 0.7} />; })}</g>; })}</g>;
};

/** Ojo enorme (la nariz queda a la derecha). Puntos lagrimales en (800,972) y (800,1196) */
export const OjoMacro: React.FC<{ brilla?: number; caras?: boolean; llena?: number; mira?: [number, number]; children?: React.ReactNode }> = ({ brilla = 0, caras = false, llena = 0, mira = [0, 0], children }) => {
  const f = useCurrentFrame(), id = 'om' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const ojo = 'M20,1090 Q180,800 480,800 Q720,800 830,1010 Q900,1070 960,1090 Q890,1140 820,1170 Q700,1350 460,1350 Q180,1340 20,1090 Z';
  const ix = 430 + mira[0] * 60, iy = 1075 + mira[1] * 40;
  return (
    <g>
      <DefsLg /><rect x={-600} y={-600} width={2400} height={3300} fill="url(#lg-pi)" />
      <path d="M1100,300 Q980,760 1080,1100 Q1130,1400 1400,1560 L1800,1560 L1800,300 Z" fill="#a8703f" stroke={INK} strokeWidth={10} opacity={0.9} /><path d="M1130,420 Q1040,760 1130,1080" stroke="#fff" strokeOpacity={0.35} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M-20,700 Q220,540 520,560 Q760,580 900,760" stroke={INK} strokeWidth={92} fill="none" strokeLinecap="round" />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${20 + i * 58},${694 - Math.sin(i / 15 * 3.1) * 116} l34,-62`} stroke="#4a3632" strokeWidth={11} strokeLinecap="round" />)}
      <path d="M0,1010 Q190,730 490,730 Q760,740 890,970" stroke="#5e3218" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={ojo} fill="#ff9aa0" stroke={INK} strokeWidth={64} strokeLinejoin="round" /><path d={ojo} fill="#ff9aa0" stroke="#f0888c" strokeWidth={46} strokeLinejoin="round" />
      <clipPath id={id}><path d={ojo} /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-20} y={700} width={1100} height={760} fill="url(#lg-bl)" />{[[70, 1010, 190, 1050], [90, 1170, 210, 1130], [700, 1010, 640, 1040], [720, 1180, 650, 1140]].map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} Q${(a + c) / 2},${(b + d) / 2 - 22} ${c},${d} M${(a + c) / 2},${(b + d) / 2 - 8} l${(c - a) * 0.3},${i % 2 ? -26 : 26}`} stroke="#e8606a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
        <circle cx={ix} cy={iy} r={226} fill="url(#lg-ir)" {...P} strokeWidth={14} />{Array.from({ length: 40 }).map((_, i) => <path key={i} d="M0,-120 L0,-208" stroke={i % 2 ? '#e8b060' : '#6a3814'} strokeWidth={6} opacity={0.6} transform={`translate(${ix},${iy}) rotate(${i * 9})`} />)}<circle cx={ix} cy={iy} r={112} fill="#120a10" /><circle cx={ix - 80} cy={iy - 90} r={52} fill="#fff" /><circle cx={ix + 70} cy={iy + 80} r={22} fill="#fff" opacity={0.8} />
        <path d="M20,800 Q480,740 860,1000 L860,900 Q480,640 20,740 Z" fill="#000" opacity={0.16} />
        <path d="M850,1010 Q800,1090 850,1170 L980,1090 Z" fill="#ff7a8a" {...P} strokeWidth={8} /><ellipse cx={878} cy={1080} rx={20} ry={30} fill="#ffb8c0" />
        {llena > 0 && <path d={`M-20,${1400 - llena * 260 + Math.sin(f / 6) * 8} Q240,${1370 - llena * 260} 480,${1400 - llena * 260} T980,${1390 - llena * 260} L980,1500 L-20,1500 Z`} fill="url(#lg-ag)" opacity={0.72} stroke="#fff" strokeWidth={8} />}</g>
      {Array.from({ length: 15 }).map((_, i) => { const t = 0.05 + i * 0.052, a = 20 + t * 830, b = 1080 - Math.sin(Math.min(1, t * 1.06) * Math.PI) * 300; return <path key={i} d={`M${a},${b} q${-36 + i * 4},-40 ${-62 + i * 8},-112`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />; })}{Array.from({ length: 10 }).map((_, i) => { const t = 0.12 + i * 0.066, a = 20 + t * 830, b = 1106 + Math.sin(t * Math.PI) * 268; return <path key={i} d={`M${a},${b} q${-14 + i * 3},26 ${-26 + i * 5},58`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />; })}
      {[[806, 962, 0], [800, 1206, 1]].map(([a, b, i]) => <g key={i} transform={`translate(${a},${b})`}>{brilla > 0 && <circle r={96} fill="#fff27a" opacity={brilla * (0.55 + 0.25 * Math.sin(f / 3))} filter="url(#lg-gl)" />}<ellipse rx={38} ry={30} fill="#ffc0c0" {...P} strokeWidth={7} /><ellipse rx={20} ry={15} fill="#3a0a1a" stroke={INK} strokeWidth={5} />{caras && <g transform={`translate(0,${i ? 62 : -62})`}><Ojitos sep={20} r={15} tipo="normal" mira={[0, i ? -0.5 : 0.5]} /></g>}</g>)}
      {children}
    </g>
  );
};

/** Ruta del lado izquierdo de CaraDrenaje: esquina del ojo → saco → conducto → nariz → orificio */
export const RUTA: [number, number][] = [[360, 800], [424, 796], [444, 860], [436, 1010], [424, 1170], [446, 1260], [440, 1400]];
export const rutaLag = (t: number): [number, number] => { const n = RUTA.length - 1, q = Math.max(0, Math.min(0.9999, t)) * n, i = Math.floor(q), u = q - i; return [RUTA[i][0] + (RUTA[i + 1][0] - RUTA[i][0]) * u, RUTA[i][1] + (RUTA[i + 1][1] - RUTA[i][1]) * u]; };
/** Cara de frente en corte. flujo = cuántas lágrimas por lado; llena 0-1 = nariz con agua; tapado = tapón en el conducto izquierdo */
export const CaraDrenaje: React.FC<{ flujo?: number; vel?: number; brilla?: number; llena?: number; tapado?: boolean; ojos?: 'abierto' | 'triste'; children?: React.ReactNode }> = ({ flujo = 3, vel = 1, brilla = 0, llena = 0, tapado = false, ojos = 'abierto', children }) => {
  const f = useCurrentFrame(), id = 'cd' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const nariz = 'M470,640 Q440,820 390,1060 Q300,1200 316,1330 Q340,1420 440,1410 Q490,1440 540,1440 Q590,1440 640,1410 Q740,1420 764,1330 Q780,1200 690,1060 Q640,820 610,640 Z';
  const lado = (g: number) => (
    <g key={g} transform={g > 0 ? 'translate(1080,0) scale(-1,1)' : undefined}>
      <path d="M20,680 Q150,590 330,650" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" transform={ojos === 'triste' ? 'rotate(-12,180,650)' : undefined} />
      <path d="M10,810 Q70,700 190,700 Q310,704 372,800 Q300,900 190,900 Q70,900 10,810 Z" fill="url(#lg-bl)" {...P} strokeWidth={13} /><circle cx={200} cy={806} r={72} fill="url(#lg-ir)" {...P} strokeWidth={8} /><circle cx={200} cy={806} r={38} fill="#120a10" /><circle cx={176} cy={780} r={17} fill="#fff" />
      {brilla > 0 && <path d={'M' + RUTA.slice(0, 6).map((p) => p.join(',')).join(' L')} stroke="#fff27a" strokeWidth={120} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={brilla * (0.5 + 0.2 * Math.sin(f / 4))} filter="url(#lg-gl)" />}
      <Tubo d="M350,762 Q400,744 426,790" w={18} c="#ffd0dc" borde={11} /><Tubo d="M350,838 Q400,850 426,806" w={18} c="#ffd0dc" borde={11} /><Tubo d="M440,850 Q446,1000 424,1190" w={50} c="#ffb0c4" borde={14} /><path d="M440,850 Q446,1000 424,1190" stroke="#9a2a50" strokeWidth={26} fill="none" strokeLinecap="round" />
      <ellipse cx={434} cy={806} rx={38} ry={62} fill="#ffb0c4" {...P} strokeWidth={9} /><ellipse cx={434} cy={806} rx={22} ry={42} fill="#7ad2ff" /><ellipse cx={426} cy={790} rx={7} ry={14} fill="#fff" />
      {Array.from({ length: flujo }).map((_, i) => { const t = ((f * 0.013 * vel + i / Math.max(1, flujo) + (g > 0 ? 0.13 : 0)) % 1) * (tapado && g < 0 ? 0.42 : 1), [a, b] = rutaLag(t); return <g key={i} transform={g > 0 ? `translate(${a},${b}) scale(-1,1)` : `translate(${a},${b})`}><Lagri x={0} y={0} s={0.27} seed={i} cara={false} /></g>; })}
      {tapado && g < 0 && <Tapon x={434} y={1040} s={0.42} />}
    </g>
  );
  return (
    <g>
      <DefsLg /><rect x={-600} y={-600} width={2300} height={3300} fill="url(#lg-pi)" />
      <ellipse cx={130} cy={1150} rx={130} ry={90} fill="#d8505a" opacity={0.35} /><ellipse cx={950} cy={1150} rx={130} ry={90} fill="#d8505a" opacity={0.35} />
      <path d={nariz} fill="#ffc8b0" stroke={INK} strokeWidth={18} strokeLinejoin="round" /><clipPath id={id}><path d={nariz} /></clipPath>
      <g clipPath={`url(#${id})`}><path d="M500,690 Q480,880 446,1060 Q380,1200 378,1320 Q396,1378 440,1378 Q500,1376 520,1330 L520,690 Z M580,690 Q600,880 634,1060 Q700,1200 702,1320 Q684,1378 640,1378 Q580,1376 560,1330 L560,690 Z" fill="url(#lg-ca)" {...P} strokeWidth={8} />{[-1, 1].map((g) => [900, 1040, 1180].map((yy, i) => <path key={g + '-' + i} d={`M${540 + g * (72 + i * 26)},${yy} q${-g * 50},-6 ${-g * 40},50`} stroke="#ff9ab0" strokeWidth={30} fill="none" strokeLinecap="round" />))}
        {llena > 0 && <path d={`M300,${1420 - llena * 190 + Math.sin(f / 5) * 6} Q420,${1400 - llena * 190} 540,${1420 - llena * 190} T780,${1420 - llena * 190} L780,1500 L300,1500 Z`} fill="url(#lg-ag)" opacity={0.8} />}</g>
      {[-1, 1].map(lado)}
      <path d="M420,1580 Q540,1540 660,1580" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />
      {children}
    </g>
  );
};

export const Tapon: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-110,-110 L110,-110 L78,110 L-78,110 Z" fill="#d8a060" {...P} strokeWidth={12} /><ellipse cy={-110} rx={110} ry={30} fill="#f0c48a" {...P} strokeWidth={11} />{[[-50, -40], [30, -60], [50, 20], [-20, 40], [-46, 70]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill="#8a5a2a" />)}<Ojitos y={-20} sep={40} r={28} tipo="enojo" piel="#d8a060" /><Boquita y={40} tipo="plana" w={34} /></g>;

/** Interior de la nariz: pared rosa con cornetes, boca del conducto arriba a la izquierda (≈250,760) y charco de moco abajo. nivel = y del moco; agua 0-1 */
export const Caverna: React.FC<{ nivel?: number; agua?: number; children?: React.ReactNode; delante?: React.ReactNode }> = ({ nivel = 1420, agua = 0, children, delante }) => {
  const f = useCurrentFrame(), c = mix('#a8e04a', '#7ad2ff', agua * 0.75);
  const ola = (d: number) => `M-300,${nivel + d} ${Array.from({ length: 9 }).map((_, i) => `Q${-200 + i * 200},${nivel + d + (i % 2 ? 26 : -26) * Math.cos(f / 8)} ${-100 + i * 200},${nivel + d}`).join(' ')} L1500,2300 L-300,2300 Z`;
  return (
    <g>
      <DefsLg /><rect x={-400} y={-300} width={1900} height={2700} fill="url(#lg-ca)" />
      {[[520, 0], [860, 1], [1190, 2]].map(([yy, i]) => <g key={i}><path d={`M1300,${yy} Q${640 + i * 40},${yy - 60} ${650 + i * 30},${yy + 70} Q${690 + i * 30},${yy + 170} 1300,${yy + 150} Z`} fill="#ff8aa4" {...P} strokeWidth={11} /><path d={`M1180,${yy + 14} Q${780 + i * 40},${yy - 20} ${720 + i * 30},${yy + 56}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={18} fill="none" strokeLinecap="round" /></g>)}
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${-60 + rnd(i) * 1100},${480 + rnd(i + 4) * 860} q30,-16 60,2`} stroke="#ffb0c0" strokeOpacity={0.4} strokeWidth={8} fill="none" strokeLinecap="round" />)}
      <path d="M-200,520 Q160,520 300,640 Q380,740 330,850 Q250,900 170,840 Q100,740 -200,740 Z" fill="#ffb0c4" {...P} strokeWidth={12} /><ellipse cx={252} cy={842} rx={92} ry={42} fill="#4a0a24" {...P} strokeWidth={9} transform="rotate(14,252,842)" />
      {children}
      <path d={ola(0)} fill={c} {...P} strokeWidth={11} /><path d={ola(54)} fill={mix(c, '#fff', 0.25)} opacity={0.6} />
      {delante}
    </g>
  );
};

/** Moco con cara; agua 0-1 lo derrite y lo vuelve azulado */
export const MocoP: React.FC<{ x: number; y: number; s?: number; agua?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; seed?: number; c0?: string }> = ({ x, y, s = 1, agua = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], seed = 0, c0 = '#a8e04a' }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5 + seed) * 8, c = mix(c0, '#8adcf8', agua * 0.8), id = 'mc' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), an = 1 + agua * 0.35;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id={id} cx="36%" cy="26%" r="85%"><stop offset="0" stopColor={mix(c, '#fff', 0.65)} /><stop offset="0.55" stopColor={c} /><stop offset="1" stopColor={mix(c, '#1a5a3a', 0.45)} /></radialGradient></defs>
      <ellipse cy={160} rx={210 * an} ry={26} fill="#000" opacity={0.25} />
      <g transform={`scale(${an},${1 - agua * 0.2})`}><path d={`M-196,160 Q-214,100 -166,70 Q-190,${-20 + w} -112,-70 Q-90,${-160 - w} 0,-164 Q100,-164 118,${-74 + w} Q190,-30 164,64 Q216,110 192,160 Q150,196 110,166 Q70,200 20,168 Q-30,200 -76,168 Q-130,200 -196,160 Z`} fill={`url(#${id})`} {...P} strokeWidth={10} opacity={1 - agua * 0.12} /><path d="M-90,-66 Q-66,-122 -10,-130" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.8} />{[[-120, 90, 13], [110, 100, 17], [80, -96, 11]].map(([a, b, q], i) => <circle key={i} cx={a} cy={b} r={q} fill="#fff" opacity={0.55} />)}</g>
      <Ojitos y={-20} sep={54} r={40} tipo={ojos} mira={mira} piel={c} /><Boquita y={62} tipo={boca} w={42} />
    </g>
  );
};

/** Tele grande de frente; el contenido se recorta a 800×500 centrado en (0,0) */
export const TeleA: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const id = 'tv' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-470} y={-320} width={940} height={640} rx={44} fill="#2a2a3a" {...P} strokeWidth={15} /><clipPath id={id}><rect x={-430} y={-280} width={860} height={560} rx={22} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><rect x={-430} y={-280} width={860} height={560} rx={22} fill="none" stroke={INK} strokeWidth={10} /><path d="M-390,-60 L-390,-240 L-200,-240" stroke="#fff" strokeOpacity={0.35} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-160,320 L-210,400 M160,320 L210,400" stroke={INK} strokeWidth={34} strokeLinecap="round" /></g>;
};

export const PanueloA: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-120,-60 Q-60,-96 0,-66 Q60,-96 120,-60 Q104,0 126,64 Q60,40 24,92 Q-20,50 -70,84 Q-90,40 -130,40 Q-100,-10 -120,-60 Z" fill="#fff" {...P} strokeWidth={9} /><path d="M-70,-40 Q-40,10 -60,50 M10,-44 Q24,10 8,56 M74,-40 Q60,0 78,30" stroke="#b8c8dc" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
