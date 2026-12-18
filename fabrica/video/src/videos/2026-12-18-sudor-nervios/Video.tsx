/**
 * ¿Por qué el sudor de nervios huele peor? (2026-12-18, tarea diaria: pregunta de la gente) — 45,0 s + remate
 * Receta «ilustrativa» + explicación «superrealista pero cartoon»: corte de piel con capas (capa córnea, epidermis,
 * dermis, hipodermis con grasa), glándula ecrina (ovillo + conducto al poro) y glándula apocrina (ovillo grande que
 * desemboca en el folículo del pelo, junto a la glándula sebácea); zoom a la gota con lípidos y proteínas; bacterias
 * de la piel (Corynebacterium) que se lo comen y sueltan ácidos volátiles. Comparación lado a lado calor vs. nervios.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: El Godín (con Vale, Don Chema de jefe y la Dra. Lupe).
 * Fuentes: Cleveland Clinic (glándulas apocrinas, olor corporal), Mayo Clinic, Healthline, PMC7215946.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos } from '../../lib/Reparto';
import { Bacteria, Gas } from '../../lib/Utileria';
import { SalaJuntas, Laboratorio } from '../../lib/Lugares';
import { Parque, Balanza } from '../../lib/Escenas2';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Paso } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1405;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const JEFE: Rasgos = { ...REPARTO.abuelo, ropa: 'camisa', color: '#5a6a8a', colorS: '#46546e', color2: '#d0404a', extras: ['reloj'] };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const alzaD: Br = { e: [250, -60], m: [330, -220], mano: 'señala' };
const AZUL = '#6ec8ff', NAR = '#ff9a3c', LECHE = '#ffe6a0';

// ======================= degradados =======================
const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sn-derm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c4cc" /><stop offset="1" stopColor="#e09aac" /></linearGradient>
    <linearGradient id="sn-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe0cc" /><stop offset="1" stopColor="#f2bfa4" /></linearGradient>
    <linearGradient id="sn-hipo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#f4c860" /></linearGradient>
    <radialGradient id="sn-grasa" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff6d0" /><stop offset="1" stopColor="#f6c850" /></radialGradient>
    <radialGradient id="sn-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <radialGradient id="sn-gotaA" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#e8f8ff" /><stop offset="0.6" stopColor="#8ad4ff" /><stop offset="1" stopColor="#3f9fe0" /></radialGradient>
    <radialGradient id="sn-gotaL" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.6" stopColor="#ffe08a" /><stop offset="1" stopColor="#e0a840" /></radialGradient>
    <radialGradient id="sn-piel" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#fff0e4" stopOpacity={0.95} /><stop offset="1" stopColor="#f0b890" stopOpacity={0.95} /></radialGradient>
    <filter id="sn-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="sn-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);

const Bola: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 4 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#sn-bola)" /></g>
);
const H2O: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <Bola x={-17} y={13} r={10} c="#f4f6f8" w={3} /><Bola x={17} y={13} r={10} c="#f4f6f8" w={3} /><Bola x={0} y={0} r={17} c="#ff4a5a" w={4} />
  </g>
);
const Ion: React.FC<{ x: number; y: number; mas: boolean; s?: number }> = ({ x, y, mas, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Bola x={0} y={0} r={mas ? 18 : 24} c={mas ? '#b07aff' : '#7ed957'} />
    <path d={mas ? 'M-8,0 L8,0 M0,-8 L0,8' : 'M-9,0 L9,0'} stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** Lípido: cabeza naranja y dos colas onduladas */
const Lipido: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 5 + x) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`} opacity={o}>
      {[-10, 10].map((dx) => <g key={dx}>
        <path d={`M${dx},14 q${8 + w},18 0,36 q${-8 - w},18 0,36`} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <path d={`M${dx},14 q${8 + w},18 0,36 q${-8 - w},18 0,36`} fill="none" stroke="#ffd23f" strokeWidth={7} strokeLinecap="round" />
      </g>)}
      <Bola x={0} y={0} r={20} c={NAR} />
    </g>
  );
};
/** Proteína: cadena plegada de cuentas */
const Proteina: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => {
  const pts: [number, number][] = [[-50, -20], [-25, -38], [2, -26], [10, 2], [-14, 20], [10, 40], [38, 30], [54, 4]];
  const cols = ['#ff5a7a', '#5ac0ff', '#7ed957', '#b07aff', '#ff9a3c', '#ff5a7a', '#5ac0ff', '#7ed957'];
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`} opacity={o}>
      <path d={pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a},${b}`).join(' ')} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {pts.map(([a, b], i) => <Bola key={i} x={a} y={b} r={13} c={cols[i]} w={3} />)}
    </g>
  );
};

/** Gota grande con cara. leche = sudor apocrino (espeso, amarillento) */
const GotaG: React.FC<{ x: number; y: number; s?: number; leche?: boolean; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste'; o?: number; estira?: number }> = ({ x, y, s = 1, leche = false, ojos = 'feliz', boca = 'sonrisa', o = 1, estira = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 6 + x) * 0.03;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + b)},${s * (1 - b + estira)})`} opacity={o}>
      <ellipse cx={0} cy={160} rx={100} ry={18} fill="#000" opacity={0.25} filter="url(#sn-blur-s)" />
      <path d="M0,-150 C50,-70 110,-10 110,60 A110,100 0 1 1 -110,60 C-110,-10 -50,-70 0,-150 Z" fill={leche ? 'url(#sn-gotaL)' : 'url(#sn-gotaA)'} {...P} />
      {leche && [[-40, 70, 22], [30, 100, 16], [50, 30, 12], [-10, 120, 10]].map(([a, c, r], i) => <circle key={i} cx={a} cy={c} r={r} fill="#fff3c0" stroke="#d8a040" strokeWidth={3} opacity={0.9} />)}
      <path d="M-50,-30 Q-80,20 -70,70" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
      <Ojitos y={30} sep={36} r={20} tipo={ojos} piel={leche ? '#ffe08a' : '#8ad4ff'} />
      <Boquita y={78} tipo={boca} w={22} />
    </g>
  );
};

/** Ovillo de glándula (tubo enrollado) */
const ovillo = (cx: number, cy: number, R: number) => Array.from({ length: 90 }).map((_, i) => {
  const t = (i / 89) * 12;
  return `${i ? 'L' : 'M'}${(cx + R * Math.sin(t * 2.1) * Math.cos(t * 0.5)).toFixed(1)},${(cy + R * 0.72 * Math.cos(t * 1.7)).toFixed(1)}`;
}).join(' ');
const Tubo: React.FC<{ d: string; w: number; c: string; brillo?: boolean }> = ({ d, w, c, brillo = true }) => (
  <g>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 10} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    {brillo && <path d={d} fill="none" stroke="#fff" strokeWidth={w * 0.22} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} transform="translate(-2,-3)" />}
  </g>
);
const along = (pts: [number, number][], t: number): [number, number] => {
  const n = pts.length - 1, u = Math.max(0, Math.min(0.9999, t)) * n, i = Math.floor(u), k = u - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
};

// geometría del corte de piel
const S = 640; // superficie
const EX = 280, EY = 1150; // ovillo ecrino
const AX = 590, AY = 1400; // ovillo apocrino
const FX = 770; // folículo
const DUCTO_E: [number, number][] = [[EX, EY - 70], [EX + 20, 1000], [EX - 20, 900], [EX + 15, 800], [EX - 10, S + 140], [EX + 18, S + 110], [EX - 18, S + 80], [EX + 18, S + 50], [EX - 12, S + 20], [EX, S]];
const DUCTO_A: [number, number][] = [[AX, AY - 70], [AX - 30, 1220], [AX + 10, 1060], [AX + 70, 950], [FX - 40, S + 200]];
const DUCTO_F: [number, number][] = [[FX - 40, S + 200], [FX - 10, S + 120], [FX, S + 30], [FX + 6, S - 10]];
const pathOf = (pts: [number, number][]) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a},${b}`).join(' ');

const PielGlandulas: React.FC<{ ecr?: number; apo?: number; flujoE?: number; flujoA?: number; gotaE?: number; gotaA?: number; bact?: number }> = ({ ecr = 0, apo = 0, flujoE = 0, flujoA = 0, gotaE = 0, gotaA = 0, bact = 0 }) => {
  const f = useCurrentFrame();
  const union = (x: number) => S + 150 + Math.sin(x / 60) * 22 + Math.sin(x / 23) * 6;
  const xs = Array.from({ length: 31 }).map((_, i) => -300 + i * 60);
  const pulso = 0.75 + 0.25 * Math.sin(f / 4);
  return (
    <g>
      <Defs />
      {/* aire sobre la piel */}
      {/* hipodermis con lóbulos de grasa */}
      <rect x={-400} y={1270} width={1880} height={900} fill="url(#sn-hipo)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 30 }).map((_, i) => {
        const cx = -320 + (i % 10) * 180 + (Math.floor(i / 10) % 2) * 90, cy = 1360 + Math.floor(i / 10) * 170;
        return <g key={i}><ellipse cx={cx} cy={cy} rx={82} ry={74} fill="url(#sn-grasa)" stroke="#c8962a" strokeWidth={4} /><ellipse cx={cx - 26} cy={cy - 28} rx={24} ry={10} fill="#fff" opacity={0.6} /></g>;
      })}
      {/* dermis */}
      <path d={`M-400,${S + 140} ` + xs.map((x) => `L${x},${union(x)}`).join(' ') + ` L1480,${union(1480)} L1480,1280 L-400,1280 Z`} fill="url(#sn-derm)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-400,${860 + i * 36} q120,-26 240,0 t240,0 t240,0 t240,0 t240,0 t240,0 t240,0`} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={6} />)}
      {/* capilar */}
      <path d="M-400,1215 C100,1160 400,1260 760,1210 S1200,1170 1480,1220" fill="none" stroke={INK} strokeWidth={44} />
      <path d="M-400,1215 C100,1160 400,1260 760,1210 S1200,1170 1480,1220" fill="none" stroke="#d8303e" strokeWidth={30} />
      <path d="M-400,1215 C100,1160 400,1260 760,1210 S1200,1170 1480,1220" fill="none" stroke="#ff8a90" strokeWidth={6} strokeDasharray="30 50" strokeDashoffset={-f * 4} />
      {/* epidermis */}
      <path d={`M-400,${S} L1480,${S} L1480,${union(1480)} ` + xs.slice().reverse().map((x) => `L${x},${union(x)}`).join(' ') + ` L-400,${union(-400)} Z`} fill="url(#sn-epi)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 2 }).map((_, row) => xs.map((x, i) => <ellipse key={row + '-' + i} cx={x + 30 + row * 30} cy={S + 60 + row * 44} rx={26} ry={18} fill="#f6caae" stroke="#c88a70" strokeWidth={3} />))}
      {xs.map((x, i) => <circle key={'n' + i} cx={x + 30} cy={S + 60} r={6} fill="#b8705a" />)}
      <rect x={-400} y={S - 4} width={1880} height={26} fill="#f8e6d4" stroke={INK} strokeWidth={5} />
      {/* folículo y pelo */}
      <path d={`M${FX - 46},${S} L${FX - 50},1090 Q${FX},1180 ${FX + 50},1090 L${FX + 46},${S}`} fill="#eec0a8" stroke={INK} strokeWidth={6} />
      <ellipse cx={FX} cy={1110} rx={62} ry={58} fill="#e89a8a" {...P} />
      <ellipse cx={FX} cy={1130} rx={26} ry={24} fill="#f4c0c8" stroke={INK} strokeWidth={4} />
      {/* glándula sebácea */}
      <g transform={`translate(${FX + 80},${S + 240})`}>
        {[[0, 0, 40], [30, 30, 32], [-10, 40, 28]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#fff0a8" stroke={INK} strokeWidth={4} />)}
        <circle cx={-6} cy={-8} r={10} fill="#fff" opacity={0.7} />
      </g>
      <path d={`M${FX},1100 L${FX},${S} L${FX - 50},${S - 230}`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${FX},1100 L${FX},${S} L${FX - 50},${S - 230}`} fill="none" stroke="#3a2a1e" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${FX - 4},1080 L${FX - 4},${S}`} fill="none" stroke="#8a6a50" strokeWidth={4} />
      {/* glándula ecrina */}
      {ecr > 0 && <ellipse cx={EX} cy={EY} rx={140} ry={120} fill={AZUL} opacity={0.6 * ecr * pulso} filter="url(#sn-blur)" />}
      <Tubo d={pathOf(DUCTO_E)} w={14} c="#9ad8ff" />
      <Tubo d={ovillo(EX, EY, 70)} w={20} c="#7ac0f0" />
      {flujoE > 0 && [0, 1, 2, 3, 4].map((k) => { const [px, py] = along(DUCTO_E, (f / 40 + k / 5) % 1); return <circle key={k} cx={px} cy={py} r={9} fill="#fff" stroke="#3f9fe0" strokeWidth={3} opacity={flujoE} />; })}
      {/* glándula apocrina */}
      {apo > 0 && <ellipse cx={AX} cy={AY} rx={200} ry={160} fill={NAR} opacity={0.7 * apo * pulso} filter="url(#sn-blur)" />}
      <Tubo d={pathOf(DUCTO_A)} w={20} c="#ffc07a" />
      <Tubo d={ovillo(AX, AY, 110)} w={30} c={apo > 0.5 ? '#ffa860' : '#f0b880'} />
      {flujoA > 0 && [0, 1, 2, 3].map((k) => { const [px, py] = along([...DUCTO_A, ...DUCTO_F.slice(1)], (f / 55 + k / 4) % 1); return <circle key={k} cx={px} cy={py} r={13} fill={LECHE} stroke="#c8902a" strokeWidth={3} opacity={flujoA} />; })}
      {/* gotas en la superficie */}
      {gotaE > 0 && <g transform={`translate(${EX},${S - 6}) scale(${gotaE})`}>
        <path d="M-60,0 Q-60,-80 0,-80 Q60,-80 60,0 Z" fill="url(#sn-gotaA)" {...P} />
        <ellipse cx={-22} cy={-52} rx={16} ry={8} fill="#fff" opacity={0.8} />
      </g>}
      {gotaA > 0 && <g transform={`translate(${FX + 10},${S - 6}) scale(${gotaA})`}>
        <path d="M-80,0 Q-90,-90 0,-96 Q90,-90 80,0 Z" fill="url(#sn-gotaL)" {...P} />
        <circle cx={-30} cy={-40} r={12} fill="#fff3c0" stroke="#d8a040" strokeWidth={3} /><circle cx={28} cy={-30} r={9} fill="#fff3c0" stroke="#d8a040" strokeWidth={3} />
        <ellipse cx={-30} cy={-70} rx={18} ry={8} fill="#fff" opacity={0.8} />
      </g>}
      {bact > 0 && [[FX - 180, 0], [FX + 170, 3], [FX - 330, 5], [FX + 320, 1]].map(([bx, sd], i) => <Bacteria key={i} x={bx} y={S - 60} s={0.7 * bact} c={['#7ed957', '#c8d84a', '#9ae070', '#b0d040'][i]} ojos="feliz" boca="grande" baila={0.6} seed={sd} />)}
    </g>
  );
};

/** Silueta de frente translúcida (con short) con glándulas ecrinas (puntos azules) y apocrinas (zonas naranjas) */
const CUERPO = 'M430,700 Q540,676 650,700 L720,720 Q760,740 770,800 L800,1180 Q805,1214 780,1216 L760,1212 L730,870 L705,890 L700,1240 L690,1760 Q690,1790 650,1790 L590,1790 L560,1310 L520,1310 L490,1790 L430,1790 Q390,1790 390,1760 L380,1240 L375,890 L350,870 L320,1212 L300,1216 Q275,1214 280,1180 L310,800 Q320,740 360,720 Z';
const PUNTOS: [number, number][] = Array.from({ length: 150 }).map((_, i) => {
  const z = rnd(i * 3);
  if (z < 0.45) return [400 + rnd(i * 5 + 1) * 280, 740 + rnd(i * 7 + 2) * 480];
  if (z < 0.6) return [rnd(i + 9) < 0.5 ? 300 + rnd(i * 11) * 50 : 730 + rnd(i * 11) * 50, 820 + rnd(i * 13) * 360];
  if (z < 0.85) return [rnd(i + 4) < 0.5 ? 410 + rnd(i * 17) * 100 : 580 + rnd(i * 17) * 100, 1330 + rnd(i * 19) * 430];
  const a = rnd(i * 23) * Math.PI * 2, r = rnd(i * 29) * 100; return [540 + Math.cos(a) * r, 560 + Math.sin(a) * r];
});
const APO: [number, number][] = [[385, 860], [695, 860], [500, 1300], [580, 1300]];
const CuerpoFrente: React.FC<{ ecr?: number; apo?: number; axila?: number; ingle?: number; cara?: 'feliz' | 'susto' | 'normal' }> = ({ ecr = 0, apo = 0, axila = 0, ingle = 0, cara = 'normal' }) => {
  const f = useCurrentFrame();
  const pul = 0.7 + 0.3 * Math.sin(f / 4);
  return (
    <g>
      <Defs />
      <ellipse cx={540} cy={1810} rx={260} ry={34} fill="#000" opacity={0.3} filter="url(#sn-blur-s)" />
      <path d={CUERPO} fill="url(#sn-piel)" {...P} />
      <rect x={510} y={640} width={60} height={70} fill="url(#sn-piel)" {...P} />
      <circle cx={540} cy={560} r={120} fill="url(#sn-piel)" {...P} />
      <ellipse cx={490} cy={490} rx={44} ry={18} fill="#fff" opacity={0.6} />
      <g transform="translate(540,560)"><Ojitos y={-6} sep={40} r={18} tipo={cara} piel="#f6d0b0" /><Boquita y={44} tipo={cara === 'susto' ? 'o' : 'sonrisa'} w={22} /></g>
      <path d="M380,1190 L700,1190 L705,1330 L580,1340 L540,1300 L500,1340 L375,1330 Z" fill="#3f6fae" {...P} />
      <path d="M380,1210 L700,1210" stroke="#2a4a80" strokeWidth={10} />
      <path d="M345,780 Q330,1000 340,1160" fill="none" stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
      {PUNTOS.slice(0, Math.floor(ecr * PUNTOS.length)).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={11} fill={AZUL} opacity={0.4} /><circle cx={x} cy={y} r={5} fill="#2a8ad0" stroke={INK} strokeWidth={2} /></g>)}
      {APO.map(([x, y], i) => {
        const v = Math.max(apo, i < 2 ? axila : ingle);
        if (v <= 0) return null;
        return <g key={i}><circle cx={x} cy={y} r={70} fill={NAR} opacity={0.6 * v * pul} filter="url(#sn-blur)" /><circle cx={x} cy={y} r={20 * v} fill={NAR} stroke={INK} strokeWidth={4} /></g>;
      })}
    </g>
  );
};

/** Medidor semicircular (verde → rojo) */
const Medidor: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const a = Math.PI * (1 - v);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-130,0 A130,130 0 0 1 130,0 Z" fill="#fffaf0" {...P} />
      {['#7ed957', '#ffd23f', '#ff9a3c', '#ff4a4a'].map((c, i) => { const a0 = Math.PI * (1 - i / 4), a1 = Math.PI * (1 - (i + 1) / 4); return <path key={i} d={`M${Math.cos(a0) * 110},${-Math.sin(a0) * 110} A110,110 0 0 1 ${Math.cos(a1) * 110},${-Math.sin(a1) * 110}`} fill="none" stroke={c} strokeWidth={26} />; })}
      <line x1={0} y1={0} x2={Math.cos(a) * 96} y2={-Math.sin(a) * 96} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle r={16} fill={INK} />
    </g>
  );
};
/** Glándula como personaje (ovillo con ojos) */
const GlandulaCara: React.FC<{ x: number; y: number; s?: number; c: string; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados' | 'sueño'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste'; brillo?: number }> = ({ x, y, s = 1, c, ojos = 'normal', boca = 'sonrisa', brillo = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {brillo > 0 && <circle r={170} fill={c} opacity={0.5 * brillo * (0.7 + 0.3 * Math.sin(f / 4))} filter="url(#sn-blur)" />}
      <ellipse cx={0} cy={130} rx={110} ry={16} fill="#000" opacity={0.25} />
      <Tubo d={ovillo(0, 0, 100)} w={34} c={c} />
      <Ojitos y={-10} sep={36} r={22} tipo={ojos} piel={c} />
      <Boquita y={40} tipo={boca} w={22} />
    </g>
  );
};
const Sol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${f})`}>
      <circle r={150} fill="#ffd23f" opacity={0.35} filter="url(#sn-blur)" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d="M-14,-110 L0,-150 L14,-110 Z" fill="#ffb03a" {...P} strokeWidth={4} transform={`rotate(${i * 36})`} />)}
      <circle r={95} fill="#ffd23f" {...P} />
      <g transform={`rotate(${-f})`}><Ojitos y={-6} sep={30} r={14} tipo="feliz" piel="#ffd23f" /><Boquita y={30} tipo="sonrisa" w={20} /></g>
    </g>
  );
};
const Termometro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-26} y={-200} width={52} height={220} rx={26} fill="#fff" {...P} />
    <rect x={-12} y={-180 + 170 * (1 - v)} width={24} height={170 * v + 20} rx={12} fill="#ff4a4a" />
    <circle cy={40} r={44} fill="#ff4a4a" {...P} />
    <circle cx={-14} cy={26} r={12} fill="#fff" opacity={0.6} />
  </g>
);
/** Mancha de sudor en la playera (en coordenadas de la persona) */
const Mancha: React.FC<{ x: number; y: number; s: number; v: number; lado?: 1 | -1 }> = ({ x, y, s, v, lado = 1 }) => (
  <g transform={`translate(${x + lado * 140 * s},${y + 80 * s}) scale(${s})`}>
    <ellipse rx={36 + 30 * v} ry={50 + 50 * v} fill="#7a98c0" opacity={0.75} />
    <ellipse rx={20 + 20 * v} ry={30 + 30 * v} fill="#6884ac" opacity={0.6} />
  </g>
);
/** Vaso de precipitado con nivel */
const Vaso: React.FC<{ x: number; y: number; c: string; nivel?: number }> = ({ x, y, c, nivel = 0.6 }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-60} y={-60 - 120 * nivel} width={120} height={120 * nivel + 60} fill={c} opacity={0.85} />
    <path d="M-70,-190 L-60,0 L60,0 L70,-190" fill="#fff" fillOpacity={0.25} {...P} />
    <path d="M-44,-170 L-40,-20" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Tu sudor de nervios huele peor
  const f = useCurrentFrame();
  const dentro = f >= 40;
  const z = ip(f, [12, 38], [1.0, 5.5]);
  const [sx, sy] = shake(f, 3);
  if (!dentro) return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={ip(f, [12, 38], [540, 547]) + sx * 0.5} cy={ip(f, [12, 38], [1150, 1260]) + sy * 0.5} s={z}>
        <SalaJuntas baja={1}>
          <Persona r={GODIN} x={420} y={1190} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.6, -0.3], sudor: 1 }} brazoI={abajoI} brazoD={alzaD} />
          <Mancha x={420} y={1190} s={0.85} v={lin(f, [0, 30], [0.3, 1])} />
        </SalaJuntas>
      </Cam>
    </Stage>
  );
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [40, 53], [2.6, 1.6])} cx={AX + 40} cy={1150}>
      <PielGlandulas apo={1} flujoA={1} gotaA={0.8} />
      <Impacto x={AX} y={AY} t={(f - 40) / 13} r={360} c="#fff" />
    </Info>
  );
};

const P2: React.FC = () => { // porque sale de otra glándula.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [0, 60], [1.15, 0.95])} cx={540} cy={1060}>
      <PielGlandulas ecr={0.3} apo={1} flujoA={1} flujoE={0.6} gotaA={0.8} gotaE={0.6} />
      <Callout x={EX} y={EY} tx={400} ty={1530} t="Glándula ecrina" o={pop(f, 6)} s={1.15} />
      <Callout x={AX + 60} y={AY + 40} tx={640} ty={1660} t="Glándula apocrina" o={pop(f, 18)} s={1.15} />
      <Callout x={FX - 45} y={S - 180} tx={900} ty={560} t="Pelo" o={pop(f, 30)} s={1.2} />
    </Info>
  );
};

const P3: React.FC = () => { // Pero lo raro es que no es más sudor:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0a0', '#0a2a18']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 75], [1.05, 1.15])}>
        <Laboratorio mesa={false}>
          <Balanza x={540} y={1100} s={1.0} inclina={Math.sin(f / 6) * 2} izq={<Vaso x={0} y={-10} c={AZUL} nivel={0.6} />} der={<Vaso x={0} y={-10} c={LECHE} nivel={0.6} />} />
          <Persona r={LUPE} x={900} y={1330} s={0.6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 40], m: [-330, -60], mano: 'señala' }} brazoD={abajoD} />
          <Persona r={GODIN} x={170} y={1330} s={0.6} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.3] }} brazoI={abajoI} brazoD={{ e: [200, 100], m: [130, -60], mano: 'abierta' }} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // es otro sudor.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 55], [1.0, 1.25])} cx={ip(f, [0, 55], [540, 640])} cy={1120}>
      <GotaG x={330} y={1150} s={1.3 * pop(f, 0)} ojos="feliz" />
      <GotaG x={760} y={1150} s={1.3 * pop(f, 10)} leche ojos="enojo" boca="sonrisa" />
      <path d="M520,1150 L580,1150" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      <path d="M520,1180 L580,1180" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      <path d="M590,1110 L510,1220" stroke="#ff4a4a" strokeWidth={14} strokeLinecap="round" opacity={pop(f, 22)} />
      <Impacto x={760} y={1150} t={(f - 10) / 14} r={260} c="#fff" />
    </Info>
  );
};

const P5: React.FC = () => { // Tienes dos tipos de glándulas.
  const f = useCurrentFrame();
  return (
    <Info c={['#9a7ad8', '#1a1030']} tarjeta={false} s={0.8} cy={1050}>
      <CuerpoFrente ecr={lin(f, [4, 30], [0, 0.6])} apo={lin(f, [20, 40], [0, 1])} cara="feliz" />
      <Paso x={170} y={760} n={1} s={1} c="#3f9fe0" />
      <Paso x={910} y={760} n={2} s={1} c={NAR} />
      <Callout x={470} y={1000} tx={190} ty={880} t="Ecrinas" o={pop(f, 8)} s={1.4} />
      <Callout x={695} y={860} tx={880} ty={920} t="Apocrinas" o={pop(f, 24)} s={1.4} />
    </Info>
  );
};

const P6: React.FC = () => { // Las ecrinas están por todo el cuerpo
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 67], [0.78, 0.86])} cy={1080}>
      <CuerpoFrente ecr={lin(f, [0, 50], [0.1, 1])} cara="feliz" />
      <Callout x={330} y={1000} tx={190} ty={1180} t="Ecrinas" o={pop(f, 10)} s={1.4} />
      <Callout x={600} y={1600} tx={660} ty={1720} t="Hasta en los pies" o={pop(f, 34)} s={1.2} />
    </Info>
  );
};

const LX = EX + 210, LY = S + 330;
const P7: React.FC = () => { // y sueltan agua salada
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 12], [2.6, 1.7])} cx={EX + 80} cy={ip(f, [0, 38], [1100, 900])}>
      <PielGlandulas ecr={1} flujoE={1} gotaE={lin(f, [0, 30], [0.4, 1.3])} />
      {/* lupa: dentro de la gota (agua + sal) */}
      <g opacity={pop(f, 10)}>
        <path d={`M${EX + 30},${S - 50} L${LX - 60},${LY - 120}`} stroke={INK} strokeWidth={8} />
        <circle cx={LX} cy={LY} r={140} fill="#e8f8ff" {...P} />
        <circle cx={LX} cy={LY} r={140} fill="url(#sn-gotaA)" opacity={0.5} />
        {[[-60, -50], [40, -70], [70, 30], [-30, 60], [0, -5]].map(([a, b], i) => <H2O key={i} x={LX + a + Math.sin(f / 7 + i) * 6} y={LY + b} s={1.05} />)}
        <Ion x={LX - 70} y={LY + 50} mas /><Ion x={LX + 30} y={LY + 90} mas={false} />
      </g>
      <Callout x={LX - 60} y={LY - 50} tx={LX - 190} ty={LY - 130} t="Agua" o={pop(f, 14)} s={0.6} />
      <Callout x={LX - 70} y={LY + 50} tx={LX - 190} ty={LY + 130} t="Sal" o={pop(f, 20)} s={0.6} />
    </Info>
  );
};

const P8: React.FC = () => { // para enfriarte.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 31], [1.05, 1.15])}>
        <Parque>
          <Sol x={850} y={640} s={0.9} />
          <Persona r={VALE} x={460} y={1180} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.4, -0.4], sudor: 1 }} brazoI={{ e: [-230, 160], m: [-120, 40], mano: 'puño' }} brazoD={{ e: [230, 160], m: [140, 300], mano: 'puño' }} />
          {[0, 1, 2, 3].map((k) => { const t = ((f + k * 8) % 30) / 30; return <path key={k} d={`M${330 + k * 80},${1050 - t * 200} q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8 * (1 - t)} />; })}
          <Termometro x={870} y={1200} s={1} v={lin(f, [0, 30], [0.9, 0.5])} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Casi no huelen.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ed9a0', '#0a2a18']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 43], [1.1, 1.25])}>
        <Parque>
          <Persona r={VALE} x={520} y={1200} s={0.9} inclina={14} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.4], parpado: 0.3 }} brazoI={abajoI} brazoD={{ e: [260, -60], m: [200, -260], mano: 'abierta' }} />
          <Medidor x={830} y={820} s={1} v={lin(f, [0, 25], [0.5, 0.12])} />
          <Palomita x={830} y={900} s={pop(f, 18)} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Las apocrinas viven en las axilas
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [0, 60], [0.82, 1.2])} cx={540} cy={ip(f, [0, 60], [1080, 960])}>
      <CuerpoFrente axila={lin(f, [6, 26], [0, 1])} ecr={0.25} cara="susto" />
      <Callout x={385} y={860} tx={300} ty={1060} t="Axila" o={pop(f, 20)} s={1.1} />
      <Callout x={695} y={860} tx={780} ty={1060} t="Axila" o={pop(f, 26)} s={1.1} />
    </Info>
  );
};

const P11: React.FC = () => { // y en la ingle,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a7a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 29], [1.5, 1.6])} cx={540} cy={ip(f, [0, 20], [900, 1250])}>
      <CuerpoFrente axila={1} ingle={lin(f, [4, 20], [0, 1])} ecr={0.25} cara="susto" />
      <Callout x={580} y={1300} tx={700} ty={1420} t="Ingle" o={pop(f, 12)} s={1} />
    </Info>
  );
};

const P12: React.FC = () => { // pegadas a los pelos.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 12, 47], [2.4, 1.05, 1.0])} cx={640} cy={1000}>
      <PielGlandulas apo={0.7} flujoA={1} gotaA={0.7} />
      <Callout x={FX - 45} y={S - 180} tx={560} ty={560} t="Pelo" o={pop(f, 8)} s={1.1} />
      <Callout x={FX + 40} y={900} tx={860} ty={820} t="Folículo" o={pop(f, 16)} s={1.1} />
      <Callout x={AX - 20} y={AY - 60} tx={430} ty={1560} t="Apocrina" o={pop(f, 24)} s={1.1} />
      <Callout x={FX + 90} y={S + 250} tx={880} ty={1010} t="Sebácea" o={pop(f, 32)} s={0.9} />
    </Info>
  );
};

const P13: React.FC = () => { // Esas se encienden con el estrés,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={ip(f, [0, 67], [1.0, 1.12])}>
        <SalaJuntas baja={lin(f, [0, 40], [0.3, 1])}>
          <Persona r={JEFE} x={790} y={1180} s={0.8} cabeza={{ boca: 'grande', cejas: 'enojo', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-340, -40], mano: 'señala' }} brazoD={abajoD} />
          <circle cx={290} cy={1250} r={110} fill={NAR} opacity={0.6 * (0.7 + 0.3 * Math.sin(f / 3))} filter="url(#sn-blur)" />
          <Persona r={GODIN} x={330} y={1200} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={{ e: [-250, -60], m: [-200, -250], mano: 'abierta' }} brazoD={abajoD} />
          <Mancha x={330} y={1200} s={0.8} v={1} lado={-1} />
        </SalaJuntas>
        <Medidor x={250} y={700} s={0.9} v={lin(f, [0, 35], [0.2, 0.95])} />
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // no con el calor.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a4a', '#3a1408']} tarjeta={false} s={1} cy={1080}>
      <rect x={40} y={560} width={480} height={1060} rx={40} fill="#ffe8b0" {...P} />
      <rect x={560} y={560} width={480} height={1060} rx={40} fill="#5a4a7a" {...P} />
      <Sol x={280} y={760} s={0.7} />
      <Termometro x={430} y={860} s={0.6} v={0.95} />
      <GlandulaCara x={280} y={1240} s={0.9} c="#f0b880" ojos="sueño" boca="plana" />
      <Zzz x={360} y={1080} s={1.2} />
      {/* nubarrón de estrés */}
      <g transform={`translate(${800 + shake(f, 3)[0]},760)`}>
        {[[-60, 0, 60], [0, -30, 70], [60, 0, 60]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#3a3448" {...P} />)}
        <path d="M-10,40 L-40,110 L0,100 L-20,170" fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinejoin="round" />
      </g>
      <GlandulaCara x={800} y={1240} s={0.9} c="#ffa860" ojos="susto" boca="o" brillo={1} />
      <Palomita x={930} y={1500} s={pop(f, 10)} />
    </Info>
  );
};

const P15: React.FC = () => { // Y su sudor es más espeso:
  const f = useCurrentFrame();
  const t = lin(f, [0, 60], [0, 1]);
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1} cy={1080}>
      {/* vidrio inclinado */}
      <path d="M60,640 L1020,640 L1020,1560 L60,1560 Z" fill="#e8f6ff" fillOpacity={0.35} {...P} />
      <path d="M100,680 L100,1520" stroke="#fff" strokeWidth={16} opacity={0.6} strokeLinecap="round" />
      {/* gota de agua: baja rápido */}
      <path d={`M330,700 L330,${700 + 700 * Math.min(1, t * 2.2)}`} stroke="#8ad4ff" strokeWidth={22} strokeLinecap="round" opacity={0.6} />
      <GotaG x={330} y={760 + 700 * Math.min(1, t * 2.2)} s={0.6} ojos="feliz" boca="grande" />
      {/* gota espesa: baja lenta, con hilos */}
      <path d={`M750,700 L750,${760 + 220 * t}`} stroke="#ffd87a" strokeWidth={70} strokeLinecap="round" />
      <path d={`M750,700 L750,${760 + 220 * t}`} stroke={INK} strokeWidth={4} fill="none" strokeDasharray="10 14" opacity={0.3} />
      <GotaG x={750} y={790 + 220 * t} s={0.75} leche ojos="cerrados" boca="plana" estira={0.15} />
    </Info>
  );
};

const P16: React.FC = () => { // trae grasas y proteínas.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [0, 14], [2.2, 1])} cy={1080}>
      <Defs />
      <circle cx={540} cy={1080} r={440} fill="url(#sn-gotaL)" {...P} />
      <ellipse cx={380} cy={800} rx={110} ry={40} fill="#fff" opacity={0.6} transform="rotate(-30,380,800)" />
      {[[400, 960, 0], [700, 1000, 40], [520, 1240, -30], [780, 1250, 70]].map(([x, y, r], i) => <Lipido key={i} x={x + Math.sin(f / 9 + i) * 10} y={y} s={1.5 * pop(f, 6 + i * 3)} r={r + Math.sin(f / 7 + i) * 10} />)}
      {[[560, 1060, 10], [360, 1200, -20], [700, 820, 30]].map(([x, y, r], i) => <Proteina key={i} x={x} y={y + Math.cos(f / 8 + i) * 8} s={1.3 * pop(f, 14 + i * 3)} r={r + f * 0.3} />)}
      {[[480, 840], [640, 1360], [300, 1060], [800, 1120]].map(([x, y], i) => <H2O key={i} x={x} y={y} s={0.9} o={0.7} />)}
      <Callout x={400} y={960} tx={300} ty={640} t="Grasas" o={pop(f, 16)} s={1.3} />
      <Callout x={700} y={830} tx={720} ty={600} t="Proteínas" o={pop(f, 26)} s={1.3} />
    </Info>
  );
};

const BACT_X = [560, 760, 960, 380];
const P17: React.FC = () => { // Las bacterias de tu piel lo encuentran
  const f = useCurrentFrame();
  return (
    <Info c={['#7ed9a0', '#0a2a18']} tarjeta={false} s={1.55} cx={FX} cy={ip(f, [0, 60], [760, 720])}>
      <PielGlandulas gotaA={1.2} flujoA={0.6} />
      {BACT_X.map((bx, i) => {
        const x = ip(f, [0, 50], [bx + (bx > FX ? 260 : -260), bx + (bx > FX ? 40 : -40)]);
        return <Bacteria key={i} x={x} y={S - 70} s={0.62} c={['#7ed957', '#c8d84a', '#9ae070', '#b0d040'][i]} ojos="feliz" boca="o" baila={0.8} seed={i} />;
      })}
      <Callout x={560} y={S - 70} tx={640} ty={490} t="Corynebacterium" o={pop(f, 18)} s={0.75} />
    </Info>
  );
};

const P18: React.FC = () => { // y dicen: ¡banquete!
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a9a', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 50], [1.05, 1.15])} cy={1120}>
      {/* mantel y plato */}
      <path d="M-100,1180 L1180,1180 L1300,1700 L-220,1700 Z" fill="#fff" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-100 + i * 140},1180 L${-220 + i * 168},1700`} stroke="#ff5a6a" strokeWidth={24} opacity={0.6} />)}
      <ellipse cx={540} cy={1260} rx={300} ry={90} fill="#f4f6f8" {...P} />
      <ellipse cx={540} cy={1250} rx={220} ry={60} fill="#dfe6ee" />
      <GotaG x={540} y={1110} s={0.9 * pop(f, 0)} leche ojos="susto" boca="o" />
      {[[200, 1050], [880, 1050], [300, 1420], [780, 1420]].map(([x, y], i) => <g key={i}>
        <Bacteria x={x} y={y} s={0.95 * pop(f, 4 + i * 3)} c={['#7ed957', '#c8d84a', '#9ae070', '#b0d040'][i]} ojos="feliz" boca="grande" baila={1} seed={i} gorro />
        <g transform={`translate(${x + 70},${y + 10}) rotate(${-20 + Math.sin(f / 3 + i) * 20})`}>
          <rect x={-5} y={-80} width={10} height={100} fill="#c8ccd8" {...P} strokeWidth={4} />
          <path d="M-16,-80 L-16,-120 M0,-80 L0,-120 M16,-80 L16,-120" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </g>
      </g>)}
      <Impacto x={540} y={1110} t={(f - 2) / 14} r={360} c="#fff" />
    </Info>
  );
};

const P19: React.FC = () => { // Se lo comen
  const f = useCurrentFrame();
  return (
    <Info c={['#c8d84a', '#2a3008']} tarjeta={false} s={ip(f, [0, 22], [1.3, 1.4])} cy={1080}>
      {[[340, 1000], [740, 1000], [540, 1300]].map(([x, y], i) => {
        const muerde = Math.abs(Math.sin(f / 2.5 + i));
        return <g key={i}>
          <Bacteria x={x} y={y} s={1.1} c={['#7ed957', '#c8d84a', '#9ae070'][i]} ojos="cerrados" boca={muerde > 0.5 ? 'grande' : 'plana'} baila={0.5} seed={i} />
          {i % 2 ? <Lipido x={x + 110} y={y - 30} s={1.1 * (1 - lin(f, [0, 22], [0, 0.7]))} r={30} /> : <Proteina x={x + 120} y={y - 20} s={1 * (1 - lin(f, [0, 22], [0, 0.7]))} r={f * 2} />}
          {[0, 1, 2].map((k) => <circle key={k} cx={x + 90 + rnd(k + i * 3) * 60} cy={y - 60 - ((f * 3 + k * 20) % 60)} r={6} fill="#ffe08a" stroke={INK} strokeWidth={2} />)}
        </g>;
      })}
    </Info>
  );
};

const P20: React.FC = () => { // y lo convierten en ese olor agrio.
  const f = useCurrentFrame();
  return (
    <Info c={['#8a9a3a', '#1a2008']} tarjeta={false} s={ip(f, [0, 69], [1.0, 0.92])} cy={1120}>
      {[[300, 1400], [540, 1440], [780, 1400]].map(([x, y], i) => <Bacteria key={i} x={x} y={y} s={0.9} c={['#7ed957', '#c8d84a', '#9ae070'][i]} ojos="feliz" boca="sonrisa" baila={0.6} seed={i} />)}
      {[0, 1, 2, 3, 4].map((k) => { const t = ((f / 60 + k / 5) % 1); return <Gas key={k} x={260 + k * 140} y={1300 - t * 600} s={0.6 + t * 0.5} o={1 - t * 0.6} c="#b8d040" />; })}
      <Callout x={540} y={900} tx={560} ty={640} t="Ácidos volátiles" o={pop(f, 20)} s={1.1} />
    </Info>
  );
};

const P21: React.FC = () => { // O sea, el sudor de calor es agua.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={1} cy={1080}>
      <rect x={40} y={560} width={480} height={1060} rx={40} fill="#e8f6ff" {...P} />
      <rect x={560} y={560} width={480} height={1060} rx={40} fill="#5a4a7a" {...P} opacity={0.4} />
      <Sol x={280} y={740} s={0.6} />
      <GotaG x={280} y={1150} s={1.1 * pop(f, 4)} ojos="feliz" />
      {[[140, 1440], [280, 1500], [420, 1440]].map(([x, y], i) => <H2O key={i} x={x} y={y + Math.sin(f / 6 + i) * 8} s={1.4} />)}
      <Palomita x={430} y={900} s={pop(f, 20)} />
    </Info>
  );
};

const P22: React.FC = () => { // El de nervios es comida para bacterias.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a4a', '#3a1408']} tarjeta={false} s={1} cy={1080}>
      <rect x={40} y={560} width={480} height={1060} rx={40} fill="#e8f6ff" {...P} opacity={0.4} />
      <GotaG x={280} y={1150} s={1.1} ojos="feliz" o={0.4} />
      <rect x={560} y={560} width={480} height={1060} rx={40} fill="#ffe8b0" {...P} />
      <ellipse cx={800} cy={1330} rx={200} ry={56} fill="#f4f6f8" {...P} />
      <GotaG x={800} y={1180} s={0.85 * pop(f, 2)} leche ojos="susto" boca="o" />
      {[[650, 900], [950, 950]].map(([x, y], i) => <Bacteria key={i} x={x} y={y} s={0.7 * pop(f, 10 + i * 4)} c={['#7ed957', '#c8d84a'][i]} ojos="feliz" boca="grande" baila={1} seed={i} gorro />)}
      <Lipido x={650} y={1490} s={1} r={-20} /><Proteina x={900} y={1500} s={0.9} />
    </Info>
  );
};

const P23: React.FC = () => { // Por eso, en la junta con tu jefe,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 58], [0.95, 1.08])}>
        <SalaJuntas baja={0.5}>
          <Persona r={JEFE} x={800} y={1190} s={0.78} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-1, 0.2] }} brazoI={{ e: [-200, 160], m: [-60, 220], mano: 'puño' }} brazoD={{ e: [200, 160], m: [60, 220], mano: 'puño' }} />
          <Persona r={GODIN} x={340} y={1190} s={0.82} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [260, -40], m: [370, -200], mano: 'señala' }} />
          <Mancha x={340} y={1190} s={0.82} v={1} />
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // tu axila también presenta su reporte.
  const f = useCurrentFrame();
  const cara = f >= 70;
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={cara ? 400 : 500} cy={cara ? 1000 : 1230} s={cara ? ip(f, [70, 131], [1.4, 1.55]) : ip(f, [0, 20], [1.6, 2.3])}>
        <SalaJuntas baja={0.5}>
          <Persona r={GODIN} x={340} y={1190} s={0.82} cabeza={{ boca: cara ? 'culpable' : 'o', cejas: 'preocupado', mira: cara ? [0, 0] : [1, 0.4], sudor: 1, rubor: cara ? 1 : 0 }} brazoI={abajoI} brazoD={{ e: [260, -40], m: [370, -200], mano: 'señala' }} />
          <Mancha x={340} y={1190} s={0.82} v={1} />
          {/* glándula presentando su gráfica de olor */}
          {!cara && <g transform={`translate(${340 + 140 * 0.82},${1190 + 70})`}>
            <GlandulaCara x={0} y={0} s={0.32 * pop(f, 4)} c="#ffa860" ojos="feliz" boca="grande" />
            <g transform={`translate(70,-60) scale(${0.5 * pop(f, 12)})`}>
              <rect x={-10} y={-120} width={170} height={130} fill="#fff" {...P} strokeWidth={5} />
              {[0, 1, 2].map((k) => <rect key={k} x={10 + k * 50} y={-10 - (30 + k * 30) * lin(f, [14, 40], [0, 1])} width={34} height={(30 + k * 30) * lin(f, [14, 40], [0, 1])} fill="#b8d040" stroke={INK} strokeWidth={4} />)}
            </g>
          </g>}
          {[0, 1, 2].map((k) => { const t = ((f / 40 + k / 3) % 1); return <Gas key={k} x={480 + k * 50} y={1260 - t * 300} s={0.35 + t * 0.2} o={(1 - t) * 0.9} c="#b8d040" />; })}
          {cara && <Persona r={JEFE} x={800} y={1190} s={0.78} cabeza={{ boca: 'ondulada', cejas: 'enojo', mira: [-1, 0], parpado: 0.5 }} brazoI={{ e: [-200, 0], m: [-110, -170], mano: 'puño' }} brazoD={abajoD} />}
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [53, P2, 'zoom'], [113, P3, 'barrido'], [188, P4, 'destello'], [243, P5, 'iris'], [308, P6, 'barrido'],
  [375, P7, 'zoom'], [413, P8, 'barrido'], [444, P9, 'barrido'], [488, P10, 'iris'], [551, P11, 'empuje'], [580, P12, 'zoom'],
  [627, P13, 'destello'], [694, P14, 'barrido'], [730, P15, 'fundido'], [790, P16, 'zoom'], [850, P17, 'iris'], [909, P18, 'destello'],
  [960, P19, 'zoom'], [982, P20, 'empuje'], [1051, P21, 'barrido'], [1131, P22, 'barrido'], [1215, P23, 'destello'], [1274, P24, 'zoom'],
];
const CLAVES = ['glándula.', 'sudor.', 'glándulas.', 'salada', 'axilas', 'pelos.', 'estrés,', 'espeso:', 'proteínas.', '¡banquete!', 'agrio.', 'agua.', 'bacterias.', 'reporte.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
