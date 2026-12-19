/**
 * ¿Es malo bañarse todos los días? (2026-12-19, tema elegido por el usuario de una lista de preguntas reales) — 67,7 s + remate (1:10)
 * Humor + explicación «superrealista pero cartoon»: piel en corte con capa de sebo (impermeable), glándula sebácea y
 * bacterias buenas con casco (microbioma); el agua hirviendo derrite la grasita que se va por la coladera; el jabón
 * perfumado corre a las bacterias (con maletas); piel agrietada por donde entran gérmenes malos; consejos de dermatólogos
 * (AAD, Cleveland Clinic, Harvard Health): agua tibia, < 10 min, jabón solo en axilas, ingles y pies, crema al salir.
 * Nada explícito: El Godín siempre detrás de la cortina, con gorro de baño, o en bata.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: El Godín (con Doña Rosa, Vale y la Dra. Lupe).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos } from '../../lib/Reparto';
import { Bacteria, Cifra, Gas } from '../../lib/Utileria';
import { Consultorio, NocheNevada } from '../../lib/Invierno';
import { Oficina, CalendarioPared, Gimnasio } from '../../lib/Lugares';
import { Reloj } from '../../lib/Escenarios';
import { RayoDolor } from '../../lib/Escenas2';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 2100;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista;
const GODIN_BATA: Rasgos = { ...GODIN, ropa: 'albornoz', color: '#9ad0e8', colorS: '#78b0c8', color2: '#f4f1ea', manga: 'larga', extras: [] };
const GODIN_DUCHA: Rasgos = { ...GODIN, ropa: 'tirantes', color: GODIN.piel, colorS: GODIN.pielS, manga: 'ninguna', extras: [] };
const GODIN_ROJO: Rasgos = { ...GODIN_DUCHA, piel: '#ff8a6a', pielS: '#e0604a', cachete: '#ff4a4a', color: '#ff8a6a', colorS: '#e0604a' };
const ROSA = REPARTO.abuela, LUPE = REPARTO.doctora;
const VALE: Rasgos = { ...REPARTO.deportista, extras: ['smartwatch', 'audifonos'] };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const SEBO = '#ffd86a';

// ======================= utilería =======================
const Defs: React.FC = () => (
  <defs>
    <linearGradient id="bd-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe0cc" /><stop offset="1" stopColor="#f2bfa4" /></linearGradient>
    <linearGradient id="bd-derm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c4cc" /><stop offset="1" stopColor="#e09aac" /></linearGradient>
    <linearGradient id="bd-hipo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#f4c860" /></linearGradient>
    <linearGradient id="bd-sebo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6c0" /><stop offset="1" stopColor="#f2c040" /></linearGradient>
    <filter id="bd-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="bd-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);
/** Vapor */
const Vapor: React.FC<{ n?: number; o?: number; y0?: number }> = ({ n = 6, o = 1, y0 = 1400 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: n }).map((_, k) => { const p = ((f / 70 + k / n) % 1); return <circle key={k} cx={100 + k * (880 / n) + p * 80} cy={y0 - p * 1000} r={70 + p * 90} fill="#fff" opacity={0.35 * (1 - p)} />; })}</g>;
};
/** Regadera: azulejos, regadera con chorro y cortina que tapa de la cintura para abajo. children = persona */
const Regadera: React.FC<{ children?: React.ReactNode; caliente?: number; delante?: React.ReactNode }> = ({ children, caliente = 0.5, delante }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#5a9aaa" />
      {Array.from({ length: 24 }).map((_, r) => Array.from({ length: 20 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 100 + 4} y={-300 + r * 100 + 4} width={92} height={92} rx={8} fill="#7ab8c8" />))}
      {/* regadera */}
      <path d="M880,560 L880,640 L700,640" fill="none" stroke={INK} strokeWidth={26} strokeLinejoin="round" /><path d="M880,560 L880,640 L700,640" fill="none" stroke="#c8ccd8" strokeWidth={14} strokeLinejoin="round" />
      <path d="M620,620 L780,620 L760,680 L640,680 Z" fill="#c8ccd8" {...P} />
      {Array.from({ length: 9 }).map((_, k) => <line key={k} x1={650 + k * 14} y1={690} x2={560 + k * 22} y2={1500} stroke={caliente > 0.6 ? '#ffb0a0' : '#bfe8ff'} strokeWidth={5} strokeDasharray="30 26" strokeDashoffset={-f * 14 - k * 9} opacity={0.8} />)}
      {children}
      {/* cortina */}
      <line x1={-200} y1={1160} x2={1280} y2={1160} stroke={INK} strokeWidth={14} />
      <path d={`M-200,1170 ${Array.from({ length: 14 }).map((_, i) => `Q${-150 + i * 106},${1240 + Math.sin(f / 20 + i) * 10} ${-100 + i * 106},1170`).join(' ')} L1280,1170 L1280,2200 L-200,2200 Z`} fill="#ffd23f" {...P} />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={-100 + i * 106} y1={1190} x2={-100 + i * 106 + Math.sin(f / 20 + i) * 6} y2={2200} stroke="#e8b020" strokeWidth={10} />)}
      {Array.from({ length: 14 }).map((_, i) => <circle key={'p' + i} cx={-100 + i * 106} cy={1400 + (i % 2) * 140} r={22} fill="#ff8ac0" opacity={0.8} />)}
      <Vapor o={caliente} />
      {delante}
    </g>
  );
};
/** Gorro de baño sobre la cabeza de una Persona */
const Gorro: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = '#ff8ac0' }) => (
  <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}>
    <path d="M-175,-60 Q-180,-250 0,-250 Q180,-250 175,-60 Q0,-20 -175,-60 Z" fill={c} {...P} />
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-165 + i * 30} cy={-56 + Math.abs(i - 5.5) * 1.5} r={16} fill={c} {...P} strokeWidth={4} />)}
    {[[-80, -170], [20, -200], [100, -140], [-20, -120]].map(([a, b], i) => <circle key={'d' + i} cx={a} cy={b} r={12} fill="#fff" opacity={0.6} />)}
  </g>
);
/** Notas musicales */
const Notas: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return <g>{[0, 1, 2].map((k) => { const t = ((f / 40 + k / 3) % 1); return <g key={k} transform={`translate(${x + k * 60 + Math.sin(t * 6) * 30},${y - t * 300})`} opacity={1 - t}><ellipse cx={0} cy={0} rx={22} ry={16} fill={INK} transform="rotate(-20)" /><line x1={18} y1={-6} x2={18} y2={-80} stroke={INK} strokeWidth={8} /><path d="M18,-80 q30,10 30,40" fill="none" stroke={INK} strokeWidth={8} /></g>; })}</g>;
};
/** Botella de champú-micrófono */
const Champu: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-30} y={-100} width={60} height={140} rx={18} fill="#7ed957" {...P} strokeWidth={5} />
    <rect x={-14} y={-130} width={28} height={34} rx={6} fill="#3a8a2a" {...P} strokeWidth={4} />
    <rect x={-20} y={-60} width={40} height={50} rx={8} fill="#fff" opacity={0.7} />
  </g>
);
/** Piel en corte: capa de sebo (0-1), bacterias buenas (n), malas (n), grietas (0-1), derrite (0-1), jabón (0-1) */
const S = 720;
const Piel: React.FC<{ sebo?: number; buenas?: number; malas?: number; grietas?: number; derrite?: number; jabon?: number; lluvia?: number; huyen?: number }> = ({ sebo = 1, buenas = 0, malas = 0, grietas = 0, derrite = 0, jabon = 0, lluvia = 0, huyen = 0 }) => {
  const f = useCurrentFrame();
  const sx = (i: number) => -200 + i * 160;
  return (
    <g>
      <Defs />
      <rect x={-400} y={-300} width={1880} height={S + 300} fill="#8ad0ff" />
      <rect x={-400} y={1450} width={1880} height={800} fill="url(#bd-hipo)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={-300 + i * 180} cy={1560} rx={80} ry={70} fill="#fff0c0" stroke="#c8962a" strokeWidth={4} />)}
      <rect x={-400} y={S + 130} width={1880} height={1450 - S - 130} fill="url(#bd-derm)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-400,${920 + i * 60} q120,-24 240,0 t240,0 t240,0 t240,0 t240,0 t240,0 t240,0`} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={6} />)}
      {/* pelo y glándula sebácea */}
      <path d={`M760,${S} L760,1300`} stroke={INK} strokeWidth={26} /><path d={`M760,${S} L760,1300`} stroke="#3a2a1e" strokeWidth={16} />
      <path d={`M760,${S} L700,${S - 220}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M760,${S} L700,${S - 220}`} stroke="#3a2a1e" strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={760} cy={1320} rx={50} ry={46} fill="#e89a8a" {...P} />
      <g transform="translate(850,1000)">{[[0, 0, 50], [40, 40, 40], [-10, 50, 36]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#fff0a8" stroke={INK} strokeWidth={4} />)}<circle cx={-6} cy={-10} r={12} fill="#fff" opacity={0.7} /></g>
      {/* epidermis con grietas */}
      <path d={`M-400,${S} L1480,${S} L1480,${S + 130} L-400,${S + 130} Z`} fill="url(#bd-epi)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={-380 + i * 80} cy={S + 70} rx={30} ry={18} fill="#f6caae" stroke="#c88a70" strokeWidth={3} />)}
      {grietas > 0 && [80, 360, 620, 980].map((x, i) => <path key={i} d={`M${x - 40},${S} L${x},${S + 110 * grietas} L${x + 40},${S}`} fill="#7a3a2a" stroke={INK} strokeWidth={5} />)}
      {grietas > 0 && Array.from({ length: 8 }).map((_, i) => <path key={'e' + i} d={`M${-100 + i * 160},${S - 10} l30,-20 l30,14`} fill="#f8e6d4" stroke={INK} strokeWidth={4} transform={`rotate(${-20 + i * 7},${-70 + i * 160},${S - 20})`} />)}
      {/* capa de sebo */}
      {sebo > 0 && <g>
        <path d={`M-400,${S - 30 * sebo} ${Array.from({ length: 20 }).map((_, i) => `Q${-350 + i * 100},${S - 40 * sebo - 8 * Math.sin(f / 8 + i)} ${-300 + i * 100},${S - 30 * sebo}`).join(' ')} L1480,${S} L-400,${S} Z`} fill="url(#bd-sebo)" stroke={INK} strokeWidth={4} opacity={0.95} />
        <path d={`M-400,${S - 26 * sebo} L1480,${S - 26 * sebo}`} stroke="#fff" strokeWidth={6} opacity={0.6} strokeDasharray="60 40" />
      </g>}
      {derrite > 0 && Array.from({ length: 10 }).map((_, k) => { const t = ((f / 30 + k / 10) % 1); return <path key={k} d={`M${-200 + k * 150 + t * 80},${S - 10 + t * 40} q10,20 0,40 q-10,-20 0,-40 Z`} fill={SEBO} stroke={INK} strokeWidth={3} opacity={derrite * (1 - t)} transform={`translate(${t * 200},0)`} />; })}
      {/* lluvia que rebota */}
      {lluvia > 0 && Array.from({ length: 10 }).map((_, k) => { const t = ((f / 18 + k / 10) % 1); const x = -100 + k * 130; const y = t < 0.7 ? ip(t, [0, 0.7], [300, S - 60]) : ip(t, [0.7, 1], [S - 60, S - 180]); return <g key={k} opacity={lluvia}><Gota x={x + (t > 0.7 ? (t - 0.7) * 300 : 0)} y={y} s={2} /></g>; })}
      {/* bacterias buenas */}
      {Array.from({ length: buenas }).map((_, i) => <g key={i} transform={`translate(${huyen * (i % 2 ? 900 : -900) * huyen},0)`}>
        <Bacteria x={sx(i) + 80 + Math.sin(f / 8 + i) * 10} y={S - 70} s={0.6} c="#7ed957" ojos={huyen > 0 ? 'susto' : 'feliz'} boca={huyen > 0 ? 'o' : 'sonrisa'} baila={0.4} seed={i} casco />
        {huyen > 0 && <g transform={`translate(${sx(i) + 140},${S - 50})`}><rect x={-24} y={-20} width={48} height={36} rx={6} fill="#a8774e" stroke={INK} strokeWidth={3} /><path d="M-10,-20 q10,-14 20,0" fill="none" stroke={INK} strokeWidth={4} /></g>}
      </g>)}
      {/* gérmenes malos */}
      {Array.from({ length: malas }).map((_, i) => <Bacteria key={'m' + i} x={[80, 360, 620, 980][i % 4] + Math.sin(f / 5 + i) * 8} y={S - 50 + lin(f, [i * 8, 40 + i * 8], [-60, 60])} s={0.55} c="#9a4ac8" ojos="enojo" boca="grande" baila={0.6} seed={i + 3} />)}
      {/* espuma de jabón */}
      {jabon > 0 && Array.from({ length: 16 }).map((_, k) => <circle key={'j' + k} cx={-100 + k * 80 + Math.sin(f / 6 + k) * 10} cy={S - 80 - (k % 3) * 40} r={30 + (k % 4) * 8} fill="#fff" fillOpacity={0.8} stroke="#9ad0f0" strokeWidth={3} opacity={jabon} />)}
    </g>
  );
};
/** Olla gigante con verduras y fuego */
const Olla: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#f4e0c0" />
      {Array.from({ length: 10 }).map((_, i) => Array.from({ length: 6 }).map((_, j) => <rect key={i + '-' + j} x={-100 + i * 140} y={500 + j * 100} width={130} height={90} fill="#fff6e6" stroke="#e8d0a8" strokeWidth={4} />))}
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${300 + k * 120},1700 q-30,-${60 + 40 * Math.abs(Math.sin(f / 4 + k))} 0,-${120 + 60 * Math.abs(Math.sin(f / 4 + k))} q30,${60} 0,${120}`} fill={k % 2 ? '#ff9a3c' : '#ffd23f'} {...P} strokeWidth={4} />)}
      {children}
      <path d="M120,1150 L960,1150 L920,1640 Q540,1720 160,1640 Z" fill="#6a6a7a" {...P} />
      <ellipse cx={540} cy={1150} rx={430} ry={70} fill="#c8603a" {...P} />
      {[[300, 1150, '#ff9a3c'], [760, 1160, '#ffd23f'], [520, 1180, '#7ed957']].map(([x, y, c], i) => <g key={i} transform={`translate(${x},${(y as number) + Math.sin(f / 5 + i) * 8}) rotate(${i * 40})`}><rect x={-60} y={-20} width={120} height={40} rx={18} fill={c as string} {...P} strokeWidth={4} /></g>)}
      {[-60, 60].map((dx, i) => <rect key={i} x={dx < 0 ? 40 : 960} y={1220} width={80} height={40} rx={18} fill="#4a4a5a" {...P} />)}
      <Vapor o={1} y0={1100} />
    </g>
  );
};
/** Coladera con remolino */
const Coladera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={150} fill="#c8ccd8" {...P} />
      <g transform={`rotate(${f * 6})`}>{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0,0 Q60,-40 120,0`} fill="none" stroke="#6ec8ff" strokeWidth={10} transform={`rotate(${i * 60})`} />)}</g>
      {[-60, 0, 60].map((d) => <rect key={d} x={d - 10} y={-80} width={20} height={160} rx={8} fill="#5a5a6a" opacity={0.6} />)}
    </g>
  );
};
/** Barra de jabón con cara */
const Jabon: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'enojo' | 'normal'; r?: number }> = ({ x, y, s = 1, ojos = 'feliz', r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-110} y={-60} width={220} height={120} rx={46} fill="#ff9ac8" {...P} />
    <ellipse cx={-50} cy={-30} rx={30} ry={10} fill="#fff" opacity={0.6} />
    <Ojitos y={-4} sep={30} r={14} tipo={ojos} piel="#ff9ac8" /><Boquita y={28} tipo={ojos === 'enojo' ? 'grande' : 'sonrisa'} w={16} />
    {[0, 1, 2].map((k) => <circle key={k} cx={-80 + k * 80} cy={-90 - k * 10} r={18 + k * 4} fill="#fff" fillOpacity={0.8} stroke="#9ad0f0" strokeWidth={3} />)}
  </g>
);
/** Frasco de crema */
const Crema: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-70} width={140} height={100} rx={20} fill="#fff" {...P} />
    <rect x={-80} y={-100} width={160} height={40} rx={14} fill="#6ec8ff" {...P} />
    <path d="M-30,-20 q30,-30 60,0" fill="none" stroke="#6ec8ff" strokeWidth={8} />
  </g>
);
/** Silueta para mostrar dónde va el jabón */
const CUERPO = 'M430,700 Q540,676 650,700 L720,720 Q760,740 770,800 L800,1180 Q805,1214 780,1216 L760,1212 L730,870 L705,890 L700,1240 L690,1760 Q690,1790 650,1790 L590,1790 L560,1310 L520,1310 L490,1790 L430,1790 Q390,1790 390,1760 L380,1240 L375,890 L350,870 L320,1212 L300,1216 Q275,1214 280,1180 L310,800 Q320,740 360,720 Z';
const Silueta: React.FC<{ zonas: number }> = ({ zonas }) => {
  const f = useCurrentFrame();
  const pul = 0.7 + 0.3 * Math.sin(f / 4);
  const Z: [number, number][] = [[385, 860], [695, 860], [540, 1290], [460, 1790], [620, 1790]];
  return (
    <g>
      <path d={CUERPO} fill="#f6d0b0" {...P} />
      <rect x={510} y={640} width={60} height={70} fill="#f6d0b0" {...P} />
      <circle cx={540} cy={560} r={120} fill="#f6d0b0" {...P} />
      <g transform="translate(540,560)"><Ojitos y={-6} sep={40} r={18} tipo="feliz" piel="#f6d0b0" /><Boquita y={44} tipo="sonrisa" w={22} /></g>
      <path d="M380,1190 L700,1190 L705,1330 L580,1340 L540,1300 L500,1340 L375,1330 Z" fill="#3f6fae" {...P} />
      {Z.slice(0, Math.ceil(zonas * 5)).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={80} fill="#ff9ac8" opacity={0.5 * pul} filter="url(#bd-blur)" />{Array.from({ length: 4 }).map((_, k) => <circle key={k} cx={x + Math.cos(k * 1.6 + f / 10) * 40} cy={y + Math.sin(k * 1.6 + f / 10) * 30} r={16} fill="#fff" fillOpacity={0.8} stroke="#9ad0f0" strokeWidth={3} />)}</g>)}
    </g>
  );
};
/** Pierna «lija» con textura y escamas */
const PiernaLija: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-90,-400 L90,-400 Q110,0 80,300 L-80,300 Q-110,0 -90,-400 Z" fill="#f1b38a" {...P} />
      {Array.from({ length: 50 }).map((_, i) => <path key={i} d={`M${-70 + rnd(i) * 140},${-360 + rnd(i + 3) * 620} l10,-6 l10,6`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} />)}
      <path d="M-80,300 L80,300 L160,340 Q170,380 120,380 L-90,380 Z" fill="#f1b38a" {...P} />
      <path d="M-110,-420 L110,-420 L110,-380 L-110,-380 Z" fill="#3f5a8a" {...P} />
      <g transform={`translate(${160 + Math.sin(f / 2) * 30},-60)`}><RayoDolor x={0} y={0} s={0.6} /></g>
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // ¿Es malo bañarse todos los días?
  const f = useCurrentFrame();
  if (f < 42) return (
    <Stage colores={['#5a9aaa', '#0a2a30']} bokeh={false}>
      <Cam cx={ip(f, [16, 40], [540, 700])} cy={ip(f, [16, 40], [1100, 1060])} s={ip(f, [16, 40], [1.0, 5])}>
        <Regadera caliente={0.7}>
          <Persona r={GODIN_DUCHA} x={540} y={1100} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4], parpado: 0.6 }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [180, -120], mano: 'puño' }} />
          <Gorro x={540} y={1100} s={0.85} />
          <Champu x={540 + 0.85 * 180} y={1100 - 0.85 * 140} s={0.6} r={-20} />
        </Regadera>
      </Cam>
    </Stage>
  );
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [42, 72], [2.2, 1.2])} cy={900}>
      <Piel sebo={1} buenas={5} />
      <Impacto x={540} y={S - 30} t={(f - 42) / 14} r={380} c="#fff" />
    </Info>
  );
};

const P2: React.FC = () => { // Tranquilo: no.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 53], [1.1, 1.2])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1100} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [220, -140], mano: 'puño' }} />
          <Palomita x={820} y={740} s={1.3 * pop(f, 10)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero sí hay una forma de hacerlo mal.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 77], [1.2, 1.35])}>
        <Regadera caliente={1}>
          <Persona r={GODIN_ROJO} x={540} y={1100} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4], parpado: 0.6, sudor: 1 }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [180, -120], mano: 'puño' }} />
          <Gorro x={540} y={1100} s={0.85} />
          <Tache x={820} y={720} s={pop(f, 20)} />
        </Regadera>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Tu piel tiene una capa de grasita natural, el sebo,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 81], [1.0, 1.1])} cy={1000}>
      <Piel sebo={lin(f, [0, 30], [0, 1])} />
      <Callout x={300} y={S - 20} tx={220} ty={520} t="Sebo" o={pop(f, 20)} s={1.3} />
      <Callout x={860} y={1000} tx={760} ty={1360} t="Glándula sebácea" o={pop(f, 40)} s={1} />
      <Callout x={200} y={S + 70} tx={160} ty={1100} t="Epidermis" o={pop(f, 55)} s={1} />
    </Info>
  );
};

const P5: React.FC = () => { // que funciona como impermeable.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={1.15} cy={900}>
      <Piel sebo={1} lluvia={1} />
      <g transform="translate(860,520)" opacity={pop(f, 6)}>
        <path d="M-100,0 Q-100,-100 0,-100 Q100,-100 100,0 Q75,-20 50,0 Q25,-20 0,0 Q-25,-20 -50,0 Q-75,-20 -100,0 Z" fill="#ff5a7a" {...P} />
        <path d="M0,0 L0,90 q0,20 -20,20" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </g>
    </Info>
  );
};

const P6: React.FC = () => { // Y encima vive un ejército de bacterias buenas que te protegen.
  const f = useCurrentFrame();
  return (
    <Info c={['#7ed9a0', '#0a2a18']} tarjeta={false} s={ip(f, [0, 115], [1.4, 1.55])} cx={540} cy={760}>
      <Piel sebo={1} buenas={Math.ceil(lin(f, [0, 40], [1, 9]))} />
      <Callout x={420} y={S - 80} tx={520} ty={520} t="Microbioma" o={pop(f, 30)} s={0.9} />
    </Info>
  );
};

const P7: React.FC = () => { // El problema no es el agua.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={1} cy={1100}>
      <g transform={`translate(540,1100) scale(${2.6 * pop(f, 0)})`}>
        <path d="M0,-150 C50,-70 110,-10 110,60 A110,100 0 1 1 -110,60 C-110,-10 -50,-70 0,-150 Z" fill="#8ad4ff" {...P} />
        <path d="M-50,-30 Q-80,20 -70,70" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
        <Ojitos y={30} sep={36} r={20} tipo="feliz" piel="#8ad4ff" /><Boquita y={78} tipo="sonrisa" w={22} />
      </g>
      <Palomita x={820} y={780} s={1.2 * pop(f, 20)} />
    </Info>
  );
};

const P8: React.FC = () => { // Es cómo te bañas.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a9aaa', '#0a2a30']} bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 50], [1.6, 1.4])}>
        <Regadera caliente={0.8}>
          <Persona r={GODIN_DUCHA} x={540} y={1100} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.5, -0.3] }} brazoI={abajoI} brazoD={abajoD} />
          <Gorro x={540} y={1100} s={0.85} />
        </Regadera>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Si te metes veinte minutos con el agua hirviendo,
  const f = useCurrentFrame();
  const rojo: Rasgos = f > 30 ? GODIN_ROJO : GODIN_DUCHA;
  return (
    <Stage colores={['#ff6a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540} cy={1050} s={1.15}>
        <Regadera caliente={1}>
          <Persona r={rojo} x={540} y={1100} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4], parpado: 0.6, sudor: 1 }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [180, -120], mano: 'puño' }} />
          <Gorro x={540} y={1100} s={0.85} />
          <Reloj x={200} y={760} r={90} hora={7 + lin(f, [0, 70], [0, 0.33])} />
          <Cifra x={200} y={930} texto="20" s={0.6} />
          <g transform="translate(880,900)"><rect x={-26} y={-200} width={52} height={220} rx={26} fill="#fff" {...P} /><rect x={-12} y={-180} width={24} height={190} rx={12} fill="#ff4a4a" /><circle cy={40} r={44} fill="#ff4a4a" {...P} /></g>
        </Regadera>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // como si estuvieras cocinando un caldo,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 59], [1.05, 1.15])}>
        <Olla>
          <Persona r={GODIN_ROJO} x={540} y={1020} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, -0.3], parpado: 0.6, sudor: 1 }} brazoI={{ e: [-230, 40], m: [-330, -40], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [330, -40], mano: 'abierta' }} />
          <Gorro x={540} y={1020} s={0.8} />
        </Olla>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // esa grasita se derrite y se va por la coladera.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a4a', '#3a1408']} tarjeta={false} s={1} cy={1050}>
      <Piel sebo={lin(f, [0, 60], [1, 0.1])} derrite={1} />
      <Coladera x={540} y={1560} s={0.9} />
      {[0, 1, 2].map((k) => { const t = ((f / 25 + k / 3) % 1); return <path key={k} d={`M${300 + k * 200 + t * (240 - k * 200 + 0)},${800 + t * 700} q10,20 0,40 q-10,-20 0,-40 Z`} fill={SEBO} stroke={INK} strokeWidth={3} opacity={1 - t} />; })}
      <Callout x={300} y={S - 20} tx={220} ty={520} t="Sebo" o={pop(f, 4)} s={1.2} />
    </Info>
  );
};

const P12: React.FC = () => { // Y si encima te tallas con jabón perfumado de pies a cabeza,
  const f = useCurrentFrame();
  const t = Math.sin(f / 3) * 40;
  return (
    <Stage colores={['#ff9ac8', '#3a0a1a']} bokeh={false}>
      <Cam cx={540} cy={1050} s={1.15}>
        <Regadera caliente={0.6}>
          <Persona r={GODIN_DUCHA} x={540} y={1100} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4], parpado: 0.6 }} brazoI={{ e: [-230, 40], m: [-150 + t, -150], mano: 'puño' }} brazoD={{ e: [230, 40], m: [150 - t, -150], mano: 'puño' }} />
          <Gorro x={540} y={1100} s={0.85} />
          {Array.from({ length: 14 }).map((_, k) => <circle key={k} cx={300 + (k % 7) * 80 + Math.sin(f / 6 + k) * 10} cy={900 + Math.floor(k / 7) * 120 - ((f * 2 + k * 30) % 200)} r={30 + (k % 3) * 10} fill="#fff" fillOpacity={0.8} stroke="#9ad0f0" strokeWidth={3} />)}
          {[0, 1, 2].map((k) => <g key={'fl' + k} transform={`translate(${200 + k * 340},${700 + Math.sin(f / 8 + k) * 20}) rotate(${f * 2})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-26} rx={14} ry={22} fill="#ff8ab0" stroke={INK} strokeWidth={3} transform={`rotate(${a})`} />)}<circle r={12} fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>)}
        </Regadera>
        <Jabon x={850} y={1300} s={0.9} />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // también corres a tus bacterias buenas.
  const f = useCurrentFrame();
  return (
    <Info c={['#7ed9a0', '#0a2a18']} tarjeta={false} s={1.3} cx={540} cy={800}>
      <Piel sebo={0.4} buenas={6} jabon={1} huyen={lin(f, [10, 70], [0, 1])} />
      <Jabon x={ip(f, [0, 60], [-100, 540])} y={S - 200} s={0.7} ojos="enojo" />
    </Info>
  );
};

const P14: React.FC = () => { // Resultado: piel reseca, que pica, se agrieta
  const f = useCurrentFrame();
  return (
    <Info c={['#c8a070', '#3a2410']} tarjeta={false} s={1.2} cy={880}>
      <Piel sebo={0} grietas={lin(f, [10, 60], [0, 1])} />
      <RayoDolor x={300} y={540} s={0.7} /><RayoDolor x={800} y={560} s={0.6} r={20} />
      <Callout x={360} y={S + 60} tx={460} ty={1160} t="Grietas" o={pop(f, 40)} s={1} />
    </Info>
  );
};

const P15: React.FC = () => { // y deja entrar a los gérmenes malos.
  const f = useCurrentFrame();
  return (
    <Info c={['#9a4ac8', '#1a0a30']} tarjeta={false} s={1.35} cy={820}>
      <Piel sebo={0} grietas={1} malas={4} />
    </Info>
  );
};

const P16: React.FC = () => { // Por eso en invierno, cuando el agua caliente se siente tan rico,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a3a66', '#0b0e1e']} bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 111], [1.05, 1.2])}>
        <Regadera caliente={1}>
          {/* ventana con nieve */}
          <g transform="translate(220,640)"><rect x={-150} y={-150} width={300} height={280} rx={14} fill="#2a3a66" {...P} />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-130 + rnd(i) * 260} cy={-130 + ((f * (1 + rnd(i + 2)) + rnd(i + 4) * 260) % 260)} r={6} fill="#fff" />)}<path d="M-150,-10 L150,-10 M0,-150 L0,130" stroke={INK} strokeWidth={8} /></g>
          <Persona r={GODIN_DUCHA} x={620} y={1100} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, -0.4], parpado: 0.8 }} brazoI={{ e: [-230, 40], m: [-110, -160], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [110, -160], mano: 'abierta' }} />
          <Gorro x={620} y={1100} s={0.85} />
        </Regadera>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // terminas con las piernas como lija.
  const f = useCurrentFrame();
  return (
    <Info c={['#c8a070', '#3a2410']} tarjeta={false} s={1} cy={1100}>
      <PiernaLija x={420} y={1200} s={1.2} />
      {/* hoja de lija */}
      <g transform="translate(820,1100) rotate(12)"><rect x={-130} y={-180} width={260} height={360} rx={10} fill="#c88a3a" {...P} />{Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={-110 + rnd(i) * 220} cy={-160 + rnd(i + 5) * 320} r={4} fill="#8a5a1a" />)}</g>
      <path d="M560,1100 L680,1100 M560,1130 L680,1130" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={pop(f, 10)} />
    </Info>
  );
};

const P18: React.FC = () => { // Los dermatólogos recomiendan
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 46], [1.0, 1.08])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1100} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [200, -150], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const Consejo: React.FC<{ c: [string, string]; children: React.ReactNode }> = ({ c, children }) => {
  const f = useCurrentFrame();
  return <Info c={c} tarjeta={false} s={ip(f, [0, 10], [1.2, 1])} cy={1100}>{children}<Palomita x={820} y={760} s={1.2 * pop(f, 12)} /></Info>;
};
const P19: React.FC = () => { // agua tibia,
  const f = useCurrentFrame();
  return (
    <Consejo c={['#7ed9a0', '#0a2a18']}>
      <g transform="translate(540,1150) scale(1.6)"><rect x={-26} y={-200} width={52} height={220} rx={26} fill="#fff" {...P} /><rect x={-12} y={-90} width={24} height={100} rx={12} fill="#7ed957" /><circle cy={40} r={44} fill="#7ed957" {...P} /></g>
    </Consejo>
  );
};
const P20: React.FC = () => { // menos de diez minutos,
  const f = useCurrentFrame();
  return (
    <Consejo c={['#6ec8ff', '#0a2040']}>
      <g transform="translate(540,1150) scale(1.4)">
        <path d="M-120,-200 L120,-200 L20,0 L120,200 L-120,200 L-20,0 Z" fill="#e8f6ff" fillOpacity={0.5} {...P} />
        <path d={`M-90,${-180 + lin(f, [0, 40], [0, 150])} L90,${-180 + lin(f, [0, 40], [0, 150])} L10,-10 L-10,-10 Z`} fill="#ffd86a" />
        <path d={`M-90,180 L90,180 L${20 + lin(f, [0, 40], [0, 60])},${180 - lin(f, [0, 40], [20, 140])} L${-20 - lin(f, [0, 40], [0, 60])},${180 - lin(f, [0, 40], [20, 140])} Z`} fill="#ffd86a" />
        <rect x={-140} y={-224} width={280} height={30} rx={10} fill="#a8774e" {...P} /><rect x={-140} y={194} width={280} height={30} rx={10} fill="#a8774e" {...P} />
      </g>
      <Cifra x={540} y={1560} texto="10" s={0.8} />
    </Consejo>
  );
};
const P21: React.FC = () => { // jabón suave solo en axilas, ingles y pies,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ac8', '#3a0a1a']} tarjeta={false} s={0.82} cy={1080}>
      <Defs />
      <Silueta zonas={lin(f, [30, 80], [0.2, 1])} />
      <Jabon x={880} y={760} s={0.8 * pop(f, 0)} />
      <Callout x={385} y={860} tx={200} ty={760} t="Axilas" o={pop(f, 30)} s={1.3} />
      <Callout x={540} y={1290} tx={760} ty={1380} t="Ingles" o={pop(f, 50)} s={1.3} />
      <Callout x={460} y={1790} tx={260} ty={1720} t="Pies" o={pop(f, 66)} s={1.3} />
    </Info>
  );
};
const P22: React.FC = () => { // y crema al salir.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9ad0e8', '#0a2a40']} bokeh={false}>
      <Cam cx={540} cy={1100} s={1.15}>
        <Regadera caliente={0.2}>
          <Persona r={GODIN_BATA} x={540} y={1100} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.5, 0.3] }} brazoI={{ e: [-230, 40], m: [-90 + Math.sin(f / 3) * 30, -160], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [200, -60], mano: 'puño' }} />
          <Crema x={540 + 0.85 * 200} y={1100 - 0.85 * 60 - 20} s={0.7} />
        </Regadera>
      </Cam>
    </Stage>
  );
};
const P23: React.FC = () => { // Si tienes la piel muy seca, puedes bañarte un día sí y otro no.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1} cy={1100}>
      <rect x={120} y={640} width={840} height={760} rx={30} fill="#fffaf0" {...P} />
      <rect x={120} y={640} width={840} height={130} rx={30} fill="#e8453a" {...P} />
      {Array.from({ length: 14 }).map((_, i) => { const x = 170 + (i % 7) * 112, y = 830 + Math.floor(i / 7) * 220; const on = i < Math.floor(lin(f, [0, 100], [0, 14])); return <g key={i}><rect x={x} y={y} width={96} height={180} rx={12} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
        {on && (i % 2 === 0 ? <g transform={`translate(${x + 48},${y + 90}) scale(0.7)`}><path d="M-40,-50 L40,-50 L32,30 L-32,30 Z" fill="#6ec8ff" stroke={INK} strokeWidth={5} />{[-20, 0, 20].map((d) => <line key={d} x1={d} y1={40} x2={d} y2={70} stroke="#6ec8ff" strokeWidth={6} />)}</g> : <Cifra x={x + 48} y={y + 110} texto="–" s={0.5} />)}</g>; })}
    </Info>
  );
};
const P24: React.FC = () => { // Y si hiciste ejercicio o sudaste mucho, báñate, por favor.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 120], [1.0, 1.1])}>
        <Gimnasio>
          <Persona r={VALE} x={360} y={1160} s={0.78} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0], sudor: 1 }} brazoI={{ e: [-230, 40], m: [-260, -160], mano: 'puño' }} brazoD={abajoD} />
          {[0, 1, 2].map((k) => <Gas key={k} x={300 + k * 80} y={760 - ((f * 2 + k * 40) % 120)} s={0.4} c="#b8d040" cara={false} o={0.8} />)}
          <Persona r={GODIN} x={800} y={1180} s={0.72} cabeza={{ boca: 'ondulada', cejas: 'enojo', mira: [-1, 0] }} brazoI={{ e: [-200, 0], m: [-60, -150], mano: 'puño' }} brazoD={{ e: [230, 40], m: [330, -60], mano: 'señala' }} />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};
const P25: React.FC = () => { // O sea, bañarte diario está bien…
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9ad0e8', '#0a2a40']} bokeh={false}>
      <Cam cx={540} cy={1100} s={1.1}>
        <Regadera caliente={0.3}>
          <Persona r={GODIN_BATA} x={540} y={1100} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [220, -140], mano: 'puño' }} />
          <Palomita x={830} y={720} s={1.2 * pop(f, 10)} />
        </Regadera>
      </Cam>
    </Stage>
  );
};
const P26: React.FC = () => { // lo que te hace daño es tu concierto de veinte minutos en la regadera.
  const f = useCurrentFrame();
  const cara = f >= 130;
  const [sx] = shake(f, 3);
  return (
    <Stage colores={['#5a9aaa', '#0a2a30']} bokeh={false}>
      <Cam cx={cara ? 540 : 540} cy={cara ? 920 : 1050} s={cara ? ip(f, [130, 187], [1.8, 1.95]) : 1.05}>
        <Regadera caliente={1} delante={!cara ? <g transform={`translate(${1000 + sx},1000)`}>
          <rect x={-120} y={-500} width={240} height={1000} fill="#a8774e" {...P} />
          <Persona r={ROSA} x={-40} y={300} s={0.62} cabeza={{ boca: 'grande', cejas: 'enojo', mira: [-1, 0] }} brazoI={{ e: [-220, 40], m: [-300, -60 + Math.abs(Math.sin(f / 3)) * 40], mano: 'puño' }} brazoD={abajoD} />
        </g> : undefined}>
          <Persona r={GODIN_ROJO} x={460} y={1100} s={0.85} cabeza={{ boca: cara ? 'culpable' : 'grande', cejas: 'arriba', mira: cara ? [0, 0] : [0, -0.4], parpado: cara ? 0 : 0.6 }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [120, -60], mano: 'puño' }} />
          <Gorro x={460} y={1100} s={0.85} />
          <Champu x={460 + 0.85 * 120} y={1100 - 0.85 * 60 - 30} s={0.6} r={-30} />
          {!cara && <Notas x={300} y={760} />}
        </Regadera>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [72, P2, 'destello'], [125, P3, 'barrido'], [202, P4, 'zoom'], [283, P5, 'barrido'], [359, P6, 'zoom'],
  [475, P7, 'destello'], [528, P8, 'barrido'], [578, P9, 'barrido'], [658, P10, 'destello'], [717, P11, 'zoom'], [803, P12, 'barrido'],
  [910, P13, 'zoom'], [990, P14, 'destello'], [1090, P15, 'zoom'], [1158, P16, 'fundido'], [1269, P17, 'barrido'], [1335, P18, 'iris'],
  [1381, P19, 'barrido'], [1410, P20, 'barrido'], [1452, P21, 'barrido'], [1548, P22, 'barrido'], [1595, P23, 'empuje'], [1722, P24, 'destello'],
  [1843, P25, 'barrido'], [1913, P26, 'destello'],
];
const CLAVES = ['días?', 'no.', 'mal.', 'sebo,', 'impermeable.', 'bacterias', 'agua.', 'bañas.', 'hirviendo,', 'caldo,', 'coladera.', 'jabón', 'buenas.', 'reseca,', 'gérmenes', 'invierno,', 'lija.', 'dermatólogos', 'tibia,', 'diez', 'axilas,', 'crema', 'otro', 'báñate,', 'bien…', 'concierto'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
