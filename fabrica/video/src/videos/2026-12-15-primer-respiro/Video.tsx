/**
 * El primer respiro de tu bebé (2026-12-15, guion del usuario; estilo predeterminado v6 + láminas) — 60,6 s + remate
 * Receta «ilustrativa»: 26 planos, cada trozo de frase ilustrado: Caro embarazada → zoom al útero; pulmones llenos de líquido;
 * cordón con oxígeno; ensayo de respiración desde la semana 10 (ecografía); parto; alvéolos donde el aire empuja el líquido
 * hacia la sangre; primer llanto que frena el aire (garganta medio cerrada) y mantiene los pulmones inflados; el foramen oval
 * («puertecita») que se cierra; 1 de cada 4 adultos lo tiene abierto. Protagonista: Caro (con la Dra. Lupe y Sofi).
 * Fuentes: PMC4818244 (la primera respiración, la más difícil), Mayo Clinic (foramen oval permeable ~25 %), fisiología neonatal.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Consultorio, Sala, Sillon } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { CalendarioPared } from '../../lib/Lugares';
import { Ojitos, Boquita, Pulmones } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache } from '../../lib/Cancer';
import { Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1873;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora, SOFI = REPARTO.pareja;
const CARO: Rasgos = {
  nombre: 'Caro', piel: '#e2a77c', pielS: '#c4885e', cachete: '#ec7c7c', peinado: 'chongo', pelo: '#4a2a1c', peloBrillo: '#6e4430',
  pestañas: true, labios: '#c0566a', ropa: 'sudadera', color: '#4fb3c4', colorS: '#368f9e', manga: 'larga', iris: '#4a2c18', extras: ['aros'],
};
const CARO_BATA: Rasgos = { ...CARO, ropa: 'albornoz', color: '#f7b8d2', colorS: '#e091b3', color2: '#fde3ee' };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const panzaI: Br = { e: [-220, 220], m: [-90, 330], mano: 'abierta' };
const panzaD: Br = { e: [220, 220], m: [90, 330], mano: 'abierta' };
const cargaI: Br = { e: [-200, 160], m: [-60, 200], mano: 'abierta' };
const cargaD: Br = { e: [200, 160], m: [60, 200], mano: 'abierta' };
const PANZA = 1;

/** Silueta simple de bebé */
const Feto: React.FC<{ x: number; y: number; s?: number; r?: number; brazo?: number }> = ({ x, y, s = 1, r = 0, brazo = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-10,-70 C40,-80 70,-30 60,20 C55,60 20,80 -20,70 C-50,60 -60,30 -40,10 C-60,-10 -50,-60 -10,-70 Z" fill="#f4c8b0" stroke={INK} strokeWidth={5} />
    <circle cx={-14} cy={-36} r={34} fill="#f4c8b0" stroke={INK} strokeWidth={5} />
    <path d="M-24,-36 q6,6 12,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d={`M20,-10 Q${50 + brazo * 10},${-30 - brazo * 40} ${60 + brazo * 10},${-50 - brazo * 50}`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d={`M20,-10 Q${50 + brazo * 10},${-30 - brazo * 40} ${60 + brazo * 10},${-50 - brazo * 50}`} fill="none" stroke="#f4c8b0" strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={-26} cy={-50} rx={8} ry={4} fill="#fff" opacity={0.6} />
  </g>
);

/** Útero en corte: pared, cavidad, bebé con cordón, placenta con vellosidades y vasos de mamá; mol = flujo de GDF15 0..1 */

const Utero: React.FC<{ x: number; y: number; s?: number; brazo?: number; resalta?: number; o2?: number; respira?: number }> = ({ x, y, s = 1, brazo = 0, resalta = 0, o2 = 0, respira = 0 }) => {
  const f = useCurrentFrame();
  const forma = 'M0,-360 C230,-380 350,-260 340,-60 C330,120 220,300 90,380 L-90,380 C-220,300 -330,120 -340,-60 C-350,-260 -230,-380 0,-360 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={forma} fill="#000" opacity={0.3} transform="translate(14,20)" />
      <path d={forma} fill="#e88aa0" stroke={INK} strokeWidth={8} />
      <path d={forma} fill="#fde0e8" stroke="#c86a84" strokeWidth={5} transform="scale(0.8)" />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-200 + rnd(i) * 380} cy={-200 + rnd(i + 5) * 420 - ((f * 1.2 + i * 40) % 80)} r={6 + rnd(i + 2) * 8} fill="#fff" opacity={0.5} />)}
      {/* vasos de mamá en la pared */}
      {[[-40, -300, 120, -380], [60, -260, 300, -330], [140, -170, 380, -200]].map(([x1, y1, x2, y2], i) => (
        <g key={i}><path d={`M${x1},${y1} Q${(x1 + x2) / 2},${y1 - 50} ${x2},${y2}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${x1},${y1} Q${(x1 + x2) / 2},${y1 - 50} ${x2},${y2}`} fill="none" stroke="#c8303e" strokeWidth={14} strokeLinecap="round" /></g>
      ))}
      {/* placenta con vellosidades */}
      <g transform="translate(90,-215) rotate(18)">
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-110 + i * 27},-30 q${8},-40 ${-4},-70`} fill="none" stroke="#9a2a3a" strokeWidth={14} strokeLinecap="round" />)}
        <ellipse rx={140} ry={62} fill="#c8404a" stroke={INK} strokeWidth={6} />
        <ellipse cx={-10} cy={-8} rx={110} ry={42} fill="#d85a62" />
        {resalta > 0 && <ellipse rx={170} ry={90} fill="none" stroke="#ffd23f" strokeWidth={10} strokeDasharray="20 14" opacity={resalta} />}
      </g>
      {/* cordón */}
      <path d={`M40,20 C120,0 60,-120 120,-170`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d={`M40,20 C120,0 60,-120 120,-170`} fill="none" stroke="#e8b0c8" strokeWidth={16} strokeLinecap="round" />
      <path d={`M40,20 C120,0 60,-120 120,-170`} fill="none" stroke="#c87aa0" strokeWidth={5} strokeDasharray="10 12" />
      <Feto x={-20} y={110} s={1.9} r={-10} brazo={brazo} />
      {o2 > 0 && Array.from({ length: 6 }).map((_, i) => { const q = ((f / 40 + i / 6) % 1), u = 1 - q;
        const bx = u ** 3 * 120 + 3 * u * u * q * 60 + 3 * u * q * q * 120 + q ** 3 * 40, by = u ** 3 * -170 + 3 * u * u * q * -120 + 3 * u * q * q * 0 + q ** 3 * 20;
        return <g key={i} opacity={o2}><circle cx={bx} cy={by} r={13} fill="#ff5a5a" stroke={INK} strokeWidth={3} /><circle cx={bx - 4} cy={by - 4} r={4} fill="#fff" /></g>; })}
      {respira > 0 && [0, 1].map((k) => { const ph = ((f / 25 + k / 2) % 1); return <ellipse key={k} cx={30} cy={110} rx={50 + ph * 70} ry={40 + ph * 50} fill="none" stroke="#5ad0ff" strokeWidth={6} opacity={respira * (1 - ph)} />; })}
    </g>
  );
};

const RecienNacido: React.FC<{ x: number; y: number; s?: number; llora?: number; duerme?: boolean; r?: number; c?: string }> = ({ x, y, s = 1, llora = 0, duerme = false, r = 0, c = '#f7c6d9' }) => {
  const f = useCurrentFrame();
  const mece = Math.sin(f / 10) * 4;
  return (
    <g transform={`translate(${x},${y}) rotate(${r + mece}) scale(${s})`}>
      {llora > 0 && [0, 1, 2].map((k) => {
        const p = ((f * 2 + k * 20) % 60) / 60;
        return <path key={k} d={`M${-150 - p * 60},${-60 - k * 30} q-20,30 0,60 M${150 + p * 60},${-60 - k * 30} q20,30 0,60`} fill="none" stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" opacity={(1 - p) * llora} />;
      })}
      {/* cobijita */}
      <path d="M-120,10 Q-130,-80 -60,-110 L60,-110 Q130,-80 120,10 Q110,110 0,130 Q-110,110 -120,10 Z" fill={c} {...P} />
      <path d="M-110,0 Q0,60 110,0" fill="none" stroke={mix(c, '#000', 0.2)} strokeWidth={8} strokeLinecap="round" />
      {[[-60, 60], [30, 80], [70, 30]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill="#fff" opacity={0.7} />)}
      {/* cara */}
      <circle cx={0} cy={-80} r={78} fill="#f3c19c" {...P} />
      <path d="M-14,-158 q14,-22 26,-4" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={-44} cy={-60} r={14} fill="#f0857f" opacity={0.7} />
      <circle cx={44} cy={-60} r={14} fill="#f0857f" opacity={0.7} />
      {duerme || llora > 0.5
        ? <g>{[-1, 1].map((sg) => <path key={sg} d={`M${sg * 28 - 14},-90 Q${sg * 28},${llora > 0.5 ? -100 : -80} ${sg * 28 + 14},-90`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}</g>
        : <Ojitos y={-90} sep={28} r={14} tipo="normal" piel="#f3c19c" />}
      {llora > 0.5
        ? <ellipse cx={0} cy={-46} rx={20 + Math.sin(f) * 3} ry={16} fill="#7a2030" stroke={INK} strokeWidth={5} />
        : <path d="M-12,-48 Q0,-38 12,-48" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};


// ======================= utilería científica =======================
/** Racimo de alvéolos (corte): liq 0..1 = lleno de líquido; aire 0..1 = burbujas de aire */
const Alveolos: React.FC<{ x: number; y: number; s?: number; liq?: number; aire?: number; flujo?: number; caras?: boolean }> = ({ x, y, s = 1, liq = 1, aire = 0, flujo = 0, caras = true }) => {
  const f = useCurrentFrame();
  const C: [number, number, number][] = [[0, -150, 110], [-150, -40, 105], [150, -40, 105], [-80, 110, 100], [90, 110, 100], [0, 10, 70]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* bronquiolo */}
      <path d="M0,-260 L0,-520" stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d="M0,-260 L0,-520" stroke="#f2a8b0" strokeWidth={56} strokeLinecap="round" />
      {/* capilares alrededor */}
      {C.map(([cx, cy, r], i) => <circle key={'c' + i} cx={cx} cy={cy} r={r + 22} fill="none" stroke="#c8303e" strokeWidth={14} strokeDasharray="30 14" strokeDashoffset={-f * 2} />)}
      {C.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#f8c8cc" {...P} />)}
      {C.map(([cx, cy, r], i) => (
        <g key={'l' + i}>
          <clipPath id={`alv${i}`}><circle cx={cx} cy={cy} r={r - 6} /></clipPath>
          <g clipPath={`url(#alv${i})`}>
            <rect x={cx - r} y={cy - r + (1 - liq) * 2 * r} width={2 * r} height={2 * r} fill="#7ec8f0" opacity={0.8} />
            <path d={`M${cx - r},${cy - r + (1 - liq) * 2 * r} q${r / 2},${-10 + 6 * Math.sin(f / 5 + i)} ${r},0 q${r / 2},${10} ${r},0`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.7} />
            {aire > 0 && <circle cx={cx} cy={cy - r * 0.2} r={r * 0.8 * aire} fill="#ffffff" opacity={0.85} stroke="#9ad8ff" strokeWidth={4} />}
          </g>
        </g>
      ))}
      {/* líquido que cruza la pared hacia la sangre */}
      {flujo > 0 && C.map(([cx, cy, r], i) => [0, 1].map((k) => { const ph = ((f / 25 + k / 2 + i * 0.17) % 1); const a = i * 1.3 + k; return <circle key={i + '-' + k} cx={cx + Math.cos(a) * (r - 10 + ph * 40)} cy={cy + Math.sin(a) * (r - 10 + ph * 40)} r={8} fill="#5ab0ff" stroke={INK} strokeWidth={2} opacity={flujo * (1 - ph)} />; }))}
      {caras && C.slice(0, 5).map(([cx, cy], i) => <g key={'k' + i}><Ojitos x={cx} y={cy - 10} sep={18} r={10} tipo={aire > 0.5 ? 'feliz' : liq > 0.5 ? 'sueño' : 'normal'} piel="#f8c8cc" /><Boquita x={cx} y={cy + 16} tipo={aire > 0.5 ? 'grande' : 'plana'} w={9} /></g>)}
    </g>
  );
};

/** Garganta de perfil: tubo de la tráquea con dos compuertas (cuerdas vocales); abre 0..1; las flechas de aire se frenan al cerrarse */
const Glotis: React.FC<{ x: number; y: number; s?: number; abre: number; aire?: number }> = ({ x, y, s = 1, abre, aire = 1 }) => {
  const f = useCurrentFrame();
  const ang = 70 * (1 - abre);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-110} y={-420} width={220} height={840} rx={40} fill="#e8909a" {...P} />
      <rect x={-80} y={-420} width={160} height={840} fill="#5a1e2a" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-110} y={-380 + i * 100} width={220} height={26} rx={10} fill="#f4d0c8" stroke={INK} strokeWidth={3} opacity={0.9} />)}
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 80},0) rotate(${sd * -ang})`}><rect x={sd > 0 ? -90 : 0} y={-16} width={90} height={32} rx={14} fill="#f4e0d0" {...P} strokeWidth={4} /></g>)}
      {Array.from({ length: 4 }).map((_, k) => { const ph = ((f / (12 + (1 - abre) * 30) + k / 4) % 1); return <path key={k} d={`M0,${-360 + ph * 720} l-22,-28 M0,${-360 + ph * 720} l22,-28`} stroke="#9ad8ff" strokeWidth={10} strokeLinecap="round" opacity={aire * Math.sin(ph * Math.PI)} />; })}
      <Globos x={0} y={640} s={0.6} infla={1} />
    </g>
  );
};

/** Pulmones como globos: infla 0..1 */
const Globos: React.FC<{ x: number; y: number; s?: number; infla: number; cara?: 'feliz' | 'susto' }> = ({ x, y, s = 1, infla, cara = 'feliz' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-260 L0,-120 M0,-120 L-80,-40 M0,-120 L80,-40" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M0,-260 L0,-120 M0,-120 L-80,-40 M0,-120 L80,-40" stroke="#f2a8b0" strokeWidth={12} strokeLinecap="round" />
    {[-1, 1].map((sd) => <g key={sd}>
      <ellipse cx={sd * 150} cy={60} rx={60 + 70 * infla} ry={90 + 90 * infla} fill="#ff9ab0" {...P} />
      <ellipse cx={sd * 150 - 30} cy={0} rx={18 * (0.5 + infla)} ry={36 * (0.5 + infla)} fill="#fff" opacity={0.6} />
      <Ojitos x={sd * 150} y={50} sep={20} r={12} tipo={cara === 'feliz' ? 'feliz' : 'susto'} piel="#ff9ab0" />
    </g>)}
  </g>
);

/** Corazón en corte con la «puertecita» (foramen oval) entre las aurículas: abre 0..1 */
const CorazonPuerta: React.FC<{ x: number; y: number; s?: number; abre: number; flujo?: number }> = ({ x, y, s = 1, abre, flujo = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,-170 C70,-300 300,-250 280,-40 C260,140 80,250 0,330 C-80,250 -260,140 -280,-40 C-300,-250 -70,-300 0,-170 Z" fill="#d84050" {...P} />
      <path d="M-230,-60 C-230,-200 -60,-210 -30,-90 L-30,40 L-200,40 Z" fill="#7a3a9a" {...P} strokeWidth={4} />
      <path d="M230,-60 C230,-200 60,-210 30,-90 L30,40 L200,40 Z" fill="#c8404a" {...P} strokeWidth={4} />
      <path d="M-200,70 L-30,70 L-30,240 Q-120,180 -200,70 Z" fill="#7a3a9a" {...P} strokeWidth={4} />
      <path d="M200,70 L30,70 L30,240 Q120,180 200,70 Z" fill="#c8404a" {...P} strokeWidth={4} />
      {/* tabique con la puerta */}
      <rect x={-30} y={-110} width={60} height={350} fill="#f2c0c0" {...P} strokeWidth={4} />
      <g transform={`translate(-30,-60) rotate(${abre * -50})`}><rect x={0} y={0} width={60} height={70} rx={6} fill="#a86a3a" {...P} strokeWidth={4} /><circle cx={46} cy={36} r={6} fill="#ffd23f" /></g>
      {flujo > 0 && [0, 1, 2].map((k) => { const ph = ((f / 25 + k / 3) % 1); return <circle key={k} cx={-150 + ph * 300} cy={-30 + Math.sin(ph * Math.PI) * -20} r={14} fill="#5a2a8a" stroke="#fff" strokeWidth={3} opacity={flujo} />; })}
    </g>
  );
};

/** Pantalla de ecografía con feto que «respira» */
const Ecografia: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const r = 1 + 0.08 * Math.sin(f / 4);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-220} width={600} height={440} rx={24} fill="#2a2a38" {...P} />
      <path d="M0,-190 L-250,190 L250,190 Z" fill="#101014" />
      <g opacity={0.9}>
        <ellipse cx={0} cy={60} rx={170} ry={110} fill="none" stroke="#c8c8c8" strokeWidth={6} opacity={0.5} />
        <circle cx={-70} cy={20} r={50} fill="#d8d8d8" opacity={0.7} />
        <ellipse cx={30} cy={60} rx={70 * r} ry={50 * r} fill="#d8d8d8" opacity={0.7} />
        <ellipse cx={30} cy={60} rx={90} ry={70} fill="none" stroke="#5ad0ff" strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(f / 4)} />
      </g>
      {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={-200 + rnd(i) * 400} cy={-100 + rnd(i + 4) * 280} r={2} fill="#fff" opacity={0.4} />)}
    </g>
  );
};

/** Pesa caricatura */
const Pesa: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-10} width={240} height={20} rx={8} fill="#8a8aa0" {...P} strokeWidth={4} />
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 110 - 20} y={-50} width={40} height={100} rx={10} fill="#3a3a4a" {...P} strokeWidth={4} />)}
  </g>
);

/** Celular con mensaje y corazón */
const Cel: React.FC<{ x: number; y: number; s?: number; env?: number }> = ({ x, y, s = 1, env = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={-160} width={180} height={320} rx={26} fill="#2a2a38" {...P} />
    <rect x={-74} y={-136} width={148} height={270} rx={14} fill="#fff0f4" />
    <rect x={-60} y={-110} width={110} height={44} rx={14} fill="#d8e8ff" />
    <rect x={-50} y={-50} width={110} height={44} rx={14} fill="#ff9ab0" opacity={env} />
    <path d="M10,40 c-20,-30 -60,-10 -40,20 l40,40 l40,-40 c20,-30 -20,-50 -40,-20 Z" fill="#ff5a7a" stroke={INK} strokeWidth={4} opacity={env} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Tu bebé lleva nueve meses sin respirar,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 50, 72], [1060, 1180, 1400])} s={ip(f, [0, 50, 72], [1.05, 1.3, 2.2])}>
        <Sala>
          <Sillon x={540} y={1250} w={860} />
          <Persona r={CARO} x={540} y={1150} s={0.85} panza={PANZA} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.6] }} brazoI={panzaI} brazoD={panzaD} />
        </Sala>
      </Cam>
      <Cifra x={540} y={1640} texto="9 meses" s={0.55 * pop(f, 6)} o={1 - ip(f, [50, 60], [0, 1])} />
    </Stage>
  );
};

const P2: React.FC = () => { // y al nacer
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f < 10 ? 10 : 0);
  return (
    <Info c={['#f7b8d2', '#5a1a3a']} tarjeta={false} cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 20], [1.6, 1.0])}>
      <Utero x={540} y={1100} s={1.1} />
      <Impacto x={540} y={1100} t={f / 14} r={320} c="#fff" />
    </Info>
  );
};

const P3: React.FC = () => { // tiene que aprender en segundos.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a5a', '#4a1808']} tarjeta={false}>
      <Reloj x={540} y={1050} r={260 * pop(f, 0)} hora={f / 6} cara={false} />
      <rect x={510} y={740} width={60} height={60} rx={10} fill="#c0553f" {...P} />
      <Cifra x={540} y={1530} texto="0:30" s={0.7 * pop(f, 8)} />
    </Info>
  );
};

const P4: React.FC = () => { // Dentro de ti, sus pulmones
  const f = useCurrentFrame();
  return (
    <Info c={['#f7b8d2', '#5a1a3a']} tarjeta={false} cx={ip(f, [0, 43], [540, 520])} cy={ip(f, [0, 43], [1080, 1220])} s={ip(f, [0, 43], [1.0, 1.7])}>
      <Utero x={540} y={1100} s={1.1} />
      <g transform="translate(520,1225) scale(0.35)" opacity={pop(f, 12)}><Pulmones periodo={99} ojos="sueño" boca="plana" /></g>
      <Callout s={1.0} x={520} y={1225} tx={680} ty={1400} t="Pulmones" o={pop(f, 16)} />
    </Info>
  );
};

const P5: React.FC = () => { // no tienen ni una burbuja de aire:
  const f = useCurrentFrame();
  return (
    <Info c={['#3a7ac8', '#0a1a3a']} tarjeta={false}>
      <Alveolos x={540} y={1150} s={1.2} liq={1} />
      <g transform={`translate(830,720) scale(${pop(f, 10)})`}><circle r={60} fill="#e8f6ff" stroke="#9ad8ff" strokeWidth={6} opacity={0.9} /><circle cx={-20} cy={-20} r={14} fill="#fff" /></g>
      {f > 30 && <Tache x={830} y={720} s={pop(f, 30)} />}
    </Info>
  );
};

const P6: React.FC = () => { // están llenos de un líquido que fabrican ellos mismos,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a7ac8', '#0a1a3a']} tarjeta={false} s={ip(f, [0, 91], [1.0, 1.08])}>
      <Alveolos x={540} y={1150} s={1.2} liq={ip(f, [0, 50], [0.3, 1])} />
      {Array.from({ length: 6 }).map((_, i) => { const ph = ((f / 20 + i / 6) % 1); return <path key={i} transform={`translate(${380 + i * 60},${760 + ph * 200})`} d="M0,-20 C12,-4 16,4 14,12 A14,14 0 0 1 -14,12 C-16,4 -12,-4 0,-20 Z" fill="#7ec8f0" stroke={INK} strokeWidth={3} opacity={1 - ph} />; })}
      <Callout s={1.4} x={540} y={1200} tx={700} ty={1640} t="Líquido" o={pop(f, 14)} />
    </Info>
  );
};

const P7: React.FC = () => { // y el oxígeno se lo das tú por el cordón.
  const f = useCurrentFrame();
  return (
    <Info c={['#f7b8d2', '#5a1a3a']} tarjeta={false} s={ip(f, [0, 89], [1.15, 1.3])} cy={1020}>
      <Utero x={540} y={1100} s={1.1} o2={1} resalta={1} />
      <Callout s={1.1} x={540 + 1.1 * 90} y={1100 - 1.1 * 90} tx={760} ty={820} t="Cordón" o={pop(f, 10)} />
      <Callout s={1.1} x={540 + 1.1 * 90} y={1100 - 1.1 * 215} tx={420} ty={760} t="Placenta" o={pop(f, 20)} />
    </Info>
  );
};

const P8: React.FC = () => { // Pero no llega sin práctica:
  const f = useCurrentFrame();
  const sube = Math.abs(Math.sin(f / 5));
  return (
    <Info c={['#4ab070', '#0a2a18']} tarjeta={false}>
      <g transform="translate(540,1120) scale(2.6)"><Feto x={0} y={0} s={1} r={-10} brazo={sube} /></g>
      <path d="M440,930 Q540,880 640,930" fill="none" stroke="#ff5aa0" strokeWidth={22} strokeLinecap="round" />
      <Pesa x={700} y={880 - sube * 60} s={0.7} r={-20} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${330 + k * 20},${1000 - k * 30} l-30,-10`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
    </Info>
  );
};

const P9: React.FC = () => { // desde la semana diez
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} tarjeta={false}>
      <CalendarioPared x={540} y={1100} s={1.4 * pop(f, 0)} hojas={1} />
      <Cifra x={540} y={720} texto="semana 10" s={0.6 * pop(f, 4)} />
    </Info>
  );
};

const P10: React.FC = () => { // mueve el pecho como si respirara,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 70], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Ecografia x={560} y={800} s={1.0} />
          <Persona r={LUPE} x={260} y={1340} s={0.7} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.6] }} brazoI={abajoI} brazoD={{ e: [220, -20], m: [300, -140], mano: 'señala' }} />
          <Persona r={CARO_BATA} x={820} y={1360} s={0.68} panza={PANZA} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.6, -0.6] }} brazoI={panzaI} brazoD={panzaD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // entrenando en silencio.
  const f = useCurrentFrame();
  const sube = Math.abs(Math.sin(f / 6));
  return (
    <Info c={['#f7b8d2', '#5a1a3a']} tarjeta={false}>
      <Utero x={540} y={1100} s={1.1} brazo={sube} respira={1} />
      <g transform={`translate(860,700) scale(${pop(f, 4)})`}><circle r={70} fill="#fffaf0" {...P} /><path d="M-30,-20 l20,0 l30,-30 l0,100 l-30,-30 l-20,0 Z" fill="#8a8aa0" stroke={INK} strokeWidth={4} /><path d="M-50,-50 L50,50" stroke="#ff3a4a" strokeWidth={12} strokeLinecap="round" /></g>
    </Info>
  );
};

const P12: React.FC = () => { // Y llega el día.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 42], [1.25, 1.1])}>
        <Consultorio piso={1640}>
          <Persona r={CARO_BATA} x={420} y={1300} s={0.78} panza={PANZA} cabeza={{ boca: 'abierta', cejas: 'preocupado', sudor: 1 }} brazoI={panzaI} brazoD={{ e: [230, 60], m: [300, -80], mano: 'puño' }} />
          <Persona r={LUPE} x={820} y={1300} s={0.76} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -40], mano: 'abierta' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <Impacto x={540} y={900} t={f / 14} r={260} c="#ffd23f" />
    </Stage>
  );
};

const P13: React.FC = () => { // Lo normal es que respire antes de treinta segundos,
  const f = useCurrentFrame();
  const seg = Math.min(30, Math.round(lin(f, [0, 80], [0, 30])));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.15}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={540} y={1300} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, -0.6] }} brazoI={{ e: [-200, 0], m: [-100, -160], mano: 'abierta' }} brazoD={{ e: [200, 0], m: [100, -160], mano: 'abierta' }} />
          <RecienNacido x={540} y={1300 - 0.8 * 220} s={0.6} llora={f > 70 ? 1 : 0} />
        </Consultorio>
      </Cam>
      <Cifra x={540} y={640} texto={`${seg} s`} s={0.6} />
    </Stage>
  );
};

const P14: React.FC = () => { // y es la respiración más difícil de su vida,
  const f = useCurrentFrame();
  const esfuerzo = Math.abs(Math.sin(f / 6));
  return (
    <Info c={['#e07a5a', '#3a1208']} tarjeta={false}>
      <RecienNacido x={540} y={1250} s={1.2} llora={0} />
      <Pesa x={540} y={1000 - esfuerzo * 40} s={1.6} />
      {[0, 1].map((k) => <path key={k} transform={`translate(${380 + k * 320},1060)`} d="M0,-20 C12,-4 16,4 14,12 A14,14 0 0 1 -14,12 C-16,4 -12,-4 0,-20 Z" fill="#7ec8ff" stroke={INK} strokeWidth={3} opacity={esfuerzo} />)}
      <Etiq x={540} y={760} t="La más difícil" s={1.6} c="#ffd23f" o={pop(f, 10)} />
    </Info>
  );
};

const P15: React.FC = () => { // porque el aire tiene que apartar todo ese líquido
  const f = useCurrentFrame();
  return (
    <Info c={['#3a7ac8', '#0a1a3a']} tarjeta={false}>
      <Alveolos x={540} y={1150} s={1.2} liq={ip(f, [6, 70], [1, 0.35])} aire={ip(f, [6, 70], [0, 0.8])} />
      {Array.from({ length: 4 }).map((_, k) => { const ph = ((f / 15 + k / 4) % 1); return <path key={k} d={`M540,${520 + ph * 160} l-24,-30 M540,${520 + ph * 160} l24,-30`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - ph} />; })}
      <Callout s={1.4} x={540} y={1150} tx={720} ty={1620} t="Aire" o={pop(f, 14)} />
    </Info>
  );
};

const P16: React.FC = () => { // y empujarlo a través de las paredes del pulmón hasta su sangre.
  const f = useCurrentFrame();
  return (
    <Info c={['#3a7ac8', '#0a1a3a']} tarjeta={false} s={ip(f, [0, 124], [1.0, 1.15])}>
      <Alveolos x={540} y={1150} s={1.2} liq={0.3} aire={0.85} flujo={1} />
      <Callout s={1.4} x={540 + 1.2 * 230} y={1150 - 1.2 * 40} tx={760} ty={1620} t="A la sangre" o={pop(f, 20)} />
    </Info>
  );
};

const P17: React.FC = () => { // ¿Y ese primer llanto que tanto esperas?
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 71], [1.1, 1.2])}>
        <Consultorio piso={1640}>
          <Persona r={CARO_BATA} x={540} y={1300} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0.6] }} brazoI={cargaI} brazoD={cargaD} />
          <RecienNacido x={540} y={1300 + 0.8 * 170} s={0.55} llora={1} />
          <Corazones x={540} y={880} n={5} o={pop(f, 10)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // No es solo el susto:
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a5a', '#4a1808']} tarjeta={false}>
      <RecienNacido x={540} y={1150} s={1.5} llora={1} />
      {f > 12 && <Tache x={820} y={720} s={pop(f, 12)} />}
    </Info>
  );
};

const P19: React.FC = () => { // al llorar, cierra un poco la garganta y frena el aire,
  const f = useCurrentFrame();
  return (
    <Info c={['#c86a7a', '#3a0a18']} tarjeta={false}>
      <Glotis x={540} y={900} s={0.85} abre={ip(f, [10, 50], [1, 0.25])} />
      <Callout s={1.4} x={600} y={900} tx={720} ty={760} t="Garganta" o={pop(f, 24)} />
    </Info>
  );
};

const P20: React.FC = () => { // así no se le escapa y no se le desinflan los pulmones.
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']}>
      <g opacity={0.9}><Globos x={300} y={1080} s={0.7} infla={ip(f, [10, 60], [1, 0.2])} cara="susto" /></g>
      <Globos x={780} y={1080} s={0.7} infla={1} cara="feliz" />
      {f > 50 && <Tache x={300} y={1450} s={pop(f, 50)} />}
      {f > 56 && <Palomita x={780} y={1450} s={pop(f, 56)} />}
      <Etiq x={300} y={760} t="Sin llanto" s={1} o={pop(f, 4)} />
      <Etiq x={780} y={760} t="Con llanto" s={1} o={pop(f, 8)} />
    </Info>
  );
};

const P21: React.FC = () => { // Y a la vez, en su corazón
  const f = useCurrentFrame();
  return (
    <Info c={['#d84050', '#3a0410']} tarjeta={false} s={ip(f, [0, 53], [1.3, 1.0])}>
      <CorazonPuerta x={540} y={1100} s={1.3} abre={1} flujo={1} />
    </Info>
  );
};

const P22: React.FC = () => { // se cierra una puertecita
  const f = useCurrentFrame();
  return (
    <Info c={['#d84050', '#3a0410']} tarjeta={false} s={ip(f, [0, 37], [1.0, 1.4])} cy={ip(f, [0, 37], [1080, 1000])}>
      <CorazonPuerta x={540} y={1100} s={1.3} abre={ip(f, [10, 28], [1, 0])} />
      {f > 28 && <Impacto x={540} y={1000} t={(f - 28) / 12} r={140} c="#fff" />}
      <Callout s={1.1} x={540} y={1000} tx={700} ty={760} t="Foramen oval" o={pop(f, 6)} />
    </Info>
  );
};

const P23: React.FC = () => { // por donde la sangre se saltaba los pulmones.
  const f = useCurrentFrame();
  return (
    <Info c={['#d84050', '#3a0410']}>
      <CorazonPuerta x={360} y={1100} s={0.8} abre={1} flujo={1} />
      <g transform="translate(800,1060) scale(0.45)"><Pulmones periodo={99} ojos="sueño" boca="plana" /></g>
      <path d="M470,1040 Q640,880 760,960" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="16 12" opacity={pop(f, 10)} />
      {f > 30 && <Tache x={630} y={930} s={0.8 * pop(f, 30)} />}
      <Etiq x={360} y={1460} t="Antes de nacer" s={1} o={pop(f, 4)} />
    </Info>
  );
};

const P24: React.FC = () => { // Aunque uno de cada cuatro adultos la sigue teniendo abierta,
  const f = useCurrentFrame();
  const gente = [REPARTO.oficinista, REPARTO.deportista, REPARTO.abuelo, REPARTO.pareja];
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={1.0}>
        <Sala>
          {gente.map((r, i) => <Persona key={i} r={r} x={170 + i * 250} y={1230} s={0.6 * pop(f, i * 5)} cabeza={{ boca: i === 2 ? 'grande' : 'sonrisa', cejas: 'arriba' }} brazoI={abajoI} brazoD={abajoD} />)}
          <g transform={`translate(670,1300) scale(${0.25 * pop(f, 40)})`}><CorazonPuerta x={0} y={0} abre={1} /></g>
          <circle cx={670} cy={1300} r={110} fill="none" stroke="#ffd23f" strokeWidth={8} opacity={pop(f, 40)} />
        </Sala>
      </Cam>
      <Cifra x={540} y={680} texto="1 de 4" s={0.7 * pop(f, 20)} />
    </Stage>
  );
};

const P25: React.FC = () => { // igual tú, y ni lo notas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 65], [1060, 1000])} s={ip(f, [0, 65], [1.15, 1.3])}>
        <Sala>
          <Persona r={CARO} x={540} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.5] }} brazoI={abajoI} brazoD={{ e: [180, 120], m: [40, 80], mano: 'señala', rot: 180 }} />
          <g transform={`translate(540,1340) scale(${0.18 * pop(f, 10)})`}><CorazonPuerta x={0} y={0} abre={0.6} /></g>
        </Sala>
      </Cam>
      {f > 36 && <Palomita x={820} y={760} s={pop(f, 36)} />}
    </Stage>
  );
};

const P26: React.FC = () => { // Mándaselo a esa amiga que sale de cuentas.
  const f = useCurrentFrame();
  const env = ip(f, [16, 40], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 113], [1060, 1020])} s={ip(f, [0, 113], [1.05, 1.15])}>
        <Sala>
          <Persona r={CARO} x={330} y={1250} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojoGuino: f > 60 }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [190, -90], mano: 'puño' }} />
          <Cel x={330 + 0.78 * 190} y={1250 - 0.78 * 90 - 120} s={0.6} env={env} />
          <Persona r={SOFI} x={790} y={1250} s={0.78} panza={PANZA} cabeza={{ boca: env > 0.9 ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={panzaI} brazoD={panzaD} />
          {env > 0.9 && <Corazones x={790} y={880} n={5} o={pop(f, 40)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [72, P2, 'zoom'], [93, P3, 'barrido'], [169, P4, 'zoom'], [212, P5, 'zoom'], [283, P6, 'empuje'], [374, P7, 'barrido'],
  [463, P8, 'destello'], [523, P9, 'barrido'], [550, P10, 'iris'], [620, P11, 'zoom'], [683, P12, 'destello'], [725, P13, 'barrido'],
  [819, P14, 'empuje'], [905, P15, 'zoom'], [980, P16, 'empuje'], [1104, P17, 'destello'], [1175, P18, 'barrido'], [1220, P19, 'zoom'],
  [1324, P20, 'empuje'], [1419, P21, 'zoom'], [1472, P22, 'iris'], [1509, P23, 'barrido'], [1575, P24, 'destello'], [1695, P25, 'empuje'], [1760, P26, 'barrido'],
];
const CLAVES = ['respirar,', 'segundos.', 'burbuja', 'líquido', 'cordón.', 'práctica:', 'diez', 'silencio.', 'día.', 'treinta', 'difícil', 'apartar', 'sangre.', 'llanto', 'garganta', 'desinflan', 'puertecita', 'cuatro', 'notas.', 'amiga'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
