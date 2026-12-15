/**
 * ¿Por qué te duele la cabeza cuando no tomas café ni soda? (2026-12-15, guion del usuario) — 59,5 s + remate
 * Abstinencia de cafeína: la adenosina (alarma de cansancio) se une a sus receptores; la cafeína los ocupa (cinta adhesiva
 * a la alarma); con el consumo diario aumentan los receptores y al dejarla llegan dolor de cabeza, cansancio e irritabilidad.
 * v2 (pedido): «Windows 98» → «batería al uno por ciento» (solo esa frase regrabada y empalmada); explicación de la cafeína como
 * láminas científicas cartoon: sinapsis con receptores, moléculas de adenosina y cafeína, zooms extremos cerebro→neuronas→sinapsis y taza→moléculas,
 * gráficas de adenosina y de receptores antes/después.
 * Receta «ilustrativa»: 35 planos, cada trozo de frase ilustrado; escenarios: oficina, computadora vieja, teatro, lámina de
 * la membrana con receptores (antes/después), calendario de tazas, alarma con cinta. Sin marcas: lata y vaso de refresco genéricos.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: El Godín (con Vale y la Dra. Lupe).
 * Fuentes: StatPearls (NCBI), PubMed «Caffeine and headaches», Frontiers in Neurology 2019.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra, Hormona, BurbujaSueno } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Reloj, Ventana } from '../../lib/Escenarios';
import { RayoDolor } from '../../lib/Escenas2';
import { Oficina, CalendarioPared } from '../../lib/Lugares';
import { Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache, Alto } from '../../lib/Cancer';
import { Ejes, Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1840;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora, VALE = REPARTO.deportista;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const mesaI: Br = { e: [-230, 210], m: [-120, 250] };
const mesaD: Br = { e: [230, 210], m: [120, 250] };
const ADENO = '#9a7ae0', CAFE = '#8a5a3a';

// ======================= utilería =======================
/** Molécula caricatura: anillo de purina (hexágono + pentágono). 'a' = adenosina (+ ribosa y gorrito), 'c' = cafeína (+ 3 metilos y casco) */
const Mol: React.FC<{ x: number; y: number; s?: number; tipo: 'a' | 'c'; ojos?: 'sueño' | 'feliz' | 'enojo' | 'susto' | 'normal'; boca?: 'bostezo' | 'sonrisa' | 'grande' | 'triste' | 'o' | 'plana'; seed?: number; baila?: number; rot?: number; brillo?: boolean }> = ({ x, y, s = 1, tipo, ojos, boca, seed = 0, baila = 0, rot = 0, brillo = false }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 5 + seed)) * 18 * baila;
  const c = tipo === 'a' ? '#a68af0' : '#f0a040', c2 = tipo === 'a' ? '#7a5ad0' : '#c87a20', cl = tipo === 'a' ? '#d8ccff' : '#ffd890';
  const o = ojos ?? (tipo === 'a' ? 'sueño' : 'feliz');
  const bo = boca ?? (tipo === 'a' ? 'bostezo' : 'grande');
  const hex = Array.from({ length: 6 }).map((_, k) => { const a = ((30 + 60 * k) * Math.PI) / 180; return `${(60 * Math.cos(a)).toFixed(1)},${(60 * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const R = 51, cx = 93.3;
  const pen = [180 - 36, 180 + 36, 180 + 108, 0, 72].map((d) => { const a = (d * Math.PI) / 180; return `${(cx + R * Math.cos(a)).toFixed(1)},${(R * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const bola = (bx: number, by: number, r: number, col: string, k: number) => <g key={k}><line x1={bx * 0.55} y1={by * 0.55} x2={bx} y2={by} stroke={INK} strokeWidth={7} /><circle cx={bx} cy={by} r={r} fill={col} stroke={INK} strokeWidth={5} /><circle cx={bx - r * 0.3} cy={by - r * 0.3} r={r * 0.3} fill="#fff" opacity={0.6} /></g>;
  return (
    <g transform={`translate(${x - 20 * s},${y - b}) scale(${s}) rotate(${rot + Math.sin(f / 9 + seed) * 4})`}>
      {brillo && <circle cx={20} cy={0} r={150} fill={c} opacity={0.25} />}
      {tipo === 'a' ? (
        <g><path d="M120,60 L150,110" stroke={INK} strokeWidth={7} /><polygon points="130,100 175,92 190,135 155,165 118,140" fill="#ff9ac0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />{bola(-48, -95, 20, '#7ae0ff', 1)}</g>
      ) : (
        <g>{bola(-95, -40, 22, '#ffd23f', 1)}{bola(0, 105, 22, '#ffd23f', 2)}{bola(120, -75, 22, '#ffd23f', 3)}</g>
      )}
      <polygon points={pen} fill={c2} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <polygon points={hex} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <polygon points={hex} fill="none" stroke={cl} strokeWidth={5} transform="scale(0.72)" opacity={0.8} />
      <ellipse cx={-26} cy={-34} rx={16} ry={8} fill="#fff" opacity={0.55} />
      {/* cara */}
      {o === 'sueño' ? <g><path d="M-36,-6 q12,8 24,0 M12,-6 q12,8 24,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
        : o === 'feliz' ? <g><path d="M-36,-2 q12,-14 24,0 M12,-2 q12,-14 24,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
          : <g>
            <ellipse cx={-22} cy={-6} rx={13} ry={o === 'susto' ? 17 : 14} fill="#fff" stroke={INK} strokeWidth={4} /><ellipse cx={22} cy={-6} rx={13} ry={o === 'susto' ? 17 : 14} fill="#fff" stroke={INK} strokeWidth={4} />
            <circle cx={-20} cy={-4} r={6} fill={INK} /><circle cx={24} cy={-4} r={6} fill={INK} />
            {o === 'enojo' && <path d="M-36,-26 L-10,-16 M36,-26 L10,-16" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
          </g>}
      {bo === 'bostezo' && <ellipse cx={0} cy={26} rx={10} ry={13} fill="#5a1020" stroke={INK} strokeWidth={4} />}
      {bo === 'sonrisa' && <path d="M-16,20 q16,16 32,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
      {bo === 'grande' && <path d="M-20,16 q20,30 40,0 Z" fill="#8a1a2a" stroke={INK} strokeWidth={4} />}
      {bo === 'o' && <ellipse cx={0} cy={26} rx={8} ry={10} fill={INK} />}
      {bo === 'triste' && <path d="M-14,32 q14,-12 28,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
      {bo === 'plana' && <path d="M-12,26 L12,26" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
      <ellipse cx={-40} cy={18} rx={9} ry={6} fill="#ff6a8a" opacity={0.5} /><ellipse cx={40} cy={18} rx={9} ry={6} fill="#ff6a8a" opacity={0.5} />
      {tipo === 'a' && <g transform="translate(-10,-52) rotate(-14)"><path d="M-46,10 Q-10,-50 40,-24 Q70,-6 74,30 L62,34 Q56,-4 30,-12 Q-10,-24 -46,14 Z" fill="#5a4ab0" stroke={INK} strokeWidth={4} /><circle cx={70} cy={38} r={11} fill="#fff" stroke={INK} strokeWidth={3} /></g>}
      {tipo === 'c' && <g transform="translate(0,-50)"><path d="M-52,6 Q-52,-44 0,-44 Q52,-44 52,6 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} /><rect x={-62} y={0} width={124} height={14} rx={7} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>}
    </g>
  );
};
/** Adenosina y cafeína (personajes = moléculas) */
const Adeno: React.FC<{ x: number; y: number; s?: number; ojos?: 'sueño' | 'feliz' | 'enojo' | 'susto' | 'normal'; boca?: 'bostezo' | 'sonrisa' | 'grande' | 'triste' | 'o' | 'plana'; seed?: number; baila?: number; brazos?: [number, number] }> = ({ x, y, s = 1, ojos, boca, seed = 0, baila = 0 }) => (
  <Mol x={x} y={y} s={s} tipo="a" ojos={ojos} boca={boca} seed={seed} baila={baila} />
);
const Cafeina: React.FC<{ x: number; y: number; s?: number; seed?: number; baila?: number; ojos?: 'feliz' | 'enojo' | 'normal' }> = ({ x, y, s = 1, seed = 0, baila = 0, ojos = 'feliz' }) => (
  <Mol x={x} y={y} s={s} tipo="c" ojos={ojos} seed={seed} baila={baila} />
);

/** Sinapsis científica-cartoon: terminal de arriba (amarilla, con vesículas), hendidura, membrana de abajo (bicapa) con receptores
 *  magenta y una señal (onda violeta) que baja por la neurona. ocup: 'a' | 'c' | '' por receptor. señal 0-1, bloqueo pinta la onda plana. */
const Sinap: React.FC<{ n?: number; ocup?: string[]; senal?: number; bloqueo?: boolean; nuevo?: number; children?: React.ReactNode; alarma?: number }> = ({ n = 4, ocup = [], senal = 0, bloqueo = false, nuevo = 0, children, alarma = 0 }) => {
  const f = useCurrentFrame();
  const w = 940 / n, Y = 1220;
  const onda = (a: number) => 'M60,1560 ' + Array.from({ length: 48 }).map((_, i) => `L${60 + i * 20},${1560 + Math.sin(i / 2 - f / 3) * a}`).join(' ');
  return (
    <g>
      {/* terminal presináptica */}
      <path d="M100,380 L100,780 Q100,960 540,960 Q980,960 980,780 L980,380 Z" fill="#ffb84a" {...P} />
      <path d="M150,400 L150,770 Q150,900 540,905" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.35} />
      {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${200 + (i % 5) * 170 + (i > 4 ? 85 : 0)},${640 + (i > 4 ? 140 : 0) + Math.sin(f / 10 + i) * 6})`}><circle r={42} fill="#fff3d0" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((k) => <circle key={k} cx={-14 + k * 14} cy={(k % 2) * 10 - 4} r={7} fill="#ff9a3a" />)}</g>)}
      {/* hendidura con partículas */}
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={80 + rnd(i) * 920} cy={990 + ((f * (0.6 + rnd(i + 2)) + rnd(i + 5) * 200) % 200)} r={5 + rnd(i + 1) * 5} fill="#bfe8ff" opacity={0.35} />)}
      {/* membrana postsináptica: bicapa */}
      <rect x={-400} y={Y} width={1880} height={900} fill="#1f8a8a" />
      <rect x={-400} y={Y + 140} width={1880} height={800} fill="#176a78" />
      {Array.from({ length: 30 }).map((_, i) => <g key={i}><circle cx={-380 + i * 66} cy={Y + 16} r={20} fill="#6ae8d8" stroke={INK} strokeWidth={4} /><circle cx={-380 + i * 66} cy={Y + 124} r={20} fill="#6ae8d8" stroke={INK} strokeWidth={4} /><path d={`M${-388 + i * 66},${Y + 36} q-6,34 0,68 M${-372 + i * 66},${Y + 36} q6,34 0,68`} fill="none" stroke="#bff8ee" strokeWidth={4} /></g>)}
      <line x1={-400} x2={1480} y1={Y - 4} y2={Y - 4} stroke={INK} strokeWidth={6} />
      {/* señal dentro de la neurona */}
      {alarma > 0 && <rect x={-400} y={Y + 150} width={1880} height={800} fill="#ff3a5a" opacity={alarma * (0.18 + 0.12 * Math.sin(f / 2))} />}
      <path d={onda(bloqueo ? 2 : 10 + senal * 70)} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" opacity={senal > 0 || bloqueo ? 1 : 0} />
      <path d={onda(bloqueo ? 2 : 10 + senal * 70)} fill="none" stroke={bloqueo ? '#8aa0b0' : '#c89aff'} strokeWidth={12} strokeLinecap="round" opacity={senal > 0 || bloqueo ? 1 : 0} />
      {/* receptores */}
      {Array.from({ length: n }).map((_, i) => {
        const cx = 70 + w * (i + 0.5);
        const sc = (i >= n - nuevo ? pop(f, (i - (n - nuevo)) * 5) : 1) * Math.min(1.25, w / 180);
        const o = ocup[i] ?? '';
        return (
          <g key={i} transform={`translate(${cx},${Y + 20}) scale(${sc})`}>
            {o === 'a' && <circle cx={0} cy={-40} r={120} fill="#c89aff" opacity={0.25 + 0.15 * Math.sin(f / 3 + i)} />}
            <path d="M-80,-110 L-80,40 Q-80,150 0,150 Q80,150 80,40 L80,-110 L48,-110 L48,30 Q48,90 0,90 Q-48,90 -48,30 L-48,-110 Z" fill="#ff5aa8" {...P} strokeWidth={6} />
            <path d="M-66,-96 L-66,30" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
            {o === 'a' && <Mol x={0} y={-20} s={0.5} tipo="a" seed={i} />}
            {o === 'c' && <Mol x={0} y={-20} s={0.5} tipo="c" seed={i} />}
          </g>
        );
      })}
      {children}
    </g>
  );
};

/** Red de neuronas brillantes (paso intermedio del zoom) */
const RedNeuronas: React.FC = () => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [[200, 700], [540, 560], [880, 760], [320, 1150], [760, 1220], [540, 960], [180, 1500], [900, 1480], [540, 1600]];
  return (
    <g>
      {[[0, 1], [1, 2], [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [3, 6], [4, 7], [6, 8], [7, 8], [3, 4]].map(([a, b], i) => <path key={i} d={`M${pts[a][0]},${pts[a][1]} Q${(pts[a][0] + pts[b][0]) / 2 + 60},${(pts[a][1] + pts[b][1]) / 2 - 40} ${pts[b][0]},${pts[b][1]}`} fill="none" stroke="#ffd23f" strokeWidth={10} opacity={0.8} />)}
      {pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={70} fill="#ffd23f" opacity={0.25 + 0.15 * Math.sin(f / 4 + i)} /><circle cx={x} cy={y} r={40} fill="#ffcf4a" stroke={INK} strokeWidth={6} /><circle cx={x - 10} cy={y - 6} r={8} fill={INK} /><circle cx={x + 12} cy={y - 6} r={8} fill={INK} /></g>)}
    </g>
  );
};

/** Batería de celular con nivel 0-1 */
const Bateria: React.FC<{ x: number; y: number; s?: number; nivel: number }> = ({ x, y, s = 1, nivel }) => {
  const f = useCurrentFrame();
  const rojo = nivel < 0.15;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-130} y={-300} width={260} height={560} rx={40} fill="#2a2a38" {...P} />
      <rect x={-50} y={-340} width={100} height={50} rx={14} fill="#2a2a38" {...P} />
      <rect x={-100} y={220 - 480 * Math.max(0.04, nivel)} width={200} height={480 * Math.max(0.04, nivel)} rx={20} fill={rojo ? (f % 16 < 8 ? '#ff3a4a' : '#a8202a') : '#3fd06a'} />
      <path d="M-90,-260 L-90,180" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.25} />
    </g>
  );
};

/** Taza de café (vacía o llena), con cara opcional */
const Taza: React.FC<{ x: number; y: number; s?: number; llena?: boolean; cara?: 'feliz' | 'triste' | 'heroe'; capa?: boolean }> = ({ x, y, s = 1, llena = true, cara, capa = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {capa && <path d={`M-90,-140 Q-200,${0 + Math.sin(f / 4) * 20} -150,120 L150,120 Q200,${0 - Math.sin(f / 4) * 20} 90,-140 Z`} fill="#e8453a" {...P} />}
      <ellipse cx={0} cy={130} rx={190} ry={30} fill="#d8dce4" {...P} />
      <path d="M120,-80 q110,0 100,80 q-10,70 -110,60" fill="none" stroke={INK} strokeWidth={36} />
      <path d="M120,-80 q110,0 100,80 q-10,70 -110,60" fill="none" stroke="#f4f1ea" strokeWidth={22} />
      <path d="M-140,-140 L140,-140 L120,110 Q0,140 -120,110 Z" fill="#f4f1ea" {...P} />
      <rect x={-140} y={-60} width={280} height={40} fill="#e8453a" opacity={0.85} />
      <ellipse cx={0} cy={-140} rx={140} ry={26} fill={llena ? '#5a321a' : '#e8e2d8'} {...P} strokeWidth={5} />
      {!llena && <ellipse cx={0} cy={-128} rx={70} ry={8} fill="#8a6a4a" opacity={0.5} />}
      {llena && [0, 1, 2].map((k) => <path key={k} d={`M${-50 + k * 50},-190 q-20,-40 0,-80 q20,-40 0,-80`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4 + 0.3 * Math.sin(f / 8 + k)} transform={`translate(0,${-(f % 30)})`} />)}
      {cara && (
        <g transform="translate(0,40)">
          <circle cx={-44} cy={-10} r={20} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={44} cy={-10} r={20} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={-42} cy={-6} r={9} fill={INK} /><circle cx={46} cy={-6} r={9} fill={INK} />
          {cara === 'triste' ? <path d="M-30,46 q30,-26 60,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" /> : <path d="M-36,28 q36,40 72,0" fill="#8a1a2a" stroke={INK} strokeWidth={6} />}
          {cara === 'heroe' && <rect x={-80} y={-34} width={160} height={36} rx={16} fill={INK} opacity={0.85} />}
          {cara === 'heroe' && <g><circle cx={-44} cy={-16} r={10} fill="#fff" /><circle cx={44} cy={-16} r={10} fill="#fff" /></g>}
        </g>
      )}
    </g>
  );
};

/** Lata de refresco genérica (sin marca) */
const Lata: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; vacia?: boolean }> = ({ x, y, s = 1, r = 0, c = '#3fb070', vacia = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80,-160 L80,-160 L90,-130 L90,140 L80,170 L-80,170 L-90,140 L-90,-130 Z" fill={c} {...P} />
    <ellipse cx={0} cy={-160} rx={80} ry={16} fill="#c8ccd8" {...P} strokeWidth={5} />
    <rect x={-20} y={-168} width={40} height={12} rx={6} fill="#8a8aa0" stroke={INK} strokeWidth={3} />
    <path d="M-90,-20 Q0,30 90,-20 L90,40 Q0,90 -90,40 Z" fill="#fff" opacity={0.85} />
    <path d="M-60,-120 L-60,120" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
    {[0, 1, 2].map((k) => <circle key={k} cx={-30 + k * 30} cy={100} r={8} fill="#fff" opacity={vacia ? 0 : 0.6} />)}
  </g>
);

/** Vaso de refresco de cola con hielos y popote (genérico) */
const VasoCola: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M40,-260 L90,-420" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M40,-260 L90,-420" stroke="#ff5a7a" strokeWidth={14} strokeLinecap="round" />
      <path d="M-130,-220 L130,-220 L100,200 L-100,200 Z" fill="#cfe8f5" opacity={0.6} {...P} />
      <path d="M-122,-160 L122,-160 L100,190 L-100,190 Z" fill="#3a1a10" />
      {[[-50, -130], [30, -110], [-10, -60]].map(([cx, cy], i) => <rect key={i} x={cx - 34} y={cy - 30} width={68} height={60} rx={12} fill="#e8f6ff" opacity={0.9} stroke={INK} strokeWidth={4} transform={`rotate(${15 * i},${cx},${cy})`} />)}
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-80 + rnd(i) * 160} cy={180 - ((f * 3 + i * 40) % 320)} r={6} fill="#fff" opacity={0.5} />)}
      <path d="M-100,-200 L-90,160" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.4} />
    </g>
  );
};

/** Computadora vieja beige con barra de carga */
const CompuVieja: React.FC<{ x: number; y: number; s?: number; carga: number; reloj?: boolean }> = ({ x, y, s = 1, carga, reloj = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={180} width={600} height={90} rx={14} fill="#d8ceb0" {...P} />
      <rect x={-220} y={196} width={300} height={20} rx={6} fill="#2a2a38" />
      <rect x={-90} y={120} width={180} height={70} fill="#c8bea0" {...P} />
      <rect x={-290} y={-330} width={580} height={460} rx={40} fill="#e4dcc0" {...P} />
      <rect x={-240} y={-290} width={480} height={360} rx={26} fill="#1e6a8a" stroke={INK} strokeWidth={6} />
      <g transform="translate(0,-120) scale(0.45)"><Cerebro ojos="sueño" boca="bostezo" /></g>
      <rect x={-180} y={10} width={360} height={36} rx={8} fill="#c8ccd8" stroke={INK} strokeWidth={5} />
      <rect x={-174} y={16} width={348 * carga} height={24} rx={6} fill="#3a5ad8" />
      {reloj && <g transform={`translate(170,-220) rotate(${f * 6})`}><path d="M-24,-30 L24,-30 L0,0 L24,30 L-24,30 L0,0 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>}
      <circle cx={230} cy={100} r={12} fill="#3fb85a" stroke={INK} strokeWidth={3} />
      <path d="M-230,-280 L-120,-280 L-230,-180 Z" fill="#fff" opacity={0.12} />
    </g>
  );
};

/** Sirena de alarma (con cinta opcional) */
const Sirena: React.FC<{ x: number; y: number; s?: number; cinta?: number; suena?: boolean }> = ({ x, y, s = 1, cinta = 0, suena = true }) => {
  const f = useCurrentFrame();
  const on = suena && f % 12 < 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {on && cinta < 1 && [0, 1, 2].map((k) => <line key={k} x1={0} y1={-170} x2={0} y2={-230} stroke="#ff3a4a" strokeWidth={14} strokeLinecap="round" transform={`rotate(${-50 + k * 50},0,-20)`} opacity={1 - cinta} />)}
      {on && cinta < 1 && <circle cx={0} cy={-40} r={220} fill="#ff3a4a" opacity={0.15 * (1 - cinta)} />}
      <path d="M-120,40 L-110,-80 Q0,-190 110,-80 L120,40 Z" fill={on && cinta < 1 ? '#ff3a4a' : '#b8202a'} {...P} />
      <path d="M-70,-90 q30,-50 80,-60" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      <rect x={-160} y={30} width={320} height={70} rx={16} fill="#5a5a6a" {...P} />
      {cinta > 0 && (
        <g opacity={Math.min(1, cinta * 2)}>
          <rect x={-170} y={-70} width={340 * Math.min(1, cinta * 1.5)} height={60} fill="#b8bcc4" stroke={INK} strokeWidth={5} transform="rotate(-25,0,-40)" />
          {cinta > 0.5 && <rect x={-170} y={-70} width={340 * Math.min(1, (cinta - 0.5) * 2)} height={60} fill="#c8ccd4" stroke={INK} strokeWidth={5} transform="rotate(25,0,-40)" />}
        </g>
      )}
    </g>
  );
};

/** Lámina: membrana de neurona con receptores (copas). ocup: 'a' adenosina, 'c' cafeína, '' vacío */
const Membrana: React.FC<{ y: number; n: number; ocup?: string[]; nuevo?: number; brillo?: number }> = ({ y, n, ocup = [], nuevo = 0, brillo = 0 }) => {
  const f = useCurrentFrame();
  const w = 1000 / n;
  return (
    <g>
      <rect x={-400} y={y + 60} width={1880} height={700} fill="#f4b8c8" {...P} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-380 + i * 66} cy={y + 80} r={22} fill="#f8d0dc" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 30 }).map((_, i) => <path key={'t' + i} d={`M${-380 + i * 66},${y + 102} q-8,30 0,60 M${-380 + i * 66 + 10},${y + 102} q8,30 0,60`} fill="none" stroke="#d07090" strokeWidth={4} />)}
      <circle cx={540} cy={y + 420} r={brillo * 240} fill="#ffe26a" opacity={0.3} />
      {Array.from({ length: n }).map((_, i) => {
        const cx = 40 + w * (i + 0.5);
        const sc = i >= n - nuevo ? pop(f, (i - (n - nuevo)) * 5) : 1;
        const o = ocup[i] ?? '';
        return (
          <g key={i} transform={`translate(${cx},${y}) scale(${sc * Math.min(1.7, w / 140)})`}>
            <path d="M-56,-60 L-56,40 Q-56,90 0,90 Q56,90 56,40 L56,-60 L34,-60 L34,40 Q34,64 0,64 Q-34,64 -34,40 L-34,-60 Z" fill="#3fb8a8" {...P} strokeWidth={5} />
            <rect x={-40} y={90} width={80} height={60} rx={10} fill="#2a988a" stroke={INK} strokeWidth={5} />
            {o === 'a' && <Adeno x={0} y={10} s={0.42} seed={i} />}
            {o === 'c' && <Cafeina x={0} y={10} s={0.42} seed={i} />}
          </g>
        );
      })}
    </g>
  );
};

/** Teatro con telón */
const Teatro: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#2a0e1a" />
    <rect x={-400} y={1480} width={1880} height={800} fill="#8a5a3a" {...P} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-400 + i * 160} x2={-400 + i * 160} y1={1480} y2={2200} stroke={INK} strokeWidth={4} opacity={0.4} />)}
    <circle cx={540} cy={1200} r={420} fill="#ffe8a0" opacity={0.25} />
    {children}
    {[-1, 1].map((k) => (
      <g key={k}>
        <path d={k < 0 ? 'M-400,380 L260,380 Q200,900 120,1480 L-400,1480 Z' : 'M1480,380 L820,380 Q880,900 960,1480 L1480,1480 Z'} fill="#c8203a" {...P} />
        {[0, 1, 2, 3].map((j) => <path key={j} d={k < 0 ? `M${-300 + j * 140},400 Q${-260 + j * 150},900 ${-300 + j * 120},1470` : `M${1380 - j * 140},400 Q${1340 - j * 150},900 ${1380 - j * 120},1470`} fill="none" stroke="#8a1028" strokeWidth={10} />)}
      </g>
    ))}
    <rect x={-400} y={330} width={1880} height={90} fill="#a8183a" {...P} />
  </g>
);

const sentado = { x: 540, y: 1130 };

// ======================= planos =======================
const P1: React.FC = () => { // ¿Un día no tomas tu café
  const f = useCurrentFrame();
  const dentro = f >= 30;
  return (
    <Stage fondo="noche" bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [6, 30], [540, 540])} cy={ip(f, [6, 30], [1150, 880])} s={ip(f, [6, 30], [1.05, 3.6])}>
          <Oficina vapor={false}>
            <Persona r={GODIN} {...sentado} cabeza={{ boca: 'o', cejas: 'preocupado', parpado: 0.5, mira: [-1, 0.6] }} brazoI={{ e: [-230, 150], m: [-330, 200], mano: 'abierta' }} brazoD={mesaD} />
          </Oficina>
        </Cam>
      ) : (
        <Info c={['#f59ac0', '#4a1030']} tarjeta={false} s={ip(f, [30, 44], [1.3, 1.0])}>
          <g transform="translate(540,1080) scale(1.6)"><Cerebro ojos="sueño" boca="bostezo" /></g>
          <Impacto x={540} y={1080} t={(f - 30) / 12} r={340} c="#fff" />
        </Info>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // ni tu soda
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad0a0', '#0a3a20']} tarjeta={false}>
      <Taza x={330} y={1150} s={0.9} llena={false} cara="triste" />
      <Lata x={780} y={1180} s={1.0} r={ip(f, [4, 16], [0, 80])} vacia />
      <Tache x={540} y={760} s={1.3 * pop(f, 4)} />
    </Info>
  );
};

const P3: React.FC = () => { // y para el mediodía
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1150} s={1.05}>
        <Oficina vapor={false}>
          <Persona r={GODIN} {...sentado} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.4 }} brazoI={mesaI} brazoD={mesaD} />
        </Oficina>
      </Cam>
      <Reloj x={820} y={680} r={140 * pop(f, 0)} hora={ip(f, [0, 30], [10, 12])} cara ojos="sueño" />
    </Stage>
  );
};

const P4: React.FC = () => { // sientes que tu cerebro está funcionando
  const f = useCurrentFrame();
  return (
    <Info c={['#f59ac0', '#4a1030']} tarjeta={false}>
      <g transform={`translate(540,1100) scale(1.5) rotate(${Math.sin(f / 10) * 3})`}><Cerebro ojos="sueño" boca="bostezo" patas={0.3} /></g>
      {[0, 1, 2].map((k) => <circle key={k} cx={760 + k * 60} cy={720} r={20} fill="#fff" opacity={(Math.floor(f / 8) % 3) >= k ? 1 : 0.25} stroke={INK} strokeWidth={4} />)}
    </Info>
  );
};

const P5: React.FC = () => { // la batería al uno por ciento?
  const f = useCurrentFrame();
  const n = ip(f, [0, 30], [0.5, 0.01]);
  return (
    <Info c={['#ff7a6a', '#3a0a14']} tarjeta={false} s={ip(f, [0, 60], [1.0, 1.06])}>
      <Bateria x={700} y={1150} s={1.15 * pop(f, 0)} nivel={n} />
      <g transform={`translate(330,1250) scale(0.9) rotate(${-8 + Math.sin(f / 8) * 3})`}><Cerebro ojos="sueño" boca="bostezo" /></g>
      <Cifra x={540} y={780} texto={`${Math.max(1, Math.round(n * 100))}%`} s={0.9 * pop(f, 6)} />
    </Info>
  );
};

const P6: React.FC = () => { // No es drama…
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a1a2a', '#0e0408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.05}>
        <Teatro>
          <Persona r={GODIN} x={540} y={1060} s={0.75} inclina={-14} cabeza={{ boca: 'abierta', cejas: 'preocupado', parpado: 0.3, mira: [0, -1] }} brazoI={{ e: [-230, -40], m: [-110, -200], mano: 'abierta' }} brazoD={{ e: [230, -40], m: [360, -120], mano: 'abierta' }} />
        </Teatro>
      </Cam>
      {f > 12 && <Tache x={830} y={700} s={1.3 * pop(f, 12)} />}
    </Stage>
  );
};

const P7: React.FC = () => { // ¡es abstinencia de cafeína!
  const f = useCurrentFrame();
  return (
    <Info c={['#c88a4a', '#3a1a08']} tarjeta={false} s={ip(f, [0, 20], [1.25, 1.0])}>
      <Taza x={540} y={1150} s={1.6} llena={false} cara="triste" />
      <Impacto x={540} y={1100} t={f / 14} r={420} c="#fff" />
      {[0, 1, 2].map((k) => <Cafeina key={k} x={220 + k * 320} y={720 - ((f * 2 + k * 40) % 60)} s={0.55 * pop(f, 10 + k * 6)} seed={k} ojos="normal" />)}
      <Callout x={540} y={720} tx={540} ty={560} t="Cafeína" o={pop(f, 20)} s={1.3} />
    </Info>
  );
};

const P8: React.FC = () => { // Durante el día,
  const f = useCurrentFrame();
  const t = lin(f, [0, 30], [0, 1]);
  return (
    <Stage colores={['#ffb050', '#4a1a2a']} bokeh={false}>
      <path d="M100,1400 Q540,500 980,1400" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 16" opacity={0.5} />
      <g transform={`translate(${100 + t * 880},${1400 - Math.sin(t * Math.PI) * 900 * 0.75})`}>
        <circle r={110} fill="#ffd23f" {...P} />
        {Array.from({ length: 8 }).map((_, k) => <line key={k} x1={0} y1={-140} x2={0} y2={-180} stroke="#ffd23f" strokeWidth={12} strokeLinecap="round" transform={`rotate(${k * 45 + f * 2})`} />)}
        <path d="M-36,10 q36,30 72,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={-34} cy={-20} r={10} fill={INK} /><circle cx={34} cy={-20} r={10} fill={INK} />
      </g>
      <rect x={-10} y={1400} width={1100} height={600} fill="#3a2a4a" {...P} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={40 + k * 210} y={1240 - (k % 2) * 120} width={160} height={200 + (k % 2) * 120} fill="#5a4a7a" {...P} strokeWidth={5} />)}
    </Stage>
  );
};

const P9: React.FC = () => { // tu cerebro acumula una sustancia
  const f = useCurrentFrame();
  const t = ip(f, [0, 44], [0, 1]);
  const X0 = 170, Y0 = 1480, W = 760, H = 640;
  const pts = Array.from({ length: Math.max(2, Math.round(40 * t)) }).map((_, i) => { const u = i / 39; return [X0 + u * W, Y0 - (0.08 + 0.85 * u ** 1.3) * H]; });
  const d = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
  const [lx, ly] = pts[pts.length - 1];
  return (
    <Info c={['#6a5ae0', '#140a40']}>
      <Ejes x={X0} y={Y0} w={W} h={H} xl="Horas despierto" yl="Adenosina" />
      <path d={`${d} L${lx},${Y0} L${X0},${Y0} Z`} fill="#a68af0" opacity={0.3} />
      <path d={d} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#9a6af0" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <Mol x={lx} y={ly - 60} s={0.45} tipo="a" ojos={t > 0.7 ? 'sueño' : 'normal'} boca={t > 0.7 ? 'bostezo' : 'o'} />
      <g transform={`translate(${X0 + 40},${Y0 + 120})`}><circle r={30} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>
      <g transform={`translate(${X0 + W - 20},${Y0 + 120})`}><circle r={30} fill="#fff6c0" stroke={INK} strokeWidth={4} /><circle cx={12} cy={-8} r={26} fill="#fffaf0" /></g>
    </Info>
  );
};

const P10: React.FC = () => { // llamada adenosina,
  const f = useCurrentFrame();
  const dentro = f >= 14;
  return dentro ? (
    <Info c={['#b8a0f0', '#1a0e40']} tarjeta={false} s={ip(f, [14, 48], [1.25, 1.0])}>
      <Mol x={540} y={1120} s={2.6} tipo="a" brillo />
      <Impacto x={540} y={1120} t={(f - 14) / 12} r={420} c="#fff" />
      <Callout x={420} y={1060} tx={380} ty={660} t="Adenosina" o={pop(f, 18)} s={1.4} />
      <Zzz x={800} y={760} />
    </Info>
  ) : (
    <Info c={['#f59ac0', '#4a1030']} tarjeta={false} s={ip(f, [0, 14], [1.0, 4.5])} cy={ip(f, [0, 14], [1080, 1000])}>
      <g transform="translate(540,1080) scale(1.4)"><Cerebro ojos="sueño" boca="bostezo" /></g>
    </Info>
  );
};

const P11: React.FC = () => { // que básicamente es la alarma
  const f = useCurrentFrame();
  return (
    <Info c={['#ff8a7a', '#4a0a1a']} tarjeta={false}>
      <Sirena x={540} y={1060} s={1.4 * pop(f, 0)} />
      <Adeno x={300} y={1420} s={0.8} brazos={[-60, 60]} ojos="feliz" boca="grande" baila={1} />
      <Adeno x={800} y={1420} s={0.8} seed={2} brazos={[-60, 60]} ojos="feliz" boca="grande" baila={1} />
    </Info>
  );
};

const P12: React.FC = () => { // que te avisa que necesitas descansar.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 70], [1.05, 1.2])}>
        <Oficina vapor={false}>
          <Persona r={GODIN} {...sentado} cabeza={{ boca: 'bostezo', cejas: 'cansado', parpado: 0.3 }} brazoI={{ e: [-230, 60], m: [-300, -60], mano: 'puño' }} brazoD={mesaD} />
        </Oficina>
      </Cam>
      <BurbujaSueno x={790} y={640} s={0.9 * pop(f, 10)} desdeX={620} desdeY={800}>
        <rect x={-120} y={-30} width={240} height={70} rx={14} fill="#7a9ac8" {...P} strokeWidth={5} />
        <rect x={-110} y={-60} width={70} height={40} rx={14} fill="#fff" {...P} strokeWidth={4} />
        <rect x={-120} y={40} width={20} height={40} fill="#6a4a3a" /><rect x={100} y={40} width={20} height={40} fill="#6a4a3a" />
      </BurbujaSueno>
    </Stage>
  );
};

const P13: React.FC = () => { // Esta sustancia se conecta a unos receptores (ZOOM EXTREMO: cerebro → neuronas → sinapsis)
  const f = useCurrentFrame();
  if (f < 14) return (
    <Info c={['#f59ac0', '#4a1030']} tarjeta={false} s={ip(f, [0, 14], [1.0, 5])} cx={600} cy={1000}>
      <g transform="translate(540,1080) scale(1.4)"><Cerebro ojos="sueño" boca="bostezo" /></g>
    </Info>
  );
  if (f < 30) return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false} s={ip(f, [14, 30], [1.0, 4.2])} cx={540} cy={960}>
      <RedNeuronas />
    </Info>
  );
  const llega = ip(f, [30, 70], [0, 1]);
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false} s={ip(f, [30, 86], [1.2, 1.0])}>
      <Sinap n={4} ocup={llega > 0.98 ? ['a', 'a', 'a', 'a'] : []} />
      {llega < 0.98 && [0, 1, 2, 3].map((i) => <Mol key={i} x={70 + 235 * (i + 0.5)} y={1000 + llega * 200} s={0.6} tipo="a" seed={i} />)}
      <Impacto x={540} y={1100} t={(f - 30) / 12} r={460} c="#fff" />
      <Callout x={305} y={1330} tx={300} ty={1700} t="Receptor" o={pop(f, 36)} s={1.3} />
      <Callout x={540} y={700} tx={740} ty={560} t="Neurona" o={pop(f, 40)} s={1.3} />
    </Info>
  );
};

const P14: React.FC = () => { // y le dice:
  const f = useCurrentFrame();
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false} s={ip(f, [0, 27], [1.0, 1.12])} cy={1200}>
      <Sinap n={4} ocup={['a', 'a', 'a', 'a']} senal={ip(f, [0, 14], [0, 1])} />
      <Callout x={700} y={1560} tx={600} ty={1760} t="Cansancio" o={pop(f, 8)} s={1.3} />
    </Info>
  );
};

const P15: React.FC = () => { // «¡Oye, ya estás cansado!»
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={900 + sy} s={ip(f, [0, 58], [1.4, 1.7])}>
        <Oficina vapor={false}>
          <Persona r={GODIN} {...sentado} inclina={ip(f, [0, 50], [0, 18])} cabeza={{ boca: 'bostezo', cejas: 'cansado', parpado: ip(f, [0, 50], [0.5, 0.1]) }} brazoI={mesaI} brazoD={mesaD} />
        </Oficina>
      </Cam>
      <Zzz x={760} y={700} />
      <Adeno x={250} y={760} s={0.7} ojos="enojo" boca="grande" brazos={[-80, 20]} baila={1} />
    </Stage>
  );
};

const P16: React.FC = () => { // Pero aquí entran el café
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd23f', '#6a3a0a']} tarjeta={false}>
      <Taza x={lin(f, [0, 14], [1300, 540])} y={1120} s={1.4} cara="heroe" capa />
      {f > 14 && <Impacto x={540} y={1100} t={(f - 14) / 14} r={420} c="#fff" />}
    </Info>
  );
};

const P17: React.FC = () => { // y algunos refrescos,
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad0f0', '#0a2a4a']} tarjeta={false}>
      <Lata x={300} y={1150} s={1.1 * pop(f, 0)} c="#e8453a" r={-8} />
      <Lata x={780} y={1150} s={1.1 * pop(f, 8)} c="#3a6ad8" r={8} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={200 + rnd(i) * 680} cy={1500 - ((f * 6 + i * 70) % 800)} r={10 + rnd(i + 1) * 10} fill="#fff" opacity={0.5} />)}
    </Info>
  );
};

const P18: React.FC = () => { // como la Coca-Cola.
  const f = useCurrentFrame();
  return (
    <Info c={['#e8453a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 38], [1.1, 1.0])}>
      <VasoCola x={540} y={1150} s={1.5 * pop(f, 0)} />
    </Info>
  );
};

const P19: React.FC = () => { // Ambos pueden contener cafeína, (ZOOM EXTREMO: taza → bebida → moléculas)
  const f = useCurrentFrame();
  if (f < 16) return (
    <Info c={['#c88a4a', '#3a1a08']} tarjeta={false} s={ip(f, [0, 16], [1.0, 6])} cx={540} cy={ip(f, [0, 16], [1050, 1010])}>
      <Taza x={540} y={1150} s={1.3} />
    </Info>
  );
  return (
    <Stage colores={['#8a4a1a', '#1a0804']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [16, 56], [1.3, 1.0])}>
        {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={1920 - ((f * (2 + rnd(i + 1) * 3) + rnd(i + 4) * 1920) % 1920)} r={10 + rnd(i + 2) * 18} fill="#fff" opacity={0.12} />)}
        {[[300, 820], [780, 900], [520, 1250], [250, 1500], [820, 1480]].map(([x, y], i) => <Mol key={i} x={x} y={y + Math.sin(f / 7 + i) * 20} s={0.85 * pop(f, 16 + i * 4)} tipo="c" seed={i} rot={i * 20} brillo={i === 2} />)}
      </Cam>
      <Impacto x={540} y={1080} t={(f - 16) / 12} r={460} c="#fff" />
      <Callout x={520} y={1180} tx={700} ty={640} t="Cafeína" o={pop(f, 22)} s={1.4} />
    </Stage>
  );
};

const P20: React.FC = () => { // que ocupa esos receptores
  const f = useCurrentFrame();
  const llega = ip(f, [0, 28], [0, 1]);
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false}>
      <Sinap n={4} ocup={llega > 0.98 ? ['c', 'c', 'c', 'c'] : []} />
      {llega < 0.98 && [0, 1, 2, 3].map((i) => <Mol key={i} x={70 + 235 * (i + 0.5)} y={1000 + llega * 200} s={0.6} tipo="c" seed={i} />)}
      {[0, 1, 2].map((k) => <Mol key={k} x={260 + k * 280} y={1040 - llega * 60} s={0.5} tipo="a" seed={k} ojos="susto" boca="o" rot={-20 + k * 20} />)}
    </Info>
  );
};

const P21: React.FC = () => { // y bloquea temporalmente la señal de cansancio.
  const f = useCurrentFrame();
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false} s={ip(f, [0, 96], [1.0, 1.08])} cy={1150}>
      <Sinap n={4} ocup={['c', 'c', 'c', 'c']} bloqueo />
      <Alto x={540} y={1600} s={0.7 * pop(f, 8)} />
      {[0, 1, 2].map((k) => <Mol key={k} x={260 + k * 280} y={1010 + Math.sin(f / 6 + k) * 16} s={0.5} tipo="a" seed={k} ojos="enojo" boca="triste" />)}
      <Reloj x={880} y={1640} r={90 * pop(f, 30)} hora={ip(f, [30, 96], [1, 4])} />
    </Info>
  );
};

const P22: React.FC = () => { // Es como ponerle cinta adhesiva a la alarma
  const f = useCurrentFrame();
  return (
    <Info c={['#ff8a7a', '#4a0a1a']} tarjeta={false}>
      <Sirena x={540} y={1100} s={1.5} cinta={ip(f, [10, 50], [0, 1])} />
      {/* rollo de cinta */}
      <g transform={`translate(${ip(f, [0, 50], [200, 820])},${ip(f, [0, 50], [800, 760])}) rotate(${f * 8})`}>
        <circle r={80} fill="#b8bcc4" {...P} /><circle r={40} fill="#ff8a7a" {...P} strokeWidth={5} />
      </g>
    </Info>
  );
};

const P23: React.FC = () => { // de tu cuerpo.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ad8', '#101a48']} bokeh={false}>
      <Cam cx={540} cy={1120} s={1.1}>
        <Oficina>
          <Persona r={GODIN} {...sentado} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0.3] }} brazoI={{ e: [-200, 200], m: [-60, 250 + Math.sin(f * 2) * 12] }} brazoD={{ e: [200, 200], m: [80, 250 - Math.sin(f * 2) * 12] }} />
        </Oficina>
      </Cam>
      <Sirena x={830} y={720} s={0.55} cinta={1} suena={false} />
    </Stage>
  );
};

const P24: React.FC = () => { // ¿El problema?
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 30], [1.0, 1.12])}>
        <Consultorio piso={1620}>
          <Persona r={LUPE} x={540} y={1280} s={0.78} cabeza={{ boca: 'o', cejas: 'preocupado' }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [170, -250], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // Si consumes cafeína todos los días,
  const f = useCurrentFrame();
  return (
    <Info c={['#c88a4a', '#3a1a08']} tarjeta={false}>
      {Array.from({ length: 14 }).map((_, i) => (
        <g key={i} transform={`translate(${190 + (i % 7) * 117},${880 + Math.floor(i / 7) * 300})`}>
          <rect x={-52} y={-110} width={104} height={220} rx={12} fill="#fff" {...P} strokeWidth={5} />
          <rect x={-52} y={-110} width={104} height={40} rx={12} fill="#e8453a" stroke={INK} strokeWidth={5} />
          <g transform={`scale(${0.3 * pop(f, i * 4)})`}><Taza x={0} y={80} /></g>
        </g>
      ))}
    </Info>
  );
};

const P26: React.FC = () => { // tu cerebro se adapta (zoom: cerebro con casco → neurona en obra)
  const f = useCurrentFrame();
  if (f < 16) return (
    <Info c={['#f59ac0', '#4a1030']} tarjeta={false} s={ip(f, [0, 16], [1.0, 4.5])}>
      <g transform="translate(540,1100) scale(1.5)"><Cerebro ojos="feliz" boca="sonrisa" /></g>
      <g transform="translate(540,830)"><path d="M-150,30 Q-150,-110 0,-110 Q150,-110 150,30 Z" fill="#ffd23f" {...P} /><rect x={-180} y={20} width={360} height={30} rx={12} fill="#ffd23f" {...P} /></g>
    </Info>
  );
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false}>
      <Sinap n={6} nuevo={ip(f, [16, 34], [0, 2]) > 1 ? 2 : 0} />
      <Impacto x={540} y={1240} t={(f - 16) / 12} r={420} c="#fff" />
      {[0, 1].map((k) => <g key={k} transform={`translate(${700 + k * 160},${1140}) rotate(${Math.sin(f / 3 + k) * 25})`}><rect x={-8} y={-110} width={16} height={120} fill="#8a5a3a" {...P} strokeWidth={4} /><rect x={-40} y={-140} width={80} height={40} rx={8} fill="#8a8aa0" {...P} strokeWidth={4} /></g>)}
    </Info>
  );
};

const P27: React.FC = () => { // y aumenta la cantidad de receptores. (gráfica antes / después)
  const f = useCurrentFrame();
  const X0 = 220, Y0 = 1420, H = 620;
  const h2 = ip(f, [20, 50], [0.42, 0.84]);
  return (
    <Info c={['#6a5ae0', '#140a40']}>
      <Ejes x={X0} y={Y0} w={640} h={H} yl="Receptores" />
      <rect x={X0 + 80} y={Y0 - 0.42 * H} width={180} height={0.42 * H} rx={14} fill="#ff5aa8" {...P} />
      <rect x={X0 + 380} y={Y0 - h2 * H} width={180} height={h2 * H} rx={14} fill="#ff5aa8" {...P} />
      {Array.from({ length: Math.round(h2 * 10) }).map((_, k) => <path key={k} transform={`translate(${X0 + 470},${Y0 - 40 - k * 58}) scale(0.32)`} d="M-80,-110 L-80,40 Q-80,150 0,150 Q80,150 80,40 L80,-110 L48,-110 L48,30 Q48,90 0,90 Q-48,90 -48,30 L-48,-110 Z" fill="#fff" opacity={0.85} />)}
      {Array.from({ length: 4 }).map((_, k) => <path key={'a' + k} transform={`translate(${X0 + 170},${Y0 - 40 - k * 58}) scale(0.32)`} d="M-80,-110 L-80,40 Q-80,150 0,150 Q80,150 80,40 L80,-110 L48,-110 L48,30 Q48,90 0,90 Q-48,90 -48,30 L-48,-110 Z" fill="#fff" opacity={0.85} />)}
      <Etiq x={X0 + 170} y={Y0 + 60} t="Antes" s={1.1} />
      <Etiq x={X0 + 470} y={Y0 + 60} t="Después" s={1.1} />
      <Cifra x={X0 + 470} y={Y0 - h2 * H - 70} texto="x2" s={0.6 * pop(f, 30)} />
    </Info>
  );
};

const P28: React.FC = () => { // Entonces, cuando dejas de tomarla,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1120} s={1.1}>
        <Oficina vapor={false}>
          <Persona r={GODIN} {...sentado} cabeza={{ boca: 'plana', cejas: 'normal', mira: [-1, 0.4] }} brazoI={{ e: [-230, 120], m: [-340, 160], mano: 'abierta' }} brazoD={mesaD} />
        </Oficina>
      </Cam>
      <Taza x={ip(f, [0, 30], [260, 120])} y={1120} s={0.5} llena={false} cara="triste" />
      {f > 20 && <Tache x={200} y={880} s={pop(f, 20)} />}
    </Stage>
  );
};

const P29: React.FC = () => { // aparecen los reclamos:
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false} cx={540 + sx} cy={1080 + sy}>
      <Sinap n={8} ocup={Array.from({ length: 8 }).map((_, i) => (f > 6 + i * 3 ? 'a' : ''))} senal={ip(f, [10, 30], [0.3, 1])} alarma={ip(f, [10, 30], [0, 1])} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Mol x={250 + k * 290} y={1040} s={0.55} tipo="a" seed={k} ojos="enojo" boca="grande" baila={1} />
          <g transform={`translate(${320 + k * 290},${990}) rotate(-20)`}><path d="M0,0 L80,-40 L80,40 Z" fill="#ffd23f" {...P} strokeWidth={5} /><rect x={-20} y={-14} width={24} height={28} fill="#ffd23f" {...P} strokeWidth={4} /></g>
        </g>
      ))}
    </Info>
  );
};

const P30: React.FC = () => { // dolor de cabeza,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 5);
  return (
    <Stage colores={['#c8503a', '#3a0e08']} bokeh={false}>
      <Cam cx={540 + sx} cy={900 + sy} s={1.55}>
        <Oficina vapor={false}>
          <Persona r={GODIN} {...sentado} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1 }} brazoI={{ e: [-230, -20], m: [-150, -170], mano: 'abierta' }} brazoD={{ e: [230, -20], m: [150, -170], mano: 'abierta' }} />
        </Oficina>
      </Cam>
      <RayoDolor x={330} y={620} s={1.1} />
      <RayoDolor x={760} y={640} s={1.1} r={30} />
    </Stage>
  );
};

const P31: React.FC = () => { // cansancio
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1050} s={1.3}>
        <Oficina vapor={false}>
          <Persona r={GODIN} x={540} y={1200} cabezaDy={60} inclina={30} cabeza={{ dormido: true, boca: 'bostezo' }} brazoI={mesaI} brazoD={mesaD} />
        </Oficina>
      </Cam>
      <Zzz x={720} y={720} />
    </Stage>
  );
};

const P32: React.FC = () => { // e irritabilidad.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={1.05}>
        <Oficina vapor={false} silla={false} />
        <g>
          <Persona r={GODIN} x={330} y={1150} s={0.8} cabeza={{ boca: 'dientes', cejas: 'enojo', rubor: 1, mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [330, -40], mano: 'puño' }} />
          <Persona r={VALE} x={820} y={1170} s={0.72} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0], sudor: 1 }} brazoI={{ e: [-220, 40], m: [-260, -60], mano: 'abierta' }} brazoD={abajoD} />
        </g>
      </Cam>
      {[0, 1].map((k) => <path key={k} d={`M${300 + k * 70},${620 - ((f * 3) % 40)} q-20,-30 0,-60 q20,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />)}
    </Stage>
  );
};

const P33: React.FC = () => { // Así que recuerda:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 36], [1.0, 1.1])}>
        <Consultorio piso={1620}>
          <Persona r={LUPE} x={540} y={1280} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [170, -250], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P34: React.FC = () => { // el café y la soda no eliminan tu cansancio…
  const f = useCurrentFrame();
  return (
    <Info c={['#b8a0f0', '#1a0e40']} tarjeta={false}>
      <Taza x={300} y={900} s={0.65} />
      <Lata x={780} y={900} s={0.75} c="#e8453a" />
      <Tache x={540} y={700} s={1.2 * pop(f, 40)} />
      {[0, 1, 2, 3].map((k) => <Adeno key={k} x={200 + k * 225} y={1400} s={0.6} seed={k} />)}
      <Zzz x={540} y={1200} />
    </Info>
  );
};

const P35: React.FC = () => { // ¡solamente le ponen en silencio la alarma!
  const f = useCurrentFrame();
  return (
    <Info c={['#ff8a7a', '#4a0a1a']} tarjeta={false} s={ip(f, [0, 130], [1.0, 1.12])}>
      <Sirena x={540} y={1000} s={1.4} cinta={1} />
      {[0, 1].map((k) => <Adeno key={k} x={260 + k * 560} y={1380} s={0.8} seed={k} ojos="enojo" boca="grande" baila={1} brazos={[-90, 90]} />)}
      {f > 40 && <Cafeina x={540} y={1430} s={0.7} ojos="feliz" />}
    </Info>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [44, P2, 'barrido'], [68, P3, 'zoom'], [99, P4, 'zoom'], [154, P5, 'destello'], [214, P6, 'barrido'],
  [247, P7, 'zoom'], [317, P8, 'fundido'], [345, P9, 'zoom'], [394, P10, 'iris'], [442, P11, 'destello'], [492, P12, 'barrido'],
  [562, P13, 'zoom'], [648, P14, 'empuje'], [675, P15, 'barrido'], [734, P16, 'destello'], [781, P17, 'barrido'], [812, P18, 'zoom'],
  [850, P19, 'fundido'], [906, P20, 'zoom'], [951, P21, 'empuje'], [1049, P22, 'destello'], [1120, P23, 'barrido'], [1155, P24, 'zoom'],
  [1186, P25, 'barrido'], [1257, P26, 'zoom'], [1292, P27, 'empuje'], [1368, P28, 'barrido'], [1428, P29, 'zoom'], [1475, P30, 'destello'],
  [1513, P31, 'fundido'], [1536, P32, 'destello'], [1577, P33, 'barrido'], [1614, P34, 'zoom'], [1708, P35, 'destello'],
];
const CLAVES = ['café', 'batería', 'cafeína!', 'adenosina,', 'receptores', 'cansado!».', 'Coca-Cola.', 'bloquea', 'cinta', 'problema?', 'receptores.', 'reclamos:', 'cabeza,', 'recuerda:', 'silencio'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
