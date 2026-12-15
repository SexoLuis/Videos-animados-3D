/**
 * ¿Por qué te sangra la nariz en invierno? (2026-12-15, tarea diaria: pregunta de la gente) — 46,8 s + remate
 * Receta «ilustrativa»: 29 planos de 1-3 s, cada trozo de frase ilustrado. Gancho: Tito en la calle nevada → zoom a la
 * nariz → red de vasitos (plexo de Kiesselbach) con Impacto. Infografías a color: corte de la nariz, mucosa que se
 * agrieta, higrómetro, pasos 1-2-3 (siéntate / adelante ✔ / atrás ✘ / aprieta), reloj 10 y 20 min, humidificador,
 * suero salino, urgencias y remate (cabeza atrás = sangre al estómago).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Tito (con Doña Rosa y la Dra. Lupe). Nada gráfico: gotitas caricatura.
 * Fuentes: Harvard Health, UCLA Health, Mayo Clinic, AMBOSS.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, CabezaPersona } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { NocheNevada, CalleNavidad, Sala, Sillon, Consultorio, CasaNevada } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Hospital } from '../../lib/Mujeres';
import { Estomago } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache, Paso } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1459;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const TITO: Rasgos = { ...REPARTO.nino, ropa: 'sudadera', color: '#e8503a', colorS: '#c03a2a', color2: '#f4f1ea', manga: 'larga' };
const ROSA = REPARTO.abuela, LUPE = REPARTO.doctora;
const ROJO = '#e8303a', MUCOSA = '#f7a0a8';
type Cab = React.ComponentProps<typeof Persona>['cabeza'];
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
// la nariz de CabezaPersona queda en ~(0,40) de la cabeza; la cabeza ~200·s sobre los hombros
const NZ = (x: number, y: number, s: number): [number, number] => [x, y - 200 * s + 40 * s];

// ======================= utilería =======================
/** Gotitas rojas caricatura que caen desde (x,y) */
const Gotitas: React.FC<{ x: number; y: number; s?: number; n?: number; o?: number }> = ({ x, y, s = 1, n = 3, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f + i * 11) % 30) / 30;
        return <path key={i} transform={`translate(${x + (i - (n - 1) / 2) * 8 * s},${y + t * 90 * s}) scale(${s * (1 - t * 0.3)})`} opacity={1 - t * 0.6}
          d="M0,-18 C8,-5 13,3 13,10 A13,13 0 0 1 -13,10 C-13,3 -8,-5 0,-18 Z" fill={ROJO} stroke={INK} strokeWidth={4} />;
      })}
    </g>
  );
};

/** Red de vasitos (plexo) dentro de un círculo: arterias rojas finas que se ramifican */
const RedVasitos: React.FC<{ x: number; y: number; r: number; t?: number; roto?: number; seco?: number }> = ({ x, y, r, t = 1, roto = 0, seco = 0 }) => {
  const f = useCurrentFrame();
  const ramas: string[] = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.4;
    const x1 = x + Math.cos(a) * r * 0.95, y1 = y + Math.sin(a) * r * 0.95;
    const xm = x + Math.cos(a + 0.5) * r * 0.45, ym = y + Math.sin(a + 0.5) * r * 0.45;
    ramas.push(`M${x1},${y1} Q${xm},${ym} ${x + Math.cos(a + 1.2) * r * 0.15},${y + Math.sin(a + 1.2) * r * 0.15}`);
    ramas.push(`M${xm},${ym} q${Math.cos(a - 1) * r * 0.3},${Math.sin(a - 1) * r * 0.3} ${Math.cos(a - 0.4) * r * 0.45},${Math.sin(a - 0.4) * r * 0.45}`);
  }
  const lat = 1 + Math.sin(f / 4) * 0.04;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={MUCOSA} {...P} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.25} fill="#fff" opacity={0.25} />
      <g transform={`translate(${x},${y}) scale(${lat}) translate(${-x},${-y})`}>
        {ramas.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 4 === 3 ? '#6a5ad8' : ROJO} strokeWidth={r * 0.06} strokeLinecap="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - t)} />)}
        {ramas.map((d, i) => <path key={'b' + i} d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={r * 0.015} strokeLinecap="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - t)} />)}
      </g>
      {seco > 0 && [0, 1, 2, 3, 4].map((k) => {
        const a = k * 1.3 + 0.2;
        return <path key={k} d={`M${x + Math.cos(a) * r * 0.9},${y + Math.sin(a) * r * 0.9} l${-Math.cos(a) * r * 0.25},${-Math.sin(a) * r * 0.2} l${Math.cos(a + 1) * r * 0.12},${Math.sin(a + 1) * r * 0.15} l${-Math.cos(a) * r * 0.2},${-Math.sin(a) * r * 0.2}`}
          fill="none" stroke="#8a2a3a" strokeWidth={r * 0.035} strokeLinecap="round" strokeLinejoin="round" opacity={seco} strokeDasharray={1200} strokeDashoffset={1200 * (1 - seco)} />;
      })}
      {roto > 0 && <g>
        <circle cx={x + r * 0.2} cy={y + r * 0.1} r={r * 0.12 * (1 + roto)} fill={ROJO} {...P} strokeWidth={4} />
        <Gotitas x={x + r * 0.2} y={y + r * 0.25} s={r / 180} n={3} o={roto} />
      </g>}
    </g>
  );
};

/** Corte de nariz de perfil (mirando a la derecha): piel, fosa rosa y la zona de vasitos en la entrada */
const NarizCorte: React.FC<{ x: number; y: number; s?: number; brillo?: number; seco?: number; roto?: number }> = ({ x, y, s = 1, brillo = 0, seco = 0, roto = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* cara de perfil */}
      <path d="M-420,-520 Q-200,-560 -40,-420 Q40,-340 120,-150 Q190,0 250,80 Q280,130 230,160 Q170,190 90,170 Q60,220 0,230 L-60,600 L-420,600 Z" fill="#f5c49a" {...P} />
      <path d="M-420,-520 Q-200,-560 -40,-420 Q40,-340 120,-150 L60,-140 Q-20,-330 -200,-430 Q-320,-470 -420,-460 Z" fill="#dca27a" opacity={0.5} />
      {/* fosa nasal (interior) */}
      <path d="M-300,-300 Q-120,-330 20,-180 Q110,-60 170,90 Q120,130 60,120 Q-60,110 -200,40 Q-320,-40 -300,-300 Z" fill={MUCOSA} {...P} strokeWidth={6} />
      {/* cornetes */}
      {[[-170, -160, 120], [-150, -40, 130]].map(([cx, cy, w], i) => <path key={i} d={`M${cx - w},${cy} Q${cx},${cy - 60} ${cx + w},${cy + 10} Q${cx},${cy + 40} ${cx - w},${cy} Z`} fill="#e8808a" {...P} strokeWidth={5} />)}
      {/* aire que entra */}
      {[0, 1, 2].map((k) => {
        const u = ((f * 2 + k * 30) % 90) / 90;
        return <path key={k} d={`M${200 - u * 300},${120 - u * 120 + k * 18} q-30,-12 -60,0`} fill="none" stroke="#bfe3ff" strokeWidth={8} strokeLinecap="round" opacity={1 - u} />;
      })}
      {/* zona de vasitos en la entrada */}
      {brillo > 0 && <circle cx={90} cy={60} r={90 + Math.sin(f / 4) * 8} fill="#ffd23f" opacity={0.35 * brillo} />}
      <g>
        {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${30 + k * 16},${10 + (k % 2) * 30} q30,${20 - k * 6} ${50 - k * 4},${50 + k * 3}`} fill="none" stroke={ROJO} strokeWidth={6} strokeLinecap="round" />)}
      </g>
      {seco > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${40 + k * 30},${30 + k * 20} l14,10 l-8,12 l16,10`} fill="none" stroke="#7a1a2a" strokeWidth={5} strokeLinecap="round" opacity={seco} />)}
      {roto > 0 && <Gotitas x={170} y={150} s={1.2} n={3} o={roto} />}
      {/* ojo */}
      <ellipse cx={-120} cy={-330} rx={30} ry={36} fill="#fff" {...P} strokeWidth={5} />
      <circle cx={-108} cy={-326} r={14} fill={INK} />
    </g>
  );
};

/** Calefactor/radiador con brillo y ondas de calor */
const Calefactor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={-120} rx={260} ry={200} fill="#ff7a3c" opacity={0.25 + 0.08 * Math.sin(f / 5)} />
      <rect x={-200} y={-240} width={400} height={240} rx={24} fill="#f0f0f4" {...P} />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-180 + i * 54} y={-220} width={38} height={200} rx={16} fill={i % 2 ? '#ff9a5a' : '#ffb07a'} {...P} strokeWidth={4} />)}
      <rect x={-200} y={-10} width={40} height={30} fill="#a0a0b0" {...P} strokeWidth={4} /><rect x={160} y={-10} width={40} height={30} fill="#a0a0b0" {...P} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-150 + k * 100},${-270 - ((f * 3 + k * 20) % 60)} q20,-30 0,-60 q-20,-30 0,-60`} fill="none" stroke="#ff7a3c" strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}
    </g>
  );
};

/** Higrómetro de carátula con aguja (0-100 %) */
const Higrometro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const a = -120 + (v / 100) * 240;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={190} fill="#3f7fe0" {...P} />
      <circle r={160} fill="#fffaf0" {...P} strokeWidth={5} />
      <path d="M-138,80 A160,160 0 0 1 -60,-148" fill="none" stroke="#ff7a3c" strokeWidth={22} />
      <path d="M60,-148 A160,160 0 0 1 138,80" fill="none" stroke="#3fb0e0" strokeWidth={22} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={-150} x2={0} y2={-124} stroke={INK} strokeWidth={6} transform={`rotate(${-120 + i * 30})`} />)}
      <g transform={`rotate(${a})`}><path d="M-10,0 L0,-130 L10,0 Z" fill={ROJO} stroke={INK} strokeWidth={4} /></g>
      <circle r={20} fill={INK} />
      <path d="M0,60 C14,80 20,92 20,100 A20,20 0 0 1 -20,100 C-20,92 -14,80 0,60 Z" fill="#3fb0e0" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Humidificador con vapor */
const Humidificador: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: 6 }).map((_, i) => {
        const u = ((f * 1.5 + i * 20) % 120) / 120;
        return <circle key={i} cx={Math.sin(u * 6 + i) * 30} cy={-300 - u * 300} r={40 + u * 60} fill="#fff" opacity={0.6 * (1 - u)} />;
      })}
      <path d="M-130,0 Q-150,-200 -60,-260 L60,-260 Q150,-200 130,0 Z" fill="#9ad8f0" {...P} />
      <path d="M-100,-40 Q-110,-150 -50,-200 L50,-200 Q110,-150 100,-40 Z" fill="#3fb0e0" opacity={0.6} />
      <rect x={-40} y={-300} width={80} height={44} rx={14} fill="#f4f6f8" {...P} strokeWidth={5} />
      <rect x={-150} y={-10} width={300} height={50} rx={20} fill="#f4f6f8" {...P} />
      <circle cx={80} cy={14} r={10} fill="#4ccf6a" stroke={INK} strokeWidth={3} />
      {/* carita */}
      <circle cx={-30} cy={-130} r={10} fill={INK} /><circle cx={30} cy={-130} r={10} fill={INK} />
      <path d="M-22,-100 Q0,-80 22,-100" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Atomizador de suero salino */
const Spray: React.FC<{ x: number; y: number; s?: number; r?: number; rocia?: boolean }> = ({ x, y, s = 1, r = 0, rocia = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      {rocia && Array.from({ length: 10 }).map((_, i) => {
        const u = ((f * 3 + i * 9) % 40) / 40;
        return <circle key={i} cx={(rnd(i) - 0.5) * 120 * u} cy={-260 - u * 160} r={8} fill="#bfe3ff" stroke={INK} strokeWidth={2} opacity={1 - u} />;
      })}
      <path d="M-20,-250 L20,-250 L30,-170 L-30,-170 Z" fill="#f4f6f8" {...P} strokeWidth={5} />
      <rect x={-60} y={-170} width={120} height={40} rx={10} fill="#3fb8a8" {...P} strokeWidth={5} />
      <rect x={-80} y={-130} width={160} height={260} rx={40} fill="#f4f6f8" {...P} />
      <rect x={-80} y={-60} width={160} height={90} fill="#3f7fe0" {...P} strokeWidth={5} />
      <path d="M0,-40 C10,-26 14,-18 14,-12 A14,14 0 0 1 -14,-12 C-14,-18 -10,-26 0,-40 Z" fill="#fff" />
    </g>
  );
};

/** Pañuelo desechable */
const Panuelo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <path d="M-90,-70 Q-20,-100 90,-70 Q110,0 80,80 Q0,100 -80,80 Q-110,0 -90,-70 Z" fill="#fff" {...P} />
    <path d="M-60,-40 Q0,-10 60,-40 M-50,30 Q0,50 50,20" fill="none" stroke="#c8d4e4" strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Pelota de fútbol */
const Pelota: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <circle r={100} fill="#fff" {...P} />
    <path d="M0,-30 L28,-10 L18,24 L-18,24 L-28,-10 Z" fill={INK} />
    {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`rotate(${k * 72})`}><path d="M0,-30 L0,-70" stroke={INK} strokeWidth={5} /><path d="M-20,-96 L0,-72 L20,-96" fill={INK} /></g>)}
  </g>
);

/** Cabeza de Tito de perfil (mira a la derecha), con gorra; rot inclina; garganta opcional con gotitas hacia abajo */
const PerfilTito: React.FC<{ x: number; y: number; s?: number; rot?: number; garganta?: number; aprieta?: number; gotas?: boolean; ojo?: 'normal' | 'cerrado' | 'susto' }> = ({ x, y, s = 1, rot = 0, garganta = 0, aprieta = 0, gotas = false, ojo = 'normal' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* cuello y hombros */}
    <path d="M-60,120 L-60,260 Q-260,280 -300,420 L300,420 Q260,280 60,260 L60,120 Z" fill="#f5c49a" {...P} />
    <path d="M-300,420 Q-260,300 -70,270 L70,270 Q260,300 300,420 Z" fill="#e8503a" {...P} />
    <g transform={`rotate(${rot},0,140)`}>
      <ellipse cx={0} cy={0} rx={170} ry={170} fill="#f5c49a" {...P} />
      <ellipse cx={-60} cy={-40} rx={40} ry={44} fill="#f5c49a" {...P} strokeWidth={5} />
      {/* nariz */}
      <path d="M160,-30 Q215,20 172,40" fill="#f5c49a" {...P} strokeWidth={6} />
      <circle cx={110} cy={50} r={22} fill="#f5857f" opacity={0.6} />
      {[0, 1, 2].map((k) => <circle key={k} cx={80 + k * 18} cy={30 + (k % 2) * 10} r={4} fill="#c87a50" />)}
      {/* ojo */}
      {ojo === 'cerrado' ? <path d="M70,-40 q20,14 40,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        : <g><ellipse cx={92} cy={-42} rx={22} ry={ojo === 'susto' ? 30 : 26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={100} cy={-40} r={10} fill={INK} /></g>}
      <path d="M68,-84 Q92,-96 118,-82" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      {/* boca */}
      <path d="M120,90 Q140,104 156,90" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {/* gorra */}
      <path d="M-170,-20 Q-170,-180 0,-180 Q150,-180 165,-40 Z" fill="#3f7fe0" {...P} />
      <path d="M140,-50 Q230,-60 270,-30 Q220,-14 150,-20 Z" fill="#2a5ab8" {...P} strokeWidth={5} />
      {/* mano que aprieta la parte blanda */}
      {aprieta > 0 && <g opacity={aprieta}>
        <ellipse cx={200} cy={20} rx={28} ry={40} fill="#f5c49a" {...P} strokeWidth={5} />
        <ellipse cx={150} cy={34} rx={26} ry={36} fill="#f5c49a" {...P} strokeWidth={5} />
        <path d="M150,70 Q160,180 230,240" fill="none" stroke="#e8503a" strokeWidth={60} strokeLinecap="round" />
      </g>}
      {gotas && <Gotitas x={176} y={60} s={1.1} n={3} />}
      {/* garganta: camino de la sangre hacia el estómago */}
      {garganta > 0 && <g>
        <path d="M150,40 Q60,40 30,120 L20,400" fill="none" stroke="#f7a0a8" strokeWidth={40} strokeLinecap="round" opacity={0.9} />
        <path d="M150,40 Q60,40 30,120 L20,400" fill="none" stroke={ROJO} strokeWidth={14} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - garganta)} />
      </g>}
    </g>
  </g>
);

/** Silla de madera */
const Silla: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-420} width={300} height={300} rx={20} fill="#b8743a" {...P} />
    <rect x={-170} y={-130} width={340} height={50} rx={14} fill="#d08a4a" {...P} />
    <rect x={-150} y={-80} width={36} height={260} fill="#8a5428" {...P} strokeWidth={5} /><rect x={114} y={-80} width={36} height={260} fill="#8a5428" {...P} strokeWidth={5} />
  </g>
);

/** Cara grande de Tito (primer plano) */
const CaraTito: React.FC<{ x: number; y: number; s: number; cab?: Cab }> = ({ x, y, s, cab = {} }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><CabezaPersona r={TITO} {...cab} /></g>
);

/** Desierto agrietado */
const Sequia: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={1400} fill="#ffc870" />
      <circle cx={820} cy={640} r={140 + Math.sin(f / 6) * 6} fill="#fff2a0" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={820} y1={440} x2={820} y2={400} stroke="#fff2a0" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 36 + f},820,640)`} />)}
      <path d="M-400,1000 L80,820 L300,1000 L560,860 L820,1000 Z" fill="#e8a060" {...P} />
      <rect x={-400} y={1000} width={1880} height={1300} fill="#d8945a" {...P} />
      {/* grietas hexagonales */}
      {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => {
        const cx = -40 + c * 220 + (r % 2) * 110, cy = 1100 + r * 160, w = 100 + r * 10;
        return <path key={r + '-' + c} d={`M${cx - w},${cy} L${cx - w / 2},${cy - 70} L${cx + w / 2},${cy - 70} L${cx + w},${cy} L${cx + w / 2},${cy + 70} L${cx - w / 2},${cy + 70} Z`}
          fill="#e0a468" stroke="#6a3a1a" strokeWidth={10} strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - t)} />;
      }))}
      {/* cactus */}
      <g transform="translate(160,1000)"><rect x={-40} y={-300} width={80} height={300} rx={40} fill="#4ab070" {...P} /><path d="M-40,-160 L-100,-160 L-100,-240" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" /><path d="M-40,-160 L-100,-160 L-100,-240" fill="none" stroke="#4ab070" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // Tu nariz sangra más en invierno
  const f = useCurrentFrame();
  const tx = 540, ty = 1280, s = 0.85;
  const [nx, ny] = NZ(tx, ty, s);
  const z = ip(f, [6, 34], [1.0, 4.2]);
  const dentro = f >= 36;
  return (
    <Stage fondo="noche" bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [6, 34], [540, nx])} cy={ip(f, [6, 34], [1080, ny + 30])} s={z}>
          <NocheNevada>
            <CasaNevada x={860} y={1340} w={320} />
            <Persona r={TITO} x={tx} y={ty} s={s} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0.6] }} brazoI={abajoI} brazoD={{ e: [200, 80], m: [60, -20], mano: 'abierta' }} />
            <Gotitas x={nx + 4} y={ny + 16} s={0.5} n={2} />
          </NocheNevada>
        </Cam>
      ) : (
        <Info c={['#ff8a9a', '#5a0e20']} tarjeta={false} s={ip(f, [36, 56], [1.4, 1.1])}>
          <RedVasitos x={540} y={1080} r={380} t={ip(f, [36, 50], [0.3, 1])} />
          <Impacto x={540} y={1080} t={(f - 36) / 14} r={420} />
        </Info>
      )}
    </Stage>
  );
};

const P3: React.FC = () => { // por culpa de la calefacción.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8603a', '#2a0e08']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.0, 1.1])}>
        <Sala>
          <Calefactor x={300} y={1420} s={1.1 * pop(f, 0)} />
          <Persona r={TITO} x={780} y={1260} s={0.85} cabeza={{ boca: 'abierta', cejas: 'cansado', sudor: 1 }} brazoI={{ e: [-200, 60], m: [-120, -40], mano: 'abierta' }} brazoD={abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Pero lo curioso es que
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={1.05}>
        <Consultorio>
          <Persona r={LUPE} x={330} y={1240} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [330, -60], mano: 'señala' }} />
          <Persona r={TITO} x={790} y={1300} s={0.8} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-1, 0] }} brazoI={{ e: [-180, 120], m: [-40, -40], mano: 'abierta' }} brazoD={abajoD} />
          <g transform={`translate(560,900) scale(${pop(f, 6)}) rotate(${Math.sin(f / 5) * 8})`}>
            <circle r={80} fill="#bfe3ff" fillOpacity={0.5} {...P} /><rect x={50} y={50} width={34} height={140} rx={14} fill="#8a5428" {...P} transform="rotate(-40)" />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // casi siempre sangra del mismo punto.
  const f = useCurrentFrame();
  const z = ip(f, [0, 30], [1.0, 2.6]);
  return (
    <Info c={['#ffd06a', '#6a2a10']} tarjeta={false}>
      <Cam cx={ip(f, [0, 30], [540, 620])} cy={ip(f, [0, 30], [1080, 1120])} s={z}>
        <CaraTito x={540} y={1080} s={2.2} cab={{ boca: 'o', cejas: 'arriba', mira: [0, 0.4] }} />
        {/* diana en la entrada de la nariz */}
        <g transform="translate(560,1180)" opacity={pop(f, 20)}>
          {[60, 40, 20].map((r, i) => <circle key={i} r={r} fill={i % 2 ? '#fff' : ROJO} stroke={INK} strokeWidth={4} />)}
        </g>
      </Cam>
      {f > 30 && <Impacto x={540} y={1080} t={(f - 30) / 14} r={260} />}
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${200 + k * 340},1600) scale(${pop(f, 40 + k * 8) * 0.6})`}><path d="M0,-30 C12,-10 18,0 18,10 A18,18 0 0 1 -18,10 C-18,0 -12,-10 0,-30 Z" fill={ROJO} stroke={INK} strokeWidth={5} /></g>)}
    </Info>
  );
};

const P6: React.FC = () => { // En la entrada de la nariz
  const f = useCurrentFrame();
  return (
    <Info c={['#6ac8e8', '#0a2a4a']} tarjeta={false} cx={ip(f, [0, 39], [540, 640])} cy={ip(f, [0, 39], [1080, 1120])} s={ip(f, [0, 39], [1.0, 1.5])}>
      <NarizCorte x={520} y={1040} s={1.0} brillo={ip(f, [10, 30], [0, 1])} />
      <Callout x={610} y={1100} tx={760} ty={1400} t="Entrada" o={pop(f, 14)} s={1.3} />
    </Info>
  );
};

const P7: React.FC = () => { // hay una red de vasitos superdelgados,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab0', '#5a0e30']} tarjeta={false} s={ip(f, [0, 72], [1.0, 1.08])}>
      <RedVasitos x={540} y={1080} r={400} t={ip(f, [0, 40], [0, 1])} />
      <Callout x={640} y={980} tx={700} ty={620} t="Vasitos" o={pop(f, 24)} s={1.5} />
      {/* un pelo al lado para comparar grosor */}
      <path d="M140,1580 Q540,1520 940,1600" fill="none" stroke="#3a2416" strokeWidth={18} strokeLinecap="round" opacity={pop(f, 44)} />
      <Callout x={300} y={1560} tx={360} ty={1440} t="Un pelo" o={pop(f, 48)} s={1.2} />
    </Info>
  );
};

const P8: React.FC = () => { // pegados a la superficie.
  const f = useCurrentFrame();
  const capa = (y: number, h: number, c: string, i: number) => <rect key={i} x={60} y={y} width={960} height={h} fill={c} {...P} strokeWidth={6} />;
  return (
    <Info c={['#ffb070', '#5a1a10']} tarjeta={false} s={ip(f, [0, 50], [1.0, 1.06])}>
      {/* aire arriba, mucosa delgadita, vasitos justo debajo, tejido */}
      <rect x={60} y={560} width={960} height={240} rx={0} fill="#dff2ff" {...P} strokeWidth={6} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${120 + ((f * 6 + k * 300) % 900)},${640 + k * 50} q-40,-12 -80,0`} fill="none" stroke="#7ab8e0" strokeWidth={8} strokeLinecap="round" />)}
      {capa(800, 60, '#ffc0c8', 0)}
      {capa(860, 160, '#f7a0a8', 1)}
      {capa(1020, 540, '#e88088', 2)}
      {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={140 + i * 160} cy={900} rx={56} ry={22} fill={ROJO} stroke={INK} strokeWidth={5} transform={`scale(1,${pop(f, 6 + i * 4)})`} style={{ transformOrigin: `${140 + i * 160}px 900px` }} />)}
      {Array.from({ length: 4 }).map((_, i) => <ellipse key={'h' + i} cx={220 + i * 220} cy={1300} rx={70} ry={30} fill="#a82838" stroke={INK} strokeWidth={5} opacity={0.6} />)}
      <Callout x={300} y={830} tx={320} ty={500} t="Mucosa" o={pop(f, 10)} s={1.3} />
      <Callout x={780} y={900} tx={680} ty={1460} t="Vasitos" o={pop(f, 24)} s={1.3} />
    </Info>
  );
};

const P9: React.FC = () => { // El aire frío de afuera
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 36], [440, 600])} cy={1080} s={1.05}>
        <CalleNavidad>
          {[0, 1, 2, 3].map((k) => {
            const u = ((f * 3 + k * 25) % 100) / 100;
            return <path key={k} d={`M${-100 + u * 1200},${700 + k * 110} q60,-40 120,0 q60,40 120,0`} fill="none" stroke="#dff2ff" strokeWidth={14} strokeLinecap="round" opacity={0.9 - u * 0.5} />;
          })}
          <Persona r={TITO} x={620} y={1360} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado' }} brazoI={{ e: [-120, 160], m: [80, 140], mano: 'puño' }} brazoD={{ e: [120, 160], m: [-80, 140], mano: 'puño' }} />
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // trae poca humedad,
  const f = useCurrentFrame();
  const v = ip(f, [0, 30], [60, 25]);
  return (
    <Info c={['#7ab8ff', '#0a1a4a']} tarjeta={false}>
      <g transform="translate(0,0)">{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={500 + ((f * 4 + rnd(i + 2) * 1300) % 1300)} r={8} fill="#fff" opacity={0.7} />)}</g>
      <Higrometro x={540} y={1000} s={1.3 * pop(f, 0)} v={v} />
      <Cifra x={540} y={1560} texto={`${Math.round(v)} %`} s={0.75} o={pop(f, 8)} />
    </Info>
  );
};

const P11: React.FC = () => { // y adentro la calefacción lo seca más.
  const f = useCurrentFrame();
  const v = ip(f, [10, 60], [25, 12]);
  return (
    <Stage colores={['#e86a3a', '#3a0e08']} bokeh={false}>
      <Cam cx={540} cy={1080} s={1.0}>
        <Sala>
          <Sillon x={600} y={1300} w={700} c="#6a4a8a" />
          <Calefactor x={230} y={1460} s={0.9} />
          <Persona r={TITO} x={600} y={1300} s={0.8} cabeza={{ boca: 'abierta', cejas: 'cansado', sudor: 1, parpado: 0.3 }} brazoI={abajoI} brazoD={{ e: [200, 60], m: [80, -30], mano: 'abierta' }} />
        </Sala>
      </Cam>
      <Higrometro x={870} y={640} s={0.55} v={v} />
      <Cifra x={870} y={860} texto={`${Math.round(v)} %`} s={0.42} />
    </Stage>
  );
};

const P12: React.FC = () => { // La mucosa se agrieta
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab0', '#5a0e30']} tarjeta={false} s={ip(f, [0, 41], [1.1, 1.2])}>
      <RedVasitos x={540} y={1080} r={400} seco={ip(f, [4, 34], [0, 1])} />
      <Callout x={300} y={900} tx={420} ty={700} t="Mucosa seca" o={pop(f, 12)} s={1.3} />
    </Info>
  );
};

const P13: React.FC = () => { // como tierra en sequía.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb050', '#6a2a10']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 48], [1100, 1180])} s={ip(f, [0, 48], [1.0, 1.15])}>
        <Sequia t={ip(f, [0, 30], [0, 1])} />
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Luego llega un estornudo,
  const f = useCurrentFrame();
  const ach = f > 16;
  const [sx, sy] = shake(f, ach && f < 26 ? 14 : 0);
  return (
    <Stage colores={['#8a6ae0', '#1a0e40']} bokeh={false}>
      <Cam cx={540 + sx} cy={1000 + sy} s={1.25}>
        <Sala>
          <Persona r={TITO} x={540} y={1250} s={0.85} inclina={ach ? 14 : -10}
            cabeza={ach ? { boca: 'abierta', cejas: 'enojo', dormido: true } : { boca: 'o', cejas: 'arriba', parpado: 0.5 }}
            brazoI={{ e: [-200, 80], m: [-90, -20], mano: 'abierta' }} brazoD={{ e: [200, 80], m: [90, -20], mano: 'abierta' }} />
        </Sala>
      </Cam>
      {ach && Array.from({ length: 12 }).map((_, i) => {
        const a = -0.6 + (i / 11) * 1.2, d = (f - 16) * 26;
        return <circle key={i} cx={540 + Math.cos(a) * d * 0.6} cy={1050 + Math.sin(a) * d + 200} r={10} fill="#dff2ff" stroke={INK} strokeWidth={3} opacity={Math.max(0, 1 - (f - 16) / 20)} />;
      })}
      {ach && <Impacto x={540} y={1060} t={(f - 16) / 12} r={240} />}
    </Stage>
  );
};

const P15: React.FC = () => { // te suenas fuerte
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6);
  const [nx, ny] = NZ(540, 1320, 1.1);
  return (
    <Stage colores={['#3fb8a8', '#0a2a28']} bokeh={false}>
      <Cam cx={540 + sx} cy={1000 + sy} s={1.1}>
        <Sala>
          <Persona r={TITO} x={540} y={1320} s={1.1} cabeza={{ boca: 'plana', cejas: 'enojo', dormido: true, rubor: 1 }}
            brazoI={{ e: [-140, 60], m: [-40, -150], mano: 'puño' }} brazoD={{ e: [140, 60], m: [40, -150], mano: 'puño' }} />
          <Panuelo x={nx} y={ny + 20} s={1.0 + Math.sin(f) * 0.08} />
        </Sala>
      </Cam>
      {[0, 1, 2].map((k) => <path key={k} d={`M${760 + k * 40},${880 - k * 60} q40,20 0,60`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={(f + k * 4) % 12 < 8 ? 1 : 0.2} />)}
    </Stage>
  );
};

const P16: React.FC = () => { // o te metes el dedo,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a5a', '#4a1a08']} bokeh={false}>
      <Cam cx={540} cy={1040} s={1.1}>
        <Sala>
          <Persona r={TITO} x={420} y={1300} s={0.85} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [120, 120], m: [ip(f, [0, 20], [200, 70]), ip(f, [0, 20], [60, -140])], mano: 'señala', rot: -60 }} />
          <Persona r={ROSA} x={860} y={1320} s={0.8} cabeza={{ boca: 'o', cejas: 'enojo', mira: [-1, 0] }} brazoI={{ e: [-200, 20], m: [-260, -120], mano: 'señala' }} brazoD={abajoD} />
        </Sala>
      </Cam>
      <Tache x={560} y={640} s={pop(f, 18) * 1.3} />
    </Stage>
  );
};

const P17: React.FC = () => { // y ¡pum!, se rompe un vasito.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 12 && f < 22 ? 16 : 0);
  return (
    <Info c={['#ff6a7a', '#4a0a18']} tarjeta={false} cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 84], [1.1, 1.25])}>
      <RedVasitos x={540} y={1080} r={400} seco={1} roto={ip(f, [12, 30], [0, 1])} />
      <Impacto x={620} y={1120} t={(f - 12) / 14} r={240} c="#ffd23f" />
      <Callout x={620} y={1130} tx={560} ty={1580} t="¡Pum!" o={pop(f, 16)} s={1.5} />
    </Info>
  );
};

const P18: React.FC = () => { // Lo correcto:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 31], [1.0, 1.1])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1260} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={abajoI} brazoD={{ e: [200, -40], m: [180, -260], mano: 'señala' }} />
        </Consultorio>
      </Cam>
      {[1, 2, 3].map((n, i) => <Paso key={n} x={200 + i * 340} y={1560} n={n} s={pop(f, 4 + i * 6)} />)}
    </Stage>
  );
};

const P19: React.FC = () => { // siéntate,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffc04a', '#5a2a08']} tarjeta={false}>
      <Silla x={540} y={1500} s={1.1} />
      <Persona r={TITO} x={540} y={ip(f, [0, 14], [1080, 1180])} s={0.9} cabeza={{ boca: 'plana', cejas: 'preocupado' }} brazoI={abajoI} brazoD={abajoD} />
      <Gotitas x={540} y={NZ(540, ip(f, [0, 14], [1080, 1180]), 0.9)[1] + 16} s={0.5} n={2} />
      <Paso x={180} y={640} n={1} s={1.2 * pop(f, 0)} />
    </Info>
  );
};

const P20: React.FC = () => { // inclínate hacia adelante,
  const f = useCurrentFrame();
  return (
    <Info c={['#6adc8a', '#0a3a18']} tarjeta={false}>
      <PerfilTito x={500} y={1080} s={1.3} rot={ip(f, [0, 20], [0, 22])} gotas />
      <Paso x={180} y={640} n={2} s={1.2} />
      <Palomita x={880} y={640} s={1.8 * pop(f, 14)} />
      <path d="M760,1500 L900,1500" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={pop(f, 20)} />
      <path d="M880,1470 L920,1500 L880,1530" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={pop(f, 20)} />
    </Info>
  );
};

const P21: React.FC = () => { // no hacia atrás,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff6a6a', '#4a0a0a']} tarjeta={false}>
      <PerfilTito x={560} y={1080} s={1.3} rot={ip(f, [0, 14], [0, -30])} ojo="susto" />
      <Tache x={880} y={640} s={1.8 * pop(f, 10)} />
    </Info>
  );
};

const P22: React.FC = () => { // y aprieta la parte blanda de la nariz
  const f = useCurrentFrame();
  return (
    <Info c={['#ffa0c8', '#4a0a30']} tarjeta={false} cx={ip(f, [0, 66], [540, 600])} cy={1080} s={ip(f, [0, 66], [1.0, 1.15])}>
      <PerfilTito x={460} y={1080} s={1.3} rot={18} aprieta={ip(f, [6, 16], [0, 1])} ojo="cerrado" />
      <Paso x={270} y={660} n={3} s={1.1} />
      <Callout x={720} y={1190} tx={560} ty={720} t="Parte blanda" o={pop(f, 24)} s={1.2} />
    </Info>
  );
};

const P23: React.FC = () => { // diez minutos.
  const f = useCurrentFrame();
  const a = lin(f, [0, 36], [0, 60]);
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false}>
      <circle cx={540} cy={1100} r={300} fill="#fff6e6" {...P} />
      <path d={`M540,1100 L540,800 A300,300 0 0 1 ${540 + 300 * Math.sin((a * Math.PI) / 180)},${1100 - 300 * Math.cos((a * Math.PI) / 180)} Z`} fill="#6adc8a" opacity={0.8} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540} y1={820} x2={540} y2={850} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30},540,1100)`} />)}
      <g transform={`rotate(${a},540,1100)`}><line x1={540} y1={1100} x2={540} y2={850} stroke={INK} strokeWidth={12} strokeLinecap="round" /></g>
      <circle cx={540} cy={1100} r={18} fill={INK} />
      <Cifra x={540} y={700} texto="10 min" s={0.65 * pop(f, 2)} />
    </Info>
  );
};

const P24: React.FC = () => { // Un humidificador
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5ab0e0', '#0a1a3a']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 29], [1.0, 1.08])}>
        <Sala>
          <rect x={60} y={1260} width={300} height={240} rx={14} fill="#8a5a3a" {...P} />
          <Humidificador x={210} y={1260} s={0.9 * pop(f, 0)} />
          <Persona r={TITO} x={720} y={1280} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-200, 0], m: [-200, -160], mano: 'abierta' }} brazoD={abajoD} />
        </Sala>
      </Cam>
      <Higrometro x={860} y={640} s={0.5} v={ip(f, [0, 29], [12, 45])} />
    </Stage>
  );
};

const P25: React.FC = () => { // y suero salino ayudan.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ac8e8', '#0a2a4a']} tarjeta={false} s={ip(f, [0, 52], [1.0, 1.06])}>
      <RedVasitos x={360} y={1180} r={260} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} transform={`translate(${200 + rnd(i) * 320},${980 + rnd(i + 3) * 400}) scale(0.6)`} d="M0,-22 C10,-6 16,4 16,13 A16,16 0 0 1 -16,13 C-16,4 -10,-6 0,-22 Z" fill="#9ad8ff" stroke={INK} strokeWidth={4} opacity={pop(f, 6 + i * 3)} />)}
      <Spray x={820} y={1300} s={1.2 * pop(f, 0)} r={-30} />
      <Palomita x={360} y={780} s={1.4 * pop(f, 24)} />
    </Info>
  );
};

const P26: React.FC = () => { // Si no para en veinte minutos
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff7a5a', '#4a0a08']} bokeh={false}>
      <Cam cx={540} cy={1080} s={1.0}>
        <Sala>
          <Reloj x={540} y={900} r={200} hora={ip(f, [0, 46], [3, 3.33])} cara ojos="normal" />
          <Persona r={TITO} x={540} y={1440} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1 }} brazoI={abajoI} brazoD={{ e: [200, 60], m: [80, -40], mano: 'abierta' }} />
          <Panuelo x={300} y={1520} s={0.6} r={-20} /><Panuelo x={790} y={1540} s={0.55} r={30} /><Panuelo x={200} y={1400} s={0.5} r={10} />
        </Sala>
      </Cam>
      <Cifra x={540} y={650} texto="20 min" s={0.6 * pop(f, 4)} />
    </Stage>
  );
};

const P27: React.FC = () => { // o fue por un golpe,
  const f = useCurrentFrame();
  const hit = f > 16;
  const [sx, sy] = shake(f, hit && f < 26 ? 16 : 0);
  return (
    <Stage colores={['#6adc8a', '#0a3a18']} bokeh={false}>
      <Cam cx={540 + sx} cy={1040 + sy} s={1.0}>
        <g>
          <rect x={-400} y={-300} width={1880} height={1300} fill="#8ad0ff" />
          <rect x={-400} y={1000} width={1880} height={1300} fill="#4ab070" {...P} />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-400 + i * 240} y={1000} width={120} height={1300} fill="#5ac080" />)}
          <path d="M60,1000 L60,640 L1020,640 L1020,1000" fill="none" stroke="#fff" strokeWidth={22} />
          <path d="M60,640 L1020,640" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={60 + i * 96} y1={640} x2={60 + i * 96} y2={1000} stroke="#fff" strokeWidth={4} opacity={0.6} />)}
          <Persona r={TITO} x={540} y={1340} s={0.85} inclina={hit ? -14 : 0} cabeza={hit ? { boca: 'o', cejas: 'preocupado', dormido: true } : { boca: 'o', cejas: 'arriba', mira: [1, -0.3] }}
            brazoI={{ e: [-220, 40], m: [-260, -100], mano: 'abierta' }} brazoD={{ e: [220, 40], m: [260, -100], mano: 'abierta' }} />
        </g>
      </Cam>
      <Pelota x={ip(f, [0, 16], [1000, 560])} y={ip(f, [0, 16], [600, 1180])} s={0.6} r={f * 20} />
      {hit && <Impacto x={560} y={1180} t={(f - 16) / 12} r={180} c="#ffd23f" />}
    </Stage>
  );
};

const P28: React.FC = () => { // ve a urgencias.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 38], [0.9, 1.0])}>
        <CalleNavidad>
          <Hospital x={540} y={1400} s={0.95} />
          <Persona r={ROSA} x={260} y={1500} s={0.6} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 80], m: [280, 120], mano: 'abierta' }} />
          <Persona r={TITO} x={420} y={1560} s={0.5} cabeza={{ boca: 'plana', cejas: 'preocupado' }} brazoI={{ e: [-200, 80], m: [-280, 60], mano: 'abierta' }} brazoD={abajoD} />
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};

const P29: React.FC = () => { // Y no, echar la cabeza para atrás
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e89ab8', '#3a0e20']} bokeh={false}>
      <Cam cx={540} cy={1060} s={1.1}>
        <Sala>
          <Persona r={TITO} x={420} y={1320} s={0.85} inclina={ip(f, [0, 20], [0, -30])} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, -1] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={ROSA} x={820} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-200, 40], m: [-330, -160], mano: 'abierta' }} brazoD={{ e: [200, 80], m: [160, 200], mano: 'puño' }} />
        </Sala>
      </Cam>
      <Tache x={300} y={600} s={1.4 * pop(f, 40)} />
    </Stage>
  );
};

const P30: React.FC = () => { // solo te hace tragar sangre.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#5a1a10']} tarjeta={false} cy={ip(f, [0, 60], [1080, 1180])} s={ip(f, [0, 100], [1.0, 0.92])}>
      <PerfilTito x={480} y={860} s={1.0} rot={-28} garganta={ip(f, [4, 40], [0, 1])} ojo="susto" />
      <g transform={`translate(480,1600) scale(${0.85 * pop(f, 30)})`}><Estomago ojos={f > 60 ? 'susto' : 'normal'} boca={f > 60 ? 'o' : 'plana'} /></g>
      <Callout x={500} y={1500} tx={820} ty={1400} t="Estómago" o={pop(f, 40)} s={1.2} />
      <Tache x={860} y={620} s={1.6 * pop(f, 50)} />
    </Info>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [56, P3, 'destello'], [116, P4, 'barrido'], [161, P5, 'zoom'], [245, P6, 'zoom'], [284, P7, 'iris'],
  [356, P8, 'empuje'], [406, P9, 'barrido'], [442, P10, 'zoom'], [484, P11, 'barrido'], [562, P12, 'zoom'], [603, P13, 'destello'],
  [651, P14, 'barrido'], [694, P15, 'destello'], [723, P16, 'barrido'], [759, P17, 'zoom'], [843, P18, 'iris'], [874, P19, 'barrido'],
  [905, P20, 'empuje'], [948, P21, 'destello'], [978, P22, 'zoom'], [1044, P23, 'barrido'], [1083, P24, 'iris'], [1112, P25, 'barrido'],
  [1164, P26, 'destello'], [1210, P27, 'barrido'], [1246, P28, 'zoom'], [1284, P29, 'barrido'], [1354, P30, 'zoom'],
];
const CLAVES = ['invierno', 'punto.', 'vasitos', 'humedad,', 'agrieta', 'estornudo,', 'adelante,', 'diez', 'humidificador', 'urgencias.', 'sangre.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
