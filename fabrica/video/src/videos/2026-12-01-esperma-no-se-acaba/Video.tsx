/**
 * ¿Se está acabando el esperma? (2026-12-01) — 42,1 s + remate
 * Protagonista: el barbudo. Secundaria: la Dra. Lupe.
 * Los espermatozoides son «nadadores» caricatura (renacuajos con ojitos, gorro de natación o googles). Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef } from '../../lib/base';
import { Barbudo, Cabeza } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Reloj } from '../../lib/Escenarios';
import { Cifra, Corazones } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1317;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
const GORROS = ['#ff5a7a', '#ffd23f', '#3fb8a8', '#8a7ae0', '#ff9a3c', '#6ec8ff'];
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

// ---------- personajes y utilería propios de este video ----------
/** Hélice de ADN brillante (vertical, centrada en x,y) */
const Helice: React.FC<{ x: number; y: number; h?: number; w?: number; o?: number }> = ({ x, y, h = 70, w = 20, o = 1 }) => {
  const f = useCurrentFrame();
  const n = 16;
  const pa: string[] = [], pb: string[] = [];
  const rungs: React.ReactNode[] = [];
  for (let k = 0; k <= n; k++) {
    const t = k / n, yy = -h / 2 + t * h, a = t * Math.PI * 3 + f / 6;
    pa.push(`${Math.sin(a) * w},${yy}`); pb.push(`${-Math.sin(a) * w},${yy}`);
    if (k % 2 === 1) rungs.push(<line key={k} x1={Math.sin(a) * w} x2={-Math.sin(a) * w} y1={yy} y2={yy} stroke={k % 4 === 1 ? '#ffd23f' : '#7affd9'} strokeWidth={w * 0.28} strokeLinecap="round" />);
  }
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <ellipse rx={w * 2.2} ry={h * 0.7} fill="#9ff0ff" opacity={0.35 + Math.sin(f / 4) * 0.1} />
      {rungs}
      <polyline points={pa.join(' ')} fill="none" stroke={INK} strokeWidth={w * 0.5} strokeLinecap="round" />
      <polyline points={pa.join(' ')} fill="none" stroke="#ff8ad8" strokeWidth={w * 0.28} strokeLinecap="round" />
      <polyline points={pb.join(' ')} fill="none" stroke={INK} strokeWidth={w * 0.5} strokeLinecap="round" />
      <polyline points={pb.join(' ')} fill="none" stroke="#7affd9" strokeWidth={w * 0.28} strokeLinecap="round" />
    </g>
  );
};

/** Nadador: renacuajo caricatura (cabeza ovalada, colita ondulante, ojitos). Mira a la derecha. */
const Nadador: React.FC<{
  x: number; y: number; s?: number; rot?: number; gorro?: string; googles?: boolean; ojos?: Ojos; boca?: BocaN; seed?: number; vel?: number;
  adn?: number; tono?: string; mira?: [number, number]; sudor?: number; flip?: boolean;
}> = ({ x, y, s = 1, rot = 0, gorro, googles = false, ojos = 'normal', boca = 'sonrisa', seed = 0, vel = 1, adn = 0, tono = '#eef8ff', mira = [0.4, 0], sudor = 0, flip = false }) => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: 14 }).map((_, k) => {
    const t = k / 13;
    return `${(-62 - t * 230).toFixed(1)},${(Math.sin(t * 5 - f * 0.45 * vel + seed) * (5 + t * 30)).toFixed(1)}`;
  });
  const d = 'M' + pts.join(' L');
  const bob = Math.sin(f / 6 + seed) * 4;
  const ex = 22;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
      <path d={d} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={tono} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={-66} cy={0} rx={24} ry={19} fill="#bfe3f5" {...P} strokeWidth={5} />
      {adn > 0 && <circle r={120} fill="#9ff0ff" opacity={0.22 * adn} />}
      <ellipse cx={0} cy={0} rx={72} ry={58} fill={tono} {...P} />
      <path d="M-62,22 Q0,64 64,20 Q20,46 -62,22 Z" fill="#bfe3f5" />
      <ellipse cx={-26} cy={-30} rx={20} ry={9} fill="#fff" opacity={0.9} />
      {adn > 0 && <Helice x={-36} y={2} h={74} w={16} o={adn} />}
      {gorro && (
        <g>
          <path d="M-70,-12 A70,58 0 0 1 70,-12 Q0,-34 -70,-12 Z" fill={gorro} {...P} />
          <path d="M-44,-44 Q-10,-66 30,-58" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {googles && <line x1={-70} y1={2} x2={4} y2={2} stroke={INK} strokeWidth={10} strokeLinecap="round" />}
      <Ojitos x={ex} y={4} sep={20} r={15} tipo={ojos} piel={tono} mira={mira} />
      {googles && [ex - 20, ex + 20].map((gx) => <circle key={gx} cx={gx} cy={4} r={19} fill="#6ec8ff" fillOpacity={0.3} stroke="#ff5a7a" strokeWidth={6} />)}
      {googles && [ex - 20, ex + 20].map((gx) => <circle key={'c' + gx} cx={gx} cy={4} r={23} fill="none" stroke={INK} strokeWidth={3} />)}
      <Boquita x={ex} y={34} tipo={boca} w={12} />
      {sudor > 0 && <Gota x={-40} y={-50 + ((f * 1.6 + seed * 10) % 30)} s={0.8} o={sudor} />}
    </g>
  );
};

/** Silueta de joven (cabeza en 0,0) */
const Joven: React.FC<{ x: number; y: number; s?: number; c: string; seed?: number }> = ({ x, y, s = 1, c, seed = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 7 + seed)) * 6;
  const pelo = seed % 3;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s})`}>
      <path d="M-95,420 L-95,140 Q-95,70 -30,66 L30,66 Q95,70 95,140 L95,420 Z" fill={c} {...P} />
      <rect x={-18} y={40} width={36} height={34} fill={c} {...P} strokeWidth={5} />
      <circle r={62} fill={c} {...P} />
      {pelo === 0 && <path d="M-62,-6 Q-66,-74 0,-74 Q66,-74 62,-6 Q40,-44 0,-40 Q-40,-44 -62,-6 Z" fill="#1a1218" opacity={0.55} />}
      {pelo === 1 && <circle cx={0} cy={-70} r={30} fill="#1a1218" opacity={0.55} />}
      {pelo === 2 && <path d="M-64,-10 l10,-40 l14,22 l12,-36 l14,30 l14,-34 l12,30 l14,-22 l8,40 Q0,-30 -64,-10 Z" fill="#1a1218" opacity={0.55} />}
      <ellipse cx={-20} cy={-24} rx={18} ry={9} fill="#fff" opacity={0.18} />
    </g>
  );
};

/** Burbuja de pensamiento chica */
const Nube: React.FC<{ x: number; y: number; s?: number; desdeX: number; desdeY: number; children?: React.ReactNode }> = ({ x, y, s = 1, desdeX, desdeY, children }) => (
  <g>
    {[0.3, 0.6].map((k, i) => <circle key={i} cx={desdeX + (x - desdeX) * k} cy={desdeY + (y - desdeY) * k} r={(8 + i * 8) * s} fill="#fff" {...P} strokeWidth={4} />)}
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[[-50, 0, 48], [0, -24, 54], [50, 0, 48], [0, 26, 50]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" {...P} strokeWidth={5} />)}
      {[[-50, 0, 43], [0, -24, 49], [50, 0, 43], [0, 26, 45]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r} fill="#fff" />)}
      {children}
    </g>
  </g>
);

/** Flecha de gráfica que cae en picada (dentro de una burbuja) */
const FlechaCae: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-50,-30 L-20,-10 L0,-26 L40,30" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-50,-30 L-20,-10 L0,-26 L40,30" fill="none" stroke="#ff4a4a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20,30 L52,42 L48,8 Z" fill="#ff4a4a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/** Calavera (ícono de titular apocalíptico) */
const Calavera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-90,10 Q-100,-110 0,-110 Q100,-110 90,10 Q86,50 60,60 L60,96 L-60,96 L-60,60 Q-86,50 -90,10 Z" fill="#f4f1ea" {...P} />
    <ellipse cx={-38} cy={-4} rx={28} ry={32} fill={INK} />
    <ellipse cx={38} cy={-4} rx={28} ry={32} fill={INK} />
    <circle cx={-44} cy={-12} r={7} fill="#ff4a4a" /><circle cx={32} cy={-12} r={7} fill="#ff4a4a" />
    <path d="M0,36 L-12,56 L12,56 Z" fill={INK} />
    {[-36, -12, 12, 36].map((tx) => <line key={tx} x1={tx} x2={tx} y1={70} y2={96} stroke={INK} strokeWidth={5} />)}
  </g>
);

/** Sirena de alarma que gira */
const Sirena: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const on = Math.sin(f / 2) > 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {on && <path d="M0,-40 L-170,-140 L-170,60 Z" fill="#ff4a4a" opacity={0.25} />}
      {!on && <path d="M0,-40 L170,-140 L170,60 Z" fill="#ff4a4a" opacity={0.25} />}
      <rect x={-70} y={20} width={140} height={34} rx={8} fill="#4a4f66" {...P} />
      <path d="M-50,20 L-50,-40 Q-50,-90 0,-90 Q50,-90 50,-40 L50,20 Z" fill={on ? '#ff4a4a' : '#c8302a'} {...P} />
      <ellipse cx={-20} cy={-50} rx={10} ry={22} fill="#fff" opacity={0.5} />
    </g>
  );
};

/** Cigüeña volando con un bebé en un bulto */
const Ciguena: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 3.5) * 32;
  const ala = 'M0,0 C-40,-120 -160,-170 -230,-150 C-170,-96 -90,-34 0,0 Z';
  const sw = Math.sin(f / 7) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`rotate(${-a - 10},-10,-20)`}><path d={ala} transform="translate(-10,-20)" fill="#d8dce8" {...P} /></g>
      <path d="M-90,20 L-220,60 M-90,30 L-215,80" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M-90,20 L-220,60 M-90,30 L-215,80" stroke="#ff9a3c" strokeWidth={7} strokeLinecap="round" />
      <path d="M-100,-10 L-170,-30 L-160,20 Z" fill={INK} />
      <ellipse cx={0} cy={0} rx={115} ry={60} fill="#fff" {...P} />
      <path d="M80,-20 Q130,-50 175,-70" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" />
      <path d="M80,-20 Q130,-50 175,-70" fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" />
      <circle cx={182} cy={-74} r={36} fill="#fff" {...P} />
      <circle cx={192} cy={-82} r={9} fill={INK} /><circle cx={189} cy={-85} r={3} fill="#fff" />
      <path d="M210,-84 L340,-50 L212,-56 Z" fill="#ff9a3c" {...P} strokeWidth={5} />
      {/* bulto con bebé colgando del pico */}
      <g transform={`rotate(${sw},320,-52)`}>
        <path d="M320,-52 L290,40 M320,-52 L350,40" stroke={INK} strokeWidth={5} />
        <path d="M260,40 Q320,10 380,40 Q400,120 320,150 Q240,120 260,40 Z" fill="#9fd4ff" {...P} />
        <circle cx={320} cy={72} r={34} fill="#f1b38a" {...P} strokeWidth={5} />
        <path d="M304,68 q6,6 12,0 M326,68 q6,6 12,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M312,86 q8,6 16,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <circle cx={300} cy={82} r={6} fill="#f0857f" opacity={0.8} /><circle cx={340} cy={82} r={6} fill="#f0857f" opacity={0.8} />
      </g>
      <g transform={`rotate(${a},-10,-20)`}><path d={ala} transform="translate(-10,-20)" fill="#fff" {...P} /><path d="M-200,-150 C-170,-120 -150,-110 -120,-110" transform="translate(-10,-20)" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" /></g>
    </g>
  );
};

/** Pizarrón con gráfica. pts en coordenadas absolutas; prog 0-1 dibuja la línea. */
const Pizarra: React.FC<{ x0: number; y0: number; x1: number; y1: number; pts: [number, number][]; prog: number; color?: string }> = ({ x0, y0, x1, y1, pts, prog, color = '#3fb8a8' }) => {
  const d = 'M' + pts.map(([a, b]) => `${a},${b}`).join(' L');
  return (
    <g>
      <rect x={x0 - 18} y={y0 - 18} width={x1 - x0 + 36} height={y1 - y0 + 36} rx={18} fill="#8a5a3a" {...P} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={8} fill="#f4f6f8" {...P} strokeWidth={4} />
      {[1, 2, 3].map((k) => <line key={k} x1={x0 + 40} x2={x1 - 20} y1={y0 + ((y1 - y0) * k) / 4} y2={y0 + ((y1 - y0) * k) / 4} stroke="#d4dae2" strokeWidth={4} />)}
      <path d={`M${x0 + 40},${y0 + 30} L${x0 + 40},${y1 - 40} L${x1 - 20},${y1 - 40}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog} 2`} />
      <path d={d} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog} 2`} />
    </g>
  );
};
/** punto de una polilínea a fracción t (aprox. por segmentos iguales en x) */
const enLinea = (pts: [number, number][], t: number): [number, number] => {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = lens.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, t)) * tot;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]) { const k = d / lens[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
    d -= lens[i];
  }
  return pts[pts.length - 1];
};

/** Confeti: piezas que flotan (cae=0) o se desploman al piso (cae=1) */
const Confeti: React.FC<{ n?: number; y0?: number; piso?: number; cae?: number; x0?: number; x1?: number }> = ({ n = 40, y0 = 500, piso = 1750, cae = 0, x0 = 0, x1 = 1080 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + rnd(i) * (x1 - x0) + Math.sin(f / 8 + i) * 20 * (1 - cae);
        const flota = y0 + ((f * (1.5 + rnd(i + 2) * 2) + rnd(i + 4) * 900) % 900);
        const y = flota + (piso - 20 - rnd(i + 9) * 40 - flota) * cae;
        const c = GORROS[i % GORROS.length];
        return <rect key={i} x={-12} y={-6} width={24} height={12} rx={3} fill={c} stroke={INK} strokeWidth={3}
          transform={`translate(${x},${y}) rotate(${(f * (4 + rnd(i) * 6)) * (1 - cae) + i * 37})`} />;
      })}
    </g>
  );
};

/** Cigarro con brasa y humo */
const Cigarro: React.FC<{ x: number; y: number; s?: number; rot?: number; humo?: number; brasa?: boolean }> = ({ x, y, s = 1, rot = 0, humo = 1, brasa = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`rotate(${rot})`}>
        <rect x={-70} y={-12} width={140} height={24} rx={6} fill="#f4f1ea" {...P} strokeWidth={5} />
        <rect x={-70} y={-12} width={40} height={24} rx={6} fill="#e0a050" {...P} strokeWidth={5} />
        {brasa && <rect x={60} y={-12} width={14} height={24} rx={5} fill={Math.sin(f / 2) > 0 ? '#ff5a2a' : '#ffb03a'} {...P} strokeWidth={4} />}
      </g>
      {humo > 0 && [0, 1, 2, 3].map((k) => {
        const p = ((f + k * 15) % 60) / 60;
        return <circle key={k} cx={70 + Math.sin(p * 6 + k) * 30} cy={-20 - p * 300} r={18 + p * 40} fill="#b8bcc8" opacity={(1 - p) * 0.55 * humo} />;
      })}
    </g>
  );
};

/** Bote de basura */
const Bote: React.FC<{ x: number; y: number; s?: number; tapa?: number }> = ({ x, y, s = 1, tapa = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-80,0 L-64,200 L64,200 L80,0 Z" fill="#6a7a8a" {...P} />
    {[-30, 0, 30].map((k) => <line key={k} x1={k} x2={k * 0.85} y1={30} y2={180} stroke="#4a5868" strokeWidth={8} strokeLinecap="round" />)}
    <g transform={`rotate(${-tapa * 40},-90,-6)`}>
      <rect x={-92} y={-20} width={184} height={24} rx={10} fill="#8a9aaa" {...P} />
      <rect x={-22} y={-38} width={44} height={20} rx={8} fill="#8a9aaa" {...P} strokeWidth={4} />
    </g>
  </g>
);

/** Gorro de fiesta (en coordenadas de la cabeza) */
const GorroFiesta: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot},0,-160)`}>
    <path d="M-90,-150 L20,-380 L80,-170 Z" fill="#8a7ae0" {...P} />
    <path d="M-60,-212 L56,-250 M-30,-276 L40,-300" stroke="#ffd23f" strokeWidth={16} />
    <circle cx={20} cy={-384} r={24} fill="#ff5a7a" {...P} strokeWidth={5} />
  </g>
);

/** Globo que se desinfla */
const Globo: React.FC<{ x: number; y: number; c: string; aire?: number; seed?: number }> = ({ x, y, c, aire = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 10 + seed) * 6 * aire;
  const caida = (1 - aire) * 380;
  return (
    <g transform={`translate(${x},${y + caida}) rotate(${sw + (1 - aire) * 40 * (seed % 2 ? 1 : -1)})`}>
      <path d={`M0,${70 * aire + 10} q-20,80 10,${160 - caida * 0.3}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
      <ellipse cx={0} cy={0} rx={68 * (0.35 + 0.65 * aire)} ry={84 * (0.3 + 0.7 * aire)} fill={c} {...P} />
      <ellipse cx={-20 * aire} cy={-30 * aire} rx={14 * aire + 2} ry={24 * aire + 2} fill="#fff" opacity={0.45} />
    </g>
  );
};

/** Calendario de pared */
const Calendario: React.FC<{ x: number; y: number; s?: number; marca?: number }> = ({ x, y, s = 1, marca = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-280} y={-300} width={560} height={600} rx={22} fill="#f4f1ea" {...P} />
    <path d="M-280,-200 L-280,-278 Q-280,-300 -258,-300 L258,-300 Q280,-300 280,-278 L280,-200 Z" fill="#e8453a" {...P} />
    {[-160, -50, 50, 160].map((rx) => <rect key={rx} x={rx - 10} y={-330} width={20} height={60} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />)}
    {Array.from({ length: 35 }).map((_, i) => {
      const cx = -240 + (i % 7) * 70 + 10, cy = -170 + Math.floor(i / 7) * 92;
      return <rect key={i} x={cx} y={cy} width={56} height={74} rx={8} fill={i === 25 ? '#ffe08a' : '#e4e0d4'} stroke={i === 25 && marca > 0 ? '#e8453a' : 'none'} strokeWidth={8} />;
    })}
  </g>
);

/** Bandera danesa (sin texto) */
const Bandera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 5) * 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-10} y={-20} width={16} height={260} rx={6} fill="#c8a060" {...P} strokeWidth={4} />
      <path d={`M6,-10 Q90,${-10 + w} 180,-10 L180,110 Q90,${110 + w} 6,110 Z`} fill="#d8303a" {...P} />
      <path d={`M60,-10 L84,-10 L84,110 L60,110 Z M6,38 Q90,${38 + w} 180,38 L180,62 Q90,${62 + w} 6,62 Z`} fill="#fff" />
    </g>
  );
};

/** Meteorito con estela */
const Meteoro: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-15)`}>
    <path d="M0,-40 L260,-20 L260,20 L0,40 Z" fill="#ffb03a" opacity={0.5} />
    <path d="M0,-24 L180,-8 L180,8 L0,24 Z" fill="#ffe08a" opacity={0.7} />
    <circle r={46} fill="#8a6a5a" {...P} />
    <circle cx={-14} cy={-10} r={10} fill="#6a4a3a" /><circle cx={14} cy={14} r={8} fill="#6a4a3a" />
  </g>
);

/** Portapapeles con gráfica y estrellita de "nuevo" */
const Datos: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 9) * 4})`}>
      <rect x={-110} y={-140} width={220} height={280} rx={16} fill="#c8925a" {...P} />
      <rect x={-90} y={-110} width={180} height={230} rx={8} fill="#fff" {...P} strokeWidth={4} />
      <rect x={-40} y={-158} width={80} height={36} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
      {[[-60, 50], [-20, 80], [20, 70], [60, 110]].map(([bx, h], i) => <rect key={i} x={bx - 14} y={90 - h} width={28} height={h} fill={['#3fb8a8', '#6ec8ff', '#3fb8a8', '#7ed957'][i]} stroke={INK} strokeWidth={4} />)}
      <line x1={-80} x2={80} y1={92} y2={92} stroke={INK} strokeWidth={5} />
      <g transform={`translate(96,-120) rotate(${f * 4}) scale(${1 + Math.sin(f / 3) * 0.12})`}>
        <path d="M0,-44 L12,-12 L44,-12 L18,8 L28,40 L0,20 L-28,40 L-18,8 L-44,-12 L-12,-12 Z" fill="#ffd23f" {...P} strokeWidth={5} />
      </g>
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Tu esperma no se está acabando, y hay datos nuevos.
  const f = useCurrentFrame();
  const s = f < 8 ? ip(f, [0, 8], [0.85, 1.32]) : ip(f, [8, 105], [1.32, 1.16]);
  const alivio = f > 34;
  const datos = pop(f, 62);
  const [sx, sy] = f < 14 ? shake(f, 10) : [0, 0];
  return (
    <Stage fondo="noche">
      <Cam cx={540 + sx} cy={1090 + sy} s={s}>
        {[0, 1, 2].map((i) => <Nadador key={i} x={-260 + ((f * 13 + i * 560) % 1700)} y={[780, 880, 830][i]} s={0.55} gorro={GORROS[i]} seed={i} vel={1.6} />)}
        <Barbudo x={540} y={1390} cabeza={{ boca: alivio ? 'grande' : 'o', cejas: alivio ? 'arriba' : 'preocupado', sudor: alivio ? 0 : 1, mira: alivio ? [0, 0] : [-0.7, -0.2] }}
          brazoI={alivio ? { e: [-260, 20], m: [-300, -190], mano: 'puño' } : { e: [-240, 180], m: [-160, 260] }}
          brazoD={datos > 0 ? { e: [250, 160], m: [250, 40] } : { e: [240, 180], m: [160, 260] }} />
        {datos > 0 && <Datos x={800} y={1400} s={0.95 * datos} />}
        {[0, 1].map((i) => <Nadador key={'f' + i} x={1400 - ((f * 16 + i * 800) % 1800)} y={[1520, 1590][i]} s={0.6} flip googles={i === 0} gorro={i ? GORROS[3] : undefined} ojos="feliz" boca="grande" seed={i + 4} vel={1.8} />)}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que casi todos creen lo contrario.
  const f = useCurrentFrame();
  const cols = ['#3a4a7a', '#5a3a6a', '#2f5a5a', '#6a4a3a', '#4a3a5a', '#3a5a4a'];
  const contra = f > 72;
  const mira: [number, number] = contra ? [0, 0] : [Math.sin(f / 12) > 0 ? -0.9 : 0.9, -0.4];
  return (
    <Stage fondo="grisMorado">
      <Cam cx={ip(f, [0, 100], [500, 580])} cy={1100} s={ip(f, [0, 100], [1.0, 1.1])}>
        {[0, 1, 2, 3, 4, 5].map((i) => <Joven key={i} x={110 + i * 172} y={960} s={0.85} c={cols[i]} seed={i} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const p = pop(f, 6 + i * 6);
          return p > 0 ? <g key={'n' + i} opacity={Math.min(1, p)}><Nube x={110 + i * 172} y={760} s={0.72 * p} desdeX={110 + i * 172} desdeY={880}><FlechaCae s={0.9} /></Nube></g> : null;
        })}
        {[0, 1, 2, 3].map((i) => <Joven key={'d' + i} x={[90, 260, 820, 990][i]} y={1120} s={1} c={cols[(i + 3) % 6]} seed={i + 7} />)}
        <Barbudo x={540} y={1380} s={0.9} cabeza={{ boca: contra ? 'culpable' : 'o', cejas: contra ? 'arriba' : 'preocupado', sudor: 1, mira }}
          brazoI={contra ? { e: [-250, 60], m: [-330, -60] } : { e: [-240, 180], m: [-160, 260] }}
          brazoD={contra ? { e: [250, 60], m: [330, -60] } : { e: [240, 180], m: [160, 260] }} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Durante años se dijo que los conteos caían en picada,
  const f = useCurrentFrame();
  const ent = ip(f, [0, 20], [0, 1]);
  const prog = lin(f, [22, 74], [0, 1]);
  const pts: [number, number][] = [[250, 1070], [340, 1100], [400, 1080], [480, 1150], [560, 1130], [640, 1230], [720, 1260], [820, 1370]];
  const [tx, ty] = enLinea(pts, prog);
  const crash = f > 74 ? shake(f, 14 * Math.exp(-(f - 74) / 8)) : [0, 0];
  return (
    <Stage fondo="calor">
      <Cam cx={540 + crash[0]} cy={1080 + crash[1]} s={ip(f, [20, 94], [1.0, 1.1])}>
        <g transform={`translate(540,1080) rotate(${(1 - ent) * 720 - 3}) scale(${0.08 + ent * 0.92}) translate(-540,-1080)`}>
          <rect x={150} y={570} width={780} height={1040} rx={10} fill="#000" opacity={0.25} transform="translate(16,16)" />
          <rect x={150} y={570} width={780} height={1040} rx={10} fill="#f2ecdc" {...P} />
          <rect x={190} y={600} width={700} height={70} rx={8} fill="#2a2228" />
          <rect x={190} y={684} width={700} height={8} fill="#2a2228" />
          <Calavera x={330} y={830} s={0.9} />
          <Sirena x={760} y={860} s={0.95} />
          {[0, 1].map((k) => <rect key={k} x={470} y={760 + k * 50} width={k ? 120 : 160} height={22} rx={8} fill="#b8b0a0" opacity={0} />)}
          <rect x={200} y={980} width={680} height={430} rx={10} fill="#fff8ea" {...P} strokeWidth={4} />
          <path d="M240,1010 L240,1380 L860,1380" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d={'M' + pts.map(([a, b]) => `${a},${b}`).join(' L')} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog} 2`} />
          <path d={'M' + pts.map(([a, b]) => `${a},${b}`).join(' L')} fill="none" stroke="#ff4a4a" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog} 2`} />
          {prog > 0.02 && <circle cx={tx} cy={ty} r={14} fill="#ff4a4a" {...P} strokeWidth={4} />}
          {f > 74 && <path transform={`translate(830,1370) scale(${pop(f, 74)})`} d="M0,-60 L14,-20 L56,-30 L26,4 L52,40 L10,24 L0,64 L-12,24 L-52,40 L-26,4 L-56,-30 L-14,-20 Z" fill="#ffd23f" {...P} strokeWidth={5} />}
          {[0, 1, 2].map((k) => <rect key={k} x={200} y={1440 + k * 44} width={k === 2 ? 420 : 680} height={22} rx={8} fill="#c8c0b0" />)}
        </g>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // y que la humanidad se quedaría sin bebés.
  const f = useCurrentFrame();
  const t = ip(f, [0, 80], [0, 1], (x) => x);
  return (
    <Stage fondo="noche" bokeh={false}>
      {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={480 + rnd(i + 3) * 700} r={3 + rnd(i + 5) * 4} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />)}
      <Cam cx={540} cy={1080} s={ip(f, [0, 80], [1.08, 0.98])}>
        <circle cx={850} cy={640} r={110} fill="#fff2c0" {...P} />
        <circle cx={810} cy={610} r={22} fill="#e8d8a0" /><circle cx={880} cy={690} r={14} fill="#e8d8a0" />
        <Ciguena x={360 + t * 480} y={1060 - t * 360} s={1.2 - t * 0.45} />
        {/* casitas */}
        <path d="M0,1520 L0,1400 L120,1320 L240,1400 L240,1440 L380,1360 L520,1440 L520,1400 L660,1300 L800,1400 L800,1440 L940,1360 L1080,1440 L1080,1520 Z" fill="#141a30" {...P} />
        {[[90, 1420], [400, 1430], [660, 1380], [960, 1440]].map(([wx, wy], i) => <rect key={i} x={wx} y={wy} width={44} height={44} rx={6} fill="#ffd23f" opacity={0.8} />)}
        <rect x={0} y={1520} width={1080} height={300} fill="#1e2440" />
        {/* cuna vacía */}
        <g transform="translate(540,1540)">
          <path d="M-190,-40 L190,-40 L170,90 L-170,90 Z" fill="#c8925a" {...P} />
          {[-140, -90, -40, 10, 60, 110].map((bx) => <rect key={bx} x={bx} y={-130} width={18} height={92} rx={8} fill="#e0b080" {...P} strokeWidth={4} />)}
          <rect x={-200} y={-150} width={400} height={26} rx={12} fill="#e0b080" {...P} strokeWidth={5} />
        </g>
        <Nadador x={260} y={1600} s={0.55} rot={-30} ojos="normal" boca="triste" mira={[0.6, -1]} gorro={GORROS[2]} seed={2} />
        <Nadador x={830} y={1610} s={0.55} rot={30} flip ojos="normal" boca="triste" mira={[0.6, -1]} googles seed={5} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Ahora, un estudio danés revisó a más de ocho mil jóvenes
  const f = useCurrentFrame();
  const cols = ['#3a4a7a', '#5a3a6a', '#2f5a5a', '#6a4a3a', '#4a3a5a', '#3a5a4a', '#5a4a2a'];
  const ban = pop(f, 44);
  const cifra = pop(f, 86);
  const wob = Math.sin(f / 5) * 12;
  return (
    <Stage fondo="verdoso">
      <Cam cx={ip(f, [0, 116], [540, 590])} cy={1100} s={ip(f, [0, 116], [1.0, 1.08])}>
        {ban > 0 && <Bandera x={860} y={560} s={0.9 * ban} />}
        {Array.from({ length: 10 }).map((_, i) => {
          const x = 1300 - ((f * 6 + i * 160) % 1600);
          return <Joven key={i} x={x} y={1010} s={0.85} c={cols[i % cols.length]} seed={i} />;
        })}
        <Persona r={LUPE} x={265} y={1340} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }}
          brazoI={{ e: [-220, 200], m: [-140, 300] }} brazoD={{ e: [200, -20], m: [280, -200], mano: 'puño' }} />
        {/* lupa */}
        <g transform={`translate(${470},${1170}) rotate(${wob * 0.2})`}>
          <line x1={0} y1={0} x2={100} y2={-120} stroke={INK} strokeWidth={34} strokeLinecap="round" />
          <line x1={0} y1={0} x2={100} y2={-120} stroke="#8a5a3a" strokeWidth={22} strokeLinecap="round" />
          <circle cx={170} cy={-200} r={100} fill="#cfeaff" fillOpacity={0.3} stroke={INK} strokeWidth={26} />
          <circle cx={170} cy={-200} r={100} fill="none" stroke="#c8ccd8" strokeWidth={14} />
          <path d="M110,-250 Q140,-280 180,-282" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
        </g>
        {cifra > 0 && <Cifra x={520} y={760} texto="8 320" s={0.85 * cifra} />}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // durante veintiséis años.
  const f = useCurrentFrame();
  const n = Math.round(ip(f, [4, 40], [1, 26], (x) => x));
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1100} s={ip(f, [0, 60], [0.95, 1.08])}>
        <Calendario x={500} y={1200} s={0.9} marca={f > 40 ? 1 : 0} />
        {Array.from({ length: 6 }).map((_, k) => {
          const t0 = k * 6, p = lin(f, [t0, t0 + 14], [0, 1]);
          if (p <= 0 || p >= 1) return null;
          return (
            <g key={k} transform={`translate(${500 + p * 520},${1050 - p * 380}) rotate(${p * 160}) scale(${0.9 - p * 0.4})`} opacity={1 - p}>
              <rect x={-250} y={-150} width={500} height={420} rx={14} fill="#f4f1ea" {...P} />
              {[0, 1, 2].map((r) => <rect key={r} x={-200} y={-90 + r * 110} width={400} height={60} rx={8} fill="#e4e0d4" />)}
            </g>
          );
        })}
        <Reloj x={880} y={1560} r={90} hora={f * 0.37} ojos="feliz" />
        <Cifra x={500} y={790} texto={String(n)} s={1.1 + (f > 40 ? pop(f, 40) * 0.15 - 0.15 * lin(f, [40, 55], [0, 1]) : 0)} />
      </Cam>
    </Stage>
  );
};

const LINEA_PLANA: [number, number][] = [[150, 930], [210, 915], [270, 940], [330, 922], [390, 935], [450, 918], [510, 930], [570, 924], [640, 932]];
const P7: React.FC = () => { // ¿El resultado? La concentración casi no cambió,
  const f = useCurrentFrame();
  const telon = ip(f, [8, 28], [0, 1]);
  const prog = lin(f, [32, 85], [0, 1]);
  const [tx, ty] = enLinea(LINEA_PLANA, prog);
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 97], [520, 500])} cy={1080} s={ip(f, [0, 97], [1.0, 1.1])}>
        <rect x={150} y={1200} width={24} height={420} fill="#6a4a2a" {...P} /><rect x={620} y={1200} width={24} height={420} fill="#6a4a2a" {...P} />
        <Pizarra x0={100} y0={640} x1={700} y1={1210} pts={LINEA_PLANA} prog={prog} />
        <line x1={150} x2={680} y1={928} y2={928} stroke="#3fb8a8" strokeWidth={5} strokeDasharray="14 14" opacity={0.6} />
        {prog > 0.02 && <Nadador x={tx} y={ty - 40} s={0.4} gorro={GORROS[1]} ojos="normal" boca="o" seed={1} />}
        {/* telón */}
        {telon < 1 && <g transform={`translate(0,${640 - 18}) scale(1,${1 - telon}) translate(0,${-(640 - 18)})`}>
          <rect x={82} y={622} width={636} height={606} fill="#c8302a" {...P} />
          {[160, 260, 360, 460, 560, 660].map((cx) => <path key={cx} d={`M${cx},630 L${cx},1220`} stroke="#9a2020" strokeWidth={14} />)}
        </g>}
        <Persona r={LUPE} x={840} y={1380} s={0.82} cabeza={{ boca: f < 30 ? 'o' : 'sonrisa', cejas: f < 30 ? 'picaro' : 'arriba', mira: [-1, -0.2] }}
          brazoI={{ e: [-190, -40], m: [-300, -170], mano: 'señala', rot: -60 }} brazoD={{ e: [220, 200], m: [150, 300] }} />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // y hasta subió un poquito.
  const f = useCurrentFrame();
  const pts: [number, number][] = [[130, 1010], [230, 995], [330, 1015], [430, 1000], [530, 1012], [640, 1000], [760, 1004], [860, 960], [950, 930]];
  const prog = lin(f, [0, 26], [0.68, 1]);
  const [tx, ty] = enLinea(pts, prog);
  const fin = f > 26;
  const salta = fin ? Math.abs(Math.sin((f - 26) / 4)) * 50 : 0;
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 54], [540, 660])} cy={ip(f, [0, 54], [1080, 1040])} s={ip(f, [0, 54], [1.0, 1.15])}>
        <Pizarra x0={60} y0={620} x1={1020} y1={1320} pts={pts} prog={prog} color="#7ed957" />
        {fin && <g transform={`translate(950,${830 - salta * 0.2}) scale(${pop(f, 26)})`}>
          <path d="M-30,40 L-30,0 L-56,0 L0,-60 L56,0 L30,0 L30,40 Z" fill="#7ed957" {...P} />
        </g>}
        <Nadador x={tx} y={ty - 50 - salta} s={0.5} rot={fin ? -20 : 0} gorro={GORROS[1]} ojos={fin ? 'feliz' : 'normal'} boca="grande" seed={1} vel={2} />
        {fin && <Corazones x={tx} y={ty - 80} n={4} />}
        <g transform={`translate(${ip(f, [0, 14], [1250, 860])},1470) rotate(-12) scale(0.7)`}>
          <Cabeza boca="grande" cejas="arriba" mira={[-0.6, -0.8]} />
        </g>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Ojo: no todo es fiesta.
  const f = useCurrentFrame();
  const baja = ip(f, [18, 40], [0, 1]);
  const serio = f > 22;
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={ip(f, [0, 66], [1240, 1210])} s={ip(f, [0, 66], [1.2, 1.38])}>
        <Globo x={230} y={1000} c="#ff5a7a" aire={1 - baja} seed={1} />
        <Globo x={850} y={980} c="#ffd23f" aire={1 - baja} seed={2} />
        <Barbudo x={540} y={1500} cabeza={{ boca: serio ? 'plana' : 'grande', cejas: serio ? 'preocupado' : 'arriba', mira: serio ? [0, 0] : [0.5, -0.5], sudor: serio ? 0.8 : 0 }}
          brazoI={serio ? { e: [-240, 180], m: [-160, 260] } : { e: [-260, 0], m: [-300, -180], mano: 'abierta' }}
          brazoD={serio ? { e: [240, 180], m: [160, 260] } : { e: [260, 0], m: [300, -180], mano: 'abierta' }} />
        <g transform="translate(540,1300)"><GorroFiesta rot={-8 - baja * 30} /></g>
        <Confeti n={46} y0={850} piso={1610} cae={baja} />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Más de un tercio tenía algún valor por debajo de lo ideal.
  const f = useCurrentFrame();
  const g = ip(f, [0, 26], [0, 1]);
  const alto = [640, 620, 380];
  const xs = [280, 540, 800];
  const aviso = f > 50;
  return (
    <Stage fondo="noche">
      <Cam cx={ip(f, [40, 108], [540, 600])} cy={1100} s={ip(f, [0, 108], [1.0, 1.08])}>
        <rect x={150} y={1580} width={780} height={20} rx={8} fill="#4a4f66" {...P} />
        {xs.map((x, i) => {
          const h = alto[i] * g;
          const c = i < 2 ? '#7ed957' : '#ff9a3c';
          return (
            <g key={i}>
              {i === 2 && aviso && <rect x={x - 100} y={1580 - h - 140} width={200} height={h + 160} rx={30} fill="none" stroke="#ff4a4a" strokeWidth={10} strokeDasharray="22 14" strokeDashoffset={f * 2} />}
              <rect x={x - 70} y={1580 - h} width={140} height={h} rx={16} fill={c} {...P} />
              <rect x={x - 50} y={1580 - h + 16} width={22} height={Math.max(0, h - 32)} rx={10} fill="#fff" opacity={0.3} />
              <Nadador x={x} y={1580 - h - 50} s={0.5} rot={-90} gorro={GORROS[i + 2]} ojos={i < 2 ? 'feliz' : 'normal'} boca={i < 2 ? 'grande' : 'triste'}
                sudor={i === 2 ? 1 : 0} seed={i} mira={[0, 0.6]} />
            </g>
          );
        })}
        <line x1={150} x2={930} y1={1010} y2={1010} stroke="#fff" strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={-f * 2} opacity={0.85} />
        <circle cx={140} cy={1010} r={22} fill="#7ed957" {...P} strokeWidth={5} />
        <Cifra x={540} y={780} texto="1/3" s={1.0 * pop(f, 16)} />
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Y contar no lo es todo: también importa qué tan bien nadan y
  const f = useCurrentFrame();
  const carrera = Math.max(0, f - 52);
  const cuenta = 8300 + Math.min(20, Math.floor(f / 2.4));
  const encoge = f > 50;
  const pos = (v: number) => 150 + carrera * v;
  return (
    <Stage colores={['#1e4a6a', '#08141e']}>
      <Cam cx={ip(f, [50, 108], [540, 660])} cy={1150} s={ip(f, [0, 108], [1.0, 1.06])}>
        <Persona r={LUPE} x={260} y={930} s={0.62} cabeza={{ boca: encoge ? 'sonrisa' : 'plana', cejas: encoge ? 'arriba' : 'cansado', mira: encoge ? [0.3, 0] : [0.8, 0.6] }}
          brazoI={encoge ? { e: [-230, -40], m: [-300, -200] } : { e: [-220, 200], m: [-140, 300] }}
          brazoD={encoge ? { e: [230, -40], m: [300, -200] } : { e: [220, 60], m: [240, -120], mano: 'puño' }} />
        {!encoge && <g transform={`translate(${260 + 240 * 0.62},${930 - 120 * 0.62 - 30})`}>
          <rect x={-26} y={-34} width={52} height={50} rx={12} fill="#c8ccd8" {...P} strokeWidth={5} />
          <rect x={-10} y={-50 + (f % 5 < 2 ? 6 : 0)} width={20} height={18} rx={5} fill="#ff5a7a" {...P} strokeWidth={4} />
        </g>}
        {/* contador */}
        <g opacity={encoge ? lin(f, [50, 62], [1, 0]) : 1}><Cifra x={760} y={760} texto={`${String(cuenta).slice(0, 1)} ${String(cuenta).slice(1)}`} s={0.62} /></g>
        {/* alberca */}
        <rect x={-200} y={890} width={1600} height={30} fill="#f4f6f8" {...P} />
        <rect x={-200} y={920} width={1600} height={800} fill="#2f8fd0" {...P} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-200 + ((i * 230 + f * 3) % 1700)},${980 + (i % 4) * 200} q30,-14 60,0 t60,0`} fill="none" stroke="#9fd8ff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
        {[1120, 1320, 1520].map((ly) => (
          <g key={ly}>{Array.from({ length: 34 }).map((_, k) => <circle key={k} cx={-200 + k * 48} cy={ly} r={13} fill={k % 2 ? '#ff4a4a' : '#fff'} stroke={INK} strokeWidth={3} />)}</g>
        ))}
        <Nadador x={pos(17)} y={1020} s={0.5} googles ojos={carrera > 0 ? 'enojo' : 'normal'} boca={carrera > 0 ? 'grande' : 'sonrisa'} seed={1} vel={carrera > 0 ? 2.5 : 1} />
        <Nadador x={pos(14)} y={1220} s={0.5} gorro={GORROS[0]} ojos={carrera > 0 ? 'feliz' : 'normal'} boca="grande" seed={2} vel={carrera > 0 ? 2.2 : 1} />
        <Nadador x={pos(5)} y={1420 + Math.sin(carrera / 4) * 50} rot={Math.cos(carrera / 4) * 30} s={0.5} gorro={GORROS[1]} ojos={carrera > 0 ? 'susto' : 'normal'} boca="o" seed={3} vel={carrera > 0 ? 1.5 : 1} />
        <Nadador x={260 + (carrera > 0 ? Math.cos(carrera / 6) * 90 : 0)} y={1610 + (carrera > 0 ? Math.sin(carrera / 6) * 40 : 0)} rot={carrera > 0 ? (carrera / 6) * 57 + 90 : 0} s={0.45}
          gorro={GORROS[3]} ojos={carrera > 0 ? 'sueño' : 'normal'} boca="o" seed={4} />
        {carrera > 0 && [0, 1].map((k) => <circle key={k} cx={pos(k ? 14 : 17) - 160 - ((f * 5) % 40)} cy={k ? 1200 : 1000} r={10 + (f % 6)} fill="#fff" opacity={0.6} />)}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // qué tan sano viene su material genético.
  const f = useCurrentFrame();
  const adn = lin(f, [6, 22], [0, 1]) * (f > 38 ? 1.25 : 1);
  return (
    <Stage colores={['#3a2a7a', '#0a0618']}>
      <g opacity={0.25 * lin(f, [30, 45], [0, 1])}>
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M640,1150 L600,-200 L680,-200 Z" fill="#9ff0ff" transform={`rotate(${i * 30 + f * 0.8},640,1150)`} />)}
      </g>
      <Cam cx={ip(f, [0, 83], [560, 660])} cy={1150} s={ip(f, [0, 83], [0.92, 1.12])}>
        <Nadador x={680} y={1150} s={2.5} adn={Math.min(1, adn)} gorro={GORROS[2]} ojos={f > 38 ? 'feliz' : 'normal'} boca="grande" seed={2} vel={0.8} mira={[0.6, -0.3]} />
        {Array.from({ length: 10 }).map((_, i) => {
          const p = ((f * 1.3 + i * 11) % 45) / 45;
          const a = (i / 10) * Math.PI * 2;
          const r = 170 + p * 160;
          return <path key={i} transform={`translate(${640 + Math.cos(a) * r},${1150 + Math.sin(a) * r * 0.8}) scale(${(1 - p) * 0.9}) rotate(${f * 5})`} d="M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} opacity={lin(f, [8, 20], [0, 1])} />;
        })}
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Así que tranquilo: nadie se va a extinguir...
  const f = useCurrentFrame();
  const calma = f > 24;
  const mira = f > 45;
  const puff = lin(f, [26, 56], [0, 1]);
  return (
    <Stage fondo="noche">
      {f > 58 && f < 96 && <Meteoro x={ip(f, [58, 96], [1300, -300], (x) => x)} y={ip(f, [58, 96], [530, 600], (x) => x)} s={0.9} />}
      <Cam cx={540} cy={ip(f, [0, 98], [1230, 1260])} s={ip(f, [0, 98], [1.12, 1.42])}>
        <Barbudo x={540} y={1480} inclina={calma && !mira ? -6 : 0}
          cabeza={{ boca: calma ? (mira ? 'grande' : 'sonrisa') : 'ondulada', cejas: calma ? (mira ? 'arriba' : 'normal') : 'preocupado', sudor: calma ? 0 : 1,
            dormido: calma && !mira, mira: calma ? [0, 0] : [0.8, -0.3] }}
          brazoI={{ e: [-240, 180], m: [-160, 260] }}
          brazoD={calma ? { e: [200, 240], m: [40, 160] } : { e: [240, 180], m: [160, 260] }} />
        {puff > 0 && puff < 1 && <g opacity={1 - puff}>{[0, 1, 2].map((k) => <circle key={k} cx={540 - 60 - puff * 220 - k * 40} cy={1400 - puff * 60 + k * 10} r={30 + puff * 40 - k * 6} fill="#dfe8ff" stroke={INK} strokeWidth={4} />)}</g>}
        <Nadador x={210} y={1640} s={0.5} gorro={GORROS[4]} ojos="feliz" boca="grande" seed={1} rot={-15} />
        <Nadador x={880} y={1650} s={0.5} flip googles ojos="feliz" boca="grande" seed={3} rot={15} />
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // pero tus nadadores sí agradecen
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={ip(f, [0, 64], [560, 620])} cy={1150} s={ip(f, [0, 64], [1.05, 1.18])}>
        <Barbudo x={470} y={1460} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [1, 0.5], sudor: 0.6 }}
          brazoI={{ e: [-240, 180], m: [-160, 260] }} brazoD={{ e: [270, 150], m: [200, -40] }} />
        <Cigarro x={720} y={1410} s={1} rot={-20} />
        {[[870, 1030], [900, 1260], [800, 1520]].map(([x, y], i) => {
          const [sx, sy] = shake(f + i * 7, 6, i);
          return (
            <g key={i}>
              <Nadador x={x + sx} y={y + sy} s={0.5} flip gorro={GORROS[i]} googles={i === 1} ojos="cerrados" boca="o" seed={i} sudor={1} />
              <circle cx={x - 20 + Math.sin(f / 5 + i) * 20} cy={y - 60} r={36 + Math.sin(f / 6 + i) * 8} fill="#a8b89a" opacity={0.5} />
            </g>
          );
        })}
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // que dejes el cigarro.
  const f = useCurrentFrame();
  const t = lin(f, [6, 22], [0, 1]);
  const cigX = 720 + t * 160, cigY = 1410 - Math.sin(t * Math.PI) * 220 + t * 160;
  const fiesta = f > 22;
  const guino = f > 46;
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={ip(f, [18, 85], [1180, 1250])} s={ip(f, [18, 85], [1.0, 1.32])}>
        {fiesta && [[230, 1020], [860, 1000], [170, 1300], [930, 1260]].map(([x, y], i) => {
          const b = Math.abs(Math.sin(f / 4 + i)) * 40;
          return <Nadador key={i} x={x} y={y - b} s={0.45 * pop(f, 22 + i * 3)} rot={-30 + Math.sin(f / 5 + i) * 20} flip={x > 540} gorro={GORROS[i]} googles={i === 1}
            ojos="feliz" boca="grande" seed={i} vel={2} />;
        })}
        <Barbudo x={540} y={1450} cabeza={{ boca: fiesta ? 'grande' : 'plana', cejas: fiesta ? 'arriba' : 'enojo', mira: fiesta ? [0, 0] : [1, 0.5], ojoGuino: guino }}
          brazoI={fiesta ? { e: [-260, 20], m: [-300, -170], mano: 'puño' } : { e: [-240, 180], m: [-160, 260] }}
          brazoD={t < 0.3 ? { e: [270, 150], m: [200, -40] } : { e: [280, 60], m: [380, -40], mano: 'abierta' }} />
        <Bote x={880} y={1520} s={0.85} tapa={t > 0.6 && f < 30 ? 1 : 0} />
        {f < 24 && <Cigarro x={cigX} y={cigY} s={0.8} rot={t * 400 - 20} humo={1 - t} brasa={t < 0.8} />}
        {fiesta && <Corazones x={280} y={1320} n={4} />}{fiesta && <Corazones x={820} y={1300} n={4} />}
        {fiesta && <Confeti n={30} y0={900} piso={1900} cae={0} />}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [105, P2, 'barrido'], [205, P3, 'destello'], [298, P4, 'barrido'], [378, P5, 'iris'], [494, P6, 'fundido'], [554, P7, 'zoom'], [651, P8, 'zoom'],
  [705, P9, 'destello'], [771, P10, 'empuje'], [879, P11, 'barrido'], [988, P12, 'iris'], [1070, P13, 'fundido'], [1168, P14, 'barrido'], [1232, P15, 'destello'],
];
const CLAVES = ['esperma', 'contrario', 'picada', 'bebés', 'danés', 'veintiséis', 'cambió', 'poquito', 'fiesta', 'tercio', 'nadan', 'genético', 'extinguir', 'cigarro'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
