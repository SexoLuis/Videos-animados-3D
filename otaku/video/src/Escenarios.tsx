/**
 * Escenarios detallados (vertical 1080x1920) en estilo cómic: paleta fría y desaturada, tinta negra, luces cálidas.
 * Cada escenario define: el dibujo, el suelo donde pisan los personajes, la "pantalla" (superficie del mundo donde
 * aparecen títulos y cifras) y sus fuentes de luz (para la capa de oscuridad).
 */
import React from 'react';
import { TINTA, hash } from './Palito';

/** Hora del día del plano: cambia los cielos (día por defecto). */
export type Hora = 'dia' | 'tarde' | 'noche';
export const HoraCtx = React.createContext<Hora>('dia');

export type Luz = { x: number; y: number; r: number; color?: string; fuerza?: number; parpadeo?: boolean };
export type Rect = { x: number; y: number; w: number; h: number };
export type Escenario = {
  suelo: number; pantalla: Rect; luces: Luz[]; posiciones: number[]; oscuridad: number;
  Fondo: React.FC<{ f: number; acento: string }>; Frente?: React.FC<{ f: number; acento: string }>;
};

const T = { stroke: TINTA, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const PARED = '#4d5968', PARED2 = '#435061', ZOCALO = '#3a5a57', MADERA = '#5b4636', MADERA2 = '#46362a';

/** Pintura descascarada: polígonos irregulares más claros con contorno y sombra desplazada. */
const Desconchones: React.FC<{ x: number; y: number; w: number; h: number; n: number; sem: number; color?: string }> = ({ x, y, w, h, n, sem, color = '#6b7889' }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const cx = x + hash(sem + i * 3) * w, cy = y + hash(sem + i * 7) * h, r = 14 + hash(sem + i * 11) * 34;
    const pts = Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * Math.PI * 2; const rr = r * (0.55 + hash(sem + i * 13 + k) * 0.6); return `${cx + Math.cos(a) * rr * 1.3},${cy + Math.sin(a) * rr}`; }).join(' ');
    return <g key={i}><polygon points={pts} fill="#2a3240" opacity={0.6} transform="translate(4,5)" /><polygon points={pts} fill={color} stroke={TINTA} strokeWidth={2.5} /></g>;
  })}</g>
);
const Humedad: React.FC<{ x: number; y: number; w: number; h: number; n: number; sem: number }> = ({ x, y, w, h, n, sem }) => (
  <g opacity={0.35}>{Array.from({ length: n }, (_, i) => { const cx = x + hash(sem + i) * w; const L = h * (0.3 + hash(sem + i * 5) * 0.7); return <path key={i} d={`M${cx},${y} q${(hash(i + sem) - 0.5) * 20},${L / 2} 0,${L}`} stroke="#25304a" strokeWidth={6 + hash(i * 9 + sem) * 14} strokeLinecap="round" fill="none" />; })}</g>
);
/** Suelo de tablones en perspectiva hacia un punto de fuga. */
const Tablones: React.FC<{ y0: number; vx: number; vy: number; color?: string; color2?: string }> = ({ y0, vx, vy, color = MADERA, color2 = MADERA2 }) => (
  <g>
    <rect x={0} y={y0} width={1080} height={1920 - y0} fill={color} />
    {Array.from({ length: 15 }, (_, i) => { const xb = -900 + i * 205; const t = (y0 - vy) / (1920 - vy); const xt = vx + (xb - vx) * t; return <path key={i} d={`M${xt},${y0} L${xb},1920`} {...T} strokeWidth={3} opacity={0.7} />; })}
    {Array.from({ length: 7 }, (_, i) => { const y = y0 + Math.pow(i / 7, 1.6) * (1920 - y0); return <path key={'h' + i} d={`M0,${y} H1080`} stroke={color2} strokeWidth={3 + i} opacity={0.6} />; })}
    {Array.from({ length: 30 }, (_, i) => <path key={'v' + i} d={`M${hash(i * 3) * 1080},${y0 + hash(i * 5) * (1920 - y0)} q20,3 40,0`} stroke={color2} strokeWidth={2} opacity={0.8} />)}
    <rect x={0} y={y0 - 14} width={1080} height={16} fill="#2a2420" />
    <path d={`M0,${y0 - 14} H1080 M0,${y0 + 2} H1080`} {...T} strokeWidth={4} />
  </g>
);
const CIELOS: Record<Hora, [string, string]> = { dia: ['#5aa8e6', '#bfe3fb'], tarde: ['#6a5a9a', '#f4b27a'], noche: ['#0d1a3a', '#2a4a7a'] };
const CieloNoche: React.FC<{ x: number; y: number; w: number; h: number; f: number; sem: number; luna?: boolean }> = ({ x, y, w, h, f, sem, luna = true }) => {
  const hora = React.useContext(HoraCtx);
  const id = `cielo${sem}`;
  const [c0, c1] = CIELOS[hora];
  const noche = hora === 'noche';
  return <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient>
      <clipPath id={id + 'c'}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id}c)`}>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {noche && Array.from({ length: 18 }, (_, i) => <circle key={i} cx={x + hash(sem + i) * w} cy={y + hash(sem + i * 2) * h * 0.5} r={1.5 + hash(i) * 1.5} fill="#dfe8ff" opacity={0.4 + 0.4 * Math.sin(f / 9 + i)} />)}
      {noche && luna && <g><circle cx={x + w * 0.75} cy={y + h * 0.22} r={34} fill="#f3efd8" /><circle cx={x + w * 0.75} cy={y + h * 0.22} r={60} fill="#f3efd8" opacity={0.12} /></g>}
      {!noche && <g><circle cx={x + w * 0.78} cy={y + h * 0.2} r={hora === 'dia' ? 40 : 52} fill={hora === 'dia' ? '#fff6d8' : '#ffd08a'} /><circle cx={x + w * 0.78} cy={y + h * 0.2} r={90} fill="#fff6d8" opacity={0.25} /></g>}
      {!noche && Array.from({ length: 4 }, (_, i) => { const cx = x + ((hash(sem + i) * w + f * (0.4 + i * 0.15)) % (w + 200)) - 100, cy = y + h * (0.1 + hash(sem + i * 3) * 0.35);
        return <g key={'n' + i} opacity={0.95}><ellipse cx={cx} cy={cy} rx={70} ry={24} fill="#ffffff" stroke={TINTA} strokeWidth={2.5} /><ellipse cx={cx - 30} cy={cy - 14} rx={36} ry={24} fill="#ffffff" /><ellipse cx={cx + 24} cy={cy - 18} rx={30} ry={22} fill="#ffffff" /></g>; })}
      {Array.from({ length: 9 }, (_, i) => { const bw = w / 7; const bh = h * (0.25 + hash(sem + i * 4) * 0.45); const bx = x + (i - 1) * bw * 0.85; return <g key={'b' + i}>
        <rect x={bx} y={y + h - bh} width={bw * 0.9} height={bh} fill={noche ? '#141c30' : (i % 2 ? '#8a97ad' : '#a3aec2')} stroke={TINTA} strokeWidth={2} />
        {Array.from({ length: 10 }, (_, k) => hash(sem + i * 31 + k) > 0.55 ? <rect key={k} x={bx + 8 + (k % 3) * bw * 0.27} y={y + h - bh + 12 + Math.floor(k / 3) * 26} width={bw * 0.14} height={12} fill={noche ? '#ffd690' : '#dcecff'} opacity={0.75} /> : null)}
      </g>; })}
    </g>
  </g>;
};
const Ventana: React.FC<{ x: number; y: number; w: number; h: number; f: number; sem: number; cortina?: boolean }> = ({ x, y, w, h, f, sem, cortina = true }) => (
  <g>
    <rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} fill={MADERA2} {...T} />
    <CieloNoche x={x} y={y} w={w} h={h} f={f} sem={sem} />
    <path d={`M${x + w / 2},${y} V${y + h} M${x},${y + h / 2} H${x + w}`} stroke={MADERA2} strokeWidth={14} />
    <rect x={x} y={y} width={w} height={h} fill="none" {...T} />
    <rect x={x - 28} y={y + h + 14} width={w + 56} height={20} fill={MADERA} {...T} strokeWidth={4} />
    {cortina && <g><path d={`M${x - 40},${y - 40} q30,${h / 2} 10,${h + 60} h70 q-30,${-h / 2} -10,${-h - 60}z`} fill="#3d3550" {...T} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${x - 20 + i * 18},${y - 30} q12,${h / 2} 4,${h + 40}`} stroke={TINTA} strokeWidth={2} opacity={0.6} fill="none" />)}</g>}
  </g>
);
const Poster: React.FC<{ x: number; y: number; w: number; h: number; tipo: number; color: string; rot?: number }> = ({ x, y, w, h, tipo, color, rot = 0 }) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x + 5} y={y + 6} width={w} height={h} fill="#1c2230" opacity={0.6} />
    <rect x={x} y={y} width={w} height={h} fill="#d8d2c2" {...T} strokeWidth={4} />
    <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill={color} opacity={0.55} />
    {tipo === 0 && <g><circle cx={x + w / 2} cy={y + h * 0.45} r={w * 0.28} fill="#f1ece0" {...T} strokeWidth={3} />
      <path d={`M${x + w * 0.2},${y + h * 0.4} q${w * 0.3},${-h * 0.35} ${w * 0.6},0 l-10,${h * 0.3} M${x + w * 0.2},${y + h * 0.4} l-6,${h * 0.35}`} fill="#3a2a4a" {...T} strokeWidth={3} />
      <ellipse cx={x + w * 0.42} cy={y + h * 0.5} rx={7} ry={11} fill={TINTA} /><ellipse cx={x + w * 0.58} cy={y + h * 0.5} rx={7} ry={11} fill={TINTA} /></g>}
    {tipo === 1 && <g><path d={`M${x + w * 0.5},${y + h * 0.15} l${w * 0.18},${h * 0.15} l0,${h * 0.25} l${w * 0.15},${h * 0.35} h-${w * 0.18} l-${w * 0.15},-${h * 0.2} l-${w * 0.15},${h * 0.2} h-${w * 0.18} l${w * 0.15},-${h * 0.35} l0,-${h * 0.25}z`} fill="#5d6a80" {...T} strokeWidth={3} />
      <rect x={x + w * 0.44} y={y + h * 0.25} width={w * 0.12} height={8} fill="#ffd690" /></g>}
    {tipo === 2 && <g>{[0, 1, 2].map((i) => <path key={i} d={`M${x + 16},${y + 30 + i * (h / 3.4)} h${w - 32}`} stroke={TINTA} strokeWidth={6} />)}<circle cx={x + w / 2} cy={y + h * 0.7} r={w * 0.16} fill="#f1ece0" {...T} strokeWidth={3} /></g>}
    <rect x={x - 6} y={y - 8} width={26} height={14} fill="#e8e0c4" opacity={0.8} transform={`rotate(-20 ${x} ${y})`} />
    <rect x={x + w - 18} y={y - 8} width={26} height={14} fill="#e8e0c4" opacity={0.8} transform={`rotate(20 ${x + w} ${y})`} />
  </g>
);
const Figurita: React.FC<{ x: number; y: number; s: number; color: string; tipo: number }> = ({ x, y, s, color, tipo }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={24} ry={7} fill="#2a2f3a" {...T} strokeWidth={3} />
    <path d="M0,-6 V-62 M0,-50 L-18,-28 M0,-50 L18,-70 M0,-6 L-10,0 M0,-6 L10,0" stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
    <circle cx={0} cy={-80} r={17} fill="#e9ecf1" stroke={TINTA} strokeWidth={4} />
    {tipo === 0 && <path d="M-17,-86 q17,-22 34,0 l4,20 M-17,-86 l-6,24" fill={color} stroke={TINTA} strokeWidth={3} />}
    {tipo === 1 && <path d="M18,-70 L40,-108" stroke={color} strokeWidth={6} strokeLinecap="round" />}
    {tipo === 2 && <path d="M-14,-94 l-8,-16 l14,8 M14,-94 l8,-16 l-14,8" fill={color} stroke={TINTA} strokeWidth={3} />}
  </g>
);
const PilaManga: React.FC<{ x: number; y: number; n: number; sem: number }> = ({ x, y, n, sem }) => (
  <g>{Array.from({ length: n }, (_, i) => { const w = 96 + hash(sem + i) * 20; const dx = (hash(sem + i * 3) - 0.5) * 16; return <g key={i}>
    <rect x={x - w / 2 + dx} y={y - (i + 1) * 20} width={w} height={20} fill={['#c8c2b0', '#9c5b5b', '#5b7a9c', '#d6cfb8', '#6e8f6a'][(sem + i) % 5]} {...T} strokeWidth={3} />
    <path d={`M${x - w / 2 + dx + 8},${y - (i + 1) * 20 + 10} h${w * 0.4}`} stroke={TINTA} strokeWidth={2} opacity={0.6} />
  </g>; })}</g>
);
const Monitor: React.FC<{ r: Rect }> = ({ r }) => (
  <g>
    <rect x={r.x - 22} y={r.y - 22} width={r.w + 44} height={r.h + 44} rx={12} fill="#1b1f27" {...T} />
    <path d={`M${r.x + r.w / 2 - 30},${r.y + r.h + 22} l-12,60 h84 l-12,-60z`} fill="#1b1f27" {...T} strokeWidth={4} />
    <rect x={r.x + r.w / 2 - 80} y={r.y + r.h + 80} width={160} height={14} rx={5} fill="#1b1f27" {...T} strokeWidth={4} />
  </g>
);
const Lampara: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    <path d={`M${x},${y} l-30,-120 l-60,-40`} stroke={TINTA} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d={`M${x - 120},${y - 190} l70,-20 l20,60 z`} fill="#6b6152" {...T} strokeWidth={4} />
    <ellipse cx={x - 74} cy={y - 168} rx={12} ry={8} fill="#fff1c4" />
    <ellipse cx={x} cy={y + 4} rx={44} ry={12} fill="#2a2a2a" {...T} strokeWidth={4} />
  </g>
);
const Taza: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    <path d={`M${x - 22},${y - 50} h44 v42 q0,10 -10,10 h-24 q-10,0 -10,-10z`} fill="#c9c3b5" {...T} strokeWidth={4} />
    <path d={`M${x + 22},${y - 40} q20,0 18,16 q-2,12 -18,10`} fill="none" {...T} strokeWidth={4} />
    {[0, 1].map((i) => <path key={i} d={`M${x - 8 + i * 14},${y - 60} q-10,-20 0,-40 q10,-20 0,-40`} stroke="#dfe6f0" strokeWidth={4} fill="none" opacity={0.25 + 0.2 * Math.sin(f / 7 + i)} />)}
  </g>
);

// ===================================================================== CUARTO OTAKU
const cuarto: Escenario = {
  suelo: 1640, oscuridad: 0.5, posiciones: [330, 760],
  pantalla: { x: 600, y: 890, w: 400, h: 250 },
  luces: [{ x: 800, y: 1020, r: 620, color: '#bfe0ff', fuerza: 0.9, parpadeo: true }, { x: 945, y: 1110, r: 360, color: '#ffd690', fuerza: 0.8 }, { x: 280, y: 560, r: 420, color: '#9fc0ff', fuerza: 0.5 }],
  Fondo: ({ f, acento }) => (
    <g>
      <rect width={1080} height={1300} fill={PARED} />
      <rect y={0} width={1080} height={170} fill={PARED2} />
      <path d="M0,170 H1080" {...T} strokeWidth={6} />
      <Desconchones x={0} y={180} w={1080} h={700} n={14} sem={3} />
      <Humedad x={0} y={170} w={1080} h={500} n={10} sem={5} />
      <rect y={1040} width={1080} height={260} fill={ZOCALO} />
      <path d="M0,1040 H1080" {...T} strokeWidth={7} />
      <Ventana x={90} y={300} w={380} h={430} f={f} sem={21} />
      <Poster x={540} y={260} w={210} h={290} tipo={0} color={acento} rot={-3} />
      <Poster x={790} y={240} w={230} h={300} tipo={1} color="#5d7a9c" rot={2} />
      <Poster x={560} y={600} w={150} h={180} tipo={2} color="#9c5b6e" rot={4} />
      <rect x={740} y={700} width={320} height={18} fill={MADERA} {...T} strokeWidth={4} />
      <Figurita x={790} y={700} s={0.9} color={acento} tipo={0} />
      <Figurita x={870} y={700} s={0.8} color="#ffd690" tipo={1} />
      <Figurita x={950} y={700} s={0.95} color="#7fd0ff" tipo={2} />
      <Figurita x={1020} y={700} s={0.7} color={acento} tipo={1} />
      {/* cama */}
      <path d="M-20,1200 h380 v260 h-380z" fill="#3a4266" {...T} />
      <path d="M-20,1200 q200,-40 380,0 v60 q-190,30 -380,0z" fill="#56608a" {...T} strokeWidth={4} />
      <path d="M20,1150 q60,-50 150,-10 q30,40 -20,60 q-80,10 -130,-50z" fill="#d8d4c8" {...T} strokeWidth={4} />
      <g transform="translate(250,1150)"><circle r={42} fill="#c49a6c" {...T} strokeWidth={4} /><circle cx={-30} cy={-34} r={16} fill="#c49a6c" {...T} strokeWidth={4} /><circle cx={30} cy={-34} r={16} fill="#c49a6c" {...T} strokeWidth={4} /><circle cx={-12} cy={-4} r={4} fill={TINTA} /><circle cx={12} cy={-4} r={4} fill={TINTA} /></g>
      {/* escritorio */}
      <rect x={540} y={1210} width={560} height={30} fill={MADERA} {...T} />
      <path d="M570,1240 V1520 M1060,1240 V1520" stroke={TINTA} strokeWidth={14} />
      <rect x={590} y={1250} width={170} height={150} fill={MADERA2} {...T} strokeWidth={4} />
      <circle cx={675} cy={1325} r={7} fill="#c9a64a" />
      <Monitor r={cuarto_pantalla} />
      <rect x={640} y={1180} width={260} height={26} rx={6} fill="#2a2f3a" {...T} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={652 + i * 20} y={1186} width={14} height={7} fill="#4a5060" />)}
      <Taza x={960} y={1208} f={f} />
      <Lampara x={1040} y={1206} f={f} />
      <path d="M760,1240 q40,200 -60,330 q-60,80 40,140" stroke={TINTA} strokeWidth={5} fill="none" />
    </g>
  ),
  Frente: ({ f }) => (
    <g>
      <PilaManga x={120} y={1760} n={6} sem={2} />
      <PilaManga x={960} y={1800} n={4} sem={7} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={200 + hash(i * 5) * 700} y={1700 + hash(i * 7) * 180} width={70} height={50} fill="#d8d4c8" opacity={0.75} transform={`rotate(${hash(i) * 60 - 30} ${200 + hash(i * 5) * 700} ${1700 + hash(i * 7) * 180})`} {...T} strokeWidth={2} />)}
    </g>
  ),
};
const cuarto_pantalla = cuarto.pantalla;
const cuartoFondo = cuarto.Fondo;
cuarto.Fondo = (p) => <g><Tablones y0={1300} vx={540} vy={900} />{cuartoFondo(p)}</g>;

// ===================================================================== CALLE (Akihabara de noche)
const NEON = ['#ff5e8a', '#5ee0ff', '#ffd25e', '#9dff7a', '#c48bff'];
const calle: Escenario = {
  suelo: 1660, oscuridad: 0.45, posiciones: [420, 720],
  pantalla: { x: 300, y: 420, w: 480, h: 300 },
  luces: [{ x: 540, y: 570, r: 560, color: '#bfe0ff', fuerza: 0.8, parpadeo: true }, { x: 940, y: 1250, r: 420, color: '#d8f0ff', fuerza: 0.8 }, { x: 160, y: 900, r: 380, color: '#ff8fb0', fuerza: 0.6 }, { x: 540, y: 1500, r: 600, color: '#ffd690', fuerza: 0.5 }],
  Fondo: ({ f, acento }) => {
    const noche = React.useContext(HoraCtx) === 'noche';
    const vx = 540, vy = 980;
    const fach = (lado: number) => Array.from({ length: 4 }, (_, i) => {
      const x0 = lado < 0 ? 0 : 1080; const d = i / 4, d2 = (i + 1) / 4;
      const X = (t: number) => x0 + (vx - x0) * (0.12 + t * 0.62);
      const top = (t: number) => 120 + (vy - 120) * (0.1 + t * 0.55) - hash(i * 3 + lado) * 140;
      const bot = (t: number) => 1500 + (vy - 1500) * (0.12 + t * 0.62);
      const xa = X(d), xb = X(d2);
      return <g key={lado + '-' + i}>
        <polygon points={`${xa},${top(d)} ${xb},${top(d2)} ${xb},${bot(d2)} ${xa},${bot(d)}`} fill={noche ? (i % 2 ? '#2e3648' : '#363f54') : (i % 2 ? '#6a7690' : '#7a86a0')} {...T} strokeWidth={4} />
        {Array.from({ length: 5 }, (_, k) => { const yy = top(d) + 60 + k * ((bot(d) - top(d)) / 6); return hash(i * 17 + k + lado) > 0.4 ? <path key={k} d={`M${xa + (xb - xa) * 0.2},${yy} L${xa + (xb - xa) * 0.8},${yy + (top(d2) - top(d)) * 0.6}`} stroke="#ffd690" strokeWidth={16 * (1 - d * 0.6)} opacity={0.5} /> : null; })}
        <g transform={`translate(${xa + (xb - xa) * 0.5},${top(d) + 120})`}>
          <rect x={-26 * (1 - d * 0.5)} y={0} width={52 * (1 - d * 0.5)} height={330 * (1 - d * 0.5)} fill="#141822" stroke={NEON[(i + (lado > 0 ? 2 : 0)) % 5]} strokeWidth={6} opacity={0.4 + 0.6 * (Math.sin(f / (5 + i) + i) > -0.7 ? 1 : 0.3)} />
          {['ア', 'ニ', 'メ'].map((c, k) => <text key={k} x={0} y={(70 + k * 95) * (1 - d * 0.5)} textAnchor="middle" fontSize={64 * (1 - d * 0.5)} fontWeight={700} fill={NEON[(i + k + (lado > 0 ? 2 : 0)) % 5]} fontFamily="sans-serif">{i % 2 ? ['マ', 'ン', 'ガ'][k] : c}</text>)}
        </g>
      </g>;
    });
    return <g>
      <rect width={1080} height={1920} fill={noche ? '#0e1424' : '#7d8aa3'} />
      <CieloNoche x={0} y={0} w={1080} h={1000} f={f} sem={44} luna={false} />
      {fach(-1)}{fach(1)}
      {/* edificio del fondo con pantalla gigante */}
      <rect x={250} y={330} width={580} height={720} fill={noche ? "#2a3144" : "#5a6680"} {...T} />
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={280 + i * 140} y={790} width={100} height={60} fill="#ffd690" opacity={hash(i + 9) > 0.4 ? 0.55 : 0.15} {...T} strokeWidth={3} />)}
      <rect x={calle.pantalla.x - 16} y={calle.pantalla.y - 16} width={calle.pantalla.w + 32} height={calle.pantalla.h + 32} fill="#11141c" {...T} />
      {/* cables */}
      {[0, 1, 2].map((i) => <path key={i} d={`M-20,${260 + i * 40} Q540,${420 + i * 50} 1100,${240 + i * 45}`} stroke={TINTA} strokeWidth={4} fill="none" />)}
      {/* calle mojada */}
      <polygon points={`0,1500 1080,1500 1080,1920 0,1920`} fill={noche ? "#1c2230" : "#6a7080"} />
      <polygon points={`${vx - 140},1040 ${vx + 140},1040 1080,1700 1080,1920 0,1920 0,1700`} fill={noche ? "#252c3c" : "#7a8090"} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${120 + i * 110},1560 v${120 + hash(i) * 200}`} stroke={NEON[i % 5]} strokeWidth={10 + hash(i * 3) * 18} opacity={0.18} strokeLinecap="round" />)}
      {Array.from({ length: 6 }, (_, i) => <path key={'c' + i} d={`M${130 + i * 150},1820 l60,0 l-20,90 l-60,0z`} fill="#c9ccd4" opacity={0.6} />)}
      <path d={`M0,1500 L${vx - 140},1040 M1080,1500 L${vx + 140},1040`} {...T} strokeWidth={6} />
      {/* gente lejana */}
      {Array.from({ length: 8 }, (_, i) => { const x = 330 + hash(i * 7) * 420, y = 1080 + hash(i * 3) * 60, s = 0.25 + hash(i) * 0.1; return <g key={'g' + i} transform={`translate(${x},${y}) scale(${s})`}><circle cy={-300} r={70} fill="#c9ced8" opacity={0.6} /><path d="M0,-230 V0" stroke={TINTA} strokeWidth={22} /></g>; })}
      {/* farola */}
      <path d="M120,1560 V880 q0,-40 60,-40 h60" stroke={TINTA} strokeWidth={16} fill="none" />
      <path d="M210,830 h80 l-14,30 h-52z" fill="#3a3a3a" {...T} strokeWidth={4} />
      <ellipse cx={250} cy={866} rx={22} ry={8} fill="#fff1c4" />
    </g>;
  },
  Frente: ({ f, acento }) => (
    <g>
      {/* máquina expendedora */}
      <rect x={830} y={1000} width={250} height={640} fill="#b8c2d4" {...T} />
      <rect x={855} y={1030} width={200} height={360} fill="#e8f4ff" {...T} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={868 + (i % 4) * 47} y={1050 + Math.floor(i / 4) * 110} width={30} height={78} rx={8} fill={NEON[i % 5]} {...T} strokeWidth={3} />)}
      <rect x={870} y={1430} width={170} height={60} fill="#2a2f3a" {...T} strokeWidth={4} />
      <rect x={880} y={1540} width={150} height={50} fill="#1b1f27" {...T} strokeWidth={4} />
    </g>
  ),
};

// ===================================================================== CINE
const cine: Escenario = {
  suelo: 1640, oscuridad: 0.62, posiciones: [540, 300],
  pantalla: { x: 90, y: 300, w: 900, h: 500 },
  luces: [{ x: 540, y: 560, r: 760, color: '#cfe2ff', fuerza: 1, parpadeo: true }, { x: 540, y: 1500, r: 420, color: '#ffd690', fuerza: 0.5 }, { x: 980, y: 1000, r: 160, color: '#7dffb0', fuerza: 0.5 }],
  Fondo: ({ f }) => (
    <g>
      <rect width={1080} height={1920} fill="#1d2230" />
      <rect y={0} width={1080} height={1000} fill="#2a2030" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 95},0 q20,500 0,1000`} stroke="#1b1320" strokeWidth={30} opacity={0.6} fill="none" />)}
      <rect x={60} y={270} width={960} height={560} fill="#0c0e14" {...T} strokeWidth={7} />
      {/* telón */}
      <path d="M0,180 q60,350 20,860 h-40z M1080,180 q-60,350 -20,860 h40z" fill="#5a1e2a" {...T} />
      <path d="M0,170 H1080 V230 q-540,60 -1080,0z" fill="#6e2432" {...T} />
      {Array.from({ length: 10 }, (_, i) => <path key={'t' + i} d={`M${i * 110 + 20},180 q20,30 0,60`} stroke={TINTA} strokeWidth={3} fill="none" opacity={0.7} />)}
      <rect x={950} y={940} width={80} height={36} fill="#1f5a3a" {...T} strokeWidth={3} /><path d="M965,958 h50" stroke="#9dffbf" strokeWidth={8} />
      {/* haz del proyector */}
      <polygon points="540,1930 120,300 960,300" fill="#cfe2ff" opacity={0.05} />
      {/* filas de butacas */}
      {[1080, 1220, 1390, 1590].map((y, r) => { const s = 0.55 + r * 0.22; const n = Math.round(9 - r * 1.5); return <g key={r}>
        {Array.from({ length: n }, (_, i) => { const x = (1080 / n) * (i + 0.5); return <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
          <path d="M-60,0 v-120 q0,-30 30,-30 h60 q30,0 30,30 v120z" fill="#4a1c26" {...T} strokeWidth={6} />
          <path d="M-46,-110 q46,-20 92,0" stroke="#6e2a38" strokeWidth={8} fill="none" />
          {hash(r * 10 + i) > 0.55 && <circle cx={0} cy={-170} r={52} fill="#2a2e3a" stroke={TINTA} strokeWidth={5} />}
        </g>; })}
      </g>; })}
      {Array.from({ length: 7 }, (_, i) => <circle key={'a' + i} cx={70} cy={1150 + i * 110} r={6} fill="#ffd690" opacity={0.8} />)}
    </g>
  ),
};

// ===================================================================== TIENDA DE MANGA
const tienda: Escenario = {
  suelo: 1660, oscuridad: 0.35, posiciones: [420, 700],
  pantalla: { x: 360, y: 560, w: 360, h: 300 },
  luces: [{ x: 540, y: 350, r: 700, color: '#e6f2ff', fuerza: 0.8, parpadeo: true }, { x: 540, y: 1300, r: 600, color: '#ffe6b0', fuerza: 0.6 }],
  Fondo: ({ f, acento }) => {
    const vx = 540, vy = 820;
    const estante = (lado: number) => {
      const x0 = lado < 0 ? 0 : 1080, xi = lado < 0 ? 330 : 750;
      return <g>
        <polygon points={`${x0},150 ${xi},560 ${xi},1000 ${x0},1640`} fill="#3a3a44" {...T} />
        {Array.from({ length: 6 }, (_, k) => {
          const t0 = k / 6, t1 = (k + 1) / 6;
          const y0a = 150 + (1640 - 150) * t0, y0b = 560 + (1000 - 560) * t0;
          const y1a = 150 + (1640 - 150) * t1, y1b = 560 + (1000 - 560) * t1;
          return <g key={k}>
            {Array.from({ length: 16 }, (_, i) => { const u0 = i / 16, u1 = (i + 0.85) / 16; const X = (u: number) => x0 + (xi - x0) * u; const Ya = (u: number, a: number, b: number) => a + (b - a) * u;
              return <polygon key={i} points={`${X(u0)},${Ya(u0, y0a, y0b) + 8} ${X(u1)},${Ya(u1, y0a, y0b) + 8} ${X(u1)},${Ya(u1, y1a, y1b) - 6} ${X(u0)},${Ya(u0, y1a, y1b) - 6}`}
                fill={['#c8c2b0', '#9c5b5b', '#5b7a9c', '#d6cfb8', '#6e8f6a', '#c49a6c', '#7a6a9c'][Math.floor(hash(k * 40 + i + lado) * 7)]} stroke={TINTA} strokeWidth={1.5} />; })}
            <path d={`M${x0},${y1a} L${xi},${y1b}`} {...T} strokeWidth={6} />
          </g>;
        })}
      </g>;
    };
    return <g>
      <rect width={1080} height={1920} fill="#5a6272" />
      <polygon points={`0,0 1080,0 750,560 330,560`} fill="#6a7282" />
      {Array.from({ length: 4 }, (_, i) => { const t = i / 4; const y = 60 + t * 430; const w = 360 * (1 - t * 0.8); return <g key={i}><rect x={540 - w / 2} y={y} width={w} height={22 * (1 - t * 0.7)} rx={8} fill="#f4f8ff" {...T} strokeWidth={3} /></g>; })}
      <rect x={330} y={560} width={420} height={440} fill="#4d5968" {...T} />
      <rect x={tienda.pantalla.x - 14} y={tienda.pantalla.y - 14} width={tienda.pantalla.w + 28} height={tienda.pantalla.h + 28} fill="#d8d2c2" {...T} />
      {estante(-1)}{estante(1)}
      <polygon points={`330,1000 750,1000 1080,1640 1080,1920 0,1920 0,1640`} fill="#8a8f96" />
      {Array.from({ length: 9 }, (_, i) => { const xb = -360 + i * 225; const xt = 330 + (i / 8) * 420; return <path key={i} d={`M${xt},1000 L${xb},1920`} stroke="#6a6f76" strokeWidth={3} />; })}
      {Array.from({ length: 6 }, (_, i) => { const y = 1000 + Math.pow((i + 1) / 6, 1.7) * 920; return <path key={'h' + i} d={`M0,${y} H1080`} stroke="#6a6f76" strokeWidth={3} />; })}
      {[-1, 1].map((l) => <g key={l} transform={`translate(${540 + l * 220},${180}) rotate(${l * 4})`}><path d="M0,-80 V0" stroke={TINTA} strokeWidth={3} /><rect x={-70} y={0} width={140} height={190} fill={l < 0 ? acento : '#ffd25e'} opacity={0.85} {...T} strokeWidth={4} /><circle cx={0} cy={80} r={36} fill="#f1ece0" {...T} strokeWidth={3} /></g>)}
    </g>;
  },
  Frente: ({ f }) => <g><PilaManga x={140} y={1860} n={7} sem={11} /><PilaManga x={250} y={1880} n={4} sem={13} /></g>,
};

// ===================================================================== ESTUDIO DE ANIMACIÓN
const estudio: Escenario = {
  suelo: 1660, oscuridad: 0.48, posiciones: [380, 760],
  pantalla: { x: 110, y: 320, w: 520, h: 330 },
  luces: [{ x: 370, y: 490, r: 520, color: '#e6f2ff', fuerza: 0.8, parpadeo: true }, { x: 830, y: 1180, r: 420, color: '#fff3c8', fuerza: 0.9 }, { x: 260, y: 1220, r: 380, color: '#fff3c8', fuerza: 0.7 }],
  Fondo: ({ f, acento }) => (
    <g>
      <rect width={1080} height={1300} fill={PARED} />
      <Desconchones x={0} y={120} w={1080} h={800} n={9} sem={31} />
      <rect y={1060} width={1080} height={240} fill={ZOCALO} /><path d="M0,1060 H1080" {...T} strokeWidth={7} />
      <rect x={estudio.pantalla.x - 20} y={estudio.pantalla.y - 20} width={estudio.pantalla.w + 40} height={estudio.pantalla.h + 40} fill="#cfd3da" {...T} />
      {/* corcho con guiones gráficos */}
      <rect x={680} y={250} width={360} height={520} fill="#9c7a52" {...T} />
      {Array.from({ length: 9 }, (_, i) => { const x = 700 + (i % 3) * 112, y = 275 + Math.floor(i / 3) * 165; return <g key={i} transform={`rotate(${(hash(i) - 0.5) * 8} ${x + 48} ${y + 70})`}>
        <rect x={x} y={y} width={96} height={140} fill="#ece6d6" {...T} strokeWidth={3} />
        {[0, 1, 2].map((k) => <rect key={k} x={x + 8} y={y + 8 + k * 44} width={80} height={36} fill="none" stroke={TINTA} strokeWidth={2} />)}
        <circle cx={x + 30 + hash(i * 3) * 30} cy={y + 26} r={8} fill="none" stroke={TINTA} strokeWidth={2} /><path d={`M${x + 20},${y + 74} l40,-10`} stroke={TINTA} strokeWidth={2} />
        <circle cx={x + 48} cy={y + 4} r={6} fill={i % 2 ? acento : '#d24a4a'} {...T} strokeWidth={2} />
      </g>; })}
      {/* reloj */}
      <circle cx={880} cy={150} r={56} fill="#e9ecf1" {...T} /><path d={`M880,150 l0,-36 M880,150 l${Math.cos(f / 40) * 26},${Math.sin(f / 40) * 26}`} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
      {/* escritorios con mesas de luz */}
      {[{ x: 40, w: 460 }, { x: 580, w: 470 }].map((d, i) => <g key={i}>
        <rect x={d.x} y={1230} width={d.w} height={28} fill={MADERA} {...T} />
        <path d={`M${d.x + 30},1258 V1560 M${d.x + d.w - 30},1258 V1560`} stroke={TINTA} strokeWidth={13} />
        <polygon points={`${d.x + 60},1226 ${d.x + d.w - 80},1226 ${d.x + d.w - 120},1080 ${d.x + 100},1080`} fill="#fff8de" {...T} strokeWidth={4} />
        <rect x={d.x + 150} y={1100} width={d.w - 300} height={100} fill="#ece6d6" transform={`rotate(-3 ${d.x + d.w / 2} 1150)`} {...T} strokeWidth={2} />
        <path d={`M${d.x + 190},1160 q40,-50 80,0 q30,30 60,-10`} stroke={TINTA} strokeWidth={3} fill="none" />
        <Taza x={d.x + d.w - 40} y={1228} f={f + i * 20} />
        <PilaManga x={d.x + 60} y={1228} n={3 + i * 2} sem={40 + i} />
      </g>)}
    </g>
  ),
  Frente: ({ f }) => <g>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={hash(i * 5 + 1) * 1000} y={1720 + hash(i * 7 + 2) * 170} width={80} height={56} fill="#ece6d6" opacity={0.85} transform={`rotate(${hash(i) * 70 - 35} ${hash(i * 5 + 1) * 1000} ${1720 + hash(i * 7 + 2) * 170})`} {...T} strokeWidth={2} />)}</g>,
};
const estudioFondo = estudio.Fondo;
estudio.Fondo = (p) => <g><Tablones y0={1300} vx={540} vy={900} color="#4e4a46" color2="#3c3936" />{estudioFondo(p)}</g>;

// ===================================================================== EVENTO / CONVENCIÓN
const evento: Escenario = {
  suelo: 1680, oscuridad: 0.5, posiciones: [540, 260],
  pantalla: { x: 130, y: 330, w: 820, h: 460 },
  luces: [{ x: 540, y: 560, r: 760, color: '#d8e8ff', fuerza: 1, parpadeo: true }, { x: 200, y: 1150, r: 420, color: '#ff8fb0', fuerza: 0.6 }, { x: 880, y: 1150, r: 420, color: '#8fe0ff', fuerza: 0.6 }, { x: 540, y: 1500, r: 520, color: '#ffd690', fuerza: 0.6 }],
  Fondo: ({ f, acento }) => (
    <g>
      <rect width={1080} height={1920} fill="#121626" />
      {/* estructura de truss */}
      <path d="M60,230 H1020 M60,260 H1020" {...T} strokeWidth={6} />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${60 + i * 40},230 l20,30 l20,-30`} stroke={TINTA} strokeWidth={3} fill="none" />)}
      <path d="M70,230 V1120 M1010,230 V1120" stroke="#2a2f3a" strokeWidth={26} />
      <rect x={110} y={310} width={860} height={500} fill="#0b0d14" {...T} strokeWidth={7} />
      {/* haces de luz */}
      {[0, 1, 2, 3].map((i) => { const a = Math.sin(f / 30 + i * 1.7) * 0.35; const x0 = 140 + i * 270; return <polygon key={i} points={`${x0},260 ${x0 + Math.sin(a) * 900 - 130},1500 ${x0 + Math.sin(a) * 900 + 130},1500`} fill={i % 2 ? acento : '#cfe2ff'} opacity={0.07} />; })}
      {Array.from({ length: 6 }, (_, i) => <g key={'f' + i}><path d={`M${120 + i * 168},232 l-14,40 h28z`} fill="#2a2f3a" {...T} strokeWidth={3} /><circle cx={120 + i * 168} cy={276} r={8} fill={i % 2 ? acento : '#fff1c4'} /></g>)}
      {/* escenario */}
      <polygon points="0,1120 1080,1120 1080,1220 0,1220" fill="#2a2f3a" {...T} />
      <rect x={20} y={900} width={150} height={220} fill="#1b1f27" {...T} /><circle cx={95} cy={960} r={40} fill="#2a2f3a" {...T} strokeWidth={4} /><circle cx={95} cy={1060} r={28} fill="#2a2f3a" {...T} strokeWidth={4} />
      <rect x={910} y={900} width={150} height={220} fill="#1b1f27" {...T} /><circle cx={985} cy={960} r={40} fill="#2a2f3a" {...T} strokeWidth={4} /><circle cx={985} cy={1060} r={28} fill="#2a2f3a" {...T} strokeWidth={4} />
      <rect x={0} y={1220} width={1080} height={700} fill="#1a1e2a" />
      {/* público */}
      {Array.from({ length: 22 }, (_, i) => { const fila = i % 2; const x = (i * 53) % 1080 + fila * 25; const y = 1330 + fila * 90; const s = 0.42 + fila * 0.08; const lado = x < 540 ? -1 : 1;
        return <g key={'p' + i} transform={`translate(${x},${y}) scale(${s})`}>
          <path d="M0,0 V200" stroke={TINTA} strokeWidth={22} />
          <circle cy={-60} r={82} fill="#8a93a6" stroke={TINTA} strokeWidth={9} />
          <path d={`M0,60 L${lado * 70},${-120 + Math.sin(f / 5 + i) * 20}`} stroke={TINTA} strokeWidth={18} strokeLinecap="round" />
          <path d={`M${lado * 70},${-120 + Math.sin(f / 5 + i) * 20} l${lado * 20},-110`} stroke={NEON[i % 5]} strokeWidth={22} strokeLinecap="round" />
        </g>; })}
    </g>
  ),
};

// ===================================================================== SALA CON TV
const sala: Escenario = {
  suelo: 1680, oscuridad: 0.55, posiciones: [480, 790],
  pantalla: { x: 580, y: 720, w: 430, h: 260 },
  luces: [{ x: 795, y: 850, r: 600, color: '#cfe2ff', fuerza: 0.9, parpadeo: true }, { x: 130, y: 860, r: 380, color: '#ffd690', fuerza: 0.9 }],
  Fondo: ({ f, acento }) => (
    <g>
      <rect width={1080} height={1300} fill={PARED} />
      <Desconchones x={0} y={100} w={1080} h={800} n={10} sem={61} />
      <Humedad x={300} y={0} w={700} h={600} n={8} sem={63} />
      <rect y={1080} width={1080} height={220} fill={ZOCALO} /><path d="M0,1080 H1080" {...T} strokeWidth={7} />
      <Ventana x={420} y={260} w={260} h={330} f={f} sem={64} cortina={false} />
      <rect x={720} y={260} width={240} height={180} fill="#d8d2c2" {...T} /><rect x={740} y={280} width={200} height={140} fill="#5d7a9c" opacity={0.6} /><path d="M740,420 l60,-70 l40,40 l40,-60 l60,90" fill="#3a4a3a" stroke={TINTA} strokeWidth={3} />
      {/* librero */}
      <rect x={60} y={420} width={280} height={300} fill={MADERA} {...T} />
      {[0, 1, 2].map((k) => <g key={k}><path d={`M60,${520 + k * 100} H340`} {...T} strokeWidth={4} />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={72 + i * 24} y={438 + k * 100} width={20} height={80} fill={['#c8c2b0', '#9c5b5b', '#5b7a9c', '#6e8f6a', '#c49a6c'][(i + k * 3) % 5]} stroke={TINTA} strokeWidth={2} />)}</g>)}
      {/* lámpara de pie */}
      <path d="M130,1560 V900" stroke={TINTA} strokeWidth={10} /><path d="M60,900 h140 l-30,-110 h-80z" fill="#c9b48a" {...T} strokeWidth={5} /><ellipse cx={130} cy={1562} rx={60} ry={14} fill="#2a2a2a" {...T} strokeWidth={4} />
      {/* mueble y TV */}
      <rect x={sala.pantalla.x - 22} y={sala.pantalla.y - 22} width={sala.pantalla.w + 44} height={sala.pantalla.h + 44} rx={10} fill="#16191f" {...T} />
      <rect x={560} y={1030} width={480} height={290} fill={MADERA2} {...T} />
      <path d="M800,1030 V1320 M560,1175 H1040" {...T} strokeWidth={4} /><circle cx={780} cy={1100} r={6} fill="#c9a64a" /><circle cx={820} cy={1100} r={6} fill="#c9a64a" /><circle cx={780} cy={1250} r={6} fill="#c9a64a" /><circle cx={820} cy={1250} r={6} fill="#c9a64a" />
      {/* planta marchita */}
      <path d="M1000,1030 l-20,-90 h60 z" fill="#8a5a3a" {...T} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M1010,940 q${-30 + i * 30},-80 ${-50 + i * 50},-60`} stroke="#5a6a3a" strokeWidth={6} fill="none" />)}
    </g>
  ),
  Frente: ({ f }) => (
    <g>
      {/* sofá */}
      <path d="M-60,1460 v-200 q0,-40 40,-40 h250 q40,0 40,40 v200z" fill="#5a4a6a" {...T} />
      <path d="M-60,1500 h370 v120 h-370z" fill="#4a3c58" {...T} />
      <path d="M120,1260 v200" stroke={TINTA} strokeWidth={4} />
      {/* mesa de centro con ramen y control */}
      <path d="M40,1820 h420 l40,-60 h-500z" fill={MADERA} {...T} />
      <path d="M80,1820 v100 M440,1820 v100" stroke={TINTA} strokeWidth={12} />
      <path d="M160,1770 h120 q0,50 -60,50 q-60,0 -60,-50z" fill="#c4504a" {...T} strokeWidth={4} />
      <path d="M220,1770 l60,-90 M240,1770 l50,-86" stroke={TINTA} strokeWidth={4} />
      {[0, 1].map((i) => <path key={i} d={`M${200 + i * 30},1760 q-10,-20 0,-40 q10,-20 0,-40`} stroke="#dfe6f0" strokeWidth={4} fill="none" opacity={0.3} />)}
      <rect x={330} y={1762} width={90} height={40} rx={18} fill="#2a2f3a" {...T} strokeWidth={4} />
    </g>
  ),
};

const salaFondo = sala.Fondo;
sala.Fondo = (p) => <g><Tablones y0={1300} vx={540} vy={900} color="#4a3a30" color2="#3a2d25" /><ellipse cx={560} cy={1700} rx={520} ry={150} fill="#5a3a48" stroke={TINTA} strokeWidth={5} /><ellipse cx={560} cy={1700} rx={460} ry={120} fill="none" stroke="#7a5468" strokeWidth={8} />{salaFondo(p)}</g>;


// ===================================================================== AZOTEA AL ATARDECER
const azotea: Escenario = {
  suelo: 1660, oscuridad: 0.28, posiciones: [380, 760],
  pantalla: { x: 560, y: 330, w: 440, h: 260 },
  luces: [{ x: 300, y: 700, r: 800, color: '#ffb27a', fuerza: 0.9 }, { x: 780, y: 460, r: 420, color: '#cfe2ff', fuerza: 0.7, parpadeo: true }],
  Fondo: ({ f, acento }) => (
    <g>
      <defs><linearGradient id="az-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2e5a" /><stop offset="0.45" stopColor="#b8607a" /><stop offset="0.75" stopColor="#f0a070" /><stop offset="1" stopColor="#ffd690" /></linearGradient></defs>
      <rect width={1080} height={1300} fill="url(#az-cielo)" />
      <circle cx={300} cy={820} r={120} fill="#ffe8b0" opacity={0.95} /><circle cx={300} cy={820} r={200} fill="#ffe8b0" opacity={0.15} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-100 + ((f * (0.3 + i * 0.1) + i * 260) % 1300)},${200 + i * 90} q60,-14 140,0 q50,-30 110,0`} fill="#f4c7c0" opacity={0.35} />)}
      {Array.from({ length: 12 }, (_, i) => { const w = 70 + hash(i * 5) * 90, h = 220 + hash(i * 3) * 380, x = i * 95 - 30; return <g key={i}>
        <rect x={x} y={1150 - h} width={w} height={h + 160} fill={i % 2 ? '#2e2a44' : '#3a3352'} stroke={TINTA} strokeWidth={3} />
        {Array.from({ length: 12 }, (_, k) => hash(i * 50 + k) > 0.55 ? <rect key={k} x={x + 10 + (k % 3) * (w / 3.4)} y={1170 - h + Math.floor(k / 3) * 46} width={w / 6} height={18} fill="#ffd690" opacity={0.8} /> : null)}
      </g>; })}
      {/* edificio vecino con anuncio */}
      <rect x={520} y={250} width={600} height={1100} fill="#2a2840" stroke={TINTA} strokeWidth={5} />
      <rect x={azotea.pantalla.x - 18} y={azotea.pantalla.y - 18} width={azotea.pantalla.w + 36} height={azotea.pantalla.h + 36} fill="#11141c" stroke={TINTA} strokeWidth={6} />
      <path d={`M${azotea.pantalla.x + 60},${azotea.pantalla.y + azotea.pantalla.h + 18} v120 M${azotea.pantalla.x + azotea.pantalla.w - 60},${azotea.pantalla.y + azotea.pantalla.h + 18} v120`} stroke={TINTA} strokeWidth={10} />
      {/* tinaco */}
      <g transform="translate(150,1030)"><rect x={-80} y={-170} width={160} height={170} rx={20} fill="#6a6f7e" stroke={TINTA} strokeWidth={5} /><path d="M-80,-120 h160 M-80,-60 h160" stroke={TINTA} strokeWidth={3} /><path d="M-60,0 v80 M60,0 v80" stroke={TINTA} strokeWidth={10} /></g>
      {/* piso de concreto */}
      <rect x={0} y={1300} width={1080} height={620} fill="#6e6a72" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${540 + (i - 3.5) * 60},1300 L${540 + (i - 3.5) * 330},1920`} stroke="#57535b" strokeWidth={3} />)}
      {Array.from({ length: 5 }, (_, i) => <path key={'h' + i} d={`M0,${1300 + Math.pow((i + 1) / 5, 1.6) * 620} H1080`} stroke="#57535b" strokeWidth={3} />)}
      {/* barandal */}
      <path d="M0,1180 H1080 M0,1300 H1080" stroke={TINTA} strokeWidth={8} />
      {Array.from({ length: 19 }, (_, i) => <path key={'b' + i} d={`M${i * 60},1180 V1300`} stroke={TINTA} strokeWidth={5} />)}
      {[0, 1, 2].map((i) => <path key={'p' + i} d={`M${700 + i * 90 + Math.sin(f / 10 + i) * 6},${500 + i * 30} q10,-8 20,0 q10,-8 20,0`} stroke={TINTA} strokeWidth={4} fill="none" />)}
    </g>
  ),
  Frente: () => <g><rect x={860} y={1500} width={200} height={150} fill="#9aa0ac" stroke={TINTA} strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M875,${1520 + i * 25} h170`} stroke={TINTA} strokeWidth={3} />)}</g>,
};

// ===================================================================== SALÓN DE CLASES
const salon: Escenario = {
  suelo: 1660, oscuridad: 0.36, posiciones: [380, 760],
  pantalla: { x: 230, y: 360, w: 620, h: 340 },
  luces: [{ x: 540, y: 520, r: 620, color: '#e6f2ff', fuerza: 0.8, parpadeo: true }, { x: 60, y: 900, r: 520, color: '#ffd9a0', fuerza: 0.8 }],
  Fondo: ({ f, acento }) => (
    <g>
      <rect width={1080} height={1320} fill="#d2c9a8" />
      <rect y={0} width={1080} height={140} fill="#bfb594" /><path d="M0,140 H1080" {...T} strokeWidth={6} />
      <Desconchones x={0} y={160} w={1080} h={700} n={7} sem={81} color="#e0d8bb" />
      <rect y={1080} width={1080} height={240} fill="#8a7a5a" /><path d="M0,1080 H1080" {...T} strokeWidth={6} />
      {/* pizarrón verde con pantalla de proyector */}
      <rect x={150} y={300} width={780} height={470} fill="#2f5a46" {...T} strokeWidth={7} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${190 + i * 230},${720 - i * 10} q40,-30 90,-6 q40,20 80,-12`} stroke="#e9ecf1" strokeWidth={4} fill="none" opacity={0.5} />)}
      <rect x={150} y={770} width={780} height={20} fill="#6b5a40" {...T} strokeWidth={4} />
      <rect x={salon.pantalla.x - 10} y={salon.pantalla.y - 30} width={salon.pantalla.w + 20} height={20} fill="#3a3a44" {...T} strokeWidth={3} />
      {/* ventana lateral */}
      <rect x={-20} y={260} width={120} height={560} fill="#9fc6e8" {...T} />
      <path d="M-20,540 H100" {...T} strokeWidth={6} />
      {/* reloj */}
      <circle cx={980} cy={210} r={52} fill="#f4f1e8" {...T} /><path d={`M980,210 l0,-34 M980,210 l${Math.cos(f / 50) * 24},${Math.sin(f / 50) * 24}`} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
      <Poster x={950} y={420} w={110} h={150} tipo={2} color={acento} rot={3} />
      {/* piso */}
      <rect y={1320} width={1080} height={600} fill="#a08a64" />
      {Array.from({ length: 10 }, (_, i) => <path key={'f' + i} d={`M${540 + (i - 4.5) * 70},1320 L${540 + (i - 4.5) * 320},1920`} stroke="#86704e" strokeWidth={3} />)}
    </g>
  ),
  Frente: () => (
    <g>{[[90, 1700, 1.0], [990, 1700, 1.0], [150, 1460, 0.75], [930, 1460, 0.75]].map(([x, y, k], i) => <g key={i} transform={`translate(${x},${y}) scale(${k})`}>
      <rect x={-130} y={-30} width={260} height={28} fill="#c49a6c" stroke={TINTA} strokeWidth={5} />
      <path d="M-110,-2 V170 M110,-2 V170" stroke={TINTA} strokeWidth={10} />
      <rect x={-110} y={10} width={220} height={50} fill="#8a6a4a" stroke={TINTA} strokeWidth={4} />
    </g>)}</g>
  ),
};

// ===================================================================== TREN
const tren: Escenario = {
  suelo: 1660, oscuridad: 0.4, posiciones: [420, 700],
  pantalla: { x: 380, y: 330, w: 320, h: 180 },
  luces: [{ x: 540, y: 300, r: 700, color: '#e6f2ff', fuerza: 0.9 }, { x: 540, y: 420, r: 300, color: '#cfe2ff', fuerza: 0.8, parpadeo: true }],
  Fondo: ({ f, acento }) => {
    const noche = React.useContext(HoraCtx) === 'noche';
    const vx = 540, vy = 900;
    return <g>
      <rect width={1080} height={1920} fill="#9aa3b2" />
      <polygon points="0,0 1080,0 760,560 320,560" fill="#c9ced8" />
      {Array.from({ length: 5 }, (_, i) => { const t = i / 5; return <rect key={i} x={540 - 300 * (1 - t * 0.8)} y={40 + t * 470} width={600 * (1 - t * 0.8)} height={18 * (1 - t * 0.7)} rx={8} fill="#f4f8ff" {...T} strokeWidth={3} />; })}
      {/* puerta del fondo con pantalla encima */}
      <rect x={320} y={560} width={440} height={560} fill="#7a8394" {...T} />
      <rect x={400} y={620} width={130} height={440} fill="#5a6374" {...T} strokeWidth={4} /><rect x={550} y={620} width={130} height={440} fill="#5a6374" {...T} strokeWidth={4} />
      <rect x={420} y={660} width={90} height={180} fill={noche ? "#1b2238" : "#8cc4ec"} {...T} strokeWidth={3} /><rect x={570} y={660} width={90} height={180} fill={noche ? "#1b2238" : "#8cc4ec"} {...T} strokeWidth={3} />
      <rect x={tren.pantalla.x - 14} y={tren.pantalla.y - 14} width={tren.pantalla.w + 28} height={tren.pantalla.h + 28} fill="#11141c" {...T} />
      {/* ventanas laterales con luces que pasan */}
      {[-1, 1].map((l) => { const x0 = l < 0 ? 0 : 1080, xi = l < 0 ? 320 : 760; return <g key={l}>
        <polygon points={`${x0},120 ${xi},560 ${xi},1120 ${x0},1500`} fill="#b4bcca" {...T} />
        <polygon points={`${x0 + l * -20},330 ${xi + l * 30},640 ${xi + l * 30},860 ${x0 + l * -20},900`} fill={noche ? '#0e1424' : '#8cc4ec'} {...T} strokeWidth={4} />
        {!noche && Array.from({ length: 3 }, (_, k) => { const t = ((f * 0.02 + k / 3) % 1); const x = x0 + (xi - x0) * t; return <rect key={'e' + k} x={x - 30} y={720 - 120 * (1 - t)} width={50 * (1 - t * 0.6)} height={200 * (1 - t * 0.6)} fill="#6a7a96" stroke={TINTA} strokeWidth={2} />; })}
        {noche && Array.from({ length: 6 }, (_, k) => { const t = ((f * 0.03 + k / 6) % 1); const x = x0 + (xi - x0) * t; return <circle key={k} cx={x} cy={600 + (1 - t) * 60} r={10 * (1 - t * 0.7)} fill={['#ffd690', '#ff8fb0', '#7fd0ff'][k % 3]} opacity={0.8} />; })}
        {/* asiento */}
        <polygon points={`${x0},1180 ${xi + l * 10},1000 ${xi + l * 10},1120 ${x0},1420`} fill="#3a5a8a" {...T} />
      </g>; })}
      {/* agarraderas */}
      {Array.from({ length: 5 }, (_, i) => { const x = 220 + i * 160, a = Math.sin(f / 12 + i) * 6; return <g key={'a' + i} transform={`rotate(${a} ${x} 150)`}><path d={`M${x},150 V300`} stroke={TINTA} strokeWidth={5} /><ellipse cx={x} cy={325} rx={26} ry={30} fill="none" stroke="#e9ecf1" strokeWidth={9} /><ellipse cx={x} cy={325} rx={26} ry={30} fill="none" stroke={TINTA} strokeWidth={3} /></g>; })}
      <path d="M0,150 H1080" stroke="#c9ced8" strokeWidth={12} /><path d="M0,150 H1080" {...T} strokeWidth={3} />
      {/* piso */}
      <polygon points={`320,1120 760,1120 1080,1500 1080,1920 0,1920 0,1500`} fill="#5a6070" />
      {Array.from({ length: 6 }, (_, i) => <path key={'s' + i} d={`M${370 + i * 70},1120 L${-200 + i * 300},1920`} stroke="#4a5060" strokeWidth={3} />)}
      <path d="M150,1500 V170 M930,1500 V170" stroke="#d8dce4" strokeWidth={16} /><path d="M150,1500 V170 M930,1500 V170" stroke={TINTA} strokeWidth={3} opacity={0.6} />
    </g>;
  },
};

// ===================================================================== LOCAL DE RAMEN
const ramen: Escenario = {
  suelo: 1640, oscuridad: 0.46, posiciones: [360, 760],
  pantalla: { x: 640, y: 300, w: 360, h: 220 },
  luces: [{ x: 300, y: 560, r: 520, color: '#ffb070', fuerza: 0.9 }, { x: 820, y: 410, r: 380, color: '#cfe2ff', fuerza: 0.7, parpadeo: true }, { x: 540, y: 1150, r: 600, color: '#ffd690', fuerza: 0.6 }],
  Fondo: ({ f, acento }) => (
    <g>
      <rect width={1080} height={1250} fill="#6a4a3a" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 80},0 V1250`} stroke="#5a3d30" strokeWidth={6} />)}
      {/* tablillas del menú */}
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${70 + i * 66},640)`}><rect x={0} y={0} width={56} height={260} fill="#e8dcc0" stroke={TINTA} strokeWidth={4} />
        {['ラ', 'ー', 'メ', 'ン', '餃', '子', '茶', '飯'][i] && <text x={28} y={70} textAnchor="middle" fontSize={44} fontFamily="sans-serif" fontWeight={700} fill={TINTA}>{['ラ', 'ー', 'メ', 'ン', '餃', '子', '茶', '飯'][i]}</text>}
        <text x={28} y={210} textAnchor="middle" fontSize={26} fontFamily="sans-serif" fill="#b83236">{600 + i * 50}</text></g>)}
      {/* farol rojo */}
      <g transform={`translate(300,${420 + Math.sin(f / 20) * 4})`}><path d="M0,-200 V-110" stroke={TINTA} strokeWidth={5} /><ellipse cx={0} cy={0} rx={90} ry={115} fill="#c8402e" stroke={TINTA} strokeWidth={6} />{[-60, -20, 20, 60].map((y) => <path key={y} d={`M${-Math.sqrt(1 - (y / 115) ** 2) * 90},${y} H${Math.sqrt(1 - (y / 115) ** 2) * 90}`} stroke={TINTA} strokeWidth={3} />)}<text x={0} y={18} textAnchor="middle" fontSize={64} fontWeight={700} fill="#ffe8b0" fontFamily="sans-serif">麺</text></g>
      {/* TV en la esquina */}
      <rect x={ramen.pantalla.x - 20} y={ramen.pantalla.y - 20} width={ramen.pantalla.w + 40} height={ramen.pantalla.h + 40} rx={10} fill="#16191f" {...T} />
      <path d={`M${ramen.pantalla.x + ramen.pantalla.w / 2},${ramen.pantalla.y - 20} V180`} stroke={TINTA} strokeWidth={10} />
      {/* noren */}
      <rect x={0} y={0} width={1080} height={120} fill="#2a3a5a" {...T} />
      {Array.from({ length: 5 }, (_, i) => <path key={'n' + i} d={`M${i * 216 + 8},120 v${90 + Math.sin(f / 15 + i) * 6} h200 v${-90 - Math.sin(f / 15 + i) * 6}`} fill="#2a3a5a" {...T} strokeWidth={4} />)}
      {/* ollas con vapor */}
      {[720, 880].map((x, i) => <g key={x}><rect x={x - 60} y={930} width={120} height={110} rx={10} fill="#9aa0ac" {...T} />{[0, 1, 2].map((k) => <path key={k} d={`M${x - 30 + k * 30},920 q-14,-40 0,-80 q14,-40 0,-80`} stroke="#e9ecf1" strokeWidth={6} fill="none" opacity={0.2 + 0.2 * Math.sin(f / 8 + k + i)} />)}</g>)}
      {/* barra */}
      <rect x={0} y={1040} width={1080} height={60} fill="#c49a6c" {...T} />
      <rect x={0} y={1100} width={1080} height={220} fill="#8a5a3a" {...T} />
      {[160, 430, 700].map((x) => <g key={x}><path d={`M${x - 60},1040 h120 q0,-50 -60,-50 q-60,0 -60,50z`} transform="scale(1,-1) translate(0,-2080)" fill="#e8dcc0" stroke={TINTA} strokeWidth={4} /><path d={`M${x + 20},1036 l50,-80 M${x + 36},1036 l44,-76`} stroke={TINTA} strokeWidth={4} /></g>)}
      <rect y={1320} width={1080} height={600} fill="#4a3a30" />
      {Array.from({ length: 8 }, (_, i) => <path key={'t' + i} d={`M${i * 150},1320 L${i * 150 - 100},1920`} stroke="#3a2d25" strokeWidth={3} />)}
    </g>
  ),
  Frente: () => <g>{[120, 960].map((x) => <g key={x}><ellipse cx={x} cy={1560} rx={80} ry={22} fill="#b83236" stroke={TINTA} strokeWidth={5} /><path d={`M${x},1580 V1820 M${x - 50},1820 h100`} stroke={TINTA} strokeWidth={12} /></g>)}</g>,
};

export const ESCENARIOS: Record<string, Escenario> = { cuarto, calle, cine, tienda, estudio, evento, sala, azotea, salon, tren, ramen };
