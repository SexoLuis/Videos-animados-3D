/**
 * ¿La cruda pega más con los años? (2026-12-18, tema elegido por el usuario) — 46,5 s + remate
 * Mito vs. realidad: con la edad baja el agua corporal y el músculo (más alcohol en sangre con las mismas copas) y el
 * hígado trabaja más lento (enzimas), pero Tolstrup et al. (51 645 daneses) y Verster et al. (Utrecht) encontraron
 * crudas menos frecuentes y menos intensas con la edad. Pedido del usuario: ropa nueva y que se vea mejor → vestuario de
 * fiesta nuevo en lib/Reparto.tsx (saco, vestido, navideño, chamarra) y escenario de Año Nuevo con bola disco y fuegos.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Leo (a los 20 y a los 40) con Sofi, Vale, Don Chema y la Dra. Lupe.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos } from '../../lib/Reparto';
import { Cifra, Cobija } from '../../lib/Utileria';
import { SalaJuntas } from '../../lib/Lugares';
import { Reloj, Recamara } from '../../lib/Escenarios';
import { Musculito } from '../../lib/Escenas2';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Ejes } from '../../lib/Ciencia';
import { Higado } from '../../lib/Mujeres';
import tiempos from './tiempos.json';

export const TOTAL = 1448;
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
          <Copa x={540 + 0.78 * 200} y={1160 - 0.78 * 150 + 10} s={0.6} />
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

const P3: React.FC = () => { // Pero lo raro es que a los cuarenta
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 61], [1.05, 1.15])}>
        <Recamara hora={0.4} camaY={1320}>
          <Persona r={LEO40} x={540} y={1180} s={0.82} cabeza={{ boca: 'triste', cejas: 'cansado', mira: [0.4, -0.3], parpado: 0.4, ojeras: 1 }} brazoI={cabezaI} brazoD={abajoD} />
          <Cobija y={1320} c="#3f6fae" />
          {/* pastel con 40 */}
          <g transform="translate(860,820)"><rect x={-90} y={-40} width={180} height={90} rx={14} fill="#ff9ab0" {...P} /><rect x={-90} y={-40} width={180} height={24} fill="#fff" {...P} strokeWidth={4} />
            <Cifra x={0} y={-90} texto="40" s={0.7 * pop(f, 6)} /></g>
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // juras que te pega el doble.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff6a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 62], [1.5, 1.65])}>
        <Recamara hora={0.4} camaY={1320}>
          <Persona r={LEO40} x={540} y={1180} s={0.82} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], ojeras: 1, sudor: 1 }} brazoI={abajoI} brazoD={{ e: [240, 0], m: [230, -200], mano: 'abierta' }} />
          <Cifra x={690} y={790} texto="×2" s={1.1 * pop(f, 8)} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Con la edad, tu cuerpo tiene menos agua
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={1} cy={1100}>
      <Tanque x={300} y={1480} nivel={0.68} />
      <Tanque x={780} y={1480} nivel={lin(f, [0, 60], [0.68, 0.52])} />
      <g transform="translate(300,860) scale(0.5)"><Persona r={LEO20} x={0} y={0} s={1} cabeza={{ boca: 'sonrisa', cejas: 'normal' }} brazoI={abajoI} brazoD={abajoD} /></g>
      <g transform="translate(780,860) scale(0.5)"><Persona r={LEO40} x={0} y={0} s={1} cabeza={{ boca: 'ondulada', cejas: 'preocupado' }} brazoI={abajoI} brazoD={abajoD} /></g>
      <Cifra x={300} y={1580} texto="20" s={0.6} /><Cifra x={780} y={1580} texto="40" s={0.6} />
      <Callout x={780} y={1230} tx={640} ty={1660} t="Agua corporal" o={pop(f, 14)} s={1.1} />
    </Info>
  );
};

const P6: React.FC = () => { // y menos músculo.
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

const P7: React.FC = () => { // Así que las mismas copas
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={1250} s={ip(f, [0, 45], [1.3, 1.45])}>
        <Fiesta>
          <Copa x={400} y={1420} s={1.5 * pop(f, 0)} />
          <Copa x={680} y={1420} s={1.5 * pop(f, 6)} />
          <path d="M520,1260 L560,1260 M520,1290 L560,1290" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={pop(f, 14)} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // dejan más alcohol en tu sangre.
  const f = useCurrentFrame();
  const Vena: React.FC<{ y: number; n: number; c: string }> = ({ y, n, c }) => (
    <g>
      <rect x={-200} y={y - 130} width={1480} height={260} fill="url(#cr-sangre)" {...P} />
      <rect x={-200} y={y - 116} width={1480} height={20} fill="#fff" opacity={0.18} />
      {Array.from({ length: 6 }).map((_, k) => <ellipse key={'g' + k} cx={((f * 6 + k * 260) % 1500) - 200} cy={y + (rnd(k) - 0.5) * 140} rx={40} ry={26} fill="#e8303a" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: n }).map((_, k) => <Etanol key={k} x={((f * 5 + k * (1500 / n)) % 1500) - 200} y={y + (rnd(k + 9) - 0.5) * 150} s={0.9} r={f * 2 + k * 40} />)}
      <circle cx={-120} cy={y} r={0} fill={c} />
    </g>
  );
  return (
    <Info c={['#ff7a8a', '#3a0a10']} tarjeta={false} s={1} cy={1100}>
      <Defs />
      <Vena y={860} n={5} c={JOVEN} />
      <Vena y={1360} n={10} c={MAYOR} />
      <Cifra x={110} y={730} texto="20" s={0.5} /><Cifra x={110} y={1230} texto="40" s={0.5} />
      <Callout x={600} y={1360} tx={540} ty={1620} t="Alcohol en sangre" o={pop(f, 14)} s={1.1} />
    </Info>
  );
};

const P9: React.FC = () => { // Además, tu hígado lo procesa más lento:
  const f = useCurrentFrame();
  return (
    <Info c={['#c86a5a', '#2a0a08']} tarjeta={false} s={ip(f, [0, 84], [1.0, 1.1])} cy={1100}>
      {/* banda transportadora con copas que llegan */}
      <rect x={-100} y={1380} width={1280} height={50} rx={25} fill="#4a4a5a" {...P} />
      {Array.from({ length: 12 }).map((_, k) => <circle key={k} cx={-80 + k * 110} cy={1405} r={14} fill="#8a8a9a" stroke={INK} strokeWidth={3} />)}
      {[0, 1, 2, 3].map((k) => <Etanol key={k} x={((f * 1.2 + k * 300) % 1300) - 150} y={1330} s={1.1} />)}
      <g transform="translate(540,1050) scale(2.2)"><Higado x={0} y={0} s={1} ojos="sueño" boca="plana" /></g>
      <Reloj x={850} y={760} r={80} hora={1 + f / 200} />
      <Callout x={540} y={1000} tx={300} ty={760} t="Hígado" o={pop(f, 8)} s={1.3} />
    </Info>
  );
};

const P10: React.FC = () => { // sus enzimas ya no trabajan tan rápido.
  const f = useCurrentFrame();
  return (
    <Info c={['#b07aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 12], [2, 1])} cy={1100}>
      <Hepatocito>
        <Enzima x={330} y={1060} s={1.1} vel={0.9} />
        <Enzima x={740} y={1060} s={1.1} vel={0.25} mayor />
        {[0, 1, 2].map((k) => <Etanol key={k} x={330 + 130 - ((f * 6 + k * 50) % 150)} y={1050} s={0.8} o={0.9} />)}
        {[0, 1, 2, 3, 4].map((k) => <Etanol key={'m' + k} x={890 + k * 40} y={920 + k * 50} s={0.8} />)}
        <Cifra x={330} y={1260} texto="20" s={0.5} /><Cifra x={740} y={1260} texto="40" s={0.5} />
      </Hepatocito>
      <Callout x={330} y={1010} tx={390} ty={720} t="Alcohol deshidrogenasa" o={pop(f, 14)} s={0.95} />
      <Callout x={780} y={1380} tx={700} ty={1680} t="Hepatocito" o={pop(f, 30)} s={1} />
    </Info>
  );
};

const P11: React.FC = () => { // Aun así,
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

const P12: React.FC = () => { // un estudio con más de cincuenta mil daneses
  const f = useCurrentFrame();
  const n = Math.floor(lin(f, [0, 60], [0, 60]));
  return (
    <Info c={['#c8303a', '#2a0808']} tarjeta={false} s={1} cy={1100}>
      {/* bandera danesa */}
      <g transform="translate(540,760)"><rect x={-180} y={-90} width={360} height={180} rx={10} fill="#c8102e" {...P} /><rect x={-80} y={-90} width={40} height={180} fill="#fff" /><rect x={-180} y={-20} width={360} height={40} fill="#fff" /><rect x={-180} y={-90} width={360} height={180} rx={10} fill="none" {...P} /></g>
      {Array.from({ length: n }).map((_, i) => { const x = 160 + (i % 10) * 84, y = 1000 + Math.floor(i / 10) * 100; return <g key={i} transform={`translate(${x},${y})`}><circle cy={-26} r={18} fill={['#f1b38a', '#d9a273', '#c8885a', '#f0c8a0'][i % 4]} stroke={INK} strokeWidth={3} /><path d="M-24,20 Q-24,-6 0,-6 Q24,-6 24,20 Z" fill={['#3f6fae', '#ff5aa0', '#7ed957', '#ffd23f'][i % 4]} stroke={INK} strokeWidth={3} /></g>; })}
      <Cifra x={540} y={1650} texto="51 645" s={0.8 * pop(f, 30)} />
    </Info>
  );
};

const EDADES = ['18', '30', '40', '50', '60+'];
const ODDS = [6.8, 4.8, 3.0, 2.0, 1.0];
const P13: React.FC = () => { // encontró que las crudas fuertes son menos frecuentes con la edad.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1} cy={1100}>
      <rect x={100} y={640} width={880} height={940} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={200} y={1420} w={700} h={640} />
      {ODDS.map((v, i) => { const h = 600 * (v / 7) * lin(f, [6 + i * 6, 30 + i * 6], [0, 1]); return <g key={i}>
        <rect x={240 + i * 130} y={1420 - h} width={90} height={h} rx={10} fill={['#e8303a', '#ff6a4a', '#ff9a3c', '#ffc040', '#7ed957'][i]} {...P} strokeWidth={4} />
        <Cifra x={285 + i * 130} y={1490} texto={EDADES[i]} s={0.36} />
      </g>; })}
      <Callout x={285} y={900} tx={420} ty={760} t="Crudas fuertes" o={pop(f, 20)} s={1.2} />
    </Info>
  );
};

const P14: React.FC = () => { // Y otro en los Países Bajos
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8ff', '#0a2040']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 49], [1.0, 1.08])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#8ad0ff" />
        <path d="M-400,1250 Q540,1180 1480,1250 L1480,2300 L-400,2300 Z" fill="#7ed957" {...P} />
        {/* tulipanes */}
        {Array.from({ length: 18 }).map((_, i) => { const x = -60 + i * 70, y = 1400 + (i % 3) * 60; return <g key={i}><line x1={x} y1={y} x2={x} y2={y + 80} stroke="#2f7a3a" strokeWidth={8} /><path d={`M${x - 22},${y} Q${x - 22},${y - 50} ${x},${y - 30} Q${x + 22},${y - 50} ${x + 22},${y} Q${x},${y + 16} ${x - 22},${y} Z`} fill={['#ff4a5a', '#ffd23f', '#ff5aa0'][i % 3]} stroke={INK} strokeWidth={4} /></g>; })}
        {/* molino */}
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
const P15: React.FC = () => { // vio que también se sienten menos intensas.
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

const P16: React.FC = () => { // ¿Por qué?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={950} s={ip(f, [0, 32], [1.6, 1.8])}>
        <Fiesta mesa={false}>
          <Persona r={LEO40} x={540} y={1180} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.5, -0.5] }} brazoI={{ e: [-250, 40], m: [-330, -60], mano: 'abierta' }} brazoD={{ e: [250, 40], m: [330, -60], mano: 'abierta' }} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // Los mayores suelen tomar menos
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 52], [1.0, 1.08])}>
        <Fiesta>
          <Persona r={VALE} x={200} y={1180} s={0.66} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.5, 0] }} brazoI={{ e: [-240, 40], m: [-200, -150], mano: 'puño' }} brazoD={brindaD} />
          <Copa x={200 + 0.66 * 200} y={1180 - 0.66 * 150} s={0.5} r={10} /><Copa x={200 - 0.66 * 200} y={1180 - 0.66 * 150} s={0.5} r={-10} />
          <Persona r={LEO20} x={460} y={1200} s={0.66} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.3, -0.3] }} brazoI={abajoI} brazoD={brindaD} />
          <Copa x={460 + 0.66 * 200} y={1200 - 0.66 * 150} s={0.5} r={-6} />
          <Persona r={LEO40} x={820} y={1180} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.5, 0] }} brazoI={abajoI} brazoD={{ e: [230, 140], m: [120, 60], mano: 'puño' }} />
          <Vaso x={820 + 0.72 * 120} y={1180 + 0.72 * 60} s={0.7} />
        </Fiesta>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // y tienen más experiencia.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a2a6a', '#0b0a1e']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 58], [1.25, 1.35])}>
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
const P19: React.FC = () => { // O sea, a los veinte la cruda era peor…
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 80], [1.05, 1.2])}>
        <Cuarto>
          <Persona r={LEO20} x={540} y={1180} s={0.82} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.3], ojeras: 1, sudor: 1 }} brazoI={cabezaI} brazoD={{ e: [230, 40], m: [110, -200], mano: 'abierta' }} />
          <Cifra x={850} y={800} texto="20" s={0.8 * pop(f, 6)} />
        </Cuarto>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // pero te la curabas durmiendo hasta las tres de la tarde.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd04a', '#4a2a08']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 88], [1.1, 1.2])}>
        <Cuarto hora={0.3}>
          <Persona r={LEO20} x={480} y={1300} s={0.8} inclina={-18} cabeza={{ boca: 'sonrisa', cejas: 'normal', dormido: true }} brazoI={abajoI} brazoD={abajoD} />
          <Zzz x={700} y={1000} s={1.3} />
          <Reloj x={830} y={760} r={90} hora={15 + lin(f, [0, 80], [-3, 0])} cara ojos="feliz" />
        </Cuarto>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // A los cuarenta, tienes junta a las nueve.
  const f = useCurrentFrame();
  const cara = f >= 60;
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={cara ? 500 : 540} cy={cara ? 960 : 1150} s={cara ? ip(f, [60, 138], [1.6, 1.8]) : ip(f, [0, 60], [1.0, 1.1])}>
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
  [0, P1], [75, P2, 'destello'], [139, P3, 'barrido'], [200, P4, 'zoom'], [262, P5, 'iris'], [332, P6, 'barrido'],
  [375, P7, 'barrido'], [420, P8, 'zoom'], [485, P9, 'empuje'], [569, P10, 'zoom'], [645, P11, 'destello'], [669, P12, 'barrido'],
  [802, P13, 'barrido'], [866, P14, 'fundido'], [915, P15, 'barrido'], [996, P16, 'destello'], [1028, P17, 'barrido'], [1080, P18, 'iris'],
  [1138, P19, 'barrido'], [1220, P20, 'fundido'], [1310, P21, 'destello'],
];
const CLAVES = ['cruda', 'contrario.', 'doble.', 'agua', 'músculo.', 'sangre.', 'hígado', 'enzimas', 'daneses', 'frecuentes', 'Bajos', 'intensas.', 'menos', 'experiencia.', 'peor…', 'tarde.', 'nueve.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
