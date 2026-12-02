/**
 * Con el frío, tus testículos suben solos (2026-12-02) — 45,8 s + remate
 * Protagonista: el barbudo (en la nieve, con gorro). Secundaria: la Dra. Lupe.
 * Metáfora (nada explícito): «los gemelos», dos bolitas con ojitos y gorro de lana que viven en una «hamaca-aire acondicionado»
 * y suben en elevador con el frío (los jala el cremáster, un músculo rojo con rayas y ojitos) y bajan en hamaca con el calor.
 * Los espermatozoides son los «nadadores» de lib/Nadador.
 * v2 (pedido del usuario): escenarios detallados de lib/Invierno (noche nevada, playa, sala, consultorio, interior del cuerpo).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Cifra, Nieve } from '../../lib/Utileria';
import { Nadador } from '../../lib/Nadador';
import { NocheNevada, CasaNevada, Carambanos, Vaho, Sala, Sillon, Consultorio, TejidoCuerpo, Playa } from '../../lib/Invierno';
import tiempos from './tiempos.json';

export const TOTAL = 1430;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
const GORROS = ['#ff5a7a', '#ffd23f', '#3fb8a8', '#8a7ae0', '#ff9a3c', '#6ec8ff'];
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

// ---------- utilería propia ----------
/** Sol con lentes oscuros */
const Sol: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 90 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r * 1.8} fill="#ffcf4a" opacity={0.18} />
      <g transform={`rotate(${f})`}>{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-14,${-r - 14} L0,${-r - 54} L14,${-r - 14} Z`} fill="#ffcf4a" {...P} strokeWidth={4} transform={`rotate(${i * 36})`} />)}</g>
      <circle r={r} fill="#ffd23f" {...P} />
      <path d={`M${-r * 0.6},${-r * 0.2} h${r * 0.5} v${r * 0.25} a${r * 0.25},${r * 0.2} 0 0 1 ${-r * 0.5},0 Z M${r * 0.1},${-r * 0.2} h${r * 0.5} v${r * 0.25} a${r * 0.25},${r * 0.2} 0 0 1 ${-r * 0.5},0 Z`} fill={INK} />
      <line x1={-r * 0.1} x2={r * 0.1} y1={-r * 0.15} y2={-r * 0.15} stroke={INK} strokeWidth={6} />
      <path d={`M${-r * 0.35},${r * 0.35} Q0,${r * 0.6} ${r * 0.35},${r * 0.35}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/** Un gemelo: bolita rosada con ojitos, gorro de lana (frío) o lentes de sol (calor) */
const Gemelo: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; gorro?: string; lentes?: boolean; tiembla?: number; seed?: number; mira?: [number, number]; sudor?: number; bufanda?: string }> = ({
  x, y, s = 1, ojos = 'normal', boca = 'sonrisa', gorro, lentes = false, tiembla = 0, seed = 0, mira = [0, 0], sudor = 0, bufanda }) => {
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, tiembla * 5, seed);
  const bob = Math.sin(f / 8 + seed) * 4;
  const c = '#f6a6b6';
  return (
    <g transform={`translate(${x + sx},${y + sy + bob}) scale(${s})`}>
      <ellipse cx={0} cy={84} rx={70} ry={12} fill="#000" opacity={0.2} />
      <ellipse cx={0} cy={0} rx={78} ry={84} fill={c} {...P} />
      <path d="M40,-60 Q74,-10 50,56 Q70,0 40,-60 Z" fill="#e0889a" />
      <ellipse cx={-30} cy={-44} rx={22} ry={11} fill="#fff" opacity={0.6} />
      <circle cx={-44} cy={22} r={12} fill="#f07a8a" opacity={0.6} /><circle cx={44} cy={22} r={12} fill="#f07a8a" opacity={0.6} />
      <Ojitos y={-6} sep={26} r={17} tipo={ojos} piel={c} mira={mira} />
      {lentes && (
        <g>
          <path d="M-52,-20 h40 v18 a20,16 0 0 1 -40,0 Z M12,-20 h40 v18 a20,16 0 0 1 -40,0 Z" fill={INK} />
          <line x1={-12} x2={12} y1={-16} y2={-16} stroke={INK} strokeWidth={5} />
          <path d="M-46,-14 l10,0" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      <Boquita y={34} tipo={boca} w={16} />
      {tiembla > 0.3 && boca === 'plana' && <path d="M-16,34 h32" stroke="#fff" strokeWidth={6} />}
      {gorro && (
        <g>
          <path d="M-70,-40 Q-70,-120 0,-124 Q70,-120 70,-40 Z" fill={gorro} {...P} />
          {[-40, -15, 10, 35].map((gx) => <line key={gx} x1={gx} y1={-110} x2={gx + 4} y2={-50} stroke="#000" strokeOpacity={0.15} strokeWidth={8} />)}
          <rect x={-78} y={-56} width={156} height={30} rx={14} fill={mix(gorro, '#ffffff', 0.4)} {...P} strokeWidth={5} />
          <circle cx={0} cy={-128} r={20} fill="#fff" {...P} strokeWidth={5} />
        </g>
      )}
      {bufanda && <path d="M-66,52 Q0,80 66,52 L70,74 Q0,104 -70,74 Z M30,70 l10,60 l28,-6 l-14,-56 Z" fill={bufanda} {...P} strokeWidth={5} />}
      {sudor > 0 && <Gota x={60} y={-60 + ((f * 1.5 + seed * 7) % 30)} s={0.9} o={sudor} />}
    </g>
  );
};

/** Los dos gemelos juntos */
const Gemelos: React.FC<{ x: number; y: number; s?: number; frio?: number; calor?: number; ojos?: Ojos; boca?: BocaN; mira?: [number, number] }> = ({ x, y, s = 1, frio = 0, calor = 0, ojos, boca, mira }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Gemelo x={-88} y={0} gorro={frio > 0.5 ? '#3f7fe0' : undefined} bufanda={frio > 0.5 ? '#ed5446' : undefined} lentes={calor > 0.5} tiembla={frio} sudor={calor > 0.5 ? 0.9 : 0}
      ojos={ojos ?? (frio > 0.5 ? 'susto' : calor > 0.5 ? 'normal' : 'feliz')} boca={boca ?? (frio > 0.5 ? 'plana' : 'sonrisa')} mira={mira} seed={0} />
    <Gemelo x={88} y={8} gorro={frio > 0.5 ? '#ed5446' : undefined} bufanda={frio > 0.5 ? '#ffd23f' : undefined} lentes={calor > 0.5} tiembla={frio} sudor={calor > 0.5 ? 0.9 : 0}
      ojos={ojos ?? (frio > 0.5 ? 'susto' : calor > 0.5 ? 'normal' : 'feliz')} boca={boca ?? (frio > 0.5 ? 'o' : 'grande')} mira={mira} seed={2} />
  </g>
);

/** Termómetro con carita y cifra */
const Termometro: React.FC<{ x: number; y: number; s?: number; nivel: number; cara?: Ojos; boca?: BocaN }> = ({ x, y, s = 1, nivel, cara = 'normal', boca = 'sonrisa' }) => {
  const h = 520;
  const col = mix('#3fa0ff', '#ff3a3a', nivel);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-50} y={-h} width={100} height={h + 20} rx={50} fill="#f4f6f8" {...P} />
      <rect x={-24} y={-h + 30 + (1 - nivel) * (h - 80)} width={48} height={(h - 50) - (1 - nivel) * (h - 80)} rx={24} fill={col} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={20} x2={44} y1={-h + 60 + i * 55} y2={-h + 60 + i * 55} stroke={INK} strokeWidth={5} />)}
      <circle cx={0} cy={60} r={90} fill={col} {...P} />
      <ellipse cx={-30} cy={30} rx={20} ry={12} fill="#fff" opacity={0.5} />
      <Ojitos y={50} sep={30} r={20} tipo={cara} piel={col} />
      <Boquita y={96} tipo={boca} w={18} />
    </g>
  );
};

/** Cremáster: músculo rojo con rayas blancas, ojitos y cejas de esfuerzo */
const Cremaster: React.FC<{ x: number; y: number; s?: number; esfuerzo?: number; ojos?: Ojos }> = ({ x, y, s = 1, esfuerzo = 0, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const sq = 1 - esfuerzo * 0.12 + Math.sin(f / 3) * 0.02 * esfuerzo;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (2 - sq)},${s * sq})`}>
      <ellipse cx={0} cy={150} rx={150} ry={20} fill="#000" opacity={0.2} />
      <path d="M-120,0 Q-150,-130 0,-140 Q150,-130 120,0 Q140,120 0,130 Q-140,120 -120,0 Z" fill="#e8505b" {...P} />
      {[-70, -25, 20, 65].map((lx) => <path key={lx} d={`M${lx},-110 Q${lx + 20},0 ${lx},110`} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={7} strokeLinecap="round" />)}
      <path d="M-90,-60 Q-60,-110 -10,-110" fill="none" stroke="#ff8a90" strokeWidth={14} strokeLinecap="round" />
      <Ojitos y={-20} sep={40} r={26} tipo={ojos} piel="#e8505b" />
      {esfuerzo > 0.3 && [-1, 1].map((sg) => <line key={sg} x1={sg * 18} x2={sg * 66} y1={-56} y2={-66 + 8} stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${sg * 12})`} />)}
      <path d={esfuerzo > 0.3 ? 'M-30,40 h60' : 'M-24,36 Q0,56 24,36'} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {esfuerzo > 0.3 && <path d="M-26,40 h52" stroke="#fff" strokeWidth={5} />}
      {esfuerzo > 0.3 && <Gota x={110} y={-90 + ((f * 2) % 30)} s={0.9} />}
    </g>
  );
};

/** Aire acondicionado con carita que sopla aire frío */
const AireAcondicionado: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; sopla?: boolean }> = ({ x, y, s = 1, ojos = 'feliz', sopla = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-90} width={400} height={180} rx={30} fill="#f4f6f8" {...P} />
      <rect x={-180} y={30} width={360} height={40} rx={10} fill="#c8d4e4" {...P} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-160} x2={160} y1={40 + k * 8} y2={40 + k * 8} stroke={INK} strokeWidth={2} opacity={0.4} />)}
      <circle cx={150} cy={-56} r={9} fill="#4ccf6a" />
      <Ojitos y={-30} sep={50} r={22} tipo={ojos} piel="#f4f6f8" />
      <Boquita y={6} tipo="sonrisa" w={16} />
      {sopla && [0, 1, 2].map((k) => {
        const p = ((f / 30 + k / 3) % 1);
        return <path key={k} d={`M${-120 + k * 120},${90 + p * 140} q20,20 0,40 q-20,20 0,40`} fill="none" stroke="#9fe0ff" strokeWidth={10} strokeLinecap="round" opacity={1 - p} />;
      })}
    </g>
  );
};

/** Hamaca colgada entre dos postes */
const Hamaca: React.FC<{ y?: number; baja?: number; children?: React.ReactNode }> = ({ y = 1100, baja = 0, children }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 20) * 14;
  const yy = y + baja * 160;
  return (
    <g>
      {[160, 920].map((px) => <rect key={px} x={px - 18} y={y - 300} width={36} height={800} rx={10} fill="#8a5a3a" {...P} />)}
      <path d={`M178,${y - 220} Q540,${yy + 60} 902,${y - 220}`} fill="none" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${sw},0)`}>
        {children}
        <path d={`M200,${y - 200} Q540,${yy + 180} 880,${y - 200} Q540,${yy + 110} 200,${y - 200} Z`} fill="#ff9a3c" {...P} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${300 + k * 160},${y - 40 + (k === 1 || k === 2 ? 60 : 0) + baja * 100} l0,40`} stroke="#fff" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

/** Barbudo con gorro de lana (encima de su cabeza) */
const GorroLana: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#3f7fe0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-150,-10 Q-150,-170 0,-176 Q150,-170 150,-10 Z" fill={c} {...P} />
    {[-90, -45, 0, 45, 90].map((gx) => <line key={gx} x1={gx} y1={-150} x2={gx + 6} y2={-30} stroke="#000" strokeOpacity={0.15} strokeWidth={12} />)}
    <rect x={-165} y={-40} width={330} height={60} rx={26} fill={mix(c, '#ffffff', 0.4)} {...P} />
    <circle cx={0} cy={-180} r={38} fill="#fff" {...P} />
  </g>
);

/** Elevador detallado: cubo de ladrillo, rieles, cables, contrapeso, foquitos de piso y carámbanos */
const Elevador: React.FC<{ x: number; y: number; sube?: number; children?: React.ReactNode }> = ({ x, y, sube = 0, children }) => (
  <g>
    {/* cubo */}
    <rect x={x - 330} y={-300} width={660} height={2600} fill="#3a3050" {...P} />
    {Array.from({ length: 40 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => <rect key={r + '-' + c} x={x - 320 + c * 110 + (r % 2) * 55} y={-290 + r * 56} width={100} height={46} rx={5} fill="#463a60" />))}
    {[x - 290, x + 290].map((rx) => <rect key={rx} x={rx - 12} y={-300} width={24} height={2600} fill="#8a9ac8" {...P} strokeWidth={4} />)}
    {/* cables y contrapeso */}
    <line x1={x - 100} x2={x - 100} y1={-300} y2={y - 170} stroke={INK} strokeWidth={10} />
    <line x1={x + 100} x2={x + 100} y1={-300} y2={y - 170} stroke={INK} strokeWidth={10} />
    <line x1={x + 250} x2={x + 250} y1={-300} y2={y + 600 - sube * 900} stroke={INK} strokeWidth={8} />
    <rect x={x + 220} y={y + 600 - sube * 900} width={60} height={180} rx={8} fill="#5a5a6a" {...P} strokeWidth={5} />
    {/* indicador de piso arriba (flechita y foquitos, sin texto) */}
    <g transform={`translate(${x},${y - 330})`}>
      <rect x={-120} y={-40} width={240} height={80} rx={20} fill="#1a1426" {...P} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={-75 + k * 50} cy={0} r={14} fill={k < Math.round(sube * 4) ? '#7ed957' : '#3a4a3a'} stroke={INK} strokeWidth={3} />)}
    </g>
    <g transform={`translate(${x},${y})`}>
      <rect x={-230} y={-170} width={460} height={310} rx={24} fill="#5a6a9a" {...P} />
      <rect x={-210} y={-150} width={420} height={260} rx={16} fill="#2a3458" />
      <circle cx={0} cy={-120} r={120} fill="#ffcf4a" opacity={0.12} />
      <rect x={-40} y={-150} width={80} height={14} rx={6} fill="#fff6c0" />
      <g transform="translate(0,20) scale(0.95)">{children}</g>
      <rect x={-230} y={104} width={460} height={36} rx={12} fill="#8a9ac8" {...P} />
      {[-150, -50, 50, 150].map((bx) => <circle key={bx} cx={bx} cy={122} r={6} fill={INK} />)}
      <Carambanos x0={-220} x1={220} y={140} n={8} />
      <path d="M-230,-170 q40,-30 80,0 q40,-26 80,0 q40,-30 80,0 q40,-26 80,0 q40,-30 80,0 q40,-26 70,0" fill="#fff" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);

/** Copo de nieve geométrico */
const Copo: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#bfe8ff' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${f / 2}) scale(${s})`}>
      {[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><line x1={0} y1={-90} x2={0} y2={90} stroke={INK} strokeWidth={18} strokeLinecap="round" /><line x1={0} y1={-90} x2={0} y2={90} stroke={c} strokeWidth={10} strokeLinecap="round" />
        {[-1, 1].map((sg) => <path key={sg} d={`M0,${sg * 50} l-22,${sg * 22} M0,${sg * 50} l22,${sg * 22}`} stroke={c} strokeWidth={8} strokeLinecap="round" />)}</g>)}
      <circle r={16} fill="#fff" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Llama */
const Llama: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const k = 1 + Math.sin(f / 3) * 0.06;
  return (
    <g transform={`translate(${x},${y}) scale(${s},${s * k})`}>
      <circle r={110} cy={-50} fill="#ff6a3a" opacity={0.18} />
      <path d="M0,40 C-80,40 -90,-30 -40,-80 C-30,-40 -10,-40 -10,-60 C-10,-110 20,-130 10,-170 C70,-120 90,-60 70,-10 C60,20 40,40 0,40 Z" fill="#ff6a3a" {...P} />
      <path d="M0,30 C-40,30 -46,-10 -20,-40 C-10,-20 6,-20 6,-40 C30,-20 40,0 30,14 C24,24 14,30 0,30 Z" fill="#ffd23f" />
    </g>
  );
};

/** Engrane que gira */
const Engrane: React.FC<{ x: number; y: number; r?: number; v?: number; c?: string }> = ({ x, y, r = 80, v = 1, c = '#8a9ac8' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${f * v * 2})`}>
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-14} y={-r - 22} width={28} height={30} rx={4} fill={c} {...P} strokeWidth={4} transform={`rotate(${i * 36})`} />)}
      <circle r={r} fill={c} {...P} />
      <circle r={r * 0.6} fill={mix(c, '#000', 0.2)} stroke={INK} strokeWidth={4} />
      <circle r={r * 0.2} fill={INK} />
    </g>
  );
};

/** Tubería con vapor */
const Tubo: React.FC<{ d: string; c?: string }> = ({ d, c = '#c8ccd8' }) => (
  <g><path d={d} fill="none" stroke={INK} strokeWidth={46} strokeLinejoin="round" /><path d={d} fill="none" stroke={c} strokeWidth={34} strokeLinejoin="round" /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={6} strokeLinejoin="round" transform="translate(-6,-6)" /></g>
);
const Vapor: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  return <g>{[0, 1, 2].map((k) => { const p = ((f / 30 + k / 3 + seed) % 1); return <circle key={k} cx={x + p * 30 * s} cy={y - p * 140 * s} r={(16 + p * 30) * s} fill="#fff" opacity={0.4 * (1 - p)} />; })}</g>;
};

/** Tienda de campaña y fogata */
const Campamento: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M700,1380 L880,1060 L1060,1380 Z" fill="#ff9a3c" {...P} />
      <path d="M880,1060 L840,1380 L920,1380 Z" fill="#c85a2a" {...P} strokeWidth={5} />
      <path d="M880,1060 L900,1000" stroke={INK} strokeWidth={8} />
      <g transform="translate(220,1430)">
        <circle r={160 + Math.sin(f / 3) * 8} cy={-40} fill="#ff9a3c" opacity={0.15} />
        {[-50, 0, 50].map((lx, i) => <rect key={i} x={-70} y={-12} width={140} height={24} rx={12} fill="#6a4a3a" {...P} strokeWidth={4} transform={`rotate(${lx})`} />)}
        <Llama x={0} y={-20} s={0.5} />
      </g>
    </g>
  );
};

/** Mini ventilador de mano */
const Ventilador: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-12} y={0} width={24} height={120} rx={8} fill="#ff8ac0" {...P} strokeWidth={4} />
      <circle r={80} fill="#9fe0ff" opacity={0.25} stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${f * 25})`}>{[0, 120, 240].map((a) => <ellipse key={a} rx={20} ry={60} cy={-34} fill="#6ec8ff" {...P} strokeWidth={4} transform={`rotate(${a})`} />)}</g>
      <circle r={12} fill={INK} />
    </g>
  );
};

/** Vaso de agua fresca con popote y sombrillita */
const Coctel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-50,-140 L50,-140 L40,0 L-40,0 Z" fill="#bfefff" {...P} />
    <path d="M-46,-90 L46,-90 L40,0 L-40,0 Z" fill="#6ec8ff" />
    {[[-16, -70], [14, -50], [-4, -30]].map(([cx, cy], i) => <rect key={i} x={cx - 12} y={cy - 12} width={24} height={24} rx={4} fill="#fff" opacity={0.7} stroke={INK} strokeWidth={2} />)}
    <path d="M-50,-140 L50,-140 L40,0 L-40,0 Z" fill="none" {...P} />
    <line x1={20} y1={-130} x2={50} y2={-210} stroke="#ff5a7a" strokeWidth={8} strokeLinecap="round" />
    <path d="M-60,-170 Q-20,-220 20,-170 Z" fill="#ffd23f" {...P} strokeWidth={4} /><line x1={-20} y1={-190} x2={-10} y2={-130} stroke={INK} strokeWidth={4} />
    <circle cx={46} cy={-140} r={16} fill="#ffd23f" {...P} strokeWidth={4} />
  </g>
);

/** Taza con vapor */
const Taza: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1].map((k) => <path key={k} d={`M${-14 + k * 26},-80 q-14,-24 0,-48 q14,-24 0,-48`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.3 + 0.2 * Math.sin(f / 8 + k)} transform={`translate(0,${-(f % 30) * 0.5})`} />)}
      <path d="M-44,-70 L44,-70 L36,0 L-36,0 Z" fill="#ed5446" {...P} />
      <path d="M44,-56 q36,4 28,32 q-6,20 -34,18" fill="none" stroke={INK} strokeWidth={14} /><path d="M44,-56 q36,4 28,32 q-6,20 -34,18" fill="none" stroke="#ed5446" strokeWidth={6} />
      <rect x={-40} y={-66} width={80} height={10} fill="#6b3a1e" />
    </g>
  );
};

/** Mesita lateral */
const Mesita: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><rect x={x - 90} y={y} width={180} height={24} rx={6} fill="#a8774e" {...P} strokeWidth={5} /><rect x={x - 70} y={y + 24} width={18} height={180} fill="#8a5e3a" {...P} strokeWidth={4} /><rect x={x + 52} y={y + 24} width={18} height={180} fill="#8a5e3a" {...P} strokeWidth={4} /></g>
);

// =============== planos ===============
const P1: React.FC = () => { // Con el frío, tus testículos suben solos, y es a propósito.
  const f = useCurrentFrame();
  const corte = f > 34;
  const sube = ip(f, [40, 100], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      {!corte ? (
        <Cam cx={540} cy={900} s={ip(f, [0, 34], [2.3, 2.0])}>
          <NocheNevada suelo={1330} muneco={false} nieve={0}>
            <g transform={`translate(${shake(f, 4)[0]},0)`}>
              <Barbudo x={540} y={1200} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0] }} brazoI={{ e: [-120, 200], m: [100, 150], mano: 'puño' }} brazoD={{ e: [120, 200], m: [-100, 160], mano: 'puño' }} />
              <GorroLana x={540} y={880} s={1.02} />
              {[[470, 880], [610, 872], [520, 840]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={8} fill="#fff" stroke={INK} strokeWidth={2} />)}
            </g>
            <Vaho x={560} y={1090} s={1.1} cada={30} />
          </NocheNevada>
          <Nieve n={30} y0={0} />
        </Cam>
      ) : (
        <Cam cx={600} cy={ip(f, [34, 100], [1450, 1060])} s={ip(f, [34, 50, 129], [2.2, 1.6, 1.65])}>
          <Elevador x={540} y={lin(sube, [0, 1], [1500, 1000])} sube={sube}>
            <Gemelos x={0} y={-10} s={0.85} frio={1} />
          </Elevador>
          <g transform={`translate(860,${lin(sube, [0, 1], [1400, 900])})`} opacity={pop(f, 44)}>
            <circle r={110} fill="#7ed957" opacity={0.15} />
            <path d="M0,-90 L70,0 L30,0 L30,90 L-30,90 L-30,0 L-70,0 Z" fill="#7ed957" {...P} />
          </g>
          <Nieve n={30} />
        </Cam>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo curioso es que con calor hacen justo lo contrario: bajan.
  const f = useCurrentFrame();
  const calor = ip(f, [40, 70], [0, 1]);
  const baja = ip(f, [110, 140], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 141], [1020, 1100])} s={ip(f, [0, 141], [1.3, 1.4])}>
        <g opacity={1 - calor}><NocheNevada suelo={1380} farol={false} /></g>
        <g opacity={calor}><Playa horizonte={1160} /></g>
        <g opacity={calor} transform={`translate(0,${(1 - calor) * -200})`}><Sol x={830} y={760} r={70} /></g>
        <Hamaca y={1050} baja={baja}>
          <Gemelos x={540} y={990 + baja * 150} s={1.15} frio={calor < 0.5 ? 1 : 0} calor={calor > 0.5 ? 1 : 0} boca={calor > 0.5 ? 'grande' : undefined} />
        </Hamaca>
        <g opacity={calor}><Coctel x={250} y={1600} s={0.8} /></g>
        <g transform={`translate(860,1500)`} opacity={pop(f, 112)}>
          <circle r={110} fill="#ff9a3c" opacity={0.15} />
          <path d="M0,90 L70,0 L30,0 L30,-90 L-30,-90 L-30,0 L-70,0 Z" fill="#ff9a3c" {...P} />
        </g>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Todo es por la temperatura.
  const f = useCurrentFrame();
  const nivel = 0.5 + Math.sin(f / 8) * 0.25;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.5, 1.15])}>
        {/* pared partida: frío a la izquierda, calor a la derecha */}
        <rect x={-400} y={-300} width={940} height={2600} fill="#24406a" />
        <rect x={540} y={-300} width={940} height={2600} fill="#6a2432" />
        {Array.from({ length: 12 }).map((_, i) => <Copo key={i} x={-100 + (i % 3) * 200} y={500 + Math.floor(i / 3) * 330} s={0.35 + (i % 2) * 0.15} />)}
        {Array.from({ length: 8 }).map((_, i) => <Llama key={'l' + i} x={760 + (i % 2) * 220} y={620 + Math.floor(i / 2) * 330} s={0.5} />)}
        <rect x={534} y={-300} width={12} height={2600} fill={INK} />
        <circle cx={540} cy={1060} r={380} fill="#fff" opacity={0.06} />
        <Termometro x={540} y={1250} s={1.1} nivel={nivel} cara={f > 30 ? 'feliz' : 'normal'} boca="grande" />
        <ellipse cx={540} cy={1600} rx={260} ry={30} fill="#000" opacity={0.25} />
        <Gemelos x={540} y={1530} s={0.6} mira={[0, -1]} ojos="normal" boca="o" />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Para fabricar espermatozoides necesitan estar unos tres grados más fríos que tu cuerpo.
  const f = useCurrentFrame();
  const fase2 = f > 85;
  const t37 = Math.round(lin(f, [90, 130], [37, 34]));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 85, 159], [1.0, 1.08, 1.0])}>
        <TejidoCuerpo tono={0.2}>
          {/* maquinaria de la fábrica */}
          <Tubo d="M-200,780 L180,780 L180,680 L900,680 L900,780 L1300,760" />
          <Tubo d="M-200,1500 L120,1500 L120,1300" c="#9aa4b8" />
          <Vapor x={180} y={660} seed={0} /><Vapor x={900} y={660} seed={0.4} />
          <Engrane x={130} y={960} r={70} v={1} />
          <Engrane x={250} y={880} r={46} v={-1.5} c="#ffd23f" />
          <Engrane x={950} y={980} r={80} v={-0.8} c="#3fb8a8" />
          <g transform="translate(820,780)"><circle r={56} fill="#f4f6f8" {...P} /><g transform={`rotate(${-60 + Math.sin(f / 6) * 20})`}><line x1={0} y1={0} x2={0} y2={-42} stroke="#ed5446" strokeWidth={7} strokeLinecap="round" /></g><circle r={8} fill={INK} /></g>
          {/* banda transportadora con franjas de seguridad */}
          <rect x={30} y={1180} width={1020} height={70} rx={35} fill="#5a6a9a" {...P} />
          {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={80 + i * 115} cy={1215} r={20} fill="#8a9ac8" stroke={INK} strokeWidth={4} />)}
          {Array.from({ length: 9 }).map((_, i) => <line key={'r' + i} x1={80 + i * 115} y1={1215} x2={80 + i * 115 + Math.cos(f / 3) * 16} y2={1215 + Math.sin(f / 3) * 16} stroke={INK} strokeWidth={4} />)}
          {Array.from({ length: 16 }).map((_, i) => <path key={'s' + i} d={`M${30 + i * 66},1260 l40,0 l-30,40 l-40,0 Z`} fill={i % 2 ? '#ffd23f' : INK} />)}
          <rect x={30} y={1250} width={1020} height={60} fill="none" stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <Nadador key={i} x={((f * 4 + i * 290) % 1300) - 120} y={1110} s={0.42} gorro={GORROS[i]} seed={i} ojos="feliz" boca="grande" />)}
          <Gemelos x={540} y={850} s={0.95} ojos="feliz" />
          {[-70, 70].map((gx) => <path key={gx} d={`M${540 + gx * 1.2 - 66},${775} Q${540 + gx * 1.2},${680} ${540 + gx * 1.2 + 66},${775} Z`} fill="#ffd23f" {...P} strokeWidth={5} />)}
          {[-70, 70].map((gx) => <rect key={'b' + gx} x={540 + gx * 1.2 - 76} y={768} width={152} height={16} rx={6} fill="#e0b800" stroke={INK} strokeWidth={4} />)}
          {fase2 && <circle cx={540} cy={1480} r={200} fill="#3fa0ff" opacity={0.12} />}
          {fase2 && <Cifra x={540} y={1520} texto={`${t37}°`} s={0.9 * pop(f, 86)} />}
          {fase2 && <g transform={`translate(830,1440) scale(${pop(f, 100)})`}><path d="M0,90 L70,0 L30,0 L30,-90 L-30,-90 L-30,0 L-70,0 Z" fill="#3fa0ff" {...P} /></g>}
          {fase2 && <Copo x={250} y={1450} s={0.4 * pop(f, 96)} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Por eso viven afuera, en el escroto, que funciona como un aire acondicionado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 138], [480, 760])} cy={ip(f, [0, 138], [1050, 1010])} s={ip(f, [0, 70, 138], [1.0, 1.3, 1.7])}>
        <NocheNevada suelo={1340} muneco={false} farol={false} nieve={26}>
          {/* casa = el cuerpo, calentita */}
          <CasaNevada x={110} y={800} w={540} c="#c87a4a" />
          <text x={240} y={1012} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={52} fill="#c0553f">37°</text>
          {/* tubería y soporte del aire acondicionado */}
          <path d="M650,1000 L720,1000 L720,1060" fill="none" stroke={INK} strokeWidth={12} />
          <path d="M650,1000 L720,1000 L720,1060" fill="none" stroke="#c8ccd8" strokeWidth={6} />
          <path d="M680,1140 L860,1140 L680,1240 Z" fill="none" stroke={INK} strokeWidth={10} />
          <AireAcondicionado x={850} y={1060} s={0.75} />
          <Carambanos x0={710} x1={990} y={1128} n={6} />
          <g transform={`translate(850,910) scale(${pop(f, 20)})`}>
            <Gemelos x={0} y={0} s={0.62} ojos="feliz" boca="grande" />
          </g>
          {f > 60 && <g opacity={pop(f, 60)}><circle cx={1000} cy={1180} r={70} fill="#9fe0ff" opacity={0.15} /><text x={1000} y={1200} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={56} fill="#9fe0ff" stroke={INK} strokeWidth={3}>34°</text></g>}
        </NocheNevada>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Cuando hace frío, un músculo llamado cremáster los jala hacia el cuerpo para calentarlos,
  const f = useCurrentFrame();
  const jala = ip(f, [60, 140], [0, 1]);
  const gy = lin(jala, [0, 1], [1430, 1120]);
  const my = lin(jala, [0, 1], [1150, 1450]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 159], [1200, 1150])} s={ip(f, [0, 30, 159], [1.1, 1.05, 1.1])}>
        <TejidoCuerpo frio={0.7}>
          {/* zona cálida del cuerpo arriba: brillo naranja */}
          <rect x={-400} y={-300} width={1880} height={1000} fill="#ff8a3a" opacity={0.1 + jala * 0.12} />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${-100 + k * 280},${640 - ((f * 1.5 + k * 40) % 200)} q20,-20 0,-40 q-20,-20 0,-40`} fill="none" stroke="#ffb04a" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />)}
          {/* escarcha abajo */}
          <path d="M-400,1700 q80,-40 160,0 q80,-50 160,0 q80,-40 160,0 q80,-50 160,0 q80,-40 160,0 q80,-50 160,0 q80,-40 160,0 q80,-50 160,0 q80,-40 160,0 q80,-50 160,0 q80,-40 160,0 q80,-50 160,0 L1480,2300 L-400,2300 Z" fill="#dff4ff" opacity={0.85} stroke={INK} strokeWidth={4} />
          <Nieve n={20} y0={900} />
          {/* viga y polea */}
          <rect x={160} y={700} width={760} height={46} rx={10} fill="#8a6a4a" {...P} />
          {[200, 880].map((bx) => <circle key={bx} cx={bx} cy={723} r={9} fill={INK} />)}
          <Carambanos x0={170} x1={910} y={746} n={10} />
          <circle cx={540} cy={800} r={56} fill="#c8ccd8" {...P} />
          <g transform={`rotate(${jala * 360},540,800)`}>{[0, 60, 120].map((a) => <line key={a} x1={540} y1={760} x2={540} y2={840} stroke={INK} strokeWidth={6} transform={`rotate(${a},540,800)`} />)}</g>
          <circle cx={540} cy={800} r={16} fill={INK} />
          <path d={`M360,${gy - 140} L360,800 Q360,744 420,744 L660,744 Q720,744 720,800 L720,${my - 130}`} fill="none" stroke={INK} strokeWidth={18} />
          <path d={`M360,${gy - 140} L360,800 Q360,744 420,744 L660,744 Q720,744 720,800 L720,${my - 130}`} fill="none" stroke="#c89060" strokeWidth={10} strokeDasharray="14 8" />
          <rect x={240} y={gy - 150} width={240} height={22} rx={8} fill="#8a5a3a" {...P} strokeWidth={5} />
          <line x1={260} y1={gy - 130} x2={300} y2={gy - 70} stroke={INK} strokeWidth={6} /><line x1={460} y1={gy - 130} x2={420} y2={gy - 70} stroke={INK} strokeWidth={6} />
          <Gemelos x={360} y={gy} s={0.72} frio={1} />
          <Cremaster x={740} y={my} s={0.8 * pop(f, 25)} esfuerzo={jala > 0 && jala < 1 ? 1 : 0.5} ojos={jala >= 1 ? 'feliz' : 'normal'} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // y la piel se arruga para no perder calor.
  const f = useCurrentFrame();
  const arruga = ip(f, [10, 60], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 81], [1.15, 1.3])}>
        <NocheNevada suelo={1380} muneco={false} farol={false} nieve={22}>
          <Campamento />
          {/* bolsa de dormir que se arruga como acordeón */}
          <g transform="translate(540,1250)">
            <ellipse cx={0} cy={230} rx={340} ry={30} fill="#000" opacity={0.2} />
            <path d={`M-300,-60 ${Array.from({ length: 13 }).map((_, i) => `L${-300 + i * 50},${-60 + (i % 2 ? 30 * arruga : 0)}`).join(' ')} L300,200 Q0,${260 - arruga * 40} -300,200 Z`} fill="#3fb8a8" {...P} />
            {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-250 + i * 100},-20 q${20 * arruga},${100} 0,${200}`} fill="none" stroke="#21948a" strokeWidth={10 * (0.3 + arruga)} strokeLinecap="round" />)}
            <path d="M-300,-60 L-300,200" stroke="#ffd23f" strokeWidth={10} strokeDasharray="14 10" />
          </g>
          <Gemelos x={540} y={1120} s={0.7} ojos={arruga > 0.8 ? 'feliz' : 'normal'} boca="sonrisa" />
          <circle cx={540} cy={1160} r={260} fill="#ff9a3c" opacity={0.12 * arruga} />
        </NocheNevada>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Cuando hace calor, se relajan y cuelgan para enfriarse.
  const f = useCurrentFrame();
  const baja = ip(f, [30, 80], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 105], [1.2, 1.32])}>
        <Playa horizonte={1120} />
        <Sol x={840} y={760} r={70} />
        <Hamaca y={980} baja={baja}>
          <Gemelos x={540} y={920 + baja * 150} s={1.15} calor={1} boca="grande" />
        </Hamaca>
        <Ventilador x={230} y={1520} s={1} />
        <Coctel x={850} y={1640} s={0.8} />
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Una laptop sobre las piernas puede calentarlos casi tres grados,
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [40, 100], [0, 3]));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 114], [1000, 1080])} s={ip(f, [0, 114], [1.15, 1.35])}>
        <Sala piso={1560}>
          <Sillon x={540} y={1100} w={840} />
          <Barbudo x={540} y={1120} s={0.9} cabeza={{ boca: f > 60 ? 'o' : 'sonrisa', cejas: f > 60 ? 'arriba' : 'normal', mira: [0, 0.8], sudor: f > 60 ? 1 : 0 }}
            brazoI={{ e: [-200, 200], m: [-60, 330], mano: 'abierta' }} brazoD={{ e: [200, 200], m: [60, 330], mano: 'abierta' }} />
          <Mesita x={-20} y={1330} />
          <Taza x={-20} y={1330} s={0.8} />
          {/* piernas y laptop */}
          <rect x={340} y={1460} width={400} height={90} rx={40} fill="#3a4a7a" {...P} />
          <g transform="translate(540,1450)">
            <circle cx={0} cy={20} r={260} fill="#ff6a3a" opacity={0.08 + 0.08 * ip(f, [30, 90], [0, 1])} />
            <path d="M-170,0 L170,0 L190,30 L-190,30 Z" fill="#c8ccd8" {...P} />
            <path d="M-150,0 L-130,-210 L130,-210 L150,0 Z" fill="#9aa4b8" {...P} />
            <path d="M-128,-20 L-112,-190 L112,-190 L128,-20 Z" fill="#2f6f9e" />
            {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-100} y={-170 + k * 28} width={60 + ((k * 53 + Math.floor(f / 15) * 30) % 130)} height={14} rx={6} fill="#9fd4ff" opacity={0.7} />)}
            <circle cx={0} cy={-200} r={5} fill={INK} />
            {[0, 1, 2].map((k) => { const p = ((f / 25 + k / 3) % 1); return <path key={k} d={`M${-100 + k * 100},${40 + p * 60} q15,-20 0,-40 q-15,-20 0,-40`} transform={`translate(0,${-p * 120})`} fill="none" stroke="#ff7a3a" strokeWidth={8} strokeLinecap="round" opacity={1 - p} />; })}
          </g>
        </Sala>
      </Cam>
      {f > 40 && <Cifra x={830} y={760} texto={`+${n}°`} s={0.75} />}
    </Stage>
  );
};

const P10: React.FC = () => { // y el calor prolongado afecta al esperma.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 84], [1.3, 1.1])}>
        <TejidoCuerpo tono={1}>
          <circle cx={540} cy={1060} r={520} fill="#ff5a3a" opacity={0.14 + Math.sin(f / 5) * 0.04} />
          {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${60 + i * 150},${1500 - ((f * 3 + i * 70) % 700)} q22,-22 0,-44 q-22,-22 0,-44 q22,-22 0,-44`} fill="none" stroke="#ffb04a" strokeOpacity={0.45} strokeWidth={7} strokeLinecap="round" />)}
          {[0, 1, 2].map((i) => (
            <Nadador key={i} x={300 + i * 230 + Math.sin(f / 15 + i) * 20} y={900 + i * 200} s={0.6} rot={i % 2 ? 15 : -15} gorro={GORROS[i + 1]} ojos="sueño" boca="triste" vel={0.3} sudor={1} seed={i} />
          ))}
          <Ventilador x={160} y={1480} s={0.7} />
          <Termometro x={900} y={1500} s={0.45} nivel={0.95} cara="susto" boca="o" />
          <Llama x={900} y={1640} s={0.35} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Si notas dolor fuerte o un bulto, ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 108], [560, 520])} cy={1040} s={ip(f, [0, 108], [1.15, 1.3])}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={330} y={1260} s={0.9} cabeza={{ boca: 'sonrisa', cejas: f > 60 ? 'normal' : 'preocupado', mira: [1, 0] }}
            brazoD={{ e: [200, 60], m: [170, -150], mano: 'señala' }} />
          <Barbudo x={790} y={1300} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} />
          <GorroLana x={790} y={1030} s={0.87} />
          <g transform={`translate(560,760) scale(${pop(f, 50)})`}>
            <circle r={130} fill="#fff" opacity={0.15} />
            <circle r={90} fill="#fff" {...P} />
            <path d="M-22,-60 L22,-60 L22,-22 L60,-22 L60,22 L22,22 L22,60 L-22,60 L-22,22 L-60,22 L-60,-22 L-22,-22 Z" fill="#e8453a" {...P} strokeWidth={5} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que no es pena: es tu termostato trabajando.
  const f = useCurrentFrame();
  const guino = f > 70;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 152], [1080, 960])} s={ip(f, [0, 60, 152], [1.0, 1.45, 1.6])}>
        <NocheNevada suelo={1330} muneco>
          <Barbudo x={540} y={1200} cabeza={{ boca: guino ? 'sonrisa' : 'culpable', cejas: guino ? 'picaro' : 'normal', mira: [0, 0], ojoGuino: guino && f < 130, rubor: guino ? 0 : 1 }}
            brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
          <GorroLana x={540} y={880} s={1.02} />
          <Vaho x={570} y={1090} s={0.9} cada={45} />
          <g transform={`translate(830,1470) scale(${pop(f, 30) * 0.32})`}>
            <Termometro x={0} y={0} nivel={0.5} cara="feliz" boca="grande" />
          </g>
        </NocheNevada>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [129, P2, 'barrido'], [270, P3, 'destello'], [330, P4, 'zoom'], [489, P5, 'barrido'], [627, P6, 'empuje'],
  [786, P7, 'iris'], [867, P8, 'destello'], [972, P9, 'barrido'], [1086, P10, 'zoom'], [1170, P11, 'fundido'], [1278, P12, 'destello'],
];
const CLAVES = ['suben', 'propósito', 'bajan', 'temperatura', 'espermatozoides', 'tres', 'escroto', 'acondicionado', 'cremáster', 'arruga', 'cuelgan', 'laptop', 'grados', 'esperma', 'médico', 'termostato'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
