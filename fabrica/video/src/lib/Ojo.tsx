/**
 * Ojo (25-dic-2026): piezas del ojo realista-cartoon sacadas de «moscas-volantes» para reutilizarlas: DefsO, BolaO, Grumo y OjoReal
 * (ojo en corte; luz por la izquierda; nuevo: aplasta 0-1 = el dedo hunde el frente del ojo, chispas 0-1 = la retina se enciende).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
/** Mosca volante: hilito gris translúcido ondulado con dos ojitos; cara opcional */
export const Grumo: React.FC<{ x: number; y: number; s?: number; r?: number; seed?: number; o?: number; cara?: boolean; susto?: boolean }> = ({ x, y, s = 1, r = 0, seed = 0, o = 1, cara = true, susto = false }) => {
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

export const DefsO: React.FC = () => (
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

export const BolaO: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 3 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#mo-bola)" /></g>
);
/**
 * Ojo en corte, realista-cartoon (luz por la izquierda): esclera, coroides, retina con vasos y mácula, nervio óptico,
 * córnea, iris, cuerpo ciliar, cristalino, vítreo con fibras. llenado 0-1; aguado 0-1 (lagunas + se encoge y se despega);
 * grumos 0-1; luz 0-1; sombra 0-1; giro/lag en grados; musculo = músculos rectos; corrientes = remolinos en el gel.
 */
export const OjoReal: React.FC<{ cx?: number; cy?: number; s?: number; llenado?: number; aguado?: number; fibras?: number; grumos?: number; luz?: number; sombra?: number; giro?: number; lag?: number; musculo?: boolean; corrientes?: number; brilloVit?: number; aplasta?: number; chispas?: number; caras?: boolean }> =
  ({ cx = 540, cy = 1150, s = 1, llenado = 1, aguado = 0, fibras = 1, grumos = 0, luz = 0, sombra = 0, giro = 0, lag = 0, musculo = false, corrientes = 0, brilloVit = 0, aplasta = 0, chispas = 0, caras = true }) => {
  const f = useCurrentFrame();
  const R = 360;
  const arc = (r: number, a0: number, a1: number) => `M${r * Math.cos(a0)},${r * Math.sin(a0)} A${r},${r} 0 0 1 ${r * Math.cos(a1)},${r * Math.sin(a1)}`;
  const vr = (R - 52) * (1 - 0.14 * aguado) * (0.3 + 0.7 * llenado);
  const gp: [number, number, number][] = [[-70, -90, 0.9], [60, 40, 1.05], [-10, 130, 0.8], [120, -130, 0.7]];
  const a = ((giro - lag) * Math.PI) / 180;
  return (
    <g transform={`translate(${cx},${cy}) scale(${s}) scale(${1 - 0.16 * aplasta},${1 + 0.07 * aplasta})`}>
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
      {/* la retina se enciende */}
      {chispas > 0 && Array.from({ length: 13 }).map((_, i) => { const an = -1.1 + i * 0.183, on = (f * 2 + i * 7) % 20 < 10, k = chispas * (on ? 1.15 : 0.55), x = (R - 34) * Math.cos(an), y = (R - 34) * Math.sin(an), c = ['#ffe23f', '#7affd9', '#ff8ae0'][i % 3];
        return <g key={i} transform={`translate(${x},${y}) scale(${k})`}><circle r={52} fill={c} opacity={0.6} filter="url(#mo-blur)" /><path d="M0,-34 L8,-8 L34,0 L8,8 L0,34 L-8,8 L-34,0 L-8,-8 Z" fill={c} stroke={INK} strokeWidth={4} /></g>; })}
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


// ======================= piezas de «lucecitas-ojos» (25-dic-2026) =======================
export const DefsL: React.FC = () => (
  <defs>
    <radialGradient id="lz-foco" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#fff27a" /><stop offset="1" stopColor="#f5a81e" /></radialGradient>
    <linearGradient id="lz-bas" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d8f4ff" /><stop offset="0.4" stopColor="#5ab8f0" /><stop offset="1" stopColor="#1e6ab8" /></linearGradient>
    <linearGradient id="lz-con" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8ffc8" /><stop offset="0.4" stopColor="#7ed957" /><stop offset="1" stopColor="#2f8a2a" /></linearGradient>
    <linearGradient id="lz-gel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8fbff" /><stop offset="0.5" stopColor="#6ad0f8" /><stop offset="1" stopColor="#2a7ac0" /></linearGradient>
    <filter id="lz-bl" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);
/** Destello de colores de cuatro puntas */
export const Brillo: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = '#fff27a', o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><circle r={62} fill={c} opacity={0.45} filter="url(#lz-bl)" /><path d="M0,-60 L12,-12 L60,0 L12,12 L0,60 L-12,12 L-60,0 L-12,-12 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M0,-30 L5,-5 L30,0 L5,5 L0,30 L-5,5 L-30,0 L-5,-5 Z" fill="#fff" /></g>
);
const COL = ['#ffe23f', '#7affd9', '#ff8ae0', '#8ac8ff', '#ff9a4a'];
/** Lucecitas repartidas en un anillo alrededor de (cx,cy) */
export const Lucecitas: React.FC<{ cx: number; cy: number; rx: number; ry: number; n?: number; s?: number; o?: number }> = ({ cx, cy, rx, ry, n = 12, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: n }).map((_, i) => { const a = (i / n) * Math.PI * 2 + f / 50, k = 0.86 + rnd(i) * 0.28; return <Brillo key={i} x={cx + Math.cos(a) * rx * k} y={cy + Math.sin(a) * ry * k} s={s * (0.65 + 0.45 * Math.abs(Math.sin(f / 5 + i * 1.7)))} c={COL[i % 5]} />; })}</g>;
};
/** Lo que se ve al tallarse: remolino de puntos y cuadritos de colores sobre negro */
export const Fosfenos: React.FC<{ o?: number }> = ({ o = 1 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: 9 }).map((_, j) => Array.from({ length: 22 }).map((__, i) => { const a = (i / 22) * Math.PI * 2 + (j % 2 ? 1 : -1) * f / 60 + j * 0.14, r = 70 + j * 92 + Math.sin(f / 9 + j) * 14, on = 0.35 + 0.65 * Math.abs(Math.sin(f / 6 + j * 0.9 + i * 0.6)), q = 8 + j * 3.6; return <rect key={j + '-' + i} x={-q} y={-q} width={q * 2} height={q * 2} rx={q * (i % 2 ? 1 : 0.3)} fill={COL[(i + j) % 5]} opacity={on} transform={`translate(${540 + Math.cos(a) * r},${1080 + Math.sin(a) * r}) rotate(${(a * 180) / Math.PI})`} />; }))}</g>;
};
/** Foco con carita */
export const Foco: React.FC<{ x: number; y: number; s?: number; r?: number; on?: boolean }> = ({ x, y, s = 1, r = 0, on = true }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{on && <g><circle r={290} fill="#fff27a" opacity={0.4 + 0.1 * Math.sin(f / 3)} filter="url(#lz-bl)" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d="M0,-250 L0,-310" stroke="#fff27a" strokeWidth={22} strokeLinecap="round" transform={`rotate(${i * 36 + f})`} opacity={i > 3 && i < 7 ? 0 : 1} />)}</g>}<path d="M-70,150 Q-80,110 -130,60 A190,190 0 1 1 130,60 Q80,110 70,150 Z" fill={on ? 'url(#lz-foco)' : '#8a94a8'} {...P} strokeWidth={11} /><path d="M-130,-60 Q-116,-140 -46,-164" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" /><rect x={-72} y={150} width={144} height={92} rx={18} fill="#9aa4b8" {...P} strokeWidth={9} /><path d="M-70,180 L70,172 M-70,212 L70,204" stroke={INK} strokeWidth={7} /><Ojitos y={-20} sep={62} r={42} tipo="feliz" piel="#fff27a" /><Boquita y={48} tipo="grande" w={42} /></g>;
};
/** Puño que empuja hacia la izquierda→derecha (guante rojo) */
export const Puno: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; c?: string }> = ({ x, y, s = 1, r = 0, cara = true, c = '#f1b38a' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-620,-90 L-130,-90 L-130,110 L-620,110 Z" fill="#c8283a" {...P} strokeWidth={11} /><rect x={-190} y={-108} width={74} height={236} rx={24} fill="#fff4e0" {...P} strokeWidth={10} /><path d="M-130,-110 Q-30,-160 90,-130 Q160,-120 150,-60 L150,90 Q140,150 60,140 L-120,130 Z" fill={c} {...P} strokeWidth={11} />{[-62, -2, 58].map((q) => <path key={q} d={`M150,${q} L66,${q}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}<path d="M-60,120 Q20,60 70,96 Q90,140 40,156 L-40,156 Z" fill={c} {...P} strokeWidth={9} /><path d="M-90,-90 Q-20,-126 60,-108" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} />{cara && <g><Ojitos x={-20} y={-30} sep={36} r={26} tipo="enojo" piel={c} /><Boquita x={-20} y={30} tipo="grande" w={26} /></g>}</g>
);
/** Célula de la retina: bastón (azul) o cono (verde), con carita; (x,y)=centro. on = encendida */
export const Celulita: React.FC<{ x: number; y: number; s?: number; cono?: boolean; on?: number; ojos?: Ojos; boca?: BocaP; seed?: number }> = ({ x, y, s = 1, cono = false, on = 0, ojos = 'normal', boca = 'sonrisa', seed = 0 }) => {
  const f = useCurrentFrame(), c = cono ? 'url(#lz-con)' : 'url(#lz-bas)', w = Math.sin(f / 7 + seed) * 3 + (on ? Math.sin(f * 1.9 + seed) * 5 * on : 0);
  return <g transform={`translate(${x + w},${y}) scale(${s})`}>{on > 0 && <ellipse cy={-60} rx={120} ry={250} fill="#fff27a" opacity={0.6 * on} filter="url(#lz-bl)" />}<path d="M0,190 Q-14,280 0,420" fill="none" stroke={INK} strokeWidth={30} /><path d="M0,190 Q-14,280 0,420" fill="none" stroke={cono ? '#7ed957' : '#5ab8f0'} strokeWidth={15} />
    {cono ? <path d="M-62,30 L-14,-250 Q0,-276 14,-250 L62,30 Z" fill={c} {...P} strokeWidth={9} /> : <rect x={-42} y={-280} width={84} height={320} rx={38} fill={c} {...P} strokeWidth={9} />}{Array.from({ length: 8 }).map((_, i) => { const yy = -230 + i * 31, h = cono ? 14 + (yy + 250) * 0.155 : 32; return <path key={i} d={`M${-h},${yy} L${h},${yy}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />; })}
    <ellipse cy={104} rx={82} ry={100} fill={c} {...P} strokeWidth={9} /><path d="M-54,70 Q-46,34 -18,22" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><Ojitos y={94} sep={32} r={25} tipo={ojos} piel={cono ? '#7ed957' : '#5ab8f0'} /><Boquita y={144} tipo={boca} w={24} /></g>;
};
/** Fila de células que llena la pantalla, con dos hileras */
export const Retinita: React.FC<{ on?: number; ojos?: Ojos; boca?: BocaP; y?: number }> = ({ on = 0, ojos = 'normal', boca = 'sonrisa', y = 1150 }) => (
  <g>{Array.from({ length: 8 }).map((_, i) => <g key={'a' + i} opacity={0.75}><Celulita x={-10 + i * 158} y={y - 250} s={0.62} cono={i % 3 === 1} on={on * 0.6} ojos={ojos} boca={boca} seed={i + 9} /></g>)}{Array.from({ length: 6 }).map((_, i) => <Celulita key={i} x={65 + i * 190} y={y + 30} s={1.05} cono={i % 3 === 2} on={on} ojos={ojos} boca={boca} seed={i} />)}<rect x={-20} y={y + 420} width={1120} height={900} fill="#c8405e" {...P} strokeWidth={11} />{Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={30 + i * 130} cy={y + 480} rx={56} ry={32} fill="#7a2a3a" {...P} strokeWidth={7} />)}</g>
);
/** Córnea en corte (frente del ojo visto de lado, mira a la izquierda). cono 0 = redonda y pareja, 1 = delgada y picuda */
export const CorneaLado: React.FC<{ x: number; y: number; s?: number; cono?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, cono = 0, ojos = 'feliz', boca = 'sonrisa' }) => {
  const ax = -240 - cono * 170, h2 = 150 * (1 - 0.8 * cono), gr = 74 - cono * 42, d = `M-60,-262 C-170,${-215 + cono * 40} ${ax},${-h2} ${ax},0 C${ax},${h2} -170,${215 - cono * 40} -60,262`;
  return <g transform={`translate(${x},${y}) scale(${s})`}><circle cx={200} cy={0} r={360} fill="url(#mo-esc)" {...P} strokeWidth={11} /><path d={d + ' Z'} fill="#dff6ff" /><rect x={-66} y={-240} width={36} height={170} rx={14} fill="#6b8a40" {...P} strokeWidth={8} /><rect x={-66} y={70} width={36} height={170} rx={14} fill="#6b8a40" {...P} strokeWidth={8} /><ellipse cx={24} rx={70} ry={150} fill="url(#mo-lente)" {...P} strokeWidth={8} />
    {[INK, '#6ec8ff', '#d8f4ff'].map((c, i) => <path key={c} d={d} fill="none" stroke={c} strokeWidth={[gr + 20, gr, gr * 0.35][i]} strokeLinecap="round" strokeLinejoin="round" />)}<Ojitos x={260} y={-30} sep={74} r={48} tipo={ojos} piel="#fff" /><Boquita x={260} y={60} tipo={boca} w={48} /></g>;
};
