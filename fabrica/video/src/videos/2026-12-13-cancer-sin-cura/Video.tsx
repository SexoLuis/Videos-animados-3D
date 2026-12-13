/**
 * ¿Cómo funciona el cáncer y por qué no tiene una sola cura? (2026-12-13, pedido del usuario) — 50,1 s + remate
 * Receta «ilustrativa»: 26 planos, cada trozo de frase con su ilustración; infografías a color con piezas de lib/Cancer.tsx.
 * v2 (pedido: explicación más ilustrativa y con zoom): zooms extremos de Leo a la célula, al ADN y al tumor; la célula como carrito
 * con freno y acelerador; daño por sol y tabaco; batalla de tratamientos dentro del tejido; sin tarjetas blancas.
 * v3 (pedido: «lo más realista que puedas sin dejar de ser cartoon»): células semirrealistas (degradado, textura, membrana doble,
 * mitocondrias con crestas, núcleo con cromatina y nucléolos; las de cáncer con núcleo enorme e irregular), ADN con volumen,
 * tumor con vasos (angiogénesis), macrófagos de lib/Histologia y fondo con profundidad de campo.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Leo (con la Dra. Lupe).
 * Datos: NCI (cambios genéticos, heterogeneidad tumoral, resistencia previa y adquirida, combinaciones), ICR y Worldwide Cancer Research.
 */
import React, { useId } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Pastilla } from '../../lib/Intimo';
import { Consultorio, Sala, Sillon, TejidoCuerpo, Playa } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout, MacrofagoR } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache, LupaZoom, COL } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1556;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora;
const LEO_PLAYA: Rasgos = { ...LEO, ropa: 'playera', color: '#ffb04a', colorS: '#e8903a', manga: 'corta', extras: [] };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const COLORES = ['#9a4ac8', '#e8505b', '#3fb8a8', '#ff9a3c', '#3f9fe0', '#7ed957', '#f59ac0', '#c8a03a'];

// ======================= utilería =======================
/** Disfraz sobre una célula: k = 0 bigote, 1 lentes, 2 sombrero, 3 peluca */
const Disfraz: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {k % 4 === 0 && <path d="M-50,18 Q-26,2 0,16 Q26,2 50,18 Q30,36 0,26 Q-30,36 -50,18 Z" fill="#1a1218" stroke={INK} strokeWidth={4} />}
    {k % 4 === 1 && <g><circle cx={-26} cy={-8} r={24} fill="#bfe3f5" fillOpacity={0.5} stroke={INK} strokeWidth={7} /><circle cx={26} cy={-8} r={24} fill="#bfe3f5" fillOpacity={0.5} stroke={INK} strokeWidth={7} /><path d="M-2,-8 L2,-8" stroke={INK} strokeWidth={7} /></g>}
    {k % 4 === 2 && <g transform="translate(0,-70)"><rect x={-56} y={-70} width={112} height={74} rx={8} fill="#2a2a38" {...P} /><rect x={-90} y={0} width={180} height={18} rx={9} fill="#2a2a38" {...P} strokeWidth={5} /><rect x={-56} y={-16} width={112} height={14} fill="#e8505b" /></g>}
    {k % 4 === 3 && <path d="M-80,-40 Q-90,-110 0,-110 Q90,-110 80,-40 Q60,-80 0,-76 Q-60,-80 -80,-40 Z" fill="#ffd23f" {...P} />}
  </g>
);

/** Pedal de freno (rojo) o acelerador (verde); roto: el pedal cuelga y salta un resorte */
const Pedal: React.FC<{ x: number; y: number; s?: number; tipo: 'freno' | 'acel'; pisa?: number; roto?: number }> = ({ x, y, s = 1, tipo, pisa = 0, roto = 0 }) => {
  const c = tipo === 'freno' ? '#ff3a4a' : '#3fb85a';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-20} y={-260} width={40} height={180} fill="#8a8aa0" stroke={INK} strokeWidth={6} transform={`rotate(${roto * 50},0,-260)`} />
      <g transform={`rotate(${-pisa * 14 + roto * 50},0,-260)`}>
        <rect x={-90} y={-90} width={180} height={tipo === 'freno' ? 120 : 200} rx={20} fill={c} {...P} />
        {[0, 1, 2].map((k) => <rect key={k} x={-64} y={-66 + k * 34} width={128} height={14} rx={7} fill="#000" opacity={0.25} />)}
      </g>
      {roto > 0.3 && <path d={`M60,-200 q30,-20 0,-40 q-30,-20 0,-40 q30,-20 0,-40`} fill="none" stroke="#c8ccd8" strokeWidth={10} strokeLinecap="round" transform={`translate(${roto * 80},${-roto * 60}) rotate(${roto * 90})`} />}
    </g>
  );
};

/** Dado de 1-6 */
const Dado: React.FC<{ x: number; y: number; s?: number; r?: number; n: number }> = ({ x, y, s = 1, r = 0, n }) => {
  const pts: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-40, -40], [40, 40]], 3: [[-40, -40], [0, 0], [40, 40]], 4: [[-40, -40], [40, -40], [-40, 40], [40, 40]],
    5: [[-40, -40], [40, -40], [0, 0], [-40, 40], [40, 40]], 6: [[-40, -45], [40, -45], [-40, 0], [40, 0], [-40, 45], [40, 45]] };
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-90} y={-90} width={180} height={180} rx={34} fill="#fff" {...P} />
      {(pts[((n - 1) % 6) + 1] ?? []).map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill={n === 1 ? '#ff3a4a' : INK} />)}
      <ellipse cx={-44} cy={-60} rx={30} ry={10} fill="#fff" opacity={0.8} />
    </g>
  );
};

/** Llave mágica «cura única» */
const Llave: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <circle r={110} fill={COL} opacity={0.25 + 0.1 * Math.sin(f / 4)} />
      <circle cx={-70} cy={0} r={60} fill={COL} {...P} />
      <circle cx={-70} cy={0} r={24} fill="#fff8d8" stroke={INK} strokeWidth={5} />
      <rect x={-14} y={-18} width={170} height={36} rx={10} fill={COL} {...P} />
      <rect x={110} y={14} width={24} height={44} fill={COL} stroke={INK} strokeWidth={5} />
      <rect x={70} y={14} width={24} height={30} fill={COL} stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Cigarro apagado con humo enojado (para «el tabaco») */
const Cigarro: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(-12)`}>
      <rect x={-260} y={-34} width={380} height={68} rx={10} fill="#fff" {...P} />
      <rect x={120} y={-34} width={120} height={68} rx={10} fill="#e8a05a" {...P} />
      <rect x={-290} y={-34} width={40} height={68} rx={8} fill="#ff7a3c" {...P} />
      {[0, 1, 2].map((k) => { const p = ((f / 30 + k / 3) % 1); return <circle key={k} cx={-300 - p * 40} cy={-60 - p * 260} r={40 + p * 50} fill="#a8a8b8" opacity={0.7 * (1 - p)} stroke={INK} strokeWidth={4} />; })}
      <g transform={`translate(-330,${-250 + Math.sin(f / 5) * 10})`}><circle r={80} fill="#8a8a9a" {...P} /><Ojitos y={-6} sep={26} r={14} tipo="enojo" piel="#8a8a9a" /><Boquita y={34} tipo="grande" w={28} /></g>
    </g>
  );
};

/** Confeti */
const Confeti: React.FC<{ f0?: number }> = ({ f0 = 0 }) => {
  const f = useCurrentFrame() - f0;
  if (f < 0) return null;
  return <g>{Array.from({ length: 40 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={460 + ((f * (6 + rnd(i + 2) * 6) + rnd(i + 5) * 300) % 1300)} width={22} height={12} fill={COLORES[i % COLORES.length]} transform={`rotate(${f * 8 + i * 40},${rnd(i) * 1080},${460 + ((f * (6 + rnd(i + 2) * 6)) % 1300)})`} />)}</g>;
};

// ======================= v3: células «realistas sin dejar de ser cartoon» =======================
const uidR = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');
const PALETA = ['#b06ad0', '#d0609a', '#8a5ad8', '#c8507a', '#a070c0', '#e07090', '#7a60c8', '#c890e0'];

/** Contorno suave (curvas cuadráticas) de una célula con N puntos e irregularidad */
const contorno = (N: number, R: number, irr: number, seed: number, f: number, sx = 1, sy = 1) => {
  const pts = Array.from({ length: N }).map((_, k) => {
    const a = (k / N) * Math.PI * 2;
    const r = R * (1 + (rnd(seed * 31 + k) - 0.5) * irr) + Math.sin(f / 14 + k * 1.7 + seed) * R * 0.04;
    return [Math.cos(a) * r * sx, Math.sin(a) * r * sy] as [number, number];
  });
  const mid = (i: number) => { const [ax, ay] = pts[i % N], [bx, by] = pts[(i + 1) % N]; return `${((ax + bx) / 2).toFixed(1)},${((ay + by) / 2).toFixed(1)}`; };
  return `M${mid(N - 1)} ` + pts.map(([px, py], k) => `Q${px.toFixed(1)},${py.toFixed(1)} ${mid(k)}`).join(' ') + ' Z';
};

/** Célula semirrealista: citoplasma con degradado y textura, membrana doble, mitocondrias con crestas, retículo,
 * núcleo con cromatina y nucléolos, sombra proyectada y brillo; con ojitos cartoon. */
const CelulaR: React.FC<{ x: number; y: number; s?: number; seed?: number; base: string; nucleo: string; tamN?: number; nucleolos?: number; irr?: number; irrN?: number;
  ojos?: 'feliz' | 'normal' | 'susto' | 'enojo' | 'sueño' | 'cerrados'; boca?: 'sonrisa' | 'o' | 'plana' | 'triste' | 'grande'; gris?: number; sx?: number; sy?: number; lite?: boolean; children?: React.ReactNode }> =
  ({ x, y, s = 1, seed = 0, base, nucleo, tamN = 0.34, nucleolos = 1, irr = 0.12, irrN = 0.08, ojos = 'feliz', boca = 'sonrisa', gris = 0, sx = 1, sy = 1, lite = false, children }) => {
    const f = useCurrentFrame();
    const id = 'cr' + uidR(useId());
    const b = mix(base, '#9a96a2', gris), n = mix(nucleo, '#5a5664', gris);
    const d = contorno(16, 100, irr, seed, f, sx, sy * 0.92);
    const dn = contorno(12, 100 * tamN * 1.5, irrN, seed + 7, f, 1, 0.9);
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={1 - gris * 0.35}>
        <defs>
          <radialGradient id={id + 'g'} cx="38%" cy="32%" r="72%"><stop offset="0" stopColor={mix(b, '#ffffff', 0.6)} /><stop offset="0.55" stopColor={b} /><stop offset="1" stopColor={mix(b, '#1a0a20', 0.4)} /></radialGradient>
          <radialGradient id={id + 'n'} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor={mix(n, '#ffffff', 0.35)} /><stop offset="1" stopColor={mix(n, '#10041a', 0.45)} /></radialGradient>
          {!lite && <filter id={id + 'k'} x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx={6} dy={12} stdDeviation={7} floodColor="#000" floodOpacity={0.45} /></filter>}
          {!lite && <filter id={id + 'l'} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={3} seed={seed + 5} result="t" />
            <feDiffuseLighting in="t" surfaceScale={3} lightingColor="#fff" result="luz"><feDistantLight azimuth={225} elevation={50} /></feDiffuseLighting>
            <feComposite in="luz" in2="SourceAlpha" operator="in" />
          </filter>}
          <clipPath id={id + 'c'}><path d={d} /></clipPath>
        </defs>
        <g filter={lite ? undefined : `url(#${id}k)`}><path d={d} fill={`url(#${id}g)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
        <g clipPath={`url(#${id}c)`}>
          {!lite && <path d={d} fill="#fff" filter={`url(#${id}l)`} opacity={0.28} style={{ mixBlendMode: 'multiply' }} />}
          {/* retículo endoplásmico */}
          {[0, 1, 2].map((k) => <path key={'r' + k} d={`M${-70 + k * 8},${-6 + k * 14} q20,-14 40,0 q20,14 40,0 q20,-14 40,0`} fill="none" stroke={mix(b, '#5a1a3a', 0.45)} strokeWidth={4} opacity={0.45} transform={`rotate(${-30 + k * 6})`} />)}
          {/* mitocondrias */}
          {[[-52, 40, 20], [56, -46, -30], [-20, -62, 10]].slice(0, lite ? 1 : 3).map(([mx, my, mr], k) => (
            <g key={'m' + k} transform={`translate(${mx},${my}) rotate(${mr + Math.sin(f / 10 + k) * 6})`}>
              <ellipse rx={22} ry={11} fill="#ff9a6a" stroke={INK} strokeWidth={3} />
              <path d="M-14,0 l5,-6 l5,12 l5,-12 l5,12 l5,-6" fill="none" stroke="#a8402a" strokeWidth={2.5} />
            </g>
          ))}
          {/* membrana interna (doble capa) */}
          <path d={d} fill="none" stroke="#fff" strokeWidth={3} opacity={0.45} transform="scale(0.93)" />
          {/* núcleo */}
          <g transform={`translate(${22 * (1 - tamN)},${24 * (1 - tamN) + 6})`}>
            <path d={dn} fill={`url(#${id}n)`} stroke={INK} strokeWidth={4} />
            <path d={dn} fill="none" stroke="#fff" strokeWidth={2} opacity={0.35} transform="scale(0.88)" />
            {Array.from({ length: lite ? 3 : 9 }).map((_, k) => <circle key={'c' + k} cx={(rnd(seed + k * 3) - 0.5) * 100 * tamN * 1.6} cy={(rnd(seed + k * 5) - 0.5) * 100 * tamN * 1.3} r={3 + rnd(k + seed) * 4} fill={mix(n, '#10041a', 0.6)} opacity={0.6} />)}
            {Array.from({ length: nucleolos }).map((_, k) => <circle key={'nu' + k} cx={(k - (nucleolos - 1) / 2) * 22} cy={-6 + (k % 2) * 12} r={8 + (k === 0 ? 3 : 0)} fill="#3a0a4a" stroke={INK} strokeWidth={2} />)}
          </g>
        </g>
        <ellipse cx={-38} cy={-52} rx={26} ry={12} fill="#fff" opacity={0.55} transform="rotate(-25,-38,-52)" />
        <circle cx={-62} cy={-30} r={5} fill="#fff" opacity={0.7} />
        <Ojitos y={-18} sep={30} r={16} tipo={ojos} piel={b} />
        {ojos === 'enojo' && <path d="M-58,-46 L-16,-32 M58,-46 L16,-32" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
        <Boquita y={22} tipo={boca} w={26} />
        {gris > 0.5 && [0, 1, 2, 3].map((k) => <circle key={'ap' + k} cx={Math.cos(k * 1.7) * 112} cy={Math.sin(k * 1.7) * 92} r={14 - k * 2} fill={b} stroke={INK} strokeWidth={4} />)}
        {children}
      </g>
    );
  };

/** Célula sana (epitelial rosada, núcleo pequeño y ordenado) */
const Sana: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, seed = 0, ojos = 'feliz' }) => (
  <CelulaR x={x} y={y} s={s} seed={seed} base="#f6a8bc" nucleo="#a070c8" tamN={0.3} nucleolos={1} irr={0.1} ojos={ojos} boca={ojos === 'susto' ? 'o' : 'sonrisa'} />
);

/** Célula de cáncer: forma irregular con vesículas, núcleo enorme y oscuro (hipercromático), varios nucléolos */
const CelulaMala: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'enojo' | 'susto' | 'normal' | 'sueño'; boca?: 'plana' | 'triste' | 'o' | 'grande' | 'sonrisa'; flaca?: number; estira?: number }> =
  ({ x, y, s = 1, seed = 0, ojos = 'enojo', boca = 'grande', flaca = 0, estira = 0 }) => (
    <CelulaR x={x} y={y} s={s * (1 - flaca * 0.2)} seed={seed + 3} base={flaca > 0.5 ? '#c0a0d0' : '#a868cc'} nucleo="#4a1a6a" tamN={0.5} nucleolos={3} irr={0.5} irrN={0.35}
      ojos={ojos} boca={boca} sx={1 + estira * 0.5} sy={1 - estira * 0.25} />
  );

/** Célula de cáncer con color/forma variable; casco = resistente; gris = muerta (apoptosis) */
const Mutante: React.FC<{ x: number; y: number; s?: number; seed: number; c?: string; casco?: boolean; gris?: number; picos?: number }> = ({ x, y, s = 1, seed, c, casco = false, gris = 0 }) => {
  const col = c ?? PALETA[Math.floor(rnd(seed + 11) * PALETA.length)];
  return (
    <CelulaR x={x} y={y} s={s} seed={seed} base={col} nucleo="#3a0e58" tamN={0.42 + rnd(seed) * 0.12} nucleolos={2 + Math.floor(rnd(seed + 2) * 2)} irr={0.4 + rnd(seed + 4) * 0.3} irrN={0.3}
      ojos={gris > 0.5 ? 'cerrados' : 'enojo'} boca={gris > 0.5 ? 'triste' : 'grande'} gris={gris} lite={s < 0.4}>
      {casco && <g transform="translate(0,-86)">
        <path d="M-74,14 Q-74,-56 0,-58 Q74,-56 74,14 Z" fill="#8a9ab8" {...P} />
        <path d="M-60,-10 Q0,-46 50,-20" fill="none" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
        <path d="M-84,14 L84,14" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      </g>}
    </CelulaR>
  );
};

/** Célula grande en corte (semirrealista): envoltura nuclear con poros, nucléolo, retículo rugoso con ribosomas,
 * aparato de Golgi, mitocondrias con crestas y vesículas */
const CelulaGrande: React.FC<{ x: number; y: number; s?: number; mala?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const f = useCurrentFrame();
  const id = 'cg' + uidR(useId());
  const d = contorno(24, 420, 0.06, 2, f, 1, 0.88);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <radialGradient id={id + 'g'} cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#ffeef2" /><stop offset="0.6" stopColor="#f8c4d0" /><stop offset="1" stopColor="#d88aa0" /></radialGradient>
        <radialGradient id={id + 'n'} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#d8a8e8" /><stop offset="1" stopColor="#7a3a9a" /></radialGradient>
        <filter id={id + 'k'} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx={8} dy={16} stdDeviation={10} floodColor="#000" floodOpacity={0.45} /></filter>
        <clipPath id={id + 'c'}><path d={d} /></clipPath>
      </defs>
      <g filter={`url(#${id}k)`}><path d={d} fill={`url(#${id}g)`} stroke={INK} strokeWidth={10} /></g>
      <g clipPath={`url(#${id}c)`}>
        <path d={d} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} transform="scale(0.96)" />
        {/* retículo rugoso con ribosomas */}
        {[0, 1, 2, 3].map((k) => <g key={'re' + k}>
          <path d={`M${-330 + k * 20},${60 + k * 38} q50,-30 100,0 q50,30 100,0 q50,-30 100,0`} fill="none" stroke="#c8607a" strokeWidth={10} strokeLinecap="round" />
          {Array.from({ length: 8 }).map((_, j) => <circle key={j} cx={-320 + k * 20 + j * 40} cy={52 + k * 38 + (j % 2 ? 14 : -6)} r={4} fill="#5a1a3a" />)}
        </g>)}
        {/* aparato de Golgi */}
        {[0, 1, 2, 3].map((k) => <path key={'go' + k} d={`M${120},${150 + k * 22} q80,-40 170,0`} fill="none" stroke={INK} strokeWidth={16 - k} strokeLinecap="round" />)}
        {[0, 1, 2, 3].map((k) => <path key={'gi' + k} d={`M${120},${150 + k * 22} q80,-40 170,0`} fill="none" stroke="#ffb04a" strokeWidth={9 - k} strokeLinecap="round" />)}
        {/* mitocondrias */}
        {[[200, -150, 20], [250, 30, -30], [-220, 200, 50], [40, 250, 0], [-300, -60, 70]].map(([ox, oy, r], i) => (
          <g key={i} transform={`translate(${ox},${oy + Math.sin(f / 8 + i) * 5}) rotate(${r})`}>
            <ellipse rx={60} ry={28} fill="#ff9a6a" stroke={INK} strokeWidth={5} />
            <ellipse rx={50} ry={19} fill="#ffc8a0" />
            <path d="M-44,0 l9,-14 l9,28 l9,-28 l9,28 l9,-28 l9,28 l9,-14" fill="none" stroke="#c8502a" strokeWidth={4} strokeLinejoin="round" />
          </g>
        ))}
        {/* vesículas */}
        {Array.from({ length: 7 }).map((_, i) => <circle key={'v' + i} cx={(rnd(i + 40) - 0.5) * 620} cy={(rnd(i + 50) - 0.5) * 520} r={10 + rnd(i) * 10} fill="#fff6f8" stroke={INK} strokeWidth={3} />)}
        {/* núcleo con envoltura y poros */}
        <g transform="translate(-130,-90)">
          <ellipse rx={130} ry={110} fill={`url(#${id}n)`} stroke={INK} strokeWidth={7} />
          <ellipse rx={118} ry={98} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
          {Array.from({ length: 14 }).map((_, k) => { const a = (k / 14) * Math.PI * 2; return <circle key={k} cx={Math.cos(a) * 124} cy={Math.sin(a) * 104} r={5} fill="#f8c4d0" stroke={INK} strokeWidth={2} />; })}
          {Array.from({ length: 16 }).map((_, k) => <circle key={'ch' + k} cx={(rnd(k + 60) - 0.5) * 180} cy={(rnd(k + 70) - 0.5) * 140} r={5 + rnd(k) * 6} fill="#5a2a78" opacity={0.55} />)}
          <circle cx={20} cy={-20} r={30} fill="#4a1a6a" stroke={INK} strokeWidth={4} />
          <ellipse cx={-50} cy={-50} rx={30} ry={12} fill="#fff" opacity={0.35} />
        </g>
      </g>
      <ellipse cx={-200} cy={-260} rx={90} ry={26} fill="#fff" opacity={0.45} transform="rotate(-25,-200,-260)" />
      {children}
    </g>
  );
};

/** Fondo con profundidad de campo: células desenfocadas detrás */
const TejidoBase: React.FC = () => {
  const f = useCurrentFrame();
  const id = 'tb' + uidR(useId());
  return (
    <g>
      <defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9} /></filter>
        <radialGradient id={id + 'g'} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffd0dc" /><stop offset="1" stopColor="#c86a88" /></radialGradient></defs>
      <g filter={`url(#${id})`} opacity={0.75}>
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`translate(${(i % 4) * 300 + (Math.floor(i / 4) % 2) * 150 - 40},${520 + Math.floor(i / 4) * 330 + Math.sin(f / 10 + i) * 6})`}>
            <ellipse rx={130} ry={110} fill={`url(#${id}g)`} />
            <circle cx={20} cy={20} r={40} fill="#8a4a9a" opacity={0.6} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** ADN semirrealista: dos cadenas como tubos con volumen (sombra + brillo), pares de bases A-T / G-C a dos colores,
 * las cadenas de atrás más oscuras. tramos: zona roja (frenos) y verde (aceleradores); marcas = errores; roto = rayo */
const ADN: React.FC<{ x: number; y: number; w?: number; s?: number; tramos?: boolean; marcas?: number; roto?: number }> = ({ x, y, w = 900, s = 1, tramos = false, marcas = 0, roto = 0 }) => {
  const f = useCurrentFrame();
  const n = 60;
  const a = (i: number) => (i / n) * Math.PI * 4 + f / 8;
  const xs = (i: number) => -w / 2 + (i / n) * w;
  const tubo = (sg: number, delante: boolean) => {
    const segs: React.ReactNode[] = [];
    for (let i = 0; i < n; i++) {
      const z = Math.cos(a(i)) * sg; // >0 delante
      if ((z > 0) !== delante) continue;
      const d = `M${xs(i).toFixed(1)},${(Math.sin(a(i)) * 90 * sg).toFixed(1)} L${xs(i + 1).toFixed(1)},${(Math.sin(a(i + 1)) * 90 * sg).toFixed(1)}`;
      const c = sg > 0 ? '#3f8fe0' : '#e86a9a';
      segs.push(<g key={i}>
        <path d={d} stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d={d} stroke={delante ? c : mix(c, '#1a1030', 0.45)} strokeWidth={22} strokeLinecap="round" />
        <path d={d} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={delante ? 0.55 : 0.15} transform="translate(0,-6)" />
      </g>);
    }
    return segs;
  };
  const errores = [0.12, 0.3, 0.52, 0.7, 0.86, 0.22, 0.62];
  const bases = ['#ff7a5a', '#ffd23f', '#3fb8a8', '#9a8ae0'];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={150} rx={w / 2} ry={24} fill="#000" opacity={0.2} />
      {tubo(1, false)}{tubo(-1, false)}
      {Array.from({ length: n }).map((_, i) => {
        if (i % 2) return null;
        const y1 = Math.sin(a(i)) * 90, k = i / n;
        const tr = tramos ? (k < 0.4 ? '#ff3a4a' : k > 0.6 ? '#3fb85a' : null) : null;
        const c1 = tr ?? bases[(i / 2) % 4 | 0], c2 = tr ? mix(tr, '#ffffff', 0.35) : bases[3 - ((i / 2) % 4 | 0)];
        return <g key={'b' + i}>
          <line x1={xs(i)} x2={xs(i)} y1={y1} y2={-y1} stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <line x1={xs(i)} x2={xs(i)} y1={y1} y2={0} stroke={c1} strokeWidth={10} strokeLinecap="round" />
          <line x1={xs(i)} x2={xs(i)} y1={0} y2={-y1} stroke={c2} strokeWidth={10} strokeLinecap="round" />
        </g>;
      })}
      {tubo(1, true)}{tubo(-1, true)}
      {errores.slice(0, Math.floor(marcas)).map((e, i) => <Tache key={i} x={-w / 2 + e * w} y={(i % 2 ? 1 : -1) * 130} s={0.6} />)}
      {roto > 0 && <path d={`M${-w * 0.1},-150 L${-w * 0.06},-40 L${-w * 0.12},20 L${-w * 0.07},150`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={roto} />}
    </g>
  );
};

/** Defensa: macrófago semirrealista (de lib/Histologia) con ojitos que buscan y duda */
const Defensa: React.FC<{ x: number; y: number; s?: number; mira?: [number, number]; duda?: number }> = ({ x, y, s = 1, mira = [0, 0], duda = 0 }) => (
  <g>
    <MacrofagoR x={x} y={y} s={s * 1.1} seed={3} pseudo={[mira[0] > 0 ? 0 : 180, 0.5]} />
    <g transform={`translate(${x},${y - 30 * s}) scale(${s})`}>
      <Ojitos y={-20} sep={30} r={17} tipo="normal" mira={mira} piel="#e8d8ec" />
      <Boquita y={22} tipo={duda > 0.5 ? 'plana' : 'sonrisa'} w={26} />
      {duda > 0.5 && <text x={110} y={-120} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill={COL} stroke={INK} strokeWidth={6} paintOrder="stroke">?</text>}
    </g>
  </g>
);

/** Tumor semirrealista: masa lobulada con degradado, textura de núcleos y vasos sanguíneos que la alimentan */
const Tumor: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const id = 'tu' + uidR(useId());
  const d = contorno(22, 290, 0.28, seed + 9, f, 1, 0.85);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <radialGradient id={id + 'g'} cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#e8b8f0" /><stop offset="0.55" stopColor="#a868cc" /><stop offset="1" stopColor="#4a1a6a" /></radialGradient>
        <filter id={id + 'k'} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx={10} dy={18} stdDeviation={12} floodColor="#000" floodOpacity={0.5} /></filter>
        <clipPath id={id + 'c'}><path d={d} /></clipPath>
      </defs>
      {/* vasos que llegan al tumor (angiogénesis) */}
      {[[-520, -260], [520, -200], [-480, 300], [460, 320]].map(([vx, vy], i) => {
        const dd = `M${vx},${vy} Q${vx * 0.5},${vy * 0.2 + 40} ${vx * 0.25},${vy * 0.25}`;
        return <g key={i}><path d={dd} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={dd} fill="none" stroke="#d8303a" strokeWidth={22} strokeLinecap="round" />
          <path d={dd} fill="none" stroke="#ff8a8a" strokeWidth={6} strokeLinecap="round" transform="translate(0,-5)" />
          <path d={`M${vx * 0.6},${vy * 0.35} l${i % 2 ? 50 : -50},${-60}`} stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d={`M${vx * 0.6},${vy * 0.35} l${i % 2 ? 50 : -50},${-60}`} stroke="#d8303a" strokeWidth={9} strokeLinecap="round" /></g>;
      })}
      <g filter={`url(#${id}k)`}><path d={d} fill={`url(#${id}g)`} stroke={INK} strokeWidth={8} /></g>
      <g clipPath={`url(#${id}c)`}>
        {Array.from({ length: 60 }).map((_, i) => <ellipse key={i} cx={(rnd(i + 3) - 0.5) * 560} cy={(rnd(i + 9) - 0.5) * 480} rx={12 + rnd(i) * 10} ry={9 + rnd(i + 1) * 8} fill="#3a0a4a" opacity={0.35 + rnd(i + 2) * 0.3} />)}
        {Array.from({ length: 4 }).map((_, i) => <path key={'cap' + i} d={`M${-250 + i * 140},${-200 + i * 60} q60,80 20,160 q-40,80 40,160`} fill="none" stroke="#d8303a" strokeWidth={6} opacity={0.6} />)}
      </g>
      <ellipse cx={-110} cy={-150} rx={90} ry={30} fill="#fff" opacity={0.35} transform="rotate(-25,-110,-150)" />
    </g>
  );
};

/** Pastilla genérica con brillo y sombra (volumen) */
const PastillaB: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#ff9a3c' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={10} cy={74} rx={120} ry={18} fill="#000" opacity={0.25} />
    <rect x={-120} y={-56} width={240} height={112} rx={56} fill="#f4f4f8" {...P} />
    <path d="M0,-56 L64,-56 A56,56 0 0 1 64,56 L0,56 Z" fill={c} {...P} />
    <path d="M-100,22 Q0,52 100,22" fill="none" stroke="#000" strokeWidth={10} opacity={0.12} />
    <ellipse cx={-50} cy={-30} rx={48} ry={12} fill="#fff" opacity={0.85} />
    <ellipse cx={74} cy={-28} rx={20} ry={8} fill="#fff" opacity={0.5} />
    <Ojitos y={0} sep={26} r={14} tipo="enojo" piel="#f4f4f8" />
  </g>
);

// ======================= zoom y piezas nuevas (v2: explicación más ilustrativa) =======================
/** Zoom extremo a un punto (x,y) de la escena «fuera»; al llegar, destello y aparece la escena «dentro» creciendo */
const ZoomIn: React.FC<{ dur?: number; x: number; y: number; fuera: React.ReactNode; fondo?: string; children: React.ReactNode }> = ({ dur = 14, x, y, fuera, fondo = '#140812', children }) => {
  const f = useCurrentFrame();
  if (f < dur) {
    const k = Math.pow(lin(f, [0, dur], [0, 1]), 2);
    return (
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <AbsoluteFill style={{ transform: `scale(${1 + k * 9})`, transformOrigin: `${x}px ${y}px` }}>{fuera}</AbsoluteFill>
        <AbsoluteFill style={{ background: '#fff', opacity: lin(f, [dur - 5, dur], [0, 0.95]) }} />
      </AbsoluteFill>
    );
  }
  const g = f - dur;
  return (
    <AbsoluteFill style={{ background: fondo, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${ip(g, [0, 10], [0.5, 1])})` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: '#fff', opacity: lin(g, [0, 9], [0.95, 0]) }} />
    </AbsoluteFill>
  );
};

/** La célula como carrito: piloto (sana o mala), volante, pedales de freno (rojo) y acelerador (verde) */
const Kart: React.FC<{ x: number; y: number; s?: number; mala?: number; vel?: number; pisa?: 'freno' | 'acel' | 'no'; roto?: number; r?: number }> =
  ({ x, y, s = 1, mala = 0, vel = 0, pisa = 'no', roto = 0, r = 0 }) => {
    const f = useCurrentFrame();
    const giro = f * 10 * vel;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        {vel > 0.2 && [0, 1, 2, 3].map((k) => <path key={k} d={`M${-330 - ((f * 12 + k * 40) % 120)},${-120 + k * 50} l-120,0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6 * vel} />)}
        <ellipse cx={0} cy={110} rx={300} ry={26} fill="#000" opacity={0.25} />
        {/* piloto */}
        {mala > 0.5 ? <CelulaMala x={-60} y={-150} s={0.8} ojos="enojo" boca="sonrisa" /> : <Sana x={-60} y={-150} s={0.85} ojos={roto > 0.3 ? 'susto' : 'feliz'} />}
        {/* carrocería */}
        <path d="M-280,-60 Q-280,-110 -230,-110 L-140,-110 Q-110,-40 20,-40 L180,-60 Q280,-60 290,10 L290,40 L-280,40 Z" fill={mala > 0.5 ? '#9a4ac8' : '#3fb8a8'} {...P} />
        <path d="M-260,-20 L270,-20" stroke="#fff" strokeWidth={10} opacity={0.5} />
        <rect x={-230} y={-10} width={120} height={24} rx={12} fill={COL} stroke={INK} strokeWidth={4} />
        {/* volante */}
        <path d="M60,-40 L110,-150" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <g transform={`translate(110,-160) rotate(${Math.sin(f / 4) * 20})`}><circle r={44} fill="none" stroke={INK} strokeWidth={16} /><path d="M-44,0 L44,0" stroke={INK} strokeWidth={10} /></g>
        {/* pedales */}
        <g transform={`translate(200,-30) rotate(${pisa === 'freno' ? 18 : 0 + roto * 70},0,-60)`} opacity={1 - roto * 0.3}>
          <rect x={-10} y={-70} width={20} height={60} fill="#8a8aa0" stroke={INK} strokeWidth={4} />
          <rect x={-40} y={-20} width={80} height={44} rx={10} fill="#ff3a4a" stroke={INK} strokeWidth={5} />
        </g>
        <g transform={`translate(250,-30) rotate(${pisa === 'acel' ? 18 : 0},0,-60)`}>
          <rect x={-10} y={-70} width={20} height={60} fill="#8a8aa0" stroke={INK} strokeWidth={4} />
          <rect x={-30} y={-30} width={60} height={70} rx={10} fill="#3fb85a" stroke={INK} strokeWidth={5} />
        </g>
        {roto > 0.2 && <g transform={`translate(${200 + roto * 160},${-60 - roto * 220}) rotate(${roto * 300})`}><rect x={-40} y={-22} width={80} height={44} rx={10} fill="#ff3a4a" stroke={INK} strokeWidth={5} /></g>}
        {[-190, 190].map((cx) => <g key={cx} transform={`translate(${cx},50) rotate(${giro})`}><circle r={66} fill="#2a2a38" {...P} /><circle r={26} fill="#c8ccd8" stroke={INK} strokeWidth={5} /><path d="M0,-26 L0,26 M-26,0 L26,0" stroke={INK} strokeWidth={5} /></g>)}
      </g>
    );
  };

/** Cromosoma en X con bandas */
const Cromosoma: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {[-24, 24].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <rect x={-34} y={-170} width={68} height={340} rx={34} fill="#f59ac0" {...P} />
        {[-120, -70, 40, 90, 130].map((yy, i) => <rect key={i} x={-32} y={yy} width={64} height={16} fill={i % 2 ? '#c2557f' : '#7ed957'} />)}
        <rect x={-34} y={-170} width={68} height={340} rx={34} fill="none" {...P} />
      </g>
    ))}
    <circle r={26} fill="#c2557f" stroke={INK} strokeWidth={5} />
  </g>
);

/** Rayos UV en zigzag que caen hacia (x,y) */
const RayosUV: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g opacity={t}>
    {[-1, 0, 1].map((k) => <path key={k} d={`M${x + k * 120 + 80},${y - 520} l-40,90 l40,30 l-50,100 l40,30 l-60,120`} fill="none" stroke="#c87aff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />)}
    {[-1, 0, 1].map((k) => <path key={'b' + k} d={`M${x + k * 120 + 80},${y - 520} l-40,90 l40,30 l-50,100 l40,30 l-60,120`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />)}
  </g>
);

/** Rayo de radioterapia (haz amarillo desde arriba) */
const Haz: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={t}>
      <path d={`M${x - 40},440 L${x + 40},440 L${x + 90},${y} L${x - 90},${y} Z`} fill="#ffe08a" opacity={0.45 + 0.15 * Math.sin(f / 2)} />
      <path d={`M${x},440 L${x},${y}`} stroke="#fff" strokeWidth={10} opacity={0.8} />
      <g transform={`translate(${x},470)`}><rect x={-90} y={-40} width={180} height={70} rx={16} fill="#c8ccd8" {...P} /><circle cy={30} r={30} fill="#ffd23f" stroke={INK} strokeWidth={5} /></g>
    </g>
  );
};

const LEO_VIEJO: Rasgos = { ...LEO, pelo: '#c8c8d0', peloBrillo: '#e8e8f0', arrugas: true };

/** Escena «fuera» para los zooms: Leo en su sala (s = escala de cámara) */
const LeoSala: React.FC<{ boca?: 'o' | 'sonrisa' | 'ondulada'; s?: number; cy?: number }> = ({ boca = 'o', s = 1.1, cy = 1060 }) => (
  <Stage fondo="noche" bokeh={false}>
    <Cam cx={540} cy={cy} s={s}>
      <Sala piso={1500}>
        <Persona r={LEO} x={540} y={1260} s={0.85} cabeza={{ boca, cejas: 'arriba', mira: [0, 0.4] }}
          brazoI={{ e: [-220, 60], m: [-60, 100], mano: 'abierta' }} brazoD={abajoD} />
      </Sala>
    </Cam>
  </Stage>
);

/** Carretera dentro del cuerpo (fondo para el carrito) */
const Carretera: React.FC<{ baja?: number; children?: React.ReactNode }> = ({ baja = 0, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <TejidoCuerpo>
        <g transform={`rotate(${baja * 14},540,1300)`}>
          <rect x={-400} y={1260} width={1880} height={220} fill="#5a3a4a" stroke={INK} strokeWidth={7} />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-380 + ((i * 180 - f * 14 * (1 + baja * 2)) % 2160 + 2160) % 2160 - 200} y={1360} width={100} height={16} fill="#ffd23f" />)}
          {children}
        </g>
      </TejidoCuerpo>
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // El cáncer no viene de fuera:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [30, 58], [540, 560])} cy={ip(f, [30, 58], [1060, 1230])} s={ip(f, [0, 30, 58], [1.15, 1.2, 3.2])}>
        <Sala piso={1500}>
          {/* ventana con monstruito de fuera tachado */}
          <g transform="translate(830,820)">
            <rect x={-140} y={-170} width={280} height={300} fill="#1a2240" {...P} />
            <g transform={`translate(0,${-10 + Math.sin(f / 4) * 8})`}><circle r={70} fill="#7ed957" {...P} /><Ojitos y={-8} sep={22} r={14} tipo="enojo" piel="#7ed957" /><path d="M-40,-60 l-20,-40 M40,-60 l20,-40" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>
            <path d="M-140,-20 L140,-20 M0,-170 L0,130" stroke="#8a5a34" strokeWidth={14} />
            {f > 12 && <Tache x={0} y={-20} s={1.2 * pop(f, 12)} />}
          </g>
          <Persona r={LEO} x={400} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, -0.4] }}
            brazoI={{ e: [-200, 60], m: [-120, -80], mano: 'puño' }} brazoD={{ e: [200, 60], m: [140, -60], mano: 'puño' }} />
        </Sala>
      </Cam>
      <Impacto x={540} y={1080} t={(f - 52) / 12} r={300} c="#fff" />
    </Stage>
  );
};

const P2: React.FC = () => { // son tus propias células desobedeciendo.
  const f = useCurrentFrame();
  const sale = ip(f, [30, 50], [0, 1]);
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 10, 86], [1.6, 1.05, 1.1])}>
        <TejidoCuerpo>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 200 + (i % 3) * 340, y = 700 + Math.floor(i / 3) * 250;
            return i === 7 ? <g key={i}>
              <CelulaMala x={x + sale * 60} y={y - sale * 40} s={0.8} ojos="enojo" boca="grande" />
              {sale > 0.5 && <path d={`M${x + 40},${y + 50} q20,40 -10,60`} fill="#ff6a8a" stroke={INK} strokeWidth={4} />}
            </g> : <Sana key={i} x={x} y={y} s={0.8} seed={i} ojos={sale > 0.5 && (i === 4 || i === 10) ? 'susto' : 'feliz'} />;
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo raro es por qué no existe una sola cura.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 103], [1.05, 1.18])}>
        <Consultorio piso={1640}>
          <Persona r={LEO} x={300} y={1360} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.6] }}
            brazoI={abajoI} brazoD={{ e: [200, -40], m: [120, -230 + Math.sin(f / 3) * 10], mano: 'abierta' }} />
          <Persona r={LUPE} x={800} y={1360} s={0.75} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-1, -0.4] }}
            brazoI={{ e: [-220, 40], m: [-280, -60], mano: 'abierta' }} brazoD={abajoD} />
          <Llave x={560} y={900 + Math.sin(f / 6) * 14} s={0.8 * pop(f, 4)} r={-20} />
          {f > 50 && <Tache x={600} y={880} s={1.3 * pop(f, 50)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Cada célula tiene frenos y aceleradores (zoom: Leo → su brazo → la célula-carrito)
  const f = useCurrentFrame() - 16;
  return (
    <ZoomIn dur={16} x={470} y={1150} fuera={<LeoSala />}>
      <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
        <Cam cx={ip(f, [0, 50], [600, 640])} cy={ip(f, [0, 50], [1120, 1100])} s={ip(f, [0, 50], [1.35, 1.5])}>
          <Carretera>
            <Kart x={480} y={1220} s={1.05} vel={0.6} pisa={f % 30 < 15 ? 'freno' : 'acel'} />
          </Carretera>
          <Callout x={680} y={1160} tx={600} ty={760} t="Freno" o={pop(f, 8)} />
          <Callout x={730} y={1180} tx={820} ty={860} t="Acelerador" o={pop(f, 20)} />
        </Cam>
        <Impacto x={540} y={1100} t={f / 12} r={260} c="#fff" />
      </Stage>
    </ZoomIn>
  );
};

const P5: React.FC = () => { // en su ADN. (zoom: célula → núcleo → cromosoma → ADN)
  const f = useCurrentFrame() - 14;
  const fuera = (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540} cy={1080} s={1}>
        <TejidoBase />
        <CelulaGrande x={540} y={1080} s={1.05}><Cromosoma x={-130} y={-90} s={0.4} r={10} /></CelulaGrande>
      </Cam>
    </Stage>
  );
  return (
    <ZoomIn dur={14} x={540 - 130 * 1.05} y={1080 - 90 * 1.05} fuera={fuera}>
      <Info c={['#4a8ad0', '#13284a']} tarjeta={false} cy={1080} s={ip(f, [0, 33], [1.0, 1.1])}>
        <Cromosoma x={180} y={760} s={0.7} r={-15} />
        <path d="M260,830 Q400,900 420,960" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="16 10" />
        <ADN x={560} y={1100} w={820} s={0.95} tramos />
        <g transform={`translate(300,1350) scale(${0.7 * pop(f, 6)})`}><Pedal x={0} y={200} tipo="freno" /></g>
        <g transform={`translate(820,1350) scale(${0.7 * pop(f, 12)})`}><Pedal x={0} y={200} tipo="acel" /></g>
        <Callout x={300} y={1060} tx={260} ty={1560} t="Frenos" o={pop(f, 6)} />
        <Callout x={820} y={1060} tx={760} ty={1560} t="Aceleradores" o={pop(f, 12)} />
      </Info>
    </ZoomIn>
  );
};

const P6: React.FC = () => { // Con los años,
  const f = useCurrentFrame();
  const viejo = f > 16;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 33], [1100, 1000])} s={ip(f, [0, 33], [1.05, 1.35])}>
        <Sala piso={1500}>
          <Reloj x={820} y={700} r={110} hora={f * 0.9} cara={false} />
          <Sillon x={480} y={1430} w={620} c="#5a6a8a" />
          <Persona r={viejo ? LEO_VIEJO : LEO} x={460} y={1240} s={0.8} cabeza={{ boca: viejo ? 'o' : 'sonrisa', cejas: 'arriba', mira: [1, -0.6] }}
            brazoI={abajoI} brazoD={{ e: [220, 60], m: [240, -20], mano: 'abierta' }} />
          {[0, 1, 2, 3, 4].map((k) => {
            const p = lin(f - k * 5, [0, 24], [0, 1]);
            return <g key={k} transform={`translate(${300 + k * 110 + p * 120},${780 - p * 200}) rotate(${p * 200})`} opacity={p > 0 && p < 1 ? 1 : 0}>
              <rect x={-40} y={-50} width={80} height={100} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-40} y={-50} width={80} height={26} fill="#ff3a4a" stroke={INK} strokeWidth={5} />
            </g>;
          })}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // el sol,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd88a', '#c8703a']} bokeh={false}>
      <Cam cx={ip(f, [0, 16], [540, 470])} cy={ip(f, [0, 16], [1080, 1160])} s={ip(f, [0, 16], [1.05, 1.9])}>
        <Playa>
          <Persona r={LEO_PLAYA} x={540} y={1340} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', sudor: 1, mira: [0.6, -1] }}
            brazoI={{ e: [-200, 0], m: [-130, -180], mano: 'abierta' }} brazoD={abajoD} />
          <RayosUV x={430} y={1220} t={1} />
          <ADN x={420} y={1300} w={200} s={0.45} roto={lin(f, [6, 12], [0, 1])} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // el tabaco
  const f = useCurrentFrame();
  return (
    <Info c={['#6a6a7a', '#1a1a22']} tarjeta={false} cy={1080} s={ip(f, [0, 18], [1.0, 1.15])}>
      <Cigarro x={720} y={1420} s={0.9} />
      <ADN x={460} y={860} w={560} s={0.8} marcas={f > 8 ? 2 : 0} />
      <Impacto x={460} y={860} t={(f - 8) / 10} r={200} c="#fff" />
    </Info>
  );
};

const P9: React.FC = () => { // o simple mala suerte, (la célula copia su ADN y un dado decide el error)
  const f = useCurrentFrame();
  const rueda = f < 28;
  const copia = lin(f, [0, 40], [0, 1]);
  return (
    <Info c={['#3fb85a', '#0a3018']} tarjeta={false} cy={1080} s={ip(f, [28, 40, 54], [1.0, 1.25, 1.3])}>
      {/* fotocopiadora de ADN */}
      <g transform="translate(540,900)">
        <rect x={-300} y={-120} width={600} height={240} rx={30} fill="#c8ccd8" {...P} />
        <rect x={-260} y={-150} width={520} height={50} rx={14} fill="#8a9ab8" {...P} strokeWidth={5} />
        <rect x={-240} y={-60} width={480} height={30} rx={10} fill="#2a2a38" />
        <circle cx={230} cy={60} r={22} fill={f % 10 < 5 ? '#3fb85a' : '#1a4a2a'} stroke={INK} strokeWidth={4} />
      </g>
      <ADN x={540} y={700} w={460} s={0.6} />
      <g transform={`translate(${540 + copia * 0},${1130 + copia * 40})`} opacity={copia > 0.05 ? 1 : 0}>
        <ADN x={0} y={0} w={460} s={0.6} />
        {f > 30 && <g><rect x={-12} y={-70} width={24} height={140} rx={10} fill="#ff3a4a" stroke={INK} strokeWidth={4} /><Tache x={0} y={-110} s={0.6} /></g>}
      </g>
      <Dado x={ip(f, [0, 28], [140, 230])} y={rueda ? 1480 - Math.abs(Math.sin(f / 3)) * 120 : 1480} s={0.7} r={rueda ? f * 30 : 8} n={rueda ? (Math.floor(f / 3) % 6) + 1 : 1} />
      <Dado x={ip(f, [0, 28], [940, 850])} y={rueda ? 1500 - Math.abs(Math.cos(f / 3)) * 120 : 1500} s={0.7} r={rueda ? -f * 26 : -10} n={rueda ? (Math.floor(f / 3 + 2) % 6) + 1 : 1} />
      {!rueda && <Impacto x={540} y={1170} t={(f - 30) / 14} r={200} c="#ff3a4a" />}
    </Info>
  );
};

const P10: React.FC = () => { // se acumulan errores. (zoom: pecho de Leo → ADN que se llena de errores)
  const f = useCurrentFrame() - 14;
  return (
    <ZoomIn dur={14} x={540} y={1180} fuera={<LeoSala boca="ondulada" />}>
      <Info c={['#d05a6a', '#3a0e1a']} tarjeta={false} cx={ip(f, [0, 35], [380, 700])} cy={1080} s={ip(f, [0, 35], [1.5, 1.2])}>
        <TejidoBase />
        <ADN x={540} y={1080} w={1000} s={1} marcas={lin(f, [0, 30], [0, 7.9])} />
        {f > 4 && <Cifra x={540} y={1500} texto={`${Math.min(7, Math.floor(lin(f, [0, 30], [0, 7.9])))}`} s={0.5} />}
      </Info>
    </ZoomIn>
  );
};

const P11: React.FC = () => { // Cuando se rompen varios frenos, (el carrito se queda sin freno cuesta abajo)
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 14 && f < 28 ? 10 : 0);
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540 + sx} cy={1120 + sy} s={ip(f, [0, 14, 55], [1.0, 1.25, 1.3])}>
        <Carretera baja={ip(f, [20, 40], [0, 1])}>
          <Kart x={480} y={1220} s={1.05} vel={ip(f, [20, 40], [0.2, 1])} pisa="freno" roto={ip(f, [12, 30], [0, 1])} />
        </Carretera>
      </Cam>
      <Impacto x={700} y={1000} t={(f - 12) / 14} r={240} c="#fff" />
    </Stage>
  );
};

const P12: React.FC = () => { // la célula se divide sin parar (el piloto se vuelve mala y se multiplica; la cámara se aleja)
  const f = useCurrentFrame();
  const g = Math.min(5, Math.floor(Math.max(0, f - 10) / 9));
  const n = Math.pow(2, g);
  const cols = Math.ceil(Math.sqrt(n));
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 10, 58], [2.2, 1.6, 1.0])}>
        <TejidoCuerpo>
          {[[150, 700], [930, 720], [120, 1500], [960, 1480], [540, 1620]].map(([x, y], i) => <Sana key={i} x={x + (x < 540 ? -1 : 1) * g * 14} y={y} s={0.6} seed={i} ojos={g > 2 ? 'susto' : 'feliz'} />)}
          {Array.from({ length: n }).map((_, i) => (
            <CelulaMala key={i + '-' + g} x={540 + ((i % cols) - (cols - 1) / 2) * 150} y={1080 + (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * 150}
              s={(n === 1 ? 1.1 : 0.55) * pop(f, 10 + g * 9)} seed={i} ojos="enojo" boca="sonrisa" />
          ))}
        </TejidoCuerpo>
      </Cam>
      {g > 0 && <Cifra x={540} y={1660} texto={`${n}`} s={0.5} />}
    </Stage>
  );
};


const P13: React.FC = () => { // y engaña a tus defensas.
  const f = useCurrentFrame();
  return (
    <Info c={['#4a8ad0', '#13284a']} tarjeta={false} cx={ip(f, [26, 46], [540, 700])} cy={ip(f, [26, 46], [1080, 1080])} s={ip(f, [0, 26, 46], [1.0, 1.05, 1.7])}>
      <TejidoBase />
      <Defensa x={ip(f, [0, 40], [180, 330])} y={1080} s={1.05} mira={[1, 0]} duda={f > 26 ? 1 : 0} />
      <CelulaMala x={760} y={1120} s={1.0} ojos="normal" boca="sonrisa" />
      <Disfraz x={760} y={1110} s={1.1} k={0} />
      <Disfraz x={760} y={1110} s={1.1} k={1} />
      <Disfraz x={760} y={1090} s={1.1} k={2} />
    </Info>
  );
};

const P14: React.FC = () => { // Y aquí está el problema:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={620} cy={ip(f, [0, 50], [1080, 1040])} s={ip(f, [0, 50], [1.3, 1.45])}>
        <Consultorio piso={1640}>
          <Persona r={LEO} x={300} y={1360} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, mira: [1, -0.4] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={790} y={1340} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba' }}
            brazoI={{ e: [-200, 20], m: [-140, -200], mano: 'señala' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <Impacto x={680} y={920} t={(f - 4) / 14} r={220} c="#fff" />
    </Stage>
  );
};

const P15: React.FC = () => { // no es una sola enfermedad, (zoom: Leo → rayos X con cada órgano y su cáncer distinto)
  const f = useCurrentFrame() - 14;
  const org: [number, number, number, number, string][] = [[0, -470, 70, 52, '#f59ac0'], [-70, -250, 60, 80, '#e8a0a0'], [70, -250, 60, 80, '#e8a0a0'], [60, -110, 80, 50, '#a8503a'], [-40, 0, 70, 46, '#e8b04a'], [0, 160, 90, 60, '#e8707a'], [-90, 380, 40, 60, '#f4ead8']];
  return (
    <ZoomIn dur={14} x={540} y={1150} fuera={<LeoSala boca="o" s={1.0} />} fondo="#0b1830">
      <Stage colores={['#1a3a6a', '#050a18']} bokeh={false}>
        <Cam cx={540} cy={1080} s={ip(f, [0, 43], [1.0, 1.08])}>
          {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M0,${480 + i * 70} L1080,${480 + i * 70}`} stroke="#2a5a9a" strokeWidth={2} opacity={0.5} />)}
          <g transform="translate(540,1130) scale(0.95)">
            <circle cx={0} cy={-560} r={110} fill="#3a7ac8" fillOpacity={0.5} stroke="#bfe3f5" strokeWidth={8} />
            <path d="M-170,-430 Q-200,-200 -160,120 L-120,520 L-30,520 L0,200 L30,520 L120,520 L160,120 Q200,-200 170,-430 Q0,-480 -170,-430 Z" fill="#3a7ac8" fillOpacity={0.5} stroke="#bfe3f5" strokeWidth={8} />
            {org.map(([x, y, rx, ry, c], i) => <g key={i}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={c} stroke={INK} strokeWidth={5} />
              {f > 4 + i * 4 && <Mutante x={x + 60} y={y - 20} s={0.34 * pop(f, 4 + i * 4)} seed={i * 7} />}
            </g>)}
          </g>
          <path d={`M0,${500 + ((f * 30) % 1300)} L1080,${500 + ((f * 30) % 1300)}`} stroke="#9ff0ff" strokeWidth={8} opacity={0.6} />
        </Cam>
      </Stage>
    </ZoomIn>
  );
};

const P16: React.FC = () => { // son más de cien distintas. (de una célula, la cámara se aleja y aparecen cien)
  const f = useCurrentFrame();
  return (
    <Info c={['#9a4ac8', '#2a0a40']} tarjeta={false} cx={ip(f, [0, 40], [130 + 4 * 91, 540])} cy={ip(f, [0, 40], [600 + 4 * 92, 1060])} s={ip(f, [0, 40], [3.2, 1.0])}>
      {Array.from({ length: 100 }).map((_, i) => {
        const x = 130 + (i % 10) * 91, y = 560 + Math.floor(i / 10) * 92;
        return <Mutante key={i} x={x} y={y} s={0.32 * (i === 44 ? 1 : pop(f, 6 + i * 0.3))} seed={i * 3 + 1} />;
      })}
      <Cifra x={540} y={1560} texto="+100" s={0.6 * pop(f, 40)} />
    </Info>
  );
};

const P17: React.FC = () => { // Incluso dentro del mismo tumor, (lupa y zoom dentro del tumor)
  const f = useCurrentFrame();
  const z = ip(f, [8, 26], [0, 1]);
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={ip(f, [30, 62], [540, 700])} cy={ip(f, [30, 62], [1080, 900])} s={ip(f, [30, 62], [1.0, 2.2])}>
        <TejidoCuerpo>
          <Tumor x={480} y={1180} s={1.0} />
          <LupaZoom x={700} y={900} r={240 * z} o={z} id="lzT">
            <rect x={400} y={600} width={600} height={600} fill="#c89ae0" />
            {[0, 1, 2, 3, 4, 5].map((i) => <Mutante key={i} x={600 + (i % 3) * 100} y={840 + Math.floor(i / 3) * 120} s={0.42} seed={i * 5 + 2} />)}
          </LupaZoom>
          <Callout x={380} y={1300} tx={260} ty={1580} t="Tumor" o={pop(f, 4)} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // las células mutan y son diferentes entre sí. (dentro del tumor: cada una cambia con un chispazo)
  const f = useCurrentFrame();
  const cambio = Math.floor(f / 12);
  const quien = (cambio * 5) % 9;
  return (
    <Stage colores={['#b07ad0', '#2a0a40']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 91], [1.15, 1.0])}>
        {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={500 + rnd(i + 4) * 1300} r={30 + rnd(i + 2) * 40} fill="#c89ae0" opacity={0.5} />)}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 250 + (i % 3) * 290 + Math.sin(f / 10 + i) * 10, y = 760 + Math.floor(i / 3) * 290;
          const sd = i * 13 + (i === quien ? cambio : Math.floor((cambio + 9 - ((i * 5) % 9)) / 9) * 3);
          return <g key={i}>
            <Mutante x={x} y={y} s={0.95 * (i === quien ? 0.7 + 0.3 * pop(f % 12, 0) : 1)} seed={sd} />
            {i === quien && <Impacto x={x} y={y} t={(f % 12) / 12} r={150} c="#fff" />}
          </g>;
        })}
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Si un medicamento mata a la mayoría, (pastillas que caen sobre el tejido)
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 18 && f < 30 ? 8 : 0);
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 67], [1.05, 1.15])}>
        <TejidoCuerpo>
          {[0, 1, 2].map((k) => <PastillaB key={k} x={260 + k * 280} y={ip(f - k * 4, [0, 20], [400, 860])} s={0.5} r={20 - k * 20} c={['#ff9a3c', '#3f9fe0', '#7ed957'][k]} />)}
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 220 + (i % 4) * 213, y = 1060 + Math.floor(i / 4) * 200;
            const res = i === 2 || i === 9;
            return <Mutante key={i} x={x} y={y} s={0.7} seed={i * 4} gris={res ? 0 : ip(f, [20 + i * 2, 30 + i * 2], [0, 1])} c={res ? '#e8505b' : undefined} />;
          })}
          {[0, 1, 2].map((k) => <Impacto key={k} x={260 + k * 280} y={900} t={(f - 18 - k * 4) / 14} r={160} c={COL} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // las pocas resistentes sobreviven (zoom a las que se ponen casco)
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={ip(f, [0, 20], [540, 646])} cy={ip(f, [0, 20], [1080, 1060])} s={ip(f, [0, 20, 57], [1.15, 2.0, 2.15])}>
        <TejidoCuerpo>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 220 + (i % 4) * 213, y = 1060 + Math.floor(i / 4) * 200;
            const res = i === 2 || i === 9;
            return res ? <Mutante key={i} x={x} y={y} s={0.7 + 0.1 * pop(f, 10)} seed={i * 4} c="#e8505b" casco={f > 12} /> : <Mutante key={i} x={x} y={y + 20} s={0.55} seed={i * 4} gris={1} />;
          })}
          <Impacto x={646} y={1060} t={(f - 12) / 14} r={140} c="#fff" />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // y vuelven a crecer. (se multiplican con casco; la cámara se aleja)
  const f = useCurrentFrame();
  const n = Math.min(20, 2 + Math.floor(f / 2.5));
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 51], [1.7, 1.0])}>
        <TejidoCuerpo>
          {Array.from({ length: n }).map((_, i) => <Mutante key={i} x={210 + (i % 4) * 220} y={700 + Math.floor(i / 4) * 210} s={0.62 * pop(f, i * 2.5)} seed={4} c="#e8505b" casco />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // Por eso se combinan tratamientos, (pastilla + radioterapia + defensas contra la resistente)
  const f = useCurrentFrame();
  const j = ip(f, [6, 30], [0, 1]);
  const gana = ip(f, [36, 46], [0, 1]);
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 67], [1.0, 1.1])}>
        <TejidoCuerpo>
          <Paso x={170} y={600} n={1} s={pop(f, 0) * 0.8} c="#ff9a3c" />
          <Paso x={170} y={740} n={2} s={pop(f, 8) * 0.8} c="#3f9fe0" />
          <Paso x={170} y={880} n={3} s={pop(f, 16) * 0.8} c="#3fb85a" />
          <Mutante x={600} y={1220} s={1.1} seed={4} c="#e8505b" casco={gana < 0.5} gris={gana} />
          <PastillaB x={ip(f, [0, 30], [120, 400])} y={1500} s={0.55} c="#ff9a3c" />
          <Haz x={600} y={1100} t={ip(f, [8, 18], [0, 1])} />
          <Defensa x={ip(f, [16, 34], [1100, 820])} y={1450} s={0.65} mira={[-1, -0.5]} />
          <Impacto x={600} y={1220} t={(f - 34) / 14} r={260} c="#fff" />
          {j > 0.9 && gana > 0.5 && <Palomita x={800} y={1000} s={pop(f, 44)} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // y detectados a tiempo,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 39], [1.1, 1.18])}>
        <Consultorio piso={1640}>
          <Persona r={LEO} x={330} y={1360} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={790} y={1360} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-290, -40], mano: 'abierta' }} brazoD={abajoD} />
          <g transform={`translate(${540 + Math.sin(f / 6) * 20},1150)`}><circle r={70} fill="#bfe3f5" fillOpacity={0.4} stroke={INK} strokeWidth={10} /><line x1={50} y1={50} x2={110} y2={110} stroke={INK} strokeWidth={18} strokeLinecap="round" /></g>
          <Reloj x={560} y={760} r={110} hora={9 + f / 40} cara={false} />
          {f > 18 && <Palomita x={680} y={680} s={pop(f, 18)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // muchos cánceres sí se curan.
  const f = useCurrentFrame();
  const brinco = Math.abs(Math.sin(f / 5)) * 30;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 67], [1.1, 1.2])}>
        <Consultorio piso={1640}>
          <Persona r={LEO} x={360} y={1340 - brinco} s={0.78} cabeza={{ boca: 'grande', cejas: 'arriba' }}
            brazoI={{ e: [-200, -40], m: [-160, -260], mano: 'puño' }} brazoD={{ e: [200, -40], m: [160, -260], mano: 'puño' }} />
          <Persona r={LUPE} x={800} y={1360} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-180, 80], m: [-60, 0 + Math.sin(f / 2) * 20], mano: 'abierta' }} brazoD={{ e: [180, 80], m: [60, 0 - Math.sin(f / 2) * 20], mano: 'abierta' }} />
          <Palomita x={580} y={760} s={1.2 * pop(f, 6)} />
          <Corazones x={560} y={900} n={4} o={pop(f, 20)} />
        </Consultorio>
      </Cam>
      <Confeti f0={4} />
    </Stage>
  );
};

const P25: React.FC = () => { // No es un solo villano:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 48], [1.2, 1.1])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#141a30" />
        <rect x={-400} y={1380} width={1880} height={900} fill="#0b0e1e" {...P} />
        <path d="M540,420 L300,1400 L780,1400 Z" fill="#ffe08a" opacity={0.2} />
        <ellipse cx={540} cy={1400} rx={240} ry={40} fill="#ffe08a" opacity={0.25} />
        {/* capa de villano */}
        <path d={`M440,1150 Q540,1100 640,1150 L${700 + Math.sin(f / 5) * 20},1400 L${380 - Math.sin(f / 5) * 20},1400 Z`} fill="#c8303a" {...P} />
        <CelulaMala x={540} y={1150} s={1.2} ojos="enojo" boca="sonrisa" />
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // es un ejército que cambia de disfraz.
  const f = useCurrentFrame();
  const paso = Math.sin(f / 4) * 10;
  const k0 = Math.floor(f / 20);
  return (
    <Stage colores={['#5e2150', '#140812']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 130], [1080, 1120])} s={ip(f, [0, 30, 130], [1.0, 1.08, 1.15])}>
        <rect x={-400} y={1420} width={1880} height={900} fill="#2a0a20" {...P} />
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 150 + (i % 4) * 260 + (Math.floor(i / 4) % 2) * 60 - (f * 1.5) % 60, y = 820 + Math.floor(i / 4) * 230 + (i % 2 ? paso : -paso);
          return <g key={i}>
            <Mutante x={x} y={y} s={0.6} seed={i * 7} />
            <Disfraz x={x} y={y} s={0.6} k={(i + k0) % 4} />
          </g>;
        })}
        {f > 70 && <g transform={`translate(860,620) scale(${pop(f, 70)})`}>
          <Persona r={LUPE} x={0} y={0} s={0.32} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojoGuino: f > 90 }} brazoI={abajoI} brazoD={{ e: [220, 0], m: [180, -180], mano: 'abierta' }} />
        </g>}
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos.json × 30 − 2)

// cortes justo antes de cada trozo de frase (tiempos.json × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'zoom'], [146, P3, 'barrido'], [249, P4, 'iris'], [316, P5, 'zoom'], [363, P6, 'barrido'], [396, P7, 'destello'],
  [412, P8, 'barrido'], [430, P9, 'destello'], [484, P10, 'barrido'], [533, P11, 'empuje'], [588, P12, 'zoom'], [646, P13, 'barrido'],
  [704, P14, 'destello'], [754, P15, 'barrido'], [811, P16, 'zoom'], [876, P17, 'barrido'], [939, P18, 'zoom'], [1030, P19, 'barrido'],
  [1097, P20, 'iris'], [1154, P21, 'destello'], [1205, P22, 'barrido'], [1272, P23, 'fundido'], [1311, P24, 'destello'], [1378, P25, 'fundido'], [1426, P26, 'barrido'],
];
const CLAVES = ['cáncer', 'células', 'cura', 'frenos', 'ADN', 'errores', 'defensas', 'problema', 'cien', 'tumor', 'mayoría', 'resistentes', 'combinan', 'curan', 'villano', 'disfraz'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
