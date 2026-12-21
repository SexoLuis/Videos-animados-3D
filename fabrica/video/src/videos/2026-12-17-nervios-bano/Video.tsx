/**
 * ¿Por qué los nervios te mandan al baño? (2026-12-17, tarea diaria: pregunta de la gente) — 46,2 s + remate
 * Receta «ilustrativa»: 27 planos de 1-3 s. Gancho: Vale en la línea de salida → zoom extremo a la panza →
 * intestino que recibe la orden del cerebro (Impacto). Infografías a color: eje cerebro-intestino con cable,
 * nervio vago con etiqueta, mensajeros por un vaso, sala de control en alarma, hormona CRF, gráfica de serotonina,
 * colon con ondas de peristalsis, agua que no alcanza a absorberse, cueva, león, jefe = león, calendario y consultorio.
 * v2 (pedido del usuario, 17-dic): explicación «superrealista pero cartoon» — torso translúcido con nervio vago, nervio en corte,
 * vaso con glóbulos y receptores, amígdala, hipotálamo que suelta CRF (41 aminoácidos), pared del colon en capas con células
 * enterocromafines que liberan serotonina, colon con haustras y peristalsis, gráfica de presión, velocímetros y agua que no se absorbe.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Vale (con El Godín de jefe y la Dra. Lupe).
 * Fuentes: Cleveland Clinic, Well+Good (gastroenterólogo), Healthline.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Hormona } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Reloj, Comedor, Vela, Plato } from '../../lib/Escenarios';
import { Bano, Parque, Aula } from '../../lib/Escenas2';
import { Oficina, CalendarioPared } from '../../lib/Lugares';
import { Cerebro, Intestino, Mensajero, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Ejes } from '../../lib/Ciencia';
import { CerebroReal, CabezaCorte } from '../../lib/Neuro';
import tiempos from './tiempos.json';

export const TOTAL = 1442;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const TRIPA = '#f48aa0', TRIPAS = '#d0607a';
const NERVIO = '#ffd23f';
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const panza: Br = { e: [-150, 230], m: [40, 300], mano: 'abierta' };

// ======================= utilería =======================
/** Cerebro de Cuerpo.tsx colocado y escalado */
const Cer: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados' | 'sueño'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste'; mira?: [number, number]; audifonos?: boolean }> = ({ x, y, s = 1, ...r }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Cerebro {...r} /></g>
);
const Tripa: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados' | 'sueño'; mueve?: number }> = ({ x, y, s = 1, ...r }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Intestino {...r} /></g>
);
const Men: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Mensajero color={c} /></g>
);

/** Inodoro de frente con tapa abierta */
export const Inodoro: React.FC<{ x: number; y: number; s?: number; cara?: boolean }> = ({ x, y, s = 1, cara = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={220} ry={30} fill="#000" opacity={0.2} />
    <rect x={-150} y={-330} width={300} height={200} rx={24} fill="#f4f6f8" {...P} />
    <rect x={60} y={-310} width={50} height={20} rx={8} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
    <path d="M-170,-40 Q-170,-120 0,-120 Q170,-120 170,-40 Q160,60 90,110 L110,240 L-110,240 L-90,110 Q-160,60 -170,-40 Z" fill="#f4f6f8" {...P} />
    <ellipse cx={0} cy={-50} rx={140} ry={56} fill="#dfe6ee" {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-40} rx={96} ry={34} fill="#8ad0ff" />
    <path d="M-120,-80 Q-110,30 -60,90" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
    {cara && <g transform="translate(0,40)"><Ojitos sep={44} r={20} tipo="susto" piel="#f4f6f8" /><Boquita y={44} tipo="o" w={22} /></g>}
  </g>
);

/** León caricatura de perfil (mira a la derecha); ruge = abre la boca */
export const Leon: React.FC<{ x: number; y: number; s?: number; ruge?: number; corre?: number }> = ({ x, y, s = 1, ruge = 0, corre = 0 }) => {
  const f = useCurrentFrame();
  const pz = Math.sin(f / 2.2) * 30 * corre;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={250} rx={320} ry={30} fill="#000" opacity={0.2} />
      {/* cola */}
      <path d={`M-250,-20 Q-360,${-80 + pz} -330,-170`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d={`M-250,-20 Q-360,${-80 + pz} -330,-170`} fill="none" stroke="#e8a840" strokeWidth={14} strokeLinecap="round" />
      <circle cx={-330} cy={-180} r={30} fill="#a8582a" {...P} strokeWidth={5} />
      {/* patas */}
      {[-170, -90, 100, 180].map((px, i) => <rect key={i} x={px - 30} y={60} width={60} height={180} rx={28} fill="#e8a840" {...P} transform={`rotate(${(i % 2 ? 1 : -1) * pz * 0.6},${px},60)`} />)}
      {/* cuerpo */}
      <ellipse cx={0} cy={0} rx={270} ry={150} fill="#f0b84a" {...P} />
      <ellipse cx={-40} cy={-60} rx={160} ry={50} fill="#fff" opacity={0.25} />
      {/* melena */}
      <g transform="translate(240,-110)">
        {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 140} cy={Math.sin(a) * 140} r={70} fill="#b8602a" {...P} strokeWidth={5} />; })}
        <circle r={150} fill="#b8602a" />
        <circle cx={20} cy={0} r={115} fill="#f0b84a" {...P} />
        <circle cx={-90} cy={-90} r={30} fill="#f0b84a" {...P} strokeWidth={5} />
        {/* ojos enojados */}
        <ellipse cx={-10} cy={-30} rx={22} ry={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-4} cy={-26} r={11} fill={INK} />
        <ellipse cx={60} cy={-30} rx={22} ry={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={66} cy={-26} r={11} fill={INK} />
        <path d="M-40,-66 L20,-46 M90,-66 L40,-46" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <ellipse cx={90} cy={20} rx={30} ry={20} fill="#6a3020" {...P} strokeWidth={5} />
        {/* boca */}
        <path d={`M20,50 Q80,${50 + 70 * ruge} 120,40 Q80,${60 + 20 * ruge} 20,50 Z`} fill="#7a1a2a" {...P} strokeWidth={5} />
        {ruge > 0.3 && <path d="M40,52 l10,16 l10,-14 M80,50 l10,16 l10,-14" fill="#fff" stroke={INK} strokeWidth={3} />}
      </g>
    </g>
  );
};

/** Degradados y filtros de las láminas «superrealistas pero cartoon» */
export const DefsX: React.FC = () => (
  <defs>
    <radialGradient id="nx-piel" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#eef9ff" stopOpacity={0.95} /><stop offset="1" stopColor="#8ec8e8" stopOpacity={0.95} /></radialGradient>
    <linearGradient id="nx-tripa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb8c8" /><stop offset="0.5" stopColor="#f07890" /><stop offset="1" stopColor="#b84860" /></linearGradient>
    <linearGradient id="nx-colon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa880" /><stop offset="0.5" stopColor="#e86a5a" /><stop offset="1" stopColor="#a8403a" /></linearGradient>
    <linearGradient id="nx-mucosa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd0dc" /><stop offset="0.5" stopColor="#ffeef2" /><stop offset="1" stopColor="#ffc0cc" /></linearGradient>
    <linearGradient id="nx-nervioV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6c0" /><stop offset="0.45" stopColor="#ffd23f" /><stop offset="1" stopColor="#b88010" /></linearGradient>
    <linearGradient id="nx-sangre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8304a" /><stop offset="0.5" stopColor="#6a0a1a" /><stop offset="1" stopColor="#a8203a" /></linearGradient>
    <linearGradient id="nx-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9aa8" /><stop offset="1" stopColor="#d85a70" /></linearGradient>
    <linearGradient id="nx-musc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a7a" /><stop offset="1" stopColor="#b8303a" /></linearGradient>
    <radialGradient id="nx-cer" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ffd8e8" /><stop offset="0.6" stopColor="#f59ac0" /><stop offset="1" stopColor="#c2557f" /></radialGradient>
    <radialGradient id="nx-bolo" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#d8a070" /><stop offset="1" stopColor="#7a4a20" /></radialGradient>
    <radialGradient id="nx-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.4" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <filter id="nx-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="nx-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);

/** Esfera con contorno y brillo especular */
export const Bola: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 4 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#nx-bola)" /></g>
);

/** Molécula de agua (O rojo, dos H blancos) */
export const H2O: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <Bola x={-17} y={13} r={10} c="#f4f6f8" w={3} /><Bola x={17} y={13} r={10} c="#f4f6f8" w={3} />
    <Bola x={0} y={0} r={17} c="#ff4a5a" w={4} />
  </g>
);

/** Trocito de CRF (cadena de 3 cuentas) */
const CRFm: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`} opacity={o}>
    <path d="M-26,8 L0,-8 L26,8" fill="none" stroke={INK} strokeWidth={7} />
    <Bola x={-26} y={8} r={13} c="#ff5a4a" /><Bola x={0} y={-8} r={13} c="#ff9a3c" /><Bola x={26} y={8} r={13} c="#ff5a4a" />
  </g>
);

/** Serotonina: estrellita amarilla brillante */
const Sero: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <circle r={22} fill="#fff6a0" opacity={0.6} filter="url(#nx-blur-s)" />
    <path d="M0,-16 L5,-5 L16,0 L5,5 L0,16 L-5,5 L-16,0 L-5,-5 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} />
  </g>
);

/** Glóbulo rojo bicóncavo */
export const Globulo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse rx={42} ry={27} fill="#e8303a" stroke={INK} strokeWidth={4} />
    <ellipse rx={22} ry={12} fill="#a81a2a" />
    <ellipse cx={-14} cy={-14} rx={14} ry={5} fill="#fff" opacity={0.5} />
  </g>
);

/**
 * Colon en corte: pared con capa muscular, haustras, mucosa con pliegues, bolo. onda/onda2 = contracciones;
 * agua 0-1 = moléculas de agua; absorbe 0-1 = cuántas alcanzan a pasar al capilar; prisa 0-1.
 */
export const Colon: React.FC<{ y?: number; onda: number; bolo: number; agua?: number; absorbe?: number; prisa?: number; doble?: boolean; aguado?: number }> = ({ y = 1180, onda, bolo, agua = 0, absorbe = 1, prisa = 0, doble = false, aguado = 0 }) => {
  const f = useCurrentFrame();
  const R = 210;
  const ox = -200 + onda * 1500, ox2 = ox - 750;
  const g = (x: number, o: number) => Math.exp(-((x - o) ** 2) / (2 * 70 * 70));
  const rad = (x: number) => R - 95 * Math.max(g(x, ox), doble ? g(x, ox2) : 0) + 14 * Math.abs(Math.sin(x / 80));
  const xs = Array.from({ length: 81 }).map((_, i) => -200 + i * 18.75);
  const forma = (k: number) => xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${(y - rad(x) + k).toFixed(1)}`).join(' ') + ' ' + xs.slice().reverse().map((x) => `L${x.toFixed(1)},${(y + rad(x) - k).toFixed(1)}`).join(' ') + ' Z';
  const bx = -100 + bolo * 1300;
  return (
    <g>
      <DefsX />
      <ellipse cx={540} cy={y + R + 70} rx={700} ry={40} fill="#000" opacity={0.25} filter="url(#nx-blur-s)" />
      {/* capilar que recibe el agua */}
      {agua > 0 && <g>
        <path d={`M-200,${y - R - 110} Q540,${y - R - 140} 1300,${y - R - 110}`} fill="none" stroke={INK} strokeWidth={46} />
        <path d={`M-200,${y - R - 110} Q540,${y - R - 140} 1300,${y - R - 110}`} fill="none" stroke="#c8303a" strokeWidth={32} />
        <path d={`M-200,${y - R - 118} Q540,${y - R - 148} 1300,${y - R - 118}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.4} />
      </g>}
      {/* pared muscular */}
      <path d={forma(0)} fill="url(#nx-colon)" {...P} />
      {xs.filter((_, i) => i % 2 === 0).map((x, i) => <path key={i} d={`M${x},${y - rad(x) + 8} L${x + 6},${y - rad(x) + 50} M${x},${y + rad(x) - 8} L${x + 6},${y + rad(x) - 50}`} stroke="#ffc0a0" strokeWidth={5} strokeLinecap="round" opacity={0.75} />)}
      {/* brillo de la contracción */}
      {[ox, ...(doble ? [ox2] : [])].map((o, i) => <ellipse key={i} cx={o} cy={y} rx={90} ry={R + 30} fill="#ffd23f" opacity={0.4} filter="url(#nx-blur)" />)}
      {/* mucosa */}
      <path d={forma(56)} fill="url(#nx-mucosa)" stroke={INK} strokeWidth={5} />
      {xs.filter((_, i) => i % 2 === 0).map((x, i) => <path key={'v' + i} d={`M${x},${y - rad(x) + 56} q9,16 0,30 M${x},${y + rad(x) - 56} q9,-16 0,-30`} stroke="#f48aa0" strokeWidth={9} strokeLinecap="round" fill="none" />)}
      <path d={`M-200,${y - R + 30} Q540,${y - R + 10} 1300,${y - R + 30}`} fill="none" stroke="#fff" strokeWidth={16} opacity={0.35} filter="url(#nx-blur-s)" />
      {/* bolo */}
      <g transform={`translate(${bx},${y})`}>
        {prisa > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${-140 - k * 40},${-40 + k * 40} l-90,0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8 * prisa} />)}
        <ellipse cx={0} cy={70} rx={100} ry={16} fill="#000" opacity={0.2} />
        <ellipse rx={110 + aguado * 20} ry={80 - aguado * 14} fill="url(#nx-bolo)" {...P} />
        <ellipse cx={-34} cy={-34} rx={38} ry={14} fill="#fff" opacity={0.4} />
        {aguado > 0 && [0, 1, 2].map((k) => <Gota key={k} x={-80 + k * 70} y={60 + Math.sin(f / 4 + k) * 6} s={1.6} o={aguado} />)}
        <Ojitos y={-6} sep={30} r={16} tipo={prisa > 0 ? 'susto' : 'normal'} piel="#a8703a" />
        <Boquita y={34} tipo={prisa > 0 ? 'o' : 'sonrisa'} w={16} />
      </g>
      {/* agua: unas pasan al capilar, las demás se van con el bolo */}
      {agua > 0 && Array.from({ length: 10 }).map((_, k) => {
        const u = ((f * 1.3 + k * 9) % 50) / 50;
        const gx = 160 + k * 85;
        const sube = k / 10 < absorbe;
        const px = sube ? gx : gx - u * 260 * prisa;
        const py = sube ? y - 60 - u * (R + 60) : y - 110 + (k % 3) * 110;
        return <H2O key={k} x={px} y={py} s={1.1} o={agua * (sube ? 1 - u * 0.5 : 1)} />;
      })}
    </g>
  );
};

/** Cueva prehistórica con fogata */
const Cueva: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#ff9a4a" />
      <circle cx={820} cy={760} r={120} fill="#ffe27a" opacity={0.8} />
      <path d="M-400,1500 Q200,1380 700,1460 Q1100,1520 1480,1440 L1480,2300 L-400,2300 Z" fill="#c8843a" {...P} />
      {/* palmeras / helechos */}
      {[140, 980].map((px, i) => <g key={i} transform={`translate(${px},1460)`}>
        <path d="M0,0 Q-10,-200 20,-380" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M0,0 Q-10,-200 20,-380" fill="none" stroke="#8a5a2a" strokeWidth={20} strokeLinecap="round" />
        {[-1, 1].map((sg) => [0, 1].map((k) => <path key={sg + '-' + k} d={`M20,-380 q${sg * 120},${-40 + k * 60} ${sg * 220},${40 + k * 60}`} fill="none" stroke="#3a8a3a" strokeWidth={30 - k * 6} strokeLinecap="round" />))}
      </g>)}
      {/* boca de la cueva */}
      <path d="M-400,-300 L1480,-300 L1480,900 Q1300,700 1200,1000 Q1150,1400 1480,1500 L1480,2300 L-400,2300 L-400,1500 Q-150,1420 -120,1000 Q-160,600 -400,700 Z" fill="#6a4a3a" {...P} />
      {[[0, 200], [700, 140], [300, 600], [1000, 380]].map(([rx, ry], i) => <ellipse key={i} cx={rx} cy={ry} rx={90} ry={40} fill="#5a3a2a" />)}
      {/* pinturas rupestres: manos */}
      {[[60, 980], [1040, 1180]].map(([hx, hy], i) => <g key={i} transform={`translate(${hx},${hy}) rotate(${i ? 20 : -20})`} opacity={0.6}>
        <ellipse rx={36} ry={44} fill="#c83a2a" />{[-30, -12, 6, 24].map((dx) => <rect key={dx} x={dx - 6} y={-90} width={14} height={60} rx={7} fill="#c83a2a" />)}
      </g>)}
      {/* fogata */}
      <g transform="translate(540,1660)">
        <circle r={240 + Math.sin(f / 3) * 14} fill="#ffb04a" opacity={0.25} />
        <rect x={-110} y={10} width={220} height={36} rx={16} fill="#7a4a2a" {...P} transform="rotate(12)" />
        <rect x={-110} y={10} width={220} height={36} rx={16} fill="#8a5a3a" {...P} transform="rotate(-12)" />
        <path d={`M-70,20 Q-90,-60 -20,${-140 + Math.sin(f / 2) * 14} Q0,-80 20,${-170 + Math.cos(f / 2) * 16} Q90,-60 70,20 Z`} fill="#ff7a2a" {...P} />
        <path d={`M-34,20 Q-40,-40 0,${-90 + Math.sin(f / 2) * 10} Q40,-40 34,20 Z`} fill="#ffe27a" />
      </g>
      {children}
    </g>
  );
};

/** Mochila pesada */
const Mochila: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse cx={0} cy={170} rx={150} ry={20} fill="#000" opacity={0.2} />
    <path d="M-60,-150 Q0,-210 60,-150" fill="none" stroke={INK} strokeWidth={22} />
    <rect x={-130} y={-150} width={260} height={320} rx={50} fill="#5a7ad0" {...P} />
    <rect x={-90} y={30} width={180} height={110} rx={24} fill="#4a62b0" {...P} strokeWidth={5} />
    <path d="M-100,-110 L-100,120" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.35} />
  </g>
);

/** Ojo de cerebro confundido: signos de interrogación sin texto (curvas) */
const Duda: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y - Math.abs(Math.sin(f / 6)) * 16}) scale(${s})`}>
      <path d="M-30,-40 Q-30,-80 0,-80 Q34,-80 34,-46 Q34,-20 0,-6 L0,20" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d="M-30,-40 Q-30,-80 0,-80 Q34,-80 34,-46 Q34,-20 0,-6 L0,20" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
      <circle cx={0} cy={56} r={14} fill="#fff" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Hoja de examen sobre el pupitre */
const Examen: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={12} fill="#fffaf0" {...P} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-110} y1={-140 + i * 42} x2={i % 3 === 2 ? 40 : 110} y2={-140 + i * 42} stroke="#9ab0d0" strokeWidth={9} strokeLinecap="round" />)}
    <circle cx={-110} cy={-140} r={12} fill="none" stroke="#ff3a4a" strokeWidth={5} />
  </g>
);

/** Pista de atletismo con línea de salida */
const Pista: React.FC<{ children?: React.ReactNode; y0?: number }> = ({ children, y0 = 1420 }) => (
  <g>
    <Parque camino={y0}>
      <rect x={-400} y={y0} width={1880} height={900} fill="#d8603a" {...P} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-400} y1={y0 + 120 + k * 140} x2={1480} y2={y0 + 120 + k * 140} stroke="#fff" strokeWidth={10} />)}
      {Array.from({ length: 8 }).map((_, k) => <rect key={'c' + k} x={700} y={y0 + k * 60} width={60} height={60} fill={k % 2 ? '#fff' : INK} />)}
      {children}
    </Parque>
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Con nervios, tu cerebro le ordena a tu intestino:
  const f = useCurrentFrame();
  const dentro = f >= 42;
  const z = ip(f, [10, 40], [1.0, 5.5]);
  const [sx, sy] = shake(f, 3);
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [10, 40], [540, 560]) + sx * (f < 10 ? 1 : 0)} cy={ip(f, [10, 40], [1150, 1280]) + sy * (f < 10 ? 1 : 0)} s={z}>
          <Pista>
            <Persona r={VALE} x={540} y={1150} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.4], sudor: 1 }} brazoI={panza} brazoD={{ e: [180, 260], m: [40, 330], mano: 'abierta' }} />
          </Pista>
        </Cam>
      ) : (
        <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [42, 70], [1.6, 1.0])} cy={1150}>
          <Tripa x={540} y={1400} s={1.5} ojos="susto" mueve={2} />
          <Cer x={540} y={720} s={0.9} ojos="enojo" boca="grande" />
          {/* orden: rayo que baja */}
          <path d={`M540,840 L560,960 L520,1000 L560,1150`} fill="none" stroke={INK} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - lin(f, [44, 60], [0, 1]))} />
          <path d={`M540,840 L560,960 L520,1000 L560,1150`} fill="none" stroke={NERVIO} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - lin(f, [44, 60], [0, 1]))} />
          <Impacto x={540} y={1250} t={(f - 58) / 14} r={420} c="#ffd23f" />
        </Info>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // ¡vacíate!
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 8);
  return (
    <Stage colores={['#5ac0ff', '#0a2040']} bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={ip(f, [0, 33], [1.25, 1.05])}>
        <Bano lavaboY={2600}>
          <Inodoro x={540} y={1380} s={1.2 * pop(f, 0)} cara />
          {/* luz de alarma */}
          <circle cx={540} cy={820} r={70} fill="#ff3a4a" {...P} opacity={f % 8 < 4 ? 1 : 0.4} />
          <circle cx={540} cy={820} r={160} fill="#ff3a4a" opacity={f % 8 < 4 ? 0.25 : 0} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo raro es que pasa justo
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 43], [1150, 1050])} s={ip(f, [0, 43], [1.0, 1.25])}>
        <Pista>
          <Persona r={VALE} x={540} y={1180} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.6, -0.6] }} brazoI={{ e: [-200, 40], m: [-120, -140], mano: 'abierta' }} brazoD={panza} />
          <Duda x={800} y={820} s={1.3 * pop(f, 6)} />
          <Duda x={290} y={760} s={0.9 * pop(f, 14)} />
        </Pista>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // antes del examen,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0a0', '#0a2a18']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 50], [1.0, 1.1])}>
        <Aula pizarron={<g><Reloj x={540} y={700} r={130} hora={ip(f, [0, 50], [8.9, 9.0])} cara ojos="normal" /></g>}>
          <Persona r={VALE} x={540} y={1300} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} brazoI={{ e: [-200, 200], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [200, 200], m: [100, 330], mano: 'abierta' }} />
          <rect x={160} y={1560} width={760} height={50} rx={14} fill="#a8743a" {...P} />
          <Examen x={540} y={1480} s={0.55} r={-4} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // la cita
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff7a9a', '#3a0a1a']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 18], [1.15, 1.05])}>
        <Comedor mesaY={1400} hora={0.1}>
          <Persona r={VALE} x={540} y={1200} s={0.8} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.5, 0.3], sudor: 1, rubor: 1 }} brazoI={panza} brazoD={{ e: [200, 200], m: [260, 330], mano: 'abierta' }} />
          <Vela x={300} y={1400} />
          <Plato x={720} y={1420} s={0.7} />
          {/* rosa en la mesa */}
          <g transform={`translate(860,1380) scale(${pop(f, 2)})`}><path d="M0,0 L0,-120" stroke="#3a8a3a" strokeWidth={12} /><circle cx={0} cy={-140} r={34} fill="#ff3a5a" {...P} /></g>
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // o la carrera.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={ip(f, [0, 36], [420, 640])} cy={1150} s={1.1}>
        <Pista>
          <Persona r={VALE} x={ip(f, [0, 36], [380, 700])} y={1180} s={0.8} inclina={12} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [1, 0] }} brazoI={{ e: [-160, 120 + Math.sin(f / 2) * 60], m: [-40, 0], mano: 'puño' }} brazoD={{ e: [180, 140 - Math.sin(f / 2) * 60], m: [320, 60], mano: 'puño' }} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${ip(f, [0, 36], [380, 700]) - 260 - k * 30},${1060 + k * 60} l-120,0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}
        </Pista>
      </Cam>
    </Stage>
  );
};

// ======================= láminas de la explicación (v2: «superrealista pero cartoon») =======================
const vx = (t: number, sd: number) => 540 + sd * (34 + 70 * t + 22 * Math.sin(t * 10));
const vy = (t: number) => 870 + t * 760;
const vagoPath = (sd: number, t1 = 1) => Array.from({ length: 41 }).map((_, i) => { const t = (i / 40) * t1; return `${i ? 'L' : 'M'}${vx(t, sd).toFixed(1)},${vy(t).toFixed(1)}`; }).join(' ');
const RAMAS: [number, number, number, number][] = [[0.36, -1, 470, 1170], [0.36, 1, 600, 1190], [0.58, 1, 640, 1340], [0.8, -1, 440, 1560], [0.84, 1, 620, 1590]];
const MARCO = 'M390,1740 L390,1500 Q390,1460 430,1460 L650,1460 Q690,1460 690,1500 L690,1760';
const DELGADO = 'M450,1530 q40,-30 80,0 t80,0 M450,1600 q40,30 80,0 t80,0 M450,1670 q40,-30 80,0 t80,0';

/** Torso translúcido de frente: cerebro real, tronco cerebral, nervio vago con ramas, pulmones, corazón, estómago e intestinos */
const CuerpoX: React.FC<{ vago?: number; pulso?: number; bc?: number; bi?: number; flecha?: number; alerta?: boolean }> = ({ vago = 0, pulso = 0, bc = 0, bi = 0, flecha = 0, alerta = false }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <DefsX />
      <ellipse cx={540} cy={1850} rx={330} ry={40} fill="#000" opacity={0.3} filter="url(#nx-blur-s)" />
      <path d="M300,960 Q540,900 780,960 Q850,1300 790,1830 L290,1830 Q230,1300 300,960 Z" fill="url(#nx-piel)" {...P} />
      <rect x={480} y={850} width={120} height={130} fill="url(#nx-piel)" {...P} />
      <circle cx={540} cy={690} r={205} fill="url(#nx-piel)" {...P} />
      <ellipse cx={460} cy={570} rx={70} ry={28} fill="#fff" opacity={0.6} filter="url(#nx-blur-s)" />
      <path d="M340,1000 Q320,1300 340,1700" fill="none" stroke="#fff" strokeWidth={18} opacity={0.35} strokeLinecap="round" />
      {/* pulmones y corazón */}
      {[-1, 1].map((sd) => <g key={sd}><ellipse cx={540 + sd * 120} cy={1140} rx={95} ry={150} fill="#ffc0cc" opacity={0.6} stroke="#d88a9a" strokeWidth={5} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${540 + sd * 70},${1060 + k * 40} q${sd * 40},${20} ${sd * 80},${50}`} fill="none" stroke="#e8a0b0" strokeWidth={5} strokeLinecap="round" />)}</g>)}
      <g transform={`translate(590,1200) scale(${1 + Math.max(0, Math.sin(f / 4)) * 0.06})`}>
        <path d="M0,-30 q40,-50 70,0 q10,50 -70,100 q-80,-50 -70,-100 q30,-50 70,0 Z" fill="#e8405a" {...P} strokeWidth={5} />
        <ellipse cx={-30} cy={-24} rx={16} ry={8} fill="#fff" opacity={0.5} />
      </g>
      {/* estómago */}
      <path d="M600,1270 Q710,1260 710,1350 Q710,1440 590,1430 Q540,1420 560,1380 Q620,1390 630,1350 Q630,1310 590,1300 Z" fill="url(#nx-tripa)" {...P} strokeWidth={5} />
      {/* intestinos */}
      {bi > 0 && <ellipse cx={540} cy={1600} rx={250} ry={180} fill={alerta ? '#ff5a4a' : '#ffd23f'} opacity={0.5 * bi * (0.7 + 0.3 * Math.sin(f / 4))} filter="url(#nx-blur)" />}
      <path d={MARCO} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" />
      <path d={MARCO} fill="none" stroke="#e8785a" strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" />
      <path d={MARCO} fill="none" stroke="#a8403a" strokeWidth={52} strokeLinecap="butt" strokeDasharray="4 34" opacity={0.7} />
      <path d={MARCO} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={8} strokeLinecap="round" transform="translate(-10,-10)" />
      <path d={DELGADO} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d={DELGADO} fill="none" stroke="#f48aa0" strokeWidth={22} strokeLinecap="round" />
      <path d={DELGADO} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} transform="translate(-4,-6)" />
      {/* cerebro y tronco cerebral */}
      {bc > 0 && <circle cx={540} cy={690} r={210} fill={alerta ? '#ff3a4a' : '#ffd23f'} opacity={0.45 * bc * (0.7 + 0.3 * Math.sin(f / 4))} filter="url(#nx-blur)" />}
      <CerebroReal x={540} y={675} s={0.42} izq={alerta ? 'alerta' : 'normal'} der={alerta ? 'alerta' : 'normal'} caras={false} ondas={false} sombra={false} />
      <path d="M540,800 Q548,840 540,880" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" />
      <path d="M540,800 Q548,840 540,880" fill="none" stroke="#f0a0b8" strokeWidth={28} strokeLinecap="round" />
      {/* nervio vago */}
      {vago > 0 && [-1, 1].map((sd) => <g key={sd}>
        <path d={vagoPath(sd, vago)} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <path d={vagoPath(sd, vago)} fill="none" stroke="#ffd23f" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        <path d={vagoPath(sd, vago)} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} transform={`translate(${-sd * 2},-2)`} />
        {RAMAS.filter((r) => r[1] === sd && r[0] < vago).map(([t, , bx, by], i) => {
          const d = `M${vx(t, sd)},${vy(t)} Q${(vx(t, sd) + bx) / 2},${vy(t) - 30} ${bx},${by}`;
          return <g key={i}><path d={d} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d={d} fill="none" stroke="#ffd23f" strokeWidth={7} strokeLinecap="round" />
            <circle cx={bx} cy={by} r={12} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>;
        })}
        {pulso > 0 && [0, 1, 2].map((k) => { const t = ((f / 40 + k / 3) % 1) * vago; return <g key={k}><circle cx={vx(t, sd)} cy={vy(t)} r={24} fill="#fff6a0" opacity={0.8 * pulso} filter="url(#nx-blur-s)" /><circle cx={vx(t, sd)} cy={vy(t)} r={8} fill="#fff" opacity={pulso} /></g>; })}
      </g>)}
      {/* flecha doble cerebro ⇄ intestino */}
      {flecha > 0 && <g>
        <path d="M800,720 C990,960 990,1400 770,1600" fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - flecha)} />
        <path d="M800,720 C990,960 990,1400 770,1600" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - flecha)} />
        {flecha >= 1 && <g stroke={INK} strokeWidth={8} fill="#fff" strokeLinejoin="round">
          <path d="M790,700 L850,720 L812,770 Z" /><path d="M752,1610 L790,1560 L812,1620 Z" />
        </g>}
      </g>}
    </g>
  );
};

/** Nervio en primer plano como cable cortado: vaina, fascículos y fibras; pulsos eléctricos */
const NervioCable: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 540, y = 1150, s = 1, r = -28 }) => {
  const f = useCurrentFrame();
  const fas: [number, number, number][] = [[0, 0, 40], [-46, -62, 32], [44, -60, 32], [-50, 54, 34], [46, 60, 32], [0, -108, 24], [0, 110, 24]];
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      <DefsX />
      <rect x={-1000} y={-150} width={1000} height={300} fill="url(#nx-nervioV)" {...P} />
      {Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M${-980 + k * 82},-148 q24,150 0,296`} fill="none" stroke="#d8a020" strokeWidth={5} opacity={0.55} />)}
      <rect x={-1000} y={-118} width={1000} height={26} fill="#fff" opacity={0.45} filter="url(#nx-blur-s)" />
      {/* vasito que acompaña al nervio */}
      <path d="M-1000,150 L-10,150" stroke={INK} strokeWidth={30} /><path d="M-1000,150 L-10,150" stroke="#e8303a" strokeWidth={18} />
      {/* pulsos eléctricos */}
      {[0, 1, 2].map((k) => { const px = -1000 + ((f * 16 + k * 330) % 1000); return <g key={k}><ellipse cx={px} cy={0} rx={50} ry={150} fill="#fff" opacity={0.45} filter="url(#nx-blur-s)" /><path d={`M${px - 30},-60 l30,40 l-20,10 l30,50`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      {/* corte */}
      <ellipse cx={0} cy={0} rx={122} ry={152} fill="#fff1c8" {...P} />
      <ellipse cx={0} cy={0} rx={108} ry={138} fill="#ffe6a0" stroke="#e8b040" strokeWidth={6} />
      {fas.map(([fx, fy, fr], i) => <g key={i}>
        <circle cx={fx * 0.8} cy={fy} r={fr} fill="#ffb6a0" stroke="#c86a50" strokeWidth={5} />
        {Array.from({ length: 6 }).map((_, j) => { const a = (j / 6) * Math.PI * 2 + i; return <circle key={j} cx={fx * 0.8 + Math.cos(a) * fr * 0.5} cy={fy + Math.sin(a) * fr * 0.5} r={fr * 0.18} fill="#fff8f0" stroke="#c86a50" strokeWidth={2} />; })}
        <circle cx={fx * 0.8 - fr * 0.35} cy={fy - fr * 0.35} r={fr * 0.3} fill="#fff" opacity={0.5} />
        {(f + i * 5) % 20 < 6 && <circle cx={fx * 0.8} cy={fy} r={fr + 10} fill="#fff6a0" opacity={0.6} filter="url(#nx-blur-s)" />}
      </g>)}
      <circle cx={70} cy={0} r={12} fill="#e8303a" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** Cerebro de perfil (mira a la derecha) con cerebelo, tronco, hipotálamo e hipófisis */
const CerebroLado: React.FC<{ x: number; y: number; s?: number; h?: number }> = ({ x, y, s = 1, h = 0 }) => {
  const f = useCurrentFrame();
  const forma = 'M-300,40 Q-330,-200 -120,-280 Q80,-330 250,-220 Q340,-140 320,20 Q300,110 200,130 Q120,140 60,100 Q0,140 -80,130 Q-260,150 -300,40 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <DefsX />
      <ellipse cx={0} cy={420} rx={300} ry={36} fill="#000" opacity={0.3} filter="url(#nx-blur-s)" />
      {/* tronco cerebral */}
      <path d="M20,90 Q50,250 30,400" fill="none" stroke={INK} strokeWidth={84} strokeLinecap="round" />
      <path d="M20,90 Q50,250 30,400" fill="none" stroke="#f0a0b8" strokeWidth={68} strokeLinecap="round" />
      <path d="M0,120 Q30,250 14,380" fill="none" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
      {/* cerebelo */}
      <g transform="translate(-190,150)">
        <ellipse rx={120} ry={80} fill="#e88ab0" {...P} />
        {[-40, -14, 12, 38].map((yy) => <path key={yy} d={`M-100,${yy} Q0,${yy - 18} 100,${yy}`} fill="none" stroke="#b04a78" strokeWidth={6} />)}
      </g>
      <path d={forma} fill="url(#nx-cer)" {...P} strokeWidth={9} />
      {['M-250,-80 q40,-60 90,-20 q40,40 90,-10 q50,-50 100,0', 'M-230,10 q50,-40 100,0 q50,40 100,0 q40,-30 90,10', 'M-120,-200 q40,-40 80,0 q40,40 90,-10', 'M120,-160 q40,30 80,-10', 'M160,-40 q40,-40 90,0', 'M-280,-20 q20,-60 60,-90']
        .map((d, i) => <path key={i} d={d} fill="none" stroke="#b04a78" strokeWidth={9} strokeLinecap="round" />)}
      <ellipse cx={-120} cy={-210} rx={90} ry={30} fill="#fff" opacity={0.5} filter="url(#nx-blur-s)" />
      <path d="M220,-180 Q320,-60 280,80" fill="none" stroke="#000" strokeWidth={30} opacity={0.12} filter="url(#nx-blur-s)" />
      {/* hipotálamo e hipófisis */}
      <circle cx={100} cy={110} r={70 + Math.sin(f / 4) * 6} fill="#ffb04a" opacity={0.55 * h} filter="url(#nx-blur)" />
      <path d="M100,120 L96,170" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M100,120 L96,170" stroke="#f0a0b8" strokeWidth={6} />
      <ellipse cx={100} cy={110} rx={40} ry={26} fill="#ff9a3c" {...P} strokeWidth={5} />
      <ellipse cx={88} cy={102} rx={12} ry={6} fill="#fff" opacity={0.6} />
      <Bola x={94} y={186} r={18} c="#ffb0c8" />
    </g>
  );
};

/** Corte de la pared del colon en capas: luz, mucosa con criptas y células enterocromafines, submucosa con vasos, músculo circular y longitudinal */
export const ParedColon: React.FC<{ y0?: number; crf?: number; sero?: number; aprieta?: number; bolo?: number }> = ({ y0 = 900, crf = 0, sero = 0, aprieta = 0, bolo = -1 }) => {
  const f = useCurrentFrame();
  const sup = (x: number) => y0 + Math.sin(x / 60) * 10;
  const top = 'M-300,' + sup(-300) + Array.from({ length: 35 }).map((_, k) => ` L${-300 + k * 50},${sup(-300 + k * 50)}`).join('') + ' L1400,' + (y0 + 900) + ' L-300,' + (y0 + 900) + ' Z';
  const crip = Array.from({ length: 10 }).map((_, i) => 40 + i * 112);
  const ap = aprieta * (0.6 + 0.4 * Math.sin(f / 3));
  return (
    <g>
      <DefsX />
      {/* luz del colon */}
      <rect x={-300} y={y0 - 500} width={1700} height={520} fill="#ffe8d8" />
      {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={((k * 300 + f * 2) % 1400) - 150} cy={y0 - 120 - (k % 2) * 140} rx={60} ry={24} fill="#fff" opacity={0.5} />)}
      {bolo >= 0 && <g transform={`translate(${-150 + bolo * 1350},${y0 - 200})`}><ellipse rx={150} ry={100} fill="url(#nx-bolo)" {...P} /><ellipse cx={-40} cy={-40} rx={50} ry={16} fill="#fff" opacity={0.4} /></g>}
      {/* mucosa */}
      <path d={top} fill="url(#nx-pared)" {...P} />
      {crip.map((cx, i) => <g key={i}>
        <path d={`M${cx - 30},${sup(cx) - 2} L${cx - 26},${y0 + 230} Q${cx},${y0 + 262} ${cx + 26},${y0 + 230} L${cx + 30},${sup(cx) - 2}`} fill="#ffe8d8" stroke="#b84a60" strokeWidth={5} />
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={cx - 34} cy={y0 + 40 + k * 50} r={9} fill="#ffc8d4" stroke="#b84a60" strokeWidth={2} />)}
        {[0, 1, 2, 3].map((k) => <circle key={'d' + k} cx={cx + 34} cy={y0 + 40 + k * 50} r={9} fill="#ffc8d4" stroke="#b84a60" strokeWidth={2} />)}
        {/* célula enterocromafín */}
        {i % 2 === 0 && <g transform={`translate(${cx + 40},${y0 + 225})`}>
          {sero > 0 && <circle r={46} fill="#fff6a0" opacity={0.6 * sero} filter="url(#nx-blur-s)" />}
          <ellipse rx={28} ry={34} fill="#c8e070" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.3) * 14} cy={Math.sin(k * 1.3) * 18} r={5} fill="#ffd23f" stroke={INK} strokeWidth={1.5} />)}
          {/* receptor CRF1: copa */}
          <path d="M-14,-34 q0,-16 14,-16 q14,0 14,16" fill="#9a7ad0" stroke={INK} strokeWidth={4} />
        </g>}
      </g>)}
      {/* submucosa con vasos */}
      <rect x={-300} y={y0 + 290} width={1700} height={190} fill="#ffd8c0" stroke={INK} strokeWidth={5} />
      {[[y0 + 350, '#c8303a'], [y0 + 420, '#3a6ad0']].map(([vy0, c], i) => <g key={i}>
        <path d={`M-300,${vy0} Q100,${(vy0 as number) - 30} 540,${vy0} T1400,${vy0}`} fill="none" stroke={INK} strokeWidth={34} />
        <path d={`M-300,${vy0} Q100,${(vy0 as number) - 30} 540,${vy0} T1400,${vy0}`} fill="none" stroke={c as string} strokeWidth={22} />
      </g>)}
      {/* músculo circular y longitudinal */}
      <rect x={-300} y={y0 + 480} width={1700} height={170} fill="url(#nx-musc)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 42 }).map((_, k) => <path key={k} d={`M${-300 + k * 42},${y0 + 490} q${8 - ap * 6},80 0,150`} fill="none" stroke="#ffa0a0" strokeWidth={6 + ap * 4} opacity={0.6} />)}
      <rect x={-300} y={y0 + 650} width={1700} height={100} fill="#c03a4a" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((k) => <line key={k} x1={-300} y1={y0 + 675 + k * 25} x2={1400} y2={y0 + 675 + k * 25} stroke="#ff8a8a" strokeWidth={5} opacity={0.6} />)}
      <rect x={-300} y={y0 + 750} width={1700} height={30} fill="#fff0e0" stroke={INK} strokeWidth={5} />
      {ap > 0 && <rect x={-300} y={y0 + 480} width={1700} height={270} fill="#ffd23f" opacity={0.25 * ap} />}
      {/* CRF que sube desde el vaso hasta los receptores */}
      {crf > 0 && crip.filter((_, i) => i % 2 === 0).map((cx, i) => {
        const u = Math.min(1, ((f * 0.03 + i * 0.13) % 1.4));
        return <CRFm key={i} x={cx + 40} y={y0 + 350 - u * 150} s={0.8} r={u * 90} o={crf} />;
      })}
      {/* serotonina que baja hacia el músculo */}
      {sero > 0 && crip.filter((_, i) => i % 2 === 0).map((cx, i) => [0, 1, 2].map((k) => {
        const u = ((f * 1.6 + k * 18 + i * 7) % 54) / 54;
        return <Sero key={i + '-' + k} x={cx + 40 + (k - 1) * 26 + Math.sin(u * 7) * 10} y={y0 + 250 + u * 330} s={0.9} o={sero * (1 - u * 0.4)} />;
      }))}
    </g>
  );
};

/** Velocímetro con aguja (v 0-1) */
export const Velocimetro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const a = -90 + v * 180;
  const arco = (a0: number, a1: number) => { const r = 170, p0 = [Math.cos((a0 - 90) * Math.PI / 180) * r, Math.sin((a0 - 90) * Math.PI / 180) * r], p1 = [Math.cos((a1 - 90) * Math.PI / 180) * r, Math.sin((a1 - 90) * Math.PI / 180) * r]; return `M${p0[0]},${p0[1]} A${r},${r} 0 0 1 ${p1[0]},${p1[1]}`; };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={60} rx={220} ry={26} fill="#000" opacity={0.25} filter="url(#nx-blur-s)" />
      <path d="M-220,30 A220,220 0 0 1 220,30 Z" fill="#2a2a3a" {...P} />
      <path d="M-200,10 A200,200 0 0 1 0,-190" fill="none" stroke="#fff" strokeWidth={8} opacity={0.15} />
      <path d={arco(-90, -30)} fill="none" stroke="#3fb85a" strokeWidth={30} />
      <path d={arco(-30, 30)} fill="none" stroke="#ffd23f" strokeWidth={30} />
      <path d={arco(30, 90)} fill="none" stroke="#ff3a4a" strokeWidth={30} />
      {Array.from({ length: 9 }).map((_, k) => { const t = (-90 + k * 22.5 - 90) * Math.PI / 180; return <line key={k} x1={Math.cos(t) * 130} y1={Math.sin(t) * 130} x2={Math.cos(t) * 150} y2={Math.sin(t) * 150} stroke="#fff" strokeWidth={6} />; })}
      <g transform={`rotate(${a})`}>
        <path d="M-10,0 L0,-150 L10,0 Z" fill="#ff5a4a" stroke={INK} strokeWidth={4} />
      </g>
      <Bola x={0} y={0} r={22} c="#c8ccd8" />
    </g>
  );
};

/** Cadena de 41 aminoácidos (el CRF) en hélice */
const Peptido: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame();
  const cols = ['#ff5a4a', '#ff9a3c', '#ffd23f', '#7ed957', '#6ec8ff', '#d07aff'];
  const pts = Array.from({ length: 41 }).map((_, i) => {
    const u = i / 40, ang = u * Math.PI * 6 + f / 12;
    return [180 + u * 720, 1150 + Math.sin(ang) * 110 + Math.sin(u * 3) * 60, Math.cos(ang)] as [number, number, number];
  });
  const n = Math.round(41 * t);
  return (
    <g>
      <path d={pts.slice(0, n).map(([px, py], i) => `${i ? 'L' : 'M'}${px},${py}`).join(' ')} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {pts.slice(0, n).map((p, i) => ({ p, i })).sort((a, b) => a.p[2] - b.p[2]).map(({ p: [px, py, z], i }) => <Bola key={i} x={px} y={py} r={22 + z * 7} c={cols[Math.floor(rnd(i) * 6)]} />)}
    </g>
  );
};

const P7: React.FC = () => { // Tu cerebro y tu intestino están conectados
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 67], [0.93, 0.88])} cy={1050}>
      <CuerpoX flecha={lin(f, [8, 45], [0, 1])} bc={1} bi={1} />
      <Callout x={640} y={640} tx={790} ty={560} t="Cerebro" o={pop(f, 6)} s={1.3} />
      <Callout x={400} y={1620} tx={290} ty={1760} t="Intestino" o={pop(f, 20)} s={1.25} />
    </Info>
  );
};

const P8: React.FC = () => { // por un cable directo,
  const f = useCurrentFrame();
  if (f < 14) return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 14], [1.0, 4.5])} cy={ip(f, [0, 14], [1180, 930])} cx={ip(f, [0, 14], [540, 580])}>
      <CuerpoX vago={1} />
    </Info>
  );
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [14, 45], [1.5, 1.08])} cy={1150}>
      <NervioCable x={720} y={1080} s={1.15} />
      <Callout x={720} y={1080} tx={800} ty={800} t="Fibras" o={pop(f, 20)} s={1.3} />
      <Callout x={345} y={1290} tx={430} ty={1600} t="Vaina" o={pop(f, 28)} s={1.3} />
      <Impacto x={720} y={1080} t={(f - 14) / 14} r={420} c="#fff" />
    </Info>
  );
};

const P9: React.FC = () => { // el nervio vago,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [0, 41], [0.93, 0.9])} cy={1050}>
      <CuerpoX vago={lin(f, [0, 28], [0.1, 1])} pulso={1} />
      <Callout x={vx(0.5, -1)} y={vy(0.5)} tx={340} ty={1340} t="Nervio vago" o={pop(f, 6)} s={1.3} />
      <Callout x={545} y={850} tx={700} ty={820} t="Tronco" o={pop(f, 14)} s={1.2} />
    </Info>
  );
};

const P10: React.FC = () => { // y por mensajeros químicos.
  const f = useCurrentFrame();
  const baja = lin(f, [20, 50], [0, 1]);
  return (
    <Info c={['#ff8a8a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 55], [1.08, 1.0])} cy={1150}>
      <DefsX />
      {/* tejido del intestino abajo */}
      <rect x={-300} y={1400} width={1700} height={700} fill="url(#nx-pared)" stroke={INK} strokeWidth={6} />
      {[200, 480, 760].map((cx, i) => <g key={i} transform={`translate(${cx},1600)`}>
        <ellipse rx={120} ry={95} fill="#c8e070" {...P} /><ellipse cx={-40} cy={-40} rx={40} ry={16} fill="#fff" opacity={0.5} />
        <circle cx={10} cy={10} r={30} fill="#8a9a40" stroke={INK} strokeWidth={4} />
        <path d="M-24,-94 q0,-30 24,-30 q24,0 24,30" fill="#9a7ad0" stroke={INK} strokeWidth={5} />
      </g>)}
      {/* vaso sanguíneo en corte */}
      <rect x={-300} y={880} width={1700} height={470} fill="#e8707a" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 22 }).map((_, k) => <ellipse key={k} cx={-280 + k * 80} cy={950} rx={36} ry={12} fill="#f8a0a8" stroke="#b84a60" strokeWidth={3} />)}
      {Array.from({ length: 22 }).map((_, k) => <ellipse key={'b' + k} cx={-260 + k * 80} cy={1280} rx={36} ry={12} fill="#f8a0a8" stroke="#b84a60" strokeWidth={3} />)}
      <rect x={-300} y={970} width={1700} height={290} fill="url(#nx-sangre)" stroke={INK} strokeWidth={5} />
      <rect x={-300} y={985} width={1700} height={22} fill="#fff" opacity={0.18} />
      {Array.from({ length: 9 }).map((_, k) => <Globulo key={k} x={((f * 8 + k * 190) % 1700) - 300} y={1030 + rnd(k) * 190} s={1} r={rnd(k + 3) * 60 - 30} />)}
      {[0, 1, 2].map((k) => <Men key={k} x={((f * 5 + k * 380) % 1500) - 200} y={1120} s={0.8} c={['#7ed957', '#ff9a3c', '#6ec8ff'][k]} />)}
      {/* uno sale del vaso y se acopla al receptor */}
      <Men x={ip(baja, [0, 1], [480, 480])} y={ip(baja, [0, 1], [1120, 1440])} s={0.8} c="#d07aff" />
      {baja >= 1 && <circle cx={480} cy={1500} r={90} fill="#fff6a0" opacity={0.5} filter="url(#nx-blur-s)" />}
      <Callout x={120} y={1060} tx={150} ty={720} t="Sangre" o={pop(f, 4)} s={1.25} />
      <Callout x={790} y={1480} tx={760} ty={1700} t="Receptor" o={pop(f, 34)} s={1.25} />
    </Info>
  );
};

const P11: React.FC = () => { // Ante el peligro,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff5a4a', '#2a0808']} tarjeta={false} s={ip(f, [0, 30], [1.0, 1.25])} cx={ip(f, [0, 30], [540, 600])} cy={ip(f, [0, 30], [1150, 1220])}>
      <DefsX />
      <CabezaCorte x={540} y={1250} s={1.7} />
      <circle cx={642} cy={1267} r={80 + Math.sin(f / 2) * 12} fill="#ff2a3a" opacity={0.8} filter="url(#nx-blur)" />
      <ellipse cx={642} cy={1267} rx={30} ry={22} fill="#ff5a5a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, k) => { const a = (k / 8) * Math.PI * 2, r0 = 60 + ((f * 4) % 40); return <line key={k} x1={642 + Math.cos(a) * r0} y1={1267 + Math.sin(a) * r0} x2={642 + Math.cos(a) * (r0 + 40)} y2={1267 + Math.sin(a) * (r0 + 40)} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />; })}
      <Callout x={642} y={1267} tx={760} ty={1560} t="Amígdala" o={pop(f, 4)} s={1.1} />
    </Info>
  );
};

const P12: React.FC = () => { // tu cerebro suelta una hormona del estrés
  const f = useCurrentFrame();
  return (
    <Info c={['#d07aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 62], [1.0, 1.06])} cx={ip(f, [0, 62], [540, 580])} cy={1150}>
      <CerebroLado x={500} y={1150} s={1.3} h={lin(f, [4, 20], [0, 1])} />
      {/* CRF que sale del hipotálamo y baja por la sangre */}
      <path d="M630,1310 Q700,1550 640,1950" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
      <path d="M630,1310 Q700,1550 640,1950" fill="none" stroke="#c8303a" strokeWidth={32} strokeLinecap="round" />
      {Array.from({ length: 6 }).map((_, k) => {
        const u = ((f * 1.4 + k * 14) % 84) / 84;
        const px = 630 + 70 * 2 * u * (1 - u) * 1.2 + (640 - 630) * u * u, py = 1310 + u * 640;
        return <CRFm key={k} x={px} y={py} s={0.75 * Math.min(1, f / 10)} r={u * 200} />;
      })}
      <Callout x={630} y={1293} tx={430} ty={1560} t="Hipotálamo" o={pop(f, 8)} s={1.2} />
    </Info>
  );
};

const P13: React.FC = () => { // llamada CRF.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a5a', '#3a0a08']} tarjeta={false} s={ip(f, [0, 60], [1.25, 1.0])} cy={1150}>
      <DefsX />
      <Peptido t={lin(f, [0, 30], [0.15, 1])} />
      <Hormona x={210} y={1420} s={0.8} c="#ff5a4a" acc="casco" ojos="enojo" boca="grande" baila={0.4} brazos={[-50, 40]} />
      <Callout x={540} y={1120} tx={560} ty={760} t="CRF" o={pop(f, 6)} s={1.5} />
      <Callout x={850} y={1220} tx={700} ty={1640} t="41 aminoácidos" o={pop(f, 30)} s={1.1} />
      <Impacto x={540} y={1150} t={f / 14} r={420} c="#ffd23f" />
    </Info>
  );
};

const P14: React.FC = () => { // En el intestino,
  const f = useCurrentFrame();
  if (f < 16) return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 16], [1.0, 5.0])} cx={ip(f, [0, 16], [540, 690])} cy={ip(f, [0, 16], [1180, 1600])}>
      <CuerpoX bi={1} alerta />
    </Info>
  );
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [16, 34], [1.6, 1.0])} cy={1120}>
      <ParedColon y0={980} bolo={0.45} />
      <Impacto x={540} y={1100} t={(f - 16) / 12} r={460} c="#fff" />
    </Info>
  );
};

const P15: React.FC = () => { // esa hormona hace subir la serotonina,
  const f = useCurrentFrame();
  const h = lin(f, [20, 65], [0.15, 0.95]);
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 73], [1.0, 1.05])} cy={1120}>
      <ParedColon y0={980} crf={1} sero={lin(f, [14, 34], [0, 1])} />
      {/* mini gráfica en la luz del colon */}
      <rect x={640} y={630} width={380} height={270} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={700} y={870} w={280} h={200} grid={0} />
      <rect x={740} y={870 - 190 * 0.2} width={80} height={190 * 0.2} rx={10} fill="#9aa8c8" {...P} strokeWidth={4} />
      <rect x={870} y={870 - 190 * h} width={80} height={190 * h} rx={10} fill="#ffd23f" {...P} strokeWidth={4} />
      <path d={`M910,${845 - 190 * h} l0,-40 m-22,22 l22,-22 l22,22`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={h > 0.5 ? 1 : 0} />
      <Callout x={528} y={1205} tx={390} ty={700} t="Célula EC" o={pop(f, 6)} s={1.2} />
      <Callout x={540} y={1380} tx={420} ty={1700} t="Serotonina" o={pop(f, 30)} s={1.25} />
    </Info>
  );
};

const P16: React.FC = () => { // y el colon empieza a apretar
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a8a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 54], [1.1, 1.0])} cy={1180}>
      <Colon y={1180} onda={lin(f, [0, 54], [0.1, 0.5])} bolo={lin(f, [0, 54], [0.3, 0.5])} />
      {[0, 1, 2].map((k) => <Sero key={k} x={((k * 330 + f * 3) % 1000) + 40} y={1480 + (k % 2) * 40} s={0.9} />)}
      <Callout x={200} y={980} tx={230} ty={720} t="Músculo" o={pop(f, 4)} s={1.2} />
      <Callout x={720} y={1260} tx={820} ty={1660} t="Colon" o={pop(f, 16)} s={1.1} />
    </Info>
  );
};

const P17: React.FC = () => { // y a empujar como loco.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  const prog = lin(f, [0, 52], [0.05, 1]);
  const pts = Array.from({ length: 70 }).map((_, i) => { const u = i / 69; const v = Math.pow(Math.max(0, Math.sin(u * Math.PI * 8)), 6); return [220 + u * 640, 960 - 20 - v * 170] as [number, number]; });
  return (
    <Info c={['#ffb04a', '#4a1a08']} tarjeta={false} s={1.05} cx={540 + sx} cy={1180 + sy}>
      <Colon y={1300} onda={(f * 0.03) % 1} bolo={lin(f, [0, 52], [0.3, 0.95])} prisa={1} doble />
      <rect x={160} y={690} width={760} height={300} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={220} y={960} w={640} h={220} grid={0} />
      <path d={pts.filter((_, i) => i / 69 <= prog).map(([px, py], i) => `${i ? 'L' : 'M'}${px},${py}`).join(' ')} fill="none" stroke="#ff3a4a" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
    </Info>
  );
};

const P18: React.FC = () => { // Con tanta prisa,
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 33], [1.05, 1.0])} cy={1150}>
      <DefsX />
      <Velocimetro x={290} y={1020} s={0.95} v={0.22 + Math.sin(f / 8) * 0.02} />
      <Velocimetro x={790} y={1020} s={0.95} v={ip(f, [0, 18], [0.3, 0.92]) + Math.sin(f / 2) * 0.03} />
      {[[290, 2], [790, 12]].map(([cx, vel], i) => <g key={i}>
        <rect x={cx - 200} y={1360} width={400} height={110} rx={55} fill="#e8785a" {...P} />
        <rect x={cx - 180} y={1380} width={360} height={70} rx={35} fill="#ffe8ee" stroke={INK} strokeWidth={4} />
        <ellipse cx={cx - 140 + ((f * vel) % 280)} cy={1415} rx={36} ry={26} fill="url(#nx-bolo)" stroke={INK} strokeWidth={4} />
      </g>)}
      <Callout x={120} y={1415} tx={170} ty={1620} t="Normal" o={pop(f, 4)} s={1.25} />
      <Callout x={960} y={1415} tx={910} ty={1620} t="Estrés" o={pop(f, 8)} s={1.25} />
    </Info>
  );
};

const P19: React.FC = () => { // no alcanza a absorber el agua,
  const f = useCurrentFrame();
  return (
    <Info c={['#5ab0ff', '#08203a']} tarjeta={false} s={ip(f, [0, 52], [1.05, 1.12])} cy={1200}>
      <Colon y={1280} onda={0.9} bolo={lin(f, [0, 52], [0.2, 0.7])} agua={1} absorbe={0.2} prisa={1} aguado={lin(f, [10, 45], [0, 1])} />
      <Tache x={900} y={820} s={1.3 * pop(f, 22)} />
      <Callout x={540} y={1180} tx={330} ty={1640} t="Agua" o={pop(f, 6)} s={1.3} />
      <Callout x={320} y={862} tx={420} ty={760} t="Capilar" o={pop(f, 14)} s={1.25} />
    </Info>
  );
};

const P20: React.FC = () => { // y sale todo con urgencia.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  const corre = ip(f, [0, 30], [120, 520]);
  return (
    <Stage colores={['#5ac0ff', '#0a2040']} bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={ip(f, [0, 64], [1.0, 1.15])}>
        <Bano lavaboY={2600}>
          <Inodoro x={820} y={1420} s={0.8} />
          <Persona r={VALE} x={corre} y={1200} s={0.78} inclina={14} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={panza} brazoD={{ e: [220, 0], m: [340, -60], mano: 'abierta' }} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${corre - 250 - k * 30},${1080 + k * 60} l-120,0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // Se cree que es un sistema antiguo:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a4a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 66], [1.25, 1.0])}>
        <Cueva>
          <Persona r={VALE} x={540} y={1250} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.4, 0.5] }} brazoI={abajoI} brazoD={{ e: [200, 160], m: [300, 280], mano: 'abierta' }} />
          {/* lanza */}
          <path d="M800,1500 L860,900" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M800,1500 L860,900" stroke="#8a5a3a" strokeWidth={12} strokeLinecap="round" />
          <path d="M860,900 L830,950 L880,940 Z M845,880 L880,940 L830,950 Z" fill="#9aa0a8" {...P} strokeWidth={5} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // para huir de un león,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540 + sx} cy={1180 + sy} s={1.0}>
        <Cueva>
          <Leon x={ip(f, [0, 46], [-100, 260])} y={1480} s={0.75} ruge={0.5 + 0.5 * Math.sin(f / 3)} corre={1} />
          <Persona r={VALE} x={ip(f, [0, 46], [640, 780])} y={1220} s={0.7} inclina={14} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [-1, 0], sudor: 1 }} brazoI={{ e: [-160, 100 + Math.sin(f / 2) * 60], m: [-40, -20], mano: 'abierta' }} brazoD={{ e: [180, 120 - Math.sin(f / 2) * 60], m: [320, 40], mano: 'abierta' }} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // mejor ir ligero.
  const f = useCurrentFrame();
  return (
    <Info c={['#8ad87a', '#0a3010']} tarjeta={false} s={ip(f, [0, 26], [1.0, 1.08])}>
      <Mochila x={ip(f, [0, 20], [700, 300])} y={ip(f, [0, 20], [1100, 1520])} s={1.1} r={ip(f, [0, 20], [0, -40])} />
      <Persona r={VALE} x={ip(f, [0, 26], [620, 800])} y={1200} s={0.75} inclina={10} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={{ e: [-200, 40], m: [-260, -140], mano: 'abierta' }} brazoD={{ e: [200, 40], m: [260, -140], mano: 'abierta' }} />
      <Palomita x={860} y={760} s={1.5 * pop(f, 10)} />
    </Info>
  );
};

const P24: React.FC = () => { // Lo malo es que tu cerebro no distingue
  const f = useCurrentFrame();
  return (
    <Info c={['#c89aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 67], [1.2, 1.0])} cy={1150}>
      <Cer x={540} y={1150} s={1.6} ojos="sueño" boca="plana" mira={[Math.sin(f / 8), 0]} />
      {/* lentes */}
      <g transform="translate(540,1180) scale(1.6)">
        <circle cx={-40} cy={-30} r={42} fill="#fff" fillOpacity={0.15} stroke={INK} strokeWidth={8} />
        <circle cx={40} cy={-30} r={42} fill="#fff" fillOpacity={0.15} stroke={INK} strokeWidth={8} />
        <path d="M-2,-30 L2,-30" stroke={INK} strokeWidth={8} />
      </g>
      <Duda x={860} y={800} s={1.2 * pop(f, 8)} />
      <Duda x={230} y={860} s={0.9 * pop(f, 16)} />
    </Info>
  );
};

const P25: React.FC = () => { // entre un león y tu jefe.
  const f = useCurrentFrame();
  const jefe = f > 26;
  return (
    <Stage colores={jefe ? ['#6ec8ff', '#0a2040'] : ['#ffb04a', '#4a1a08']} bokeh={false}>
      {!jefe ? (
        <Cam cx={540} cy={1200} s={1.05}>
          <Cueva><Leon x={480} y={1480} s={0.9} ruge={1} /></Cueva>
        </Cam>
      ) : (
        <Cam cx={540} cy={1150} s={ip(f, [26, 62], [1.0, 1.15])}>
          <Oficina mesaY={1480}>
            <Persona r={GODIN} x={700} y={1180} s={0.82} cabeza={{ boca: 'grande', cejas: 'enojo', mira: [-1, 0.3] }} brazoI={{ e: [-200, 0], m: [-340, -80], mano: 'señala' }} brazoD={abajoD} />
            <Persona r={VALE} x={250} y={1260} s={0.7} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, -0.3], sudor: 1 }} brazoI={abajoI} brazoD={panza} />
            {[0, 1, 2].map((k) => <path key={k} d={`M${520 - k * 40},${900 + k * 50} q-40,20 -80,0`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />)}
          </Oficina>
        </Cam>
      )}
      <Impacto x={540} y={1100} t={(f - 26) / 12} r={400} c="#fff" />
    </Stage>
  );
};

const P26: React.FC = () => { // Si te pasa casi diario o con dolor,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e86a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 79], [1.0, 1.12])}>
        <Oficina mesaY={1500}>
          <CalendarioPared x={800} y={830} s={0.9} hojas={lin(f, [0, 60], [0, 4])} />
          {/* marcas rojas en el calendario */}
          {Array.from({ length: 10 }).map((_, k) => <path key={k} transform={`translate(${690 + (k % 5) * 54},${830 + Math.floor(k / 5) * 60}) scale(${pop(f, 6 + k * 4)})`} d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" />)}
          <Persona r={VALE} x={330} y={1250} s={0.78} inclina={-6} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} brazoI={panza} brazoD={{ e: [100, 250], m: [-40, 310], mano: 'abierta' }} />
          {[0, 1].map((k) => <path key={'r' + k} d={`M${360 + k * 70},${1430 - (f * 2 + k * 10) % 30} l16,-20 l16,20`} fill="none" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />)}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // consulta al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 90], [1.0, 1.1])}>
        <Consultorio>
          <Persona r={LUPE} x={760} y={1230} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.3] }} brazoI={{ e: [-220, 100], m: [-320, 0], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={VALE} x={280} y={1250} s={0.76} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 220], m: [40, 300], mano: 'abierta' }} />
          <g transform={`translate(540,1000) scale(${0.7 * pop(f, 30)})`}><Tripa x={0} y={0} s={0.8} ojos="feliz" mueve={0.3} /></g>
          <Palomita x={540} y={780} s={1.2 * pop(f, 40)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [92, P2, 'destello'], [125, P3, 'barrido'], [168, P4, 'barrido'], [218, P5, 'barrido'], [236, P6, 'barrido'],
  [272, P7, 'zoom'], [339, P8, 'iris'], [384, P9, 'empuje'], [425, P10, 'barrido'], [480, P11, 'destello'], [510, P12, 'zoom'],
  [573, P13, 'destello'], [634, P14, 'zoom'], [668, P15, 'barrido'], [741, P16, 'zoom'], [795, P17, 'empuje'], [850, P18, 'barrido'],
  [885, P19, 'zoom'], [938, P20, 'destello'], [1004, P21, 'fundido'], [1071, P22, 'barrido'], [1117, P23, 'barrido'], [1143, P24, 'iris'],
  [1210, P25, 'destello'], [1272, P26, 'fundido'], [1351, P27, 'barrido'],
];
const CLAVES = ['intestino:', 'examen,', 'nervio', 'CRF.', 'serotonina,', 'agua,', 'león,', 'jefe.', 'médico.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
