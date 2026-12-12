/**
 * Tu ombligo esconde un ecosistema entero (2026-12-12, guion y pedido del usuario) — 50,2 s + remate
 * Protagonista: El Godín. Secundarias: la Dra. Lupe y Doña Rosa (cameo de la olla quemada).
 * Fuente: Belly Button Biodiversity (NC State, PLOS ONE 2012): 2 368 tipos de bacterias en ~60 ombligos (ver fuentes.md).
 * El ombligo se muestra en macro como un cráter en la piel con una selva y un vecindario de bacterias.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Bacteria, Cifra } from '../../lib/Utileria';
import { Bano, PlacaPetri, Lupa } from '../../lib/Escenas2';
import { Laboratorio, Microscopio, Cocina } from '../../lib/Lugares';
import tiempos from './tiempos.json';

export const TOTAL = 1559;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN: Rasgos = { ...REPARTO.oficinista, ropa: 'playera', color: '#ffc83d', colorS: '#e0a820', manga: 'corta', extras: [] };
const GODIN_BATA: Rasgos = { ...REPARTO.oficinista, ropa: 'albornoz', color: '#9ad0e8', colorS: '#78b0c8', color2: '#d8eef8', manga: 'larga', extras: [] };
const LUPE = REPARTO.doctora, ROSA = REPARTO.abuela;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const VERDES = ['#7ed957', '#3fb8a8', '#ffd23f', '#ff9ab0', '#8ab8ff'];

// ---------- utilería propia ----------
/** Piel en macro con el ombligo como cráter; children se dibujan dentro del cráter (centro 0,0) */
const Barriga: React.FC<{ rojo?: number; children?: React.ReactNode; r?: number }> = ({ rojo = 0, children, r = 380 }) => {
  const f = useCurrentFrame();
  const piel = rojo > 0 ? `rgb(${241},${Math.round(179 - rojo * 80)},${Math.round(138 - rojo * 70)})` : '#f1b38a';
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill={piel} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={-200 + rnd(i + 40) * 2400} r={4} fill="#dc9670" opacity={0.6} />)}
      {Array.from({ length: 14 }).map((_, i) => <path key={'p' + i} d={`M${-300 + rnd(i + 3) * 1700},${-200 + rnd(i + 9) * 2400} q10,-26 4,-44`} fill="none" stroke="#c88a60" strokeWidth={3} opacity={0.5} />)}
      <g transform="translate(540,1140)">
        {/* pliegues alrededor */}
        <ellipse rx={r + 90} ry={r * 0.72 + 70} fill="#dc9670" opacity={0.5} />
        <ellipse rx={r + 30} ry={r * 0.72 + 20} fill="#c87a5a" {...P} />
        <ellipse rx={r} ry={r * 0.72} fill="#6a3a2a" />
        <clipPath id={`crater${r}`}><ellipse rx={r} ry={r * 0.72} /></clipPath>
        <g clipPath={`url(#crater${r})`}>
          <ellipse cy={r * 0.15} rx={r * 0.95} ry={r * 0.6} fill="#3a5a2a" />
          {children}
        </g>
        <path d={`M${-r - 20},${-10} Q0,${-r * 0.95} ${r + 20},${-10}`} fill="none" stroke="#a85a3a" strokeWidth={30} opacity={0.6} />
        <ellipse rx={r + 30} ry={r * 0.72 + 20} fill="none" stroke={INK} strokeWidth={SW} />
      </g>
      {rojo > 0.3 && <ellipse cx={540} cy={1140} rx={r + 220} ry={r * 0.72 + 180} fill="#ff4a4a" opacity={0.18 * rojo + 0.05 * Math.sin(f / 4)} />}
    </g>
  );
};

/** Plantas de la selva */
const Selva: React.FC<{ o?: number; n?: number }> = ({ o = 1, n = 9 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, i) => {
        const x = -260 + i * (520 / (n - 1)), h = 120 + rnd(i) * 140;
        const sway = Math.sin(f / 12 + i) * 6;
        return (
          <g key={i} transform={`translate(${x},${190}) rotate(${sway})`}>
            <path d={`M0,0 L0,${-h}`} stroke="#3a7a2a" strokeWidth={10} />
            {[-1, 1].map((sg) => <path key={sg} d={`M0,${-h} q${sg * 70},-30 ${sg * 110},20 q${-sg * 50},-10 ${-sg * 110},-20 Z`} fill={i % 2 ? '#4ccf6a' : '#7ed957'} stroke={INK} strokeWidth={4} />)}
            <path d={`M0,${-h * 0.6} q${(i % 2 ? 1 : -1) * 60},-20 ${(i % 2 ? 1 : -1) * 90},14 Z`} fill="#36a852" stroke={INK} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

/** Edificio-hotel con ventanas de bacterias */
const Hotel: React.FC<{ x: number; y: number; s?: number; n?: number; guardia?: boolean }> = ({ x, y, s = 1, n = 12, guardia }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-520} width={400} height={520} fill="#c87a9a" {...P} />
      <rect x={-220} y={-560} width={440} height={50} fill="#a85a7a" {...P} />
      <circle cx={0} cy={-600} r={36} fill="#ffd23f" {...P} strokeWidth={5} opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 6))} />
      {Array.from({ length: n }).map((_, i) => {
        const cx = -130 + (i % 3) * 130, cy = -460 + Math.floor(i / 3) * 110;
        return (
          <g key={i}>
            <rect x={cx - 44} y={cy - 36} width={88} height={72} rx={8} fill="#ffe8a0" stroke={INK} strokeWidth={5} />
            <g opacity={pop(f, 5 + i * 3)}><Bacteria x={cx} y={cy + 6} s={0.36} c={VERDES[i % 5]} ojos="feliz" boca="sonrisa" seed={i} /></g>
          </g>
        );
      })}
      <rect x={-50} y={-110} width={100} height={110} rx={10} fill="#5a3a3a" {...P} />
      {guardia && <Bacteria x={110} y={-40} s={0.6} c="#3f7fe0" casco ojos="normal" boca="plana" />}
    </g>
  );
};

/** Hisopo gigante */
const Hisopo: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-8} y={-10} width={16} height={260} rx={8} fill="#f4f1ea" {...P} strokeWidth={4} />
    <ellipse cx={0} cy={-30} rx={28} ry={44} fill="#fff" {...P} strokeWidth={5} />
    {[[-10, -40], [8, -24], [-4, -12]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={6} fill={VERDES[i]} />)}
  </g>
);

/** Bacteria rara: con monóculo y sombrero de copa */
const Rara: React.FC<{ x: number; y: number; s?: number; c?: string; seed?: number }> = ({ x, y, s = 1, c = '#c8a0ff', seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 7 + seed) * 8}) scale(${s})`}>
      {Array.from({ length: 6 }).map((_, i) => { const a = (i / 6) * Math.PI * 2 + f / 20; return <path key={i} d={`M${Math.cos(a) * 60},${Math.sin(a) * 50} q${Math.cos(a) * 30},${Math.sin(a) * 30 - 10} ${Math.cos(a) * 50},${Math.sin(a) * 40}`} fill="none" stroke={INK} strokeWidth={5} />; })}
      <path d="M-70,0 Q-70,-60 0,-60 Q70,-60 70,0 Q60,40 0,56 Q-60,40 -70,0 Z" fill={c} {...P} />
      <circle cx={-22} cy={-8} r={10} fill={INK} /><circle cx={22} cy={-8} r={16} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={22} cy={-8} r={7} fill={INK} />
      <path d="M38,-8 Q50,20 40,40" fill="none" stroke="#ffd23f" strokeWidth={3} />
      <path d="M-14,22 Q0,30 14,22" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <rect x={-34} y={-130} width={68} height={70} fill="#2a2a3a" {...P} strokeWidth={5} /><rect x={-54} y={-66} width={108} height={14} rx={6} fill="#2a2a3a" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Olor (ondas verdes) */
const Olor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>{[-50, 0, 50].map((dx, i) => <path key={i} d={`M${dx},0 q-24,-30 0,-60 q24,-30 0,-66`} fill="none" stroke="#7a9a3a" strokeWidth={12} strokeLinecap="round" transform={`translate(0,${-((f * 2 + i * 20) % 60)})`} opacity={0.8} />)}</g>;
};

const Bocadillo: React.FC<{ x: number; y: number; s?: number; c?: string; signo?: string }> = ({ x, y, s = 1, c = '#fff', signo }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-100,-60 Q-100,-90 -70,-90 L70,-90 Q100,-90 100,-60 L100,20 Q100,50 70,50 L-20,50 L-50,90 L-46,50 L-70,50 Q-100,50 -100,20 Z" fill={c} {...P} />
    {signo ? <text x={0} y={10} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill={INK}>{signo}</text>
      : [-40, 0, 40].map((dx) => <circle key={dx} cx={dx} cy={-20} r={12} fill={INK} />)}
  </g>
);

const Burbujas: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 10 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, i) => { const p = (f / 50 + i / n) % 1; return <circle key={i} cx={x + (rnd(i) - 0.5) * 400 + Math.sin(f / 9 + i) * 20} cy={y - p * 400} r={10 + rnd(i + 3) * 18} fill="#fff" fillOpacity={0.3} stroke="#fff" strokeWidth={3} opacity={1 - p} />; })}</g>;
};

// =============== planos ===============
const P1: React.FC = () => { // Llevas una selva en la panza y ni sabías.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 94], [1100, 1140])} s={ip(f, [0, 25, 94], [0.75, 1.3, 1.45])}>
        <Barriga>
          <Selva o={pop(f, 10)} />
          {[0, 1, 2].map((i) => <Bacteria key={i} x={-150 + i * 150} y={60 + Math.sin(f / 5 + i) * 10} s={0.5 * pop(f, 25 + i * 6)} c={VERDES[i]} gorro ojos="feliz" boca="grande" seed={i} baila={0.5} />)}
        </Barriga>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Tu ombligo es el hotel favorito de miles de bacterias:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 100], [1060, 1100])} s={ip(f, [0, 100], [1.4, 1.3])}>
        <Barriga>
          <Selva n={6} />
          <Hotel x={0} y={200} s={0.55 * pop(f, 0)} />
        </Barriga>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // es cálido, húmedo y,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 61], [1.3, 1.4])}>
        <Barriga>
          <rect x={-400} y={-300} width={800} height={600} fill="#ffb04a" opacity={0.25} />
          <circle cx={-120} cy={-80} r={60 * pop(f, 0)} fill="#ffd23f" stroke={INK} strokeWidth={5} />
          {f > 15 && Array.from({ length: 8 }).map((_, i) => <path key={i} transform={`translate(${-200 + i * 60},${-60 + ((f * 4 + i * 37) % 240)})`} d="M0,-14 Q10,0 10,6 A10,10 0 0 1 -10,6 Q-10,0 0,-14 Z" fill="#9ad8f0" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 3 }).map((_, i) => <Bacteria key={i} x={60 + i * 80} y={120} s={0.4} c={VERDES[i + 1]} ojos="feliz" boca="sonrisa" seed={i} />)}
        </Barriga>
      </Cam>
      {f > 5 && <Cifra x={540} y={720} texto="37°" s={0.6 * pop(f, 5)} />}
    </Stage>
  );
};

const P4: React.FC = () => { // seamos honestos, nadie lo lava bien.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 86], [520, 560])} cy={1080} s={ip(f, [0, 86], [1.05, 1.15])}>
        <Bano lavaboY={1600}>
          <Burbujas x={540} y={1300} />
          <Persona r={GODIN_BATA} x={540} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.6, mira: [0, -0.5] }}
            brazoI={{ e: [-230, 60], m: [-120, -40 + Math.sin(f / 4) * 30], mano: 'abierta' }} brazoD={{ e: [230, 60], m: [140, -20 - Math.sin(f / 4) * 30], mano: 'abierta' }} />
          {f > 30 && <g transform={`translate(540,${1580 - pop(f, 30) * 40})`}><Bacteria x={0} y={0} s={0.5} c="#7ed957" ojos="feliz" boca="grande" /></g>}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Científicos revisaron ombligos de voluntarios
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 100], [520, 560])} cy={1100} s={ip(f, [0, 100], [1.0, 1.1])}>
        <Laboratorio>
          <Microscopio x={200} y={1150} s={0.75} />
          <Persona r={LUPE} x={560} y={1380} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.4] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [260, -80], mano: 'puño' }} />
          <Hisopo x={560 + 0.78 * 260} y={1380 + 0.78 * -80 - 20} r={10 + Math.sin(f / 6) * 8} s={1.1} />
          {[0, 1, 2, 3].map((i) => <PlacaPetri key={i} x={850 + (i % 2) * 120} y={1500 + Math.floor(i / 2) * 50} s={0.35 * pop(f, 30 + i * 8)} seed={i} />)}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y encontraron miles de tipos de bacterias viviendo ahí,
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [5, 65], [0, 2368]));
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 77], [1.15, 1.0])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#1a2a3a" />
        <PlacaPetri x={540} y={1180} s={2.0} n={24} seed={3} brillo={1} />
        {Array.from({ length: 12 }).map((_, i) => <Bacteria key={i} x={300 + (i % 4) * 160 + Math.sin(f / 6 + i) * 8} y={1040 + Math.floor(i / 4) * 130} s={0.35 * pop(f, 10 + i * 3)} c={VERDES[i % 5]} ojos="feliz" boca="sonrisa" seed={i} baila={0.4} />)}
      </Cam>
      <Cifra x={540} y={720} texto={n.toLocaleString('es-MX')} s={0.65 * pop(f, 2)} />
    </Stage>
  );
};

const P7: React.FC = () => { // algunas tan raras que casi no se ven en otra parte del cuerpo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 121], [1.0, 1.12])}>
        <Barriga>
          <Selva n={7} />
          <Rara x={-120} y={60} s={0.9 * pop(f, 5)} />
          <Rara x={140} y={100} s={0.7 * pop(f, 25)} c="#ffb04a" seed={2} />
        </Barriga>
        <Lupa x={lin(f, [20, 110], [380, 640])} y={1160 + Math.sin(f / 8) * 30} s={1.2} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} transform={`translate(${300 + i * 120},${900 + Math.sin(f / 5 + i) * 20}) scale(${0.5 * Math.abs(Math.sin(f / 8 + i))})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff6a0" stroke={INK} strokeWidth={4} />)}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // La buena noticia: la mayoría son inofensivas y hasta te protegen, ocupando el espacio
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 169], [1.2, 1.35])}>
        <Barriga>
          <Selva n={6} />
          {Array.from({ length: 9 }).map((_, i) => <Bacteria key={i} x={-240 + (i % 5) * 120 + (i > 4 ? 60 : 0)} y={20 + Math.floor(i / 5) * 110} s={0.42 * pop(f, i * 8)} c={VERDES[i % 5]} ojos="feliz" boca="sonrisa" seed={i} casco={f > 90 && i % 2 === 0} />)}
        </Barriga>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // antes de que lleguen las malas, como vecinos que cuidan el edificio.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 106], [1060, 1100])} s={ip(f, [0, 106], [1.05, 1.0])}>
        <Barriga r={440}>
          <Hotel x={0} y={240} s={0.72} guardia />
          {[0, 1].map((i) => {
            const x = f < 50 ? lin(f, [0, 50], [-460, -170]) : lin(f, [50, 70], [-170, -480]);
            return <Bacteria key={i} x={x - i * 90} y={150 + i * 40} s={0.55} c="#9a4ac8" ojos={f < 50 ? 'enojo' : 'susto'} boca={f < 50 ? 'grande' : 'o'} seed={i} />;
          })}
        </Barriga>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // La mala: si tu ombligo huele raro o se pone rojo,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 118], [1.0, 1.15])}>
        <Barriga rojo={ip(f, [55, 95], [0, 1])}>
          <Selva n={6} o={0.6} />
        </Barriga>
        {f > 20 && <Olor x={540} y={830} s={1.2 * pop(f, 20)} />}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // la fiesta se salió de control.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={1140 + sy} s={1.35}>
        <Barriga rojo={1}>
          <circle cx={0} cy={-120} r={40} fill="#c8ccd8" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0,-120 L${Math.cos(i + f / 5) * 400},${Math.sin(i + f / 5) * 300}`} stroke={['#ff5aa0', '#ffd23f', '#6ec8ff'][i % 3]} strokeWidth={12} opacity={0.35} />)}
          {Array.from({ length: 7 }).map((_, i) => <Bacteria key={i} x={-240 + i * 80} y={60 + (i % 2) * 60} s={0.45} c={i % 3 ? '#9a4ac8' : '#7ed957'} ojos={i % 2 ? 'enojo' : 'feliz'} boca="grande" seed={i} baila={1.4} flor={i === 3} />)}
        </Barriga>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // ¿La solución? Agua y jabón suave en la ducha,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 83], [1.05, 1.15])}>
        <Bano lavaboY={1600}>
          {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={300 + i * 35} y1={480 + ((f * 18 + i * 50) % 300)} x2={300 + i * 35} y2={520 + ((f * 18 + i * 50) % 300)} stroke="#9ad8f0" strokeWidth={6} strokeLinecap="round" />)}
          <Burbujas x={540} y={1350} n={14} />
          <Persona r={GODIN_BATA} x={540} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.8] }}
            brazoI={abajoI} brazoD={{ e: [200, 240], m: [60, 330 + Math.sin(f / 3) * 12], mano: 'abierta' }} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // sin tallar como si fuera una olla quemada.
  const f = useCurrentFrame();
  const t = Math.sin(f * 1.3);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 78], [1.1, 1.2])}>
        <Cocina>
          <Persona r={ROSA} x={430} y={1260} s={0.82} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [1, 0.6] }}
            brazoI={abajoI} brazoD={{ e: [230, 200], m: [300 + t * 50, 330], mano: 'puño' }} />
          <g transform="translate(780,1480)">
            <path d="M-130,-60 L130,-60 L110,60 Q0,80 -110,60 Z" fill="#3a3a48" {...P} />
            <rect x={-150} y={-76} width={300} height={24} rx={10} fill="#5a5a6a" stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 60},-90 q-20,-40 0,-80`} fill="none" stroke="#5a5a5a" strokeWidth={14} strokeLinecap="round" opacity={0.5} transform={`translate(0,${-((f * 2 + i * 20) % 40)})`} />)}
          </g>
          <rect x={720 + t * 50} y={1380} width={90} height={50} rx={10} fill="#7ed957" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${760 + t * 50},1380 l${(rnd(i + Math.floor(f / 3)) - 0.5) * 120},-${40 + rnd(i) * 40}`} stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" />)}
          {f > 45 && <path d="M640,1250 L900,1520 M900,1250 L640,1520" stroke="#ff3a4a" strokeWidth={22} strokeLinecap="round" opacity={pop(f, 45)} />}
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Así que la próxima vez que te veas el ombligo, saluda:
  const f = useCurrentFrame();
  const saluda = f > 75;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 101], [1.05, 1.2])}>
        <Bano lavaboY={1640}>
          <Persona r={GODIN} x={540} y={1260} s={0.85} cabeza={{ boca: saluda ? 'grande' : 'o', cejas: 'arriba', mira: [0, 1] }} cabezaDy={20}
            brazoI={abajoI} brazoD={saluda ? { e: [230, 60], m: [260 + Math.sin(f / 2) * 30, -60], mano: 'abierta' } : abajoD} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // hay todo un vecindario viviendo ahí.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 67], [1.0, 1.25])}>
        <Barriga r={420}>
          {[-220, -80, 70, 210].map((x, i) => (
            <g key={i} transform={`translate(${x},${170})`}>
              <rect x={-55} y={-110} width={110} height={110} fill={['#ffe8b8', '#bfe3f5', '#ffd0e0', '#d8f0b8'][i]} stroke={INK} strokeWidth={5} />
              <path d="M-70,-110 L0,-170 L70,-110 Z" fill={['#e8453a', '#3f7fe0', '#8a7ae0', '#36a852'][i]} stroke={INK} strokeWidth={5} />
              <Bacteria x={0} y={-50 - Math.abs(Math.sin(f / 4 + i)) * 20} s={0.32} c={VERDES[i]} ojos="feliz" boca="grande" seed={i} />
            </g>
          ))}
        </Barriga>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // ¿Cuándo fue la última vez que te lo lavaste en serio?
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 135], [1100, 1020, 1000])} s={ip(f, [0, 30, 135], [1.0, 1.3, 1.35])}>
        <Bano lavaboY={1640}>
          <Persona r={GODIN} x={540} y={1300} s={0.88} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [-0.6, 0.3], sudor: 1 }}
            brazoI={abajoI} brazoD={{ e: [230, 60], m: [150, -60], mano: 'abierta' }} />
          <Bocadillo x={250} y={940} s={0.7 * pop(f, 10)} signo="?" />
        </Bano>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [94, P2, 'zoom'], [194, P3, 'destello'], [255, P4, 'barrido'], [341, P5, 'barrido'], [441, P6, 'iris'],
  [518, P7, 'zoom'], [639, P8, 'fundido'], [808, P9, 'barrido'], [914, P10, 'zoom'], [1032, P11, 'destello'],
  [1095, P12, 'barrido'], [1178, P13, 'barrido'], [1256, P14, 'empuje'], [1357, P15, 'zoom'], [1424, P16, 'destello'],
];
const CLAVES = ['selva', 'hotel', 'húmedo', 'lava', 'voluntarios', 'miles', 'raras', 'protegen', 'vecinos', 'rojo', 'fiesta', 'jabón', 'olla', 'saluda', 'vecindario', 'serio'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
