/**
 * Piezas de «aire-atrapado» (29-dic-2026, cuarta tanda): CuevaR (corte de la «cuevita flexible», metáfora de la zona íntima: roca de goma con túnel a la izquierda; `aprieta` 0-1, `brilla`; children = lo de adentro),
 * posCueva (ruta del aire: 0 = afuera, 1 = adentro), CuevaP (cueva personaje; `estira` −1..1), SalonYoga, YogaVela (acostada con piernas arriba; `sube` 0-1), YogaPerro (perro boca abajo), Loto (sentada con piernas cruzadas),
 * DosRutas (dos tuberías separadas por un muro: intestino con gases y cuevita con aire), HamacaS (suelo pélvico como hamaca entre los huesos de la cadera; `floja`, `gotea`), TrompetaP (trompeta con cara), Escenario (teatro con reflector),
 * Soplo (ráfaga de aire). Nada explícito. Poner <DefsAi /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd, mix } from './base';
import { Ojitos, Boquita, Ojos, Intestino } from './Cuerpo';
import { CabezaPersona, Persona, Rasgos } from './Reparto';
import { Airito } from './Oido';
import { Gas } from './Utileria';
import type { BocaP } from './Piezas';
import type { CabezaProps } from './Barbudo';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeOpacity={0.28} strokeWidth={w * 0.18} transform={`translate(${-w * 0.14},${-w * 0.18})`} /></g>;

export const DefsAi: React.FC = () => (
  <defs>
    <radialGradient id="ai-ro" cx="55%" cy="50%" r="70%"><stop offset="0" stopColor="#d8a0f4" /><stop offset="0.55" stopColor="#9a5ad0" /><stop offset="1" stopColor="#4a2080" /></radialGradient>
    <radialGradient id="ai-ad" cx="50%" cy="60%" r="65%"><stop offset="0" stopColor="#5a4ab8" /><stop offset="1" stopColor="#1c1040" /></radialGradient>
    <linearGradient id="ai-la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0a0" /><stop offset="0.45" stopColor="#ffc83a" /><stop offset="1" stopColor="#c87a10" /></linearGradient>
    <linearGradient id="ai-mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a7a" /><stop offset="0.5" stopColor="#e2404a" /><stop offset="1" stopColor="#9a1a30" /></linearGradient>
    <linearGradient id="ai-hu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbea" /><stop offset="1" stopColor="#d8c088" /></linearGradient>
    <linearGradient id="ai-ci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ad0ff" /><stop offset="1" stopColor="#e0f6ff" /></linearGradient>
    <filter id="ai-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);

/** Ráfaga: líneas de aire hacia dir (−1 izquierda, 1 derecha) */
export const Soplo: React.FC<Base & { dir?: 1 | -1; c?: string; n?: number }> = ({ dir = -1, c = '#c8f0ff', n = 5, ...b }) => { const f = useCurrentFrame(); return <g transform={T(b)}>{Array.from({ length: n }).map((_, i) => { const p = ((f * 2.4 + i * 9) % 30) / 30, y = (i - (n - 1) / 2) * 52; return <path key={i} d={`M${dir * (40 + p * 260)},${y} q${dir * 60},-34 ${dir * 120},0 q${dir * 40},22 ${dir * 80},0`} fill="none" stroke={c} strokeWidth={17} strokeLinecap="round" opacity={1 - p} />; })}</g>; };

const CX = 640, CY = 1120;
/** Punto de la ruta del aire: t 0 = afuera a la izquierda, 0.55 = boca del túnel interior, 1 = fondo de la cámara */
export const posCueva = (t: number, dy = 0): [number, number] => { const x = -120 + t * 860; return [x, CY + 60 + (t > 0.5 ? dy * (t - 0.5) * 2 : dy * 0.12)]; };
/** Corte de la cuevita (mundo fijo, llena la pantalla). */
export const CuevaR: React.FC<{ aprieta?: number; brilla?: number; ojos?: Ojos; boca?: BocaP; children?: React.ReactNode }> = ({ aprieta: a = 0, brilla = 0, ojos = 'normal', boca = 'sonrisa', children }) => {
  const f = useCurrentFrame(), v = Math.sin(f / 12) * 6, rx = 350 * (1 - 0.42 * a) + v, ry = 270 * (1 - 0.6 * a) + v, t = 86 - a * 20;
  const cam = (k: number) => `M-500,${CY + 60 - t - k} L${CX - rx * 0.86 - k * 0.3},${CY + 60 - t - k} Q${CX - rx * 0.9 - k},${CY - ry - k} ${CX},${CY - ry - k} Q${CX + rx + k},${CY - ry - k} ${CX + rx + k},${CY} Q${CX + rx + k},${CY + ry + k} ${CX},${CY + ry + k} Q${CX - rx * 0.9 - k},${CY + ry + k} ${CX - rx * 0.86 - k * 0.3},${CY + 60 + t + k} L-500,${CY + 60 + t + k} Z`;
  return <g><rect x={-500} y={-400} width={2100} height={2900} fill="url(#ai-ci)" />
    <path d={`M170,-400 Q90,300 160,${CY - 60} L160,${CY + 180} Q90,1700 190,2500 L1700,2500 L1700,-400 Z`} fill="url(#ai-ro)" {...P} strokeWidth={18} />
    {Array.from({ length: 16 }).map((_, i) => { const x = 260 + rnd(i) * 780, y = i < 8 ? 440 + rnd(i + 4) * 230 : 1540 + rnd(i + 4) * 300; return <path key={i} d={`M${x},${y} q30,-26 60,0`} stroke="#4a2080" strokeOpacity={0.55} strokeWidth={13} fill="none" strokeLinecap="round" />; })}
    <path d="M200,420 Q150,700 184,900" stroke="#fff" strokeOpacity={0.45} strokeWidth={26} fill="none" strokeLinecap="round" />
    <clipPath id="ai-cl"><path d={`M165,-400 L1700,-400 L1700,2500 L165,2500 Z`} /></clipPath>
    <g clipPath="url(#ai-cl)">{[96, 62, 30].map((k, i) => <path key={k} d={cam(k)} fill={['#b06ae0', '#d08af4', '#f0b8ff'][i]} {...P} strokeWidth={10} />)}</g>
    <g clipPath="url(#ai-cl)"><path d={cam(0)} fill="url(#ai-ad)" {...P} strokeWidth={14} /></g>
    {[[-0.5, 1, '#7affe0'], [0.45, 1, '#ffb0f0'], [0.1, -1, '#ffe27a']].map(([k, g, c], i) => <path key={i} transform={`translate(${CX + rx * (k as number)},${CY + (g as number) * ry * 0.84}) scale(${1 - a * 0.45},${-(g as number) * (1 - a * 0.45)})`} d="M-44,0 L-26,-0 L-10,74 L12,0 L34,46 L48,0 Z" fill={c as string} {...P} strokeWidth={9} opacity={0.95} />)}
    {brilla > 0 && <ellipse cx={CX} cy={CY} rx={rx * 0.8} ry={ry * 0.8} fill="#8ae0ff" opacity={0.5 * brilla} filter="url(#ai-bl)" />}
    <Ojitos x={640} y={610 + a * 60} sep={92} r={66} tipo={ojos} piel="#9a5ad0" mira={[-0.3, 0.8]} /><Boquita x={640} y={724 + a * 50} tipo={boca} w={54} />
    {children}
  </g>;
};

/** Cueva personaje de goma. estira −1 (aplastada) .. 1 (alta) */
export const CuevaP: React.FC<Base & { estira?: number; ojos?: Ojos; boca?: BocaP; children?: React.ReactNode }> = ({ estira = 0, ojos = 'feliz', boca = 'grande', children, ...b }) => <g transform={T(b)}><ellipse cy={300} rx={430 - estira * 60} ry={46} fill="#000" opacity={0.3} /><g transform={`translate(0,300) scale(${1 - estira * 0.2},${1 + estira * 0.26}) translate(0,-300)`}>
  <path d="M-400,300 Q-430,60 -310,-60 Q-300,-230 -140,-270 Q0,-370 160,-280 Q310,-230 320,-50 Q430,70 400,300 Z" fill="url(#ai-ro)" {...P} strokeWidth={16} />
  <path d="M-180,300 L-180,170 Q-176,50 0,46 Q176,50 180,170 L180,300 Z" fill="url(#ai-ad)" {...P} strokeWidth={14} />{children}
  {[[-300, 60], [280, 30], [-240, 220], [300, 210], [230, -150]].map(([x, y], i) => <path key={i} d={`M${x - 34},${y} q34,-30 68,0`} stroke="#4a2080" strokeOpacity={0.6} strokeWidth={13} fill="none" strokeLinecap="round" />)}
  <path d="M-330,20 Q-306,-150 -180,-214" stroke="#fff" strokeOpacity={0.55} strokeWidth={24} fill="none" strokeLinecap="round" />
  {[-370, -250, 260, 372].map((x, i) => <path key={x} d={`M${x - 26},304 q4,-60 -14,-84 M${x},304 q0,-70 6,-104 M${x + 26},304 q-2,-50 22,-76`} stroke={i % 2 ? '#4acf6a' : '#7ae08a'} strokeWidth={15} fill="none" strokeLinecap="round" />)}
  <Ojitos y={-120} sep={86} r={60} tipo={ojos} piel="#9a5ad0" /><Boquita y={-24} tipo={boca} w={50} /></g></g>;

/** Salón de yoga: ventanal con atardecer, plantas, repisa con tapetes, foquitos y duela */
export const SalonYoga: React.FC<{ piso?: number; children?: React.ReactNode }> = ({ piso = 1440, children }) => { const f = useCurrentFrame(); return <g>
  <rect x={-500} y={-400} width={2100} height={2900} fill="#f0b48a" /><rect x={-500} y={-400} width={2100} height={piso + 400} fill="#e89a7a" opacity={0.5} />
  <rect x={250} y={430} width={580} height={640} rx={290} fill="#8ad8f0" {...P} strokeWidth={16} /><clipPath id="ai-ve"><rect x={258} y={438} width={564} height={624} rx={282} /></clipPath>
  <g clipPath="url(#ai-ve)"><rect x={250} y={430} width={580} height={640} fill="#ffd8a0" /><circle cx={660} cy={760} r={110} fill="#ff8a5a" /><path d="M200,960 Q400,800 560,930 Q720,820 900,960 L900,1100 L200,1100 Z" fill="#7a5ab0" /><path d="M200,1020 Q500,900 900,1030 L900,1100 L200,1100 Z" fill="#4a3a8a" /></g><path d="M540,430 L540,1070 M250,760 L830,760" stroke={INK} strokeWidth={13} />
  <path d="M-100,470 Q200,600 540,480 T1180,470" stroke={INK} strokeWidth={7} fill="none" />{Array.from({ length: 11 }).map((_, i) => { const x = -40 + i * 116, y = 500 + Math.sin(i * 1.25) * 26; return <circle key={i} cx={x} cy={y} r={17} fill={(i + Math.floor(f / 10)) % 2 ? '#fff27a' : '#ffb04a'} {...P} strokeWidth={6} />; })}
  <rect x={870} y={880} width={280} height={26} rx={8} fill="#a8683a" {...P} strokeWidth={9} />{['#6ac0ff', '#ff7ab0', '#8ae06a'].map((c, i) => <g key={c}><circle cx={918 + i * 78} cy={840} r={38} fill={c} {...P} strokeWidth={9} /><path d={`M${918 + i * 78},840 m-18,0 a18,18 0 1 1 18,18`} stroke={INK} strokeWidth={7} fill="none" /></g>)}
  <g transform={`translate(90,${piso - 30})`}>{[-50, -26, 0, 26, 50].map((r, i) => <path key={r} transform={`rotate(${r + Math.sin(f / 22 + i) * 2})`} d="M0,-90 Q-60,-260 0,-430 Q60,-260 0,-90 Z" fill={i % 2 ? '#3fae5a' : '#5ad07a'} {...P} strokeWidth={10} />)}<path d="M-90,-110 L90,-110 L66,50 L-66,50 Z" fill="#fff" {...P} strokeWidth={12} /></g>
  <rect x={-500} y={piso} width={2100} height={1300} fill="#a8683a" {...P} strokeWidth={13} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-500,${piso + 60 + i * 78} L1600,${piso + 60 + i * 78}`} stroke="#6a3a1a" strokeWidth={8} opacity={0.55} />)}{children}</g>; };

const Tapete: React.FC<{ y?: number; c?: string }> = ({ y = 0, c = '#6a5ae0' }) => <g><path d={`M-440,${y} L440,${y} L490,${y + 74} L-490,${y + 74} Z`} fill={c} {...P} strokeWidth={13} /><path d={`M-410,${y + 20} L410,${y + 20}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={9} /></g>;
type YP = Base & { rasgos: Rasgos; cab?: CabezaProps; pant?: string; tapete?: string };
/** Acostada de lado (cabeza a la izquierda); sube 0-1 = piernas hacia arriba. (x,y) = centro del tapete */
export const YogaVela: React.FC<YP & { sube?: number }> = ({ rasgos: q, cab, pant = '#ff5a8a', tapete, sube = 1, ...b }) => { const f = useCurrentFrame(), a = (sube * 92 * Math.PI) / 180, m = Math.sin(f / 7) * 8, hx = 130, hy = -80 - sube * 50, L = 250; const k: [number, number] = [hx + Math.cos(a) * L, hy - Math.sin(a) * L], p2: [number, number] = [k[0] + Math.cos(a) * L + m, k[1] - Math.sin(a) * L];
  const pie = (dx: number, c: string) => <g transform={`translate(${dx},0)`}><Ln d={`M${hx},${hy} L${k[0]},${k[1]} L${p2[0]},${p2[1]}`} w={100} c={c} /><g transform={`translate(${p2[0]},${p2[1]}) rotate(${90 - sube * 92})`}><path d="M-40,-10 Q-46,-84 0,-88 L70,-60 Q86,-20 40,0 Z" fill={q.piel} {...P} strokeWidth={12} /></g></g>;
  return <g transform={T(b)}><Tapete c={tapete} />{pie(44, mix(pant, '#000', 0.25))}<Ln d={`M-170,-86 Q-20,-92 ${hx},${hy}`} w={176} c={q.color} />{pie(0, pant)}<Ln d={`M-130,-60 L30,-20 L170,-24`} w={56} c={q.piel} /><g transform={`translate(-320,-150) rotate(-74) scale(0.86)`}><CabezaPersona r={q} {...cab} /></g></g>; };
/** Perro boca abajo: pies a la derecha, manos a la izquierda, cadera arriba */
export const YogaPerro: React.FC<YP & { salta?: number }> = ({ rasgos: q, cab, pant = '#ff5a8a', tapete, salta = 0, ...b }) => { const f = useCurrentFrame(), m = Math.sin(f / 9) * 8 - salta * 40; return <g transform={T(b)}><Tapete c={tapete} /><Ln d={`M110,${-440 + m} L250,-220 L330,-20`} w={96} c={mix(pant, '#000', 0.25)} /><path d="M296,14 Q300,-40 350,-40 L420,-6 Q430,20 410,24 L300,24 Z" fill={q.piel} {...P} strokeWidth={11} /><Ln d={`M-130,${-270 + m * 0.5} L-300,-10`} w={58} c={q.pielS} /><g transform={`translate(-60,${-160 + m * 0.4}) rotate(-158) scale(0.8)`}><CabezaPersona r={q} {...cab} /></g><Ln d={`M100,${-430 + m} L-120,${-280 + m * 0.5}`} w={170} c={q.color} /><circle cx={110} cy={-430 + m} r={98} fill={pant} {...P} strokeWidth={14} /><Ln d={`M110,${-420 + m} L210,-210 L260,-20`} w={100} c={pant} /><circle cx={110} cy={-420 + m} r={62} fill={pant} /><path d="M226,20 Q230,-40 284,-40 L356,-6 Q366,24 344,28 L230,28 Z" fill={q.piel} {...P} strokeWidth={11} /><Ln d={`M-140,${-250 + m * 0.5} L-360,0`} w={62} c={q.piel} /></g>; };
/** Sentada en flor de loto; (x,y) = piso */
export const Loto: React.FC<YP & Partial<React.ComponentProps<typeof Persona>>> = ({ x, y, s = 1, rasgos: q, cab, pant = '#ff5a8a', tapete, ...p }) => <g transform={`translate(${x},${y}) scale(${s})`}><Tapete c={tapete} /><Persona {...p} r={q} x={0} y={-500} s={1} cabeza={cab} brazoI={p.brazoI ?? { e: [-290, 200], m: [-300, 390], mano: 'ok' }} brazoD={p.brazoD ?? { e: [290, 200], m: [300, 390], mano: 'ok' }} /><Ln d="M-120,-60 Q-420,-60 -330,16 Q-200,50 120,10" w={96} c={mix(pant, '#000', 0.2)} /><Ln d="M120,-60 Q420,-60 330,16 Q200,50 -120,14" w={96} c={pant} /><ellipse cx={-150} cy={22} rx={62} ry={38} fill={q.piel} {...P} strokeWidth={11} /></g>;

/** Dos rutas separadas: izquierda = intestino con gases; derecha = cuevita con aire */
export const DosRutas: React.FC = () => { const f = useCurrentFrame(); const seg = (g: number) => Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${g - 116},${1110 + i * 130} q116,40 232,0`} stroke={INK} strokeOpacity={0.35} strokeWidth={11} fill="none" />); return <g>
  <rect x={-500} y={-400} width={1040} height={2900} fill="#5a7a1a" opacity={0.35} /><rect x={540} y={-400} width={1100} height={2900} fill="#2a8ad0" opacity={0.35} />
  <Ln d="M270,980 L270,2300" w={236} c="#f48aa0" /><Ln d="M810,980 L810,2300" w={236} c="#b06ae0" />{seg(270)}{seg(810)}<path d="M270,980 L270,2300" stroke="#7a2040" strokeWidth={140} /><path d="M810,980 L810,2300" stroke="#2a1450" strokeWidth={140} />
  {[0, 1, 2].map((i) => { const y = 1000 + ((f * 6 + i * 270) % 810); return <g key={i}><Gas x={270} y={y} s={0.62} /><Airito x={810} y={y + 60} s={1.25} seed={i * 2} /></g>; })}
  <g transform="translate(270,790) scale(0.94)"><Intestino ojos="enojo" /></g><CuevaP x={810} y={770} s={0.62} boca="sonrisa" />
  <rect x={498} y={-400} width={84} height={2900} fill="#c86a4a" {...P} strokeWidth={13} />{Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M498,${-400 + i * 84} L582,${-400 + i * 84} M${i % 2 ? 526 : 554},${-400 + i * 84} l0,84`} stroke={INK} strokeWidth={8} opacity={0.7} />)}
</g>; };

/** Suelo pélvico: hamaca de músculo entre los huesos de la cadera, con los órganos encima. floja 0-1 */
export const HamacaS: React.FC<{ floja?: number; ojos?: Ojos; boca?: BocaP; gotea?: boolean; brinco?: number }> = ({ floja = 0, ojos = 'normal', boca = 'sonrisa', gotea = false, brinco = 0 }) => { const f = useCurrentFrame(), b = Math.sin(f / 8) * 8, c = 1290 + floja * 250 + b - brinco * 60, y = (x: number) => 1160 + (c - 1160) * (1 - Math.pow((x - 540) / 380, 2)) * 0.88; const h = (g: number) => <g key={g} transform={`translate(540,0) scale(${g},1)`}><path d="M300,1290 Q250,1140 330,1040 Q300,860 420,720 Q560,640 760,760 L760,1500 Q520,1560 420,1430 Q330,1400 300,1290 Z" fill="url(#ai-hu)" {...P} strokeWidth={16} /><ellipse cx={440} cy={1290} rx={54} ry={74} fill="#8a5a4a" {...P} strokeWidth={11} /><path d="M420,790 Q520,730 640,800" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" /></g>;
  const org = (x: number, r: number, col: string, dy: number, t: Ojos, bo: BocaP) => <g transform={`translate(${x},${y(x) - r - 6 - dy + Math.sin(f / 6 + x) * 6})`}><ellipse rx={r} ry={r * 0.96} fill={col} {...P} strokeWidth={13} /><ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.26} ry={r * 0.14} fill="#fff" opacity={0.7} transform="rotate(-24)" /><Ojitos y={-r * 0.05} sep={r * 0.42} r={r * 0.27} tipo={t} piel={col} /><Boquita y={r * 0.42} tipo={bo} w={r * 0.26} /></g>;
  const to: Ojos = floja > 0.5 ? 'susto' : 'feliz', tb: BocaP = floja > 0.5 ? 'o' : 'sonrisa';
  return <g>{[-1, 1].map(h)}{org(540, 124, '#ff9ab8', brinco * 130 + 6, to, tb)}{org(330, 96, '#ffd84a', brinco * 90, to, tb)}{org(752, 100, '#f0805e', brinco * 110, to, tb)}
    <path d={`M196,1130 Q540,${c * 2 - 1130} 884,1130 L900,1210 Q540,${c * 2 - 930} 180,1210 Z`} fill="url(#ai-mu)" {...P} strokeWidth={16} />{[24, 48].map((d) => <path key={d} d={`M196,${1130 + d} Q540,${c * 2 - 1130 + d * 3} 884,${1130 + d}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={10} fill="none" />)}
    <g transform={`translate(540,${c + 54})`}><Ojitos y={-6} sep={56} r={38} tipo={ojos} piel="#e2404a" /><Boquita y={52} tipo={boca} w={36} /></g>
    {gotea && [0, 1, 2].map((i) => { const p = ((f * 2 + i * 14) % 42) / 42; return <path key={i} transform={`translate(${430 + i * 110},${c + 150 + p * 260}) scale(2)`} opacity={1 - p * 0.7} d="M0,-34 C14,-10 24,4 24,18 A24,24 0 0 1 -24,18 C-24,4 -14,-10 0,-34 Z" fill="#ffd84a" {...P} strokeWidth={5} />; })}</g>; };

/** Trompeta con cara; toca = vibra y saca notas */
export const TrompetaP: React.FC<Base & { toca?: boolean; ojos?: Ojos }> = ({ toca = false, ojos = 'feliz', ...b }) => { const f = useCurrentFrame(), v = toca ? Math.sin(f * 1.6) * 5 : 0; return <g transform={T(b)}><g transform={`translate(${v},${-v})`}>
  <Ln d="M-400,-40 L130,-40" w={50} c="#ffc83a" /><Ln d="M-210,-40 Q-300,120 -160,130 L70,130 Q160,120 120,-30" w={44} c="#ffb02a" /><rect x={-470} y={-76} width={66} height={72} rx={18} fill="url(#ai-la)" {...P} strokeWidth={12} />
  <path d={`M110,-76 Q260,-84 ${390 + v * 3},-270 Q${450 + v * 3},-40 ${390 + v * 3},190 Q260,4 110,-4 Z`} fill="url(#ai-la)" {...P} strokeWidth={15} /><ellipse cx={392 + v * 3} cy={-40} rx={50} ry={230} fill="#7a3a08" {...P} strokeWidth={14} />
  {[-120, -40, 40].map((x, i) => { const d = toca && (Math.floor(f / 5) + i) % 3 === 0 ? 34 : 0; return <g key={x}><rect x={x - 14} y={-190 + d} width={28} height={90} fill="#e8ecf6" {...P} strokeWidth={9} /><ellipse cx={x} cy={-190 + d} rx={36} ry={15} fill="#fff" {...P} strokeWidth={9} /><rect x={x - 30} y={-110} width={60} height={236} rx={16} fill="url(#ai-la)" {...P} strokeWidth={12} /></g>; })}
  <Ojitos x={-40} y={-14} sep={70} r={50} tipo={ojos} piel="#ffc83a" /><Boquita x={-40} y={70} tipo="grande" w={44} /><path d="M160,-66 Q270,-90 350,-200" stroke="#fff" strokeOpacity={0.75} strokeWidth={17} fill="none" strokeLinecap="round" /></g></g>; };

/** Teatro: telón rojo, tarima, focos y reflector */
export const Escenario: React.FC<{ piso?: number; children?: React.ReactNode }> = ({ piso = 1500, children }) => { const f = useCurrentFrame(); return <g><rect x={-500} y={-400} width={2100} height={2900} fill="#3a0a2a" />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-300 + i * 140},-400 Q${-260 + i * 140 + Math.sin(f / 18 + i) * 8},800 ${-300 + i * 140},${piso} L${-160 + i * 140},${piso} L${-160 + i * 140},-400 Z`} fill={i % 2 ? '#c01e3a' : '#e8344a'} {...P} strokeWidth={7} />)}
  <path d={`M460,-400 L620,-400 L1000,${piso + 90} L80,${piso + 90} Z`} fill="#fff6c0" opacity={0.28 + 0.05 * Math.sin(f / 5)} />
  <rect x={-500} y={piso} width={2100} height={1300} fill="#a8623a" {...P} strokeWidth={15} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-200 + i * 135},${piso} L${-420 + i * 176},2400`} stroke="#5a2e14" strokeWidth={8} opacity={0.6} />)}<ellipse cx={540} cy={piso + 90} rx={470} ry={80} fill="#fff6c0" opacity={0.4} />
  {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${60 + i * 137},${piso + 215})`}><circle r={52} fill="#ffe27a" opacity={(i + Math.floor(f / 6)) % 2 ? 0.45 : 0.1} /><circle r={26} fill={(i + Math.floor(f / 6)) % 2 ? '#fff27a' : '#ffb04a'} {...P} strokeWidth={8} /></g>)}{children}</g>; };
