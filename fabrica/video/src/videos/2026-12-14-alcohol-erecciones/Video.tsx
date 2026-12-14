/**
 * Unas copas de más pueden apagar tu erección esa misma noche (2026-12-14, tarea diaria) — 45,2 s + remate
 * Receta «ilustrativa»: 25 planos de 1-3 s, cada trozo de frase ilustrado, escenarios propios (posada de la oficina,
 * consultorio, teatro, recámara, cantina) e infografías a color (copa, freno del cerebro, nervio y vaso en corte,
 * silueta con vasos que se abren, manómetro, calendario). Estilo v6: <Realce> + <Caricatura>.
 * Protagonista: El Godín (con Vale y la Dra. Lupe; Shakespeare de cameo). Metáfora segura: la flor que se marchita.
 * Fuentes: Cleveland Clinic (parasimpático, dilatación y baja de presión), Drinkaware; Macbeth II.3.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Corazones, BurbujaSueno } from '../../lib/Utileria';
import { Consultorio, Posada, OllaPonche, Pinata, LucesNavidad, Sala, Sillon } from '../../lib/Invierno';
import { Recamara } from '../../lib/Escenarios';
import { Ojitos, Boquita, Cerebro, Mensajero } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1410;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora, VALE = REPARTO.deportista;
const GODIN_VIEJO: Rasgos = { ...GODIN, pelo: '#c8c8d0', peloBrillo: '#e8e8f0', arrugas: true, lentes: true };
const SHAKES: Rasgos = { ...REPARTO.abuelo, nombre: 'Shakespeare', peinado: 'calvo', pelo: '#6a4a30', peloBrillo: '#8a6a50', bigote: '#6a4a30', lentes: false, arrugas: false,
  ropa: 'camisa', color: '#4a3a6a', colorS: '#36284e', color2: '#c8a040', extras: [] };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const brindis: Br = { e: [240, 60], m: [190, -120], mano: 'puño' };

// ======================= utilería =======================
/** Jarrito de barro con ponche (lo que se toma en la posada) */
const Jarrito: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; ojos?: 'normal' | 'feliz' | 'sueño' | 'enojo' | 'susto' }> = ({ x, y, s = 1, r = 0, cara = false, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1].map((k) => <path key={k} d={`M${-14 + k * 28},-70 q-10,-18 0,-36 q10,-18 0,-36`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} transform={`translate(${Math.sin(f / 8 + k) * 5},0)`} />)}
      <path d="M58,-30 q46,4 36,40 q-8,26 -42,20" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
      <path d="M58,-30 q46,4 36,40 q-8,26 -42,20" fill="none" stroke="#c8643a" strokeWidth={8} strokeLinecap="round" />
      <path d="M-62,-56 L62,-56 Q70,40 40,64 L-40,64 Q-70,40 -62,-56 Z" fill="#c8643a" {...P} />
      <ellipse cx={0} cy={-56} rx={62} ry={14} fill="#e8a040" {...P} strokeWidth={4} />
      <path d="M-56,-20 Q0,-6 56,-20" fill="none" stroke="#f4ecd8" strokeWidth={6} />
      <path d="M-40,20 l12,10 l12,-10 l12,10 l12,-10 l12,10 l12,-10" fill="none" stroke="#f4ecd8" strokeWidth={5} />
      <ellipse cx={-34} cy={-24} rx={8} ry={20} fill="#fff" opacity={0.35} />
      {cara && <><Ojitos x={0} y={10} sep={22} r={14} tipo={ojos} piel="#c8643a" /><Boquita x={0} y={40} tipo={ojos === 'sueño' ? 'plana' : 'sonrisa'} w={14} /></>}
    </g>
  );
};

/** Copa caricatura (el alcohol) */
const Copa: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'normal' | 'feliz' | 'sueño' | 'enojo' | 'susto'; boca?: 'sonrisa' | 'o' | 'plana' | 'grande' | 'triste'; c?: string }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', c = '#e8603a' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6) * 6}) rotate(${r + Math.sin(f / 9) * 4}) scale(${s})`}>
      <path d="M-14,40 L-14,150 L-70,170 L70,170 L14,150 L14,40" fill="#e8f4ff" {...P} />
      <path d="M-110,-120 Q-120,40 0,50 Q120,40 110,-120 Z" fill="#e8f4ff" {...P} />
      <path d="M-104,-60 Q-104,40 0,44 Q104,40 104,-60 Q0,-40 -104,-60 Z" fill={c} />
      <path d="M-104,-60 Q0,-40 104,-60" fill="none" stroke={INK} strokeWidth={4} />
      <ellipse cx={-70} cy={-70} rx={12} ry={34} fill="#fff" opacity={0.6} />
      <Ojitos x={0} y={-6} sep={30} r={18} tipo={ojos} piel={c} />
      <Boquita x={0} y={28} tipo={boca} w={16} />
    </g>
  );
};

/** Botella del «piquete» */
const Botella: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-20} y={-200} width={40} height={70} rx={8} fill="#5a3a1a" {...P} />
    <rect x={-24} y={-216} width={48} height={22} rx={6} fill="#c8a040" {...P} strokeWidth={4} />
    <path d="M-20,-130 Q-60,-110 -60,-60 L-60,90 Q-60,110 -40,110 L40,110 Q60,110 60,90 L60,-60 Q60,-110 20,-130 Z" fill="#8a4a1a" {...P} />
    <rect x={-46} y={-30} width={92} height={80} rx={8} fill="#f4ecd8" {...P} strokeWidth={4} />
    <path d="M-24,0 h48 M-30,20 h60" stroke="#c8643a" strokeWidth={6} />
    <ellipse cx={-36} cy={-60} rx={8} ry={30} fill="#fff" opacity={0.35} />
  </g>
);

/** Tamal en su hoja */
const Tamal: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1, 2].map((k) => <path key={k} d={`M${-30 + k * 30},-70 q-12,-20 0,-40 q12,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} transform={`translate(${Math.sin(f / 7 + k) * 6},${-(f % 30) * 0.4})`} />)}
      <path d="M-110,40 Q-60,-70 0,-80 Q60,-70 110,40 Q0,80 -110,40 Z" fill="#e8d088" {...P} />
      <path d="M-70,20 Q-30,-50 0,-56 Q30,-50 70,20 Q0,44 -70,20 Z" fill="#ffe8a0" stroke={INK} strokeWidth={4} />
      <path d="M-40,10 Q0,-20 40,10" fill="none" stroke="#e8603a" strokeWidth={10} strokeLinecap="round" />
      <path d="M-90,40 L-20,-60 M90,40 L20,-60" stroke="#c8b060" strokeWidth={4} />
    </g>
  );
};

/** Flor en su florero (m 0 → erguida, 1 → marchita): la metáfora segura del video */
const Flor: React.FC<{ x: number; y: number; s?: number; m?: number }> = ({ x, y, s = 1, m = 0 }) => {
  const curva = m * 120;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M0,-60 Q${curva * 0.3},-140 ${curva},${-200 + m * 90}`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d={`M0,-60 Q${curva * 0.3},-140 ${curva},${-200 + m * 90}`} fill="none" stroke="#5fae3a" strokeWidth={8} strokeLinecap="round" />
      <path d={`M${curva * 0.15},-110 q-40,-10 -50,-40 q36,0 50,30`} fill="#5fae3a" stroke={INK} strokeWidth={4} />
      <g transform={`translate(${curva},${-200 + m * 90}) rotate(${m * 110})`}>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-30} rx={20} ry={32} fill={m > 0.5 ? '#c86a7a' : '#ff5a7a'} {...P} strokeWidth={4} transform={`rotate(${a})`} />)}
        <circle r={18} fill="#ffd23f" {...P} strokeWidth={4} />
      </g>
      <path d="M-50,-70 L50,-70 L40,40 Q0,56 -40,40 Z" fill="#3fb8a8" {...P} />
      <ellipse cx={-20} cy={-40} rx={10} ry={22} fill="#fff" opacity={0.4} />
    </g>
  );
};

/** Vaso sanguíneo en corte: abre 0..1 (relajado/abierto), sangre 0..1 */
const VasoCorte: React.FC<{ x: number; y: number; s?: number; abre?: number; sangre?: number; placa?: number }> = ({ x, y, s = 1, abre = 0, sangre = 0, placa = 0 }) => {
  const f = useCurrentFrame();
  const R = 170, luz = 50 + abre * 80;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={R} fill="#e88a8a" {...P} />
      {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; const rr = (R + luz) / 2; return <ellipse key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} rx={(R - luz) / 2 - 6} ry={10} fill="#d06a72" transform={`rotate(${(a * 180) / Math.PI + 90},${Math.cos(a) * rr},${Math.sin(a) * rr})`} />; })}
      <circle r={luz} fill="#5a1220" stroke={INK} strokeWidth={5} />
      {placa > 0 && <path d={`M${-luz},0 A${luz},${luz} 0 0 1 ${luz},0 Q0,${-luz * 0.2 + 40 * placa} ${-luz},0 Z`} fill="#ffd86a" stroke={INK} strokeWidth={4} transform="rotate(180)" />}
      {Array.from({ length: Math.round(sangre * 9) }).map((_, i) => {
        const a = i * 2.4 + f / 20, rr = (luz - 28) * (0.3 + 0.7 * rnd(i));
        return <g key={i} transform={`translate(${Math.cos(a) * rr},${Math.sin(a) * rr})`}><ellipse rx={20} ry={16} fill="#e8453a" stroke={INK} strokeWidth={3} /><ellipse rx={8} ry={6} fill="#b8302a" /></g>;
      })}
      <path d={`M${-R + 30},-60 A${R - 20},${R - 20} 0 0 1 -60,${-R + 30}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

/** Silueta del cuerpo con vasos (abre 0..1 los ensancha; flujo mueve glóbulos hacia la piel) */
const SiluetaVasos: React.FC<{ x: number; y: number; s?: number; abre?: number; flujo?: number; rubor?: number }> = ({ x, y, s = 1, abre = 0, flujo = 0, rubor = 0 }) => {
  const f = useCurrentFrame();
  const rutas = ['M0,-160 L0,-470', 'M0,-160 Q-120,-300 -250,40', 'M0,-160 Q120,-300 250,40', 'M0,-160 L-80,500', 'M0,-160 L80,500', 'M0,-160 Q-90,-60 -110,160', 'M0,-160 Q90,-60 110,160'];
  const pts: [number, number][][] = [[[0, -160], [0, -470]], [[0, -160], [-250, 40]], [[0, -160], [250, 40]], [[0, -160], [-80, 500]], [[0, -160], [80, 500]], [[0, -160], [-110, 160]], [[0, -160], [110, 160]]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-560} r={110} fill="#bfe3f5" {...P} />
      <path d="M-170,-430 Q-200,-200 -160,120 L-120,520 L-30,520 L0,200 L30,520 L120,520 L160,120 Q200,-200 170,-430 Q0,-480 -170,-430 Z" fill="#bfe3f5" {...P} />
      <path d="M-170,-420 L-280,40 M170,-420 L280,40" stroke={INK} strokeWidth={70} strokeLinecap="round" />
      <path d="M-170,-420 L-280,40 M170,-420 L280,40" stroke="#bfe3f5" strokeWidth={56} strokeLinecap="round" />
      {rubor > 0 && [-1, 1].map((k) => <ellipse key={k} cx={k * 55} cy={-540} rx={34} ry={22} fill="#ff5a6a" opacity={0.7 * rubor} />)}
      {rutas.map((d, i) => <path key={i} d={d} fill="none" stroke="#e8453a" strokeWidth={8 + abre * 14} strokeLinecap="round" opacity={0.85} />)}
      {flujo > 0 && pts.map(([[x0, y0], [x1, y1]], i) => [0, 1, 2].map((k) => {
        const p = ((f / 30 + k / 3 + i * 0.13) % 1);
        return <circle key={i + '-' + k} cx={x0 + (x1 - x0) * p} cy={y0 + (y1 - y0) * p} r={12} fill="#ff3a3a" stroke={INK} strokeWidth={3} opacity={flujo} />;
      }))}
      <path d="M-20,-190 q20,-30 40,0 q-20,30 -40,0 Z" fill="#ff3a4a" stroke={INK} strokeWidth={4} transform={`scale(${1 + Math.sin(f / 4) * 0.08})`} />
    </g>
  );
};

/** Manómetro */
const Presion: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={80} width={28} height={70} fill="#8a8aa0" {...P} strokeWidth={5} />
    <circle r={100} fill="#f4f6f8" {...P} />
    <path d="M-68,44 A82,82 0 1 1 68,44" fill="none" stroke="#c8ccd8" strokeWidth={16} />
    <path d="M-68,44 A82,82 0 0 1 -80,-14" fill="none" stroke="#3f7fe0" strokeWidth={16} />
    <path d="M68,44 A82,82 0 0 0 80,-14" fill="none" stroke="#ff3a4a" strokeWidth={16} />
    <g transform={`rotate(${-120 + v * 240})`}><path d="M-7,0 L0,-74 L7,0 Z" fill={INK} /></g>
    <circle r={12} fill={INK} />
    <ellipse cx={-40} cy={-50} rx={24} ry={10} fill="#fff" opacity={0.8} transform="rotate(-30,-40,-50)" />
  </g>
);

/** Termómetro de las ganas (con corazón) */
const Termo: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-40} y={-320} width={80} height={360} rx={40} fill="#f4f6f8" {...P} />
    <rect x={-20} y={20 - 320 * v} width={40} height={320 * v} rx={20} fill="#ff4a6a" />
    <circle cx={0} cy={60} r={64} fill="#ff4a6a" {...P} />
    <path d="M-20,50 q-10,-30 20,-20 q30,-10 20,20 q-10,24 -20,32 q-10,-8 -20,-32 Z" fill="#fff" />
    {[0, 1, 2, 3].map((k) => <line key={k} x1={40} x2={64} y1={-260 + k * 70} y2={-260 + k * 70} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    <ellipse cx={-18} cy={-240} rx={8} ry={40} fill="#fff" opacity={0.7} />
  </g>
);

/** Pila de energía */
const Pila: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-170} width={160} height={340} rx={24} fill="#2a2a38" {...P} />
    <rect x={-30} y={-196} width={60} height={30} rx={8} fill="#2a2a38" {...P} strokeWidth={5} />
    <rect x={-60} y={150 - 300 * v} width={120} height={300 * v} rx={12} fill={v < 0.3 ? '#ff3a4a' : '#7ed957'} />
  </g>
);

/** Freno de mano del cerebro (suelta 0..1) */
const Freno: React.FC<{ x: number; y: number; s?: number; suelta: number }> = ({ x, y, s = 1, suelta }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={0} width={140} height={60} rx={14} fill="#4a4a5a" {...P} />
    <g transform={`rotate(${-40 + suelta * 70},0,20)`}>
      <rect x={-18} y={-200} width={36} height={230} rx={14} fill="#8a8aa0" {...P} />
      <rect x={-28} y={-240} width={56} height={80} rx={20} fill="#e8303a" {...P} />
    </g>
  </g>
);

/** Nervio: cable amarillo con mensajero (pos 0..1 a lo largo, dormido) */
const Nervio: React.FC<{ d: string; pts: [number, number][]; pos: number; dormido?: boolean; o?: number }> = ({ d, pts, pos, dormido = false, o = 1 }) => {
  const [a, b] = pts;
  const x = a[0] + (b[0] - a[0]) * pos, y = a[1] + (b[1] - a[1]) * pos;
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#ffd23f" strokeWidth={24} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#fff6a0" strokeWidth={6} strokeLinecap="round" strokeDasharray="20 30" />
      <g transform={`translate(${x},${y - 60}) scale(0.9)`} opacity={o}>
        {dormido ? <g transform="rotate(80)"><Mensajero color="#7ed957" paso={0} /></g> : <Mensajero color="#7ed957" />}
      </g>
      {dormido && <Zzz x={x + 40} y={y - 140} />}
    </g>
  );
};

/** Gorguera de Shakespeare */
const Gorguera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 120} cy={Math.sin(a) * 30} rx={36} ry={22} fill="#fffaf0" stroke={INK} strokeWidth={4} />; })}
  </g>
);

/** Teatro isabelino: telón rojo, tablado y reflector */
const Teatro: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#2a1424" />
      <path d={`M${540 - 260},420 L${540 + 260},420 L${540 + 520},1500 L${540 - 520},1500 Z`} fill="#fff6c0" opacity={0.12 + 0.03 * Math.sin(f / 6)} />
      <rect x={-400} y={1440} width={1880} height={900} fill="#8a5a30" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-400 + i * 140} y1={1440} x2={-400 + i * 140} y2={2300} stroke="#6a4020" strokeWidth={5} />)}
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <path d={sg < 0 ? 'M-400,300 L200,300 Q120,900 160,1460 L-400,1460 Z' : 'M1480,300 L880,300 Q960,900 920,1460 L1480,1460 Z'} fill="#b8202a" {...P} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={sg < 0 ? `M${-300 + k * 120},320 Q${-280 + k * 120},900 ${-300 + k * 125},1440` : `M${1380 - k * 120},320 Q${1360 - k * 120},900 ${1380 - k * 125},1440`} fill="none" stroke="#8a1018" strokeWidth={10} />)}
        </g>
      ))}
      <path d="M-400,300 L1480,300 L1480,420 Q540,500 -400,420 Z" fill="#d03038" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-300 + i * 200} cy={410} r={14} fill="#ffd23f" stroke={INK} strokeWidth={3} />)}
      {children}
    </g>
  );
};

/** Calendario de un mes con un solo día marcado (una copa) */
const Mes: React.FC<{ x: number; y: number; s?: number; marca?: number; muchos?: number }> = ({ x, y, s = 1, marca = 0, muchos = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-300} width={600} height={560} rx={24} fill="#f4f1ea" {...P} />
    <rect x={-300} y={-300} width={600} height={110} rx={24} fill="#3f7fe0" {...P} />
    {Array.from({ length: 28 }).map((_, i) => {
      const cx = -255 + (i % 7) * 85, cy = -150 + Math.floor(i / 7) * 95;
      const lleno = (i === 17 && marca > 0) || rnd(i + 3) < muchos;
      return (
        <g key={i}>
          <rect x={cx - 34} y={cy - 4} width={68} height={80} rx={8} fill={lleno ? '#ffe0d0' : '#fff'} stroke="#d0c4b4" strokeWidth={3} />
          {lleno && <g transform={`translate(${cx},${cy + 36}) scale(0.2)`}><Copa x={0} y={0} /></g>}
        </g>
      );
    })}
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Unas copas de más pueden…
  const f = useCurrentFrame();
  const z = ip(f, [22, 36], [1.15, 2.6]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [22, 36], [1100, 1300])} s={z}>
        <Posada>
          <LucesNavidad x0={-100} y0={860} x1={1180} y1={860} />
          <rect x={620} y={1340} width={480} height={40} rx={10} fill="#8a5a30" {...P} />
          <OllaPonche x={900} y={1330} s={0.8} />
          <Flor x={700} y={1330} s={0.7} m={0} />
          <Persona r={GODIN} x={420} y={1180} s={0.88} cabeza={{ boca: 'grande', cejas: 'arriba', rubor: 0.6, mira: [0.6, -0.2] }} brazoI={{ e: [-240, 120], m: [-200, -40], mano: 'puño' }} brazoD={brindis} />
          <Jarrito x={420 + 0.88 * 190} y={1180 - 0.88 * 150} s={0.7} r={Math.sin(f / 5) * 8} />
          <Jarrito x={420 - 0.88 * 200} y={1180 - 0.88 * 60} s={0.6} r={-10} />
        </Posada>
      </Cam>
      {f > 4 && <Cifra x={760} y={640} texto="×3" s={0.5 * pop(f, 4)} />}
    </Stage>
  );
};

const P2: React.FC = () => { // …apagar tu erección
  const f = useCurrentFrame();
  const m = ip(f, [6, 28], [0, 1]);
  const [sx, sy] = shake(f, f < 10 ? 10 : 0);
  return (
    <Info c={['#e85a6a', '#3a0a18']} tarjeta={false} cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 32], [1.4, 1.05])}>
      <VasoCorte x={330} y={1050} s={1.05} abre={1 - m} sangre={1 - m} />
      <Flor x={780} y={1250} s={1.5} m={m} />
      <Impacto x={540} y={1080} t={f / 14} r={300} c="#fff" />
      <Callout s={1.4} x={330} y={900} tx={300} ty={640} t="Vaso" o={pop(f, 8)} />
    </Info>
  );
};

const P3: React.FC = () => { // esa misma noche.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 52], [1.05, 1.15])}>
        <Recamara hora={2} tono={0.3}>
          <Flor x={880} y={1180} s={0.7} m={1} />
          <Persona r={GODIN} x={470} y={1180} s={0.85} cabeza={{ boca: 'triste', cejas: 'preocupado', rubor: 0.5, mira: [1, 0.3], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [220, 100], m: [300, 20], mano: 'abierta' }} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Lo curioso es que el alcohol
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 44], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={360} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, -0.3] }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [300, -120], mano: 'abierta' }} />
          <Copa x={360 + 0.85 * 300 + 60} y={1260 - 0.85 * 120 - 150} s={1.1 * pop(f, 4)} ojos="feliz" boca="grande" />
          <Impacto x={680} y={1010} t={(f - 4) / 14} r={200} c="#ffd23f" />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // primero te sube las ganas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 51], [1.1, 1.2])}>
        <Posada>
          <Persona r={GODIN} x={430} y={1220} s={0.85} inclina={Math.sin(f / 5) * 5} cabeza={{ boca: 'sonrisa', cejas: 'picaro', rubor: 0.8, ojoGuino: f % 40 > 30 }}
            brazoI={{ e: [-240, 60], m: [-260, -140], mano: 'abierta' }} brazoD={brindis} />
          <Jarrito x={430 + 0.85 * 190} y={1220 - 0.85 * 150} s={0.65} />
          <Termo x={860} y={1100} v={ip(f, [4, 40], [0.15, 0.95])} s={1.05} />
          <Corazones x={430} y={900} n={6} o={pop(f, 6)} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y luego te deja sin fuerza.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 57], [1.05, 1.15])}>
        <Sala>
          <Sillon x={480} y={1220} w={760} />
          <Persona r={GODIN} x={430} y={1150} s={0.8} inclina={-14} cabeza={{ boca: 'triste', cejas: 'cansado', parpado: 0.5, rubor: 0.7 }} brazoI={abajoI} brazoD={abajoD} />
          <Pila x={860} y={880} v={ip(f, [4, 40], [0.9, 0.1])} s={0.9} />
          <Flor x={860} y={1320} s={0.7} m={ip(f, [8, 40], [0, 1])} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Ya lo decía Shakespeare:
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 44], [1150, 1080])} s={ip(f, [0, 44], [1.3, 1.15])}>
        <Teatro>
          <Persona r={SHAKES} x={540} y={1180} s={0.9} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4] }}
            brazoI={{ e: [-240, 40], m: [-300, -160], mano: 'abierta' }} brazoD={{ e: [230, 120], m: [170, 60], mano: 'puño' }} />
          <Gorguera x={540} y={1180 + 0.9 * 50} s={0.9} />
          {/* pluma */}
          <g transform={`translate(${540 + 0.9 * 190},${1180 + 0.9 * 70}) rotate(35)`}><path d="M0,0 Q40,-120 10,-230 Q-30,-120 0,0 Z" fill="#fffaf0" {...P} strokeWidth={4} /><line x1={0} y1={0} x2={8} y2={-200} stroke={INK} strokeWidth={4} /></g>
        </Teatro>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // provoca el deseo,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 34], [1.2, 1.3])}>
        <Teatro>
          <Persona r={SHAKES} x={540} y={1180} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', rubor: 0.6 }}
            brazoI={abajoI} brazoD={{ e: [240, 40], m: [200, -160], mano: 'puño' }} />
          <Gorguera x={540} y={1180 + 0.9 * 50} s={0.9} />
          <Copa x={540 + 0.9 * 200} y={1180 - 0.9 * 160 - 110} s={0.55} />
          <Corazones x={540} y={880} n={7} o={pop(f, 2)} />
          <Termo x={880} y={1060} v={ip(f, [0, 28], [0.3, 1])} s={0.8} />
        </Teatro>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // pero impide la ejecución.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 58], [1.15, 1.25])}>
        <Teatro>
          <Persona r={SHAKES} x={460} y={1180} s={0.9} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, 0.4], sudor: 1 }}
            brazoI={{ e: [-240, 40], m: [-300, -60], mano: 'abierta' }} brazoD={{ e: [240, 60], m: [330, 20], mano: 'abierta' }} />
          <Gorguera x={460} y={1180 + 0.9 * 50} s={0.9} />
          <Flor x={820} y={1200} s={0.9} m={ip(f, [6, 34], [0, 1])} />
          {f > 34 && <Tache x={820} y={880} s={1.2 * pop(f, 34)} />}
        </Teatro>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Primero, el alcohol suelta los frenos de tu cerebro:
  const f = useCurrentFrame();
  const suelta = ip(f, [40, 62], [0, 1]);
  const [sx, sy] = shake(f, f > 60 && f < 70 ? 8 : 0);
  return (
    <Info c={['#f0a040', '#5a2a08']} cx={540 + sx} cy={1080 + sy}>
      <Paso x={170} y={600} n={1} s={pop(f, 0)} />
      <g transform={`translate(470,1000) scale(${1.25 * pop(f, 2)})`}><Cerebro ojos={suelta > 0.5 ? 'feliz' : 'normal'} boca={suelta > 0.5 ? 'grande' : 'plana'} /></g>
      <Freno x={800} y={1220} s={1.1} suelta={suelta} />
      <Copa x={800} y={760} s={0.55 * pop(f, 14)} r={-20} />
      <path d="M760,860 Q720,960 780,1020" fill="none" stroke={INK} strokeWidth={8} strokeDasharray="14 10" opacity={pop(f, 20)} />
      <Callout s={1.4} x={470} y={900} tx={350} ty={1480} t="Cerebro" o={pop(f, 10)} />
      <Callout s={1.4} x={800} y={1040} tx={830} ty={1500} t="Freno" o={pop(f, 24)} />
    </Info>
  );
};

const P11: React.FC = () => { // te sientes valiente e irresistible.
  const f = useCurrentFrame();
  const b = Math.sin(f / 4);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 83], [1.05, 1.2])}>
        <Posada>
          <Pinata x={820} y={480} s={0.7} cuerda={120} />
          <Persona r={VALE} x={820} y={1240} s={0.78} cabeza={{ boca: 'plana', cejas: 'cansado', mira: [-1, 0], parpado: 0.4 }} brazoI={{ e: [-200, 180], m: [-60, 220], mano: 'abierta' }} brazoD={{ e: [200, 180], m: [60, 240], mano: 'abierta' }} />
          <Persona r={GODIN} x={380} y={1200} s={0.88} inclina={b * 10} cabeza={{ boca: 'dientes', cejas: 'picaro', rubor: 0.9, ojoGuino: true }}
            brazoI={{ e: [-260, 40 + b * 30], m: [-300, -160 - b * 30], mano: 'abierta' }} brazoD={{ e: [260, 40 - b * 30], m: [300, -160 + b * 30], mano: 'abierta' }} />
          {/* lentes oscuros de galán */}
          <g transform={`translate(380,${1200 - 0.88 * 200}) rotate(${b * 10},0,${0.88 * 160})`}>
            <rect x={-118} y={-30} width={100} height={56} rx={20} fill={INK} /><rect x={18} y={-30} width={100} height={56} rx={20} fill={INK} /><rect x={-20} y={-14} width={40} height={10} fill={INK} />
            <rect x={-100} y={-20} width={30} height={10} rx={5} fill="#fff" opacity={0.5} />
          </g>
          {[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${200 + k * 120},${820 + (k % 2) * 80}) scale(${0.5 + 0.5 * Math.abs(Math.sin(f / 6 + k))})`} d="M0,-40 L10,-10 L40,0 L10,10 L0,40 L-10,10 L-40,0 L-10,-10 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />)}
        </Posada>
      </Cam>
    </Stage>
  );
};

const NERVIO_D = 'M300,820 Q340,1050 560,1150 Q700,1210 720,1300';
const NERVIO_P: [number, number][] = [[300, 860], [700, 1260]];

const P12: React.FC = () => { // Segundo, adormece los nervios
  const f = useCurrentFrame();
  return (
    <Info c={['#5a8ad8', '#0e1a3a']}>
      <Paso x={170} y={600} n={2} s={pop(f, 0)} />
      <g transform="translate(300,720) scale(0.6)"><Cerebro ojos="sueño" boca="plana" /></g>
      <Nervio d={NERVIO_D} pts={NERVIO_P} pos={0.45} dormido={f > 20} />
      <Copa x={780} y={800} s={0.6 * pop(f, 6)} r={-50} ojos="sueño" />
      {[0, 1, 2].map((k) => { const p = ((f / 20 + k / 3) % 1); return <circle key={k} cx={700 - p * 160} cy={860 + p * 200} r={12} fill="#e8603a" stroke={INK} strokeWidth={3} opacity={(1 - p) * pop(f, 6)} />; })}
      <Callout s={1.4} x={480} y={1110} tx={520} ty={1520} t="Nervio" o={pop(f, 14)} />
    </Info>
  );
};

const P13: React.FC = () => { // que dan la orden de relajar y llenar los vasos.
  const f = useCurrentFrame();
  const pos = lin(f, [0, 50], [0, 1]);
  const ll = ip(f, [50, 80], [0, 1]);
  return (
    <Info c={['#5a8ad8', '#0e1a3a']}>
      <Paso x={170} y={600} n={2} s={1} />
      <g transform="translate(300,720) scale(0.6)"><Cerebro ojos="feliz" boca="sonrisa" /></g>
      <Nervio d={NERVIO_D} pts={NERVIO_P} pos={pos} />
      <VasoCorte x={780} y={1350} s={0.9} abre={ll} sangre={ll} />
      {ll > 0.9 && <Palomita x={940} y={1180} s={0.9} />}
      <Callout s={1.4} x={780} y={1200} tx={840} ty={900} t="Vaso" o={pop(f, 30)} />
    </Info>
  );
};

const P14: React.FC = () => { // Sin orden, no llega la sangre.
  const f = useCurrentFrame();
  return (
    <Info c={['#5a8ad8', '#0e1a3a']}>
      <g transform="translate(300,720) scale(0.6)"><Cerebro ojos="sueño" boca="o" /></g>
      <Nervio d={NERVIO_D} pts={NERVIO_P} pos={0.45} dormido />
      <VasoCorte x={780} y={1350} s={0.9} abre={0} sangre={0} />
      <Flor x={330} y={1520} s={0.8} m={1} />
      {f > 16 && <Tache x={940} y={1180} s={pop(f, 16)} />}
    </Info>
  );
};

const P15: React.FC = () => { // Tercero, abre todos tus vasos
  const f = useCurrentFrame();
  return (
    <Info c={['#e0505a', '#3a0812']}>
      <Paso x={170} y={600} n={3} s={pop(f, 0)} />
      <SiluetaVasos x={540} y={1150} s={0.85} abre={ip(f, [20, 60], [0, 1])} flujo={1} />
      <Copa x={850} y={720} s={0.45 * pop(f, 6)} />
      {[[300, 900], [780, 900], [340, 1400], [740, 1400]].map(([x, y], i) => <g key={i} opacity={ip(f, [20 + i * 6, 34 + i * 6], [0, 1])}>
        <path d={`M${x},${y} l${x < 540 ? -50 : 50},0 M${x},${y} l${x < 540 ? 50 : -50},0`} stroke="#ff7a3c" strokeWidth={10} strokeLinecap="round" />
        <path d={`M${x - 66},${y} l20,-16 M${x - 66},${y} l20,16 M${x + 66},${y} l-20,-16 M${x + 66},${y} l-20,16`} stroke="#ff7a3c" strokeWidth={10} strokeLinecap="round" />
      </g>)}
    </Info>
  );
};

const P16: React.FC = () => { // y baja tu presión:
  const f = useCurrentFrame();
  return (
    <Info c={['#e0505a', '#3a0812']}>
      <Paso x={170} y={600} n={3} s={1} />
      <Presion x={400} y={1050} v={ip(f, [2, 36], [0.6, 0.12])} s={1.6 * pop(f, 0)} />
      <path d={`M780,${880} l0,${ip(f, [4, 30], [0, 260])}`} stroke="#3f7fe0" strokeWidth={22} strokeLinecap="round" />
      <path d={`M740,${1100 + ip(f, [4, 30], [0, 40])} l40,40 l40,-40`} fill="none" stroke="#3f7fe0" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={ip(f, [10, 20], [0, 1])} />
      <Callout s={1.4} x={400} y={1050} tx={440} ty={1520} t="Presión" o={pop(f, 8)} />
    </Info>
  );
};

const P17: React.FC = () => { // la sangre se reparte por todo el cuerpo,
  const f = useCurrentFrame();
  return (
    <Info c={['#e0505a', '#3a0812']} s={ip(f, [0, 73], [1.0, 1.08])}>
      <SiluetaVasos x={540} y={1150} s={0.85} abre={1} flujo={1} rubor={ip(f, [10, 40], [0, 1])} />
      <Callout s={1.4} x={540 - 47} y={1150 - 0.85 * 540} tx={250} ty={640} t="Cara roja" o={pop(f, 20)} />
      <Callout s={1.4} x={540 + 0.85 * 250} y={1150 + 0.85 * 40} tx={860} ty={900} t="Brazos" o={pop(f, 32)} />
    </Info>
  );
};

const P18: React.FC = () => { // menos donde la necesitas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 53], [1060, 1120])} s={ip(f, [0, 53], [1.1, 1.3])}>
        <Recamara hora={2} tono={0.3}>
          <Persona r={GODIN} x={420} y={1180} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', rubor: 0.8, mira: [1, 0.4], sudor: 1 }} brazoI={{ e: [-230, 60], m: [-320, -40], mano: 'abierta' }} brazoD={{ e: [230, 60], m: [320, -40], mano: 'abierta' }} />
          <Flor x={860} y={1260} s={0.8} m={1} />
          {f > 18 && <Tache x={860} y={950} s={0.8 * pop(f, 18)} />}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Si pasa de vez en cuando,
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} tarjeta={false} s={ip(f, [0, 42], [1.0, 1.06])}>
      <Mes x={540} y={1060} s={1.3 * pop(f, 0)} marca={f > 14 ? 1 : 0} />
      {f > 14 && <Impacto x={540 + 1.3 * 85} y={1060 + 1.3 * 130} t={(f - 14) / 14} r={120} c="#ffd23f" />}
    </Info>
  );
};

const P20: React.FC = () => { // se quita al día siguiente.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 42], [1.05, 1.12])}>
        <Recamara hora={0} tono={0}>
          <Persona r={GODIN} x={440} y={1180} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={{ e: [-230, -40], m: [-160, -260], mano: 'puño' }} brazoD={{ e: [230, -40], m: [160, -260], mano: 'puño' }} />
          <Flor x={860} y={1260} s={0.8} m={ip(f, [4, 26], [1, 0])} />
          {f > 26 && <Palomita x={860} y={950} s={0.9 * pop(f, 26)} />}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // Pero beber mucho durante años
  const f = useCurrentFrame();
  const r = f < 30 ? GODIN : GODIN_VIEJO;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 65], [1.05, 1.15])}>
        <Sala>
          {Array.from({ length: Math.round(lin(f, [0, 60], [2, 10])) }).map((_, i) => <Botella key={i} x={600 + (i % 5) * 90} y={1330 - Math.floor(i / 5) * 40} s={0.5} r={-6 + rnd(i) * 12} />)}
          <Persona r={r} x={360} y={1180} s={0.85} cabeza={{ boca: 'plana', cejas: 'cansado', rubor: 0.9, parpado: 0.4 }} brazoI={abajoI} brazoD={{ e: [230, 120], m: [190, -20], mano: 'puño' }} />
          <Jarrito x={360 + 0.85 * 190} y={1180 - 0.85 * 20} s={0.6} />
        </Sala>
      </Cam>
      <Mes x={800} y={720} s={0.5 * pop(f, 4)} muchos={lin(f, [4, 60], [0, 0.85])} />
    </Stage>
  );
};

const P22: React.FC = () => { // puede dejar el daño.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 41], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          {/* lámina en la pared */}
          <g transform={`translate(540,820) scale(${pop(f, 0)})`}>
            <rect x={-300} y={-200} width={600} height={400} rx={20} fill="#fffaf0" {...P} />
            <VasoCorte x={-130} y={0} s={0.7} abre={0.2} sangre={0.3} placa={1} />
            <path d="M60,-60 q40,30 0,60 q-40,30 0,60" fill="none" stroke="#ffd23f" strokeWidth={22} strokeLinecap="round" />
            <path d="M60,-60 q40,30 0,60 q-40,30 0,60" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 12" />
            <path d="M150,-40 l30,30 m0,-30 l-30,30" stroke="#ff3a4a" strokeWidth={10} strokeLinecap="round" />
          </g>
          <Persona r={LUPE} x={820} y={1300} s={0.75} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-1, -0.6] }} brazoI={{ e: [-230, 20], m: [-300, -180], mano: 'señala', rot: -20 }} brazoD={abajoD} />
          <Persona r={GODIN_VIEJO} x={280} y={1320} s={0.72} cabeza={{ boca: 'o', cejas: 'preocupado', sudor: 1, mira: [0.6, -0.6] }} brazoI={abajoI} brazoD={abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // Así que en esta posada:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 52], [900, 1060])} s={ip(f, [0, 52], [1.3, 1.1])}>
        <Posada>
          <LucesNavidad x0={-100} y0={860} x1={1180} y1={860} />
          <Pinata x={540} y={460} s={0.8} cuerda={140} />
          <Persona r={GODIN} x={330} y={1220} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [300, -100], mano: 'abierta' }} />
          <Persona r={VALE} x={760} y={1230} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-0.6, 0] }} brazoI={{ e: [-230, 60], m: [-300, -100], mano: 'abierta' }} brazoD={abajoD} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // menos ponche con piquete,
  const f = useCurrentFrame();
  const emp = ip(f, [6, 24], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 45], [1.15, 1.22])}>
        <Posada>
          <rect x={540} y={1340} width={560} height={40} rx={10} fill="#8a5a30" {...P} />
          <OllaPonche x={780} y={1330} s={0.8} />
          <Botella x={950 + emp * 80} y={1230} s={0.7} r={emp * 30} />
          <Persona r={GODIN} x={380} y={1200} s={0.85} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [260, 40], m: [380, -20], mano: 'abierta' }} />
          {f > 22 && <Tache x={960} y={1000} s={pop(f, 22)} />}
        </Posada>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // y más tamales.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 93], [1080, 1020])} s={ip(f, [0, 30, 93], [1.1, 1.3, 1.35])}>
        <Posada>
          <Persona r={VALE} x={790} y={1240} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-230, 120], m: [-200, 0], mano: 'abierta' }} brazoD={abajoD} />
          <Tamal x={790 - 0.78 * 200} y={1240 - 0.78 * 20} s={0.5} />
          <Persona r={GODIN} x={380} y={1200} s={0.88} cabeza={{ boca: 'grande', cejas: 'picaro', ojoGuino: f > 40, mira: [0.3, 0.2] }} brazoI={{ e: [-230, 120], m: [-160, -20], mano: 'abierta' }} brazoD={{ e: [230, 120], m: [160, -20], mano: 'abierta' }} />
          <Tamal x={380} y={1200 - 0.88 * 20 + 40} s={0.8 * pop(f, 2)} />
          {f > 50 && <Palomita x={600} y={880} s={pop(f, 50)} />}
        </Posada>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [36, P2, 'zoom'], [68, P3, 'barrido'], [120, P4, 'destello'], [164, P5, 'barrido'], [215, P6, 'fundido'],
  [272, P7, 'iris'], [316, P8, 'zoom'], [350, P9, 'destello'], [408, P10, 'barrido'], [501, P11, 'empuje'], [584, P12, 'zoom'],
  [642, P13, 'fundido'], [730, P14, 'destello'], [791, P15, 'barrido'], [862, P16, 'empuje'], [904, P17, 'zoom'], [977, P18, 'barrido'],
  [1030, P19, 'iris'], [1072, P20, 'destello'], [1114, P21, 'barrido'], [1179, P22, 'fundido'], [1220, P23, 'empuje'], [1272, P24, 'barrido'], [1317, P25, 'destello'],
];
const CLAVES = ['erección', 'ganas', 'Shakespeare', 'frenos', 'nervios', 'sangre', 'presión', 'necesitas', 'siguiente', 'daño', 'tamales'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
