/**
 * ¿Por qué duermes mal la primera noche fuera de casa? (2026-12-15, guion del usuario) — 55,9 s + remate
 * «Efecto de la primera noche»: un hemisferio (el izquierdo en el estudio de Brown, Current Biology 2016) duerme menos profundo y
 * reacciona más rápido a sonidos raros; delfines y aves duermen con medio cerebro; la segunda noche se relaja.
 * Receta «ilustrativa» + estilo aprobado en cafeína v2: láminas científicas cartoon con colores vivos y zooms extremos
 * (cabeza → cerebro visto desde arriba con un hemisferio de guardia y otro dormido; trazos EEG izquierdo vs. derecho; cerebro de delfín).
 * v3: se añadió la pregunta inicial del guion (antes se tomó por título y no se narró); todo se recorrió 6,5 s.
 * v2 (pedido: «más esfuerzo, explicativo, científico, superrealista pero cartoon»): piezas de lib/Neuro.tsx — cerebro con volumen,
 * surcos con relieve, brillos y chispas; corte del cráneo; ruta oído derecho → hemisferio izquierdo; monitor EEG realista; delfín con cerebro visible.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Vale (con la Dra. Lupe).
 * Fuentes: Tamaki et al. 2016 (PubMed/PMC), Brown University, ScienceDaily, Scientific American.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, CamaPareja } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Ejes, Etiq } from '../../lib/Ciencia';
import { CerebroReal, CabezaCorte, CabezaFrente, DelfinCerebro, MonitorReal } from '../../lib/Neuro';
import tiempos from './tiempos.json';

export const TOTAL = 1927;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE: Rasgos = { ...REPARTO.deportista, ropa: 'playera', color: '#8ab0f0', colorS: '#6a90d0', manga: 'larga', extras: [] };
const LUPE = REPARTO.doctora;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const camaI: Br = { e: [-230, 220], m: [-150, 300] };
const camaD: Br = { e: [230, 220], m: [150, 300] };
type Cab = React.ComponentProps<typeof Persona>['cabeza'];

// ======================= escenarios =======================
/** Cuarto de hotel: cama individual con Vale, cuadro, maleta, aire acondicionado, letrero de puerta */
const Hotel: React.FC<{ cab: Cab; brazos?: { i?: Br; d?: Br }; hora?: number; inclina?: number; encima?: React.ReactNode }> = ({ cab, brazos, hora = 2, inclina = 0, encima }) => {
  const f = useCurrentFrame();
  return (
    <CamaPareja hora={hora} tono={0.55} cobija="#e8e2d0"
      personas={<Persona r={VALE} x={540} y={1100} s={0.82} inclina={inclina} cabeza={cab} brazoI={brazos?.i ?? camaI} brazoD={brazos?.d ?? camaD} />}
      encima={<g>
        {/* cuadro abstracto de hotel */}
        <rect x={420} y={590} width={240} height={150} fill="#d8b070" {...P} /><rect x={440} y={608} width={200} height={114} fill="#f0e6d0" />
        <circle cx={500} cy={665} r={30} fill="#e8803a" /><rect x={560} y={630} width={60} height={72} fill="#3a8ab0" />
        {/* aire acondicionado */}
        <rect x={720} y={680} width={300} height={100} rx={18} fill="#f4f6f8" {...P} />
        {[0, 1, 2].map((k) => <line key={k} x1={740} x2={1000} y1={740 + k * 12} y2={740 + k * 12} stroke="#a8b0c0" strokeWidth={4} />)}
        <circle cx={990} cy={705} r={7} fill={f % 30 < 15 ? '#3fd06a' : '#1a8a3a'} />
        {/* maleta */}
        <g transform="translate(150,1650)"><rect x={-70} y={-150} width={140} height={190} rx={20} fill="#3a6ad8" {...P} /><path d="M-30,-150 L-30,-200 L30,-200 L30,-150" fill="none" stroke={INK} strokeWidth={10} /><line x1={-70} x2={70} y1={-80} y2={-80} stroke={INK} strokeWidth={5} /><circle cx={-45} cy={48} r={12} fill={INK} /><circle cx={45} cy={48} r={12} fill={INK} /></g>
        {encima}
      </g>} />
  );
};

/** Cerebro visto desde arriba: dos hemisferios. Cada uno: 'alerta' (amarillo, ojo abierto), 'dormido' (azul, gorrito), 'guardia' (gorra y linterna) */
type Hemi = 'alerta' | 'dormido' | 'guardia' | 'normal' | 'relajado';
const CerebroArriba: React.FC<{ x: number; y: number; s?: number; izq: Hemi; der: Hemi; glow?: boolean }> = ({ x, y, s = 1, izq, der, glow = true }) => {
  const f = useCurrentFrame();
  const mitad = (lado: -1 | 1, m: Hemi) => {
    const despierto = m === 'alerta' || m === 'guardia';
    const c = despierto ? '#ffc84a' : m === 'dormido' ? '#7a9ae8' : '#f59ac0';
    const cs = despierto ? '#d89a2a' : m === 'dormido' ? '#5a72c0' : '#c2557f';
    return (
      <g transform={`scale(${lado},1)`}>
        {glow && despierto && <ellipse cx={150} cy={0} rx={230 + Math.sin(f / 4) * 10} ry={330} fill="#ffd23f" opacity={0.22} />}
        <path d="M14,-300 Q200,-310 270,-160 Q320,-20 280,140 Q240,290 120,320 Q40,330 14,300 Z" fill={c} {...P} strokeWidth={8} />
        {[[-220, 40], [-120, 80], [-10, 60], [90, 70], [190, 40]].map(([yy, w], i) => <path key={i} d={`M40,${yy} q${w},-40 ${w * 2},10 q30,20 50,0`} fill="none" stroke={cs} strokeWidth={9} strokeLinecap="round" />)}
        <path d="M60,-260 q60,-20 110,10" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.45} />
        {/* cara */}
        <g transform={`translate(150,40) scale(${lado},1)`}>
          {despierto ? (
            <g><ellipse cx={0} cy={0} rx={52} ry={58} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={Math.sin(f / 10) * 18} cy={4} r={24} fill={INK} /><circle cx={Math.sin(f / 10) * 18 + 8} cy={-6} r={8} fill="#fff" />
              <path d="M-50,-72 L40,-60" stroke={INK} strokeWidth={10} strokeLinecap="round" /></g>
          ) : m === 'relajado' ? (
            <path d="M-40,0 q40,-30 80,0" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
          ) : m === 'dormido' ? (
            <path d="M-40,0 q40,30 80,0" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
          ) : (<g><circle cx={0} cy={0} r={22} fill={INK} /></g>)}
        </g>
        {m === 'dormido' && <g transform="translate(150,-240) rotate(10)"><path d="M-110,40 Q-40,-80 70,-40 Q120,-10 130,60 L110,66 Q100,10 60,-4 Q-20,-30 -100,56 Z" fill="#3a4a9a" {...P} strokeWidth={6} /><circle cx={124} cy={74} r={18} fill="#fff" stroke={INK} strokeWidth={5} /></g>}
        {m === 'guardia' && <g transform="translate(150,-230)"><path d="M-110,30 Q-110,-60 0,-70 Q110,-60 110,30 Z" fill="#2a3a7a" {...P} strokeWidth={6} /><rect x={-130} y={20} width={260} height={34} rx={12} fill={INK} /><circle cx={0} cy={-20} r={18} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>}
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {mitad(-1, izq)}{mitad(1, der)}
      <line x1={0} y1={-300} x2={0} y2={310} stroke={INK} strokeWidth={10} />
      {izq === 'guardia' && <g transform={`translate(-330,140) rotate(${-20 + Math.sin(f / 6) * 15})`}><rect x={-30} y={-20} width={90} height={44} rx={10} fill="#5a5a6a" {...P} strokeWidth={5} /><path d={`M60,-30 L460,-180 L460,180 L60,30 Z`} fill="#fff6a0" opacity={0.35} /></g>}
    </g>
  );
};

/** Ondas de sonido */
const Sonido: React.FC<{ x: number; y: number; dir?: number; c?: string; raro?: boolean }> = ({ x, y, dir = 1, c = '#fff', raro = false }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const p = ((f / 14 + k / 3) % 1);
        return <path key={k} d={raro ? `M${x + dir * (40 + p * 200)},${y - 80} l${dir * 30},40 l${-dir * 30},40 l${dir * 30},40` : `M${x + dir * (40 + p * 200)},${y - 80} q${dir * 50},80 0,160`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" opacity={1 - p} />;
      })}
    </g>
  );
};

/** Delfín caricatura (un ojo abierto, otro cerrado) */
const Delfin: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 10) * 14}) scale(${s}) rotate(${r})`}>
      <path d="M-260,40 Q-200,-120 40,-120 Q220,-120 300,0 Q240,90 60,100 Q-120,110 -260,40 Z" fill="#6aa8e0" {...P} />
      <path d="M-240,50 Q-60,110 200,60 Q120,100 0,104 Q-160,100 -240,50 Z" fill="#d8ecff" />
      <path d="M260,-10 L360,-40 L340,20 Z" fill="#6aa8e0" {...P} strokeWidth={6} />
      <path d="M-40,-118 L20,-200 L60,-118 Z" fill="#5a90c8" {...P} strokeWidth={6} />
      <path d="M-250,40 L-360,-30 L-330,40 L-370,100 Z" fill="#5a90c8" {...P} strokeWidth={6} />
      <path d="M0,40 L-40,120 L50,70 Z" fill="#5a90c8" {...P} strokeWidth={5} />
      <circle cx={180} cy={-40} r={22} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={186} cy={-38} r={10} fill={INK} />
      <path d="M270,20 q-30,16 -60,6" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M-120,-70 q60,-40 140,-36" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

/** Pato dormido en una rama con un ojo abierto */
const Ave: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-300,120 Q0,90 300,130" stroke="#6a4a2a" strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d="M-300,120 Q0,90 300,130" stroke={INK} strokeWidth={6} fill="none" opacity={0} />
      <ellipse cx={0} cy={0} rx={150} ry={110} fill="#f0e0b0" {...P} />
      <path d="M-40,-20 Q60,-60 140,20 Q60,60 -40,40 Z" fill="#d8c090" {...P} strokeWidth={5} />
      <circle cx={-110} cy={-100} r={80} fill="#3a8a5a" {...P} />
      <path d="M-190,-90 L-260,-70 L-190,-60 Z" fill="#ffb03a" {...P} strokeWidth={5} />
      <circle cx={-140} cy={-120} r={18} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-146 + Math.sin(f / 8) * 4} cy={-118} r={8} fill={INK} />
      <path d="M-100,-120 q16,10 30,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {[-40, 40].map((dx) => <path key={dx} d={`M${dx},100 L${dx},140 M${dx - 16},140 L${dx + 16},140`} stroke="#ffb03a" strokeWidth={8} strokeLinecap="round" />)}
    </g>
  );
};

/** Voluntario dormido con gorro de electrodos (EEG) en cama de laboratorio */
const Voluntario: React.FC<{ x: number; y: number; s?: number; despierta?: boolean }> = ({ x, y, s = 1, despierta = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={40} width={660} height={90} rx={20} fill="#c8d4e4" {...P} />
    <rect x={-330} y={130} width={30} height={120} fill="#8a8aa0" {...P} strokeWidth={5} /><rect x={300} y={130} width={30} height={120} fill="#8a8aa0" {...P} strokeWidth={5} />
    <rect x={-260} y={-10} width={160} height={60} rx={24} fill="#fff" {...P} strokeWidth={5} />
    <rect x={-120} y={-20} width={420} height={80} rx={36} fill="#8ab0f0" {...P} />
    <circle cx={-180} cy={-50} r={76} fill="#e8b088" {...P} />
    <path d="M-250,-80 Q-180,-150 -110,-80" fill="#3a3a4a" {...P} strokeWidth={5} />
    {[-230, -200, -170, -140, -120].map((ex, i) => <g key={i}><circle cx={ex} cy={-100 - (i % 2) * 14} r={9} fill="#ffd23f" stroke={INK} strokeWidth={3} /><path d={`M${ex},${-100 - (i % 2) * 14} Q${ex + 100},-200 ${320},-260`} fill="none" stroke={['#ff5a7a', '#3fb8e8', '#7ed957', '#ffb03a', '#c89aff'][i]} strokeWidth={4} /></g>)}
    {despierta ? <g><circle cx={-200} cy={-50} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-160} cy={-50} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-200} cy={-48} r={5} fill={INK} /><circle cx={-160} cy={-48} r={5} fill={INK} /><ellipse cx={-180} cy={-14} rx={8} ry={10} fill={INK} /></g>
      : <path d="M-212,-48 q12,8 24,0 M-172,-48 q12,8 24,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
  </g>
);

/** Monitor de laboratorio con dos trazos: izquierdo y derecho; pico = respuesta al sonido raro */
const MonitorEEG: React.FC<{ x: number; y: number; s?: number; pico?: number }> = ({ x, y, s = 1, pico = 0 }) => {
  const f = useCurrentFrame();
  const traza = (yy: number, k: number, c: string) => {
    const d = 'M' + Array.from({ length: 120 }).map((_, i) => {
      const u = i / 119, px = -330 + u * 660;
      const base = Math.sin(u * 14 - f / 4 + k) * 14;
      const sp = Math.exp(-((u - 0.62) ** 2) / 0.002) * pico * (k === 0 ? 110 : 35);
      return `${px.toFixed(1)},${(yy + base - sp).toFixed(1)}`;
    }).join(' L');
    return <g><path d={d} fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-370} y={-260} width={740} height={520} rx={30} fill="#2a2a38" {...P} />
      <rect x={-345} y={-235} width={690} height={470} rx={14} fill="#0e1a2a" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-345 + i * 98} x2={-345 + i * 98} y1={-235} y2={235} stroke="#1e3a4a" strokeWidth={3} />)}
      {traza(-90, 0, '#ffd23f')}{traza(120, 1, '#7ab0ff')}
      <Etiq x={-320} y={-160} t="Izquierdo" s={0.9} c="#ffd23f" a="start" />
      <Etiq x={-320} y={50} t="Derecho" s={0.9} c="#7ab0ff" a="start" />
    </g>
  );
};

/** Bocina que emite tonos raros */
const Bocina: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={-140} width={180} height={280} rx={24} fill="#3a3a4a" {...P} />
    <circle cx={0} cy={-60} r={40} fill="#5a5a6a" stroke={INK} strokeWidth={5} /><circle cx={0} cy={60} r={56} fill="#5a5a6a" stroke={INK} strokeWidth={5} /><circle cx={0} cy={60} r={20} fill={INK} />
  </g>
);

// ======================= planos =======================

const P1: React.FC = () => { // No es necesariamente el colchón
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 51], [1150, 1100])} s={ip(f, [0, 51], [1.05, 1.15])}>
        <Hotel cab={{ boca: 'plana', cejas: 'cansado', mira: [0, -1], ojeras: 0.6 }} />
      </Cam>
      <Tache x={300} y={1430} s={1.1 * pop(f, 20)} />
    </Stage>
  );
};

const P2: React.FC = () => { // ni la almohada…
  const f = useCurrentFrame();
  return (
    <Info c={['#8ab0f0', '#1a2a5a']} tarjeta={false} s={ip(f, [0, 35], [1.1, 1.0])}>
      <g transform="translate(540,1120)">
        <path d="M-300,-120 Q0,-170 300,-120 Q340,0 300,120 Q0,170 -300,120 Q-340,0 -300,-120 Z" fill="#fffaf0" {...P} />
        <path d="M-260,-80 Q0,-110 260,-80" fill="none" stroke="#d8d0c0" strokeWidth={8} />
        <path d="M-120,40 q40,-30 80,0 M40,40 q40,-30 80,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M-30,90 q30,20 60,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </g>
      <Tache x={800} y={800} s={1.2 * pop(f, 8)} />
    </Info>
  );
};

const P3: React.FC = () => { // ¡es tu cerebro, (ZOOM EXTREMO cabeza → corte del cráneo → cerebro)
  const f = useCurrentFrame();
  if (f < 11) return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 11], [1000, 890])} s={ip(f, [0, 11], [1.4, 4.5])}><Hotel cab={{ boca: 'o', cejas: 'arriba', mira: [0, -1] }} /></Cam>
    </Stage>
  );
  if (f < 22) return (
    <Info c={['#2a3a8a', '#0a0e2a']} tarjeta={false} s={ip(f, [11, 22], [1.0, 1.9])} cx={ip(f, [11, 22], [540, 552])} cy={ip(f, [11, 22], [1100, 1040])}>
      <CabezaCorte x={540} y={1180} s={1.6} abre={ip(f, [11, 16], [0, 1])} brillo={1} />
    </Info>
  );
  return (
    <Info c={['#ff9ac0', '#4a1030']} tarjeta={false} s={ip(f, [22, 37], [1.35, 1.0])}>
      <CerebroReal x={540} y={1120} s={1.15} izq="alerta" der="alerta" />
      <Impacto x={540} y={1120} t={(f - 22) / 12} r={460} c="#fff" />
    </Info>
  );
};

const P4: React.FC = () => { // que parece que no confía ni en ese lugar!
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 81], [400, 680])} cy={1000} s={1.25}>
        <Hotel cab={{ boca: 'plana', cejas: 'enojo', mira: [Math.sin(f / 8), -0.3] }} />
      </Cam>
      <g transform={`translate(800,700) scale(${0.45 * pop(f, 4)})`}><circle r={330} fill="#2a3a66" {...P} /><CerebroReal x={0} y={20} s={0.85} izq="alerta" der="alerta" /></g>
    </Stage>
  );
};

const P5: React.FC = () => { // Esto se conoce como el efecto de la primera noche.
  const f = useCurrentFrame();
  return (
    <Info c={['#3a4a9a', '#0a0e2a']} tarjeta={false} s={ip(f, [0, 96], [1.0, 1.08])}>
      <circle cx={760} cy={720} r={110} fill="#fff6c0" {...P} /><circle cx={800} cy={690} r={100} fill="#3a4a9a" />
      {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={500 + rnd(i + 3) * 500} r={4 + rnd(i + 1) * 4} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 8 + i)} />)}
      <CalendarioPared x={540} y={1250} s={1.2 * pop(f, 0)} hojas={0} />
      <Cifra x={540} y={1260} texto="1ª" s={1.2 * pop(f, 30)} />
    </Info>
  );
};

const P6: React.FC = () => { // Cuando duermes en un lugar desconocido,
  const f = useCurrentFrame();
  const x = lin(f, [0, 68], [1100, 600]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <rect x={0} y={0} width={1080} height={1920} fill="#1b2a55" />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={440 + rnd(i + 2) * 300} r={4} fill="#fff" opacity={0.6} />)}
      {/* edificio de hotel */}
      <rect x={140} y={620} width={560} height={900} fill="#6a4a8a" {...P} />
      {Array.from({ length: 15 }).map((_, i) => <rect key={i} x={190 + (i % 3) * 170} y={680 + Math.floor(i / 3) * 150} width={120} height={100} rx={8} fill={(i * 7) % 5 === 0 ? '#ffcf4a' : '#2a2a48'} {...P} strokeWidth={5} />)}
      <rect x={340} y={1380} width={160} height={140} fill="#ffcf4a" {...P} />
      <g transform="translate(420,600)"><rect x={-160} y={-70} width={320} height={110} rx={20} fill="#ff5aa8" {...P} /><g transform="translate(-60,-10)"><rect x={-50} y={0} width={140} height={36} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-50} y={-24} width={40} height={26} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /></g><Zzz x={90} y={-10} s={0.6} /></g>
      <rect x={0} y={1520} width={1080} height={400} fill="#4a4a5a" {...P} />
      <Persona r={REPARTO.deportista} x={x} y={1330} s={0.55} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-1, -0.4] }} brazoI={abajoI} brazoD={{ e: [230, 200], m: [260, 380], mano: 'puño' }} />
      <g transform={`translate(${x + 190},1560)`}><rect x={-60} y={-130} width={120} height={160} rx={18} fill="#3a6ad8" {...P} /><circle cx={-35} cy={40} r={12} fill={INK} /><circle cx={35} cy={40} r={12} fill={INK} /></g>
    </Stage>
  );
};

const P7: React.FC = () => { // tu cerebro puede mantener una parte más alerta de lo normal, (ZOOM + lámina de ondas)
  const f = useCurrentFrame();
  if (f < 18) return (
    <Info c={['#2a3a8a', '#0a0e2a']} tarjeta={false} s={ip(f, [0, 18], [1.0, 2.0])} cx={ip(f, [0, 18], [540, 552])} cy={ip(f, [0, 18], [1100, 1040])}>
      <CabezaCorte x={540} y={1180} s={1.6} brillo={1} />
    </Info>
  );
  const onda = (x0: number, w: number, y0: number, amp: number, fr: number, c: string) => {
    const d = 'M' + Array.from({ length: 80 }).map((_, i) => { const u = i / 79; return `${(x0 + u * w).toFixed(1)},${(y0 + Math.sin(u * fr * Math.PI * 2 - f / 5) * amp).toFixed(1)}`; }).join(' L');
    return <g><path d={d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={d} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" /></g>;
  };
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false} s={ip(f, [18, 105], [1.2, 1.0])}>
      <CerebroReal x={540} y={1020} s={0.95} izq={f > 34 ? 'alerta' : 'dormido'} der="dormido" />
      <Impacto x={540} y={1020} t={(f - 18) / 12} r={460} c="#fff" />
      <rect x={70} y={1400} width={440} height={190} rx={24} fill="#0e1a3a" {...P} strokeWidth={6} />
      <rect x={570} y={1400} width={440} height={190} rx={24} fill="#0e1a3a" {...P} strokeWidth={6} />
      {onda(95, 390, 1495, 22, 7, '#ffd23f')}
      {onda(595, 390, 1495, 62, 2, '#7ab0ff')}
      <Etiq x={290} y={1660} t="Sueño ligero" s={1.15} c="#ffd23f" o={pop(f, 36)} />
      <Etiq x={790} y={1660} t="Sueño profundo" s={1.15} c="#9ab8ff" o={pop(f, 46)} />
    </Info>
  );
};

const P8: React.FC = () => { // vigilando sonidos (ruta: oído derecho → hemisferio izquierdo)
  const f = useCurrentFrame();
  return (
    <Info c={['#1a4a7a', '#04122a']} tarjeta={false}>
      <CabezaFrente x={560} y={1130} s={1.05} t={ip(f, [2, 30], [0, 1])} />
      <Sonido x={-80} y={1172} dir={1} c="#ffd23f" />
      <Callout x={245} y={1172} tx={260} ty={1640} t="Oído derecho" o={pop(f, 4)} s={1.15} />
      <Callout x={720} y={930} tx={690} ty={640} t="Lado izquierdo" o={pop(f, 18)} s={1.15} />
    </Info>
  );
};

const P9: React.FC = () => { // y movimientos
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.15}>
        <Hotel cab={{ boca: 'o', cejas: 'arriba', mira: [Math.sin(f / 4) > 0 ? -1 : 1, -0.4] }} />
      </Cam>
      {/* sombra que cruza la cortina */}
      <path d={`M${ip(f, [0, 26], [120, 300])},560 q30,-60 60,0 l20,160 l-100,0 Z`} fill="#000" opacity={0.45} />
    </Stage>
  );
};

const P10: React.FC = () => { // por si aparece algún peligro.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage colores={['#a8202a', '#2a0408']} bokeh={false}>
      <Cam cx={540 + sx} cy={1100 + sy} s={1.0}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#4a2a3a" />
        <rect x={290} y={560} width={500} height={1000} fill="#6a3a2a" {...P} />
        <rect x={330} y={600} width={420} height={920} fill="#8a4a32" {...P} />
        <g transform={`translate(700,1080) rotate(${ip(f, [0, 30], [0, 40])})`}><rect x={-10} y={-10} width={80} height={24} rx={10} fill="#ffd23f" {...P} strokeWidth={5} /></g>
        <circle cx={700} cy={1080} r={22} fill="#ffd23f" {...P} strokeWidth={5} />
        <rect x={-400} y={1560} width={1880} height={400} fill="#3a2a30" {...P} />
      </Cam>
      <g transform={`translate(540,760) scale(${pop(f, 10)})`}><path d="M0,-120 L120,90 L-120,90 Z" fill="#ffd23f" {...P} /><rect x={-12} y={-50} width={24} height={80} rx={10} fill={INK} /><circle cx={0} cy={60} r={14} fill={INK} /></g>
    </Stage>
  );
};

const P11: React.FC = () => { // Y esto no es una simple teoría:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 70], [1.0, 1.08])}>
        <Laboratorio>
          <Persona r={LUPE} x={540} y={1230} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [170, -250], mano: 'señala' }} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // científicos descubrieron que,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1150} s={1.0}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#2a3a5a" />
        <rect x={-400} y={1500} width={1880} height={700} fill="#3a4a6a" {...P} />
        <Voluntario x={420} y={1380} s={1.0} />
        <MonitorReal x={600} y={820} s={0.72} pico={0} marca={false} />
        <Persona r={LUPE} x={900} y={1250} s={0.6} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, -0.6] }} brazoI={{ e: [-220, 100], m: [-120, 160], mano: 'abierta' }} brazoD={abajoD} />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // durante la primera noche,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a4a9a', '#0a0e2a']} tarjeta={false}>
      <circle cx={540} cy={1000} r={240} fill="#fff6c0" {...P} /><circle cx={620} cy={940} r={220} fill="#3a4a9a" />
      <Cifra x={560} y={1500} texto="1ª" s={1.3 * pop(f, 4)} />
    </Info>
  );
};

const P14: React.FC = () => { // una parte del cerebro reacciona más rápido (EEG + despertares izq vs der)
  const f = useCurrentFrame();
  const b = ip(f, [24, 50], [0, 1]);
  return (
    <Info c={['#1a5a6a', '#041a20']} tarjeta={false}>
      <MonitorReal x={540} y={860} s={0.95} pico={ip(f, [8, 22], [0, 1])} />
      <Callout x={540 + (0.62 * 660 - 330) * 0.95} y={860 - 90 * 0.95 - 110} tx={560} ty={560} t="¡Más rápido!" o={pop(f, 22)} s={1.25} />
      <rect x={180} y={1260} width={720} height={420} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={300} y={1600} w={500} h={260} yl="Despertares" />
      <rect x={380} y={1600 - 240 * b} width={130} height={240 * b} rx={12} fill="#ffd23f" {...P} />
      <rect x={600} y={1600 - 90 * b} width={130} height={90 * b} rx={12} fill="#7ab0ff" {...P} />
      <Etiq x={445} y={1645} t="Izq." s={0.95} />
      <Etiq x={665} y={1645} t="Der." s={0.95} />
    </Info>
  );
};

const P15: React.FC = () => { // ante sonidos extraños.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1150} s={1.0}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#2a3a5a" />
        <rect x={-400} y={1500} width={1880} height={700} fill="#3a4a6a" {...P} />
        <Voluntario x={540} y={1380} s={1.0} despierta={f > 12} />
        <Bocina x={900} y={900} s={0.8} />
      </Cam>
      <Sonido x={820} y={900} dir={-1} c="#ff5aa8" raro />
    </Stage>
  );
};

const P16: React.FC = () => { // Es como si una mitad estuviera durmiendo
  const f = useCurrentFrame();
  return (
    <Info c={['#3a5ad8', '#0a1040']} tarjeta={false} s={ip(f, [0, 65], [1.15, 1.0])}>
      <CerebroReal x={540} y={1150} s={1.2} izq="normal" der="dormido" />
      <Zzz x={820} y={720} />
    </Info>
  );
};

const P17: React.FC = () => { // y la otra trabajando de guardia,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a2a8a', '#0a0828']} tarjeta={false} s={ip(f, [0, 62], [1.0, 1.08])}>
      <CerebroReal x={600} y={1150} s={1.1} izq="guardia" der="dormido" />
    </Info>
  );
};

const P18: React.FC = () => { // ¡sin cobrar horas extra!
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a4a', '#4a1a08']} tarjeta={false}>
      <CerebroReal x={420} y={1250} s={0.8} izq="guardia" der="dormido" />
      <Reloj x={800} y={760} r={130} hora={3} cara ojos="sueño" />
      <Cifra x={800} y={1080} texto="$0" s={1.0 * pop(f, 8)} />
    </Info>
  );
};

const P19: React.FC = () => { // De hecho, algunos animales,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a6aa8', '#041a3a']} bokeh={false}>
      <rect x={0} y={0} width={1080} height={1920} fill="#123a6a" />
      <circle cx={820} cy={640} r={100} fill="#fff6c0" {...P} />
      <rect x={0} y={1000} width={1080} height={920} fill="#0e5a8a" {...P} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${i * 160 - 40},${1000 + Math.sin(f / 8 + i) * 8} q40,-20 80,0`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />)}
      <Delfin x={540} y={1300} s={0.9 * pop(f, 6)} />
      <Ave x={240} y={820} s={0.5 * pop(f, 18)} />
    </Stage>
  );
};

const P20: React.FC = () => { // como los delfines
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a6aa8', '#041a3a']} bokeh={false}>
      <Cam cx={600} cy={1150} s={ip(f, [0, 21], [1.0, 1.25])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#0e5a8a" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-200 + i * 300},${-300} L${-100 + i * 300},2200`} stroke="#bfe8ff" strokeWidth={60} opacity={0.08} />)}
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={1920 - ((f * 3 + i * 140) % 1500)} r={8 + rnd(i) * 8} fill="#fff" opacity={0.3} />)}
        <DelfinCerebro x={540} y={1150} s={1.15} turno={0} />
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // y ciertas aves,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <rect x={0} y={0} width={1080} height={1920} fill="#1b2a55" />
      <circle cx={260} cy={640} r={90} fill="#fff6c0" {...P} />
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={460 + rnd(i + 3) * 500} r={4} fill="#fff" opacity={0.6} />)}
      <Ave x={540} y={1150} s={1.3 * pop(f, 0)} />
    </Stage>
  );
};

const P22: React.FC = () => { // pueden dormir con una mitad del cerebro despierta. (lámina: hemisferios que se turnan)
  const f = useCurrentFrame();
  const turno = Math.floor(f / 30) % 2;
  return (
    <Info c={['#1a6a8a', '#041a2a']} tarjeta={false} s={ip(f, [0, 91], [1.0, 1.06])}>
      <DelfinCerebro x={500} y={1080} s={1.45} turno={turno} />
      <Callout x={660} y={1020} tx={760} ty={660} t={turno ? 'Duerme' : 'Despierta'} o={pop(f, 4)} s={1.3} />
      <Callout x={804} y={1051} tx={780} ty={1560} t={turno ? 'Ojo cerrado' : 'Ojo abierto'} o={pop(f, 12)} s={1.2} />
      <Reloj x={220} y={1560} r={90} hora={ip(f, [0, 91], [1, 5])} />
    </Info>
  );
};

const P23: React.FC = () => { // Pero normalmente, la segunda noche
  const f = useCurrentFrame();
  return (
    <Info c={['#4a8ad8', '#0a1a40']} tarjeta={false}>
      <circle cx={760} cy={720} r={110} fill="#fff6c0" {...P} /><circle cx={800} cy={690} r={100} fill="#4a8ad8" />
      <CalendarioPared x={540} y={1250} s={1.2} hojas={1} />
      <Cifra x={540} y={1260} texto="2ª" s={1.2 * pop(f, 6)} />
    </Info>
  );
};

const P24: React.FC = () => { // tu cerebro ya reconoce el lugar
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={1.1}>
        <Hotel cab={{ boca: 'sonrisa', cejas: 'normal', parpado: 0.5 }} />
      </Cam>
      <g transform={`translate(800,700) scale(${0.45 * pop(f, 2)})`}><circle r={330} fill="#2a3a66" {...P} /><CerebroReal x={0} y={20} s={0.85} izq="relajado" der="relajado" /></g>
      <Palomita x={300} y={700} s={1.2 * pop(f, 20)} />
    </Stage>
  );
};

const P25: React.FC = () => { // y se relaja.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 36], [1.1, 1.3])}>
        <Hotel cab={{ dormido: true, boca: 'sonrisa' }} />
      </Cam>
      <Zzz x={700} y={700} />
    </Stage>
  );
};

const P26: React.FC = () => { // Así que la próxima vez que duermas mal en un hotel,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 81], [1.15, 1.35])}>
        <Hotel cab={{ boca: 'ondulada', cejas: 'cansado', parpado: 0.5, ojeras: 1 }} />
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // recuerda:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1160} s={1.08}>
        <Consultorio piso={1620}>
          <Persona r={LUPE} x={540} y={1280} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} brazoI={abajoI} brazoD={{ e: [220, -40], m: [170, -250], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // no fue la cama…
  const f = useCurrentFrame();
  return (
    <Info c={['#e8c08a', '#4a2a10']} tarjeta={false}>
      <g transform="translate(540,1200)">
        <rect x={-380} y={-260} width={760} height={120} rx={30} fill="#8a5a3a" {...P} />
        <rect x={-400} y={-150} width={800} height={240} rx={30} fill="#e8e2d0" {...P} />
        <rect x={-320} y={-210} width={200} height={90} rx={30} fill="#fff" {...P} />
        <rect x={-380} y={90} width={30} height={90} fill="#6a4a2a" {...P} strokeWidth={5} /><rect x={350} y={90} width={30} height={90} fill="#6a4a2a" {...P} strokeWidth={5} />
        <circle cx={-60} cy={-30} r={14} fill={INK} /><circle cx={60} cy={-30} r={14} fill={INK} /><path d="M-40,20 q40,30 80,0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </g>
      <Palomita x={540} y={760} s={1.3 * pop(f, 10)} />
    </Info>
  );
};

const P29: React.FC = () => { // ¡tu cerebro se pasó la noche cuidándote
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={1.1}>
        <Hotel cab={{ dormido: true, boca: 'plana' }} encima={<g transform={`translate(780,${830 + Math.sin(f / 8) * 14}) scale(0.42)`}><CerebroReal x={0} y={0} izq="guardia" der="dormido" /></g>} />
      </Cam>
    </Stage>
  );
};

const P30: React.FC = () => { // en lugar de dejarte dormir!
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb050', '#4a1a2a']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 104], [1000, 960])} s={ip(f, [0, 104], [1.3, 1.5])}>
        <Hotel hora={7} cab={{ boca: 'abierta', cejas: 'cansado', parpado: 0.4, ojeras: 1, mira: [0, 0] }} brazos={{ i: { e: [-230, 40], m: [-300, -60], mano: 'puño' } }} />
      </Cam>
      <g transform={`translate(820,640) scale(${0.36 * pop(f, 10)})`}><CerebroReal x={0} y={0} izq="guardia" der="relajado" /></g>
    </Stage>
  );
};

const Q1: React.FC = () => { // ¿Por qué cuando duermes en otro lugar
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60], [1250, 1050])} s={ip(f, [0, 60], [0.95, 1.25])}>
        <Hotel cab={{ boca: 'plana', cejas: 'preocupado', mira: [Math.sin(f / 9), -0.6] }} inclina={Math.sin(f / 10) * 6} />
      </Cam>
      <Reloj x={830} y={700} r={110 * pop(f, 6)} hora={ip(f, [0, 60], [1, 1.5])} cara ojos="normal" />
    </Stage>
  );
};

const Q2: React.FC = () => { // que no es tu casa,
  const f = useCurrentFrame();
  const casa = (x: number, c: string, t: string) => (
    <g transform={`translate(${x},1150)`}>
      <path d="M-170,-40 L0,-200 L170,-40 Z" fill={t} {...P} />
      <rect x={-140} y={-40} width={280} height={240} fill={c} {...P} />
      <rect x={-40} y={70} width={80} height={130} rx={8} fill="#6a3a2a" {...P} strokeWidth={5} />
      <rect x={-110} y={0} width={60} height={60} rx={6} fill="#ffcf4a" {...P} strokeWidth={5} /><rect x={50} y={0} width={60} height={60} rx={6} fill="#ffcf4a" {...P} strokeWidth={5} />
    </g>
  );
  return (
    <Info c={['#4a8ad8', '#0a1a40']} tarjeta={false} s={1.45} cy={1110}>
      <g opacity={pop(f, 0)}>{casa(290, '#f4b860', '#c8503a')}</g>
      <g opacity={pop(f, 8)}><rect x={630} y={880} width={300} height={520} fill="#6a4a8a" {...P} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={660 + (i % 2) * 140} y={920 + Math.floor(i / 2) * 110} width={100} height={70} rx={6} fill={i === 5 ? '#ffcf4a' : '#2a2a48'} {...P} strokeWidth={4} />)}</g>
      <Palomita x={290} y={820} s={pop(f, 4)} />
      <Tache x={780} y={760} s={pop(f, 14)} />
    </Info>
  );
};

const Q3: React.FC = () => { // parece que nunca logras dormir del todo bien?
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 102], [1000, 920])} s={ip(f, [0, 102], [1.3, 1.7])}>
        <Hotel cab={{ boca: 'ondulada', cejas: 'cansado', parpado: 0.6, ojeras: 1, mira: [0, -1] }} />
      </Cam>
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${ip(f, [k * 25, k * 25 + 40], [-120, 1200])},${720 - Math.abs(Math.sin((f - k * 25) / 6)) * 80})`}><ellipse rx={70} ry={50} fill="#fff" {...P} strokeWidth={5} /><circle cx={60} cy={-20} r={26} fill="#3a3a4a" stroke={INK} strokeWidth={4} />{[-40, 30].map((dx) => <rect key={dx} x={dx} y={40} width={12} height={34} fill="#3a3a4a" />)}</g>)}
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, Q1], [58, Q2, 'barrido'], [93, Q3, 'zoom'],
  [195, P1, 'destello'], [246, P2, 'barrido'], [281, P3, 'zoom'], [318, P4, 'barrido'], [399, P5, 'fundido'], [495, P6, 'barrido'],
  [563, P7, 'zoom'], [668, P8, 'empuje'], [700, P9, 'barrido'], [726, P10, 'destello'], [782, P11, 'barrido'], [852, P12, 'zoom'],
  [899, P13, 'iris'], [944, P14, 'zoom'], [1019, P15, 'barrido'], [1069, P16, 'destello'], [1134, P17, 'empuje'], [1196, P18, 'destello'],
  [1249, P19, 'fundido'], [1307, P20, 'zoom'], [1328, P21, 'barrido'], [1358, P22, 'zoom'], [1449, P23, 'fundido'], [1513, P24, 'iris'],
  [1568, P25, 'fundido'], [1604, P26, 'barrido'], [1685, P27, 'zoom'], [1712, P28, 'destello'], [1752, P29, 'empuje'], [1823, P30, 'destello'],
];
const CLAVES = ['casa,', 'cerebro,', 'primera', 'alerta', 'peligro.', 'teoría:', 'rápido', 'durmiendo', 'guardia,', 'delfines', 'mitad', 'segunda', 'hotel,', 'cama…', 'cuidándote'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
