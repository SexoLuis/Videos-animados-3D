/**
 * VERSIÓN CIENCIA (pedido del usuario: «más ilustrativo pero científico»; guion con humor): láminas con curvas hormonales,
 * eje cerebro-ovario, nariz y feromonas, histograma de distancias. Reutiliza escenas de 2026-12-14-regla-sincronizada.
 * ¿La regla se sincroniza con la de tus amigas? Casi seguro es un mito (2026-12-14, elegido por el usuario: pregunta de la gente)
 * Receta «ilustrativa», muy cartoon: 23 planos de 1-3 s, cada trozo de frase ilustrado, escenarios propios (sala de las amigas,
 * dormitorio universitario de 1971, laboratorio, app en el celular, universidad con torres, salón con pizarrón) e infografías
 * a color (dos relojes-útero, cuadrícula de 360 parejas, barras 273 vs 79, ruedas de 28 días con la distancia de 14 y 7 días).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Sofi (con Vale, Caro y la Dra. Lupe).
 * Fuentes: Clue + Universidad de Oxford (360 parejas; 273 se separaron, 79 se acercaron), McClintock 1971, FIGO, Snopes.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Sala, Sillon } from '../../lib/Invierno';
import { Recamara } from '../../lib/Escenarios';
import { Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { Aula } from '../../lib/Escenas2';
import { RuedaCiclo, BolaCristal } from '../../lib/Mujeres';
import { Utero, BolsaCaliente } from '../../lib/Intimo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { CurvasCiclo, CabezaPerfil, Ovario, FlujoFlecha, NarizOlor, Ejes, Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1523;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const CARO: Rasgos = { ...REPARTO.pareja, nombre: 'Caro', piel: '#e2a77c', pielS: '#c4885e', peinado: 'chongo', pelo: '#4a2a1c', color: '#4fb3c4', colorS: '#368f9e', ropa: 'sudadera', manga: 'larga' };
const SETENTA_A: Rasgos = { ...REPARTO.pareja, nombre: 'Chica 1971', peinado: 'afro', pelo: '#3a2416', color: '#e8a030', colorS: '#c08010', ropa: 'sueter', manga: 'larga', extras: ['aros'] };
const SETENTA_B: Rasgos = { ...REPARTO.deportista, nombre: 'Chica 1971 b', peinado: 'raya', pelo: '#c8803a', peloBrillo: '#e8a05a', color: '#8a5ab8', colorS: '#6a3a98', ropa: 'camisa', manga: 'larga', extras: [] };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const jura: Br = { e: [230, 40], m: [190, -170], mano: 'abierta' };

// ======================= utilería =======================
/** Mini calendario con un día rojo marcado (col 0-6, fila 0-3) */
const MiniCal: React.FC<{ x: number; y: number; s?: number; dia: number; c?: string; cara?: boolean }> = ({ x, y, s = 1, dia, c = '#e8303a', cara = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-170} y={-170} width={340} height={330} rx={20} fill="#fffaf0" {...P} />
      <rect x={-170} y={-170} width={340} height={70} rx={20} fill={c} {...P} />
      {[-90, 90].map((rx) => <rect key={rx} x={rx - 9} y={-192} width={18} height={44} rx={9} fill="#c8ccd8" {...P} strokeWidth={4} />)}
      {Array.from({ length: 28 }).map((_, i) => {
        const cx = -135 + (i % 7) * 45, cy = -70 + Math.floor(i / 7) * 52;
        const on = Math.abs(i - dia) < 0.5;
        return <g key={i}>
          <rect x={cx - 18} y={cy - 18} width={36} height={40} rx={6} fill={on ? c : '#fff'} stroke="#d0c4b4" strokeWidth={3} />
          {on && <path d={`M${cx},${cy - 10} C${cx + 10},${cy} ${cx + 12},${cy + 6} ${cx + 10},${cy + 12} A10,10 0 0 1 ${cx - 10},${cy + 12} C${cx - 12},${cy + 6} ${cx - 10},${cy} ${cx},${cy - 10} Z`} fill="#fff" />}
        </g>;
      })}
      {cara && <g transform="translate(0,-135)">{[-40, 40].map((ex) => <g key={ex}><ellipse cx={ex} cy={0} rx={20} ry={f % 80 < 4 ? 2 : 18} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex} cy={3} r={8} fill={INK} /></g>)}</g>}
    </g>
  );
};

/** Celular con la app (gota roja y calendario) */
const Celular: React.FC<{ x: number; y: number; s?: number; r?: number; f0?: number }> = ({ x, y, s = 1, r = 0, f0 = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-200} y={-380} width={400} height={760} rx={50} fill="#2a2a38" {...P} />
      <rect x={-176} y={-340} width={352} height={680} rx={28} fill="#fff0f2" />
      <rect x={-50} y={-366} width={100} height={16} rx={8} fill="#4a4a58" />
      <g transform={`translate(0,-200) scale(${pop(f, f0)})`}>
        <circle r={90} fill="#ff4a5a" {...P} />
        <path d="M0,-50 C30,-10 40,10 36,30 A36,36 0 0 1 -36,30 C-40,10 -30,-10 0,-50 Z" fill="#fff" />
      </g>
      {Array.from({ length: 21 }).map((_, i) => <circle key={i} cx={-120 + (i % 7) * 40} cy={0 + Math.floor(i / 7) * 50} r={14} fill={[3, 4, 5].includes(i) ? '#ff4a5a' : [17, 18].includes(i) ? '#ffb0bc' : '#e8dde0'} stroke={INK} strokeWidth={2} opacity={pop(f, f0 + 4 + i)} />)}
      <rect x={-130} y={170} width={260} height={60} rx={30} fill="#ff4a5a" {...P} strokeWidth={4} />
    </g>
  );
};

/** Universidad de torres (Oxford, sin texto) */
const Universidad: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#8ac8f0" />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${((f * 0.6 + k * 500) % 1800) - 400},${600 + k * 90})`}><ellipse rx={90} ry={34} fill="#fff" /><ellipse cx={50} cy={-20} rx={60} ry={30} fill="#fff" /></g>)}
      <rect x={-400} y={1380} width={1880} height={900} fill="#6ab04a" {...P} />
      <rect x={60} y={900} width={960} height={500} fill="#e8c890" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${110 + i * 120},1060 l0,-60 q30,-40 60,0 l0,60 Z`} fill="#3a5a8a" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 8 }).map((_, i) => <path key={'b' + i} d={`M${110 + i * 120},1260 l0,-60 q30,-40 60,0 l0,60 Z`} fill="#3a5a8a" stroke={INK} strokeWidth={4} />)}
      {[200, 540, 880].map((x, i) => (
        <g key={x}>
          <rect x={x - 70} y={i === 1 ? 560 : 700} width={140} height={i === 1 ? 360 : 220} fill="#e0bc80" {...P} />
          <path d={`M${x - 80},${i === 1 ? 560 : 700} L${x},${i === 1 ? 380 : 560} L${x + 80},${i === 1 ? 560 : 700} Z`} fill="#c89a60" {...P} />
          {i === 1 && <><circle cx={x} cy={680} r={50} fill="#fffaf0" {...P} /><line x1={x} y1={680} x2={x} y2={650} stroke={INK} strokeWidth={6} /><line x1={x} y1={680} x2={x + 24} y2={680} stroke={INK} strokeWidth={6} /></>}
        </g>
      ))}
      <path d="M440,1400 L440,1280 Q540,1180 640,1280 L640,1400 Z" fill="#5a3a20" {...P} />
      {children}
    </g>
  );
};

/** Dormitorio universitario de 1971: literas, banderines, póster, tocadiscos */
const Dormitorio: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#d8a050" />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-300 + (i % 8) * 220} cy={500 + Math.floor(i / 8) * 260} r={50} fill="#e8b868" stroke="#c88a3a" strokeWidth={6} />)}
      <rect x={-400} y={1440} width={1880} height={900} fill="#8a4a2a" {...P} />
      {/* litera */}
      <g transform="translate(860,0)">
        <rect x={-180} y={700} width={20} height={760} fill="#6a3a1e" {...P} strokeWidth={4} /><rect x={160} y={700} width={20} height={760} fill="#6a3a1e" {...P} strokeWidth={4} />
        {[900, 1300].map((y) => <g key={y}><rect x={-180} y={y} width={360} height={50} rx={8} fill="#c8643a" {...P} /><rect x={-160} y={y - 30} width={100} height={40} rx={14} fill="#fffaf0" {...P} strokeWidth={4} /></g>)}
      </g>
      {/* banderín y póster con flor */}
      <path d="M80,560 L360,600 L80,640 Z" fill="#3a6a3a" {...P} />
      <g transform="translate(420,800)"><rect x={-110} y={-140} width={220} height={280} fill="#ff9ab0" {...P} />
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-40} rx={26} ry={44} fill="#ffd23f" stroke={INK} strokeWidth={4} transform={`rotate(${a + f})`} />)}<circle r={26} fill="#ff7a3c" stroke={INK} strokeWidth={4} /></g>
      {/* tocadiscos */}
      <g transform="translate(200,1350)"><rect x={-130} y={-40} width={260} height={90} rx={10} fill="#6a3a1e" {...P} /><ellipse cx={0} cy={-40} rx={100} ry={24} fill={INK} /><ellipse cx={0} cy={-40} rx={30} ry={8} fill="#e8303a" transform={`rotate(${f * 8},0,-40)`} /></g>
      {[0, 1, 2].map((k) => { const p = ((f / 30 + k / 3) % 1); return <path key={k} d="M0,0 l0,-40 l24,-8 l0,34" fill="none" stroke={INK} strokeWidth={6} transform={`translate(${260 + p * 80},${1260 - p * 200})`} opacity={1 - p} />; })}
      {children}
    </g>
  );
};

/** Hoja de estudio con gráfica (sin texto) */
const Hoja: React.FC<{ x: number; y: number; s?: number; r?: number; tache?: number }> = ({ x, y, s = 1, r = 0, tache = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-110} y={-150} width={220} height={300} rx={10} fill="#fffaf0" {...P} />
    {[-110, -80, -50].map((yy) => <line key={yy} x1={-80} x2={80} y1={yy} y2={yy} stroke="#a8a0b0" strokeWidth={6} strokeLinecap="round" />)}
    <path d="M-80,100 L-30,40 L20,70 L80,-10" fill="none" stroke="#e8303a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    {tache > 0 && <Tache x={60} y={110} s={0.7 * tache} />}
  </g>
);

/** Balón de basquetbol */
const Balon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y - Math.abs(Math.sin(f / 6)) * 80}) scale(${s}) rotate(${f * 5})`}>
      <circle r={70} fill="#ff8a3a" {...P} />
      <path d="M-70,0 L70,0 M0,-70 L0,70 M-50,-50 Q0,0 -50,50 M50,-50 Q0,0 50,50" fill="none" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Dos agujas de reloj tipo útero: dos útero-relojes con el día marcado */
const DosRuedas: React.FC<{ d1: number; d2: number; s?: number; y?: number; cara?: boolean; arco?: number }> = ({ d1, d2, s = 0.85, y = 1050, cara = true, arco = 0 }) => (
  <g>
    <RuedaCiclo x={300} y={y} s={s} dia={d1} cara={cara} />
    <RuedaCiclo x={780} y={y} s={s} dia={d2} cara={cara} ojos="normal" />
    {arco > 0 && <path d={`M300,${y - 250 * s} Q540,${y - 520 * s} 780,${y - 250 * s}`} fill="none" stroke="#ffd23f" strokeWidth={12} strokeDasharray="22 14" opacity={arco} />}
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Que la regla se sincronice
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 36], [1120, 1080])} s={ip(f, [0, 20, 36], [1.25, 1.15, 1.6])}>
        <Sala>
          <Sillon x={540} y={1240} w={900} />
          <Persona r={SOFI} x={340} y={1150} s={0.78} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [1, 0] }} brazoI={{ e: [-200, 220], m: [-40, 260] }} brazoD={{ e: [200, 220], m: [40, 260] }} />
          <Persona r={VALE} x={740} y={1150} s={0.78} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [-1, 0] }} brazoI={{ e: [-200, 220], m: [-40, 260] }} brazoD={{ e: [200, 220], m: [40, 260] }} />
          <BolsaCaliente x={340} y={1150 + 0.78 * 250} s={0.6} />
          <BolsaCaliente x={740} y={1150 + 0.78 * 250} s={0.6} r={10} />
        </Sala>
      </Cam>
      <MiniCal x={250} y={560} s={0.45 * pop(f, 4)} dia={10} />
      <MiniCal x={830} y={560} s={0.45 * pop(f, 10)} dia={10} />
    </Stage>
  );
};

const P2: React.FC = () => { // con tus amigas (zoom al útero de cada una)
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f < 10 ? 10 : 0);
  return (
    <Info c={['#ff7a9a', '#4a0a20']} tarjeta={false} cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 27], [1.6, 1.05])}>
      {[300, 780].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={1100} r={230} fill="#ffd0dc" {...P} />
          <Utero x={x} y={1110} s={0.8} ojos="feliz" boca="sonrisa" />
          {/* manecilla de reloj sobre el útero */}
          <g transform={`translate(${x},1100) rotate(${f * 6 + i * 4})`}><path d="M-8,0 L0,-200 L8,0 Z" fill={INK} opacity={0.7} /></g>
        </g>
      ))}
      <Impacto x={540} y={1100} t={f / 14} r={300} c="#fff" />
      <path d="M520,1100 l40,0" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
    </Info>
  );
};

const P3: React.FC = () => { // es casi seguro un mito.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a9a', '#4a0a20']} tarjeta={false} s={ip(f, [0, 61], [1.05, 1.12])}>
      {[300, 780].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={1100} r={230} fill="#ffd0dc" {...P} />
          <Utero x={x} y={1110} s={0.8} ojos={f > 26 ? 'susto' : 'feliz'} boca={f > 26 ? 'o' : 'sonrisa'} />
          <g transform={`translate(${x},1100) rotate(${i === 0 ? 40 : 200})`}><path d="M-8,0 L0,-200 L8,0 Z" fill={INK} opacity={0.7} /></g>
        </g>
      ))}
      {f > 24 && <g transform={`translate(540,1100) scale(${pop(f, 24) * 2.4}) rotate(-12)`}><Tache x={0} y={0} /></g>}
      <Impacto x={540} y={1100} t={(f - 24) / 14} r={320} c="#ffd23f" />
    </Info>
  );
};

const P4: React.FC = () => { // Pero lo raro es que casi todas juran
  const f = useCurrentFrame();
  const gente = [CARO, SOFI, VALE, REPARTO.abuela];
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 73], [1.05, 1.12])}>
        <Sala>
          {gente.map((r, i) => <Persona key={i} r={r} x={170 + i * 250} y={1200 + (i % 2) * 40} s={0.62 * pop(f, i * 5)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.5] }} brazoI={abajoI} brazoD={jura} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // que les ha pasado.
  const f = useCurrentFrame();
  const choca = ip(f, [6, 18], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 42], [1.15, 1.22])}>
        <Sala>
          <Persona r={SOFI} x={360} y={1200} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.4] }} brazoI={abajoI} brazoD={{ e: [220, -20], m: [190 + choca * 30, -230], mano: 'abierta' }} />
          <Persona r={VALE} x={740} y={1200} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, -0.4] }} brazoI={{ e: [-220, -20], m: [-190 - choca * 30, -230], mano: 'abierta' }} brazoD={abajoD} />
          <Impacto x={550} y={1010} t={(f - 16) / 12} r={120} c="#ffd23f" />
          <Corazones x={550} y={900} n={5} o={pop(f, 18)} />
        </Sala>
      </Cam>
      <MiniCal x={250} y={560} s={0.42} dia={10} />
      <MiniCal x={830} y={560} s={0.42} dia={10} />
    </Stage>
  );
};

const P6: React.FC = () => { // La idea nació en mil novecientos setenta y uno,
  const f = useCurrentFrame();
  const anio = Math.round(lin(f, [0, 50], [2026, 1971]));
  return (
    <Stage colores={['#c89a5a', '#3a2410']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 79], [1.0, 1.08])}>
        <Dormitorio />
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#a07040" opacity={0.25} />
      <Cifra x={540} y={1050} texto={`${anio}`} s={1.1 * pop(f, 2)} />
    </Stage>
  );
};

const P7: React.FC = () => { // con un estudio en un dormitorio universitario.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c89a5a', '#3a2410']} bokeh={false}>
      <Cam cx={ip(f, [0, 87], [480, 560])} cy={1080} s={ip(f, [0, 87], [1.05, 1.15])}>
        <Dormitorio>
          <Persona r={SETENTA_A} x={360} y={1180} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [300, -60], mano: 'abierta' }} />
          <Persona r={SETENTA_B} x={760} y={1180} s={0.78} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -60], mano: 'abierta' }} brazoD={abajoD} />
          {/* libreta de la investigadora */}
          <g transform={`translate(560,700) rotate(${Math.sin(f / 8) * 4}) scale(${0.8 * pop(f, 10)})`}><rect x={-90} y={-110} width={180} height={220} rx={10} fill="#fffaf0" {...P} />{[-60, -20, 20, 60].map((yy) => <line key={yy} x1={-60} x2={60} y1={yy} y2={yy} stroke="#e8303a" strokeWidth={6} strokeLinecap="round" />)}</g>
        </Dormitorio>
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#a07040" opacity={0.2} />
    </Stage>
  );
};

const P8: React.FC = () => { // Después, otros estudios no lo pudieron repetir.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 96], [1.05, 1.12])}>
        <Laboratorio>
          {[0, 1, 2].map((i) => <Hoja key={i} x={250 + i * 290} y={820} s={0.85 * pop(f, i * 10)} r={-6 + i * 6} tache={pop(f, 30 + i * 12)} />)}
          <Balon x={860} y={1180} s={0.8} />
          <Persona r={LUPE} x={420} y={1300} s={0.72} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [0.4, -0.8] }} brazoI={{ e: [-220, 100], m: [-160, -20], mano: 'abierta' }} brazoD={{ e: [220, 100], m: [160, -20], mano: 'abierta' }} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Y cuando la app Clue
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a8a', '#4a0a18']} tarjeta={false} s={ip(f, [0, 37], [1.15, 1.0])}>
      <Celular x={540} y={1100} s={1.05 * pop(f, 0)} r={Math.sin(f / 8) * 3} f0={4} />
      <Impacto x={540} y={900} t={(f - 4) / 12} r={200} c="#fff" />
    </Info>
  );
};

const P10: React.FC = () => { // y la Universidad de Oxford
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 41], [900, 1060])} s={ip(f, [0, 41], [1.35, 1.0])}>
        <Universidad>
          <Persona r={LUPE} x={260} y={1420} s={0.6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.5] }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [300, -80], mano: 'señala' }} />
        </Universidad>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // revisaron trescientas sesenta parejas de amigas,
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [0, 80], [0, 360]));
  const vis = Math.min(60, Math.ceil(n / 6));
  return (
    <Info c={['#8a6ae0', '#1a0e40']}>
      {Array.from({ length: 60 }).map((_, i) => {
        const x = 150 + (i % 6) * 156, y = 580 + Math.floor(i / 6) * 92;
        return i < vis && <g key={i} transform={`translate(${x},${y})`}>
          <circle cx={-24} cy={0} r={28} fill="#ff9ab0" stroke={INK} strokeWidth={4} />
          <circle cx={24} cy={0} r={28} fill="#ffd23f" stroke={INK} strokeWidth={4} />
          <circle cx={-30} cy={-4} r={4} fill={INK} /><circle cx={-18} cy={-4} r={4} fill={INK} />
          <circle cx={18} cy={-4} r={4} fill={INK} /><circle cx={30} cy={-4} r={4} fill={INK} />
        </g>;
      })}
      <Cifra x={540} y={1600} texto={`${n}`} s={0.55} />
    </Info>
  );
};

const P12: React.FC = () => { // en la mayoría las fechas se separaron,
  const f = useCurrentFrame();
  const h1 = ip(f, [4, 40], [0, 1]), h2 = ip(f, [14, 44], [0, 1]);
  return (
    <Info c={['#8a6ae0', '#1a0e40']}>
      {/* barra: se separaron */}
      <rect x={200} y={1450 - 700 * h1} width={260} height={700 * h1} rx={20} fill="#ff6a7a" {...P} />
      <rect x={620} y={1450 - 700 * (79 / 273) * h2} width={260} height={700 * (79 / 273) * h2} rx={20} fill="#7ed957" {...P} />
      <line x1={140} x2={940} y1={1450} y2={1450} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* íconos: dos gotitas que se alejan / se acercan */}
      <g transform="translate(330,1560)">{[-1, 1].map((k) => <circle key={k} cx={k * (30 + h1 * 50)} cy={0} r={24} fill="#ff4a5a" stroke={INK} strokeWidth={4} />)}<path d={`M-20,0 l-40,0 M20,0 l40,0`} stroke={INK} strokeWidth={5} opacity={h1} /></g>
      <g transform="translate(750,1560)">{[-1, 1].map((k) => <circle key={k} cx={k * (80 - h2 * 50)} cy={0} r={24} fill="#ff4a5a" stroke={INK} strokeWidth={4} />)}</g>
      {h1 > 0.6 && <Cifra x={330} y={1450 - 700 * h1 - 30} texto="273" s={0.38} />}
      {h2 > 0.6 && <Cifra x={750} y={1450 - 700 * (79 / 273) * h2 - 30} texto="79" s={0.38} />}
    </Info>
  );
};

const P13: React.FC = () => { // en vez de juntarse.
  const f = useCurrentFrame();
  const sep = ip(f, [0, 30], [0, 1]);
  return (
    <Info c={['#ff7a9a', '#4a0a20']} tarjeta={false}>
      <MiniCal x={540 - 100 - sep * 150} y={1080} s={0.9} dia={6} />
      <MiniCal x={540 + 100 + sep * 150} y={1080} s={0.9} dia={20} c="#ff6aa0" />
      {f > 20 && <Tache x={540} y={1080} s={1.3 * pop(f, 20)} />}
    </Info>
  );
};

const P14: React.FC = () => { // ¿Entonces por qué parece que pasa?
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 80], [1040, 1000])} s={ip(f, [0, 80], [1.3, 1.45])}>
        <Sala>
          <Persona r={SOFI} x={540} y={1200} s={0.86} inclina={Math.sin(f / 10) * 6} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.6, -0.8] }}
            brazoI={abajoI} brazoD={{ e: [200, 80], m: [90, -80], mano: 'señala', rot: -40 }} />
        </Sala>
      </Cam>
      <text x={850} y={860} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={240} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" transform={`rotate(${Math.sin(f / 3) * 8},850,780)`} opacity={pop(f, 6)}>?</text>
    </Stage>
  );
};

const P15: React.FC = () => { // Por pura matemática:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 49], [1.05, 1.12])}>
        <Aula pizarron={<g>
          {['28', '÷', '2', '=', '14'].map((t, i) => <text key={i} x={200 + i * 150} y={820} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110} fill="#fff" opacity={pop(f, 4 + i * 6)}>{t}</text>)}
          <circle cx={820} cy={760} r={110} fill="none" stroke="#ffd23f" strokeWidth={8} opacity={pop(f, 36)} />
        </g>}>
          <Persona r={LUPE} x={540} y={1320} s={0.72} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [300, -200], mano: 'señala' }} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // si tu ciclo dura veintiocho días,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a5a', '#4a1808']} tarjeta={false}>
      <RuedaCiclo x={540} y={1120} s={1.4 * pop(f, 0)} dia={lin(f, [0, 60], [0, 28])} />
      <Cifra x={540} y={720} texto="28" s={0.8 * pop(f, 10)} />
    </Info>
  );
};

const P17: React.FC = () => { // como mucho puedes quedar a catorce días de tu amiga.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a5a', '#4a1808']} tarjeta={false}>
      <DosRuedas d1={0} d2={lin(f, [0, 40], [0, 14])} arco={ip(f, [30, 50], [0, 1])} />
      <Callout x={300} y={1300} tx={300} ty={1560} t="Tú" o={pop(f, 6)} s={1.4} />
      <Callout x={780} y={1300} tx={780} ty={1560} t="Tu amiga" o={pop(f, 10)} s={1.4} />
      <Cifra x={540} y={720} texto="14" s={0.75 * pop(f, 40)} />
    </Info>
  );
};

const P18: React.FC = () => { // En promedio, a siete.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb040', '#4a2a08']} tarjeta={false}>
      <DosRuedas d1={0} d2={lin(f, [0, 25], [14, 7])} arco={1} />
      <Cifra x={540} y={720} texto={`${Math.round(lin(f, [0, 25], [14, 7]))}`} s={0.75} />
    </Info>
  );
};

const P19: React.FC = () => { // Y como los ciclos cambian cada mes,
  const f = useCurrentFrame();
  const dur = [28, 31, 26, 30, 27];
  const k = Math.floor(f / 14) % dur.length;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 63], [1.05, 1.12])}>
        <Sala>
          <CalendarioPared x={540} y={880} s={1.0} hojas={1} />
          <Persona r={SOFI} x={300} y={1300} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={VALE} x={790} y={1300} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.6, -0.8] }} brazoI={abajoI} brazoD={abajoD} />
        </Sala>
      </Cam>
      <Cifra x={540} y={640} texto={`${dur[k]}`} s={0.55} />
    </Stage>
  );
};

const P20: React.FC = () => { // tarde o temprano coinciden,
  const f = useCurrentFrame();
  const d2 = lin(f, [0, 30], [9, 0]);
  return (
    <Info c={['#ff7a9a', '#4a0a20']} tarjeta={false}>
      <DosRuedas d1={0} d2={d2} cara />
      {f > 30 && <Corazones x={540} y={780} n={6} o={pop(f, 30)} />}
      {f > 30 && <Impacto x={540} y={1050} t={(f - 30) / 14} r={300} c="#ffd23f" />}
    </Info>
  );
};

const P21: React.FC = () => { // y luego se vuelven a separar.
  const f = useCurrentFrame();
  const sep = ip(f, [4, 50], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.1, 1.0])}>
        <Sala>
          <Persona r={SOFI} x={540 - 120 - sep * 140} y={1200} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [300, -60], mano: 'abierta' }} />
          <Persona r={VALE} x={540 + 120 + sep * 140} y={1200} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -60], mano: 'abierta' }} brazoD={abajoD} />
        </Sala>
      </Cam>
      <MiniCal x={250 - sep * 40} y={700} s={0.45} dia={10 - Math.round(sep * 6)} />
      <MiniCal x={830 + sep * 40} y={700} s={0.45} dia={10 + Math.round(sep * 8)} c="#ff6aa0" />
    </Stage>
  );
};

const P22: React.FC = () => { // No es magia:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 33], [1.1, 1.2])}>
        <Sala>
          <BolaCristal x={760} y={1180} s={1.0}><g transform="translate(0,-20) scale(0.35)"><RuedaCiclo x={0} y={0} dia={14} /></g></BolaCristal>
          <Persona r={CARO} x={330} y={1200} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0.3] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [310, -40], mano: 'abierta' }} />
          {f > 14 && <Tache x={760} y={900} s={pop(f, 14)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // es el calendario jugando contigo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 123], [1080, 1020, 1000])} s={ip(f, [0, 30, 123], [1.05, 1.2, 1.25])}>
        <Sala>
          <CalendarioPared x={540} y={820} s={0.85} cara mira={Math.sin(f / 10)} />
          <Persona r={SOFI} x={330} y={1250} s={0.8} cabeza={{ boca: 'grande', cejas: 'picaro', ojoGuino: f > 50 }} brazoI={abajoI} brazoD={{ e: [230, 20], m: [320, -160], mano: 'señala', rot: -30 }} />
          <Persona r={VALE} x={770} y={1250} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, -0.3] }} brazoI={{ e: [-220, 120], m: [-120, 60], mano: 'puño' }} brazoD={abajoD} />
          {f > 40 && <Palomita x={860} y={640} s={pop(f, 40)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

// ======================= láminas científicas nuevas =======================
const N7: React.FC = () => { // sugirió que se contagiaban el ciclo por el olor.
  const f = useCurrentFrame();
  return (
    <Info c={['#5ac8a0', '#0e3a2a']}>
      <NarizOlor x={760} y={1000} s={1.3} />
      <g transform="translate(260,1080) scale(0.5)"><Persona r={SETENTA_A} x={0} y={0} s={1} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} brazoI={abajoI} brazoD={abajoD} /></g>
      <Callout x={480} y={1060} tx={420} ty={1460} t="¿Feromonas?" o={pop(f, 20)} s={1.4} />
      <Callout x={720} y={860} tx={760} ty={660} t="Nariz" o={pop(f, 34)} s={1.4} />
    </Info>
  );
};

const N8: React.FC = () => { // Pero otros científicos lo repitieron, y nada.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 96], [1.05, 1.12])}>
        <Laboratorio>
          {[0, 1, 2].map((i) => <Hoja key={i} x={250 + i * 290} y={820} s={0.85 * pop(f, i * 8)} r={-6 + i * 6} tache={pop(f, 62 + i * 6)} />)}
          <Balon x={860} y={1180} s={0.8} />
          <Persona r={LUPE} x={420} y={1300} s={0.72} cabeza={{ boca: f > 60 ? 'plana' : 'o', cejas: f > 60 ? 'preocupado' : 'arriba', mira: [0.4, -0.8] }} brazoI={{ e: [-220, 100], m: [-160, -20], mano: 'abierta' }} brazoD={{ e: [220, 100], m: [160, -20], mano: 'abierta' }} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const N12: React.FC = () => { // en la mayoría, las fechas se separaron.
  const f = useCurrentFrame();
  const h1 = ip(f, [4, 34], [0, 1]), h2 = ip(f, [12, 40], [0, 1]);
  return (
    <Info c={['#8a6ae0', '#1a0e40']}>
      <Ejes x={180} y={1420} w={760} h={760} yl="Parejas" />
      <rect x={240} y={1420 - 700 * h1} width={260} height={700 * h1} rx={20} fill="#ff6a7a" {...P} />
      <rect x={620} y={1420 - 700 * (79 / 273) * h2} width={260} height={700 * (79 / 273) * h2} rx={20} fill="#7ed957" {...P} />
      <Etiq x={370} y={1490} t="Se separan" s={0.85} />
      <Etiq x={750} y={1490} t="Se acercan" s={0.85} />
      {h1 > 0.6 && <Cifra x={370} y={1420 - 700 * h1 - 30} texto="273" s={0.38} />}
      {h2 > 0.6 && <Cifra x={750} y={1420 - 700 * (79 / 273) * h2 - 30} texto="79" s={0.38} />}
    </Info>
  );
};

const N13: React.FC = () => { // Y es lógico:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 33], [1.1, 1.15])}>
        <Aula pizarron={<g transform="translate(0,0)"><rect x={120} y={520} width={840} height={520} fill="#fffaf0" opacity={0.08} /><g transform="translate(-20,40) scale(0.95)"><CurvasCiclo x={240} y={980} w={680} h={380} t={1} etiquetas={false} /></g></g>}>
          <Persona r={LUPE} x={540} y={1320} s={0.72} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [300, -200], mano: 'señala' }} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const N14: React.FC = () => { // tu ciclo lo controla tu propio cerebro
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a9a', '#4a0a20']}>
      <CabezaPerfil x={330} y={800} s={0.95} brillo={1} />
      <FlujoFlecha a={[370, 930]} b={[690, 1260]} c="#ffd23f" o={pop(f, 14)} curva={160} />
      <Ovario x={760} y={1330} s={1.1 * pop(f, 26)} />
      <Utero x={560} y={1420} s={0.55 * pop(f, 34)} ojos="feliz" boca="sonrisa" />
      <Callout x={360} y={840} tx={460} ty={1110} t="Hipotálamo" o={pop(f, 8)} s={1.3} />
      <Callout x={360} y={882} tx={600} ty={640} t="Hipófisis" o={pop(f, 16)} s={1.3} />
      <Callout x={790} y={1310} tx={840} ty={1540} t="Ovario" o={pop(f, 30)} s={1.3} />
    </Info>
  );
};

const N15: React.FC = () => { // con hormonas,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a9a', '#4a0a20']}>
      <CurvasCiclo x={200} y={1350} w={740} h={620} t={ip(f, [0, 22], [0, 1])} />
    </Info>
  );
};

const N16: React.FC = () => { // no el de tu amiga.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a9a', '#4a0a20']} tarjeta={false}>
      {[0, 1].map((k) => {
        const x = 270 + k * 540;
        return <g key={k}>
          <CabezaPerfil x={x - 40} y={860} s={0.6} brillo={1} c={k ? '#ffc0a0' : '#ff9ab8'} />
          <FlujoFlecha a={[x - 20, 950]} b={[x, 1280]} c={k ? '#7ed957' : '#ffd23f'} />
          <Ovario x={x} y={1340} s={0.8} />
        </g>;
      })}
      <path d="M380,1000 Q540,900 700,1000" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="18 12" opacity={pop(f, 4)} />
      {f > 10 && <Tache x={540} y={940} s={1.1 * pop(f, 10)} />}
    </Info>
  );
};

const N18: React.FC = () => { // Matemáticas, no telepatía.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 73], [1.05, 1.12])}>
        <Aula pizarron={<g>
          {['28', '÷', '2', '=', '14'].map((t, i) => <text key={i} x={200 + i * 150} y={820} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110} fill="#fff" opacity={pop(f, 2 + i * 5)}>{t}</text>)}
        </g>}>
          <Persona r={LUPE} x={330} y={1320} s={0.7} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [300, -200], mano: 'señala' }} />
          <BolaCristal x={790} y={1260} s={0.8 * pop(f, 34)}><g transform="translate(0,-20)"><circle r={40} fill="#c8a0ff" opacity={0.5} /></g></BolaCristal>
          {f > 44 && <Tache x={790} y={1000} s={pop(f, 44)} />}
        </Aula>
      </Cam>
    </Stage>
  );
};

const N21: React.FC = () => { // En promedio, siete.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb040', '#4a2a08']}>
      <Ejes x={170} y={1380} w={780} h={600} xl="Días de distancia" yl="Parejas" />
      {Array.from({ length: 15 }).map((_, d) => {
        const h = 420 * ip(f, [d * 1.5, d * 1.5 + 10], [0, 1]);
        return <rect key={d} x={185 + d * 51} y={1380 - h} width={42} height={h} rx={8} fill={d === 7 ? '#ff7a3c' : '#ffd23f'} stroke={INK} strokeWidth={4} />;
      })}
      {[0, 7, 14].map((d) => <Etiq key={d} x={206 + d * 51} y={1420} t={`${d}`} s={0.75} />)}
      <line x1={206 + 7 * 51} x2={206 + 7 * 51} y1={1380} y2={760} stroke={INK} strokeWidth={6} strokeDasharray="14 10" opacity={pop(f, 26)} />
      <Etiq x={206 + 7 * 51} y={730} t="Promedio" s={0.9} o={pop(f, 26)} />
    </Info>
  );
};

const N23: React.FC = () => { // Tus ovarios no tienen grupo de WhatsApp:
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} tarjeta={false}>
      {[0, 1].map((k) => <g key={k}>
        <Ovario x={290 + k * 500} y={1250} s={1.5} ojos={k ? 'normal' : 'feliz'} />
        <g transform={`translate(${390 + k * 500},1180) rotate(${k ? 8 : -8}) scale(0.35)`}><Celular x={0} y={0} f0={4} /></g>
      </g>)}
      {/* globo de chat vacío con tache */}
      <g transform={`translate(540,780) scale(${pop(f, 6)})`}>
        <path d="M-230,-110 L230,-110 Q260,-110 260,-80 L260,60 Q260,90 230,90 L-40,90 L-90,140 L-80,90 L-230,90 Q-260,90 -260,60 L-260,-80 Q-260,-110 -230,-110 Z" fill="#dcf8c6" {...P} />
        {[0, 1, 2].map((k) => <circle key={k} cx={-60 + k * 60} cy={-10} r={16} fill="#8a9a8a" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 5 + k))} />)}
      </g>
      {f > 30 && <Tache x={800} y={700} s={pop(f, 30)} />}
    </Info>
  );
};

const N24: React.FC = () => { // es pura casualidad.
  const f = useCurrentFrame();
  const dado = (x: number, y: number, n: number, r: number) => (
    <g transform={`translate(${x},${y}) rotate(${r})`}>
      <rect x={-60} y={-60} width={120} height={120} rx={22} fill="#fffaf0" {...P} />
      {(n === 1 ? [[0, 0]] : n === 3 ? [[-30, -30], [0, 0], [30, 30]] : [[-30, -30], [30, -30], [-30, 30], [30, 30], [0, 0]]).map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={11} fill={INK} />)}
    </g>
  );
  const rueda = f < 24;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 96], [1080, 1020, 1000])} s={ip(f, [0, 30, 96], [1.05, 1.18, 1.22])}>
        <Sala>
          <Persona r={SOFI} x={300} y={1250} s={0.78} cabeza={{ boca: 'grande', cejas: 'picaro', ojoGuino: f > 40 }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [300, -60], mano: 'abierta' }} />
          <Persona r={VALE} x={800} y={1250} s={0.78} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -60], mano: 'abierta' }} brazoD={abajoD} />
          {dado(480 + (rueda ? Math.sin(f) * 30 : 0), 940 - (rueda ? Math.abs(Math.sin(f / 3)) * 80 : 0), rueda ? 1 + (f % 3) : 5, rueda ? f * 20 : -8)}
          {dado(620 + (rueda ? Math.cos(f) * 30 : 0), 950 - (rueda ? Math.abs(Math.cos(f / 3)) * 80 : 0), rueda ? 1 + ((f + 1) % 3) : 5, rueda ? -f * 18 : 10)}
          {f > 26 && <Impacto x={550} y={945} t={(f - 26) / 14} r={160} c="#ffd23f" />}
        </Sala>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [53, P2, 'zoom'], [94, P3, 'destello'], [124, P4, 'barrido'], [195, P6, 'fundido'], [278, P7, 'zoom'],
  [327, N7, 'iris'], [418, N8, 'barrido'], [514, P9, 'destello'], [569, P10, 'barrido'], [605, P11, 'zoom'], [698, N12, 'empuje'],
  [771, N13, 'barrido'], [804, N14, 'zoom'], [875, N15, 'empuje'], [900, N16, 'destello'], [939, P14, 'barrido'], [1018, N18, 'iris'],
  [1091, P16, 'zoom'], [1152, P17, 'empuje'], [1247, N21, 'barrido'], [1300, P20, 'destello'], [1360, N23, 'zoom'], [1427, N24, 'destello'],
];
const CLAVES = ['amigas.', 'mito,', 'mil', 'olor.', 'nada.', 'Oxford', 'separaron.', 'cerebro', 'hormonas,', 'telepatía.', 'catorce.', 'siete.', 'WhatsApp:', 'casualidad.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
