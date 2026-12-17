/**
 * ¿Qué son las «moscas volantes» que ves flotar? (2026-12-17, tarea diaria: pregunta de la gente) — 45,9 s + remate
 * Receta «ilustrativa»: 22 planos de 1-3 s. Gancho: Don Chema mira el cielo azul con manchitas → zoom extremo
 * al ojo → corte del globo ocular con grumos que proyectan sombra en la retina (Impacto).
 * Infografías a color: globo en corte con vítreo, gelatina, fibras de colágeno, gel que se aguada y encoge,
 * grumos que se juntan, rayos de luz y sombra en la retina, cine con mosca frente al proyector, ojo que gira y los
 * grumos que lo siguen con retraso, red de mariposas, cielo azul y pared blanca, señales de alarma (muchas, destellos,
 * cortina) y consultorio de la Dra. Lupe.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Don Chema (con la Dra. Lupe).
 * Fuentes: Mayo Clinic, Yale Medicine, StatPearls (NCBI).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Parque } from '../../lib/Escenas2';
import { CalendarioPared, Laboratorio } from '../../lib/Lugares';
import { OjoFrente } from '../../lib/Vista';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1432;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA = REPARTO.abuelo, LUPE = REPARTO.doctora;
const GEL = '#cfeefc', COLA = '#f4e6a8';
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };

// ======================= utilería =======================
/** Mosca volante: hilito gris translúcido ondulado con dos ojitos; cara opcional */
const Grumo: React.FC<{ x: number; y: number; s?: number; r?: number; seed?: number; o?: number; cara?: boolean; susto?: boolean }> = ({ x, y, s = 1, r = 0, seed = 0, o = 1, cara = true, susto = false }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 7 + seed) * 10;
  const d = `M-90,${w} q30,-40 60,0 q30,40 60,0 q30,-40 60,${-w}`;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r + Math.sin(f / 20 + seed) * 8})`} opacity={o}>
      <path d={d} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" opacity={0.85} />
      <path d={d} fill="none" stroke="#8a8a9a" strokeWidth={22} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} strokeDasharray="14 30" />
      <circle cx={-70} cy={w * 0.6 - 10} r={26} fill="#8a8a9a" stroke={INK} strokeWidth={5} />
      {cara && <g transform={`translate(-70,${w * 0.6 - 12})`}>
        <circle cx={-9} cy={-2} r={7} fill="#fff" stroke={INK} strokeWidth={2} /><circle cx={9} cy={-2} r={7} fill="#fff" stroke={INK} strokeWidth={2} />
        <circle cx={-8} cy={-1} r={3.5} fill={INK} /><circle cx={10} cy={-1} r={3.5} fill={INK} />
        {susto ? <circle cx={0} cy={12} r={5} fill={INK} /> : <path d="M-6,10 Q0,15 6,10" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
      </g>}
    </g>
  );
};

/** Manchitas flotando sobre una vista (coordenadas de pantalla) */
const Moscas: React.FC<{ n?: number; o?: number; s?: number; seed?: number; y0?: number; h?: number }> = ({ n = 6, o = 0.75, s = 1, seed = 0, y0 = 560, h = 950 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, i) => {
    const bx = 150 + rnd(i + seed) * 780, by = y0 + rnd(i + 20 + seed) * h;
    return <Grumo key={i} x={bx + Math.sin(f / 30 + i) * 50} y={by + ((f * 0.6 + i * 40) % 160) - 80} s={(0.6 + rnd(i + 5) * 0.6) * s} r={rnd(i + 9) * 180} seed={i} o={o} cara={false} />;
  })}</g>;
};

/**
 * Globo ocular en corte (luz entra por la izquierda). (cx,cy) centro; R radio.
 * aguado: 0 gel firme, 1 gel líquido y encogido. fibras: 0-1 red de colágeno; grumos 0-1 cuánto se juntan.
 * luz 0-1 rayos; sombra 0-1 sombra sobre la retina; giro: grados del ojo (los grumos llegan con retraso: lag).
 */
const OjoGlobo: React.FC<{ cx?: number; cy?: number; R?: number; aguado?: number; fibras?: number; grumos?: number; luz?: number; sombra?: number; giro?: number; lag?: number; caras?: boolean; destellos?: number; cortina?: number }> =
  ({ cx = 540, cy = 1150, R = 380, aguado = 0, fibras = 1, grumos = 0, luz = 0, sombra = 0, giro = 0, lag = 0, caras = true, destellos = 0, cortina = 0 }) => {
  const f = useCurrentFrame();
  const encoge = 1 - aguado * 0.18;
  const gp: [number, number, number][] = [[-60, -80, 0.9], [60, 40, 1.1], [-20, 120, 0.8], [110, -120, 0.7]];
  return (
    <g transform={`translate(${cx},${cy})`}>
      <ellipse cx={0} cy={R + 60} rx={R} ry={36} fill="#000" opacity={0.2} />
      <g transform={`rotate(${giro})`}>
        {/* nervio óptico */}
        <path d={`M${R - 20},-50 Q${R + 110},-60 ${R + 200},-30 L${R + 200},40 Q${R + 110},60 ${R - 20},50 Z`} fill="#f6c08a" {...P} />
        {/* esclera */}
        <circle r={R} fill="#fdf3ee" {...P} />
        {/* coroides y retina (arco derecho) */}
        <path d={`M${R * Math.cos(-1.25)},${R * Math.sin(-1.25)} A${R},${R} 0 0 1 ${R * Math.cos(1.25)},${R * Math.sin(1.25)}`} fill="none" stroke="#c0506a" strokeWidth={22} />
        <path d={`M${(R - 26) * Math.cos(-1.2)},${(R - 26) * Math.sin(-1.2)} A${R - 26},${R - 26} 0 0 1 ${(R - 26) * Math.cos(1.2)},${(R - 26) * Math.sin(1.2)}`} fill="none" stroke="#f08aa0" strokeWidth={30} />
        {/* venitas */}
        {[-0.7, -0.2, 0.3, 0.8].map((a, i) => <path key={i} d={`M${(R - 30) * Math.cos(a)},${(R - 30) * Math.sin(a)} q-40,${i % 2 ? 30 : -30} -70,${i % 2 ? 10 : -10}`} fill="none" stroke="#c0304a" strokeWidth={6} strokeLinecap="round" />)}
        {/* vítreo */}
        <circle cx={-10 * aguado} cy={0} r={(R - 48) * encoge} fill={aguado > 0.3 ? '#bfe6fa' : GEL} fillOpacity={0.85} stroke="#7ab8d8" strokeWidth={4} strokeDasharray={aguado > 0.3 ? '18 12' : undefined} />
        {aguado > 0.3 && <path d={`M${-R + 80},${R * 0.45} Q0,${R * 0.55 + Math.sin(f / 6) * 10} ${R - 80},${R * 0.45}`} fill="none" stroke="#6ec8ff" strokeWidth={10} opacity={0.6} />}
        <ellipse cx={-R * 0.35} cy={-R * 0.45} rx={R * 0.25} ry={R * 0.08} fill="#fff" opacity={0.6} />
        {/* fibras de colágeno */}
        {fibras > 0 && Array.from({ length: 9 }).map((_, i) => {
          const y0 = -R * 0.6 + i * R * 0.15;
          const k = grumos;
          const d = `M${-R * 0.55},${y0} C${-R * 0.2},${y0 - 40 + k * 80} ${R * 0.2},${y0 + 40 - k * 80} ${R * 0.55},${y0}`;
          return <path key={i} d={d} fill="none" stroke={COLA} strokeWidth={6} strokeLinecap="round" opacity={fibras * (1 - k * 0.8)} />;
        })}
        {/* córnea, iris y cristalino */}
        <path d={`M${-R + 30},-140 Q${-R - 60},0 ${-R + 30},140`} fill="#cfeaff" fillOpacity={0.7} {...P} strokeWidth={5} />
        <rect x={-R + 34} y={-170} width={22} height={100} rx={8} fill="#6b8a40" stroke={INK} strokeWidth={4} />
        <rect x={-R + 34} y={70} width={22} height={100} rx={8} fill="#6b8a40" stroke={INK} strokeWidth={4} />
        <ellipse cx={-R + 90} cy={0} rx={40} ry={120} fill="#bde3ff" {...P} strokeWidth={5} />
        <ellipse cx={-R + 78} cy={-50} rx={10} ry={30} fill="#fff" opacity={0.85} />
      </g>
      {/* rayos de luz */}
      {luz > 0 && [-90, -45, 0, 45, 90].map((yy, i) => {
        const d = `M${-R - 400},${yy} L${-R + 90},${yy * 1.1} L${R - 30},${-yy * 0.6}`;
        return <g key={i} opacity={luz}>
          <path d={d} fill="none" stroke="#ffd23f" strokeWidth={24} strokeLinecap="round" opacity={0.25} />
          <path d={d} fill="none" stroke="#ffe27a" strokeWidth={8} strokeLinecap="round" strokeDasharray="34 16" strokeDashoffset={-f * 4} />
        </g>;
      })}
      {/* grumos (flotan; con giro llegan tarde) */}
      {grumos > 0 && gp.map(([gx, gy, gs], i) => {
        const a = ((giro - lag) * Math.PI) / 180;
        const px = gx * Math.cos(a) - gy * Math.sin(a), py = gx * Math.sin(a) + gy * Math.cos(a);
        return <Grumo key={i} x={px + Math.sin(f / 15 + i) * 14} y={py + Math.cos(f / 18 + i) * 14} s={gs * grumos} r={i * 40} seed={i} cara={caras} />;
      })}
      {/* sombras en la retina */}
      {sombra > 0 && [-60, 40, 120].map((sy, i) => <ellipse key={i} cx={R - 40} cy={sy * 0.8} rx={18} ry={46 - i * 6} fill="#2a2030" opacity={0.75 * sombra} />)}
      {/* destellos */}
      {destellos > 0 && [[R - 70, -150], [R - 50, 100], [R - 90, -20]].map(([dx, dy], i) => {
        const on = (f + i * 7) % 18 < 6;
        return <g key={i} transform={`translate(${dx},${dy}) scale(${on ? 1.2 : 0.4})`} opacity={destellos * (on ? 1 : 0.3)}>
          <path d="M0,-60 L12,-12 L60,0 L12,12 L0,60 L-12,12 L-60,0 L-12,-12 Z" fill="#fff" stroke="#ffd23f" strokeWidth={6} />
        </g>;
      })}
      {/* cortina de sombra (desprendimiento) */}
      {cortina > 0 && <path d={`M${R - 20},${-R} L${R - 20},${-R + 2 * R * cortina * 0.6} Q${R - 120},${-R + 2 * R * cortina * 0.6 + 40} ${R - 60},${-R}`} fill="#2a1030" opacity={0.85} />}
    </g>
  );
};

/** Gelatina en plato con temblor; derrite 0-1 */
const Gelatina: React.FC<{ x: number; y: number; s?: number; derrite?: number; c?: string; cara?: boolean }> = ({ x, y, s = 1, derrite = 0, c = '#8ad8ff', cara = true }) => {
  const f = useCurrentFrame();
  const tiembla = Math.sin(f / 2.5) * 0.04 * (1 - derrite);
  const h = 260 * (1 - derrite * 0.75), w = 200 * (1 + derrite * 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={30} rx={320} ry={50} fill="#f4f1ea" {...P} />
      <ellipse cx={0} cy={20} rx={w + 40} ry={30} fill={c} opacity={0.5 * derrite} />
      <g transform={`scale(${1 + tiembla},${1 - tiembla})`}>
        <path d={`M${-w},10 L${-w * 0.8},${-h} Q0,${-h - 40} ${w * 0.8},${-h} L${w},10 Z`} fill={c} fillOpacity={0.85} {...P} />
        <path d={`M${-w * 0.6},${-h + 30} L${-w * 0.68},-10`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
        {cara && <g transform={`translate(0,${-h * 0.45})`}>
          <circle cx={-34} cy={0} r={13} fill={INK} /><circle cx={34} cy={0} r={13} fill={INK} />
          <circle cx={-30} cy={-4} r={5} fill="#fff" /><circle cx={38} cy={-4} r={5} fill="#fff" />
          <path d={derrite > 0.4 ? 'M-20,36 Q0,24 20,36' : 'M-20,26 Q0,42 20,26'} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </g>}
      </g>
    </g>
  );
};

/** Sala de cine: pantalla, butacas y proyector con haz desde abajo-izquierda */
const Cine: React.FC<{ children?: React.ReactNode; mosca?: number }> = ({ children, mosca = 1 }) => {
  const f = useCurrentFrame();
  const mx = 420 + Math.sin(f / 9) * 60, my = 1180 + Math.cos(f / 7) * 40;
  // sombra: proyección desde (120,1600) pasando por la mosca hasta la pantalla (y≈ 760)
  const k = (1600 - 800) / (1600 - my);
  const sx = 120 + (mx - 120) * k, sy = 1600 - (1600 - my) * k;
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#2a1a2a" />
      {/* cortinas */}
      <path d="M-400,-300 L120,-300 Q60,700 160,1300 L-400,1300 Z" fill="#a8203a" {...P} />
      <path d="M1480,-300 L960,-300 Q1020,700 920,1300 L1480,1300 Z" fill="#a8203a" {...P} />
      {/* pantalla */}
      <rect x={180} y={520} width={720} height={560} rx={10} fill="#fffaf0" {...P} />
      <path d={`M120,1600 L180,520 L900,520 Z`} fill="#fff6c0" opacity={0.25} />
      <path d={`M120,1600 L180,1080 L900,1080 Z`} fill="#fff6c0" opacity={0.12} />
      {/* sombra de la mosca en la pantalla */}
      {mosca > 0 && <g transform={`translate(${sx},${sy}) scale(${k * 0.7})`} opacity={0.8}>
        <ellipse rx={40} ry={26} fill="#2a2030" />
        <ellipse cx={-30} cy={-30} rx={34} ry={20} fill="#2a2030" transform="rotate(-30)" />
        <ellipse cx={30} cy={-30} rx={34} ry={20} fill="#2a2030" transform="rotate(30)" />
      </g>}
      {/* butacas */}
      {[0, 1].map((r) => Array.from({ length: 7 }).map((_, c) => <g key={r + '-' + c} transform={`translate(${60 + c * 160 + r * 80},${1560 + r * 160})`}>
        <rect x={-70} y={-110} width={140} height={150} rx={30} fill="#c8304a" {...P} strokeWidth={5} />
        <rect x={-70} y={10} width={140} height={60} rx={14} fill="#a8203a" {...P} strokeWidth={5} />
      </g>))}
      {/* proyector */}
      <g transform="translate(120,1600)">
        <rect x={-90} y={-60} width={180} height={120} rx={20} fill="#3a3a4a" {...P} />
        <circle cx={-40} cy={-90} r={40} fill="#5a5a6a" {...P} strokeWidth={5} /><circle cx={40} cy={-90} r={40} fill="#5a5a6a" {...P} strokeWidth={5} />
        <circle cx={60} cy={-10} r={30} fill="#ffe27a" {...P} strokeWidth={5} />
      </g>
      {/* mosca */}
      {mosca > 0 && <g transform={`translate(${mx},${my})`}>
        <ellipse cx={-20} cy={-26} rx={30} ry={16} fill="#dfe6ee" fillOpacity={0.7} stroke={INK} strokeWidth={4} transform={`rotate(${-30 + Math.sin(f) * 20})`} />
        <ellipse cx={20} cy={-26} rx={30} ry={16} fill="#dfe6ee" fillOpacity={0.7} stroke={INK} strokeWidth={4} transform={`rotate(${30 - Math.sin(f) * 20})`} />
        <ellipse rx={34} ry={24} fill="#3a3a4a" stroke={INK} strokeWidth={5} />
        <circle cx={-14} cy={-6} r={11} fill="#c8304a" stroke={INK} strokeWidth={3} /><circle cx={14} cy={-6} r={11} fill="#c8304a" stroke={INK} strokeWidth={3} />
      </g>}
      {children}
    </g>
  );
};

/** Red para cazar mariposas */
const Red: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <path d="M0,0 L0,-340" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M0,0 L0,-340" stroke="#c8843a" strokeWidth={12} strokeLinecap="round" />
    <path d="M-90,-420 Q-60,-230 0,-200 Q60,-230 90,-420" fill="#fff" fillOpacity={0.5} {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-420} rx={90} ry={30} fill="none" stroke={INK} strokeWidth={10} />
  </g>
);

/** Cielo azul limpio con nubes (vista en primera persona) */
const Cielo: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#6ec0ff" />
      <rect x={-400} y={1300} width={1880} height={1000} fill="#8ad0ff" />
      {[[200, 700], [820, 1000], [400, 1450]].map(([nx, ny], i) => <g key={i} transform={`translate(${nx + Math.sin(f / 40 + i) * 30},${ny})`}>
        {[[-60, 0, 60], [0, -30, 80], [70, 0, 60]].map(([a, b, r], j) => <circle key={j} cx={a} cy={b} r={r} fill="#fff" {...P} strokeWidth={5} />)}
        {[[-60, 0, 54], [0, -30, 74], [70, 0, 54]].map(([a, b, r], j) => <circle key={'i' + j} cx={a} cy={b} r={r} fill="#fff" />)}
      </g>)}
      <circle cx={900} cy={620} r={90} fill="#ffe27a" {...P} />
      <path d="M-400,1750 Q100,1650 540,1720 Q900,1780 1480,1700 L1480,2300 L-400,2300 Z" fill="#5ab85a" {...P} />
      {children}
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // Esas manchitas flotantes son sombras dentro de tu ojo.
  const f = useCurrentFrame();
  const fase = f < 26 ? 0 : f < 52 ? 1 : 2;
  return (
    <Stage colores={['#6ec0ff', '#0a2040']} bokeh={false}>
      {fase === 0 && <>
        <Cam cx={540} cy={1100} s={ip(f, [0, 26], [1.0, 1.15])}>
          <Parque>
            <Persona r={CHEMA} x={540} y={1250} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.3, -1] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [260, -90], mano: 'señala' }} />
          </Parque>
        </Cam>
        <Moscas n={6} o={0.8} s={1.1} y0={560} h={260} />
      </>}
      {fase === 1 && <Cam cx={540} cy={1150} s={ip(f, [26, 52], [1.0, 4.0])}>
        <OjoFrente x={540} y={1150} s={1.3} entre={0} iris="#6b8a40" rayos />
        <Moscas n={4} o={0.6} />
      </Cam>}
      {fase === 2 && <Info c={['#7ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [52, 80], [1.7, 1.0])}>
        <OjoGlobo aguado={0.4} grumos={1} luz={1} sombra={1} fibras={0.6} />
        <Impacto x={540} y={1150} t={(f - 56) / 14} r={460} c="#ffd23f" />
      </Info>}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que huyen
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8ad0ff', '#0a2a40']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 50], [1150, 1000])} s={ip(f, [0, 50], [1.1, 1.5])}>
        <Parque>
          <Persona r={CHEMA} x={540} y={1250} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 5), -0.6] }} brazoI={abajoI} brazoD={abajoD} />
        </Parque>
      </Cam>
      <Grumo x={ip(f, [0, 50], [500, 860])} y={760} s={1.4} susto r={0} seed={1} />
    </Stage>
  );
};

const P3: React.FC = () => { // cada vez que intentas mirarlas.
  const f = useCurrentFrame();
  const mira = Math.sin(f / 10);
  return (
    <Stage colores={['#ffb070', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.0}>
        <OjoFrente x={540} y={1250} s={1.25} entre={0.1} iris="#6b8a40" mira={mira} rayos={false} piel="#f0c8a0" pielS="#d8a47c" />
      </Cam>
      {/* la mosca siempre va un poco más allá de donde mira la pupila */}
      <Grumo x={540 + mira * 120 + 220 * Math.sign(mira || 1)} y={900} s={1.5} susto seed={2} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${540 + mira * 120 + 220 * Math.sign(mira || 1) - Math.sign(mira || 1) * (140 + k * 30)},${880 + k * 30} l${-Math.sign(mira || 1) * 70},0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
    </Stage>
  );
};

const P4: React.FC = () => { // Tu ojo está relleno de un gel transparente,
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 80], [1.0, 1.08])}>
      <OjoGlobo aguado={0} fibras={0} />
      {/* el gel «llena» el ojo */}
      <circle cx={540} cy={1150} r={332 * lin(f, [5, 40], [0, 1])} fill="#9ad8ff" opacity={0.35} />
      {[0, 1, 2, 3].map((k) => { const u = ((f * 1.2 + k * 25) % 100) / 100; return <circle key={k} cx={420 + k * 70} cy={1300 - u * 300} r={12} fill="#fff" opacity={0.6 * (1 - u)} stroke={INK} strokeWidth={2} />; })}
    </Info>
  );
};

const P5: React.FC = () => { // el vítreo,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd04a', '#4a2a08']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 29], [1.1, 1.0])}>
        <Laboratorio>
          <Gelatina x={540} y={1400} s={1.1 * pop(f, 0)} />
        </Laboratorio>
      </Cam>
      <Callout x={620} y={1250} tx={780} ty={1640} t="Vítreo" o={pop(f, 4)} s={1.4} />
    </Stage>
  );
};

const P6: React.FC = () => { // hecho de agua y fibras de colágeno.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2a4a']} tarjeta={false} s={ip(f, [0, 74], [1.0, 1.1])} cy={1150}>
      <circle cx={540} cy={1150} r={420} fill={GEL} {...P} />
      {Array.from({ length: 7 }).map((_, i) => {
        const y0 = 880 + i * 90;
        const d = `M180,${y0} C380,${y0 - 60 + Math.sin(f / 10 + i) * 20} 700,${y0 + 60} 900,${y0}`;
        return <g key={i}><path d={d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - lin(f, [20 + i * 3, 50 + i * 3], [0, 1]))} />
          <path d={d} fill="none" stroke={COLA} strokeWidth={8} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - lin(f, [20 + i * 3, 50 + i * 3], [0, 1]))} /></g>;
      })}
      {[0, 1, 2, 3, 4].map((k) => <Gota key={k} x={300 + k * 120} y={950 + (k % 2) * 380 + Math.sin(f / 6 + k) * 10} s={2.6 * pop(f, k * 3)} />)}
      <circle cx={540} cy={1150} r={420} fill="none" stroke={INK} strokeWidth={14} />
      <Callout x={320} y={950} tx={220} ty={1650} t="Agua" o={pop(f, 6)} s={1.1} />
      <Callout x={760} y={1300} tx={800} ty={1700} t="Colágeno" o={pop(f, 34)} s={1.1} />
    </Info>
  );
};

const P7: React.FC = () => { // Con los años,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c89aff', '#1a0a30']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 30], [1.0, 1.1])}>
        <Sala>
          <Sillon x={540} y={1250} w={760} c="#4a6a9a" />
          <CalendarioPared x={800} y={800} s={0.8} hojas={lin(f, [0, 30], [0, 6])} cara />
          <Persona r={CHEMA} x={380} y={1300} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'cansado', mira: [1, -0.4] }} brazoI={abajoI} brazoD={{ e: [220, 160], m: [300, 300], mano: 'abierta' }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // ese gel se vuelve más aguado y se encoge,
  const f = useCurrentFrame();
  const d = lin(f, [5, 75], [0, 1]);
  return (
    <Info c={['#7ad8d0', '#0a2a28']} tarjeta={false} s={1.0}>
      <Gelatina x={300} y={1150} s={0.75} derrite={0} />
      <path d="M520,1030 l100,0 m-30,-30 l30,30 l-30,30" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <Gelatina x={800} y={1150} s={0.75} derrite={d} />
      <g transform="translate(540,1460) scale(0.42)"><OjoGlobo cx={0} cy={0} aguado={d} fibras={0.5} caras={false} /></g>
      <Palomita x={300} y={720} s={1.0 * pop(f, 4)} />
      <Tache x={800} y={720} s={1.0 * pop(f, 50)} />
    </Info>
  );
};

const P9: React.FC = () => { // y las fibras se juntan en grumitos.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd070', '#4a2a08']} tarjeta={false} s={ip(f, [0, 77], [1.15, 1.0])}>
      <OjoGlobo aguado={0.7} fibras={1} grumos={lin(f, [5, 50], [0.1, 1])} />
      <Callout x={480} y={1070} tx={260} ty={1700} t="Grumos" o={pop(f, 50)} s={1.2} />
    </Info>
  );
};

const P10: React.FC = () => { // Cuando entra la luz,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffe27a', '#4a3a08']} tarjeta={false} s={ip(f, [0, 41], [1.0, 1.05])}>
      <OjoGlobo aguado={0.7} fibras={0.3} grumos={1} luz={lin(f, [0, 20], [0, 1])} />
      <g transform="translate(110,760)"><circle r={70 + Math.sin(f / 4) * 6} fill="#ffe27a" {...P} /><circle r={130} fill="#ffe27a" opacity={0.25} /></g>
    </Info>
  );
};

const P11: React.FC = () => { // esos grumos proyectan su sombra sobre la retina,
  const f = useCurrentFrame();
  return (
    <Info c={['#8ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 84], [1.0, 1.35])} cx={ip(f, [0, 84], [540, 700])}>
      <OjoGlobo aguado={0.7} fibras={0.3} grumos={1} luz={1} sombra={lin(f, [10, 40], [0, 1])} />
      <Callout x={900} y={1100} tx={720} ty={1430} t="Retina" o={pop(f, 40)} s={1.2} />
    </Info>
  );
};

const P12: React.FC = () => { // como una mosca frente a un proyector.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a3a5a', '#140812']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 69], [1250, 1150])} s={ip(f, [0, 69], [1.0, 1.1])}>
        <Cine>
          <Persona r={CHEMA} x={760} y={1560} s={0.6} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.5, -1] }} brazoI={{ e: [-200, 0], m: [-300, -150], mano: 'señala' }} brazoD={abajoD} />
        </Cine>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Y como flotan dentro del gel,
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 57], [1.1, 1.0])}>
      <OjoGlobo aguado={0.7} fibras={0.2} grumos={1.2} />
      {[0, 1, 2].map((k) => { const u = ((f + k * 19) % 57) / 57; return <path key={k} d={`M${380 + k * 130},${1000 + Math.sin(u * 6) * 20} q20,-20 40,0 q20,20 40,0`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />; })}
    </Info>
  );
};

const P14: React.FC = () => { // cuando mueves el ojo, se mueven con él:
  const f = useCurrentFrame();
  const giro = Math.sin(f / 10) * 35;
  const giroAtras = Math.sin((f - 8) / 10) * 35;
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={1.0}>
      <OjoGlobo aguado={0.7} fibras={0.2} grumos={1.1} giro={giro} lag={giro - giroAtras} />
      <path d={`M${540 - 450},${1150 - 300} A520,520 0 0 1 ${540 + 450},${1150 - 300}`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
      <path d={`M${540 + 450},${1150 - 300} l-10,-50 M${540 + 450},${1150 - 300} l-50,-6`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
    </Info>
  );
};

const P15: React.FC = () => { // por eso nunca las alcanzas.
  const f = useCurrentFrame();
  const gx = 700 + Math.sin(f / 6) * 120;
  return (
    <Stage colores={['#8ad0ff', '#0a2a40']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.0}>
        <Parque>
          <Persona r={CHEMA} x={380} y={1250} s={0.8} inclina={8} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [1, -0.5], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [200, 0], m: [280, -120], mano: 'puño' }} />
          <Red x={620} y={1120} s={0.9} r={30 + Math.sin(f / 3) * 30} />
        </Parque>
      </Cam>
      <Grumo x={gx} y={800} s={1.3} seed={3} />
    </Stage>
  );
};

const P16: React.FC = () => { // Se notan más frente a un cielo azul
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec0ff', '#0a2040']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 65], [1.0, 1.08])}><Cielo /></Cam>
      <Moscas n={7} o={0.85} s={1.3} />
    </Stage>
  );
};

const P17: React.FC = () => { // o una pared blanca.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e8e4dc', '#5a5048']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 41], [1.0, 1.05])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#f8f4ec" />
        <rect x={-400} y={1680} width={1880} height={600} fill="#c8a070" {...P} />
        <rect x={-400} y={1640} width={1880} height={40} fill="#fff" {...P} strokeWidth={5} />
        <g transform="translate(860,820)"><rect x={-24} y={-24} width={48} height={48} rx={8} fill="#fff" {...P} strokeWidth={4} /></g>
      </Cam>
      <Moscas n={6} o={0.9} s={1.3} seed={7} />
    </Stage>
  );
};

const P18: React.FC = () => { // Casi siempre son inofensivas,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8ad87a', '#0a3010']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 55], [1.0, 1.08])}>
        <Consultorio>
          <Persona r={LUPE} x={700} y={1250} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-200, 40], m: [-260, -120], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={CHEMA} x={260} y={1280} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, -0.3] }} brazoI={abajoI} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <Grumo x={480} y={820} s={1.3 * pop(f, 6)} seed={4} />
      <Palomita x={820} y={760} s={1.4 * pop(f, 14)} />
    </Stage>
  );
};

const P19: React.FC = () => { // pero si de pronto aparecen muchas,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Stage colores={['#ff6a5a', '#2a0808']} bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={1.0}><Cielo /></Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#ff3a4a" opacity={f % 16 < 8 ? 0.12 : 0} />
      <Moscas n={Math.round(lin(f, [0, 40], [6, 26]))} o={0.85} s={1.1} seed={3} />
    </Stage>
  );
};

const P20: React.FC = () => { // con destellos
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd23f', '#3a2a08']} tarjeta={false} s={ip(f, [0, 31], [1.0, 1.1])}>
      <OjoGlobo aguado={0.8} fibras={0.2} grumos={1} destellos={1} caras={false} />
      <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={f % 10 < 3 ? 0.3 : 0} />
    </Info>
  );
};

const P21: React.FC = () => { // o una sombra como cortina,
  const f = useCurrentFrame();
  const baja = lin(f, [0, 45], [0, 0.6]);
  return (
    <Stage colores={['#6ec0ff', '#0a2040']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.0}><Cielo /></Cam>
      {/* cortina oscura que baja sobre la vista */}
      <path d={`M-20,-20 L1100,-20 L1100,${1920 * baja} Q540,${1920 * baja + 120} -20,${1920 * baja} Z`} fill="#2a1030" opacity={0.85} />
      {Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M${k * 150},-20 L${k * 150 + 20},${1920 * baja}`} stroke="#4a2050" strokeWidth={14} opacity={0.8} />)}
      <Tache x={540} y={1500} s={1.6 * pop(f, 20)} />
    </Stage>
  );
};

const P22: React.FC = () => { // ve al oculista ese mismo día.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 128], [1.0, 1.12])}>
        <Consultorio>
          <Persona r={LUPE} x={720} y={1230} s={0.8} inclina={-6} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} brazoI={{ e: [-200, 40], m: [-320, -60], mano: 'abierta' }} brazoD={abajoD} />
          {/* oftalmoscopio */}
          <g transform="translate(450,1030) rotate(-10)">
            <rect x={-20} y={0} width={40} height={140} rx={14} fill="#3a3a4a" {...P} strokeWidth={5} />
            <circle cx={0} cy={-20} r={34} fill="#5a5a6a" {...P} strokeWidth={5} />
            <circle cx={-40} cy={-20} r={30 + Math.sin(f / 4) * 4} fill="#ffe27a" opacity={0.5} />
          </g>
          <Persona r={CHEMA} x={250} y={1280} s={0.74} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Reloj x={880} y={700} r={90} hora={ip(f, [0, 128], [10, 11])} cara ojos="feliz" />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [118, P2, 'barrido'], [168, P3, 'zoom'], [236, P4, 'zoom'], [317, P5, 'destello'], [346, P6, 'iris'],
  [420, P7, 'fundido'], [450, P8, 'barrido'], [533, P9, 'zoom'], [610, P10, 'destello'], [651, P11, 'zoom'], [735, P12, 'barrido'],
  [804, P13, 'zoom'], [861, P14, 'empuje'], [936, P15, 'barrido'], [1001, P16, 'fundido'], [1066, P17, 'barrido'], [1107, P18, 'iris'],
  [1162, P19, 'destello'], [1222, P20, 'zoom'], [1253, P21, 'empuje'], [1304, P22, 'barrido'],
];
const CLAVES = ['sombras', 'huyen', 'vítreo,', 'grumitos.', 'retina,', 'proyector.', 'alcanzas.', 'inofensivas,', 'destellos', 'oculista'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
