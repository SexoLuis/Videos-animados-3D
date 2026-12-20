/**
 * ¿Pasa algo si te comes algo caducado? (2026-12-20, tarea diaria).
 * Protagonista: Doña Chela (en su cocina, con el refri). Secundarios: Diego (su nieto) y la Dra. Lupe.
 * Ciencia: «consumir preferentemente antes de» = calidad; «fecha de caducidad» (use by) = seguridad (FSA, USDA).
 * Bacterias que no se huelen ni se ven (listeria, salmonela); zona de peligro 4-60 °C, se duplican hasta cada 20 min (USDA FSIS).
 * Síntomas en horas o días (CDC, Mayo Clinic); señales de alarma: fiebre alta, sangre, deshidratación.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio } from '../../lib/Invierno';
import { Cocina, CalendarioPared } from '../../lib/Lugares';
import { Balanza } from '../../lib/Escenas2';
import { Reloj } from '../../lib/Escenarios';
import { Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita, Estomago, Intestino } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 2091;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHELA: Rasgos = { ...REPARTO.chela, ropa: 'mandil', color: '#2fb5a6', colorS: '#21948a', color2: '#f4ecd8', manga: 'corta' };
const DIEGO: Rasgos = REPARTO.diego;
const LUPE: Rasgos = REPARTO.doctora;
const VERDE = '#7ed957', ROJO = '#ff4a4a';

// =============== utilería ===============
/** Vasito de yogur con cara; fecha opcional en la etiqueta */
const Yogur: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'feliz' | 'normal' | 'susto' | 'enojo'; fecha?: string; viejo?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', fecha, viejo = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={110} rx={90} ry={14} fill="#000" opacity={0.25} />
    <path d="M-90,-90 L90,-90 L70,110 L-70,110 Z" fill="#f4f1ea" {...P} />
    <path d="M-86,-40 L86,-40 L78,40 L-78,40 Z" fill="#ff8ac0" {...P} strokeWidth={4} />
    <ellipse cx={0} cy={-90} rx={96} ry={22} fill="#c8ccd8" {...P} strokeWidth={5} />
    <path d="M-70,-80 L-60,90" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
    {fecha && <text x={0} y={16} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={34} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">{fecha}</text>}
    <g transform="translate(0,66)"><Ojitos sep={26} r={12} tipo={ojos} piel="#f4f1ea" /></g>
    {viejo && <path d="M-40,-60 q10,-8 20,0 M20,-60 q10,-8 20,0" fill="none" stroke={INK} strokeWidth={4} />}
  </g>
);

/** Refri con puerta que se abre (abre 0-1), luz y repisas */
const Refri: React.FC<{ x: number; y: number; s?: number; abre: number; children?: React.ReactNode }> = ({ x, y, s = 1, abre, children }) => {
  const w = 320 * (1 - abre * 0.85);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={520} rx={280} ry={30} fill="#000" opacity={0.3} />
      <rect x={-240} y={-520} width={480} height={1040} rx={40} fill="#dfe8f0" {...P} />
      <rect x={-210} y={-490} width={420} height={980} rx={20} fill={mix('#2a3a4a', '#fff8d8', abre)} {...P} strokeWidth={5} />
      {abre > 0.2 && <>
        {[-260, -20, 220].map((yy) => <rect key={yy} x={-210} y={yy} width={420} height={14} fill="#bfe6ff" opacity={0.8} stroke={INK} strokeWidth={3} />)}
        <rect x={-200} y={-490} width={400} height={980} fill="#fffbe0" opacity={0.25 * abre} />
        {children}
      </>}
      {/* puerta */}
      <g transform="translate(-240,0)">
        <path d={`M0,-520 L${-w},${-520 - abre * 40} L${-w},${520 + abre * 40} L0,520 Z`} fill="#f4f8fc" {...P} />
        {abre < 0.5 && <path d={`M${-w + 40},-200 L${-w + 40},60`} stroke="#c8ccd8" strokeWidth={18} strokeLinecap="round" />}
      </g>
      {abre < 0.2 && <rect x={170} y={-200} width={20} height={260} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />}
      {abre > 0.2 && Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-150 + i * 60},-480 L${-260 + i * 110},-640`} stroke="#fff6a0" strokeWidth={14} strokeLinecap="round" opacity={0.35 * abre} />)}
    </g>
  );
};

/** Etiqueta de fecha (color verde = calidad, rojo = seguridad) con ícono */
const Etiqueta: React.FC<{ x: number; y: number; s?: number; c: string; icono: 'estrella' | 'escudo' | 'calendario'; fecha?: string; r?: number; brillo?: number }> = ({ x, y, s = 1, c, icono, fecha = '20 · 12', r = 0, brillo = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r + Math.sin(f / 12) * 2}) scale(${s})`}>
      {brillo > 0 && <circle r={300} fill={c} opacity={0.18 * brillo} />}
      <path d="M-230,-150 L170,-150 L250,0 L170,150 L-230,150 Q-260,150 -260,120 L-260,-120 Q-260,-150 -230,-150 Z" fill={c} {...P} strokeWidth={9} />
      <circle cx={170} cy={0} r={22} fill="#fff" {...P} strokeWidth={5} />
      <path d="M192,0 Q260,-40 300,-100" fill="none" stroke={INK} strokeWidth={6} />
      <rect x={-230} y={-130} width={370} height={30} rx={14} fill="#fff" opacity={0.35} />
      <g transform="translate(-140,0)">
        {icono === 'estrella' && <path d="M0,-80 L22,-26 L80,-24 L34,12 L50,70 L0,36 L-50,70 L-34,12 L-80,-24 L-22,-26 Z" fill="#ffd23f" {...P} strokeWidth={6} />}
        {icono === 'escudo' && <g><path d="M0,-84 L70,-60 Q70,30 0,84 Q-70,30 -70,-60 Z" fill="#fff" {...P} strokeWidth={6} /><path d="M-26,0 L-6,22 L30,-24" fill="none" stroke="#e8323c" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>}
        {icono === 'calendario' && <g><rect x={-70} y={-60} width={140} height={130} rx={14} fill="#fff" {...P} strokeWidth={6} /><rect x={-70} y={-60} width={140} height={36} rx={10} fill="#e8453a" {...P} strokeWidth={5} /></g>}
      </g>
      <text x={40} y={22} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={64} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{fecha}</text>
    </g>
  );
};

/** Galleta con cara; vieja = con arrugas y bastón */
const Galleta: React.FC<{ x: number; y: number; s?: number; vieja?: boolean; ojos?: 'feliz' | 'normal' | 'susto' | 'sueño'; r?: number }> = ({ x, y, s = 1, vieja = false, ojos = 'feliz', r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={110} rx={90} ry={14} fill="#000" opacity={0.25} />
    <circle r={100} fill={vieja ? '#c89a5a' : '#e8b060'} {...P} />
    {[[-50, -40], [40, -50], [-30, 50], [50, 30], [0, -70]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={14} ry={10} fill="#5a3418" />)}
    <ellipse cx={-36} cy={-56} rx={26} ry={12} fill="#fff" opacity={0.3} />
    <Ojitos y={0} sep={30} r={14} tipo={ojos} piel={vieja ? '#c89a5a' : '#e8b060'} />
    <Boquita y={40} tipo={vieja ? 'plana' : 'sonrisa'} w={14} />
    {vieja && <g><path d="M-60,-20 q10,-6 20,0 M40,-20 q10,-6 20,0" fill="none" stroke={INK} strokeWidth={4} />
      <path d="M110,-10 L150,140" stroke="#8a5a3a" strokeWidth={14} strokeLinecap="round" /><path d="M110,-10 q-10,-30 20,-34" fill="none" stroke="#8a5a3a" strokeWidth={14} strokeLinecap="round" /></g>}
  </g>
);

/** Caja de cereal con cara */
const Cereal: React.FC<{ x: number; y: number; s?: number; vieja?: boolean }> = ({ x, y, s = 1, vieja = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={180} rx={130} ry={16} fill="#000" opacity={0.25} />
    <rect x={-110} y={-180} width={220} height={360} rx={12} fill={vieja ? '#c87a3a' : '#ffb03a'} {...P} />
    <rect x={-110} y={-180} width={40} height={360} fill="#000" opacity={0.12} />
    <ellipse cx={0} cy={60} rx={70} ry={40} fill="#fff" {...P} strokeWidth={5} />
    {[[-30, 50], [10, 40], [30, 66], [-10, 70]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={12} fill="#e8a040" stroke={INK} strokeWidth={3} />)}
    <Ojitos y={-70} sep={36} r={18} tipo={vieja ? 'sueño' : 'feliz'} piel={vieja ? '#c87a3a' : '#ffb03a'} />
    {vieja && <path d="M-60,-100 q12,-8 24,0 M36,-100 q12,-8 24,0" fill="none" stroke={INK} strokeWidth={4} />}
  </g>
);

/** Bote de basura con tapa (abre 0-1) */
const Basura: React.FC<{ x: number; y: number; s?: number; abre?: number }> = ({ x, y, s = 1, abre = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={130} rx={120} ry={16} fill="#000" opacity={0.25} />
    <path d="M-100,-80 L100,-80 L80,130 L-80,130 Z" fill="#8a9aa8" {...P} />
    {[-40, 0, 40].map((dx) => <line key={dx} x1={dx} y1={-50} x2={dx * 0.8} y2={110} stroke="#6a7a88" strokeWidth={8} />)}
    <g transform={`translate(-110,-90) rotate(${-abre * 70})`}><rect x={0} y={-24} width={220} height={28} rx={10} fill="#a8b8c4" {...P} /><rect x={90} y={-44} width={40} height={22} rx={8} fill="#6a7a88" {...P} strokeWidth={4} /></g>
  </g>
);

/** Carne, pescado, leche y sándwich con caritas */
const Carne: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,-40 C-130,-110 40,-130 110,-70 C160,-20 120,90 20,90 C-80,90 -110,30 -120,-40 Z" fill="#e8505b" {...P} />
    <path d="M-90,-40 C-80,-90 30,-100 80,-60" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
    <ellipse cx={40} cy={10} rx={34} ry={24} fill="#f4c0c0" {...P} strokeWidth={4} />
    <g transform="translate(-30,20)"><Ojitos sep={24} r={12} tipo="normal" piel="#e8505b" /></g>
  </g>
);
const Pescado: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M120,0 L180,${-60 + Math.sin(f / 3) * 10} L180,${60 + Math.sin(f / 3) * 10} Z`} fill="#6ec8ff" {...P} />
      <ellipse rx={140} ry={70} fill="#8ad8ff" {...P} />
      {[-20, 20, 60].map((dx) => <path key={dx} d={`M${dx},-50 q20,50 0,100`} fill="none" stroke="#4aa4e0" strokeWidth={6} />)}
      <circle cx={-80} cy={-14} r={18} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-82} cy={-12} r={8} fill={INK} />
      <path d="M-130,20 q14,6 24,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
const Leche: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-70,-120 L0,-170 L70,-120 L70,140 L-70,140 Z" fill="#fff" {...P} />
    <path d="M-70,-120 L70,-120" stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-40} width={140} height={70} fill="#6ec8ff" {...P} strokeWidth={4} />
    <g transform="translate(0,80)"><Ojitos sep={24} r={12} tipo="feliz" piel="#fff" /></g>
  </g>
);
const Sandwich: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-130,40 L0,-110 L130,40 Z" fill="#f2d090" {...P} />
    <path d="M-120,40 Q-60,70 0,46 Q60,70 120,40 L120,64 L-120,64 Z" fill={VERDE} {...P} strokeWidth={4} />
    <rect x={-124} y={60} width={248} height={26} rx={8} fill="#f08a7a" {...P} strokeWidth={4} />
    <path d="M-130,86 L130,86 L130,110 L-130,110 Z" fill="#f2d090" {...P} />
    <g transform="translate(0,-10)"><Ojitos sep={22} r={11} tipo="feliz" piel="#f2d090" /></g>
  </g>
);

/** Pierna de pollo cruda (huele si apesta > 0) */
const Pollo: React.FC<{ x: number; y: number; s?: number; r?: number; apesta?: number; alas?: number; ojos?: 'feliz' | 'normal' | 'susto' | 'cerrados' }> = ({ x, y, s = 1, r = 0, apesta = 0, alas = 0, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {alas > 0 && [-1, 1].map((sg) => <path key={sg} transform={`scale(${sg},1) rotate(${Math.sin(f / 3) * 14 * alas})`} d="M60,-40 Q180,-160 240,-60 Q200,-60 210,-20 Q160,-30 160,10 Q110,0 70,10 Z" fill="#fff" {...P} opacity={alas} />)}
      {alas > 0 && <ellipse cx={-20} cy={-150} rx={70} ry={18} fill="none" stroke="#ffd23f" strokeWidth={10} opacity={alas} />}
      <path d="M60,40 L150,130" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d="M60,40 L150,130" stroke="#f4ecd8" strokeWidth={36} strokeLinecap="round" />
      <circle cx={160} cy={150} r={30} fill="#f4ecd8" {...P} strokeWidth={5} /><circle cx={130} cy={160} r={26} fill="#f4ecd8" {...P} strokeWidth={5} />
      <path d="M-120,-30 C-140,-130 40,-150 90,-60 C120,0 100,70 40,80 C-40,90 -100,40 -120,-30 Z" fill={apesta > 0.5 ? '#d8c0a8' : '#f4b8a8'} {...P} />
      {[[-60, -60], [0, -80], [30, 20], [-40, 20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={7} fill="#d88a7a" />)}
      <ellipse cx={-60} cy={-80} rx={30} ry={12} fill="#fff" opacity={0.4} />
      <g transform="translate(-20,-10)"><Ojitos sep={26} r={13} tipo={ojos} piel="#f4b8a8" /></g>
      {apesta > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${-60 + k * 60},${-150 - ((f * 2 + k * 20) % 60)} q-20,-20 0,-40 q20,-20 0,-40`} fill="none" stroke="#8ad060" strokeWidth={10} strokeLinecap="round" opacity={apesta * 0.8} />)}
    </g>
  );
};

/** Bacteria en bastón con flagelos y cara (listeria / salmonela) */
const Bicho: React.FC<{ x: number; y: number; s?: number; c?: string; flag?: number; rot?: number; ojos?: 'feliz' | 'normal' | 'enojo' | 'susto'; seed?: number; antifaz?: boolean; o?: number }> =
  ({ x, y, s = 1, c = '#9ad050', flag = 4, rot = 0, ojos = 'enojo', seed = 0, antifaz = false, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 10}) rotate(${rot + Math.sin(f / 8 + seed) * 8}) scale(${s})`} opacity={o}>
      {Array.from({ length: flag }).map((_, i) => {
        const a = (i / flag) * Math.PI * 2 + seed;
        const bx = Math.cos(a) * 80, by = Math.sin(a) * 40;
        return <path key={i} d={`M${bx},${by} q${Math.cos(a) * 40 + Math.sin(f / 3 + i) * 20},${Math.sin(a) * 40} ${Math.cos(a) * 80},${Math.sin(a) * 70} t${Math.cos(a) * 50},${Math.sin(a) * 40}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      })}
      <rect x={-110} y={-50} width={220} height={100} rx={50} fill={c} {...P} />
      <ellipse cx={-50} cy={-24} rx={40} ry={12} fill="#fff" opacity={0.4} />
      {antifaz && <rect x={-70} y={-26} width={140} height={34} rx={16} fill={INK} />}
      <Ojitos y={-6} sep={26} r={14} tipo={ojos} piel={antifaz ? INK : c} />
      <Boquita y={26} tipo={ojos === 'feliz' ? 'sonrisa' : 'plana'} w={12} />
    </g>
  );
};

/** Termómetro vertical con zona de peligro 4-60 °C (marca = temperatura actual) */
const Termometro: React.FC<{ x: number; y: number; s?: number; marca: number; zona?: number }> = ({ x, y, s = 1, marca, zona = 1 }) => {
  const f = useCurrentFrame();
  const yT = (t: number) => 380 - (t + 10) * 8; // -10 °C → 380 ; 90 °C → -420
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-60} y={-460} width={120} height={880} rx={60} fill="#fff" {...P} strokeWidth={8} />
      {zona > 0 && <rect x={-90} y={yT(60)} width={180} height={yT(4) - yT(60)} rx={20} fill={ROJO} opacity={(0.25 + 0.1 * Math.sin(f / 4)) * zona} />}
      <rect x={-22} y={yT(marca)} width={44} height={420 - yT(marca)} rx={22} fill="#e8323c" />
      <circle cx={0} cy={430} r={80} fill="#e8323c" {...P} strokeWidth={8} />
      <ellipse cx={-26} cy={400} rx={20} ry={30} fill="#fff" opacity={0.4} />
      {[-10, 0, 10, 20, 30, 40, 50, 60, 70, 80].map((t) => <line key={t} x1={30} x2={60} y1={yT(t)} y2={yT(t)} stroke={INK} strokeWidth={5} />)}
      {zona > 0 && [4, 60].map((t) => <g key={t} opacity={zona}><line x1={-90} x2={90} y1={yT(t)} y2={yT(t)} stroke={INK} strokeWidth={8} strokeDasharray="14 10" />
        <text x={110} y={yT(t) + 20} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={60} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{t}°</text></g>)}
    </g>
  );
};

/** Superficie de comida al microscopio con colonias de bacterias que crecen (n) */
const Superficie: React.FC<{ n: number; caras?: boolean; antifaz?: boolean; o?: number }> = ({ n, caras = true, antifaz = false, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M-200,1250 Q100,1180 300,1240 T700,1230 T1280,1250 L1280,2000 L-200,2000 Z" fill="#f4ecd8" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-100 + i * 100} cy={1330 + rnd(i) * 200} r={30 + rnd(i + 4) * 30} fill="#e8dcc0" />)}
      {Array.from({ length: Math.round(n) }).map((_, i) => (
        <Bicho key={i} x={160 + (i % 5) * 190 + rnd(i) * 60} y={1180 - Math.floor(i / 5) * 140 - rnd(i + 2) * 40} s={0.55 * pop(f, i * 3)} c={i % 2 ? '#9ad050' : '#e8a040'} rot={rnd(i) * 60 - 30}
          ojos={caras ? 'enojo' : 'normal'} seed={i} antifaz={antifaz} o={o} />
      ))}
    </g>
  );
};

/** Tarjeta */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

/** Cocina de Chela con el refri a la derecha */
const CocinaChela: React.FC<{ abre?: number; children?: React.ReactNode; refri?: React.ReactNode }> = ({ abre = 0, children, refri }) => (
  <Cocina barraY={1420}>
    <Refri x={820} y={900} s={0.8} abre={abre}>{refri}</Refri>
    {children}
  </Cocina>
);

const Cuchara: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-8} y={-10} width={16} height={130} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /><ellipse cx={0} cy={-30} rx={30} ry={40} fill="#c8ccd8" {...P} strokeWidth={4} /><ellipse cx={0} cy={-36} rx={20} ry={26} fill="#fff" /></g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Pasa algo si te comes…
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={500} cy={1000} s={ip(f, [0, 40], [1.0, 1.08])}>
        <CocinaChela abre={1} refri={<Yogur x={0} y={-120} s={0.7} />}>
          <Persona r={CHELA} x={380} y={1050} s={0.95} cabeza={{ boca: 'mastica', cejas: 'arriba', mira: [0.4, 0] }}
            brazoD={{ e: [200, 120], m: [110, -40], mano: 'puño' }} brazoI={{ e: [-190, 200], m: [-60, 260], mano: 'puño' }} />
          <Cuchara x={380 + 110 * 0.95} y={1050 - 70 * 0.95} r={-20} s={0.8} />
          <Yogur x={380 - 60 * 0.95} y={1050 + 200 * 0.95} s={0.55} />
        </CocinaChela>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // …algo caducado? (zoom extremo al estómago)
  const f = useCurrentFrame();
  if (f < 12) {
    return (
      <Stage fondo="verdoso" bokeh={false}>
        <Cam cx={ip(f, [0, 12], [500, 380])} cy={ip(f, [0, 12], [1000, 1240])} s={ip(f, [0, 12], [1.08, 3.2])}>
          <CocinaChela abre={1}>
            <Persona r={CHELA} x={380} y={1050} s={0.95} cabeza={{ boca: 'o', cejas: 'arriba' }} {...pose('reposo', f)} />
          </CocinaChela>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [8, 12], [0, 0.8])} />
      </Stage>
    );
  }
  const g = f - 12;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(g, [0, 25], [1.6, 1.0])}>
        <g transform="translate(540,1080) scale(1.5)"><Estomago ojos="susto" boca="o" amasa={1} /></g>
        <Yogur x={480} y={ip(g, [0, 20], [830, 960])} s={0.45} r={g * 6} ojos="enojo" />
      </Cam>
      {g > 0 && <Impacto x={540} y={1060} t={g / 14} r={260} />}
      <Callout x={420} y={1120} tx={240} ty={1480} t="Estómago" o={lin(g, [6, 14], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // Depende de qué fecha diga la etiqueta.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1060} s={ip(f, [0, 75], [0.9, 1.15])}>
        <Yogur x={540} y={1100} s={2.4 * pop(f, 0)} fecha="19·12" ojos="normal" />
        {/* lupa */}
        <g transform={`translate(${ip(f, [10, 40], [900, 640])},${ip(f, [10, 40], [1500, 1180])})`}>
          <circle r={130} fill="#bfe6ff" fillOpacity={0.35} stroke={INK} strokeWidth={14} />
          <path d="M92,92 L220,220" stroke="#8a5a3a" strokeWidth={36} strokeLinecap="round" /><path d="M92,92 L220,220" stroke={INK} strokeWidth={4} opacity={0} />
          <ellipse cx={-50} cy={-60} rx={40} ry={18} fill="#fff" opacity={0.6} transform="rotate(-30,-50,-60)" />
        </g>
      </Cam>
      <Callout x={540} y={1150} tx={720} ty={620} t="Fecha" o={lin(f, [30, 40], [0, 1])} s={1.1} />
    </Stage>
  );
};

const P4: React.FC = () => { // Abres el refri,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 34], [600, 700])} cy={1000} s={ip(f, [0, 34], [1.0, 1.1])}>
        <CocinaChela abre={ip(f, [2, 18], [0, 1])} refri={<g><Yogur x={-90} y={-110} s={0.6} ojos="feliz" /><Leche x={110} y={-130} s={0.55} /><Pollo x={0} y={140} s={0.5} /></g>}>
          <Persona r={CHELA} x={360} y={1050} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} {...pose('señala', f)} />
        </CocinaChela>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // encuentras un yogur que venció ayer
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1060} s={ip(f, [0, 52], [1.0, 1.1])}>
        <rect x={-400} y={1280} width={1880} height={700} fill="#bfe6ff" {...P} />
        <Yogur x={380} y={1120} s={1.6 * pop(f, 0)} fecha="19·12" ojos="susto" />
        <CalendarioPared x={800} y={880} s={0.85 * pop(f, 12)} cara mira={-1} />
      </Cam>
      <Cifra x={800} y={1320} texto="20" s={0.5 * pop(f, 24)} />
    </Stage>
  );
};

const P6: React.FC = () => { // y te quedas pensando:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={480} cy={ip(f, [0, 46], [960, 860])} s={ip(f, [0, 46], [1.4, 1.9])}>
        <CocinaChela abre={1}>
          <Persona r={CHELA} x={420} y={1050} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.6] }} {...pose('piensa', f)} />
        </CocinaChela>
      </Cam>
      {[0, 1, 2].map((k) => <text key={k} x={760 + k * 60} y={680 - k * 50} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90 + k * 20} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [k * 8, k * 8 + 6], [0, 1])}>?</text>)}
    </Stage>
  );
};

const P7: React.FC = () => { // ¿lo como o lo tiro?
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={1.0}>
        <Balanza x={540} y={900} s={1.1} inclina={Math.sin(f / 7) * 1.0}
          izq={<g transform="translate(0,-60) scale(0.45)"><CabezaPersona r={CHELA} boca="abierta" cejas="arriba" /></g>}
          der={<Basura x={0} y={-60} s={0.6} abre={0.6} />} />
        <Yogur x={540} y={ip(f, [0, 30], [500, 620])} s={0.7} ojos="susto" r={Math.sin(f / 4) * 20} />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Primero, el truco:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <CocinaChela abre={1}>
          <Persona r={LUPE} x={ip(f, [0, 14], [-200, 300])} y={1040} s={0.9} mov={salto(f, 0, 120)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} {...pose('señala', f)} />
          <Persona r={CHELA} x={760} y={1080} s={0.8} mov={susto(f, 10)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} {...pose('encoge', f)} />
        </CocinaChela>
      </Cam>
      {f > 16 && <g transform={`translate(300,600) scale(${pop(f, 16)})`}>{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 70} y1={Math.sin(i * 0.785) * 70} x2={Math.cos(i * 0.785) * 100} y2={Math.sin(i * 0.785) * 100} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
        <circle r={54} fill="#ffe66a" {...P} /><rect x={-22} y={46} width={44} height={34} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /></g>}
    </Stage>
  );
};

const P9: React.FC = () => { // hay dos tipos de fecha.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Etiqueta x={560} y={820} s={0.95 * pop(f, 4)} c="#3fb85a" icono="estrella" r={-4} />
      <Etiqueta x={520} y={1300} s={0.95 * pop(f, 22)} c="#e8323c" icono="escudo" r={4} />
      <Cifra x={150} y={880} texto="1" s={0.55 * pop(f, 4)} />
      <Cifra x={150} y={1360} texto="2" s={0.55 * pop(f, 22)} />
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // «Consumir preferentemente antes de»
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1000} s={ip(f, [0, 77], [1.0, 1.1])}>
        <Etiqueta x={540} y={1000} s={1.35} c="#3fb85a" icono="estrella" brillo={1} />
      </Cam>
      <Callout x={200} y={1080} tx={210} ty={1420} t="Consumir preferentemente antes de" o={lin(f, [8, 18], [0, 1])} s={0.8} />
    </LaminaDoc>
  );
};

const P11: React.FC = () => { // habla de calidad.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      {/* medalla de calidad + medidor de sabor */}
      <g transform={`translate(540,880) scale(${pop(f, 0) * 1.1}) rotate(${Math.sin(f / 8) * 5})`}>
        <path d="M-60,60 L-110,260 L-40,220 L0,290 L20,90 Z" fill="#3f7fe0" {...P} /><path d="M60,60 L110,260 L40,220 L0,290 L-20,90 Z" fill="#e8323c" {...P} />
        <circle r={150} fill="#ffd23f" {...P} strokeWidth={8} /><circle r={110} fill="#ffe27a" {...P} strokeWidth={5} />
        <path d="M0,-70 L20,-22 L72,-20 L30,12 L46,64 L0,34 L-46,64 L-30,12 L-72,-20 L-20,-22 Z" fill="#fff" {...P} strokeWidth={5} />
      </g>
      {['#7ed957', '#7ed957', '#ffd23f'].map((c, i) => <path key={i} transform={`translate(${340 + i * 200},1420) scale(${pop(f, 14 + i * 6)})`} d="M0,-50 L14,-16 L50,-14 L22,8 L32,46 L0,24 L-32,46 L-22,8 L-50,-14 L-14,-16 Z" fill={c} {...P} strokeWidth={5} />)}
      <Callout x={540} y={880} tx={760} ty={620} t="Calidad" o={lin(f, [6, 14], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P12: React.FC = () => { // Después de ese día, unas galletas o un cereal
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1060} s={1.0}>
        <rect x={-400} y={1300} width={1880} height={700} fill="#8a5a3a" {...P} />
        <CalendarioPared x={540} y={700} s={0.7} hojas={1} />
        <Galleta x={330} y={1180} s={1.1 * pop(f, 30)} vieja={f > 60} ojos={f > 60 ? 'sueño' : 'feliz'} />
        <Cereal x={760} y={1110} s={0.9 * pop(f, 50)} vieja={f > 66} />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // pueden estar más duros o sin sabor,
  const f = useCurrentFrame();
  const cae = ip(f, [0, 14], [700, 1180]);
  return (
    <LaminaDoc tono="vino">
      <rect x={-10} y={1300} width={1100} height={700} fill="#6a4228" {...P} />
      <Galleta x={330} y={cae} s={1.0} vieja ojos={f > 14 ? 'susto' : 'sueño'} r={f * 2} />
      {f > 14 && <Impacto x={330} y={1260} t={(f - 14) / 12} r={180} />}
      {/* medidor de sabor */}
      <g transform="translate(780,1100)">
        <rect x={-60} y={-300} width={120} height={500} rx={30} fill="#fff6e6" {...P} />
        <rect x={-40} y={180 - 460 * ip(f, [20, 60], [0.9, 0.25])} width={80} height={460 * ip(f, [20, 60], [0.9, 0.25])} rx={16} fill={ip(f, [20, 60], [0.9, 0.25]) > 0.5 ? VERDE : '#ffd23f'} />
        <g transform="translate(0,-360) scale(0.8)"><circle r={50} fill="#ff8ac0" {...P} /><path d="M-30,10 Q0,50 30,10" fill="#e8323c" stroke={INK} strokeWidth={5} /></g>
      </g>
      <Callout x={780} y={900} tx={620} ty={620} t="Sabor" o={lin(f, [24, 32], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // pero normalmente no te hacen daño.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={500} cy={1000} s={ip(f, [0, 72], [1.0, 1.1])}>
        <CocinaChela abre={0}>
          <Persona r={CHELA} x={460} y={1050} s={0.95} cabeza={{ boca: f % 20 < 10 ? 'mastica' : 'sonrisa', cejas: 'normal' }} brazoD={{ e: [200, 120], m: [110, -30], mano: 'puño' }} brazoI={pose('pulgar', f).brazoD} />
          <Galleta x={460 + 110 * 0.95} y={1050 - 70 * 0.95} s={0.35} vieja />
        </CocinaChela>
      </Cam>
      <g transform="translate(880,640) scale(0.4)"><Estomago ojos="feliz" boca="sonrisa" /></g>
      {f > 30 && <Palomita x={880} y={820} s={pop(f, 30) * 0.9} />}
    </Stage>
  );
};

const P15: React.FC = () => { // En cambio, la «fecha de caducidad»
  const f = useCurrentFrame();
  const on = f % 12 < 6;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={ip(f, [0, 77], [1.0, 1.1])}>
        <Etiqueta x={540} y={1050} s={1.35 * pop(f, 0)} c="#e8323c" icono="escudo" brillo={on ? 1 : 0.3} />
        <g transform="translate(540,720)"><rect x={-50} y={-60} width={100} height={70} rx={20} fill={on ? ROJO : '#a8202a'} {...P} />{on && <path d="M-130,-90 L-70,-50 M130,-90 L70,-50 M0,-150 L0,-80" stroke={ROJO} strokeWidth={12} strokeLinecap="round" />}
          <rect x={-70} y={10} width={140} height={24} rx={8} fill="#5a5a6a" {...P} strokeWidth={4} /></g>
      </Cam>
      <Callout x={600} y={1050} tx={430} ty={1450} t="Fecha de caducidad" o={lin(f, [16, 26], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // habla de seguridad.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <g transform={`translate(540,1020) scale(${pop(f, 0) * 2.4})`}>
        <circle r={170} fill="#6ec8ff" opacity={0.18 + 0.08 * Math.sin(f / 4)} />
        <path d="M0,-130 L110,-90 Q110,50 0,130 Q-110,50 -110,-90 Z" fill="#3f7fe0" {...P} />
        <path d="M0,-110 L90,-76 Q90,40 0,108 Z" fill="#fff" opacity={0.2} />
        <path d="M-40,0 L-10,32 L48,-36" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {[0, 1, 2].map((i) => <Bicho key={i} x={200 + i * 340} y={ip(f, [0, 40], [1500, 1600])} s={0.45} ojos="susto" rot={20} seed={i} o={lin(f, [10, 20], [0, 1])} />)}
      <Callout x={540} y={1020} tx={760} ty={620} t="Seguridad" o={lin(f, [6, 14], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // Se usa en carne, pescado,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarjeta x={300} y={960} s={pop(f, 2)} c="#ffe6e6"><Carne x={0} y={0} s={0.95} /></Tarjeta>
      <Tarjeta x={780} y={960} s={pop(f, 30)} c="#e6f6ff"><Pescado x={-10} y={0} s={0.9} /></Tarjeta>
      <Etiqueta x={540} y={1380} s={0.6 * pop(f, 10)} c="#e8323c" icono="escudo" />
    </Stage>
  );
};

const P18: React.FC = () => { // lácteos frescos y comida lista para comer.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarjeta x={300} y={860} s={pop(f, 0)} c="#e6f6ff"><Leche x={0} y={10} s={0.85} /></Tarjeta>
      <Tarjeta x={780} y={860} s={pop(f, 12)} c="#ffe6f2"><Yogur x={0} y={0} s={0.95} /></Tarjeta>
      <Tarjeta x={540} y={1330} s={pop(f, 42)} c="#fff6dc"><Sandwich x={0} y={0} s={0.95} /></Tarjeta>
    </Stage>
  );
};

const P19: React.FC = () => { // Ahí pueden crecer bacterias (zoom extremo a la superficie)
  const f = useCurrentFrame();
  if (f < 16) {
    return (
      <LaminaDoc tono="ambar">
        <Cam cx={540} cy={ip(f, [0, 16], [1000, 1100])} s={ip(f, [0, 16], [1.0, 4.5])}>
          <Yogur x={540} y={1100} s={2.2} ojos="susto" />
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [10, 16], [0, 0.8])} />
      </LaminaDoc>
    );
  }
  const g = f - 16;
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1100} s={ip(g, [0, 27], [1.3, 1.0])}>
        <Superficie n={ip(g, [0, 24], [2, 10])} />
      </Cam>
      {g < 12 && <Impacto x={540} y={1100} t={g / 12} r={260} c="#fff6a0" />}
      <Escala texto="10 µm" o={lin(g, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // que no huelen ni se ven,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <CocinaChela abre={1}>
          <Persona r={CHELA} x={460} y={1060} s={1.0} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.4, 0.8] }} brazoD={{ e: [200, 100], m: [90, 20], mano: 'puño' }} brazoI={pose('ok', f).brazoI} />
          <Yogur x={460 + 80} y={1060 - 20} s={0.5} ojos="feliz" />
        </CocinaChela>
      </Cam>
      {/* olfateo: líneas que no huelen nada */}
      {[0, 1, 2].map((k) => <path key={k} d={`M${560 + k * 20},${830 - ((f * 2 + k * 18) % 60)} q-14,-14 0,-28`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
      <Palomita x={300} y={600} s={pop(f, 6) * 0.8} />
      <Bicho x={620} y={1010} s={0.18} antifaz o={0.6} ojos="feliz" />
      <Bicho x={500} y={1030} s={0.15} antifaz o={0.6} ojos="feliz" seed={2} />
    </Stage>
  );
};

const P21: React.FC = () => { // como la listeria o la salmonela.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Bicho x={330} y={900} s={1.1 * pop(f, 2)} c="#9ad050" flag={2} rot={-15} ojos="enojo" />
      <Bicho x={720} y={1320} s={1.1 * pop(f, 30)} c="#e8a040" flag={10} rot={10} ojos="enojo" seed={3} />
      <Callout x={330} y={900} tx={560} ty={640} t="Listeria" o={lin(f, [8, 16], [0, 1])} s={1.2} />
      <Callout x={720} y={1320} tx={520} ty={1560} t="Salmonela" o={lin(f, [34, 42], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // Y crecen rápido:
  const f = useCurrentFrame();
  const sep = ip(f, [4, 30], [0, 1]);
  return (
    <LaminaDoc tono="noche">
      <Bicho x={540 - sep * 220} y={1060} s={1.0} rot={0} ojos="feliz" />
      <Bicho x={540 + sep * 220} y={1060} s={1.0 * Math.max(0.01, sep)} rot={0} ojos="feliz" seed={2} />
      {sep > 0.1 && sep < 0.9 && <path d={`M${540 - 60},1000 Q540,${1060 - 80 * (1 - sep)} ${540 + 60},1000`} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="12 10" />}
      <Cifra x={540} y={1460} texto={sep > 0.6 ? '×2' : '×1'} s={0.6} />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // entre cuatro y sesenta grados,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Termometro x={420} y={1080} s={1.0} marca={ip(f, [0, 40], [2, 30])} zona={lin(f, [4, 14], [0, 1])} />
      <Bicho x={780} y={1040} s={0.5} ojos="feliz" />
      <Bicho x={800} y={1220} s={0.45} ojos="feliz" seed={4} c="#e8a040" />
      <Callout x={420} y={1080 + (380 - 32 * 8)} tx={700} ty={1500} t="Zona de peligro" o={lin(f, [16, 26], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P24: React.FC = () => { // se duplican hasta cada veinte minutos.
  const f = useCurrentFrame();
  const paso = Math.min(5, Math.floor(ip(f, [0, 70], [0, 5.99])));
  const n = Math.pow(2, paso);
  return (
    <LaminaDoc tono="noche">
      <Reloj x={300} y={700} r={120} hora={paso / 3} ojos="feliz" />
      <Cifra x={760} y={760} texto={`${paso * 20}′`} s={0.55} />
      {Array.from({ length: n }).map((_, i) => <Bicho key={i} x={160 + (i % 8) * 108} y={1060 + Math.floor(i / 8) * 110} s={0.32} ojos="feliz" seed={i} rot={rnd(i) * 40 - 20} />)}
      <Cifra x={540} y={1600} texto={`${n}`} s={0.6} />
    </LaminaDoc>
  );
};

const P25: React.FC = () => { // Si te toca una mala,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={500} cy={ip(f, [0, 40], [1000, 880])} s={ip(f, [0, 40], [1.0, 1.5])}>
        <CocinaChela abre={0}>
          <Persona r={CHELA} x={460} y={1050} s={0.95} cabeza={{ boca: 'mastica', cejas: 'normal', mira: [0.4, 0.4] }} brazoD={{ e: [200, 120], m: [110, -30], mano: 'puño' }} />
          <Cuchara x={460 + 110 * 0.95} y={1050 - 60 * 0.95} r={-20} s={0.8} />
          <Bicho x={460 + 110 * 0.95} y={1050 - 100 * 0.95} s={0.16} ojos="enojo" />
        </CocinaChela>
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // entre unas horas y un par de días después
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Reloj x={330} y={900} r={160} hora={f / 6} ojos="normal" />
      <CalendarioPared x={760} y={1200} s={0.75} hojas={1} />
      <Cifra x={330} y={1300} texto={`${Math.round(ip(f, [0, 66], [1, 48]))} h`} s={0.5} />
    </LaminaDoc>
  );
};

const P27: React.FC = () => { // llegan las náuseas, el vómito,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={500} cy={960} s={1.25}>
        <CocinaChela abre={0}>
          <Persona r={{ ...CHELA, piel: mix(CHELA.piel, '#5a8a3a', 0.35) }} x={460} y={1050} s={0.95} inclina={Math.sin(f / 5) * 6}
            cabeza={{ boca: 'ondulada', cejas: 'preocupado', mejillasLlenas: f > 30 ? 1 : 0, sudor: 1 }} brazoD={{ e: [180, 160], m: [60, 260], mano: 'abierta' }} brazoI={{ e: [-180, 120], m: [-40, -40], mano: 'abierta' }} />
        </CocinaChela>
      </Cam>
      <g transform={`translate(860,700) scale(0.45) rotate(${Math.sin(f / 3) * 14})`}><Estomago ojos="susto" boca="o" amasa={1.5} /></g>
      {[0, 1, 2].map((k) => <path key={k} d={`M${380 + k * 120},${600 + Math.sin(f / 5 + k) * 20} q30,-30 60,0 t60,0`} fill="none" stroke="#9ad050" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
    </Stage>
  );
};

const P28: React.FC = () => { // la diarrea y los cólicos.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <g transform={`translate(540,1060) scale(1.5) rotate(${Math.sin(f / 2) * 3})`}><Intestino ojos="susto" mueve={3} /></g>
      <g transform="translate(260,760)"><path d="M0,0" /></g>
      {[[300, 800], [800, 900], [700, 1380]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${pop(f, i * 10) * (1 + Math.sin(f / 2 + i) * 0.1)})`}>
        <circle r={70} fill="#ff3a3a" opacity={0.2} /><path d="M-10,-70 L30,-70 L10,-14 L40,-14 L-24,80 L-6,10 L-34,10 Z" fill="#ffd23f" stroke="#e8303a" strokeWidth={8} strokeLinejoin="round" /></g>)}
      <Callout x={540} y={1060} tx={300} ty={1500} t="Intestino" o={lin(f, [6, 14], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P29: React.FC = () => { // Casi siempre pasa en pocos días,
  const f = useCurrentFrame();
  const dia = Math.min(3, 1 + Math.floor(f / 18));
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1000} s={1.0}>
        <CocinaChela abre={0}>
          <Persona r={CHELA} x={440} y={1050} s={0.95} mov={f > 40 ? salto(f, 40, 120) : undefined}
            cabeza={f > 36 ? { boca: 'grande', cejas: 'arriba' } : { boca: 'ondulada', cejas: 'cansado', parpado: 0.4 }} {...pose(f > 36 ? 'celebra' : 'reposo', f)} />
        </CocinaChela>
      </Cam>
      <Cifra x={840} y={700} texto={`${dia}`} s={0.6} />
      <g transform="translate(840,800)"><rect x={-90} y={-230} width={180} height={40} rx={10} fill="#e8453a" {...P} strokeWidth={5} /></g>
    </Stage>
  );
};

const P30: React.FC = () => { // pero si hay fiebre alta, sangre o no puedes ni tomar agua,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarjeta x={290} y={780} s={pop(f, 0)}>
        <rect x={-24} y={-130} width={48} height={200} rx={24} fill="#fff" {...P} /><rect x={-10} y={-90} width={20} height={150} rx={10} fill="#e8323c" />
        <circle cx={0} cy={90} r={44} fill="#e8323c" {...P} />
        <text x={90} y={-60} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={56} fill="#e8323c" stroke={INK} strokeWidth={8} paintOrder="stroke">39°</text>
      </Tarjeta>
      <Tarjeta x={790} y={780} s={pop(f, 30)}>
        <path d="M0,-110 C50,-40 90,10 90,50 A90,90 0 0 1 -90,50 C-90,10 -50,-40 0,-110 Z" fill="#e8303a" {...P} />
        <ellipse cx={-30} cy={20} rx={18} ry={12} fill="#fff" opacity={0.5} />
      </Tarjeta>
      <Tarjeta x={540} y={1280} s={pop(f, 62)}>
        <path d="M-70,-100 L70,-100 L56,110 L-56,110 Z" fill="#dff4ff" fillOpacity={0.7} {...P} />
        <path d="M-60,20 L60,20 L56,110 L-56,110 Z" fill="#6ec8ff" />
        <Tache x={60} y={-60} s={0.9 * pop(f, 80)} />
      </Tarjeta>
    </Stage>
  );
};

const P31: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={720} y={980} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={CHELA} x={ip(f, [0, 20], [-100, 300])} y={1000} s={0.85} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} {...pose('encoge', f)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P32: React.FC = () => { // Así que galletas viejitas, adelante.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1000} s={1.0}>
        <CocinaChela abre={0}>
          <Persona r={DIEGO} x={300} y={1060} s={0.85} cabeza={{ boca: f % 20 < 10 ? 'mastica' : 'sonrisa', cejas: 'arriba', mira: [0.6, 0] }} brazoD={{ e: [200, 120], m: [110, -30], mano: 'puño' }} brazoI={pose('pulgar', f).brazoD} />
          <Galleta x={300 + 110 * 0.85} y={1060 - 70 * 0.85} s={0.32} vieja />
          <Persona r={CHELA} x={720} y={1060} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.6, 0] }} {...pose('ok', f)} />
        </CocinaChela>
      </Cam>
      {f > 30 && <Palomita x={540} y={620} s={pop(f, 30)} />}
    </Stage>
  );
};

const P33: React.FC = () => { // ¿Pollo vencido?
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 36], [1.0, 1.25])}>
        <Pollo x={540} y={1060} s={1.6 * pop(f, 0)} apesta={1} ojos="susto" />
        {[0, 1, 2].map((i) => <Bicho key={i} x={360 + i * 180} y={1300 + (i % 2) * 40} s={0.35} ojos="enojo" seed={i} />)}
      </Cam>
      <Tache x={860} y={660} s={pop(f, 10)} />
    </LaminaDoc>
  );
};

const P34: React.FC = () => { // Despídete con honores. (remate)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 108], [1000, 940])} s={ip(f, [0, 108], [1.0, 1.15])}>
        <CocinaChela abre={0}>
          <Persona r={CHELA} x={300} y={1060} s={0.9} cabeza={f > 60 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'triste', cejas: 'preocupado', mira: [1, -0.6] }}
            brazoD={f > 60 ? pose('pulgar', f).brazoD : { e: [180, -20], m: [60, -150], mano: 'abierta' }} brazoI={{ e: [-200, 200], m: [-160, 360] }} />
          <Persona r={DIEGO} x={820} y={1080} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, -0.6] }} brazoD={{ e: [180, -20], m: [60, -150], mano: 'abierta' }} />
        </CocinaChela>
        <Basura x={560} y={1560} s={1.0} abre={1} />
        <Pollo x={560} y={ip(f, [0, 90], [1400, 700])} s={0.6} alas={lin(f, [0, 12], [0, 1])} ojos="cerrados" />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [40, P2, 'zoom'], [77, P3, 'destello'], [152, P4, 'barrido'], [186, P5, 'iris'], [238, P6, 'zoom'], [284, P7, 'barrido'], [341, P8, 'destello'],
  [390, P9, 'barrido'], [447, P10, 'zoom'], [524, P11, 'iris'], [567, P12, 'barrido'], [646, P13, 'empuje'], [718, P14, 'fundido'], [790, P15, 'destello'],
  [867, P16, 'zoom'], [912, P17, 'barrido'], [972, P18, 'empuje'], [1061, P19, 'zoom'], [1104, P20, 'barrido'], [1157, P21, 'destello'], [1222, P22, 'iris'],
  [1270, P23, 'barrido'], [1322, P24, 'zoom'], [1402, P25, 'fundido'], [1442, P26, 'barrido'], [1512, P27, 'empuje'], [1578, P28, 'zoom'], [1647, P29, 'fundido'],
  [1703, P30, 'barrido'], [1817, P31, 'destello'], [1856, P32, 'barrido'], [1947, P33, 'zoom'], [1983, P34, 'iris'],
];
const CLAVES = ['caducado?', 'etiqueta.', 'refri,', 'yogur', 'pensando:', 'tiro?', 'truco:', 'dos', 'preferentemente', 'calidad.', 'galletas', 'duros', 'daño.',
  '«fecha', 'seguridad.', 'carne,', 'lácteos', 'bacterias', 'huelen', 'listeria', 'rápido:', 'sesenta', 'veinte', 'mala,', 'horas', 'náuseas,', 'cólicos.',
  'pocos', 'fiebre', 'médico.', 'viejitas,', '¿Pollo', 'honores.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
