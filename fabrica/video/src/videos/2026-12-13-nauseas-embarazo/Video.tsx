/**
 * Las náuseas del embarazo te las manda tu bebé (2026-12-13, guion del usuario) — 56,3 s + remate
 * v2 «más ilustrativo» (pedido del usuario): 26 planos de 1-4 s, cada trozo de frase ilustrado literalmente,
 * escenarios distintos (recámara de mañana, consultorio de ginecóloga con ultrasonido, comedor, cocina con olores,
 * baño, cafetería) e infografías A COLOR (útero en corte con placenta y vellosidades, ruta por la sangre en una silueta,
 * cerebro en corte con el «detector de venenos» como caseta con sirena, dona de porcentaje, gráfica antes/embarazo).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Vale embarazada. Secundarias: la Dra. Lupe y Sofi.
 * Fuente: Fejzo y col., Nature 2023/2024 (GDF15 fetal-placentario; GFRAL en el área postrema). Ver fuentes.md.
 * Nada explícito: el bebé es una silueta simple; el vómito solo se sugiere (cubeta, escusado de lado, cara verde).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Estomago } from '../../lib/Cuerpo';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Comedor, Recamara } from '../../lib/Escenarios';
import { Cocina } from '../../lib/Lugares';
import { Bano } from '../../lib/Escenas2';
import { Cobija } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1744;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE: Rasgos = { ...REPARTO.deportista, ropa: 'sudadera', color: '#9ad0e8', colorS: '#78b0c8', color2: '#f4f1ea', manga: 'larga', extras: [] };
const VALE_VERDE: Rasgos = { ...VALE, piel: '#c8d89a', pielS: '#a8b878', cachete: '#b8c878' };
const VALE_PIJAMA: Rasgos = { ...VALE_VERDE, ropa: 'playera', color: '#c8a0e8', colorS: '#a880c8', manga: 'corta' };
const SOFI: Rasgos = { ...REPARTO.pareja, ropa: 'sudadera', color: '#f59ac0', colorS: '#d87aa0', color2: '#f4f1ea', manga: 'larga' };
const LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const panzaI = { e: [-220, 220] as [number, number], m: [-90, 330] as [number, number], mano: 'abierta' as const };
const bocaD = { e: [220, 60] as [number, number], m: [40, -110] as [number, number], mano: 'abierta' as const };
const PANZA = 1;
const AZUL: [string, string] = ['#3a6aa8', '#0e1c3a'];
const MORADO: [string, string] = ['#7a3a8a', '#1c0a26'];
const TEAL: [string, string] = ['#2a7a72', '#06201c'];
const NARANJA: [string, string] = ['#b0603a', '#2a1006'];
const ROSA: [string, string] = ['#b04a6a', '#2a0a16'];

// ---------- utilería propia ----------
/** Fondo de infografía a color: viñeta (Stage) + puntitos */
const Info: React.FC<{ c: [string, string]; cx: number; cy: number; s: number; children: React.ReactNode }> = ({ c, cx, cy, s, children }) => (
  <Stage colores={c} bokeh={false}>
    {Array.from({ length: 19 }).map((_, i) => Array.from({ length: 33 }).map((_, j) => <circle key={i + '-' + j} cx={30 + i * 56} cy={30 + j * 58} r={3} fill="#fff" opacity={0.06} />))}
    <Cam cx={cx} cy={cy} s={s}>{children}</Cam>
  </Stage>
);

/** Número de paso en círculo amarillo */
const Paso: React.FC<{ x: number; y: number; n: number; o?: number; s?: number }> = ({ x, y, n, o = 1, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * o})`} opacity={o}>
    <circle r={44} fill="#ffd23f" {...P} />
    <text y={18} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={52} fill={INK}>{n}</text>
  </g>
);

/** Flecha animada (trazo que se dibuja + punta) */
const Flecha: React.FC<{ d: string; t: number; c?: string; len?: number; fin: [number, number]; ang: number }> = ({ d, t, c = '#ffd23f', len = 1400, fin, ang }) => (
  <g opacity={t > 0 ? 1 : 0}>
    <path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - t)} />
    <path d={d} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - t)} />
    {t > 0.97 && <path transform={`translate(${fin[0]},${fin[1]}) rotate(${ang})`} d="M0,0 L-46,-26 L-38,0 L-46,26 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
  </g>
);

/** Molécula GDF15: cápsula morada con ojitos */
const GDF: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-34} y={-18} width={68} height={36} rx={18} fill="#9a5ad8" stroke={INK} strokeWidth={5} />
    <rect x={0} y={-18} width={34} height={36} rx={18} fill="#c89aff" stroke={INK} strokeWidth={5} />
    <ellipse cx={-16} cy={-8} rx={9} ry={4} fill="#fff" opacity={0.7} />
    <circle cx={-8} cy={2} r={4} fill={INK} /><circle cx={8} cy={2} r={4} fill={INK} />
  </g>
);

/** Sobre (mensaje) */
const Sobre: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#fff6e0" stroke={INK} strokeWidth={5} />
    <path d="M-60,-40 L0,8 L60,-40" fill="none" stroke={INK} strokeWidth={5} />
    <path d="M0,18 C-14,6 -10,-8 0,-2 C10,-8 14,6 0,18 Z" fill="#ff5a7a" stroke={INK} strokeWidth={3} />
  </g>
);

/** Silueta simple de bebé */
const Bebe: React.FC<{ x: number; y: number; s?: number; r?: number; brazo?: number }> = ({ x, y, s = 1, r = 0, brazo = 0 }) => (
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
const Utero: React.FC<{ x: number; y: number; s?: number; mol?: number; sobres?: number; brazo?: number; resalta?: number }> = ({ x, y, s = 1, mol = 0, sobres = 0, brazo = 0, resalta = 0 }) => {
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
      <Bebe x={-20} y={110} s={1.9} r={-10} brazo={brazo} />
      {/* moléculas que salen de la placenta hacia los vasos de mamá */}
      {mol > 0 && Array.from({ length: 8 }).map((_, i) => {
        const t = ((f / 45 + i / 8) % 1);
        const px = 90 + (rnd(i) - 0.5) * 160 + t * (200 + rnd(i + 3) * 120), py = -250 - t * (120 + rnd(i + 7) * 60);
        return <GDF key={i} x={px} y={py} s={0.75 * mol} r={f * 4 + i * 45} o={t < 0.9 ? 1 : (1 - t) * 10} />;
      })}
      {sobres > 0 && Array.from({ length: 3 }).map((_, i) => {
        const t = ((f / 40 + i / 3) % 1);
        return <Sobre key={i} x={60 + t * 260} y={-60 - t * 420} s={0.6 * sobres} r={-10 + t * 30} />;
      })}
    </g>
  );
};

/** Silueta de mujer embarazada de perfil (para la ruta por la sangre) */
const Silueta: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}>
    <path d="M500,520 C420,520 400,600 420,660 C430,700 460,720 470,740 L460,800 C380,830 360,900 370,1000 L380,1120 C390,1200 420,1270 440,1320 L430,1700 L520,1700 L540,1380 L580,1700 L670,1700 L640,1330 C700,1310 770,1260 790,1180 C810,1090 760,1000 690,960 L660,880 C650,820 600,800 560,790 L570,740 C600,720 620,690 620,640 C620,560 580,520 500,520 Z"
      fill="#ffe2d4" fillOpacity={0.85} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {/* cerebro y tronco */}
    <path d="M440,610 C440,560 480,545 515,550 C560,548 590,575 588,615 C586,650 560,660 530,658 L520,690 L505,690 L500,660 C460,660 440,640 440,610 Z" fill="#f59ac0" stroke={INK} strokeWidth={5} />
    <path d="M460,600 q20,-20 40,0 q20,-20 40,0 M470,630 q20,-14 40,0" fill="none" stroke="#c2557f" strokeWidth={4} />
    {/* corazón */}
    <path d="M520,930 C490,900 470,930 490,955 L525,990 L560,955 C580,930 560,900 530,925 Z" fill="#e8453a" stroke={INK} strokeWidth={4} />
    {/* útero con bebé */}
    <ellipse cx={680} cy={1150} rx={95} ry={110} fill="#f6b8c6" stroke={INK} strokeWidth={6} />
    <Bebe x={675} y={1165} s={0.85} />
  </g>
);

/** Cerebro en corte (lado) con tronco; la «caseta» del área postrema con sirena */
const CerebroCorte: React.FC<{ x: number; y: number; s?: number; sirena?: number; entrada?: number }> = ({ x, y, s = 1, sirena = 0, entrada = 0 }) => {
  const f = useCurrentFrame();
  const b = sirena * (0.5 + 0.5 * Math.abs(Math.sin(f / 3)));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {sirena > 0 && <g opacity={b}>{[-1, 1].map((sg) => <path key={sg} d={`M60,140 L${60 + sg * 520},-60 L${60 + sg * 520},360 Z`} fill="#ff3a4a" opacity={0.25} />)}</g>}
      {/* tronco */}
      <path d="M0,150 C10,260 20,380 30,520 L110,520 C110,380 110,260 120,150 Z" fill="#f2a8c6" stroke={INK} strokeWidth={7} />
      {/* cerebelo */}
      <path d="M120,120 C200,110 290,150 280,230 C270,290 180,300 130,260 Z" fill="#e07aa4" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M140,${150 + i * 26} Q210,${140 + i * 30} 270,${170 + i * 22}`} fill="none" stroke="#b04a7a" strokeWidth={4} />)}
      {/* hemisferio */}
      <path d="M-330,60 C-380,-120 -250,-300 -40,-300 C160,-300 300,-200 300,-30 C300,90 220,140 120,130 C60,170 -20,160 -60,140 C-160,170 -300,150 -330,60 Z" fill="#f59ac0" stroke={INK} strokeWidth={8} />
      {['M-280,0 q40,-60 90,-20 q40,-70 100,-30', 'M-200,-160 q50,-50 110,-10 q60,-50 120,0', 'M-60,-240 q40,-30 90,0', 'M60,-120 q50,-40 110,0 q30,-20 70,10', 'M-180,90 q60,-40 120,0 q50,-30 110,10'].map((d, i) => <path key={i} d={d} fill="none" stroke="#c2557f" strokeWidth={7} strokeLinecap="round" />)}
      <ellipse cx={-150} cy={-200} rx={80} ry={30} fill="#fff" opacity={0.4} transform="rotate(-20,-150,-200)" />
      {/* caseta de vigilancia (área postrema) */}
      <g transform={`translate(150,330) scale(${0.9 + entrada * 0.1})`}>
        <rect x={-70} y={-60} width={140} height={110} rx={10} fill="#f4d088" stroke={INK} strokeWidth={6} />
        <path d="M-90,-60 L0,-120 L90,-60 Z" fill="#e8453a" stroke={INK} strokeWidth={6} />
        <rect x={-40} y={-36} width={80} height={50} rx={8} fill="#bfe3f5" stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={-12} r={16} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={4 + Math.sin(f / 10) * 6} cy={-12} r={7} fill={INK} />
        <g transform="translate(0,-130)">
          <rect x={-30} y={10} width={60} height={18} rx={4} fill="#3a3a48" stroke={INK} strokeWidth={4} />
          <path d="M-24,10 L-24,-16 Q0,-50 24,-16 L24,10 Z" fill={sirena > 0 ? '#ff3a4a' : '#8a3a44'} stroke={INK} strokeWidth={5} />
          {sirena > 0 && <circle r={60} cy={-10} fill="#ff5a6a" opacity={0.3 * b} />}
        </g>
      </g>
    </g>
  );
};

/** Ícono redondo de síntoma */
const Sintoma: React.FC<{ x: number; y: number; t: 'nausea' | 'plato' | 'nariz' | 'cubeta'; o?: number; on?: boolean }> = ({ x, y, t, o = 1, on = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${o})`} opacity={o}>
      <circle r={84} fill={on ? '#fff6e0' : '#c8c8d0'} stroke={INK} strokeWidth={7} />
      {t === 'nausea' && <g><circle r={44} fill="#c8d89a" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} transform={`rotate(${f * 6 + i * 120})`} d="M50,0 q8,-10 16,0" fill="none" stroke="#5a9a3a" strokeWidth={6} />)}<path d="M-14,14 q14,-10 28,0" fill="none" stroke={INK} strokeWidth={5} /><circle cx={-14} cy={-8} r={5} fill={INK} /><circle cx={14} cy={-8} r={5} fill={INK} /></g>}
      {t === 'plato' && <g><ellipse rx={56} ry={30} fill="#fff" stroke={INK} strokeWidth={5} /><ellipse cy={-6} rx={30} ry={14} fill="#e0a040" stroke={INK} strokeWidth={4} /><path d="M-50,-50 L50,50 M50,-50 L-50,50" stroke="#ff3a4a" strokeWidth={12} strokeLinecap="round" /></g>}
      {t === 'nariz' && <g><path d="M-10,-40 Q-30,10 -20,30 Q0,40 20,30 Q10,0 -10,-40 Z" fill="#f1b38a" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M${30 + i * 14},${10 - i * 10} q12,-14 0,-28 q-12,-14 0,-28`} fill="none" stroke="#7a9a3a" strokeWidth={6} strokeLinecap="round" />)}</g>}
      {t === 'cubeta' && <g><path d="M-46,-30 L46,-30 L36,46 L-36,46 Z" fill="#6ec8ff" stroke={INK} strokeWidth={5} /><path d="M-46,-30 Q0,-80 46,-30" fill="none" stroke={INK} strokeWidth={5} /></g>}
    </g>
  );
};

/** Taza de café humeante */
const Cafe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 30},-70 q-16,-24 0,-48 q16,-24 0,-48`} fill="none" stroke="#e8e8f0" strokeWidth={8} strokeLinecap="round" opacity={0.7} transform={`translate(0,${-((f * 2 + i * 15) % 30)})`} />)}
      <path d="M-70,-60 L70,-60 L56,60 Q0,76 -56,60 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} />
      <path d="M70,-30 Q120,-20 100,30 Q90,50 60,40" fill="none" stroke={INK} strokeWidth={10} />
      <ellipse cx={0} cy={-60} rx={70} ry={14} fill="#6a3a1e" stroke={INK} strokeWidth={5} />
      <path d="M-30,10 C-40,-6 -26,-20 -14,-8 C-2,-20 12,-6 2,10 L-14,24 Z" fill="#c8a080" opacity={0.6} />
    </g>
  );
};

/** Cafetería: pared de ladrillo, pizarrón con íconos, barra con cafetera, lámparas colgantes, ventana */
const Cafeteria: React.FC<{ children?: React.ReactNode; mesaY?: number }> = ({ children, mesaY = 1420 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#6a3e2c" />
      {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 160 + (r % 2) * 80} y={-200 + r * 70} width={150} height={60} rx={6} fill="#7a4a34" opacity={0.7} />))}
      {/* pizarrón */}
      <rect x={560} y={520} width={420} height={300} rx={14} fill="#2a3a32" stroke="#8a5a3a" strokeWidth={16} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${640 + i * 130},640)`}><path d="M-30,-20 L30,-20 L24,30 L-24,30 Z" fill="none" stroke="#fff" strokeWidth={5} /><path d="M30,-6 q20,6 0,22" fill="none" stroke="#fff" strokeWidth={5} /></g>)}
      {[0, 1, 2].map((i) => <rect key={'l' + i} x={600} y={720 + i * 26} width={260 - i * 50} height={10} rx={5} fill="#fff" opacity={0.6} />)}
      {/* ventana */}
      <rect x={80} y={520} width={330} height={380} rx={14} fill="#bfe3f5" stroke={INK} strokeWidth={8} />
      <rect x={80} y={700} width={330} height={12} fill={INK} /><rect x={240} y={520} width={12} height={380} fill={INK} />
      <circle cx={170} cy={600} r={40} fill="#ffe26a" stroke={INK} strokeWidth={5} />
      {/* lámparas */}
      {[300, 780].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 30 + i) * 2},${x},300)`}><line x1={x} y1={300} x2={x} y2={460} stroke={INK} strokeWidth={6} /><path d={`M${x - 60},500 L${x + 60},500 L${x + 36},450 L${x - 36},450 Z`} fill="#3a7a5a" {...P} /><ellipse cx={x} cy={510} rx={24} ry={10} fill="#fff6c0" /></g>)}
      {/* barra con cafetera */}
      <rect x={560} y={960} width={520} height={60} rx={10} fill="#c8a070" {...P} />
      <rect x={760} y={860} width={160} height={100} rx={12} fill="#c8ccd8" {...P} />
      <rect x={790} y={890} width={40} height={30} rx={6} fill="#3a3a48" />
      {children}
      {/* mesa */}
      <rect x={-200} y={mesaY} width={1480} height={50} rx={14} fill="#a8703a" {...P} />
      <rect x={-200} y={mesaY + 50} width={1480} height={600} fill="#5a3424" {...P} />
    </g>
  );
};

/** Estufa con sartén (ajo y pescado) y ondas de olor */
const Estufa: React.FC<{ x: number; y: number; s?: number; olor?: number }> = ({ x, y, s = 1, olor = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={0} width={400} height={40} rx={10} fill="#5a5a6a" {...P} />
      {[-90, 90].map((dx) => <ellipse key={dx} cx={dx} cy={4} rx={60} ry={12} fill="#3a3a48" stroke={INK} strokeWidth={4} />)}
      <ellipse cx={-90} cy={-10} rx={120} ry={34} fill="#3a3a48" {...P} />
      <rect x={-260} y={-22} width={110} height={22} rx={10} fill="#3a3a48" stroke={INK} strokeWidth={5} />
      {/* pescado */}
      <g transform="translate(-90,-24)">
        <path d="M-70,0 Q-20,-30 40,0 Q-20,30 -70,0 Z" fill="#a8b8c8" stroke={INK} strokeWidth={4} />
        <path d="M40,0 L70,-22 L70,22 Z" fill="#a8b8c8" stroke={INK} strokeWidth={4} />
        <circle cx={-46} cy={-4} r={5} fill={INK} />
      </g>
      {/* ajos */}
      {[60, 110].map((dx) => <g key={dx} transform={`translate(${dx},-24)`}><path d="M0,-30 C24,-26 26,10 0,12 C-26,10 -24,-26 0,-30 Z" fill="#f4f1ea" stroke={INK} strokeWidth={4} /><path d="M0,-30 L0,-44" stroke={INK} strokeWidth={4} /></g>)}
      {olor > 0 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${-150 + i * 70},-60 q-22,-30 0,-60 q22,-30 0,-60 q-22,-30 0,-60`} fill="none" stroke="#8ab83a" strokeWidth={10} strokeLinecap="round" opacity={olor * 0.8}
        transform={`translate(${Math.sin(f / 8 + i) * 8},${-((f * 2 + i * 20) % 50)})`} />)}
    </g>
  );
};

/** Escusado de lado (sugerido) y cubeta */
const Escusado: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={60} y={-260} width={110} height={200} rx={14} fill="#f4f6f8" {...P} />
    <path d="M-150,-60 L170,-60 L170,-20 Q150,120 20,140 L-10,260 L-110,260 L-90,120 Q-150,60 -150,-60 Z" fill="#f4f6f8" {...P} />
    <ellipse cx={0} cy={-60} rx={160} ry={26} fill="#dfe6ee" stroke={INK} strokeWidth={6} />
    <ellipse cx={-50} cy={20} rx={50} ry={20} fill="#fff" opacity={0.7} />
  </g>
);

/** Dona de porcentaje: bebé vs mamá */
const Dona: React.FC<{ x: number; y: number; t: number; destaca?: number }> = ({ x, y, t, destaca = 0 }) => {
  const R = 230, C = 2 * Math.PI * R;
  const pb = 0.92 * t;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={R} fill="none" stroke={INK} strokeWidth={96} />
      <circle r={R} fill="none" stroke="#f6b8c6" strokeWidth={80} />
      <circle r={R} fill="none" stroke="#9a5ad8" strokeWidth={80} strokeDasharray={`${C * pb} ${C}`} transform="rotate(-90)" />
      {destaca > 0 && <circle r={R} fill="none" stroke="#ffd23f" strokeWidth={22} strokeDasharray={`${C * 0.08} ${C}`} transform={`rotate(${-90 + 360 * 0.92})`} opacity={destaca} />}
      <circle r={180} fill="#fff6e0" stroke={INK} strokeWidth={6} />
      <Bebe x={10} y={20} s={1.6} />
    </g>
  );
};

/** Gráfica de líneas: nivel de GDF15 antes y durante el embarazo (Vale baja→alta, Sofi alta siempre) */
const Grafica: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const L = 1200;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-420} y={-330} width={840} height={600} rx={24} fill="#fff6e0" stroke={INK} strokeWidth={7} />
      <line x1={-340} y1={200} x2={360} y2={200} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={-340} y1={200} x2={-340} y2={-270} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={-270} x2={0} y2={200} stroke="#8a8aa0" strokeWidth={5} strokeDasharray="16 12" />
      <text x={-170} y={250} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={38} fill={INK}>Antes</text>
      <text x={180} y={250} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={38} fill={INK}>Embarazo</text>
      {/* Sofi: alta siempre */}
      <path d="M-330,-150 C-200,-160 -100,-140 0,-150 C100,-170 200,-190 350,-200" fill="none" stroke="#f59ac0" strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - t)} />
      {/* Vale: baja antes, se dispara */}
      <path d="M-330,150 C-200,145 -100,150 0,140 C60,60 120,-120 350,-170" fill="none" stroke="#5aa8e0" strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - t)} />
      {t > 0.95 && <g><circle cx={350} cy={-200} r={16} fill="#f59ac0" stroke={INK} strokeWidth={4} /><circle cx={350} cy={-170} r={16} fill="#5aa8e0" stroke={INK} strokeWidth={4} /></g>}
      <GDF x={-300} y={-240} s={0.9} />
    </g>
  );
};

/** Medidor (semicírculo) con aguja v 0..1 */
const Medidor: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const a = Math.PI * (1 - v);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-130,0 A130,130 0 0 1 130,0 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} />
      <path d="M-110,0 A110,110 0 0 1 -55,-95" fill="none" stroke="#7ed957" strokeWidth={22} />
      <path d="M-55,-95 A110,110 0 0 1 55,-95" fill="none" stroke="#ffd23f" strokeWidth={22} />
      <path d="M55,-95 A110,110 0 0 1 110,0" fill="none" stroke="#ff5a4a" strokeWidth={22} />
      <line x1={0} y1={0} x2={Math.cos(a) * 100} y2={-Math.sin(a) * 100} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle r={14} fill={INK} />
    </g>
  );
};

/** Calendario de semanas (cifras 1-12) */
const Semanas: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-360} y={-300} width={720} height={560} rx={24} fill="#fff6e0" stroke={INK} strokeWidth={7} />
    <rect x={-360} y={-300} width={720} height={100} rx={24} fill="#e8453a" stroke={INK} strokeWidth={7} />
    {[-220, 220].map((dx) => <rect key={dx} x={dx - 14} y={-330} width={28} height={70} rx={10} fill="#5a5a6a" stroke={INK} strokeWidth={5} />)}
    {Array.from({ length: 12 }).map((_, i) => {
      const cx = -260 + (i % 4) * 173, cy = -130 + Math.floor(i / 4) * 130;
      const on = t * 12 > i;
      return (
        <g key={i}>
          <rect x={cx - 70} y={cy - 50} width={140} height={100} rx={14} fill={on ? '#c89aff' : '#fff'} stroke={INK} strokeWidth={5} />
          <text x={cx} y={cy + 18} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={48} fill={INK}>{i + 1}</text>
        </g>
      );
    })}
  </g>
);

/** Ultrasonido: monitor con imagen del bebé */
const Ultrasonido: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-20} y={150} width={40} height={300} fill="#5a5a6a" {...P} strokeWidth={5} />
      <rect x={-150} y={420} width={300} height={40} rx={12} fill="#5a5a6a" {...P} strokeWidth={5} />
      <rect x={-230} y={-170} width={460} height={330} rx={24} fill="#3a3a48" {...P} />
      <rect x={-205} y={-145} width={410} height={280} rx={12} fill="#0b0e1e" />
      <path d="M0,-130 L180,120 Q0,150 -180,120 Z" fill="#3a4050" />
      <g opacity={0.85}><Bebe x={0} y={30} s={1.1} /></g>
      <line x1={-180} y1={-130 + ((f * 4) % 260)} x2={180} y2={-130 + ((f * 4) % 260)} stroke="#7affd9" strokeWidth={3} opacity={0.5} />
    </g>
  );
};

/** Ícono de compartir */
const Compartir: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={80} fill="#3fb85a" {...P} />
    <circle cx={-28} cy={0} r={14} fill="#fff" /><circle cx={28} cy={-30} r={14} fill="#fff" /><circle cx={28} cy={30} r={14} fill="#fff" />
    <path d="M-28,0 L28,-30 M-28,0 L28,30" stroke="#fff" strokeWidth={8} />
  </g>
);

/** Ruta por la silueta: punto en la curva útero → corazón → cerebro */
const RUTA = 'M680,1150 C760,1060 640,990 540,960 C470,930 470,800 505,690';
const puntoRuta = (t: number): [number, number] => {
  // aproximación: dos cúbicas
  const cub = (p0: number[], p1: number[], p2: number[], p3: number[], u: number) => [0, 1].map((k) => (1 - u) ** 3 * p0[k] + 3 * (1 - u) ** 2 * u * p1[k] + 3 * (1 - u) * u * u * p2[k] + u ** 3 * p3[k]) as [number, number];
  return t < 0.5 ? cub([680, 1150], [760, 1060], [640, 990], [540, 960], t * 2) : cub([540, 960], [470, 930], [470, 800], [505, 690], (t - 0.5) * 2);
};

// =============== planos ===============
const P1: React.FC = () => { // Las náuseas del embarazo
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 15 ? 3 : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 20, 39], [900, 1040, 1030]) + sy} s={ip(f, [0, 20, 39], [1.9, 1.15, 1.18])}>
        <Recamara hora={0.15} camaY={1350}>
          <Persona r={VALE_PIJAMA} x={540} y={1200} s={0.8} panza={PANZA}
            cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.35, sudor: 1, mejillasLlenas: 0.5 }} brazoI={panzaI} brazoD={bocaD} />
          <Cobija y={1450} c="#c87aa0" />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(540,${930 - i * 8}) rotate(${f * 8 + i * 120})`} d="M70,0 q10,-14 20,0 q10,14 20,0" fill="none" stroke="#7ed957" strokeWidth={7} strokeLinecap="round" />)}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // no las provoca tu cuerpo:
  const f = useCurrentFrame();
  return (
    <Info c={AZUL} cx={540} cy={1080} s={ip(f, [0, 54], [1.05, 1.12])}>
      <Persona r={VALE_VERDE} x={330} y={1250} s={0.72} panza={PANZA} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={panzaI}
        brazoD={{ e: [220, 100], m: [40, 120], mano: 'señala', rot: -100 }} />
      {/* ícono de cuerpo con ✗ */}
      <g transform={`translate(800,1100) scale(${pop(f, 8)})`}>
        <circle cx={0} cy={-150} r={60} fill="#ffe2d4" stroke={INK} strokeWidth={7} />
        <path d="M-90,-70 L90,-70 L70,160 L-70,160 Z" fill="#ffe2d4" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-150,-200 L150,200 M150,-200 L-150,200" stroke="#ff3a4a" strokeWidth={30} strokeLinecap="round" opacity={pop(f, 22)} />
      </g>
      <Impacto x={800} y={1100} t={(f - 22) / 16} r={220} c="#ffe08a" />
    </Info>
  );
};

const P3: React.FC = () => { // te las manda tu bebé.
  const f = useCurrentFrame();
  return (
    <Info c={ROSA} cx={540} cy={ip(f, [0, 52], [1200, 1100])} s={ip(f, [0, 20, 52], [2.2, 1.05, 1.1])}>
      <Utero x={540} y={1150} s={1.15} sobres={pop(f, 12)} brazo={Math.abs(Math.sin(f / 5))} />
      <Callout x={500} y={1290} tx={260} ty={1580} t="Tu bebé" o={pop(f, 15)} />
    </Info>
  );
};

const P4: React.FC = () => { // Desde las primeras semanas,
  const f = useCurrentFrame();
  return (
    <Info c={MORADO} cx={540} cy={1080} s={ip(f, [0, 41], [1.0, 1.08])}>
      <Semanas x={540} y={1060} t={lin(f, [4, 38], [0, 0.34])} />
      <g transform={`translate(860,1400) scale(${0.6 + lin(f, [0, 41], [0, 0.4])})`}><Bebe x={0} y={0} s={0.8} /></g>
    </Info>
  );
};

const P5: React.FC = () => { // la placenta suelta en tu sangre una hormona
  const f = useCurrentFrame();
  return (
    <Info c={ROSA} cx={ip(f, [0, 88], [620, 660])} cy={ip(f, [0, 88], [920, 880])} s={ip(f, [0, 88], [1.5, 1.65])}>
      <Utero x={540} y={1150} s={1.15} mol={pop(f, 10)} resalta={pop(f, 4)} />
      <Callout x={640} y={900} tx={560} ty={1240} t="Placenta" o={pop(f, 8)} s={0.7} />
      <Callout x={860} y={770} tx={700} ty={640} t="Sangre de mamá" o={pop(f, 40)} s={0.6} />
    </Info>
  );
};

const P6: React.FC = () => { // llamada GDF15.
  const f = useCurrentFrame();
  return (
    <Info c={MORADO} cx={540} cy={1080} s={ip(f, [0, 27], [1.15, 1.05])}>
      <GDF x={540} y={1060} s={4.2 * pop(f, 0, 8, 200)} r={Math.sin(f / 5) * 8} />
      {[0, 1, 2, 3, 4, 5].map((i) => <GDF key={i} x={540 + Math.cos(i + f / 15) * 340} y={1080 + Math.sin(i + f / 15) * 260} s={0.9 * pop(f, 6 + i * 2)} r={f * 4 + i * 60} />)}
      <Callout x={600} y={1000} tx={660} ty={760} t="GDF15" o={pop(f, 6)} s={1.3} />
      <Impacto x={540} y={1060} t={(f - 2) / 16} r={260} c="#e8d0ff" />
    </Info>
  );
};

const P7: React.FC = () => { // Y ojo con esto:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 63], [600, 640])} cy={ip(f, [0, 63], [1060, 1000])} s={ip(f, [0, 63], [1.1, 1.3])}>
        <Consultorio piso={1640}>
          <Ultrasonido x={280} y={1030} s={0.85} />
          <Persona r={LUPE} x={760} y={1340} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.4, 0] }}
            brazoI={{ e: [-220, 60], m: [-60, -150], mano: 'señala', rot: -20 }} brazoD={{ e: [220, 60], m: [300, -60], mano: 'abierta' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // la placenta es tejido del bebé,
  const f = useCurrentFrame();
  const g = pop(f, 20);
  return (
    <Info c={TEAL} cx={540} cy={1100} s={ip(f, [0, 72], [1.0, 1.08])}>
      <Utero x={540} y={1150} s={1.15} resalta={0} />
      {/* contorno punteado que une bebé + cordón + placenta */}
      <path d="M300,1230 C240,1060 340,840 560,780 C760,720 860,800 820,900 C780,980 700,1000 680,1100 C660,1300 520,1420 400,1380 C330,1360 310,1300 300,1230 Z"
        fill="#ffd23f" fillOpacity={0.12 * g} stroke="#ffd23f" strokeWidth={10} strokeDasharray="24 16" strokeDashoffset={-f * 3} opacity={g} />
      <Callout x={760} y={830} tx={800} ty={600} t="Del bebé" o={g} />
    </Info>
  );
};

const P9: React.FC = () => { // así que casi toda esa hormona viene de él, no de ti.
  const f = useCurrentFrame();
  return (
    <Info c={MORADO} cx={540} cy={1080} s={ip(f, [0, 114], [1.0, 1.06])}>
      <Dona x={540} y={1080} t={lin(f, [5, 60], [0, 1])} destaca={pop(f, 80)} />
      <Callout x={300} y={980} tx={200} ty={700} t="Bebé" o={pop(f, 30)} />
      <Callout x={600} y={855} tx={820} ty={700} t="Mamá" o={pop(f, 80)} />
      <Impacto x={600} y={855} t={(f - 80) / 16} r={90} c="#ffd23f" />
    </Info>
  );
};

const P10: React.FC = () => { // La sangre la lleva hasta una zona del cerebro
  const f = useCurrentFrame();
  const t = lin(f, [5, 60], [0, 1]);
  return (
    <Info c={AZUL} cx={560} cy={1010} s={ip(f, [0, 70], [1.0, 1.05])}>
      <Silueta />
      <path d={RUTA} fill="none" stroke="#c8303e" strokeWidth={26} strokeLinecap="round" opacity={0.5} />
      <Flecha d={RUTA} t={t} c="#ffd23f" len={800} fin={[505, 690]} ang={-80} />
      {[0, 1, 2, 3].map((i) => { const u = Math.max(0, Math.min(1, t * 1.1 - i * 0.12)); const [px, py] = puntoRuta(u); return u > 0 ? <GDF key={i} x={px} y={py} s={0.6} r={f * 5 + i * 30} /> : null; })}
      <Paso x={810} y={1150} n={1} o={pop(f, 2)} />
      <Paso x={640} y={940} n={2} o={pop(f, 25)} />
      <Paso x={650} y={640} n={3} o={pop(f, 50)} />
    </Info>
  );
};

const P11: React.FC = () => { // que funciona como detector de venenos,
  const f = useCurrentFrame();
  return (
    <Info c={TEAL} cx={ip(f, [0, 74], [540, 640])} cy={ip(f, [0, 74], [1000, 1180])} s={ip(f, [0, 74], [1.0, 1.35])}>
      <CerebroCorte x={480} y={980} s={1.1} />
      <Callout x={645} y={1300} tx={680} ty={1520} t="Detector de venenos" o={pop(f, 30)} s={0.62} />
    </Info>
  );
};

const P12: React.FC = () => { // una alarma que está hecha para avisarte si algo malo entró a tu cuerpo.
  const f = useCurrentFrame();
  const alarma = f > 75;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 131], [1.05, 1.15])}>
        <Comedor mesaY={1400} hora={0.5}>
          <Persona r={alarma ? VALE_VERDE : VALE} x={420} y={1200} s={0.78}
            cabeza={{ boca: alarma ? 'ondulada' : 'abierta', cejas: alarma ? 'preocupado' : 'arriba', sudor: alarma ? 1 : 0, mira: [1, 0.4] }}
            brazoI={abajoI} brazoD={{ e: [220, 100], m: [300, 160], mano: 'puño' }} />
          {/* plato con comida echada a perder */}
          <g transform="translate(760,1380)">
            <ellipse rx={150} ry={40} fill="#fff" stroke={INK} strokeWidth={6} />
            <path d="M-90,-10 Q-40,-50 40,-14 Q-40,30 -90,-10 Z" fill="#9ab070" stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((i) => <circle key={i} cx={Math.cos(f / 6 + i * 2) * 70} cy={-80 + Math.sin(f / 4 + i * 2) * 30} r={7} fill={INK} />)}
            {[0, 1].map((i) => <path key={'o' + i} d={`M${-40 + i * 60},-40 q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke="#8ab83a" strokeWidth={8} strokeLinecap="round" />)}
          </g>
          {alarma && <g transform={`translate(760,820) scale(${pop(f, 75)})`}>
            <rect x={-30} y={20} width={60} height={18} rx={4} fill="#3a3a48" stroke={INK} strokeWidth={4} />
            <path d="M-24,20 L-24,-6 Q0,-40 24,-6 L24,20 Z" fill="#ff3a4a" stroke={INK} strokeWidth={5} />
          </g>}
          <Impacto x={760} y={820} t={(f - 75) / 18} r={120} c="#ff8090" />
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Al recibir la hormona,
  const f = useCurrentFrame();
  return (
    <Info c={TEAL} cx={640} cy={1180} s={1.35}>
      <CerebroCorte x={480} y={980} s={1.1} entrada={pop(f, 20)} />
      {[0, 1, 2].map((i) => { const t = lin(f, [i * 6, 26 + i * 6], [0, 1]); return <GDF key={i} x={560 + 60 * (1 - t) + i * 10} y={1700 - t * 330 - i * 20} s={0.7} r={f * 5} o={t < 1 ? 1 : 0} />; })}
    </Info>
  );
};

const P14: React.FC = () => { // enciende la alarma completa:
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 6 && f < 30 ? 6 : 0);
  return (
    <Info c={['#a83a3a', '#2a0808']} cx={540 + sx} cy={1060 + sy} s={ip(f, [0, 69], [1.0, 0.95])}>
      <CerebroCorte x={460} y={960} s={0.9} sirena={pop(f, 4)} />
      {(['nausea', 'plato', 'nariz', 'cubeta'] as const).map((t, i) => <Sintoma key={t} x={150 + i * 260} y={1560} t={t} o={pop(f, 14 + i * 8)} />)}
      <Impacto x={600} y={1190} t={(f - 4) / 18} r={200} c="#fff6a0" />
    </Info>
  );
};

const P15: React.FC = () => { // náusea,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 28], [980, 1000])} s={ip(f, [0, 28], [1.5, 1.6])}>
        <Recamara hora={0.15} camaY={1350}>
          <Persona r={VALE_PIJAMA} x={540} y={1200} s={0.8} panza={PANZA} inclina={Math.sin(f / 4) * 8}
            cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.5, sudor: 1, mejillasLlenas: 0.7 }} brazoI={panzaI} brazoD={bocaD} />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(540,${940}) rotate(${f * 10 + i * 120})`} d="M80,0 q10,-14 20,0 q10,14 20,0" fill="none" stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />)}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // asco a la comida,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 34], [1.15, 1.25])}>
        <Comedor mesaY={1400} hora={0.3}>
          <Persona r={VALE_VERDE} x={400} y={1200} s={0.78} panza={PANZA} inclina={-8}
            cabeza={{ boca: 'triste', cejas: 'enojo', mira: [1, 0.6] }} brazoI={panzaI} brazoD={{ e: [230, 40], m: [380, 10], mano: 'abierta' }} />
          <g transform={`translate(${lin(f, [0, 20], [700, 820])},1380)`}>
            <ellipse rx={150} ry={40} fill="#fff" stroke={INK} strokeWidth={6} />
            <ellipse cy={-16} rx={90} ry={34} fill="#e0a040" stroke={INK} strokeWidth={5} />
            <circle cx={-30} cy={-30} r={14} fill="#7ed957" stroke={INK} strokeWidth={4} />
          </g>
          <path d="M700,1180 L900,1380 M900,1180 L700,1380" stroke="#ff3a4a" strokeWidth={20} strokeLinecap="round" opacity={pop(f, 12)} transform={`translate(${lin(f, [0, 20], [0, 120])},0)`} />
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // a los olores,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={560} cy={1060} s={ip(f, [0, 32], [1.1, 1.2])}>
        <Cocina barraY={1380}>
          <Estufa x={760} y={1340} s={1.0} />
          <Persona r={VALE_VERDE} x={320} y={1160} s={0.74} panza={PANZA} inclina={-10}
            cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.5, mira: [1, 0] }} brazoI={panzaI} brazoD={{ e: [200, 40], m: [20, -120], mano: 'puño', rot: -40 }} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // y a veces vómito.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 58], [1120, 1100])} s={ip(f, [0, 58], [1.05, 1.15])}>
        <Bano lavaboY={2150}>
          <Persona r={VALE_VERDE} x={360} y={1250} s={0.78} panza={PANZA} inclina={12}
            cabeza={{ boca: 'o', cejas: 'preocupado', parpado: 0.4, sudor: 1, mejillasLlenas: 1 }} brazoI={panzaI} brazoD={bocaD} />
          <Escusado x={780} y={1440} s={0.8} />
          <g transform="translate(560,1620)"><path d="M-60,-50 L60,-50 L46,60 L-46,60 Z" fill="#6ec8ff" stroke={INK} strokeWidth={6} /><path d="M-60,-50 Q0,-110 60,-50" fill="none" stroke={INK} strokeWidth={6} /></g>
        </Bano>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Por eso no a todas les pega igual:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <rect x={0} y={0} width={540} height={1920} fill="#3a6a52" opacity={0.5} />
      <rect x={540} y={0} width={540} height={1920} fill="#6a3a5a" opacity={0.5} />
      <Cam cx={540} cy={1080} s={ip(f, [0, 69], [1.0, 1.06])}>
        <rect x={530} y={-300} width={20} height={2600} fill="#fff" />
        <Persona r={VALE_VERDE} x={270} y={1220} s={0.66} panza={PANZA} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1 }} brazoI={panzaI} brazoD={bocaD} />
        <Persona r={SOFI} x={810} y={1220} s={0.66} panza={PANZA} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={panzaI} brazoD={{ e: [220, 60], m: [260, -80], mano: 'abierta' }} />
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(270,${960}) rotate(${f * 8 + i * 120})`} d="M70,0 q10,-14 20,0 q10,14 20,0" fill="none" stroke="#7ed957" strokeWidth={7} strokeLinecap="round" />)}
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // importa cuánta hormona manda el bebé y
  const f = useCurrentFrame();
  return (
    <Info c={MORADO} cx={540} cy={1080} s={1.0}>
      <Utero x={270} y={1260} s={0.6} mol={1} />
      <Utero x={810} y={1260} s={0.6} mol={0.6} />
      {Array.from({ length: 10 }).map((_, i) => <GDF key={i} x={170 + (i % 5) * 50} y={830 - Math.floor(i / 5) * 60 - Math.sin(f / 6 + i) * 10} s={0.55 * pop(f, i * 3)} />)}
      {Array.from({ length: 4 }).map((_, i) => <GDF key={'s' + i} x={740 + (i % 2) * 70} y={830 - Math.floor(i / 2) * 60 - Math.sin(f / 6 + i) * 10} s={0.55 * pop(f, i * 3)} />)}
      <Medidor x={270} y={660} s={0.8} v={ip(f, [10, 40], [0.2, 0.9])} />
      <Medidor x={810} y={660} s={0.8} v={ip(f, [10, 40], [0.2, 0.5])} />
    </Info>
  );
};

const P21: React.FC = () => { // qué tan acostumbrado estaba tu cuerpo a ella antes del embarazo.
  const f = useCurrentFrame();
  return (
    <Info c={AZUL} cx={540} cy={1080} s={ip(f, [0, 111], [1.0, 1.05])}>
      <Grafica x={540} y={1060} t={lin(f, [5, 80], [0, 1])} />
      <Callout x={300} y={1210} tx={380} ty={1470} t="Vale" o={pop(f, 30)} s={0.9} />
      <Callout x={300} y={908} tx={380} ty={680} t="Sofi" o={pop(f, 45)} s={0.9} />
    </Info>
  );
};

const P22: React.FC = () => { // Si ya la tenías alta, casi ni lo notas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 81], [1.05, 1.15])}>
        <Comedor mesaY={1400} hora={0}>
          <Persona r={SOFI} x={500} y={1200} s={0.8} panza={PANZA} cabeza={{ boca: f > 30 ? 'sonrisa' : 'mastica', cejas: 'arriba', parpado: f > 30 ? 0.3 : 0 }}
            brazoI={panzaI} brazoD={{ e: [220, 60], m: [120, -100], mano: 'puño' }} />
          <g transform="translate(800,1380)"><ellipse rx={150} ry={40} fill="#fff" stroke={INK} strokeWidth={6} /><ellipse cy={-16} rx={90} ry={34} fill="#e0a040" stroke={INK} strokeWidth={5} /></g>
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(${760 + i * 60},${860 - Math.abs(Math.sin(f / 5 + i)) * 20}) scale(0.5)`} d="M0,10 C-30,-18 -50,8 0,40 C50,8 30,-18 0,10 Z" fill="#ff7aa0" stroke={INK} strokeWidth={6} />)}
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // Así que si el café te revuelve el estómago,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 66], [1.05, 1.15])}>
        <Cafeteria mesaY={1420}>
          <Persona r={VALE_VERDE} x={360} y={1220} s={0.78} panza={PANZA} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0.5], sudor: 1 }}
            brazoI={panzaI} brazoD={{ e: [230, 120], m: [330, 180], mano: 'abierta' }} />
          <Cafe x={760} y={1360} s={1.0} />
        </Cafeteria>
        {/* recuadro del estómago revuelto */}
        <g transform={`translate(800,900) scale(${pop(f, 18)})`}>
          <circle r={150} fill="#fff6e0" stroke={INK} strokeWidth={7} />
          <g transform={`scale(0.42) rotate(${Math.sin(f / 3) * 12})`}><Estomago ojos="susto" boca="triste" amasa={1} /></g>
        </g>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // no eres exagerada:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 49], [1040, 1020])} s={ip(f, [0, 49], [1.15, 1.25])}>
        <Consultorio piso={1640}>
          <Persona r={VALE} x={360} y={1260} s={0.8} panza={PANZA} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoI={panzaI} brazoD={abajoD} />
          <Persona r={LUPE} x={760} y={1260} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-240, 60], m: [-330, -20], mano: 'abierta' }} brazoD={abajoD} />
          <g transform={`translate(560,860) scale(${pop(f, 10)})`}><path d="M0,10 C-30,-18 -50,8 0,40 C50,8 30,-18 0,10 Z" fill="#ff5a7a" stroke={INK} strokeWidth={5} transform="scale(2)" /></g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // tu bebé te está mandando mensajes… por la sangre.
  const f = useCurrentFrame();
  const vaso = f > 70;
  return (
    <Info c={ROSA} cx={540} cy={vaso ? 1060 : ip(f, [0, 70], [1150, 1080])} s={vaso ? ip(f, [70, 109], [1.0, 1.08]) : ip(f, [0, 70], [1.0, 1.1])}>
      {!vaso ? <Utero x={540} y={1150} s={1.15} sobres={1} brazo={Math.abs(Math.sin(f / 5))} /> : (
        <g>
          <path d="M-300,1400 C200,1300 500,1100 1400,800" fill="none" stroke={INK} strokeWidth={250} strokeLinecap="round" />
          <path d="M-300,1400 C200,1300 500,1100 1400,800" fill="none" stroke="#c8303e" strokeWidth={230} strokeLinecap="round" />
          <path d="M-300,1400 C200,1300 500,1100 1400,800" fill="none" stroke="#f08a96" strokeWidth={120} strokeLinecap="round" opacity={0.6} />
          {Array.from({ length: 5 }).map((_, i) => {
            const t = ((f / 40 + i / 5) % 1), x = -200 + t * 1400, y = 1380 - t * 560 + Math.sin(t * 6) * 20;
            return <g key={i}><ellipse cx={x} cy={y + 30} rx={70} ry={40} fill="#e8303e" stroke={INK} strokeWidth={5} /><Sobre x={x} y={y - 10} s={0.6} r={-15} /></g>;
          })}
        </g>
      )}
    </Info>
  );
};

const P26: React.FC = () => { // Compártelo con una embarazada.
  const f = useCurrentFrame();
  const guino = f > 30;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 105], [1100, 1020, 1000])} s={ip(f, [0, 30, 105], [1.0, 1.25, 1.3])}>
        <Sala piso={1600}>
          <Persona r={VALE} x={540} y={1300} s={0.88} panza={PANZA} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={panzaI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'señala', rot: -10 } : abajoD} />
          <Compartir x={860} y={880} s={pop(f, 15)} />
          {[0, 1].map((i) => <Sobre key={i} x={240 + i * 80} y={900 - Math.abs(Math.sin(f / 6 + i)) * 30} s={0.6 * pop(f, 20 + i * 6)} r={-10 + i * 20} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [39, P2, 'barrido'], [93, P3, 'zoom'], [145, P4, 'barrido'], [186, P5, 'zoom'], [274, P6, 'destello'],
  [301, P7, 'barrido'], [364, P8, 'iris'], [436, P9, 'barrido'], [550, P10, 'empuje'], [620, P11, 'zoom'],
  [694, P12, 'barrido'], [825, P13, 'zoom'], [861, P14, 'destello'], [930, P15, 'barrido'], [958, P16, 'barrido'],
  [992, P17, 'barrido'], [1024, P18, 'barrido'], [1082, P19, 'iris'], [1151, P20, 'empuje'], [1223, P21, 'fundido'],
  [1334, P22, 'barrido'], [1415, P23, 'barrido'], [1481, P24, 'iris'], [1530, P25, 'zoom'], [1639, P26, 'destello'],
];
const CLAVES = ['náuseas', 'bebé', 'semanas', 'placenta', 'GDF15', 'ojo', 'tejido', 'él', 'cerebro', 'venenos', 'alarma', 'completa', 'náusea', 'asco', 'olores', 'vómito', 'igual', 'acostumbrado', 'notas', 'café', 'exagerada', 'mensajes', 'embarazada'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
