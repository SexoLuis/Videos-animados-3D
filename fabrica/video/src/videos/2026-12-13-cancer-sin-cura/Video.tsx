/**
 * ¿Cómo funciona el cáncer y por qué no tiene una sola cura? (2026-12-13, pedido del usuario) — 50,1 s + remate
 * Receta «ilustrativa»: 26 planos, cada trozo de frase con su ilustración; infografías a color con piezas de lib/Cancer.tsx.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Leo (con la Dra. Lupe).
 * Datos: NCI (cambios genéticos, heterogeneidad tumoral, resistencia previa y adquirida, combinaciones), ICR y Worldwide Cancer Research.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Pastilla } from '../../lib/Intimo';
import { Consultorio, Sala, Sillon, TejidoCuerpo, Playa } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache, CelulaMala, CelulaGrande, LupaZoom, TejidoBase, Alto, COL, MALA } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1556;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora;
const LEO_PLAYA: Rasgos = { ...LEO, ropa: 'playera', color: '#ffb04a', colorS: '#e8903a', manga: 'corta', extras: [] };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const COLORES = ['#9a4ac8', '#e8505b', '#3fb8a8', '#ff9a3c', '#3f9fe0', '#7ed957', '#f59ac0', '#c8a03a'];

// ======================= utilería =======================
/** Célula sana: rosada, redonda, sonriente */
const Sana: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, seed = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6 + seed) * 4}) scale(${s})`}>
      <ellipse rx={100} ry={92} fill="#ffb8c8" {...P} />
      <circle cx={30} cy={30} r={26} fill="#e8809a" opacity={0.6} />
      <ellipse cx={-36} cy={-44} rx={22} ry={10} fill="#fff" opacity={0.7} />
      <Ojitos y={-10} sep={28} r={16} tipo={ojos} piel="#ffb8c8" />
      <Boquita y={34} tipo={ojos === 'susto' ? 'o' : 'sonrisa'} w={30} />
    </g>
  );
};

/** Célula de cáncer con forma y color variables (para mostrar que todas son distintas) */
const Mutante: React.FC<{ x: number; y: number; s?: number; seed: number; c?: string; casco?: boolean; gris?: number; picos?: number }> = ({ x, y, s = 1, seed, c, casco = false, gris = 0, picos }) => {
  const f = useCurrentFrame();
  const n = picos ?? 6 + Math.floor(rnd(seed) * 8);
  const col = gris > 0.5 ? '#9a9aa8' : c ?? COLORES[Math.floor(rnd(seed + 11) * COLORES.length)];
  const d = 'M' + Array.from({ length: n * 2 }).map((_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const R = (i % 2 ? 70 : 92 + rnd(seed + i) * 22) + Math.sin(f / 6 + i + seed) * 4;
    return `${(Math.cos(a) * R).toFixed(1)},${(Math.sin(a) * R).toFixed(1)}`;
  }).join(' L') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={1 - gris * 0.5}>
      <path d={d} fill={col} {...P} />
      <ellipse cx={-24} cy={-30} rx={16} ry={8} fill="#fff" opacity={0.5} />
      <Ojitos y={-6} sep={24} r={15} tipo={gris > 0.5 ? 'cerrados' : 'enojo'} piel={col} />
      {gris <= 0.5 && <path d="M-46,-32 L-12,-20 M46,-32 L12,-20" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
      <Boquita y={30} tipo={gris > 0.5 ? 'triste' : 'grande'} w={28} />
      {casco && <g transform="translate(0,-64)">
        <path d="M-74,10 Q-74,-60 0,-62 Q74,-60 74,10 Z" fill="#8a9ab8" {...P} />
        <path d="M-84,10 L84,10" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle cx={0} cy={-30} r={10} fill={COL} stroke={INK} strokeWidth={4} />
      </g>}
    </g>
  );
};

/** Disfraz sobre una célula: k = 0 bigote, 1 lentes, 2 sombrero, 3 peluca */
const Disfraz: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {k % 4 === 0 && <path d="M-50,18 Q-26,2 0,16 Q26,2 50,18 Q30,36 0,26 Q-30,36 -50,18 Z" fill="#1a1218" stroke={INK} strokeWidth={4} />}
    {k % 4 === 1 && <g><circle cx={-26} cy={-8} r={24} fill="#bfe3f5" fillOpacity={0.5} stroke={INK} strokeWidth={7} /><circle cx={26} cy={-8} r={24} fill="#bfe3f5" fillOpacity={0.5} stroke={INK} strokeWidth={7} /><path d="M-2,-8 L2,-8" stroke={INK} strokeWidth={7} /></g>}
    {k % 4 === 2 && <g transform="translate(0,-70)"><rect x={-56} y={-70} width={112} height={74} rx={8} fill="#2a2a38" {...P} /><rect x={-90} y={0} width={180} height={18} rx={9} fill="#2a2a38" {...P} strokeWidth={5} /><rect x={-56} y={-16} width={112} height={14} fill="#e8505b" /></g>}
    {k % 4 === 3 && <path d="M-80,-40 Q-90,-110 0,-110 Q90,-110 80,-40 Q60,-80 0,-76 Q-60,-80 -80,-40 Z" fill="#ffd23f" {...P} />}
  </g>
);

/** ADN horizontal grande con tramos de color; marcas = número de errores (X rojas) */
const ADN: React.FC<{ x: number; y: number; w?: number; s?: number; tramos?: boolean; marcas?: number; roto?: number }> = ({ x, y, w = 900, s = 1, tramos = false, marcas = 0, roto = 0 }) => {
  const f = useCurrentFrame();
  const n = 40;
  const a = (i: number) => (i / n) * Math.PI * 4 + f / 8;
  const xs = (i: number) => -w / 2 + (i / n) * w;
  const pa = Array.from({ length: n + 1 }).map((_, i) => `${i ? 'L' : 'M'}${xs(i).toFixed(1)},${(Math.sin(a(i)) * 90).toFixed(1)}`).join(' ');
  const pb = Array.from({ length: n + 1 }).map((_, i) => `${i ? 'L' : 'M'}${xs(i).toFixed(1)},${(-Math.sin(a(i)) * 90).toFixed(1)}`).join(' ');
  const errores = [0.12, 0.3, 0.52, 0.7, 0.86, 0.22, 0.62];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => i % 2 ? null : (
        <line key={i} x1={xs(i)} x2={xs(i)} y1={Math.sin(a(i)) * 90} y2={-Math.sin(a(i)) * 90}
          stroke={tramos ? (i < n * 0.4 ? '#ff3a4a' : i > n * 0.6 ? '#3fb85a' : '#ffd23f') : i % 4 ? '#7affd9' : COL} strokeWidth={16} strokeLinecap="round" />
      ))}
      <path d={pa} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={pa} fill="none" stroke="#3f9fe0" strokeWidth={18} strokeLinecap="round" />
      <path d={pb} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={pb} fill="none" stroke="#f59ac0" strokeWidth={18} strokeLinecap="round" />
      {errores.slice(0, Math.floor(marcas)).map((e, i) => <Tache key={i} x={-w / 2 + e * w} y={(i % 2 ? 1 : -1) * 120} s={0.6} />)}
      {roto > 0 && <path d={`M${-w * 0.1},-140 L${-w * 0.06},-40 L${-w * 0.12},20 L${-w * 0.07},140`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={roto} />}
    </g>
  );
};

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

/** Glóbulo blanco policía (defensa) */
const Defensa: React.FC<{ x: number; y: number; s?: number; mira?: [number, number]; duda?: number }> = ({ x, y, s = 1, mira = [0, 0], duda = 0 }) => {
  const f = useCurrentFrame();
  const d = 'M' + Array.from({ length: 18 }).map((_, i) => { const a = (i / 18) * Math.PI * 2; const R = 120 + Math.sin(f / 5 + i * 1.7) * 10; return `${(Math.cos(a) * R).toFixed(1)},${(Math.sin(a) * R).toFixed(1)}`; }).join(' L') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={d} fill="#f4f6fb" {...P} />
      <circle cx={30} cy={40} r={34} fill="#c8c8e8" opacity={0.6} />
      <Ojitos y={-10} sep={32} r={18} tipo="normal" mira={mira} piel="#f4f6fb" />
      <Boquita y={36} tipo={duda > 0.5 ? 'plana' : 'sonrisa'} w={30} />
      <g transform="translate(0,-110)">
        <path d="M-80,10 Q-80,-60 0,-62 Q80,-60 80,10 Z" fill="#2a3a66" {...P} />
        <path d="M-90,10 L110,10 Q124,10 124,22 L-90,22 Z" fill="#1a2240" {...P} strokeWidth={5} />
        <path d="M0,-48 l12,22 l-12,10 l-12,-10 Z" fill={COL} stroke={INK} strokeWidth={4} />
      </g>
      {duda > 0.5 && <text x={120} y={-150} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill={COL} stroke={INK} strokeWidth={6} paintOrder="stroke">?</text>}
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

/** Tumor: bulto grande con células dentro */
const Tumor: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const d = 'M' + Array.from({ length: 22 }).map((_, i) => { const a = (i / 22) * Math.PI * 2; const R = 260 + rnd(i + seed) * 60 + Math.sin(f / 8 + i) * 6; return `${(Math.cos(a) * R).toFixed(1)},${(Math.sin(a) * R * 0.85).toFixed(1)}`; }).join(' L') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={d} fill="#b07ad0" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={(rnd(i + 3) - 0.5) * 380} cy={(rnd(i + 9) - 0.5) * 300} r={20 + rnd(i) * 20} fill={COLORES[i % COLORES.length]} stroke={INK} strokeWidth={4} opacity={0.8} />)}
    </g>
  );
};

/** Pastilla genérica (blanca/naranja) con ojitos */
const PastillaB: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#ff9a3c' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-56} width={240} height={112} rx={56} fill="#fff" {...P} />
    <path d="M0,-56 L64,-56 A56,56 0 0 1 64,56 L0,56 Z" fill={c} {...P} />
    <Ojitos y={0} sep={26} r={14} tipo="enojo" piel="#fff" />
  </g>
);

/** Confeti */
const Confeti: React.FC<{ f0?: number }> = ({ f0 = 0 }) => {
  const f = useCurrentFrame() - f0;
  if (f < 0) return null;
  return <g>{Array.from({ length: 40 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={460 + ((f * (6 + rnd(i + 2) * 6) + rnd(i + 5) * 300) % 1300)} width={22} height={12} fill={COLORES[i % COLORES.length]} transform={`rotate(${f * 8 + i * 40},${rnd(i) * 1080},${460 + ((f * (6 + rnd(i + 2) * 6)) % 1300)})`} />)}</g>;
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

const P4: React.FC = () => { // Cada célula tiene frenos y aceleradores
  const f = useCurrentFrame();
  return (
    <Info c={['#4a8ad0', '#13284a']} cy={1080}>
      <Paso x={170} y={600} n={1} s={pop(f, 0)} />
      <g transform="translate(540,830) scale(0.5)"><Sana x={0} y={0} s={1.6} /></g>
      <Pedal x={340} y={1460} tipo="freno" pisa={Math.abs(Math.sin(f / 8))} s={pop(f, 14)} />
      <Pedal x={740} y={1460} tipo="acel" pisa={Math.abs(Math.cos(f / 8))} s={pop(f, 28)} />
      <Callout x={340} y={1300} tx={260} ty={1180} t="Freno" o={pop(f, 20)} />
      <Callout x={740} y={1300} tx={700} ty={1180} t="Acelerador" o={pop(f, 34)} />
    </Info>
  );
};

const P5: React.FC = () => { // en su ADN.
  const f = useCurrentFrame();
  return (
    <Info c={['#4a8ad0', '#13284a']} tarjeta={false} cy={1080} s={ip(f, [0, 47], [1.4, 1.05])}>
      <CelulaGrande x={540} y={1080} s={1.05} />
      <ADN x={420} y={990} w={420} s={0.8} tramos />
      <Callout x={300} y={960} tx={260} ty={1520} t="Frenos" o={pop(f, 10)} />
      <Callout x={560} y={960} tx={800} ty={1560} t="Aceleradores" o={pop(f, 20)} />
    </Info>
  );
};

const P6: React.FC = () => { // Con los años,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} cy={1080}>
      <Reloj x={540} y={950} r={220} hora={f * 0.8} cara={false} />
      {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${300 + k * 160},${1400 - (f > k * 6 ? Math.min(140, (f - k * 6) * 10) : 0)}) rotate(${(f - k * 6) * 6})`} opacity={f > k * 6 ? 1 - Math.min(1, (f - k * 6) / 30) : 0}>
        <rect x={-50} y={-60} width={100} height={120} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-50} y={-60} width={100} height={30} fill="#ff3a4a" stroke={INK} strokeWidth={5} />
      </g>)}
    </Info>
  );
};

const P7: React.FC = () => { // el sol,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd88a', '#c8703a']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 16], [1.05, 1.15])}>
        <Playa>
          <Persona r={LEO_PLAYA} x={540} y={1340} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', sudor: 1, mira: [0.6, -1] }}
            brazoI={{ e: [-200, 0], m: [-130, -180], mano: 'abierta' }} brazoD={abajoD} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${880 - k * 60},${560 + k * 40} L${640 - k * 50},${1000 + k * 30}`} stroke="#ffe08a" strokeWidth={14} strokeLinecap="round" strokeDasharray="30 20" strokeDashoffset={-f * 6} />)}
        </Playa>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // el tabaco
  const f = useCurrentFrame();
  return (
    <Info c={['#6a6a7a', '#1a1a22']} tarjeta={false} cy={1080} s={ip(f, [0, 18], [1.0, 1.1])}>
      <Cigarro x={620} y={1260} s={1.1} />
      {f > 6 && <Tache x={820} y={1080} s={pop(f, 6)} />}
    </Info>
  );
};

const P9: React.FC = () => { // o simple mala suerte,
  const f = useCurrentFrame();
  const rueda = f < 30;
  return (
    <Info c={['#3fb85a', '#0a3018']} cy={1080}>
      {/* mesa de juego */}
      <ellipse cx={540} cy={1150} rx={420} ry={260} fill="#2a8a4a" {...P} />
      <ellipse cx={540} cy={1150} rx={380} ry={220} fill="none" stroke="#ffd23f" strokeWidth={6} strokeDasharray="20 14" />
      <Dado x={ip(f, [0, 30], [200, 420])} y={rueda ? 1100 - Math.abs(Math.sin(f / 3)) * 120 : 1100} r={rueda ? f * 30 : 8} n={rueda ? (Math.floor(f / 3) % 6) + 1 : 1} />
      <Dado x={ip(f, [0, 30], [880, 660])} y={rueda ? 1160 - Math.abs(Math.cos(f / 3)) * 120 : 1160} r={rueda ? -f * 26 : -10} n={rueda ? (Math.floor(f / 3 + 2) % 6) + 1 : 1} />
      {!rueda && <Impacto x={540} y={1130} t={(f - 30) / 14} r={260} c="#ff3a4a" />}
    </Info>
  );
};

const P10: React.FC = () => { // se acumulan errores.
  const f = useCurrentFrame();
  return (
    <Info c={['#d05a6a', '#3a0e1a']} tarjeta={false} cy={1080} s={ip(f, [0, 49], [1.0, 1.08])}>
      <ADN x={540} y={1080} w={880} s={1} marcas={lin(f, [0, 40], [0, 7.9])} />
      <Callout x={540} y={1080} tx={600} ty={1500} t="Errores" o={pop(f, 8)} />
    </Info>
  );
};

const P11: React.FC = () => { // Cuando se rompen varios frenos,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 14 && f < 28 ? 10 : 0);
  return (
    <Info c={['#d05a6a', '#3a0e1a']} cx={540 + sx} cy={1080 + sy}>
      <Paso x={170} y={600} n={2} s={1} />
      {[0, 1, 2].map((k) => <Pedal key={k} x={290 + k * 250} y={1440} s={0.8} tipo="freno" roto={ip(f, [12 + k * 8, 24 + k * 8], [0, 1])} />)}
      <Impacto x={540} y={1200} t={(f - 14) / 16} r={260} c="#fff" />
      <Callout x={540} y={1180} tx={600} ty={760} t="Frenos rotos" o={pop(f, 30)} />
    </Info>
  );
};

const P12: React.FC = () => { // la célula se divide sin parar
  const f = useCurrentFrame();
  const g = Math.min(5, Math.floor(f / 11));
  const n = Math.pow(2, g);
  const cols = Math.ceil(Math.sqrt(n));
  const sz = 760 / cols;
  return (
    <Info c={['#9a4ac8', '#2a0a40']} cy={1080}>
      {Array.from({ length: n }).map((_, i) => (
        <CelulaMala key={i + '-' + g} x={160 + sz / 2 + (i % cols) * sz} y={720 + sz / 2 + Math.floor(i / cols) * sz} s={(sz / 260) * pop(f, g * 11)} seed={i} />
      ))}
      <Cifra x={540} y={1600} texto={`${n}`} s={0.55} />
    </Info>
  );
};

const P13: React.FC = () => { // y engaña a tus defensas.
  const f = useCurrentFrame();
  return (
    <Info c={['#4a8ad0', '#13284a']} tarjeta={false} cy={1080} s={ip(f, [0, 56], [1.0, 1.08])}>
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

const P15: React.FC = () => { // no es una sola enfermedad,
  const f = useCurrentFrame();
  const org: [number, number, number, number, string][] = [[0, -470, 70, 52, '#f59ac0'], [-70, -250, 60, 80, '#e8a0a0'], [70, -250, 60, 80, '#e8a0a0'], [60, -110, 80, 50, '#a8503a'], [-40, 0, 70, 46, '#e8b04a'], [0, 160, 90, 60, '#e8707a'], [-90, 380, 40, 60, '#f4ead8']];
  return (
    <Info c={['#4a8ad0', '#13284a']} cy={1080}>
      <g transform="translate(540,1120) scale(0.95)">
        <circle cx={0} cy={-560} r={110} fill="#bfe3f5" {...P} />
        <path d="M-170,-430 Q-200,-200 -160,120 L-120,520 L-30,520 L0,200 L30,520 L120,520 L160,120 Q200,-200 170,-430 Q0,-480 -170,-430 Z" fill="#bfe3f5" {...P} />
        {org.map(([x, y, rx, ry, c], i) => <g key={i}>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={c} stroke={INK} strokeWidth={5} />
          {f > 6 + i * 5 && <Mutante x={x + 50} y={y - 20} s={0.32 * pop(f, 6 + i * 5)} seed={i * 7} />}
        </g>)}
      </g>
    </Info>
  );
};

const P16: React.FC = () => { // son más de cien distintas.
  const f = useCurrentFrame();
  return (
    <Info c={['#9a4ac8', '#2a0a40']} cy={1080}>
      {Array.from({ length: 100 }).map((_, i) => {
        const x = 130 + (i % 10) * 91, y = 600 + Math.floor(i / 10) * 92;
        return f > i * 0.45 ? <Mutante key={i} x={x} y={y} s={0.32 * pop(f, i * 0.45)} seed={i * 3 + 1} /> : null;
      })}
      <Cifra x={540} y={1610} texto="+100" s={0.6 * pop(f, 40)} />
    </Info>
  );
};

const P17: React.FC = () => { // Incluso dentro del mismo tumor,
  const f = useCurrentFrame();
  const z = ip(f, [16, 40], [0, 1]);
  return (
    <Info c={['#d05a6a', '#3a0e1a']} tarjeta={false} cy={1080} s={ip(f, [0, 58], [1.0, 1.1])}>
      <TejidoBase />
      <Tumor x={480} y={1180} s={1.0} />
      <LupaZoom x={700} y={900} r={240 * z} o={z} id="lzT">
        {[0, 1, 2, 3, 4].map((i) => <Mutante key={i} x={620 + (i % 3) * 90} y={840 + Math.floor(i / 3) * 120} s={0.4} seed={i * 5 + 2} />)}
      </LupaZoom>
      <Callout x={380} y={1300} tx={260} ty={1580} t="Tumor" o={pop(f, 8)} />
    </Info>
  );
};

const P18: React.FC = () => { // las células mutan y son diferentes entre sí.
  const f = useCurrentFrame();
  const cambio = Math.floor(f / 18);
  return (
    <Info c={['#d05a6a', '#3a0e1a']} cy={1080}>
      {Array.from({ length: 9 }).map((_, i) => (
        <Mutante key={i + '-' + cambio} x={250 + (i % 3) * 290} y={760 + Math.floor(i / 3) * 290} s={0.95 * (i === cambio % 9 ? pop(f % 18, 0) : 1)} seed={i * 13 + (i === cambio % 9 ? cambio : 0)} />
      ))}
      <Callout x={830} y={1340} tx={700} ty={1600} t="Todas distintas" o={pop(f, 30)} />
    </Info>
  );
};

const P19: React.FC = () => { // Si un medicamento mata a la mayoría,
  const f = useCurrentFrame();
  const cae = ip(f, [0, 18], [0, 1]);
  return (
    <Info c={['#4ab070', '#0a2a18']} cy={1080}>
      <PastillaB x={540} y={ip(f, [0, 18], [560, 760])} s={0.8} r={cae * 20} />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 220 + (i % 4) * 213, y = 1010 + Math.floor(i / 4) * 210;
        const res = i === 2 || i === 9;
        return <Mutante key={i} x={x} y={y} s={0.7} seed={i * 4} gris={res ? 0 : ip(f, [20 + i * 2, 30 + i * 2], [0, 1])} c={res ? '#e8505b' : undefined} />;
      })}
      <Impacto x={540} y={820} t={(f - 18) / 14} r={240} c={COL} />
    </Info>
  );
};

const P20: React.FC = () => { // las pocas resistentes sobreviven
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} cy={1080} s={ip(f, [0, 57], [1.05, 1.15])}>
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 220 + (i % 4) * 213, y = 1010 + Math.floor(i / 4) * 210;
        const res = i === 2 || i === 9;
        return res ? <Mutante key={i} x={x} y={y} s={0.7 + 0.1 * pop(f, 6)} seed={i * 4} c="#e8505b" casco={f > 8} /> : <Mutante key={i} x={x} y={y + 20} s={0.55} seed={i * 4} gris={1} />;
      })}
      <Callout x={220 + 2 * 213} y={1010} tx={700} ty={720} t="Resistentes" o={pop(f, 14)} />
    </Info>
  );
};

const P21: React.FC = () => { // y vuelven a crecer.
  const f = useCurrentFrame();
  const n = Math.min(16, 2 + Math.floor(f / 3));
  return (
    <Info c={['#d05a6a', '#3a0e1a']} cy={1080}>
      {Array.from({ length: n }).map((_, i) => <Mutante key={i} x={210 + (i % 4) * 220} y={740 + Math.floor(i / 4) * 220} s={0.62 * pop(f, i * 3)} seed={4} c="#e8505b" casco />)}
      <path d={`M960,${1500 - ip(f, [0, 40], [0, 500])} l0,-60 m-30,30 l30,-30 l30,30`} fill="none" stroke="#ff3a4a" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    </Info>
  );
};

const P22: React.FC = () => { // Por eso se combinan tratamientos,
  const f = useCurrentFrame();
  const j = ip(f, [0, 24], [0, 1]);
  return (
    <Info c={['#f0b040', '#5a3008']} cy={1080}>
      <Paso x={170} y={600} n={3} s={1} />
      <PastillaB x={540 - 260 * j - 80} y={960} s={0.65} r={-10} c="#3f9fe0" />
      <PastillaB x={540} y={960 - 120 * (1 - j)} s={0.65} c="#ff9a3c" />
      <PastillaB x={540 + 260 * j + 80} y={960} s={0.65} r={10} c="#7ed957" />
      <Impacto x={540} y={960} t={(f - 24) / 14} r={260} c="#fff" />
      {[0, 1, 2].map((i) => <Mutante key={i} x={300 + i * 240} y={1380} s={0.55} seed={4} c="#e8505b" casco gris={ip(f, [34 + i * 6, 44 + i * 6], [0, 1])} />)}
    </Info>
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
