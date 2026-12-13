/**
 * Astigmatismo: ¿ves las luces de noche como estrellas con rayos? (2026-12-13, guion del usuario) — 55,8 s + remate
 * Estilo v6 · v2 «más ilustrativo» (pedido del usuario): 26 planos de 1-4 s, cada trozo de frase ilustrado; infografías a color
 * (ojo en corte con rayos que se dibujan, pasos numerados, comparaciones lado a lado), escenarios específicos y zoom de la cara al ojo.
 * Protagonista: Sofi. Secundarias: la Dra. Lupe; cameo de Don Chema y Doña Rosa (herencia) y El Godín (remate).
 * Fuentes: AAO, Harvard Health, Cleveland Clinic, Univ. de Washington (ver fuentes.md).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { Recamara } from '../../lib/Escenarios';
import { Calle } from '../../lib/Vista';
import { Cobija } from '../../lib/Utileria';
import { RayoDolor } from '../../lib/Escenas2';
import { Helice } from '../../lib/Nadador';
import { Caricatura, Impacto, Rejilla, Acabado, Callout, FONDO_LAMINA } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1727;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI: Rasgos = { ...REPARTO.pareja };
const SOFI_LENTES: Rasgos = { ...REPARTO.pareja, lentes: true };
const LUPE = REPARTO.doctora, CHEMA = REPARTO.abuelo, ROSA = REPARTO.abuela, GODIN = REPARTO.oficinista;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const volante = { I: { e: [-200, 230] as [number, number], m: [-110, 330] as [number, number], mano: 'puño' as const }, D: { e: [200, 230] as [number, number], m: [110, 330] as [number, number], mano: 'puño' as const } };

// ---------- utilería propia ----------
/** Luz con destello de astigmatismo: rayos largos que giran un poco */
const Destello: React.FC<{ x: number; y: number; r?: number; c?: string; k?: number; seed?: number }> = ({ x, y, r = 40, c = '#ffe08a', k = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r * (2.6 + 0.3 * Math.sin(f / 6 + seed)) * k} fill={c} opacity={0.18} />
      <g transform={`rotate(${Math.sin(f / 20 + seed) * 6})`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} transform={`rotate(${i * 45})`} d={`M0,${-r * 0.4} L${r * 0.12},0 L0,${r * (1.8 + (i % 2) * 1.4) * k} L${-r * 0.12},0 Z`} fill={c} opacity={0.85} />
        ))}
      </g>
      <circle r={r * 0.55} fill="#fff" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Calle de noche con farolas y carros (fondo de los planos de manejo) */
const NocheCalle: React.FC<{ destello?: number; children?: React.ReactNode }> = ({ destello = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#141a36" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={300 + rnd(i + 9) * 500} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 15 + i))} />)}
      {/* edificios */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = -300 + i * 220, h = 300 + rnd(i) * 300;
        return <g key={'b' + i}><rect x={x} y={1100 - h} width={200} height={h} fill={i % 2 ? '#232a50' : '#1c2244'} {...P} strokeWidth={4} />
          {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={x + 24 + (j % 3) * 56} y={1100 - h + 40 + Math.floor(j / 3) * 90} width={36} height={44} fill={rnd(i * 7 + j) > 0.4 ? '#ffd23f' : '#2a3060'} opacity={0.85} />)}</g>;
      })}
      {/* carretera en perspectiva */}
      <path d="M-400,2300 L460,1100 L620,1100 L1480,2300 Z" fill="#2a2a34" {...P} />
      {Array.from({ length: 6 }).map((_, i) => { const t = ((f / 40 + i / 6) % 1); const y = 1100 + t * t * 1200; return <rect key={i} x={540 - 6 - t * 30} y={y} width={12 + t * 60} height={30 + t * 120} fill="#ffd23f" opacity={0.9} />; })}
      {/* farolas */}
      {[[80, 1], [1000, 1]].map(([x], i) => (
        <g key={'f' + i}>
          <rect x={x - 10} y={700} width={20} height={600} fill="#3a3a48" {...P} strokeWidth={4} />
          <path d={`M${x},700 Q${x + (i ? -80 : 80)},660 ${x + (i ? -150 : 150)},690`} fill="none" stroke={INK} strokeWidth={14} />
          <Destello x={x + (i ? -150 : 150)} y={705} r={34} k={destello} seed={i} />
        </g>
      ))}
      {/* faros de un carro que viene */}
      {[-50, 50].map((dx, i) => <Destello key={'c' + i} x={780 + dx} y={1130} r={22} c="#fff6d0" k={destello} seed={i + 4} />)}
      {children}
    </g>
  );
};

/** Interior de carro: tablero y volante (frente a la persona) */
const Tablero: React.FC<{ y: number; gira?: number }> = ({ y, gira = 0 }) => (
  <g>
    <path d={`M-400,${y} Q540,${y - 120} 1480,${y} L1480,2300 L-400,2300 Z`} fill="#2a2a38" {...P} />
    <g transform={`translate(540,${y + 120}) rotate(${gira})`}>
      <circle r={190} fill="none" stroke={INK} strokeWidth={56} /><circle r={190} fill="none" stroke="#4a4a5a" strokeWidth={40} />
      <path d="M-180,0 L180,0 M0,0 L0,180" stroke="#4a4a5a" strokeWidth={30} /><circle r={46} fill="#5a5a6a" {...P} strokeWidth={5} />
    </g>
  </g>
);

/** Balón de fútbol (soccer) */
const BalonFut: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <circle r={120} fill="#f8f8f8" {...P} />
    <path d="M0,-34 L32,-10 L20,28 L-20,28 L-32,-10 Z" fill={INK} />
    {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0,-34 L0,-74 M-30,-96 L0,-74 L30,-96" stroke={INK} strokeWidth={5} fill="none" /><path d="M-30,-96 L-8,-120 L8,-120 L30,-96 Z" fill={INK} /></g>)}
    <circle r={120} fill="none" stroke={INK} strokeWidth={SW} />
    <ellipse cx={-50} cy={-60} rx={30} ry={14} fill="#fff" opacity={0.8} transform="rotate(-30,-50,-60)" />
  </g>
);

/** Balón de fútbol americano */
const BalonAmericano: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-170,0 Q0,-120 170,0 Q0,120 -170,0 Z" fill="#a0522d" {...P} />
    <path d="M-120,-36 Q-140,0 -120,36 M120,-36 Q140,0 120,36" fill="none" stroke="#fff" strokeWidth={8} />
    <path d="M-50,0 L50,0" stroke="#fff" strokeWidth={8} />
    {[-36, -12, 12, 36].map((dx) => <path key={dx} d={`M${dx},-12 L${dx},12`} stroke="#fff" strokeWidth={6} />)}
    <ellipse cx={-60} cy={-40} rx={40} ry={10} fill="#fff" opacity={0.4} transform="rotate(-12,-60,-40)" />
  </g>
);

/** Córnea vista de frente: círculo (normal) u óvalo (astigmatismo), con iris y pupila */
const CorneaFrente: React.FC<{ x: number; y: number; s?: number; oval?: number }> = ({ x, y, s = 1, oval = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-260,0 Q0,-190 260,0 Q0,190 -260,0 Z" fill="#f4ecea" {...P} />
    <circle r={120} fill="#6b8ac8" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.45) * 116} y2={Math.sin(i * 0.45) * 116} stroke="#9ab4e8" strokeWidth={4} opacity={0.6} />)}
    <circle r={48} fill={INK} />
    <ellipse rx={150 * (1 + oval * 0.35)} ry={150 * (1 - oval * 0.25)} fill="#bfe3f5" fillOpacity={0.25} stroke="#fff" strokeWidth={6} strokeDasharray="16 10" />
    <ellipse cx={-50} cy={-50} rx={26} ry={16} fill="#fff" opacity={0.85} />
  </g>
);

/** Ojo en corte (lámina caricatura): córnea a la izquierda, cristalino, retina a la derecha.
 *  focos: x donde convergen los rayos verticales y horizontales (iguales = enfoque normal). */
const OjoCorteLam: React.FC<{ x: number; y: number; s?: number; f1: number; f2: number; t?: number }> = ({ x, y, s = 1, f1, f2, t = 1 }) => {
  const rayos = (fx: number, col: string, dy: number) => [-90, -45, 0, 45, 90].map((oy, i) => {
    const sx = -700, sy = oy + dy;
    const cx = -270, cy = oy * 0.95 + dy;
    const ex = cx + (fx - cx) * t, ey = cy + (dy - cy) * t;
    return <path key={col + i} d={`M${sx},${sy} L${cx},${cy} L${ex},${ey}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" opacity={0.95} />;
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* globo ocular */}
      <circle r={300} fill="#f4ecea" {...P} strokeWidth={7} />
      <circle r={268} fill="#fbf3f2" />
      <path d="M260,-150 A300,300 0 0 1 260,150" fill="none" stroke="#e8606a" strokeWidth={30} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${290 - i * 8},${-120 + i * 60} q-40,${10 - i * 5} -80,${-10 + i * 6}`} fill="none" stroke="#e8606a" strokeWidth={4} opacity={0.6} />)}
      {/* córnea y cristalino */}
      <path d="M-282,-120 Q-370,0 -282,120" fill="#bfe3f5" fillOpacity={0.6} stroke={INK} strokeWidth={6} />
      <path d="M-250,-130 L-250,-60 M-250,60 L-250,130" stroke="#6b8ac8" strokeWidth={22} />
      <ellipse cx={-190} cy={0} rx={46} ry={96} fill="#e8f4ff" fillOpacity={0.8} stroke={INK} strokeWidth={5} />
      {/* rayos: verticales (ámbar) y horizontales (cian) */}
      {rayos(f1, '#ffcf5a', 0)}
      {rayos(f2, '#6ee0ff', 0)}
      {t > 0.95 && <g><circle cx={f1} cy={0} r={14} fill="#ffcf5a" stroke={INK} strokeWidth={4} />{f2 !== f1 && <circle cx={f2} cy={0} r={14} fill="#6ee0ff" stroke={INK} strokeWidth={4} />}</g>}
      <ellipse cx={-80} cy={-200} rx={60} ry={20} fill="#fff" opacity={0.6} transform="rotate(-25,-80,-200)" />
    </g>
  );
};

/** Letrero de carretera con flecha (sin texto) */
const Letrero: React.FC<{ x: number; y: number; s?: number; borroso?: number }> = ({ x, y, s = 1, borroso = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-12} y={0} width={24} height={420} fill="#8a8aa0" {...P} strokeWidth={4} />
    {borroso > 0 && <g opacity={0.45} transform={`translate(${26 * borroso},${-14 * borroso}) scale(1.06,1)`}>
      <rect x={-200} y={-200} width={400} height={220} rx={20} fill="#2a9a5a" />
      <path d="M-120,-90 L80,-90 L80,-140 L150,-70 L80,0 L80,-50 L-120,-50 Z" fill="#fff" /></g>}
    <rect x={-200} y={-200} width={400} height={220} rx={20} fill="#2a9a5a" {...P} />
    <rect x={-186} y={-186} width={372} height={192} rx={14} fill="none" stroke="#fff" strokeWidth={6} />
    <path d="M-120,-90 L80,-90 L80,-140 L150,-70 L80,0 L80,-50 L-120,-50 Z" fill="#fff" stroke={INK} strokeWidth={4} />
  </g>
);

/** Lámina de fondo gris con cuadrícula, con cámara */


// ---------- utilería nueva (v2 ilustrativa) ----------
/** Número de paso en círculo */
const Num: React.FC<{ x: number; y: number; n: number; s?: number; c?: string }> = ({ x, y, n, s = 1, c = '#ffcf5a' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={46} fill={c} {...P} strokeWidth={6} />
    <text y={20} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={56} fill={INK}>{n}</text>
  </g>
);

/** Flecha que se dibuja (t 0..1) */
const Flecha: React.FC<{ d: string; t: number; c?: string; w?: number }> = ({ d, t, c = '#fff', w = 14 }) => (
  <g>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 10} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - t} />
    <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - t} markerEnd="" />
  </g>
);

/** Ojo en corte, a color y detallado. modo: normal (1 foco en retina), astig (2 focos), corregido (lente delante, 1 foco).
 *  oval 0..1 deforma la córnea. t 0..1 dibuja los rayos. */
const OjoAnat: React.FC<{ x: number; y: number; s?: number; modo?: 'normal' | 'astig' | 'corregido' | 'nada'; t?: number; oval?: number; brilloCornea?: number }> =
  ({ x, y, s = 1, modo = 'nada', t = 1, oval = 0, brilloCornea = 0 }) => {
    const f = useCurrentFrame();
    const R = 300;
    const cornea = `M-282,${-120 - oval * 30} Q${-372 - oval * 40},0 -282,${120 + oval * 30}`;
    const rayo = (y0: number, fx: number, col: string, k: number) => (
      <path key={col + k} d={`M-760,${y0} L${modo === 'corregido' ? -470 : -300},${y0 * 0.96} L-190,${y0 * 0.7} L${fx},0`} fill="none" stroke={col} strokeWidth={8}
        strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - t} />
    );
    const ys = [-100, -50, 0, 50, 100];
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {/* nervio óptico */}
        <path d="M250,-60 Q380,-50 470,-10 L470,70 Q380,40 250,60 Z" fill="#ffd36a" {...P} strokeWidth={6} />
        <path d="M290,-30 Q380,-20 460,10" fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
        {/* esclerótica, coroides, retina */}
        <circle r={R} fill="#fbf6f2" {...P} strokeWidth={8} />
        <path d={`M${R * 0.25},${-R * 0.95} A${R - 14},${R - 14} 0 0 1 ${R * 0.25},${R * 0.95}`} fill="none" stroke="#b03048" strokeWidth={22} />
        <path d={`M${R * 0.22},${-R * 0.9} A${R - 32},${R - 32} 0 0 1 ${R * 0.22},${R * 0.9}`} fill="none" stroke="#f08a5a" strokeWidth={14} />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${255 - i * 4},${-140 + i * 50} q-50,${12 - i * 5} -90,${-8 + i * 5}`} fill="none" stroke="#c83048" strokeWidth={4} opacity={0.7} />)}
        <circle cx={270} cy={0} r={12} fill="#c8604a" stroke={INK} strokeWidth={3} />
        {/* humor vítreo */}
        <circle r={R - 46} fill="#eaf4ff" opacity={0.6} />
        {/* córnea, cámara, iris y cristalino */}
        <path d={`${cornea} L-282,${120 + oval * 30} Z`} fill="#bfe3f5" fillOpacity={0.75} />
        <path d={cornea} fill="none" stroke={INK} strokeWidth={7} />
        {brilloCornea > 0 && <path d={cornea} fill="none" stroke="#ffe08a" strokeWidth={26} opacity={brilloCornea * (0.5 + 0.3 * Math.sin(f / 4))} />}
        <rect x={-262} y={-150} width={24} height={86} rx={10} fill="#4a7ad8" stroke={INK} strokeWidth={4} />
        <rect x={-262} y={64} width={24} height={86} rx={10} fill="#4a7ad8" stroke={INK} strokeWidth={4} />
        <ellipse cx={-196} cy={0} rx={44} ry={98} fill="#f6fbff" fillOpacity={0.85} stroke={INK} strokeWidth={5} />
        <ellipse cx={-210} cy={-40} rx={10} ry={26} fill="#fff" />
        <ellipse cx={-60} cy={-190} rx={70} ry={22} fill="#fff" opacity={0.7} transform="rotate(-28,-60,-190)" />
        {/* lente correctora */}
        {modo === 'corregido' && <path d="M-520,-150 Q-480,0 -520,150 L-470,150 Q-440,0 -470,-150 Z" fill="#cfeaff" fillOpacity={0.7} stroke={INK} strokeWidth={6} />}
        {/* rayos */}
        {modo === 'normal' && ys.map((y0, i) => rayo(y0, 268, '#ffcf5a', i))}
        {modo === 'corregido' && ys.map((y0, i) => rayo(y0, 268, '#7ed957', i))}
        {modo === 'astig' && <g>{ys.map((y0, i) => rayo(y0, 110, '#ffcf5a', i))}{ys.map((y0, i) => rayo(y0 * 0.8, 268, '#6ee0ff', i + 5))}</g>}
        {t > 0.95 && modo !== 'nada' && (
          <g>
            {modo === 'astig'
              ? <g><circle cx={110} cy={0} r={16} fill="#ffcf5a" stroke={INK} strokeWidth={4} /><circle cx={268} cy={0} r={16} fill="#6ee0ff" stroke={INK} strokeWidth={4} /></g>
              : <circle cx={268} cy={0} r={18} fill={modo === 'corregido' ? '#7ed957' : '#ffcf5a'} stroke={INK} strokeWidth={4} />}
          </g>
        )}
      </g>
    );
  };

/** Cuadrito con un dibujo (casita y árbol) que puede verse nítido, borroso, estirado o con sombra */
const Imagen: React.FC<{ x: number; y: number; s?: number; modo?: 'nitida' | 'borrosa' | 'estirada' | 'sombra'; k?: number }> = ({ x, y, s = 1, modo = 'nitida', k = 1 }) => {
  const id = 'img' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const escena = (
    <g>
      <rect x={-150} y={-120} width={300} height={240} fill="#9ad8f0" />
      <circle cx={90} cy={-60} r={30} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      <rect x={-150} y={60} width={300} height={60} fill="#7ed957" />
      <path d="M-100,60 L-100,-10 L-50,-60 L0,-10 L0,60 Z" fill="#ff7a5a" stroke={INK} strokeWidth={5} />
      <rect x={-64} y={10} width={28} height={50} fill="#7a4a2a" stroke={INK} strokeWidth={3} />
      <rect x={50} y={0} width={14} height={60} fill="#7a4a2a" /><circle cx={57} cy={-10} r={34} fill="#3fa85a" stroke={INK} strokeWidth={4} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><filter id={id}><feGaussianBlur stdDeviation={9 * k} /></filter><clipPath id={id + 'c'}><rect x={-150} y={-120} width={300} height={240} /></clipPath></defs>
      <rect x={-170} y={-140} width={340} height={280} rx={14} fill="#fff" {...P} />
      <g clipPath={`url(#${id}c)`}>
        {modo === 'nitida' && escena}
        {modo === 'borrosa' && <g filter={`url(#${id})`}>{escena}</g>}
        {modo === 'estirada' && <g transform={`scale(${1 + 0.45 * k},${1 - 0.2 * k})`}>{escena}</g>}
        {modo === 'sombra' && <g>{escena}<g opacity={0.45} transform={`translate(${22 * k},${-14 * k})`}>{escena}</g></g>}
      </g>
    </g>
  );
};

/** Paloma o tache en círculo */
const Marca: React.FC<{ x: number; y: number; ok: boolean; s?: number }> = ({ x, y, ok, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={46} fill={ok ? '#3fb85a' : '#ff3a4a'} {...P} strokeWidth={6} />
    {ok ? <path d="M-22,0 L-6,18 L24,-18" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="#fff" strokeWidth={12} strokeLinecap="round" />}
  </g>
);

/** Consultorio de oftalmólogo: cartilla de símbolos, foróptero y lámpara de hendidura */
const Oftalmo: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <Consultorio piso={1640}>
      {/* cartilla con «E» en distintas direcciones (símbolos) */}
      <g transform="translate(250,880)">
        <rect x={-130} y={-200} width={260} height={400} rx={12} fill="#fbfbf6" {...P} />
        {[[0, -140, 60, 0], [-40, -50, 34, 90], [40, -50, 34, 180], [-60, 30, 22, 270], [0, 30, 22, 0], [60, 30, 22, 90], [-60, 100, 14, 180], [-20, 100, 14, 0], [20, 100, 14, 270], [60, 100, 14, 90]].map(([ex, ey, sz, r], i) => (
          <path key={i} transform={`translate(${ex},${ey}) rotate(${r}) scale(${sz / 30})`} d="M-30,-30 L30,-30 L30,-18 L-16,-18 L-16,-6 L20,-6 L20,6 L-16,6 L-16,18 L30,18 L30,30 L-30,30 Z" fill={INK} />
        ))}
      </g>
      {/* lámpara de hendidura */}
      <g transform="translate(860,1180)">
        <rect x={-90} y={60} width={180} height={40} rx={10} fill="#5a5a6a" {...P} strokeWidth={5} />
        <rect x={-20} y={-160} width={40} height={220} fill="#8a8aa0" {...P} strokeWidth={5} />
        <rect x={-70} y={-220} width={140} height={70} rx={20} fill="#c8ccd8" {...P} strokeWidth={5} />
        <rect x={-6} y={-150} width={12} height={150} fill="#fff6a0" opacity={0.5 + 0.4 * Math.sin(f / 5)} />
      </g>
      {/* foróptero colgando */}
      <g transform="translate(560,700)">
        <line x1={0} y1={-200} x2={0} y2={-70} stroke={INK} strokeWidth={10} />
        <rect x={-170} y={-70} width={340} height={140} rx={50} fill="#3a3a48" {...P} />
        {[-80, 80].map((dx) => <g key={dx}><circle cx={dx} cy={0} r={52} fill="#5a5a6a" stroke={INK} strokeWidth={5} /><circle cx={dx} cy={0} r={30} fill="#9ad8f0" stroke={INK} strokeWidth={4} /></g>)}
      </g>
      {children}
    </Consultorio>
  );
};

/** Portarretratos con caritas */
const Portarretrato: React.FC<{ x: number; y: number; s?: number; c?: string; lentes?: boolean }> = ({ x, y, s = 1, c = '#e8b088', lentes }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-100} width={160} height={200} rx={10} fill="#c8963a" {...P} strokeWidth={5} />
    <rect x={-60} y={-80} width={120} height={160} fill="#bfe3f5" />
    <circle cx={0} cy={-6} r={40} fill={c} stroke={INK} strokeWidth={4} />
    {lentes && [-16, 16].map((dx) => <circle key={dx} cx={dx} cy={-10} r={13} fill="none" stroke={INK} strokeWidth={4} />)}
    <path d="M-12,14 Q0,22 12,14" fill="none" stroke={INK} strokeWidth={3} />
    <path d="M-50,80 Q0,30 50,80 Z" fill="#8a7ae0" />
  </g>
);

/** Cunita con bebé (sin detalle) */
const Cuna: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-220} y={-60} width={440} height={140} rx={20} fill="#f4e4c8" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-200 + i * 48} y={-180} width={16} height={130} fill="#f4e4c8" stroke={INK} strokeWidth={4} />)}
      <rect x={-232} y={-192} width={464} height={24} rx={10} fill="#d8b890" {...P} strokeWidth={5} />
      <circle cx={-40} cy={-90} r={66} fill="#f1b38a" {...P} />
      {[-62, -18].map((ex) => <path key={ex} d={`M${ex - 10},-96 Q${ex},${-90 + Math.sin(f / 8) * 2} ${ex + 10},-96`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
      <ellipse cx={-80} cy={-70} rx={12} ry={7} fill="#f0857f" opacity={0.8} />
      <path d="M40,-80 Q120,-120 200,-70 L200,10 L40,10 Z" fill="#ffd0e0" {...P} strokeWidth={5} />
    </g>
  );
};

/** Escena de carro de noche desde el asiento del conductor (con espejo retrovisor) */
const Manejo: React.FC<{ r: Rasgos; cabeza: Record<string, unknown>; destello?: number; gira?: number; children?: React.ReactNode }> = ({ r, cabeza, destello = 1, gira = 0, children }) => (
  <NocheCalle destello={destello}>
    {/* espejo retrovisor */}
    <g transform="translate(540,560)">
      <line x1={0} y1={-90} x2={0} y2={-30} stroke={INK} strokeWidth={10} />
      <rect x={-150} y={-40} width={300} height={90} rx={30} fill="#3a3a48" {...P} strokeWidth={6} />
      <rect x={-130} y={-26} width={260} height={62} rx={20} fill="#2a3a66" />
      <Destello x={-40} y={6} r={10} k={destello} seed={7} /><Destello x={40} y={6} r={10} k={destello} seed={8} />
    </g>
    <Persona r={r} x={540} y={1440} s={0.9} cabeza={cabeza as never} brazoI={volante.I} brazoD={volante.D} />
    <Tablero y={1560} gira={gira} />
    {children}
  </NocheCalle>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Ves las luces de noche como estrellas con rayos?
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 91], [540, 560])} cy={ip(f, [0, 25, 91], [760, 1000, 1010])} s={ip(f, [0, 25, 91], [2.0, 1.05, 1.12])}>
        <Manejo r={SOFI} cabeza={{ boca: 'o', cejas: 'arriba', parpado: 0.2, mira: [0, -0.4] }} destello={ip(f, [0, 30], [0.3, 1.4])} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // No es tu celular
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={600} cy={ip(f, [0, 27], [1060, 1020])} s={ip(f, [0, 27], [1.3, 1.45])}>
        <Sala piso={1640}>
          <Persona r={SOFI} x={430} y={1340} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI}
            brazoD={{ e: [230, 80], m: [300, -40], mano: 'abierta' }} />
          <g transform="translate(760,1130) rotate(10)">
            <rect x={-80} y={-150} width={160} height={300} rx={22} fill="#2a2a38" {...P} strokeWidth={6} />
            <rect x={-64} y={-130} width={128} height={250} rx={10} fill="#141a36" />
            <Destello x={0} y={-10} r={16} k={1.2} seed={3} />
          </g>
          <Marca x={760} y={900} ok s={pop(f, 8)} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // ni la calle está mal iluminada:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 66], [440, 640])} cy={1050} s={1.08}>
        <NocheCalle destello={0.5}>
          {[180, 900].map((x, i) => <ellipse key={i} cx={x} cy={1300} rx={200} ry={60} fill="#ffe08a" opacity={0.25} />)}
          <Marca x={240} y={880} ok s={pop(f, 10)} />
          <Marca x={860} y={880} ok s={pop(f, 25)} />
        </NocheCalle>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // puede ser astigmatismo.
  const f = useCurrentFrame();
  const z = ip(f, [0, 40], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      {f < 28 ? (
        <Cam cx={600} cy={ip(f, [0, 28], [1080, 1150])} s={ip(f, [0, 28], [1.2, 4.2])}>
          <Sala piso={1640}>
            <Persona r={SOFI} x={600} y={1360} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI} brazoD={abajoD} />
          </Sala>
        </Cam>
      ) : (
        <Cam cx={540} cy={1060} s={ip(f, [28, 62], [1.8, 1.0])}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#2a1030" />
          <CorneaFrente x={540} y={1060} s={1.6} oval={ip(f, [30, 55], [0, 1])} />
          <Impacto x={540} y={1060} t={(f - 34) / 18} r={360} c="#ffe08a" />
        </Cam>
      )}
      {z > 0 && f < 28 && <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={lin(f, [18, 28], [0, 0.8])} />}
    </Stage>
  );
};

const P5: React.FC = () => { // Tu córnea debería ser redonda
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 43], [560, 520])} cy={1080} s={ip(f, [0, 43], [0.95, 1.05])}>
        <OjoAnat x={600} y={1080} s={0.95} brilloCornea={1} />
        <Callout x={600 - 314} y={1080 - 95} tx={380} ty={720} t="Córnea" o={pop(f, 6)} />
        <Callout x={600 - 186} y={1080 + 57} tx={300} ty={1460} t="Cristalino" o={pop(f, 8)} />
        <Callout x={600 + 256} y={1080 + 60} tx={720} ty={1460} t="Retina" o={pop(f, 12)} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // como una pelota de fútbol,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 58], [1.0, 1.08])}>
        {/* cancha */}
        <rect x={-400} y={1300} width={1880} height={1000} fill="#3fa85a" />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-400 + i * 240} y={1300} width={120} height={1000} fill="#36984e" />)}
        <path d="M-400,1300 L1480,1300" stroke="#fff" strokeWidth={10} />
        <CorneaFrente x={540} y={840} s={1.0 * pop(f, 0)} oval={0} />
        <BalonFut x={540} y={lin(f, [0, 30], [1700, 1330]) - Math.abs(Math.sin(f / 7)) * 60} s={1.2} r={f * 5} />
        <path d="M540,1010 L540,1190" stroke="#fff" strokeWidth={8} strokeDasharray="16 12" />
        <Marca x={760} y={840} ok s={0.9 * pop(f, 30)} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // pero la tuya es más ovalada,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 56], [1.2, 1.05])}>
        <CorneaFrente x={300} y={1060} s={0.8} oval={0} />
        <CorneaFrente x={780} y={1060} s={0.8} oval={ip(f, [8, 40], [0, 1])} />
        <Marca x={300} y={1290} ok s={0.8 * pop(f, 6)} />
        <Marca x={780} y={1290} ok={false} s={0.8 * pop(f, 30)} />
        <Flecha d="M420,880 Q540,800 660,880" t={lin(f, [5, 30], [0, 1])} c="#ffcf5a" />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // como una de fútbol americano.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 51], [1.0, 1.1])}>
        <rect x={-400} y={1300} width={1880} height={1000} fill="#3fa85a" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-200 + i * 300},1300 L${-280 + i * 300},2200`} stroke="#fff" strokeWidth={10} />)}
        <CorneaFrente x={540} y={840} s={1.0} oval={1} />
        <g transform={`translate(${lin(f, [0, 30], [1200, 540])},${1360 - Math.sin(lin(f, [0, 30], [0, Math.PI])) * 300}) rotate(${f * 12})`}>
          <BalonAmericano x={0} y={0} s={1.1} />
        </g>
        <path d="M540,1010 L540,1200" stroke="#fff" strokeWidth={8} strokeDasharray="16 12" opacity={f > 30 ? 1 : 0} />
        <Impacto x={540} y={1360} t={(f - 30) / 16} r={180} c="#fff" />
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Entonces la luz no cae en un solo punto dentro de tu ojo,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 112], [520, 580])} cy={1080} s={ip(f, [0, 112], [1.0, 1.1])}>
        <OjoAnat x={640} y={1080} s={0.95} modo="normal" t={lin(f, [5, 60], [0, 1])} />
        <Num x={170} y={760} n={1} s={pop(f, 4)} />
        <Callout x={640 + 255} y={1080} tx={760} ty={1460} t="Un solo foco" o={pop(f, 62)} />
        <Impacto x={640 + 255} y={1080} t={(f - 60) / 16} r={70} c="#ffcf5a" />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // cae en dos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={600} cy={1080} s={ip(f, [0, 35], [1.1, 1.25])}>
        <OjoAnat x={640} y={1080} s={0.95} modo="astig" oval={1} t={lin(f, [0, 22], [0, 1])} />
        <Num x={640 + 104} y={900} n={1} s={0.8 * pop(f, 22)} c="#ffcf5a" />
        <Num x={640 + 255} y={900} n={2} s={0.8 * pop(f, 26)} c="#6ee0ff" />
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // y la imagen llega borrosa,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 55], [1.05, 1.12])}>
        <Imagen x={300} y={1000} s={1.15 * pop(f, 0)} modo="nitida" />
        <Imagen x={790} y={1000} s={1.15 * pop(f, 6)} modo="borrosa" k={ip(f, [10, 35], [0, 1])} />
        <Marca x={300} y={1240} ok s={0.8 * pop(f, 12)} />
        <Marca x={790} y={1240} ok={false} s={0.8 * pop(f, 30)} />
        <Persona r={SOFI} x={540} y={1560} s={0.5} cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.5, mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={abajoD} />
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // estirada o con sombras,
  const f = useCurrentFrame();
  const sombra = f > 22;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 48], [1.1, 1.2])}>
        <Imagen x={540} y={1060} s={1.5} modo={sombra ? 'sombra' : 'estirada'} k={sombra ? ip(f, [22, 40], [0, 1]) : ip(f, [0, 18], [0, 1])} />
        <Flecha d={sombra ? 'M430,800 L650,800' : 'M300,800 L780,800'} t={lin(f, sombra ? [22, 36] : [0, 14], [0, 1])} c="#ffcf5a" />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // de lejos y de cerca.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 48], [1.0, 1.08])}>
        <rect x={-400} y={-300} width={940} height={2600} fill="#2a5a7a" />
        <rect x={540} y={-300} width={940} height={2600} fill="#5a3a6a" />
        <rect x={530} y={-300} width={20} height={2600} fill="#fff" stroke={INK} strokeWidth={4} />
        <Letrero x={270} y={1000} s={0.6} borroso={1} />
        <g transform="translate(810,1060) rotate(-6)">
          <rect x={-110} y={-190} width={220} height={380} rx={28} fill="#2a2a38" {...P} strokeWidth={6} />
          <rect x={-90} y={-166} width={180} height={320} rx={10} fill="#f4f6f8" />
          {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-70} y={-140 + i * 70} width={140 - (i % 2) * 40} height={22} rx={8} fill="#8a8aa0" /><rect x={-58} y={-148 + i * 70} width={140 - (i % 2) * 40} height={22} rx={8} fill="#8a8aa0" opacity={0.45} /></g>)}
        </g>
        <Num x={270} y={1420} n={1} s={0.8 * pop(f, 0)} />
        <Num x={810} y={1420} n={2} s={0.8 * pop(f, 18)} />
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Por eso entrecierras los ojos para leer letreros,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 82], [460, 560])} cy={ip(f, [0, 82], [1000, 960])} s={ip(f, [0, 82], [1.15, 1.35])}>
        <Calle blur={0}>
          <Letrero x={860} y={820} s={0.75} borroso={0.9} />
          <Persona r={SOFI} x={380} y={1320} s={0.85} cabeza={{ boca: 'dientes', cejas: 'enojo', parpado: 0.78, mira: [1, -0.6] }} brazoI={abajoI}
            brazoD={{ e: [220, 60], m: [120, -170], mano: 'abierta', rot: -20 }} inclina={6} />
        </Calle>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // te duele la cabeza al final del día
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 59], [1.05, 1.2])}>
        <Oficina>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#ff7a3c" opacity={0.18} />
          <Persona r={SOFI} x={540} y={1260} s={0.85} cabeza={{ boca: 'triste', cejas: 'preocupado', parpado: 0.55, sudor: 1 }}
            brazoI={{ e: [-220, 60], m: [-130, -170], mano: 'abierta' }} brazoD={{ e: [220, 60], m: [130, -170], mano: 'abierta' }} />
          <RayoDolor x={330} y={840} s={0.9 * pop(f, 4)} />
          <RayoDolor x={760} y={830} s={0.9 * pop(f, 10)} r={30} />
          <Impacto x={540} y={860} t={(f - 6) / 18} r={220} c="#ffe08a" />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // y manejar de noche se vuelve una pesadilla de halos y destellos.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 121], [1000, 960]) + sy} s={ip(f, [0, 121], [1.05, 1.2])}>
        <Manejo r={SOFI} cabeza={{ boca: 'dientes', cejas: 'preocupado', parpado: 0.6, sudor: 1, mira: [0, -0.5] }} destello={ip(f, [0, 70], [1.2, 2.2])} gira={Math.sin(f / 8) * 8} />
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // Y no, no te dio por leer a oscuras
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 63], [1150, 1110])} s={ip(f, [0, 63], [1.05, 1.15])}>
        <Recamara hora={2} camaY={1300} tono={0.6}>
          <Persona r={SOFI} x={540} y={1240} s={0.7} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.3, 0.8] }}
            brazoI={{ e: [-200, 150], m: [-40, 210], mano: 'abierta' }} brazoD={{ e: [200, 150], m: [40, 210], mano: 'abierta' }} />
          <rect x={460} y={1300} width={160} height={110} rx={6} fill="#f4ecd8" {...P} strokeWidth={4} />
          <path d="M380,1170 L470,1300 L620,1300 Z" fill="#fff6a0" opacity={0.35} />
          <rect x={340} y={1150} width={70} height={30} rx={8} fill="#3a3a48" stroke={INK} strokeWidth={4} transform="rotate(30,375,1165)" />
          <Cobija y={1380} c="#6a5ac0" />
        </Recamara>
        <Marca x={860} y={900} ok={false} s={pop(f, 30)} />
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // ni por ver tele de cerca.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 52], [600, 560])} cy={1100} s={ip(f, [0, 52], [1.1, 1.18])}>
        <Sala piso={1640}>
          <g transform="translate(760,1200)">
            <rect x={-200} y={-170} width={400} height={290} rx={20} fill="#2a2a38" {...P} />
            <rect x={-176} y={-148} width={352} height={240} rx={10} fill="#6ec8ff" opacity={0.6 + 0.3 * Math.sin(f / 3)} />
            <circle cx={0} cy={-30} r={50} fill="#ffd23f" opacity={0.8} />
            <rect x={-30} y={120} width={60} height={70} fill="#3a3a48" stroke={INK} strokeWidth={4} />
            <rect x={-150} y={190} width={300} height={30} rx={8} fill="#a8663a" stroke={INK} strokeWidth={4} />
          </g>
          <Persona r={REPARTO.nino} x={420} y={1380} s={0.62} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Marca x={300} y={900} ok={false} s={pop(f, 18)} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Muchas veces naces así,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 54], [1.15, 1.05])}>
        <Recamara hora={0.4} camaY={1500}>
          <Cuna x={540} y={1300} s={1.0} />
          <g transform={`translate(820,930) scale(${pop(f, 14)})`}>
            <circle r={110} fill="#fff" {...P} />
            <CorneaFrente x={0} y={0} s={0.32} oval={1} />
          </g>
          <path d="M700,1000 Q620,1100 560,1150" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="12 10" opacity={pop(f, 14)} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // y si tu mamá o tu papá lo tienen, es más probable que lo heredes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 114], [1100, 1060])} s={ip(f, [0, 114], [1.0, 1.1])}>
        <Sala piso={1640}>
          <Portarretrato x={260} y={760} s={0.8} c="#c8885a" lentes />
          <Portarretrato x={820} y={760} s={0.8} c="#f0c8a0" lentes />
          <Persona r={ROSA} x={200} y={1320} s={0.6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.5 }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={CHEMA} x={880} y={1320} s={0.6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.5 }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={SOFI} x={540} y={1400} s={0.68} cabeza={{ boca: f > 80 ? 'o' : 'sonrisa', cejas: 'arriba', parpado: 0.5 }} brazoI={abajoI} brazoD={abajoD} />
          {[200, 880].map((x, i) => {
            const t = lin(f, [20 + i * 18, 70 + i * 18], [0, 1]);
            return <g key={i} transform={`translate(${x + (540 - x) * t},${1020 - Math.sin(t * Math.PI) * 180})`} opacity={t > 0 && t < 1 ? 1 : 0}><Helice x={0} y={0} h={110} w={26} o={1} /></g>;
          })}
          <Flecha d="M250,1110 Q400,1000 470,1120" t={lin(f, [15, 40], [0, 1])} c="#ffcf5a" w={10} />
          <Flecha d="M830,1110 Q680,1000 610,1120" t={lin(f, [33, 58], [0, 1])} c="#ffcf5a" w={10} />
          <Impacto x={540} y={1140} t={(f - 88) / 18} r={130} c="#ffe08a" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // La buena noticia:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 34], [1.0, 1.08])}>
        <Oftalmo>
          <Persona r={LUPE} x={600} y={1380} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }}
            brazoI={{ e: [-230, 40], m: [-200, -170], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [200, -170], mano: 'abierta' }} />
        </Oftalmo>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // lentes, lentillas o láser
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 51], [1.0, 1.06])}>
        <g>
          {/* fondo de infografía: tres tarjetas */}
          {[240, 540, 840].map((x, k) => <rect key={k} x={x - 140} y={880} width={280} height={420} rx={30} fill="#fff" opacity={0.12 * pop(f, k * 13)} stroke="#fff" strokeOpacity={0.5} strokeWidth={4} />)}
          {/* 1 lentes */}
          <g transform={`translate(240,1080) scale(${pop(f, 0)})`}>
            {[-62, 62].map((dx) => <circle key={dx} cx={dx} cy={0} r={56} fill="#cfeaff" fillOpacity={0.5} stroke={INK} strokeWidth={12} />)}
            <path d="M-8,-6 Q0,-18 8,-6" stroke={INK} strokeWidth={9} fill="none" />
            <ellipse cx={-80} cy={-20} rx={14} ry={8} fill="#fff" opacity={0.8} />
          </g>
          {/* 2 lentilla en la yema del dedo */}
          <g transform={`translate(540,1040) scale(${pop(f, 13)})`}>
            <rect x={-30} y={20} width={60} height={130} rx={30} fill="#f1b38a" {...P} strokeWidth={5} />
            <path d="M-56,24 Q0,-60 56,24 Q0,6 -56,24 Z" fill="#9ad8f0" fillOpacity={0.75} stroke={INK} strokeWidth={6} />
            <ellipse cx={-16} cy={-6} rx={14} ry={5} fill="#fff" opacity={0.85} />
          </g>
          {/* 3 láser */}
          <g transform={`translate(840,1060) scale(${pop(f, 30)})`}>
            <rect x={-70} y={-110} width={140} height={100} rx={16} fill="#c8ccd8" {...P} strokeWidth={5} />
            <rect x={-8} y={-10} width={16} height={130 * Math.abs(Math.sin(f / 3))} fill="#ff3a4a" />
            <circle cx={0} cy={120} r={20} fill="#ff8090" opacity={0.6} />
          </g>
          <Num x={240} y={1240} n={1} s={0.8 * pop(f, 0)} />
          <Num x={540} y={1240} n={2} s={0.8 * pop(f, 13)} />
          <Num x={840} y={1240} n={3} s={0.8 * pop(f, 30)} />
        </g>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // lo corrigen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 40], [520, 560])} cy={1080} s={ip(f, [0, 40], [1.0, 1.08])}>
        <OjoAnat x={680} y={1080} s={0.85} modo="corregido" oval={1} t={lin(f, [0, 25], [0, 1])} />
        <Marca x={880} y={800} ok s={pop(f, 26)} />
        <Impacto x={680 + 228} y={1080} t={(f - 25) / 14} r={70} c="#7ed957" />
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // Así que si las luces te hacen guiñar, no eres tú:
  const f = useCurrentFrame();
  const guino = f > 14 && f < 50;
  const noEres = f > 56;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 84], [1060, 1020])} s={ip(f, [0, 84], [1.05, 1.18])}>
        <NocheCalle destello={1.3}>
          <Persona r={SOFI} x={460} y={1360} s={0.85} cabeza={{ boca: noEres ? 'sonrisa' : 'plana', cejas: noEres ? 'arriba' : 'normal', ojoGuino: guino, mira: [0.5, -0.4] }}
            brazoI={abajoI} brazoD={noEres ? { e: [200, 60], m: [60, 0], mano: 'señala', rot: -100 } : abajoD} />
          {noEres && <Marca x={760} y={1000} ok={false} s={0.8 * pop(f, 58)} />}
        </NocheCalle>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // es tu córnea jugando otro deporte.
  const f = useCurrentFrame();
  const salta = Math.abs(Math.sin(f / 7));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 76], [1.15, 1.05])}>
        <rect x={-400} y={1340} width={1880} height={1000} fill="#3fa85a" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-200 + i * 300},1340 L${-280 + i * 300},2200`} stroke="#fff" strokeWidth={10} />)}
        {/* la córnea con casco de fútbol americano */}
        <g transform={`translate(540,${1060 - salta * 40})`}>
          <CorneaFrente x={0} y={0} s={0.95} oval={1} />
          <path d="M-190,-60 Q0,-280 190,-60 L170,-40 Q0,-220 -170,-40 Z" fill="#e8453a" {...P} />
          <path d="M-20,-246 L-20,-60 M20,-246 L20,-60" stroke="#fff" strokeWidth={10} />
          <path d="M170,-40 L230,60 M200,-10 L250,40" stroke="#c8ccd8" strokeWidth={12} strokeLinecap="round" />
        </g>
        <g transform={`translate(${lin(f, [10, 60], [1200, 760])},${900 - Math.sin(lin(f, [10, 60], [0, Math.PI])) * 260}) rotate(${f * 14})`}><BalonAmericano x={0} y={0} s={0.6} /></g>
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // Compártelo con ese amigo que maneja entrecerrando los ojos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40, 145], [1100, 1020, 1000])} s={ip(f, [0, 40, 145], [1.0, 1.2, 1.25])}>
        <Manejo r={GODIN} cabeza={{ boca: 'dientes', cejas: 'enojo', parpado: 0.82, mira: [0, -0.5] }} destello={1.6} gira={Math.sin(f / 6) * 10}>
          <g transform={`translate(860,860) scale(${pop(f, 40)})`}>
            <circle r={80} fill="#3fb85a" {...P} />
            <circle cx={-28} cy={0} r={14} fill="#fff" /><circle cx={28} cy={-30} r={14} fill="#fff" /><circle cx={28} cy={30} r={14} fill="#fff" />
            <path d="M-28,0 L28,-30 M-28,0 L28,30" stroke="#fff" strokeWidth={8} />
          </g>
        </Manejo>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase
const PLANOS: PlanoDef[] = [
  [0, P1], [91, P2, 'barrido'], [118, P3, 'barrido'], [184, P4, 'zoom'], [246, P5, 'zoom'], [289, P6, 'destello'],
  [347, P7, 'barrido'], [403, P8, 'destello'], [454, P9, 'iris'], [566, P10, 'zoom'], [601, P11, 'barrido'], [656, P12, 'empuje'],
  [704, P13, 'barrido'], [752, P14, 'barrido'], [834, P15, 'destello'], [893, P16, 'zoom'], [1014, P17, 'fundido'], [1077, P18, 'barrido'],
  [1129, P19, 'iris'], [1183, P20, 'barrido'], [1297, P21, 'destello'], [1331, P22, 'zoom'], [1382, P23, 'iris'], [1422, P24, 'barrido'],
  [1506, P25, 'destello'], [1582, P26, 'zoom'],
];
const CLAVES = ['estrellas', 'celular', 'calle', 'astigmatismo', 'redonda', 'fútbol', 'ovalada', 'americano', 'punto', 'dos', 'borrosa', 'estirada', 'lejos', 'entrecierras', 'cabeza', 'halos', 'oscuras', 'tele', 'naces', 'heredes', 'noticia', 'láser', 'corrigen', 'guiñar', 'deporte', 'amigo'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
