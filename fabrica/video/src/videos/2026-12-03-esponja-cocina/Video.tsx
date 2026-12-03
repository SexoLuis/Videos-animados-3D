/**
 * Tu esponja de cocina es un hotel de bacterias (2026-12-03) — 45,8 s + remate
 * Protagonista: Vale (en su cocina). Esponja con carita, bacterias con ojitos (lib/Utileria Bacteria), microondas con carita.
 * Fuentes: estudio de Furtwangen (14 esponjas, 362 especies) y recomendación del USDA (esponja mojada 1 min al microondas o lavavajillas con secado caliente).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Bacteria, Cifra } from '../../lib/Utileria';
import { Ventana, Planta } from '../../lib/Escenarios';
import { Cocina, Laboratorio, Microscopio } from '../../lib/Lugares';
import { TejidoCuerpo } from '../../lib/Invierno';
import { PlacaPetri, Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1427;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE: Rasgos = { ...REPARTO.deportista, ropa: 'sudadera', color: '#4ccf6a', colorS: '#36a852', color2: '#f4f1ea', manga: 'larga' };
const LUPE = REPARTO.doctora;
const BC = ['#7ed957', '#6ac8a0', '#ffb04a', '#ff8ac0', '#a8e06a', '#6ec8ff', '#c8a0e0', '#ffd23f'];
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };

// ---------- utilería ----------
/** Esponja de cocina con carita: cuerpo amarillo poroso y capa verde de fibra arriba */
const Esponja: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'triste' | 'grande' | 'plana'; vieja?: number; mojada?: number; cara?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', vieja = 0, mojada = 0, cara = true }) => {
  const f = useCurrentFrame();
  const c = mix('#ffd23f', '#b8a060', vieja), v = mix('#3a9a3a', '#5a6a3a', vieja);
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={0} cy={140} rx={250} ry={22} fill="#000" opacity={0.2} />
      <rect x={-230} y={-60} width={460} height={190} rx={34} fill={c} {...P} />
      {Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={-200 + rnd(i) * 400} cy={-30 + rnd(i + 5) * 140} rx={8 + rnd(i + 2) * 10} ry={6 + rnd(i + 3) * 7} fill={mix(c, '#000', 0.22)} />)}
      <rect x={-230} y={-130} width={460} height={80} rx={22} fill={v} {...P} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-210 + i * 38},-120 l18,60`} stroke={mix(v, '#000', 0.3)} strokeWidth={5} />)}
      {vieja > 0.3 && [[-150, 60], [120, 90], [60, -10]].map(([mx, my], i) => <ellipse key={i} cx={mx} cy={my} rx={30} ry={18} fill="#8a6a3a" opacity={0.5 * vieja} />)}
      {mojada > 0 && [0, 1, 2].map((k) => <Gota key={k} x={-120 + k * 120} y={150 + ((f * 2 + k * 20) % 50)} s={0.9} o={mojada} />)}
      {mojada > 0 && <ellipse cx={-120} cy={-20} rx={60} ry={14} fill="#bfe8ff" opacity={0.6 * mojada} />}
      {cara && <Ojitos y={20} sep={60} r={30} tipo={ojos} piel={c} />}
      {cara && <Boquita y={84} tipo={boca as any} w={24} />}
    </g>
  );
};

/** Esponja-hotel: la esponja con ventanitas iluminadas y bacterias asomándose */
const EsponjaHotel: React.FC<{ x: number; y: number; s?: number; luces?: number }> = ({ x, y, s = 1, luces = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={420} rx={360} ry={30} fill="#000" opacity={0.25} />
      {/* edificio esponja */}
      <rect x={-300} y={-380} width={600} height={790} rx={40} fill="#ffd23f" {...P} />
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={-270 + rnd(i) * 540} cy={-350 + rnd(i + 5) * 740} rx={10 + rnd(i + 2) * 10} ry={7 + rnd(i + 3) * 7} fill="#d8a820" />)}
      {/* techo de fibra verde */}
      <rect x={-320} y={-470} width={640} height={110} rx={26} fill="#3a9a3a" {...P} />
      {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-300 + i * 42},-460 l18,90`} stroke="#246a24" strokeWidth={6} />)}
      {/* letrero luminoso (solo estrellas, sin texto) */}
      <g transform="translate(0,-520)">
        <rect x={-170} y={-50} width={340} height={80} rx={16} fill="#3a1a4a" {...P} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((k) => <path key={k} transform={`translate(${-120 + k * 60},-10) scale(${0.8 + 0.2 * Math.sin(f / 5 + k)})`} d="M0,-20 L6,-6 L20,-6 L9,4 L13,18 L0,10 L-13,18 L-9,4 L-20,-6 L-6,-6 Z" fill="#ffd23f" stroke={INK} strokeWidth={2} />)}
      </g>
      {/* ventanitas con bacterias */}
      {Array.from({ length: 12 }).map((_, i) => {
        const cx = -190 + (i % 3) * 190, cy = -280 + Math.floor(i / 3) * 170;
        const on = (Math.floor(f / 9) + i * 3) % 7 !== 0;
        return (
          <g key={i}>
            {on && <rect x={cx - 80} y={cy - 70} width={160} height={140} rx={20} fill="#ffe08a" opacity={0.25 * luces} />}
            <rect x={cx - 64} y={cy - 56} width={128} height={112} rx={14} fill={on ? '#fff2b0' : '#5a4a2a'} {...P} strokeWidth={5} />
            <g opacity={on ? 1 : 0.4}><Bacteria x={cx} y={cy + 10} s={0.5} c={BC[i % 8]} ojos={i % 4 === 0 ? 'normal' : 'feliz'} boca={i % 3 ? 'grande' : 'sonrisa'} gorro={i % 5 === 0} baila={0.3} seed={i} /></g>
            <line x1={cx} y1={cy - 56} x2={cx} y2={cy + 56} stroke={INK} strokeWidth={4} opacity={0.6} />
            <rect x={cx - 70} y={cy + 50} width={140} height={14} rx={6} fill="#c87a3a" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      {/* puerta giratoria */}
      <rect x={-70} y={270} width={140} height={140} rx={12} fill="#6ec8ff" {...P} />
      <line x1={0} y1={270} x2={0} y2={410} stroke={INK} strokeWidth={5} transform={`rotate(${Math.sin(f / 6) * 20},0,340)`} />
    </g>
  );
};

/** Microondas con carita (abierto 0-1, encendido muestra luz) */
const Microondas: React.FC<{ x: number; y: number; s?: number; abre?: number; on?: boolean; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'grande' | 'plana'; children?: React.ReactNode; cifra?: string }> = ({ x, y, s = 1, abre = 0, on = false, ojos = 'feliz', boca = 'sonrisa', children, cifra }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={230} rx={340} ry={24} fill="#000" opacity={0.2} />
      <rect x={-320} y={-220} width={640} height={440} rx={36} fill="#e8ecf4" {...P} />
      <rect x={-290} y={-190} width={420} height={380} rx={22} fill={on ? '#ffd87a' : '#2a3458'} {...P} strokeWidth={5} />
      {on && <rect x={-290} y={-190} width={420} height={380} rx={22} fill="#ffb04a" opacity={0.25 + 0.15 * Math.sin(f / 3)} />}
      <g transform="translate(-80,40)">{children}</g>
      {on && <ellipse cx={-80} cy={150} rx={150} ry={20} fill="#fff" opacity={0.3} transform={`rotate(${f * 4},-80,150)`} />}
      {/* puerta con bisagra a la izquierda */}
      <g transform={`translate(-290,0) scale(${1 - abre * 1.6},1) translate(290,0)`} opacity={1 - abre * 0.3}>
        <rect x={-290} y={-190} width={420} height={380} rx={22} fill="#9fd4ff" fillOpacity={on ? 0.2 : 0.45} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-270} x2={110} y1={-160 + i * 64} y2={-160 + i * 64} stroke={INK} strokeOpacity={0.15} strokeWidth={4} />)}
        <path d="M-240,-150 L-120,-150 L-260,100 Z" fill="#fff" opacity={0.25} />
        <rect x={100} y={-120} width={20} height={240} rx={10} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
      </g>
      {/* panel con carita */}
      <rect x={160} y={-190} width={130} height={380} rx={18} fill="#c8d4e4" {...P} strokeWidth={5} />
      <rect x={175} y={-170} width={100} height={60} rx={10} fill="#123a3a" stroke={INK} strokeWidth={4} />
      {cifra && <text x={225} y={-126} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#7affd9">{cifra}</text>}
      <Ojitos x={225} y={-40} sep={26} r={16} tipo={ojos} piel="#c8d4e4" />
      <Boquita x={225} y={10} tipo={boca} w={14} />
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={195 + (i % 2) * 60} cy={70 + Math.floor(i / 2) * 36} r={12} fill="#e8ecf4" stroke={INK} strokeWidth={3} />)}
    </g>
  );
};

/** Lavavajillas abierto con vapor y platos */
const Lavavajillas: React.FC<{ x: number; y: number; s?: number; vapor?: number; children?: React.ReactNode }> = ({ x, y, s = 1, vapor = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-280} y={-300} width={560} height={600} rx={24} fill="#c8ccd8" {...P} />
      <rect x={-250} y={-270} width={500} height={420} rx={14} fill="#2a3458" {...P} strokeWidth={5} />
      {/* rejilla */}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-230 + i * 57} x2={-230 + i * 57} y1={-40} y2={130} stroke="#8a9ac8" strokeWidth={6} />)}
      <line x1={-240} x2={240} y1={130} y2={130} stroke="#8a9ac8" strokeWidth={8} />
      {[-180, -110, -40].map((px, i) => <g key={i}><ellipse cx={px} cy={40} rx={22} ry={90} fill="#f4f6f8" stroke={INK} strokeWidth={4} /><ellipse cx={px} cy={40} rx={10} ry={50} fill="#dfe6ee" /></g>)}
      {[60, 150].map((cx, i) => <g key={i}><path d={`M${cx - 40},-20 L${cx + 40},-20 L${cx + 30},110 L${cx - 30},110 Z`} fill="#bfefff" fillOpacity={0.6} stroke={INK} strokeWidth={4} /></g>)}
      {children}
      {/* puerta abierta abajo */}
      <path d="M-280,300 L280,300 L320,420 L-320,420 Z" fill="#a8b4c8" {...P} />
      {[0, 1, 2, 3, 4].map((k) => { const p = ((f / 30 + k / 5) % 1); return <circle key={k} cx={-200 + k * 100 + Math.sin(f / 10 + k) * 20} cy={-200 - p * 320} r={40 + p * 50} fill="#fff" opacity={0.35 * (1 - p) * vapor} />; })}
      <circle cx={220} cy={-290} r={10} fill="#ff5a5a" opacity={0.6 + 0.4 * Math.sin(f / 4)} />
    </g>
  );
};

/** Llama */
const Llama: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const k = 1 + Math.sin(f / 3) * 0.07;
  return (
    <g transform={`translate(${x},${y}) scale(${s},${s * k})`}>
      <circle r={130} cy={-50} fill="#ff6a3a" opacity={0.2} />
      <path d="M0,40 C-80,40 -90,-30 -40,-80 C-30,-40 -10,-40 -10,-60 C-10,-110 20,-130 10,-170 C70,-120 90,-60 70,-10 C60,20 40,40 0,40 Z" fill="#ff6a3a" {...P} />
      <path d="M0,30 C-40,30 -46,-10 -20,-40 C-10,-20 6,-20 6,-40 C30,-20 40,0 30,14 C24,24 14,30 0,30 Z" fill="#ffd23f" />
    </g>
  );
};

/** Camastro de playa */
const Camastro: React.FC<{ x: number; y: number; s?: number; c?: string; children?: React.ReactNode }> = ({ x, y, s = 1, c = '#ff5aa0', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,0 L60,0 L130,-80" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-120,0 L60,0 L130,-80" fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    {[-100, 40].map((lx) => <line key={lx} x1={lx} y1={10} x2={lx} y2={60} stroke={INK} strokeWidth={8} />)}
    {children}
  </g>
);

/** Sombrilla */
const Sombrilla: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#ed5446' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={260} stroke={INK} strokeWidth={10} />
    <path d="M-160,0 Q0,-140 160,0 Z" fill={c} {...P} />
    {[-80, 0, 80].map((sx) => <path key={sx} d={`M0,-70 Q${sx * 0.6},-40 ${sx},0`} fill="none" stroke="#fff" strokeWidth={10} opacity={0.7} />)}
  </g>
);

/** Calendario de pared con 14 días (2 semanas) que se van tachando */
const Calendario14: React.FC<{ x: number; y: number; s?: number; hasta: number }> = ({ x, y, s = 1, hasta }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-260} y={-220} width={520} height={420} rx={22} fill="#f4f1ea" {...P} />
    <rect x={-260} y={-220} width={520} height={90} rx={22} fill="#3fb8a8" {...P} />
    {[-150, 150].map((rx) => <rect key={rx} x={rx - 12} y={-250} width={24} height={56} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />)}
    {Array.from({ length: 14 }).map((_, i) => {
      const cx = -210 + (i % 7) * 70, cy = -70 + Math.floor(i / 7) * 110;
      return (
        <g key={i}>
          <rect x={cx - 30} y={cy - 40} width={60} height={80} rx={8} fill={i < hasta ? '#dff8e8' : '#fff'} stroke={INK} strokeWidth={4} />
          {i < hasta && <path d={`M${cx - 18},${cy - 22} L${cx + 18},${cy + 22} M${cx + 18},${cy - 22} L${cx - 18},${cy + 22}`} stroke="#e8303a" strokeWidth={8} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);

/** Medalla */
const Medalla: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${Math.sin(f / 10) * 8}) scale(${s})`}>
      <path d="M-50,-160 L-10,-20 L10,-20 L50,-160 L20,-160 L0,-80 L-20,-160 Z" fill="#3f7fe0" {...P} strokeWidth={5} />
      <circle r={60} fill="#ffd23f" {...P} />
      <circle r={42} fill="none" stroke="#e0a800" strokeWidth={8} />
      <path d="M0,-26 L8,-8 L28,-8 L12,4 L18,24 L0,12 L-18,24 L-12,4 L-28,-8 L-8,-8 Z" fill="#fff6c0" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** Cocina detallada: azulejos (lib), ventana, reloj, alacena, plantita, cafetera; children antes de la barra */
const MiCocina: React.FC<{ barraY?: number; children?: React.ReactNode; encima?: React.ReactNode; fregadero?: boolean }> = ({ barraY = 1400, children, encima, fregadero = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Cocina barraY={barraY}>
        <Ventana x={700} y={430} w={260} h={250} hora={0.4} cortina="#ff8a5a" />
        {/* alacena */}
        <rect x={-380} y={380} width={430} height={260} rx={14} fill="#c87a3a" {...P} />
        {[0, 1].map((k) => <rect key={k} x={-360 + k * 205} y={400} width={190} height={220} rx={10} fill="#d88a4a" stroke={INK} strokeWidth={4} />)}
        {[0, 1].map((k) => <circle key={k} cx={-180 + k * 40} cy={510} r={10} fill="#ffd23f" stroke={INK} strokeWidth={3} />)}
        {/* utensilios colgados */}
        <line x1={460} y1={820} x2={1060} y2={820} stroke={INK} strokeWidth={8} />
        {[520, 640, 760].map((ux, i) => <g key={i} transform={`translate(${ux},820) rotate(${Math.sin(f / 20 + i) * 3})`}><line x1={0} y1={0} x2={0} y2={30} stroke={INK} strokeWidth={4} />{i === 0 && <g><rect x={-10} y={30} width={20} height={90} rx={8} fill="#8a5a3a" {...P} strokeWidth={4} /><ellipse cx={0} cy={140} rx={34} ry={26} fill="#c8ccd8" {...P} strokeWidth={4} /></g>}{i === 1 && <g><rect x={-8} y={30} width={16} height={110} rx={6} fill="#ffb04a" {...P} strokeWidth={4} /><rect x={-30} y={130} width={60} height={30} rx={6} fill="#ffb04a" {...P} strokeWidth={4} /></g>}{i === 2 && <g><circle cy={90} r={56} fill="#3a3a4a" {...P} strokeWidth={5} /><rect x={50} y={80} width={110} height={20} rx={8} fill="#3a3a4a" {...P} strokeWidth={4} /></g>}</g>)}
        {children}
      </Cocina>
      {/* fregadero sobre la barra */}
      {fregadero && <g>
      <rect x={140} y={barraY - 20} width={440} height={50} rx={12} fill="#c8ccd8" {...P} />
      <g transform={`translate(360,${barraY - 20})`}><rect x={-14} y={-130} width={28} height={130} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /><path d="M-14,-130 L-14,-160 L80,-160 L80,-120" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M-14,-130 L-14,-160 L80,-160 L80,-120" fill="none" stroke="#c8ccd8" strokeWidth={12} strokeLinecap="round" /></g>
      <g transform={`translate(760,${barraY})`}><path d="M-50,-110 L50,-110 L40,0 L-40,0 Z" fill="#3a3a4a" {...P} /><rect x={-60} y={-150} width={120} height={44} rx={10} fill="#5a5a6a" {...P} strokeWidth={5} /><rect x={-30} y={-80} width={60} height={60} rx={6} fill="#6b3a1e" opacity={0.8} /></g>
      <Planta x={980} y={barraY} s={0.7} />
      </g>}
      {encima}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Tu esponja de cocina es un hotel de bacterias.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 96], [1180, 1120])} s={ip(f, [0, 30, 96], [1.9, 1.15, 1.05])}>
        {/* noche de ciudad detrás del hotel */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#1b2a55" />
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={-200 + rnd(i + 7) * 900} r={3 + rnd(i + 2) * 3} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />)}
        {[[-260, 900, 220], [920, 860, 240], [1180, 980, 200], [-80, 1000, 160]].map(([bx, by, bw], i) => <g key={i}><rect x={bx} y={by} width={bw} height={900} fill="#2a3a66" {...P} strokeWidth={4} />{Array.from({ length: 8 }).map((_, k) => <rect key={k} x={bx + 30 + (k % 2) * 90} y={by + 40 + Math.floor(k / 2) * 110} width={50} height={60} fill="#ffd87a" opacity={(k + i) % 3 ? 0.7 : 0.2} />)}</g>)}
        <rect x={-400} y={1500} width={1880} height={800} fill="#3a3a4a" {...P} />
        <path d="M-400,1600 L1480,1600" stroke="#ffd23f" strokeWidth={10} strokeDasharray="60 40" />
        {/* reflectores */}
        {[-1, 1].map((sg) => <path key={sg} d={`M${540 + sg * 500},1500 L${540 + sg * 200 + Math.sin(f / 15) * 60 * sg},300 L${540 + sg * 300 + Math.sin(f / 15) * 60 * sg},300 Z`} fill="#fff6c0" opacity={0.1} />)}
        <EsponjaHotel x={540} y={1160} s={0.95 * pop(f, 0, 14, 120)} />
        {/* bacterias haciendo fila para entrar */}
        {[0, 1, 2].map((k) => <Bacteria key={k} x={140 + k * 90 + ((f * 2) % 40)} y={1500} s={0.35} c={BC[k + 3]} ojos="feliz" boca="grande" baila={0.4} seed={k} />)}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero el truco para limpiarla está en tu microondas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 101], [1060, 1020])} s={ip(f, [0, 101], [1.05, 1.3])}>
        <MiCocina fregadero={false} barraY={1400}>
          <g transform="translate(0,-20)">
            <Microondas x={540} y={1180} s={0.9 * pop(f, 6)} ojos="feliz" boca="grande" />
          </g>
          {[0, 1, 2].map((k) => <path key={k} transform={`translate(${380 + k * 160},${900 + Math.sin(f / 4 + k) * 10}) scale(${0.7 + 0.3 * Math.sin(f / 5 + k)})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff6c0" stroke={INK} strokeWidth={3} />)}
        </MiCocina>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Investigadores alemanes analizaron catorce esponjas usadas
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 114], [560, 520])} cy={1080} s={ip(f, [0, 114], [1.1, 1.0])}>
        <Laboratorio>
          <Microscopio x={850} y={1080} s={0.9} />
          <Persona r={LUPE} x={300} y={1240} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.4] }} brazoD={{ e: [220, 60], m: [300, -30], mano: 'abierta' }} />
        </Laboratorio>
        {/* 14 esponjas en charolitas sobre la mesa */}
        {Array.from({ length: 14 }).map((_, i) => (
          <g key={i} opacity={pop(f, 10 + i * 4)}>
            <rect x={70 + (i % 7) * 140} y={1420 + Math.floor(i / 7) * 110} width={120} height={20} rx={6} fill="#dfe6ee" stroke={INK} strokeWidth={4} />
            <Esponja x={130 + (i % 7) * 140} y={1395 + Math.floor(i / 7) * 110} s={0.2} vieja={0.3 + rnd(i) * 0.5} cara={false} />
          </g>
        ))}
        {f > 70 && <Cifra x={540} y={1760} texto={`${Math.min(14, Math.round(lin(f, [10, 66], [1, 14])))}`} s={0.7 * pop(f, 70)} />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // y encontraron trescientas sesenta y dos especies de bacterias.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [10, 90], [0, 362]));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 119], [1.15, 1.0])}>
        <TejidoCuerpo tono={0.1}>
          {/* desfile de especies distintas */}
          {Array.from({ length: 24 }).map((_, i) => {
            const fila = Math.floor(i / 6), x = ((f * (2 + fila * 0.6) + i * 200) % 1500) - 200;
            return <Bacteria key={i} x={x} y={640 + fila * 210} s={0.42 + rnd(i) * 0.2} c={BC[i % 8]} ojos={['feliz', 'normal', 'feliz', 'susto'][i % 4] as any} boca={i % 2 ? 'grande' : 'sonrisa'} gorro={i % 5 === 0} casco={i % 7 === 0} flor={i % 9 === 0} baila={0.3} seed={i} />;
          })}
          <circle cx={540} cy={1500} r={240} fill="#ffd23f" opacity={0.14} />
        </TejidoCuerpo>
        <Cifra x={540} y={1580} texto={`${n}`} s={1.1} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // En algunas zonas había decenas de miles de millones en un solo centímetro.
  const f = useCurrentFrame();
  const z = ip(f, [10, 70], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={lin(z, [0, 1], [1.0, 1.15])}>
        <TejidoCuerpo tono={0.4}>
          <Esponja x={540} y={1380} s={1.1} vieja={0.5} ojos="susto" boca="o" />
          {/* cuadrito de 1 cm que se amplía */}
          <rect x={440} y={1260} width={80} height={80} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="10 8" />
          <path d={`M440,1260 L${lin(z, [0, 1], [440, 140])},${lin(z, [0, 1], [1260, 560])} M520,1260 L${lin(z, [0, 1], [520, 940])},${lin(z, [0, 1], [1260, 560])}`} stroke="#fff" strokeWidth={4} opacity={0.6} />
          <g transform={`translate(540,${lin(z, [0, 1], [1300, 800])}) scale(${lin(z, [0, 1], [0.1, 1])})`}>
            <rect x={-400} y={-260} width={800} height={520} rx={20} fill="#2a1a10" {...P} />
            {Array.from({ length: 70 }).map((_, i) => <Bacteria key={i} x={-370 + (i % 10) * 82 + Math.sin(f / 6 + i) * 6} y={-220 + Math.floor(i / 10) * 70} s={0.25} c={BC[i % 8]} ojos={i % 6 ? 'feliz' : 'normal'} boca="grande" seed={i} baila={0.2} />)}
            <rect x={-400} y={-260} width={800} height={520} rx={20} fill="none" stroke="#fff" strokeWidth={8} />
          </g>
          {/* regla de 1 cm */}
          <g transform="translate(540,1620)"><rect x={-200} y={-30} width={400} height={60} rx={8} fill="#ffd23f" {...P} strokeWidth={5} />{Array.from({ length: 11 }).map((_, k) => <line key={k} x1={-180 + k * 36} x2={-180 + k * 36} y1={-30} y2={k % 5 ? -10 : 6} stroke={INK} strokeWidth={4} />)}<text x={0} y={22} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={30} fill={INK}>1</text></g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Es lógico: está húmeda, tibia y llena de restos de comida.
  const f = useCurrentFrame();
  const t1 = 30, t2 = 60, t3 = 80;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 130], [1.2, 1.1])}>
        <MiCocina barraY={1440}>
          <Esponja x={360} y={1320} s={0.6} vieja={0.4} mojada={f > t1 ? 1 : 0} ojos="sueño" boca="o" />
        </MiCocina>
        {/* tres íconos: gota (húmeda), termómetro (tibia), comida (restos) */}
        {[[t1, 'gota'], [t2, 'termo'], [t3, 'comida']].map(([t0, k], i) => (
          <g key={i} transform={`translate(${260 + i * 280},760) scale(${pop(f, t0 as number)})`}>
            <circle r={100} fill="#fff" opacity={0.15} />
            <circle r={80} fill="#fff" {...P} />
            {k === 'gota' && <Gota x={0} y={10} s={2.2} />}
            {k === 'termo' && <g><rect x={-14} y={-56} width={28} height={80} rx={14} fill="#fff" stroke={INK} strokeWidth={5} /><circle cy={34} r={24} fill="#ff8a3a" stroke={INK} strokeWidth={5} /><rect x={-6} y={-20} width={12} height={50} fill="#ff8a3a" /></g>}
            {k === 'comida' && <g><circle cx={-20} cy={10} r={22} fill="#ff5a5a" stroke={INK} strokeWidth={4} /><rect x={0} y={-30} width={40} height={20} rx={8} fill="#ffd86a" stroke={INK} strokeWidth={4} transform="rotate(20)" /><circle cx={24} cy={26} r={14} fill="#7ed957" stroke={INK} strokeWidth={4} /></g>}
          </g>
        ))}
        {f > t3 && [0, 1, 2, 3].map((k) => <circle key={k} cx={280 + k * 50} cy={1290 - ((f + k * 10) % 40)} r={10} fill={['#ff5a5a', '#ffd86a', '#7ed957', '#c87a3a'][k]} stroke={INK} strokeWidth={3} />)}
        {f > t2 && [0, 1].map((k) => <path key={k} d={`M${330 + k * 60},1200 q-14,-30 0,-60 q14,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} transform={`translate(0,${-(f % 30)})`} />)}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // El paraíso de un microbio.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 70], [1.25, 1.1])}>
        {/* spa dentro de la esponja: cielo de poros amarillos, alberca */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#ffd23f" />
        {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={-300 + rnd(i) * 1700} cy={300 + rnd(i + 4) * 1000} rx={20 + rnd(i + 1) * 30} ry={14 + rnd(i + 2) * 20} fill="#e0b820" />)}
        <g transform="translate(860,560)"><circle r={110} fill="#fff6c0" opacity={0.4} /><circle r={70} fill="#fff6c0" {...P} /></g>
        <path d="M-400,1260 Q540,1200 1480,1260 L1480,2300 L-400,2300 Z" fill="#6ec8ff" {...P} />
        {Array.from({ length: 3 }).map((_, r) => <path key={r} d={Array.from({ length: 20 }).map((_, i) => `${i ? 'L' : 'M'}${-400 + i * 100},${1320 + r * 90 + Math.sin(i + f / 8 + r) * 8}`).join(' ')} fill="none" stroke="#bfefff" strokeWidth={6} />)}
        <Sombrilla x={300} y={900} s={0.9} />
        <Sombrilla x={820} y={940} s={0.8} c="#3fb8a8" />
        <Camastro x={300} y={1180} s={1}><Bacteria x={-20} y={-50} s={0.4} c="#7ed957" ojos="cerrados" boca="sonrisa" /></Camastro>
        <Camastro x={760} y={1200} s={1} c="#6ec8ff"><Bacteria x={-20} y={-50} s={0.4} c="#ff8ac0" ojos="feliz" boca="grande" /></Camastro>
        {/* bacteria flotando en dona */}
        <g transform={`translate(${540 + Math.sin(f / 15) * 80},1420)`}><ellipse rx={90} ry={34} fill="#ff5a7a" {...P} /><ellipse rx={40} ry={14} fill="#6ec8ff" /><Bacteria x={0} y={-40} s={0.38} c="#ffb04a" ojos="feliz" boca="grande" /></g>
        {/* coctel */}
        <g transform="translate(470,1150)"><path d="M-24,-60 L24,-60 L16,0 L-16,0 Z" fill="#ff8ac0" {...P} strokeWidth={4} /><line x1={10} y1={-60} x2={26} y2={-100} stroke="#ffd23f" strokeWidth={6} /></g>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // El Departamento de Agricultura de EE. UU. recomienda mojarla y meterla un minuto al microondas,
  const f = useCurrentFrame();
  const t0 = 50; // moja
  const mete = ip(f, [70, 95], [0, 1]);
  const on = f > 105;
  const seg = Math.max(0, 60 - Math.floor((f - 105) / 1.2));
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 177], [560, 620])} cy={ip(f, [0, 177], [1080, 1020])} s={ip(f, [0, 177], [1.05, 1.2])}>
        <MiCocina fregadero={false} barraY={1400}>
          <Persona r={VALE} x={200} y={1220} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoD={{ e: [220, 40], m: [lin(mete, [0, 1], [260, 380]), -40], mano: 'abierta' }} />
          <Microondas x={720} y={1150} s={0.75} abre={on ? 0 : 1 - mete * 0.2} on={on} ojos={on ? 'feliz' : 'normal'} boca={on ? 'grande' : 'o'} cifra={on ? `0:${String(Math.min(59, seg)).padStart(2, '0')}` : '1:00'}>
            {mete > 0.9 && <g><Esponja x={0} y={60} s={0.35} mojada={1} ojos="feliz" boca="sonrisa" />
              {on && [0, 1, 2, 3].map((k) => { const p = ((f - 105) / 20 + k / 4) % 1; return <Bacteria key={k} x={-120 + k * 80} y={-20 - p * 120} s={0.22} c={BC[k]} ojos="susto" boca="o" />; })}
            </g>}
          </Microondas>
        </MiCocina>
        {/* esponja en la mano mojándose bajo la llave */}
        {mete < 0.9 && <g transform={`translate(${lin(mete, [0, 1], [460, 640])},${1120})`}><Esponja x={0} y={0} s={0.3} mojada={f > t0 ? 1 : 0} ojos="normal" boca="o" /></g>}
        {f > 20 && f < 70 && [0, 1, 2, 3].map((k) => <line key={k} x1={430 + k * 6} y1={1020} x2={430 + k * 6} y2={1100} stroke="#6ec8ff" strokeWidth={6} opacity={0.7} />)}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // o lavarla en el lavavajillas con secado caliente.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 91], [1.15, 1.3])}>
        <MiCocina fregadero={false} barraY={1480}>
          <Lavavajillas x={540} y={1100} s={0.95}>
            <g transform="translate(160,30)"><Esponja x={0} y={0} s={0.28} ojos="feliz" boca="grande" mojada={1} /></g>
          </Lavavajillas>
        </MiCocina>
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${760 + k * 50},${760 - ((f * 2 + k * 30) % 160)})`}><path d="M0,0 q-14,-24 0,-48 q14,-24 0,-48" fill="none" stroke="#ff8a3a" strokeWidth={7} strokeLinecap="round" opacity={0.6} /></g>)}
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Ojo: nunca la metas seca, porque puede quemarse.
  const f = useCurrentFrame();
  const tacha = f > 50;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + shake(f, f > 20 && f < 50 ? 6 : 0)[0]} cy={1080} s={ip(f, [0, 110], [1.15, 1.25])}>
        <MiCocina fregadero={false} barraY={1440}>
          <Microondas x={540} y={1180} s={0.85} on ojos="susto" boca="o">
            <Esponja x={0} y={60} s={0.35} vieja={0.7} ojos="susto" boca="o" />
            {f > 20 && <Llama x={0} y={10} s={0.6} />}
          </Microondas>
        </MiCocina>
        {f > 20 && <rect x={-400} y={-300} width={1880} height={2600} fill="#ff3a3a" opacity={0.08 + 0.06 * Math.sin(f / 2)} />}
        {tacha && <g transform={`translate(540,1100) scale(${pop(f, 50)})`} opacity={0.95}>
          <circle r={330} fill="none" stroke="#e8303a" strokeWidth={34} />
          <line x1={-230} y1={-230} x2={230} y2={230} stroke="#e8303a" strokeWidth={34} strokeLinecap="round" />
        </g>}
        {tacha && <g transform="translate(860,720)"><circle r={70} fill="#6ec8ff" {...P} /><Gota x={0} y={10} s={1.8} /><path d="M-30,40 l16,16 l34,-36" fill="none" stroke="#7ed957" strokeWidth={10} strokeLinecap="round" opacity={pop(f, 60)} /></g>}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Y aun así, cámbiala cada una o dos semanas.
  const f = useCurrentFrame();
  const hasta = Math.round(lin(f, [10, 70], [0, 14]));
  const nueva = f > 60;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 94], [1.1, 1.2])}>
        <MiCocina barraY={1440}>
          <Calendario14 x={540} y={880} s={0.8} hasta={hasta} />
          <Esponja x={nueva ? 280 : 400} y={1340} s={0.4} vieja={1} ojos="sueño" boca="triste" />
          {nueva && <g transform={`translate(700,${1340 - (1 - pop(f, 60)) * 200})`}><Esponja x={0} y={0} s={0.45} ojos="feliz" boca="grande" /><path transform="translate(120,-80)" d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff6c0" stroke={INK} strokeWidth={3} /></g>}
        </MiCocina>
        {f > 70 && <Cifra x={540} y={1290} texto="7-14" s={0.55 * pop(f, 70)} />}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que esa esponja vieja... ya cumplió su servicio.
  const f = useCurrentFrame();
  const guino = f > 110;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 165], [540, 560])} cy={ip(f, [0, 165], [1080, 1040])} s={ip(f, [0, 70, 165], [1.0, 1.2, 1.35])}>
        <MiCocina barraY={1440}>
          <Persona r={VALE} x={760} y={1230} s={0.85} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [-1, 0.3], ojoGuino: guino && f < 160 }}
            brazoI={{ e: [-200, 60], m: [-160, -120 + Math.sin(f / 4) * 20], mano: 'abierta' }} brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
        </MiCocina>
        {/* esponja vieja jubilada: con sombrerito, maleta y medalla, se va en un carrito */}
        <g transform={`translate(${ip(f, [20, 165], [380, 150])},1330)`}>
          <Esponja x={0} y={0} s={0.42} vieja={1} ojos="feliz" boca="sonrisa" />
          <path d="M-60,-70 L60,-70 L44,-110 L-44,-110 Z M-90,-70 L90,-70 L90,-58 L-90,-58 Z" fill="#c87a3a" {...P} strokeWidth={4} />
          <Medalla x={0} y={50} s={0.45 * pop(f, 15)} />
          <g transform="translate(-140,40)"><rect x={-40} y={-30} width={80} height={60} rx={8} fill="#6b4a3a" {...P} strokeWidth={4} /><path d="M-16,-30 Q0,-50 16,-30" fill="none" stroke={INK} strokeWidth={5} /></g>
        </g>
        {Array.from({ length: 12 }).map((_, i) => { const p = ((f / 50 + i / 12) % 1); return <rect key={i} x={100 + rnd(i) * 880} y={500 + p * 900} width={18} height={10} rx={2} fill={BC[i % 8]} transform={`rotate(${f * 4 + i * 30},${100 + rnd(i) * 880},${500 + p * 900})`} opacity={pop(f, 20)} />; })}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [96, P2, 'barrido'], [197, P3, 'zoom'], [310, P4, 'destello'], [430, P5, 'iris'], [590, P6, 'barrido'], [720, P7, 'zoom'],
  [790, P8, 'destello'], [967, P9, 'barrido'], [1058, P10, 'destello'], [1168, P11, 'empuje'], [1262, P12, 'destello'],
];
const CLAVES = ['hotel', 'microondas', 'catorce', 'trescientas', 'millones', 'húmeda', 'paraíso', 'minuto', 'lavavajillas', 'seca', 'semanas', 'servicio'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
