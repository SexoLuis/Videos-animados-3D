/**
 * Síndrome de Couvade: papás con síntomas de embarazo (2026-12-18, guion del usuario) — 81,4 s + remate
 * Receta «ilustrativa» + explicación «superrealista pero cartoon»: el barbudo con náuseas, antojos y panza mientras
 * Sofi está embarazada; lista de síntomas plano por plano; rayos X del barbudo (sin bebé dentro); laboratorio con tubos
 * de sangre; gráficas de testosterona (baja), prolactina (sube) y cortisol (varía) con sus glándulas (hipófisis,
 * suprarrenal); ansiedad, empatía y rutina; línea de tiempo del embarazo; los síntomas se van al nacer el bebé.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: el barbudo (con Sofi embarazada, Leo y la Dra. Lupe).
 * Fuentes: PMC6200967, PMC3628883, PMC6771218, ScienceDirect 016230959490037X, PubMed 8000469.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO, Realce, Rasgos } from '../../lib/Reparto';
import { Hormona, Cifra } from '../../lib/Utileria';
import { Consultorio, Sala, Sillon } from '../../lib/Invierno';
import { Laboratorio, TuboSangre, Microscopio, CalendarioPared, Cocina } from '../../lib/Lugares';
import { Plato, Reloj } from '../../lib/Escenarios';
import { Aula, Columna, RayoDolor } from '../../lib/Escenas2';
import { Estomago, Intestino, Ojitos, Boquita, Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Ejes, Suprarrenal } from '../../lib/Ciencia';
import { Hospital } from '../../lib/Mujeres';
import tiempos from './tiempos.json';

export const TOTAL = 2497;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI: Rasgos = { ...REPARTO.pareja, ropa: 'sudadera', color: '#f59ac0', colorS: '#d87aa0', color2: '#f4f1ea', manga: 'larga' };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora, GODIN = REPARTO.oficinista;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const panzaI: Br = { e: [-220, 220], m: [-90, 330], mano: 'abierta' };
const panzaD: Br = { e: [220, 220], m: [90, 330], mano: 'abierta' };
const bocaD: Br = { e: [220, 60], m: [40, -110], mano: 'abierta' };
const espaldaI: Br = { e: [-250, 200], m: [-170, 330], mano: 'abierta' };
const VERDE = '#bcd890';
const TESTO = '#3f9fe0', PRL = '#f59ac0', CORT = '#ff9a3c';

// ======================= utilería =======================
const Defs: React.FC = () => (
  <defs>
    <radialGradient id="cv-x" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#eef9ff" stopOpacity={0.95} /><stop offset="1" stopColor="#8ec8e8" stopOpacity={0.95} /></radialGradient>
    <filter id="cv-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="cv-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);
const Bebe: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'cerrados' | 'feliz' | 'normal' }> = ({ x, y, s = 1, r = 0, ojos = 'cerrados' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={20} cy={30} rx={110} ry={70} fill="#fff6e0" {...P} />
    <path d="M-60,0 Q20,-40 110,10 Q120,60 40,90 Q-40,90 -70,50 Z" fill="#9ad0f0" {...P} strokeWidth={5} />
    <circle cx={-70} cy={0} r={62} fill="#f4c8b0" {...P} />
    <path d="M-100,-50 q20,-20 40,-4" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <g transform="translate(-70,6)"><Ojitos sep={22} r={11} tipo={ojos} piel="#f4c8b0" /><Boquita y={26} tipo="sonrisa" w={10} /></g>
    <ellipse cx={-96} cy={24} rx={12} ry={7} fill="#f0857f" opacity={0.7} /><ellipse cx={-44} cy={24} rx={12} ry={7} fill="#f0857f" opacity={0.7} />
  </g>
);
const Bascula: React.FC<{ x: number; y: number; s?: number; v: number; num?: string }> = ({ x, y, s = 1, v, num }) => {
  const a = -60 + v * 120;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-170} y={-40} width={340} height={80} rx={24} fill="#e8eef4" {...P} />
      <circle cx={0} cy={-90} r={80} fill="#fffaf0" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={-158} x2={0} y2={-142} stroke={INK} strokeWidth={4} transform={`rotate(${-60 + i * 15},0,-90)`} />)}
      <line x1={0} y1={-90} x2={0} y2={-150} stroke="#e8303a" strokeWidth={8} strokeLinecap="round" transform={`rotate(${a},0,-90)`} />
      <circle cx={0} cy={-90} r={10} fill={INK} />
      {num && <Cifra x={0} y={-200} texto={num} s={0.6} />}
    </g>
  );
};
const Frasco: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-180} width={140} height={190} rx={26} fill="#c8e8c0" fillOpacity={0.6} {...P} />
    {[[-30, -110], [20, -60], [-10, -20], [30, -130]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={20} ry={36} fill="#7ab83a" stroke={INK} strokeWidth={4} transform={`rotate(${i * 30},${a},${b})`} />)}
    <rect x={-80} y={-210} width={160} height={40} rx={10} fill="#e8303a" {...P} />
  </g>
);
const Helado: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-50,0 L0,150 L50,0 Z" fill="#e0a860" {...P} />
    <circle cx={-20} cy={-20} r={44} fill="#ff9ab0" {...P} /><circle cx={24} cy={-30} r={44} fill="#fff0c8" {...P} /><circle cx={0} cy={-70} r={40} fill="#8a5a3a" {...P} />
    <circle cx={8} cy={-110} r={12} fill="#e8303a" {...P} strokeWidth={4} />
  </g>
);
/** Gráfica de hormona: dir 1 sube, -1 baja, 0 ondula */
const Curva: React.FC<{ x: number; y: number; w: number; h: number; t: number; dir: number; c: string }> = ({ x, y, w, h, t, dir, c }) => {
  const n = Math.max(2, Math.floor(60 * t));
  const v = (u: number) => (dir > 0 ? 0.25 + 0.6 * u : dir < 0 ? 0.85 - 0.6 * u : 0.5 + 0.28 * Math.sin(u * 9));
  const d = Array.from({ length: n }).map((_, i) => { const u = i / 60; return `${i ? 'L' : 'M'}${(x + u * w).toFixed(1)},${(y - v(u) * h).toFixed(1)}`; }).join(' ');
  const u1 = (n - 1) / 60;
  return (
    <g>
      <rect x={x - 70} y={y - h - 60} width={w + 140} height={h + 140} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={x} y={y} w={w} h={h} />
      <path d={d} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x + u1 * w} cy={y - v(u1) * h} r={16} fill={c} stroke={INK} strokeWidth={4} />
    </g>
  );
};
/** Flecha gorda arriba/abajo */
const Flecha: React.FC<{ x: number; y: number; s?: number; dir: 1 | -1; c: string }> = ({ x, y, s = 1, dir, c }) => (
  <g transform={`translate(${x},${y}) scale(${s},${s * dir})`}>
    <path d="M-30,60 L-30,-10 L-70,-10 L0,-90 L70,-10 L30,-10 L30,60 Z" fill={c} {...P} />
  </g>
);
/** Silueta de rayos X del barbudo con órganos */
const RayosX: React.FC<{ zoom?: number; vacio?: number }> = ({ vacio = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Defs />
      <path d="M380,820 Q540,780 700,820 Q800,1000 780,1300 Q770,1500 700,1620 L380,1620 Q310,1500 300,1300 Q280,1000 380,820 Z" fill="url(#cv-x)" {...P} />
      <circle cx={540} cy={620} r={170} fill="url(#cv-x)" {...P} />
      <path d="M400,560 q-30,-120 140,-140 q170,20 140,140" fill="#1d191a" opacity={0.6} />
      <ellipse cx={540} cy={740} rx={120} ry={60} fill="#1d191a" opacity={0.55} />
      <g transform="translate(540,600) scale(0.55)"><Cerebro ojos="normal" boca="sonrisa" patas={0} /></g>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 110} cy={1000} rx={90} ry={140} fill="#ffc0cc" opacity={0.75} stroke="#d88a9a" strokeWidth={5} />)}
      <g transform="translate(470,1200) scale(0.6)"><Estomago ojos="susto" boca="o" /></g>
      <g transform="translate(560,1430) scale(0.75)"><Intestino ojos="normal" mueve={1} /></g>
      {vacio > 0 && <g opacity={vacio}>
        <circle cx={680} cy={1300} r={90} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 16" transform={`rotate(${f * 2},680,1300)`} />
        <Tache x={680} y={1300} s={1.1} />
      </g>}
    </g>
  );
};
const Nube: React.FC<{ x: number; y: number; s?: number; lluvia?: boolean; sol?: boolean }> = ({ x, y, s = 1, lluvia, sol }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {sol ? <g><circle r={70} fill="#ffd23f" {...P} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d="M-10,-84 L0,-110 L10,-84 Z" fill="#ffb03a" stroke={INK} strokeWidth={3} transform={`rotate(${i * 45 + f})`} />)}</g>
        : <g>{[[-50, 0, 50], [0, -24, 60], [50, 0, 50]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#7a7a8a" {...P} />)}
          {lluvia && [0, 1, 2, 3].map((k) => <path key={k} d={`M${-50 + k * 32},${50 + ((f * 6 + k * 13) % 60)} l-6,18`} stroke="#6ec8ff" strokeWidth={6} strokeLinecap="round" />)}</g>}
    </g>
  );
};

// ---- escenario de la casa
const Casa: React.FC<{ children?: React.ReactNode; s?: number; cx?: number; cy?: number; c?: [string, string] }> = ({ children, s = 1, cx = 540, cy = 1150, c = ['#9a7ad8', '#1a1030'] }) => (
  <Stage colores={c} bokeh={false}>
    <Cam cx={cx} cy={cy} s={s}><Sala>{children}</Sala></Cam>
  </Stage>
);

// ======================= planos =======================
const P1: React.FC = () => { // ¿Y si te dijera que hay hombres que sienten náuseas,
  const f = useCurrentFrame();
  if (f < 48) return (
    <Casa s={ip(f, [22, 46], [1.0, 5])} cx={ip(f, [22, 46], [540, 540])} cy={ip(f, [22, 46], [1150, 1430])}>
      <Barbudo x={540} y={1150} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.3], color: VERDE, sudor: 1 }} brazoI={panzaI} brazoD={bocaD} />
    </Casa>
  );
  return (
    <Info c={['#bcd890', '#1a2a08']} tarjeta={false} s={ip(f, [48, 60], [2, 1.2])} cy={1150}>
      <g transform={`translate(540,1150) scale(2.4) rotate(${Math.sin(f / 3) * 6})`}><Estomago ojos="susto" boca="o" amasa={1} /></g>
      <Impacto x={540} y={1150} t={(f - 48) / 14} r={420} c="#fff" />
    </Info>
  );
};

const P2: React.FC = () => { // tienen antojos,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 39], [1.1, 1.2])}>
        <Cocina>
          <Barbudo x={540} y={1150} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-230, 60], m: [-200, -90], mano: 'puño' }} brazoD={{ e: [230, 60], m: [200, -90], mano: 'puño' }} />
          <Frasco x={540 - 0.85 * 200} y={1150 - 0.85 * 60} s={0.6} />
          <Helado x={540 + 0.85 * 200} y={1150 - 0.85 * 150} s={0.6} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // engordan
  const f = useCurrentFrame();
  return (
    <Casa s={1.1} cy={1250} c={['#7ed9a0', '#0a2a18']}>
      <Barbudo x={540} y={1120} s={0.8} panza={lin(f, [0, 20], [0.2, 0.6])} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1] }} brazoI={abajoI} brazoD={abajoD} />
      <Bascula x={540} y={1600} s={1} v={lin(f, [0, 20], [0.3, 0.8])} />
    </Casa>
  );
};

const P4: React.FC = () => { // y hasta desarrollan barriga…
  const f = useCurrentFrame();
  return (
    <Casa s={ip(f, [0, 61], [1.1, 1.3])} cy={1250} c={['#ff9ab0', '#3a0a1a']}>
      <Barbudo x={540} y={1120} s={0.85} panza={lin(f, [0, 40], [0.6, 1.4])} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 1] }} brazoI={panzaI} brazoD={panzaD} />
    </Casa>
  );
};

const P5: React.FC = () => { // ¡cuando la embarazada es su pareja!
  const f = useCurrentFrame();
  return (
    <Casa s={ip(f, [0, 88], [1.25, 1.0])} cx={ip(f, [0, 30], [620, 540])}>
      <Sillon x={540} y={1100} w={900} c="#6a8ac8" />
      <Persona r={SOFI} x={330} y={1070} s={0.78} panza={1.4} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, 0] }} brazoI={panzaI} brazoD={{ e: [200, 160], m: [80, 240], mano: 'abierta' }} />
      <Barbudo x={740} y={1070} s={0.78} panza={1.4} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [-1, 0], color: VERDE }} brazoI={panzaI} brazoD={panzaD} />
      <Impacto x={540} y={1000} t={(f - 10) / 14} r={400} c="#fff" />
    </Casa>
  );
};

const P6: React.FC = () => { // No, no es que estén compitiendo por quién sufre más durante el embarazo.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff6a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 125], [1.0, 1.1])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a2a4a" />
        {/* ring */}
        <path d="M-200,1440 L1280,1440 L1400,1700 L-320,1700 Z" fill="#4a7ac8" {...P} />
        {[1100, 1200, 1300].map((y) => <line key={y} x1={-300} y1={y} x2={1380} y2={y} stroke="#fff" strokeWidth={10} />)}
        {/* marcador */}
        <rect x={340} y={760} width={400} height={170} rx={20} fill="#1d191a" {...P} />
        <Cifra x={450} y={860} texto={String(Math.min(9, Math.floor(f / 12)))} s={0.8} />
        <Cifra x={630} y={860} texto={String(Math.min(9, Math.floor(f / 13)))} s={0.8} />
        <Persona r={SOFI} x={300} y={1160} s={0.75} panza={1.4} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={panzaI} brazoD={{ e: [200, 0], m: [120, -170], mano: 'abierta' }} />
        <Barbudo x={780} y={1160} s={0.75} panza={1.4} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0], sudor: 1, color: VERDE }} brazoI={{ e: [-200, 0], m: [-120, -170], mano: 'abierta' }} brazoD={panzaD} />
        <Tache x={540} y={1010} s={pop(f, 20)} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Lo curioso es que esto tiene una explicación
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 82], [1.0, 1.12])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1100} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [200, -150], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // y se conoce como síndrome de Couvade.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8a070', '#3a2410']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 86], [1.0, 1.1])}>
        <Aula pizarron={<g>
          {/* dibujo de gis: hombre con panza y bebé */}
          <g stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9}>
            <circle cx={440} cy={600} r={50} /><path d="M440,650 L440,700 M380,700 Q440,690 500,700 Q560,780 500,860 L380,860 Q350,780 380,700 Z" />
            <path d="M600,700 L680,700 M640,660 L640,740" />
            <circle cx={780} cy={720} r={40} /><path d="M740,760 Q780,820 820,760" />
          </g>
        </g>}>
          <Persona r={LUPE} x={250} y={1230} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.5] }} brazoI={abajoI} brazoD={{ e: [230, -40], m: [330, -200], mano: 'señala' }} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Algunos futuros papás comienzan a experimentar síntomas
  const f = useCurrentFrame();
  return (
    <Casa s={ip(f, [0, 98], [0.95, 1.05])} c={['#6ec8ff', '#0a2040']}>
      <Persona r={LEO} x={220} y={1160} s={0.7} panza={0.8} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.5, 0], color: VERDE }} brazoI={panzaI} brazoD={bocaD} />
      <Persona r={GODIN} x={860} y={1160} s={0.7} panza={0.8} cabeza={{ boca: 'bostezo', cejas: 'cansado', mira: [-0.5, 0] }} brazoI={espaldaI} brazoD={abajoD} />
      <Barbudo x={540} y={1200} s={0.78} panza={1} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], sudor: 1 }} brazoI={panzaI} brazoD={panzaD} />
    </Casa>
  );
};

const P10: React.FC = () => { // muy parecidos a los del embarazo.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={1} cy={1080}>
      <rect x={40} y={560} width={480} height={1060} rx={40} fill="#ffe0ea" {...P} />
      <rect x={560} y={560} width={480} height={1060} rx={40} fill="#e0f0ff" {...P} />
      <Persona r={SOFI} x={280} y={1150} s={0.6} panza={1.4} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0], color: VERDE }} brazoI={panzaI} brazoD={bocaD} />
      <Barbudo x={800} y={1150} s={0.6} panza={1.4} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0], color: VERDE }} brazoI={panzaI} brazoD={bocaD} />
      <path d="M520,1100 L560,1100 M520,1130 L560,1130" stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={pop(f, 14)} />
    </Info>
  );
};

const P11: React.FC = () => { // Y aunque parezca una broma,
  const f = useCurrentFrame();
  const r = Math.abs(Math.sin(f / 3));
  return (
    <Casa s={1.1} c={['#ffd04a', '#4a2a08']}>
      <Persona r={LEO} x={300} y={1160} s={0.8} inclina={-8 * r} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0], parpado: 0.6 }} brazoI={{ e: [-200, 160], m: [-40, 250], mano: 'puño' }} brazoD={{ e: [230, 40], m: [330, -80], mano: 'señala' }} />
      <Barbudo x={780} y={1160} s={0.8} panza={1.2} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-1, 0] }} brazoI={panzaI} brazoD={panzaD} />
      {/* nariz de payaso */}
      <circle cx={780} cy={1160 - 0.8 * 200 + 30} r={26} fill="#ff3a4a" stroke={INK} strokeWidth={5} opacity={pop(f, 6)} />
    </Casa>
  );
};

const P12: React.FC = () => { // es algo que realmente ocurre.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 62], [1.0, 1.1])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1100} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 0] }} brazoI={{ e: [-220, 120], m: [-80, 160], mano: 'abierta' }} brazoD={{ e: [220, 120], m: [80, 160], mano: 'abierta' }} />
          <g transform={`translate(540,${1100 + 0.9 * 140})`}><rect x={-120} y={-150} width={240} height={300} rx={14} fill="#c8a060" {...P} /><rect x={-100} y={-120} width={200} height={250} fill="#fff" />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={-80} y={-90 + k * 50} width={120 + (k % 2) * 30} height={14} rx={7} fill="#9ab0c8" />)}</g>
          <Palomita x={800} y={760} s={1.3 * pop(f, 16)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const Sintoma: React.FC<{ c: [string, string]; children: React.ReactNode; s?: number; cy?: number }> = ({ c, children, s = 1.2, cy = 1120 }) => <Casa s={s} cy={cy} c={c}>{children}</Casa>;
const P13: React.FC = () => { // Pueden sentir náuseas,
  const f = useCurrentFrame();
  return (
    <Sintoma c={['#bcd890', '#1a2a08']}>
      <Barbudo x={540} y={1150} s={0.85} panza={1} inclina={Math.sin(f / 4) * 6} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.5], color: VERDE, sudor: 1 }} brazoI={panzaI} brazoD={bocaD} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${380 + k * 160},${720 + Math.sin(f / 5 + k) * 10} q20,-20 40,0 t40,0`} fill="none" stroke="#7ab83a" strokeWidth={10} strokeLinecap="round" />)}
    </Sintoma>
  );
};
const P14: React.FC = () => { // mareos,
  const f = useCurrentFrame();
  return (
    <Sintoma c={['#b07aff', '#1a0a30']}>
      <Barbudo x={540} y={1150} s={0.85} panza={1} inclina={Math.sin(f / 5) * 12} cabeza={{ boca: 'ondulada', cejas: 'cansado', mira: [Math.cos(f / 3), Math.sin(f / 3)] }} brazoI={{ e: [-250, 60], m: [-330, -60], mano: 'abierta' }} brazoD={{ e: [250, 60], m: [330, -60], mano: 'abierta' }} />
      {[0, 1, 2].map((k) => { const a = f / 6 + (k * Math.PI * 2) / 3; return <path key={k} d="M0,-20 L6,-6 L20,0 L6,6 L0,20 L-6,6 L-20,0 L-6,-6 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} transform={`translate(${540 + Math.cos(a) * 170},${740 + Math.sin(a) * 40})`} />; })}
    </Sintoma>
  );
};
const P15: React.FC = () => { // cansancio,
  const f = useCurrentFrame();
  return (
    <Sintoma c={['#3a4a8a', '#0b0e1e']}>
      <Sillon x={540} y={1100} w={840} c="#6a8ac8" />
      <Barbudo x={540} y={1060} s={0.8} panza={1} inclina={-14} cabeza={{ boca: 'bostezo', cejas: 'cansado', dormido: true }} brazoI={panzaI} brazoD={abajoD} />
      <Zzz x={700} y={800} s={1.4} />
    </Sintoma>
  );
};
const P16: React.FC = () => { // dolor de espalda,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a6a', '#3a0a08']} tarjeta={false} s={1} cy={1100}>
      <Barbudo x={420} y={1100} s={0.8} panza={1.2} inclina={-10} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={espaldaI} brazoD={panzaD} />
      <Columna x={830} y={1100} s={1} n={7} dolor={5} />
      <RayoDolor x={830} y={1300} s={0.8} />
      <Callout x={830} y={1320} tx={760} ty={1620} t="Zona lumbar" o={pop(f, 8)} s={1} />
    </Info>
  );
};
const P17: React.FC = () => { // cambios de humor,
  const f = useCurrentFrame();
  const feliz = Math.floor(f / 8) % 2 === 0;
  return (
    <Sintoma c={feliz ? ['#ffd04a', '#4a2a08'] : ['#5a6a9a', '#0b0e1e']}>
      <Barbudo x={540} y={1150} s={0.85} panza={1} cabeza={{ boca: feliz ? 'grande' : 'triste', cejas: feliz ? 'arriba' : 'preocupado', mira: [0, 0] }} brazoI={feliz ? { e: [-250, 0], m: [-300, -200], mano: 'abierta' } : panzaI} brazoD={feliz ? { e: [250, 0], m: [300, -200], mano: 'abierta' } : bocaD} />
      <Nube x={540} y={700} s={0.9} sol={feliz} lluvia={!feliz} />
    </Sintoma>
  );
};
const P18: React.FC = () => { // aumento del apetito
  const f = useCurrentFrame();
  const m = Math.abs(Math.sin(f / 3));
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.2}>
        <Cocina>
          <Barbudo x={540} y={1150} s={0.85} panza={1.1} cabeza={{ boca: m > 0.5 ? 'mastica' : 'grande', cejas: 'arriba', mira: [0, 0.6], mejillasLlenas: 1 }} brazoI={{ e: [-200, 100], m: [-60, 200], mano: 'puño' }} brazoD={{ e: [200, 60], m: [60, -60 + m * 40], mano: 'puño' }} />
          <Plato x={540} y={1400} s={1.2} montaña={1} />
        </Cocina>
      </Cam>
    </Stage>
  );
};
const P19: React.FC = () => { // e incluso subir de peso.
  const f = useCurrentFrame();
  return (
    <Casa s={1.05} cy={1250} c={['#7ed9a0', '#0a2a18']}>
      <Barbudo x={540} y={1120} s={0.8} panza={lin(f, [0, 40], [1, 1.6])} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1] }} brazoI={panzaI} brazoD={panzaD} />
      <Bascula x={540} y={1600} s={1} v={lin(f, [0, 40], [0.5, 1])} />
    </Casa>
  );
};

const P20: React.FC = () => { // Pero ¿cómo es posible que el cuerpo del hombre reaccione así
  const f = useCurrentFrame();
  return (
    <Info c={['#3a6aa8', '#0e1c3a']} tarjeta={false} s={ip(f, [0, 97], [0.9, 1.0])} cy={1150}>
      <RayosX />
      <Callout x={630} y={1000} tx={800} ty={760} t="Pulmones" o={pop(f, 20)} s={1.1} />
      <Callout x={470} y={1200} tx={330} ty={1180} t="Estómago" o={pop(f, 34)} s={1.1} />
      <Callout x={560} y={1450} tx={760} ty={1620} t="Intestinos" o={pop(f, 48)} s={1.1} />
    </Info>
  );
};
const P21: React.FC = () => { // si no lleva un bebé dentro?
  const f = useCurrentFrame();
  return (
    <Info c={['#3a6aa8', '#0e1c3a']} tarjeta={false} s={ip(f, [0, 20], [1.0, 1.7])} cx={ip(f, [0, 20], [540, 640])} cy={ip(f, [0, 20], [1150, 1300])}>
      <RayosX vacio={lin(f, [16, 30], [0, 1])} />
    </Info>
  );
};

const P22: React.FC = () => { // La explicación no está del todo clara,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0d0', '#0a2a30']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 69], [1.0, 1.1])}>
        <Laboratorio>
          <Persona r={LUPE} x={540} y={1100} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.4, -0.4] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [180, -100], mano: 'abierta' }} />
          {/* rompecabezas incompleto */}
          <g transform="translate(830,760)">
            {[[0, 0, '#ffd23f'], [100, 0, '#6ec8ff'], [0, 100, '#ff9ab0']].map(([a, b, c], i) => <rect key={i} x={(a as number) - 50} y={(b as number) - 50} width={96} height={96} rx={14} fill={c as string} {...P} />)}
            <rect x={50} y={50} width={96} height={96} rx={14} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
          </g>
          {/* niebla */}
          {[0, 1, 2].map((k) => <ellipse key={k} cx={((f * 2 + k * 400) % 1400) - 200} cy={900 + k * 200} rx={260} ry={60} fill="#fff" opacity={0.18} />)}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};
const P23: React.FC = () => { // pero los investigadores han encontrado cambios hormonales en algunos futuros padres.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0d0', '#0a2a30']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 160], [1.0, 1.15])}>
        <Laboratorio>
          <Microscopio x={260} y={1400} s={0.9} />
          {[0, 1, 2, 3].map((k) => <TuboSangre key={k} x={620 + k * 90} y={1400} s={0.9} nivel={0.7} tapa={[TESTO, PRL, CORT, '#7a5ad0'][k]} />)}
          <Persona r={LUPE} x={400} y={1100} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.4] }} brazoI={abajoI} brazoD={{ e: [220, 100], m: [320, 120], mano: 'abierta' }} />
          {f > 60 && [[TESTO, 'corona'], [PRL, 'moño'], [CORT, 'casco']].map(([c, a], k) => <Hormona key={k} x={640 + k * 130} y={820} s={0.55 * pop(f, 60 + k * 8)} c={c} acc={a as any} ojos="feliz" boca="sonrisa" baila={1} seed={k} />)}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};
const HormonaPlano: React.FC<{ c: [string, string]; col: string; acc: any; dir: number; flecha?: 1 | -1; t: string; dur: number }> = ({ c, col, acc, dir, flecha, t, dur }) => {
  const f = useCurrentFrame();
  return (
    <Info c={c} tarjeta={false} s={1} cy={1100}>
      <Curva x={240} y={1560} w={640} h={380} t={lin(f, [0, dur], [0.15, 1])} dir={dir} c={col} />
      <Hormona x={300} y={780} s={1.1 * pop(f, 0)} c={col} acc={acc} ojos={dir < 0 ? 'sueño' : 'feliz'} boca={dir < 0 ? 'triste' : 'grande'} baila={1} />
      {flecha && <Flecha x={760} y={780} s={1.2 * pop(f, 6)} dir={flecha} c={col} />}
      <Callout x={360} y={780} tx={480} ty={640} t={t} o={pop(f, 4)} s={1.3} />
    </Info>
  );
};
const P24: React.FC = () => <HormonaPlano c={['#3f6fae', '#0b1830']} col={TESTO} acc="corona" dir={-1} flecha={-1} t="Testosterona" dur={50} />; // variaciones en la testosterona,
const P25: React.FC = () => <HormonaPlano c={['#b04a6a', '#2a0a16']} col={PRL} acc="moño" dir={1} flecha={1} t="Prolactina" dur={24} />; // la prolactina
const P26: React.FC = () => <HormonaPlano c={['#b0603a', '#2a1006']} col={CORT} acc="casco" dir={0} t="Cortisol" dur={34} />; // y el cortisol,
const P27: React.FC = () => { // hormonas relacionadas con el comportamiento,
  const f = useCurrentFrame();
  return (
    <Info c={['#9a7ad8', '#1a1030']} tarjeta={false} s={1} cy={1100}>
      <g transform="translate(540,880) scale(1.5)"><Cerebro ojos="feliz" boca="sonrisa" patas={0} /></g>
      {/* hipófisis */}
      <circle cx={560} cy={1020} r={40} fill="#ffd23f" opacity={0.6 * (0.6 + 0.4 * Math.sin(f / 4))} filter="url(#cv-blur-s)" />
      <Defs />
      <circle cx={560} cy={1020} r={22} fill="#ffb03a" {...P} strokeWidth={4} />
      <g transform="translate(860,1350) scale(0.9)"><Suprarrenal x={0} y={0} s={1} suelta={1} ojos="normal" /></g>
      {[0, 1, 2].map((k) => { const t = ((f / 40 + k / 3) % 1); return <Hormona key={k} x={560 + t * 120 - k * 30} y={1060 + t * 300} s={0.4} c={[PRL, TESTO, CORT][k]} acc="ninguno" ojos="feliz" boca="sonrisa" />; })}
      <Callout x={560} y={1020} tx={300} ty={1200} t="Hipófisis" o={pop(f, 8)} s={1.2} />
      <Callout x={800} y={1280} tx={780} ty={1640} t="Suprarrenal" o={pop(f, 22)} s={1.1} />
    </Info>
  );
};
const P28: React.FC = () => { // el estrés
  const f = useCurrentFrame();
  const [sx] = shake(f, 2);
  const a = Math.PI * (1 - lin(f, [0, 18], [0.3, 0.95]));
  return (
    <Casa s={1.2} cx={540 + sx} c={['#ff6a6a', '#3a0a10']}>
      <Barbudo x={540} y={1150} s={0.85} panza={1} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], sudor: 1 }} brazoI={{ e: [-250, 40], m: [-180, -160], mano: 'abierta' }} brazoD={{ e: [250, 40], m: [180, -160], mano: 'abierta' }} />
      <g transform="translate(850,820) scale(0.8)">
        <path d="M-130,0 A130,130 0 0 1 130,0 Z" fill="#fffaf0" {...P} />
        {['#7ed957', '#ffd23f', '#ff9a3c', '#ff4a4a'].map((c, i) => { const a0 = Math.PI * (1 - i / 4), a1 = Math.PI * (1 - (i + 1) / 4); return <path key={i} d={`M${Math.cos(a0) * 110},${-Math.sin(a0) * 110} A110,110 0 0 1 ${Math.cos(a1) * 110},${-Math.sin(a1) * 110}`} fill="none" stroke={c} strokeWidth={26} />; })}
        <line x1={0} y1={0} x2={Math.cos(a) * 96} y2={-Math.sin(a) * 96} stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle r={16} fill={INK} />
      </g>
    </Casa>
  );
};
const P29: React.FC = () => { // y la adaptación a la paternidad.
  const f = useCurrentFrame();
  return (
    <Casa s={1.15} c={['#7ed9a0', '#0a2a18']}>
      {/* cuna en armado */}
      <g transform="translate(820,1380)">
        <rect x={-170} y={-140} width={340} height={140} rx={10} fill="#f4e0c0" {...P} />
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={-140 + i * 46} y1={-140} x2={-140 + i * 46} y2={0} stroke={INK} strokeWidth={6} opacity={i < f / 8 ? 1 : 0} />)}
        <rect x={-180} y={0} width={360} height={30} fill="#c8a070" {...P} />
      </g>
      <Barbudo x={430} y={1150} s={0.8} panza={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.4] }} brazoI={{ e: [-200, 160], m: [-40, 250], mano: 'puño' }} brazoD={{ e: [250, 100], m: [340, 200], mano: 'puño' }} />
      <g transform={`translate(${430 + 0.8 * 340},${1150 + 0.8 * 200}) rotate(${Math.sin(f / 2) * 30})`}><rect x={-8} y={-70} width={16} height={70} fill="#5a3a22" {...P} strokeWidth={4} /><rect x={-34} y={-96} width={68} height={30} rx={6} fill="#8a8a9a" {...P} strokeWidth={4} /></g>
    </Casa>
  );
};
const P30: React.FC = () => { // Además, la ansiedad,
  const f = useCurrentFrame();
  return (
    <Casa s={1.2} c={['#2a3a66', '#0b0e1e']}>
      <Reloj x={850} y={720} r={90} hora={3 + f / 40} cara ojos="sueño" />
      <Barbudo x={500} y={1150} s={0.85} panza={1} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [Math.sin(f / 5), 0], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [60, -80], mano: 'puño' }} />
    </Casa>
  );
};
const P31: React.FC = () => { // la empatía
  const f = useCurrentFrame();
  const b = 1 + Math.max(0, Math.sin(f / 4)) * 0.15;
  return (
    <Casa s={1.05} c={['#ff9ab0', '#3a0a1a']}>
      <Persona r={SOFI} x={330} y={1150} s={0.78} panza={1.4} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={panzaI} brazoD={{ e: [220, 60], m: [330, 120], mano: 'abierta' }} />
      <Barbudo x={760} y={1150} s={0.78} panza={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-330, 120], mano: 'abierta' }} brazoD={panzaD} />
      <path d={`M540,${760} c-60,-60 -140,0 -70,60 l70,60 l70,-60 c70,-60 -10,-120 -70,-60 Z`} fill="#ff5a7a" {...P} transform={`translate(540,800) scale(${b}) translate(-540,-800)`} />
      <path d="M380,820 Q540,700 700,820" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-f * 3} opacity={0.8} />
    </Casa>
  );
};
const P32: React.FC = () => { // y los cambios en la rutina durante el embarazo también pueden influir.
  const f = useCurrentFrame();
  return (
    <Casa s={ip(f, [0, 126], [1.0, 1.1])} c={['#2a3a66', '#0b0e1e']}>
      <CalendarioPared x={820} y={700} s={0.7} hojas={1} />
      <Reloj x={250} y={700} r={80} hora={2 + f / 30} cara ojos="sueño" />
      {/* refri abierto de madrugada */}
      <g transform="translate(300,1180)"><rect x={-130} y={-300} width={260} height={560} rx={20} fill="#e8eef4" {...P} /><rect x={-110} y={-280} width={220} height={520} fill="#fff6c0" /><circle r={200} fill="#fff6a0" opacity={0.25} filter="url(#cv-blur)" /></g>
      <Defs />
      <Barbudo x={620} y={1150} s={0.8} panza={1} cabeza={{ boca: 'mastica', cejas: 'cansado', mira: [-1, 0], parpado: 0.4 }} brazoI={{ e: [-220, 60], m: [-330, 40], mano: 'abierta' }} brazoD={panzaD} />
    </Casa>
  );
};
const P33: React.FC = () => { // Y lo más curioso es que algunos hombres empiezan a experimentar estos síntomas durante el embarazo de su pareja
  const f = useCurrentFrame();
  const t = lin(f, [10, 150], [0, 1]);
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1} cy={1100}>
      <rect x={120} y={760} width={840} height={700} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={200} y={1340} w={680} h={480} />
      {Array.from({ length: 9 }).map((_, i) => <Cifra key={i} x={240 + i * 76} y={1410} texto={String(i + 1)} s={0.32} />)}
      <path d={Array.from({ length: Math.max(2, Math.floor(60 * t)) }).map((_, i) => { const u = i / 60; const v = 0.15 + 0.6 * Math.sin(Math.min(1, u * 1.1) * Math.PI * 0.75); return `${i ? 'L' : 'M'}${(240 + u * 608).toFixed(1)},${(1340 - v * 420).toFixed(1)}`; }).join(' ')} fill="none" stroke="#e8303a" strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(${240 + t * 600},800) scale(0.38)`}><Barbudo x={0} y={0} s={1} panza={0.4 + t} cabeza={{ boca: 'ondulada', cejas: 'preocupado', color: VERDE }} brazoI={panzaI} brazoD={panzaD} /></g>
      <Callout x={500} y={1100} tx={340} ty={640} t="Síntomas" o={pop(f, 20)} s={1.2} />
    </Info>
  );
};
const P34: React.FC = () => { // y pueden desaparecer después del nacimiento del bebé.
  const f = useCurrentFrame();
  const nace = f > 40;
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 106], [1.0, 1.08])}>
        <Consultorio>
          <Hospital x={850} y={820} s={0.5} />
          <Barbudo x={500} y={1150} s={0.85} panza={nace ? lin(f, [40, 70], [1.2, 0]) : 1.2} cabeza={{ boca: nace ? 'grande' : 'dientes', cejas: 'arriba', mira: [0, 0], color: nace ? undefined : VERDE }} brazoI={nace ? { e: [-250, 0], m: [-300, -200], mano: 'abierta' } : panzaI} brazoD={nace ? { e: [250, 0], m: [300, -200], mano: 'abierta' } : panzaD} />
          {nace && [0, 1, 2, 3].map((k) => { const t = lin(f, [40 + k * 4, 90 + k * 4], [0, 1]); return <g key={k} transform={`translate(${500 + (k - 1.5) * 160 * t},${1150 - t * 600})`} opacity={1 - t}>
            {k === 0 && <path d="M-30,0 q20,-20 40,0 t40,0" fill="none" stroke="#7ab83a" strokeWidth={10} strokeLinecap="round" />}
            {k === 1 && <Zzz x={0} y={0} s={0.8} />}
            {k === 2 && <RayoDolor x={0} y={0} s={0.5} />}
            {k === 3 && <Nube x={0} y={0} s={0.5} lluvia />}
          </g>; })}
          <Impacto x={500} y={1100} t={(f - 40) / 14} r={380} c="#fff" />
        </Consultorio>
      </Cam>
    </Stage>
  );
};
const P35: React.FC = () => { // Así que sí, hay futuros papás que empiezan a vivir el embarazo
  const f = useCurrentFrame();
  return (
    <Casa s={ip(f, [0, 108], [1.0, 1.1])} c={['#ff9ab0', '#3a0a1a']}>
      <Sillon x={540} y={1100} w={900} c="#6a8ac8" />
      <Persona r={SOFI} x={330} y={1070} s={0.78} panza={1.4} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={panzaI} brazoD={{ e: [200, 160], m: [80, 240], mano: 'abierta' }} />
      <Barbudo x={750} y={1070} s={0.78} panza={1.3} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={panzaI} brazoD={panzaD} />
      {[0, 1, 2].map((k) => { const t = ((f / 50 + k / 3) % 1); return <path key={k} d="M0,-10 c-14,-14 -34,0 -16,14 l16,14 l16,-14 c18,-14 -2,-28 -16,-14 Z" fill="#ff5a7a" stroke={INK} strokeWidth={4} transform={`translate(${480 + k * 60},${880 - t * 200})`} opacity={1 - t} />; })}
    </Casa>
  );
};
const P36: React.FC = () => { // incluso antes de tener al bebé en brazos.
  const f = useCurrentFrame();
  const cara = f > 70;
  return (
    <Casa s={cara ? ip(f, [70, 135], [1.45, 1.55]) : 1.15} cy={cara ? 1060 : 1150} c={['#ffd04a', '#4a2a08']}>
      <Barbudo x={540} y={1150} s={0.85} panza={0} cabeza={{ boca: cara ? 'grande' : 'sonrisa', cejas: 'arriba', mira: cara ? [0, 0] : [0, 0.8] }} brazoI={{ e: [-220, 160], m: [-20, 200], mano: 'abierta' }} brazoD={{ e: [220, 160], m: [40, 200], mano: 'abierta' }} />
      <Bebe x={560} y={1150 + 0.85 * 160} s={1.0} r={-8} ojos={cara ? 'feliz' : 'cerrados'} />
      {[0, 1].map((k) => { const t = ((f / 40 + k / 2) % 1); return <path key={k} d="M0,-10 c-14,-14 -34,0 -16,14 l16,14 l16,-14 c18,-14 -2,-28 -16,-14 Z" fill="#ff5a7a" stroke={INK} strokeWidth={4} transform={`translate(${700 + k * 60},${1100 - t * 200})`} opacity={1 - t} />; })}
    </Casa>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [84, P2, 'barrido'], [123, P3, 'destello'], [144, P4, 'zoom'], [205, P5, 'destello'], [293, P6, 'barrido'],
  [418, P7, 'iris'], [500, P8, 'barrido'], [586, P9, 'barrido'], [684, P10, 'empuje'], [738, P11, 'destello'], [780, P12, 'barrido'],
  [842, P13, 'zoom'], [892, P14, 'barrido'], [916, P15, 'barrido'], [944, P16, 'destello'], [978, P17, 'barrido'], [1010, P18, 'barrido'],
  [1052, P19, 'zoom'], [1118, P20, 'iris'], [1215, P21, 'zoom'], [1269, P22, 'fundido'], [1338, P23, 'barrido'], [1500, P24, 'zoom'],
  [1554, P25, 'barrido'], [1580, P26, 'barrido'], [1617, P27, 'iris'], [1686, P28, 'destello'], [1708, P29, 'barrido'], [1774, P30, 'fundido'],
  [1823, P31, 'barrido'], [1846, P32, 'barrido'], [1972, P33, 'empuje'], [2148, P34, 'destello'], [2254, P35, 'fundido'], [2362, P36, 'zoom'],
];
const CLAVES = ['náuseas,', 'barriga…', 'pareja!', 'compitiendo', 'Couvade.', 'embarazo.', 'broma,', 'mareos,', 'cansancio,', 'espalda,', 'humor,', 'apetito', 'peso.', 'dentro?', 'hormonales', 'testosterona,', 'prolactina', 'cortisol,', 'paternidad.', 'ansiedad,', 'empatía', 'rutina', 'desaparecer', 'brazos.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
