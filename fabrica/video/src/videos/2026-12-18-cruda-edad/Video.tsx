/**
 * ¿La cruda pega más con los años? (2026-12-18, tema elegido por el usuario) — v2: 69,4 s + remate (pedido: 1:10, con cerveza,
 * gracioso y fácil de entender: alberca, hígado lavaplatos, villano acetaldehído → acetato, idas al baño, uva → pasa,
 * boca-desierto y cabeza-bomba). v1 en fabrica/videos/2026-12-18-cruda-edad/v1.
 * Mito vs. realidad: con la edad baja el agua corporal y el músculo (más alcohol en sangre con las mismas copas) y el
 * hígado trabaja más lento (enzimas), pero Tolstrup et al. (51 645 daneses) y Verster et al. (Utrecht) encontraron
 * crudas menos frecuentes y menos intensas con la edad. Pedido del usuario: ropa nueva y que se vea mejor → vestuario de
 * fiesta nuevo en lib/Reparto.tsx (saco, vestido, navideño, chamarra) y escenario de Año Nuevo con bola disco y fuegos.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Leo (a los 20 y a los 40) con Sofi, Vale, Don Chema y la Dra. Lupe.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos } from '../../lib/Reparto';
import { Cifra, Cobija } from '../../lib/Utileria';
import { SalaJuntas } from '../../lib/Lugares';
import { Reloj, Recamara } from '../../lib/Escenarios';
import { Musculito } from '../../lib/Escenas2';
import { Ojitos, Boquita, Estomago } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Ejes } from '../../lib/Ciencia';
import { Higado } from '../../lib/Mujeres';
import tiempos from './tiempos.json';

export const TOTAL = 2137;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
// ---- vestuario de fiesta (pedido del usuario: ropa nueva y que se vea mejor)
const LEO40: Rasgos = { ...REPARTO.leo, pelo: '#5a5454', peloBrillo: '#b8b2b2', arrugas: true, bigote: '#4a4040', ropa: 'saco', color: '#2a3a5e', colorS: '#1c2846', color2: '#ffd23f', accesorio: '#d0304a', manga: 'larga', extras: ['reloj'] };
const LEO20: Rasgos = { ...REPARTO.leo, ropa: 'chamarra', color: '#6a3ab8', colorS: '#4e2a90', color2: '#f4f1ea', accesorio: '#ffd23f', manga: 'larga', extras: ['audifonos'] };
const SOFI: Rasgos = { ...REPARTO.pareja, ropa: 'vestido', color: '#d8a83a', colorS: '#b08420', color2: '#1d191a', manga: 'ninguna', extras: ['aros', 'collar'] };
const VALE: Rasgos = { ...REPARTO.deportista, ropa: 'navideno', color: '#2f7a5a', colorS: '#1f5a40', color2: '#f4f1ea', manga: 'larga', extras: ['smartwatch'] };
const CHEMA: Rasgos = { ...REPARTO.abuelo, ropa: 'navideno', color: '#c8303a', colorS: '#9a2028', color2: '#f4f1ea', manga: 'larga', extras: [] };
const LUPE: Rasgos = { ...REPARTO.doctora, ropa: 'vestido', color: '#2fa8b8', colorS: '#1f8494', color2: '#f4f1ea', manga: 'ninguna', extras: ['aretes'] };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const brindaD: Br = { e: [240, 40], m: [200, -150], mano: 'puño' };
const cabezaI: Br = { e: [-230, 40], m: [-110, -200], mano: 'abierta' };
const ORO = '#ffd23f', JOVEN = '#7ed957', MAYOR = '#ff9a3c';

// ======================= utilería =======================
const Defs: React.FC = () => (
  <defs>
    <radialGradient id="cr-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <linearGradient id="cr-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1a3a" /><stop offset="1" stopColor="#2c1a40" /></linearGradient>
    <linearGradient id="cr-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0e2a" /><stop offset="1" stopColor="#2a2a5a" /></linearGradient>
    <linearGradient id="cr-sangre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8304a" /><stop offset="0.5" stopColor="#7a0a1a" /><stop offset="1" stopColor="#b8203a" /></linearGradient>
    <linearGradient id="cr-champ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2a0" /><stop offset="1" stopColor="#e8b840" /></linearGradient>
    <filter id="cr-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="cr-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);
const Bola: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 4 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#cr-bola)" /></g>
);
/** Etanol: dos carbonos, oxígeno e hidrógenos */
const Etanol: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`} opacity={o}>
    <path d="M-34,0 L0,0 L30,-16" stroke={INK} strokeWidth={8} />
    {[[-50, -18], [-50, 18], [-20, 22], [44, -30]].map(([a, b], i) => <Bola key={i} x={a} y={b} r={9} c="#f4f6f8" w={3} />)}
    <Bola x={-34} y={0} r={17} c="#3a3a4a" /><Bola x={0} y={0} r={17} c="#3a3a4a" /><Bola x={30} y={-16} r={16} c="#ff4a5a" />
  </g>
);
/** Copa de champaña */
const Copa: React.FC<{ x: number; y: number; s?: number; r?: number; nivel?: number }> = ({ x, y, s = 1, r = 0, nivel = 0.8 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      <path d={`M-38,${-120 + 80 * (1 - nivel)} L38,${-120 + 80 * (1 - nivel)} L10,-40 L-10,-40 Z`} fill="url(#cr-champ)" />
      {[0, 1, 2].map((k) => <circle key={k} cx={-12 + k * 12} cy={-50 - ((f * 2 + k * 17) % 50)} r={3} fill="#fff" opacity={0.8} />)}
      <path d="M-44,-130 L44,-130 L12,-40 L-12,-40 Z" fill="#e8f6ff" fillOpacity={0.3} {...P} strokeWidth={4} />
      <path d="M0,-40 L0,20 M-30,22 L30,22" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M0,-40 L0,20 M-30,22 L30,22" stroke="#e8f6ff" strokeWidth={3} strokeLinecap="round" />
      <path d="M-30,-122 L-14,-50" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
    </g>
  );
};
const Vaso: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-34,-100 L34,-100 L28,0 L-28,0 Z" fill="#bfe8ff" fillOpacity={0.7} {...P} strokeWidth={4} />
    <path d="M-30,-70 L30,-70 L28,0 L-28,0 Z" fill="#6ec8ff" opacity={0.6} />
    <path d="M-22,-90 L-18,-10" stroke="#fff" strokeWidth={5} opacity={0.7} strokeLinecap="round" />
  </g>
);
/** Fiesta de Año Nuevo: pared con luces, ventana con fuegos artificiales, bola disco, globos y confeti */
const Fiesta: React.FC<{ children?: React.ReactNode; mesa?: boolean }> = ({ children, mesa = true }) => {
  const f = useCurrentFrame();
  const cols = ['#ffd23f', '#ff5aa0', '#6ec8ff', '#7ed957', '#ff9a3c', '#c8a0ff'];
  return (
    <g>
      <Defs />
      <rect x={-400} y={-300} width={1880} height={2600} fill="url(#cr-pared)" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-400 + i * 140} y={-300} width={6} height={1800} fill="#fff" opacity={0.04} />)}
      {/* ventana con ciudad y fuegos */}
      <g transform="translate(540,760)">
        <rect x={-300} y={-200} width={600} height={360} rx={16} fill="url(#cr-cielo)" {...P} />
        {[[-240, 120, 60, 90], [-160, 80, 70, 130], [-70, 110, 60, 100], [20, 60, 80, 150], [120, 100, 60, 110], [200, 70, 80, 140]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={160 - h} width={w} height={h} fill="#141432" />
          {Array.from({ length: 6 }).map((_, k) => <rect key={k} x={x + 10 + (k % 2) * 26} y={170 - h + Math.floor(k / 2) * 30} width={12} height={14} fill="#ffd23f" opacity={rnd(i * 7 + k) > 0.4 ? 0.8 : 0.15} />)}</g>)}
        {[0, 1, 2].map((k) => {
          const t = ((f / 40 + k / 3) % 1), cx = -180 + k * 180, cy = -80 + (k % 2) * 40;
          return <g key={k} opacity={1 - t}>{Array.from({ length: 12 }).map((_, j) => { const a = (j / 12) * Math.PI * 2; return <line key={j} x1={cx + Math.cos(a) * 20 * t} y1={cy + Math.sin(a) * 20 * t} x2={cx + Math.cos(a) * 90 * t} y2={cy + Math.sin(a) * 90 * t} stroke={cols[(j + k) % 6]} strokeWidth={6} strokeLinecap="round" />; })}</g>;
        })}
        <path d="M-300,-20 L300,-20 M0,-200 L0,160" stroke={INK} strokeWidth={10} />
        <path d="M-300,-20 L300,-20 M0,-200 L0,160" stroke="#c8a070" strokeWidth={4} />
      </g>
      {/* guirnalda de luces */}
      <path d="M-200,600 Q540,700 1280,600" fill="none" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 16 }).map((_, i) => { const t = i / 15, x = -200 + t * 1480, y = 600 + Math.sin(t * Math.PI) * 74; return <g key={i}><circle cx={x} cy={y + 18} r={22} fill={cols[i % 6]} opacity={0.35 + 0.35 * Math.sin(f / 5 + i)} filter="url(#cr-blur-s)" /><ellipse cx={x} cy={y + 16} rx={10} ry={14} fill={cols[i % 6]} stroke={INK} strokeWidth={3} /></g>; })}
      {/* bola disco */}
      <g transform="translate(860,640)">
        <line x1={0} y1={-200} x2={0} y2={-80} stroke={INK} strokeWidth={4} />
        <circle r={80} fill="#c8ccd8" {...P} />
        {Array.from({ length: 30 }).map((_, i) => { const a = (i % 6) * 30 - 75, b = Math.floor(i / 6) * 30 - 60; return <rect key={i} x={a} y={b} width={24} height={24} fill={(i + Math.floor(f / 4)) % 5 === 0 ? '#fff' : '#9aa0b8'} opacity={Math.hypot(a + 12, b + 12) < 76 ? 1 : 0} />; })}
        <circle r={80} fill="none" {...P} />
        {[0, 1, 2, 3].map((k) => { const a = f / 20 + k * 1.6; return <line key={k} x1={0} y1={0} x2={Math.cos(a) * 900} y2={Math.sin(a) * 700 + 500} stroke={cols[k]} strokeWidth={30} opacity={0.08} />; })}
      </g>
      {/* globos */}
      {[[-60, 900, ORO], [60, 860, '#c8ccd8'], [1120, 880, ORO], [1020, 920, '#ff5aa0']].map(([x, y, c], i) => <g key={i} transform={`translate(${x},${(y as number) + Math.sin(f / 15 + i) * 10})`}>
        <path d="M0,70 q-14,60 8,140" fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} />
        <ellipse rx={64} ry={78} fill={c as string} {...P} /><ellipse cx={-22} cy={-30} rx={16} ry={26} fill="#fff" opacity={0.5} />
      </g>)}
      {children}
      {mesa && <g>
        <path d="M-200,1440 L1280,1440 L1320,1560 L-240,1560 Z" fill="#f4f1ea" {...P} />
        <rect x={-240} y={1560} width={1560} height={300} fill="#e4ddd0" {...P} />
        {[160, 320, 760, 920].map((x, i) => <Copa key={x} x={x} y={1455} s={0.75} r={i % 2 ? 4 : -4} />)}
      </g>}
      {/* confeti */}
      {Array.from({ length: 34 }).map((_, i) => { const x = rnd(i) * 1080, y = ((f * (3 + rnd(i + 2) * 4) + rnd(i + 5) * 1920) % 2000) - 40; return <rect key={'c' + i} x={x + Math.sin(f / 8 + i) * 20} y={y} width={14} height={8} fill={cols[i % 6]} transform={`rotate(${f * 6 + i * 40},${x},${y})`} />; })}
    </g>
  );
};
/** Bolsa de hielo en la cabeza */
const Hielo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={110} ry={46} fill="#6ec8ff" {...P} /><ellipse cx={-30} cy={-14} rx={40} ry={12} fill="#fff" opacity={0.6} />
    <rect x={90} y={-20} width={40} height={30} rx={8} fill="#3f7fe0" {...P} strokeWidth={4} />
  </g>
);
/** Tanque de agua con nivel (para comparar agua corporal) */
const Tanque: React.FC<{ x: number; y: number; nivel: number; c?: string }> = ({ x, y, nivel, c = '#6ec8ff' }) => {
  const f = useCurrentFrame();
  const h = 520, top = y - h * nivel;
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={-150} y={y - h} width={300} height={h} rx={30} fill="#fff" fillOpacity={0.15} {...P} />
      <path d={`M-144,${top} Q-72,${top - 14 * Math.sin(f / 6)} 0,${top} T144,${top} L144,${y - 6} L-144,${y - 6} Z`} fill={c} opacity={0.85} />
      {[0, 1, 2].map((k) => <circle key={k} cx={-80 + k * 80} cy={y - 40 - ((f * 2 + k * 30) % (h * nivel - 40))} r={8} fill="#fff" opacity={0.6} />)}
      <path d={`M-120,${y - h + 30} L-120,${y - 30}`} stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
    </g>
  );
};
/** Enzima (pac-man morado) que come etanol; lenta = con lentes y bastón */
const Enzima: React.FC<{ x: number; y: number; s?: number; vel: number; mayor?: boolean }> = ({ x, y, s = 1, vel, mayor = false }) => {
  const f = useCurrentFrame();
  const a = 10 + 30 * Math.abs(Math.sin(f * vel));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={90} rx={70} ry={12} fill="#000" opacity={0.25} />
      <path d={`M0,0 L${Math.cos((a * Math.PI) / 180) * 80},${-Math.sin((a * Math.PI) / 180) * 80} A80,80 0 1 0 ${Math.cos((a * Math.PI) / 180) * 80},${Math.sin((a * Math.PI) / 180) * 80} Z`} fill={mayor ? '#9a7ac8' : '#b07aff'} {...P} />
      <circle cx={-20} cy={-30} r={22} fill="#fff" opacity={0.25} />
      <g transform="translate(-10,-36)"><Ojitos sep={28} r={13} tipo={mayor ? 'sueño' : 'feliz'} piel="#b07aff" /></g>
      {mayor && <g><path d="M-48,-36 L28,-36" stroke={INK} strokeWidth={4} /><circle cx={-24} cy={-36} r={18} fill="none" stroke={INK} strokeWidth={5} /><circle cx={4} cy={-36} r={18} fill="none" stroke={INK} strokeWidth={5} />
        <path d="M-60,40 L-80,120" stroke="#7a4a2a" strokeWidth={10} strokeLinecap="round" /></g>}
    </g>
  );
};
/** Hepatocito en corte (célula del hígado) */
const Hepatocito: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <Defs />
    <path d="M60,640 L1020,620 L1060,1600 L40,1620 Z" fill="#c86a5a" {...P} />
    <path d="M100,680 L980,662 L1010,1560 L80,1580 Z" fill="#e8907a" />
    <ellipse cx={780} cy={1380} rx={150} ry={120} fill="#a8403a" {...P} /><ellipse cx={740} cy={1350} rx={40} ry={18} fill="#fff" opacity={0.3} />
    {[[200, 760], [900, 760], [180, 1500], [520, 1520]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={50} ry={22} fill="#ff9a6a" stroke={INK} strokeWidth={3} /><path d={`M${x - 36},${y} q12,-14 24,0 t24,0 t24,0`} fill="none" stroke={INK} strokeWidth={3} /></g>)}
    {children}
  </g>
);

const EDADES = ['18', '30', '40', '50', '60+'];
const ODDS = [6.8, 4.8, 3.0, 2.0, 1.0];
const Dial: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => {
  const a = Math.PI * (1 - v);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-130,0 A130,130 0 0 1 130,0 Z" fill="#fffaf0" {...P} />
      {['#7ed957', '#ffd23f', '#ff9a3c', '#ff4a4a'].map((c, i) => { const a0 = Math.PI * (1 - i / 4), a1 = Math.PI * (1 - (i + 1) / 4); return <path key={i} d={`M${Math.cos(a0) * 110},${-Math.sin(a0) * 110} A110,110 0 0 1 ${Math.cos(a1) * 110},${-Math.sin(a1) * 110}`} fill="none" stroke={c} strokeWidth={26} />; })}
      <line x1={0} y1={0} x2={Math.cos(a) * 96} y2={-Math.sin(a) * 96} stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle r={16} fill={INK} />
    </g>
  );
};
const Cuarto: React.FC<{ children?: React.ReactNode; desorden?: boolean; hora?: number }> = ({ children, desorden = true, hora = 0.5 }) => (
  <Recamara hora={hora} camaY={1320}>
    {children}
    <Cobija y={1320} c="#ff9a3c" />
    {desorden && <g>
      <path d="M120,1600 l60,-30 l50,40 l-40,30 Z" fill="#6a3ab8" {...P} strokeWidth={4} />
      <g transform="translate(900,1620) rotate(70)"><path d="M-30,-60 L30,-60 L24,30 L-24,30 Z" fill="#8a5a3a" {...P} strokeWidth={4} /></g>
      <rect x={720} y={1560} width={120} height={40} rx={10} fill="#ff5aa0" {...P} strokeWidth={4} transform="rotate(-12,780,1580)" />
    </g>}
  </Recamara>
);
// ======================= utilería v2 (cerveza e ilustraciones graciosas) =======================
/** Tarro de cerveza con cara, espuma que escurre y burbujas */
const Tarro: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'feliz' | 'normal' | 'susto' | 'enojo' | 'cerrados'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste'; nivel?: number; cara?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', nivel = 1, cara = true }) => {
  const f = useCurrentFrame();
  const top = -170 + 150 * (1 - nivel);
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      <ellipse cx={0} cy={14} rx={86} ry={14} fill="#000" opacity={0.25} />
      <path d="M70,-130 q70,0 70,60 q0,60 -70,60" fill="none" stroke={INK} strokeWidth={30} />
      <path d="M70,-130 q70,0 70,60 q0,60 -70,60" fill="none" stroke="#e8f6ff" strokeWidth={16} />
      <rect x={-80} y={-180} width={160} height={190} rx={18} fill="#e8f6ff" fillOpacity={0.35} {...P} />
      <rect x={-70} y={top} width={140} height={-top} rx={10} fill="#f2b632" />
      <rect x={-70} y={top} width={36} height={-top} fill="#ffd86a" opacity={0.7} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={-40 + k * 26} cy={-10 - ((f * 3 + k * 23) % Math.max(20, -top - 20))} r={5} fill="#fff" opacity={0.7} />)}
      {nivel > 0.3 && <g>
        <path d={`M-84,${top + 4} q-6,-40 24,-46 q10,-30 40,-20 q20,-26 50,-6 q30,-10 40,20 q20,10 14,52 Z`} fill="#fffaf0" {...P} strokeWidth={5} />
        <path d={`M-60,${top + 4} q0,${30 + Math.sin(f / 6) * 8} 10,${40 + Math.sin(f / 6) * 8} q10,-10 10,-40`} fill="#fffaf0" stroke={INK} strokeWidth={4} />
      </g>}
      {cara && <g transform="translate(0,-70)"><Ojitos sep={34} r={18} tipo={ojos} piel="#f2b632" /><Boquita y={42} tipo={boca} w={20} /></g>}
      <path d="M-62,-160 L-62,-20" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
    </g>
  );
};
/** Alberca en perspectiva: azulejos, escalerita y agua (nivel 0-1, cerveza 0-1 = qué tan amarilla) */
const Alberca: React.FC<{ nivel: number; cerveza?: number; children?: React.ReactNode; delante?: React.ReactNode }> = ({ nivel, cerveza = 0, children, delante }) => {
  const f = useCurrentFrame();
  const y0 = 900, y1 = 1640, yw = y1 - (y1 - y0) * nivel;
  const agua = mixC('#4ab8f0', '#e8a420', cerveza);
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={1300} fill="#8ad8ff" />
      <circle cx={160} cy={700} r={90} fill="#ffd23f" {...P} />
      {[[-100, 650], [300, 700], [700, 660]].map(([x, y], i) => <g key={i} transform={`translate(${x + ((f * 0.5) % 200)},${y})`}>{[[-40, 0, 40], [0, -20, 50], [40, 0, 40]].map(([a, b, r], j) => <circle key={j} cx={a} cy={b} r={r} fill="#fff" />)}</g>)}
      <rect x={-400} y={800} width={1880} height={1400} fill="#f4e0c0" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-400 + i * 140} y1={800} x2={-400 + i * 140} y2={880} stroke="#d8c4a0" strokeWidth={4} />)}
      <path d={`M-100,${y0} L1180,${y0} L1180,${y1} L-100,${y1} Z`} fill="#c8eaff" {...P} />
      {Array.from({ length: 12 }).map((_, i) => <line key={'v' + i} x1={-100 + i * 110} y1={y0} x2={-100 + i * 110} y2={y1} stroke="#9ad0f0" strokeWidth={3} />)}
      {Array.from({ length: 7 }).map((_, i) => <line key={'h' + i} x1={-100} y1={y0 + i * 110} x2={1180} y2={y0 + i * 110} stroke="#9ad0f0" strokeWidth={3} />)}
      {children}
      <path d={`M-100,${yw} Q${140},${yw - 16 * Math.sin(f / 6)} 380,${yw} T860,${yw} T1340,${yw} L1180,${y1} L-100,${y1} Z`} fill={agua} opacity={0.78} />
      <path d={`M-100,${yw} Q140,${yw - 16 * Math.sin(f / 6)} 380,${yw} T860,${yw} T1340,${yw}`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.8} />
      {cerveza > 0.3 && Array.from({ length: 8 }).map((_, k) => <circle key={k} cx={-40 + k * 150} cy={yw + 30 + ((f * 2 + k * 37) % Math.max(40, y1 - yw - 60))} r={7} fill="#fff" opacity={0.6} />)}
      {/* escalerita */}
      <g stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round"><path d="M980,820 L980,1020 M1060,820 L1060,1020 M980,880 L1060,880 M980,950 L1060,950" /></g>
      <g stroke="#c8ccd8" strokeWidth={7} fill="none" strokeLinecap="round"><path d="M980,820 L980,1020 M1060,820 L1060,1020 M980,880 L1060,880 M980,950 L1060,950" /></g>
      {delante}
    </g>
  );
};
const mixC = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
};
/** Flotador de dona */
const Dona: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={170} ry={60} fill="#ff7aa8" {...P} /><ellipse rx={80} ry={24} fill="#4ab8f0" {...P} strokeWidth={4} />
    {[-120, -60, 60, 120].map((a, i) => <rect key={i} x={a} y={-30 + (i % 2) * 20} width={18} height={6} rx={3} fill={['#ffd23f', '#fff', '#7ed957', '#6ec8ff'][i]} transform={`rotate(${i * 40},${a},${-30 + (i % 2) * 20})`} />)}
  </g>
);
/** Villano acetaldehído: molécula con antifaz y capa */
const Villano: React.FC<{ x: number; y: number; s?: number; r?: number; golpe?: number }> = ({ x, y, s = 1, r = 0, golpe = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      <path d={`M-40,-10 Q-120,${80 + Math.sin(f / 4) * 14} -90,140 L40,60 Z`} fill="#6a1a8a" {...P} />
      <path d="M-30,0 L30,0" stroke={INK} strokeWidth={10} />
      <Bola x={-40} y={0} r={46} c="#3a3a4a" /><Bola x={40} y={-6} r={42} c="#3a3a4a" />
      <Bola x={90} y={-50} r={30} c="#ff4a5a" />
      {[[-80, -40], [-80, 40], [-30, 50]].map(([a, b], i) => <Bola key={i} x={a} y={b} r={16} c="#f4f6f8" w={3} />)}
      <path d="M-90,-26 Q-40,-46 10,-26 Q-10,0 -40,-6 Q-70,0 -90,-26 Z" fill="#1d191a" />
      <circle cx={-64} cy={-22} r={8} fill="#fff" /><circle cx={-20} cy={-22} r={8} fill="#fff" />
      <path d="M-70,24 Q-44,10 -18,24" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <g transform={`translate(${70 + golpe * 60},40)`}><circle r={26} fill="#3a3a4a" {...P} strokeWidth={4} /><path d="M-10,-12 L-10,12 M2,-14 L2,12 M14,-12 L14,10" stroke="#fff" strokeWidth={3} opacity={0.5} /></g>
    </g>
  );
};
/** Acetato inofensivo: molécula con aureola y sonrisa */
const Angel: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 8) * 10}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={-90} rx={60} ry={14} fill="none" stroke="#ffd23f" strokeWidth={10} />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 50},0 q${sd * 70},-50 ${sd * 100},10 q${sd * -40},10 ${sd * -100},10 Z`} fill="#fff" {...P} strokeWidth={4} />)}
      <Bola x={-30} y={0} r={42} c="#a8e0ff" /><Bola x={34} y={0} r={42} c="#a8e0ff" />
      <Ojitos y={-6} sep={30} r={12} tipo="feliz" piel="#a8e0ff" /><Boquita y={22} tipo="sonrisa" w={14} />
    </g>
  );
};
/** Lavabo de cocina con montaña de tarros sucios */
const Fregadero: React.FC<{ pila: number }> = ({ pila }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#e8d8b8" />
      {Array.from({ length: 10 }).map((_, i) => Array.from({ length: 8 }).map((_, j) => <rect key={i + '-' + j} x={-100 + i * 140} y={560 + j * 100} width={130} height={90} fill="#f4ecd8" stroke="#d8c8a8" strokeWidth={4} />))}
      <rect x={-200} y={1340} width={1480} height={600} fill="#8a5e3a" {...P} />
      <rect x={-200} y={1300} width={1480} height={50} fill="#c8ccd8" {...P} />
      <rect x={300} y={1260} width={520} height={90} rx={20} fill="#9aa0b8" {...P} />
      <path d="M560,1260 L560,1100 Q560,1060 620,1060 L660,1060" fill="none" stroke={INK} strokeWidth={30} /><path d="M560,1260 L560,1100 Q560,1060 620,1060 L660,1060" fill="none" stroke="#c8ccd8" strokeWidth={18} />
      {Array.from({ length: Math.round(pila) }).map((_, k) => <Tarro key={k} x={150 + (k % 4) * 60 + (Math.floor(k / 4) % 2) * 30} y={1300 - Math.floor(k / 4) * 110} s={0.6} r={(k % 3 - 1) * 12} nivel={0.1} cara={k % 5 === 0} ojos="cerrados" boca="plana" />)}
      {[0, 1, 2, 3, 4].map((k) => <circle key={'b' + k} cx={420 + k * 60 + Math.sin(f / 5 + k) * 10} cy={1240 - ((f * 3 + k * 30) % 160)} r={14 + (k % 2) * 8} fill="#fff" fillOpacity={0.6} stroke="#9ad0f0" strokeWidth={3} />)}
    </g>
  );
};
/** Hígado lavaplatos: hígado con mandil, guantes amarillos y (opcional) lentes de abuelito */
const HigadoChef: React.FC<{ x: number; y: number; s?: number; mayor?: boolean; tallar?: number }> = ({ x, y, s = 1, mayor = false, tallar = 1 }) => {
  const f = useCurrentFrame();
  const t = Math.sin(f * (mayor ? 0.12 : 0.5)) * 30 * tallar;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform="scale(2.2)"><Higado x={0} y={0} s={1} ojos={mayor ? 'sueño' : 'feliz'} boca={mayor ? 'plana' : 'sonrisa'} /></g>
      <path d="M-120,30 L120,30 L100,200 L-100,200 Z" fill="#fff" {...P} /><path d="M-80,30 L-60,-40 M80,30 L60,-40" stroke="#fff" strokeWidth={10} />
      <rect x={-50} y={100} width={100} height={60} rx={10} fill="none" stroke="#d8ccb0" strokeWidth={6} />
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 200 + (sd > 0 ? t : 0)},${60 + (sd < 0 ? t * 0.3 : 0)})`}><circle r={40} fill="#ffd23f" {...P} />{[-20, -5, 10].map((a) => <rect key={a} x={a - 6} y={-62} width={14} height={30} rx={7} fill="#ffd23f" stroke={INK} strokeWidth={4} />)}</g>)}
      {mayor && <g><path d="M-120,-70 L60,-70" stroke={INK} strokeWidth={5} /><circle cx={-74} cy={-70} r={30} fill="none" stroke={INK} strokeWidth={6} /><circle cx={-6} cy={-70} r={30} fill="none" stroke={INK} strokeWidth={6} /></g>}
      {mayor && <path d="M-150,-120 q-14,-20 0,-40 M150,-110 q14,-20 0,-40" stroke="#6ec8ff" strokeWidth={6} fill="none" strokeLinecap="round" />}
    </g>
  );
};
/** Uva que se convierte en pasa (d 0-1) */
const Uva: React.FC<{ x: number; y: number; s?: number; d: number }> = ({ x, y, s = 1, d }) => {
  const c = mixC('#9a5ad8', '#5a2a3a', d);
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 - 0.35 * d)})`}>
      <path d="M0,-150 q20,-40 60,-50" fill="none" stroke="#5a3a22" strokeWidth={14} strokeLinecap="round" />
      <ellipse rx={120} ry={140} fill={c} {...P} />
      {d > 0.2 && [[-60, -60, 40], [30, -80, 50], [-80, 30, 50], [40, 20, 60], [-20, 90, 50]].map(([a, b, w], i) => <path key={i} d={`M${a - w / 2},${b} q${w / 4},${-16 * d} ${w / 2},0 t${w / 2},0`} fill="none" stroke={INK} strokeWidth={5} opacity={d} />)}
      <ellipse cx={-50} cy={-70} rx={26} ry={14} fill="#fff" opacity={0.4 * (1 - d)} />
      <Ojitos y={-10} sep={40} r={22} tipo={d > 0.5 ? 'susto' : 'feliz'} piel={c} /><Boquita y={40} tipo={d > 0.5 ? 'o' : 'sonrisa'} w={20} />
    </g>
  );
};
/** Boca-desierto: lengua con arena, cactus, rodadora y sol */
const BocaDesierto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#7a1a2a" />
      <path d="M-100,760 Q540,560 1180,760 L1180,820 Q540,640 -100,820 Z" fill="#fff" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={20 + i * 130} y1={700 - Math.sin((i / 8) * Math.PI) * 120} x2={20 + i * 130} y2={760 - Math.sin((i / 8) * Math.PI) * 120} stroke={INK} strokeWidth={4} />)}
      <path d="M-100,1600 Q540,1760 1180,1600 L1180,1520 Q540,1680 -100,1520 Z" fill="#fff" {...P} />
      <path d="M-60,1500 Q540,900 1140,1500 Z" fill="#f0a878" {...P} />
      <path d="M-60,1500 Q540,1100 1140,1500 Z" fill="#e8c890" opacity={0.9} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={100 + rnd(i) * 880} cy={1300 + rnd(i + 3) * 180} r={4} fill="#c8a060" />)}
      <circle cx={820} cy={980} r={70} fill="#ffd23f" opacity={0.9} /><circle cx={820} cy={980} r={130} fill="#ffd23f" opacity={0.2} />
      {/* cactus */}
      <g transform="translate(380,1330)">
        <rect x={-30} y={-220} width={60} height={220} rx={30} fill="#4caf50" {...P} />
        <path d="M-30,-110 L-80,-110 L-80,-170" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" /><path d="M-30,-110 L-80,-110 L-80,-170" fill="none" stroke="#4caf50" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30,-80 L80,-80 L80,-140" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" /><path d="M30,-80 L80,-80 L80,-140" fill="none" stroke="#4caf50" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        <Ojitos y={-160} sep={20} r={10} tipo="susto" piel="#4caf50" />
      </g>
      {/* rodadora */}
      <g transform={`translate(${((f * 8) % 1400) - 200},1360) rotate(${f * 10})`}>{Array.from({ length: 8 }).map((_, i) => <ellipse key={i} rx={50} ry={20} fill="none" stroke="#8a6a3a" strokeWidth={5} transform={`rotate(${i * 22})`} />)}</g>
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // La cruda no empeora con los años:
  const f = useCurrentFrame();
  if (f < 36) return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 36], [1.0, 1.15])}>
        <Fiesta>
          <Persona r={SOFI} x={200} y={1200} s={0.62} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={brindaD} />
          <Persona r={CHEMA} x={880} y={1200} s={0.62} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-240, 40], m: [-200, -150], mano: 'puño' }} brazoD={abajoD} />
          <Persona r={LEO40} x={540} y={1160} s={0.78} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4] }} brazoI={abajoI} brazoD={brindaD} />
          <Tarro x={540 + 0.78 * 200} y={1160 - 0.78 * 120} s={0.55} r={-10} />
        </Fiesta>
      </Cam>
    </Stage>
  );
  return (
    <Stage colores={['#ffd04a', '#4a2a08']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [36, 75], [1000, 960])} s={ip(f, [36, 46, 75], [2.4, 1.6, 1.7])}>
        <Recamara hora={0.4} camaY={1300}>
          <Persona r={LEO40} x={540} y={1180} s={0.8} cabeza={{ boca: 'ondulada', cejas: 'cansado', mira: [0, -0.3], parpado: 0.5, ojeras: 1 }} brazoI={cabezaI} brazoD={abajoD} />
          <Hielo x={540} y={1180 - 0.8 * 420} s={0.7} />
          <Cobija y={1300} c="#3f6fae" />
          <Tarro x={860} y={1260} s={0.5} r={80} nivel={0.05} ojos="cerrados" boca="plana" />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // los estudios dicen lo contrario.
  const f = useCurrentFrame();
  const t = lin(f, [4, 50], [0, 1]);
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={1} cy={1100}>
      <rect x={110} y={680} width={860} height={860} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={220} y={1400} w={660} h={560} />
      <path d={`M220,${1400 - 520 * 0.3} L${220 + 660 * Math.min(1, t * 1.3)},${1400 - 520 * (0.3 + 0.5 * Math.min(1, t * 1.3))}`} stroke="#c8ccd8" strokeWidth={10} strokeDasharray="20 16" strokeLinecap="round" />
      <path d={Array.from({ length: Math.max(2, Math.floor(40 * t)) }).map((_, i) => { const u = i / 40; return `${i ? 'L' : 'M'}${(220 + u * 660).toFixed(1)},${(1400 - 520 * (0.85 - 0.65 * u)).toFixed(1)}`; }).join(' ')} fill="none" stroke="#e8303a" strokeWidth={12} strokeLinecap="round" />
      {[20, 30, 40, 50, 60].map((a, i) => <Cifra key={a} x={260 + i * 150} y={1470} texto={String(a)} s={0.4} />)}
      <Tache x={760} y={940} s={pop(f, 30)} />
      <Callout x={330} y={970} tx={420} ty={820} t="Crudas" o={pop(f, 10)} s={1.2} />
      <Impacto x={760} y={940} t={(f - 30) / 14} r={240} c="#fff" />
    </Info>
  );
};

const P3: React.FC = () => { // Pero entonces, ¿por qué a los cuarenta
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 65], [1.05, 1.15])}>
        <Recamara hora={0.4} camaY={1320}>
          <Persona r={LEO40} x={540} y={1180} s={0.82} cabeza={{ boca: 'triste', cejas: 'cansado', mira: [0.4, -0.3], parpado: 0.4, ojeras: 1 }} brazoI={cabezaI} brazoD={abajoD} />
          <Cobija y={1320} c="#3f6fae" />
          <g transform="translate(860,820)"><rect x={-90} y={-40} width={180} height={90} rx={14} fill="#ff9ab0" {...P} /><rect x={-90} y={-40} width={180} height={24} fill="#fff" {...P} strokeWidth={4} />
            <Cifra x={0} y={-90} texto="40" s={0.7 * pop(f, 6)} /></g>
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // juras que te pega el doble?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff6a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 58], [1.5, 1.65])}>
        <Recamara hora={0.4} camaY={1320}>
          <Persona r={LEO40} x={540} y={1180} s={0.82} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], ojeras: 1, sudor: 1 }} brazoI={abajoI} brazoD={{ e: [240, 0], m: [230, -200], mano: 'abierta' }} />
          <Cifra x={690} y={790} texto="×2" s={1.1 * pop(f, 8)} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Imagina tu cuerpo como una alberca.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8ad8ff', '#0a3050']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 68], [1.25, 1.0])}>
        <Alberca nivel={0.75}>
          <Dona x={460} y={1100 + Math.sin(f / 8) * 10} s={1} />
          <Persona r={LEO40} x={460} y={1000 + Math.sin(f / 8) * 10} s={0.6} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.4, -0.2] }} brazoI={{ e: [-230, 40], m: [-300, -80], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [300, -80], mano: 'abierta' }} />
        </Alberca>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // A los veinte está llena de agua;
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8ad8ff', '#0a3050']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.05}>
        <Alberca nivel={0.92}>
          <Persona r={LEO20} x={500} y={1000 + Math.sin(f / 8) * 12} s={0.62} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-240, 0], m: [-320, -160], mano: 'abierta' }} brazoD={{ e: [240, 0], m: [320, -160], mano: 'abierta' }} />
        </Alberca>
        <Cifra x={860} y={960} texto="20" s={0.9 * pop(f, 4)} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // a los cuarenta, un poco más vacía,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8ad8ff', '#0a3050']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.05}>
        <Alberca nivel={lin(f, [0, 40], [0.92, 0.45])}>
          <Persona r={LEO40} x={500} y={ip(f, [0, 40], [1000, 1190])} s={0.62} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0.8] }} brazoI={abajoI} brazoD={abajoD} />
        </Alberca>
        <Cifra x={860} y={960} texto="40" s={0.9 * pop(f, 4)} />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // y con menos músculo.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a6a', '#3a0a08']} tarjeta={false} s={1} cy={1100}>
      <Musculito x={300} y={1150} s={1.6 * pop(f, 0)} pose="flexiona" />
      <Musculito x={780} y={1170} s={1.15 * pop(f, 6)} pose="normal" seed={2} />
      <Cifra x={300} y={1520} texto="20" s={0.6} /><Cifra x={780} y={1520} texto="40" s={0.6} />
      <Callout x={780} y={1100} tx={760} ty={760} t="Masa muscular" o={pop(f, 14)} s={1.1} />
    </Info>
  );
};

const P9: React.FC = () => { // Así que la misma cerveza
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 45], [1.3, 1.1])} cy={1100}>
      <Tarro x={540} y={1300} s={2.2 * pop(f, 0)} ojos="feliz" boca="grande" />
      {[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2 + f / 20; return <circle key={k} cx={540 + Math.cos(a) * 380} cy={1050 + Math.sin(a) * 300} r={10} fill="#ffd23f" opacity={0.7} />; })}
    </Info>
  );
};

const P10: React.FC = () => { // queda más concentrada en tu sangre.
  const f = useCurrentFrame();
  const vierte = lin(f, [0, 30], [0, 1]);
  const Mini: React.FC<{ x: number; nivel: number; edad: string; cerv: number }> = ({ x, nivel, edad, cerv }) => {
    const y1 = 1560, h = 500, yw = y1 - h * nivel;
    return (
      <g>
        <rect x={x - 200} y={y1 - h} width={400} height={h} rx={20} fill="#c8eaff" {...P} />
        <rect x={x - 194} y={yw} width={388} height={y1 - yw - 6} rx={14} fill={mixC('#4ab8f0', '#e8a420', cerv)} opacity={0.85} />
        <Tarro x={x + 120} y={y1 - h - 30} s={0.55} r={-110 * vierte} nivel={1 - vierte} ojos="feliz" boca="o" />
        {vierte > 0.1 && vierte < 1 && <path d={`M${x + 40},${y1 - h - 60} Q${x + 10},${y1 - h} ${x},${yw}`} fill="none" stroke="#f2b632" strokeWidth={22} strokeLinecap="round" />}
        <Cifra x={x} y={y1 + 80} texto={edad} s={0.55} />
      </g>
    );
  };
  return (
    <Info c={['#ff9a4a', '#3a1408']} tarjeta={false} s={1} cy={1100}>
      <Mini x={300} nivel={0.85} edad="20" cerv={0.25 * vierte} />
      <Mini x={780} nivel={0.5} edad="40" cerv={0.6 * vierte} />
      <Callout x={780} y={1400} tx={680} ty={880} t="Más concentrada" o={pop(f, 34)} s={1.1} />
    </Info>
  );
};

const P11: React.FC = () => { // Luego entra tu hígado,
  const f = useCurrentFrame();
  const abre = lin(f, [0, 12], [0, 1]);
  return (
    <Stage colores={['#e8d8b8', '#5a4a2a']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.1}>
        <Fregadero pila={4} />
        {/* puerta que se abre de una patada */}
        <rect x={700} y={700} width={320} height={640} fill="#3a2a1e" {...P} />
        <g transform={`translate(700,700) scale(${1 - 0.8 * abre},1)`}><rect x={0} y={0} width={320} height={640} fill="#a8774e" {...P} /><circle cx={280} cy={330} r={18} fill="#ffd23f" {...P} strokeWidth={4} /></g>
        <HigadoChef x={ip(f, [8, 40], [1000, 820])} y={1050} s={0.85 * pop(f, 6)} />
        <Impacto x={860} y={1000} t={(f - 6) / 14} r={300} c="#fff" />
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // el que lava los platos de la fiesta.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e8d8b8', '#5a4a2a']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 65], [1.15, 1.05])}>
        <Fregadero pila={12} />
        <HigadoChef x={600} y={1000} s={0.9} />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Sus enzimas convierten el alcohol
  const f = useCurrentFrame();
  return (
    <Info c={['#b07aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 12], [2, 1])} cy={1100}>
      <Hepatocito>
        <Enzima x={420} y={1060} s={1.4} vel={0.7} />
        {[0, 1, 2, 3].map((k) => <Etanol key={k} x={760 - ((f * 5 + k * 70) % 280)} y={1050 + (k % 2) * 30} s={1} />)}
      </Hepatocito>
      <Callout x={420} y={1000} tx={460} ty={720} t="Enzima" o={pop(f, 10)} s={1.1} />
      <Callout x={700} y={1060} tx={760} ty={1680} t="Alcohol" o={pop(f, 22)} s={1.1} />
    </Info>
  );
};

const P14: React.FC = () => { // en acetaldehído,
  const f = useCurrentFrame();
  return (
    <Info c={['#6a1a8a', '#140820']} tarjeta={false} s={ip(f, [0, 39], [1.2, 1.0])} cy={1100}>
      <Villano x={540} y={1100} s={2 * pop(f, 0)} r={Math.sin(f / 5) * 5} />
      <Impacto x={540} y={1100} t={f / 14} r={420} c="#ffd23f" />
      <Callout x={600} y={1000} tx={700} ty={700} t="Acetaldehído" o={pop(f, 8)} s={1.2} />
    </Info>
  );
};

const P15: React.FC = () => { // una sustancia tóxica que te revuelve el estómago,
  const f = useCurrentFrame();
  const golpe = Math.max(0, Math.sin(f / 4));
  const [sx, sy] = shake(f, 4 * golpe);
  return (
    <Info c={['#7ab83a', '#142008']} tarjeta={false} s={1} cy={1100}>
      <g transform={`translate(${680 + sx},${1180 + sy}) scale(1.8) rotate(${Math.sin(f / 3) * 8})`}><Estomago ojos="susto" boca="o" amasa={1} /></g>
      <Villano x={260} y={1000} s={1.3} golpe={golpe} />
      {[0, 1, 2].map((k) => { const a = f / 6 + k * 2.1; return <path key={k} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} transform={`translate(${680 + Math.cos(a) * 200},${820 + Math.sin(a) * 40})`} />; })}
    </Info>
  );
};

const P16: React.FC = () => { // y después en algo inofensivo.
  const f = useCurrentFrame();
  const t = lin(f, [6, 30], [0, 1]);
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={1} cy={1100}>
      <g opacity={1 - t}><Villano x={540} y={1100} s={1.6} /></g>
      <Angel x={540} y={1100} s={1.8 * t} o={t} />
      <Enzima x={240} y={1420} s={1} vel={0.6} />
      {t > 0.95 && <Palomita x={820} y={800} s={pop(f, 30)} />}
      <Callout x={540} y={1100} tx={700} ty={1560} t="Acetato" o={pop(f, 30)} s={1.2} />
    </Info>
  );
};

const P17: React.FC = () => { // Con los años, ese lavaplatos trabaja más lento.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e8d8b8', '#5a4a2a']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 100], [1.05, 1.15])}>
        <Fregadero pila={Math.min(19, 12 + f / 12)} />
        <HigadoChef x={600} y={1000} s={0.9} mayor tallar={0.6} />
        <Reloj x={900} y={680} r={80} hora={1 + f / 20} />
      </Cam>
    </Stage>
  );
};

/** Puerta del baño con figuritas (sin texto) */
const PuertaBano: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-150} y={-320} width={300} height={620} fill="#6ec8c0" {...P} />
    <rect x={-60} y={-260} width={120} height={120} rx={14} fill="#fff" {...P} strokeWidth={4} />
    <circle cx={-26} cy={-230} r={12} fill={INK} /><path d="M-40,-150 L-26,-210 L-12,-150 Z" fill={INK} />
    <circle cx={26} cy={-230} r={12} fill={INK} /><rect x={16} y={-212} width={20} height={60} rx={6} fill={INK} />
    <circle cx={110} cy={0} r={16} fill="#ffd23f" {...P} strokeWidth={4} />
  </g>
);
const P18: React.FC = () => { // Y encima, el alcohol te hace ir al baño una y otra vez:
  const f = useCurrentFrame();
  const vuelta = Math.floor(f / 28), u = (f % 28) / 28;
  const va = vuelta % 2 === 0;
  const x = va ? ip(u, [0, 1], [250, 760]) : ip(u, [0, 1], [760, 250]);
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1}>
        <Fiesta>
          <PuertaBano x={860} y={1130} />
          <Persona r={LEO40} x={x} y={1180 - Math.abs(Math.sin(f / 3)) * 30} s={0.7} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [va ? 1 : -1, 0], sudor: 1 }} brazoI={{ e: [-200, 160], m: [-60, 250], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [60, 250], mano: 'abierta' }} />
          <Tarro x={x + (va ? -160 : 160)} y={1200} s={0.4} r={va ? -20 : 20} />
          <Cifra x={200} y={820} texto={String(Math.min(9, 1 + vuelta))} s={0.9} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // te deshidrata.
  const f = useCurrentFrame();
  return (
    <Info c={['#c8a070', '#3a2410']} tarjeta={false} s={1} cy={1100}>
      <Uva x={540} y={1100} s={1.8} d={lin(f, [4, 34], [0, 1])} />
      {[0, 1, 2, 3].map((k) => { const t = ((f / 20 + k / 4) % 1); return <Gota key={k} x={420 + k * 80} y={1300 + t * 300} s={2} o={1 - t} />; })}
    </Info>
  );
};

const P20: React.FC = () => { // Por eso amaneces con la boca seca
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7a1a2a', '#2a0808']} bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 12, 58], [2.2, 1.0, 1.05])}>
        <BocaDesierto />
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // y la cabeza a punto de explotar.
  const f = useCurrentFrame();
  const inf = lin(f, [0, 60], [0, 1]);
  const [sx, sy] = shake(f, 2 + 4 * inf);
  return (
    <Stage colores={['#ff6a4a', '#3a0808']} bokeh={false}>
      <Cam cx={540 + sx} cy={960 + sy} s={1.6}>
        <Recamara hora={0.4} camaY={1320}>
          <g transform={`translate(540,${1180 - 0.82 * 200}) scale(${1 + 0.18 * inf}) translate(-540,${-(1180 - 0.82 * 200)})`}>
            <Persona r={LEO40} x={540} y={1180} s={0.82} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], ojeras: 1, sudor: 1 }} brazoI={cabezaI} brazoD={{ e: [230, 40], m: [110, -200], mano: 'abierta' }} />
          </g>
          {/* venas palpitando */}
          {[-1, 1].map((sd) => <path key={sd} d={`M${540 + sd * 100},${1180 - 0.82 * 330} q${sd * 20},20 0,40 q${sd * -20},20 0,40`} fill="none" stroke="#e8303a" strokeWidth={8 + 4 * Math.abs(Math.sin(f / 3))} strokeLinecap="round" />)}
          {/* mecha */}
          <path d={`M540,${1180 - 0.82 * 420 - 30} q30,-40 0,-80`} fill="none" stroke={INK} strokeWidth={8} />
          <circle cx={540} cy={1180 - 0.82 * 420 - 110 + inf * 60} r={18 + 6 * Math.sin(f)} fill="#ffd23f" />
          <circle cx={540} cy={1180 - 0.82 * 420 - 110 + inf * 60} r={34} fill="#ff6a3c" opacity={0.5} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // Aun así,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 24], [1.3, 1.4])}>
        <Fiesta mesa={false}>
          <Persona r={LUPE} x={540} y={1160} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [200, -150], mano: 'señala' }} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // un estudio con más de cincuenta mil daneses
  const f = useCurrentFrame();
  const n = Math.floor(lin(f, [0, 60], [0, 60]));
  return (
    <Info c={['#c8303a', '#2a0808']} tarjeta={false} s={1} cy={1100}>
      <g transform="translate(540,760)"><rect x={-180} y={-90} width={360} height={180} rx={10} fill="#c8102e" {...P} /><rect x={-80} y={-90} width={40} height={180} fill="#fff" /><rect x={-180} y={-20} width={360} height={40} fill="#fff" /><rect x={-180} y={-90} width={360} height={180} rx={10} fill="none" {...P} /></g>
      {Array.from({ length: n }).map((_, i) => { const x = 160 + (i % 10) * 84, y = 1000 + Math.floor(i / 10) * 100; return <g key={i} transform={`translate(${x},${y})`}><circle cy={-26} r={18} fill={['#f1b38a', '#d9a273', '#c8885a', '#f0c8a0'][i % 4]} stroke={INK} strokeWidth={3} /><path d="M-24,20 Q-24,-6 0,-6 Q24,-6 24,20 Z" fill={['#3f6fae', '#ff5aa0', '#7ed957', '#ffd23f'][i % 4]} stroke={INK} strokeWidth={3} /></g>; })}
      <Cifra x={540} y={1650} texto="51 645" s={0.8 * pop(f, 30)} />
    </Info>
  );
};

const P24: React.FC = () => { // encontró que las crudas fuertes son menos frecuentes con la edad.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1} cy={1100}>
      <rect x={100} y={640} width={880} height={940} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={200} y={1420} w={700} h={640} />
      {ODDS.map((v, i) => { const h = 600 * (v / 7) * lin(f, [6 + i * 8, 34 + i * 8], [0, 1]); return <g key={i}>
        <rect x={240 + i * 130} y={1420 - h} width={90} height={h} rx={10} fill={['#e8303a', '#ff6a4a', '#ff9a3c', '#ffc040', '#7ed957'][i]} {...P} strokeWidth={4} />
        <Cifra x={285 + i * 130} y={1490} texto={EDADES[i]} s={0.36} />
      </g>; })}
      <Callout x={285} y={900} tx={420} ty={760} t="Crudas fuertes" o={pop(f, 20)} s={1.2} />
    </Info>
  );
};

const P25: React.FC = () => { // Y otro en los Países Bajos
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8ff', '#0a2040']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 48], [1.0, 1.08])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#8ad0ff" />
        <path d="M-400,1250 Q540,1180 1480,1250 L1480,2300 L-400,2300 Z" fill="#7ed957" {...P} />
        {Array.from({ length: 18 }).map((_, i) => { const x = -60 + i * 70, y = 1400 + (i % 3) * 60; return <g key={i}><line x1={x} y1={y} x2={x} y2={y + 80} stroke="#2f7a3a" strokeWidth={8} /><path d={`M${x - 22},${y} Q${x - 22},${y - 50} ${x},${y - 30} Q${x + 22},${y - 50} ${x + 22},${y} Q${x},${y + 16} ${x - 22},${y} Z`} fill={['#ff4a5a', '#ffd23f', '#ff5aa0'][i % 3]} stroke={INK} strokeWidth={4} /></g>; })}
        <g transform="translate(800,1020)">
          <path d="M-90,240 L-60,-60 L60,-60 L90,240 Z" fill="#c8a070" {...P} /><path d="M-70,-60 L0,-140 L70,-60 Z" fill="#8a4a2a" {...P} />
          <rect x={-26} y={150} width={52} height={90} rx={20} fill="#5a3a22" {...P} />
          <g transform={`translate(0,-70) rotate(${f * 2})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-20} y={-260} width={40} height={240} fill="#f4f1ea" {...P} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <line key={k} x1={-20} y1={-240 + k * 56} x2={20} y2={-240 + k * 56} stroke={INK} strokeWidth={3} />)}</g>)}<circle r={20} fill="#5a3a22" {...P} /></g>
        </g>
        <Persona r={LUPE} x={360} y={1240} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.2] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [320, -100], mano: 'señala' }} />
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // vio que también se sienten menos intensas.
  const f = useCurrentFrame();
  return (
    <Info c={['#9a7ad8', '#1a1030']} tarjeta={false} s={1} cy={1100}>
      <g transform="translate(300,960) scale(0.6)"><Persona r={LEO20} x={0} y={0} s={1} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0], ojeras: 1, sudor: 1 }} brazoI={cabezaI} brazoD={abajoD} /></g>
      <g transform="translate(780,960) scale(0.6)"><Persona r={LEO40} x={0} y={0} s={1} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 0] }} brazoI={abajoI} brazoD={abajoD} /></g>
      <Dial x={300} y={1480} s={1} v={lin(f, [0, 30], [0.3, 0.92])} />
      <Dial x={780} y={1480} s={1} v={lin(f, [0, 30], [0.3, 0.45])} />
      <Cifra x={300} y={1570} texto="20" s={0.5} /><Cifra x={780} y={1570} texto="40" s={0.5} />
    </Info>
  );
};

const P27: React.FC = () => { // ¿Por qué?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={950} s={ip(f, [0, 27], [1.6, 1.8])}>
        <Fiesta mesa={false}>
          <Persona r={LEO40} x={540} y={1180} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.5, -0.5] }} brazoI={{ e: [-250, 40], m: [-330, -60], mano: 'abierta' }} brazoD={{ e: [250, 40], m: [330, -60], mano: 'abierta' }} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // Los mayores suelen tomar menos
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 53], [1.0, 1.08])}>
        <Fiesta>
          <Persona r={VALE} x={200} y={1180} s={0.66} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.5, 0] }} brazoI={{ e: [-240, 40], m: [-200, -150], mano: 'puño' }} brazoD={brindaD} />
          <Tarro x={200 + 0.66 * 200} y={1180 - 0.66 * 120} s={0.4} r={10} /><Tarro x={200 - 0.66 * 200} y={1180 - 0.66 * 120} s={0.4} r={-10} />
          <Persona r={LEO20} x={460} y={1200} s={0.66} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.3, -0.3] }} brazoI={{ e: [-240, 40], m: [-200, -150], mano: 'puño' }} brazoD={brindaD} />
          <Tarro x={460 + 0.66 * 200} y={1200 - 0.66 * 120} s={0.4} r={-6} /><Tarro x={460 - 0.66 * 200} y={1200 - 0.66 * 120} s={0.4} r={6} />
          <Persona r={LEO40} x={820} y={1180} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.5, 0] }} brazoI={abajoI} brazoD={{ e: [230, 140], m: [120, 60], mano: 'puño' }} />
          <Vaso x={820 + 0.72 * 120} y={1180 + 0.72 * 60} s={0.7} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P29: React.FC = () => { // y tienen más experiencia.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 57], [1.25, 1.35])}>
        <Fiesta>
          <Persona r={CHEMA} x={330} y={1180} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [300, -60], mano: 'puño' }} />
          <Persona r={LEO40} x={740} y={1180} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -60], mano: 'puño' }} brazoD={abajoD} />
          <Vaso x={330 + 0.75 * 300} y={1180 - 0.75 * 60} s={0.6} /><Vaso x={740 - 0.75 * 300} y={1180 - 0.75 * 60} s={0.6} />
          <Palomita x={540} y={820} s={1.2 * pop(f, 14)} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P30: React.FC = () => { // O sea, a los veinte la cruda era peor…
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 83], [1.05, 1.2])}>
        <Cuarto>
          <Persona r={LEO20} x={540} y={1180} s={0.82} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.3], ojeras: 1, sudor: 1 }} brazoI={cabezaI} brazoD={{ e: [230, 40], m: [110, -200], mano: 'abierta' }} />
          <Cifra x={850} y={800} texto="20" s={0.8 * pop(f, 6)} />
          {[0, 1, 2].map((k) => <Tarro key={k} x={160 + k * 120} y={1640} s={0.35} r={70 + k * 30} nivel={0.05} cara={k === 1} ojos="cerrados" boca="plana" />)}
        </Cuarto>
      </Cam>
    </Stage>
  );
};

const P31: React.FC = () => { // pero te la curabas durmiendo hasta las tres de la tarde.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd04a', '#4a2a08']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 86], [1.1, 1.2])}>
        <Cuarto hora={0.3}>
          <Persona r={LEO20} x={480} y={1300} s={0.8} inclina={-18} cabeza={{ boca: 'sonrisa', cejas: 'normal', dormido: true }} brazoI={abajoI} brazoD={abajoD} />
          <Zzz x={700} y={1000} s={1.3} />
          <Reloj x={830} y={760} r={90} hora={15 + lin(f, [0, 80], [-3, 0])} cara ojos="feliz" />
        </Cuarto>
      </Cam>
    </Stage>
  );
};

const P32: React.FC = () => { // A los cuarenta, tienes junta a las nueve.
  const f = useCurrentFrame();
  const cara = f >= 60;
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={cara ? 500 : 540} cy={cara ? 960 : 1150} s={cara ? ip(f, [60, 127], [1.6, 1.8]) : ip(f, [0, 60], [1.0, 1.1])}>
        <SalaJuntas baja={0.6}>
          <Reloj x={200} y={760} r={90} hora={9} cara ojos="sueño" />
          <Persona r={LEO40} x={500} y={1200} s={0.82} cabeza={{ boca: cara ? 'culpable' : 'ondulada', cejas: cara ? 'arriba' : 'cansado', mira: [0, cara ? 0 : 0.3], parpado: cara ? 0.2 : 0.5, ojeras: 1 }} brazoI={abajoI} brazoD={{ e: [220, 140], m: [120, 80], mano: 'puño' }} />
          <g transform={`translate(${500 + 0.82 * 130},${1200 + 0.82 * 70})`}><path d="M-34,-80 L34,-80 L28,0 L-28,0 Z" fill="#f4f1ea" {...P} strokeWidth={4} /><rect x={-30} y={-76} width={60} height={12} fill="#6b3a1e" />
            {[0, 1].map((k) => <path key={k} d={`M${-10 + k * 20},-96 q-10,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" />)}</g>
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [75, P2, 'destello'], [137, P3, 'barrido'], [202, P4, 'zoom'], [260, P5, 'iris'], [328, P6, 'barrido'],
  [398, P7, 'empuje'], [465, P8, 'barrido'], [512, P9, 'destello'], [557, P10, 'zoom'], [626, P11, 'barrido'], [668, P12, 'barrido'],
  [733, P13, 'zoom'], [785, P14, 'destello'], [824, P15, 'barrido'], [914, P16, 'iris'], [977, P17, 'barrido'], [1077, P18, 'destello'],
  [1191, P19, 'zoom'], [1229, P20, 'zoom'], [1287, P21, 'destello'], [1358, P22, 'barrido'], [1382, P23, 'barrido'], [1462, P24, 'barrido'],
  [1575, P25, 'fundido'], [1623, P26, 'barrido'], [1704, P27, 'destello'], [1731, P28, 'barrido'], [1784, P29, 'iris'], [1841, P30, 'barrido'],
  [1923, P31, 'fundido'], [2010, P32, 'destello'],
];
const CLAVES = ['cruda', 'contrario.', 'doble?', 'alberca.', 'agua;', 'vacía,', 'músculo.', 'cerveza', 'sangre.', 'hígado,', 'platos', 'acetaldehído,', 'estómago,', 'inofensivo.', 'lento.', 'baño', 'deshidrata.', 'seca', 'explotar.', 'daneses', 'frecuentes', 'Bajos', 'intensas.', 'menos', 'experiencia.', 'peor…', 'tarde.', 'nueve.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
