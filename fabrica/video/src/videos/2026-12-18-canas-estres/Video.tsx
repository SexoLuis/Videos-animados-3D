/**
 * ¿El estrés te puede sacar canas? (2026-12-18, pedido del usuario: guion humorístico con la pregunta como gancho) — v2 a 1:10 (70,4 s de voz; añade «el pelo que ya tienes está muerto» y «la melanina»)
 * Explicación «superrealista pero cartoon»: folículo en corte (epidermis, dermis, bulbo, tallo), melanocitos como pintores
 * con boina y brocha, células madre de melanocito durmiendo en literas en la «bodega» (protuberancia); nervio simpático que
 * suelta noradrenalina → las células madre trabajan como locas y se agotan (Zhang et al., Nature 2020, ratones) → pelo
 * nuevo blanco. Columbia (Rosenberg et al., eLife 2021, 14 personas): algunas canas recuperan color al bajar el estrés.
 * Vestuario nuevo (pedido del 18-dic): Vale con saco rosa de oficina; Leo a los 40 de jefe; Vale en la playa.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Vale (con Leo de jefe, Don Chema y la Dra. Lupe).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos } from '../../lib/Reparto';
import { Cifra, Cobija } from '../../lib/Utileria';
import { Oficina, Laboratorio, Microscopio } from '../../lib/Lugares';
import { Recamara, SalaControl } from '../../lib/Escenarios';
import { Playa, Consultorio } from '../../lib/Invierno';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Ejes } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 2130;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const mixC = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
};
// ---- vestuario
const VALE_BASE: Rasgos = { ...REPARTO.deportista, ropa: 'saco', color: '#e86a9a', colorS: '#c04a7a', color2: '#ffd23f', accesorio: '#3f6fae', manga: 'larga', extras: ['smartwatch'] };
const vale = (canas: number): Rasgos => ({ ...VALE_BASE, pelo: mixC('#6a3a1e', '#d8d4d0', canas), peloBrillo: mixC('#8a5430', '#ffffff', canas) });
const VALE_PLAYA = (canas: number): Rasgos => ({ ...vale(canas), ropa: 'tirantes', color: '#ffd23f', colorS: '#e0b020', manga: 'ninguna' });
const JEFE: Rasgos = { ...REPARTO.leo, pelo: '#5a5454', peloBrillo: '#b8b2b2', arrugas: true, bigote: '#4a4040', ropa: 'saco', color: '#2a3a5e', colorS: '#1c2846', color2: '#ffd23f', accesorio: '#d0304a', manga: 'larga', extras: ['reloj'] };
const CHEMA_PLAYA: Rasgos = { ...REPARTO.abuelo, ropa: 'camisa', color: '#4ab8c8', colorS: '#2a98a8', color2: '#ff7a3c', manga: 'corta', extras: [] };
const LUPE = REPARTO.doctora;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const cabezaI: Br = { e: [-230, 40], m: [-110, -200], mano: 'abierta' };
const cabezaD: Br = { e: [230, 40], m: [110, -200], mano: 'abierta' };
const CAFE = '#4a2a1a', BLANCO = '#f4f1ea', NORA = '#ff7a3c';

// ======================= utilería =======================
const Defs: React.FC = () => (
  <defs>
    <radialGradient id="ce-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <linearGradient id="ce-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe0cc" /><stop offset="1" stopColor="#f2bfa4" /></linearGradient>
    <linearGradient id="ce-derm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c4cc" /><stop offset="1" stopColor="#e09aac" /></linearGradient>
    <linearGradient id="ce-hipo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#f4c860" /></linearGradient>
    <filter id="ce-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="ce-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);
/** Molécula de noradrenalina: gotita naranja con ojos de pánico */
const Nora: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <circle r={30} fill={NORA} opacity={0.35} filter="url(#ce-blur-s)" />
    <path d="M0,-26 C15,-9 22,2 20,13 A20,20 0 0 1 -20,13 C-22,2 -15,-9 0,-26 Z" fill={NORA} stroke={INK} strokeWidth={4} />
    <circle cx={-6} cy={6} r={4} fill="#fff" stroke={INK} strokeWidth={2} /><circle cx={6} cy={6} r={4} fill="#fff" stroke={INK} strokeWidth={2} />
  </g>
);
/** Célula madre: bolita lila con ojos; dormida o en pánico */
const CelMadre: React.FC<{ x: number; y: number; s?: number; panico?: boolean; seed?: number }> = ({ x, y, s = 1, panico = false, seed = 0 }) => {
  const f = useCurrentFrame();
  const b = panico ? Math.sin(f / 2 + seed) * 6 : 0;
  return (
    <g transform={`translate(${x + b},${y}) scale(${s})`}>
      <circle r={40} fill="#c8a0ff" {...P} strokeWidth={5} /><circle cx={-12} cy={-14} r={12} fill="#fff" opacity={0.5} />
      <circle cx={8} cy={8} r={14} fill="#9a6ad8" />
      <Ojitos y={-4} sep={18} r={10} tipo={panico ? 'susto' : 'cerrados'} piel="#c8a0ff" />
      {panico && [0, 1].map((k) => <path key={k} d={`M${-46 - k * 12},${-30 + k * 20} l-14,-6`} stroke="#6ec8ff" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};
/** Pintor (melanocito): bolita café con boina, brocha y cubeta */
const Pintor: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; seed?: number }> = ({ x, y, s = 1, dir = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const br = Math.sin(f / 4 + seed) * 25;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      <ellipse cx={0} cy={44} rx={40} ry={8} fill="#000" opacity={0.25} />
      <circle r={40} fill="#c8885a" {...P} strokeWidth={5} />
      <path d="M-40,-24 Q-20,-62 22,-50 Q46,-40 40,-24 Z" fill="#e8303a" {...P} strokeWidth={4} /><circle cx={20} cy={-56} r={7} fill="#e8303a" stroke={INK} strokeWidth={3} />
      <g transform="scale(1,1)"><Ojitos y={0} sep={18} r={10} tipo="feliz" piel="#c8885a" /></g>
      <g transform={`translate(40,10) rotate(${-40 + br})`}><rect x={-4} y={-6} width={8} height={50} rx={4} fill="#8a5a3a" stroke={INK} strokeWidth={3} /><rect x={-9} y={40} width={18} height={20} rx={4} fill={CAFE} stroke={INK} strokeWidth={3} /></g>
      <g transform="translate(-48,30)"><path d="M-18,-18 L18,-18 L14,16 L-14,16 Z" fill="#c8ccd8" stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-18} rx={18} ry={5} fill={CAFE} stroke={INK} strokeWidth={3} /></g>
    </g>
  );
};
/** Folículo en corte con fábrica de color.
 *  pintores 0-1, reserva 0-1 (cuántas células madre quedan), panico 0-1, nervio 0-1 (brillo), nora 0-1 (flujo), blanco 0-1 (pelo nuevo blanco), crece 0-1 */
const S = 600, FX = 540, BY = 1440;
const Foliculo: React.FC<{ pintores?: number; reserva?: number; panico?: number; nervio?: number; nora?: number; blanco?: number; crece?: number }> = ({ pintores = 1, reserva = 1, panico = 0, nervio = 0, nora = 0, blanco = 0, crece = 1 }) => {
  const f = useCurrentFrame();
  const nervD = 'M1280,780 C1100,820 980,760 900,880 S760,1020 820,1080 S900,1160 760,1180';
  const camas: [number, number][] = [[740, 960], [840, 960], [740, 1060], [840, 1060], [790, 1010], [700, 1010]];
  const vivas = Math.round(camas.length * reserva);
  const pelo = mixC(CAFE, BLANCO, blanco);
  const top = S - 260 * crece;
  return (
    <g>
      <Defs />
      <rect x={-400} y={1500} width={1880} height={700} fill="url(#ce-hipo)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={-300 + i * 180} cy={1620} rx={80} ry={70} fill="#fff0c0" stroke="#c8962a" strokeWidth={4} />)}
      <rect x={-400} y={S + 120} width={1880} height={1500 - S - 120} fill="url(#ce-derm)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-400,${780 + i * 70} q120,-24 240,0 t240,0 t240,0 t240,0 t240,0 t240,0 t240,0`} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={6} />)}
      {/* nervio simpático */}
      {nervio > 0 && <path d={nervD} fill="none" stroke="#ffd23f" strokeWidth={60} opacity={0.5 * nervio} filter="url(#ce-blur)" />}
      <path d={nervD} fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" />
      <path d={nervD} fill="none" stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" />
      <path d={nervD} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} strokeDasharray="20 30" strokeDashoffset={-f * 6 * Math.max(0.2, nervio)} />
      {/* vaina del folículo */}
      <path d={`M${FX - 70},${S} L${FX - 76},${BY - 60} Q${FX},${BY + 120} ${FX + 76},${BY - 60} L${FX + 70},${S}`} fill="#eec0a8" stroke={INK} strokeWidth={6} />
      {/* bodega de células madre (protuberancia) */}
      <path d={`M${FX + 70},900 Q${FX + 380},880 ${FX + 380},1010 Q${FX + 380},1140 ${FX + 70},1120 Z`} fill="#f8e0d0" {...P} />
      {[[740, 990], [840, 990], [740, 1090], [840, 1090]].map(([x, y], i) => <rect key={i} x={x - 46} y={y - 6} width={92} height={16} rx={6} fill="#8a5a3a" stroke={INK} strokeWidth={3} />)}
      {camas.slice(0, vivas).map(([x, y], i) => <CelMadre key={i} x={x + (panico > 0 ? -lin(panico, [0, 1], [0, 1]) * (x - FX) * 0.4 : 0)} y={y - 30} s={0.8} panico={panico > 0} seed={i} />)}
      {/* bulbo y papila */}
      <ellipse cx={FX} cy={BY} rx={120} ry={100} fill="#e89a8a" {...P} />
      <ellipse cx={FX} cy={BY + 30} rx={50} ry={40} fill="#f4c0c8" stroke={INK} strokeWidth={4} />
      {/* pelo */}
      <path d={`M${FX},${BY - 60} L${FX},${top}`} stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d={`M${FX},${BY - 60} L${FX},${top}`} stroke={pelo} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${FX - 5},${BY - 80} L${FX - 5},${top + 20}`} stroke="#fff" strokeWidth={4} opacity={0.3} />
      {/* epidermis */}
      <rect x={-400} y={S} width={1880} height={120} fill="url(#ce-epi)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={-380 + i * 80} cy={S + 60} rx={30} ry={18} fill="#f6caae" stroke="#c88a70" strokeWidth={3} />)}
      <path d={`M${FX},${S + 130} L${FX},${top}`} stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d={`M${FX},${S + 130} L${FX},${top}`} stroke={mixC(CAFE, BLANCO, blanco * 0.4)} strokeWidth={22} strokeLinecap="round" />
      {/* pintores */}
      {pintores > 0 && [[FX - 150, BY - 70, 1], [FX + 150, BY - 70, -1], [FX - 120, BY + 50, 1]].slice(0, Math.ceil(3 * pintores)).map(([x, y, d], i) => <Pintor key={i} x={x} y={y} s={0.9} dir={d as 1 | -1} seed={i} />)}
      {/* noradrenalina */}
      {nora > 0 && Array.from({ length: 6 }).map((_, k) => { const t = ((f / 30 + k / 6) % 1); return <Nora key={k} x={ip(t, [0, 1], [940, 780])} y={ip(t, [0, 1], [900 + k * 20, 1000 + (k % 3) * 40])} s={0.8} o={nora * (1 - t * 0.3)} />; })}
    </g>
  );
};
/** Tarjeta de crédito en llamas */
const Tarjeta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 4) * 5})`}>
      {[-120, -40, 40, 120].map((a, i) => <path key={i} d={`M${a - 40},-120 Q${a},${-220 - 40 * Math.abs(Math.sin(f / 3 + i))} ${a + 40},-120 Z`} fill={i % 2 ? '#ff9a3c' : '#ffd23f'} {...P} strokeWidth={4} />)}
      <rect x={-200} y={-130} width={400} height={250} rx={24} fill="#3f6fae" {...P} />
      <rect x={-160} y={-70} width={70} height={52} rx={8} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      <g transform="translate(60,-40)"><Ojitos sep={34} r={16} tipo="susto" piel="#3f6fae" /><Boquita y={36} tipo="o" w={18} /></g>
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-160 + k * 85} y={60} width={70} height={16} rx={6} fill="#c8d8f0" />)}
    </g>
  );
};
/** Celular con la foto del ex */
const Celular: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const [sx] = shake(f, 6);
  return (
    <g transform={`translate(${x + sx},${y}) scale(${s})`}>
      <rect x={-130} y={-240} width={260} height={480} rx={36} fill="#1d191a" {...P} />
      <rect x={-110} y={-210} width={220} height={400} rx={16} fill="#6ec8ff" />
      <circle cx={0} cy={-80} r={70} fill="#d9a273" {...P} strokeWidth={4} />
      <path d="M-60,-120 Q0,-180 60,-120" fill="#241a16" />
      <g transform="translate(0,-74)"><Ojitos sep={24} r={11} tipo="normal" piel="#d9a273" /><Boquita y={28} tipo="sonrisa" w={14} /></g>
      <path d="M-40,60 c-20,-24 -60,0 -30,26 l30,26 l30,-26 c30,-26 -10,-50 -30,-26 Z" fill="#ff5a7a" {...P} strokeWidth={4} />
      <path d="M-10,50 l14,30 l-20,10 l14,30" fill="none" stroke={INK} strokeWidth={6} />
      {[0, 1].map((k) => <path key={k} d={`M${150 + k * 26},${-120 + k * 20} q20,40 0,80`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 2 + k)} />)}
    </g>
  );
};
/** Ratón de laboratorio con mechón blanco */
const Raton: React.FC<{ x: number; y: number; s?: number; canas: number }> = ({ x, y, s = 1, canas }) => {
  const f = useCurrentFrame();
  const piel = mixC('#6a5a5a', '#f4f1ea', canas);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={120} rx={160} ry={20} fill="#000" opacity={0.25} />
      <path d={`M140,60 Q240,${80 + Math.sin(f / 5) * 20} 260,-10`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={`M140,60 Q240,${80 + Math.sin(f / 5) * 20} 260,-10`} fill="none" stroke="#f4a8b8" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={20} cy={40} rx={150} ry={90} fill={piel} {...P} />
      <ellipse cx={-10} cy={20} rx={70} ry={40} fill="#fff" opacity={0.25} />
      <circle cx={-120} cy={-20} r={80} fill={piel} {...P} />
      {[-1, 1].map((sd) => <g key={sd}><circle cx={-120 + sd * 60} cy={-90} r={42} fill={piel} {...P} /><circle cx={-120 + sd * 60} cy={-90} r={24} fill="#f4a8b8" /></g>)}
      <g transform="translate(-130,-20)"><Ojitos sep={26} r={12} tipo="susto" piel={piel} /></g>
      <circle cx={-195} cy={0} r={14} fill="#f47a9a" stroke={INK} strokeWidth={4} />
      {[-1, 1].map((sd) => <path key={sd} d={`M-190,6 l-60,${sd * 14} M-190,10 l-56,${sd * 30}`} stroke={INK} strokeWidth={3} />)}
    </g>
  );
};
/** Pelo con franjas de color (cuando, en el tiempo, se puso blanco y regresó) */
const Hebra: React.FC<{ x: number; y0: number; y1: number; bandas: [number, number][]; t?: number }> = ({ x, y0, y1, bandas, t = 1 }) => {
  const yy = (u: number) => y0 + (y1 - y0) * u;
  return (
    <g>
      <path d={`M${x},${y0} L${x},${yy(t)}`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
      {bandas.map(([a, b], i) => i < bandas.length && <path key={i} d={`M${x},${yy(Math.min(a, t))} L${x},${yy(Math.min(b, t))}`} stroke={i % 2 ? BLANCO : CAFE} strokeWidth={18} />)}
    </g>
  );
};
/** Hamaca con palmeras para el remate */
const Hamaca: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[180, 900].map((x, i) => <g key={i}><path d={`M${x},1500 Q${x + (i ? -30 : 30)},1100 ${x},800`} fill="none" stroke={INK} strokeWidth={44} /><path d={`M${x},1500 Q${x + (i ? -30 : 30)},1100 ${x},800`} fill="none" stroke="#a8774e" strokeWidth={30} />
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x},800 q${-160 + k * 80},${-60 + Math.abs(k - 2) * 30 + Math.sin(f / 10 + k) * 8} ${-260 + k * 130},${60 + Math.abs(k - 2) * 50}`} fill="none" stroke="#2f9a5a" strokeWidth={30} strokeLinecap="round" />)}</g>)}
      <path d="M180,1100 Q540,1360 900,1100" fill="none" stroke={INK} strokeWidth={10} />
      {children}
      <path d="M200,1110 Q540,1390 880,1110 L880,1130 Q540,1420 200,1130 Z" fill="#ff7a5a" {...P} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${260 + i * 100},${1170 + Math.sin(i / 5 * Math.PI) * 140} l0,30`} stroke="#ffd23f" strokeWidth={10} />)}
    </g>
  );
};
/** Lentes de sol sobre una Persona */
const LentesSol: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y - 228 * s}) scale(${s})`}>
    <path d="M-120,0 L120,0" stroke={INK} strokeWidth={10} />
    <rect x={-120} y={-30} width={100} height={64} rx={22} fill="#1d191a" {...P} /><rect x={20} y={-30} width={100} height={64} rx={22} fill="#1d191a" {...P} />
    <path d="M-100,-16 l30,0 M40,-16 l30,0" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
  </g>
);
/** Canas que se ven en la cabeza (mechones) */
const Mechones: React.FC<{ x: number; y: number; s: number; n: number; color?: number }> = ({ x, y, s, n, color = 0 }) => (
  <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => { const a = -150 + i * 40; return <path key={i} d={`M${a},${-150 + Math.abs(a) * 0.3} q14,-40 26,-10`} fill="none" stroke={mixC(BLANCO, CAFE, color)} strokeWidth={9} strokeLinecap="round" />; })}
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // ¿El estrés te puede sacar canas?
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f < 30 ? 3 : 0);
  if (f < 40) return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={ip(f, [16, 38], [540, 540]) + sx} cy={ip(f, [16, 38], [1150, 800]) + sy} s={ip(f, [16, 38], [1.0, 4.2])}>
        <Oficina>
          <Persona r={vale(lin(f, [0, 30], [0, 0.35]))} x={540} y={1100} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], sudor: 1 }} brazoI={cabezaI} brazoD={cabezaD} />
          {f < 16 && [0, 1, 2, 3].map((k) => { const t = ((f / 20 + k / 4) % 1); return <rect key={k} x={200 + k * 200 + Math.sin(t * 6 + k) * 60} y={1300 - t * 600} width={110} height={140} rx={6} fill="#fff" {...P} strokeWidth={4} transform={`rotate(${t * 200 + k * 40},${255 + k * 200},${1370 - t * 600})`} />; })}
        </Oficina>
      </Cam>
    </Stage>
  );
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [40, 68], [2.2, 1.1])} cy={1050}>
      <Foliculo blanco={lin(f, [40, 66], [0, 1])} />
      <Impacto x={FX} y={S - 120} t={(f - 40) / 14} r={360} c="#fff" />
    </Info>
  );
};

const P2: React.FC = () => { // Sí… pero no de la noche a la mañana.
  const f = useCurrentFrame();
  const dia = f > 40;
  return (
    <Stage colores={dia ? ['#ffd04a', '#4a2a08'] : ['#2a3a66', '#0b0e1e']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 86], [1.05, 1.2])}>
        <Recamara hora={dia ? 0.4 : 2} camaY={1320}>
          <Persona r={vale(0)} x={540} y={1180} s={0.82} cabeza={{ boca: dia ? 'grande' : 'sonrisa', cejas: dia ? 'arriba' : 'normal', dormido: !dia, mira: [0, 0] }} brazoI={abajoI} brazoD={dia ? { e: [230, 40], m: [130, -180], mano: 'abierta' } : abajoD} />
          <Cobija y={1320} c="#c86a9a" />
          {!dia && <Zzz x={760} y={880} s={1.2} />}
          {dia && <Tache x={830} y={780} s={pop(f, 50)} />}
          <Cifra x={340} y={1040} texto={dia ? '8:00' : '23:00'} s={0.6} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Cada pelo nace en un folículo,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a7a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 67], [0.95, 1.0])} cy={1060}>
      <Foliculo pintores={0} reserva={0} />
      <Callout x={FX - 70} y={1100} tx={260} ty={1300} t="Folículo" o={pop(f, 8)} s={1.3} />
      <Callout x={FX} y={S - 120} tx={720} ty={520} t="Pelo" o={pop(f, 20)} s={1.2} />
      <Callout x={200} y={S + 60} tx={140} ty={500} t="Piel" o={pop(f, 30)} s={1.1} />
    </Info>
  );
};

const P4: React.FC = () => { // una pequeña fábrica con pintores que le ponen color.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 14, 96], [1, 1.7, 1.8])} cx={FX} cy={ip(f, [0, 14], [1060, 1360])}>
      <Foliculo pintores={pop(f, 4)} reserva={0} />
      <Callout x={FX - 150} y={BY - 70} tx={620} ty={1250} t="Melanocitos" o={pop(f, 20)} s={0.7} />
      <Callout x={FX} y={BY - 200} tx={660} ty={1170} t="Melanina" o={pop(f, 90)} s={0.7} />
    </Info>
  );
};

const P5: React.FC = () => { // Esos pintores salen de una reserva de células madre que vive en la raíz.
  const f = useCurrentFrame();
  return (
    <Info c={['#b07aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 18, 139], [1.3, 1.6, 1.7])} cx={ip(f, [0, 18], [FX, 760])} cy={ip(f, [0, 18], [1200, 1040])}>
      <Foliculo pintores={1} reserva={pop(f, 6)} />
      <Zzz x={900} y={880} s={0.7} />
      <Callout x={790} y={980} tx={860} ty={780} t="Células madre" o={pop(f, 24)} s={0.6} />
    </Info>
  );
};

const P6: React.FC = () => { // Ahora llega el estrés:
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Stage colores={['#ff6a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={ip(f, [0, 51], [1.0, 1.12])}>
        <Oficina>
          <Persona r={vale(0)} x={540} y={1100} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, -0.3], sudor: 1 }} brazoI={abajoI} brazoD={abajoD} />
          <circle cx={540} cy={640} r={60} fill="#ff3a4a" {...P} opacity={f % 10 < 5 ? 1 : 0.4} />
          <circle cx={540} cy={640} r={150} fill="#ff3a4a" opacity={f % 10 < 5 ? 0.25 : 0} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // tu jefe,
  const f = useCurrentFrame();
  const [sx] = shake(f, 4);
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={540 + sx} cy={1100} s={1.1}>
        <Oficina>
          <Persona r={JEFE} x={740} y={1080} s={0.9} cabeza={{ boca: 'grande', cejas: 'enojo', mira: [-1, 0] }} brazoI={{ e: [-230, 40], m: [-360, -40], mano: 'señala' }} brazoD={{ e: [230, 40], m: [280, -120], mano: 'puño' }} />
          <Persona r={vale(0.1)} x={300} y={1200} s={0.7} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={abajoI} brazoD={abajoD} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // tu ex,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 15], [1.3, 1.1])} cy={1100}>
      <Celular x={540} y={1100} s={1.4} />
    </Info>
  );
};

const P9: React.FC = () => { // tu tarjeta de crédito.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff6a4a', '#3a0808']} tarjeta={false} s={ip(f, [0, 50], [1.2, 1.05])} cy={1100}>
      <Tarjeta x={540} y={1150} s={1.5} />
      <Cifra x={540} y={1520} texto="-$9 999" s={0.9 * pop(f, 6)} />
    </Info>
  );
};

const P10: React.FC = () => { // Tu cerebro entra en modo pánico,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a2a4a', '#140812']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 63], [1.05, 1.15])}>
        <SalaControl modo={0} palanca={0}>
          <g transform={`translate(540,1250) scale(1.3) rotate(${Math.sin(f / 2) * 4})`}><Cerebro ojos="susto" boca="grande" audifonos mira={[Math.sin(f / 3), 0]} /></g>
        </SalaControl>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // y los nervios que llegan a cada folículo
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 64], [1.0, 1.15])} cx={700} cy={1050}>
      <Foliculo pintores={1} reserva={1} nervio={lin(f, [0, 30], [0.2, 1])} />
      {[0, 1, 2].map((k) => { const t = ((f / 30 + k / 3) % 1); const x = ip(t, [0, 1], [1280, 800]); return <g key={k}><circle cx={x} cy={800 + t * 300} r={26} fill="#fff6a0" filter="url(#ce-blur-s)" /><circle cx={x} cy={800 + t * 300} r={9} fill="#fff" /></g>; })}
      <Callout x={980} y={790} tx={900} ty={620} t="Nervio simpático" o={pop(f, 12)} s={1} />
    </Info>
  );
};

const P12: React.FC = () => { // sueltan noradrenalina.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a4a', '#3a1408']} tarjeta={false} s={ip(f, [0, 53], [1.4, 1.55])} cx={800} cy={980}>
      <Foliculo pintores={1} reserva={1} nervio={1} nora={1} />
      <Callout x={900} y={920} tx={760} ty={760} t="Noradrenalina" o={pop(f, 8)} s={0.7} />
    </Info>
  );
};

const P13: React.FC = () => { // Un estudio de Harvard en ratones
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0d0', '#0a2a30']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 55], [1.0, 1.08])}>
        <Laboratorio>
          {/* jaula */}
          <rect x={260} y={1000} width={560} height={400} rx={20} fill="#e8f6ff" fillOpacity={0.3} {...P} />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={300 + i * 52} y1={1000} x2={300 + i * 52} y2={1400} stroke={INK} strokeWidth={4} opacity={0.5} />)}
          <Raton x={560} y={1260} s={0.9} canas={lin(f, [10, 50], [0, 0.8])} />
          <Microscopio x={900} y={1400} s={0.8} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // vio que esa noradrenalina pone a las células madre a trabajar como locas:
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a6a', '#3a0a08']} tarjeta={false} s={1.6} cx={780} cy={1030}>
      <Foliculo pintores={1} reserva={1} nervio={1} nora={1} panico={lin(f, [0, 40], [0.2, 1])} />
      {/* copias extra: se dividen sin parar */}
      {Array.from({ length: Math.floor(lin(f, [20, 120], [0, 8])) }).map((_, k) => <CelMadre key={k} x={620 + (k % 4) * 60 + Math.sin(f / 3 + k) * 10} y={1150 + Math.floor(k / 4) * 70} s={0.5} panico seed={k} />)}
    </Info>
  );
};

const P15: React.FC = () => { // se gastan todas de golpe,
  const f = useCurrentFrame();
  const r = lin(f, [0, 36], [1, 0]);
  return (
    <Info c={['#b07aff', '#1a0a30']} tarjeta={false} s={1.5} cx={760} cy={1030}>
      <Foliculo pintores={1} reserva={r} panico={1} nervio={0.6} />
      <Cifra x={980} y={1250} texto={String(Math.round(6 * r))} s={0.8} />
    </Info>
  );
};

const P16: React.FC = () => { // y ya no queda quién pinte.
  const f = useCurrentFrame();
  return (
    <Info c={['#7a7a8a', '#1a1a20']} tarjeta={false} s={1.7} cx={FX} cy={1330}>
      <Foliculo pintores={0} reserva={0} />
      {/* cubetas abandonadas */}
      {[FX - 150, FX + 150].map((x, i) => <g key={i} transform={`translate(${x},${BY - 40}) rotate(${i ? 30 : -30})`}><path d="M-22,-22 L22,-22 L17,20 L-17,20 Z" fill="#c8ccd8" stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-22} rx={22} ry={6} fill={CAFE} stroke={INK} strokeWidth={3} /></g>)}
      <Tache x={FX + 180} y={BY - 200} s={0.7 * pop(f, 10)} />
    </Info>
  );
};

const P17: React.FC = () => { // El pelo nuevo sale blanco.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 68], [1.1, 0.95])} cy={1000}>
      <Foliculo pintores={0} reserva={0} blanco={1} crece={lin(f, [0, 50], [0.4, 1.4])} />
      <Callout x={FX} y={S - 150} tx={720} ty={560} t="Cana" o={pop(f, 20)} s={1.3} />
    </Info>
  );
};

const P18: React.FC = () => { // Pero hay buenas noticias.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 45], [1.0, 1.1])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1100} s={0.9} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-250, 0], m: [-300, -200], mano: 'abierta' }} brazoD={{ e: [250, 0], m: [300, -200], mano: 'abierta' }} />
          {Array.from({ length: 24 }).map((_, i) => { const x = rnd(i) * 1080, y = ((f * 5 + rnd(i + 3) * 1600) % 1600) + 300; return <rect key={i} x={x} y={y} width={16} height={9} fill={['#ffd23f', '#ff5aa0', '#7ed957', '#6ec8ff'][i % 4]} transform={`rotate(${f * 8 + i * 30},${x},${y})`} />; })}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Un estudio de Columbia midió pelos de catorce personas
  const f = useCurrentFrame();
  return (
    <Info c={['#3f6fae', '#0b1830']} tarjeta={false} s={1} cy={1100}>
      <rect x={90} y={640} width={900} height={900} rx={30} fill="#fffaf0" {...P} />
      {Array.from({ length: Math.min(14, Math.floor(lin(f, [0, 60], [0, 14]))) }).map((_, i) => {
        const b: [number, number][] = i % 3 === 0 ? [[0, 0.4], [0.4, 0.6], [0.6, 1]] : [[0, 1]];
        return <Hebra key={i} x={160 + i * 60} y0={700} y1={1300} bandas={b} t={lin(f, [i * 4, i * 4 + 20], [0, 1])} />;
      })}
      <Cifra x={540} y={1450} texto="14" s={0.9 * pop(f, 40)} />
    </Info>
  );
};

const P20: React.FC = () => { // y vio que algunas canas recuperaron su color cuando bajó el estrés.
  const f = useCurrentFrame();
  const t = lin(f, [0, 100], [0, 1]);
  return (
    <Info c={['#7ed9a0', '#0a2a18']} tarjeta={false} s={1} cy={1100}>
      <rect x={90} y={620} width={900} height={940} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={180} y={1100} w={560} h={380} />
      <path d={Array.from({ length: Math.max(2, Math.floor(50 * t)) }).map((_, i) => { const u = i / 50; const v = u < 0.5 ? 0.2 + u * 1.4 : 0.9 - (u - 0.5) * 1.4; return `${i ? 'L' : 'M'}${(180 + u * 560).toFixed(1)},${(1100 - v * 360).toFixed(1)}`; }).join(' ')} fill="none" stroke="#e8303a" strokeWidth={10} strokeLinecap="round" />
      {/* hebra paralela: blanca cuando el estrés sube, oscura cuando baja */}
      <g transform="rotate(-90,460,1340)"><Hebra x={460} y0={1060} y1={1620} bandas={[[0, 0.38], [0.38, 0.62], [0.62, 1]]} t={t} /></g>
      <Callout x={460} y={760} tx={780} ty={700} t="Estrés" o={pop(f, 10)} s={1.1} />
      {t > 0.8 && <Palomita x={860} y={1340} s={pop(f, 82)} />}
    </Info>
  );
};

const P21: React.FC = () => { // A un voluntario, unas vacaciones le devolvieron el color a cinco canas.
  const f = useCurrentFrame();
  const n = Math.floor(lin(f, [30, 110], [0, 5.99]));
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30], [1150, 950])} s={ip(f, [0, 30], [1.0, 1.6])}>
        <Playa>
          <Persona r={VALE_PLAYA(0)} x={540} y={1150} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-250, 0], m: [-300, -180], mano: 'abierta' }} brazoD={{ e: [250, 0], m: [300, -180], mano: 'abierta' }} />
          <LentesSol x={540} y={1150} s={0.85} />
          {Array.from({ length: 5 }).map((_, i) => { const a = -110 + i * 55; return <path key={i} d={`M${540 + a * 0.85},${1150 - 0.85 * (350 - Math.abs(a) * 0.3)} q12,-34 22,-8`} fill="none" stroke={i < n ? CAFE : BLANCO} strokeWidth={10} strokeLinecap="round" />; })}
          <Cifra x={760} y={720} texto={String(n)} s={0.7} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // Eso sí: con la edad, la mayoría de las canas ya no regresan.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 120], [1.05, 1.15])}>
        <Playa>
          <Persona r={CHEMA_PLAYA} x={540} y={1150} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-250, 40], m: [-330, -60], mano: 'abierta' }} brazoD={{ e: [250, 40], m: [330, -60], mano: 'abierta' }} />
          <LentesSol x={540} y={1150} s={0.85} />
          <Tache x={830} y={760} s={pop(f, 30)} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // O sea, si tu jefe te saca canas…
  const f = useCurrentFrame();
  const [sx] = shake(f, 3);
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={540 + sx} cy={1100} s={1.1}>
        <Oficina>
          <Persona r={JEFE} x={760} y={1080} s={0.85} cabeza={{ boca: 'grande', cejas: 'enojo', mira: [-1, 0] }} brazoI={{ e: [-230, 40], m: [-360, -40], mano: 'señala' }} brazoD={abajoD} />
          <Persona r={vale(lin(f, [0, 60], [0, 0.85]))} x={300} y={1180} s={0.72} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={cabezaI} brazoD={cabezaD} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // técnicamente, tus vacaciones son un tratamiento médico.
  const f = useCurrentFrame();
  if (f < 50) return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1100} s={1.1}>
        <Consultorio>
          <Persona r={LUPE} x={700} y={1100} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-230, 60], m: [-330, 0], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={vale(0.6)} x={260} y={1180} s={0.72} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [300, -40], mano: 'abierta' }} />
          {/* receta con palmera */}
          <g transform={`translate(${700 - 0.85 * 330},${1100 - 30}) rotate(-8) scale(${pop(f, 4)})`}>
            <rect x={-90} y={-120} width={180} height={230} rx={10} fill="#fff" {...P} strokeWidth={4} />
            <path d="M0,60 Q-6,10 0,-30" fill="none" stroke="#8a5a3a" strokeWidth={10} />
            {[-1, 0, 1].map((k) => <path key={k} d={`M0,-30 q${k * 40},-20 ${k * 60 + (k === 0 ? 10 : 0)},10`} fill="none" stroke="#2f9a5a" strokeWidth={10} strokeLinecap="round" />)}
            <path d="M-60,80 L60,80" stroke="#f4d48a" strokeWidth={12} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [50, 70], [1150, 1000])} s={ip(f, [50, 70, 157], [1.0, 1.5, 1.6])}>
        <Playa>
          <Hamaca>
            <Persona r={VALE_PLAYA(lin(f, [50, 140], [0.6, 0]))} x={540} y={1060} s={0.72} inclina={-6} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={{ e: [-230, 40], m: [-110, -200], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [110, -200], mano: 'abierta' }} />
            <LentesSol x={540} y={1060} s={0.72} />
          </Hamaca>
        </Playa>
      </Cam>
    </Stage>
  );
};

/** Pelo «muerto» con ojos de X, aureola y florecitas: el tallo ya no cambia de color */
const PeloMuerto: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={330} rx={240} ry={30} fill="#000" opacity={0.25} />
      <path d="M0,320 C-60,180 80,60 0,-80 C-60,-200 40,-280 10,-340" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
      <path d="M0,320 C-60,180 80,60 0,-80 C-60,-200 40,-280 10,-340" fill="none" stroke={CAFE} strokeWidth={54} strokeLinecap="round" />
      <path d="M-14,300 C-70,170 66,60 -14,-80" fill="none" stroke="#fff" strokeWidth={8} opacity={0.3} strokeLinecap="round" />
      {/* escamas de cutícula */}
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-20,${260 - i * 70} q20,-14 40,0`} fill="none" stroke="#2a180e" strokeWidth={5} />)}
      <g transform="translate(10,40)">
        <path d="M-50,-20 l24,24 M-26,-20 l-24,24 M26,-20 l24,24 M50,-20 l-24,24" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
        <path d="M-24,40 q24,-14 48,0" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
      </g>
      <ellipse cx={10} cy={-380 + Math.sin(f / 8) * 6} rx={70} ry={16} fill="none" stroke="#ffd23f" strokeWidth={10} />
      {[-160, 160].map((dx, i) => <g key={i} transform={`translate(${dx},300)`}><line x1={0} y1={0} x2={0} y2={-80} stroke="#2f7a3a" strokeWidth={8} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-100} rx={14} ry={24} fill="#fff" stroke={INK} strokeWidth={3} transform={`rotate(${a},0,-80)`} />)}<circle cx={0} cy={-80} r={12} fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>)}
    </g>
  );
};
const PZ1: React.FC = () => { // El pelo que ya tienes no cambia de color: está muerto.
  const f = useCurrentFrame();
  return (
    <Info c={['#5a6a9a', '#0b0e1e']} tarjeta={false} s={ip(f, [0, 118], [1.05, 1.15])} cy={1080}>
      <PeloMuerto x={540} y={1100} s={1.2 * pop(f, 0)} />
      <Callout x={560} y={900} tx={720} ty={720} t="Queratina" o={pop(f, 30)} s={1.2} />
      <Tache x={250} y={760} s={pop(f, 60)} />
    </Info>
  );
};
const PZ2: React.FC = () => { // La cana tiene que nacer desde la raíz.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 89], [1.15, 1.0])} cy={1060}>
      <Foliculo pintores={0} reserva={0} blanco={1} crece={lin(f, [0, 80], [0.1, 1.2])} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${FX - 40},${BY - 140 - k * 80} l40,-40 l40,40`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 6 - k))} />)}
      <Callout x={FX} y={BY} tx={300} ty={1560} t="Raíz" o={pop(f, 10)} s={1.3} />
    </Info>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [70, P2, 'destello'], [156, PZ1, 'barrido'], [274, PZ2, 'zoom'], [363, P3, 'barrido'], [432, P4, 'zoom'], [560, P5, 'empuje'], [699, P6, 'destello'],
  [750, P7, 'barrido'], [776, P8, 'barrido'], [798, P9, 'barrido'], [845, P10, 'zoom'], [911, P11, 'iris'], [972, P12, 'zoom'],
  [1032, P13, 'barrido'], [1088, P14, 'zoom'], [1223, P15, 'destello'], [1271, P16, 'fundido'], [1320, P17, 'empuje'], [1395, P18, 'destello'],
  [1455, P19, 'barrido'], [1553, P20, 'barrido'], [1673, P21, 'iris'], [1812, P22, 'barrido'], [1940, P23, 'destello'], [2018, P24, 'barrido'],
];
const CLAVES = ['canas?', 'mañana.', 'muerto.', 'raíz.', 'melanina.', 'folículo,', 'pintores', 'madre', 'estrés:', 'jefe,', 'ex,', 'crédito.', 'pánico,', 'noradrenalina.', 'ratones', 'locas:', 'golpe,', 'pinte.', 'blanco.', 'noticias.', 'catorce', 'recuperaron', 'vacaciones', 'regresan.', 'médico.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
