/**
 * Lavar el pollo crudo no lo limpia: riega bacterias (2026-12-03) — 44,5 s + remate
 * Protagonistas: Doña Rosa (lavando el pollo) y Don Chema. Estudio observacional del USDA (2019): 60 % con bacterias en el fregadero,
 * 14 % aun después de limpiarlo. Bacterias = bolitas con ojitos; salmonela = bacteria con capa. Pollo caricatura sin vísceras.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Cifra, Bacteria } from '../../lib/Utileria';
import { Cocina } from '../../lib/Lugares';
import { Ventana } from '../../lib/Escenarios';
import { TejidoCuerpo } from '../../lib/Invierno';
import tiempos from './tiempos.json';

export const TOTAL = 1388;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ROSA = REPARTO.abuela, CHEMA = REPARTO.abuelo;
const COLB = ['#7ed957', '#a8e06a', '#6ac8a0', '#c8e86a'];
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };

// ---------- utilería ----------
/** Pieza de pollo crudo caricatura (muslo) con ojitos opcionales */
const Pollo: React.FC<{ x: number; y: number; s?: number; r?: number; cocido?: number; cara?: boolean; lentes?: boolean; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'grande' }> = ({ x, y, s = 1, r = 0, cocido = 0, cara = false, lentes = false, ojos = 'feliz', boca = 'sonrisa' }) => {
  const c = mix('#f7c4b0', '#d8893a', cocido), cs = mix('#e8a090', '#a8601a', cocido);
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={90} y={-22} width={110} height={44} rx={20} fill="#f4ecd8" {...P} />
      <circle cx={205} cy={-20} r={24} fill="#f4ecd8" {...P} /><circle cx={205} cy={20} r={24} fill="#f4ecd8" {...P} />
      <path d="M-150,0 C-160,-110 -40,-140 40,-90 C90,-60 110,-30 110,0 C110,30 90,60 40,90 C-40,140 -160,110 -150,0 Z" fill={c} {...P} />
      <path d="M-120,40 C-80,90 0,100 60,70" fill="none" stroke={cs} strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={-60} cy={-70} rx={36} ry={16} fill="#fff" opacity={0.45} />
      {cocido > 0.5 && [[-90, -20], [-30, 30], [20, -40]].map(([gx, gy], i) => <path key={i} d={`M${gx - 20},${gy} l40,0`} stroke="#8a4a1a" strokeWidth={10} strokeLinecap="round" />)}
      {cara && <Ojitos x={-30} y={-10} sep={30} r={20} tipo={ojos} piel={c} />}
      {cara && <Boquita x={-30} y={36} tipo={boca} w={18} />}
      {lentes && <g transform="translate(-30,-12)"><path d="M-62,-18 h48 v20 a24,18 0 0 1 -48,0 Z M14,-18 h48 v20 a24,18 0 0 1 -48,0 Z" fill={INK} /><line x1={-14} x2={14} y1={-14} y2={-14} stroke={INK} strokeWidth={6} /><path d="M-56,-10 l12,0" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>}
    </g>
  );
};

/** Gotita-bacteria: gota de agua con una bacteria con ojitos dentro */
const GotaBacteria: React.FC<{ x: number; y: number; s?: number; c?: string; seed?: number; rot?: number }> = ({ x, y, s = 1, c = '#7ed957', seed = 0, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0,-70 C26,-30 46,-4 46,20 A46,46 0 0 1 -46,20 C-46,-4 -26,-30 0,-70 Z" fill="#9fd8ff" fillOpacity={0.55} stroke={INK} strokeWidth={5} />
    <ellipse cx={-16} cy={-6} rx={10} ry={6} fill="#fff" opacity={0.8} />
    <g transform="translate(0,18) scale(0.42)"><Bacteria x={0} y={0} c={c} ojos="feliz" boca="grande" seed={seed} /></g>
  </g>
);

/** Fregadero/tarja de acero con llave y chorro (en coordenadas del mundo) */
const Tarja: React.FC<{ x: number; y: number; s?: number; chorro?: boolean; c?: string }> = ({ x, y, s = 1, chorro = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-20} width={600} height={60} rx={14} fill="#c8ccd8" {...P} />
      <path d="M-260,40 L260,40 L230,220 L-230,220 Z" fill="#9aa4b8" {...P} />
      <path d="M-230,60 L230,60 L210,200 L-210,200 Z" fill="#7a8496" />
      <circle cx={0} cy={190} r={18} fill="#3a3a4a" stroke={INK} strokeWidth={4} />
      <g transform="translate(-180,-20)">
        <rect x={-18} y={-180} width={36} height={180} rx={12} fill="#dfe6ee" {...P} />
        <path d="M0,-180 Q0,-240 90,-240 L180,-240 L180,-200" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
        <path d="M0,-180 Q0,-240 90,-240 L180,-240 L180,-200" fill="none" stroke="#dfe6ee" strokeWidth={26} strokeLinecap="round" />
        <circle cx={-50} cy={-120} r={22} fill="#e8303a" {...P} strokeWidth={4} />
        {chorro && <g><rect x={166} y={-190} width={28} height={260} fill="#9fd8ff" opacity={0.75} />{[0, 1, 2].map((k) => <line key={k} x1={172 + k * 8} x2={172 + k * 8} y1={-190 + ((f * 12 + k * 30) % 240)} y2={-160 + ((f * 12 + k * 30) % 240)} stroke="#fff" strokeWidth={4} />)}</g>}
      </g>
    </g>
  );
};

/** Plato, vaso y cuchara (trastes) */
const Trastes: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={120} ry={30} fill="#fff" {...P} /><ellipse cx={0} cy={-4} rx={80} ry={18} fill="#e8f4ff" />
    <path d="M130,-120 L210,-120 L200,0 L140,0 Z" fill="#dff4ff" fillOpacity={0.7} {...P} />
    <g transform="translate(-150,-10) rotate(-20)"><rect x={-60} y={-8} width={100} height={16} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /><ellipse cx={58} cy={0} rx={26} ry={18} fill="#c8ccd8" {...P} strokeWidth={4} /></g>
  </g>
);

/** Cámara de video en tripié con lucecita roja */
const CamaraVideo: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {[-1, 0, 1].map((k) => <line key={k} x1={0} y1={0} x2={k * 70} y2={260} stroke={INK} strokeWidth={9} />)}
      <rect x={-90} y={-70} width={170} height={100} rx={16} fill="#2a2a36" {...P} />
      <path d="M80,-50 L140,-80 L140,10 L80,-20 Z" fill="#3a3a4a" {...P} strokeWidth={5} />
      <circle cx={20} cy={-20} r={26} fill="#6ec8ff" stroke={INK} strokeWidth={5} />
      <circle cx={-60} cy={-50} r={10} fill="#ff3a3a" opacity={Math.floor(f / 10) % 2 ? 1 : 0.3} />
    </g>
  );
};

/** Persona mini de laboratorio (bata, cofia) cocinando */
const Cocinero: React.FC<{ x: number; y: number; s?: number; i: number }> = ({ x, y, s = 1, i }) => {
  const f = useCurrentFrame();
  const piel = ['#f1b38a', '#c8885a', '#a8673f', '#f0c8a0', '#e8b088'][i % 5];
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6 + i) * 3}) scale(${s})`}>
      <path d="M-60,170 L-60,60 Q-60,20 0,20 Q60,20 60,60 L60,170 Z" fill="#f4f6f8" {...P} strokeWidth={5} />
      <circle cx={0} cy={-30} r={50} fill={piel} {...P} strokeWidth={5} />
      <path d="M-52,-46 Q-52,-96 0,-96 Q52,-96 52,-46 Z" fill="#bfe3f5" {...P} strokeWidth={4} />
      <circle cx={-16} cy={-26} r={6} fill={INK} /><circle cx={16} cy={-26} r={6} fill={INK} />
      <path d="M-12,-4 q12,10 24,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={0} cy={130} rx={80} ry={14} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Iconito de persona (para la cuadrícula de 100) */
const Muneco: React.FC<{ x: number; y: number; on: boolean; c?: string }> = ({ x, y, on, c = '#7ed957' }) => (
  <g transform={`translate(${x},${y})`}>
    {on && <circle r={30} fill={c} opacity={0.3} />}
    <circle cx={0} cy={-12} r={10} fill={on ? c : '#5a5a6a'} stroke={INK} strokeWidth={3} />
    <path d="M-14,20 L-14,6 Q-14,-2 0,-2 Q14,-2 14,6 L14,20 Z" fill={on ? c : '#5a5a6a'} stroke={INK} strokeWidth={3} />
  </g>
);

/** Salmonela: bacteria alargada con capa roja de villana */
const Salmonela: React.FC<{ x: number; y: number; s?: number; seed?: number; rie?: boolean }> = ({ x, y, s = 1, seed = 0, rie = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6 + seed) * 6}) scale(${s})`}>
      <path d={`M-30,-20 Q-110,${40 + Math.sin(f / 4 + seed) * 14} -90,110 L90,110 Q110,${40 - Math.sin(f / 4 + seed) * 14} 30,-20 Z`} fill="#e8303a" {...P} />
      {[-1, 1].map((sg) => [0, 1, 2].map((k) => <path key={sg + '' + k} d={`M${sg * 70},${-30 + k * 30} q${sg * 30},${Math.sin(f / 3 + k) * 10} ${sg * 50},0`} fill="none" stroke={INK} strokeWidth={4} />))}
      <rect x={-70} y={-60} width={140} height={110} rx={55} fill="#f4b860" {...P} />
      <ellipse cx={-30} cy={-36} rx={20} ry={9} fill="#fff" opacity={0.5} />
      <Ojitos y={-10} sep={22} r={14} tipo={rie ? 'feliz' : 'enojo'} piel="#f4b860" />
      <Boquita y={22} tipo={rie ? 'grande' : 'sonrisa'} w={14} />
    </g>
  );
};

/** Limón y botella de vinagre */
const Limon: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={70} ry={50} fill="#c8e83a" {...P} /><path d="M66,-4 l20,0 M-66,-4 l-18,0" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={-20} cy={-20} rx={20} ry={9} fill="#fff" opacity={0.5} />
  </g>
);
const Vinagre: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,60 L-40,-40 Q-40,-70 -16,-80 L-16,-120 L16,-120 L16,-80 Q40,-70 40,-40 L40,60 Z" fill="#f4f1d0" fillOpacity={0.85} {...P} />
    <rect x={-20} y={-140} width={40} height={24} rx={6} fill="#e8303a" {...P} strokeWidth={4} />
    <rect x={-30} y={-20} width={60} height={50} rx={6} fill="#ffd23f" stroke={INK} strokeWidth={4} />
  </g>
);

/** Sartén con mango */
const Sarten: React.FC<{ x: number; y: number; s?: number; fuego?: boolean }> = ({ x, y, s = 1, fuego = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {fuego && [-120, -60, 0, 60, 120].map((fx, i) => <path key={i} transform={`translate(${fx},${110 - Math.sin(f / 3 + i) * 6}) scale(0.5)`} d="M0,40 C-40,40 -44,0 -20,-30 C-14,-10 0,-10 0,-22 C0,-50 16,-60 10,-80 C44,-56 50,-20 38,6 C30,28 18,40 0,40 Z" fill="#3fa0ff" stroke={INK} strokeWidth={6} />)}
      <rect x={-200} y={120} width={400} height={40} rx={10} fill="#3a3a4a" {...P} />
      <rect x={220} y={-10} width={240} height={36} rx={18} fill="#3a2a2a" {...P} />
      <path d="M-240,-10 L240,-10 Q230,90 0,100 Q-230,90 -240,-10 Z" fill="#2a2a36" {...P} />
      <ellipse cx={0} cy={-10} rx={240} ry={40} fill="#4a4a5a" {...P} />
      {[0, 1, 2].map((k) => { const p = ((f / 30 + k / 3) % 1); return <path key={k} d={`M${-80 + k * 80},${-60 - p * 160} q-16,-24 0,-48`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4 * (1 - p)} />; })}
    </g>
  );
};

/** Termómetro de cocina (de aguja) con carátula */
const TermoCocina: React.FC<{ x: number; y: number; s?: number; v: number; r?: number }> = ({ x, y, s = 1, v, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-8} y={0} width={16} height={260} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} />
    <circle cx={0} cy={-40} r={90} fill="#f4f6f8" {...P} />
    <path d="M-60,10 A80,80 0 0 1 60,10" fill="none" stroke="#3fa0ff" strokeWidth={10} />
    <path d="M30,-110 A80,80 0 0 1 72,-20" fill="none" stroke="#e8303a" strokeWidth={12} />
    <g transform={`translate(0,-40) rotate(${-120 + 240 * v})`}><line x1={0} y1={0} x2={0} y2={-70} stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>
    <circle cx={0} cy={-40} r={12} fill={INK} />
  </g>
);

/** Salpicadura (mancha) */
const Mancha: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#7ed957' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-40 Q30,-50 34,-20 Q60,-10 40,14 Q50,44 16,40 Q0,60 -20,40 Q-54,44 -44,12 Q-64,-14 -34,-24 Q-30,-52 0,-40 Z" fill={c} opacity={0.45} stroke={INK} strokeWidth={3} />
  </g>
);

/** Cocina detallada: Cocina de la biblioteca + ventana, alacena, estufa, utensilios colgados y tarja en la barra */
const CocinaRosa: React.FC<{ children?: React.ReactNode; barraY?: number; tarja?: boolean; chorro?: boolean; frente?: React.ReactNode }> = ({ children, barraY = 1380, tarja = true, chorro = true, frente }) => (
  <g>
    <Cocina barraY={barraY}>
      <Ventana x={620} y={460} w={280} h={260} hora={0.4} cortina="#e8805a" />
      {/* alacena */}
      <rect x={-380} y={380} width={420} height={260} rx={10} fill="#8a5a3a" {...P} />
      {[0, 1].map((k) => <g key={k}><rect x={-360 + k * 200} y={400} width={180} height={220} rx={8} fill="#7a4e32" stroke={INK} strokeWidth={4} /><circle cx={-200 + k * 200 - (k ? 140 : 0)} cy={510} r={8} fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>)}
      {/* utensilios colgados */}
      <line x1={140} y1={860} x2={520} y2={860} stroke={INK} strokeWidth={8} />
      {[180, 260, 340, 420, 490].map((ux, i) => (
        <g key={i} transform={`translate(${ux},860)`}>
          <line x1={0} y1={0} x2={0} y2={30} stroke={INK} strokeWidth={4} />
          {i % 2 ? <g><rect x={-6} y={30} width={12} height={90} rx={4} fill="#a8774e" stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={130} rx={22} ry={16} fill="#c8ccd8" stroke={INK} strokeWidth={3} /></g>
            : <g><rect x={-6} y={30} width={12} height={70} rx={4} fill="#a8774e" stroke={INK} strokeWidth={3} /><rect x={-24} y={100} width={48} height={40} rx={8} fill="#c8ccd8" stroke={INK} strokeWidth={3} /></g>}
        </g>
      ))}
      {/* olla en la repisa */}
      <g transform="translate(980,1300)"><path d="M-80,-60 L80,-60 L70,40 L-70,40 Z" fill="#c0553f" {...P} /><rect x={-90} y={-76} width={180} height={20} rx={8} fill="#a8443a" {...P} strokeWidth={4} /></g>
      {children}
    </Cocina>
    {tarja && <Tarja x={540} y={barraY} chorro={chorro} />}
    {frente}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Lavar el pollo crudo no lo limpia: riega bacterias.
  const f = useCurrentFrame();
  const lento = f > 55;
  const t = lento ? 55 + (f - 55) * 0.35 : f;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 55, 117], [540, 560, 560])} cy={ip(f, [0, 55, 117], [960, 1180, 1200])} s={ip(f, [0, 55, 117], [1.3, 1.75, 1.85])}>
        <CocinaRosa barraY={1400}>
          <Persona r={ROSA} x={540} y={1150} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.3, 1] }}
            brazoI={{ e: [-160, 230], m: [-10, 300], mano: 'abierta' }} brazoD={{ e: [180, 230], m: [80, 290], mano: 'abierta' }} />
        </CocinaRosa>
        <Pollo x={570} y={1330} s={0.55} r={Math.sin(f / 6) * 8} />
        {/* gotitas-bacteria saltando en cámara lenta */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.6;
          const v = 8 + rnd(i + 3) * 8;
          const tt = ((t * 0.9 + i * 9) % 60);
          const gx = 570 + Math.cos(a) * v * tt, gy = 1300 + Math.sin(a) * v * tt + 0.12 * tt * tt;
          return f > 20 && <GotaBacteria key={i} x={gx} y={gy} s={0.5 + rnd(i + 7) * 0.3} c={COLB[i % 4]} seed={i} rot={a * 30} />;
        })}
        {lento && <rect x={-400} y={-300} width={1880} height={2600} fill="#ffd23f" opacity={0.05} />}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo sorprendente es dónde terminan.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 91], [1.3, 1.05])}>
        <CocinaRosa barraY={1420} chorro={false}>
          <Persona r={ROSA} x={360} y={1180} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.6] }} brazoD={{ e: [200, 60], m: [260, -60], mano: 'abierta' }} />
        </CocinaRosa>
        {/* gotitas volando hacia todos lados con estela punteada */}
        {Array.from({ length: 8 }).map((_, i) => {
          const tx = [150, 900, 300, 820, 600, 980, 120, 700][i], ty = [700, 760, 1500, 1520, 620, 1300, 1150, 1650][i];
          const p = ip(f, [i * 4, 50 + i * 4], [0, 1]);
          const x = lin(p, [0, 1], [540, tx]), y = lin(p, [0, 1], [1380, ty]) - Math.sin(p * Math.PI) * 200;
          return (
            <g key={i}>
              <path d={`M540,1380 Q${(540 + tx) / 2},${Math.min(1380, ty) - 260} ${x},${y}`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="10 12" opacity={0.6} />
              <GotaBacteria x={x} y={y} s={0.4} c={COLB[i % 4]} seed={i} />
            </g>
          );
        })}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // El Departamento de Agricultura de Estados Unidos grabó a trescientas personas cocinando pollo y ensalada.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [90, 160], [0, 300]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 188], [460, 620])} cy={ip(f, [0, 188], [1180, 1220])} s={ip(f, [0, 90, 188], [1.5, 1.3, 1.35])}>
        {/* cocina de prueba: pared blanca con azulejos, lámparas y cubículos */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#d8e4ec" />
        {Array.from({ length: 20 }).map((_, r) => Array.from({ length: 22 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 90 + 4} y={500 + r * 60 + 4} width={82} height={52} rx={6} fill="#e8f0f6" />))}
        {[100, 540, 980].map((lx) => <g key={lx}><path d={`M${lx - 70},460 L${lx + 70},460 L${lx + 200},1300 L${lx - 200},1300 Z`} fill="#fff6c0" opacity={0.15} /><rect x={lx - 70} y={440} width={140} height={22} rx={8} fill="#fff" {...P} strokeWidth={4} /></g>)}
        {[0, 1, 2].map((k) => {
          const bx = 60 + k * 360;
          return (
            <g key={k}>
              <Cocinero x={bx + 90} y={1030} s={1.1} i={k * 3} />
              <rect x={bx - 40} y={1240} width={300} height={30} rx={8} fill="#c8ccd8" {...P} strokeWidth={5} />
              <rect x={bx - 30} y={1270} width={280} height={300} fill="#9aa4b8" {...P} strokeWidth={5} />
              <Pollo x={bx + 40} y={1210} s={0.22} />
              <g transform={`translate(${bx + 180},1220)`}><ellipse rx={60} ry={18} fill="#fff" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((q) => <ellipse key={q} cx={-30 + q * 20} cy={-12} rx={14} ry={10} fill={['#7ed957', '#4cba4a', '#ff5a5a', '#a8e06a'][q]} stroke={INK} strokeWidth={2} />)}</g>
            </g>
          );
        })}
        <CamaraVideo x={40} y={900} s={0.8} />
        <CamaraVideo x={1040} y={900} s={0.8} flip />
        <rect x={-400} y={1570} width={1880} height={800} fill="#b8c8d4" {...P} />
        {f > 90 && <g><circle cx={540} cy={1470} r={130} fill="#ffd23f" opacity={0.15} /><Cifra x={540} y={1530} texto={`${n}`} s={0.8 * pop(f, 90)} /></g>}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // De quienes lavaron el pollo, sesenta de cada cien terminaron con bacterias en el fregadero.
  const f = useCurrentFrame();
  const enc = Math.round(lin(f, [50, 110], [0, 60]));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={990} s={ip(f, [0, 161], [1.0, 1.05])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a4a5a" />
        {Array.from({ length: 20 }).map((_, r) => Array.from({ length: 22 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 90 + 4} y={-300 + r * 90 + 4} width={82} height={82} rx={6} fill="#425464" />))}
        {/* cuadrícula de 100 personitas */}
        <rect x={110} y={530} width={860} height={580} rx={30} fill="#1a2230" opacity={0.85} {...P} />
        {Array.from({ length: 100 }).map((_, i) => <Muneco key={i} x={170 + (i % 10) * 82} y={575 + Math.floor(i / 10) * 54} on={i < enc} />)}
        {/* tarja con bacterias */}
        <Tarja x={540} y={1300} chorro={false} />
        {Array.from({ length: 6 }).map((_, k) => <Bacteria key={k} x={380 + k * 65} y={1440 + (k % 2) * 40} s={0.32 * pop(f, 30 + k * 5)} c={COLB[k % 4]} ojos="feliz" boca="grande" baila={0.5} seed={k} />)}
        <rect x={-400} y={1600} width={1880} height={800} fill="#8a5a3a" {...P} />
        {f > 50 && <Cifra x={540} y={1250} texto={`${enc}`} s={0.8} />}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Y catorce de cada cien seguían con bacterias aunque ya habían limpiado el fregadero.
  const f = useCurrentFrame();
  const limpia = ip(f, [0, 80], [0, 1]);
  const n = Math.round(lin(f, [0, 25], [60, 14]));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={990} s={ip(f, [0, 156], [1.05, 1.0])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a4a5a" />
        {Array.from({ length: 20 }).map((_, r) => Array.from({ length: 22 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 90 + 4} y={-300 + r * 90 + 4} width={82} height={82} rx={6} fill="#425464" />))}
        <rect x={110} y={530} width={860} height={580} rx={30} fill="#1a2230" opacity={0.85} {...P} />
        {Array.from({ length: 100 }).map((_, i) => <Muneco key={i} x={170 + (i % 10) * 82} y={575 + Math.floor(i / 10) * 54} on={i < n} c={f > 25 ? '#ff8a3a' : '#7ed957'} />)}
        <Tarja x={540} y={1300} chorro={false} />
        {/* esponja tallando y espuma */}
        <g transform={`translate(${540 + Math.sin(f / 3) * 160},1440)`}><rect x={-60} y={-30} width={120} height={60} rx={14} fill="#ffd23f" {...P} /><rect x={-60} y={-30} width={120} height={22} rx={10} fill="#4cba4a" stroke={INK} strokeWidth={4} /></g>
        {Array.from({ length: 10 }).map((_, k) => <circle key={k} cx={360 + k * 40} cy={1460 - (k % 3) * 20} r={16 + (k % 2) * 8} fill="#fff" opacity={0.8 * limpia} stroke={INK} strokeWidth={2} />)}
        {/* bacterias tercas que se quedan */}
        {[0, 1].map((k) => <Bacteria key={k} x={430 + k * 200} y={1480} s={0.34} c="#ff8a3a" ojos="feliz" boca="grande" baila={0.7} seed={k} gorro />)}
        <rect x={-400} y={1600} width={1880} height={800} fill="#8a5a3a" {...P} />
        <Cifra x={540} y={1250} texto={`${n}`} s={0.8} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // El chorro de agua salpica gotitas con microbios como salmonela a la tarja, la barra y los trastes.
  const f = useCurrentFrame();
  const t = [86, 114, 133, 157]; // salmonela, tarja, barra, trastes (fotogramas relativos)
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 186], [1100, 1160])} s={ip(f, [0, 186], [1.0, 1.08])}>
        <CocinaRosa barraY={1400} tarja={false}>
          <Persona r={ROSA} x={540} y={1160} s={0.8} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 1] }} brazoI={{ e: [-160, 230], m: [-30, 300], mano: 'abierta' }} brazoD={{ e: [170, 230], m: [60, 290], mano: 'abierta' }} />
        </CocinaRosa>
        <Tarja x={540} y={1400} />
        <Pollo x={570} y={1340} s={0.4} />
        <Trastes x={900} y={1380} s={0.7} />
        {/* manchas que aparecen en cada lugar */}
        {[[440, 1470, 1], [640, 1490, 1], [180, 1395, 2], [70, 1400, 2], [880, 1370, 3], [980, 1290, 3]].map(([mx, my, k], i) => <Mancha key={i} x={mx} y={my} s={0.9 * pop(f, t[k])} c={COLB[i % 4]} />)}
        {/* aros de "aquí" en cada zona */}
        {[[540, 1500, 1], [130, 1400, 2], [920, 1340, 3]].map(([cx, cy, k], i) => f > t[k] && <circle key={i} cx={cx} cy={cy} r={110 + Math.sin(f / 4) * 8} fill="none" stroke="#ffd23f" strokeWidth={8} strokeDasharray="20 12" />)}
        <Salmonela x={760} y={1080} s={0.7 * pop(f, t[0])} seed={1} />
        {Array.from({ length: 5 }).map((_, i) => { const p = ((f / 40 + i / 5) % 1); const tx = [130, 920, 400, 700, 200][i]; return <GotaBacteria key={i} x={lin(p, [0, 1], [570, tx])} y={1320 - Math.sin(p * Math.PI) * 220 + p * 60} s={0.3} c={COLB[i % 4]} seed={i} />; })}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Ni el agua, ni el limón, ni el vinagre matan esas bacterias.
  const f = useCurrentFrame();
  const t = [7, 30, 53];
  const rebota = (t0: number) => { const d = f - t0; if (d < 0) return [-400, 0]; const p = Math.min(1, d / 14); return d < 14 ? [lin(p, [0, 1], [-200, 380]), 0] : [380 - (d - 14) * 18, -(d - 14) * 14]; };
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={620} cy={1080} s={ip(f, [0, 122], [1.6, 1.45])}>
        <TejidoCuerpo tono={0} frio={0.3}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#2a6a5a" opacity={0.35} />
          {/* escudo-burbuja de bacterias riéndose */}
          <circle cx={720} cy={1080} r={300} fill="#bfe8ff" opacity={0.15} stroke="#bfe8ff" strokeWidth={8} strokeOpacity={0.5} />
          {[[640, 980], [800, 1000], [700, 1160], [860, 1170], [600, 1150]].map(([bx, by], i) => <Bacteria key={i} x={bx} y={by} s={0.6} c={COLB[i % 4]} ojos="feliz" boca="grande" baila={0.6} seed={i} />)}
          <Salmonela x={760} y={860} s={0.6} rie seed={2} />
          {/* proyectiles que rebotan */}
          {(() => { const [x, y] = rebota(t[0]); return <g transform={`translate(${x},${1000 + y})`}>{[0, 1, 2].map((k) => <Gota key={k} x={k * 40} y={k * 20} s={1.6} />)}</g>; })()}
          {(() => { const [x, y] = rebota(t[1]); return <Limon x={x} y={1100 + y} s={1} r={f * 6} />; })()}
          {(() => { const [x, y] = rebota(t[2]); return <Vinagre x={x} y={1200 + y} s={0.9} r={-f * 4} />; })()}
          {[t[0], t[1], t[2]].map((t0, i) => f > t0 + 12 && f < t0 + 22 && <circle key={i} cx={420} cy={1000 + i * 100} r={60} fill="#fff" opacity={0.6} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Lo que sí funciona es cocinarlo bien, hasta setenta y cuatro grados por dentro.
  const f = useCurrentFrame();
  const coc = ip(f, [20, 110], [0, 1]);
  const v = ip(f, [60, 105], [0.2, 0.78]);
  const n = Math.round(lin(f, [60, 105], [20, 74]));
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 155], [1180, 1100])} s={ip(f, [0, 155], [1.35, 1.15])}>
        <CocinaRosa barraY={1460} tarja={false}>
          {/* estufa */}
          <rect x={160} y={1360} width={760} height={110} rx={14} fill="#2a2a36" {...P} />
        </CocinaRosa>
        <Sarten x={540} y={1250} s={1.1} />
        <Pollo x={540} y={1210} s={0.75} cocido={coc} />
        {/* bacterias que huyen y se desvanecen */}
        {[0, 1, 2, 3].map((k) => <Bacteria key={k} x={360 + k * 120 + coc * (k - 1.5) * 200} y={1120 - coc * 200} s={0.3} c={COLB[k]} ojos="susto" boca="o" seed={k} />)}
        <TermoCocina x={640} y={980} s={0.95} v={v} r={20} />
        {f > 60 && <Cifra x={340} y={830} texto={`${n}°`} s={0.75} />}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Así que, abuela, con todo respeto: el pollo no se baña, se cocina.
  const f = useCurrentFrame();
  const guino = f > 140;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 212], [540, 560])} cy={ip(f, [0, 212], [1100, 1060])} s={ip(f, [0, 80, 212], [1.0, 1.2, 1.35])}>
        <CocinaRosa barraY={1440} tarja={false}>
          <Persona r={ROSA} x={330} y={1200} s={0.85} cabeza={{ boca: f > 70 ? 'sonrisa' : 'o', cejas: f > 70 ? 'normal' : 'arriba', mira: [1, 0] }}
            brazoD={{ e: [210, 100], m: [260, 0], mano: 'abierta' }} />
          <Persona r={CHEMA} x={790} y={1210} s={0.85} cabeza={{ boca: guino ? 'grande' : 'sonrisa', cejas: guino ? 'picaro' : 'normal', mira: guino ? [0, 0] : [-1, 0], ojoGuino: guino && f < 195 }}
            brazoI={{ e: [-210, 60], m: [-230, -80], mano: 'puño' }} brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
        </CocinaRosa>
        <Sarten x={560} y={1360} s={0.75} />
        <Pollo x={560} y={1320} s={0.5} cocido={1} cara lentes boca="grande" />
        {[0, 1, 2].map((k) => <path key={k} transform={`translate(${470 + k * 90},${1220 - ((f * 2 + k * 20) % 60)}) scale(0.5)`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff" />)}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [117, P2, 'barrido'], [208, P3, 'zoom'], [396, P4, 'iris'], [557, P5, 'fundido'], [713, P6, 'barrido'],
  [899, P7, 'destello'], [1021, P8, 'zoom'], [1176, P9, 'destello'],
];
const CLAVES = ['limpia', 'bacterias', 'terminan', 'trescientas', 'sesenta', 'catorce', 'salmonela', 'vinagre', 'setenta', 'cocina'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
