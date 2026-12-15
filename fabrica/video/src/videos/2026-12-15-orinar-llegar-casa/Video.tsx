/**
 * ¿Por qué te dan ganas de orinar justo al llegar a casa? (2026-12-15, tarea diaria; pregunta de la gente) — 47,6 s + remate
 * «Incontinencia de la llave» (latchkey incontinence): condicionamiento tipo Pávlov; el cerebro ordena a la vejiga que
 * apriete al ver la casa. Receta «ilustrativa»: 31 planos, cada trozo de frase ilustrado, escenarios propios (calle nevada,
 * puerta, laboratorio de Pávlov, baño, sala, gimnasio del cerebro, consultorio) e infografías a color (vejiga con medidor,
 * cadena llave→puerta→baño, recorrido cerebro→vejiga sobre la silueta, intestino que aprieta).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: el barbudo (con Sofi, Doña Rosa y la Dra. Lupe).
 * Fuentes: Cleveland Clinic, Harvard Health, HARTMANN, INTEGRIS Health.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra, Nieve } from '../../lib/Utileria';
import { CalleNavidad, Sala, Sillon, Consultorio } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Bano } from '../../lib/Escenas2';
import { CalendarioPared, Laboratorio, Gimnasio, Mancuerna } from '../../lib/Lugares';
import { Cerebro, Intestino } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache, Alto } from '../../lib/Cancer';
import { Sinapsis } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1484;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora, SOFI = REPARTO.pareja, ROSA = REPARTO.abuela;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
/** manos juntas abajo (aguantándose) */
const aguantaI: Br = { e: [-190, 220], m: [-40, 330], mano: 'puño' };
const aguantaD: Br = { e: [190, 220], m: [40, 330], mano: 'puño' };

// ======================= utilería =======================
/** Llave dorada (con ojitos opcional) */
const Llave: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean }> = ({ x, y, s = 1, r = 0, cara = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <circle cx={-110} cy={0} r={70} fill="#ffd23f" {...P} />
    <circle cx={-110} cy={0} r={26} fill="#8a6a20" stroke={INK} strokeWidth={5} />
    <rect x={-50} y={-20} width={200} height={40} rx={10} fill="#ffd23f" {...P} />
    <path d="M100,20 L100,60 L120,60 L120,40 L140,40 L140,70 L150,70 L150,20 Z" fill="#ffd23f" {...P} strokeWidth={5} />
    <path d="M-150,-30 q20,-20 40,-24" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    {cara && <g><circle cx={-130} cy={-8} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-92} cy={-8} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-128} cy={-6} r={5} fill={INK} /><circle cx={-90} cy={-6} r={5} fill={INK} /><path d="M-124,18 q14,12 28,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>}
  </g>
);

/** Puerta de casa con cerradura (abre 0-1) */
const Puerta: React.FC<{ x: number; y: number; s?: number; abre?: number; llave?: number }> = ({ x, y, s = 1, abre = 0, llave = -1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-230} y={-520} width={460} height={1040} fill="#5a3a2a" {...P} />
    <rect x={-200} y={-490} width={400} height={1010} fill="#2a1a14" />
    {/* hoja de la puerta que gira */}
    <g transform={`translate(-200,0) scale(${1 - abre * 0.75},1) translate(200,0)`}>
      <rect x={-200} y={-490} width={400} height={1010} fill="#8a3a2a" {...P} />
      <rect x={-160} y={-440} width={320} height={380} rx={10} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={8} />
      <rect x={-160} y={-20} width={320} height={480} rx={10} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={8} />
      <circle cx={140} cy={0} r={24} fill="#ffd23f" {...P} strokeWidth={5} />
      <rect x={128} y={40} width={24} height={60} rx={8} fill="#ffd23f" {...P} strokeWidth={4} />
      <rect x={136} y={56} width={8} height={26} rx={3} fill={INK} />
    </g>
    {abre > 0.2 && <path d={`M-200,-490 L${-200 + 400 * (1 - abre * 0.75)},-490 L${-200 + 400 * (1 - abre * 0.75)},520 L-200,520 Z`} fill="none" />}
    {abre > 0.3 && <rect x={-200 + 400 * (1 - abre * 0.75)} y={-490} width={400 * abre * 0.75} height={1010} fill="#ffcf4a" opacity={0.85} />}
    {llave >= 0 && <Llave x={140 + 170 * (1 - llave)} y={70} s={0.6} r={llave * 90} />}
    {/* tapete */}
    <rect x={-220} y={520} width={440} height={60} rx={12} fill="#3fb8a8" {...P} strokeWidth={5} />
  </g>
);

/** Inodoro de caricatura */
const Inodoro: React.FC<{ x: number; y: number; s?: number; cara?: boolean }> = ({ x, y, s = 1, cara = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={-230} width={180} height={150} rx={20} fill="#f4f6f8" {...P} />
    <rect x={-40} y={-250} width={80} height={24} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
    <path d="M-130,-80 L130,-80 Q130,40 40,70 L50,160 L-50,160 L-40,70 Q-130,40 -130,-80 Z" fill="#f4f6f8" {...P} />
    <ellipse cx={0} cy={-80} rx={130} ry={30} fill="#d8e4ec" {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-78} rx={90} ry={16} fill="#7ac8e8" />
    {cara && <g><circle cx={-30} cy={-160} r={16} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={30} cy={-160} r={16} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-28} cy={-157} r={7} fill={INK} /><circle cx={32} cy={-157} r={7} fill={INK} /><path d="M-20,-125 q20,14 40,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>}
  </g>
);

/** Vejiga caricatura: nivel 0-1, aprieta 0-1 (manitas que la estrujan), sombrero de bruja y mano de juramento opcionales */
const Vejiga: React.FC<{ x: number; y: number; s?: number; nivel?: number; aprieta?: number; alarma?: boolean; ojos?: 'normal' | 'susto' | 'feliz' | 'picaro'; boca?: 'o' | 'sonrisa' | 'plana' | 'grande'; bruja?: boolean; jura?: boolean; medidor?: boolean }> = ({ x, y, s = 1, nivel = 0.8, aprieta = 0, alarma = false, ojos = 'normal', boca = 'o', bruja = false, jura = false, medidor = false }) => {
  const f = useCurrentFrame();
  const on = f % 14 < 7;
  const sq = 1 - aprieta * 0.18 * (0.6 + 0.4 * Math.abs(Math.sin(f / 3)));
  const top = 130 - nivel * 290;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`scale(${sq},${1 + (1 - sq) * 0.5})`}>
        <path d="M-150,-40 Q-170,-200 0,-200 Q170,-200 150,-40 Q140,90 40,130 L40,190 L-40,190 L-40,130 Q-140,90 -150,-40 Z" fill="#f4a8a0" {...P} />
        <clipPath id="vejClip"><path d="M-150,-40 Q-170,-200 0,-200 Q170,-200 150,-40 Q140,90 40,130 L-40,130 Q-140,90 -150,-40 Z" /></clipPath>
        <g clipPath="url(#vejClip)">
          <path d={`M-200,${top + Math.sin(f / 5) * 8} Q-100,${top - 16} 0,${top + Math.sin(f / 5 + 1) * 8} T200,${top} L200,200 L-200,200 Z`} fill="#ffe36a" opacity={0.92} />
          <path d="M-120,-150 q30,-30 70,-34" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
          {/* pliegues musculares */}
          {[-90, -30, 30, 90].map((dx) => <path key={dx} d={`M${dx},-170 Q${dx * 1.2},-40 ${dx * 0.6},110`} fill="none" stroke="#d0707a" strokeWidth={5} opacity={0.6} />)}
        </g>
        {/* cara */}
        {ojos === 'picaro' ? (
          <g><path d="M-80,-70 q26,-18 52,0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M28,-70 q26,-18 52,0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>
        ) : ojos === 'feliz' ? (
          <g><path d="M-80,-60 q26,-26 52,0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M28,-60 q26,-26 52,0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>
        ) : (
          <g>
            <ellipse cx={-54} cy={-60} rx={28} ry={ojos === 'susto' ? 36 : 30} fill="#fff" stroke={INK} strokeWidth={5} />
            <ellipse cx={54} cy={-60} rx={28} ry={ojos === 'susto' ? 36 : 30} fill="#fff" stroke={INK} strokeWidth={5} />
            <circle cx={-50} cy={-56} r={ojos === 'susto' ? 9 : 12} fill={INK} /><circle cx={58} cy={-56} r={ojos === 'susto' ? 9 : 12} fill={INK} />
            <circle cx={-46} cy={-62} r={4} fill="#fff" /><circle cx={62} cy={-62} r={4} fill="#fff" />
          </g>
        )}
        {boca === 'o' && <ellipse cx={0} cy={10} rx={20} ry={26} fill={INK} />}
        {boca === 'sonrisa' && <path d="M-40,0 q40,40 80,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
        {boca === 'grande' && <path d="M-50,-4 q50,70 100,0 Z" fill="#8a1a2a" stroke={INK} strokeWidth={6} />}
        {boca === 'plana' && <path d="M-30,14 L30,14" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
        <ellipse cx={-96} cy={-10} rx={20} ry={12} fill="#f06a7a" opacity={0.6} /><ellipse cx={96} cy={-10} rx={20} ry={12} fill="#f06a7a" opacity={0.6} />
      </g>
      {aprieta > 0 && [-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * (175 * sq)},-20) scale(${k},1)`}>
          <path d="M0,0 q30,-40 60,-10 q20,30 -10,60 Z" fill="#f1b38a" {...P} strokeWidth={5} />
          <path d="M60,-10 L120,-50" stroke="#f1b38a" strokeWidth={30} strokeLinecap="round" /><path d="M60,-10 L120,-50" fill="none" stroke={INK} strokeWidth={4} opacity={0} />
        </g>
      ))}
      {alarma && <g transform="translate(0,-250)"><rect x={-36} y={-46} width={72} height={58} rx={16} fill={on ? '#ff3a4a' : '#a8202a'} {...P} />{on && <path d="M-100,-70 L-50,-36 M100,-70 L50,-36 M0,-110 L0,-60" stroke="#ff3a4a" strokeWidth={10} strokeLinecap="round" />}<rect x={-50} y={10} width={100} height={18} rx={6} fill="#5a5a6a" {...P} strokeWidth={4} /></g>}
      {bruja && <g transform="translate(20,-210) rotate(12)"><path d="M-130,10 L130,10 Q60,-10 30,-60 L10,-220 L-40,-60 Q-70,-10 -130,10 Z" fill="#4a2a7a" {...P} /><rect x={-50} y={-50} width={100} height={22} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>}
      {jura && <g transform={`translate(190,-40) rotate(${-10 + Math.sin(f / 6) * 4})`}><path d="M0,40 L40,-60" stroke="#f4a8a0" strokeWidth={34} strokeLinecap="round" /><path d="M0,40 L40,-60" stroke={INK} strokeWidth={4} opacity={0} /><g transform="translate(46,-90)"><rect x={-30} y={-50} width={60} height={80} rx={22} fill="#f4a8a0" {...P} strokeWidth={5} />{[-20, -6, 8, 22].map((dx) => <rect key={dx} x={dx - 7} y={-84} width={14} height={44} rx={7} fill="#f4a8a0" stroke={INK} strokeWidth={4} />)}</g></g>}
      {medidor && (
        <g transform="translate(250,40)">
          <rect x={-34} y={-180} width={68} height={300} rx={34} fill="#fffaf0" {...P} />
          <rect x={-18} y={120 - 280 * nivel} width={36} height={280 * nivel} rx={14} fill={nivel < 0.3 ? '#3fb85a' : '#ff3a4a'} />
          {[0, 1, 2, 3].map((k) => <line key={k} x1={-34} x2={-10} y1={-140 + k * 70} y2={-140 + k * 70} stroke={INK} strokeWidth={5} />)}
        </g>
      )}
    </g>
  );
};

/** Perro de laboratorio (Pávlov) con babero */
const Perro: React.FC<{ x: number; y: number; s?: number; baba?: number; oreja?: number; mira?: number }> = ({ x, y, s = 1, baba = 0, oreja = 0, mira = 0 }) => {
  const f = useCurrentFrame();
  const cola = Math.sin(f / 2.5) * 14;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={200} rx={170} ry={22} fill="#000" opacity={0.25} />
      <path d={`M120,20 q70,-60 80,${-60 + cola}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={`M120,20 q70,-60 80,${-60 + cola}`} fill="none" stroke="#c8843a" strokeWidth={20} strokeLinecap="round" />
      <ellipse cx={20} cy={40} rx={150} ry={90} fill="#c8843a" {...P} />
      <ellipse cx={60} cy={60} rx={60} ry={40} fill="#f4e0c0" opacity={0.9} />
      {[-90, -30, 60, 110].map((dx) => <rect key={dx} x={dx - 18} y={90} width={36} height={100} rx={16} fill="#c8843a" {...P} strokeWidth={5} />)}
      <g transform={`translate(-130,-40) rotate(${-6 + Math.sin(f / 8) * 3})`}>
        <path d={`M30,-70 q60,${-30 - oreja * 40} 50,30 Z`} fill="#8a5420" {...P} strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={90} ry={80} fill="#d8944a" {...P} />
        <ellipse cx={-60} cy={34} rx={56} ry={40} fill="#f4e0c0" {...P} strokeWidth={5} />
        <ellipse cx={-100} cy={20} rx={16} ry={12} fill={INK} />
        <circle cx={-14} cy={-20} r={22} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={-14 + mira * 8} cy={-18} r={11} fill={INK} /><circle cx={-10 + mira * 8} cy={-23} r={4} fill="#fff" />
        <path d="M-90,62 q30,20 60,0" fill="#e8303a" stroke={INK} strokeWidth={4} />
        <path d={`M-70,-${oreja * 30} q-20,${-40 - oreja * 40} 20,-60`} fill="none" />
        <path d={`M-30,-70 q-40,${-30 - oreja * 40} -40,40 Z`} fill="#8a5420" {...P} strokeWidth={5} />
        {baba > 0 && [0, 1].map((k) => {
          const l = 30 + baba * (60 + ((f * 3 + k * 20) % 50));
          return <path key={k} d={`M${-78 + k * 30},70 q-6,${l / 2} 0,${l} q6,6 6,0 q4,${-l / 2} 4,${-l}`} fill="#bfe8ff" stroke={INK} strokeWidth={3} opacity={0.95} />;
        })}
      </g>
      <path d="M-210,40 q80,60 160,0" fill="#e8303a" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Campana de mano que suena */
const Campana: React.FC<{ x: number; y: number; s?: number; suena?: boolean }> = ({ x, y, s = 1, suena = true }) => {
  const f = useCurrentFrame();
  const r = suena ? Math.sin(f * 1.3) * 18 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {suena && [0, 1, 2].map((k) => <path key={k} d={`M${150 + k * 40},-60 q30,60 0,120 M${-150 - k * 40},-60 q-30,60 0,120`} fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" opacity={0.4 + 0.6 * ((f + k * 4) % 12 < 6 ? 1 : 0.3)} />)}
      <g transform={`rotate(${r},0,-170)`}>
        <rect x={-22} y={-280} width={44} height={110} rx={16} fill="#8a5a3a" {...P} />
        <path d="M-110,60 Q-120,-150 0,-170 Q120,-150 110,60 L140,90 L-140,90 Z" fill="#ffc83a" {...P} />
        <path d="M-70,-100 q10,-40 50,-50" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
        <circle cx={Math.sin(f * 1.3 + 1) * 30} cy={110} r={30} fill="#c8902a" {...P} />
      </g>
    </g>
  );
};

/** Pastel de cumpleaños con velas */
const Pastel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={170} rx={260} ry={34} fill="#c8ccd8" {...P} />
      <rect x={-200} y={0} width={400} height={160} rx={20} fill="#f59ac0" {...P} />
      <rect x={-160} y={-120} width={320} height={130} rx={20} fill="#fff0f4" {...P} />
      <path d="M-200,30 q25,40 50,0 q25,40 50,0 q25,40 50,0 q25,40 50,0 q25,40 50,0 q25,40 50,0 q25,40 50,0 q25,40 50,0" fill="#fff0f4" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`translate(${-130 + i * 37},-120)`}>
          <rect x={-8} y={-70} width={16} height={70} rx={4} fill={i % 2 ? '#7ac8e8' : '#ffd23f'} stroke={INK} strokeWidth={4} />
          <path d={`M0,-110 q${10 + Math.sin(f / 3 + i) * 4},20 0,32 q-10,-12 0,-32`} fill="#ff9a2a" stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/** Silueta del cuerpo con recorrido cerebro → médula → vejiga */
const SiluetaRuta: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame();
  const ruta: [number, number][] = [[540, 690], [540, 800], [540, 950], [540, 1100], [540, 1240], [540, 1330]];
  const k = Math.min(ruta.length - 1, t * (ruta.length - 1));
  const i = Math.floor(k), u = k - i;
  const [ax, ay] = ruta[i], [bx, by] = ruta[Math.min(ruta.length - 1, i + 1)];
  const px = ax + (bx - ax) * u, py = ay + (by - ay) * u;
  return (
    <g>
      <path d="M540,520 C640,520 660,600 650,680 C640,730 610,750 600,770 L720,800 C800,820 820,880 830,960 L860,1240 L800,1250 L760,1000 L740,1300 L720,1700 L600,1700 L560,1380 L520,1380 L480,1700 L360,1700 L340,1300 L320,1000 L280,1250 L220,1240 L250,960 C260,880 280,820 360,800 L480,770 C470,750 440,730 430,680 C420,600 440,520 540,520 Z" fill="#8ac8f0" opacity={0.55} {...P} />
      <g transform="translate(540,640) scale(0.42)"><Cerebro ojos="enojo" boca="grande" /></g>
      <path d="M540,720 L540,1250" stroke="#fffaf0" strokeWidth={22} strokeLinecap="round" opacity={0.8} />
      <path d={`M540,720 L${px},${py}`} stroke="#ffd23f" strokeWidth={22} strokeLinecap="round" />
      <g transform={`translate(${px},${py}) scale(${1 + 0.2 * Math.sin(f)})`}>
        <path d="M-10,-60 L30,-60 L5,-10 L35,-10 L-25,70 L-5,10 L-35,10 Z" fill="#ffd23f" {...P} strokeWidth={5} />
      </g>
      <Vejiga x={540} y={1320} s={0.42} nivel={0.25} aprieta={t > 0.95 ? 1 : 0} ojos={t > 0.95 ? 'susto' : 'normal'} />
    </g>
  );
};

/** Celular en la mano */
const Celular: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-60} y={-110} width={120} height={220} rx={20} fill="#2a2a38" {...P} />
      <rect x={-46} y={-90} width={92} height={170} rx={8} fill="#8ac8f0" />
      {[0, 1, 2].map((k) => <rect key={k} x={-36} y={-78 + k * 52 - ((f * 2) % 52)} width={72} height={40} rx={6} fill="#fff" opacity={0.8} />)}
    </g>
  );
};

/** Ráfaga de líneas de velocidad */
const Velocidad: React.FC<{ x: number; y: number; dir?: number }> = ({ x, y, dir = -1 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={x + dir * (60 + ((f * 20 + i * 40) % 200))} x2={x + dir * (200 + ((f * 20 + i * 40) % 200))} y1={y - 150 + i * 60} y2={y - 150 + i * 60} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}</g>;
};

/** Destellos mágicos */
const Magia: React.FC<{ x: number; y: number; r?: number; n?: number }> = ({ x, y, r = 300, n = 14 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + f / 30, rr = r * (0.5 + 0.5 * rnd(i));
        const sc = 0.5 + 0.5 * Math.abs(Math.sin(f / 6 + i));
        return <path key={i} transform={`translate(${x + Math.cos(a) * rr},${y + Math.sin(a) * rr * 0.7}) scale(${sc})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill={i % 2 ? '#d8a0ff' : '#ffe26a'} stroke={INK} strokeWidth={3} />;
      })}
    </g>
  );
};

/** Fachada de la casa del barbudo (escena de llegada) */
const Llegada: React.FC<{ children?: React.ReactNode; brillo?: number }> = ({ children, brillo = 0 }) => (
  <CalleNavidad suelo={1500} nieve={26}>
    {brillo > 0 && <circle cx={280} cy={1180} r={420} fill="#ffe26a" opacity={0.25 * brillo} />}
    {children}
  </CalleNavidad>
);

// ======================= planos =======================
const P1: React.FC = () => { // Tu cerebro inventa tus ganas
  const f = useCurrentFrame();
  const z = ip(f, [8, 30], [1.0, 3.4]);
  const dentro = f >= 30;
  return (
    <Stage fondo="noche" bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [8, 30], [540, 620])} cy={ip(f, [8, 30], [1200, 1010])} s={z}>
          <Llegada>
            <Barbudo x={620} y={1220} s={0.66} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-230, 140], m: [-330, 60], mano: 'puño' }} brazoD={aguantaD} />
            <Llave x={380} y={1270} s={0.35} r={-30} />
          </Llegada>
        </Cam>
      ) : (
        <Info c={['#f59ac0', '#4a1030']} tarjeta={false} s={ip(f, [30, 41], [1.3, 1.0])}>
          <g transform="translate(540,1080) scale(1.6)"><Cerebro ojos="enojo" boca="grande" mira={[0, 0.5]} /></g>
          <Impacto x={540} y={1080} t={(f - 30) / 12} r={340} c="#fff" />
        </Info>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // de orinar al llegar.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560 + sx} cy={1150 + sy} s={ip(f, [0, 55], [1.2, 1.35])}>
        <Llegada brillo={1}>
          <Barbudo x={620} y={1220} s={0.66} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [-1, 0.2] }} brazoI={aguantaI} brazoD={aguantaD} />
        </Llegada>
      </Cam>
      <g transform={`translate(860,760) scale(${pop(f, 4)})`}><circle r={220} fill="#2a3a66" {...P} /><Vejiga x={0} y={20} s={0.62} nivel={0.6} alarma ojos="susto" /></g>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo raro es que tu vejiga
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb08a', '#5a1a2a']} tarjeta={false} s={ip(f, [0, 50], [1.15, 1.0])}>
      <Vejiga x={480} y={1120} s={1.5 * pop(f, 0)} nivel={0.55} ojos="normal" boca="o" />
      <Callout x={480} y={900} tx={760} ty={640} t="Vejiga" o={pop(f, 14)} s={1.4} />
    </Info>
  );
};

const P4: React.FC = () => { // puede ir casi vacía.
  const f = useCurrentFrame();
  const n = ip(f, [0, 30], [0.55, 0.1]);
  return (
    <Info c={['#ffb08a', '#5a1a2a']} tarjeta={false}>
      <Vejiga x={430} y={1120} s={1.4} nivel={n} ojos="susto" boca="plana" medidor />
      <Cifra x={540} y={640} texto={`${Math.round(n * 100)}%`} s={0.8 * pop(f, 6)} />
    </Info>
  );
};

const P5: React.FC = () => { // Tiene nombre:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 30], [1.0, 1.1])}>
        <Consultorio piso={1620}>
          <Persona r={LUPE} x={560} y={1280} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.5] }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [180, -260], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // incontinencia de la llave.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd23f', '#6a3a0a']} tarjeta={false} s={ip(f, [0, 58], [1.1, 1.0])}>
      <Llave x={540} y={1080} s={2.2 * pop(f, 0)} r={-20 + Math.sin(f / 8) * 6} cara />
      <Impacto x={540} y={1080} t={f / 14} r={380} c="#fff" />
      {[0, 1, 2].map((k) => <Gota key={k} x={760 + k * 60} y={1260 + ((f * 4 + k * 30) % 160)} s={1.4} />)}
    </Info>
  );
};

const P7: React.FC = () => { // Funciona como el perro de Pávlov:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 60], [1.0, 1.12])}>
        <Laboratorio>
          <Perro x={560} y={1260} s={1.3 * pop(f, 0)} mira={-1} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // él oía una campana
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1150} s={1.1}>
        <Laboratorio>
          <Perro x={680} y={1300} s={1.0} oreja={1} mira={-1} />
          <Campana x={260} y={980} s={0.9 * pop(f, 0)} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // y salivaba.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={380} cy={1180} s={ip(f, [0, 25], [1.2, 1.9])}>
        <Laboratorio>
          <Perro x={680} y={1300} s={1.0} baba={ip(f, [0, 15], [0, 1])} oreja={1} mira={-1} />
          <Campana x={260} y={980} s={0.9} suena={false} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Tú, durante años,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a9ac8', '#1a2a4a']} tarjeta={false}>
      <CalendarioPared x={540} y={1060} s={1.3} hojas={Math.floor(f / 4)} />
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ((f * 2 + i * 30) % 120) / 120;
        return <rect key={i} x={540 + (rnd(i) - 0.5) * 700 * p} y={900 - 300 * p + 600 * p * p} width={120} height={140} rx={10} fill="#fffaf0" {...P} strokeWidth={5} transform={`rotate(${p * 200 * (rnd(i + 3) - 0.5)},${540 + (rnd(i) - 0.5) * 700 * p},${900})`} opacity={1 - p} />;
      })}
      <Cifra x={540} y={1560} texto={`${2015 + Math.min(11, Math.floor(f / 4))}`} s={0.7} />
    </Info>
  );
};

const P11: React.FC = () => { // llegas,
  const f = useCurrentFrame();
  const x = lin(f, [0, 22], [980, 640]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1150} s={1.15}>
        <Llegada>
          <g transform={`translate(0,${Math.abs(Math.sin(f / 2)) * -14})`}>
            <Barbudo x={x} y={1220} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} brazoI={{ e: [-230, 160], m: [-280, 300], mano: 'abierta' }} brazoD={{ e: [230, 160], m: [300, 240], mano: 'puño' }} />
          </g>
        </Llegada>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // abres la puerta
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a4a7a', '#0b0e1e']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.0}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#4a5a8a" />
        {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={-400} x2={1480} y1={500 + i * 70} y2={500 + i * 70} stroke="#000" strokeOpacity={0.12} strokeWidth={5} />)}
        <Puerta x={540} y={1100} s={1.0} abre={ip(f, [14, 32], [0, 1])} llave={ip(f, [0, 12], [0, 1])} />
        <Nieve n={20} />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // y corres al baño.
  const f = useCurrentFrame();
  const x = lin(f, [0, 36], [1000, 420]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={1.05}>
        <Bano />
        <g>
          <Inodoro x={250} y={1420} s={1.1} />
          <g transform={`translate(0,${Math.abs(Math.sin(f / 1.5)) * -20})`}>
            <Barbudo x={x} y={1150} s={0.62} inclina={-12} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [-1, 0] }} brazoI={{ e: [-230, 60], m: [-320, -40], mano: 'abierta' }} brazoD={aguantaD} />
          </g>
          <Velocidad x={x + 80} y={1150} dir={1} />
        </g>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Tu cerebro aprendió la secuencia:
  const f = useCurrentFrame();
  return (
    <Info c={['#8a6ae0', '#1a0e40']} tarjeta={false} s={ip(f, [0, 60], [1.0, 1.06])}>
      <g transform="translate(540,800) scale(0.9)"><Cerebro ojos="normal" boca="o" mira={[0, 1]} /></g>
      <Sinapsis x={540} y={1300} s={1.0} fuerza={ip(f, [0, 55], [0, 1])} />
    </Info>
  );
};

const P15: React.FC = () => { // llave, puerta, baño.
  const f = useCurrentFrame();
  const items = [0, 18, 38];
  return (
    <Info c={['#8a6ae0', '#1a0e40']}>
      <g transform={`translate(540,700) scale(${0.55 * pop(f, 0)})`}><Cerebro ojos="feliz" boca="sonrisa" /></g>
      <g transform={`translate(260,1100) scale(${pop(f, items[0])})`}><circle r={150} fill="#fff3c0" {...P} /><Llave x={20} y={0} s={0.8} r={-30} /></g>
      <g transform={`translate(540,1360) scale(${pop(f, items[1])})`}><circle r={150} fill="#ffd8c8" {...P} /><g transform="scale(0.26)"><Puerta x={0} y={-40} /></g></g>
      <g transform={`translate(820,1100) scale(${pop(f, items[2])})`}><circle r={150} fill="#c8f0ff" {...P} /><Inodoro x={0} y={30} s={0.62} cara /></g>
      {f > items[1] - 4 && <path d="M380,1200 Q420,1320 400,1330" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />}
      {f > items[1] - 4 && <path d="M380,1310 L405,1335 L430,1300" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
      {f > items[2] - 4 && <path d="M690,1330 Q720,1250 700,1230" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />}
      {f > items[2] - 4 && <path d="M680,1250 L700,1222 L728,1246" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
    </Info>
  );
};

const P16: React.FC = () => { // Entonces, al ver tu casa,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 50], [540, 470])} cy={ip(f, [0, 50], [1100, 1000])} s={ip(f, [0, 50], [1.0, 1.4])}>
        <Llegada brillo={ip(f, [10, 30], [0, 1])}>
          <Magia x={290} y={1100} r={300} n={10} />
          <Barbudo x={760} y={1240} s={0.62} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, -0.3] }} brazoI={{ e: [-230, 100], m: [-330, -20], mano: 'señala' }} brazoD={abajoD} />
        </Llegada>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // le ordena a la vejiga
  const f = useCurrentFrame();
  return (
    <Info c={['#3fb0e0', '#0a2a4a']} tarjeta={false}>
      <SiluetaRuta t={ip(f, [4, 36], [0, 1])} />
      <Callout x={600} y={640} tx={860} ty={560} t="Cerebro" o={pop(f, 4)} s={1.2} />
      <Callout x={590} y={1320} tx={860} ty={1500} t="Vejiga" o={pop(f, 30)} s={1.2} />
    </Info>
  );
};

const P18: React.FC = () => { // que apriete antes de tiempo.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Info c={['#ff7a6a', '#4a0a1a']} tarjeta={false} cx={540 + sx} cy={1080 + sy}>
      <Vejiga x={480} y={1160} s={1.35} nivel={0.25} aprieta={1} ojos="susto" boca="o" />
      <Reloj x={820} y={700} r={130 * pop(f, 10)} hora={ip(f, [10, 45], [5.5, 5.0])} />
      <Callout x={480} y={1000} tx={240} ty={660} t="Aprieta" o={pop(f, 6)} s={1.3} />
    </Info>
  );
};

const P19: React.FC = () => { // Es más común después de los cuarenta,
  const f = useCurrentFrame();
  return (
    <Info c={['#f59ac0', '#4a1a3a']} tarjeta={false} s={ip(f, [0, 56], [1.0, 1.06])}>
      <Pastel x={540} y={1280} s={1.3 * pop(f, 0)} />
      <Cifra x={540} y={820} texto="40+" s={1.1 * pop(f, 26)} />
    </Info>
  );
};

const P20: React.FC = () => { // con estreñimiento
  const f = useCurrentFrame();
  const emp = Math.sin(f / 4) * 10;
  return (
    <Info c={['#c89a5a', '#3a2008']} tarjeta={false}>
      <g transform={`translate(${470 + emp},900) scale(1.25)`}><Intestino ojos="enojo" mueve={2} /></g>
      <Vejiga x={560} y={1430} s={0.85} nivel={0.3} aprieta={0.6} ojos="susto" boca="o" />
      <path d="M560,1170 L560,1250" stroke="#ff3a4a" strokeWidth={22} strokeLinecap="round" />
      <path d="M520,1220 L560,1265 L600,1220" fill="none" stroke="#ff3a4a" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
      <Callout x={330} y={960} tx={330} ty={600} t="Intestino" o={pop(f, 4)} s={1.2} />
    </Info>
  );
};

const P21: React.FC = () => { // o en la menopausia.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e8806a', '#3a0e18']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 42], [1.05, 1.15])}>
        <Sala piso={1640}>
          <Sillon x={540} y={1460} w={620} c="#8a4a6a" />
          <Persona r={ROSA} x={540} y={1240} s={0.75} cabeza={{ boca: 'abierta', cejas: 'preocupado', sudor: 1, rubor: 1 }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [120, -100 + Math.sin(f * 1.2) * 40], mano: 'abierta' }} />
        </Sala>
      </Cam>
      <g transform="translate(860,700)" opacity={pop(f, 6)}>
        <rect x={-34} y={-180} width={68} height={260} rx={34} fill="#f4f6f8" {...P} /><rect x={-16} y={-160} width={32} height={240} rx={16} fill="#ff3a4a" /><circle cx={0} cy={100} r={54} fill="#ff3a4a" {...P} />
      </g>
    </Stage>
  );
};

const P22: React.FC = () => { // El truco:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1160} s={1.1}>
        <Consultorio piso={1620}>
          <Persona r={LUPE} x={540} y={1280} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [170, -250], mano: 'señala' }} />
          <g transform={`translate(760,680) scale(${pop(f, 4)})`}>
            <circle r={90} fill="#ffe26a" {...P} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <line key={k} x1={0} y1={-110} x2={0} y2={-150} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" transform={`rotate(${k * 45})`} />)}
            <rect x={-40} y={80} width={80} height={50} rx={10} fill="#8a8aa0" {...P} strokeWidth={5} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // no salir corriendo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1150} s={1.15}>
        <Llegada>
          <Barbudo x={620} y={1220} s={0.66} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [330, -40], mano: 'abierta' }} />
        </Llegada>
      </Cam>
      <Alto x={850} y={760} s={0.9 * pop(f, 4)} />
    </Stage>
  );
};

const P24: React.FC = () => { // Espera unos minutos,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6a5a8a', '#1a1028']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.08}>
        <Sala piso={1640}>
          <Sillon x={540} y={1460} w={620} c="#3f8a7a" />
          <Barbudo x={540} y={1240} s={0.72} cabeza={{ boca: 'plana', cejas: 'normal', mira: [1, -0.6] }} brazoI={abajoI} brazoD={abajoD} />
        </Sala>
      </Cam>
      <Reloj x={830} y={700} r={130} hora={ip(f, [0, 40], [6.0, 6.25])} />
    </Stage>
  );
};

const P25: React.FC = () => { // respira
  const f = useCurrentFrame();
  const r = 0.5 + 0.5 * Math.sin(f / 7);
  return (
    <Stage colores={['#6a8ac8', '#101a38']} bokeh={false}>
      <Cam cx={540} cy={1000} s={1.5}>
        <Sala piso={1640}>
          <Sillon x={540} y={1460} w={620} c="#3f8a7a" />
          <Barbudo x={540} y={1240} s={0.72} panza={r * 0.4} cabeza={{ boca: r > 0.5 ? 'o' : 'plana', cejas: 'normal', parpado: 0.8 }} brazoI={abajoI} brazoD={abajoD} />
        </Sala>
      </Cam>
      {[0, 1, 2].map((k) => <path key={k} d={`M${640 + k * 30},${880 - k * 10} q60,-30 ${100 + r * 60},0`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7 * r} />)}
    </Stage>
  );
};

const P26: React.FC = () => { // y distráete;
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6a5a8a', '#1a1028']} bokeh={false}>
      <Cam cx={540} cy={1120} s={1.15}>
        <Sala piso={1640}>
          <Sillon x={540} y={1460} w={620} c="#3f8a7a" />
          <Barbudo x={540} y={1240} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.6, 0.7] }} brazoI={{ e: [-200, 160], m: [-30, 120], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [60, 100], mano: 'abierta' }} />
          <Celular x={560} y={1360} s={0.75} />
        </Sala>
      </Cam>
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${300 + k * 240},${700 - ((f * 3 + k * 40) % 120)}) scale(${pop(f, k * 8) * 0.6})`} opacity={0.9}><circle r={50} fill={['#ffd23f', '#f59ac0', '#7ae0a0'][k]} {...P} strokeWidth={5} /><path d="M-20,-4 q20,24 40,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>)}
    </Stage>
  );
};

const P27: React.FC = () => { // así reentrenas a tu cerebro.
  const f = useCurrentFrame();
  const sube = Math.abs(Math.sin(f / 7));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1150} s={1.05}>
        <Gimnasio piso={1560}>
          <g transform="translate(540,1180) scale(1.3)"><Cerebro ojos="feliz" boca="grande" patas={1} /></g>
          <Mancuerna x={540} y={880 - sube * 120} s={1.3} />
          {[0, 1].map((k) => <path key={k} d={`M${380 + k * 320},${1050 - sube * 60} L${540 + (k ? 100 : -100)},${890 - sube * 120}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />)}
          {[0, 1].map((k) => <path key={'g' + k} d={`M${380 + k * 320},${1050 - sube * 60} L${540 + (k ? 100 : -100)},${890 - sube * 120}`} stroke="#7ed957" strokeWidth={10} strokeLinecap="round" />)}
        </Gimnasio>
      </Cam>
      {f > 20 && <Palomita x={860} y={700} s={pop(f, 20)} />}
    </Stage>
  );
};

const P28: React.FC = () => { // Si se te escapa seguido,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a9ac8', '#1a2a4a']} tarjeta={false}>
      <CalendarioPared x={540} y={1000} s={1.2} hojas={0} />
      {Array.from({ length: 9 }).map((_, i) => <Gota key={i} x={330 + (i % 3) * 210} y={900 + Math.floor(i / 3) * 170} s={1.8 * pop(f, i * 4)} />)}
      <g transform={`translate(820,1520) scale(${pop(f, 10)})`}><Vejiga x={0} y={0} s={0.5} nivel={0.6} ojos="susto" boca="plana" /></g>
    </Info>
  );
};

const P29: React.FC = () => { // consulta al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 36], [1.0, 1.08])}>
        <Consultorio piso={1620}>
          <Barbudo x={330} y={1300} s={0.68} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 140], m: [300, 60], mano: 'abierta' }} />
          <Persona r={LUPE} x={790} y={1290} s={0.74} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -40], mano: 'abierta' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <Palomita x={540} y={720} s={pop(f, 14)} />
    </Stage>
  );
};

const P30: React.FC = () => { // Y no, tu casa no tiene un hechizo…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 80], [1.0, 1.1])}>
        <Llegada brillo={0.6}>
          <Magia x={290} y={1100} r={340} n={14} />
          <Persona r={SOFI} x={770} y={1260} s={0.62} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 40], m: [-150, -100], mano: 'abierta' }} brazoD={{ e: [220, 160], m: [200, 300], mano: 'puño' }} />
        </Llegada>
      </Cam>
      {f > 40 && <Tache x={540} y={700} s={1.4 * pop(f, 40)} />}
    </Stage>
  );
};

const P31: React.FC = () => { // aunque tu vejiga jura que sí.
  const f = useCurrentFrame();
  return (
    <Info c={['#8a5ae0', '#1a0a3a']} tarjeta={false} s={ip(f, [0, 110], [1.0, 1.1])}>
      <Magia x={540} y={1100} r={420} n={16} />
      <Vejiga x={500} y={1180} s={1.4} nivel={0.3} ojos={f > 40 ? 'picaro' : 'normal'} boca="sonrisa" bruja jura />
      <Llave x={820} y={1520} s={0.6} r={-20} cara />
    </Info>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [39, P2, 'zoom'], [94, P3, 'destello'], [144, P4, 'zoom'], [200, P5, 'barrido'], [230, P6, 'destello'],
  [288, P7, 'barrido'], [348, P8, 'zoom'], [390, P9, 'empuje'], [418, P10, 'fundido'], [465, P11, 'barrido'], [485, P12, 'zoom'],
  [519, P13, 'barrido'], [555, P14, 'iris'], [615, P15, 'zoom'], [675, P16, 'fundido'], [726, P17, 'zoom'], [766, P18, 'empuje'],
  [826, P19, 'destello'], [882, P20, 'barrido'], [912, P21, 'zoom'], [956, P22, 'barrido'], [987, P23, 'destello'], [1032, P24, 'fundido'],
  [1073, P25, 'zoom'], [1095, P26, 'barrido'], [1134, P27, 'iris'], [1203, P28, 'barrido'], [1248, P29, 'zoom'], [1284, P30, 'destello'],
  [1367, P31, 'zoom'],
];
const CLAVES = ['cerebro', 'vacía.', 'llave.', 'Pávlov:', 'baño.', 'secuencia:', 'apriete', 'cuarenta,', 'corriendo.', 'reentrenas', 'médico.', 'hechizo…'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
