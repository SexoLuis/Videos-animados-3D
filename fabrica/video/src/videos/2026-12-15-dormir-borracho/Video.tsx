/**
 * ¿Qué pasa si te duermes borracho? (2026-12-15, pedido del usuario; estilo predeterminado v6 + láminas) — 43,4 s + remate
 * Receta «ilustrativa»: 27 planos de 1-3 s, cada trozo de frase ilustrado, escenarios propios (fiesta, sala, recámara de madrugada,
 * ring de box, baño) e infografías a color (hipnograma sin REM, vía aérea que se cierra, hígado limpiando, rebote, ondas rápidas,
 * corazón acelerado, posición de recuperación). Protagonista: Leo (con Vale y la Dra. Lupe).
 * Fuentes: Sleep Foundation, Harvard Health, Cleveland Clinic, NHS (intoxicación por alcohol y posición de recuperación).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, BurbujaSueno, Cobija, Zzz } from '../../lib/Utileria';
import { Posada, LucesNavidad, Sala, Sillon, Consultorio } from '../../lib/Invierno';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Ojitos, Boquita, Cerebro, Pulmones, Corazon } from '../../lib/Cuerpo';
import { Higado } from '../../lib/Mujeres';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache } from '../../lib/Cancer';
import { Hipnograma, OndasEEG, Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1357;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const LEO_PIJAMA: Rasgos = { ...LEO, ropa: 'playera', color: '#5a7ac8', colorS: '#3a5aa8', manga: 'larga' };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const camaI: Br = { e: [-210, 220], m: [-140, 300] };
const camaD: Br = { e: [210, 220], m: [140, 300] };
const brindis: Br = { e: [240, 60], m: [190, -120], mano: 'puño' };

/** Jarrito de barro con ponche (lo que se toma en la posada) */
const Jarrito: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; ojos?: 'normal' | 'feliz' | 'sueño' | 'enojo' | 'susto' }> = ({ x, y, s = 1, r = 0, cara = false, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1].map((k) => <path key={k} d={`M${-14 + k * 28},-70 q-10,-18 0,-36 q10,-18 0,-36`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} transform={`translate(${Math.sin(f / 8 + k) * 5},0)`} />)}
      <path d="M58,-30 q46,4 36,40 q-8,26 -42,20" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
      <path d="M58,-30 q46,4 36,40 q-8,26 -42,20" fill="none" stroke="#c8643a" strokeWidth={8} strokeLinecap="round" />
      <path d="M-62,-56 L62,-56 Q70,40 40,64 L-40,64 Q-70,40 -62,-56 Z" fill="#c8643a" {...P} />
      <ellipse cx={0} cy={-56} rx={62} ry={14} fill="#e8a040" {...P} strokeWidth={4} />
      <path d="M-56,-20 Q0,-6 56,-20" fill="none" stroke="#f4ecd8" strokeWidth={6} />
      <path d="M-40,20 l12,10 l12,-10 l12,10 l12,-10 l12,10 l12,-10" fill="none" stroke="#f4ecd8" strokeWidth={5} />
      <ellipse cx={-34} cy={-24} rx={8} ry={20} fill="#fff" opacity={0.35} />
      {cara && <><Ojitos x={0} y={10} sep={22} r={14} tipo={ojos} piel="#c8643a" /><Boquita x={0} y={40} tipo={ojos === 'sueño' ? 'plana' : 'sonrisa'} w={14} /></>}
    </g>
  );
};

/** Copa caricatura (el alcohol) */
const Copa: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'normal' | 'feliz' | 'sueño' | 'enojo' | 'susto'; boca?: 'sonrisa' | 'o' | 'plana' | 'grande' | 'triste'; c?: string }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', c = '#e8603a' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6) * 6}) rotate(${r + Math.sin(f / 9) * 4}) scale(${s})`}>
      <path d="M-14,40 L-14,150 L-70,170 L70,170 L14,150 L14,40" fill="#e8f4ff" {...P} />
      <path d="M-110,-120 Q-120,40 0,50 Q120,40 110,-120 Z" fill="#e8f4ff" {...P} />
      <path d="M-104,-60 Q-104,40 0,44 Q104,40 104,-60 Q0,-40 -104,-60 Z" fill={c} />
      <path d="M-104,-60 Q0,-40 104,-60" fill="none" stroke={INK} strokeWidth={4} />
      <ellipse cx={-70} cy={-70} rx={12} ry={34} fill="#fff" opacity={0.6} />
      <Ojitos x={0} y={-6} sep={30} r={18} tipo={ojos} piel={c} />
      <Boquita x={0} y={28} tipo={boca} w={16} />
    </g>
  );
};

/** Botella del «piquete» */
const Botella: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-20} y={-200} width={40} height={70} rx={8} fill="#5a3a1a" {...P} />
    <rect x={-24} y={-216} width={48} height={22} rx={6} fill="#c8a040" {...P} strokeWidth={4} />
    <path d="M-20,-130 Q-60,-110 -60,-60 L-60,90 Q-60,110 -40,110 L40,110 Q60,110 60,90 L60,-60 Q60,-110 20,-130 Z" fill="#8a4a1a" {...P} />
    <rect x={-46} y={-30} width={92} height={80} rx={8} fill="#f4ecd8" {...P} strokeWidth={4} />
    <path d="M-24,0 h48 M-30,20 h60" stroke="#c8643a" strokeWidth={6} />
    <ellipse cx={-36} cy={-60} rx={8} ry={30} fill="#fff" opacity={0.35} />
  </g>
);

/** Vejiga con alarma */
const Vejiga: React.FC<{ x: number; y: number; s?: number; llena?: number }> = ({ x, y, s = 1, llena = 1 }) => {
  const f = useCurrentFrame();
  const on = f % 14 < 7;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + llena * 0.08 * Math.sin(f / 3))})`}>
      <path d="M-120,-60 Q-130,-170 0,-170 Q130,-170 120,-60 Q110,60 30,90 L30,140 L-30,140 L-30,90 Q-110,60 -120,-60 Z" fill="#f4b8a0" {...P} />
      <path d={`M-110,${-20 - llena * 120} Q0,${-40 - llena * 120} 110,${-20 - llena * 120} L110,-60 Q100,50 30,80 L-30,80 Q-100,50 -110,-60 Z`} fill="#ffe680" opacity={0.85} />
      <circle cx={-36} cy={-60} r={18} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={36} cy={-60} r={18} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={-36} cy={-56} r={8} fill={INK} /><circle cx={36} cy={-56} r={8} fill={INK} />
      <ellipse cx={0} cy={0} rx={20} ry={24} fill={INK} />
      <g transform="translate(0,-210)"><rect x={-30} y={-40} width={60} height={50} rx={14} fill={on ? '#ff3a4a' : '#a8202a'} {...P} />{on && <path d="M-80,-60 L-40,-30 M80,-60 L40,-30 M0,-90 L0,-50" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" />}</g>
    </g>
  );
};

/** Despertador antiguo (campanas) */
const Despertador: React.FC<{ x: number; y: number; s?: number; suena?: boolean }> = ({ x, y, s = 1, suena = true }) => {
  const f = useCurrentFrame();
  const r = suena ? Math.sin(f * 1.6) * 10 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      {[-1, 1].map((k) => <g key={k}><path d={`M${k * 40},-90 A50,50 0 0 1 ${k * 110},-40 Z`} fill="#ffd23f" {...P} transform={k < 0 ? 'scale(-1,1) translate(0,0)' : undefined} /></g>)}
      <circle r={90} fill="#e8303a" {...P} />
      <circle r={70} fill="#fffaf0" {...P} strokeWidth={4} />
      <line x1={0} y1={0} x2={0} y2={-48} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={0} x2={30} y2={10} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M-60,80 L-80,110 M60,80 L80,110" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {suena && [0, 1].map((k) => <path key={k} d={`M${120 + k * 26},-40 q20,30 0,60 M${-120 - k * 26},-40 q-20,30 0,60`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

/** Perro ladrando (el ruido) */
const Perro: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const ladra = f % 16 < 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={110} ry={70} fill="#c8843a" {...P} />
      <rect x={-90} y={40} width={30} height={80} rx={12} fill="#c8843a" {...P} strokeWidth={5} /><rect x={60} y={40} width={30} height={80} rx={12} fill="#c8843a" {...P} strokeWidth={5} />
      <path d={`M100,-20 q50,-40 60,${-20 + Math.sin(f) * 10}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(-110,-60) rotate(${ladra ? -10 : 0})`}>
        <ellipse cx={0} cy={0} rx={70} ry={60} fill="#d8944a" {...P} />
        <ellipse cx={-50} cy={20} rx={40} ry={30} fill="#e8b47a" {...P} strokeWidth={5} />
        <circle cx={-80} cy={10} r={10} fill={INK} />
        <circle cx={-10} cy={-14} r={10} fill={INK} />
        <path d="M20,-40 q30,-40 40,20 Z" fill="#8a5420" {...P} strokeWidth={5} />
        {ladra && <path d="M-80,40 q20,20 40,0" fill="#e8303a" stroke={INK} strokeWidth={4} />}
      </g>
      {ladra && [0, 1, 2].map((k) => <path key={k} d={`M${-220 - k * 30},${-60 - k * 10} q-20,30 0,60`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}
    </g>
  );
};


/** Estrellitas de K.O. girando */
const Estrellas: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 120 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3].map((k) => { const a = f / 8 + k * Math.PI / 2; return <path key={k} transform={`translate(${x + Math.cos(a) * r},${y + Math.sin(a) * r * 0.35}) scale(0.7)`} d="M0,-40 L10,-12 L40,-12 L16,6 L26,36 L0,18 L-26,36 L-16,6 L-40,-12 L-10,-12 Z" fill="#ffd23f" stroke={INK} strokeWidth={5} />; })}
    </g>
  );
};

/** Vía aérea de perfil: abre 1 = abierta, 0 = cerrada (lengua y garganta relajadas) */
const ViaAerea: React.FC<{ x: number; y: number; s?: number; abre: number; liquido?: number }> = ({ x, y, s = 1, abre, liquido = 0 }) => {
  const f = useCurrentFrame();
  const w = 20 + 70 * abre;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* perfil de cabeza */}
      <path d="M-260,-420 Q60,-520 220,-300 Q260,-200 240,-120 L300,-60 Q310,-30 270,-20 L280,40 Q290,70 250,80 L240,150 Q200,210 100,210 L80,520 L-300,520 Q-340,100 -300,-200 Z" fill="#f1b38a" {...P} />
      {/* paladar y lengua */}
      <path d="M220,-20 Q40,-40 -40,0" fill="none" stroke="#c87060" strokeWidth={18} strokeLinecap="round" />
      <path d={`M220,60 Q80,40 ${-20 + (1 - abre) * 40},${40 - (1 - abre) * 30} Q-60,120 -40,220 L120,220 Q200,160 220,60 Z`} fill="#e8707a" {...P} strokeWidth={5} />
      {/* conducto de aire */}
      <path d={`M-40,0 Q${-60 - w / 2},80 ${-60},520`} fill="none" stroke="#5a1e26" strokeWidth={w} strokeLinecap="round" />
      <path d={`M-40,0 Q${-60 - w / 2},80 ${-60},520`} fill="none" stroke="#9ad8ff" strokeWidth={Math.max(2, w - 20)} strokeDasharray="20 24" strokeDashoffset={-f * 4 * abre} opacity={0.6 * abre + 0.1} />
      {liquido > 0 && <ellipse cx={-70} cy={140} rx={40} ry={60 * liquido} fill="#b8c84a" opacity={0.85} stroke={INK} strokeWidth={4} />}
    </g>
  );
};

/** Tractor caricatura (el ronquido) */
const Tractor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 2)) * 8;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s})`}>
      {[0, 1, 2].map((k) => { const ph = (f / 20 + k / 3) % 1; return <circle key={k} cx={80 + ph * 60} cy={-200 - ph * 160} r={20 + ph * 30} fill="#8a8a9a" opacity={0.7 * (1 - ph)} />; })}
      <rect x={-160} y={-80} width={220} height={110} rx={14} fill="#3fb85a" {...P} />
      <rect x={20} y={-200} width={140} height={150} rx={14} fill="#3fb85a" {...P} />
      <rect x={40} y={-180} width={100} height={80} rx={8} fill="#bfe6ff" {...P} strokeWidth={4} />
      <rect x={70} y={-230} width={24} height={60} fill="#5a5a6a" {...P} strokeWidth={4} />
      <circle cx={-110} cy={40} r={50} fill="#2a2a38" {...P} /><circle cx={-110} cy={40} r={18} fill="#ffd23f" />
      <circle cx={110} cy={20} r={80} fill="#2a2a38" {...P} /><circle cx={110} cy={20} r={28} fill="#ffd23f" />
      <Ojitos x={-60} y={-30} sep={26} r={14} tipo="cerrados" piel="#3fb85a" />
    </g>
  );
};

/** Puerta de recámara que retumba */
const Puerta: React.FC<{ x: number; y: number; golpe?: number }> = ({ x, y, golpe = 0 }) => {
  const [sx] = shake(golpe * 10, golpe > 0.2 ? 6 : 0);
  return (
    <g transform={`translate(${x + sx},${y})`}>
      <rect x={-200} y={-560} width={400} height={760} fill="#4a3428" {...P} />
      <rect x={-170} y={-530} width={340} height={730} fill="#8a5a3a" {...P} />
      <rect x={-130} y={-480} width={260} height={280} rx={10} fill="#7a4a30" {...P} strokeWidth={5} />
      <rect x={-130} y={-160} width={260} height={300} rx={10} fill="#7a4a30" {...P} strokeWidth={5} />
      <circle cx={130} cy={-160} r={20} fill="#ffd23f" {...P} strokeWidth={5} />
    </g>
  );
};

/** Celular llamando */
const Cel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f) * 4})`}>
      <rect x={-80} y={-150} width={160} height={300} rx={24} fill="#2a2a38" {...P} />
      <rect x={-66} y={-128} width={132} height={250} rx={12} fill="#3fb85a" />
      <path d="M-30,-30 q-10,30 20,60 q30,30 50,20 l-10,-30 l-20,10 q-20,-10 -30,-30 l10,-20 Z" fill="#fff" />
      {[0, 1, 2].map((k) => { const ph = (f / 15 + k / 3) % 1; return <path key={k} d={`M${100 + ph * 50},-60 q30,60 0,120`} fill="none" stroke="#3fb85a" strokeWidth={8} strokeLinecap="round" opacity={1 - ph} />; })}
    </g>
  );
};

/** Persona acostada (gira 90° alrededor de sus hombros) */
const Acostado: React.FC<{ x: number; y: number; s: number; ang: number; r: Rasgos; cab: React.ComponentProps<typeof Persona>['cabeza']; bI?: Br; bD?: Br }> = ({ x, y, s, ang, r, cab, bI = abajoI, bD = abajoD }) => (
  <g transform={`rotate(${ang},${x},${y})`}><Persona r={r} x={x} y={y} s={s} cabeza={cab} brazoI={bI} brazoD={bD} /></g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Dormirte borracho
  const f = useCurrentFrame();
  const tam = Math.sin(f / 5) * 10;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 47], [1000, 1040])} s={ip(f, [0, 47], [1.6, 1.3])}>
        <Posada>
          <LucesNavidad x0={-100} y0={860} x1={1180} y1={860} />
          <Persona r={LEO} x={520} y={1220} s={0.88} inclina={tam} cabeza={{ boca: 'grande', cejas: 'picaro', rubor: 1, parpado: 0.4, mira: [Math.sin(f / 4), 0.3] }} brazoI={{ e: [-240, 80], m: [-280, -60], mano: 'abierta' }} brazoD={brindis} />
          <Copa x={520 + 0.88 * 190} y={1220 - 0.88 * 150 - 60} s={0.4} r={tam} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // no es dormir:
  const f = useCurrentFrame();
  const cae = ip(f, [0, 16], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={1.1}>
        <Sala>
          <Sillon x={540} y={1240} w={900} />
          <Acostado r={LEO} x={540} y={1150 + cae * 40} s={0.8} ang={cae * -80} cab={{ dormido: true, boca: 'bostezo', rubor: 1 }} />
          {cae > 0.95 && <Impacto x={540} y={1200} t={(f - 16) / 12} r={220} c="#fff" />}
        </Sala>
      </Cam>
      {f > 14 && <Tache x={820} y={720} s={pop(f, 14)} />}
    </Stage>
  );
};

const P3: React.FC = () => { // es desmayarte con estilo.
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false} s={ip(f, [0, 14], [1.6, 1.0])}>
      <g transform={`translate(540,1100) scale(1.6) rotate(${Math.sin(f / 4) * 6})`}><Cerebro ojos="cerrados" boca="bostezo" /></g>
      <Estrellas x={540} y={830} r={200} />
      <Copa x={860} y={1420} s={0.6} ojos="feliz" boca="grande" />
      <Impacto x={540} y={1100} t={f / 14} r={320} c="#fff" />
    </Info>
  );
};

const P4: React.FC = () => { // Pero lo raro es que despiertas de madrugada
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 79], [1.05, 1.15])}>
        <Recamara hora={2}>
          <Persona r={LEO_PIJAMA} x={420} y={1100} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.5] }} brazoI={camaI} brazoD={camaD} />
          <Cobija />
          <Reloj x={830} y={760} r={110} hora={4} cara ojos="normal" />
        </Recamara>
      </Cam>
      <Cifra x={480} y={660} texto="4:00" s={0.55 * pop(f, 6)} />
    </Stage>
  );
};

const P5: React.FC = () => { // con los ojos pelones.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={420} cy={ip(f, [0, 45], [900, 880])} s={ip(f, [0, 12, 45], [1.6, 2.6, 2.7])}>
        <Recamara hora={2}>
          <Persona r={LEO_PIJAMA} x={420} y={1100} s={0.8} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [0, 0], sudor: 1 }} brazoI={camaI} brazoD={camaD} />
          <Cobija />
        </Recamara>
      </Cam>
      <Impacto x={540} y={960} t={(f - 10) / 12} r={300} c="#fff" />
    </Stage>
  );
};

const P6: React.FC = () => { // Primero, el alcohol te noquea rápido
  const f = useCurrentFrame();
  const golpe = ip(f, [30, 40], [0, 1]);
  const [sx, sy] = shake(f, f > 38 && f < 50 ? 10 : 0);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={1060 + sy} s={ip(f, [0, 69], [1.05, 1.15])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#2a1a2a" />
        <path d="M-100,1400 L1180,1400 L1300,1700 L-220,1700 Z" fill="#3f7fe0" {...P} />
        {[1000, 1120, 1240].map((y, i) => <line key={i} x1={-200} x2={1280} y1={y} y2={y} stroke={['#ff3a4a', '#fff', '#3f7fe0'][i]} strokeWidth={14} />)}
        {[60, 1020].map((x) => <rect key={x} x={x - 20} y={950} width={40} height={460} fill="#c8ccd8" {...P} />)}
        <Paso x={160} y={700} n={1} s={pop(f, 0)} />
        <Copa x={360 + golpe * 120} y={1180} s={1.1} r={golpe * 20} ojos="enojo" boca="grande" />
        <g transform={`translate(${500 + golpe * 120},1140)`}><circle r={46} fill="#e8303a" {...P} /></g>
        <g transform={`translate(${760},${1180 + golpe * 120}) rotate(${golpe * 70}) scale(1.1)`}><Cerebro ojos={golpe > 0.5 ? 'cerrados' : 'susto'} boca="o" /></g>
        {golpe > 0.9 && <Estrellas x={780} y={1000} r={150} />}
        <Impacto x={640} y={1140} t={(f - 36) / 12} r={240} c="#ffd23f" />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // y te roba el sueño REM,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']}>
      <Hipnograma x={300} y={1300} w={660} h={560} t={1} />
      <rect x={300} y={1300 - 560 * 0.25 - 30} width={660 * 0.45} height={60} rx={16} fill="#ff4a5a" opacity={0.35 * pop(f, 6)} />
      <Callout s={1.4} x={420} y={1300 - 560 * 0.25} tx={420} ty={1560} t="REM robado" o={pop(f, 12)} />
      {/* la copa ladrona con antifaz y costal */}
      <g transform={`translate(${ip(f, [0, 36], [380, 860])},${760})`}>
        <Copa x={0} y={0} s={0.55} ojos="enojo" boca="sonrisa" />
        <rect x={-50} y={-40} width={100} height={22} rx={10} fill={INK} />
        <path d="M40,40 q80,-20 90,60 q-10,60 -70,50 q-50,-10 -20,-110 Z" fill="#c8a060" {...P} strokeWidth={4} />
      </g>
    </Info>
  );
};

const P8: React.FC = () => { // el de los sueños.
  const f = useCurrentFrame();
  const revienta = f > 20;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.12}>
        <Recamara hora={2}>
          <Persona r={LEO_PIJAMA} x={420} y={1110} s={0.8} inclina={-10} cabeza={{ dormido: true, boca: 'bostezo', rubor: 0.8 }} brazoI={camaI} brazoD={camaD} />
          <Cobija />
        </Recamara>
      </Cam>
      {!revienta && <BurbujaSueno x={700} y={700} s={1.0 * pop(f, 0)} desdeX={480} desdeY={880} o={1}>
        <g>{[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${-90 + k * 60},${-20 + (k % 2) * 40}) scale(0.5)`} d="M0,-40 L10,-12 L40,-12 L16,6 L26,36 L0,18 L-26,36 L-16,6 L-40,-12 L-10,-12 Z" fill="#ffd23f" stroke={INK} strokeWidth={5} />)}</g>
      </BurbujaSueno>}
      {revienta && <Impacto x={700} y={700} t={(f - 20) / 12} r={220} c="#fff" />}
      {revienta && <Tache x={700} y={700} s={pop(f, 22)} />}
    </Stage>
  );
};

const P9: React.FC = () => { // Tu garganta se relaja,
  const f = useCurrentFrame();
  return (
    <Info c={['#e07a5a', '#3a1208']} tarjeta={false}>
      <ViaAerea x={560} y={1080} s={1.15} abre={ip(f, [6, 40], [1, 0.35])} />
      <Callout s={1.4} x={540} y={1150} tx={700} ty={1560} t="Garganta" o={pop(f, 10)} />
      <Callout s={1.4} x={640} y={1170} tx={820} ty={1660} t="Lengua" o={pop(f, 22)} />
    </Info>
  );
};

const P10: React.FC = () => { // roncas como tractor
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.1}>
        <Recamara hora={2}>
          <Persona r={LEO_PIJAMA} x={420} y={1110} s={0.8} inclina={-10} cabeza={{ dormido: true, boca: 'abierta', rubor: 0.8 }} brazoI={camaI} brazoD={camaD} />
          <Cobija />
          {[0, 1, 2].map((k) => { const ph = (f / 12 + k / 3) % 1; return <path key={k} d={`M${560 + ph * 200},${880 - ph * 60} q30,40 0,80 q-30,40 0,80`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - ph} />; })}
        </Recamara>
      </Cam>
      <Tractor x={820} y={700} s={0.8 * pop(f, 4)} />
    </Stage>
  );
};

const P11: React.FC = () => { // y respiras peor.
  const f = useCurrentFrame();
  const o2 = ip(f, [4, 40], [0.95, 0.55]);
  return (
    <Info c={['#3a5ab0', '#0a1430']} tarjeta={false}>
      <g transform="translate(440,1080) scale(1.3)"><Pulmones periodo={4} ojos="sueño" boca="o" /></g>
      <g transform="translate(860,1080)">
        <rect x={-50} y={-260} width={100} height={520} rx={50} fill="#2a2a38" {...P} />
        <rect x={-34} y={244 - 490 * o2} width={68} height={490 * o2} rx={34} fill={o2 < 0.7 ? '#ff4a4a' : '#5ad0ff'} />
        <Etiq x={0} y={330} t="O₂" s={1.2} c="#fff" />
      </g>
    </Info>
  );
};

const P12: React.FC = () => { // Cuando el hígado termina de limpiar el alcohol,
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [0, 60], [6, 0]));
  return (
    <Info c={['#c87a4a', '#3a1a08']}>
      <Higado x={420} y={1150} s={1.9} ojos="enojo" boca="grande" />
      {/* escoba */}
      <g transform={`translate(${640 + Math.sin(f / 3) * 40},1180) rotate(${20 + Math.sin(f / 3) * 15})`}>
        <rect x={-10} y={-300} width={20} height={300} fill="#a8724a" {...P} strokeWidth={4} />
        <path d="M-60,0 L60,0 L80,90 L-80,90 Z" fill="#e8c070" {...P} strokeWidth={4} />
      </g>
      {Array.from({ length: n }).map((_, i) => <Copa key={i} x={680 + (i % 3) * 90} y={1430 - Math.floor(i / 3) * 110} s={0.25} ojos="susto" boca="o" />)}
    </Info>
  );
};

const P13: React.FC = () => { // llega el rebote:
  const f = useCurrentFrame();
  const salto = Math.abs(Math.sin(f / 5)) * 120;
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false}>
      <path d="M260,1500 Q540,1560 820,1500" fill="none" stroke={INK} strokeWidth={14} />
      <path d="M260,1500 L240,1600 M820,1500 L840,1600" stroke={INK} strokeWidth={12} />
      <g transform={`translate(540,${1360 - salto}) scale(1.1) rotate(${Math.sin(f / 5) * 10})`}><Cerebro ojos="susto" boca="grande" /></g>
      <Etiq x={540} y={760} t="Rebote" s={2} c="#ffd23f" o={pop(f, 4)} />
    </Info>
  );
};

const P14: React.FC = () => { // sueño ligero,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a5ab0', '#0a1430']} tarjeta={false}>
      <OndasEEG x={140} y={1000} w={800} amp={50} freq={14} c="#ffd23f" o={pop(f, 0)} />
      <Etiq x={540} y={1180} t="Sueño ligero" s={1.3} c="#fff" o={pop(f, 6)} />
    </Info>
  );
};

const P15: React.FC = () => { // pesadillas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.12}>
        <Recamara hora={2} tono={0.6}>
          <Persona r={LEO_PIJAMA} x={420} y={1110} s={0.8} cabeza={{ dormido: true, boca: 'triste', sudor: 1 }} brazoI={camaI} brazoD={camaD} />
          <Cobija />
        </Recamara>
      </Cam>
      <BurbujaSueno x={700} y={700} s={1.0 * pop(f, 0)} desdeX={480} desdeY={880} o={1}>
        <g transform={`translate(${Math.sin(f / 3) * 20},0) scale(0.6)`}><Botella x={0} y={40} s={1} /><Ojitos x={0} y={-80} sep={22} r={14} tipo="enojo" piel="#8a4a1a" /></g>
      </BurbujaSueno>
    </Stage>
  );
};

const P16: React.FC = () => { // el corazón acelerado
  const f = useCurrentFrame();
  const lat = 1 + 0.12 * Math.abs(Math.sin(f / 2));
  return (
    <Info c={['#e0505a', '#3a0812']} tarjeta={false}>
      <g transform={`translate(540,1080) scale(${1.4 * lat})`}><Corazon bpm={140} ojos="susto" boca="o" /></g>
      <path d={`M120,1450 L360,1450 L400,1380 L440,1520 L480,1340 L520,1450 L960,1450`} fill="none" stroke="#ff4a5a" strokeWidth={10} strokeLinejoin="round" strokeDasharray="1600" strokeDashoffset={1600 - ((f * 40) % 1600)} />
    </Info>
  );
};

const P17: React.FC = () => { // y la vejiga tocando la puerta.
  const f = useCurrentFrame();
  const toc = f % 14 < 4;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.05}>
        <Recamara hora={2}>
          <Puerta x={760} y={1300} golpe={toc ? 1 : 0} />
          <Vejiga x={480} y={1100} s={1.0} llena={1} />
          <g transform={`translate(${600 + (toc ? 30 : 0)},1060)`}><circle r={34} fill="#f4b8a0" {...P} /></g>
        </Recamara>
      </Cam>
      {toc && <Impacto x={730} y={1060} t={0.3} r={120} c="#fff" />}
    </Stage>
  );
};

const P18: React.FC = () => { // Por eso amaneces cansado
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 45], [1.1, 1.2])}>
        <Recamara hora={0}>
          <Persona r={LEO_PIJAMA} x={460} y={1150} s={0.85} inclina={-12} cabeza={{ boca: 'triste', cejas: 'cansado', parpado: 0.6, ojeras: 1.2 }} brazoI={abajoI} brazoD={{ e: [220, 120], m: [160, -10], mano: 'puño' }} />
          <Despertador x={820} y={900} s={0.8} suena />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // aunque hayas dormido diez horas.
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false}>
      <Reloj x={380} y={1100} r={220} hora={lin(f, [0, 60], [0, 10])} cara={false} />
      <g transform="translate(800,1100)">
        <rect x={-80} y={-170} width={160} height={340} rx={24} fill="#2a2a38" {...P} />
        <rect x={-60} y={150 - 300 * 0.12} width={120} height={300 * 0.12} rx={12} fill="#ff3a4a" />
      </g>
      <Cifra x={540} y={720} texto="10 h" s={0.75 * pop(f, 4)} />
    </Info>
  );
};

const P20: React.FC = () => { // Y ojo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 27], [1.3, 1.45])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={540} y={1280} s={0.88} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [230, 0], m: [200, -230], mano: 'señala' }} />
        </Consultorio>
      </Cam>
      <g transform={`translate(840,700) scale(${pop(f, 2)})`}><path d="M0,-90 L90,70 L-90,70 Z" fill="#ffd23f" {...P} /><rect x={-8} y={-40} width={16} height={60} rx={6} fill={INK} /><circle cx={0} cy={44} r={9} fill={INK} /></g>
    </Stage>
  );
};

const P21: React.FC = () => { // si alguien está tan borracho que no reacciona,
  const f = useCurrentFrame();
  const sacude = Math.sin(f / 2) * 14;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 81], [1.05, 1.15])}>
        <Sala>
          <Sillon x={540} y={1240} w={900} />
          <Acostado r={LEO} x={330 + sacude * 0.3} y={1190} s={0.75} ang={-80} cab={{ dormido: true, boca: 'bostezo', rubor: 1 }} />
          <Persona r={VALE} x={850} y={1260} s={0.8} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [-1, 0.4], sudor: 1 }} brazoI={{ e: [-230, 120], m: [-330 + sacude, 140], mano: 'abierta' }} brazoD={abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // no lo dejes dormir boca arriba.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={1.15}>
        <Sala>
          <rect x={-400} y={1300} width={1880} height={200} fill="#5a3a40" />
          <Acostado r={LEO} x={540} y={1250} s={0.8} ang={-90} cab={{ dormido: true, boca: 'abierta' }} />
        </Sala>
      </Cam>
      {f > 14 && <Tache x={820} y={720} s={1.2 * pop(f, 14)} />}
    </Stage>
  );
};

const P23: React.FC = () => { // Puede ahogarse con su propio vómito.
  const f = useCurrentFrame();
  return (
    <Info c={['#c84050', '#3a0410']} tarjeta={false}>
      <ViaAerea x={560} y={1080} s={1.15} abre={0.5} liquido={ip(f, [6, 40], [0, 1])} />
      {[0, 1, 2].map((k) => { const ph = (f / 14 + k / 3) % 1; return <circle key={k} cx={480} cy={1240} r={60 + ph * 200} fill="none" stroke="#ff3a4a" strokeWidth={8} opacity={1 - ph} />; })}
      <Callout s={1.4} x={480} y={1240} tx={640} ty={1620} t="Vía bloqueada" o={pop(f, 16)} />
    </Info>
  );
};

const P24: React.FC = () => { // Ponlo de lado
  const f = useCurrentFrame();
  const gira = ip(f, [2, 18], [-90, -20]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={1.15}>
        <Sala>
          <rect x={-400} y={1300} width={1880} height={200} fill="#4a5a48" />
          <Acostado r={LEO} x={480} y={1220} s={0.75} ang={gira} cab={{ dormido: true, boca: 'plana' }} bI={{ e: [-200, 40], m: [-120, -150] }} bD={{ e: [220, 160], m: [320, 260] }} />
          <Persona r={VALE} x={820} y={1260} s={0.75} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [-1, 0.5] }} brazoI={{ e: [-230, 160], m: [-320, 220], mano: 'abierta' }} brazoD={abajoD} />
        </Sala>
      </Cam>
      {f > 18 && <Palomita x={820} y={720} s={pop(f, 18)} />}
    </Stage>
  );
};

const P25: React.FC = () => { // y pide ayuda.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.2}>
        <Sala>
          <Persona r={VALE} x={460} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, -0.3] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [160, -120], mano: 'puño' }} />
          <Cel x={460 + 0.85 * 170} y={1260 - 0.85 * 150} s={0.55} />
        </Sala>
      </Cam>
      <Cifra x={800} y={700} texto="911" s={0.6 * pop(f, 4)} />
    </Stage>
  );
};

const P26: React.FC = () => { // La fiesta se acaba;
  const f = useCurrentFrame();
  const apaga = ip(f, [8, 30], [0, 0.7]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.05}>
        <Posada>
          <LucesNavidad x0={-100} y0={860} x1={1180} y1={860} />
          <Copa x={540} y={1300} s={0.7} r={-80} ojos="sueño" boca="plana" />
        </Posada>
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#05030a" opacity={apaga} />
    </Stage>
  );
};

const P27: React.FC = () => { // tu amigo, no.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 94], [1060, 1000])} s={ip(f, [0, 30, 94], [1.05, 1.2, 1.25])}>
        <Sala>
          <Persona r={LEO_PIJAMA} x={380} y={1250} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', ojeras: 0.8, mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [330, 40], mano: 'abierta' }} />
          <Persona r={VALE} x={740} y={1250} s={0.8} cabeza={{ boca: 'grande', cejas: 'picaro', ojoGuino: f > 30 }} brazoI={{ e: [-220, 60], m: [-330, 40], mano: 'abierta' }} brazoD={abajoD} />
          <g transform="translate(560,1300)"><path d="M-40,-80 L40,-80 L32,80 L-32,80 Z" fill="#bfe6ff" opacity={0.85} {...P} /><rect x={-34} y={-20} width={68} height={96} fill="#5ab0ff" opacity={0.6} /></g>
        </Sala>
      </Cam>
      {f > 30 && <Palomita x={540} y={760} s={pop(f, 30)} />}
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [47, P2, 'barrido'], [72, P3, 'zoom'], [140, P4, 'destello'], [219, P5, 'zoom'], [264, P6, 'barrido'], [334, P7, 'iris'],
  [371, P8, 'barrido'], [408, P9, 'zoom'], [456, P10, 'barrido'], [495, P11, 'empuje'], [545, P12, 'zoom'], [612, P13, 'destello'],
  [653, P14, 'empuje'], [684, P15, 'barrido'], [716, P16, 'zoom'], [749, P17, 'barrido'], [819, P18, 'fundido'], [864, P19, 'empuje'],
  [929, P20, 'destello'], [956, P21, 'barrido'], [1037, P22, 'zoom'], [1094, P23, 'iris'], [1158, P24, 'barrido'], [1181, P25, 'empuje'],
  [1220, P26, 'fundido'], [1263, P27, 'destello'],
];
const CLAVES = ['borracho', 'desmayarte', 'pelones.', 'noquea', 'REM,', 'garganta', 'tractor', 'hígado', 'rebote:', 'pesadillas,', 'vejiga', 'cansado', 'reacciona,', 'arriba.', 'vómito.', 'lado', 'amigo,'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
