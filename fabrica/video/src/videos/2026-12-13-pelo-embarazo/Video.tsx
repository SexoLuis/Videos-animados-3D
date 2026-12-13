/**
 * ¿Por qué en el embarazo el pelo se ve espectacular… y después se cae a puñados? (2026-12-13, guion del usuario) — 55,1 s + remate
 * v2 (pedido del usuario: «más ilustrativo en todos los sentidos»): 25 planos cortos, escenarios específicos con detalle
 * (recámara con espejo, tienda de champús, sala con cuna, baño con regadera, consultorio de dermatología) y explicaciones como
 * infografía ilustrada a color (corte de piel con folículos, rueda del ciclo del pelo, comparativa, gráfica de estrógenos,
 * ola de caída por meses, pelo nuevo). Estilo v6: <Realce> + <Caricatura>.
 * Protagonista: Caro (mamá primeriza). Secundaria: la Dra. Lupe. El bebé solo aparece envuelto en su cobija.
 * Fuentes: AAD, Johns Hopkins, UPMC, revisión de efluvio telógeno (ver fuentes.md).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Hormona, Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Bano, Lupa } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { CalendarioPared } from '../../lib/Lugares';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1708;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
/** Caro: mamá primeriza (mismos rasgos que en 2026-12-08-depresion-posparto) */
const CARO: Rasgos = {
  nombre: 'Caro', piel: '#e2a77c', pielS: '#c4885e', cachete: '#ec7c7c', peinado: 'chongo', pelo: '#4a2a1c', peloBrillo: '#6e4430',
  pestañas: true, labios: '#c0566a', ropa: 'sudadera', color: '#4fb3c4', colorS: '#368f9e', manga: 'larga', iris: '#4a2c18', extras: ['aros'],
};
const CARO_BATA: Rasgos = { ...CARO, ropa: 'albornoz', color: '#f7b8d2', colorS: '#e091b3', color2: '#fde3ee' };
const CARO_PIJAMA: Rasgos = { ...CARO, ropa: 'playera', color: '#b8a0e8', colorS: '#9a82cc', manga: 'larga' };
const LUPE = REPARTO.doctora;
const PELO = '#4a2a1c', PELO_B = '#8a5a3c';
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const ESTRO = '#ff8ab8';
// fondos de infografía a color (centro claro, borde saturado → viñeta)
const ROSA: [string, string] = ['#ffe6ef', '#d97a9e'];
const MENTA: [string, string] = ['#e2f8ef', '#4fa88a'];
const LILA: [string, string] = ['#efe8ff', '#7d68c0'];
const DURAZNO: [string, string] = ['#fff1de', '#d9935a'];
const CIELO: [string, string] = ['#e4f3ff', '#5a8fd0'];

/** Melena voluminosa detrás de la cabeza de una Persona (x,y,s = mismos que la Persona) */
const Melena: React.FC<{ x: number; y: number; s: number; v?: number; brillo?: number }> = ({ x, y, s, v = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  const hx = x, hy = y - 200 * s;
  return (
    <g transform={`translate(${hx},${hy}) scale(${s * (0.85 + 0.15 * v)})`}>
      <path d="M-200,40 C-240,-120 -150,-250 0,-250 C150,-250 240,-120 200,40 C215,160 170,250 120,300 L-120,300 C-170,250 -215,160 -200,40 Z" fill={PELO} stroke={INK} strokeWidth={8} />
      {[-150, -90, 90, 150].map((dx, i) => <path key={i} d={`M${dx},-120 Q${dx * 1.25},60 ${dx * 0.9},260`} fill="none" stroke={PELO_B} strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}
      {brillo > 0 && <g opacity={brillo}>
        <path d="M-150,-170 Q-60,-245 60,-225" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} transform={`translate(${-200 + i * 100},${-220 + (i % 2) * 120}) scale(${0.5 + 0.35 * Math.abs(Math.sin(f / 6 + i))})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff6a0" stroke={INK} strokeWidth={4} />)}
      </g>}
    </g>
  );
};

/** Pelito suelto que cae (para lluvias de pelo) */
const PeloSuelto: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,0 C-20,-24 10,20 40,-6" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d="M-40,0 C-20,-24 10,20 40,-6" fill="none" stroke={PELO} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Puñado de pelo en la mano */
const Punado: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 9 }).map((_, i) => {
      const a = -1.2 + i * 0.3;
      const d = `M0,0 C${Math.cos(a) * 60},${-40 + Math.sin(a) * 30} ${Math.cos(a) * 90},${-90 + i * 4} ${Math.cos(a) * 120},${-60 - i * 8}`;
      return <g key={i}><path d={d} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d={d} fill="none" stroke={PELO} strokeWidth={6} strokeLinecap="round" /></g>;
    })}
  </g>
);

/** Bebé envuelto en su cobijita, dormido */
const Bebe: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r + Math.sin(f / 10) * 4}) scale(${s})`}>
      <path d="M-120,10 Q-130,-80 -60,-110 L60,-110 Q130,-80 120,10 Q110,110 0,130 Q-110,110 -120,10 Z" fill="#f7c6d9" {...P} />
      <path d="M-110,0 Q0,60 110,0" fill="none" stroke="#d8a0b8" strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={-80} r={78} fill="#f3c19c" {...P} />
      <circle cx={-44} cy={-60} r={14} fill="#f0857f" opacity={0.7} /><circle cx={44} cy={-60} r={14} fill="#f0857f" opacity={0.7} />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 28 - 14},-90 Q${sg * 28},-80 ${sg * 28 + 14},-90`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
      <path d="M-12,-48 Q0,-38 12,-48" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/**
 * Folículo en corte con su pelo. sup = y de la superficie de la piel; bulbo a sup+280.
 * largo: largo del pelo fuera de la piel. reposo 0..1: bulbo encogido y raíz en «maza» (fase de caída).
 * sale 0..1: el pelo se suelta y sube/cae. fiesta: gorrito de fiesta en la punta.
 */
const Foliculo: React.FC<{ x: number; sup: number; largo: number; reposo?: number; sale?: number; seed?: number; fiesta?: boolean; nuevo?: number }> =
  ({ x, sup, largo, reposo = 0, sale = 0, seed = 0, fiesta = false, nuevo = 0 }) => {
    const f = useCurrentFrame();
    const prof = 280 - reposo * 110;
    const ondaX = (t: number) => Math.sin(t * 3 + f / 14 + seed) * 10 * t;
    const dy = -sale * 260, dx = sale * 80 * (seed % 2 ? 1 : -1), rot = sale * 50 * (seed % 2 ? 1 : -1);
    const tallo = `M0,${prof - 30} L0,0 ` + Array.from({ length: 8 }).map((_, k) => { const t = (k + 1) / 8; return `L${ondaX(t)},${-largo * t}`; }).join(' ');
    return (
      <g transform={`translate(${x},${sup})`}>
        {/* vaina del folículo */}
        <path d={`M-26,-6 L-30,${prof - 40} Q-56,${prof + 30} 0,${prof + 46} Q56,${prof + 30} 30,${prof - 40} L26,-6`} fill="#f0c0cc" stroke={INK} strokeWidth={5} />
        {/* bulbo activo con papila */}
        {reposo < 0.9 && <g opacity={1 - reposo}>
          <ellipse cx={0} cy={prof + 10} rx={42} ry={36} fill="#d0709a" stroke={INK} strokeWidth={5} />
          <ellipse cx={0} cy={prof + 24} rx={18} ry={14} fill="#ffb0c8" stroke={INK} strokeWidth={4} />
          <ellipse cx={-14} cy={prof - 4} rx={10} ry={5} fill="#fff" opacity={0.6} />
        </g>}
        {/* pelo nuevo que asoma */}
        {nuevo > 0 && <g><path d={`M0,${prof} L0,${prof - (prof + 60) * nuevo}`} stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d={`M0,${prof} L0,${prof - (prof + 60) * nuevo}`} stroke={PELO_B} strokeWidth={6} strokeLinecap="round" />
          <ellipse cx={0} cy={prof + 10} rx={34} ry={28} fill="#d0709a" stroke={INK} strokeWidth={5} /></g>}
        {/* el pelo (se puede soltar) */}
        {sale < 1 && <g transform={`translate(${dx},${dy}) rotate(${rot},0,0)`} opacity={1 - Math.max(0, sale - 0.7) / 0.3}>
          <path d={tallo} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <path d={tallo} fill="none" stroke={PELO} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M-2,-20 L${ondaX(0.5) - 2},${-largo * 0.5}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
          {reposo > 0.1 && <circle cx={0} cy={prof - 30} r={16 * reposo} fill="#fff6e8" stroke={INK} strokeWidth={4} />}
          {fiesta && <g transform={`translate(${ondaX(1)},${-largo - 4}) rotate(${Math.sin(f / 6 + seed) * 12})`}>
            <path d="M-22,0 L0,-58 L22,0 Z" fill={['#ffd23f', '#6ec8ff', '#ff9ab0'][seed % 3]} stroke={INK} strokeWidth={4} />
            <circle cx={0} cy={-60} r={8} fill="#fff" stroke={INK} strokeWidth={3} />
          </g>}
        </g>}
      </g>
    );
  };

/** Cinta amarilla de escena del crimen (sin texto: rayas negras) */
const Cinta: React.FC<{ x0: number; y0: number; x1: number; y1: number; t?: number }> = ({ x0, y0, x1, y1, t = 1 }) => {
  const xe = x0 + (x1 - x0) * t, ye = y0 + (y1 - y0) * t;
  return (
    <g>
      <line x1={x0} y1={y0} x2={xe} y2={ye} stroke={INK} strokeWidth={66} strokeLinecap="butt" />
      <line x1={x0} y1={y0} x2={xe} y2={ye} stroke="#ffd23f" strokeWidth={54} />
      <line x1={x0} y1={y0} x2={xe} y2={ye} stroke={INK} strokeWidth={30} strokeDasharray="30 46" />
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

const Tache: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x},${y}) scale(${s})`} d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3a4a" strokeWidth={26} strokeLinecap="round" />
);

// ---------- infografía ----------
/** Fondo de infografía a color con puntitos y viñeta (fijo) + cámara */
const Info: React.FC<{ c: [string, string]; cx?: number; cy?: number; s?: number; children: React.ReactNode }> = ({ c, cx = 540, cy = 1080, s = 1, children }) => (
  <Stage colores={c} bokeh={false}>
    {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={(i % 8) * 150 + (Math.floor(i / 8) % 2) * 75} cy={Math.floor(i / 8) * 260 + 60} r={7} fill="#fff" opacity={0.25} />)}
    <Cam cx={cx} cy={cy} s={s}>{children}</Cam>
  </Stage>
);

/** Número de paso en círculo */
const Paso: React.FC<{ x: number; y: number; n: number; s?: number; c?: string }> = ({ x, y, n, s = 1, c = '#ffd23f' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={46} fill={c} {...P} />
    <text y={18} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54} fill={INK}>{n}</text>
  </g>
);

/** Flecha gruesa ilustrada de (x0,y0) a (x1,y1), dibujándose con t */
const Flecha: React.FC<{ x0: number; y0: number; x1: number; y1: number; t?: number; c?: string; curva?: number }> = ({ x0, y0, x1, y1, t = 1, c = '#fff', curva = 0 }) => {
  if (t <= 0) return null;
  const mx = (x0 + x1) / 2 - (y1 - y0) * curva, my = (y0 + y1) / 2 + (x1 - x0) * curva;
  const ex = x0 + (x1 - x0) * t, ey = y0 + (y1 - y0) * t;
  const qx = x0 + (mx - x0) * t, qy = y0 + (my - y0) * t;
  const a = Math.atan2(ey - qy, ex - qx);
  return (
    <g>
      <path d={`M${x0},${y0} Q${qx},${qy} ${ex},${ey}`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d={`M${x0},${y0} Q${qx},${qy} ${ex},${ey}`} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" />
      <path transform={`translate(${ex},${ey}) rotate(${(a * 180) / Math.PI})`} d="M10,0 L-34,-30 L-24,0 L-34,30 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** Corte de piel a color (epidermis, dermis, grasa) con folículos; sup = y de la superficie */
const PielColor: React.FC<{ sup?: number; children?: React.ReactNode }> = ({ sup = 1080, children }) => (
  <g>
    <rect x={-200} y={sup} width={1480} height={1100} fill="#f6c6b4" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={sup} width={1480} height={60} fill="#f2a88e" stroke={INK} strokeWidth={5} />
    <path d={`M-200,${sup + 60} ${Array.from({ length: 12 }).map((_, k) => `Q${-150 + k * 125},${sup + 95} ${-75 + k * 125},${sup + 60}`).join(' ')}`} fill="none" stroke="#e08a76" strokeWidth={5} />
    {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${-180 + rnd(i) * 1400},${sup + 140 + rnd(i + 4) * 260} q40,-14 80,0`} fill="none" stroke="#e8a090" strokeWidth={5} opacity={0.8} />)}
    {/* grasa */}
    <rect x={-200} y={sup + 470} width={1480} height={700} fill="#ffe08a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 30 }).map((_, i) => <circle key={'g' + i} cx={-180 + (i % 10) * 150 + (Math.floor(i / 10) % 2) * 70} cy={sup + 530 + Math.floor(i / 10) * 110} r={52} fill="#fff1b8" stroke="#e0b040" strokeWidth={4} />)}
    {children}
  </g>
);

/** Rueda del ciclo del pelo: 3 fases. activa 0 crecimiento, 1 transición, 2 reposo/caída. pesos = tamaño de cada fase */
const Rueda: React.FC<{ x: number; y: number; s?: number; activa?: number; pesos?: [number, number, number]; giro?: number; o?: number }> = ({ x, y, s = 1, activa = -1, pesos = [0.6, 0.1, 0.3], giro = 0, o = 1 }) => {
  const R = 260;
  const cols = ['#4ccf6a', '#ffd23f', '#ff6a5a'];
  let a0 = -Math.PI / 2;
  const tot = pesos[0] + pesos[1] + pesos[2];
  const sect = pesos.map((p, i) => {
    const a1 = a0 + (p / tot) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const d = `M0,0 L${Math.cos(a0) * R},${Math.sin(a0) * R} A${R},${R} 0 ${large} 1 ${Math.cos(a1) * R},${Math.sin(a1) * R} Z`;
    const am = (a0 + a1) / 2;
    const r = { d, am, i };
    a0 = a1;
    return r;
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle r={R + 22} fill="#fff" stroke={INK} strokeWidth={8} />
      {sect.map(({ d, am, i }) => (
        <g key={i} transform={activa === i ? `translate(${Math.cos(am) * 22},${Math.sin(am) * 22})` : ''}>
          <path d={d} fill={cols[i]} stroke={INK} strokeWidth={6} opacity={activa < 0 || activa === i ? 1 : 0.45} />
          {/* ícono de la fase */}
          <g transform={`translate(${Math.cos(am) * R * 0.6},${Math.sin(am) * R * 0.6})`}>
            {i === 0 && <g><path d="M0,40 L0,-40" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M0,40 L0,-40" stroke={PELO} strokeWidth={7} strokeLinecap="round" /><path d="M-18,-20 L0,-44 L18,-20" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>}
            {i === 1 && <circle r={14} fill="#fff" stroke={INK} strokeWidth={4} />}
            {i === 2 && <g transform="rotate(35)"><path d="M0,30 L0,-36" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M0,30 L0,-36" stroke={PELO} strokeWidth={7} strokeLinecap="round" /><circle cy={30} r={9} fill="#fff6e8" stroke={INK} strokeWidth={3} /></g>}
          </g>
        </g>
      ))}
      {/* flecha que recorre el ciclo */}
      <g transform={`rotate(${giro})`}>
        <path d={`M0,${-R - 60} A${R + 60},${R + 60} 0 0 1 ${(R + 60) * 0.7},${-(R + 60) * 0.7}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d={`M0,${-R - 60} A${R + 60},${R + 60} 0 0 1 ${(R + 60) * 0.7},${-(R + 60) * 0.7}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        <path transform={`translate(${(R + 60) * 0.7},${-(R + 60) * 0.7}) rotate(45)`} d="M14,0 L-26,-24 L-18,0 L-26,24 Z" fill="#fff" stroke={INK} strokeWidth={5} />
      </g>
      <circle r={52} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle r={22} fill={INK} />
    </g>
  );
};

/** Gráfica ilustrada de estrógenos: sube 9 meses, cae de golpe en el parto. t = progreso del trazo 0..1 */
const GraficaEstro: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const W = 760, H = 520;
  const pts: [number, number][] = [];
  for (let k = 0; k <= 40; k++) {
    const u = k / 40;
    const xx = u * W;
    const yy = u < 0.72 ? -Math.pow(u / 0.72, 1.6) * H * 0.9 : u < 0.76 ? -H * 0.9 * (1 - (u - 0.72) / 0.04) : -H * 0.05;
    pts.push([xx, yy]);
  }
  const n = Math.max(1, Math.round(t * 40));
  const d = 'M' + pts.slice(0, n + 1).map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' L');
  const [hx, hy] = pts[n];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-60} y={-H - 60} width={W + 120} height={H + 140} rx={30} fill="#fff" stroke={INK} strokeWidth={7} />
      <path d={`M0,${-H - 20} L0,0 L${W + 20},0`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={`${d} L${hx},0 L0,0 Z`} fill={ESTRO} opacity={0.25} />
      <path d={d} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={ESTRO} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hx} cy={hy} r={18} fill="#fff" stroke={INK} strokeWidth={5} />
      {/* marca del parto */}
      <line x1={W * 0.74} y1={-H - 10} x2={W * 0.74} y2={0} stroke={INK} strokeWidth={4} strokeDasharray="14 10" />
    </g>
  );
};

/** Regadera con agua */
const Regadera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-200,-60 L-200,-140 L40,-140" fill="none" stroke={INK} strokeWidth={26} />
      <path d="M-200,-60 L-200,-140 L40,-140" fill="none" stroke="#c8ccd8" strokeWidth={14} />
      <path d="M0,-150 L80,-150 L110,-90 L-30,-90 Z" fill="#c8ccd8" {...P} strokeWidth={6} />
      {Array.from({ length: 14 }).map((_, i) => { const p = ((f / 12 + i / 14) % 1); return <line key={i} x1={-20 + (i % 7) * 20 + p * 30} y1={-80 + p * 520} x2={-20 + (i % 7) * 20 + p * 30 + 6} y2={-50 + p * 520} stroke="#6ec8ff" strokeWidth={7} strokeLinecap="round" opacity={0.9} />; })}
    </g>
  );
};

/** Coladera tapada de pelos */
const Coladera: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={110} ry={50} fill="#9aa4b0" {...P} />
    {[-60, -30, 0, 30, 60].map((dx) => <line key={dx} x1={dx} y1={-30} x2={dx} y2={30} stroke={INK} strokeWidth={6} />)}
    {Array.from({ length: Math.round(14 * n) }).map((_, i) => <path key={i} d={`M${-90 + rnd(i) * 180},${-30 + rnd(i + 3) * 60} c20,-30 40,20 ${50 + rnd(i) * 40},-6`} fill="none" stroke={PELO} strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

/** Cepillo con pelos enredados */
const Cepillo: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-30} y={60} width={60} height={220} rx={26} fill="#e8453a" {...P} />
    <ellipse cx={0} cy={-20} rx={110} ry={130} fill="#ff6a5a" {...P} />
    <ellipse cx={0} cy={-20} rx={84} ry={104} fill="#3a3a48" />
    {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-60 + (i % 5) * 30} cy={-100 + Math.floor(i / 5) * 40} r={7} fill="#c8ccd8" />)}
    {Array.from({ length: Math.round(16 * n) }).map((_, i) => <path key={'p' + i} d={`M${-80 + rnd(i) * 160},${-110 + rnd(i + 2) * 170} c${30 + rnd(i) * 30},-40 ${50},${30} ${80 + rnd(i + 5) * 40},-10`} fill="none" stroke={PELO} strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

/** Almohada con pelos */
const Almohada: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-230,-80 Q0,-120 230,-80 Q260,0 230,80 Q0,120 -230,80 Q-260,0 -230,-80 Z" fill="#f4f6f8" {...P} />
    <path d="M-200,-50 Q0,-80 200,-50" fill="none" stroke="#d4dae2" strokeWidth={10} strokeLinecap="round" />
    {Array.from({ length: Math.round(18 * n) }).map((_, i) => <path key={i} d={`M${-190 + rnd(i) * 380},${-60 + rnd(i + 7) * 120} c20,-20 40,20 ${50 + rnd(i) * 30},-4`} fill="none" stroke={PELO} strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

/** Botella de champú */
const Champu: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = '#6ec8ff', r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-50} y={-150} width={100} height={46} rx={12} fill="#fff" {...P} strokeWidth={5} />
    <path d="M-70,-110 L70,-110 Q90,-100 90,-70 L90,120 Q90,150 60,150 L-60,150 Q-90,150 -90,120 L-90,-70 Q-90,-100 -70,-110 Z" fill={c} {...P} />
    <rect x={-60} y={-40} width={120} height={110} rx={16} fill="#fff" opacity={0.85} />
    <path d="M-36,20 q36,-50 72,0" fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" />
    <path d="M-70,-80 L-70,100" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Varita mágica */
const Varita: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-10} y={0} width={20} height={200} rx={8} fill="#3a3a48" {...P} strokeWidth={5} />
    <rect x={-10} y={0} width={20} height={34} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M0,-70 L18,-22 L70,-22 L28,8 L44,58 L0,28 L-44,58 L-28,8 L-70,-22 L-18,-22 Z" fill="#ffd23f" {...P} strokeWidth={5} />
  </g>
);

/** Cuna con barrotes */
const Cuna: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-240} y={-40} width={480} height={180} rx={20} fill="#f4e4c8" {...P} />
    {children}
    {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-224 + i * 44} y={-150} width={16} height={140} fill="#f4e4c8" stroke={INK} strokeWidth={4} />)}
    <rect x={-252} y={-166} width={504} height={24} rx={10} fill="#d8b890" {...P} strokeWidth={5} />
    <rect x={-240} y={140} width={22} height={90} fill="#d8b890" stroke={INK} strokeWidth={4} />
    <rect x={218} y={140} width={22} height={90} fill="#d8b890" stroke={INK} strokeWidth={4} />
  </g>
);

/** Estante de tienda */
const Estante: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-200} y={y} width={1480} height={36} fill="#c89060" {...P} strokeWidth={5} />
    <rect x={-200} y={y + 36} width={1480} height={16} fill="#a8703a" />
  </g>
);

/** Tricoscopio (lupa digital de dermatología) */
const Tricoscopio: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-26} y={0} width={52} height={180} rx={20} fill="#3a3a48" {...P} strokeWidth={5} />
    <path d="M-60,0 L60,0 L40,-70 L-40,-70 Z" fill="#c8ccd8" {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-72} rx={42} ry={12} fill="#9ad8f0" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={70} r={10} fill="#3fb85a" />
  </g>
);

// =============== planos ===============
const PANZA = 0.85;
const P1: React.FC = () => { // ¿Por qué en el embarazo el pelo se ve
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 66], [520, 560])} cy={ip(f, [0, 66], [1080, 1040])} s={ip(f, [0, 66], [1.05, 1.18])}>
        <Recamara hora={1} camaY={1300}>
          {/* tocador con espejo */}
          <rect x={620} y={700} width={360} height={440} rx={180} fill="#c8a060" {...P} />
          <rect x={650} y={730} width={300} height={380} rx={150} fill="#cfeaff" />
          <path d="M680,780 L760,760 L700,900 Z" fill="#fff" opacity={0.5} />
          <rect x={580} y={1140} width={440} height={260} fill="#a8703a" {...P} />
          <Melena x={380} y={1330} s={0.8} brillo={0.6} />
          <Persona r={CARO} x={380} y={1330} s={0.8} panza={PANZA} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.2] }}
            brazoI={abajoI} brazoD={{ e: [230, 40], m: [120, -180 + Math.sin(f / 4) * 40], mano: 'puño' }} />
          <Cepillo x={380 + 0.8 * 120} y={1330 + 0.8 * (-180 + Math.sin(f / 4) * 40) - 70} s={0.35} r={-20} n={0} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // espectacular…
  const f = useCurrentFrame();
  return (
    <Info c={ROSA} cx={540} cy={ip(f, [0, 30], [1000, 960])} s={ip(f, [0, 30], [1.5, 1.3])}>
      <Melena x={540} y={1260} s={1.0} v={1.25} brillo={1} />
      <Persona r={CARO} x={540} y={1260} s={1.0} panza={PANZA} cabeza={{ boca: 'grande', cejas: 'picaro', ojoGuino: f > 12 }}
        brazoI={{ e: [-230, 40], m: [-150, -170], mano: 'abierta' }} brazoD={abajoD} />
      <Impacto x={540} y={1000} t={(f - 4) / 16} r={360} c="#fff" />
    </Info>
  );
};

const P3: React.FC = () => { // y después se cae a puñados?
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 20 && f < 34 ? 5 : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1060 + sy} s={ip(f, [0, 64], [1.1, 1.25])}>
        <Bano lavaboY={1560}>
          <Persona r={CARO_BATA} x={480} y={1300} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', sudor: 1, mira: [1, -0.5] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [260, -120], mano: 'abierta' }} />
          <Punado x={480 + 0.85 * 260} y={1300 + 0.85 * -120 - 20} s={0.8 * pop(f, 6)} />
          {Array.from({ length: 10 }).map((_, i) => { const t = ((f / 30 + i / 10) % 1); return <PeloSuelto key={i} x={300 + rnd(i) * 520 + Math.sin(f / 6 + i) * 20} y={900 + t * 600} r={f * 5 + i * 40} s={0.7} />; })}
          <Impacto x={700} y={1100} t={(f - 22) / 16} r={140} c="#fff" />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // No es magia ni tu champú nuevo.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#fff4e0', '#c88a50']} bokeh={false}>
      <Cam cx={ip(f, [0, 69], [500, 580])} cy={1080} s={1.1}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#fbe8cc" />
        {[700, 1000].map((y, k) => <g key={k}><Estante y={y} />{Array.from({ length: 7 }).map((_, i) => <Champu key={i} x={-60 + i * 180} y={y - 150} s={0.55} c={['#6ec8ff', '#ff9ab0', '#7ed957', '#ffd23f', '#c8a0ff', '#ff8a4a', '#5ad0c0'][(i + k * 3) % 7]} />)}</g>)}
        <Persona r={CARO} x={300} y={1440} s={0.8} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [1, -0.3] }} brazoI={abajoI}
          brazoD={{ e: [220, 40], m: [270, -100], mano: 'puño' }} />
        <Varita x={720} y={1180} s={0.9 * pop(f, 0)} r={20 + Math.sin(f / 5) * 10} />
        <Champu x={300 + 0.8 * 270} y={1440 + 0.8 * -100 - 60} s={0.55} c="#ff9ab0" r={-10} />
        <Tache x={720} y={1200} s={pop(f, 20)} />
        <Tache x={300 + 0.8 * 270} y={1440 + 0.8 * -100 - 60} s={0.8 * pop(f, 42)} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Durante el embarazo,
  const f = useCurrentFrame();
  const mes = Math.min(9, 1 + Math.floor(lin(f, [0, 30], [0, 8.99])));
  return (
    <Info c={LILA} cx={540} cy={1080} s={1.0}>
      <CalendarioPared x={820} y={900} s={0.95} hojas={lin(f, [0, 30], [0, 6])} />
      <Persona r={CARO} x={360} y={1300} s={0.85} panza={lin(f, [0, 30], [0.05, PANZA])} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.6, 0.6] }}
        brazoI={{ e: [-200, 230], m: [-40, 330], mano: 'abierta' }} brazoD={{ e: [200, 230], m: [40, 330], mano: 'abierta' }} />
      <Cifra x={820} y={1220} texto={`${mes}`} s={0.6} />
    </Info>
  );
};

const P6: React.FC = () => { // los estrógenos dejan  (zoom de la cabeza al cuero cabelludo)
  const f = useCurrentFrame();
  const z = ip(f, [0, 20], [0, 1]);
  return (
    <Info c={ROSA} cx={540} cy={ip(f, [0, 20], [800, 1000])} s={ip(f, [0, 20], [3.0, 1.0])}>
      <PielColor sup={1080}>
        {[180, 330, 480, 630, 780, 930].map((x, i) => <Foliculo key={i} x={x} sup={1080} largo={340} seed={i} />)}
      </PielColor>
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={z}>
          <Hormona x={lin(f, [8 + i * 4, 30 + i * 4], [-120, 260 + i * 300])} y={1240 + (i % 2) * 70} s={0.9 * pop(f, 8 + i * 4)} c={ESTRO} acc="corona" ojos="feliz" boca="grande" brazos={[-40, -40]} baila={0.5} seed={i} />
        </g>
      ))}
      <Callout x={260} y={1240} tx={380} ty={1620} t="Estrógenos" o={pop(f, 20)} />
    </Info>
  );
};

const P7: React.FC = () => { // cada pelo más tiempo en su etapa de crecimiento,
  const f = useCurrentFrame();
  const verde = ip(f, [20, 70], [0.6, 0.85]);
  return (
    <Info c={MENTA} cx={540} cy={1080} s={1.0}>
      <Rueda x={540} y={1060} s={1.15 * pop(f, 0)} activa={0} pesos={[verde, 0.06, 0.94 - verde]} giro={f * 1.2} />
      <Hormona x={760} y={760} s={0.9 * pop(f, 25)} c={ESTRO} acc="corona" ojos="feliz" boca="sonrisa" brazos={[-60, 20]} />
      <Callout x={420} y={940} tx={500} ty={600} t="Crecimiento" o={pop(f, 15)} />
      <Callout x={640} y={1250} tx={760} ty={1560} t="Caída" o={pop(f, 35)} />
    </Info>
  );
};

const P8: React.FC = () => { // así que casi no se cae el que normalmente perderías cada día.
  const f = useCurrentFrame();
  const panel = (x: number, emb: boolean, c: string) => (
    <g>
      <rect x={x - 250} y={700} width={500} height={900} rx={34} fill={c} stroke={INK} strokeWidth={8} />
      <clipPath id={`pan${emb ? 1 : 0}`}><rect x={x - 246} y={704} width={492} height={892} rx={30} /></clipPath>
      <g clipPath={`url(#pan${emb ? 1 : 0})`}>
        <rect x={x - 250} y={1250} width={500} height={360} fill="#f6c6b4" stroke={INK} strokeWidth={5} />
        {[-170, -85, 0, 85, 170].map((dx, i) => {
          const cae = !emb && (i === 1 || i === 3);
          const t = cae ? ((f / 40 + i * 0.3) % 1) : 0;
          return (
            <g key={i}>
              <path d={`M${x + dx},1250 Q${x + dx + 20},1080 ${x + dx - 10},920`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" opacity={cae ? 0.25 : 1} />
              <path d={`M${x + dx},1250 Q${x + dx + 20},1080 ${x + dx - 10},920`} fill="none" stroke={PELO} strokeWidth={7} strokeLinecap="round" opacity={cae ? 0.25 : 1} />
              {cae && <PeloSuelto x={x + dx + t * 60} y={1000 + t * 500} r={60 + t * 200} s={1.1} />}
              {emb && i % 2 === 0 && <Hormona x={x + dx} y={1330} s={0.45} c={ESTRO} acc="corona" ojos="feliz" boca="sonrisa" brazos={[-70, -70]} seed={i} />}
            </g>
          );
        })}
      </g>
    </g>
  );
  return (
    <Info c={DURAZNO} cx={540} cy={1120} s={ip(f, [0, 114], [1.0, 1.04])}>
      <g opacity={pop(f, 0)}>{panel(280, false, '#e4f3ff')}</g>
      <g opacity={pop(f, 15)}>{panel(800, true, '#ffe6ef')}</g>
      {[[280, 'Sin embarazo', 5], [800, 'Con embarazo', 20]].map(([x, t, t0], i) => (
        <text key={i} x={x as number} y={790} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill={INK} opacity={pop(f, t0 as number)}>{t as string}</text>
      ))}
      <Tache x={330} y={1480} s={0.45 * pop(f, 40)} />
    </Info>
  );
};

const P9: React.FC = () => { // Tu melena se llena de invitados que debieron irse hace meses,
  const f = useCurrentFrame();
  return (
    <Info c={LILA} cx={540} cy={1060} s={ip(f, [0, 107], [1.05, 1.0])}>
      <PielColor sup={1180}>
        {[150, 260, 370, 480, 590, 700, 810, 920].map((x, i) => <Foliculo key={i} x={x} sup={1180} largo={300 + (i % 3) * 30} seed={i} fiesta={f > 10 + i * 5} />)}
      </PielColor>
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={120 + rnd(i) * 840} y={620 + ((f * 3 + i * 40) % 300)} width={14} height={22} fill={['#ffd23f', '#6ec8ff', '#ff9ab0', '#7ed957'][i % 4]} transform={`rotate(${f * 6 + i * 30},${127 + rnd(i) * 840},${631 + ((f * 3 + i * 40) % 300)})`} />)}
      <Callout x={480} y={900} tx={600} ty={620} t="Pelos que no se van" o={pop(f, 30)} s={0.85} />
    </Info>
  );
};

const P10: React.FC = () => { // y por eso se ve más abundante y brillante.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 79], [1060, 1000])} s={ip(f, [0, 79], [1.05, 1.25])}>
        <Sala piso={1640}>
          <Melena x={540} y={1300} s={0.9} v={1.4} brillo={1} />
          <Persona r={CARO} x={540} y={1300} s={0.9} panza={PANZA} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }}
            brazoI={{ e: [-230, 40], m: [-160, -170], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [160, -170], mano: 'abierta' }} />
          <Impacto x={540} y={1020} t={(f - 10) / 18} r={330} c="#fff6a0" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Pero cuando nace el bebé,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 39], [560, 520])} cy={1060} s={ip(f, [0, 39], [1.05, 1.15])}>
        <Sala piso={1640}>
          {/* globos de bienvenida */}
          {['#ff9ab0', '#6ec8ff', '#ffd23f'].map((c, i) => <g key={i} transform={`translate(${760 + i * 90},${760 + Math.sin(f / 8 + i) * 14})`}><line x1={0} y1={60} x2={-20 + i * 20} y2={330} stroke={INK} strokeWidth={3} /><ellipse rx={54} ry={66} fill={c} {...P} strokeWidth={5} /><ellipse cx={-18} cy={-24} rx={12} ry={18} fill="#fff" opacity={0.6} /></g>)}
          <Cuna x={820} y={1450} s={0.7} />
          <Persona r={CARO} x={400} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.4, 0.8] }}
            brazoI={{ e: [-200, 200], m: [-40, 270], mano: 'abierta' }} brazoD={{ e: [200, 200], m: [40, 270], mano: 'abierta' }} />
          <Bebe x={400} y={1300 + 0.85 * 230} s={0.65 * pop(f, 0)} r={-10} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // las hormonas bajan de golpe.
  const f = useCurrentFrame();
  const t = lin(f, [0, 45], [0.35, 1]);
  const caida = lin(f, [26, 44], [0, 1]);
  return (
    <Info c={ROSA} cx={540} cy={1080} s={1.0}>
      <GraficaEstro x={160} y={1360} t={t} s={1.0} />
      {[0, 1, 2].map((i) => <Hormona key={i} x={160 + 760 * 0.7 - i * 60 + caida * 70} y={1360 - 520 * 0.9 + 40 + caida * (430 + i * 20)} s={0.6} c={ESTRO} acc="corona" ojos={caida > 0.1 ? 'susto' : 'feliz'} boca={caida > 0.1 ? 'o' : 'sonrisa'} brazos={[-80, -80]} rot={caida * 120} seed={i} />)}
      <Impacto x={160 + 760 * 0.74} y={1340} t={(f - 42) / 16} r={140} c="#fff" />
      <Callout x={160 + 760 * 0.35} y={1360 - 120} tx={470} ty={640} t="Embarazo" o={pop(f, 4)} s={0.85} />
      <Callout x={160 + 760 * 0.74} y={1360} tx={720} ty={1530} t="Parto" o={pop(f, 30)} s={0.85} />
    </Info>
  );
};

const P13: React.FC = () => { // Todos esos pelos retenidos reciben el aviso al mismo tiempo
  const f = useCurrentFrame();
  const rep = ip(f, [40, 90], [0, 1]);
  return (
    <Info c={DURAZNO} cx={540} cy={1060} s={1.0}>
      <PielColor sup={1180}>
        {[150, 260, 370, 480, 590, 700, 810, 920].map((x, i) => <Foliculo key={i} x={x} sup={1180} largo={300} seed={i} reposo={rep} />)}
      </PielColor>
      {/* campana de aviso */}
      <g transform={`translate(540,${720}) rotate(${Math.sin(f / 2) * 20 * (f > 15 ? 1 : 0)}) scale(${pop(f, 5)})`}>
        <path d="M-80,40 Q-80,-70 0,-80 Q80,-70 80,40 L100,60 L-100,60 Z" fill="#ffd23f" {...P} />
        <circle cx={0} cy={74} r={18} fill="#ffd23f" {...P} strokeWidth={5} />
        <rect x={-10} y={-104} width={20} height={26} rx={8} fill="#ffd23f" {...P} strokeWidth={5} />
      </g>
      {f > 15 && [0, 1, 2].map((k) => <path key={k} d={`M${540 - 130 - k * 30},${660 + k * 10} q-20,40 0,80 M${540 + 130 + k * 30},${660 + k * 10} q20,40 0,80`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8 - k * 0.2} />)}
      <Callout x={480} y={1180 + 160} tx={560} ty={1640} t="Fase de caída" o={rep} s={0.85} />
    </Info>
  );
};

const P14: React.FC = () => { // y entran en modo caída.
  const f = useCurrentFrame();
  return (
    <Info c={CIELO} cx={540} cy={1080} s={1.0}>
      <Rueda x={540} y={1060} s={1.15} activa={2} pesos={[0.25, 0.06, 0.69]} giro={f * 4} />
      {Array.from({ length: 8 }).map((_, i) => { const t = ((f / 25 + i / 8) % 1); return <PeloSuelto key={i} x={160 + i * 110 + Math.sin(f / 5 + i) * 20} y={1400 + t * 300} r={t * 300 + i * 40} s={0.9} />; })}
      <Callout x={640} y={1200} tx={760} ty={1520} t="Caída" o={pop(f, 5)} />
    </Info>
  );
};

const P15: React.FC = () => { // Por eso, entre dos y cuatro meses después,
  const f = useCurrentFrame();
  const meses = [0.15, 0.35, 0.85, 1.0, 0.75, 0.35, 0.15];
  return (
    <Info c={MENTA} cx={540} cy={1080} s={1.0}>
      <rect x={90} y={720} width={900} height={780} rx={34} fill="#fff" stroke={INK} strokeWidth={8} />
      <line x1={150} y1={1380} x2={940} y2={1380} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      {meses.map((h, i) => {
        const g = pop(f, 6 + i * 6);
        const x = 190 + i * 110, alto = 520 * h * g;
        const pico = i === 2 || i === 3 || i === 4;
        return (
          <g key={i}>
            <rect x={x} y={1380 - alto} width={80} height={alto} rx={12} fill={pico ? '#ff6a5a' : '#ffb8a8'} stroke={INK} strokeWidth={5} />
            {Array.from({ length: Math.round(h * 5 * g) }).map((_, k) => <PeloSuelto key={k} x={x + 40} y={1380 - 40 - k * 90} r={k * 30} s={0.55} />)}
            <text x={x + 40} y={1440} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={42} fill={INK}>{i}</text>
          </g>
        );
      })}
      <Bebe x={190 + 40} y={1590} s={0.35 * pop(f, 2)} />
      <Flecha x0={330} y0={1600} x1={900} y1={1600} t={lin(f, [10, 60], [0, 1])} c="#ffd23f" />
      <Cifra x={540} y={640} texto="2-4 meses" s={0.55 * pop(f, 30)} />
    </Info>
  );
};

const P16: React.FC = () => { // la ducha, el cepillo y la almohada
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 75], [1.0, 1.06])}>
        <Bano lavaboY={1700} vapor>
          <Regadera x={300} y={760} s={1.0} />
          <Coladera x={300} y={1300} s={1.0 * pop(f, 0)} n={1} />
          <Cepillo x={700} y={1160} s={0.85 * pop(f, 15)} r={20} />
          <Almohada x={600} y={1500} s={0.75 * pop(f, 32)} />
          <Impacto x={300} y={1300} t={(f - 2) / 14} r={110} c="#fff" />
          <Impacto x={700} y={1120} t={(f - 17) / 14} r={120} c="#fff" />
          <Impacto x={600} y={1500} t={(f - 34) / 14} r={140} c="#fff" />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // parecen escena del crimen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 63], [1160, 1100])} s={ip(f, [0, 63], [1.2, 1.1])}>
        <Recamara hora={1} camaY={1400}>
          <Almohada x={540} y={1180} s={1.2} n={1.3} />
          {/* silueta de tiza de un pelito */}
          <path d="M380,1430 C460,1360 560,1500 700,1420" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="20 12" strokeLinecap="round" />
          <Cinta x0={-100} y0={950} x1={1180} y1={1100} t={lin(f, [0, 20], [0, 1])} />
          <Cinta x0={-100} y0={1600} x1={1180} y1={1480} t={lin(f, [10, 30], [0, 1])} />
          <Lupa x={lin(f, [20, 63], [300, 620])} y={1200 + Math.sin(f / 6) * 20} s={1.0} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // Tranquila: no te estás quedando calva.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 77], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          <Persona r={CARO} x={360} y={1340} s={0.8} cabeza={{ boca: f > 50 ? 'sonrisa' : 'ondulada', cejas: f > 50 ? 'arriba' : 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={790} y={1340} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-230, 40], m: [-330, -30], mano: 'abierta' }} brazoD={abajoD} />
          <BurbujaSueno x={240} y={780} s={0.7 * pop(f, 15)} desdeX={330} desdeY={1080} o={pop(f, 15)}>
            <g><circle cx={0} cy={0} r={110} fill="#e2a77c" stroke={INK} strokeWidth={6} /><circle cx={-36} cy={-10} r={10} fill={INK} /><circle cx={36} cy={-10} r={10} fill={INK} /><path d="M-30,40 Q0,20 30,40" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
          </BurbujaSueno>
          {f > 40 && <Tache x={240} y={780} s={0.9 * pop(f, 40)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Es temporal, se llama efluvio telógeno,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 88], [520, 580])} cy={1060} s={ip(f, [0, 88], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          {/* pantalla con la imagen del tricoscopio */}
          <rect x={560} y={720} width={440} height={340} rx={20} fill="#3a3a48" {...P} />
          <rect x={584} y={744} width={392} height={292} rx={10} fill="#f6c6b4" />
          {Array.from({ length: 14 }).map((_, i) => <g key={i}><circle cx={610 + (i % 5) * 80} cy={780 + Math.floor(i / 5) * 90} r={10} fill="#c4885e" />
            <path d={`M${610 + (i % 5) * 80},${780 + Math.floor(i / 5) * 90} l30,-40`} stroke={PELO} strokeWidth={6} strokeLinecap="round" opacity={i % 3 === 0 ? 0.3 : 1} /></g>)}
          <Persona r={LUPE} x={340} y={1360} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.3] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [260, -100], mano: 'puño' }} />
          <Tricoscopio x={340 + 0.8 * 260} y={1360 + 0.8 * -100 - 100} s={0.7} r={20} />
          <Callout x={780} y={900} tx={700} ty={1260} t="Efluvio telógeno" o={pop(f, 30)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // y el pelo vuelve a su ritmo en unos meses.
  const f = useCurrentFrame();
  return (
    <Info c={MENTA} cx={540} cy={1080} s={1.0}>
      <PielColor sup={1180}>
        {[150, 260, 370, 480, 590, 700, 810, 920].map((x, i) => <Foliculo key={i} x={x} sup={1180} largo={i % 2 ? 300 : 40} seed={i} nuevo={i % 2 ? 0 : ip(f, [10 + i * 4, 60 + i * 4], [0, 1])} />)}
      </PielColor>
      <Rueda x={540} y={720} s={0.55 * pop(f, 0)} pesos={[0.85, 0.03, 0.12]} giro={f * 3} />
      <Callout x={480} y={1080} tx={640} ty={1600} t="Pelo nuevo" o={pop(f, 40)} />
    </Info>
  );
};

const P21: React.FC = () => { // Eso sí, si la caída sigue intensa después de seis meses,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 117], [1.05, 1.12])}>
        <Recamara hora={2} camaY={1450}>
          <CalendarioPared x={800} y={880} s={0.9} hojas={lin(f, [10, 70], [0, 6])} />
          <Persona r={CARO} x={360} y={1340} s={0.85} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0.5, 0.6] }} brazoI={abajoI}
            brazoD={{ e: [220, 60], m: [150, -30], mano: 'abierta' }} />
          <Punado x={360 + 0.85 * 150} y={1340 + 0.85 * -30 - 20} s={0.6} />
        </Recamara>
      </Cam>
      {f > 50 && <Cifra x={540} y={720} texto="+6 meses" s={0.55 * pop(f, 50)} />}
    </Stage>
  );
};

const P22: React.FC = () => { // toca revisión.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40], [1080, 1020])} s={ip(f, [0, 40], [1.1, 1.3])}>
        <Consultorio piso={1640}>
          <Persona r={CARO} x={420} y={1360} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={800} y={1340} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.4] }}
            brazoI={{ e: [-230, 40], m: [-330, -140], mano: 'puño' }} brazoD={abajoD} />
          <Tricoscopio x={800 - 0.8 * 330 - 10} y={1340 + 0.8 * -140 - 110} s={0.6} r={-60} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // Compártelo con esa mamá que está contando pelos en la almohada.
  const f = useCurrentFrame();
  const guino = f > 100;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 145], [1080, 1000])} s={ip(f, [0, 145], [1.05, 1.2])}>
        <Recamara hora={1} camaY={1400}>
          <Almohada x={420} y={1380} s={0.9} n={1} />
          <Persona r={CARO_PIJAMA} x={420} y={1260} s={0.85} cabeza={{ boca: guino ? 'sonrisa' : 'plana', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: guino ? [0, 0] : [0.3, 0.9] }}
            brazoI={abajoI} brazoD={{ e: [220, 160], m: [140, 260 + Math.sin(f / 4) * 20], mano: 'señala' }} />
          {f < 100 && <Cifra x={700} y={1100} texto={`${Math.min(99, Math.floor(f / 3))}`} s={0.5} />}
          <Cuna x={830} y={1480} s={0.55}><Bebe x={0} y={-20} s={0.5} /></Cuna>
          <Compartir x={850} y={820} s={pop(f, 40)} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (alineación por energía)
const PLANOS: PlanoDef[] = [
  [0, P1], [68, P2, 'destello'], [97, P3, 'barrido'], [161, P4, 'barrido'], [230, P5, 'fundido'], [263, P6, 'zoom'],
  [299, P7, 'iris'], [385, P8, 'barrido'], [499, P9, 'empuje'], [606, P10, 'destello'], [687, P11, 'barrido'],
  [728, P12, 'zoom'], [791, P13, 'barrido'], [891, P14, 'iris'], [948, P15, 'barrido'], [1034, P16, 'zoom'],
  [1098, P17, 'destello'], [1164, P18, 'barrido'], [1241, P19, 'barrido'], [1331, P20, 'zoom'], [1405, P21, 'fundido'],
  [1522, P22, 'iris'], [1562, P23, 'destello'],
];
const CLAVES = ['espectacular', 'puñados', 'champú', 'embarazo', 'estrógenos', 'crecimiento', 'cae', 'invitados', 'brillante', 'bebé', 'golpe', 'aviso', 'caída', 'meses', 'ducha', 'crimen', 'calva', 'telógeno', 'ritmo', 'seis', 'revisión', 'almohada'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
