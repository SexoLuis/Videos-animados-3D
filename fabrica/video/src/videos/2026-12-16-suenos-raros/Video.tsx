/**
 * ¿Por qué soñamos cosas tan extrañas? (2026-12-16, guion del usuario) — 74,7 s + remate
 * Receta «ilustrativa»: 29 planos de 1-5 s; se narra TODO, incluida la pregunta inicial.
 * Gancho: Sofi dormida → zoom extremo a la cabeza (CabezaCorte) → cerebro encendido con Impacto.
 * Sueño: escuela, volar sobre la ciudad, amigo de hace 10 años. Ciencia «superrealista pero cartoon»: hipnograma con REM
 * resaltado, EEG rápido, archivero de recuerdos/experiencias/emociones, corte lateral del cerebro con la amígdala encendida
 * y la corteza prefrontal atenuada (regulador). Absurdos: hablar con un pez, caminar por el techo y «llegar desnudo»
 * contado como Sofi en bata de baño en la oficina (nada explícito). Remate: el lóbulo de la lógica de vacaciones en la playa.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Sofi (con Leo, El Godín y la Dra. Lupe).
 * Fuentes: Scientific American, Frontiers for Young Minds, Discover, NBC News, MSU.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, CamaPareja, BurbujaSueno } from '../../lib/Utileria';
import { SalaControl, Reloj } from '../../lib/Escenarios';
import { Aula, Parque, Lupa } from '../../lib/Escenas2';
import { Sala, Sillon, Consultorio, Playa } from '../../lib/Invierno';
import { Oficina, Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { Cerebro } from '../../lib/Cuerpo';
import { CerebroReal, CabezaCorte, MonitorReal } from '../../lib/Neuro';
import { Hipnograma, OndasEEG } from '../../lib/Ciencia';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 2296;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LEO = REPARTO.leo, GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const SOFI_BATA: Rasgos = { ...SOFI, ropa: 'albornoz', color: '#f4f1ea', colorS: '#d8d4cc', manga: 'larga' };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const camaI: Br = { e: [-200, 140], m: [-100, 240] };
const camaD: Br = { e: [200, 140], m: [100, 240] };
type Cab = React.ComponentProps<typeof Persona>['cabeza'];
const SUENO: [string, string] = ['#9a7ae8', '#1a0e3a'];

/** Sofi dormida en su cama */
const Cama: React.FC<{ cab?: Cab; encima?: React.ReactNode; br?: { i?: Br; d?: Br }; dy?: number }> = ({ cab = { dormido: true, boca: 'sonrisa' }, encima, br, dy = 0 }) => (
  <CamaPareja hora={2.4} cobija="#8a7ae0"
    personas={<Persona r={SOFI} x={540} y={1100 + dy} s={0.82} inclina={-6} cabeza={cab} brazoI={br?.i ?? camaI} brazoD={br?.d ?? camaD} />}
    encima={encima} />
);

// ======================= utilería =======================
/** Signos de interrogación flotando */
const Preguntas: React.FC<{ x: number; y: number; n?: number; s?: number; r?: number }> = ({ x, y, n = 4, s = 1, r = 220 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, k) => {
        const a = (k / n) * Math.PI * 2 + f / 30;
        return <text key={k} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r * 0.5} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800}
          fontSize={110 * s} fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" transform={`rotate(${Math.sin(f / 8 + k) * 15},${x + Math.cos(a) * r},${y})`}>?</text>;
      })}
    </g>
  );
};

/** Pez caricatura que «habla» con burbujas */
const Pez: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = '#ff8a3c', flip = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 8) * 14}) scale(${flip ? -s : s},${s})`}>
      <path d={`M120,0 L220,${-70 + Math.sin(f / 4) * 14} L220,${70 + Math.sin(f / 4) * 14} Z`} fill={c} {...P} />
      <ellipse cx={0} cy={0} rx={150} ry={100} fill={c} {...P} />
      <path d="M-20,-96 Q40,-160 90,-80" fill={c} {...P} strokeWidth={5} />
      <path d="M40,-80 Q60,0 40,80" fill="none" stroke="#fff" strokeWidth={8} opacity={0.4} />
      <ellipse cx={-50} cy={-50} rx={40} ry={16} fill="#fff" opacity={0.35} />
      <circle cx={-80} cy={-20} r={26} fill="#fff" {...P} strokeWidth={4} /><circle cx={-86} cy={-18} r={12} fill={INK} /><circle cx={-90} cy={-23} r={4} fill="#fff" />
      <ellipse cx={-136} cy={30} rx={14} ry={10 + Math.abs(Math.sin(f / 3)) * 10} fill="#7a1a2a" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((k) => { const u = ((f + k * 12) % 36) / 36; return <circle key={k} cx={-170 - u * 60} cy={20 - u * 120} r={10 + u * 8} fill="#bfe3ff" stroke={INK} strokeWidth={3} opacity={1 - u} />; })}
    </g>
  );
};

/** Archivero de recuerdos con cajones que se abren */
const Archivero: React.FC<{ x: number; y: number; s?: number; abre?: number }> = ({ x, y, s = 1, abre = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={330} rx={260} ry={30} fill="#000" opacity={0.25} />
    <rect x={-200} y={-320} width={400} height={640} rx={20} fill="#7a8ab8" {...P} />
    {[0, 1, 2].map((k) => {
      const dx = k === 1 ? abre * 120 : k === 0 ? abre * 40 : 0;
      return <g key={k} transform={`translate(${dx},0)`}>
        <rect x={-180} y={-300 + k * 205} width={360} height={185} rx={14} fill="#9aaad8" {...P} />
        <rect x={-50} y={-230 + k * 205} width={100} height={26} rx={13} fill="#ffd23f" {...P} strokeWidth={4} />
        {dx > 20 && [0, 1, 2].map((j) => <rect key={j} x={-130 + j * 80} y={-340 + k * 205} width={60} height={70} rx={6} fill={['#ff8ab0', '#7ed957', '#ffd23f'][j]} {...P} strokeWidth={4} transform={`rotate(${(j - 1) * 10},${-100 + j * 80},${-300 + k * 205})`} />)}
      </g>;
    })}
    <ellipse cx={-100} cy={-280} rx={60} ry={10} fill="#fff" opacity={0.3} />
  </g>
);

/** Foto instantánea con un dibujito */
const Foto: React.FC<{ x: number; y: number; s?: number; r?: number; t?: 'playa' | 'pastel' | 'perro' }> = ({ x, y, s = 1, r = 0, t = 'playa' }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-120} y={-130} width={240} height={270} rx={8} fill="#fffdf4" {...P} />
    <rect x={-100} y={-110} width={200} height={190} fill={t === 'playa' ? '#7ac0f0' : t === 'pastel' ? '#ffb0c8' : '#a8e08a'} stroke={INK} strokeWidth={4} />
    {t === 'playa' && <><circle cx={50} cy={-60} r={26} fill="#ffd23f" stroke={INK} strokeWidth={4} /><rect x={-100} y={30} width={200} height={50} fill="#ffd890" /></>}
    {t === 'pastel' && <><rect x={-50} y={0} width={100} height={60} fill="#8a4a2a" stroke={INK} strokeWidth={4} /><rect x={-4} y={-30} width={8} height={30} fill="#fff" /><circle cx={0} cy={-36} r={8} fill="#ffb03a" /></>}
    {t === 'perro' && <><ellipse cx={0} cy={20} rx={60} ry={45} fill="#c8884a" stroke={INK} strokeWidth={4} /><circle cx={-20} cy={10} r={6} fill={INK} /><circle cx={20} cy={10} r={6} fill={INK} /><ellipse cx={-55} cy={-10} rx={16} ry={30} fill="#8a5428" stroke={INK} strokeWidth={4} /><ellipse cx={55} cy={-10} rx={16} ry={30} fill="#8a5428" stroke={INK} strokeWidth={4} /></>}
  </g>
);

/** Carita de emoción en burbuja */
const Emo: React.FC<{ x: number; y: number; s?: number; t: 'feliz' | 'triste' | 'miedo' | 'amor' }> = ({ x, y, s = 1, t }) => {
  const c = { feliz: '#ffd23f', triste: '#6ab0ff', miedo: '#b88ae8', amor: '#ff6a9a' }[t];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={90} fill={c} {...P} />
      <ellipse cx={-30} cy={-40} rx={26} ry={12} fill="#fff" opacity={0.4} />
      {t === 'amor' ? <><path d="M-52,-20 c-10,-20 16,-30 20,-10 c4,-20 30,-10 20,10 l-20,20 z" fill="#fff" /><path d="M12,-20 c-10,-20 16,-30 20,-10 c4,-20 30,-10 20,10 l-20,20 z" fill="#fff" /></>
        : <><circle cx={-30} cy={-10} r={10} fill={INK} /><circle cx={30} cy={-10} r={10} fill={INK} /></>}
      {t === 'feliz' && <path d="M-36,24 Q0,60 36,24" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {t === 'amor' && <path d="M-30,34 Q0,56 30,34" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {t === 'triste' && <><path d="M-30,46 Q0,20 30,46" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M30,8 c6,12 8,18 0,22 c-8,-4 -6,-10 0,-22 z" fill="#fff" stroke={INK} strokeWidth={3} /></>}
      {t === 'miedo' && <ellipse cx={0} cy={38} rx={18} ry={24} fill={INK} />}
    </g>
  );
};

/** Corte lateral del cerebro con amígdala (emoción) y corteza prefrontal (lógica) */
const CerebroLateral: React.FC<{ x: number; y: number; s?: number; emo?: number; logica?: number }> = ({ x, y, s = 1, emo = 0, logica = 1 }) => {
  const f = useCurrentFrame();
  const amx = 30, amy = 90, pfx = -230, pfy = -60;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <radialGradient id="clb" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffe0ea" /><stop offset="1" stopColor="#d870a0" /></radialGradient>
        <radialGradient id="clpf" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#8ab0ff" /><stop offset="1" stopColor="#3a4a9a" stopOpacity={0} /></radialGradient>
        <radialGradient id="clam" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ff4a3a" /><stop offset="1" stopColor="#ff4a3a" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={0} cy={300} rx={340} ry={40} fill="#000" opacity={0.25} />
      <path d="M-330,20 Q-340,-240 -60,-270 Q240,-290 320,-60 Q360,80 240,150 Q180,190 120,170 L90,300 L40,300 L40,190 Q-100,230 -230,170 Q-320,120 -330,20 Z" fill="url(#clb)" {...P} />
      {[[-260, -100, -120, -200], [-200, 0, -40, -120], [-40, -200, 120, -180], [60, -80, 220, -120], [0, 40, 180, 40], [-260, 80, -100, 110]].map(([a, b, c, d], i) =>
        <path key={i} d={`M${a},${b} Q${(a + c) / 2},${(b + d) / 2 - 50} ${c},${d}`} fill="none" stroke="#a04a78" strokeWidth={9} strokeLinecap="round" />)}
      <path d="M140,160 Q260,170 280,90 Q230,200 140,190 Z" fill="#e8a0c0" {...P} strokeWidth={5} />
      {/* prefrontal: se atenúa */}
      <path d="M-330,20 Q-340,-240 -120,-262 L-140,60 Q-240,120 -300,100 Z" fill="#3a4a9a" opacity={0.55 * (1 - logica)} />
      <circle cx={pfx} cy={pfy} r={130} fill="url(#clpf)" opacity={0.9 * logica} />
      {/* amígdala */}
      <circle cx={amx} cy={amy} r={140 + Math.sin(f / 3) * 12} fill="url(#clam)" opacity={emo} />
      <ellipse cx={amx} cy={amy} rx={40} ry={30} fill={emo > 0.3 ? '#ff5a3a' : '#e89aa0'} {...P} strokeWidth={5} />
      {emo > 0 && Array.from({ length: 8 }).map((_, k) => {
        const a = (k / 8) * Math.PI * 2 + f / 6, r = 60 + ((f * 3 + k * 9) % 50);
        return <line key={k} x1={amx + Math.cos(a) * r} y1={amy + Math.sin(a) * r} x2={amx + Math.cos(a) * (r + 22)} y2={amy + Math.sin(a) * (r + 22)} stroke="#ffd23f" strokeWidth={7} strokeLinecap="round" opacity={emo} />;
      })}
    </g>
  );
};

/** Regulador (dimmer) de pared con perilla */
const Regulador: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={-130} width={180} height={260} rx={20} fill="#f4f1ea" {...P} />
    <circle r={60} fill="#d0d4dc" {...P} />
    <g transform={`rotate(${-130 + v * 260})`}><rect x={-8} y={-58} width={16} height={40} rx={6} fill={INK} /></g>
    <circle r={16} fill="#a0a4b0" stroke={INK} strokeWidth={4} />
  </g>
);

/** El lóbulo de la lógica: cerebrito con lentes y corbata, de vacaciones */
const Logica: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`rotate(${Math.sin(f / 10) * 3})`}>
        <g transform="scale(0.9)"><Cerebro ojos="feliz" boca="sonrisa" patas={1} color="#8ab0ff" /></g>
        {/* lentes de sol */}
        <rect x={-84} y={-30} width={70} height={40} rx={14} fill={INK} /><rect x={14} y={-30} width={70} height={40} rx={14} fill={INK} /><line x1={-14} y1={-14} x2={14} y2={-14} stroke={INK} strokeWidth={6} />
        {/* sombrero */}
        <ellipse cx={0} cy={-130} rx={150} ry={26} fill="#f4d070" {...P} strokeWidth={5} />
        <path d="M-80,-130 Q-70,-200 0,-200 Q70,-200 80,-130 Z" fill="#f4d070" {...P} strokeWidth={5} />
        <rect x={-80} y={-150} width={160} height={18} fill="#ff5aa0" />
      </g>
      {/* bebida de coco */}
      <g transform="translate(170,60)">
        <circle r={50} fill="#8a5a3a" {...P} strokeWidth={5} />
        <ellipse cx={0} cy={-30} rx={40} ry={14} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
        <line x1={10} y1={-30} x2={50} y2={-110} stroke="#ff5aa0" strokeWidth={10} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Ciudad pequeña vista desde arriba con nubes (para volar) */
const Cielo: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#8ac8ff" />
      <rect x={-400} y={1400} width={1880} height={1000} fill="#7ac070" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-300 + i * 140} y={1400 - 100 - rnd(i) * 220} width={110} height={130 + rnd(i) * 220} fill={['#f4b87a', '#e8807a', '#c8a0e0', '#f4e07a'][i % 4]} {...P} />)}
      {Array.from({ length: 12 }).map((_, i) => Array.from({ length: 3 }).map((_, j) => <rect key={i + '-' + j} x={-280 + i * 140 + 14} y={1400 - 60 - j * 60} width={22} height={30} fill="#fff8c0" stroke={INK} strokeWidth={3} />))}
      {Array.from({ length: 5 }).map((_, i) => {
        const cx = ((i * 380 - f * 4) % 1900 + 1900) % 1900 - 300, cy = 500 + i * 190;
        return <g key={'n' + i} transform={`translate(${cx},${cy})`}>{[[-60, 0, 60], [0, -30, 75], [60, 0, 60]].map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill="#fff" {...P} strokeWidth={5} />)}{[[-60, 0, 54], [0, -30, 69], [60, 0, 54]].map(([a, b, r], k) => <circle key={'i' + k} cx={a} cy={b} r={r} fill="#fff" />)}</g>;
      })}
      {children}
    </g>
  );
};

/** Fondo submarino */
const Mar: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#2a7ac8" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-200 + i * 260},-300 L${-100 + i * 260},2000`} stroke="#8ad0ff" strokeWidth={80} opacity={0.08} />)}
      <path d="M-400,1600 Q0,1500 540,1600 Q1000,1700 1480,1560 L1480,2300 L-400,2300 Z" fill="#e8d08a" {...P} />
      {[100, 300, 820, 980].map((x, i) => <path key={i} d={`M${x},1620 q-30,-120 0,-240 q30,-120 0,-200`} fill="none" stroke="#3fb85a" strokeWidth={26} strokeLinecap="round" transform={`rotate(${Math.sin(f / 10 + i) * 6},${x},1620)`} />)}
      {Array.from({ length: 10 }).map((_, i) => { const u = ((f * 1.5 + i * 20) % 200) / 200; return <circle key={'b' + i} cx={80 + rnd(i) * 920} cy={1700 - u * 1300} r={8 + rnd(i + 3) * 10} fill="#bfe3ff" opacity={0.6} stroke={INK} strokeWidth={2} />; })}
      {children}
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // ¿Por qué soñamos cosas tan extrañas
  const f = useCurrentFrame();
  const fase = f < 18 ? 0 : f < 40 ? 1 : 2;
  return (
    <Stage colores={SUENO} bokeh={false}>
      {fase === 0 && <Cam cx={540} cy={ip(f, [4, 18], [1080, 920])} s={ip(f, [4, 18], [1.0, 2.6])}>
        <Cama encima={<Zzz x={700} y={820} s={1.2} />} />
      </Cam>}
      {fase === 1 && <Cam cx={540} cy={ip(f, [18, 38], [1180, 1080])} s={ip(f, [18, 38], [1.0, 2.6])}><CabezaCorte x={540} y={1180} s={1.6} abre={ip(f, [20, 28], [0, 1])} brillo={1} /></Cam>}
      {fase === 2 && <Info c={['#c08aff', '#200a4a']} tarjeta={false} s={ip(f, [40, 62], [1.4, 1.05])}>
        <CerebroReal x={540} y={1120} s={1.15} izq="alerta" der="alerta" />
        <Impacto x={540} y={1100} t={(f - 40) / 14} r={480} c="#ffd23f" />
        <Preguntas x={540} y={1120} s={0.8} r={430} />
      </Info>}
    </Stage>
  );
};

const P2: React.FC = () => { // que, cuando despertamos,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1440']} bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 48], [1.0, 1.1])}>
        <Cama dy={ip(f, [0, 12], [0, -60])} cab={{ boca: 'o', cejas: 'arriba', mira: [0, -0.4] }} br={{ i: { e: [-220, 0], m: [-300, -160], mano: 'abierta' }, d: { e: [220, 0], m: [300, -160], mano: 'abierta' } }}
          encima={<Reloj x={930} y={960} r={80} hora={6 + f / 300} cara ojos="feliz" />} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // ni siquiera tienen sentido?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1440']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 58], [1000, 940])} s={ip(f, [0, 58], [1.4, 1.7])}>
        <Cama dy={-60} cab={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.6] }} br={{ i: camaI, d: { e: [200, 40], m: [80, -80], mano: 'abierta' } }} />
      </Cam>
      <Preguntas x={540} y={760} n={4} s={0.9} r={300} />
    </Stage>
  );
};

const P4: React.FC = () => { // Un día estás en tu escuela,
  const f = useCurrentFrame();
  return (
    <Stage colores={SUENO} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 48], [1.0, 1.08])}>
        <Aula pizarron={<g>{[0, 1, 2].map((k) => <circle key={k} cx={300 + k * 240} cy={780} r={60} fill="none" stroke="#fff" strokeWidth={8} opacity={0.7} />)}<path d="M260,900 Q540,980 820,900" fill="none" stroke="#fff" strokeWidth={8} opacity={0.7} /></g>}>
          <Persona r={SOFI} x={540} y={1420} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, -0.5] }} brazoI={abajoI} brazoD={{ e: [200, -60], m: [240, -260], mano: 'abierta' }} />
          <rect x={300} y={1560} width={480} height={40} rx={10} fill="#c8884a" {...P} />
        </Aula>
      </Cam>
      {/* bruma de sueño */}
      <rect width={1080} height={1920} fill="#c8a0ff" opacity={0.12 + 0.05 * Math.sin(f / 6)} />
    </Stage>
  );
};

const P5: React.FC = () => { // al siguiente estás volando
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8ac8ff', '#2a5a9a']} bokeh={false}>
      <Cam cx={540} cy={1080} s={1.0}>
        <Cielo>
          <g transform={`translate(${ip(f, [0, 50], [300, 640])},${1000 + Math.sin(f / 6) * 30}) rotate(-70)`}>
            <Persona r={SOFI} x={0} y={0} s={0.75} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={{ e: [-200, -80], m: [-240, -300], mano: 'abierta' }} brazoD={{ e: [200, -80], m: [240, -300], mano: 'abierta' }} />
          </g>
        </Cielo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y de repente aparece alguien que no veías desde hace diez años.
  const f = useCurrentFrame();
  return (
    <Stage colores={SUENO} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 120], [1.0, 1.1])}>
        <Parque>
          <Persona r={SOFI} x={300} y={1300} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 80], m: [120, -40], mano: 'abierta' }} />
          <Persona r={LEO} x={ip(f, [6, 26], [1300, 780])} y={1300} s={0.75} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-200, -40], m: [-260, -240], mano: 'abierta' }} brazoD={abajoD} />
        </Parque>
      </Cam>
      <CalendarioPared x={820} y={680} s={0.7 * pop(f, 40)} hojas={lin(f, [40, 110], [0, 6])} />
      <Cifra x={420} y={720} texto="10 años" s={0.5 * pop(f, 70)} />
      <rect width={1080} height={1920} fill="#c8a0ff" opacity={0.12} />
    </Stage>
  );
};

const P7: React.FC = () => { // ¿Qué está pasando ahí?
  const f = useCurrentFrame();
  return (
    <Stage colores={SUENO} bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 58], [1.3, 1.0])}>
        <Cama encima={<Zzz x={700} y={820} s={1.2} />} />
      </Cam>
      <BurbujaSueno x={620} y={720} s={0.9 * pop(f, 4)} desdeX={480} desdeY={900} o={pop(f, 4)}>
        <Preguntas x={0} y={0} n={3} s={0.7} r={90} />
      </BurbujaSueno>
    </Stage>
  );
};

const P8: React.FC = () => { // La respuesta está en tu cerebro.
  const f = useCurrentFrame();
  const dentro = f >= 26;
  return (
    <Info c={['#c08aff', '#200a4a']} tarjeta={false} s={dentro ? ip(f, [26, 60], [1.4, 1.05]) : ip(f, [0, 24], [1.0, 2.5])} cy={dentro ? 1100 : ip(f, [0, 24], [1180, 1060])}>
      {!dentro ? <CabezaCorte x={540} y={1180} s={1.6} abre={ip(f, [4, 12], [0, 1])} brillo={1} />
        : <g><CerebroReal x={540} y={1120} s={1.15} izq="alerta" der="alerta" /><Impacto x={540} y={1100} t={(f - 26) / 14} r={480} /></g>}
    </Info>
  );
};

const P9: React.FC = () => { // Mientras duermes, tu cerebro sigue trabajando.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1440']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 88], [1.0, 1.08])}>
        <SalaControl>
          <g transform={`translate(540,1180) scale(1.2) rotate(${Math.sin(f / 4) * 4})`}><Cerebro ojos="normal" boca="sonrisa" patas={1} /></g>
          {/* casco de obra */}
          <g transform={`translate(540,${1180 - 150 + Math.sin(f / 4) * 3})`}>
            <path d="M-120,0 Q-110,-110 0,-110 Q110,-110 120,0 Z" fill="#ffd23f" {...P} />
            <rect x={-150} y={-8} width={300} height={24} rx={10} fill="#ffd23f" {...P} />
          </g>
        </SalaControl>
      </Cam>
      <g transform="translate(860,640) scale(0.38)"><circle r={300} fill="#2a3a66" {...P} /><g transform="translate(-540,-1100)"><Persona r={SOFI} x={540} y={1180} s={0.8} cabeza={{ dormido: true, boca: 'sonrisa' }} brazoI={camaI} brazoD={camaD} /></g></g>
      <Zzz x={950} y={560} s={0.8} />
    </Stage>
  );
};

const P10: React.FC = () => { // Especialmente durante la fase REM,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a8ae8', '#0a1040']} s={ip(f, [0, 68], [1.0, 1.04])}>
      <Hipnograma x={300} y={1300} w={660} h={560} t={lin(f, [0, 40], [0.2, 1])} />
      {[0.17, 0.33, 0.47, 0.6, 0.74, 0.88].map((p, i) => <rect key={i} x={300 + p * 660 - 14} y={1300 - 560 + 112 - 30} width={40} height={60} rx={10} fill="#ff5aa0" opacity={0.35 * pop(f, 30 + i * 4)} />)}
      <Callout x={300 + 0.6 * 660} y={1300 - 560 + 112} tx={720} ty={680} t="REM" o={pop(f, 30)} s={1.4} />
    </Info>
  );
};

const P11: React.FC = () => { // una etapa del sueño en la que la actividad cerebral es muy intensa.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [0, 128], [1.05, 1.0])}>
      <MonitorReal x={540} y={880} s={1.0} pico={1} />
      <OndasEEG x={140} y={1380} w={800} amp={90} freq={16} c="#ffd23f" o={pop(f, 4)} />
      <CerebroReal x={540} y={1640} s={0.45} izq="alerta" der="alerta" />
    </Info>
  );
};

const P12: React.FC = () => { // Durante este proceso, el cerebro reactiva información
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1440']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 115], [1.0, 1.1])}>
        <SalaControl>
          <Archivero x={720} y={1160} s={1.0} abre={ip(f, [10, 40], [0, 1])} />
          <g transform="translate(300,1240) scale(0.9)"><Cerebro ojos="feliz" boca="grande" patas={1} /></g>
        </SalaControl>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // relacionada con recuerdos,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffa0c8', '#3a0a24']} tarjeta={false}>
      <Foto x={300} y={1000} s={1.2 * pop(f, 0)} r={-10} t="playa" />
      <Foto x={760} y={1060} s={1.2 * pop(f, 6)} r={8} t="pastel" />
      <Foto x={520} y={1420} s={1.2 * pop(f, 12)} r={-4} t="perro" />
    </Info>
  );
};

const P14: React.FC = () => { // experiencias
  const f = useCurrentFrame();
  return (
    <Info c={['#8ad87a', '#0a3010']} tarjeta={false}>
      {/* boleto, medalla y maleta */}
      <g transform={`translate(300,1050) scale(${1.1 * pop(f, 0)}) rotate(-12)`}><rect x={-150} y={-80} width={300} height={160} rx={16} fill="#ffd23f" {...P} /><line x1={60} y1={-80} x2={60} y2={80} stroke={INK} strokeWidth={5} strokeDasharray="12 10" /><circle cx={-50} cy={0} r={40} fill="#ff5aa0" stroke={INK} strokeWidth={5} /></g>
      <g transform={`translate(780,1000) scale(${1.1 * pop(f, 6)})`}><path d="M-50,-200 L0,-80 L50,-200" fill="none" stroke="#3f7fe0" strokeWidth={30} /><circle r={90} fill="#ffc83d" {...P} /><circle r={60} fill="none" stroke="#e0a820" strokeWidth={10} /></g>
      <g transform={`translate(540,1450) scale(${1.1 * pop(f, 12)})`}><rect x={-160} y={-110} width={320} height={220} rx={24} fill="#c8603a" {...P} /><rect x={-60} y={-150} width={120} height={50} rx={14} fill="none" stroke={INK} strokeWidth={14} /><rect x={-160} y={-20} width={320} height={30} fill="#8a3a1a" /></g>
    </Info>
  );
};

const P15: React.FC = () => { // y emociones.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd06a', '#4a2a08']} tarjeta={false}>
      <Emo x={320} y={1000} s={1.3 * pop(f, 0)} t="feliz" />
      <Emo x={760} y={1000} s={1.3 * pop(f, 4)} t="triste" />
      <Emo x={320} y={1420} s={1.3 * pop(f, 8)} t="miedo" />
      <Emo x={760} y={1420} s={1.3 * pop(f, 12)} t="amor" />
    </Info>
  );
};

const P16: React.FC = () => { // Los científicos creen que los sueños podrían estar relacionados
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5ad0c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 103], [1.0, 1.1])}>
        <Laboratorio>
          <Persona r={LUPE} x={330} y={1260} s={0.82} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.4] }} brazoI={abajoI} brazoD={{ e: [220, 20], m: [320, -120], mano: 'señala' }} />
          <MonitorReal x={760} y={1000} s={0.6} pico={0.6} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // con la forma en que procesamos nuestras emociones
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd06a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 74], [1.0, 1.05])}>
      <g transform="translate(540,1320) scale(1.2)"><Cerebro ojos="normal" boca="o" patas={1} /></g>
      {(['feliz', 'triste', 'miedo', 'amor'] as const).map((t, k) => {
        const u = ((f + k * 18) % 72) / 72;
        return <Emo key={t} x={200 + k * 230 + (540 - (200 + k * 230)) * u} y={760 + u * 420} s={0.6 * (1 - u * 0.6)} t={t} />;
      })}
    </Info>
  );
};

const P18: React.FC = () => { // y organizamos ciertos recuerdos.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1440']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 69], [1.05, 1.0])}>
        <SalaControl>
          <Archivero x={760} y={1160} s={0.95} abre={ip(f, [0, 50], [1, 0])} />
          <g transform="translate(330,1240) scale(0.9)"><Cerebro ojos="feliz" boca="sonrisa" patas={1} /></g>
          <Foto x={ip(f, [0, 40], [380, 760])} y={ip(f, [0, 40], [1000, 960])} s={0.45} r={f * 3} t="playa" />
        </SalaControl>
      </Cam>
      <Palomita x={900} y={700} s={1.2 * pop(f, 46)} />
    </Stage>
  );
};

const P19: React.FC = () => { // Pero hay algo curioso:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 46], [1.0, 1.15])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'picaro', mira: [1, -0.4] }} brazoI={abajoI} brazoD={{ e: [220, -20], m: [300, -200], mano: 'abierta' }} />
          <Lupa x={540 + 300 * 0.85 + 40} y={1260 - 200 * 0.85 - 140} s={0.9 * pop(f, 4)} r={110} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // durante el sueño REM, las regiones ... de las emociones están muy activas,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff8a6a', '#3a0a08']} tarjeta={false} s={ip(f, [0, 170], [1.15, 1.0])}>
      <CerebroLateral x={540} y={1100} s={1.35} emo={ip(f, [40, 90], [0, 1])} logica={1} />
      <Impacto x={540 + 30 * 1.35} y={1100 + 90 * 1.35} t={(f - 90) / 14} r={220} c="#ffd23f" />
      <Callout x={540 + 30 * 1.35} y={1100 + 90 * 1.35} tx={620} ty={1640} t="Amígdala" o={pop(f, 70)} s={1.15} />
      <g transform="translate(880,700)"><Emo x={0} y={0} s={0.8 * pop(f, 110)} t="miedo" /></g>
      <g transform="translate(200,700)"><Emo x={0} y={0} s={0.8 * pop(f, 125)} t="amor" /></g>
    </Info>
  );
};

const P21: React.FC = () => { // mientras que algunas áreas ... del pensamiento lógico reducen su actividad.
  const f = useCurrentFrame();
  const v = ip(f, [40, 120], [1, 0.1]);
  return (
    <Info c={['#7a8ae8', '#0a1040']} tarjeta={false} s={ip(f, [0, 150], [1.0, 1.06])}>
      <CerebroLateral x={540} y={1060} s={1.3} emo={1} logica={v} />
      <Callout x={540 - 230 * 1.3} y={1060 - 60 * 1.3} tx={260} ty={680} t="Corteza prefrontal (lógica)" o={pop(f, 20)} s={1.05} />
      <Regulador x={540} y={1620} s={0.8} v={v} />
    </Info>
  );
};

const P22: React.FC = () => { // Por eso, en tus sueños
  const f = useCurrentFrame();
  return (
    <Stage colores={SUENO} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40], [1080, 900])} s={ip(f, [0, 40], [1.0, 1.6])}>
        <Cama encima={<Zzz x={700} y={820} s={1.2} />} />
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // puedes estar hablando con un pez,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a7ac8', '#0a1a3a']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 56], [1.0, 1.08])}>
        <Mar>
          <Persona r={SOFI} x={330} y={1360} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [210, 20], m: [300, -80], mano: 'abierta' }} />
          <Pez x={790} y={1080} s={1.0} />
        </Mar>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // caminando por el techo
  const f = useCurrentFrame();
  return (
    <Stage colores={SUENO} bokeh={false}>
      <Cam cx={540} cy={1080} s={1.0} r={ip(f, [0, 20], [0, 180])}>
        <Sala>
          <Sillon x={540} y={1220} w={760} />
          <Persona r={SOFI} x={ip(f, [0, 40], [380, 700])} y={1400} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={{ e: [-200, 160], m: [-140 + Math.sin(f / 3) * 60, 360], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [140 - Math.sin(f / 3) * 60, 360], mano: 'abierta' }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // o llegando desnudo al trabajo…
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ac0e8', '#0a2440']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 59], [1.0, 1.1])}>
        <Oficina mesaY={1560}>
          <Persona r={GODIN} x={620} y={1330} s={0.72} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0], sudor: 1 }} brazoI={{ e: [-200, 40], m: [-90, -60], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={SOFI_BATA} x={ip(f, [0, 24], [-200, 250])} y={1320} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 60], m: [280, -60], mano: 'abierta' }} />
        </Oficina>
      </Cam>
      <rect width={1080} height={1920} fill="#c8a0ff" opacity={0.12} />
    </Stage>
  );
};

const P26: React.FC = () => { // y no cuestionarte absolutamente nada.
  const f = useCurrentFrame();
  return (
    <Stage colores={SUENO} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 100], [1080, 980])} s={ip(f, [0, 100], [1.0, 1.3])}>
        <Oficina mesaY={1560}>
          <Persona r={SOFI_BATA} x={540} y={1320} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [220, 0], m: [280, -160], mano: 'puño' }} />
        </Oficina>
      </Cam>
      <Palomita x={850} y={700} s={1.4 * pop(f, 20)} />
      <rect width={1080} height={1920} fill="#c8a0ff" opacity={0.12} />
    </Stage>
  );
};

const P27: React.FC = () => { // Todavía no sabemos con certeza por qué soñamos.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8a070', '#3a2008']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 92], [1.0, 1.06])}>
        <Aula pizarron={<g><text x={540} y={880} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={300} fill="#fff" opacity={0.85}>?</text></g>}>
          <Persona r={LUPE} x={540} y={1400} s={0.8} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-220, 40], m: [-300, -60], mano: 'abierta' }} brazoD={{ e: [220, 40], m: [300, -60], mano: 'abierta' }} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // Pero parece que, cuando duermes, tu cerebro sigue trabajando…
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1440']} bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 118], [1.0, 1.05])}>
        <Cama encima={<g>
          <Zzz x={720} y={820} s={1.1} />
          <BurbujaSueno x={640} y={720} s={0.9} desdeX={480} desdeY={900}>
            <g transform={`scale(0.42) rotate(${Math.sin(f / 4) * 5})`}><Cerebro ojos="normal" boca="sonrisa" patas={1} /></g>
          </BurbujaSueno>
        </g>} />
      </Cam>
    </Stage>
  );
};

const P29: React.FC = () => { // ¡solo que el departamento de lógica se fue de vacaciones!
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd06a', '#4a2a08']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 150], [1.0, 1.1])}>
        <Playa>
          <Logica x={520} y={1300} s={1.3 * pop(f, 4)} />
        </Playa>
      </Cam>
      <Callout x={420} y={1180} tx={460} ty={760} t="Lógica" o={pop(f, 30)} s={1.3} />
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [63, P2, 'destello'], [112, P3, 'zoom'], [171, P4, 'barrido'], [219, P5, 'empuje'], [269, P6, 'barrido'],
  [389, P7, 'fundido'], [447, P8, 'zoom'], [519, P9, 'iris'], [608, P10, 'barrido'], [677, P11, 'destello'], [807, P12, 'barrido'],
  [922, P13, 'zoom'], [950, P14, 'barrido'], [975, P15, 'destello'], [1016, P16, 'barrido'], [1119, P17, 'zoom'], [1193, P18, 'barrido'],
  [1262, P19, 'iris'], [1308, P20, 'zoom'], [1478, P21, 'fundido'], [1628, P22, 'barrido'], [1668, P23, 'iris'], [1724, P24, 'destello'],
  [1764, P25, 'barrido'], [1823, P26, 'zoom'], [1928, P27, 'barrido'], [2021, P28, 'fundido'], [2140, P29, 'destello'],
];
const CLAVES = ['extrañas', 'volando', 'diez', 'cerebro.', 'REM,', 'recuerdos,', 'emociones', 'curioso:', 'activas,', 'lógico', 'pez,', 'techo', 'certeza', 'vacaciones!'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
