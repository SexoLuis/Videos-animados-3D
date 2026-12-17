/**
 * ¿Qué son las «moscas volantes» que ves flotar? (2026-12-17, tarea diaria: pregunta de la gente) — 45,9 s + remate
 * Receta «ilustrativa»: 22 planos de 1-3 s. Gancho: Don Chema mira el cielo azul con manchitas → zoom extremo
 * al ojo → corte del globo ocular con grumos que proyectan sombra en la retina (Impacto).
 * Infografías a color: globo en corte con vítreo, gelatina, fibras de colágeno, gel que se aguada y encoge,
 * grumos que se juntan, rayos de luz y sombra en la retina, cine con mosca frente al proyector, ojo que gira y los
 * grumos que lo siguen con retraso, red de mariposas, cielo azul y pared blanca, señales de alarma (muchas, destellos,
 * cortina) y consultorio de la Dra. Lupe.
 * v2 (pedido del usuario, 17-dic): explicación «superrealista pero cartoon» — ojo en corte con córnea, cristalino, cuerpo ciliar,
 * retina con vasos y mácula; malla de colágeno con ácido hialurónico y agua; 20 vs 70 años; fibras que se amontonan;
 * corte de la retina con conos y bastones a la sombra del grumo; corrientes en el gel; músculos que giran el ojo.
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

// ======================= láminas de la explicación (v2: «superrealista pero cartoon») =======================
const DefsO: React.FC = () => (
  <defs>
    <radialGradient id="mo-esc" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#fbeee8" /><stop offset="1" stopColor="#e8c8c0" /></radialGradient>
    <radialGradient id="mo-vit" cx="40%" cy="40%" r="70%"><stop offset="0" stopColor="#f2fbff" stopOpacity={0.95} /><stop offset="1" stopColor="#9ed6f2" stopOpacity={0.95} /></radialGradient>
    <radialGradient id="mo-lente" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#a8d8f8" /></radialGradient>
    <linearGradient id="mo-cornea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8f6ff" stopOpacity={0.9} /><stop offset="1" stopColor="#bfe4fb" stopOpacity={0.6} /></linearGradient>
    <linearGradient id="mo-nervio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0c0" /><stop offset="0.5" stopColor="#f6c08a" /><stop offset="1" stopColor="#c88a50" /></linearGradient>
    <linearGradient id="mo-musc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a8a" /><stop offset="1" stopColor="#b8303a" /></linearGradient>
    <linearGradient id="mo-fibra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff8d8" /><stop offset="0.5" stopColor="#f4dc90" /><stop offset="1" stopColor="#c8a850" /></linearGradient>
    <radialGradient id="mo-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.4" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <filter id="mo-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="mo-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);

const BolaO: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 3 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#mo-bola)" /></g>
);
const Agua: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <BolaO x={-15} y={12} r={9} c="#f4f6f8" /><BolaO x={15} y={12} r={9} c="#f4f6f8" /><BolaO x={0} y={0} r={15} c="#4a9aff" w={4} />
  </g>
);

/**
 * Ojo en corte, realista-cartoon (luz por la izquierda): esclera, coroides, retina con vasos y mácula, nervio óptico,
 * córnea, iris, cuerpo ciliar, cristalino, vítreo con fibras. llenado 0-1; aguado 0-1 (lagunas + se encoge y se despega);
 * grumos 0-1; luz 0-1; sombra 0-1; giro/lag en grados; musculo = músculos rectos; corrientes = remolinos en el gel.
 */
const OjoReal: React.FC<{ cx?: number; cy?: number; s?: number; llenado?: number; aguado?: number; fibras?: number; grumos?: number; luz?: number; sombra?: number; giro?: number; lag?: number; musculo?: boolean; corrientes?: number; brilloVit?: number; caras?: boolean }> =
  ({ cx = 540, cy = 1150, s = 1, llenado = 1, aguado = 0, fibras = 1, grumos = 0, luz = 0, sombra = 0, giro = 0, lag = 0, musculo = false, corrientes = 0, brilloVit = 0, caras = true }) => {
  const f = useCurrentFrame();
  const R = 360;
  const arc = (r: number, a0: number, a1: number) => `M${r * Math.cos(a0)},${r * Math.sin(a0)} A${r},${r} 0 0 1 ${r * Math.cos(a1)},${r * Math.sin(a1)}`;
  const vr = (R - 52) * (1 - 0.14 * aguado) * (0.3 + 0.7 * llenado);
  const gp: [number, number, number][] = [[-70, -90, 0.9], [60, 40, 1.05], [-10, 130, 0.8], [120, -130, 0.7]];
  const a = ((giro - lag) * Math.PI) / 180;
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <DefsO />
      <ellipse cx={20} cy={R + 70} rx={R + 40} ry={40} fill="#000" opacity={0.3} filter="url(#mo-blur-s)" />
      <g transform={`rotate(${giro})`}>
        {/* músculos rectos */}
        {musculo && [-1, 1].map((sd) => <g key={sd}>
          <path d={`M${-40},${sd * (R - 6)} Q${R * 0.6},${sd * (R + 40)} ${R + 260},${sd * (R * 0.5)} L${R + 260},${sd * (R * 0.5 - 70)} Q${R * 0.6},${sd * (R - 40)} ${40},${sd * (R - 30)} Z`} fill="url(#mo-musc)" {...P} />
          {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${60 + k * 90},${sd * (R - 10 + k * 4)} l60,${sd * 6}`} stroke="#ffb0b0" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
        </g>)}
        {/* nervio óptico */}
        <path d={`M${R - 20},-58 Q${R + 120},-66 ${R + 230},-40 L${R + 230},48 Q${R + 120},70 ${R - 20},58 Z`} fill="url(#mo-nervio)" {...P} />
        <path d={`M${R - 10},0 L${R + 230},4`} stroke="#d8303a" strokeWidth={8} />
        <path d={`M${R},-30 Q${R + 120},-40 ${R + 220},-22`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} />
        {/* esclera */}
        <circle r={R} fill="url(#mo-esc)" {...P} />
        {/* coroides y retina */}
        <path d={arc(R - 16, -1.28, 1.28)} fill="none" stroke="#a8304a" strokeWidth={16} />
        <path d={arc(R - 34, -1.24, 1.24)} fill="none" stroke="#f47896" strokeWidth={24} />
        <path d={arc(R - 40, -1.2, 1.2)} fill="none" stroke="#ffb0c4" strokeWidth={6} />
        {/* vasos de la retina desde el disco óptico */}
        {[-0.9, -0.45, 0.4, 0.85].map((an, i) => <path key={i} d={`M${R - 36},6 Q${(R - 40) * Math.cos(an / 2)},${(R - 40) * Math.sin(an / 2)} ${(R - 38) * Math.cos(an)},${(R - 38) * Math.sin(an)}`} fill="none" stroke="#c8203a" strokeWidth={i % 2 ? 5 : 7} strokeLinecap="round" />)}
        <circle cx={R - 36} cy={6} r={16} fill="#ffe0a0" stroke={INK} strokeWidth={3} />
        <ellipse cx={R - 38} cy={-34} rx={9} ry={20} fill="#e8a020" stroke={INK} strokeWidth={2} />
        <path d={`M${-R + 80},${-R + 40} A${R},${R} 0 0 1 ${R * 0.2},${-R + 8}`} fill="none" stroke="#fff" strokeWidth={22} opacity={0.6} filter="url(#mo-blur-s)" />
        {/* vítreo */}
        {brilloVit > 0 && <circle cx={-20 * aguado} cy={0} r={vr + 30} fill="#bfefff" opacity={0.6 * brilloVit * (0.7 + 0.3 * Math.sin(f / 4))} filter="url(#mo-blur)" />}
        <circle cx={-24 * aguado} cy={0} r={vr} fill="url(#mo-vit)" stroke="#6aa8cc" strokeWidth={5} strokeDasharray={aguado > 0.3 ? '20 12' : undefined} />
        <ellipse cx={-vr * 0.35} cy={-vr * 0.5} rx={vr * 0.28} ry={vr * 0.08} fill="#fff" opacity={0.7} />
        {/* lagunas de líquido */}
        {aguado > 0 && [[-60, 60, 90], [90, -40, 70], [20, -150, 55]].map(([lx, ly, lr], i) => <g key={i} opacity={Math.min(1, aguado * 1.6)}>
          <ellipse cx={lx} cy={ly + Math.sin(f / 8 + i) * 6} rx={lr * aguado} ry={lr * 0.7 * aguado} fill="#7ac8f8" opacity={0.55} stroke="#3a8ac8" strokeWidth={4} />
          <path d={`M${lx - lr * 0.5 * aguado},${ly} q${lr * 0.25 * aguado},-10 ${lr * 0.5 * aguado},0 t${lr * 0.5 * aguado},0`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
        </g>)}
        {/* fibras de colágeno */}
        {fibras > 0 && Array.from({ length: 10 }).map((_, i) => {
          const y0 = -vr * 0.72 + i * vr * 0.16;
          const k = grumos;
          const d = `M${-vr * 0.6},${y0} C${-vr * 0.2},${y0 - 30 + k * 60 + Math.sin(f / 15 + i) * 8} ${vr * 0.2},${y0 + 30 - k * 60} ${vr * 0.6},${y0}`;
          return <g key={i} opacity={fibras * llenado * (1 - k * 0.8)}><path d={d} fill="none" stroke="#c8a850" strokeWidth={7} strokeLinecap="round" /><path d={d} fill="none" stroke="#fff6c8" strokeWidth={3} strokeLinecap="round" /></g>;
        })}
        {/* corrientes */}
        {corrientes > 0 && [0, 1, 2].map((k) => { const r0 = 80 + k * 70; const a0 = f / 14 + k * 2; return <path key={k} d={`M${r0 * Math.cos(a0)},${r0 * Math.sin(a0)} A${r0},${r0} 0 0 1 ${r0 * Math.cos(a0 + 1.3)},${r0 * Math.sin(a0 + 1.3)}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6 * corrientes} />; })}
        {/* cámara anterior, córnea, iris, cuerpo ciliar, zónula y cristalino */}
        <path d={`M${-R + 40},-150 Q${-R - 70},0 ${-R + 40},150 Z`} fill="url(#mo-cornea)" {...P} strokeWidth={5} />
        <path d={`M${-R - 10},-90 Q${-R - 40},0 ${-R - 10},90`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.8} strokeLinecap="round" />
        {[-1, 1].map((sd) => <g key={sd}>
          <ellipse cx={-R + 110} cy={sd * 170} rx={44} ry={30} fill="#9a5a4a" {...P} strokeWidth={4} />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={-R + 82 + k * 26} cy={sd * 150} rx={10} ry={16} fill="#b8705a" stroke={INK} strokeWidth={2} />)}
          <rect x={-R + 42} y={sd > 0 ? 60 : -160} width={22} height={100} rx={8} fill="#6b8a40" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => <line key={k} x1={-R + 96 + k * 8} y1={sd * 150} x2={-R + 100 + k * 4} y2={sd * 112} stroke="#fff" strokeWidth={2} opacity={0.8} />)}
        </g>)}
        <ellipse cx={-R + 105} cy={0} rx={46} ry={118} fill="url(#mo-lente)" {...P} strokeWidth={5} />
        <ellipse cx={-R + 92} cy={-52} rx={11} ry={32} fill="#fff" opacity={0.9} />
      </g>
      {/* luz */}
      {luz > 0 && [-100, -50, 0, 50, 100].map((yy, i) => {
        const d = `M${-R - 460},${yy} L${-R + 105},${yy * 0.95} L${R - 40},${-30}`;
        return <g key={i} opacity={luz}>
          <path d={d} fill="none" stroke="#ffd23f" strokeWidth={26} strokeLinecap="round" opacity={0.25} />
          <path d={d} fill="none" stroke="#ffe27a" strokeWidth={8} strokeLinecap="round" strokeDasharray="34 16" strokeDashoffset={-f * 4} />
        </g>;
      })}
      {luz > 0 && <circle cx={R - 40} cy={-30} r={40} fill="#fff6a0" opacity={0.7 * luz} filter="url(#mo-blur-s)" />}
      {/* grumos */}
      {grumos > 0 && gp.map(([gx, gy, gs], i) => {
        const px = gx * Math.cos(a) - gy * Math.sin(a), py = gx * Math.sin(a) + gy * Math.cos(a);
        return <g key={i}>
          {lag !== 0 && [1, 2].map((k) => { const ak = ((giro - lag * (1 + k * 0.6)) * Math.PI) / 180; return <Grumo key={k} x={gx * Math.cos(ak) - gy * Math.sin(ak)} y={gx * Math.sin(ak) + gy * Math.cos(ak)} s={gs * grumos} r={i * 40} seed={i} cara={false} o={0.25 / k} />; })}
          <Grumo x={px + Math.sin(f / 15 + i) * 14} y={py + Math.cos(f / 18 + i) * 14} s={gs * grumos} r={i * 40} seed={i} cara={caras} />
        </g>;
      })}
      {sombra > 0 && [-90, -30, 50].map((sy, i) => <ellipse key={i} cx={R - 42} cy={sy} rx={16} ry={40 - i * 6} fill="#2a2030" opacity={0.8 * sombra} />)}
    </g>
  );
};

/**
 * Lámina microscópica del vítreo: fibrillas de colágeno con bandas, ácido hialurónico en espiral y agua.
 * junta 0-1: el hialurónico se suelta y las fibrillas se amontonan en grumos con carita.
 */
const MallaColageno: React.FC<{ junta?: number }> = ({ junta = 0 }) => {
  const f = useCurrentFrame();
  const centros: [number, number][] = [[300, 900], [760, 1150], [380, 1450]];
  const fib = Array.from({ length: 12 }).map((_, i) => {
    const c = centros[i % 3];
    const x0 = 120 + rnd(i) * 840, y0 = 640 + rnd(i + 30) * 1050, ang0 = (rnd(i + 7) - 0.5) * 120;
    const x = x0 + (c[0] + (rnd(i + 3) - 0.5) * 90 - x0) * junta, y = y0 + (c[1] + (rnd(i + 5) - 0.5) * 110 - y0) * junta;
    const ang = ang0 * (1 - junta) + ((i % 3) * 25 + (rnd(i + 9) - 0.5) * 70) * junta;
    const sc = 1 - 0.35 * junta;
    return { x, y, ang, i, sc };
  });
  return (
    <g>
      <DefsO />
      <rect x={-400} y={-300} width={1880} height={2600} fill="#cfeefc" />
      <rect x={-400} y={-300} width={1880} height={2600} fill="url(#mo-vit)" opacity={0.6} />
      {/* agua: muchas moléculas */}
      {Array.from({ length: 22 }).map((_, k) => <Agua key={k} x={80 + rnd(k + 60) * 920 + Math.sin(f / 6 + k) * 8} y={620 + rnd(k + 90) * 1080 + Math.cos(f / 7 + k) * 8} s={0.9} o={0.85} />)}
      {/* ácido hialurónico (espirales azules) */}
      {Array.from({ length: 7 }).map((_, k) => {
        const hx = 160 + rnd(k + 11) * 760, hy = 700 + rnd(k + 13) * 950;
        const d = Array.from({ length: 30 }).map((_, j) => `${j ? 'L' : 'M'}${hx + j * 10 - 150 + Math.cos(j * 0.9 + f / 6) * 18},${hy + Math.sin(j * 0.9 + f / 6) * 18 + j * 2}`).join(' ');
        return <g key={k} opacity={1 - junta * 0.85}><path d={d} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={d} fill="none" stroke="#7a9aff" strokeWidth={6} strokeLinecap="round" /></g>;
      })}
      {/* fibrillas de colágeno */}
      {junta > 0.4 && centros.map(([gx, gy], k) => <ellipse key={'n' + k} cx={gx} cy={gy} rx={170} ry={120} fill="#8a8a9a" opacity={0.45 * (junta - 0.4) / 0.6} stroke={INK} strokeWidth={5} strokeOpacity={(junta - 0.4) / 0.6} />)}
      {fib.map(({ x, y, ang, i, sc }) => <g key={i} transform={`translate(${x},${y}) rotate(${ang}) scale(${sc})`}>
        <rect x={-180} y={-16} width={360} height={32} rx={16} fill="url(#mo-fibra)" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 11 }).map((_, j) => <line key={j} x1={-160 + j * 32} y1={-13} x2={-160 + j * 32} y2={13} stroke="#b8943a" strokeWidth={5} />)}
        <rect x={-170} y={-11} width={340} height={6} rx={3} fill="#fff" opacity={0.6} />
      </g>)}
      {/* grumos ya formados */}
      {junta > 0.75 && centros.map(([gx, gy], k) => <g key={k} transform={`translate(${gx},${gy}) scale(${pop(Math.round((junta - 0.75) * 120), 0)})`}>
        <circle r={130} fill="#6a6a7a" opacity={0.2} filter="url(#mo-blur)" />
        <circle cx={-20} cy={0} r={14} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={20} cy={0} r={14} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={-18} cy={2} r={7} fill={INK} /><circle cx={22} cy={2} r={7} fill={INK} />
        <path d="M-12,26 Q0,34 12,26" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>)}
    </g>
  );
};

/** Corte de la retina en capas (luz desde arriba): vítreo con un grumo, células ganglionares, bipolares, conos y bastones, epitelio y coroides */
const RetinaCapas: React.FC<{ sombra: number; luz?: number }> = ({ sombra, luz = 1 }) => {
  const f = useCurrentFrame();
  const y0 = 1050;
  const gx = 520 + Math.sin(f / 14) * 30;
  const sx0 = gx - 170, sx1 = gx + 170;
  return (
    <g>
      <DefsO />
      <rect x={-400} y={-300} width={1880} height={y0 + 300} fill="#cfeefc" />
      <rect x={-400} y={-300} width={1880} height={y0 + 300} fill="url(#mo-vit)" opacity={0.6} />
      {/* rayos de luz */}
      {luz > 0 && Array.from({ length: 9 }).map((_, k) => {
        const x = 40 + k * 125, tapa = x > sx0 && x < sx1;
        const y1 = tapa ? 780 : y0;
        return <g key={k} opacity={luz}><line x1={x - 100} y1={420} x2={x} y2={y1} stroke="#ffd23f" strokeWidth={26} opacity={0.25} /><line x1={x - 100} y1={420} x2={x} y2={y1} stroke="#ffe27a" strokeWidth={8} strokeDasharray="30 14" strokeDashoffset={-f * 4} /></g>;
      })}
      <Grumo x={gx} y={760} s={2.2} seed={2} susto />
      {/* capas */}
      <rect x={-400} y={y0} width={1880} height={20} fill="#fff" stroke={INK} strokeWidth={5} />
      <rect x={-400} y={y0 + 20} width={1880} height={140} fill="#ffd0dc" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, k) => <BolaO key={k} x={-20 + k * 100} y={y0 + 70} r={30} c="#ff9ab8" />)}
      {Array.from({ length: 16 }).map((_, k) => <ellipse key={'b' + k} cx={-10 + k * 72} cy={y0 + 130} rx={18} ry={24} fill="#d8a0ff" stroke={INK} strokeWidth={3} />)}
      {/* fotorreceptores */}
      <rect x={-400} y={y0 + 160} width={1880} height={240} fill="#ffe8f0" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 34 }).map((_, k) => {
        const x = -20 + k * 34, cono = k % 4 === 0;
        const osc = x > sx0 && x < sx1 ? sombra : 0;
        return <g key={k}>
          {cono ? <path d={`M${x - 14},${y0 + 390} L${x - 14},${y0 + 270} L${x},${y0 + 230} L${x + 14},${y0 + 270} L${x + 14},${y0 + 390} Z`} fill="#7ed957" stroke={INK} strokeWidth={3} />
            : <rect x={x - 9} y={y0 + 180} width={18} height={210} rx={8} fill="#6ec8ff" stroke={INK} strokeWidth={3} />}
          {osc === 0 && (f + k * 3) % 16 < 5 && <circle cx={x} cy={y0 + 200} r={10} fill="#fff6a0" opacity={0.9} />}
        </g>;
      })}
      <rect x={sx0} y={y0 + 20} width={sx1 - sx0} height={380} fill="#1a1020" opacity={0.55 * sombra} />
      {/* epitelio pigmentario y coroides */}
      <rect x={-400} y={y0 + 400} width={1880} height={60} fill="#5a3020" stroke={INK} strokeWidth={4} />
      <rect x={-400} y={y0 + 460} width={1880} height={400} fill="#a8304a" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((k) => <path key={k} d={`M-400,${y0 + 520 + k * 90} Q540,${y0 + 490 + k * 90} 1480,${y0 + 520 + k * 90}`} fill="none" stroke="#e8505a" strokeWidth={22} />)}
    </g>
  );
};

const P4: React.FC = () => { // Tu ojo está relleno de un gel transparente,
  const f = useCurrentFrame();
  if (f < 14) return (
    <Stage colores={['#ffb070', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 14], [1.0, 4.0])}>
        <OjoFrente x={540} y={1250} s={1.25} entre={0.05} iris="#6b8a40" rayos={false} piel="#f0c8a0" pielS="#d8a47c" />
      </Cam>
    </Stage>
  );
  return (
    <Info c={['#7ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [14, 80], [1.15, 1.0])} cy={1150}>
      <OjoReal llenado={lin(f, [16, 55], [0, 1])} fibras={0} brilloVit={lin(f, [40, 60], [0, 1])} />
      <Callout x={160} y={1150} tx={200} ty={760} t="Córnea" o={pop(f, 20)} s={1.15} />
      <Callout x={285} y={1080} tx={300} ty={1690} t="Cristalino" o={pop(f, 30)} s={1.15} />
      <Callout x={880} y={1250} tx={800} ty={1700} t="Retina" o={pop(f, 40)} s={1.15} />
      <Callout x={560} y={1060} tx={700} ty={720} t="Gel" o={pop(f, 50)} s={1.5} />
      <Impacto x={540} y={1150} t={(f - 14) / 12} r={460} c="#fff" />
    </Info>
  );
};

const P5: React.FC = () => { // el vítreo,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 29], [1.0, 1.12])} cy={1150}>
      <OjoReal fibras={0.4} brilloVit={1} />
      <Callout x={560} y={1150} tx={680} ty={720} t="Vítreo" o={pop(f, 2)} s={1.6} />
      <g transform="translate(820,1640) scale(0.32)"><Gelatina x={0} y={0} s={1} cara={false} /></g>
    </Info>
  );
};

const P6: React.FC = () => { // hecho de agua y fibras de colágeno.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2a4a']} tarjeta={false} s={ip(f, [0, 74], [1.25, 1.0])} cy={1150}>
      <MallaColageno junta={0} />
      <Impacto x={540} y={1150} t={f / 12} r={460} c="#fff" />
      <Callout x={500} y={1290} tx={560} ty={1700} t="99 % agua" o={pop(f, 6)} s={1.3} />
      <Callout x={600} y={980} tx={700} ty={700} t="Colágeno" o={pop(f, 34)} s={1.3} />
      <Callout x={330} y={1060} tx={380} ty={830} t="Ácido hialurónico" o={pop(f, 52)} s={1.05} />
    </Info>
  );
};

const P8: React.FC = () => { // ese gel se vuelve más aguado y se encoge,
  const f = useCurrentFrame();
  const d = lin(f, [5, 70], [0, 1]);
  return (
    <Info c={['#7ad8d0', '#0a2a28']} tarjeta={false} s={1.0} cy={1150}>
      <OjoReal cx={500} cy={880} s={0.6} aguado={0} />
      <OjoReal cx={500} cy={1430} s={0.6} aguado={d} fibras={1 - d * 0.5} />
      <Callout x={320} y={750} tx={330} ty={650} t="20 años" o={pop(f, 2)} s={1.2} />
      <Callout x={320} y={1560} tx={330} ty={1720} t="70 años" o={pop(f, 10)} s={1.2} />
      <Callout x={530} y={1460} tx={760} ty={1150} t="Líquido" o={pop(f, 40)} s={1.15} />
      <path d="M990,960 Q1040,1150 990,1340" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
      <path d="M970,1300 l20,40 l30,-34" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
    </Info>
  );
};

const P9: React.FC = () => { // y las fibras se juntan en grumitos.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd070', '#4a2a08']} tarjeta={false} s={ip(f, [0, 77], [1.0, 1.08])} cy={1150}>
      <MallaColageno junta={lin(f, [4, 60], [0, 1])} />
      <Callout x={330} y={850} tx={620} ty={700} t="Grumos" o={pop(f, 56)} s={1.4} />
    </Info>
  );
};

const P10: React.FC = () => { // Cuando entra la luz,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffe27a', '#4a3a08']} tarjeta={false} s={ip(f, [0, 41], [1.0, 1.05])} cy={1150}>
      <OjoReal aguado={0.7} fibras={0.3} grumos={1} luz={lin(f, [0, 18], [0, 1])} />
      <g transform="translate(90,760)"><circle r={130} fill="#ffe27a" opacity={0.3} filter="url(#mo-blur)" /><circle r={66 + Math.sin(f / 4) * 6} fill="#ffe27a" {...P} /><circle cx={-20} cy={-20} r={18} fill="#fff" opacity={0.7} /></g>
      <Callout x={285} y={1060} tx={330} ty={1690} t="Cristalino" o={pop(f, 8)} s={1.15} />
      <Callout x={860} y={1120} tx={760} ty={720} t="Mácula" o={pop(f, 22)} s={1.15} />
    </Info>
  );
};

const P11: React.FC = () => { // esos grumos proyectan su sombra sobre la retina,
  const f = useCurrentFrame();
  if (f < 14) return (
    <Info c={['#8ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 14], [1.0, 4.2])} cx={ip(f, [0, 14], [540, 880])} cy={1150}>
      <OjoReal aguado={0.7} fibras={0.3} grumos={1} luz={1} sombra={1} />
    </Info>
  );
  return (
    <Info c={['#8ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [14, 84], [1.25, 1.0])} cy={1150}>
      <RetinaCapas sombra={lin(f, [18, 45], [0, 1])} />
      <Impacto x={540} y={1150} t={(f - 14) / 12} r={460} c="#fff" />
      <Callout x={520} y={1300} tx={700} ty={720} t="Sombra" o={pop(f, 40)} s={1.3} />
      <Callout x={850} y={1380} tx={640} ty={1660} t="Conos y bastones" o={pop(f, 24)} s={1.1} />
      <Callout x={200} y={1080} tx={230} ty={880} t="Retina" o={pop(f, 16)} s={1.2} />
    </Info>
  );
};

const P13: React.FC = () => { // Y como flotan dentro del gel,
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 57], [1.12, 1.0])} cy={1150}>
      <OjoReal aguado={0.7} fibras={0.2} grumos={1.15} corrientes={1} />
      <Callout x={600} y={1190} tx={560} ty={1700} t="Gel líquido" o={pop(f, 10)} s={1.2} />
    </Info>
  );
};

const P14: React.FC = () => { // cuando mueves el ojo, se mueven con él:
  const f = useCurrentFrame();
  const giro = Math.sin(f / 10) * 30;
  const giroAtras = Math.sin((f - 9) / 10) * 30;
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={0.92} cy={1150}>
      <OjoReal aguado={0.7} fibras={0.2} grumos={1.1} giro={giro} lag={giro - giroAtras} musculo />
      <path d={`M${540 - 430},${1150 - 330} A560,560 0 0 1 ${540 + 430},${1150 - 330}`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.75} />
      <path d={`M${540 + 430},${1150 - 330} l-14,-52 M${540 + 430},${1150 - 330} l-54,-4`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.75} />
      <Callout x={760} y={1500} tx={620} ty={1760} t="Músculo" o={pop(f, 8)} s={1.2} />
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
