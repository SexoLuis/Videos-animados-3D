/**
 * ¿Pueden unos mellizos ser de dos padres distintos? (2026-12-20, guion del usuario; superfecundación heteropaternal).
 * Protagonista: Ana (la mamá) con dos bebés mellizos muy distintos. Papás: Memo (rubio) y Toño (moreno, bigote charro).
 * Genetista: Dra. Lupe. Tono de telenovela con humor. Tema íntimo contado con metáforas (equipos de nadadores con gorro):
 * nada explícito.
 * Ciencia: Mogollón et al. 2020 (caso de Colombia, ~19 casos en el mundo); Wenk et al. 1992 (3 casos en 39 000 pruebas);
 * el óvulo vive 12-24 h.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, salto, rebote } from '../../lib/Reparto';
import { Laboratorio } from '../../lib/Lugares';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita } from '../../lib/Anatomia';
import { Nadador, Helice } from '../../lib/Nadador';
import { Utero } from '../../lib/Intimo';
import tiempos from './tiempos.json';

export const TOTAL = 1878;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const AZUL = '#3f7fe0', ROJO = '#e8323c';

const ANA: Rasgos = { ...REPARTO.ana, ropa: 'vestido', color: '#c0306a', colorS: '#9a2050', color2: '#ffd23f', manga: 'ninguna', extras: ['aretes', 'collar'] };
const MEMO: Rasgos = { ...REPARTO.memo, lentes: false, ropa: 'saco', color: AZUL, colorS: '#2a5ab0', color2: '#ffd23f', accesorio: '#2a3a6a', manga: 'larga', extras: [] };
const TONO: Rasgos = { ...REPARTO.tono, ropa: 'saco', color: '#8a1a24', colorS: '#6a1018', color2: '#f4f1ea', accesorio: ROJO, manga: 'larga', extras: [] };
const LUPE: Rasgos = REPARTO.doctora;
// bebés: uno rubio-rojizo de piel clara (como Memo) y otro de rizos negros y piel morena (como Toño)
const BEBE_A: Rasgos = { nombre: 'BebeA', piel: '#f8dcc4', pielS: '#e4bca0', cachete: '#f59a95', peinado: 'copete', pelo: '#e8a83a', peloBrillo: '#ffd27a',
  ropa: 'playera', color: AZUL, colorS: '#2a5ab0', manga: 'corta', cara: [128, 124], iris: '#4a7ab0' };
const BEBE_B: Rasgos = { nombre: 'BebeB', piel: '#9a6038', pielS: '#7c4a28', cachete: '#c85a5a', peinado: 'rizos', pelo: '#1d1416', peloBrillo: '#4a3236',
  ropa: 'playera', color: ROJO, colorS: '#c01e2a', manga: 'corta', cara: [128, 124], iris: '#3a2214' };

// =============== utilería ===============
/** Bebé envuelto en su cobijita (cobija del color de su papá) */
const Bebe: React.FC<{ x: number; y: number; s?: number; r: Rasgos; c: string; boca?: any; dormido?: boolean; r0?: number; mira?: [number, number] }> = ({ x, y, s = 1, r, c, boca = 'sonrisa', dormido = false, r0 = 0, mira = [0, 0] }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r0 + Math.sin(f / 14 + r.nombre.length) * 3}) scale(${s})`}>
      <ellipse cx={0} cy={110} rx={92} ry={112} fill={c} {...P} />
      <path d="M-80,60 Q0,140 80,60" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />
      <path d="M-92,30 Q-100,-60 0,-70 Q100,-60 92,30 Q60,0 0,-4 Q-60,0 -92,30 Z" fill={mix(c, '#fff', 0.35)} {...P} strokeWidth={5} />
      <g transform="translate(0,-4) scale(0.5)"><CabezaPersona r={r} boca={boca} dormido={dormido} mira={mira} /></g>
    </g>
  );
};

/** Set de telenovela: cortinas de terciopelo, candelabro, haces de luz dramática y sillón */
const SetNovela: React.FC<{ children?: React.ReactNode; drama?: number }> = ({ children, drama = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3a0a24" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-300} width={80} height={1800} fill="#44102c" />)}
      {/* cuadro con marco dorado */}
      <rect x={400} y={560} width={280} height={200} rx={8} fill="#c8a040" {...P} />
      <rect x={424} y={584} width={232} height={152} fill="#6a3a5a" {...P} strokeWidth={4} />
      <path d="M440,720 Q500,640 560,700 Q600,660 640,720 Z" fill="#9a6a8a" />
      {/* candelabro */}
      <g transform={`translate(540,470) rotate(${Math.sin(f / 20) * 2})`}>
        <line x1={0} y1={-200} x2={0} y2={0} stroke={INK} strokeWidth={6} />
        <path d="M-120,20 Q0,80 120,20" fill="none" stroke="#c8a040" strokeWidth={12} />
        {[-120, -60, 0, 60, 120].map((dx, i) => <g key={i}><circle cx={dx} cy={20 + (i % 2) * 20} r={10} fill="#fff6c0" /><circle cx={dx} cy={20 + (i % 2) * 20} r={24} fill="#fff6c0" opacity={0.25} /></g>)}
      </g>
      {/* haces de luz */}
      {[-1, 1].map((sg) => <path key={sg} d={`M${540 + sg * 200},300 L${540 + sg * 520},1500 L${540 + sg * 80},1500 Z`} fill="#ffe8b0" opacity={0.06 + drama * 0.08} />)}
      {/* cortinas */}
      {[-1, 1].map((sg) => (
        <g key={'c' + sg}>
          <path d={sg < 0 ? 'M-400,300 L200,300 Q120,900 230,1500 L-400,1500 Z' : 'M1480,300 L880,300 Q960,900 850,1500 L1480,1500 Z'} fill="#9a1030" {...P} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${sg < 0 ? 40 + k * 45 : 1040 - k * 45},320 Q${sg < 0 ? 20 + k * 45 : 1060 - k * 45},900 ${sg < 0 ? 60 + k * 45 : 1020 - k * 45},1480`} fill="none" stroke="#6a0820" strokeWidth={12} strokeLinecap="round" />)}
          <path d={sg < 0 ? 'M-400,280 L1480,280 L1480,360 Q540,420 -400,360 Z' : ''} fill="#c8a040" {...P} />
        </g>
      ))}
      <rect x={-400} y={1500} width={1880} height={800} fill="#2a0618" {...P} />
      <ellipse cx={540} cy={1560} rx={460} ry={60} fill="#6a1a3a" {...P} />
      {children}
    </g>
  );
};

/** Óvulo con zona pelúcida, corona radiada, núcleo y carita. marchita 0-1 = se apaga y encoge; brillo = halo */
const Ovulo: React.FC<{ x: number; y: number; s?: number; ojos?: any; boca?: any; marchita?: number; brillo?: number; gorro?: string }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', marchita = 0, brillo = 0, gorro }) => {
  const f = useCurrentFrame();
  const c = mix('#ffd9a8', '#b8a898', marchita);
  const k = 1 - marchita * 0.18;
  return (
    <g transform={`translate(${x},${y + marchita * 20}) scale(${s * k})`}>
      <defs>
        <radialGradient id={'ov' + Math.round(x) + Math.round(y)} cx="38%" cy="34%" r="70%"><stop offset="0" stopColor="#fffaf0" /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={mix(c, '#a05a30', 0.35)} /></radialGradient>
      </defs>
      {brillo > 0 && <circle r={190 + Math.sin(f / 4) * 8} fill="#fff6a0" opacity={0.3 * brillo} />}
      <ellipse cx={10} cy={150} rx={120} ry={20} fill="#000" opacity={0.18} />
      {/* corona radiada */}
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2 + f / 80;
        return <circle key={i} cx={Math.cos(a) * 140} cy={Math.sin(a) * 140} r={16 + (i % 3) * 3} fill={mix('#ffc0a0', '#a89888', marchita)} stroke={INK} strokeWidth={3} />;
      })}
      <circle r={122} fill="#fff6e8" fillOpacity={0.55} stroke={INK} strokeWidth={5} />
      <circle r={104} fill={`url(#ov${Math.round(x)}${Math.round(y)})`} stroke={INK} strokeWidth={5} />
      <circle cx={40} cy={30} r={26} fill={mix('#e8a070', '#988878', marchita)} stroke={INK} strokeWidth={3} opacity={0.7} />
      <ellipse cx={-40} cy={-50} rx={30} ry={14} fill="#fff" opacity={0.7} />
      <g transform="translate(-6,-6)"><Ojitos sep={30} r={18} tipo={marchita > 0.6 ? 'sueño' : ojos} piel={c} /><Boquita y={34} tipo={marchita > 0.6 ? 'triste' : boca} w={18} /></g>
      {gorro && <path d="M-60,-84 Q0,-130 60,-84 Q0,-100 -60,-84 Z" fill={gorro} {...P} strokeWidth={4} />}
    </g>
  );
};

/** Globo terráqueo con continentes y pines */
const Globo: React.FC<{ x: number; y: number; s?: number; pines?: number; gira?: number }> = ({ x, y, s = 1, pines = 0, gira = 0 }) => {
  const pins: [number, number][] = Array.from({ length: 20 }).map((_, i) => [Math.cos(i * 2.4) * (60 + rnd(i) * 190), Math.sin(i * 1.7) * (40 + rnd(i + 3) * 200)]);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={300} rx={200} ry={24} fill="#000" opacity={0.25} />
      <circle r={270} fill="#3f8fe0" {...P} />
      <g transform={`translate(${gira},0)`}>
        <path d="M-200,-120 Q-140,-200 -60,-160 Q-20,-90 -80,-40 Q-140,20 -180,-30 Z" fill="#5ad87a" {...P} strokeWidth={5} />
        <path d="M-60,20 Q0,0 30,60 Q20,160 -40,200 Q-80,120 -60,20 Z" fill="#5ad87a" {...P} strokeWidth={5} />
        <path d="M60,-180 Q160,-200 200,-120 Q220,-40 140,-30 Q80,-80 60,-180 Z" fill="#5ad87a" {...P} strokeWidth={5} />
        <path d="M120,40 Q200,40 210,120 Q160,180 110,130 Z" fill="#5ad87a" {...P} strokeWidth={5} />
      </g>
      <ellipse cx={-100} cy={-150} rx={70} ry={30} fill="#fff" opacity={0.35} />
      {pins.slice(0, Math.floor(pines)).map(([px, py], i) => (
        <g key={i} transform={`translate(${px},${py}) scale(${Math.min(1, pines - i)})`}>
          <path d="M0,0 L-12,-30 A14,14 0 1 1 12,-30 Z" fill={ROJO} stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-34} r={5} fill="#fff" />
        </g>
      ))}
    </g>
  );
};

/** Pizarrón de requisitos con 3 renglones; ok[i] 0-1 = palomita */
const Checklist: React.FC<{ x: number; y: number; s?: number; ok: number[]; resalta?: number }> = ({ x, y, s = 1, ok, resalta = -1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-300} width={660} height={600} rx={30} fill="#2a4a3a" stroke="#a06a3a" strokeWidth={22} />
    <rect x={-330} y={-300} width={660} height={600} rx={30} fill="none" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2].map((i) => {
      const yy = -190 + i * 190;
      return (
        <g key={i} transform={`translate(0,${yy})`} opacity={resalta < 0 || resalta === i ? 1 : 0.55}>
          {resalta === i && <rect x={-310} y={-80} width={620} height={160} rx={20} fill="#fff6a0" opacity={0.12} />}
          <text x={-270} y={30} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill="#f4f1ea">{i + 1}</text>
          {i === 0 && [0, 1].map((k) => <g key={k} transform={`translate(${-80 + k * 110},0) scale(0.32)`}><Ovulo x={0} y={0} /></g>)}
          {i === 1 && [AZUL, ROJO].map((g, k) => <Nadador key={k} x={-80 + k * 130} y={k * 10} s={0.5} gorro={g} seed={k * 2} rot={-10} />)}
          {i === 2 && [AZUL, ROJO].map((g, k) => <g key={k} transform={`translate(${-80 + k * 110},0) scale(0.32)`}><Ovulo x={0} y={0} brillo={1} gorro={g} /></g>)}
          <rect x={160} y={-50} width={100} height={100} rx={14} fill="#f4f1ea" {...P} strokeWidth={5} />
          {ok[i] > 0 && <path transform={`translate(210,0) scale(${ok[i]})`} d="M-34,0 L-10,28 L40,-36" fill="none" stroke="#3fb85a" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      );
    })}
  </g>
);

/** Reloj de arena (va 0-1 = arena que cae) */
const RelojArena: React.FC<{ x: number; y: number; s?: number; va: number }> = ({ x, y, s = 1, va }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={-170} width={180} height={24} rx={8} fill="#a06a3a" {...P} strokeWidth={5} />
    <rect x={-90} y={146} width={180} height={24} rx={8} fill="#a06a3a" {...P} strokeWidth={5} />
    <path d="M-70,-146 L70,-146 Q70,-60 10,0 Q70,60 70,146 L-70,146 Q-70,60 -10,0 Q-70,-60 -70,-146 Z" fill="#dff4ff" fillOpacity={0.6} {...P} strokeWidth={5} />
    <path d={`M${-60 * (1 - va)},${-140 + 130 * va} L${60 * (1 - va)},${-140 + 130 * va} L0,-6 Z`} fill="#ffcf4a" />
    <path d={`M-62,142 L62,142 L${30 * (1 - va) + 4},${142 - 110 * va} L${-30 * (1 - va) - 4},${142 - 110 * va} Z`} fill="#ffcf4a" />
    {va < 0.98 && <line x1={0} y1={0} x2={0} y2={140} stroke="#ffcf4a" strokeWidth={5} />}
  </g>
);

/** Tómbola de lotería con bolitas-óvulo y nadadores dando vueltas */
const Tombola: React.FC<{ x: number; y: number; s?: number; sale?: number }> = ({ x, y, s = 1, sale = 0 }) => {
  const f = useCurrentFrame();
  const a = f * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-180,320 L-120,120 L120,120 L180,320 Z" fill="#c8a040" {...P} />
      <circle r={260} fill="#dff4ff" fillOpacity={0.35} {...P} />
      <g transform={`rotate(${a})`}>
        {Array.from({ length: 12 }).map((_, i) => {
          const r = 80 + (i % 3) * 55, b = i * 0.9;
          const c = ['#ffd9a8', AZUL, ROJO, '#7ed957', '#ff8ac0', '#ffd23f'][i % 6];
          return <circle key={i} cx={Math.cos(b) * r} cy={Math.sin(b) * r} r={30} fill={c} stroke={INK} strokeWidth={4} />;
        })}
      </g>
      {Array.from({ length: 8 }).map((_, i) => { const b = (i / 8) * Math.PI * 2 + a / 57; return <line key={'r' + i} x1={0} y1={0} x2={Math.cos(b) * 255} y2={Math.sin(b) * 255} stroke="#fff" strokeOpacity={0.35} strokeWidth={4} />; })}
      <circle r={30} fill="#c8a040" {...P} strokeWidth={5} />
      <g transform={`rotate(${a * 0.3})`}><rect x={250} y={-14} width={120} height={28} rx={10} fill="#a06a3a" {...P} strokeWidth={5} /><circle cx={370} cy={50} r={26} fill={ROJO} {...P} strokeWidth={5} /></g>
      {/* combinación ganadora */}
      {sale > 0 && [0, 1, 2].map((k) => {
        const p = Math.min(1, Math.max(0, sale * 3 - k));
        const c = [AZUL, '#ffd9a8', ROJO][k];
        return p > 0 ? <g key={'w' + k} transform={`translate(${-160 + k * 160 * p + (1 - p) * 160},${300 + 150 * p}) scale(${0.6 + 0.4 * p})`}>
          <circle r={62} fill={c} {...P} /><ellipse cx={-20} cy={-24} rx={18} ry={10} fill="#fff" opacity={0.6} />
          <Ojitos sep={22} r={12} tipo="feliz" piel={c} /><Boquita y={24} tipo="grande" w={12} />
        </g> : null;
      })}
    </g>
  );
};

/** Tubito de muestra de ADN (para la cuadrícula de 39 000) */
const Tubito: React.FC<{ x: number; y: number; s?: number; on?: number; c?: string }> = ({ x, y, s = 1, on = 0, c = '#8ab0d0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {on > 0 && <circle r={70} fill="#fff6a0" opacity={0.5 * on} />}
    <rect x={-14} y={-40} width={28} height={80} rx={14} fill="#dff4ff" stroke={INK} strokeWidth={4} />
    <rect x={-10} y={0} width={20} height={36} rx={10} fill={mix(c, '#ffd23f', on)} />
    <rect x={-17} y={-50} width={34} height={14} rx={4} fill={mix('#6a7a8a', ROJO, on)} stroke={INK} strokeWidth={3} />
  </g>
);

/** Silueta de Colombia (aproximada) con bandera en el pin */
const Colombia: React.FC<{ x: number; y: number; s?: number; pin?: number }> = ({ x, y, s = 1, pin = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,-300 L40,-320 L60,-250 L120,-230 L150,-150 L230,-130 L260,-60 L210,0 L240,80 L200,160 L120,180 L90,280 L20,330 L-10,250 L-80,200 L-130,120 L-200,80 L-180,0 L-220,-60 L-160,-120 L-120,-200 L-80,-230 Z"
      fill="#7ed957" {...P} />
    <path d="M-120,-160 Q-60,-60 -100,60 M20,-200 Q60,-60 20,120" fill="none" stroke="#5ab03a" strokeWidth={14} strokeLinecap="round" />
    <path d="M-60,-240 Q-20,-260 0,-230" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />
    {pin > 0 && <g transform={`translate(-30,${-40 - (1 - pin) * 200}) scale(${pin})`}>
      <path d="M0,0 L-30,-70 A34,34 0 1 1 30,-70 Z" fill={ROJO} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-78} r={12} fill="#fff" />
      <line x1={0} y1={-110} x2={0} y2={-220} stroke={INK} strokeWidth={6} />
      <rect x={0} y={-220} width={110} height={36} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      <rect x={0} y={-184} width={110} height={18} fill="#2a5ab0" stroke={INK} strokeWidth={4} />
      <rect x={0} y={-166} width={110} height={18} fill={ROJO} stroke={INK} strokeWidth={4} />
    </g>}
  </g>
);

/** Gel de electroforesis: 3 carriles (papá, niño 1, niño 2). match1/match2 0-1 = líneas de coincidencia */
const BANDAS_P = [0.12, 0.27, 0.41, 0.58, 0.73, 0.86];
const BANDAS_1 = [0.12, 0.2, 0.41, 0.5, 0.73, 0.92];
const BANDAS_2 = [0.16, 0.33, 0.47, 0.63, 0.79, 0.95];
const Gel: React.FC<{ x: number; y: number; s?: number; m1?: number; m2?: number; aparece?: number }> = ({ x, y, s = 1, m1 = 0, m2 = 0, aparece = 1 }) => {
  const W = 640, H = 700, lanes = [-210, 0, 210];
  const banda = (lx: number, t: number, c: string, i: number, glow = 0) => (
    <g key={lx + '-' + i} opacity={Math.min(1, Math.max(0, aparece * 6 - t * 5))}>
      {glow > 0 && <rect x={lx - 80} y={-H / 2 + t * H - 18} width={160} height={36} rx={18} fill="#fff6a0" opacity={0.5 * glow} />}
      <rect x={lx - 60} y={-H / 2 + t * H - 9} width={120} height={18} rx={8} fill={c} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-W / 2 - 20} y={-H / 2 - 30} width={W + 40} height={H + 60} rx={24} fill="#1a2a3a" {...P} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={12} fill="#2a5a8a" opacity={0.7} />
      {lanes.map((lx) => <rect key={lx} x={lx - 64} y={-H / 2 + 10} width={128} height={18} fill="#0a1a2a" />)}
      {BANDAS_P.map((t, i) => banda(lanes[0], t, '#9ff0ff', i, BANDAS_1.includes(t) ? m1 : 0))}
      {BANDAS_1.map((t, i) => banda(lanes[1], t, '#9ff0ff', i, BANDAS_P.includes(t) ? m1 : 0))}
      {BANDAS_2.map((t, i) => banda(lanes[2], t, '#9ff0ff', i))}
      {/* líneas de coincidencia papá → niño 1 */}
      {m1 > 0 && BANDAS_P.filter((t) => BANDAS_1.includes(t)).map((t, i) => (
        <line key={'m' + i} x1={lanes[0] + 62} y1={-H / 2 + t * H} x2={lanes[0] + 62 + (lanes[1] - lanes[0] - 124) * m1} y2={-H / 2 + t * H} stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />
      ))}
      {m2 > 0 && <path d={`M${lanes[2] - 90},${-H / 2 + 60} L${lanes[2] + 90},${H / 2 - 60} M${lanes[2] + 90},${-H / 2 + 60} L${lanes[2] - 90},${H / 2 - 60}`} stroke={ROJO} strokeWidth={14} strokeLinecap="round" opacity={m2 * 0.6} />}
    </g>
  );
};

/** Máquina secuenciadora que imprime una tira con bandas */
const Maquina: React.FC<{ x: number; y: number; s?: number; imprime: number }> = ({ x, y, s = 1, imprime }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-150} width={400} height={300} rx={30} fill="#e8eef4" {...P} />
      <rect x={-160} y={-110} width={200} height={120} rx={12} fill="#1a2a3a" {...P} strokeWidth={4} />
      <g transform="translate(-60,-50) scale(0.8)"><Helice x={0} y={0} h={110} w={24} /></g>
      {[0, 1, 2].map((k) => <circle key={k} cx={110} cy={-80 + k * 50} r={16} fill={(Math.floor(f / 6) + k) % 3 === 0 ? '#7ed957' : '#3a5a4a'} stroke={INK} strokeWidth={4} />)}
      <rect x={-140} y={60} width={280} height={24} rx={8} fill="#1a1a2a" />
      <g transform={`translate(0,${84})`}>
        <rect x={-110} y={0} width={220} height={260 * imprime} fill="#fffdf6" {...P} strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, i) => (i + 1) / 7 < imprime ? <rect key={i} x={-80 + (i % 2) * 70} y={(i + 1) * 36} width={90} height={12} rx={5} fill="#3f7fe0" /> : null)}
      </g>
    </g>
  );
};

/** Sello rojo de «no era un error»: círculo con doble aro, hélice y signo de exclamación */
const Sello: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const k = t < 0 ? 0 : t < 6 ? 2.4 - (t / 6) * 1.4 : 1;
  return (
    <g transform={`translate(${x},${y}) rotate(-14) scale(${k})`} opacity={t < 0 ? 0 : 0.92}>
      <circle r={170} fill="none" stroke={ROJO} strokeWidth={18} />
      <circle r={140} fill="none" stroke={ROJO} strokeWidth={6} />
      <Helice x={-50} y={0} h={170} w={30} />
      <rect x={30} y={-90} width={36} height={120} rx={14} fill={ROJO} />
      <circle cx={48} cy={68} r={20} fill={ROJO} />
    </g>
  );
};

// las tres personas de la novela en la sala
const Trio: React.FC<{ f: number; mira?: number; ana?: any; memo?: any; tono?: any; movM?: any; movT?: any; anaPose?: any; guino?: boolean }> =
  ({ f, ana, memo, tono, movM, movT, guino = false }) => (
  <g>
    <Persona r={MEMO} x={200} y={1130} s={0.72} cabeza={memo ?? { boca: 'plana', cejas: 'enojo', mira: [1, 0] }} mov={movM} {...pose('cruzados', f)} />
    <Persona r={TONO} x={880} y={1130} s={0.72} cabeza={tono ?? { boca: 'plana', cejas: 'enojo', mira: [-1, 0] }} mov={movT} {...pose('jarras', f)} />
    <Persona r={ANA} x={540} y={1090} s={0.78} cabeza={ana ?? { boca: 'o', cejas: 'preocupado', mira: [0, 0], ojoGuino: guino }}
      brazoI={{ e: [-200, 250], m: [-40, 330] }} brazoD={{ e: [200, 250], m: [40, 330] }} />
    <Bebe x={470} y={1290} s={0.62} r={BEBE_A} c={AZUL} r0={-8} mira={[-1, 0]} />
    <Bebe x={612} y={1290} s={0.62} r={BEBE_B} c={ROJO} r0={8} mira={[1, 0]} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Pueden unos mellizos ser de dos padres distintos?
  const f = useCurrentFrame();
  if (f < 62) {
    const z = ip(f, [0, 40, 60], [1, 1.05, 1.25]);
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 60], [1050, 1180])} s={z}>
          <SetNovela drama={lin(f, [0, 30], [0, 1])}>
            <Trio f={f} />
            {f > 30 && <g transform={`translate(540,830) scale(${pop(f, 30)})`}>
              {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 40},0 l${sg * 60},-50`} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />)}
            </g>}
          </SetNovela>
        </Cam>
      </Stage>
    );
  }
  const g = f - 62;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={ip(g, [0, 18], [0.35, 1.25])}>
        <Helice x={540} y={1020} h={820} w={150} />
      </Cam>
      {g < 18 && <Impacto x={540} y={1000} t={g} r={220} c="#fff" />}
      <Escala texto="2 nm" o={lin(g, [6, 14], [0, 1])} />
    </LaminaDoc>
  );
};

const P2: React.FC = () => { // Suena a novela,
  const f = useCurrentFrame();
  const [hx, hy] = shake(f, f > 6 && f < 18 ? 10 : 0);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + hx} cy={ip(f, [0, 32], [1060, 1000]) + hy} s={ip(f, [0, 32], [1.25, 1.45])}>
        <SetNovela drama={1}>
          <Trio f={f} memo={{ boca: 'o', cejas: 'arriba', mira: [1, 0], sudor: 1 }} tono={{ boca: 'o', cejas: 'arriba', mira: [-1, 0], sudor: 1 }}
            movM={susto(f, 4)} movT={susto(f, 6)} ana={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, -0.4] }} />
        </SetNovela>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // pero el ADN ya lo confirmó.
  const f = useCurrentFrame();
  const abre = lin(f, [6, 22], [0, 1]);
  return (
    <Stage fondo="noche" bokeh>
      <Cam cx={540} cy={1000} s={ip(f, [0, 67], [1.0, 1.12])}>
        <g transform={`translate(540,1020) rotate(${-4 + Math.sin(f / 10) * 2}) scale(${pop(f, 0) * 1.1})`}>
          {/* hoja de resultados que sale del sobre */}
          <g transform={`translate(0,${-200 * abre})`}>
            <rect x={-200} y={-260} width={400} height={480} rx={14} fill="#fffdf6" {...P} />
            <Helice x={-110} y={-120} h={180} w={34} />
            {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-20} y={-200 + i * 40} width={180 - (i % 2) * 50} height={16} rx={8} fill="#c8ccd8" />)}
          </g>
          <path d="M-280,-60 L280,-60 L280,280 L-280,280 Z" fill="#e8c27a" {...P} />
          <path d="M-280,-60 L0,120 L280,-60" fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-280,280 L-40,100 M280,280 L40,100" stroke={INK} strokeWidth={5} />
        </g>
        {f > 32 && <Palomita x={770} y={760} s={pop(f, 32) * 1.6} />}
        {f > 32 && f < 50 && <Impacto x={770} y={760} t={f - 32} r={120} c="#7ed957" />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Y no una vez: hay unos veinte casos publicados en el mundo.
  const f = useCurrentFrame();
  const pines = lin(f, [40, 100], [0, 20]);
  return (
    <LaminaDoc tono="noche">
      <Globo x={540} y={1000} s={pop(f, 0) * 1.25} pines={pines} gira={Math.sin(f / 30) * 30} />
      <Cifra x={540} y={1600} texto="20" s={0.75 * pop(f, 90)} o={f > 88 ? 1 : 0} />
      {f > 90 && f < 108 && <Impacto x={540} y={1530} t={f - 90} r={120} c="#ffd23f" />}
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // La clave está en la diferencia.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={ip(f, [0, 67], [1.05, 0.98])}>
        {/* dos cunas: gemelos idénticos (izquierda) vs mellizos distintos (derecha) */}
        {[0, 1].map((k) => {
          const cx = 290 + k * 500;
          return (
            <g key={k} transform={`translate(${cx},1150) scale(${pop(f, k * 10)})`}>
              <rect x={-210} y={-10} width={420} height={200} rx={20} fill={k ? '#ffe0b0' : '#d0e8ff'} {...P} />
              {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-180 + i * 52} y1={-10} x2={-180 + i * 52} y2={190} stroke={INK} strokeWidth={5} opacity={0.4} />)}
              <rect x={-230} y={-30} width={460} height={30} rx={12} fill="#c89060" {...P} strokeWidth={5} />
            </g>
          );
        })}
        <Bebe x={210} y={980} s={0.65} r={BEBE_A} c="#8ac0f0" />
        <Bebe x={370} y={980} s={0.65} r={BEBE_A} c="#8ac0f0" />
        <Bebe x={710} y={980} s={0.65} r={BEBE_A} c={AZUL} />
        <Bebe x={870} y={980} s={0.65} r={BEBE_B} c={ROJO} />
        {/* lupa que pasa de un lado al otro */}
        <g transform={`translate(${ip(f, [10, 60], [290, 790])},${740 + Math.sin(f / 6) * 10}) rotate(200)`}>
          <circle r={90} fill="#dff4ff" fillOpacity={0.35} stroke={INK} strokeWidth={14} />
          <circle r={90} fill="none" stroke="#c8a040" strokeWidth={8} />
          <rect x={-14} y={90} width={28} height={140} rx={12} fill="#a06a3a" {...P} strokeWidth={5} />
        </g>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Los gemelos salen de un solo óvulo que se parte en dos.
  const f = useCurrentFrame();
  const parte = lin(f, [40, 80], [0, 1]);
  const bebes = lin(f, [80, 100], [0, 1]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1000} s={ip(f, [0, 107], [1.0, 1.06])}>
        {parte < 0.05 ? <Ovulo x={540} y={850} s={1.1} /> : (
          <g>
            <Ovulo x={540 - 150 * parte} y={850} s={1.1 - 0.35 * parte} ojos="feliz" />
            <Ovulo x={540 + 150 * parte} y={850} s={1.1 - 0.35 * parte} ojos="feliz" />
            {parte < 0.6 && <Impacto x={540} y={850} t={(f - 40) / 1.2} r={160} c="#fff" />}
          </g>
        )}
        {/* flecha hacia los bebés idénticos */}
        <g opacity={bebes}>
          <path d="M540,1080 L540,1180" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
          <path d="M510,1150 L540,1190 L570,1150" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          <Bebe x={420} y={1300} s={0.62 * bebes} r={BEBE_A} c="#8ac0f0" />
          <Bebe x={660} y={1300} s={0.62 * bebes} r={BEBE_A} c="#8ac0f0" />
          <path d="M500,1340 Q540,1310 580,1340" fill="none" stroke="#ffd23f" strokeWidth={8} strokeDasharray="12 10" />
        </g>
      </Cam>
      <Callout x={540 - 150 * parte + 60} y={780} tx={760} ty={560} t="Óvulo" o={lin(f, [6, 16], [0, 1])} s={1.25} />
      <Callout x={420} y={1300} tx={760} ty={1530} t="Gemelos" o={lin(f, [86, 96], [0, 1])} s={1.15} />
    </LaminaDoc>
  );
};

const P7: React.FC = () => { // Los mellizos salen de dos óvulos soltados en el mismo ciclo.
  const f = useCurrentFrame();
  const sl = lin(f, [30, 100], [0, 1]);
  const S = 1.3;
  // ovarios del Útero en (±230*S, -80*S) respecto a (540, 1060)
  const oi: [number, number] = [540 - 230 * S, 1060 - 80 * S], od: [number, number] = [540 + 230 * S, 1060 - 80 * S];
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={ip(f, [0, 131], [1000, 980])} s={ip(f, [0, 131], [0.95, 1.05])}>
        <Utero x={540} y={1060} s={S} ojos="feliz" boca="sonrisa" capa={0.6} />
        {[oi, od].map(([x, y], k) => {
          const p = Math.min(1, Math.max(0, sl * 1.2 - k * 0.15));
          const tx = x + (k ? -1 : 1) * 70 * p, ty = y - 120 * p;
          return (
            <g key={k}>
              {p > 0 && p < 0.25 && <circle cx={x} cy={y} r={50 + p * 200} fill="#fff6a0" opacity={0.6 - p * 2} />}
              <Ovulo x={tx} y={ty} s={0.32 + 0.12 * p} brillo={p} />
            </g>
          );
        })}
        {/* calendario de un solo ciclo */}
        <g transform="translate(540,1520) scale(0.9)" opacity={lin(f, [60, 72], [0, 1])}>
          <rect x={-180} y={-60} width={360} height={120} rx={16} fill="#f4f1ea" {...P} strokeWidth={5} />
          <rect x={-180} y={-60} width={360} height={34} rx={12} fill={ROJO} {...P} strokeWidth={5} />
          {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-150 + i * 50} cy={20} r={14} fill={i === 3 ? '#ffd23f' : '#c8ccd8'} stroke={INK} strokeWidth={3} />)}
        </g>
      </Cam>
      <Callout x={oi[0]} y={oi[1] + 10} tx={300} ty={1380} t="Ovario" o={lin(f, [8, 18], [0, 1])} s={1.15} />
      <Callout x={od[0] - 70} y={od[1] - 70} tx={700} ty={560} t="Trompa de Falopio" o={lin(f, [20, 30], [0, 1])} s={1.0} />
      <Callout x={oi[0] + 70} y={oi[1] - 120} tx={330} ty={1250} t="Óvulos" o={lin(f, [70, 80], [0, 1])} s={1.15} />
    </LaminaDoc>
  );
};

const P8: React.FC = () => { // Y cada óvulo se fecunda por separado…
  const f = useCurrentFrame();
  const llega = lin(f, [10, 50], [0, 1]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1000} s={ip(f, [0, 71], [1.0, 1.1])}>
        {/* pared divisoria: cada uno por su lado */}
        <line x1={540} y1={520} x2={540} y2={1560} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} strokeDasharray="30 20" />
        <Ovulo x={300} y={850} s={0.8} brillo={f > 50 ? 1 : 0} ojos={f > 50 ? 'feliz' : 'normal'} gorro={f > 50 ? AZUL : undefined} />
        <Ovulo x={780} y={850} s={0.8} brillo={f > 54 ? 1 : 0} ojos={f > 54 ? 'feliz' : 'normal'} gorro={f > 54 ? ROJO : undefined} />
        <Nadador x={ip(llega, [0, 1], [180, 300])} y={ip(llega, [0, 1], [1450, 1010])} s={0.75} rot={-70} gorro={AZUL} googles seed={1} vel={2} />
        <Nadador x={ip(llega, [0, 1], [900, 780])} y={ip(llega, [0, 1], [1450, 1010])} s={0.75} rot={-110} gorro={ROJO} seed={3} vel={2} flip />
        {f > 50 && f < 68 && <Impacto x={300} y={850} t={f - 50} r={160} c="#9fe4ff" />}
        {f > 54 && f < 72 && <Impacto x={780} y={850} t={f - 54} r={160} c="#ffb0b0" />}
      </Cam>
      <Escala texto="0,1 mm" o={1} />
    </LaminaDoc>
  );
};

const P9: React.FC = () => { // así que, en teoría, cada uno podría ser de un hombre distinto.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 128], [1000, 1040])} s={ip(f, [0, 128], [1.0, 1.08])}>
        <SetNovela drama={0.6}>
          <Persona r={MEMO} x={270} y={1060} s={0.8} cabeza={{ boca: f > 60 ? 'o' : 'sonrisa', cejas: f > 60 ? 'arriba' : 'normal', mira: [0.4, 0.4] }} {...pose('señala', f)} mov={susto(f, 60)} />
          <Persona r={TONO} x={810} y={1060} s={0.8} cabeza={{ boca: f > 64 ? 'o' : 'sonrisa', cejas: f > 64 ? 'arriba' : 'normal', mira: [-0.4, 0.4] }} {...pose('pulgar', f)} mov={susto(f, 64)} />
          <Bebe x={330} y={1430} s={0.7 * pop(f, 20)} r={BEBE_A} c={AZUL} />
          <Bebe x={750} y={1430} s={0.7 * pop(f, 30)} r={BEBE_B} c={ROJO} />
          {/* gorritos de natación iguales a los de su papá */}
          <g transform={`translate(270,${760}) scale(${pop(f, 40) * 0.8})`}><path d="M-70,0 A70,58 0 0 1 70,0 Q0,-24 -70,0 Z" fill={AZUL} {...P} /></g>
          <g transform={`translate(810,${760}) scale(${pop(f, 46) * 0.8})`}><path d="M-70,0 A70,58 0 0 1 70,0 Q0,-24 -70,0 Z" fill={ROJO} {...P} /></g>
        </SetNovela>
      </Cam>
    </Stage>
  );
};

const LabLupe: React.FC<{ f: number; children?: React.ReactNode; cabeza?: any; brazos?: any; x?: number }> = ({ f, children, cabeza, brazos, x = 230 }) => (
  <Laboratorio>
    {children}
    <Persona r={LUPE} x={x} y={1120} s={0.78} cabeza={cabeza ?? { boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} {...(brazos ?? pose('señala', f))} />
  </Laboratorio>
);

const P10: React.FC = () => { // Para que pase se tiene que alinear todo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={600} cy={1000} s={ip(f, [0, 75], [0.95, 1.02])}>
        <LabLupe f={f} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.3] }}>
          <Checklist x={720} y={960} s={0.62 * pop(f, 2)} ok={[0, 0, 0]} />
          {/* tres planetitas que se alinean */}
          {[0, 1, 2].map((k) => <circle key={k} cx={560 + k * 140} cy={ip(f, [10, 50], [560 + [60, -60, 30][k], 560])} r={26} fill={['#ffd9a8', AZUL, ROJO][k]} stroke={INK} strokeWidth={5} />)}
        </LabLupe>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // que ella suelte dos óvulos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={720} cy={ip(f, [0, 54], [960, 800])} s={ip(f, [0, 54], [1.0, 1.35])}>
        <LabLupe f={f}><Checklist x={720} y={960} s={0.62} ok={[lin(f, [24, 34], [0, 1]), 0, 0]} resalta={0} /></LabLupe>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // que haya dos hombres en un periodo muy corto,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1000} s={ip(f, [0, 78], [1.0, 1.08])}>
        {/* dos equipos de nadadores entrando por carriles, con un cronómetro */}
        {[0, 1].map((k) => (
          <g key={k}>
            <rect x={-200} y={760 + k * 300} width={1480} height={200} fill={k ? '#2a3a7a' : '#22306a'} />
            <line x1={-200} y1={760 + k * 300} x2={1280} y2={760 + k * 300} stroke="#ffd23f" strokeWidth={6} strokeDasharray="30 20" />
            {Array.from({ length: 5 }).map((_, i) => (
              <Nadador key={i} x={((f * (9 + i) + i * 260 + k * 120) % 1500) - 200} y={860 + k * 300 + Math.sin(i + f / 8) * 20} s={0.45} gorro={k ? ROJO : AZUL} googles={k === 0} seed={i + k * 5} vel={2} />
            ))}
          </g>
        ))}
        <g transform={`translate(540,1500) scale(${pop(f, 4)})`}>
          <circle r={110} fill="#f4f1ea" {...P} /><rect x={-20} y={-150} width={40} height={40} rx={8} fill="#c8ccd8" {...P} strokeWidth={5} />
          <line x1={0} y1={0} x2={Math.sin(f / 5) * 80} y2={-Math.cos(f / 5) * 80} stroke={ROJO} strokeWidth={10} strokeLinecap="round" />
          <circle r={12} fill={INK} />
        </g>
      </Cam>
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // porque los óvulos viven entre doce y veinticuatro horas,
  const f = useCurrentFrame();
  const va = lin(f, [6, 70], [0, 1]);
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1000} s={1}>
        <Ovulo x={400} y={940} s={1.0} marchita={lin(f, [40, 76], [0, 1])} ojos="normal" />
        <RelojArena x={820} y={960} s={0.85} va={va} />
      </Cam>
      <Cifra x={540} y={1560} texto="12-24 h" s={0.62 * pop(f, 8)} />
      <Callout x={400} y={840} tx={250} ty={600} t="Óvulo" o={lin(f, [10, 20], [0, 1])} s={1.15} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // y que ambos óvulos queden fecundados.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={720} cy={ip(f, [0, 84], [1000, 1080])} s={ip(f, [0, 84], [1.0, 1.3])}>
        <LabLupe f={f} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazos={pose('celebra', f)}>
          <Checklist x={720} y={960} s={0.62} ok={[1, lin(f, [4, 14], [0, 1]), lin(f, [46, 56], [0, 1])]} resalta={f < 30 ? 1 : 2} />
        </LabLupe>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Una lotería biológica.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1000} s={ip(f, [0, 63], [1.0, 1.08])}>
        <Tombola x={540} y={880} s={1.0} sale={lin(f, [14, 50], [0, 1])} />
        {f > 50 && Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={100 + rnd(i) * 880} y={500 + ((f - 50) * (8 + rnd(i + 3) * 6) + rnd(i + 1) * 200) % 1100} width={18} height={10}
            fill={['#ffd23f', '#ff5aa0', '#6ec8ff', '#7ed957'][i % 4]} transform={`rotate(${f * 9 + i * 30},${100 + rnd(i) * 880},700)`} />
        ))}
      </Cam>
    </Stage>
  );
};

const GRID = (f: number, on: number) => {
  const items: React.ReactNode[] = [];
  const brillan = [[5, 7], [13, 2], [9, 15]];
  for (let r = 0; r < 18; r++) for (let c = 0; c < 16; c++) {
    const esta = brillan.some(([rr, cc]) => rr === r && cc === c);
    items.push(<Tubito key={r + '-' + c} x={90 + c * 60} y={560 + r * 62} s={0.62} on={esta ? on : 0} />);
  }
  return items;
};

const P16: React.FC = () => { // Tan raro es, que en un estudio de treinta y nueve mil pruebas de paternidad
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={ip(f, [0, 118], [1080, 1120])} s={ip(f, [0, 118], [1.5, 0.95])}>{GRID(f, 0)}</Cam>
      <g transform="translate(540,1600)"><rect x={-330} y={-150} width={660} height={190} rx={30} fill="#0a2030" opacity={0.8} /></g>
      <Cifra x={540} y={1610} texto="39 000" s={0.72 * pop(f, 40)} />
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // aparecieron solo tres casos.
  const f = useCurrentFrame();
  const on = lin(f, [4, 20], [0, 1]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1120} s={0.95}>
        <rect x={-200} y={-200} width={1480} height={2400} fill="#000" opacity={0.35 * on} />
        {GRID(f, on)}
        {[[5, 7], [13, 2], [9, 15]].map(([r, c], i) => f > 6 + i * 5 && f < 24 + i * 5 ? <Impacto key={i} x={90 + c * 60} y={560 + r * 62} t={f - 6 - i * 5} r={80} c="#fff6a0" /> : null)}
      </Cam>
      <g transform="translate(540,1600)"><rect x={-130} y={-150} width={260} height={190} rx={30} fill="#0a2030" opacity={0.8} /></g>
      <Cifra x={540} y={1610} texto="3" s={0.75 * pop(f, 12)} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // Uno se confirmó en Colombia:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={ip(f, [0, 52], [1000, 960])} s={ip(f, [0, 52], [0.9, 1.25])}>
        <Colombia x={540} y={1060} s={1.25} pin={pop(f, 10)} />
        {/* universidad / laboratorio en Bogotá */}
        <g transform={`translate(480,1010) scale(${pop(f, 24) * 0.45})`}>
          <rect x={-120} y={-80} width={240} height={160} fill="#f4f1ea" {...P} />
          <path d="M-150,-80 L0,-170 L150,-80 Z" fill={ROJO} {...P} />
          {[-80, -27, 27, 80].map((cx) => <rect key={cx} x={cx - 14} y={-60} width={28} height={140} fill="#c8ccd8" stroke={INK} strokeWidth={4} />)}
        </g>
      </Cam>
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // el ADN coincidía con un niño,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <g transform="translate(330,640) scale(0.32)"><CabezaPersona r={MEMO} boca="o" cejas="arriba" /></g>
      <g transform="translate(540,640) scale(0.3)"><CabezaPersona r={BEBE_A} boca="sonrisa" /></g>
      <g transform="translate(750,640) scale(0.3)"><CabezaPersona r={BEBE_B} boca="sonrisa" /></g>
      <Gel x={540} y={1150} s={0.95} aparece={lin(f, [0, 24], [0, 1])} m1={lin(f, [26, 46], [0, 1])} />
      {f > 44 && <Palomita x={540} y={1570} s={pop(f, 44) * 1.2} />}
      <Callout x={340} y={1300} tx={370} ty={1600} t="Bandas de ADN" o={lin(f, [6, 16], [0, 1]) * (1 - lin(f, [36, 42], [0, 1]))} s={0.95} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // pero no con su mellizo.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <g transform="translate(330,640) scale(0.32)"><CabezaPersona r={MEMO} boca="o" cejas="arriba" sudor={1} /></g>
      <g transform="translate(540,640) scale(0.3)"><CabezaPersona r={BEBE_A} boca="sonrisa" /></g>
      <g transform="translate(750,640) scale(0.3)"><CabezaPersona r={BEBE_B} boca="o" /></g>
      <Gel x={540} y={1150} s={0.95} m1={1} m2={lin(f, [8, 22], [0, 1])} />
      <Palomita x={540} y={1570} s={1.2} />
      {f > 14 && <Tache x={740} y={1570} s={pop(f, 14) * 1.2} />}
      {f > 14 && f < 32 && <Impacto x={740} y={1570} t={f - 14} r={110} c={ROJO} />}
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // Repitieron la prueba pensando que era un error.
  const f = useCurrentFrame();
  const frota = f > 10 && f < 40;
  const fr = Math.sin(f / 1.5) * 16;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 79], [980, 1000])} s={ip(f, [0, 79], [1.05, 1.15])}>
        <LabLupe f={f} x={260}
          cabeza={frota ? { boca: 'ondulada', cejas: 'preocupado', mira: [0, 0], parpado: 0.6 } : { boca: 'o', cejas: 'arriba', mira: [1, 0.3] }}
          brazos={frota ? { brazoI: { e: [-200, 160], m: [-60 + fr, -20], mano: 'puño' }, brazoD: { e: [200, 160], m: [60 - fr, -20], mano: 'puño' } } : pose('piensa', f)}>
          <Maquina x={760} y={1080} s={0.9} imprime={lin(f, [36, 79], [0, 1])} />
        </LabLupe>
        {frota && [0, 1].map((k) => <path key={k} d={`M${200 + k * 120},700 l${-10 + k * 20},-26`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // No era un error.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={600} cy={1000} s={1.15}>
        <LabLupe f={f} x={260} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.3], sudor: 1 }} brazos={pose('encoge', f)}>
          <Maquina x={760} y={1080} s={0.9} imprime={1} />
        </LabLupe>
      </Cam>
      <Sello x={760} y={1150} t={f - 4} />
      {f > 8 && f < 26 && <Impacto x={760} y={1150} t={f - 8} r={200} c={ROJO} />}
    </Stage>
  );
};

const P23: React.FC = () => { // Misma mamá,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 32], [1000, 960])} s={ip(f, [0, 32], [1.3, 1.45])}>
        <SetNovela drama={0.4}>
          <Persona r={ANA} x={540} y={1090} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 0] }}
            brazoI={{ e: [-200, 250], m: [-40, 330] }} brazoD={{ e: [200, 250], m: [40, 330] }} />
          <Bebe x={470} y={1290} s={0.62} r={BEBE_A} c={AZUL} r0={-8} />
          <Bebe x={612} y={1290} s={0.62} r={BEBE_B} c={ROJO} r0={8} />
          <Corazones x={540} y={780} n={3} />
        </SetNovela>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // mismo embarazo,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={ip(f, [0, 37], [0.9, 1.05])}>
        {/* vientre en corte (metáfora): dos bolsitas, cada bebé con su hélice de color */}
        <circle cx={540} cy={1000} r={380} fill="#f48aa0" {...P} />
        <circle cx={540} cy={1000} r={340} fill="#7a1e3a" />
        {[0, 1].map((k) => (
          <g key={k}>
            <circle cx={400 + k * 280} cy={1000} r={150} fill="#ffc0cc" fillOpacity={0.6} {...P} strokeWidth={5} />
            <g transform={`translate(${400 + k * 280},${1000 + Math.sin(f / 8 + k) * 8}) scale(0.38)`}><CabezaPersona r={k ? BEBE_B : BEBE_A} dormido boca="sonrisa" /></g>
            <Helice x={400 + k * 280} y={1190} h={70} w={18} />
          </g>
        ))}
      </Cam>
    </LaminaDoc>
  );
};

const P25: React.FC = () => { // dos papás. (+ remate)
  const f = useCurrentFrame();
  const z = ip(f, [0, 30, 60, 81], [1.0, 1.0, 1.0, 1.0]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 81], [1060, 1000])} s={ip(f, [0, 60, 81], [1.0, 1.08, 1.3]) * z}>
        <SetNovela drama={1}>
          <Persona r={MEMO} x={200} y={1130} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.4] }} {...pose('pulgar', f)} mov={salto(f, 20, 60, 16)} />
          <Persona r={TONO} x={880} y={1130} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0.4] }} {...pose('saluda', f)} mov={salto(f, 26, 60, 16)} />
          <Persona r={ANA} x={540} y={1090} s={0.78} cabeza={{ boca: f > 50 ? 'culpable' : 'sonrisa', cejas: f > 50 ? 'picaro' : 'normal', mira: [0, 0], ojoGuino: f > 56 }}
            brazoI={{ e: [-200, 250], m: [-40, 330] }} brazoD={{ e: [200, 250], m: [40, 330] }} />
          <Bebe x={470} y={1290} s={0.62} r={BEBE_A} c={AZUL} r0={-8} mira={[-1, 0]} />
          <Bebe x={612} y={1290} s={0.62} r={BEBE_B} c={ROJO} r0={8} mira={[1, 0]} />
          {/* flechitas de parentesco */}
          {f > 8 && <path d="M290,1000 Q380,1120 450,1230" fill="none" stroke={AZUL} strokeWidth={10} strokeDasharray="18 12" strokeLinecap="round" opacity={pop(f, 8)} />}
          {f > 14 && <path d="M790,1000 Q700,1120 630,1230" fill="none" stroke={ROJO} strokeWidth={10} strokeDasharray="18 12" strokeLinecap="round" opacity={pop(f, 14)} />}
          {f > 50 && <g transform={`translate(700,760) scale(${pop(f, 50)})`}>{[0, 1, 2, 3].map((k) => <path key={k} transform={`rotate(${k * 90})`} d="M0,-30 C4,-10 10,-4 30,0 C10,4 4,10 0,30 C-4,10 -10,4 -30,0 C-10,-4 -4,-10 0,-30 Z" fill="#fff" />)}</g>}
        </SetNovela>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [96, P2, 'destello'], [128, P3, 'barrido'], [195, P4, 'iris'], [320, P5, 'barrido'], [387, P6, 'zoom'],
  [495, P7, 'empuje'], [627, P8, 'zoom'], [698, P9, 'destello'], [826, P10, 'barrido'], [900, P11, 'zoom'], [954, P12, 'barrido'],
  [1032, P13, 'iris'], [1109, P14, 'barrido'], [1195, P15, 'destello'], [1260, P16, 'zoom'], [1378, P17, 'iris'], [1447, P18, 'barrido'],
  [1500, P19, 'zoom'], [1563, P20, 'destello'], [1611, P21, 'barrido'], [1690, P22, 'destello'], [1728, P23, 'fundido'], [1760, P24, 'iris'],
  [1797, P25, 'destello'],
];
const CLAVES = ['mellizos', 'novela,', 'ADN', 'veinte', 'diferencia.', 'gemelos', 'óvulo', 'mellizos', 'ciclo.', 'separado…', 'distinto.', 'alinear', 'óvulos,', 'hombres',
  'veinticuatro', 'fecundados.', 'lotería', 'treinta', 'tres', 'Colombia:', 'coincidía', 'mellizo.', 'error.', 'mamá,', 'embarazo,', 'papás.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
