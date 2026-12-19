/**
 * ¿Por qué el alzhéimer hace que tu abuela olvide a su familia? (2026-12-19, guion del usuario).
 * Tono tierno: Doña Rosa (la abuela), Don Beto (su hijo de 50, con flores), Diego (el nieto),
 * Beto de niño (5 años) y Rosa de joven (30) y de niña en sus recuerdos.
 * Explicación: memoria que se borra de lo nuevo a lo viejo (ley de Ribot), hipocampo con placas y ovillos,
 * recuerdos antiguos repartidos por la corteza, y la emoción que dura más que el recuerdo (Guzmán-Vélez 2014).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, salto, rebote, susto } from '../../lib/Reparto';
import { Sala, Sillon } from '../../lib/Invierno';
import { Reloj, Plato, Comedor, Ventana } from '../../lib/Escenarios';
import { BurbujaSueno, Corazon, Corazones, Cifra } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita, camViaje } from '../../lib/Anatomia';
import { CabezaCorte } from '../../lib/Neuro';
import { Parque } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1776;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const FONT = 'Poppins, sans-serif';

// =============== reparto ===============
const ROSA: Rasgos = { ...REPARTO.abuela, ropa: 'sueter', color: '#b48ad0', colorS: '#9068b0', color2: '#f4ecd8', extras: ['perlas'] };
const ROSA_JOVEN: Rasgos = { ...REPARTO.abuela, nombre: 'Rosa joven', arrugas: false, peinado: 'bob', pelo: '#2a1a14', peloBrillo: '#5a3a2a',
  ropa: 'vestido', color: '#e8703a', colorS: '#c8562a', color2: '#ffd23f', manga: 'ninguna', extras: ['aretes'] };
const ROSA_NINA: Rasgos = { ...REPARTO.abuela, nombre: 'Rosita', arrugas: false, peinado: 'trenzas', pelo: '#2a1a14', peloBrillo: '#5a3a2a',
  ropa: 'vestido', color: '#3fb8a8', colorS: '#2a9488', color2: '#ff5aa0', manga: 'ninguna', cara: [158, 160], extras: [], labios: undefined };
const BETO: Rasgos = { ...REPARTO.beto, ropa: 'saco', color: '#4a6a8a', colorS: '#38546e', color2: '#ffd23f', accesorio: '#c8403a', manga: 'larga', extras: ['reloj'] };
const BETO_NINO: Rasgos = { nombre: 'Betito', piel: '#c8885a', pielS: '#aa6c42', cachete: '#e0707a', peinado: 'raya', pelo: '#3a2a24', peloBrillo: '#5a4a40',
  pecas: true, ropa: 'playera', color: '#f2c84a', colorS: '#d0a82a', manga: 'corta', iris: '#4a3018', cara: [158, 160], extras: [] };
const DIEGO: Rasgos = { ...REPARTO.diego };

// =============== utilería ===============
/** Ramo de flores */
const Flores: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {[-30, -10, 10, 30].map((dx, i) => <path key={i} d={`M0,90 Q${dx * 0.5},40 ${dx},-20`} fill="none" stroke="#3a8a3a" strokeWidth={8} />)}
    {[[-36, -30, '#ff5a7a'], [0, -56, '#ffd23f'], [36, -30, '#ff9ad0'], [-18, -4, '#ffffff'], [20, -6, '#ff5a7a']].map(([cx, cy, c], i) => (
      <g key={i} transform={`translate(${cx},${cy})`}>
        {Array.from({ length: 6 }).map((_, k) => <circle key={k} cx={Math.cos(k) * 14} cy={Math.sin(k) * 14} r={12} fill={c as string} stroke={INK} strokeWidth={3} />)}
        <circle r={9} fill="#ffb04a" stroke={INK} strokeWidth={3} />
      </g>
    ))}
    <path d="M-40,40 L40,40 L14,110 L-14,110 Z" fill="#f4ecd8" {...P} strokeWidth={5} />
    <path d="M-16,64 L16,64" stroke="#c8403a" strokeWidth={10} />
  </g>
);

type FotoT = 'boda' | 'bebe' | 'casa' | 'cumple' | 'playa' | 'visita' | 'nino';
/** Foto tipo polaroid con escena simple y año (cifra) */
const Foto: React.FC<{ x: number; y: number; s?: number; r?: number; t: FotoT; anio?: string; o?: number; borra?: number; sepia?: number }> = ({ x, y, s = 1, r = 0, t, anio, o = 1, borra = 0, sepia = 0 }) => {
  const f = useCurrentFrame();
  const fondo = { boda: '#ffd0e0', bebe: '#cfe8ff', casa: '#bfe6fa', cumple: '#ffe8a0', playa: '#9fdcff', visita: '#ffe0c8', nino: '#c8f0c0' }[t];
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <rect x={-96} y={-110} width={192} height={230} rx={8} fill="#000" opacity={0.25} transform="translate(8,10)" />
      <rect x={-96} y={-110} width={192} height={230} rx={8} fill="#fbf6ea" {...P} strokeWidth={5} />
      <g opacity={1 - borra}>
        <rect x={-80} y={-94} width={160} height={150} fill={fondo} stroke={INK} strokeWidth={3} />
        {t === 'boda' && <g><Corazon x={0} y={-24} s={0.8} c="#ff5a7a" /><path d="M-50,40 L-30,-10 L-10,40 Z" fill="#fff" stroke={INK} strokeWidth={3} /><path d="M10,40 L30,-6 L50,40 Z" fill="#3a3a4a" stroke={INK} strokeWidth={3} /></g>}
        {t === 'bebe' && <g><ellipse cx={0} cy={20} rx={56} ry={26} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={-22} cy={4} r={22} fill="#f0c09a" stroke={INK} strokeWidth={3} /><path d="M-30,2 q4,4 8,0 M-18,2 q4,4 8,0" fill="none" stroke={INK} strokeWidth={3} /></g>}
        {t === 'casa' && <g><path d="M-50,40 L-50,-10 L0,-50 L50,-10 L50,40 Z" fill="#e8703a" stroke={INK} strokeWidth={3} /><rect x={-12} y={6} width={24} height={34} fill="#6a3a2a" /><circle cx={50} cy={-70} r={14} fill="#ffd23f" /></g>}
        {t === 'cumple' && <g><rect x={-46} y={-6} width={92} height={46} rx={6} fill="#ff9ad0" stroke={INK} strokeWidth={3} /><rect x={-46} y={-6} width={92} height={12} fill="#fff" />{[-24, 0, 24].map((cx) => <g key={cx}><rect x={cx - 4} y={-32} width={8} height={26} fill="#6ec8ff" /><ellipse cx={cx} cy={-38 + Math.sin(f / 3 + cx) * 2} rx={5} ry={8} fill="#ffb04a" /></g>)}</g>}
        {t === 'playa' && <g><rect x={-80} y={0} width={160} height={56} fill="#3f8ae0" /><rect x={-80} y={30} width={160} height={26} fill="#f2d89a" /><circle cx={40} cy={-50} r={18} fill="#ffd23f" /><path d="M-50,30 L-50,-30 M-70,-30 Q-50,-56 -30,-30 Z" fill="#ff5a5a" stroke={INK} strokeWidth={3} /></g>}
        {t === 'visita' && <g><Flores x={0} y={-6} s={0.55} /></g>}
        {t === 'nino' && <g><circle cx={0} cy={-10} r={34} fill="#c8885a" stroke={INK} strokeWidth={3} /><path d="M-30,-26 Q0,-56 30,-26" fill="#3a2a24" /><path d="M-26,40 Q0,10 26,40 Z" fill="#f2c84a" stroke={INK} strokeWidth={3} /><path d="M-12,-12 h4 M8,-12 h4 M-10,4 q10,8 20,0" stroke={INK} strokeWidth={3} fill="none" /></g>}
        {sepia > 0 && <rect x={-80} y={-94} width={160} height={150} fill="#c8902a" opacity={0.3 * sepia} />}
      </g>
      {borra > 0 && <rect x={-80} y={-94} width={160} height={150} fill="none" stroke="#8a8aa0" strokeWidth={4} strokeDasharray="10 8" opacity={borra} />}
      {anio && <text x={0} y={100} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={INK} opacity={1 - borra * 0.6}>{anio}</text>}
    </g>
  );
};

/** Goma de borrar con carita */
const Goma: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-40} width={140} height={80} rx={14} fill="#ff9ab0" {...P} />
    <rect x={10} y={-40} width={60} height={80} rx={10} fill="#6ec8ff" {...P} strokeWidth={5} />
    <Carita x={-30} y={-6} k={0.8} ojos="normal" boca="plana" piel="#ff9ab0" />
  </g>
);

/** Videocasete rebobinando (los carretes giran al revés) */
const Casete: React.FC<{ x: number; y: number; s?: number; vel?: number }> = ({ x, y, s = 1, vel = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-170} width={600} height={340} rx={30} fill="#2a2a34" {...P} />
      <rect x={-300} y={-170} width={600} height={60} rx={30} fill="#3a3a48" />
      <rect x={-200} y={-100} width={400} height={140} rx={20} fill="#c8d4e4" {...P} strokeWidth={5} />
      {[-110, 110].map((cx, i) => (
        <g key={cx} transform={`translate(${cx},-30) rotate(${-f * 14 * vel})`}>
          <circle r={i === 0 ? 60 : 40} fill="#4a3a30" stroke={INK} strokeWidth={4} />
          <circle r={24} fill="#f4f4f6" stroke={INK} strokeWidth={4} />
          {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={-4} y={-22} width={8} height={12} fill={INK} transform={`rotate(${a})`} />)}
        </g>
      ))}
      <rect x={-240} y={70} width={480} height={70} rx={10} fill="#ffd23f" {...P} strokeWidth={4} />
      <rect x={-220} y={86} width={200} height={10} rx={5} fill="#e8703a" /><rect x={-220} y={106} width={300} height={10} rx={5} fill="#e8703a" opacity={0.6} />
      {/* símbolo rebobinar */}
      <g transform="translate(0,-240)">
        <circle r={70} fill="#ff5a5a" {...P} opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 5))} />
        <path d="M-6,-30 L-46,0 L-6,30 Z M40,-30 L0,0 L40,30 Z" fill="#fff" />
      </g>
    </g>
  );
};

/** Tira de película con fotos, que corre hacia atrás */
const Tira: React.FC<{ y: number; off: number; fotos: FotoT[]; anios: string[] }> = ({ y, off, fotos, anios }) => (
  <g>
    <rect x={-200} y={y - 150} width={1480} height={300} fill="#1d1416" {...P} />
    {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={-200 + ((i * 60 + off) % 1560) - 60} y={y - 136} width={30} height={22} rx={4} fill="#f4ecd8" />)}
    {Array.from({ length: 26 }).map((_, i) => <rect key={'b' + i} x={-200 + ((i * 60 + off) % 1560) - 60} y={y + 114} width={30} height={22} rx={4} fill="#f4ecd8" />)}
    {fotos.map((t, i) => {
      const fx = -60 + ((i * 280 + off) % 1680) - 200;
      return <Foto key={i} x={fx} y={y} s={0.85} t={t} anio={anios[i]} />;
    })}
  </g>
);

/**
 * Cerebro en corte sagital (frontal a la izquierda) con hipocampo en forma de caballito de mar.
 * hipo = brillo del hipocampo; placas = placas y ovillos que lo apagan; red = red de recuerdos viejos en la corteza.
 */
const HIPO = { x: 560, y: 1110 };
const CerebroSag: React.FC<{ hipo?: number; placas?: number; red?: number; caraHipo?: 'feliz' | 'sueño' | 'normal'; fuerte?: number }> = ({ hipo = 0, placas = 0, red = 0, caraHipo = 'feliz', fuerte = 0 }) => {
  const f = useCurrentFrame();
  const cerebro = 'M180,1000 C170,800 330,640 540,640 C760,640 920,760 920,930 C925,1040 880,1120 800,1150 C760,1170 720,1160 690,1180 C640,1210 560,1220 480,1200 C400,1180 330,1190 270,1150 C210,1110 185,1060 180,1000 Z';
  const nodos = Array.from({ length: 30 }).map((_, i) => {
    const a = rnd(i + 3) * Math.PI * 2, rr = 0.35 + rnd(i + 9) * 0.6;
    return [550 + Math.cos(a) * 330 * rr, 900 + Math.sin(a) * 210 * rr] as [number, number];
  }).filter(([x, y]) => Math.hypot(x - HIPO.x, y - HIPO.y) > 120);
  const links: [number, number][] = [];
  nodos.forEach((a, i) => nodos.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 190) links.push([i, j]); }));
  const apaga = placas * 0.75;
  return (
    <g>
      <defs>
        <radialGradient id="cs-cortex" cx="42%" cy="35%" r="75%"><stop offset="0" stopColor="#ffe0ea" /><stop offset=".7" stopColor="#f08ab0" /><stop offset="1" stopColor="#c85a88" /></radialGradient>
        <radialGradient id="cs-hipo" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#fff2b0" /><stop offset="1" stopColor="#f0a830" /></radialGradient>
        <filter id="cs-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
        <filter id="cs-blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
        <clipPath id="cs-clip"><path d={cerebro} /></clipPath>
      </defs>
      {/* sombra proyectada */}
      <ellipse cx={560} cy={1360} rx={380} ry={50} fill="#000" opacity={0.35} filter="url(#cs-blur)" />
      {/* tallo y cerebelo */}
      <path d="M620,1160 Q640,1260 610,1360 L690,1360 Q700,1260 700,1160 Z" fill="#e07a9a" {...P} />
      <ellipse cx={800} cy={1200} rx={130} ry={74} fill="#e88aa8" {...P} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${690 + k * 10},${1160 + k * 18} Q800,${1150 + k * 22} ${915 - k * 10},${1190 + k * 12}`} fill="none" stroke="#b04a78" strokeWidth={6} />)}
      {/* corteza */}
      <path d={cerebro} fill="url(#cs-cortex)" {...P} />
      <g clipPath="url(#cs-clip)">
        {Array.from({ length: 11 }).map((_, r) => {
          const y0 = 680 + r * 50;
          let d = `M150,${y0}`;
          for (let k = 1; k <= 12; k++) d += ` Q${150 + k * 66 - 33},${y0 + (k % 2 ? 26 : -26) + Math.sin(r + k) * 8} ${150 + k * 66},${y0 + Math.sin(k * 1.3 + r) * 12}`;
          return <g key={r}><path d={d} fill="none" stroke="#b04a78" strokeWidth={9} strokeLinecap="round" opacity={0.75} /><path d={d} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} transform="translate(-3,-6)" /></g>;
        })}
        {/* lóbulo temporal más oscuro donde vive el hipocampo */}
        <ellipse cx={520} cy={1130} rx={260} ry={90} fill="#c85a88" opacity={0.35} />
        <ellipse cx={420} cy={760} rx={140} ry={50} fill="#fff" opacity={0.3} filter="url(#cs-blur2)" />
      </g>
      {/* red de recuerdos viejos repartidos */}
      {red > 0 && (
        <g opacity={red}>
          {links.map(([i, j], k) => {
            const [ax, ay] = nodos[i], [bx, by] = nodos[j];
            const p = ((f * 1.5 + k * 13) % 60) / 60;
            return <g key={k}>
              <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#fff6a0" strokeWidth={6 + fuerte * 8} opacity={0.75} strokeLinecap="round" />
              <circle cx={ax + (bx - ax) * p} cy={ay + (by - ay) * p} r={7 + fuerte * 4} fill="#fff" />
            </g>;
          })}
          {nodos.map(([x, y], i) => <g key={'n' + i}>
            <circle cx={x} cy={y} r={30 + fuerte * 10} fill="#ffd23f" opacity={0.35} filter="url(#cs-blur2)" />
            <circle cx={x} cy={y} r={14 + fuerte * 6} fill="#ffe680" stroke={INK} strokeWidth={4} />
          </g>)}
        </g>
      )}
      {/* hipocampo (caballito de mar) */}
      <g>
        {hipo > 0 && <ellipse cx={HIPO.x} cy={HIPO.y} rx={170} ry={90} fill="#ffd23f" opacity={0.5 * hipo * (1 - apaga) * (0.75 + 0.25 * Math.sin(f / 4))} filter="url(#cs-blur)" />}
        <path d={`M${HIPO.x - 110},${HIPO.y - 30} C${HIPO.x - 70},${HIPO.y - 70} ${HIPO.x + 30},${HIPO.y - 60} ${HIPO.x + 80},${HIPO.y - 20} C${HIPO.x + 120},${HIPO.y + 10} ${HIPO.x + 110},${HIPO.y + 60} ${HIPO.x + 70},${HIPO.y + 60} C${HIPO.x + 40},${HIPO.y + 58} ${HIPO.x + 40},${HIPO.y + 30} ${HIPO.x + 60},${HIPO.y + 24}`}
          fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
        <path d={`M${HIPO.x - 110},${HIPO.y - 30} C${HIPO.x - 70},${HIPO.y - 70} ${HIPO.x + 30},${HIPO.y - 60} ${HIPO.x + 80},${HIPO.y - 20} C${HIPO.x + 120},${HIPO.y + 10} ${HIPO.x + 110},${HIPO.y + 60} ${HIPO.x + 70},${HIPO.y + 60} C${HIPO.x + 40},${HIPO.y + 58} ${HIPO.x + 40},${HIPO.y + 30} ${HIPO.x + 60},${HIPO.y + 24}`}
          fill="none" stroke={placas > 0.5 ? '#b8a890' : 'url(#cs-hipo)'} strokeWidth={34} strokeLinecap="round" />
        <path d={`M${HIPO.x - 100},${HIPO.y - 34} C${HIPO.x - 60},${HIPO.y - 64} ${HIPO.x + 30},${HIPO.y - 56} ${HIPO.x + 76},${HIPO.y - 22}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} strokeDasharray="14 10" />
        <circle cx={HIPO.x - 118} cy={HIPO.y - 28} r={30} fill={placas > 0.5 ? '#c8b8a0' : '#ffd86a'} {...P} />
        <Carita x={HIPO.x - 118} y={HIPO.y - 34} k={0.7} ojos={caraHipo} boca={caraHipo === 'sueño' ? 'triste' : 'sonrisa'} piel="#ffd86a" />
      </g>
      {/* placas de amiloide (manchitas) y ovillos de tau (marañas) */}
      {placas > 0 && Array.from({ length: 9 }).map((_, i) => {
        const a = i * 0.7, d = 60 + (i % 3) * 40;
        const x = HIPO.x + Math.cos(a) * d * 1.3, y = HIPO.y + Math.sin(a) * d * 0.7;
        const s = pop(placas * 60, i * 5) * (0.7 + rnd(i) * 0.5);
        return i % 3 === 2
          ? <path key={i} transform={`translate(${x},${y}) scale(${s})`} d="M-20,0 q10,-24 20,0 t20,0 q-10,24 -30,6 q-10,-16 10,-20 q20,6 8,24" fill="none" stroke="#5a4a6a" strokeWidth={6} strokeLinecap="round" />
          : <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
            <path d="M-24,-6 Q-20,-26 0,-24 Q22,-28 26,-4 Q30,18 8,24 Q-16,30 -26,12 Z" fill="#8a7a8a" stroke={INK} strokeWidth={4} />
            <circle cx={-6} cy={-6} r={4} fill="#5a4a5a" /><circle cx={10} cy={4} r={3} fill="#5a4a5a" />
          </g>;
      })}
    </g>
  );
};

/** Calendario de hojas con año (cifra) */
const Calendario: React.FC<{ x: number; y: number; s?: number; anio: string; vuela?: number }> = ({ x, y, s = 1, anio, vuela = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-200} y={-180} width={400} height={380} rx={20} fill="#fbf6ea" {...P} />
    <rect x={-200} y={-180} width={400} height={90} rx={20} fill="#e8503a" {...P} />
    {[-110, 110].map((cx) => <rect key={cx} x={cx - 10} y={-210} width={20} height={60} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />)}
    <text x={0} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill={INK}>{anio}</text>
    {vuela > 0 && <g transform={`translate(${vuela * 300},${-vuela * 400}) rotate(${vuela * 60})`} opacity={1 - vuela}>
      <rect x={-200} y={-90} width={400} height={290} fill="#fffdf6" {...P} strokeWidth={4} />
    </g>}
  </g>
);

/** Brillo cálido en el pecho (la emoción que se queda) */
const BrilloPecho: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const f = useCurrentFrame();
  if (k <= 0) return null;
  return (
    <g>
      <circle cx={x} cy={y} r={170 * k} fill="#ffcf6a" opacity={0.28 * k * (0.8 + 0.2 * Math.sin(f / 6))} filter="url(#cs-blur)" />
      <circle cx={x} cy={y} r={90 * k} fill="#ffe8a0" opacity={0.35 * k} />
      <Corazon x={x} y={y} s={0.7 * k * (1 + 0.06 * Math.sin(f / 4))} c="#ff5a7a" cara />
    </g>
  );
};

const BlurDefs: React.FC = () => (
  <defs><filter id="cs-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="al-borroso" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" /></filter></defs>
);

/** Mesita con lámpara y florero (al lado del sillón) */
const Mesita: React.FC<{ x: number; y: number; flores?: boolean; llaves?: number }> = ({ x, y, flores = false, llaves = -1 }) => (
  <g>
    <rect x={x - 90} y={y} width={180} height={24} rx={8} fill="#8a5a3a" {...P} strokeWidth={5} />
    <rect x={x - 70} y={y + 24} width={16} height={150} fill="#6a4228" {...P} strokeWidth={4} /><rect x={x + 54} y={y + 24} width={16} height={150} fill="#6a4228" {...P} strokeWidth={4} />
    {flores && <g><rect x={x - 26} y={y - 70} width={52} height={70} rx={14} fill="#6ec8ff" {...P} strokeWidth={4} /><Flores x={x} y={y - 140} s={0.6} /></g>}
    {llaves >= 0 && <g transform={`translate(${x + 50},${y - 14})`} opacity={1 - llaves}>
      <circle r={16} fill="none" stroke="#c8ccd8" strokeWidth={6} /><rect x={10} y={-6} width={46} height={12} rx={4} fill="#ffd23f" stroke={INK} strokeWidth={3} /><rect x={44} y={6} width={8} height={10} fill="#ffd23f" stroke={INK} strokeWidth={2} />
    </g>}
    {llaves > 0 && <g transform={`translate(${x + 50},${y - 14})`} opacity={llaves}><rect x={-20} y={-20} width={80} height={40} rx={10} fill="none" stroke="#c8ccd8" strokeWidth={4} strokeDasharray="8 8" /></g>}
  </g>
);

/** Sala de Rosa con sillón; Rosa sentada en (rx, 1010) */
const SalaRosa: React.FC<{ rx?: number; rosa: React.ReactNode; puerta?: boolean; mesita?: React.ReactNode; children?: React.ReactNode; reloj?: number }> = ({ rx = 540, rosa, puerta = false, mesita, children, reloj }) => (
  <Sala>
    {puerta && <g>
      <rect x={640} y={880} width={240} height={620} fill="#3a2230" {...P} />
      <rect x={660} y={900} width={200} height={600} fill="#a8683a" {...P} strokeWidth={5} />
      <rect x={685} y={930} width={150} height={220} rx={8} fill="none" stroke="#7a4a28" strokeWidth={6} /><rect x={685} y={1190} width={150} height={260} rx={8} fill="none" stroke="#7a4a28" strokeWidth={6} />
      <circle cx={835} cy={1200} r={12} fill="#ffd23f" stroke={INK} strokeWidth={4} />
    </g>}
    {reloj !== undefined && <Reloj x={180} y={940} r={80} hora={reloj} cara={false} />}
    <Sillon x={rx} y={1120} w={520} c="#7a5a8a" />
    {rosa}
    {/* cobija tejida sobre las piernas */}
    <path d={`M${rx - 230},1300 Q${rx},1270 ${rx + 230},1300 L${rx + 250},1520 L${rx - 250},1520 Z`} fill="#e8a0b0" {...P} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${rx - 230 + i * 4},${1330 + i * 32} Q${rx},${1305 + i * 32} ${rx + 230 + i * 4},${1330 + i * 32}`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="12 8" opacity={0.6} />)}
    {mesita}
    {children}
  </Sala>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué el alzhéimer hace que tu abuela olvide a su familia?
  const f = useCurrentFrame();
  if (f < 62) {
    const z = ip(f, [0, 34, 60], [1.0, 1.05, 4.2]);
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <BlurDefs />
        <Cam cx={ip(f, [0, 34, 60], [560, 560, 360])} cy={ip(f, [0, 34, 60], [1000, 990, 830])} s={z}>
          <SalaRosa rx={360} rosa={<Persona r={ROSA} x={360} y={1010} s={0.85} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [0.8, 0], parpado: 0.15 }} {...pose('reposo', f)} />}>
            <Persona r={BETO} x={760} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0.1] }} brazoD={{ e: [230, 200], m: [120, 300] }} brazoI={{ e: [-230, 160], m: [-140, 140], mano: 'abierta' }} mov={rebote(f, 0.2, 0.15)} />
            <Flores x={640} y={1140} s={0.8} r={-15} />
            <Persona r={DIEGO} x={985} y={1060} s={0.78} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} {...pose('saluda', f)} />
          </SalaRosa>
        </Cam>
      </Stage>
    );
  }
  const g = f - 62;
  return (
    <LaminaDoc tono="vino">
      <BlurDefs />
      <Cam cx={560} cy={960} s={ip(g, [0, 40], [1.6, 1.15])}>
        <CabezaCorte x={540} y={1000} s={2.0} abre={lin(g, [0, 14], [0, 1])} brillo={1} />
      </Cam>
      <Impacto x={560} y={820} t={(g - 4) / 18} r={200} c="#ffe8a0" />
    </LaminaDoc>
  );
};

const P2: React.FC = () => { // No te olvidó.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh>
      <BlurDefs />
      <Cam cx={500} cy={880} s={ip(f, [0, 39], [1.45, 1.6])}>
        <SalaRosa rx={400} rosa={<Persona r={ROSA} x={400} y={1010} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.8, -0.1], rubor: 1 }} brazoD={{ e: [220, 180], m: [300, 220], mano: 'abierta', rot: 20 }} brazoI={{ e: [-230, 200], m: [-200, 380] }} />}>
          <Persona r={BETO} x={800} y={1010} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0] }} brazoI={{ e: [-230, 180], m: [-330, 220], mano: 'abierta' }} />
          <Corazones x={600} y={760} n={4} o={lin(f, [8, 18], [0, 1])} c="#ff8ab0" />
        </SalaRosa>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Te está recordando niño.
  const f = useCurrentFrame();
  const b = pop(f, 4);
  return (
    <Stage fondo="ciruela" bokeh>
      <BlurDefs />
      <Cam cx={540} cy={ip(f, [0, 64], [960, 900])} s={1.05}>
        <SalaRosa rx={330} rosa={<Persona r={ROSA} x={330} y={1060} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.6, -0.8], parpado: 0.2 }} {...pose('reposo', f)} />} />
        <g opacity={b}>
          <BurbujaSueno x={660} y={720} s={1.25} desdeX={420} desdeY={860}>
            <rect x={-160} y={-120} width={320} height={240} rx={110} fill="#fff4d0" />
            <Persona r={BETO_NINO} x={0} y={-10} s={0.42} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} {...pose('celebra', f)} mov={salto(f % 40, 6, 60, 18)} />
          </BurbujaSueno>
        </g>
      </Cam>
    </Stage>
  );
};

const FILA: { t: FotoT; a: string }[] = [{ t: 'nino', a: '1958' }, { t: 'boda', a: '1972' }, { t: 'bebe', a: '1976' }, { t: 'cumple', a: '2005' }, { t: 'visita', a: '2026' }];
const Tendedero: React.FC<{ borra: (i: number) => number; f: number }> = ({ borra, f }) => (
  <g>
    <path d="M-40,760 Q540,840 1120,760" fill="none" stroke="#f4ecd8" strokeWidth={8} />
    {FILA.map((p, i) => {
      const x = 130 + i * 205, y = 900 + Math.sin((i / 4) * Math.PI) * 30;
      return <g key={i}>
        <Foto x={x} y={y} s={0.9} r={Math.sin(f / 20 + i) * 4} t={p.t} anio={p.a} borra={borra(i)} sepia={i < 3 ? 1 : 0} />
        <rect x={x - 10} y={y - 125} width={20} height={36} rx={4} fill="#c8a060" stroke={INK} strokeWidth={3} />
      </g>;
    })}
  </g>
);

const P4: React.FC = () => { // El alzhéimer no borra los recuerdos al azar:
  const f = useCurrentFrame();
  const dado = lin(f, [30, 70], [0, 1]);
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={960} s={ip(f, [0, 89], [1.0, 1.06])}>
        <Tendedero borra={() => 0} f={f} />
        <g transform={`translate(${ip(f, [30, 60], [-120, 540])},${1300 - Math.abs(Math.sin(f / 4)) * 80 * (1 - lin(f, [55, 65], [0, 1]))}) rotate(${f * 12 * (1 - lin(f, [55, 65], [0, 1]))}) scale(${dado > 0 ? 1 : 0})`}>
          <rect x={-70} y={-70} width={140} height={140} rx={24} fill="#fff" {...P} />
          {[[-36, -36], [36, 36], [0, 0], [-36, 36], [36, -36]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={12} fill={INK} />)}
        </g>
        {f > 66 && <Tache x={640} y={1220} s={pop(f, 66)} />}
      </Cam>
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // borra del más nuevo al más viejo,
  const f = useCurrentFrame();
  const borra = (i: number) => (i >= 2 ? lin(f, [6 + (4 - i) * 18, 24 + (4 - i) * 18], [0, 1]) : 0);
  const gx = ip(f, [0, 70], [1000, 420]);
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={960} s={1.06}>
        <Tendedero borra={borra} f={f} />
        <Goma x={gx} y={1100 + Math.sin(f / 2) * 14} s={1.1} r={-15 + Math.sin(f / 2) * 10} />
        {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={gx + 40 + i * 18} cy={1170 + ((f * 3 + i * 9) % 40)} r={6} fill="#ff9ab0" opacity={0.7} />)}
        <path d="M880,1300 L300,1300" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" opacity={lin(f, [10, 20], [0, 1])} />
        <path d="M330,1270 L290,1300 L330,1330" fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={lin(f, [10, 20], [0, 1])} />
      </Cam>
    </LaminaDoc>
  );
};

const P6: React.FC = () => { // como rebobinar una película.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh>
      <Cam cx={540} cy={960} s={ip(f, [0, 60], [1.1, 1.0])}>
        <Tira y={760} off={-f * 14 + 3000} fotos={['visita', 'cumple', 'bebe', 'boda', 'nino', 'casa']} anios={['2026', '2005', '1976', '1972', '1958', '1950']} />
        <Casete x={540} y={1330} s={1.25} vel={1.4} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Todo empieza en el hipocampo,
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, 550, 960, 0.85], [40, HIPO.x, HIPO.y, 1.45]]);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={c.cx} cy={c.cy} s={c.s}>
        <CerebroSag hipo={lin(f, [16, 30], [0, 1])} />
      </Cam>
      <Impacto x={540} y={960} t={(f - 38) / 16} r={260} c="#ffe8a0" />
      <Callout x={420} y={880} tx={300} ty={700} t="Hipocampo" o={lin(f, [40, 48], [0, 1])} s={1.4} />
    </LaminaDoc>
  );
};

const P8: React.FC = () => { // la parte del cerebro que guarda lo que acabas de vivir.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={HIPO.x} cy={HIPO.y - 20} s={ip(f, [0, 92], [1.45, 1.35])}>
        <CerebroSag hipo={1} />
        {[0, 1, 2].map((k) => {
          const p = lin(f, [10 + k * 24, 40 + k * 24], [0, 1]);
          return p > 0 && p < 1 ? <Foto key={k} x={HIPO.x + 300 - p * 360} y={HIPO.y - 260 + p * 230} s={0.4 * (1 - p * 0.6)} r={p * 40} t={(['visita', 'cumple', 'casa'] as FotoT[])[k]} /> : null;
        })}
      </Cam>
      <Callout x={420} y={1040} tx={480} ty={1360} t="Hipocampo" o={lin(f, [4, 12], [0, 1])} s={1.3} />
      <Callout x={760} y={760} tx={720} ty={620} t="Recuerdos nuevos" o={lin(f, [30, 40], [0, 1])} s={1.15} />
      <Escala texto="1 cm" o={lin(f, [0, 10], [0, 1])} />
    </LaminaDoc>
  );
};

const P9: React.FC = () => { // Por eso lo primero que se pierde es lo reciente:
  const f = useCurrentFrame();
  const pl = lin(f, [6, 60], [0, 1]);
  return (
    <LaminaDoc tono="noche">
      <Cam cx={HIPO.x} cy={HIPO.y - 10} s={1.4}>
        <CerebroSag hipo={1} placas={pl} caraHipo={pl > 0.6 ? 'sueño' : 'normal'} />
        {pl > 0.5 && <Foto x={HIPO.x + 200} y={HIPO.y - 200} s={0.4} r={10} t="visita" borra={lin(f, [50, 80], [0, 1])} o={1 - lin(f, [80, 92], [0, 1])} />}
      </Cam>
      <Callout x={430} y={1110} tx={470} ty={1420} t="Placas de amiloide" o={lin(f, [24, 32], [0, 1])} s={1.05} />
      <Callout x={720} y={1000} tx={660} ty={720} t="Ovillos de tau" o={lin(f, [40, 48], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // dónde dejó las llaves,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <BlurDefs />
      <Cam cx={ip(f, [0, 48], [560, 640])} cy={ip(f, [0, 48], [960, 1000])} s={ip(f, [0, 48], [1.05, 1.45])}>
        <SalaRosa rx={420} rosa={<Persona r={ROSA} x={420} y={1010} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.9, 0.5] }} {...pose('piensa', f)} />}
          mesita={<Mesita x={790} y={1260} llaves={lin(f, [12, 34], [0, 1])} />} />
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // si ya comió,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <BlurDefs />
      <Cam cx={540} cy={1060} s={1.5}>
        <Comedor mesaY={1300}>
          <g filter={f > 6 ? 'url(#al-borroso)' : undefined} opacity={1 - lin(f, [8, 22], [0, 0.55])}><Plato x={540} y={1260} s={1.1} montaña={0.2} /></g>
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // tu visita de ayer.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={960} s={ip(f, [0, 41], [1.0, 1.1])}>
        <Calendario x={300} y={1000} s={0.8} anio="18" />
        <Foto x={720} y={1000} s={1.6} r={6} t="visita" borra={lin(f, [10, 34], [0, 1])} />
      </Cam>
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // Los recuerdos viejos están guardados en otra parte,
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, HIPO.x, HIPO.y, 1.4], [40, 550, 960, 0.85]]);
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={c.cx} cy={c.cy} s={c.s}>
        <CerebroSag hipo={0.4} placas={1} caraHipo="sueño" red={lin(f, [34, 70], [0, 1])} />
      </Cam>
      <Callout x={420} y={720} tx={300} ty={560} t="Corteza cerebral" o={lin(f, [56, 66], [0, 1])} s={1.3} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // más repartidos y más fuertes,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={550} cy={940} s={ip(f, [0, 64], [0.85, 0.95])}>
        <CerebroSag hipo={0.4} placas={1} caraHipo="sueño" red={1} fuerte={lin(f, [24, 50], [0, 1])} />
        {[[330, 800, 'boda'], [720, 760, 'nino'], [800, 980, 'bebe']].map(([x, y, t], i) => <Foto key={i} x={x as number} y={(y as number) - 120} s={0.42 * pop(f, 6 + i * 6)} r={(i - 1) * 8} t={t as FotoT} sepia={1} />)}
      </Cam>
      <Callout x={330} y={1000} tx={380} ty={1420} t="Redes de neuronas" o={lin(f, [8, 16], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // y resisten mucho más.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={550} cy={940} s={0.95}>
        <CerebroSag hipo={0.3} placas={1} caraHipo="sueño" red={1} fuerte={1} />
        {/* manchitas que rebotan contra la red encendida */}
        {[0, 1, 2].map((k) => {
          const p = ((f + k * 18) % 40) / 40;
          return <g key={k} transform={`translate(${200 + k * 300},${560 + Math.abs(Math.sin(p * Math.PI)) * 160})`} opacity={0.8}>
            <path d="M-24,-6 Q-20,-26 0,-24 Q22,-28 26,-4 Q30,18 8,24 Q-16,30 -26,12 Z" fill="#8a7a8a" stroke={INK} strokeWidth={4} />
          </g>;
        })}
        <ellipse cx={550} cy={900} rx={420} ry={300} fill="none" stroke="#fff6a0" strokeWidth={10} opacity={0.4 + 0.3 * Math.sin(f / 3)} strokeDasharray="30 20" />
      </Cam>
    </LaminaDoc>
  );
};

/** Pueblo de la infancia de Rosa (dentro de una burbuja) */
const Pueblo: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-260} y={-200} width={520} height={400} rx={180} fill="#9fdcff" />
    <circle cx={150} cy={-110} r={40} fill="#ffd23f" stroke={INK} strokeWidth={4} />
    <path d="M-260,40 Q-100,0 0,30 Q120,0 260,30 L260,200 L-260,200 Z" fill="#7ed957" stroke={INK} strokeWidth={4} />
    {[[-170, -20, '#e8703a'], [-60, -40, '#ffd23f'], [60, -30, '#ff9ad0']].map(([x, y, c], i) => (
      <g key={i}><rect x={(x as number) - 44} y={y as number} width={88} height={80} fill={c as string} stroke={INK} strokeWidth={4} />
        <path d={`M${(x as number) - 54},${y} L${x},${(y as number) - 50} L${(x as number) + 54},${y} Z`} fill="#c8403a" stroke={INK} strokeWidth={4} />
        <rect x={(x as number) - 12} y={(y as number) + 40} width={24} height={40} fill="#6a3a2a" /></g>
    ))}
    {/* papel picado */}
    <path d="M-240,-150 Q0,-110 240,-150" fill="none" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-220 + i * 66} y={-146 + Math.sin(i / 6 * Math.PI) * 20 + Math.sin(f / 6 + i) * 3} width={44} height={40} fill={['#ff5a7a', '#ffd23f', '#6ec8ff', '#7ed957'][i % 4]} stroke={INK} strokeWidth={2} />)}
    <Persona r={ROSA_NINA} x={110} y={20} s={0.32} cabeza={{ boca: 'grande', mira: [0, 0] }} {...pose('celebra', f)} mov={salto(f % 30, 4, 80, 16)} />
    <ellipse cx={110} cy={170} rx={50} ry={10} fill="#000" opacity={0.2} />
  </g>
);

const P16: React.FC = () => { // Por eso puede contarte su infancia con detalle,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh>
      <BlurDefs />
      <Cam cx={540} cy={ip(f, [0, 77], [980, 940])} s={1.0}>
        <SalaRosa rx={330} rosa={<Persona r={ROSA} x={330} y={1060} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.8, -0.3] }} {...pose('saluda', f * 0.6)} />}>
          <Persona r={DIEGO} x={860} y={1220} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, -0.2] }} {...pose('piensa', f)} />
        </SalaRosa>
        <g opacity={pop(f, 6)}>
          <BurbujaSueno x={620} y={680} s={1.25} desdeX={430} desdeY={880}><Pueblo f={f} /></BurbujaSueno>
        </g>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // pero no recuerda qué desayunó hoy.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <BlurDefs />
      <Cam cx={540} cy={1000} s={1.15}>
        <Comedor mesaY={1300} hora={0.3}>
          <Persona r={ROSA} x={540} y={1000} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.8] }} {...pose('piensa', f)} />
        </Comedor>
        <g filter="url(#al-borroso)" opacity={1 - lin(f, [10, 50], [0, 0.6])}>
          <Plato x={540} y={1360} s={1.0} montaña={0.3} />
          <rect x={720} y={1300} width={70} height={80} rx={10} fill="#fff" stroke={INK} strokeWidth={4} />
        </g>
        {[0, 1, 2].map((k) => <text key={k} x={350 + k * 190} y={720 - Math.abs(Math.sin(f / 7 + k)) * 24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110}
          fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={lin(f, [20 + k * 8, 28 + k * 8], [0, 1])}>?</text>)}
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // Y aquí está lo que duele:
  const f = useCurrentFrame();
  const entra = ip(f, [0, 40], [1100, 760]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <BlurDefs />
      <Cam cx={560} cy={980} s={1.0}>
        <SalaRosa rx={330} puerta rosa={<Persona r={ROSA} x={330} y={1010} s={0.85} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0.9, 0] }} {...pose('reposo', f)} />}>
          <Persona r={BETO} x={entra} y={1000} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0] }} brazoI={{ e: [-200, 160], m: [-260, 120], mano: 'abierta' }} mov={f < 40 ? rebote(f, 0.6, 0.4) : undefined} />
          <Flores x={entra - 250} y={1110} s={0.9} r={-20} />
        </SalaRosa>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // si su mente regresó a cuando tenía treinta años,
  const f = useCurrentFrame();
  const anio = Math.round(ip(f, [6, 50], [2026, 1976]));
  const vuela = (f % 6) / 6;
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={960} s={1.0}>
        <Calendario x={540} y={ip(f, [50, 64], [1000, 820])} s={ip(f, [50, 64], [1.2, 0.7])} anio={String(anio)} vuela={f > 6 && f < 50 ? vuela : 0} />
        {f > 52 && <g opacity={lin(f, [52, 62], [0, 1])}>
          <Persona r={ROSA_JOVEN} x={540} y={1150} s={ip(f, [52, 70], [0.6, 0.8])} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose('saluda', f)} />
        </g>}
        {f > 62 && <Cifra x={860} y={1180} texto="30" s={pop(f, 62) * 0.7} />}
      </Cam>
    </LaminaDoc>
  );
};

/** Casa de los años 70 (recuerdo): pared con tapiz naranja, foto de boda, radio y tapete */
const Casa70: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={1800} fill="#c87a3a" />
    {Array.from({ length: 16 }).map((_, i) => Array.from({ length: 14 }).map((_, j) => <circle key={i + '-' + j} cx={-380 + i * 120 + (j % 2) * 60} cy={-280 + j * 120} r={34} fill="none" stroke="#e8a050" strokeWidth={10} />))}
    <rect x={-400} y={1500} width={1880} height={800} fill="#6a4a2a" />
    <ellipse cx={540} cy={1640} rx={520} ry={90} fill="#3f8a6a" {...P} />
    <Ventana x={120} y={520} w={240} h={300} hora={0.5} cortina="#e8c84a" />
    <g transform="translate(860,640)"><rect x={-90} y={-110} width={180} height={220} fill="#c8a060" {...P} /><Foto x={0} y={0} s={0.8} t="boda" /></g>
    <g transform="translate(900,1380)"><rect x={-110} y={-70} width={220} height={140} rx={20} fill="#8a5a3a" {...P} /><circle cx={-50} cy={0} r={40} fill="#3a2a24" stroke={INK} strokeWidth={4} /><rect x={20} y={-40} width={70} height={80} rx={8} fill="#e8c84a" stroke={INK} strokeWidth={4} /></g>
    {children}
    <rect x={-400} y={-300} width={1880} height={2600} fill="#c8902a" opacity={0.15} />
  </g>
);

const P20: React.FC = () => { // ella espera ver a su hijo de cinco.
  const f = useCurrentFrame();
  const nx = ip(f, [0, 60], [-150, 690]);
  return (
    <Stage fondo="ambar" bokeh>
      <Cam cx={540} cy={1000} s={ip(f, [0, 71], [1.0, 1.1])}>
        <Casa70>
          <Persona r={ROSA_JOVEN} x={360} y={1040} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.8, 0.3], rubor: 1 }} {...pose('encoge', f)} />
          <Persona r={BETO_NINO} x={nx} y={1260} s={0.6} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('celebra', f)} mov={rebote(f, 1.2, 0.8)} />
          <ellipse cx={nx} cy={1530} rx={90} ry={16} fill="#000" opacity={0.25} />
          {f > 30 && <Cifra x={nx + 10} y={1020} texto="5" s={pop(f, 30) * 0.6} />}
        </Casa70>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // Y frente a ella hay un hombre de cincuenta.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <BlurDefs />
      <Cam cx={ip(f, [0, 90], [540, 600])} cy={950} s={ip(f, [0, 90], [1.0, 1.12])}>
        <SalaRosa rx={330} puerta rosa={<Persona r={ROSA} x={330} y={1010} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.9, -0.3] }} {...pose('reposo', f)} />}>
          <Persona r={BETO} x={760} y={1000} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0.2] }} brazoI={{ e: [-200, 160], m: [-280, 120], mano: 'abierta' }} />
          <Flores x={500} y={1100} s={0.9} r={-20} />
          {f > 20 && <Cifra x={940} y={720} texto="50" s={pop(f, 20) * 0.7} />}
          {f > 40 && [0, 1].map((k) => <text key={k} x={220 + k * 120} y={640 - Math.abs(Math.sin(f / 8 + k)) * 20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={100}
            fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={lin(f, [40 + k * 10, 50 + k * 10], [0, 1])}>?</text>)}
        </SalaRosa>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // No es que no te quiera:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh>
      <BlurDefs />
      <Cam cx={560} cy={900} s={ip(f, [0, 44], [1.35, 1.5])}>
        <SalaRosa rx={420} rosa={<Persona r={ROSA} x={420} y={1010} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.8, 0.2], parpado: 0.2 }} brazoD={{ e: [210, 220], m: [300, 330], mano: 'abierta' }} />}>
          <Persona r={BETO} x={800} y={1090} s={0.85} inclina={-6} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [-0.9, -0.2] }} brazoI={{ e: [-220, 230], m: [-330, 300], mano: 'abierta' }} />
          <Corazon x={630} y={1260} s={0.5 + 0.05 * Math.sin(f / 4)} c="#ff8ab0" />
        </SalaRosa>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // en su memoria, tú todavía no creciste.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh>
      <BlurDefs />
      <Cam cx={560} cy={ip(f, [0, 91], [980, 900])} s={ip(f, [0, 91], [1.0, 1.08])}>
        <SalaRosa rx={330} rosa={<Persona r={ROSA} x={330} y={1060} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.4, -0.7], parpado: 0.25 }} {...pose('reposo', f)} />}>
          <Persona r={BETO} x={860} y={1130} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [-0.5, -0.6] }} {...pose('reposo', f)} />
        </SalaRosa>
        <g opacity={pop(f, 4)}>
          <BurbujaSueno x={600} y={700} s={1.3} desdeX={420} desdeY={880}>
            <rect x={-170} y={-130} width={340} height={260} rx={120} fill="#ffe8c0" />
            <Persona r={ROSA_JOVEN} x={-40} y={-30} s={0.36} cabeza={{ boca: 'sonrisa', mira: [1, 0.3], parpado: 0.3 }} brazoD={{ e: [220, 200], m: [330, 280], mano: 'abierta' }} />
            <Persona r={BETO_NINO} x={70} y={20} s={0.3} cabeza={{ boca: 'grande', mira: [-1, -0.3] }} brazoI={{ e: [-220, 200], m: [-320, 160], mano: 'abierta' }} />
            <Corazones x={20} y={-100} n={3} c="#ff5a7a" />
          </BurbujaSueno>
        </g>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // Aunque olvide tu visita,
  const f = useCurrentFrame();
  const sale = ip(f, [6, 40], [760, 1250]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <BlurDefs />
      <Cam cx={540} cy={980} s={1.0}>
        <SalaRosa rx={330} puerta reloj={4 + f / 30} rosa={<Persona r={ROSA} x={330} y={1010} s={0.85} cabeza={{ boca: 'sonrisa', mira: [0.9, 0] }} {...pose(f < 30 ? 'saluda' : 'reposo', f)} />}
          mesita={<Mesita x={620} y={1260} flores />}>
          <Persona r={BETO} x={sale} y={1000} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [-0.9, 0] }} {...pose('saluda', f)} />
        </SalaRosa>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // la alegría que le diste se le queda un rato más. (+ remate)
  const f = useCurrentFrame();
  const k = lin(f, [10, 50], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh>
      <BlurDefs />
      <Cam cx={ip(f, [0, 142], [470, 400])} cy={ip(f, [0, 142], [960, 930])} s={ip(f, [0, 142], [1.05, 1.3])}>
        <SalaRosa rx={330} reloj={5 + f / 10} rosa={<Persona r={ROSA} x={330} y={1010} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.6, -0.1], rubor: 0.8, parpado: 0.15 }} brazoD={{ e: [200, 240], m: [60, 300], mano: 'abierta' }} brazoI={{ e: [-200, 240], m: [-40, 310], mano: 'abierta' }} />}
          mesita={<Mesita x={620} y={1260} flores />}>
          <BrilloPecho x={330} y={1150} k={k} />
        </SalaRosa>
      </Cam>
      {/* luz cálida de atardecer */}
      <rect width={1080} height={1920} fill="#ffb04a" opacity={0.08 + 0.06 * lin(f, [0, 142], [0, 1])} />
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [101, P2, 'fundido'], [140, P3, 'iris'], [204, P4, 'barrido'], [293, P5, 'fundido'], [368, P6, 'destello'],
  [428, P7, 'zoom'], [484, P8, 'fundido'], [576, P9, 'iris'], [669, P10, 'barrido'], [717, P11, 'barrido'], [739, P12, 'fundido'],
  [780, P13, 'zoom'], [876, P14, 'fundido'], [940, P15, 'destello'], [996, P16, 'barrido'], [1073, P17, 'fundido'], [1151, P18, 'iris'],
  [1204, P19, 'destello'], [1294, P20, 'fundido'], [1365, P21, 'barrido'], [1455, P22, 'iris'], [1499, P23, 'fundido'], [1590, P24, 'fundido'], [1634, P25, 'iris'],
];
const CLAVES = ['alzhéimer', 'abuela', 'olvidó.', 'niño.', 'azar:', 'nuevo', 'viejo,', 'rebobinar', 'hipocampo,', 'vivir.', 'reciente:', 'llaves,', 'comió,', 'ayer.',
  'viejos', 'repartidos', 'fuertes,', 'resisten', 'infancia', 'desayunó', 'duele:', 'treinta', 'cinco.', 'cincuenta.', 'quiera:', 'creciste.', 'visita,', 'alegría'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
