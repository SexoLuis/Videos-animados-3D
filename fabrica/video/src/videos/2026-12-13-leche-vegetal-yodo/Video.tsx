/**
 * Tu leche de avena podría estar dejándote corto de yodo (2026-12-13, tarea diaria; guion de la cola del 09-dic) — 46,2 s + remate
 * Estudio de modelado de U. de Surrey y Queen's University Belfast (Lancet Planetary Health, dic-2026): >3 500 dietas reales,
 * bajan calcio, B12, riboflavina y yodo; las bebidas sin fortificar traen ~2 % del yodo de la leche de vaca; solo 12 % con yodo añadido.
 * Receta ilustrativa + estilo v6. Protagonista: Vale (con El Godín y la Dra. Lupe).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra, Hormona, Corazon } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { Laboratorio, Cocina, Gimnasio } from '../../lib/Lugares';
import { Comedor, Plato } from '../../lib/Escenarios';
import { Parque } from '../../lib/Escenas2';
import { Hueso } from '../../lib/Mujeres';
import { Caricatura, Impacto, Callout as CalloutBase } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1441;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const YODO = '#8a4ad0', TIRO = '#e8606a';
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

// ======================= utilería =======================
const Callout: React.FC<{ x: number; y: number; tx: number; ty: number; t: string; o?: number; s?: number }> = (p) => <CalloutBase {...p} s={(p.s ?? 1) * 1.5} />;
const Info: React.FC<{ c: [string, string]; cx?: number; cy?: number; s?: number; tarjeta?: boolean; children: React.ReactNode; r?: number }> = ({ c, cx = 540, cy = 1080, s = 1, tarjeta = true, children, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <Stage colores={c} bokeh={false}>
      {Array.from({ length: 12 }).map((_, i) => Array.from({ length: 22 }).map((_, j) => <circle key={i + '-' + j} cx={45 + i * 90 + (j % 2) * 45} cy={45 + j * 90} r={5} fill="#fff" opacity={0.07} />))}
      {Array.from({ length: 8 }).map((_, i) => <circle key={'b' + i} cx={rnd(i) * 1080} cy={1920 - ((f * (1 + rnd(i + 3)) + rnd(i + 7) * 1920) % 1920)} r={6 + rnd(i + 1) * 10} fill="#fff" opacity={0.08} />)}
      <Cam cx={cx} cy={cy} s={s} r={r}>
        {tarjeta && <g><rect x={50} y={500} width={980} height={1180} rx={60} fill="#000" opacity={0.18} transform="translate(12,16)" /><rect x={50} y={500} width={980} height={1180} rx={60} fill="#fffaf0" {...P} /></g>}
        {children}
      </Cam>
    </Stage>
  );
};

const Palomita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={46} fill="#3fb85a" stroke={INK} strokeWidth={6} /><path d="M-20,0 L-5,17 L22,-16" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Tache: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={46} fill="#ff3a4a" stroke={INK} strokeWidth={6} /><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>
);

/** Tiroides caricatura: mariposa rosa-roja con ojitos */
const Tiroides: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; c?: string; lentes?: boolean; gorra?: boolean; mira?: [number, number] }> =
  ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', c = TIRO, lentes = false, gorra = false, mira = [0, 0] }) => {
    const f = useCurrentFrame();
    const b = Math.sin(f / 7) * 4;
    return (
      <g transform={`translate(${x},${y + b}) scale(${s})`}>
        <ellipse cx={10} cy={150} rx={150} ry={22} fill="#000" opacity={0.15} />
        <path d="M-30,10 Q0,30 30,10 L34,62 Q0,80 -34,62 Z" fill={c} {...P} />
        <path d="M-18,0 C-50,-150 -180,-140 -170,0 C-162,120 -70,150 -22,70 Z" fill={c} {...P} />
        <path d="M18,0 C50,-150 180,-140 170,0 C162,120 70,150 22,70 Z" fill={c} {...P} />
        <path d="M-150,10 C-140,90 -80,110 -40,70" fill="none" stroke="#b83a4a" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        <path d="M150,10 C140,90 80,110 40,70" fill="none" stroke="#b83a4a" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        <ellipse cx={-110} cy={-70} rx={30} ry={14} fill="#fff" opacity={0.45} transform="rotate(-30,-110,-70)" />
        <ellipse cx={110} cy={-70} rx={30} ry={14} fill="#fff" opacity={0.45} transform="rotate(30,110,-70)" />
        <Ojitos x={0} y={-10} sep={180} r={30} tipo={ojos} mira={mira} piel={c} />
        {lentes && <g fill="none" stroke={INK} strokeWidth={7}><circle cx={-90} cy={-10} r={42} /><circle cx={90} cy={-10} r={42} /><path d="M-48,-14 Q0,-34 48,-14" /></g>}
        <Boquita x={0} y={48} tipo={boca} w={22} />
        {gorra && <g transform="translate(0,-110)">
          <path d="M-110,0 Q-100,-90 0,-96 Q100,-90 110,0 Z" fill="#2a4a8a" {...P} />
          <rect x={-150} y={-10} width={300} height={26} rx={12} fill="#1a2a5a" {...P} strokeWidth={5} />
          <circle cx={0} cy={-56} r={18} fill="#ffd23f" stroke={INK} strokeWidth={4} />
        </g>}
      </g>
    );
  };

/** Gota de yodo con ojitos (morada) */
const GotaYodo: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; o?: number; r?: number }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', o = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M0,-110 C40,-50 80,-10 80,30 A80,80 0 0 1 -80,30 C-80,-10 -40,-50 0,-110 Z" fill={YODO} {...P} />
    <ellipse cx={-36} cy={-10} rx={14} ry={26} fill="#fff" opacity={0.45} transform="rotate(25,-36,-10)" />
    <Ojitos x={0} y={20} sep={50} r={18} tipo={ojos} piel={YODO} />
    <Boquita x={0} y={62} tipo={boca} w={16} />
  </g>
);

type TipoCarton = 'avena' | 'vaca' | 'almendra' | 'soya';
const CC: Record<TipoCarton, [string, string]> = { avena: ['#f4e6c8', '#c89a50'], vaca: ['#ffffff', '#3f7fe0'], almendra: ['#f0d8c0', '#a8683a'], soya: ['#eaf4d8', '#6aa83a'] };
/** Cartón de bebida (avena, vaca, almendra, soya); fort = sello dorado con gota de yodo */
const Carton: React.FC<{ x: number; y: number; s?: number; r?: number; tipo?: TipoCarton; fort?: number; cara?: Ojos; tache?: boolean }> = ({ x, y, s = 1, r = 0, tipo = 'avena', fort = 0, cara, tache = false }) => {
  const [b, c] = CC[tipo];
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={8} cy={146} rx={100} ry={14} fill="#000" opacity={0.18} />
      <rect x={-90} y={-120} width={180} height={262} rx={10} fill={b} {...P} />
      <path d="M-90,-120 L-60,-190 L60,-190 L90,-120 Z" fill={b} {...P} />
      <rect x={-64} y={-212} width={128} height={24} rx={6} fill={c} {...P} strokeWidth={5} />
      <rect x={-90} y={-50} width={180} height={96} fill={c} stroke={INK} strokeWidth={5} />
      {tipo === 'avena' && <g><path d="M0,30 L0,-36" stroke="#f4e6c8" strokeWidth={6} />{[-26, -10, 6].map((k, i) => <g key={i}><ellipse cx={-12} cy={k} rx={9} ry={14} fill="#f4e6c8" transform={`rotate(-30,-12,${k})`} /><ellipse cx={12} cy={k + 6} rx={9} ry={14} fill="#f4e6c8" transform={`rotate(30,12,${k + 6})`} /></g>)}</g>}
      {tipo === 'vaca' && <g><path d="M-90,-100 q30,10 40,40 q-20,20 -40,10 Z M40,-110 q30,0 40,20 q-10,30 -40,20 Z M-60,70 q30,-10 40,20 q-20,30 -40,10 Z" fill={INK} /><circle cx={-20} cy={0} r={22} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={20} cy={0} r={22} fill="#fff" stroke={INK} strokeWidth={4} /></g>}
      {tipo === 'almendra' && <ellipse cx={0} cy={0} rx={22} ry={34} fill="#f0d8c0" stroke={INK} strokeWidth={4} />}
      {tipo === 'soya' && <path d="M-36,10 Q0,-40 36,10 Q0,30 -36,10 Z" fill="#b8e08a" stroke={INK} strokeWidth={4} />}
      <rect x={40} y={-120} width={50} height={262} fill="#000" opacity={0.08} />
      <path d="M-70,-100 L-70,-70" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      {fort > 0 && <g transform={`translate(48,96) scale(${fort})`}>
        <circle r={36} fill="#ffd23f" {...P} strokeWidth={5} />
        <path d="M0,-22 C10,-8 16,0 16,8 A16,16 0 0 1 -16,8 C-16,0 -10,-8 0,-22 Z" fill={YODO} stroke={INK} strokeWidth={3} />
      </g>}
      {cara && <Ojitos x={-20} y={96} sep={44} r={15} tipo={cara} piel={b} />}
      {tache && <Tache x={48} y={96} s={0.7} />}
    </g>
  );
};

const Vaso: React.FC<{ x: number; y: number; s?: number; c?: string; nivel?: number; r?: number }> = ({ x, y, s = 1, c = '#f4e6c8', nivel = 0.8, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d={`M-46,${70 - 140 * nivel} L46,${70 - 140 * nivel} L40,70 L-40,70 Z`} fill={c} />
    <path d="M-52,-70 L52,-70 L42,74 L-42,74 Z" fill="#dff4ff" fillOpacity={0.35} {...P} strokeWidth={6} />
    <path d="M-34,-50 L-30,50" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);

const Yogur: React.FC<{ x: number; y: number; s?: number; veg?: boolean }> = ({ x, y, s = 1, veg = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-70,-60 L70,-60 L56,80 L-56,80 Z" fill={veg ? '#e8f4d8' : '#fff'} {...P} />
    <rect x={-80} y={-80} width={160} height={26} rx={8} fill={veg ? '#6aa83a' : '#ff8ac0'} {...P} strokeWidth={5} />
    <rect x={-64} y={-10} width={128} height={40} fill={veg ? '#6aa83a' : '#ff8ac0'} opacity={0.7} />
    {veg && <path d="M40,-100 q30,-30 50,-10 q-20,30 -50,10 Z" fill="#7ed957" stroke={INK} strokeWidth={4} />}
  </g>
);
const Queso: React.FC<{ x: number; y: number; s?: number; veg?: boolean }> = ({ x, y, s = 1, veg = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-100,60 L100,60 L100,-10 L-100,-60 Z" fill={veg ? '#f4eab8' : '#ffc83a'} {...P} />
    <path d="M-100,-60 L100,-10 L60,-50 Z" fill={veg ? '#fff4c8' : '#ffe07a'} {...P} />
    {[[-50, 10, 14], [20, 30, 10], [60, 10, 8], [-10, -10, 8]].map(([a, b2, r2], i) => <circle key={i} cx={a} cy={b2} r={r2} fill={veg ? '#e0d098' : '#e8a020'} stroke={INK} strokeWidth={3} />)}
    {veg && <path d="M70,-50 q30,-30 50,-10 q-20,30 -50,10 Z" fill="#7ed957" stroke={INK} strokeWidth={4} />}
  </g>
);

/** Etiqueta nutrimental: filas de texto simulado; la fila 4 es la del yodo */
const Etiqueta: React.FC<{ x: number; y: number; s?: number; resalta?: number; ok?: number; tache?: number }> = ({ x, y, s = 1, resalta = 0, ok = 0, tache = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-230} width={340} height={460} rx={14} fill="#fff" {...P} />
    <rect x={-140} y={-200} width={200} height={30} rx={6} fill={INK} />
    <rect x={-150} y={-150} width={300} height={10} fill={INK} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        {i === 4 && resalta > 0 && <rect x={-160} y={-118 + i * 56} width={320} height={50} rx={8} fill="#ffe680" opacity={resalta} />}
        <rect x={-140} y={-104 + i * 56} width={[150, 120, 170, 110, 90, 140][i]} height={20} rx={6} fill={i === 4 ? YODO : '#8a8aa0'} />
        <rect x={80} y={-104 + i * 56} width={50} height={20} rx={6} fill="#8a8aa0" />
        <path d={`M-150,${-74 + i * 56} L150,${-74 + i * 56}`} stroke="#c8ccd8" strokeWidth={3} />
      </g>
    ))}
    {ok > 0 && <Palomita x={150} y={128} s={0.7 * ok} />}
    {tache > 0 && <Tache x={150} y={128} s={0.7 * tache} />}
  </g>
);

const LupaZoom: React.FC<{ x: number; y: number; r: number; o?: number; children: React.ReactNode; id: string }> = ({ x, y, r, o = 1, children, id }) => (
  <g opacity={o}>
    <line x1={x + r * 0.7} y1={y + r * 0.7} x2={x + r * 1.25} y2={y + r * 1.25} stroke={INK} strokeWidth={44} strokeLinecap="round" />
    <line x1={x + r * 0.75} y1={y + r * 0.75} x2={x + r * 1.2} y2={y + r * 1.2} stroke="#8a5a3a" strokeWidth={28} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r} fill="#fffaf0" />
    <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={22} />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#c8ccd8" strokeWidth={10} />
    <path d={`M${x - r * 0.6},${y - r * 0.3} A${r * 0.7},${r * 0.7} 0 0 1 ${x - r * 0.2},${y - r * 0.65}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
  </g>
);

/** Supermercado: anaqueles llenos, letrero colgante, piso de mosaico */
const Super: React.FC<{ piso?: number; children?: React.ReactNode; veg?: boolean }> = ({ piso = 1480, children, veg = false }) => {
  const f = useCurrentFrame();
  const cols = ['#ff8a5a', '#ffd23f', '#7ed957', '#6ec8ff', '#ff8ac0', '#b07aff', '#f4e6c8', '#ffffff'];
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3a6a7a" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-400 + i * 200} y={-300} width={100} height={piso + 300} fill="#3f7080" />)}
      {/* lámparas */}
      {[100, 540, 980].map((x) => <g key={x}><rect x={x - 120} y={470} width={240} height={26} rx={10} fill="#f4f6f8" {...P} strokeWidth={4} /><ellipse cx={x} cy={500} rx={150} ry={20} fill="#fff8d0" opacity={0.25 + 0.05 * Math.sin(f / 5)} /></g>)}
      {/* anaquel */}
      <rect x={-300} y={560} width={1680} height={piso - 560} fill="#2a4a58" {...P} />
      {[760, 990, 1220].map((y, k) => (
        <g key={y}>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = -270 + i * 104;
            const c = cols[Math.floor(rnd(i * 3 + k * 17) * cols.length)];
            const h = 120 + rnd(i + k * 9) * 60;
            return veg && k === 1 ? <g key={i} transform={`translate(${x + 40},${y - 66}) scale(0.4)`}><Carton x={0} y={0} tipo={(['avena', 'almendra', 'soya'] as TipoCarton[])[i % 3]} /></g>
              : <g key={i}><rect x={x} y={y - h} width={86} height={h} rx={8} fill={c} stroke={INK} strokeWidth={4} /><rect x={x + 10} y={y - h + 30} width={66} height={30} rx={4} fill="#fff" opacity={0.6} /></g>;
          })}
          <rect x={-300} y={y} width={1680} height={30} fill="#c8ccd8" {...P} strokeWidth={5} />
          {Array.from({ length: 8 }).map((_, i) => <rect key={'p' + i} x={-200 + i * 210} y={y + 4} width={60} height={22} rx={3} fill="#ffd23f" stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      <rect x={-400} y={piso} width={1880} height={1000} fill="#d8dce4" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-400 + i * 140},${piso} L${-500 + i * 160},${piso + 600}`} stroke="#b8bcc8" strokeWidth={4} />)}
      {children}
    </g>
  );
};

const Carrito: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {children}
    <path d="M-160,-120 L160,-120 L130,60 L-130,60 Z" fill="#c8ccd8" fillOpacity={0.5} {...P} />
    {[-100, -40, 20, 80].map((k) => <path key={k} d={`M${k},-120 L${k * 0.8},60`} stroke={INK} strokeWidth={4} />)}
    <path d="M-150,-60 L150,-60 M-140,0 L140,0" stroke={INK} strokeWidth={4} />
    <path d="M160,-120 L210,-180" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {[-100, 100].map((k) => <circle key={k} cx={k} cy={100} r={26} fill="#3a3a4a" {...P} strokeWidth={5} />)}
    <path d="M-130,60 L-110,90 L110,90 L130,60" fill="none" stroke={INK} strokeWidth={6} />
  </g>
);

/** Corte del cuello con la tiroides (círculo) */
const CorteCuello: React.FC<{ x: number; y: number; r: number; o: number; id: string }> = ({ x, y, r, o, id }) => (
  <g opacity={o}>
    <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
    <circle cx={x} cy={y} r={r} fill="#f4a8a0" />
    <g clipPath={`url(#${id})`}>
      <rect x={x - r * 0.18} y={y - r} width={r * 0.36} height={r * 2} fill="#e8d8f0" stroke={INK} strokeWidth={r * 0.04} />
      {[-0.7, -0.4, -0.1, 0.2, 0.5, 0.8].map((k) => <rect key={k} x={x - r * 0.2} y={y + k * r} width={r * 0.4} height={r * 0.1} rx={r * 0.04} fill="#cdb8e0" />)}
      <g transform={`translate(${x},${y + r * 0.1}) scale(${r / 260})`}><Tiroides x={0} y={0} s={1} ojos="susto" boca="o" /></g>
    </g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={r * 0.06} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Tu leche de avena podría estar dejándote…
  const f = useCurrentFrame();
  const NX = 540, NY = 1250 - 0.95 * 45;
  const s = ip(f, [0, 16, 44], [1.15, 1.2, 4.6]);
  const cy = ip(f, [0, 16, 44], [1080, 1080, NY - 60]);
  const bebe = f < 16;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={NX} cy={cy} s={s}>
        <Cocina barraY={1420}>
          <Carton x={830} y={1280} s={0.75} tipo="avena" />
          <Persona r={VALE} x={540} y={1250} s={0.95} cabeza={{ boca: bebe ? 'o' : 'sonrisa', cejas: 'arriba', mira: [0.6, 0], parpado: bebe ? 0.5 : 0 }}
            brazoI={abajoI} brazoD={{ e: [210, 60], m: bebe ? [80, -130] : [190, -40], mano: 'abierta' }} />
          <Vaso x={540 + 0.95 * (bebe ? 80 : 190)} y={1250 + 0.95 * (bebe ? -170 : -80)} s={0.6} r={bebe ? -40 : 0} nivel={bebe ? 0.5 : 0.4} />
          <CorteCuello x={NX} y={NY} r={70} o={ip(f, [32, 44], [0, 1])} id="cc1" />
          <Impacto x={NX} y={NY} t={(f - 44) / 14} r={70} c="#fff" />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // corto de yodo.
  const f = useCurrentFrame();
  const n = ip(f, [0, 30], [1, 0.15]);
  const [sx, sy] = shake(f, f < 10 ? 8 : 0);
  return (
    <Info c={['#a05ad0', '#2a0e40']} tarjeta={false} cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 38], [1.15, 1.05])}>
      <TejidoCuerpo>
        <Tiroides x={500} y={1120} s={1.25} ojos="susto" boca="o" />
        {/* tanque de yodo que se vacía */}
        <g transform="translate(880,1000)">
          <rect x={-60} y={-200} width={120} height={400} rx={30} fill="#2a2a38" {...P} />
          <rect x={-44} y={184 - 368 * n} width={88} height={368 * n} rx={18} fill={YODO} />
          <GotaYodo x={0} y={-270} s={0.5} ojos="susto" boca="o" />
        </g>
        <Impacto x={480} y={1100} t={f / 14} r={260} c="#fff" />
        <Callout x={480} y={1220} tx={420} ty={1560} t="Tiroides" o={pop(f, 8)} />
      </TejidoCuerpo>
    </Info>
  );
};

const P3: React.FC = () => { // Pero lo raro es que casi nadie lo revisa…
  const f = useCurrentFrame();
  const t = ip(f, [10, 40], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 72], [520, 580])} cy={1060} s={ip(f, [0, 72], [1.1, 1.2])}>
        <Super>
          <Carrito x={800} y={1520} s={0.9}>
            <Carton x={-60} y={-150} s={0.45} tipo="avena" r={-10} />
            {t > 0.95 && <Carton x={50} y={-140} s={0.45} tipo="almendra" r={8} />}
          </Carrito>
          <Persona r={GODIN} x={430} y={1280} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, -0.6] }}
            brazoI={{ e: [-220, 60], m: [-200, -100], mano: 'abierta' }} brazoD={{ e: [220, 100], m: [260 + t * 140, 80 + t * 60], mano: 'puño' }} />
          {t < 0.95 && <Carton x={430 + 0.85 * (260 + t * 140)} y={1280 + 0.85 * (80 + t * 60) - 30} s={0.4} tipo="almendra" />}
          {/* teléfono en la otra mano: no mira */}
          <g transform={`translate(${430 - 0.85 * 200},${1280 - 0.85 * 120})`}><rect x={-30} y={-50} width={60} height={100} rx={10} fill="#2a2a38" {...P} strokeWidth={5} /><rect x={-22} y={-40} width={44} height={74} rx={4} fill="#6ec8ff" /></g>
        </Super>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // en la etiqueta.
  const f = useCurrentFrame();
  const z = ip(f, [4, 18], [0, 1]);
  return (
    <Info c={['#4a8ad0', '#13284a']} tarjeta={false} cy={1080} s={ip(f, [0, 35], [1.0, 1.08])}>
      <Carton x={380} y={1150} s={1.9} tipo="avena" />
      <LupaZoom x={700} y={1000} r={230 * z} o={z} id="lz4">
        <Etiqueta x={700} y={1000} s={1.1} resalta={ip(f, [16, 26], [0, 1])} />
      </LupaZoom>
      <Callout x={600} y={1250} tx={560} ty={1540} t="Etiqueta" o={pop(f, 12)} />
    </Info>
  );
};

/** Mapa de Gran Bretaña e Irlanda simplificado con pines */
const Mapa: React.FC<{ x: number; y: number; s?: number; f0: number }> = ({ x, y, s = 1, f0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-260} y={-300} width={520} height={600} rx={20} fill="#6ec8ff" {...P} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-240,${-240 + i * 120} q40,-14 80,0 t80,0 t80,0 t80,0 t80,0 t80,0`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.4} />)}
      <path d="M20,-260 L70,-230 L60,-170 L100,-120 L90,-40 L140,20 L160,120 L200,180 L120,230 L20,220 L60,160 L10,100 L30,30 L-20,-40 L10,-110 L-30,-170 L0,-220 Z" fill="#7ed957" {...P} />
      <path d="M-170,-70 L-90,-100 L-60,-40 L-80,40 L-150,70 L-200,20 Z" fill="#7ed957" {...P} />
      {[[140, 160, f0], [-90, -60, f0 + 12]].map(([px, py, d], i) => (
        <g key={i} transform={`translate(${px},${py - Math.max(0, 1 - pop(f, d)) * 120}) scale(${pop(f, d)})`}>
          <path d="M0,0 C-30,-40 -40,-60 -40,-80 A40,40 0 0 1 40,-80 C40,-60 30,-40 0,0 Z" fill="#ff3a4a" {...P} strokeWidth={5} />
          <circle cx={0} cy={-80} r={14} fill="#fff" />
        </g>
      ))}
    </g>
  );
};

const P5: React.FC = () => { // Investigadores de Surrey y de Belfast
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 70], [1.05, 1.15])}>
        <Laboratorio>
          <Mapa x={700} y={880} s={0.85} f0={6} />
          <Persona r={LUPE} x={330} y={1250} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.4] }}
            brazoI={abajoI} brazoD={{ e: [220, 0], m: [330, -160], mano: 'señala' }} />
        </Laboratorio>
        <Callout x={700 + 0.85 * 140} y={880 + 0.85 * 80} tx={760} ty={1320} t="Surrey" o={pop(f, 14)} s={0.85} />
        <Callout x={700 - 0.85 * 90} y={880 - 0.85 * 140} tx={560} ty={690} t="Belfast" o={pop(f, 26)} s={0.85} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // simularon qué pasa si cambias
  const f = useCurrentFrame();
  const g = f * 4;
  return (
    <Info c={['#3ab0a0', '#0a2e2a']} cy={1080}>
      {/* monitor */}
      <rect x={130} y={640} width={820} height={560} rx={30} fill="#2a2a38" {...P} />
      <rect x={160} y={670} width={760} height={500} rx={14} fill="#163a4a" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={190} y={700 + i * 56} width={60 + ((i * 97 + f * 6) % 160)} height={16} rx={6} fill="#7ed957" opacity={0.5} />)}
      <Carton x={430} y={930} s={0.7} tipo="vaca" />
      <path d={`M520,930 L640,930`} stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" strokeDasharray="20 14" strokeDashoffset={-f * 3} />
      <path d="M620,900 L660,930 L620,960" fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <Carton x={760} y={930} s={0.7 * pop(f, 14)} tipo="avena" />
      {/* engranes */}
      {[[260, 1360, 70, 1], [400, 1420, 50, -1]].map(([x, y, r, d], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${g * d})`}>
          {Array.from({ length: 8 }).map((_, k) => <rect key={k} x={-14} y={-r - 22} width={28} height={30} fill="#c8ccd8" stroke={INK} strokeWidth={4} transform={`rotate(${k * 45})`} />)}
          <circle r={r} fill="#c8ccd8" {...P} /><circle r={r * 0.35} fill="#8a8aa0" {...P} strokeWidth={4} />
        </g>
      ))}
      <rect x={480} y={1220} width={120} height={60} fill="#4a4a5a" {...P} />
      <rect x={380} y={1280} width={320} height={30} rx={10} fill="#4a4a5a" {...P} />
      <Persona r={LUPE} x={810} y={1480} s={0.5} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, -1] }} brazoI={{ e: [-220, 40], m: [-160, -120], mano: 'abierta' }} brazoD={abajoD} />
    </Info>
  );
};

const P7: React.FC = () => { // leche, yogur y queso
  const f = useCurrentFrame();
  const sw = (d: number) => ip(f, [d, d + 8], [0, 1]);
  const flip = (k: number) => Math.abs(Math.cos(k * Math.PI));
  const items = [0, 15, 35];
  return (
    <Info c={['#4a8ad0', '#13284a']} cy={1080}>
      {items.map((d, i) => {
        const k = sw(d), veg = k > 0.5, x = 230 + i * 310;
        return (
          <g key={i} transform={`translate(${x},1060) scale(${flip(k)},1)`}>
            <rect x={-140} y={-260} width={280} height={520} rx={30} fill={veg ? '#e8ffe0' : '#eef4ff'} {...P} strokeWidth={5} />
            {i === 0 && <Carton x={0} y={20} s={0.9} tipo={veg ? 'avena' : 'vaca'} />}
            {i === 1 && <Yogur x={0} y={20} s={1.2} veg={veg} />}
            {i === 2 && <Queso x={0} y={20} s={1.1} veg={veg} />}
          </g>
        );
      })}
      {items.map((d, i) => <path key={'a' + i} d={`M${230 + i * 310 - 60},1400 q60,50 120,0`} fill="none" stroke="#3fb85a" strokeWidth={12} strokeLinecap="round" opacity={sw(d)} />)}
    </Info>
  );
};

const P8: React.FC = () => { // por versiones vegetales.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 48], [1120, 1060])} s={ip(f, [0, 48], [1.05, 1.15])}>
        <Parque>
          {(['avena', 'almendra', 'soya'] as TipoCarton[]).map((t, i) => {
            const x = 260 + i * 280, e = pop(f, 4 + i * 8);
            return (
              <g key={t}>
                <path d={`M${x},1420 L${x},${1420 - 160 * e}`} stroke="#3a8a2a" strokeWidth={14} />
                <path d={`M${x},${1420 - 80 * e} q-60,-30 -80,-80 q50,0 80,60 M${x},${1420 - 110 * e} q60,-30 80,-80 q-50,0 -80,60`} fill="#7ed957" stroke={INK} strokeWidth={5} />
                <Carton x={x} y={1420 - 160 * e - 130} s={0.7 * e} tipo={t} cara="feliz" />
              </g>
            );
          })}
        </Parque>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Usaron la dieta real
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 40], [1.15, 1.25])}>
        <Comedor mesaY={1320}>
          <Persona r={GODIN} x={540} y={1180} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.8] }}
            brazoI={{ e: [-220, 100], m: [-150, 150], mano: 'puño' }} brazoD={{ e: [220, 100], m: [150, 150], mano: 'puño' }} />
          <Plato x={540} y={1330} s={0.8} montaña={0.4} />
          <Vaso x={320} y={1270} s={0.7} c="#ffffff" />
          <g transform={`translate(780,1240) scale(${pop(f, 6)})`}><Queso x={0} y={0} s={0.6} /></g>
          <Yogur x={880} y={1270} s={0.5 * pop(f, 12)} />
          {/* libreta de registro */}
          <g transform={`translate(190,1300) rotate(-8) scale(${pop(f, 16)})`}>
            <rect x={-70} y={-90} width={140} height={180} rx={10} fill="#fffaf0" {...P} strokeWidth={5} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M-46,${-50 + k * 34} L${-46 + (k < Math.floor(f / 8) ? 92 : 30)},${-50 + k * 34}`} stroke="#3f7fe0" strokeWidth={6} strokeLinecap="round" />)}
          </g>
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // de más de tres mil quinientas personas.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [4, 50], [0, 3500]) / 100) * 100;
  const pieles = ['#f1b38a', '#a8673f', '#f0c8a0', '#c88a5a', '#8a5030'];
  const pelos = ['#1d191a', '#6a3a1e', '#eeeeee', '#c89a50', '#2a1a14'];
  return (
    <Info c={['#e0904a', '#4a1a08']} cy={1080} s={ip(f, [0, 72], [1.08, 1.0])}>
      {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 7 }).map((_, c) => {
        const k = r * 7 + c, e = pop(f, k * 1.1);
        const x = 160 + c * 127, y = 820 + r * 140;
        return (
          <g key={k} transform={`translate(${x},${y}) scale(${e})`}>
            <path d="M-46,70 Q-46,20 0,20 Q46,20 46,70 Z" fill={['#ff8a5a', '#6ec8ff', '#7ed957', '#ffd23f', '#ff8ac0'][k % 5]} {...P} strokeWidth={4} />
            <circle cx={0} cy={-10} r={36} fill={pieles[k % 5]} {...P} strokeWidth={4} />
            <path d="M-36,-16 Q-30,-50 0,-48 Q30,-50 36,-16 Q20,-34 0,-32 Q-20,-34 -36,-16 Z" fill={pelos[(k * 3) % 5]} />
            <circle cx={-12} cy={-8} r={5} fill={INK} /><circle cx={12} cy={-8} r={5} fill={INK} />
            <path d="M-10,8 Q0,16 10,8" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      }))}
      <Cifra x={540} y={640} texto={n.toLocaleString('es-MX').replace(',', '.')} s={0.6 * pop(f, 2)} />
    </Info>
  );
};

const NUT = [
  { t: 'Calcio', c: '#f4ecd8' }, { t: 'B12', c: '#e8453a' }, { t: 'Riboflavina', c: '#ffb020' }, { t: 'Yodo', c: YODO },
];

const P11: React.FC = () => { // Bajaron cuatro nutrientes:
  const f = useCurrentFrame();
  const baja = ip(f, [12, 44], [0, 1]);
  const finales = [0.7, 0.62, 0.66, 0.35];
  return (
    <Info c={['#d05a6a', '#3a0e1a']} cy={1080}>
      <path d="M150,620 L150,1460 L960,1460" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      {NUT.map((n, i) => {
        const h = 700 * (1 - baja * (1 - finales[i])) * pop(f, i * 3);
        const x = 260 + i * 190;
        return (
          <g key={i}>
            <rect x={x - 60} y={1455 - h} width={120} height={h} rx={14} fill={n.c} {...P} />
            <path d={`M${x},${1455 - h - 120} l0,70 m-28,-28 l28,28 l28,-28`} fill="none" stroke="#ff3a4a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={baja} />
          </g>
        );
      })}
      <Cifra x={540} y={640} texto="4" s={0.55 * pop(f, 6)} />
    </Info>
  );
};

/** Ícono de nutriente con cara */
const Nutriente: React.FC<{ i: number; x: number; y: number; s?: number; o?: number; ojos?: Ojos }> = ({ i, x, y, s = 1, o = 1, ojos = 'feliz' }) => (
  <g opacity={o}>
    {i === 0 && <Hueso x={x} y={y} s={0.75 * s} ojos={ojos} />}
    {i === 1 && <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,-100 L86,-50 L86,50 L0,100 L-86,50 L-86,-50 Z" fill="#e8453a" {...P} />
      <circle cx={0} cy={0} r={30} fill="#ff9a8a" stroke={INK} strokeWidth={4} opacity={0.6} />
      <Ojitos x={0} y={-16} sep={50} r={17} tipo={ojos} piel="#e8453a" /><Boquita x={0} y={34} w={16} />
    </g>}
    {i === 2 && <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,-110 L80,0 L0,110 L-80,0 Z" fill="#ffb020" {...P} />
      <path d="M0,-110 L0,110 M-80,0 L80,0" stroke="#ffd870" strokeWidth={5} />
      <Ojitos x={0} y={-12} sep={50} r={17} tipo={ojos} piel="#ffb020" /><Boquita x={0} y={34} w={16} />
    </g>}
    {i === 3 && <GotaYodo x={x} y={y + 10} s={s} ojos={ojos} />}
  </g>
);

const P12: React.FC = () => { // calcio, vitamina B doce,
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} cy={1080} s={ip(f, [0, 57], [1.0, 1.06])}>
      {[0, 1, 2, 3].map((i) => {
        const x = 300 + (i % 2) * 480, y = 820 + Math.floor(i / 2) * 480;
        const e = i === 0 ? pop(f, 0) : i === 1 ? pop(f, 19) : 0;
        return <g key={i}>
          <circle cx={x} cy={y} r={170} fill="#fff" stroke={INK} strokeWidth={5} strokeDasharray={e > 0 ? undefined : '16 12'} />
          {e > 0 && <g transform={`translate(${x},${y}) scale(${e}) translate(${-x},${-y})`}><Nutriente i={i} x={x} y={y} s={1.1} /></g>}
          {e > 0 && <Callout x={x} y={y + 120} tx={x + (i % 2 ? -60 : 60)} ty={y + 230} t={NUT[i].t} o={e} s={0.85} />}
        </g>;
      })}
    </Info>
  );
};

const P13: React.FC = () => { // riboflavina y yodo.
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} cy={1080} s={ip(f, [0, 57], [1.06, 1.12])}>
      {[0, 1, 2, 3].map((i) => {
        const x = 300 + (i % 2) * 480, y = 820 + Math.floor(i / 2) * 480;
        const e = i < 2 ? 1 : i === 2 ? pop(f, 0) : pop(f, 34);
        return <g key={i}>
          <circle cx={x} cy={y} r={170} fill={i === 3 && e > 0 ? '#f0e0ff' : '#fff'} stroke={INK} strokeWidth={5} opacity={i < 2 ? 0.5 : 1} />
          {e > 0 && <g transform={`translate(${x},${y}) scale(${e}) translate(${-x},${-y})`} opacity={i < 2 ? 0.5 : 1}><Nutriente i={i} x={x} y={y} s={1.1} ojos={i === 3 ? 'susto' : 'feliz'} /></g>}
          {i >= 2 && e > 0 && <Callout x={x} y={y + 120} tx={x + (i % 2 ? -60 : 60)} ty={y + 230} t={NUT[i].t} o={e} s={0.85} />}
        </g>;
      })}
      <Impacto x={780} y={1300} t={(f - 34) / 14} r={200} c={YODO} />
    </Info>
  );
};

const P14: React.FC = () => { // El yodo es el más grave:
  const f = useCurrentFrame();
  const luz = Math.floor(f / 6) % 2;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 55], [1.1, 1.2])}>
        <Consultorio piso={1520}>
          {/* torreta de alarma */}
          <g transform="translate(700,700)">
            <ellipse cx={0} cy={0} rx={220} ry={150} fill={luz ? '#ff3a4a' : '#ff8a3a'} opacity={0.25} />
            <path d="M-60,40 L-50,-60 Q0,-110 50,-60 L60,40 Z" fill={luz ? '#ff3a4a' : '#c82a3a'} {...P} />
            <rect x={-80} y={40} width={160} height={36} rx={8} fill="#4a4a5a" {...P} />
          </g>
          <GotaYodo x={700} y={1080} s={1.4} ojos="susto" boca="o" r={Math.sin(f / 3) * 6} />
          <Persona r={LUPE} x={300} y={1300} s={0.8} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, -0.3] }}
            brazoI={abajoI} brazoD={{ e: [220, 20], m: [330, -100], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // tu tiroides lo usa (zoom al cuello)
  const f = useCurrentFrame();
  const NX = 540, NY = 1260 - 0.95 * 45;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={NX} cy={ip(f, [0, 24], [1100, NY - 60])} s={ip(f, [0, 24], [1.2, 4.6])}>
        <Gimnasio>
          <Persona r={VALE} x={540} y={1260} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, -0.5] }}
            brazoI={{ e: [-220, 40], m: [-120, -60], mano: 'abierta' }} brazoD={{ e: [220, 40], m: [120, -60], mano: 'abierta' }} />
          <CorteCuello x={NX} y={NY} r={70} o={ip(f, [12, 22], [0, 1])} id="cc15" />
          <Impacto x={NX} y={NY} t={(f - 22) / 12} r={70} c="#fff" />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // para fabricar las hormonas
  const f = useCurrentFrame();
  const g = (f * 8) % 160;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.05}>
        <TejidoCuerpo>
          {/* banda transportadora */}
          <rect x={-100} y={1360} width={1280} height={50} rx={25} fill="#4a4a5a" {...P} />
          {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-60 + i * 140} cy={1385} r={16} fill="#8a8aa0" stroke={INK} strokeWidth={4} />)}
          <Tiroides x={540} y={1080} s={1.2} ojos="feliz" boca="grande" />
          {[0, 1].map((k) => <GotaYodo key={k} x={-40 + ((f * 6 + k * 200) % 420)} y={1290} s={0.45} />)}
          {[0, 1, 2].map((k) => <Hormona key={k} x={720 + ((f * 6 + k * 140) % 420)} y={1280} s={0.42} c="#ffd23f" acc="casco" baila={0.3} seed={k} />)}
          <Callout x={720} y={1290} tx={640} ty={1560} t="Hormonas" o={pop(f, 6)} />
          <g transform={`translate(${200 + g},0)`} opacity={0} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // que marcan tu ritmo.
  const f = useCurrentFrame();
  const a = Math.sin(f / 5) * 30;
  const salto = Math.abs(Math.sin(f / 5)) * 40;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 44], [1.1, 1.18])}>
        <Gimnasio>
          <Persona r={VALE} x={380} y={1260 - salto} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', sudor: 0.5 }}
            brazoI={{ e: [-200, -40], m: [-160, -200], mano: 'puño' }} brazoD={{ e: [200, -40 + a], m: [160, -200 + a], mano: 'puño' }} />
          {/* metrónomo */}
          <g transform="translate(820,1240)">
            <path d="M-110,160 L-60,-220 L60,-220 L110,160 Z" fill="#8a5a3a" {...P} />
            <path d="M-80,160 L-40,-180 L40,-180 L80,160 Z" fill="#6a3a1e" />
            <g transform={`translate(0,120) rotate(${a})`}><rect x={-6} y={-320} width={12} height={320} fill="#c8ccd8" stroke={INK} strokeWidth={4} /><rect x={-26} y={-250} width={52} height={40} rx={6} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>
            <rect x={-130} y={150} width={260} height={30} rx={8} fill="#6a3a1e" {...P} strokeWidth={5} />
          </g>
          <Corazon x={820} y={760} s={0.9 + 0.12 * Math.abs(Math.sin(f / 5))} cara />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // Las bebidas sin fortificar
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 48], [1.15, 1.25])}>
        <Super veg>
          <Persona r={GODIN} x={380} y={1300} s={0.8} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, -0.4] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [280, -60], mano: 'abierta' }} />
          <Carton x={380 + 0.8 * 300} y={1300 - 0.8 * 140} s={0.75} tipo="avena" tache={pop(f, 16) > 0.5} />
          <g transform="translate(830,1180)">
            <rect x={-50} y={-170} width={100} height={340} rx={24} fill="#2a2a38" {...P} />
            <rect x={-34} y={150 - 8} width={68} height={8} rx={4} fill={YODO} />
            <GotaYodo x={0} y={-230} s={0.4} ojos="susto" boca="triste" />
          </g>
        </Super>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // traen apenas el dos por ciento del yodo de la leche de vaca.
  const f = useCurrentFrame();
  const h = ip(f, [6, 40], [0, 1]);
  return (
    <Info c={['#a05ad0', '#2a0e40']} cy={1080}>
      <path d="M140,1420 L940,1420" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* vaca: 100 % */}
      <rect x={210} y={1415 - 640 * h} width={180} height={640 * h} rx={16} fill={YODO} {...P} />
      <Carton x={300} y={1580} s={0.5 * pop(f, 0)} tipo="vaca" />
      {/* avena sin fortificar: 2 % */}
      <rect x={690} y={1415 - 13 * h} width={180} height={Math.max(2, 13 * h)} rx={6} fill={YODO} {...P} strokeWidth={5} />
      <Carton x={780} y={1580} s={0.5 * pop(f, 8)} tipo="avena" />
      {Array.from({ length: 6 }).map((_, i) => <GotaYodo key={i} x={250 + (i % 2) * 90} y={1350 - Math.floor(i / 2) * 180} s={0.35 * ip(f, [30 + i * 4, 40 + i * 4], [0, 1])} />)}
      <GotaYodo x={780} y={1350} s={0.3 * ip(f, [50, 60], [0, 1])} ojos="sueño" boca="triste" />
      <Cifra x={780} y={1000} texto="2%" s={0.55 * pop(f, 46)} />
      <Cifra x={300} y={680} texto="100%" s={0.45 * pop(f, 24)} />
    </Info>
  );
};

const P20: React.FC = () => { // Y en el estudio,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 30], [1.15, 1.2])}>
        <Laboratorio>
          {[0, 1, 2, 3, 4].map((i) => <Carton key={i} x={520 + i * 110} y={1300} s={0.45} tipo={(['avena', 'almendra', 'soya'] as TipoCarton[])[i % 3]} />)}
          <Persona r={LUPE} x={340} y={1250} s={0.85} cabeza={{ boca: 'plana', cejas: 'normal', mira: [1, 0.5] }}
            brazoI={{ e: [-200, 100], m: [-60, 120], mano: 'abierta' }} brazoD={{ e: [220, 60], m: [190, -40], mano: 'señala' }} />
          <g transform="translate(290,1350) rotate(-8)"><rect x={-70} y={-90} width={140} height={180} rx={10} fill="#c8a070" {...P} strokeWidth={5} /><rect x={-56} y={-70} width={112} height={150} fill="#fff" />{[0, 1, 2].map((k) => <path key={k} d={`M-40,${-40 + k * 40} l80,0`} stroke="#8a8aa0" strokeWidth={6} />)}</g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // solo doce de cada cien productos
  const f = useCurrentFrame();
  const sel = [3, 17, 24, 38, 41, 52, 60, 66, 73, 85, 91, 98];
  return (
    <Info c={['#4a8ad0', '#13284a']} cy={1090}>
      {Array.from({ length: 100 }).map((_, i) => {
        const r = Math.floor(i / 10), c = i % 10, x = 135 + c * 90, y = 640 + r * 100;
        const on = sel.includes(i) && f > 18 + sel.indexOf(i) * 2;
        return <g key={i} transform={`translate(${x},${y}) scale(${0.25 * pop(f, i * 0.12)})`}>
          {on && <circle r={190} fill={YODO} opacity={0.5} />}
          <Carton x={0} y={0} tipo="avena" fort={on ? 1 : 0} />
          {!on && f > 18 && <rect x={-90} y={-210} width={180} height={360} fill="#13284a" opacity={0.35} />}
        </g>;
      })}
      <Cifra x={540} y={1690} texto={`${Math.min(12, Math.max(0, Math.floor((f - 16) / 2)))} de 100`} s={0.5 * pop(f, 14)} />
    </Info>
  );
};

const P22: React.FC = () => { // tenían yodo añadido.
  const f = useCurrentFrame();
  const t = ip(f, [4, 24], [0, 1]);
  return (
    <Info c={['#a05ad0', '#2a0e40']} cy={1080} s={ip(f, [0, 48], [1.0, 1.08])}>
      <Carton x={540} y={1200} s={1.6} tipo="avena" fort={pop(f, 24)} cara={t > 0.9 ? 'feliz' : 'normal'} />
      <GotaYodo x={ip(t, [0, 1], [880, 560])} y={760 + Math.sin(t * Math.PI) * -200 + t * 220} s={0.8 * (1 - ip(t, [0.85, 1], [0, 1]))} ojos="feliz" boca="grande" r={t * 360} />
      <Impacto x={617} y={1354} t={(f - 24) / 14} r={120} c="#ffd23f" />
      <Callout x={617} y={1354} tx={480} ty={1600} t="Yodo añadido" o={pop(f, 28)} />
    </Info>
  );
};

const P23: React.FC = () => { // No tienes que dejar la avena:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 48], [1080, 1040])} s={ip(f, [0, 48], [1.2, 1.35])}>
        <Cocina barraY={1420}>
          <Persona r={VALE} x={540} y={1250} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.4, rubor: 1 }}
            brazoI={{ e: [-200, 160], m: [-40, 200], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [40, 200], mano: 'abierta' }} inclina={Math.sin(f / 6) * 4} />
          <Carton x={540} y={1440} s={0.85} tipo="avena" cara="feliz" />
          {[0, 1].map((k) => <Corazon key={k} x={760 + k * 80} y={900 - ((f * 2 + k * 30) % 120)} s={0.35} />)}
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // busca una fortificada
  const f = useCurrentFrame();
  const t = ip(f, [4, 22], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560} cy={1060} s={ip(f, [0, 38], [1.15, 1.25])}>
        <Super veg>
          <Persona r={VALE} x={400} y={1300} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.4] }}
            brazoI={abajoI} brazoD={{ e: [220, 0], m: [250 + t * 60, -120 - t * 60], mano: 'abierta' }} />
          <Carton x={400 + 0.85 * (250 + t * 60)} y={1300 + 0.85 * (-120 - t * 60) - 40} s={0.7} tipo="avena" fort={pop(f, 14)} />
          <Impacto x={400 + 0.85 * 310 + 34} y={1300 - 0.85 * 180 + 30} t={(f - 14) / 12} r={80} c="#ffd23f" />
        </Super>
        <Callout x={400 + 0.85 * 310 + 34} y={1300 - 0.85 * 180 + 30} tx={600} ty={1520} t="Fortificada" o={pop(f, 18)} s={0.85} />
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // y lee la etiqueta.
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} tarjeta={false} cy={1080}>
      <Etiqueta x={440} y={1080} s={1.6} resalta={ip(f, [6, 16], [0, 1])} ok={pop(f, 22)} />
      <LupaZoom x={460} y={1080 - 118 + 4 * 56 * 1.6 - 60} r={150} id="lz25">
        <Etiqueta x={460 + 40} y={1080 - 40} s={2.4} resalta={1} />
      </LupaZoom>
      <Callout x={330} y={1150} tx={260} ty={1560} t="Yodo" o={pop(f, 10)} />
    </Info>
  );
};

const P26: React.FC = () => { // Tu tiroides no lee,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 44], [1.1, 1.2])}>
        <TejidoCuerpo>
          <Tiroides x={540} y={1060} s={1.4} ojos="normal" boca="plana" lentes mira={[0, 1]} />
          {/* libro al revés */}
          <g transform={`translate(540,1330) rotate(${180 + Math.sin(f / 6) * 6})`}>
            <path d="M-150,-90 L0,-70 L150,-90 L150,90 L0,110 L-150,90 Z" fill="#6ec8ff" {...P} />
            <path d="M0,-70 L0,110" stroke={INK} strokeWidth={6} />
            {[0, 1, 2].map((k) => <path key={k} d={`M-120,${-40 + k * 40} l90,8 M30,${-30 + k * 40} l90,-8`} stroke="#fff" strokeWidth={6} />)}
          </g>
          {f > 16 && <g transform={`translate(800,800) scale(${pop(f, 16)})`}><circle r={60} fill="#fffaf0" {...P} /><path d="M-16,-20 Q-16,-40 0,-40 Q20,-40 18,-20 Q16,-6 0,4 L0,14" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle cx={0} cy={34} r={6} fill={INK} /></g>}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // pero sí cobra.
  const f = useCurrentFrame();
  const largo = ip(f, [6, 40], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40, 89], [1100, 1060, 1040])} s={ip(f, [0, 40, 89], [1.05, 1.2, 1.25])}>
        <Cocina barraY={1460}>
          <Persona r={VALE} x={300} y={1300} s={0.8} cabeza={{ boca: f > 50 ? 'sonrisa' : 'dientes', cejas: f > 50 ? 'picaro' : 'preocupado', sudor: f > 50 ? 0 : 1, ojoGuino: f > 60, mira: f > 50 ? [0, 0] : [1, -0.3] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [260, -40], mano: 'abierta' }} />
          <Tiroides x={760} y={1060} s={0.9} ojos="enojo" boca="sonrisa" gorra mira={[-1, 0]} />
          {/* recibo que se desenrolla */}
          <g transform="translate(600,1150)">
            <path d={`M0,0 L150,0 L150,${80 + 260 * largo} l-25,20 l-25,-20 l-25,20 l-25,-20 l-25,20 l-25,-20 Z`} fill="#fffaf0" {...P} strokeWidth={5} />
            {Array.from({ length: Math.floor(1 + 6 * largo) }).map((_, k) => <path key={k} d={`M20,${30 + k * 44} l${70 + (k % 3) * 15},0`} stroke="#8a8aa0" strokeWidth={6} strokeLinecap="round" />)}
            {largo > 0.9 && <g transform={`translate(110,${300}) rotate(-15) scale(${pop(f, 40)})`}><circle r={36} fill="none" stroke="#ff3a4a" strokeWidth={8} /><GotaYodo x={0} y={6} s={0.22} /></g>}
          </g>
        </Cocina>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos.json × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [63, P2, 'destello'], [101, P3, 'barrido'], [174, P4, 'iris'], [209, P5, 'barrido'], [279, P6, 'zoom'], [334, P7, 'barrido'],
  [384, P8, 'empuje'], [432, P9, 'barrido'], [472, P10, 'fundido'], [545, P11, 'barrido'], [603, P12, 'iris'], [660, P13, 'barrido'],
  [718, P14, 'destello'], [773, P15, 'barrido'], [807, P16, 'zoom'], [840, P17, 'barrido'], [884, P18, 'empuje'], [932, P19, 'barrido'],
  [1038, P20, 'fundido'], [1068, P21, 'zoom'], [1131, P22, 'destello'], [1179, P23, 'barrido'], [1227, P24, 'empuje'], [1265, P25, 'iris'],
  [1308, P26, 'barrido'], [1352, P27, 'destello'],
];
const CLAVES = ['yodo', 'etiqueta', 'vegetales', 'tres', 'cuatro', 'grave', 'tiroides', 'dos', 'doce', 'fortificada', 'cobra'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
