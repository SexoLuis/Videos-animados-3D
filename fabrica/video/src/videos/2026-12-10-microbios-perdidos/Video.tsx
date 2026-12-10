/**
 * Tu intestino perdió bacterias de tus ancestros (2026-12-10) — 48,0 s + remate
 * Protagonista: Don Chema. Secundarios: Tito y la Dra. Lupe.
 * Estudio: Stanford, Nature (oct-2026): tsimane (Bolivia) vs. hadza (Tanzania).
 * Metáforas: bacterias con maleta que se despiden, globo terráqueo con ruta, rueda de sospechosos,
 * bacteria entrenadora de defensas, museo con marcos vacíos. Los pueblos se muestran solo como paisaje (sin caricaturas de personas).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Bacteria, BurbujaSueno } from '../../lib/Utileria';
import { TejidoCuerpo, CalleNavidad, Consultorio } from '../../lib/Invierno';
import { Laboratorio, Microscopio, Cocina } from '../../lib/Lugares';
import { PlacaPetri, Lupa } from '../../lib/Escenas2';
import { Pastilla } from '../../lib/Intimo';
import tiempos from './tiempos.json';

export const TOTAL = 1494;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA = REPARTO.abuelo, TITO = REPARTO.nino, LUPE = REPARTO.doctora;
const COLORES = ['#7ed957', '#ff8ac0', '#6ec8ff', '#ffd23f', '#b07aff', '#ff9a3c'];
const brazoAbajo = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };

// ---------- utilería propia ----------
const Maleta: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#c8743a' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-20,-50 L-20,-66 Q-20,-74 -12,-74 L12,-74 Q20,-74 20,-66 L20,-50" fill="none" stroke={INK} strokeWidth={8} />
    <rect x={-50} y={-52} width={100} height={76} rx={10} fill={c} {...P} strokeWidth={5} />
    <rect x={-50} y={-20} width={100} height={10} fill="#7a4a2a" />
    <circle cx={-30} cy={10} r={8} fill="#ffd23f" stroke={INK} strokeWidth={3} />
  </g>
);

/** Bacteria viajera con maleta */
const Viajera: React.FC<{ x: number; y: number; s?: number; c: string; seed?: number; adios?: boolean; o?: number }> = ({ x, y, s = 1, c, seed = 0, adios = false, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      <Maleta x={x + 70 * s} y={y + 50 * s} s={s * 0.8} c={COLORES[(seed + 3) % 6]} />
      <Bacteria x={x} y={y} s={s} c={c} seed={seed} baila={0.6} ojos={adios ? 'feliz' : 'normal'} boca={adios ? 'sonrisa' : 'grande'} />
      {adios && <g transform={`translate(${x - 60 * s},${y - 60 * s}) rotate(${Math.sin(f / 3 + seed) * 25})`}>
        <line x1={0} y1={0} x2={-30 * s} y2={-50 * s} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <circle cx={-30 * s} cy={-50 * s} r={14 * s} fill={c} stroke={INK} strokeWidth={4} />
      </g>}
    </g>
  );
};

/** Bacteria fantasma (desaparecida): contorno punteado */
const Fantasma: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 9 + x) * 6}) scale(${s})`} opacity={o}>
      <ellipse rx={70} ry={58} fill="#fff" fillOpacity={0.1} stroke="#bfc8d8" strokeWidth={6} strokeDasharray="14 12" />
      <circle cx={-22} cy={-6} r={8} fill="#bfc8d8" /><circle cx={22} cy={-6} r={8} fill="#bfc8d8" />
    </g>
  );
};

/** Globo terráqueo simplificado (América a la izquierda, África a la derecha) */
const Globo: React.FC<{ x: number; y: number; s?: number; pins?: [number, number]; ruta?: number }> = ({ x, y, s = 1, pins = [0, 0], ruta = 0 }) => {
  const f = useCurrentFrame();
  const camino = 'M150,40 C120,-120 -60,-200 -170,-120 C-230,-60 -200,40 -150,110';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={330} fill="#6ec8ff" opacity={0.18} />
      <circle r={300} fill="#2f7ac8" {...P} strokeWidth={8} />
      <path d="M-200,-120 Q-140,-200 -80,-150 Q-60,-80 -120,-40 Q-90,20 -110,90 Q-130,190 -170,210 Q-210,120 -190,40 Q-250,-20 -200,-120 Z" fill="#7ed957" {...P} />
      <path d="M60,-180 Q160,-210 210,-140 Q180,-90 200,-40 Q240,40 180,130 Q140,200 110,170 Q90,90 60,40 Q20,-10 40,-60 Q20,-140 60,-180 Z" fill="#c8b24a" {...P} />
      <path d="M-30,-260 Q40,-280 80,-240 Q30,-210 -20,-220 Z" fill="#dff4ff" {...P} strokeWidth={5} />
      <ellipse cx={-120} cy={-170} rx={60} ry={30} fill="#fff" opacity={0.25} />
      {ruta > 0 && <path d={camino} fill="none" stroke="#fff" strokeWidth={12} strokeDasharray="22 18" strokeLinecap="round" pathLength={1}
        style={{ strokeDasharray: `${ruta} 1` }} opacity={0.9} />}
      {pins[0] > 0 && <g transform={`translate(-150,${110 - (1 - pins[0]) * 80})`} opacity={pins[0]}><path d="M0,0 C-34,-44 -34,-86 0,-94 C34,-86 34,-44 0,0 Z" fill="#ff5a7a" {...P} /><circle cx={0} cy={-60} r={13} fill="#fff" /></g>}
      {pins[1] > 0 && <g transform={`translate(150,${40 - (1 - pins[1]) * 80})`} opacity={pins[1]}><path d="M0,0 C-34,-44 -34,-86 0,-94 C34,-86 34,-44 0,0 Z" fill="#ffd23f" {...P} /><circle cx={0} cy={-60} r={13} fill="#fff" /></g>}
      <path d={`M-300,0 A300,300 0 0 0 300,0`} fill="none" stroke="#1a4a8a" strokeWidth={18} opacity={0.35} transform={`rotate(${Math.sin(f / 40) * 3})`} />
    </g>
  );
};

/** Paisaje lejano con choza y palmeras (sin personas) */
const Selva: React.FC<{ children?: React.ReactNode; tono?: number }> = ({ children, tono = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill={tono ? '#ffb070' : '#7fd0e8'} />
      <circle cx={820} cy={560} r={90} fill="#fff2a0" {...P} />
      <path d="M-400,1050 Q0,880 400,1000 T1480,960 L1480,2300 L-400,2300 Z" fill="#3a9a5a" {...P} />
      <path d="M-400,1200 Q300,1100 700,1180 T1480,1150 L1480,2300 L-400,2300 Z" fill="#4cb86a" {...P} />
      <rect x={-400} y={1460} width={1880} height={900} fill="#c89a5a" {...P} />
      {[[60, 1200, 1], [980, 1180, 1.1], [180, 1260, 0.8]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 20 + i) * 2})`}>
          <path d="M0,0 Q-20,-200 10,-380" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
          <path d="M0,0 Q-20,-200 10,-380" fill="none" stroke="#8a5a3a" strokeWidth={20} strokeLinecap="round" />
          {[-60, -20, 20, 60, 100].map((a, k) => <path key={k} d="M10,-380 q90,-40 160,40 q-80,-30 -160,-40 Z" fill="#2f8a4a" {...P} strokeWidth={5} transform={`rotate(${a * 1.6},10,-380)`} />)}
        </g>
      ))}
      <g transform="translate(560,1420)">
        <rect x={-150} y={-160} width={300} height={170} fill="#c8a070" {...P} />
        <path d="M-210,-150 L0,-330 L210,-150 Z" fill="#d8b44a" {...P} />
        {[-140, -80, -20, 40, 100].map((x) => <line key={x} x1={x} y1={-160} x2={x + 40} y2={-280} stroke="#a88a2a" strokeWidth={5} />)}
        <rect x={-40} y={-100} width={80} height={110} rx={6} fill="#5a3424" {...P} strokeWidth={5} />
      </g>
      {children}
    </g>
  );
};

const Hamburguesa: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'susto' }> = ({ x, y, s = 1, ojos = 'normal' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-110,-20 Q-110,-120 0,-120 Q110,-120 110,-20 Z" fill="#e0a050" {...P} />
    {[[-50, -80], [0, -96], [50, -76], [-20, -60]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={8} ry={4} fill="#fff6d0" />)}
    <path d="M-120,-20 Q-60,10 0,-14 Q60,10 120,-20 L120,0 L-120,0 Z" fill="#7ed957" {...P} strokeWidth={5} />
    <rect x={-115} y={0} width={230} height={40} rx={18} fill="#7a3a1a" {...P} />
    <path d="M-110,40 L110,40 Q110,90 0,90 Q-110,90 -110,40 Z" fill="#e0a050" {...P} />
    <Ojitos y={-60} sep={30} r={18} tipo={ojos} piel="#e0a050" />
  </g>
);

const Tazon: React.FC<{ x: number; y: number; s?: number; vacio?: boolean; ojos?: 'normal' | 'susto' | 'feliz' }> = ({ x, y, s = 1, vacio = true, ojos = 'normal' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {!vacio && <g>{[[-50, -20, '#e8303a'], [0, -40, '#ff9a3c'], [50, -20, '#7ed957'], [-20, -10, '#7a3a1a'], [25, -8, '#7a3a1a']].map(([cx, cy, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={i > 2 ? 16 : 32} fill={c as string} {...P} strokeWidth={4} />)}</g>}
    <path d="M-120,0 L120,0 Q110,110 0,110 Q-110,110 -120,0 Z" fill="#f4f1ea" {...P} />
    <ellipse cx={0} cy={0} rx={120} ry={20} fill={vacio ? '#c8ccd8' : '#f4f1ea'} {...P} strokeWidth={5} />
    <Ojitos y={56} sep={30} r={16} tipo={ojos} piel="#f4f1ea" />
  </g>
);

/** Glóbulo blanco con ojitos */
const Defensa: React.FC<{ x: number; y: number; s?: number; salto?: number; seed?: number }> = ({ x, y, s = 1, salto = 0, seed = 0 }) => {
  const f = useCurrentFrame();
  const h = Math.abs(Math.sin(f / 5 + seed)) * 60 * salto;
  return (
    <g transform={`translate(${x},${y - h}) scale(${s})`}>
      <path d="M-70,0 Q-80,-60 -30,-74 Q0,-96 34,-74 Q84,-60 72,-4 Q80,50 30,64 Q0,84 -34,64 Q-84,50 -70,0 Z" fill="#f4f6ff" {...P} />
      <circle cx={20} cy={30} r={16} fill="#c8b4f0" />
      <Ojitos y={-14} sep={24} r={16} tipo={salto ? 'feliz' : 'normal'} piel="#f4f6ff" />
      <Boquita y={20} tipo="grande" w={14} />
    </g>
  );
};

const Silbato: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-30} y={-14} width={50} height={28} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
    <circle cx={20} cy={6} r={20} fill="#c8ccd8" {...P} strokeWidth={4} />
  </g>
);

/** Fruta / verdura / frijoles que entran al plano */
const Manzana: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-50 Q-70,-80 -70,0 Q-60,70 0,60 Q60,70 70,0 Q70,-80 0,-50 Z" fill="#e8303a" {...P} />
    <path d="M0,-50 Q4,-80 20,-90" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M10,-74 Q40,-100 60,-80 Q36,-64 10,-74 Z" fill="#7ed957" {...P} strokeWidth={4} />
    <ellipse cx={-30} cy={-20} rx={14} ry={22} fill="#fff" opacity={0.4} />
  </g>
);
const Zanahoria: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <path d="M-30,-60 L30,-60 L0,90 Z" fill="#ff9a3c" {...P} />
    {[-30, 0, 30].map((dy) => <line key={dy} x1={-14} y1={dy - 10} x2={6} y2={dy - 6} stroke={INK} strokeWidth={4} />)}
    {[-20, 0, 20].map((a) => <path key={a} d="M0,-60 q-10,-50 0,-70 q10,20 0,70" fill="#4cb86a" {...P} strokeWidth={4} transform={`rotate(${a},0,-60)`} />)}
  </g>
);
const Olla: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-30, 20].map((dx, i) => <path key={i} d={`M${dx},-80 q-14,-24 0,-48 q14,-24 0,-48`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4 + 0.3 * Math.sin(f / 6 + i)} />)}
      <ellipse cx={0} cy={-60} rx={110} ry={22} fill="#7a3a1a" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={-80 + i * 20} cy={-62 + (i % 2) * 6} rx={10} ry={6} fill="#5a2a12" />)}
      <path d="M-110,-60 L110,-60 L100,40 Q96,60 76,60 L-76,60 Q-96,60 -100,40 Z" fill="#c8743a" {...P} />
      <rect x={-140} y={-50} width={40} height={16} rx={8} fill="#c8743a" {...P} strokeWidth={4} />
      <rect x={100} y={-50} width={40} height={16} rx={8} fill="#c8743a" {...P} strokeWidth={4} />
    </g>
  );
};

/** Sala de museo con marcos: llenos (bacteria) o vacíos */
const Museo: React.FC<{ vacios: number[]; children?: React.ReactNode }> = ({ vacios, children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#7a3a4a" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-300} width={80} height={1800} fill="#82404f" />)}
    <rect x={-400} y={1160} width={1880} height={30} fill="#5a2a34" {...P} strokeWidth={5} />
    <rect x={-400} y={1480} width={1880} height={900} fill="#5a3424" {...P} />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-400 + i * 200} y1={1480} x2={-600 + i * 260} y2={2300} stroke="#4a2a1a" strokeWidth={6} />)}
    {[[180, 720], [540, 700], [900, 720], [180, 990], [540, 1010], [900, 990]].map(([x, y], i) => (
      <g key={i}>
                <rect x={x - 130} y={y - 110} width={260} height={220} rx={6} fill="#d8a83a" {...P} />
        <rect x={x - 106} y={y - 86} width={212} height={172} fill={vacios.includes(i) ? '#6a3040' : '#f4ecd8'} stroke={INK} strokeWidth={4} />
        {vacios.includes(i)
          ? <g><rect x={x - 106} y={y - 86} width={212} height={172} fill="#000" opacity={0.2} /><path d={`M${x - 90},${y + 70} q30,-20 60,0`} fill="none" stroke="#bfc8d8" strokeWidth={4} strokeDasharray="8 8" /></g>
          : <Bacteria x={x} y={y + 6} s={0.85} c={COLORES[i % 6]} seed={i} ojos="feliz" boca="sonrisa" gorro={i === 2} />}
      </g>
    ))}
    {children}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Tu intestino perdió bacterias que viajaron con tus ancestros.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={560} cy={1080} s={ip(f, [0, 30, 110], [1.6, 1.15, 1.2])}>
        <TejidoCuerpo tono={0.4}>
          {/* puerta de salida a la derecha */}
          <rect x={800} y={780} width={260} height={520} rx={20} fill="#2a1a2a" {...P} />
          <rect x={820} y={800} width={220} height={480} rx={14} fill="#ffe8a0" opacity={0.85} />
          <path d="M820,800 L1040,800 L1300,1600 L700,1600 Z" fill="#ffe8a0" opacity={0.15} />
          {[0, 1, 2, 3].map((i) => {
            const x = lin(f, [0, 110], [140 + i * 150, 460 + i * 150]);
            return <Viajera key={i} x={x} y={980 + (i % 2) * 200} s={1.0} c={COLORES[i]} seed={i} adios={i % 2 === 0} o={x > 900 ? lin(x, [900, 940], [1, 0]) : 1} />;
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que hay pueblos que todavía las tienen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 111], [480, 600])} cy={1060} s={ip(f, [0, 111], [1.0, 1.1])}>
        <Selva>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} opacity={pop(f, 10 + i * 8)}>
              <Bacteria x={180 + i * 150} y={1600 - (i % 2) * 110} s={0.6} c={COLORES[i]} seed={i} baila={1} ojos="feliz" boca="grande" flor={i === 2} />
            </g>
          ))}
        </Selva>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Científicos de Stanford compararon la flora de dos pueblos lejanos:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 122], [1060, 1000])} s={ip(f, [0, 122], [1.05, 1.15])}>
        <Laboratorio>
          <Persona r={LUPE} x={300} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.6] }}
            brazoD={{ e: [220, 160], m: [330, 110] }} brazoI={brazoAbajo} />
          <PlacaPetri x={660} y={1300} s={0.9} c="#7ed957" c2="#ff8ac0" seed={1} brillo={lin(f, [20, 40], [0, 1])} />
          <PlacaPetri x={900} y={1300} s={0.9} c="#7ed957" c2="#ff8ac0" seed={1} brillo={lin(f, [50, 70], [0, 1])} />
          <Lupa x={ip(f, [0, 60, 120], [660, 900, 780])} y={1120} s={0.9} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // los tsimane, en la Amazonía de Bolivia, y los hadza, en Tanzania.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1060} s={ip(f, [0, 130], [1.0, 1.12])}>
        <Globo x={540} y={1060} s={1.3} pins={[lin(f, [10, 24], [0, 1]), lin(f, [92, 106], [0, 1])]} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Encontraron las mismas bacterias en los dos.
  const f = useCurrentFrame();
  const saluda = Math.sin(f / 4) * 15;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 96], [1.25, 1.1])}>
        <TejidoCuerpo tono={0.1}>
          {[300, 780].map((x, k) => (
            <g key={k}>
              <circle cx={x} cy={1060} r={210} fill="#dff4ff" fillOpacity={0.35} {...P} />
              <circle cx={x} cy={1060} r={180} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} />
              <circle cx={x} cy={830} r={30} fill={k ? '#ffd23f' : '#ff5a7a'} {...P} strokeWidth={5} />
              <g transform={`rotate(${k ? -saluda : saluda},${x},1060)`}><Bacteria x={x} y={1050} s={1.2} c="#b07aff" gorro seed={0} ojos="feliz" boca="grande" /></g>
            </g>
          ))}
          <path d="M440,1060 L640,1060" stroke="#fff" strokeWidth={14} strokeDasharray="20 16" strokeLinecap="round" opacity={lin(f, [20, 40], [0, 1])} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Eso sugiere que llegaron con los humanos que migraron por el planeta.
  const f = useCurrentFrame();
  const r = lin(f, [5, 100], [0, 1]);
  const pts: [number, number][] = [[150, 40], [60, -150], [-60, -190], [-170, -120], [-200, 0], [-150, 110]];
  const at = (t: number) => { const k = Math.min(pts.length - 1.001, t * (pts.length - 1)); const i = Math.floor(k), u = k - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1060} s={ip(f, [0, 111], [1.1, 1.2])}>
        <Globo x={540} y={1060} s={1.3} pins={[1, 1]} ruta={r} />
        {[0, 1, 2].map((i) => { const [px, py] = at(Math.max(0, r - i * 0.12)); return <Viajera key={i} x={540 + px * 1.3} y={1060 + py * 1.3 - 40} s={0.4} c={COLORES[i + 2]} seed={i} />; })}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Pero en las ciudades, cientos de esas especies ya son raras o desaparecieron.
  const f = useCurrentFrame();
  const se = lin(f, [50, 130], [1, 0]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 153], [1080, 1000])} s={ip(f, [0, 153], [1.0, 1.12])}>
        <CalleNavidad suelo={1480}>
          <Persona r={CHEMA} x={330} y={1360} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.6] }}
            brazoI={{ e: [-200, 220], m: [-40, 300] }} brazoD={{ e: [200, 220], m: [40, 300] }} />
          <BurbujaSueno x={760} y={760} s={1.05} desdeX={460} desdeY={1080}>
            {[[-110, 0], [-30, -60], [70, -50], [120, 30], [20, 60], [-70, 70]].map(([x, y], i) => (
              i < 2 ? <Bacteria key={i} x={x} y={y} s={0.5} c={COLORES[i]} seed={i} ojos="normal" boca="plana" />
                : <g key={i}><Fantasma x={x} y={y} s={0.55} o={1 - se * 0.3} /><g opacity={se}><Bacteria x={x} y={y} s={0.5} c={COLORES[i]} seed={i} ojos="susto" boca="o" /></g></g>
            ))}
          </BurbujaSueno>
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Los sospechosos: la comida procesada, poca fibra y los antibióticos.
  const f = useCurrentFrame();
  const t = [44, 75, 110]; // entradas: 29.3 s, 30.4 s, 31.5 s
  const foco = f < t[1] ? 0 : f < t[2] ? 1 : 2;
  const xs = [230, 540, 850];
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 154], [0.95, 1.05])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#2a2a3a" />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-400} y1={700 + i * 100} x2={1480} y2={700 + i * 100} stroke="#4a4a5e" strokeWidth={6} />)}
        <rect x={-400} y={1450} width={1880} height={900} fill="#3a3a4a" {...P} />
        {xs.map((x, i) => <path key={i} d={`M${x - 40},300 L${x + 40},300 L${x + 190},1460 L${x - 190},1460 Z`} fill="#fff6c0" opacity={f > t[i] && foco === i ? 0.22 : 0.05} />)}
        {xs.map((x, i) => f <= t[i] && <g key={'s' + i} opacity={0.5}><ellipse cx={x} cy={1220} rx={110} ry={120} fill="#14141e" /><circle cx={x - 30} cy={1190} r={10} fill="#fff" /><circle cx={x + 30} cy={1190} r={10} fill="#fff" /></g>)}
        {f > t[0] && <g transform={`translate(0,${(1 - pop(f, t[0])) * -300})`}><Hamburguesa x={xs[0]} y={1260} s={1.0} ojos={foco === 0 ? 'susto' : 'normal'} /></g>}
        {f > t[1] && <g transform={`translate(0,${(1 - pop(f, t[1])) * -300})`}><Tazon x={xs[1]} y={1250} s={0.9} ojos={foco === 1 ? 'susto' : 'normal'} /></g>}
        {f > t[2] && <g transform={`translate(0,${(1 - pop(f, t[2])) * -300})`}><Pastilla x={xs[2]} y={1240} s={1.6} r={-20} ojos={foco === 2 ? 'susto' : 'feliz'} /></g>}
        <Lupa x={xs[foco]} y={960 + Math.sin(f / 6) * 20} s={1.0} />
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // ¿Nos hace daño?
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 38], [1000, 900])} s={ip(f, [0, 38], [1.4, 1.65])}>
        <CalleNavidad suelo={1480}>
          <Persona r={CHEMA} x={540} y={1300} s={0.95} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0.6], sudor: 1 }}
            brazoI={{ e: [-200, 220], m: [-30, 280] }} brazoD={{ e: [200, 220], m: [30, 300] }} />
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Todavía no se sabe; algunas quizá entrenaban las defensas.
  const f = useCurrentFrame();
  const entrena = f > 40;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 123], [1.05, 1.15])}>
        <TejidoCuerpo tono={0.3}>
          <g transform={`translate(300,1000) rotate(${entrena ? Math.sin(f / 4) * 6 : 0})`}>
            <Bacteria x={0} y={0} s={1.1} c="#ff9a3c" gorro seed={2} ojos={entrena ? 'feliz' : 'normal'} boca={entrena ? 'grande' : 'plana'} />
            <path d="M-10,60 Q20,110 60,100" fill="none" stroke="#e8303a" strokeWidth={8} />
            <Silbato x={66} y={100} />
          </g>
          {[0, 1, 2].map((i) => <Defensa key={i} x={620 + (i % 2) * 210} y={900 + i * 200} s={0.85} salto={entrena ? 1 : 0} seed={i * 2} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Mientras, la fibra de frutas, verduras y frijoles
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 90], [1.0, 1.1])}>
        <Cocina barraY={1360}>
          <Persona r={TITO} x={260} y={1310} s={0.75} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0.4] }}
            brazoD={{ e: [220, 100], m: [300, 0] }} brazoI={brazoAbajo} />
          <Persona r={CHEMA} x={860} y={1280} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0.4] }}
            brazoI={{ e: [-220, 120], m: [-300, 40] }} brazoD={{ e: [230, 200], m: [200, 380] }} />
        </Cocina>
        <g opacity={pop(f, 4)}><Manzana x={410} y={1300} s={0.9 * pop(f, 4)} /></g>
        <g opacity={pop(f, 24)}><Zanahoria x={560} y={1280} s={0.9 * pop(f, 24)} r={20} /></g>
        <g opacity={pop(f, 45)}><Olla x={700} y={1320} s={0.75 * pop(f, 45)} /></g>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // alimenta a las que te quedan.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 58], [1.2, 1.3])}>
        <TejidoCuerpo tono={0.4}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y = ((f * 9 + i * 170) % 1000) + 500;
            return i % 2 ? <Manzana key={i} x={180 + i * 140} y={y} s={0.35} /> : <Zanahoria key={i} x={180 + i * 140} y={y} s={0.35} r={f * 4 + i * 40} />;
          })}
          {[0, 1, 2].map((i) => <Bacteria key={'b' + i} x={260 + i * 280} y={1380 - (i % 2) * 120} s={0.9} c={COLORES[i * 2]} seed={i} baila={1} ojos="feliz" boca="grande" />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // O sea, tu intestino es un museo… con varias salas vacías.
  const f = useCurrentFrame();
  const vacios = f > 75 ? [1, 3, 5] : f > 60 ? [1, 3] : f > 45 ? [1] : [];
  const mira = f > 100;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 90, 198], [1060, 1080, 1130])} s={ip(f, [0, 90, 198], [1.0, 1.0, 1.15])}>
        <Museo vacios={vacios}>
          <Persona r={TITO} x={280} y={1500} s={0.65} cabeza={{ boca: vacios.length ? 'o' : 'sonrisa', cejas: 'arriba', mira: [0.5, -1] }}
            brazoD={{ e: [220, 60], m: [250, -100], mano: 'señala', rot: -20 }} brazoI={brazoAbajo} />
          <Persona r={CHEMA} x={720} y={1470} s={0.8} cabeza={{ boca: mira ? 'culpable' : 'ondulada', cejas: mira ? 'picaro' : 'preocupado', mira: mira ? [0, 0] : [0, -1], ojoGuino: mira && f > 130 }}
            brazoI={{ e: [-240, 100], m: [-280, 0] }} brazoD={{ e: [240, 100], m: [280, 0] }} />
        </Museo>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [110, P2, 'barrido'], [221, P3, 'iris'], [343, P4, 'zoom'], [473, P5, 'destello'], [569, P6, 'fundido'], [680, P7, 'barrido'],
  [833, P8, 'iris'], [987, P9, 'zoom'], [1025, P10, 'empuje'], [1148, P11, 'barrido'], [1238, P12, 'zoom'], [1296, P13, 'destello'],
];
const CLAVES = ['ancestros', 'pueblos', 'Stanford', 'Bolivia', 'mismas', 'migraron', 'desaparecieron', 'sospechosos', 'antibióticos', 'daño', 'defensas', 'fibra', 'museo', 'vacías'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
