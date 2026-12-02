/**
 * Escenarios con mucho detalle (2026-12-02, pedido del usuario: "todas las escenas más detalladas").
 * NocheNevada, CalleNavidad, Sala, Consultorio, TejidoCuerpo, Posada, Playa + utilería: Vaho, Carambanos, MunecoNieve,
 * Farol, Pino, Corona, LucesNavidad, Farolito, Pinata, Nochebuena, OllaPonche.
 * Coordenadas del mundo 1080×1920 (usar dentro de <Cam>). Cubren de x -400 a 1480 y de y -300 a 2300 para aguantar zooms.
 * Sin texto en escena. Contorno INK en todo, colores planos, halos suaves con opacidad (sin neón).
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd, mix } from './base';
import { Nieve } from './Utileria';
import { Ventana, Planta } from './Escenarios';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const uidOf = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

// ================= utilería =================
/** Nubecita de vaho que sale de la boca (x,y = boca) */
export const Vaho: React.FC<{ x: number; y: number; s?: number; cada?: number; dir?: number }> = ({ x, y, s = 1, cada = 40, dir = 1 }) => {
  const f = useCurrentFrame();
  const p = (f % cada) / cada;
  return (
    <g transform={`translate(${x + dir * p * 90 * s},${y - p * 40 * s}) scale(${s * (0.4 + p * 0.9)})`} opacity={0.75 * (1 - p)}>
      {[[0, 0, 30], [28, -10, 24], [-22, -8, 22], [12, 14, 20]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#eef6ff" />)}
    </g>
  );
};

/** Hilera de carámbanos colgando en y */
export const Carambanos: React.FC<{ x0: number; x1: number; y: number; n?: number }> = ({ x0, x1, y, n = 10 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = x0 + (i + 0.5) * ((x1 - x0) / n), h = 30 + rnd(i + x0) * 60;
      return (
        <g key={i}>
          <path d={`M${x - 12},${y} L${x + 12},${y} L${x},${y + h} Z`} fill="#dff4ff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <line x1={x - 4} y1={y + 6} x2={x - 1} y2={y + h * 0.6} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

/** Pino con nieve en las ramas */
export const Pino: React.FC<{ x: number; y: number; s?: number; c?: string; nieve?: boolean; luces?: boolean }> = ({ x, y, s = 1, c = '#2f7a5a', nieve = true, luces = false }) => {
  const f = useCurrentFrame();
  const cs = mix(c, '#000', 0.25);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-18} y={-20} width={36} height={80} fill="#6a4a3a" {...P} strokeWidth={5} />
      {[[0, -360, 90, -230], [0, -270, 130, -120], [0, -170, 170, -10]].map(([tx, ty, w, by], i) => (
        <g key={i}>
          <path d={`M${tx},${ty} L${w},${by} Q0,${by + 26} ${-w},${by} Z`} fill={c} {...P} />
          <path d={`M${tx},${ty} L${-w},${by} Q${-w * 0.5},${by + 14} 0,${by + 18} Z`} fill={cs} opacity={0.5} />
          {nieve && <path d={`M${tx},${ty} L${w * 0.45},${ty + (by - ty) * 0.45} Q${w * 0.2},${ty + (by - ty) * 0.55} 0,${ty + (by - ty) * 0.42} Q${-w * 0.2},${ty + (by - ty) * 0.55} ${-w * 0.45},${ty + (by - ty) * 0.45} Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
          {nieve && <path d={`M${w * 0.6},${by - 4} Q${w * 0.8},${by - 18} ${w},${by} Q${w * 0.8},${by + 6} ${w * 0.6},${by - 4} Z`} fill="#fff" stroke={INK} strokeWidth={3} />}
        </g>
      ))}
      {luces && Array.from({ length: 9 }).map((_, i) => {
        const yy = -320 + i * 34, xx = Math.sin(i * 2.1) * (20 + i * 15);
        const on = (Math.floor(f / 8) + i) % 3 !== 0;
        const col = ['#ff5a5a', '#ffd23f', '#6ec8ff', '#7ed957'][i % 4];
        return <g key={i}><circle cx={xx} cy={yy} r={16} fill={col} opacity={on ? 0.3 : 0} /><circle cx={xx} cy={yy} r={7} fill={on ? col : mix(col, '#222', 0.5)} stroke={INK} strokeWidth={3} /></g>;
      })}
      {luces && <path d="M0,-400 l12,26 l28,4 l-20,20 l5,28 l-25,-13 l-25,13 l5,-28 l-20,-20 l28,-4 Z" fill="#ffd23f" {...P} strokeWidth={4} />}
    </g>
  );
};

/** Muñeco de nieve con bufanda, sombrero, nariz de zanahoria y botones */
export const MunecoNieve: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={120} ry={18} fill="#9fb4d8" opacity={0.6} />
      <circle cx={0} cy={-80} r={100} fill="#f4f8ff" {...P} />
      <path d="M60,-150 A100,100 0 0 1 60,-10 Q90,-80 60,-150 Z" fill="#c8d8f0" />
      <circle cx={0} cy={-230} r={74} fill="#f4f8ff" {...P} />
      <circle cx={0} cy={-350} r={56} fill="#f4f8ff" {...P} />
      <path d="M36,-390 A56,56 0 0 1 40,-310 Q60,-350 36,-390 Z" fill="#c8d8f0" />
      {[-250, -210, -120, -70].map((by) => <circle key={by} cx={0} cy={by} r={9} fill={INK} />)}
      <circle cx={-20} cy={-362} r={8} fill={INK} /><circle cx={20} cy={-362} r={8} fill={INK} />
      <path d="M0,-345 L60,-335 L0,-328 Z" fill="#ff8a2a" {...P} strokeWidth={4} />
      <path d="M-22,-318 Q0,-304 22,-318" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M-60,-300 Q0,-280 60,-300 L62,-284 Q0,-262 -62,-284 Z" fill="#ed5446" {...P} strokeWidth={5} />
      <path d={`M30,-290 L${44 + Math.sin(f / 10) * 6},-220 L64,-226 L50,-292 Z`} fill="#ed5446" {...P} strokeWidth={5} />
      <rect x={-50} y={-410} width={100} height={14} rx={4} fill={INK} />
      <rect x={-34} y={-470} width={68} height={64} rx={6} fill={INK} />
      <rect x={-34} y={-424} width={68} height={12} fill="#ed5446" />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 66},-240 L${sg * 160},${-300 + Math.sin(f / 12) * 6 * sg} M${sg * 130},-284 l${sg * 20},-30`} stroke="#6a4a3a" strokeWidth={9} strokeLinecap="round" fill="none" />)}
    </g>
  );
};

/** Farol con halo de luz cálida */
export const Farol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-200,0 L-60,-470 L60,-470 L200,0 Z" fill="#ffe8a0" opacity={0.07} />
      <circle cx={0} cy={-500} r={130 + Math.sin(f / 9) * 6} fill="#ffcf4a" opacity={0.16} />
      <circle cx={0} cy={-500} r={70} fill="#ffcf4a" opacity={0.2} />
      <rect x={-14} y={-470} width={28} height={470} fill="#2a2a3a" {...P} strokeWidth={5} />
      <rect x={-34} y={-20} width={68} height={24} rx={6} fill="#2a2a3a" {...P} strokeWidth={5} />
      <path d="M-46,-470 L46,-470 L34,-540 L-34,-540 Z" fill="#fff2b0" {...P} strokeWidth={5} />
      <path d="M-56,-540 L56,-540 L0,-590 Z" fill="#2a2a3a" {...P} strokeWidth={5} />
      <path d="M-50,-540 Q0,-520 50,-540 L40,-555 Q0,-540 -40,-555 Z" fill="#fff" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** Corona navideña con moño */
export const Corona: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={60} fill="none" stroke={INK} strokeWidth={36} />
    <circle r={60} fill="none" stroke="#2f8a5a" strokeWidth={26} />
    {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 60} cy={Math.sin(a) * 60} r={7} fill={i % 3 ? '#ed5446' : '#ffd23f'} stroke={INK} strokeWidth={2} />; })}
    <path d="M0,50 L-34,30 L-34,74 Z M0,50 L34,30 L34,74 Z" fill="#ed5446" {...P} strokeWidth={4} />
    <circle cy={52} r={10} fill="#ed5446" {...P} strokeWidth={4} />
  </g>
);

/** Serie de foquitos colgando entre (x0,y0) y (x1,y1) */
export const LucesNavidad: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number; caida?: number }> = ({ x0, y0, x1, y1, n = 12, caida = 60 }) => {
  const f = useCurrentFrame();
  const pt = (t: number) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(Math.PI * t) * caida];
  return (
    <g>
      <path d={`M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 + caida * 2} ${x1},${y1}`} fill="none" stroke={INK} strokeWidth={4} />
      {Array.from({ length: n }).map((_, i) => {
        const [x, y] = pt((i + 0.5) / n);
        const col = ['#ff5a5a', '#ffd23f', '#7ed957', '#6ec8ff', '#ff8ad8'][i % 5];
        const on = (Math.floor(f / 10) + i) % 4 !== 0;
        return (
          <g key={i}>
            {on && <circle cx={x} cy={y + 16} r={26} fill={col} opacity={0.22} />}
            <rect x={x - 6} y={y} width={12} height={10} fill="#3a3a4a" stroke={INK} strokeWidth={2} />
            <ellipse cx={x} cy={y + 20} rx={9} ry={13} fill={on ? col : mix(col, '#222', 0.55)} stroke={INK} strokeWidth={3} />
            <ellipse cx={x - 3} cy={y + 15} rx={3} ry={4} fill="#fff" opacity={on ? 0.8 : 0.3} />
          </g>
        );
      })}
    </g>
  );
};

/** Farolito de papel (bolsa de papel con vela) */
export const Farolito: React.FC<{ x: number; y: number; s?: number; c?: string; seed?: number }> = ({ x, y, s = 1, c = '#ffb04a', seed = 0 }) => {
  const f = useCurrentFrame();
  const fl = 0.8 + Math.sin(f / 3 + seed) * 0.1 + Math.sin(f / 7 + seed * 2) * 0.1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-50} r={90 * fl} fill={c} opacity={0.18} />
      <path d="M-44,0 L-38,-100 L38,-100 L44,0 Z" fill={mix(c, '#ffffff', 0.3)} {...P} strokeWidth={5} />
      <path d="M-30,-60 l10,-12 l10,12 l10,-12 l10,12 l10,-12 l10,12" fill="none" stroke={mix(c, '#000', 0.3)} strokeWidth={4} />
      <ellipse cx={0} cy={-30} rx={14 * fl} ry={22 * fl} fill="#fff6c0" />
    </g>
  );
};

/** Piñata de estrella de 7 picos que se balancea */
export const Pinata: React.FC<{ x: number; y: number; s?: number; cuerda?: number }> = ({ x, y, s = 1, cuerda = 300 }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 18) * 8;
  const cols = ['#ff5aa0', '#ffd23f', '#3fb8a8', '#ff9a3c', '#8a7ae0', '#7ed957', '#6ec8ff'];
  return (
    <g transform={`translate(${x},${y - cuerda}) rotate(${a})`}>
      <line x1={0} y1={0} x2={0} y2={cuerda - 90} stroke={INK} strokeWidth={5} />
      <g transform={`translate(0,${cuerda}) scale(${s})`}>
        {cols.map((c, i) => {
          const ang = (i / 7) * 360 - 90;
          return (
            <g key={i} transform={`rotate(${ang})`}>
              <path d="M30,-22 L170,0 L30,22 Z" fill={c} {...P} strokeWidth={5} />
              <path d="M170,0 l20,-14 M170,0 l24,6 M170,0 l16,18" stroke={cols[(i + 2) % 7]} strokeWidth={7} strokeLinecap="round" />
            </g>
          );
        })}
        <circle r={78} fill="#f4ecd8" {...P} />
        {Array.from({ length: 4 }).map((_, k) => <path key={k} d={`M-70,${-40 + k * 26} q35,-12 70,0 q35,12 70,0`} fill="none" stroke={cols[k]} strokeWidth={10} />)}
        <circle r={78} fill="none" {...P} />
      </g>
    </g>
  );
};

/** Nochebuena (flor de pascua) en maceta */
export const Nochebuena: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-50,0 L50,0 L40,-70 L-40,-70 Z" fill="#c0553f" {...P} strokeWidth={5} />
    <rect x={-56} y={-86} width={112} height={22} rx={6} fill="#d8683f" {...P} strokeWidth={5} />
    {Array.from({ length: 6 }).map((_, i) => <path key={'v' + i} transform={`translate(0,-120) rotate(${i * 60 + 30})`} d="M0,0 Q20,-40 0,-80 Q-20,-40 0,0 Z" fill="#2f8a5a" {...P} strokeWidth={4} />)}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} transform={`translate(0,-120) rotate(${i * 60})`} d="M0,0 Q22,-36 0,-72 Q-22,-36 0,0 Z" fill="#e8303a" {...P} strokeWidth={4} />)}
    {[[-6, -122], [6, -118], [0, -128]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={7} fill="#ffd23f" stroke={INK} strokeWidth={2} />)}
  </g>
);

/** Olla de barro con ponche humeante */
export const OllaPonche: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 40},-150 q-18,-30 0,-60 q18,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3 + 0.2 * Math.sin(f / 8 + k)} transform={`translate(${Math.sin(f / 10 + k) * 8},${-(f % 40) * 0.5})`} />)}
      <path d="M-130,-120 Q-160,0 -60,20 L60,20 Q160,0 130,-120 Z" fill="#b8643a" {...P} />
      <ellipse cx={0} cy={-120} rx={136} ry={30} fill="#8a4a2a" {...P} />
      <ellipse cx={0} cy={-118} rx={116} ry={20} fill="#e07a3a" />
      {[[-50, -120, '#ffb04a'], [10, -126, '#c8503a'], [60, -116, '#ffd23f']].map(([cx, cy, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={14} fill={c as string} stroke={INK} strokeWidth={3} />)}
      <path d="M-100,-60 Q0,-40 100,-60" fill="none" stroke="#f4ecd8" strokeWidth={8} />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 128},-100 q${sg * 40},10 ${sg * 30},40`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
    </g>
  );
};

/** Cielo nocturno con estrellas que titilan y luna con cráteres */
const CieloNoche: React.FC<{ luna?: [number, number]; a?: string; b?: string }> = ({ luna = [820, 640], a = '#1b2a55', b = '#3a4f88' }) => {
  const f = useCurrentFrame();
  const id = 'cn' + uidOf(useId());
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect x={-400} y={-300} width={1880} height={2600} fill={`url(#${id})`} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={-200 + rnd(i + 7) * 1300} r={2 + rnd(i + 3) * 3.5} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 15 + i))} />)}
      <g transform={`translate(${luna[0]},${luna[1]})`}>
        <circle r={150} fill="#fff2c0" opacity={0.1} />
        <circle r={100} fill="#fff2c0" opacity={0.12} />
        <circle r={64} fill="#fff2c0" {...P} />
        <circle cx={-20} cy={-14} r={12} fill="#e8d8a0" /><circle cx={18} cy={16} r={16} fill="#e8d8a0" /><circle cx={24} cy={-24} r={7} fill="#e8d8a0" />
      </g>
    </g>
  );
};

// ================= escenarios =================
/** Paisaje nevado de noche: cielo, luna, montañas, bosque, suelo con montículos y huellas, farol, muñeco de nieve. children entre fondo y nieve frontal */
export const NocheNevada: React.FC<{ suelo?: number; muneco?: boolean; farol?: boolean; children?: React.ReactNode; nieve?: number }> = ({ suelo = 1350, muneco = true, farol = true, children, nieve = 30 }) => (
  <g>
    <CieloNoche luna={[860, 560]} />
    {/* montañas lejanas */}
    <path d={`M-400,${suelo - 200} L-120,${suelo - 620} L120,${suelo - 330} L360,${suelo - 700} L640,${suelo - 360} L900,${suelo - 640} L1180,${suelo - 300} L1480,${suelo - 560} L1480,${suelo} L-400,${suelo} Z`} fill="#3a4a7a" {...P} />
    {[[-120, 620], [360, 700], [900, 640]].map(([mx, mh], i) => <path key={i} d={`M${mx - 80},${suelo - mh + 130} L${mx},${suelo - mh} L${mx + 80},${suelo - mh + 130} Q${mx + 40},${suelo - mh + 110} ${mx},${suelo - mh + 140} Q${mx - 40},${suelo - mh + 110} ${mx - 80},${suelo - mh + 130} Z`} fill="#eef4ff" stroke={INK} strokeWidth={4} />)}
    {/* bosque lejano */}
    {Array.from({ length: 14 }).map((_, i) => <Pino key={i} x={-380 + i * 140 + rnd(i) * 40} y={suelo - 60 + rnd(i + 2) * 20} s={0.45 + rnd(i + 5) * 0.15} c="#24564a" />)}
    <Nieve n={18} y0={-300} o={0.5} />
    {/* suelo */}
    <path d={`M-400,${suelo} Q0,${suelo - 50} 400,${suelo - 10} Q800,${suelo - 60} 1480,${suelo} L1480,2300 L-400,2300 Z`} fill="#eef4ff" {...P} />
    {[[100, 80, 260], [700, 140, 320], [380, 330, 280], [980, 380, 260]].map(([cx, dy, w], i) => <path key={i} d={`M${cx - w},${suelo + dy} Q${cx},${suelo + dy - 50} ${cx + w},${suelo + dy}`} fill="none" stroke="#b8cce8" strokeWidth={10} strokeLinecap="round" />)}
    {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={150 + i * 110} cy={suelo + 240 + (i % 2) * 40} rx={16} ry={9} fill="#b8cce8" />)}
    {/* cerca */}
    {Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={-380 + i * 70} y={suelo - 110} width={22} height={130} rx={4} fill="#8a5a3a" {...P} strokeWidth={4} /><path d={`M${-382 + i * 70},${suelo - 110} q13,-16 26,0`} fill="#fff" stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-400} y={suelo - 80} width={640} height={14} fill="#8a5a3a" {...P} strokeWidth={4} />
    {farol && <Farol x={900} y={suelo + 40} s={0.9} />}
    {muneco && <MunecoNieve x={170} y={suelo + 110} s={0.7} />}
    {children}
    <Nieve n={nieve} y0={-300} />
  </g>
);

/** Casa con tejado nevado, carámbanos, ventanas cálidas con cortinas, puerta con corona, chimenea con humo */
export const CasaNevada: React.FC<{ x: number; y: number; w?: number; c?: string; seed?: number }> = ({ x, y, w = 380, c = '#7a4a6a', seed = 0 }) => {
  const f = useCurrentFrame();
  const h = 560;
  return (
    <g>
      {/* chimenea y humo */}
      <rect x={x + w * 0.7} y={y - 180} width={60} height={140} fill="#9a4a3a" {...P} />
      {[0, 1, 2].map((k) => { const p = ((f / 50 + k / 3 + seed) % 1); return <circle key={k} cx={x + w * 0.7 + 30 + p * 40} cy={y - 200 - p * 200} r={20 + p * 30} fill="#c8d4e4" opacity={0.5 * (1 - p)} />; })}
      <rect x={x} y={y} width={w} height={h} fill={c} {...P} />
      {Array.from({ length: 9 }).map((_, r) => <line key={r} x1={x} x2={x + w} y1={y + 40 + r * 60} y2={y + 40 + r * 60} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
      {Array.from({ length: 18 }).map((_, i) => <line key={'b' + i} x1={x + 30 + ((i * 97 + seed * 40) % (w - 60))} x2={x + 30 + ((i * 97 + seed * 40) % (w - 60))} y1={y + 40 + (i % 9) * 60} y2={y + 100 + (i % 9) * 60} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
      {/* tejado */}
      <path d={`M${x - 40},${y + 10} L${x + w / 2},${y - 150} L${x + w + 40},${y + 10} Z`} fill="#5a3040" {...P} />
      <path d={`M${x - 50},${y + 12} L${x + w / 2},${y - 162} L${x + w + 50},${y + 12} Q${x + w * 0.8},${y - 10} ${x + w / 2},${y + 2} Q${x + w * 0.2},${y - 10} ${x - 50},${y + 12} Z`} fill="#f4f8ff" {...P} />
      <Carambanos x0={x - 30} x1={x + w + 30} y={y + 8} n={9} />
      {/* ventana cálida */}
      <circle cx={x + 120} cy={y + 190} r={120} fill="#ffcf4a" opacity={0.12} />
      <rect x={x + 50} y={y + 120} width={140} height={150} rx={8} fill="#ffcf4a" {...P} strokeWidth={5} />
      <path d={`M${x + 50},${y + 120} L${x + 90},${y + 120} Q${x + 74},${y + 200} ${x + 90},${y + 270} L${x + 50},${y + 270} Z`} fill="#ed5446" stroke={INK} strokeWidth={4} />
      <path d={`M${x + 190},${y + 120} L${x + 150},${y + 120} Q${x + 166},${y + 200} ${x + 150},${y + 270} L${x + 190},${y + 270} Z`} fill="#ed5446" stroke={INK} strokeWidth={4} />
      <line x1={x + 120} x2={x + 120} y1={y + 120} y2={y + 270} stroke={INK} strokeWidth={5} />
      <rect x={x + 40} y={y + 266} width={160} height={30} rx={6} fill="#6a4a3a" {...P} strokeWidth={4} />
      <path d={`M${x + 40},${y + 266} q20,-14 40,0 q20,-14 40,0 q20,-14 40,0 q20,-14 40,0`} fill="#fff" stroke={INK} strokeWidth={3} />
      {/* puerta con corona */}
      <rect x={x + w - 160} y={y + h - 280} width={120} height={280} rx={10} fill="#6a3a2a" {...P} />
      <rect x={x + w - 145} y={y + h - 260} width={90} height={100} rx={6} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={5} />
      <circle cx={x + w - 60} cy={y + h - 130} r={8} fill="#ffd23f" stroke={INK} strokeWidth={3} />
      <Corona x={x + w - 100} y={y + h - 210} s={0.45} />
    </g>
  );
};

/** Calle navideña de noche: casas, foquitos, faroles, banqueta y muñeco de nieve */
export const CalleNavidad: React.FC<{ suelo?: number; children?: React.ReactNode; nieve?: number }> = ({ suelo = 1400, children, nieve = 34 }) => (
  <g>
    <CieloNoche luna={[540, 330]} />
    {Array.from({ length: 10 }).map((_, i) => <Pino key={i} x={-380 + i * 200} y={suelo - 520} s={0.5} c="#24564a" />)}
    <CasaNevada x={-360} y={suelo - 560} w={400} c="#7a4a6a" seed={0} />
    <CasaNevada x={70} y={suelo - 600} w={420} c="#4a5a8a" seed={1} />
    <CasaNevada x={520} y={suelo - 560} w={400} c="#6a4a3a" seed={2} />
    <CasaNevada x={950} y={suelo - 600} w={420} c="#3a6a5a" seed={3} />
    <LucesNavidad x0={-400} y0={suelo - 620} x1={500} y1={suelo - 640} n={14} />
    <LucesNavidad x0={500} y0={suelo - 640} x1={1480} y1={suelo - 620} n={14} />
    {/* banqueta */}
    <rect x={-400} y={suelo} width={1880} height={60} fill="#c8d4e4" {...P} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-400 + i * 140} x2={-400 + i * 140} y1={suelo} y2={suelo + 60} stroke={INK} strokeWidth={4} />)}
    <path d={`M-400,${suelo + 4} q60,-24 120,0 q60,-30 120,0 q60,-20 120,0 q60,-26 120,0 q60,-22 120,0 q60,-28 120,0 q60,-20 120,0 q60,-26 120,0 q60,-22 120,0 q60,-28 120,0 q60,-20 120,0 q60,-26 120,0 q60,-22 120,0 q60,-28 120,0 q60,-22 120,0 q60,-26 120,0`} fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x={-400} y={suelo + 60} width={1880} height={900} fill="#eef4ff" {...P} />
    {[[200, 120], [760, 200], [420, 340]].map(([cx, dy], i) => <path key={i} d={`M${cx - 260},${suelo + dy} Q${cx},${suelo + dy - 40} ${cx + 260},${suelo + dy}`} fill="none" stroke="#b8cce8" strokeWidth={10} strokeLinecap="round" />)}
    <Farol x={-40} y={suelo + 30} s={0.85} />
    <Farol x={1120} y={suelo + 30} s={0.85} />
    {children}
    <Nieve n={nieve} y0={-300} />
  </g>
);

/** Sala de estar de noche: papel tapiz a rayas, ventana con nieve, cuadros, lámpara de pie, librero, tapete. children = sillón + personaje */
export const Sala: React.FC<{ piso?: number; children?: React.ReactNode }> = ({ piso = 1500, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={piso + 300} fill="#4a3a5a" />
      {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={-400 + i * 80} y={-300} width={34} height={piso + 300} fill="#54426a" />)}
      <rect x={-400} y={piso - 260} width={1880} height={260} fill="#3a2a40" {...P} />
      <rect x={-400} y={piso - 272} width={1880} height={18} fill="#6a5070" {...P} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-370 + i * 210} y={piso - 230} width={170} height={190} rx={8} fill="none" stroke="#2a1a30" strokeWidth={5} />)}
      {/* ventana con nieve de noche */}
      <Ventana x={70} y={480} w={260} h={320} hora={2} cortina="#8a4a5a" />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={80 + rnd(i) * 240} cy={490 + ((f * (1 + rnd(i + 2)) + rnd(i + 4) * 300) % 300)} r={5} fill="#fff" opacity={0.85} />)}
      <path d="M70,800 q30,-20 65,0 q30,-24 65,0 q30,-20 65,0 q32,-22 65,0" fill="#fff" stroke={INK} strokeWidth={3} />
      {/* cuadros */}
      <g><rect x={720} y={470} width={200} height={150} fill="#c8a060" {...P} /><rect x={738} y={488} width={164} height={114} fill="#3f6f8e" /><path d="M738,602 L790,540 L830,580 L870,530 L902,602 Z" fill="#eef4ff" stroke={INK} strokeWidth={3} /></g>
      <g><rect x={790} y={660} width={110} height={130} rx={55} fill="#c8a060" {...P} /><circle cx={845} cy={712} r={26} fill="#f1b38a" stroke={INK} strokeWidth={3} /><path d="M810,780 Q845,730 880,780 Z" fill="#ed5446" stroke={INK} strokeWidth={3} /></g>
      {/* lámpara de pie */}
      <g>
        <path d="M940,520 L1100,520 L1300,1400 L740,1400 Z" fill="#ffe8a0" opacity={0.07} />
        <circle cx={1020} cy={500} r={110} fill="#ffcf4a" opacity={0.15} />
        <rect x={1012} y={520} width={16} height={piso - 520} fill="#3a3a4a" {...P} strokeWidth={4} />
        <path d="M950,520 L1090,520 L1060,420 L980,420 Z" fill="#ffcf4a" {...P} />
      </g>
      {/* librero */}
      <g transform={`translate(-330,${piso - 760})`}>
        <rect x={0} y={0} width={260} height={500} fill="#6a4a3a" {...P} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={14} y={150 + r * 160} width={232} height={14} fill="#4a3428" />
            {Array.from({ length: 6 }).map((_, k) => <rect key={k} x={20 + k * 36} y={150 + r * 160 - 100 - (k % 3) * 14} width={30} height={100 + (k % 3) * 14} rx={4} fill={['#ed5446', '#3f7fe0', '#ffd23f', '#7ed957', '#8a7ae0', '#ff9a3c'][(k + r) % 6]} stroke={INK} strokeWidth={3} />)}
          </g>
        ))}
      </g>
      <Planta x={1060} y={piso - 10} s={0.9} />
      {/* piso y tapete */}
      <rect x={-400} y={piso} width={1880} height={900} fill="#5a3424" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-400} x2={1480} y1={piso + 40 + i * 70} y2={piso + 40 + i * 70} stroke="#000" strokeOpacity={0.25} strokeWidth={4} />)}
      <ellipse cx={540} cy={piso + 180} rx={560} ry={110} fill="#3f6fae" {...P} />
      <ellipse cx={540} cy={piso + 180} rx={460} ry={80} fill="none" stroke="#ffd23f" strokeWidth={8} strokeDasharray="20 16" />
      {children}
    </g>
  );
};

/** Sillón con cojines y costuras (frente a cámara) */
export const Sillon: React.FC<{ x?: number; y?: number; w?: number; c?: string }> = ({ x = 540, y = 1100, w = 840, c = '#8a4a6a' }) => {
  const cs = mix(c, '#000', 0.2), cl = mix(c, '#fff', 0.15);
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={380} rx={60} fill={c} {...P} />
      <rect x={x - w / 2 + 30} y={y + 20} width={w / 2 - 40} height={180} rx={30} fill={cl} {...P} strokeWidth={5} />
      <rect x={x + 10} y={y + 20} width={w / 2 - 40} height={180} rx={30} fill={cl} {...P} strokeWidth={5} />
      {[x - w / 4, x + w / 4].map((bx) => <circle key={bx} cx={bx} cy={y + 110} r={8} fill={cs} />)}
      <rect x={x - w / 2 - 60} y={y + 100} width={150} height={320} rx={50} fill={cs} {...P} />
      <rect x={x + w / 2 - 90} y={y + 100} width={150} height={320} rx={50} fill={cs} {...P} />
      <rect x={x - w / 2 + 120} y={y + 230} width={w - 240} height={150} rx={30} fill={cl} {...P} strokeWidth={5} />
      <path d={`M${x - w / 2 + 40},${y + 60} L${x - w / 2 + 120},${y + 40} L${x - w / 2 + 140},${y + 140} L${x - w / 2 + 60},${y + 160} Z`} fill="#ffd23f" {...P} strokeWidth={5} />
      <rect x={x - w / 2 - 30} y={y + 420} width={30} height={40} fill="#4a3428" {...P} strokeWidth={4} />
      <rect x={x + w / 2} y={y + 420} width={30} height={40} fill="#4a3428" {...P} strokeWidth={4} />
    </g>
  );
};

/** Consultorio: pared menta con azulejos, ventana con persiana, póster anatómico sin texto, vitrina, camilla, estetoscopio, planta */
export const Consultorio: React.FC<{ piso?: number; children?: React.ReactNode }> = ({ piso = 1420, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={piso + 300} fill="#2f6a66" />
      {Array.from({ length: 10 }).map((_, r) => Array.from({ length: 22 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 90 + 4} y={piso - 360 + r * 60 + 4} width={82} height={52} rx={6} fill="#3a7a74" opacity={r < 6 ? 0.9 : 0} />))}
      <rect x={-400} y={piso - 372} width={1880} height={16} fill="#5fa8a0" {...P} strokeWidth={4} />
      {/* ventana con persiana */}
      <g>
        <rect x={60} y={470} width={260} height={300} fill="#1b2a55" {...P} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={60} y={470 + i * 36} width={260} height={22} fill="#e8ecf4" stroke={INK} strokeWidth={3} />)}
        <line x1={300} y1={470} x2={300} y2={800} stroke={INK} strokeWidth={3} />
      </g>
      {/* póster anatómico */}
      <g transform="translate(560,470)">
        <rect x={-110} y={0} width={220} height={320} rx={8} fill="#f4f1ea" {...P} />
        <circle cx={0} cy={56} r={30} fill="#f1b38a" stroke={INK} strokeWidth={4} />
        <rect x={-46} y={90} width={92} height={130} rx={26} fill="#f1b38a" stroke={INK} strokeWidth={4} />
        <path d="M-8,120 q-24,-14 -24,10 q0,20 24,32 q24,-12 24,-32 q0,-24 -24,-10 Z" fill="#e8303a" stroke={INK} strokeWidth={3} />
        <ellipse cx={-22} cy={130} rx={12} ry={22} fill="#f59ac0" stroke={INK} strokeWidth={2} /><ellipse cx={22} cy={130} rx={12} ry={22} fill="#f59ac0" stroke={INK} strokeWidth={2} />
        <path d="M-20,180 q20,20 40,0" fill="none" stroke="#c88a50" strokeWidth={8} />
        <rect x={-40} y={220} width={30} height={80} rx={12} fill="#f1b38a" stroke={INK} strokeWidth={4} /><rect x={10} y={220} width={30} height={80} rx={12} fill="#f1b38a" stroke={INK} strokeWidth={4} />
      </g>
      {/* vitrina */}
      <g transform={`translate(800,${piso - 640})`}>
        <rect x={0} y={0} width={240} height={640} fill="#e8ecf4" {...P} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={14} y={30 + r * 160} width={212} height={140} fill="#bfe3f5" opacity={0.6} stroke={INK} strokeWidth={4} />
            {[0, 1, 2].map((k) => <g key={k}><rect x={34 + k * 64} y={100 + r * 160} width={40} height={60} rx={8} fill={['#ffd23f', '#ff8ac0', '#7ed957'][(k + r) % 3]} stroke={INK} strokeWidth={3} /><rect x={34 + k * 64} y={92 + r * 160} width={40} height={12} fill="#fff" stroke={INK} strokeWidth={3} /></g>)}
          </g>
        ))}
        <rect x={14} y={520} width={212} height={100} rx={8} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
      </g>
      {/* estetoscopio colgado */}
      <g transform="translate(400,560)">
        <circle r={8} fill="#c8ccd8" stroke={INK} strokeWidth={3} />
        <path d="M0,0 Q-40,60 -20,140 Q0,180 30,150 Q60,110 20,60" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M0,0 Q-40,60 -20,140 Q0,180 30,150 Q60,110 20,60" fill="none" stroke="#3a3a4a" strokeWidth={5} />
        <circle cx={-20} cy={150} r={18} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
      </g>
      <Planta x={-280} y={piso - 20} s={1} />
      <rect x={-400} y={piso} width={1880} height={900} fill="#16343a" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-400 + i * 180} x2={-400 + i * 180} y1={piso} y2={piso + 900} stroke="#fff" strokeOpacity={0.06} strokeWidth={6} />)}
      <ellipse cx={540} cy={piso + 40} rx={700} ry={40} fill="#000" opacity={0.18} />
      {children}
    </g>
  );
};

/** Interior del cuerpo: tejido rosado con red de vasos, células flotando y destellos. tono 0 rosa, 1 rojo cálido, 2 azul frío */
export const TejidoCuerpo: React.FC<{ tono?: number; frio?: number; children?: React.ReactNode }> = ({ tono = 0, frio = 0, children }) => {
  const f = useCurrentFrame();
  const id = 'tj' + uidOf(useId());
  const a = mix(mix('#8a2a4a', '#a8303a', tono), '#2a3a6a', frio), b = mix(mix('#2a0814', '#300808', tono), '#0b0e1e', frio);
  const vaso = mix('#c8404a', '#6a5ac0', frio), vasoL = mix('#ff7a80', '#9a8ae0', frio);
  return (
    <g>
      <defs><radialGradient id={id} cx="50%" cy="50%" r="70%"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient></defs>
      <rect x={-400} y={-300} width={1880} height={2600} fill={`url(#${id})`} />
      {/* fibras del tejido */}
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M-400,${-200 + i * 160} Q200,${-260 + i * 160 + Math.sin(i) * 60} 540,${-200 + i * 160} T1480,${-200 + i * 160}`} fill="none" stroke="#fff" strokeOpacity={0.05} strokeWidth={30} />)}
      {/* red de vasos */}
      {[
        'M-400,300 C0,260 200,520 520,460 S1000,300 1480,380',
        'M-400,1700 C100,1600 300,1820 640,1700 S1100,1500 1480,1640',
        'M120,-300 C160,200 40,500 180,900 S120,1500 220,2300',
        'M960,-300 C900,300 1040,700 900,1100 S1000,1700 920,2300',
        'M180,900 C300,980 400,900 520,1000', 'M900,1100 C800,1150 700,1080 600,1160',
        'M520,460 C560,560 480,640 540,720', 'M640,1700 C620,1600 700,1540 660,1440',
      ].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={INK} strokeWidth={i < 4 ? 46 : 26} strokeLinecap="round" opacity={0.6} />
          <path d={d} fill="none" stroke={vaso} strokeWidth={i < 4 ? 34 : 16} strokeLinecap="round" />
          <path d={d} fill="none" stroke={vasoL} strokeWidth={i < 4 ? 8 : 4} strokeLinecap="round" opacity={0.7} strokeDasharray="40 60" strokeDashoffset={-f * 3} />
        </g>
      ))}
      {/* células flotando */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = -200 + ((rnd(i) * 1500 + f * (0.3 + rnd(i + 1) * 0.6)) % 1500), y = -100 + rnd(i + 4) * 2100 + Math.sin(f / 20 + i) * 20;
        const r = 18 + rnd(i + 6) * 30;
        return <g key={i} opacity={0.35}><circle cx={x} cy={y} r={r} fill={mix('#ffb0c0', '#b0c8ff', frio)} stroke={INK} strokeWidth={3} /><circle cx={x + r * 0.2} cy={y - r * 0.1} r={r * 0.35} fill={mix('#c85a78', '#5a6ac0', frio)} /></g>;
      })}
      {/* destellos de luz */}
      {Array.from({ length: 10 }).map((_, i) => <circle key={'d' + i} cx={-300 + rnd(i + 20) * 1700} cy={-200 + ((rnd(i + 30) * 2400 - f * (0.5 + rnd(i) * 0.6)) % 2400 + 2400) % 2400} r={6 + rnd(i + 9) * 10} fill="#ffd0e0" opacity={0.18} />)}
      {children}
    </g>
  );
};

/** Patio de posada de noche: muro de adobe con arcos, papel picado, foquitos, farolitos, piñata, nochebuenas y mesa con ponche */
export const Posada: React.FC<{ piso?: number; children?: React.ReactNode; papelY?: number }> = ({ piso = 1440, children, papelY = 700 }) => {
  const f = useCurrentFrame();
  const cols = ['#ff5aa0', '#ffd23f', '#4ccf6a', '#3f7fe0', '#ff9a3c', '#8a7ae0'];
  const Papel: React.FC<{ y: number; off: number }> = ({ y, off }) => (
    <g>
      <path d={`M-400,${y} Q540,${y + 70} 1480,${y}`} fill="none" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 17 }).map((_, i) => {
        const x = -380 + i * 112, yy = y + 4 + Math.sin(Math.PI * ((x + 400) / 1880)) * 34;
        return (
          <g key={i} transform={`translate(${x},${yy}) rotate(${Math.sin(f / 10 + i + off) * 7})`}>
            <path d="M-46,0 L46,0 L46,96 L30,84 L15,96 L0,84 L-15,96 L-30,84 L-46,96 Z" fill={cols[(i + off) % 6]} stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={34} r={12} fill="#000" opacity={0.22} />
            <path d="M-26,60 l10,-10 l10,10 l10,-10 l10,10 l10,-10" fill="none" stroke="#000" strokeOpacity={0.22} strokeWidth={6} />
            <path d="M-34,14 l8,8 M26,14 l8,8" stroke="#000" strokeOpacity={0.22} strokeWidth={6} />
          </g>
        );
      })}
    </g>
  );
  return (
    <g>
      <CieloNoche luna={[880, 260]} a="#1a1438" b="#3a2a5a" />
      {/* muro de adobe con arcos */}
      <rect x={-400} y={papelY + 80} width={1880} height={piso - papelY} fill="#c8805a" {...P} />
      {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 170 + (r % 2) * 85} y={papelY + 100 + r * 60} width={150} height={44} rx={8} fill="#b8704a" opacity={0.55} />))}
      {[-160, 380, 920].map((ax) => (
        <g key={ax}>
          <path d={`M${ax - 150},${piso} L${ax - 150},${papelY + 360} A150,150 0 0 1 ${ax + 150},${papelY + 360} L${ax + 150},${piso} Z`} fill="#3a2040" {...P} />
          <path d={`M${ax - 150},${papelY + 360} A150,150 0 0 1 ${ax + 150},${papelY + 360}`} fill="none" stroke="#e8a07a" strokeWidth={14} />
          <circle cx={ax} cy={papelY + 400} r={90} fill="#ffb04a" opacity={0.08} />
        </g>
      ))}
      <LucesNavidad x0={-400} y0={papelY + 120} x1={1480} y1={papelY + 120} n={22} caida={40} />
      <Papel y={papelY - 220} off={2} />
      <Papel y={papelY} off={0} />
      <Pinata x={380} y={papelY + 470} s={0.55} cuerda={360} />
      {/* piso de barro */}
      <rect x={-400} y={piso} width={1880} height={900} fill="#7a4a2a" {...P} />
      {Array.from({ length: 10 }).map((_, r) => Array.from({ length: 10 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 200 + (r % 2) * 100} y={piso + 10 + r * 70} width={190} height={60} rx={6} fill="#8a5a32" opacity={0.6} />))}
      {[-300, 120, 700, 1100].map((fx, i) => <Farolito key={i} x={fx} y={piso + 30} s={0.9} seed={i} />)}
      <Nochebuena x={-160} y={piso + 20} s={0.9} />
      <Nochebuena x={1220} y={piso + 20} s={0.9} />
      {children}
    </g>
  );
};

/** Playa de verano con calor: cielo cálido, mar con olas, arena con conchas, palmeras, sombrilla y ondas de calor */
export const Playa: React.FC<{ horizonte?: number; children?: React.ReactNode }> = ({ horizonte = 1180, children }) => {
  const f = useCurrentFrame();
  const id = 'pl' + uidOf(useId());
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a4a" /><stop offset="0.6" stopColor="#ffc06a" /><stop offset="1" stopColor="#ffe0a0" /></linearGradient></defs>
      <rect x={-400} y={-300} width={1880} height={horizonte + 300} fill={`url(#${id})`} />
      {[0, 1].map((k) => { const cx = -300 + ((f * (0.5 + k * 0.3) + k * 700) % 1900); return <g key={k} transform={`translate(${cx},${600 + k * 160})`}><ellipse rx={90} ry={34} fill="#fff4e0" stroke={INK} strokeWidth={4} /><ellipse cx={50} cy={-20} rx={56} ry={34} fill="#fff4e0" /></g>; })}
      <rect x={-400} y={horizonte} width={1880} height={260} fill="#2fa8c8" {...P} />
      {Array.from({ length: 4 }).map((_, r) => <path key={r} d={Array.from({ length: 20 }).map((_, i) => `${i ? 'L' : 'M'}${-400 + i * 100},${horizonte + 40 + r * 55 + Math.sin(i + f / 10 + r) * 8}`).join(' ')} fill="none" stroke="#bfefff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
      <path d={`M-400,${horizonte + 250} Q540,${horizonte + 200 + Math.sin(f / 15) * 10} 1480,${horizonte + 250} L1480,2300 L-400,2300 Z`} fill="#f4d48a" {...P} />
      <path d={`M-400,${horizonte + 252} Q540,${horizonte + 202 + Math.sin(f / 15) * 10} 1480,${horizonte + 252}`} fill="none" stroke="#fff" strokeWidth={14} strokeDasharray="60 30" />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={horizonte + 330 + rnd(i + 3) * 500} r={4} fill="#c8a060" />)}
      {[[160, horizonte + 520], [880, horizonte + 640]].map(([sx, sy], i) => <path key={i} transform={`translate(${sx},${sy})`} d="M-20,0 Q0,-30 20,0 Z M-12,0 L0,-24 M12,0 L0,-24" fill="#ffb0a0" stroke={INK} strokeWidth={3} />)}
      {[[-120, 1], [1180, -1]].map(([px, sg], i) => (
        <g key={i} transform={`translate(${px},${horizonte + 420})`}>
          <path d={`M0,0 Q${sg * 40},-300 ${sg * 10},-620`} fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" />
          <path d={`M0,0 Q${sg * 40},-300 ${sg * 10},-620`} fill="none" stroke="#a8743a" strokeWidth={36} strokeLinecap="round" />
          {Array.from({ length: 6 }).map((_, k) => <path key={k} transform={`translate(${sg * 10},-620) rotate(${k * 60 + Math.sin(f / 20 + k) * 5})`} d="M0,0 Q100,-50 230,20 Q110,0 0,0 Z" fill={k % 2 ? '#3a9a3a' : '#4cba4a'} {...P} strokeWidth={5} />)}
          <circle cx={sg * 10} cy={-610} r={20} fill="#6a4a2a" {...P} strokeWidth={4} />
        </g>
      ))}
      {/* ondas de calor */}
      {Array.from({ length: 5 }).map((_, i) => <path key={'c' + i} d={`M${-100 + i * 280},${horizonte - 40 - ((f * 2 + i * 50) % 300)} q20,-20 0,-40 q-20,-20 0,-40`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" />)}
      {children}
    </g>
  );
};
