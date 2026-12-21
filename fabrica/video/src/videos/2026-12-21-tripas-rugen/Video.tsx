/**
 * ¿Por qué te rugen las tripas? (2026-12-21, tarea diaria).
 * Protagonista: Toño (en una junta, de saco). Secundarios: Ana (presenta), Kevin y la Dra. Lupe.
 * Ciencia: borborigmo = contracciones del músculo liso que mueven gas y líquido; más fuerte con el tubo vacío.
 * Complejo motor migratorio: en ayunas, ola de contracciones fuertes (fase III, 5-10 min) de «limpieza» que recorre estómago e
 * intestino delgado; se repite cada ≈90-230 min; la motilina la dispara (Tawil et al.); comer la suprime.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { SalaJuntas, Oficina, Cocina } from '../../lib/Lugares';
import { Robot, RayoDolor } from '../../lib/Escenas2';
import { Reloj, Plato, Comedor } from '../../lib/Escenarios';
import { Cifra, Gas, Hormona, Bacteria } from '../../lib/Utileria';
import { Ojitos, Boquita, Estomago, Intestino } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita } from '../../lib/Anatomia';
import { Ejes, Etiq } from '../../lib/Ciencia';
import { Leon, Colon, Inodoro, DefsX } from '../2026-12-17-nervios-bano/Video';
import tiempos from './tiempos.json';

export const TOTAL = 1935;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const TONO: Rasgos = { ...REPARTO.tono, ropa: 'saco', color: '#3a4a6a', colorS: '#2a3650', color2: '#ffd23f', accesorio: '#e8453a', manga: 'larga' };
const ANA: Rasgos = REPARTO.ana;
const KEVIN: Rasgos = REPARTO.kevin;
const LUPE: Rasgos = REPARTO.doctora;
const AMARILLO = '#ffd23f';
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala' | 'pulgar' | 'paz' | 'ok' };
const manosPanza: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-170, 230], m: [-30, 300], mano: 'abierta' }, brazoD: { e: [170, 230], m: [30, 320], mano: 'abierta' } };

// =============== utilería ===============
/** Ondas de sonido (arcos que salen del punto x,y hacia ambos lados) */
const Ondas: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string; vel?: number }> = ({ x, y, s = 1, o = 1, c = AMARILLO, vel = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[0, 1, 2].map((k) => {
        const u = ((f * 0.05 * vel + k / 3) % 1);
        const r = 60 + u * 160;
        return <g key={k} opacity={1 - u}>
          {[-1, 1].map((sg) => <path key={sg} d={`M${sg * r * 0.5},${-r * 0.8} Q${sg * r},0 ${sg * r * 0.5},${r * 0.8}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />)}
          {[-1, 1].map((sg) => <path key={'c' + sg} d={`M${sg * r * 0.5},${-r * 0.8} Q${sg * r},0 ${sg * r * 0.5},${r * 0.8}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" />)}
        </g>;
      })}
    </g>
  );
};

/** Ecualizador (barras de volumen); nivel 0-1 */
const Ecualizador: React.FC<{ x: number; y: number; s?: number; nivel: number }> = ({ x, y, s = 1, nivel }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-250} y={-330} width={500} height={380} rx={30} fill="#1a1a28" {...P} />
      <rect x={-230} y={-310} width={460} height={20} rx={10} fill="#fff" opacity={0.1} />
      {Array.from({ length: 8 }).map((_, i) => {
        const h = Math.max(0.06, nivel * (0.45 + 0.55 * Math.abs(Math.sin(f / 4 + i * 1.3))));
        const n = Math.round(h * 9);
        return <g key={i}>{Array.from({ length: n }).map((_, k) => <rect key={k} x={-215 + i * 54} y={20 - (k + 1) * 32} width={44} height={26} rx={6}
          fill={k > 6 ? '#ff3a4a' : k > 4 ? AMARILLO : '#7ed957'} stroke={INK} strokeWidth={3} />)}</g>;
      })}
    </g>
  );
};

/** Escoba */
const Escoba: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-10} y={-260} width={20} height={280} rx={10} fill="#a8703a" {...P} strokeWidth={5} />
    <path d="M-30,10 L30,10 L70,130 L-70,130 Z" fill="#ffd23f" {...P} strokeWidth={5} />
    {[-50, -25, 0, 25, 50].map((dx) => <line key={dx} x1={dx * 0.5} y1={24} x2={dx} y2={126} stroke="#c8a020" strokeWidth={5} />)}
    <rect x={-34} y={0} width={68} height={22} rx={8} fill="#e8453a" {...P} strokeWidth={4} />
  </g>
);

/** Robot barrendero con escoba; on 0-1 = luz encendida */
const Barrendero: React.FC<{ x: number; y: number; s?: number; on: number; ojos?: 'feliz' | 'normal' | 'susto' | 'escanea'; barre?: number }> = ({ x, y, s = 1, on, ojos = 'feliz', barre = 1 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 3) * 22 * barre * on;
  return (
    <g>
      {on > 0 && <circle cx={x} cy={y - 230 * s} r={90 * s} fill="#ffd23f" opacity={0.3 * on * (0.7 + 0.3 * Math.sin(f / 3))} />}
      <Robot x={x} y={y} s={s} ojos={on < 0.2 ? 'normal' : ojos} brazo={0.3} />
      <Escoba x={x + 170 * s} y={y + 200 * s} r={-20 + sw} s={s * 1.1} />
      {on > 0 && <g transform={`translate(${x},${y - 260 * s}) scale(${s})`} opacity={on}>
        {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={Math.cos(k * 1.05) * 60} y1={Math.sin(k * 1.05) * 60} x2={Math.cos(k * 1.05) * 90} y2={Math.sin(k * 1.05) * 90} stroke={AMARILLO} strokeWidth={8} strokeLinecap="round" />)}
      </g>}
    </g>
  );
};

/** Tambor con baquetas; golpe 0-1 anima las baquetas */
const Tambor: React.FC<{ x: number; y: number; s?: number; vacio?: boolean }> = ({ x, y, s = 1, vacio = true }) => {
  const f = useCurrentFrame();
  const g = Math.abs(Math.sin(f / 3));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={250} rx={280} ry={30} fill="#000" opacity={0.3} />
      <path d="M-240,-60 L-240,200 Q0,270 240,200 L240,-60 Z" fill="#f48aa0" {...P} />
      {[-180, -90, 0, 90, 180].map((dx, i) => <path key={i} d={`M${dx},${-40} L${dx + (i % 2 ? 40 : -40)},210`} stroke="#fff" strokeWidth={10} opacity={0.6} />)}
      <path d="M-240,-60 L-240,200 Q-180,230 -120,240 L-120,-20 Z" fill="#000" opacity={0.12} />
      <ellipse cx={0} cy={-60} rx={240} ry={70} fill="#fff4f6" {...P} />
      <ellipse cx={0} cy={-60} rx={190} ry={50} fill={vacio ? '#ffe0e8' : '#a8703a'} />
      <ellipse cx={-80} cy={-80} rx={60} ry={14} fill="#fff" opacity={0.6} />
      <g transform="translate(0,90)"><Ojitos sep={50} r={26} tipo={vacio ? 'susto' : 'feliz'} piel="#f48aa0" /><Boquita y={60} tipo={vacio ? 'o' : 'sonrisa'} w={24} /></g>
      {vacio && [-1, 1].map((sg) => <g key={sg} transform={`translate(${sg * 150},-140) rotate(${sg * (30 - g * 30)})`}>
        <rect x={-10} y={-230} width={20} height={240} rx={10} fill="#c8884a" {...P} strokeWidth={5} />
        <circle cx={0} cy={-232} r={26} fill="#f4f1ea" {...P} strokeWidth={5} />
      </g>)}
    </g>
  );
};

/** Botón rojo grande; presionado 0-1 */
const Boton: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {p > 0.5 && <circle cy={-40} r={190} fill="#ff3a4a" opacity={0.25} />}
    <rect x={-170} y={0} width={340} height={90} rx={24} fill="#3a3a4c" {...P} />
    <ellipse cx={0} cy={0} rx={150} ry={40} fill="#2a2a36" {...P} />
    <path d={`M-120,0 L-120,${-70 + p * 50} Q0,${-110 + p * 50} 120,${-70 + p * 50} L120,0 Q0,30 -120,0 Z`} fill="#e8303a" {...P} />
    <ellipse cx={0} cy={-80 + p * 50} rx={120} ry={34} fill="#ff5a5a" {...P} strokeWidth={5} />
    <ellipse cx={-40} cy={-90 + p * 50} rx={40} ry={10} fill="#fff" opacity={0.6} />
  </g>
);

/** Migaja / sobra con carita */
const Sobra: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; ojos?: 'susto' | 'feliz' | 'normal' }> = ({ x, y, s = 1, r = 0, c = '#c88a4a', ojos = 'susto' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,-20 L-10,-44 L36,-30 L44,14 L10,40 L-36,26 Z" fill={c} {...P} strokeWidth={5} />
    <path d="M-28,-16 L-8,-32" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
    <Ojitos y={0} sep={16} r={9} tipo={ojos} piel={c} />
  </g>
);

/** Corte transversal del tubo digestivo: capas con volumen (luz, mucosa, submucosa, músculo circular, longitudinal, serosa) */
const CorteTubo: React.FC<{ x: number; y: number; s?: number; aprieta?: number; vacio?: boolean }> = ({ x, y, s = 1, aprieta = 0, vacio = true }) => {
  const f = useCurrentFrame();
  const k = 1 - 0.18 * aprieta * (0.6 + 0.4 * Math.sin(f / 3));
  const capa = (r: number, c: string, w = 5) => <circle r={r} fill={c} stroke={INK} strokeWidth={w} />;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <DefsX />
      <ellipse cx={0} cy={360} rx={340} ry={40} fill="#000" opacity={0.35} filter="url(#nx-blur-s)" />
      <g transform={`scale(${k})`}>
        {capa(330, '#fff0e0', 7)}
        {capa(310, '#c03a4a')}
        {Array.from({ length: 36 }).map((_, i) => { const a = (i / 36) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 270} y1={Math.sin(a) * 270} x2={Math.cos(a) * 306} y2={Math.sin(a) * 306} stroke="#ff8a8a" strokeWidth={5} opacity={0.7} />; })}
        {capa(266, 'url(#nx-musc)')}
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} r={200 + i * 8} fill="none" stroke="#ffa0a0" strokeWidth={3} opacity={0.6} />)}
        {aprieta > 0 && <circle r={230} fill="none" stroke={AMARILLO} strokeWidth={60} opacity={0.35 * aprieta} />}
        {capa(196, '#ffd8c0')}
        {[0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.05 + 0.3; return <circle key={i} cx={Math.cos(a) * 172} cy={Math.sin(a) * 172} r={12} fill={i % 2 ? '#3a6ad0' : '#c8303a'} stroke={INK} strokeWidth={3} />; })}
        {/* mucosa con pliegues */}
        <path d={Array.from({ length: 49 }).map((_, i) => { const a = (i / 48) * Math.PI * 2, r = 150 + (i % 2 ? -22 : 10); return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ') + ' Z'} fill="url(#nx-mucosa)" stroke={INK} strokeWidth={5} />
        <circle r={100} fill={vacio ? '#3a1a24' : '#a8703a'} stroke={INK} strokeWidth={5} />
        {vacio && <Gas x={0} y={0} s={0.45} c="#c8e07a" />}
        <ellipse cx={-100} cy={-200} rx={80} ry={22} fill="#fff" opacity={0.3} transform="rotate(-30,-100,-200)" />
      </g>
    </g>
  );
};

/** Torso translúcido con el tubo digestivo; pulso 0-1 recorre esófago → estómago → intestino delgado */
const RUTA: [number, number][] = [[540, 560], [540, 760], [600, 860], [700, 900], [690, 990], [560, 1010], [430, 1040], [420, 1110], [640, 1120], [660, 1190], [440, 1200], [430, 1270], [650, 1280], [650, 1350], [470, 1370]];
const punto = (t: number): [number, number] => {
  const n = RUTA.length - 1, u = Math.min(0.9999, Math.max(0, t)) * n, i = Math.floor(u), k = u - i;
  return [RUTA[i][0] + (RUTA[i + 1][0] - RUTA[i][0]) * k, RUTA[i][1] + (RUTA[i + 1][1] - RUTA[i][1]) * k];
};
const TorsoX: React.FC<{ pulso?: number; resalta?: 'estomago' | 'intestino' | 'ambos' | null; cola?: number }> = ({ pulso = -1, resalta = null, cola = 0.25 }) => {
  const f = useCurrentFrame();
  const d = RUTA.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const est = resalta === 'estomago' || resalta === 'ambos', intes = resalta === 'intestino' || resalta === 'ambos';
  return (
    <g>
      <DefsX />
      <path d="M300,560 Q300,480 420,470 L660,470 Q780,480 780,560 L820,1000 Q830,1300 760,1520 L320,1520 Q250,1300 260,1000 Z" fill="url(#nx-piel)" stroke={INK} strokeWidth={8} opacity={0.9} />
      <ellipse cx={540} cy={470} rx={80} ry={40} fill="#cfe8f6" stroke={INK} strokeWidth={6} />
      {/* esófago */}
      <path d="M540,470 L540,760" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M540,470 L540,760" stroke="#f4a0b0" strokeWidth={26} strokeLinecap="round" />
      {/* estómago */}
      <g transform="translate(620,880) scale(0.62)">
        {est && <circle r={260} fill={AMARILLO} opacity={0.3 + 0.15 * Math.sin(f / 4)} />}
        <Estomago ojos="normal" boca="o" amasa={pulso >= 0 && pulso < 0.3 ? 1.5 : 0.3} />
      </g>
      {/* intestino delgado (asas) */}
      {intes && <path d={RUTA.slice(5).map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')} fill="none" stroke={AMARILLO} strokeWidth={110} strokeLinecap="round" strokeLinejoin="round" opacity={0.25 + 0.1 * Math.sin(f / 4)} />}
      <path d={RUTA.slice(5).map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" />
      <path d={RUTA.slice(5).map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')} fill="none" stroke="url(#nx-tripa)" strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" />
      <path d={RUTA.slice(5).map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y - 10}`).join(' ')} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} strokeDasharray="30 40" />
      <Carita x={430} y={1190} k={1.1} ojos={pulso >= 0 ? 'susto' : 'feliz'} boca={pulso >= 0 ? 'o' : 'sonrisa'} piel="#f07890" />
      {/* pulso con estela */}
      {pulso >= 0 && Array.from({ length: 8 }).map((_, k) => {
        const [px, py] = punto(pulso - (k * cola) / 8);
        return <circle key={k} cx={px} cy={py} r={34 - k * 3} fill={AMARILLO} stroke={k === 0 ? INK : 'none'} strokeWidth={5} opacity={pulso - (k * cola) / 8 < 0 ? 0 : 1 - k * 0.11} />;
      })}
      {pulso >= 0 && (() => { const [px, py] = punto(pulso); return <circle cx={px} cy={py} r={80} fill={AMARILLO} opacity={0.3} filter="url(#nx-blur)" />; })()}
      <path d={d} fill="none" stroke="none" />
    </g>
  );
};

/** Gráfica del complejo motor migratorio: picos (fase III) cada ~90 min. t 0-1 dibuja */
const GraficaMMC: React.FC<{ t: number; comida?: number }> = ({ t, comida = -1 }) => {
  const x0 = 150, y0 = 1380, w = 800, h = 600;
  const pts = Array.from({ length: 161 }).map((_, i) => {
    const u = i / 160, hr = u * 6;
    const fase = (hr % 1.6) / 1.6;
    let a = fase < 0.45 ? 0.03 : fase < 0.85 ? 0.1 + 0.25 * Math.abs(Math.sin(i * 1.7)) : 0.85 + 0.12 * Math.sin(i * 3);
    if (comida >= 0 && u > comida) a = 0.3 + 0.12 * Math.abs(Math.sin(i * 2.3));
    return [x0 + u * w, y0 - a * h * 0.9] as [number, number];
  });
  const n = Math.max(2, Math.round(t * 160));
  return (
    <g>
      <rect x={60} y={620} width={960} height={920} rx={40} fill="#fff7ea" {...P} strokeWidth={8} />
      <Ejes x={x0} y={y0} w={w} h={h} xl="horas" yl="fuerza" />
      {[0, 1, 2, 3].map((k) => <Etiq key={k} x={x0 + (k * 1.6 / 6) * w + 0.85 * 1.6 / 6 * w * 0.7} y={y0 + 44} t={`${(k * 1.5).toString().replace('.', ',')}`} s={0.8} c="#8a7a6a" />)}
      <path d={pts.slice(0, n).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} fill="none" stroke="#e8303a" strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};

/** Torta con carita */
const Torta: React.FC<{ x: number; y: number; s?: number; mordida?: number }> = ({ x, y, s = 1, mordida = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,0 Q-120,-80 0,-80 Q120,-80 120,0 Z" fill="#e8a858" {...P} />
    <rect x={-124} y={0} width={248} height={22} rx={10} fill="#7ed957" {...P} strokeWidth={4} />
    <rect x={-118} y={22} width={236} height={24} rx={8} fill="#e8505b" {...P} strokeWidth={4} />
    <path d="M-120,46 L120,46 Q120,90 0,90 Q-120,90 -120,46 Z" fill="#d8984a" {...P} />
    {[-60, 0, 60].map((dx) => <ellipse key={dx} cx={dx} cy={-50} rx={10} ry={5} fill="#fff6d8" />)}
    {mordida > 0 && <circle cx={120} cy={-10} r={50 * mordida} fill="#2e4c5a" />}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué te rugen las tripas? (cara de Toño, la panza vibra)
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 27], [1000, 1120])} s={ip(f, [0, 27], [1.3, 1.6])}>
        <SalaJuntas>
          <Persona r={TONO} x={540 + Math.sin(f * 1.7) * 4} y={1090} s={0.95} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} {...manosPanza} />
        </SalaJuntas>
        <Ondas x={540} y={1350} s={0.7} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // …tripas? (zoom extremo a través de la panza hasta el intestino)
  const f = useCurrentFrame();
  if (f < 10) {
    return (
      <Stage fondo="grisMorado" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 10], [1120, 1350])} s={ip(f, [0, 10], [1.6, 6])}>
          <SalaJuntas><Persona r={TONO} x={540} y={1090} s={0.95} cabeza={{ boca: 'dientes', cejas: 'preocupado' }} {...manosPanza} /></SalaJuntas>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [5, 10], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 10;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(g, [0, 16], [1.8, 1.0])}>
        <g transform={`translate(540,1080) scale(1.6) rotate(${Math.sin(f / 2) * 3})`}><Intestino ojos="susto" mueve={3} /></g>
        <Ondas x={540} y={1080} s={1.2} vel={2} />
      </Cam>
      {g > 0 && <Impacto x={540} y={1080} t={g / 12} r={300} c="#fff6a0" />}
      <Callout x={420} y={1180} tx={250} ty={1520} t="Intestino" o={lin(g, [4, 10], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // No siempre es hambre:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1000} s={ip(f, [0, 43], [1.0, 1.1])}>
        <rect x={-300} y={1260} width={1680} height={700} fill="#7a4e32" {...P} />
        <Plato x={540} y={1160} s={1.6 * pop(f, 0)} montaña={0.8} />
        <Torta x={540} y={1040} s={0.9 * pop(f, 4)} />
      </Cam>
      <Tache x={540} y={1060} s={1.6 * pop(f, 18)} />
    </Stage>
  );
};

const P4: React.FC = () => { // es tu intestino haciendo limpieza.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}><TejidoCuerpo tono={0.3}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 70], [1.0, 1.12])}>
        <g transform="translate(470,980) scale(1.05)"><Intestino ojos="feliz" mueve={1} /></g>
        <Escoba x={ip(f, [0, 70], [560, 760])} y={1200} r={Math.sin(f / 3) * 25 - 10} s={1.1} />
        {[0, 1, 2, 3].map((k) => <Sobra key={k} x={ip(f, [0, 70], [700, 1000]) + k * 60} y={1340 - (k % 2) * 40} s={0.8} r={f * 6 + k * 40} />)}
        {[0, 1, 2].map((k) => <circle key={'b' + k} cx={300 + k * 200} cy={1460 - ((f * 3 + k * 40) % 200)} r={16} fill="#fff" opacity={0.4} stroke={INK} strokeWidth={3} />)}
      </Cam>
      <Callout x={470} y={980} tx={600} ty={620} t="Modo limpieza" o={lin(f, [14, 24], [0, 1])} s={1.0} />
    </TejidoCuerpo></Stage>
  );
};

const P5: React.FC = () => { // Estás en plena junta,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 53], [560, 520])} cy={1000} s={ip(f, [0, 53], [0.95, 1.05])}>
        <SalaJuntas baja={0.3}>
          <Persona r={ANA} x={820} y={1000} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.5] }} {...pose('señala', f)} />
          <Persona r={KEVIN} x={150} y={1150} s={0.72} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.4, mira: [1, -0.3] }} />
          <Persona r={TONO} x={450} y={1140} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, -0.4] }} brazoI={{ e: [-200, 240], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [200, 240], m: [60, 300], mano: 'puño' }} />
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // todo en silencio…
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={500} cy={ip(f, [0, 42], [980, 900])} s={ip(f, [0, 42], [1.4, 1.7])}>
        <SalaJuntas baja={0.3}>
          <Persona r={TONO} x={450} y={1140} s={0.78} cabeza={{ boca: 'plana', cejas: 'normal', mira: [-0.6, 0], parpado: 0.2 }} brazoI={{ e: [-200, 240], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [200, 240], m: [60, 300], mano: 'puño' }} />
        </SalaJuntas>
      </Cam>
      <Reloj x={850} y={640} r={90} hora={10 + f / 60} ojos="sueño" />
      {/* grillo del silencio */}
      <g transform={`translate(${200 + f * 2},1540)`}>
        <ellipse rx={40} ry={22} fill="#5aa040" {...P} strokeWidth={4} />
        <circle cx={40} cy={-10} r={16} fill="#5aa040" {...P} strokeWidth={4} />
        <path d="M46,-24 q20,-40 40,-50 M36,-24 q10,-40 26,-56" fill="none" stroke={INK} strokeWidth={4} />
        <path d="M-20,10 l-30,30 M10,14 l-10,34" stroke={INK} strokeWidth={5} />
        <circle cx={46} cy={-12} r={5} fill={INK} />
      </g>
    </Stage>
  );
};

const P7: React.FC = () => { // y tu panza suelta
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={500} cy={ip(f, [0, 37], [1000, 1180])} s={ip(f, [0, 37], [1.4, 2.0])}>
        <SalaJuntas baja={0.3}>
          <Persona r={TONO} x={450 + Math.sin(f * 2) * 3} y={1140} s={0.78} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1], sudor: 1 }} {...manosPanza} />
        </SalaJuntas>
        <circle cx={450} cy={1350} r={80 + Math.sin(f / 2) * 10} fill={AMARILLO} opacity={0.35} />
        <Ondas x={450} y={1350} s={0.5} vel={1.5} />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // un rugido de león.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <SalaJuntas baja={0.3}>
          <Persona r={ANA} x={850} y={1000} s={0.72} mov={susto(f, 8)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0.3] }} {...pose('encoge', f)} />
          <Persona r={KEVIN} x={130} y={1150} s={0.72} mov={susto(f, 6)} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [1, 0.3] }} {...pose('encoge', f)} />
          <Persona r={TONO} x={450} y={1140} s={0.78} cabeza={{ boca: 'dientes', cejas: 'preocupado', rubor: 1, sudor: 1, mira: [0, 1] }} {...manosPanza} />
        </SalaJuntas>
      </Cam>
      <g transform={`translate(0,${ip(f, [0, 10], [300, 0])})`}><Leon x={560} y={1480} s={0.7 * pop(f, 0)} ruge={lin(f, [6, 14], [0, 1])} /></g>
      <Ondas x={760} y={1440} s={0.9} vel={2} />
    </Stage>
  );
};

const P9: React.FC = () => { // Ese ruido tiene nombre:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 54], [1.0, 1.1])}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={ip(f, [0, 14], [1200, 700])} y={1000} s={0.9} mov={salto(f, 0, 100)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('señala', f)} />
        </Consultorio>
      </Cam>
      {/* gafete gigante con renglón */}
      <g transform={`translate(330,860) rotate(-6) scale(${pop(f, 16)})`}>
        <rect x={-190} y={-120} width={380} height={240} rx={26} fill="#fff" {...P} strokeWidth={8} />
        <rect x={-190} y={-120} width={380} height={70} rx={26} fill="#e8453a" {...P} strokeWidth={8} />
        <rect x={-150} y={10} width={300} height={16} rx={8} fill="#c8ccd8" />
        <rect x={-150} y={56} width={200} height={16} rx={8} fill="#c8ccd8" />
        <path d="M-40,-120 L-40,-170 L40,-170 L40,-120" fill="none" stroke={INK} strokeWidth={8} />
      </g>
    </Stage>
  );
};

const P10: React.FC = () => { // borborigmo. (estetoscopio en la panza + onda de sonido)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1050} s={ip(f, [0, 37], [1.0, 1.1])}>
        <g transform="translate(540,1080) scale(1.15)"><Estomago ojos="susto" boca="o" amasa={2} /></g>
        {/* estetoscopio */}
        <path d="M640,1120 Q840,1160 860,900 Q870,700 760,640" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d="M640,1120 Q840,1160 860,900 Q870,700 760,640" fill="none" stroke="#3a3a4c" strokeWidth={12} strokeLinecap="round" />
        <circle cx={620} cy={1120} r={46} fill="#c8ccd8" {...P} /><circle cx={620} cy={1120} r={28} fill="#e8ecf4" stroke={INK} strokeWidth={4} />
        {/* onda medida */}
        <path d={Array.from({ length: 60 }).map((_, i) => `${i ? 'L' : 'M'}${180 + i * 12},${620 + Math.sin(i * 0.9 + f / 2) * 60 * Math.exp(-(((i - 30) / 14) ** 2))}`).join(' ')} fill="none" stroke={AMARILLO} strokeWidth={8} strokeLinejoin="round" />
      </Cam>
      <Callout x={540} y={1080} tx={560} ty={1520} t="Borborigmo" o={lin(f, [6, 14], [0, 1])} s={1.25} />
    </LaminaDoc>
  );
};

const P11: React.FC = () => { // Tu estómago y tu intestino (zoom extremo: Toño → rayos X del torso)
  const f = useCurrentFrame();
  if (f < 10) {
    return (
      <Stage fondo="verdoso" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 10], [1000, 1260])} s={ip(f, [0, 10], [1.0, 4.5])}>
          <Consultorio piso={1420}><Persona r={TONO} x={540} y={1000} s={0.9} cabeza={{ boca: 'o', cejas: 'arriba' }} {...manosPanza} /></Consultorio>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [5, 10], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 10;
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1000} s={ip(g, [0, 16], [1.5, 1.0])}>
        <TorsoX resalta={g < 16 ? 'estomago' : 'ambos'} />
      </Cam>
      {g > 0 && <Impacto x={540} y={1000} t={g / 12} r={300} c="#fff6a0" />}
      <Callout x={640} y={880} tx={830} ty={640} t="Estómago" o={lin(g, [2, 8], [0, 1])} s={1.0} />
      <Callout x={430} y={1200} tx={520} ty={1580} t="Intestino delgado" o={lin(g, [14, 20], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P12: React.FC = () => { // son un tubo de músculo (corte transversal con capas)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 38], [1.15, 1.0])}>
        <CorteTubo x={540} y={1060} s={1.2 * pop(f, 0)} />
      </Cam>
      <Callout x={540 + 285} y={1060 - 40} tx={760} ty={600} t="Músculo" o={lin(f, [6, 12], [0, 1])} s={1.0} />
      <Callout x={540 - 150} y={1060 + 130} tx={260} ty={1560} t="Mucosa" o={lin(f, [14, 20], [0, 1])} s={1.0} />
      <Escala texto="1 cm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // que aprieta para empujar (peristalsis con el bolo)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1140} s={0.95}>
        <Colon y={1140} onda={ip(f, [0, 41], [0.1, 0.55], (t) => t)} bolo={ip(f, [0, 41], [0.35, 0.7], (t) => t)} />
      </Cam>
      <Callout x={540} y={1140 - 200} tx={700} ty={640} t="Onda peristáltica" o={lin(f, [8, 16], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // comida, líquido y gas.
  const f = useCurrentFrame();
  const Tarj: React.FC<{ x: number; y: number; s: number; c: string; children: React.ReactNode }> = ({ x, y, s, c, children }) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
      <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
      {children}
    </g>
  );
  return (
    <Stage fondo="noche">
      <Tarj x={290} y={820} s={pop(f, 0)} c="#fff0dc">
        <g><ellipse rx={110} ry={80} fill="#b8804a" {...P} /><ellipse cx={-34} cy={-34} rx={38} ry={14} fill="#fff" opacity={0.4} /><Ojitos y={-6} sep={30} r={16} tipo="feliz" piel="#b8804a" /><Boquita y={34} tipo="sonrisa" w={16} /></g>
      </Tarj>
      <Tarj x={790} y={820} s={pop(f, 22)} c="#e0f4ff">
        <g><path d="M0,-120 C50,-50 100,0 100,40 A100,100 0 0 1 -100,40 C-100,0 -50,-50 0,-120 Z" fill="#6ec8ff" {...P} /><ellipse cx={-36} cy={20} rx={20} ry={12} fill="#fff" opacity={0.6} /><Ojitos y={40} sep={30} r={16} tipo="feliz" piel="#6ec8ff" /></g>
      </Tarj>
      <Tarj x={540} y={1290} s={pop(f, 42)} c="#f4ffe0">
        <Gas x={0} y={20} s={1.2} c="#c8e07a" />
      </Tarj>
    </Stage>
  );
};

const P15: React.FC = () => { // Al apretar, el gas y el líquido se mueven,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1120} s={1.0}>
        <Colon y={1120} onda={ip(f, [0, 78], [0.05, 0.75], (t) => t)} bolo={-2} />
        {[0, 1, 2, 3].map((k) => {
          const x = ip(f, [0, 78], [-100, 900], (t) => t) + 260 - k * 120;
          return <g key={k}>
            <circle cx={x} cy={1080 + (k % 2) * 60 + Math.sin(f / 3 + k) * 20} r={44 - k * 4} fill="#d8f0a0" stroke={INK} strokeWidth={5} />
            <circle cx={x - 12} cy={1066 + (k % 2) * 60 + Math.sin(f / 3 + k) * 20} r={10} fill="#fff" opacity={0.7} />
          </g>;
        })}
        {[0, 1, 2, 3, 4].map((k) => <path key={'g' + k} d={`M${ip(f, [0, 78], [-200, 800], (t) => t) + k * 70},${1200 + (k % 2) * 20} q16,-30 32,0 q-16,26 -32,0`} fill="#6ec8ff" stroke={INK} strokeWidth={4} />)}
      </Cam>
      <Callout x={600} y={1080} tx={760} ty={640} t="Gas" o={lin(f, [6, 14], [0, 1])} s={1.0} />
      <Callout x={500} y={1210} tx={260} ty={1560} t="Líquido" o={lin(f, [26, 34], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // y eso suena.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Ecualizador x={540} y={1260} s={1.3 * pop(f, 0)} nivel={0.9} />
      <Ondas x={540} y={760} s={0.9} vel={1.6} />
      <g transform={`translate(540,760) scale(0.55) rotate(${Math.sin(f / 2) * 6})`}><Intestino ojos="susto" mueve={3} /></g>
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // Pero lo raro es por qué ruge más
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 68], [980, 900])} s={ip(f, [0, 68], [1.0, 1.3])}>
        <Oficina mesaY={1380}>
          <Persona r={TONO} x={540} y={1050} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.6] }} {...pose('piensa', f)} />
        </Oficina>
      </Cam>
      {[0, 1, 2].map((k) => <text key={k} x={780 + k * 60} y={640 - k * 50} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90 + k * 20} fill={AMARILLO} stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [k * 8, k * 8 + 6], [0, 1])}>?</text>)}
    </Stage>
  );
};

const P18: React.FC = () => { // cuando estás vacío. (estómago vacío con telaraña y eco)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1060} s={ip(f, [0, 47], [1.0, 1.12])}>
        <g transform={`translate(540,1060) scale(${1.3 - 0.08 * Math.sin(f / 6)})`}><Estomago ojos="sueño" boca="triste" amasa={0.5} lleno={0} /></g>
        {/* telaraña */}
        <g transform="translate(330,800)" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7}>
          {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={0} y1={0} x2={Math.cos(k * 0.4) * 160} y2={Math.sin(k * 0.4) * 160} />)}
          {[50, 100, 150].map((r) => <path key={r} d={Array.from({ length: 5 }).map((_, k) => `${k ? 'L' : 'M'}${Math.cos(k * 0.4) * r},${Math.sin(k * 0.4) * r}`).join(' ')} />)}
        </g>
      </Cam>
      <Plato x={800} y={1500} s={0.8} vacio />
      <Cifra x={240} y={1480} texto="0" s={0.5 * pop(f, 10)} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // Cuando ya terminaste de digerir, (pasan las horas tras la comida)
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1000} s={ip(f, [0, 56], [1.0, 1.1])}>
        <Comedor mesaY={1300} hora={0.6} reloj={1 + f / 12}>
          <Persona r={TONO} x={420} y={1010} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', parpado: 0.3, mira: [0.6, 0.4] }} brazoI={{ e: [-200, 220], m: [-60, 290], mano: 'abierta' }} brazoD={pose('ok', f).brazoD} panza={0.4} />
          <Plato x={720} y={1280} s={0.9} vacio />
        </Comedor>
      </Cam>
      <Cifra x={820} y={700} texto={`+${Math.min(3, 1 + Math.floor(f / 18))} h`} s={0.5} />
    </Stage>
  );
};

const P20: React.FC = () => { // se enciende un barrendero automático:
  const f = useCurrentFrame();
  const on = lin(f, [10, 18], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}><TejidoCuerpo tono={0.4}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 68], [1.1, 1.0])}>
        <Barrendero x={540} y={980} s={1.25 * pop(f, 0)} on={on} />
        <Boton x={180} y={1500} s={0.6} p={lin(f, [6, 10], [0, 1])} />
      </Cam>
      {f > 10 && <Impacto x={540} y={720} t={(f - 10) / 14} r={200} c="#fff6a0" />}
    </TejidoCuerpo></Stage>
  );
};

const P21: React.FC = () => { // una ola de contracciones fuertes (fase III)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1120} s={0.95}>
        <Colon y={1120} onda={ip(f, [0, 55], [0.0, 0.7], (t) => t)} bolo={-2} doble />
        {[0, 1, 2].map((k) => <Sobra key={k} x={ip(f, [0, 55], [200, 760], (t) => t) + k * 90} y={1120 + (k - 1) * 70} s={0.9} r={f * 8 + k * 50} />)}
      </Cam>
      <Callout x={540} y={1120 - 230} tx={720} ty={620} t="Fase III: 5-10 min" o={lin(f, [8, 16], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // que recorre el estómago y el intestino (pulso por el torso)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={980} s={1.0}>
        <TorsoX pulso={ip(f, [0, 56], [0, 1], (t) => t)} resalta={f < 22 ? 'estomago' : 'intestino'} />
      </Cam>
      <Callout x={640} y={880} tx={830} ty={600} t="Estómago" o={lin(f, [0, 6], [0, 1])} s={0.95} />
      <Callout x={430} y={1270} tx={220} ty={1600} t="Intestino" o={lin(f, [24, 30], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // para barrer las sobras.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}><TejidoCuerpo tono={0.4}>
      <Cam cx={540} cy={1080} s={1.0}>
        <rect x={-300} y={1400} width={1700} height={500} fill="#e86a80" {...P} />
        <rect x={-300} y={1400} width={1700} height={60} fill="#ffb0c0" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-120 + i * 100},1402 q14,-80 50,-80 q36,0 50,80`} fill="#ffc0cc" stroke={INK} strokeWidth={5} />)}
        {Array.from({ length: 18 }).map((_, i) => <circle key={'c' + i} cx={-80 + i * 70} cy={1500 + (i % 3) * 50} r={14} fill="#c84a64" opacity={0.6} />)}
        <Barrendero x={ip(f, [0, 51], [150, 420])} y={980} s={0.95} on={1} />
        {[0, 1, 2, 3, 4].map((k) => <Sobra key={k} x={ip(f, [0, 51], [520, 800]) + k * 70} y={1320 - (k % 3) * 40} s={0.7} r={f * 10 + k * 40} />)}
        <Bacteria x={ip(f, [0, 51], [760, 960])} y={1200} s={0.5} ojos="susto" />
      </Cam>
    </TejidoCuerpo></Stage>
  );
};

const P24: React.FC = () => { // Se repite cada hora y media o más, (gráfica con picos)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <GraficaMMC t={ip(f, [0, 60], [0, 1], (t) => t)} />
      <Callout x={150 + (0.85 * 1.6 / 6) * 800 + 30} y={1380 - 0.88 * 600 * 0.9} tx={420} ty={560} t="Barrendero" o={lin(f, [14, 22], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P25: React.FC = () => { // y una hormona llamada motilina la dispara.
  const f = useCurrentFrame();
  const p = lin(f, [44, 50], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}><TejidoCuerpo tono={0.2}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 86], [1.0, 1.1])}>
        <Boton x={640} y={1360} s={1.1} p={p} />
        <Hormona x={ip(f, [0, 40], [200, 560])} y={ip(f, [40, 48], [1080, 1150])} s={1.1 * pop(f, 0)} c="#3fb8e8" acc="casco" ojos={p > 0.5 ? 'feliz' : 'normal'} boca="grande" baila={f < 40 ? 1 : 0} brazos={[30, -40]} />
        {p > 0.5 && <Ondas x={640} y={1260} s={1.0} vel={2} />}
      </Cam>
      <Callout x={ip(f, [0, 40], [200, 560])} y={1000} tx={300} ty={620} t="Motilina" o={lin(f, [10, 18], [0, 1])} s={1.1} />
    </TejidoCuerpo></Stage>
  );
};

const P26: React.FC = () => { // Como no hay comida que amortigüe el ruido, (lleno vs vacío)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <g transform={`translate(0,0) scale(1)`}>
        <rect x={60} y={560} width={460} height={1060} rx={40} fill="#3fb85a" opacity={0.25} {...P} strokeWidth={6} />
        <rect x={560} y={560} width={460} height={1060} rx={40} fill="#e8303a" opacity={0.25} {...P} strokeWidth={6} />
        <CorteTubo x={290} y={1000} s={0.62 * pop(f, 0)} vacio={false} />
        <CorteTubo x={790} y={1000} s={0.62 * pop(f, 14)} vacio />
        <Ondas x={290} y={1000} s={0.35} o={0.6} />
        <Ondas x={790} y={1000} s={1.0} vel={1.6} />
        <Ecualizador x={290} y={1500} s={0.6} nivel={0.2} />
        <Ecualizador x={790} y={1500} s={0.6} nivel={1} />
      </g>
      <Callout x={290} y={1000} tx={160} ty={620} t="Lleno" o={lin(f, [6, 12], [0, 1])} s={0.95} />
      <Callout x={790} y={1000} tx={920} ty={620} t="Vacío" o={lin(f, [20, 26], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P27: React.FC = () => { // el tubo vacío retumba como un tambor.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1100} s={ip(f, [0, 86], [1.0, 1.15])}>
        <Tambor x={540} y={1140} s={1.25 * pop(f, 0)} />
        <Ondas x={540} y={1040} s={1.2} vel={2.4} />
      </Cam>
      {Math.floor(f / 6) % 2 === 0 && <Impacto x={540} y={1000} t={((f % 6) + 1) / 7} r={340} c="#fff6a0" />}
    </LaminaDoc>
  );
};

const P28: React.FC = () => { // Lo bueno: en cuanto comes,
  const f = useCurrentFrame();
  const come = f > 22;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 55], [1000, 960])} s={ip(f, [0, 55], [1.0, 1.15])}>
        <Cocina barraY={1380}>
          <Persona r={TONO} x={460} y={1030} s={0.95} cabeza={come ? { boca: f % 16 < 8 ? 'mastica' : 'sonrisa', cejas: 'arriba', mira: [0.5, 0.3] } : { boca: 'grande', cejas: 'arriba' }}
            brazoD={come ? { e: [210, 120], m: [110, -40], mano: 'puño' } : pose('pulgar', f).brazoD} brazoI={come ? { e: [-200, 220], m: [-60, 290], mano: 'abierta' } : pose('celebra', f).brazoI} />
          {come && <Torta x={460 + 130} y={1030 - 70} s={0.45} mordida={lin(f, [26, 32], [0, 1])} />}
        </Cocina>
      </Cam>
      {!come && <Palomita x={820} y={680} s={pop(f, 2)} />}
    </Stage>
  );
};

const P29: React.FC = () => { // el barrendero se apaga
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}><TejidoCuerpo tono={0.4}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 38], [1.0, 1.15])}>
        <Barrendero x={540} y={980} s={1.2} on={lin(f, [4, 16], [1, 0])} barre={0} />
        <Zzz x={720} y={700} o={lin(f, [16, 24], [0, 1])} s={1.2} />
        <Boton x={180} y={1500} s={0.6} p={lin(f, [0, 6], [1, 0])} />
      </Cam>
    </TejidoCuerpo></Stage>
  );
};

const P30: React.FC = () => { // y el rugido se calma.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <g transform="translate(330,960) scale(0.95)"><Estomago ojos="feliz" boca="sonrisa" lleno={0.6} amasa={0.3} /></g>
      <Ecualizador x={760} y={1080} s={0.8} nivel={ip(f, [0, 40], [1, 0.08])} />
      <Leon x={560} y={1440} s={0.42} ruge={0} />
      <Zzz x={760} y={1330} s={1} />
    </LaminaDoc>
  );
};

const P31: React.FC = () => { // Si viene con dolor fuerte, diarrea o mucha inflamación,
  const f = useCurrentFrame();
  const Tarj: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-170} y={-170} width={340} height={340} rx={44} fill="#fff7ea" {...P} strokeWidth={8} />
      <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
      {children}
    </g>
  );
  return (
    <Stage fondo="calor">
      <Tarj x={290} y={800} s={pop(f, 16)}><g transform="scale(0.55)"><Estomago ojos="susto" boca="triste" amasa={2} /></g><RayoDolor x={80} y={-60} s={0.9} /></Tarj>
      <Tarj x={790} y={800} s={pop(f, 46)}><Inodoro x={0} y={20} s={0.5} cara /></Tarj>
      <Tarj x={540} y={1300} s={pop(f, 79)}>
        <g transform={`scale(${1 + 0.06 * Math.sin(f / 3)})`}><circle r={120} fill="#ff8a7a" {...P} /><ellipse cx={-40} cy={-50} rx={36} ry={18} fill="#fff" opacity={0.5} /><Carita x={0} y={10} k={1.6} ojos="susto" boca="o" piel="#ff8a7a" /></g>
      </Tarj>
    </Stage>
  );
};

const P32: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={740} y={980} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={TONO} x={ip(f, [0, 20], [-100, 320])} y={1000} s={0.85} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} {...manosPanza} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P33: React.FC = () => { // Si no… es tu panza diciendo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={480} cy={ip(f, [0, 72], [1050, 1150])} s={ip(f, [0, 72], [1.3, 1.6])}>
        <SalaJuntas baja={0.6}>
          <Persona r={TONO} x={450} y={1140} s={0.78} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0, 1] }} {...manosPanza} />
        </SalaJuntas>
        <g transform={`translate(450,1330) scale(${0.3 * pop(f, 10)}) rotate(${Math.sin(f / 5) * 6})`}><Estomago ojos="enojo" boca="grande" amasa={1} /></g>
      </Cam>
    </Stage>
  );
};

const P34: React.FC = () => { // «esta junta ya se alargó demasiado». (remate)
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 130], [1000, 960])} s={ip(f, [0, 130], [1.0, 1.1])}>
        <SalaJuntas baja={Math.min(1, 0.6 + f / 200)}>
          <Persona r={ANA} x={830} y={1000} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.5] }} {...pose('señala', f)} />
          <Persona r={KEVIN} x={140} y={1160} s={0.72} inclina={14} cabeza={{ boca: 'bostezo', dormido: true }} />
          <Persona r={TONO} x={450} y={1140} s={0.78} cabeza={f > 70 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'plana', cejas: 'cansado', parpado: 0.4, mira: [1, -0.4] }}
            brazoD={f > 70 ? pose('pulgar', f).brazoD : { e: [200, 240], m: [60, 300], mano: 'puño' }} brazoI={{ e: [-170, 230], m: [-30, 300], mano: 'abierta' }} />
        </SalaJuntas>
        <Zzz x={220} y={820} s={1} />
        <g transform={`translate(560,1330) scale(0.26) rotate(${Math.sin(f / 5) * 8})`}><Estomago ojos={f > 70 ? 'feliz' : 'enojo'} boca={f > 70 ? 'sonrisa' : 'grande'} amasa={1} /></g>
      </Cam>
      <Reloj x={880} y={600} r={90} hora={11 + f / 8} ojos="sueño" />
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [27, P2, 'zoom'], [53, P3, 'destello'], [96, P4, 'barrido'], [166, P5, 'iris'], [219, P6, 'zoom'], [261, P7, 'empuje'], [298, P8, 'destello'],
  [344, P9, 'barrido'], [398, P10, 'zoom'], [435, P11, 'zoom'], [478, P12, 'iris'], [516, P13, 'barrido'], [557, P14, 'destello'], [622, P15, 'barrido'],
  [700, P16, 'empuje'], [735, P17, 'barrido'], [803, P18, 'iris'], [850, P19, 'fundido'], [906, P20, 'destello'], [974, P21, 'zoom'], [1029, P22, 'barrido'],
  [1085, P23, 'empuje'], [1136, P24, 'iris'], [1206, P25, 'barrido'], [1292, P26, 'destello'], [1357, P27, 'zoom'], [1443, P28, 'barrido'], [1498, P29, 'fundido'],
  [1536, P30, 'iris'], [1589, P31, 'barrido'], [1697, P32, 'destello'], [1733, P33, 'barrido'], [1805, P34, 'zoom'],
];
const CLAVES = ['tripas?', 'hambre:', 'limpieza.', 'junta,', 'silencio…', 'león.', 'nombre:', 'borborigmo.', 'tubo', 'gas.', 'suena.', 'vacío.', 'barrendero',
  'contracciones', 'sobras.', 'hora', 'motilina', 'amortigüe', 'tambor.', 'bueno:', 'apaga', 'dolor', 'médico.', 'panza', 'demasiado».'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
