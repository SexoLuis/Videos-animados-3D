/**
 * ¿Por qué cuando te da pena tu cara se pone roja? (2026-12-18, guion del usuario) — 67,8 s + remate
 * Receta «ilustrativa» + explicación «superrealista pero cartoon»: zoom de la mejilla a la piel en corte (epidermis,
 * dermis con asas capilares y plexo de arteriolas), cerebro que activa la respuesta de estrés (vía simpática hasta la
 * glándula suprarrenal que suelta adrenalina), arteriola en corte con músculo liso que se relaja y receptores, capilares
 * que se llenan de glóbulos, comparación mejilla vs. brazo (densidad y profundidad de los vasos) y gráfica de flujo.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Sofi (con Leo, Doña Rosa, Don Chema y la Dra. Lupe), en una posada.
 * Fuentes: Cleveland Clinic (enrojecimiento), Healthline, Medical News Today, PubMed 23958575, Scientific American.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, CabezaPersona } from '../../lib/Reparto';
import { Hormona, BurbujaSueno, Cobija } from '../../lib/Utileria';
import { Posada, Consultorio } from '../../lib/Invierno';
import { Recamara, SalaControl } from '../../lib/Escenarios';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Ejes, Suprarrenal } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 2087;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LEO = REPARTO.leo, ROSA = REPARTO.abuela, CHEMA = REPARTO.abuelo, LUPE = REPARTO.doctora;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const tapaI: Br = { e: [-200, 60], m: [-90, -190], mano: 'abierta' };
const tapaD: Br = { e: [200, 60], m: [90, -190], mano: 'abierta' };
const ROJO = '#ff3a4a', ADRE = '#ff7a3c';

// ======================= utilería =======================
const Defs: React.FC = () => (
  <defs>
    <radialGradient id="sr-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <linearGradient id="sr-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d2b8" /><stop offset="1" stopColor="#e8b494" /></linearGradient>
    <linearGradient id="sr-derm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8d0d4" /><stop offset="1" stopColor="#e8a8b4" /></linearGradient>
    <linearGradient id="sr-hipo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#f4c860" /></linearGradient>
    <radialGradient id="sr-piel" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#ffe8da" stopOpacity={0.95} /><stop offset="1" stopColor="#d8a07a" stopOpacity={0.95} /></radialGradient>
    <filter id="sr-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="sr-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
    <filter id="sr-blur-r" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);
const Bola: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 4 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#sr-bola)" /></g>
);
/** Molécula de adrenalina (gotita naranja con ojitos) */
const Adr: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number }> = ({ x, y, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`} opacity={o}>
    <circle r={30} fill={ADRE} opacity={0.35} filter="url(#sr-blur-s)" />
    <path d="M0,-26 C15,-9 22,2 20,13 A20,20 0 0 1 -20,13 C-22,2 -15,-9 0,-26 Z" fill={ADRE} stroke={INK} strokeWidth={4} />
    <circle cx={-6} cy={6} r={3.5} fill={INK} /><circle cx={6} cy={6} r={3.5} fill={INK} />
  </g>
);
const Globulo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse rx={42} ry={27} fill="#e8303a" stroke={INK} strokeWidth={4} />
    <ellipse rx={22} ry={12} fill="#000" opacity={0.22} />
    <ellipse cx={-14} cy={-14} rx={14} ry={5} fill="#fff" opacity={0.5} />
  </g>
);
/** Rubor encima de la cara de una Persona (x,y = hombros, s = escala) */
const Rubor: React.FC<{ x: number; y: number; s: number; v: number; dx?: number }> = ({ x, y, s, v, dx = 0 }) => {
  const f = useCurrentFrame();
  if (v <= 0) return null;
  const pul = 0.9 + 0.1 * Math.sin(f / 5);
  return (
    <g transform={`translate(${x + dx * s},${y - 200 * s}) scale(${s})`} opacity={Math.min(1, v) * pul} style={{ pointerEvents: 'none' }}>
      <defs><filter id="sr-rub" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
      <ellipse cx={-80} cy={50} rx={62} ry={44} fill={ROJO} opacity={0.75} filter="url(#sr-rub)" />
      <ellipse cx={80} cy={50} rx={62} ry={44} fill={ROJO} opacity={0.75} filter="url(#sr-rub)" />
      <ellipse cx={0} cy={60} rx={50} ry={30} fill={ROJO} opacity={0.4 * v} filter="url(#sr-rub)" />
      <ellipse cx={0} cy={-110} rx={100} ry={28} fill={ROJO} opacity={0.25 * v} filter="url(#sr-rub)" />
      {v > 0.7 && [-1, 1].map((sd) => [0, 1, 2].map((k) => <path key={sd + '-' + k} d={`M${sd * (150 + k * 18)},${-40 + k * 30} q${sd * 20},-14 ${sd * 30},-34`} fill="none" stroke="#ff8a3c" strokeWidth={7} strokeLinecap="round" opacity={(v - 0.7) * 3 * (0.5 + 0.5 * Math.sin(f / 3 + k))} />))}
    </g>
  );
};
/** Vapor que sale de la cabeza */
const Vapor: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[-120, 0, 120].map((dx, k) => { const t = ((f + k * 10) % 30) / 30; return <path key={k} d={`M${dx},${-t * 160} q-22,-30 0,-60 q22,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8 * (1 - t)} />; })}
    </g>
  );
};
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
const Termometro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-26} y={-200} width={52} height={220} rx={26} fill="#fff" {...P} />
    <rect x={-12} y={-180 + 170 * (1 - v)} width={24} height={170 * v + 20} rx={12} fill="#ff4a4a" />
    <circle cy={40} r={44} fill="#ff4a4a" {...P} />
    <circle cx={-14} cy={26} r={12} fill="#fff" opacity={0.6} />
  </g>
);
/** Taza de ponche */
const Taza: React.FC<{ x: number; y: number; s?: number; r?: number; derrama?: number }> = ({ x, y, s = 1, r = 0, derrama = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    {derrama > 0 && <path d={`M40,-50 Q${90 + 60 * derrama},-40 ${100 + 120 * derrama},${40 + 60 * derrama}`} fill="none" stroke="#d8803a" strokeWidth={22} strokeLinecap="round" />}
    <path d="M-50,-70 L50,-70 L40,20 Q0,36 -40,20 Z" fill="#c8603a" {...P} />
    <path d="M50,-50 q40,4 30,36 q-8,20 -36,16" fill="none" stroke={INK} strokeWidth={14} />
    <path d="M50,-50 q40,4 30,36 q-8,20 -36,16" fill="none" stroke="#c8603a" strokeWidth={6} />
    <ellipse cx={0} cy={-70} rx={50} ry={12} fill="#d8803a" stroke={INK} strokeWidth={4} />
    <path d="M-36,-50 L-30,0" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
  </g>
);

/** Corte de piel de la mejilla: epidermis, dermis con asas capilares, plexo profundo. d 0-1 = dilatación. n = asas */
const S = 640;
const PielMejilla: React.FC<{ d?: number; n?: number; prof?: number; x0?: number; w?: number; flujo?: number }> = ({ d = 0, n = 9, prof = 0, x0 = -200, w = 1480, flujo = 1 }) => {
  const f = useCurrentFrame();
  const ancho = 12 + 14 * d;
  const col = d > 0.5 ? '#e8303a' : '#e86a7a';
  const yPlexo = 1000 + prof * 250, yTop = S + 130 + prof * 300;
  const asas = Array.from({ length: n }).map((_, i) => x0 + 60 + (i + 0.5) * ((w - 120) / n));
  const union = (x: number) => S + 120 + Math.sin(x / 50) * 18;
  const xs = Array.from({ length: 41 }).map((_, i) => x0 + i * (w / 40));
  return (
    <g>
      <Defs />
      <rect x={x0} y={1350} width={w} height={800} fill="url(#sr-hipo)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 16 }).map((_, i) => { const cx = x0 + 80 + (i % 8) * (w / 8) + (Math.floor(i / 8) % 2) * 60, cy = 1440 + Math.floor(i / 8) * 170; return <ellipse key={i} cx={cx} cy={cy} rx={78} ry={70} fill="#fff0c0" stroke="#c8962a" strokeWidth={4} />; })}
      <rect x={x0} y={S + 100} width={w} height={1350 - S - 100} fill="url(#sr-derm)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${x0},${880 + i * 50} q100,-24 200,0 t200,0 t200,0 t200,0 t200,0 t200,0 t200,0 t200,0`} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={6} />)}
      {/* halo rojo de la sangre extra */}
      {d > 0 && <rect x={x0} y={S - 40} width={w} height={500} fill={ROJO} opacity={0.35 * d} filter="url(#sr-blur-r)" />}
      {/* plexo y asas capilares */}
      <path d={`M${x0},${yPlexo} C${x0 + w * 0.3},${yPlexo - 40} ${x0 + w * 0.6},${yPlexo + 40} ${x0 + w},${yPlexo}`} fill="none" stroke={INK} strokeWidth={ancho * 2.2 + 10} />
      <path d={`M${x0},${yPlexo} C${x0 + w * 0.3},${yPlexo - 40} ${x0 + w * 0.6},${yPlexo + 40} ${x0 + w},${yPlexo}`} fill="none" stroke={col} strokeWidth={ancho * 2.2} />
      <path d={`M${x0},${yPlexo} C${x0 + w * 0.3},${yPlexo - 40} ${x0 + w * 0.6},${yPlexo + 40} ${x0 + w},${yPlexo}`} fill="none" stroke="#ffb0b8" strokeWidth={6} strokeDasharray="30 50" strokeDashoffset={-f * 5 * flujo} />
      {asas.map((ax, i) => {
        const dd = `M${ax - 30},${yPlexo} C${ax - 34},${yPlexo - 200} ${ax - 34},${yTop} ${ax},${yTop - 10} C${ax + 34},${yTop} ${ax + 34},${yPlexo - 200} ${ax + 30},${yPlexo}`;
        return <g key={i}>
          <path d={dd} fill="none" stroke={INK} strokeWidth={ancho + 9} strokeLinecap="round" />
          <path d={dd} fill="none" stroke={col} strokeWidth={ancho} strokeLinecap="round" />
          <path d={dd} fill="none" stroke="#ffd0d4" strokeWidth={3 + 2 * d} strokeDasharray="10 26" strokeDashoffset={-f * (3 + 5 * d) * flujo} strokeLinecap="round" />
        </g>;
      })}
      {/* epidermis */}
      <path d={`M${x0},${S} L${x0 + w},${S} L${x0 + w},${union(x0 + w)} ` + xs.slice().reverse().map((x) => `L${x},${union(x)}`).join(' ') + ' Z'} fill="url(#sr-epi)" stroke={INK} strokeWidth={6} />
      {xs.map((x, i) => <ellipse key={i} cx={x + 18} cy={S + 60} rx={18} ry={13} fill="#f6caae" stroke="#c88a70" strokeWidth={3} />)}
      <rect x={x0} y={S - 4} width={w} height={22} fill="#f8e6d4" stroke={INK} strokeWidth={5} />
      {d > 0 && <rect x={x0} y={S - 4} width={w} height={130} fill={ROJO} opacity={0.3 * d} />}
    </g>
  );
};

/** Arteriola en corte: adventicia, músculo liso (anillo) con receptores, luz con glóbulos. d = dilatación */
const Arteriola: React.FC<{ x: number; y: number; s?: number; d: number; adr?: number }> = ({ x, y, s = 1, d, adr = 0 }) => {
  const f = useCurrentFrame();
  const R = 300, luz = 90 + 110 * d, musc = luz + 110 - 50 * d;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Defs />
      <ellipse cx={0} cy={R + 40} rx={R} ry={30} fill="#000" opacity={0.25} filter="url(#sr-blur-s)" />
      <circle r={R} fill="#f4c0b0" {...P} />
      {Array.from({ length: 30 }).map((_, i) => { const a = (i / 30) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * (musc + 20)},${Math.sin(a) * (musc + 20)} L${Math.cos(a) * (R - 16)},${Math.sin(a) * (R - 16)}`} stroke="#e0a090" strokeWidth={4} />; })}
      <circle r={musc} fill="#e8606a" {...P} />
      {Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2 + f / 200; return <ellipse key={i} cx={Math.cos(a) * (luz + musc) / 2} cy={Math.sin(a) * (luz + musc) / 2} rx={(musc - luz) / 2 - 4} ry={9} fill="#ff8a90" stroke="#b8404a" strokeWidth={3} transform={`rotate(${(a * 180) / Math.PI + 90},${Math.cos(a) * (luz + musc) / 2},${Math.sin(a) * (luz + musc) / 2})`} />; })}
      <circle r={luz} fill="#7a0a1a" {...P} />
      <circle r={luz} fill={ROJO} opacity={0.3 + 0.4 * d} />
      {Array.from({ length: 4 + Math.round(6 * d) }).map((_, k) => { const a = rnd(k) * Math.PI * 2 + f / 40, rr = rnd(k + 3) * (luz - 40); return <Globulo key={k} x={Math.cos(a) * rr} y={Math.sin(a) * rr} s={0.7} r={k * 40 + f} />; })}
      <circle cx={-luz * 0.4} cy={-luz * 0.5} r={luz * 0.2} fill="#fff" opacity={0.25} />
      {/* receptores en la cara externa del músculo */}
      {[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2 - Math.PI / 2; const rx = Math.cos(a) * (musc + 6), ry = Math.sin(a) * (musc + 6); return <g key={k} transform={`translate(${rx},${ry}) rotate(${(a * 180) / Math.PI + 90})`}>
        <path d="M0,0 L0,-26 M-14,-40 L0,-26 L14,-40" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <path d="M0,0 L0,-26 M-14,-40 L0,-26 L14,-40" fill="none" stroke="#7ed957" strokeWidth={5} strokeLinecap="round" />
        {adr > 0 && <g transform={`translate(0,${-40 - 160 * (1 - Math.min(1, adr * 1.2 - k * 0.05))})`}><Adr x={0} y={-10} s={0.9} /></g>}
      </g>; })}
    </g>
  );
};

/** Cara de frente translúcida con la red de vasos (arteria facial → mejillas). v = encendido */
const CaraVasos: React.FC<{ v: number; d?: number }> = ({ v, d = 0 }) => {
  const f = useCurrentFrame();
  const vasos = [
    'M420,1420 Q430,1300 400,1200 Q380,1110 420,1020', 'M660,1420 Q650,1300 680,1200 Q700,1110 660,1020',
    'M400,1200 Q340,1150 330,1080', 'M680,1200 Q740,1150 750,1080', 'M400,1200 Q470,1180 500,1130', 'M680,1200 Q610,1180 580,1130',
    'M420,1020 Q400,920 450,840', 'M660,1020 Q680,920 630,840', 'M420,1020 Q360,980 350,900', 'M660,1020 Q720,980 730,900',
    'M500,1130 Q540,1100 580,1130', 'M330,1080 Q300,1020 320,960', 'M750,1080 Q780,1020 760,960',
  ];
  const w = 10 + 8 * d;
  return (
    <g>
      <Defs />
      <ellipse cx={540} cy={1560} rx={260} ry={30} fill="#000" opacity={0.3} filter="url(#sr-blur-s)" />
      <path d="M380,1420 L380,1540 L700,1540 L700,1420 Z" fill="url(#sr-piel)" {...P} />
      <ellipse cx={540} cy={1000} rx={290} ry={360} fill="url(#sr-piel)" {...P} />
      <ellipse cx={460} cy={760} rx={80} ry={30} fill="#fff" opacity={0.5} />
      {/* ojos cerrados, nariz y boca tenues */}
      <path d="M400,960 Q440,980 480,960 M600,960 Q640,980 680,960" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      <path d="M540,1000 Q520,1080 550,1100" fill="none" stroke={INK} strokeWidth={6} opacity={0.35} />
      <path d="M490,1200 Q540,1230 590,1200" fill="none" stroke={INK} strokeWidth={7} opacity={0.4} strokeLinecap="round" />
      {v > 0 && [[380, 1090], [700, 1090]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={130} ry={100} fill={ROJO} opacity={0.5 * v * d} filter="url(#sr-blur)" />)}
      {vasos.map((dd, i) => <g key={i}>
        <path d={dd} fill="none" stroke={INK} strokeWidth={(i < 2 ? w + 6 : w) + 8} strokeLinecap="round" opacity={v} />
        <path d={dd} fill="none" stroke={ROJO} strokeWidth={i < 2 ? w + 6 : w} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - v)} />
        <path d={dd} fill="none" stroke="#ffc0c8" strokeWidth={3} strokeLinecap="round" strokeDasharray="12 30" strokeDashoffset={-f * 4} opacity={v} />
      </g>)}
    </g>
  );
};

/** Silueta con vía cerebro → médula → glándula suprarrenal */
const CUERPO = 'M430,700 Q540,676 650,700 L720,720 Q760,740 770,800 L800,1180 Q805,1214 780,1216 L760,1212 L730,870 L705,890 L700,1240 L690,1760 Q690,1790 650,1790 L590,1790 L560,1310 L520,1310 L490,1790 L430,1790 Q390,1790 390,1760 L380,1240 L375,890 L350,870 L320,1212 L300,1216 Q275,1214 280,1180 L310,800 Q320,740 360,720 Z';
const VIA: [number, number][] = [[540, 560], [540, 700], [545, 900], [560, 1040], [610, 1080]];
const along = (pts: [number, number][], t: number): [number, number] => {
  const n = pts.length - 1, u = Math.max(0, Math.min(0.9999, t)) * n, i = Math.floor(u), k = u - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
};
const CuerpoVia: React.FC<{ via: number; suelta?: number }> = ({ via, suelta = 0 }) => {
  const f = useCurrentFrame();
  const d = VIA.map(([a, b], i) => `${i ? 'L' : 'M'}${a},${b}`).join(' ');
  return (
    <g>
      <Defs />
      <path d={CUERPO} fill="url(#sr-piel)" {...P} />
      <rect x={510} y={640} width={60} height={70} fill="url(#sr-piel)" {...P} />
      <circle cx={540} cy={560} r={120} fill="url(#sr-piel)" {...P} />
      <ellipse cx={540} cy={545} rx={88} ry={70} fill="#f59ac0" {...P} />
      <path d="M480,520 q20,-20 40,0 t40,0 M490,565 q25,-18 50,0 t40,0" fill="none" stroke="#c2557f" strokeWidth={6} strokeLinecap="round" />
      <circle cx={540} cy={545} r={110} fill="#ffd23f" opacity={0.5 * via * (0.7 + 0.3 * Math.sin(f / 4))} filter="url(#sr-blur)" />
      {/* riñones y suprarrenales */}
      {[-1, 1].map((sd) => <g key={sd}>
        <ellipse cx={540 + sd * 75} cy={1120} rx={42} ry={66} fill="#a8404a" {...P} strokeWidth={5} />
        <path d={`M${540 + sd * 50},1060 Q${540 + sd * 75},1020 ${540 + sd * 100},1060 Z`} fill="#ffb03a" {...P} strokeWidth={4} />
      </g>)}
      {suelta > 0 && <circle cx={615} cy={1055} r={90} fill={ADRE} opacity={0.6 * suelta} filter="url(#sr-blur)" />}
      <path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#ffd23f" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={700} strokeDashoffset={700 * (1 - via)} />
      {via >= 1 && [0, 1].map((k) => { const [px, py] = along(VIA, (f / 30 + k / 2) % 1); return <g key={k}><circle cx={px} cy={py} r={24} fill="#fff6a0" filter="url(#sr-blur-s)" /><circle cx={px} cy={py} r={8} fill="#fff" /></g>; })}
      {suelta > 0 && [0, 1, 2, 3, 4, 5].map((k) => { const t = ((f / 50 + k / 6) % 1); return <Adr key={k} x={615 + Math.sin(k * 2 + t * 6) * 60 * t - t * 80} y={1055 - t * 420} s={0.9} o={suelta * (1 - t * 0.6)} />; })}
    </g>
  );
};

/** Mesa de la posada con tazas y ponche (delante de los personajes) */
const MesaPosada: React.FC<{ y?: number; derrama?: number }> = ({ y = 1440, derrama = 0 }) => (
  <g>
    <path d={`M-120,${y} L1200,${y} L1240,${y + 140} L-160,${y + 140} Z`} fill="#c8402a" {...P} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-80 + i * 110},${y} L${-110 + i * 116},${y + 140}`} stroke="#ffd23f" strokeWidth={8} opacity={0.6} />)}
    <rect x={-160} y={y + 140} width={1400} height={40} fill="#8a2a1a" {...P} />
    <Taza x={220} y={y + 10} s={0.8} />
    <Taza x={860} y={y + 10} s={0.8} />
    {derrama > 0 && <Taza x={520} y={y + 10} s={0.8} r={70 * Math.min(1, derrama)} derrama={derrama} />}
  </g>
);
/** Sofi en la posada con invitados detrás */
const Invitados: React.FC<{ mira?: [number, number]; boca?: 'o' | 'sonrisa' | 'plana' | 'grande'; o?: number }> = ({ mira = [0, 0], boca = 'o', o = 1 }) => (
  <g opacity={o}>
    <Persona r={LEO} x={150} y={1140} s={0.62} cabeza={{ boca, cejas: 'arriba', mira }} brazoI={abajoI} brazoD={abajoD} />
    <Persona r={ROSA} x={930} y={1140} s={0.62} cabeza={{ boca, cejas: 'arriba', mira: [-mira[0] - 0.4, mira[1]] }} brazoI={abajoI} brazoD={{ e: [180, 100], m: [60, -40], mano: 'abierta' }} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // ¿Por qué cuando te da pena,
  const f = useCurrentFrame();
  const dentro = f >= 34;
  if (!dentro) return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={ip(f, [8, 32], [540, 625])} cy={ip(f, [8, 32], [1150, 1000])} s={ip(f, [8, 32], [1.0, 6])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1160} s={0.85} v={lin(f, [0, 30], [0.3, 1])} />
          <MesaPosada />
        </Posada>
      </Cam>
    </Stage>
  );
  return (
    <Info c={['#ff7a8a', '#3a0a10']} tarjeta={false} s={ip(f, [34, 45], [2.4, 1.5])} cy={900}>
      <PielMejilla d={lin(f, [34, 45], [0.2, 1])} />
      <Impacto x={540} y={760} t={(f - 34) / 12} r={380} c="#fff" />
    </Info>
  );
};

const P2: React.FC = () => { // tu cara te delata poniéndose roja
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60], [930, 900])} s={ip(f, [0, 60], [2.0, 2.4])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.3, 0.2], sudor: lin(f, [20, 50], [0, 1]) }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1160} s={0.85} v={lin(f, [0, 50], [0.2, 1.2])} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // delante de todo el mundo?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 62], [1.1, 0.95])}>
        <Posada>
          <Invitados mira={[0.6, 0]} />
          <Persona r={CHEMA} x={300} y={1240} s={0.6} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={790} y={1240} s={0.6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={SOFI} x={545} y={1200} s={0.72} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.3] }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={545} y={1200} s={0.72} v={1} />
          <MesaPosada />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Seguro te ha pasado:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 45], [1.1, 1.25])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1180} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [200, -130], mano: 'señala' }} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // dices algo vergonzoso,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 51], [1.0, 1.1])}>
        <Posada>
          <Invitados mira={[0.2, 0]} boca="sonrisa" />
          <Persona r={SOFI} x={540} y={1180} s={0.8} cabeza={{ boca: f > 20 ? 'culpable' : 'grande', cejas: f > 20 ? 'preocupado' : 'arriba', mira: [0, 0.3] }} brazoI={abajoI} brazoD={f > 20 ? { e: [200, 60], m: [40, -130], mano: 'abierta' } : { e: [250, 0], m: [330, -160], mano: 'abierta' }} />
          <MesaPosada derrama={lin(f, [6, 26], [0, 1.2])} />
          <Impacto x={600} y={1460} t={(f - 18) / 14} r={200} c="#fff" />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // todos te miran
  const f = useCurrentFrame();
  const m: [number, number] = f < 8 ? [0, 0] : [0.9, 0.1];
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={1000} s={1.2}>
        <Posada>
          <Persona r={LEO} x={220} y={1100} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: m }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={ROSA} x={860} y={1100} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-m[0], m[1]] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={CHEMA} x={540} y={1180} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI} brazoD={abajoD} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // y, de repente,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 1.5);
  return (
    <Stage colores={['#ff6a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540 + sx} cy={900 + sy} s={ip(f, [0, 10], [1.4, 2.4])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1160} s={0.85} v={lin(f, [0, 20], [0.2, 0.8])} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // sientes que la cara te empieza a arder.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff6a4a', '#3a0808']} bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 76], [930, 960])} s={ip(f, [0, 76], [1.9, 1.7])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, -0.3], sudor: 1 }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1160} s={0.85} v={lin(f, [0, 40], [0.8, 1.4])} />
          <Vapor x={540} y={760} s={0.8} o={lin(f, [10, 30], [0, 1])} />
          <Termometro x={820} y={1080} s={0.7} v={lin(f, [0, 60], [0.3, 1])} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Y lo peor es que no puedes hacer nada para evitarlo.
  const f = useCurrentFrame();
  const abanico = Math.sin(f / 2) * 25;
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 108], [1.3, 1.4])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.5, 0], sudor: 1 }} brazoI={{ e: [-230, 40], m: [-150, -150], mano: 'abierta' }} brazoD={{ e: [240, 0], m: [300, -120 + abanico], mano: 'abierta' }} />
          {/* abanico de papel */}
          <g transform={`translate(${540 + 0.85 * 300},${1160 + 0.85 * (-120 + abanico) - 40}) rotate(${abanico})`}>
            {Array.from({ length: 7 }).map((_, k) => <path key={k} d="M0,0 L-20,-130 L20,-130 Z" fill={['#ff5aa0', '#ffd23f', '#3f7fe0'][k % 3]} {...P} strokeWidth={4} transform={`rotate(${-45 + k * 15})`} />)}
          </g>
          <Rubor x={540} y={1160} s={0.85} v={1.2} />
          <Tache x={250} y={760} s={pop(f, 50)} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Esto ocurre porque, cuando sientes vergüenza,
  const f = useCurrentFrame();
  if (f < 26) return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 24], [930, 780])} s={ip(f, [0, 24], [1.6, 7])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1160} s={0.85} v={1} />
        </Posada>
      </Cam>
    </Stage>
  );
  return (
    <Stage colores={['#5a2a4a', '#140812']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [26, 40, 86], [1.6, 1.0, 1.05])}>
        <SalaControl modo={0} palanca={0}>
          <g transform="translate(540,1250) scale(1.3)"><Cerebro ojos="susto" boca="o" audifonos mira={[0, -0.5]} /></g>
        </SalaControl>
        <Impacto x={540} y={1150} t={(f - 26) / 14} r={420} c="#fff" />
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // tu cerebro activa una respuesta de estrés
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 74], [0.85, 0.9])} cy={1080}>
      <CuerpoVia via={lin(f, [6, 50], [0, 1])} />
      <Callout x={540} y={545} tx={720} ty={640} t="Cerebro" o={pop(f, 6)} s={1.3} />
      <Callout x={545} y={880} tx={400} ty={980} t="Vía simpática" o={pop(f, 26)} s={1.2} />
    </Info>
  );
};

const P12: React.FC = () => { // y libera adrenalina,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [0, 12], [2.2, 1])} cx={ip(f, [0, 12], [610, 540])} cy={ip(f, [0, 12], [1060, 1080])}>
      <Defs />
      {/* riñón y suprarrenal grandes */}
      <g transform="translate(560,1250) scale(2.2)"><Suprarrenal x={0} y={0} s={1} suelta={1} ojos="susto" /></g>
      {[0, 1, 2, 3].map((k) => { const t = ((f / 40 + k / 4) % 1); return <Adr key={k} x={420 + k * 90 + Math.sin(t * 6 + k) * 30} y={800 - t * 200} s={1.6} o={1 - t * 0.5} />; })}
      <Callout x={400} y={850} tx={460} ty={640} t="Adrenalina" o={pop(f, 14)} s={1.3} />
      <Callout x={480} y={1000} tx={420} ty={1620} t="Suprarrenal" o={pop(f, 22)} s={1.2} />
    </Info>
  );
};

const P13: React.FC = () => { // la misma sustancia que aparece cuando tienes miedo.
  const f = useCurrentFrame();
  const fantasma = Math.sin(f / 6) * 14;
  return (
    <Info c={['#9a7ad8', '#1a1030']} tarjeta={false} s={1} cy={1080}>
      <rect x={40} y={560} width={480} height={1060} rx={40} fill="#ffd0c0" {...P} />
      <rect x={560} y={560} width={480} height={1060} rx={40} fill="#3a3460" {...P} />
      <g transform="translate(280,1100)"><CabezaPersona r={SOFI} boca="culpable" cejas="preocupado" mira={[0.3, 0.2]} /></g>
      <Rubor x={280} y={1300} s={1} v={1} />
      {/* fantasma */}
      <g transform={`translate(800,${780 + fantasma}) scale(0.9)`}>
        <path d="M-90,90 L-90,-20 Q-90,-110 0,-110 Q90,-110 90,-20 L90,90 L60,70 L30,90 L0,70 L-30,90 L-60,70 Z" fill="#fff" {...P} />
        <Ojitos y={-30} sep={30} r={16} tipo="enojo" piel="#fff" /><Boquita y={14} tipo="o" w={18} />
      </g>
      <g transform="translate(800,1260) scale(0.8)"><CabezaPersona r={SOFI} boca="dientes" cejas="arriba" mira={[0, -0.6]} sudor={1} /></g>
      <Hormona x={540} y={1460} s={0.9 * pop(f, 10)} c={ADRE} acc="casco" ojos="feliz" boca="sonrisa" baila={1} />
      <path d="M380,1460 L460,1460 M620,1460 L700,1460" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
    </Info>
  );
};

const P14: React.FC = () => { // Pero aquí viene lo interesante:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 60], [1.0, 1.15])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1100} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [200, -150], mano: 'señala' }} />
          <circle cx={540 + 0.9 * 200} cy={1100 - 0.9 * 210} r={40} fill="#fff6a0" opacity={0.6 * (0.5 + 0.5 * Math.sin(f / 3))} filter="url(#sr-blur-s)" />
          <Defs />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // esa reacción hace que los vasos sanguíneos de tu cara
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 86], [0.95, 1.05])} cy={1100}>
      <CaraVasos v={lin(f, [4, 50], [0, 1])} d={0.2} />
      <Callout x={420} y={1300} tx={470} ty={1600} t="Arteria facial" o={pop(f, 20)} s={1.2} />
      <Callout x={750} y={1080} tx={620} ty={700} t="Vasos de la mejilla" o={pop(f, 40)} s={1} />
    </Info>
  );
};

const P16: React.FC = () => { // se dilaten
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a8a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 10], [1.8, 1])} cy={1100}>
      <Arteriola x={540} y={1100} s={1.05} d={lin(f, [8, 28], [0, 1])} adr={lin(f, [0, 12], [0, 1])} />
      <Callout x={540 + 250} y={1100 - 60} tx={700} ty={760} t="Músculo liso" o={pop(f, 4)} s={1.1} />
      <Callout x={540} y={1150} tx={330} ty={1560} t="Más espacio" o={pop(f, 18)} s={1.1} />
    </Info>
  );
};

const P17: React.FC = () => { // y llegue más sangre a la piel.
  const f = useCurrentFrame();
  const d = lin(f, [0, 40], [0.2, 1]);
  return (
    <Info c={['#ff7a8a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 62], [1.05, 1.0])} cy={1030}>
      <PielMejilla d={d} />
      {Array.from({ length: 10 }).map((_, k) => <Globulo key={k} x={((f * 12 + k * 160) % 1600) - 200} y={1000 + Math.sin(k) * 14} s={0.55} r={k * 30} />)}
      <Callout x={200} y={S + 60} tx={260} ty={520} t="Epidermis" o={pop(f, 6)} s={1.1} />
      <Callout x={720} y={800} tx={760} ty={520} t="Capilares" o={pop(f, 16)} s={1.1} />
      <Callout x={420} y={1000} tx={260} ty={1580} t="Dermis" o={pop(f, 26)} s={1.1} />
    </Info>
  );
};

const P18: React.FC = () => { // Como las mejillas tienen muchísimos vasitos sanguíneos
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={1} cy={1080}>
      <defs><clipPath id="sr-izq"><rect x={40} y={560} width={480} height={1060} rx={40} /></clipPath><clipPath id="sr-der"><rect x={560} y={560} width={480} height={1060} rx={40} /></clipPath></defs>
      <g clipPath="url(#sr-izq)"><g transform="translate(40,330) scale(0.6)"><PielMejilla d={0.6} n={9} x0={-60} w={920} /></g></g>
      <g clipPath="url(#sr-der)"><g transform="translate(560,330) scale(0.6)"><PielMejilla d={0.1} n={3} prof={0.8} x0={-60} w={920} /></g></g>
      <rect x={40} y={560} width={480} height={1060} rx={40} fill="none" {...P} />
      <rect x={560} y={560} width={480} height={1060} rx={40} fill="none" {...P} />
      <g transform="translate(280,1380)"><CabezaPersona r={SOFI} boca="sonrisa" cejas="normal" rubor={1} /></g>
      <Rubor x={280} y={1580} s={1} v={0.8} />
      {/* brazo */}
      <g transform="translate(800,1400)">
        <path d="M-160,40 Q0,-20 160,30" fill="none" stroke={INK} strokeWidth={130} strokeLinecap="round" />
        <path d="M-160,40 Q0,-20 160,30" fill="none" stroke={SOFI.piel} strokeWidth={116} strokeLinecap="round" />
        <path d="M-120,10 Q0,-40 120,0" fill="none" stroke="#fff" strokeWidth={14} opacity={0.4} strokeLinecap="round" />
      </g>
      <Palomita x={460} y={640} s={pop(f, 30)} />
      <Callout x={200} y={1000} tx={250} ty={1150} t="Mejilla" o={pop(f, 8)} s={1.1} />
      <Callout x={920} y={1000} tx={830} ty={1150} t="Brazo" o={pop(f, 16)} s={1.1} />
    </Info>
  );
};

const P19: React.FC = () => { // cerca de la superficie,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 47], [1.5, 1.8])} cx={540} cy={800}>
      <PielMejilla d={0.7} n={7} />
      {/* doble flecha de profundidad */}
      <g opacity={pop(f, 8)}>
        <path d={`M940,${S - 10} L940,${S + 120}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        <path d={`M920,${S + 10} L940,${S - 12} L960,${S + 10} M920,${S + 100} L940,${S + 122} L960,${S + 100}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Callout x={940} y={S + 60} tx={860} ty={520} t="Muy cerca" o={pop(f, 14)} s={0.75} />
    </Info>
  );
};

const P20: React.FC = () => { // ese aumento de sangre hace que tu cara se ponga roja.
  const f = useCurrentFrame();
  const t = lin(f, [0, 70], [0, 1]);
  const pts = Array.from({ length: Math.max(2, Math.floor(60 * t)) }).map((_, i) => { const u = i / 60; const v = 0.2 + 0.7 / (1 + Math.exp(-(u - 0.35) * 14)); return `${i ? 'L' : 'M'}${(260 + u * 600).toFixed(1)},${(1600 - v * 300).toFixed(1)}`; });
  return (
    <Stage colores={['#ff6a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={1100} s={1}>
        <Posada>
          <Persona r={SOFI} x={540} y={1000} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.3], sudor: 1 }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1000} s={0.85} v={0.6 + t * 0.8} />
          <rect x={180} y={1220} width={720} height={440} rx={30} fill="#fffaf0" {...P} />
          <Ejes x={260} y={1600} w={600} h={320} />
          <path d={pts.join(' ')} fill="none" stroke={ROJO} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </Posada>
      </Cam>
      <Defs />
    </Stage>
  );
};

const P21: React.FC = () => { // Y hay algo todavía más curioso:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0d0', '#0a2a30']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 70], [1.0, 1.2])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1100} s={0.9} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.4, -0.3] }} brazoI={{ e: [-230, 40], m: [-120, -60], mano: 'puño' }} brazoD={{ e: [230, 40], m: [260, -170], mano: 'señala' }} />
          {/* lupa */}
          <g transform={`translate(${540 - 0.9 * 120},${1100 - 0.9 * 60}) rotate(-30)`}>
            <circle r={70} fill="#bfe8ff" fillOpacity={0.5} {...P} /><rect x={-12} y={66} width={24} height={110} rx={10} fill="#5a3a22" {...P} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // no necesitas que alguien se burle de ti para que ocurra.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 95], [1.0, 1.1])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.8} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.2] }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1160} s={0.8} v={lin(f, [20, 70], [0.2, 1])} />
          {/* nadie se ríe: burbuja con una cara riendo tachada */}
          <g transform="translate(830,640)">
            <circle r={110} fill="#fff" {...P} />
            <circle r={70} fill="#ffd23f" {...P} /><path d="M-30,-12 q10,-12 20,0 M10,-12 q10,-12 20,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /><path d="M-34,14 Q0,50 34,14 Z" fill="#7a1a2a" stroke={INK} strokeWidth={5} />
            <Tache x={60} y={60} s={0.9 * pop(f, 12)} />
          </g>
          <MesaPosada />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // Basta con pensar que los demás te están observando
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a3a66', '#0b0e1e']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 78], [1.0, 1.1])}>
        <Recamara hora={2} camaY={1300}>
          <Persona r={SOFI} x={420} y={1180} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.6] }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={420} y={1180} s={0.75} v={lin(f, [10, 60], [0.2, 1])} />
          <Cobija y={1300} c="#8a7ae0" />
          <BurbujaSueno x={760} y={680} s={1.1 * pop(f, 4)} desdeX={500} desdeY={900}>
            {[[-90, -20], [20, -60], [110, 10], [-30, 60], [70, 70]].map(([a, b], i) => <g key={i} transform={`translate(${a},${b})`}><Ojitos sep={22} r={14} tipo="normal" piel="#fff" mira={[-0.8, 0.5]} /></g>)}
          </BurbujaSueno>
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // o que hiciste el ridículo.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a3a66', '#0b0e1e']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 52], [1.1, 1.2])}>
        <Recamara hora={2} camaY={1300}>
          <Persona r={SOFI} x={420} y={1180 + lin(f, [20, 45], [0, 140])} s={0.75} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0, 0.3] }} brazoI={tapaI} brazoD={tapaD} />
          <Rubor x={420} y={1180 + lin(f, [20, 45], [0, 140])} s={0.75} v={1.2} />
          <Cobija y={1300} c="#8a7ae0" />
          <BurbujaSueno x={760} y={680} s={1.1} desdeX={500} desdeY={900}>
            <Taza x={-30} y={30} s={1.2} r={70} derrama={1} />
          </BurbujaSueno>
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // Incluso intentar ocultar el sonrojo
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 75], [1.4, 1.6])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.7, 0] }} brazoI={{ e: [-210, 40], m: [-110, -110], mano: 'abierta' }} brazoD={{ e: [210, 40], m: [110, -110], mano: 'abierta' }} />
          <Rubor x={540} y={1160} s={0.85} v={1} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // puede hacer que te pongas más nervioso,
  const f = useCurrentFrame();
  const [sx] = shake(f, 3);
  return (
    <Stage colores={['#ff6a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540 + sx} cy={1050} s={1.25}>
        <Posada>
          <Persona r={SOFI} x={480} y={1160} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.5, 0], sudor: 1 }} brazoI={{ e: [-210, 40], m: [-110, -110], mano: 'abierta' }} brazoD={{ e: [210, 40], m: [110, -110], mano: 'abierta' }} />
          <Rubor x={480} y={1160} s={0.85} v={lin(f, [0, 60], [1, 1.5])} />
          <Medidor x={830} y={900} s={0.85} v={lin(f, [0, 50], [0.4, 0.97])} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // porque empiezas a pensar en si los demás ya se dieron cuenta.
  const f = useCurrentFrame();
  const mira = Math.sin(f / 8);
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 100], [1.0, 1.1])}>
        <Posada>
          <Persona r={LEO} x={170} y={1140} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [180, 60], m: [80, -100], mano: 'abierta' }} />
          <Persona r={ROSA} x={910} y={1140} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-180, 60], m: [-80, -100], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={SOFI} x={540} y={1200} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [mira, 0], sudor: 1 }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1200} s={0.75} v={1.2} />
          <MesaPosada />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // Es decir, estás intentando disimular que te da vergüenza…
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 110], [1.0, 1.15])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.8, 0.2], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [130, -40], mano: 'abierta' }} />
          {/* lentes oscuros */}
          <g transform={`translate(540,${1160 - 0.85 * 228})`}>
            <path d="M-120,0 L120,0" stroke={INK} strokeWidth={10} />
            <rect x={-120} y={-30} width={100} height={64} rx={22} fill="#1d191a" {...P} /><rect x={20} y={-30} width={100} height={64} rx={22} fill="#1d191a" {...P} />
            <path d="M-100,-16 l30,0 M40,-16 l30,0" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
          </g>
          <Rubor x={540} y={1160} s={0.85} v={1.3} />
          <Taza x={540 + 0.85 * 130} y={1160 - 0.85 * 50} s={0.6} />
          <MesaPosada />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P29: React.FC = () => { // mientras tu propia cara se encarga de contárselo a todo el mundo.
  const f = useCurrentFrame();
  const final = f >= 80;
  if (!final) return (
    <Stage colores={['#2a3a66', '#0b0e1e']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 80], [1.3, 0.9])}>
        <Posada>
          {/* rayos rojos como faro */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d="M0,0 L-60,-900 L60,-900 Z" fill={ROJO} opacity={0.18} transform={`translate(540,${1160 - 0.85 * 160}) rotate(${k * 45 + f * 2})`} />)}
          <Invitados mira={[0.6, -0.2]} boca="sonrisa" />
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Rubor x={540} y={1160} s={0.85} v={1.6} />
          <MesaPosada />
        </Posada>
      </Cam>
    </Stage>
  );
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540} cy={930} s={ip(f, [80, 140], [1.9, 2.1])}>
        <Posada>
          <Persona r={SOFI} x={540} y={1160} s={0.85} cabeza={{ boca: 'culpable', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [160, -120], mano: 'abierta' }} />
          <Rubor x={540} y={1160} s={0.85} v={1.2} />
        </Posada>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [45, P2, 'zoom'], [106, P3, 'barrido'], [168, P4, 'barrido'], [213, P5, 'barrido'], [264, P6, 'destello'],
  [288, P7, 'zoom'], [318, P8, 'destello'], [394, P9, 'barrido'], [502, P10, 'zoom'], [588, P11, 'iris'], [662, P12, 'zoom'],
  [711, P13, 'barrido'], [800, P14, 'destello'], [860, P15, 'iris'], [946, P16, 'zoom'], [975, P17, 'empuje'], [1037, P18, 'barrido'],
  [1121, P19, 'zoom'], [1168, P20, 'destello'], [1268, P21, 'barrido'], [1338, P22, 'barrido'], [1433, P23, 'fundido'], [1512, P24, 'destello'],
  [1565, P25, 'barrido'], [1640, P26, 'zoom'], [1709, P27, 'barrido'], [1810, P28, 'iris'], [1921, P29, 'destello'],
];
const CLAVES = ['pena,', 'roja', 'vergonzoso,', 'arder.', 'evitarlo.', 'vergüenza,', 'adrenalina,', 'miedo.', 'interesante:', 'dilaten', 'sangre', 'mejillas', 'superficie,', 'roja.', 'curioso:', 'burle', 'observando', 'ridículo.', 'sonrojo', 'nervioso,', 'cuenta.', 'disimular', 'mundo.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
