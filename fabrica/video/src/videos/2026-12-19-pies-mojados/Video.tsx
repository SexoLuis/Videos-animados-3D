/**
 * ¿Si andas descalzo o te mojas los pies, te puedes enfermar? (2026-12-19, guion del usuario).
 * Protagonista: Ximena (pijama, descalza en invierno). Secundarias: Doña Chela (su mamá), Dr. Ramiro y Dra. Lupe (científicos),
 * voluntarios del estudio (Memo, Kevin, Don Beto, Ana).
 * Ciencia: Johnson y Eccles 2005 (180 voluntarios, pies 20 min en agua fría: 13/90 vs 5/90 resfriados);
 * Huang et al. 2022 (el frío en la nariz baja las vesículas antivirales y el virus se multiplica más).
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, salto, rebote } from '../../lib/Reparto';
import { Sala } from '../../lib/Invierno';
import { Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { Cobija, Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita, Ojos } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache, LupaZoom } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 2183;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

const XIME: Rasgos = { ...REPARTO.ximena, ropa: 'playera', color: '#ff9ac0', colorS: '#e07aa0', manga: 'larga', extras: [] }; // pijama
const XIME_SUETER: Rasgos = REPARTO.ximena;
const CHELA: Rasgos = { ...REPARTO.chela, ropa: 'sueter', color: '#2fb5a6', colorS: '#21948a', color2: '#f2c84a', manga: 'larga' };
const RAMIRO: Rasgos = REPARTO.ramiro;
const LUPE: Rasgos = REPARTO.doctora;
const KEVIN: Rasgos = REPARTO.kevin;
const VOLS: Rasgos[] = [
  { ...REPARTO.memo, lentes: false, ropa: 'playera', color: '#6ec8ff', colorS: '#4aa4e0', manga: 'corta', extras: [] },
  { ...REPARTO.kevin, ropa: 'playera', color: '#2a2a3a', colorS: '#1a1a28', manga: 'corta', extras: [] },
  { ...REPARTO.beto, ropa: 'playera', color: '#7ed957', colorS: '#5ab83a', manga: 'corta', extras: [] },
  { ...REPARTO.ana, ropa: 'playera', color: '#ffb04a', colorS: '#e0902a', manga: 'corta', extras: [] },
];
const PIELES = ['#f0c09a', '#c8885a', '#7a4a2e', '#e8b890', '#d9a273', '#f6d4bc', '#9a6038'];
const PISO = 1500;

// =============== utilería ===============
/** Pie visto de frente-arriba; dir = -1 izquierdo, 1 derecho */
const Pie: React.FC<{ x: number; y: number; s?: number; dir?: number; calcetin?: boolean; frio?: number; piel?: string }> = ({ x, y, s = 1, dir = 1, calcetin = false, frio = 0, piel = XIME.piel }) => {
  const c = calcetin ? '#ffd23f' : mix(piel, '#a8c8ff', frio * 0.45);
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      <ellipse cx={0} cy={52} rx={66} ry={12} fill="#000" opacity={0.25} />
      <path d="M-42,-46 L38,-46 L56,14 Q62,46 30,50 L-46,50 Q-64,42 -56,10 Z" fill={c} {...P} />
      {calcetin && [-20, 4].map((yy) => <rect key={yy} x={-54} y={yy} width={110} height={12} fill="#e8453a" opacity={0.9} />)}
      {!calcetin && [[-40, 38, 15], [-14, 44, 12], [8, 45, 11], [28, 43, 10], [46, 38, 9]].map(([tx, ty, r], i) => (
        <g key={i}><circle cx={tx} cy={ty} r={r} fill={c} stroke={INK} strokeWidth={4} /><ellipse cx={tx} cy={ty + r * 0.3} rx={r * 0.55} ry={r * 0.35} fill="#fff" opacity={0.6} /></g>
      ))}
      <path d="M-30,-30 Q-10,-36 10,-30" fill="none" stroke="#fff" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
      {frio > 0.2 && [[-30, -10], [20, 0], [-6, 20]].map(([cx, cy], i) => <path key={i} transform={`translate(${cx},${cy}) scale(${0.5 * frio})`} d="M0,-14 L0,14 M-12,-7 L12,7 M-12,7 L12,-7" stroke="#e8f6ff" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

/** Piernas de pijama desde la cadera (y) hasta el piso, con pies. paso = fase de caminata (NaN = quieta) */
const Piernas: React.FC<{ x: number; y: number; piso?: number; s?: number; c?: string; cS?: string; calcetin?: boolean; paso?: number; frio?: number; piel?: string }> =
  ({ x, y, piso = PISO, s = 1, c = XIME.color, cS = XIME.colorS, calcetin = false, paso, frio = 0, piel = XIME.piel }) => {
  const L = piso - y - 50 * s;
  return (
    <g>
      {[-1, 1].map((sg) => {
        const lift = paso === undefined ? 0 : Math.max(0, Math.sin(paso + (sg > 0 ? Math.PI : 0))) * 36 * s;
        const lx = x + sg * 58 * s;
        return (
          <g key={sg} transform={`translate(0,${-lift})`}>
            <rect x={lx - 44 * s} y={y} width={88 * s} height={L} rx={30 * s} fill={sg < 0 ? cS : c} {...P} />
            <rect x={lx - 44 * s} y={y + L - 34 * s} width={88 * s} height={22 * s} rx={10 * s} fill={mix(c, '#fff', 0.35)} stroke={INK} strokeWidth={4} />
            <Pie x={lx + sg * 6 * s} y={piso - 38 * s} s={s * 0.95} dir={sg} calcetin={calcetin} frio={frio} piel={piel} />
          </g>
        );
      })}
    </g>
  );
};

/** Escarcha sobre el piso */
const Escarcha: React.FC<{ y?: number; o?: number }> = ({ y = PISO, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-40 + rnd(i) * 1160} cy={y + 30 + rnd(i + 3) * 200} rx={70 + rnd(i + 5) * 90} ry={16 + rnd(i + 7) * 14} fill="#e8f6ff" opacity={0.55} />)}
      {Array.from({ length: 10 }).map((_, i) => <path key={'b' + i} transform={`translate(${60 + rnd(i + 20) * 960},${y + 40 + rnd(i + 21) * 180}) scale(${0.6 + 0.4 * Math.sin(f / 5 + i)})`} d="M0,-14 C2,-4 4,-2 14,0 C4,2 2,4 0,14 C-2,4 -4,2 -14,0 C-4,-2 -2,-4 0,-14 Z" fill="#fff" />)}
    </g>
  );
};

/** Charco helado con bordes de hielo; salpica = 0-1 */
const Charco: React.FC<{ x: number; y: number; s?: number; salpica?: number }> = ({ x, y, s = 1, salpica = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={240} ry={64} fill="#8ad0f0" {...P} />
    <ellipse rx={200} ry={44} fill="#b8e8ff" />
    <path d="M-150,-20 Q-60,-34 40,-26" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    {[-200, -120, 90, 170].map((dx, i) => <path key={i} d={`M${dx},${-40 + (i % 2) * 70} l26,-14 l18,20 l-24,16 Z`} fill="#e8f8ff" stroke={INK} strokeWidth={3} />)}
    {salpica > 0 && salpica < 1 && Array.from({ length: 9 }).map((_, i) => {
      const a = Math.PI + (i / 8) * Math.PI, d = 60 + salpica * 220;
      return <circle key={'g' + i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.9 - salpica * 80 + salpica * salpica * 120} r={16 * (1 - salpica)} fill="#9fe4ff" stroke={INK} strokeWidth={3} />;
    })}
  </g>
);

/** Calcetín de rayas */
const Calcetin: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#ffd23f' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30,-90 L30,-90 L30,20 Q30,60 70,60 Q100,62 100,86 Q100,110 60,110 L-10,110 Q-30,110 -30,80 Z" fill={c} {...P} />
    {[-70, -40, -10].map((yy) => <rect key={yy} x={-30} y={yy} width={60} height={14} fill="#e8453a" />)}
    <rect x={-34} y={-100} width={68} height={22} rx={8} fill="#fff" {...P} strokeWidth={4} />
  </g>
);

/** Rinovirus con picos, facetas y carita */
const Virus: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: Ojos; boca?: BocaN; lentes?: boolean; seed?: number; baila?: number; r?: number; o?: number }> =
  ({ x, y, s = 1, c = '#b07aff', ojos = 'enojo', boca = 'grande', lentes = false, seed = 0, baila = 0.5, r = 0, o = 1 }) => {
  const f = useCurrentFrame();
  const id = 'vg' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const b = Math.sin(f / 5 + seed) * 12 * baila;
  return (
    <g transform={`translate(${x},${y + b}) rotate(${r + Math.sin(f / 9 + seed) * 8 * baila}) scale(${s})`} opacity={o}>
      <defs><radialGradient id={id} cx="38%" cy="32%" r="75%"><stop offset="0" stopColor={mix(c, '#fff', 0.45)} /><stop offset="1" stopColor={mix(c, '#000', 0.3)} /></radialGradient></defs>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + seed;
        return <g key={i}><line x1={Math.cos(a) * 60} y1={Math.sin(a) * 60} x2={Math.cos(a) * 92} y2={Math.sin(a) * 92} stroke={INK} strokeWidth={8} /><circle cx={Math.cos(a) * 96} cy={Math.sin(a) * 96} r={13} fill="#ff5aa0" stroke={INK} strokeWidth={4} /></g>;
      })}
      <circle r={72} fill={`url(#${id})`} {...P} />
      {[[-40, -30, 0, -52, 40, -30], [-50, 20, -10, 50, 40, 30], [-40, -30, -50, 20], [40, -30, 40, 30]].map((p, i) => (
        <polyline key={i} points={p.join(',')} fill="none" stroke={mix(c, '#000', 0.35)} strokeWidth={4} opacity={0.5} />
      ))}
      <ellipse cx={-26} cy={-34} rx={20} ry={10} fill="#fff" opacity={0.5} />
      <Ojitos y={-6} sep={24} r={16} tipo={ojos} piel={c} />
      <Boquita y={30} tipo={boca} w={18} />
      {lentes && <g><rect x={-54} y={-24} width={46} height={30} rx={10} fill="#141418" stroke={INK} strokeWidth={4} /><rect x={8} y={-24} width={46} height={30} rx={10} fill="#141418" stroke={INK} strokeWidth={4} />
        <line x1={-8} y1={-14} x2={8} y2={-14} stroke={INK} strokeWidth={5} /><path d="M-44,-16 l14,0" stroke="#fff" strokeWidth={4} opacity={0.6} /></g>}
    </g>
  );
};

/** Vesícula defensora (esferita azul con carita y receptores) */
const Vesicula: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; o?: number }> = ({ x, y, s = 1, ojos = 'feliz', o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {Array.from({ length: 6 }).map((_, i) => { const a = (i / 6) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * 26},${Math.sin(a) * 26} l${Math.cos(a) * 10},${Math.sin(a) * 10}`} stroke="#3a8ad0" strokeWidth={6} strokeLinecap="round" />; })}
    <circle r={28} fill="#9fe4ff" stroke={INK} strokeWidth={4} />
    <ellipse cx={-9} cy={-11} rx={9} ry={5} fill="#fff" opacity={0.8} />
    <Carita x={0} y={-2} k={0.55} ojos={ojos} boca={ojos === 'sueño' || ojos === 'cerrados' ? 'o' : 'sonrisa'} piel="#9fe4ff" />
  </g>
);

/** Termómetro con carita; nivel 0-1; frio = líquido azul */
const Termometro: React.FC<{ x: number; y: number; s?: number; nivel?: number; frio?: boolean; ojos?: Ojos; boca?: BocaN; r?: number }> = ({ x, y, s = 1, nivel = 0.5, frio = false, ojos = 'feliz', boca = 'sonrisa', r = 0 }) => {
  const liq = frio ? '#3fa8f0' : '#e8323c';
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-40} y={-250} width={80} height={300} rx={40} fill="#f4f8ff" {...P} />
      <rect x={-16} y={30 - 260 * nivel} width={32} height={260 * nivel + 20} rx={14} fill={liq} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={18} y1={-210 + i * 34} x2={34} y2={-210 + i * 34} stroke={INK} strokeWidth={4} />)}
      <rect x={-30} y={-236} width={14} height={180} rx={7} fill="#fff" opacity={0.7} />
      <circle cy={80} r={68} fill={liq} {...P} />
      <ellipse cx={-22} cy={58} rx={20} ry={11} fill="#fff" opacity={0.5} />
      <Carita x={0} y={74} k={1.05} ojos={ojos} boca={boca} piel={liq} />
      {frio && [[-70, -120], [64, -40], [-60, 20]].map(([cx, cy], i) => <path key={i} transform={`translate(${cx},${cy})`} d="M0,-16 L0,16 M-14,-8 L14,8 M-14,8 L14,-8" stroke="#bfe8ff" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

/** Tina con agua y hielo (hielo=false → vacía) para tapar las piernas de los voluntarios */
const Tina: React.FC<{ x: number; y: number; s?: number; hielo?: boolean }> = ({ x, y, s = 1, hielo = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-150,-30 L150,-30 L124,120 Q120,140 96,140 L-96,140 Q-120,140 -124,120 Z" fill={hielo ? '#5a9ad8' : '#c8ccd8'} {...P} />
      <ellipse cx={0} cy={-30} rx={150} ry={34} fill={hielo ? '#9fe4ff' : '#e8ecf4'} {...P} />
      {hielo && [[-90, -36, 12], [-30, -28, -14], [40, -38, 20], [96, -26, -8], [0, -44, 30]].map(([cx, cy, rr], i) => (
        <g key={i} transform={`translate(${cx},${cy + Math.sin(f / 6 + i) * 3}) rotate(${rr})`}><rect x={-22} y={-18} width={44} height={36} rx={8} fill="#e8f8ff" stroke={INK} strokeWidth={4} /><path d="M-12,-8 l12,0" stroke="#fff" strokeWidth={5} /></g>
      ))}
      {hielo && [0, 1].map((k) => <path key={'v' + k} d={`M${-40 + k * 80},-70 q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke="#dff4ff" strokeWidth={6} strokeLinecap="round" opacity={0.6} transform={`translate(0,${-((f * 2 + k * 15) % 30)})`} />)}
      <path d="M-120,10 L-104,120" stroke="#fff" strokeWidth={8} opacity={0.3} strokeLinecap="round" />
    </g>
  );
};

/** Carita mini para las cuadrículas de voluntarios; enfermo = verde, nariz roja y pañuelo */
const Mini: React.FC<{ x: number; y: number; r: number; c: string; enfermo?: number; sc?: number }> = ({ x, y, r, c, enfermo = 0, sc = 1 }) => {
  const k = r / 24;
  const piel = mix(c, '#a8d88a', enfermo * 0.55);
  return (
    <g transform={`translate(${x},${y}) scale(${k * sc})`}>
      <circle r={24} fill={piel} stroke={INK} strokeWidth={3.5} />
      <circle cx={-8} cy={-4} r={3.5} fill={INK} /><circle cx={8} cy={-4} r={3.5} fill={INK} />
      {enfermo > 0.5 ? <path d="M-8,13 Q0,7 8,13" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" /> : <path d="M-8,8 Q0,15 8,8" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
      {enfermo > 0.5 && <circle cx={0} cy={5} r={6} fill="#ff4a5a" stroke={INK} strokeWidth={2} />}
      {enfermo > 0.5 && <path d="M14,6 l14,-6 l6,14 l-14,6 Z" fill="#fff" stroke={INK} strokeWidth={2.5} />}
    </g>
  );
};

/** Cronómetro digital-analógico con texto mm:ss */
const Cronometro: React.FC<{ x: number; y: number; s?: number; seg: number }> = ({ x, y, s = 1, seg }) => {
  const mm = Math.floor(seg / 60), ss = Math.floor(seg % 60);
  const t = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-22} y={-150} width={44} height={40} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
      <circle r={120} fill="#ffd23f" {...P} />
      <circle r={96} fill="#fffaf0" {...P} strokeWidth={4} />
      <line x1={0} y1={0} x2={Math.sin((seg / 1200) * Math.PI * 2) * 70} y2={-Math.cos((seg / 1200) * Math.PI * 2) * 70} stroke="#e8323c" strokeWidth={8} strokeLinecap="round" />
      <circle r={10} fill={INK} />
      <rect x={-80} y={20} width={160} height={54} rx={10} fill="#1d1d2a" stroke={INK} strokeWidth={4} />
      <text x={0} y={60} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={42} fill="#7affd9">{t}</text>
    </g>
  );
};

/** Pañuelo desechable que vuela */
const Panuelo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,-30 Q0,-44 40,-30 L36,30 Q0,40 -36,30 Z" fill="#fff" {...P} strokeWidth={4} />
    <path d="M-20,-14 Q0,-4 20,-14" fill="none" stroke="#c8d4e4" strokeWidth={4} />
  </g>
);

/** Bombilla de idea */
const Foco: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 100} y1={Math.sin(i * 0.785) * 100} x2={Math.cos(i * 0.785) * 135} y2={Math.sin(i * 0.785) * 135} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />)}
    <circle r={72} fill="#ffe66a" {...P} /><rect x={-30} y={62} width={60} height={44} rx={10} fill="#c8ccd8" {...P} strokeWidth={5} />
    <ellipse cx={-24} cy={-26} rx={18} ry={11} fill="#fff" opacity={0.7} />
  </g>
);

/** Corte sagital de la cabeza: cavidad nasal con 3 cornetes, mucosa y vasos. frio 0-1 cierra los vasos y mete aire frío. */
const NarizCorte: React.FC<{ frio?: number; caras?: boolean }> = ({ frio = 0, caras = true }) => {
  const f = useCurrentFrame();
  const id = 'nz' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const anchoVaso = 13 * (1 - 0.65 * frio);
  const cornetes: [number, number, number][] = [[430, 900, 720], [380, 1010, 760], [330, 1120, 790]];
  return (
    <g>
      <defs>
        <radialGradient id={id + 'p'} cx="40%" cy="35%" r="80%"><stop offset="0" stopColor="#ffd8c0" /><stop offset="1" stopColor="#e8a07a" /></radialGradient>
        <linearGradient id={id + 'c'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb0c4" /><stop offset="1" stopColor="#e05a80" /></linearGradient>
        <radialGradient id={id + 'h'} cx="60%" cy="50%" r="60%"><stop offset="0" stopColor="#3a0818" /><stop offset="1" stopColor="#8a1a40" /></radialGradient>
      </defs>
      {/* cabeza de perfil (mira a la izquierda) */}
      <path d="M640,520 C860,520 980,700 980,920 C980,1120 900,1260 820,1330 L820,1700 L470,1700 L470,1450 C400,1440 340,1420 300,1380 L310,1300 L270,1270 L300,1230 L250,1190 C190,1170 160,1150 170,1120 L240,980 C250,820 300,700 400,600 C470,540 560,520 640,520 Z" fill={`url(#${id}p)`} {...P} />
      {/* ojo cerrado y ceja */}
      <path d="M330,830 Q360,850 395,830" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M320,790 Q360,770 405,790" fill="none" stroke={XIME.pelo} strokeWidth={12} strokeLinecap="round" />
      {/* oreja */}
      <path d="M800,880 C860,860 880,960 840,1010 C820,1030 800,1000 800,980" fill="#e8a07a" {...P} />
      {/* cavidad nasal */}
      <path d="M220,1150 C260,1000 420,880 640,860 C760,850 800,930 790,1040 C780,1160 740,1230 640,1240 C480,1250 320,1220 220,1150 Z" fill={`url(#${id}h)`} {...P} />
      {/* mucosa (borde rosa) */}
      <path d="M220,1150 C260,1000 420,880 640,860 C760,850 800,930 790,1040 C780,1160 740,1230 640,1240 C480,1250 320,1220 220,1150 Z" fill="none" stroke="#ff8ab0" strokeWidth={22} opacity={0.85} />
      {/* cornetes con vasos */}
      {cornetes.map(([x0, y, x1], i) => {
        const d = `M${x0},${y} C${x0 + 90},${y - 70} ${x1 - 60},${y - 70} ${x1},${y - 10} C${x1 + 10},${y + 40} ${x1 - 60},${y + 46} ${x0 + 120},${y + 40} C${x0 + 60},${y + 36} ${x0 + 40},${y + 20} ${x0 + 70},${y} Z`;
        return (
          <g key={i}>
            <path d={d} fill={`url(#${id}c)`} {...P} />
            <path d={`M${x0 + 60},${y - 26} Q${(x0 + x1) / 2},${y - 56} ${x1 - 40},${y - 30}`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
            {[0, 1].map((k) => <path key={k} d={`M${x0 + 90},${y + k * 16} q40,-18 80,0 t80,0 t80,0`} fill="none" stroke="#c8102e" strokeWidth={anchoVaso} strokeLinecap="round" opacity={0.9} />)}
            {caras && <Carita x={(x0 + x1) / 2 + 30} y={y - 6} k={0.7} ojos={frio > 0.5 ? 'cerrados' : 'feliz'} boca={frio > 0.5 ? 'o' : 'sonrisa'} piel="#ff9ab4" />}
          </g>
        );
      })}
      {/* aire frío que entra por la nariz */}
      {frio > 0.05 && Array.from({ length: 6 }).map((_, k) => {
        const p = ((f * 2 + k * 18) % 100) / 100;
        const x = 120 + p * 620, y = 1170 - p * 150 + Math.sin(p * 9 + k) * 30;
        return <g key={k} opacity={frio * (1 - p) * 0.9}><path d={`M${x - 60},${y} q30,-20 60,0`} fill="none" stroke="#9fe4ff" strokeWidth={12} strokeLinecap="round" />
          <path transform={`translate(${x + 20},${y - 30}) rotate(${f * 4})`} d="M0,-14 L0,14 M-12,-7 L12,7 M-12,7 L12,-7" stroke="#e8f8ff" strokeWidth={5} strokeLinecap="round" /></g>;
      })}
    </g>
  );
};

/** Mucosa nasal en corte: aire (arriba), moco, epitelio con cilios, lámina con capilar. */
const Mucosa: React.FC<{ frio?: number; ves?: number; virus?: number; dormido?: boolean; lentes?: boolean; despierta?: number }> = ({ frio = 0, ves = 10, virus = 0, dormido = false, lentes = false, despierta = 1 }) => {
  const f = useCurrentFrame();
  const id = 'mu' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const vel = 1 - 0.7 * frio;
  const cel = mix('#ffb8c8', '#c8c8f0', frio * 0.5);
  // posiciones de virus (hasta 16)
  const vpos = Array.from({ length: 16 }).map((_, i) => [110 + (i % 6) * 170 + (Math.floor(i / 6) % 2) * 80, 680 + Math.floor(i / 6) * 150] as [number, number]);
  return (
    <g>
      <defs>
        <linearGradient id={id + 'e'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(cel, '#fff', 0.3)} /><stop offset="1" stopColor={mix(cel, '#000', 0.12)} /></linearGradient>
        <linearGradient id={id + 'l'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a0a28" /><stop offset="0.5" stopColor="#c81a3a" /><stop offset="1" stopColor="#600818" /></linearGradient>
      </defs>
      {/* tinte frío del aire */}
      <rect x={-400} y={-300} width={1880} height={1400} fill="#9fe4ff" opacity={0.12 * frio} />
      {/* capa de moco */}
      <path d={`M-400,1000 Q140,${980 + Math.sin(f / 20) * 8} 540,1000 T1480,1000 L1480,1150 L-400,1150 Z`} fill="#fff4b0" opacity={0.45} stroke="#d8c870" strokeWidth={3} />
      {/* cilios */}
      {Array.from({ length: 40 }).map((_, i) => {
        const x = -60 + i * 30, w = Math.sin(f * 0.35 * vel + i * 0.6) * 18 * vel;
        return <path key={'ci' + i} d={`M${x},1150 q${w * 0.4},-30 ${w},-62`} fill="none" stroke="#ff7aa0" strokeWidth={6} strokeLinecap="round" />;
      })}
      {/* epitelio: células columnares */}
      {Array.from({ length: 11 }).map((_, i) => {
        const x = -60 + i * 110;
        return (
          <g key={'ce' + i}>
            <rect x={x} y={1150} width={110} height={300} rx={22} fill={`url(#${id}e)`} stroke="#2a1420" strokeWidth={4} />
            <ellipse cx={x + 55} cy={1340} rx={28} ry={44} fill="#9a5ad8" stroke="#2a1420" strokeWidth={3} />
            <ellipse cx={x + 47} cy={1324} rx={9} ry={14} fill="#fff" opacity={0.4} />
            {i % 3 === 1 && <Carita x={x + 55} y={1230} k={0.8} ojos={frio > 0.6 ? 'sueño' : 'feliz'} boca={frio > 0.6 ? 'o' : 'sonrisa'} piel={cel} />}
          </g>
        );
      })}
      {/* lámina propia con capilar que se cierra con el frío */}
      <rect x={-400} y={1450} width={1880} height={500} fill="#ff9ab8" stroke="#2a1420" strokeWidth={4} />
      <rect x={-400} y={1540 + 30 * frio} width={1880} height={110 - 60 * frio} rx={40} fill={`url(#${id}l)`} stroke="#2a1420" strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, k) => <ellipse key={'gr' + k} cx={((k * 210 + f * 5 * vel) % 1300) - 100} cy={1595 + 15 * frio} rx={34 - 10 * frio} ry={22 - 8 * frio} fill="#e8404a" stroke="#2a1420" strokeWidth={2} />)}
      {/* vesículas que salen de las células */}
      {Array.from({ length: Math.round(ves) }).map((_, i) => {
        const p = ((f * (0.8 + rnd(i) * 0.6) * vel + rnd(i + 3) * 100) % 100) / 100;
        const x = 60 + rnd(i + 7) * 960 + Math.sin(f / 12 + i) * 20, y = 1100 - p * 360;
        return <Vesicula key={'ve' + i} x={x} y={y} s={1.5} ojos={frio > 0.6 ? 'sueño' : 'feliz'} o={Math.min(1, (1 - p) * 3)} />;
      })}
      {/* virus */}
      {Array.from({ length: Math.min(16, Math.floor(virus)) }).map((_, i) => {
        const [vx, vy] = vpos[i];
        const nueva = i >= Math.floor(virus / 2) && virus >= 2;
        return <Virus key={'vi' + i} x={vx} y={vy} s={0.62 * (nueva ? pop(f, 0) : 1)} seed={i} baila={dormido ? 0.1 : 0.6}
          ojos={dormido ? 'cerrados' : despierta < 1 ? 'susto' : 'enojo'} boca={dormido ? 'o' : 'grande'} lentes={lentes && i === 0} />;
      })}
    </g>
  );
};

/** Pizarrón con la explicación dibujada (nariz, termómetro, virus) */
const Pizarron: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-230} y={-160} width={460} height={320} rx={16} fill="#2f5a4a" stroke="#8a5a3a" strokeWidth={22} />
    <rect x={-230} y={-160} width={460} height={320} rx={16} fill="none" stroke={INK} strokeWidth={6} />
    <path d="M-170,60 C-170,-40 -120,-100 -60,-100 L-110,20 Q-120,50 -80,60 Z" fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
    <path d="M-40,20 L20,20" stroke="#fff" strokeWidth={7} /><path d="M10,6 L24,20 L10,34" fill="none" stroke="#fff" strokeWidth={7} />
    <g transform="translate(-10,-60) scale(0.3)"><Termometro x={0} y={0} nivel={0.2} frio ojos="normal" boca="o" /></g>
    <g transform="translate(130,10) scale(0.55)"><Virus x={0} y={0} baila={0} /></g>
    <g transform="translate(130,10) scale(0.55)"><Virus x={70} y={-60} baila={0} /></g>
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Si andas descalzo
  const f = useCurrentFrame();
  const paso = f * 0.3;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 36], [1150, 1200])} s={ip(f, [0, 36], [1.0, 1.08])}>
        <rect x={-400} y={-300} width={1880} height={1450} fill="#3a2a50" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-300} width={70} height={1450} fill="#443260" />)}
        <rect x={-400} y={1150} width={1880} height={1000} fill="#8a5a3a" {...P} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-400} y1={1230 + i * 90} x2={1480} y2={1230 + i * 90} stroke="#6a4028" strokeWidth={6} />)}
        <Escarcha y={1160} />
        {/* piernas grandes de pijama */}
        {[-1, 1].map((sg) => {
          const lift = Math.max(0, Math.sin(paso + (sg > 0 ? Math.PI : 0))) * 60;
          const lx = 540 + sg * 170 + f * 2;
          return <g key={sg} transform={`translate(0,${-lift})`}>
            <rect x={lx - 110} y={500} width={220} height={760} rx={70} fill={sg < 0 ? XIME.colorS : XIME.color} {...P} />
            <rect x={lx - 110} y={1180} width={220} height={60} rx={24} fill={mix(XIME.color, '#fff', 0.35)} stroke={INK} strokeWidth={5} />
            <Pie x={lx + sg * 20} y={1350} s={2.4} dir={sg} frio={lin(f, [0, 30], [0.2, 0.7])} />
          </g>;
        })}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // o te mojas los pies,
  const f = useCurrentFrame();
  const baja = ip(f, [0, 18], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 45], [1.05, 1.15])} r={f > 18 ? Math.sin(f * 2) * 1.5 * lin(f, [18, 40], [1, 0]) : 0}>
        <rect x={-400} y={-300} width={1880} height={1450} fill="#3a2a50" />
        <rect x={-400} y={1150} width={1880} height={1000} fill="#8a5a3a" {...P} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-400} y1={1230 + i * 90} x2={1480} y2={1230 + i * 90} stroke="#6a4028" strokeWidth={6} />)}
        <Escarcha y={1160} />
        <Charco x={680} y={1440} s={1.2} salpica={lin(f, [18, 38], [0, 1])} />
        {/* pie izquierdo quieto, pie derecho baja al charco */}
        <rect x={180} y={500} width={220} height={760} rx={70} fill={XIME.colorS} {...P} />
        <Pie x={270} y={1350} s={2.4} dir={-1} frio={0.6} />
        <g transform={`translate(0,${-200 * (1 - baja)})`}>
          <rect x={570} y={560} width={220} height={760} rx={70} fill={XIME.color} {...P} />
          <Pie x={700} y={1410} s={2.4} dir={1} frio={lin(f, [18, 30], [0.4, 1])} />
        </g>
        {f > 18 && f < 34 && <Impacto x={700} y={1430} t={(f - 18) / 16} r={180} c="#bfe8ff" />}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // te puedes enfermar?
  const f = useCurrentFrame();
  const z = ip(f, [8, 30], [1, 5.5]);
  const sh = f < 30 ? (Math.sin(f * 0.9) * 6) / z : 0;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sh} cy={ip(f, [8, 30], [960, 860])} s={z}>
        <Sala>
          <Persona r={XIME} x={540} y={1020} s={0.9} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.4], sudor: 0 }} mov={susto(f, 0)}
            brazoI={{ e: [-150, 230], m: [80, 200], mano: 'puño' }} brazoD={{ e: [150, 230], m: [-80, 220], mano: 'puño' }} />
        </Sala>
        {f > 26 && <circle cx={540} cy={1020 - 160 * 0.9} r={22} fill="#ff6a7a" opacity={0.7} />}
      </Cam>
      {f > 28 && f < 40 && <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [28, 40], [0.7, 0])} />}
      {f > 30 && <Impacto x={540} y={960} t={(f - 30) / 14} r={260} c="#ffffff" />}
    </Stage>
  );
};

const P4: React.FC = () => { // Tu mamá siempre te dijo que sí.
  const f = useCurrentFrame();
  const dedo = Math.sin(f / 2.5) * 14;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 67], [980, 940])} s={ip(f, [0, 67], [1.0, 1.1])}>
        <Sala>
          <Persona r={XIME} x={800} y={1000} s={0.72} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.8, 0] }} {...pose('encoge', f)} />
          <Piernas x={800} y={1000 + 400 * 0.72} s={0.72} frio={0.6} />
          <Persona r={CHELA} x={330} y={960} s={0.86} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0.8, 0] }} mov={rebote(f, 0.4, 0.3)}
            brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [290, 60], m: [400, -40], mano: 'señala', rot: 60 + dedo }} />
        </Sala>
        {[0, 1].map((k) => {
          const p = lin(f, [14 + k * 14, 44 + k * 14], [0, 1]);
          return p > 0 && p < 1 ? <Calcetin key={k} x={420 + p * 360} y={760 - Math.sin(p * Math.PI) * 220 + k * 60} s={0.6} r={p * 540} c={k ? '#7ed957' : '#ffd23f'} /> : null;
        })}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Pero lo curioso es que unos científicos hicieron un experimento
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 112], [960, 990])} s={ip(f, [0, 112], [0.95, 1.06])}>
        <Laboratorio mesa>
          <Persona r={RAMIRO} x={280} y={980} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.3] }} {...pose('señala', f)} />
          <Persona r={LUPE} x={820} y={1000} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.6, 0.4] }} {...pose('piensa', f)} />
        </Laboratorio>
        <Tina x={540} y={1300} s={0.9} hielo />
        <Termometro x={700} y={1250} s={0.35} nivel={ip(f, [10, 80], [0.6, 0.15])} frio ojos="susto" boca="o" r={20} />
        {Array.from({ length: 3 }).map((_, k) => { const p = lin(f, [20 + k * 15, 40 + k * 15], [0, 1]); return p > 0 && p < 1 ? <rect key={k} x={480 + k * 40} y={ip(p, [0, 1], [700, 1240])} width={40} height={36} rx={8} fill="#e8f8ff" stroke={INK} strokeWidth={4} transform={`rotate(${p * 200},${500 + k * 40},${ip(p, [0, 1], [718, 1258])})`} /> : null; })}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y encontraron algo bastante interesante.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 87], [980, 930])} s={ip(f, [0, 87], [1.05, 1.18])}>
        <Laboratorio mesa>
          <Persona r={RAMIRO} x={330} y={1000} s={0.84} cabeza={{ boca: f > 30 ? 'o' : 'sonrisa', cejas: 'arriba', mira: [0.6, 0.4] }} mov={susto(f, 30)} {...pose(f > 30 ? 'celebra' : 'reposo', f)} />
          <Persona r={LUPE} x={760} y={1010} s={0.82} cabeza={{ boca: f > 30 ? 'grande' : 'plana', cejas: 'arriba', mira: [-0.4, 0.5] }} mov={salto(f, 34, 90)}
            brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [200, 100], m: [60, -20], mano: 'puño', rot: -30 }} />
        </Laboratorio>
        {f > 30 && <Foco x={540} y={600} s={pop(f, 30) * 0.8} />}
      </Cam>
    </Stage>
  );
};

/** Fila de sospechosos (rueda de reconocimiento) */
const Rueda: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#2a2a3a" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-400} y1={560 + i * 120} x2={1480} y2={560 + i * 120} stroke="#4a4a6a" strokeWidth={6} />)}
    <rect x={-400} y={1440} width={1880} height={600} fill="#1a1a28" {...P} />
    {children}
  </g>
);

const P7: React.FC = () => { // El resfriado no lo provoca el frío,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 69], [1.0, 1.08])}>
        <Rueda>
          <ellipse cx={540} cy={1000} rx={300} ry={500} fill="#fff6c8" opacity={0.12} />
          <Termometro x={540} y={1100} s={1.1} nivel={0.15} frio ojos={f < 30 ? 'susto' : 'feliz'} boca={f < 30 ? 'o' : 'sonrisa'} r={Math.sin(f / 6) * 4} />
        </Rueda>
        {f > 30 && <Palomita x={790} y={760} s={pop(f, 30)} />}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // lo provoca un virus.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 58], [1.15, 1.0])}>
        <Rueda>
          <path d={`M540,300 L${300},1440 L${780},1440 Z`} fill="#fff6a0" opacity={0.18} />
          <Termometro x={180} y={1150} s={0.6} nivel={0.15} frio ojos="feliz" boca="sonrisa" />
          <Virus x={540} y={1050} s={2.0 * pop(f, 2)} ojos="enojo" boca="grande" baila={0.8} />
        </Rueda>
      </Cam>
      {f > 4 && f < 20 && <Impacto x={540} y={1050} t={(f - 4) / 16} r={260} c="#ff5aa0" />}
      <Callout x={640} y={900} tx={760} ty={640} t="Rinovirus" o={lin(f, [14, 22], [0, 1])} s={1.3} />
    </Stage>
  );
};

const P9: React.FC = () => { // Puedes caminar descalzo sobre un piso helado
  const f = useCurrentFrame();
  const x = ip(f, [0, 67], [260, 760], (t) => t);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={x * 0.5 + 270} cy={1060} s={1.0}>
        <Sala>
          <Escarcha y={PISO} />
          <Persona r={XIME} x={x} y={880} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} mov={rebote(f, 1, 0.5)} {...pose('saluda', f)} />
          <Piernas x={x} y={880 + 400 * 0.78} s={0.78} paso={f * 0.42} frio={0.5} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // y no enfermarte si no entras en contacto con un virus.
  const f = useCurrentFrame();
  const golpe = Math.abs(Math.sin(f / 5));
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 111], [980, 960])} s={ip(f, [0, 111], [1.0, 1.08])}>
        <Sala>
          <Escarcha y={PISO} />
          <Persona r={XIME} x={600} y={900} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-0.6, -0.2] }} {...pose('pulgar', f)} mov={salto(f, 40, 80)} />
          <Piernas x={600} y={900 + 400 * 0.8 + salto(f, 40, 80).dy * 0.8} s={0.8} frio={0.4} />
        </Sala>
        {/* virus afuera, golpeando la ventana de la sala */}
        <g>
          <Virus x={200 - golpe * 14} y={640} s={0.55} ojos="enojo" boca="triste" baila={0.2} />
          <path d="M70,480 L330,480 L330,800 L70,800 Z" fill="#bfe8ff" opacity={0.25} />
        </g>
        {f > 20 && <Palomita x={860} y={640} s={pop(f, 20)} />}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // El frío no los crea de la nada.
  const f = useCurrentFrame();
  const manivela = f * 12;
  const sale = lin(f, [30, 60], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1040} s={ip(f, [0, 69], [1.0, 1.1])}>
        <Laboratorio mesa={false} />
        {/* máquina de fabricar virus */}
        <rect x={360} y={880} width={360} height={360} rx={30} fill="#8a9aa8" {...P} />
        <rect x={400} y={920} width={280} height={120} rx={16} fill="#2a3a4a" {...P} strokeWidth={4} />
        {[0, 1, 2].map((k) => <circle key={k} cx={450 + k * 90} cy={980} r={18} fill={['#ff5a5a', '#ffd23f', '#7ed957'][(k + Math.floor(f / 6)) % 3]} stroke={INK} strokeWidth={4} />)}
        <path d="M720,1060 L820,1060" stroke={INK} strokeWidth={14} />
        <g transform={`translate(820,1060) rotate(${manivela})`}><line x1={0} y1={0} x2={0} y2={-70} stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle cy={-70} r={16} fill="#e8453a" stroke={INK} strokeWidth={4} /></g>
        <path d="M480,1240 L600,1240 L640,1330 L440,1330 Z" fill="#c8ccd8" {...P} />
        {/* solo sale humito y un copo, ningún virus */}
        {sale > 0 && <g opacity={1 - sale * 0.6}><circle cx={540 - sale * 60} cy={1380 + sale * 40} r={30 + sale * 30} fill="#e8ecf4" opacity={0.7} /><circle cx={560 + sale * 40} cy={1400 + sale * 50} r={20 + sale * 20} fill="#e8ecf4" opacity={0.7} /></g>}
        {sale > 0.3 && <path transform={`translate(540,${1400 + sale * 120}) rotate(${f * 4})`} d="M0,-20 L0,20 M-17,-10 L17,10 M-17,10 L17,-10" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}
        {/* cubo de hielo operador */}
        <g transform={`translate(240,${1120 + Math.sin(f / 4) * 6})`}>
          <rect x={-110} y={-110} width={220} height={220} rx={34} fill="#bfe8ff" {...P} />
          <rect x={-90} y={-90} width={60} height={30} rx={10} fill="#fff" opacity={0.7} />
          <Carita x={0} y={-10} k={1.5} ojos={f > 50 ? 'susto' : 'enojo'} boca={f > 50 ? 'triste' : 'plana'} piel="#bfe8ff" />
          {f > 50 && <path d="M100,-120 q10,20 0,40" fill="none" stroke="#6ec8ff" strokeWidth={10} strokeLinecap="round" />}
        </g>
        {f > 56 && <Tache x={540} y={1400} s={pop(f, 56) * 0.9} />}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Pero hicieron una prueba con 180 personas.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      {Array.from({ length: 180 }).map((_, i) => {
        const c = i % 15, r = Math.floor(i / 15);
        const k = pop(f, i * 0.28, 12, 200);
        return k > 0.01 ? <Mini key={i} x={106 + c * 62} y={600 + r * 62} r={25} c={PIELES[i % PIELES.length]} sc={k} /> : null;
      })}
      <Cifra x={540} y={1560} texto={String(Math.round(ip(f, [0, 55], [0, 180])))} s={0.62} />
    </LaminaDoc>
  );
};

/** Voluntarios sentados con pies en tinas: izquierda frío, derecha control */
const Voluntarios: React.FC<{ f: number; frio: number }> = ({ f, frio }) => (
  <g>
    <rect x={-400} y={-300} width={940} height={2600} fill="#3fa8f0" opacity={0.12} />
    <line x1={540} y1={520} x2={540} y2={1420} stroke="#fff" strokeWidth={6} strokeDasharray="20 18" opacity={0.6} />
    {VOLS.map((r, i) => {
      const x = [140, 390, 690, 940][i], frioI = i < 2;
      const sh = frioI ? Math.sin(f * 2.2 + i) * 4 * frio : 0;
      return (
        <g key={i}>
          <Persona r={r} x={x + sh} y={990} s={0.52} cabeza={frioI ? { boca: 'dientes', cejas: 'preocupado', mira: [0, 0.6] } : { boca: 'sonrisa', cejas: 'normal', mira: [0, 0.6] }}
            brazoI={{ e: [-200, 230], m: [-120, 380] }} brazoD={{ e: [200, 230], m: [120, 380] }} />
          <Tina x={x} y={1290} s={0.72} hielo={frioI} />
        </g>
      );
    })}
  </g>
);

const P13: React.FC = () => { // La mitad metió los pies en agua fría
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 60], [1.05, 1.0])}>
        <Laboratorio mesa={false}>
          <Voluntarios f={f} frio={lin(f, [0, 20], [0, 1])} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // durante veinte minutos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.0}>
        <Laboratorio mesa={false}>
          <Voluntarios f={f} frio={1} />
        </Laboratorio>
      </Cam>
      <Cronometro x={540} y={1530} s={pop(f, 0) * 0.85} seg={ip(f, [4, 45], [0, 1200], (t) => t)} />
    </Stage>
  );
};

const P15: React.FC = () => { // En los días siguientes,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={980} s={ip(f, [0, 39], [1.0, 1.12])}>
        <CalendarioPared x={540} y={1000} s={1.3} hojas={lin(f, [0, 36], [0, 5])} />
      </Cam>
    </Stage>
  );
};

/** Cuadrícula de 90 con n enfermos que van apareciendo (orden por rnd) */
const enfermos = (seed: number, n: number) => Array.from({ length: 90 }).map((_, i) => i).sort((a, b) => rnd(a * 7 + seed) - rnd(b * 7 + seed)).slice(0, n);
const Grupo: React.FC<{ x0: number; y0: number; sp: number; r: number; seed: number; n: number; prog: number }> = ({ x0, y0, sp, r, seed, n, prog }) => {
  const lista = enfermos(seed, n);
  return (
    <g>
      {Array.from({ length: 90 }).map((_, i) => {
        const k = lista.indexOf(i);
        const enf = k >= 0 && prog * n > k ? 1 : 0;
        return <Mini key={i} x={x0 + (i % 9) * sp} y={y0 + Math.floor(i / 9) * sp} r={r} c={PIELES[(i + seed) % PIELES.length]} enfermo={enf} sc={enf ? 1.15 : 1} />;
      })}
    </g>
  );
};

const P16: React.FC = () => { // 13 de esas personas desarrollaron un resfriado.
  const f = useCurrentFrame();
  const prog = lin(f, [6, 70], [0, 1]);
  return (
    <LaminaDoc tono="noche">
      <Grupo x0={292} y0={560} sp={62} r={26} seed={3} n={13} prog={prog} />
      <Tina x={540} y={1230} s={0.6} hielo />
      <Cifra x={540} y={1520} texto={String(Math.round(prog * 13))} s={0.62} />
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // Del otro grupo, que no enfrió sus pies, solo fueron cinco.
  const f = useCurrentFrame();
  const prog = lin(f, [50, 95], [0, 1]);
  const barra = lin(f, [10, 40], [0, 1]);
  return (
    <LaminaDoc tono="noche">
      <Grupo x0={86} y0={560} sp={46} r={19} seed={3} n={13} prog={1} />
      <Grupo x0={626} y0={560} sp={46} r={19} seed={9} n={5} prog={prog} />
      <line x1={540} y1={540} x2={540} y2={1600} stroke="#fff" strokeWidth={5} strokeDasharray="16 14" opacity={0.5} />
      {/* barras */}
      <line x1={120} y1={1500} x2={960} y2={1500} stroke="#fff" strokeWidth={6} />
      <rect x={200} y={1500 - 300 * barra} width={140} height={300 * barra} rx={10} fill="#3fa8f0" {...P} />
      <rect x={740} y={1500 - 115 * prog} width={140} height={115 * prog} rx={10} fill="#ffb04a" {...P} />
      <Cifra x={270} y={1150} texto="13" s={0.42} o={barra} />
      <Cifra x={810} y={1350} texto={String(Math.round(prog * 5))} s={0.42} o={lin(f, [50, 56], [0, 1])} />
      <Tina x={270} y={1580} s={0.36} hielo />
      <Tina x={810} y={1580} s={0.36} hielo={false} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // ¿Entonces cómo se explica?
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={960} s={ip(f, [0, 62], [1.0, 1.12])}>
        <Sala>
          <Persona r={XIME} x={380} y={980} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.5], rubor: 0.5 }} {...pose('piensa', f)} />
          <Cobija y={1260} c="#7a4ab8" />
          <Persona r={LUPE} x={820} y={1000} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.6, -0.4] }} {...pose('piensa', f + 10)} mov={rebote(f, 0.3, 0.3)} />
        </Sala>
        {[0, 1, 2].map((k) => <text key={k} x={240 + k * 300} y={650 + (k % 2) * 60 - Math.abs(Math.sin(f / 6 + k)) * 24} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={120}
          fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={lin(f, [k * 8, k * 8 + 8], [0, 1])}>?</text>)}
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Cuando la nariz se enfría,
  const f = useCurrentFrame();
  if (f < 26) {
    const s = ip(f, [0, 26], [1.1, 9]);
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 26], [900, 1000 - 160 * 0.9])} s={s}>
          <Sala>
            <Persona r={XIME} x={540} y={1000} s={0.9} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0] }} />
          </Sala>
          <circle cx={540} cy={1000 - 160 * 0.9} r={20} fill="#ff6a7a" opacity={0.6} />
        </Cam>
      </Stage>
    );
  }
  const g = f - 26;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={ip(g, [0, 18], [400, 520])} cy={ip(g, [0, 18], [1050, 1000])} s={ip(g, [0, 18], [2.2, 1.0])}>
        <NarizCorte frio={lin(g, [4, 18], [0, 0.6])} />
      </Cam>
      {g < 10 && <rect width={1080} height={1920} fill="#fff" opacity={lin(g, [0, 10], [0.9, 0])} />}
      <Impacto x={400} y={1100} t={g / 14} r={220} c="#ffffff" />
      <Escala texto="2 cm" o={lin(g, [4, 10], [0, 1])} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // algunas de sus defensas naturales
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={520} cy={1020} s={ip(f, [0, 52], [1.0, 1.08])}>
        <NarizCorte frio={ip(f, [0, 40], [0.6, 1])} />
      </Cam>
      <Callout x={560} y={890} tx={700} ty={600} t="Cornetes" o={lin(f, [4, 12], [0, 1])} s={1.2} />
      <Callout x={300} y={1165} tx={360} ty={1480} t="Mucosa nasal" o={lin(f, [14, 22], [0, 1])} s={1.1} />
      <Callout x={600} y={1110} tx={680} ty={1400} t="Vasos sanguíneos" o={lin(f, [26, 34], [0, 1])} s={1.05} />
      <Escala texto="2 cm" />
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // pueden funcionar con menos eficacia.
  const f = useCurrentFrame();
  if (f < 18) {
    return (
      <LaminaDoc tono="vino">
        <Cam cx={ip(f, [0, 18], [520, 560])} cy={ip(f, [0, 18], [1020, 1000])} s={ip(f, [0, 18], [1.08, 7])}>
          <NarizCorte frio={1} />
        </Cam>
        {f > 12 && <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [12, 18], [0, 0.9])} />}
      </LaminaDoc>
    );
  }
  const g = f - 18;
  const frio = lin(g, [10, 45], [0, 1]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={ip(g, [0, 54], [1.25, 1.0])}>
        <Mucosa frio={frio} ves={ip(g, [10, 45], [14, 5])} virus={2} />
      </Cam>
      {g < 8 && <rect width={1080} height={1920} fill="#fff" opacity={lin(g, [0, 8], [0.9, 0])} />}
      <Termometro x={960} y={760} s={0.36} nivel={1 - frio * 0.8} frio={frio > 0.3} ojos={frio > 0.5 ? 'susto' : 'feliz'} boca={frio > 0.5 ? 'o' : 'sonrisa'} />
      <Callout x={420} y={1130} tx={240} ty={1460} t="Cilios" o={lin(g, [4, 12], [0, 1])} s={1.1} />
      <Callout x={560} y={900} tx={700} ty={560} t="Vesículas" o={lin(g, [14, 22], [0, 1])} s={1.2} />
      <Escala texto="10 µm" o={lin(g, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // Esto podría facilitar que ciertos virus se multipliquen.
  const f = useCurrentFrame();
  const n = f < 25 ? 1 : f < 50 ? 2 : f < 72 ? 4 : 8;
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={ip(f, [0, 103], [1040, 1000])} s={ip(f, [0, 103], [1.0, 0.94])}>
        <Mucosa frio={1} ves={4} virus={n} />
      </Cam>
      <Termometro x={960} y={760} s={0.36} nivel={0.2} frio ojos="susto" boca="o" />
      {[25, 50, 72].map((t) => f > t && f < t + 18 ? <Impacto key={t} x={540} y={820} t={(f - t) / 18} r={200} c="#ff5aa0" /> : null)}
      {f > 25 && <Cifra x={180} y={600} texto="×2" s={0.48 * pop(f, 25)} />}
      <Callout x={140} y={700} tx={300} ty={520} t="Virus" o={lin(f, [4, 12], [0, 1]) * lin(f, [24, 30], [1, 0])} s={1.1} />
      <Escala texto="10 µm" />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // Y aquí viene lo curioso:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 53], [980, 900])} s={ip(f, [0, 53], [1.0, 1.25])}>
        <Laboratorio mesa>
          <Persona r={LUPE} x={540} y={1000} s={0.88} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} mov={salto(f, 8, 110)} {...pose('señala', f)} />
        </Laboratorio>
        {f > 14 && <Foco x={820} y={640} s={pop(f, 14) * 0.6} />}
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // puedes tener un virus en tu cuerpo sin sentir ningún síntoma.
  const f = useCurrentFrame();
  const nz: [number, number] = [330, 1000 - 160 * 0.85];
  const id = 'lz' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const lupa = pop(f, 22);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={960} s={ip(f, [0, 118], [1.0, 1.06])}>
        <Sala>
          <Persona r={KEVIN} x={330} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.5, -0.2] }} {...pose('pulgar', f)} mov={rebote(f, 0.4, 0.4)} />
        </Sala>
        {lupa > 0.05 && <path d={`M${nz[0] + 30},${nz[1]} L${720},${820}`} stroke="#fff" strokeWidth={5} strokeDasharray="14 12" opacity={0.8} />}
        <g transform={`translate(780,800) scale(${lupa}) translate(-780,-800)`}>
          <LupaZoom x={780} y={800} r={210} id={id}>
            <rect x={560} y={580} width={440} height={440} fill="#c8405a" />
            <path d="M560,940 Q780,880 1000,940 L1000,1020 L560,1020 Z" fill="#ff9ab4" />
            {/* hamaca */}
            <path d="M620,760 Q780,900 940,760" fill="none" stroke="#ffd23f" strokeWidth={14} />
            <line x1={620} y1={760} x2={600} y2={700} stroke={INK} strokeWidth={6} /><line x1={940} y1={760} x2={960} y2={700} stroke={INK} strokeWidth={6} />
            <Virus x={780} y={790} s={0.8} ojos="cerrados" boca="o" lentes baila={0.15} />
            <text x={880} y={690 - (f % 30)} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={44} fill="#fff" opacity={1 - (f % 30) / 30}>z</text>
          </LupaZoom>
        </g>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // Así que mojarte los pies no te contagia,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 81], [1.1, 1.0])}>
        <rect x={-400} y={-300} width={1880} height={1450} fill="#3a2a50" />
        <rect x={-400} y={1150} width={1880} height={1000} fill="#8a5a3a" {...P} />
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-400} y1={1230 + i * 90} x2={1480} y2={1230 + i * 90} stroke="#6a4028" strokeWidth={6} />)}
        <Escarcha y={1160} />
        <Charco x={540} y={1440} s={1.4} />
        {[-1, 1].map((sg) => <g key={sg}>
          <rect x={540 + sg * 150 - 110} y={560} width={220} height={760} rx={70} fill={sg < 0 ? XIME.colorS : XIME.color} {...P} />
          <Pie x={540 + sg * 170} y={1420} s={2.3} dir={sg} frio={0.8} />
        </g>)}
        <g transform={`translate(540,${760 + Math.sin(f / 6) * 10})`}>
          <Virus x={0} y={0} s={0.9 * pop(f, 6)} ojos="susto" boca="o" baila={0.2} />
        </g>
        {f > 24 && <Tache x={630} y={680} s={pop(f, 24) * 1.1} />}
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // pero el frío podría favorecer que un virus que ya tenías
  const f = useCurrentFrame();
  const frio = lin(f, [10, 50], [0, 1]);
  const dormido = f < 62;
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1040} s={ip(f, [0, 114], [1.05, 1.0])}>
        <Mucosa frio={frio} ves={ip(f, [10, 50], [12, 3])} virus={f < 85 ? 1 : 2} dormido={dormido} lentes despierta={f < 70 ? 0 : 1} />
        {/* viento frío */}
        {frio > 0.05 && Array.from({ length: 5 }).map((_, k) => { const p = ((f * 3 + k * 22) % 100) / 100; return <path key={k} d={`M${-100 + p * 1300},${520 + k * 80} q60,-30 120,0`} fill="none" stroke="#bfe8ff" strokeWidth={14} strokeLinecap="round" opacity={(1 - p) * frio} />; })}
      </Cam>
      <Termometro x={960} y={760} s={0.36} nivel={1 - frio * 0.8} frio={frio > 0.3} ojos={frio > 0.5 ? 'susto' : 'feliz'} boca={frio > 0.5 ? 'o' : 'sonrisa'} />
      {f > 62 && f < 80 && <Impacto x={110} y={680} t={(f - 62) / 18} r={150} c="#ff5aa0" />}
    </LaminaDoc>
  );
};

const P27: React.FC = () => { // termine provocándote un resfriado.
  const f = useCurrentFrame();
  const ach = f >= 16;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + (ach && f < 30 ? Math.sin(f * 3) * 8 : 0)} cy={960} s={1.08}>
        <Sala>
          <Persona r={XIME} x={460} y={980} s={0.88} inclina={ach ? 10 : -12} mov={ach ? susto(f, 16) : undefined}
            cabeza={ach ? { boca: 'abierta', cejas: 'arriba', mira: [0.3, 0], parpado: 0.7 } : { boca: 'o', cejas: 'preocupado', mira: [0, -0.5], parpado: 0.4 }}
            brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={ach ? { e: [230, 150], m: [120, -40], mano: 'abierta', rot: -50 } : { e: [230, 200], m: [200, 380] }} />
          <Cobija y={1270} c="#7a4ab8" />
          <g transform="translate(880,1190)"><rect x={-90} y={-60} width={180} height={110} rx={14} fill="#6ec8ff" {...P} /><path d="M-40,-60 Q0,-120 40,-60" fill="#fff" {...P} strokeWidth={4} /></g>
        </Sala>
        {ach && Array.from({ length: 14 }).map((_, i) => { const p = lin(f, [16, 40], [0, 1]); const a = -0.5 + (i / 13) * 1; return <circle key={i} cx={560 + Math.cos(a) * p * (300 + i * 20)} cy={850 + Math.sin(a) * p * 260} r={10 * (1 - p * 0.6)} fill="#bfe8ff" opacity={1 - p} />; })}
        {ach && [0, 1, 2].map((k) => { const p = lin(f, [18 + k * 4, 50], [0, 1]); return <Virus key={'v' + k} x={580 + p * (280 + k * 60)} y={840 - p * (120 - k * 90)} s={0.28} seed={k} ojos="feliz" boca="grande" />; })}
        {ach && [0, 1, 2, 3].map((k) => { const p = lin(f, [20 + k * 5, 52], [0, 1]); return p > 0 ? <Panuelo key={'p' + k} x={880 - k * 60 + p * (k - 1.5) * 200} y={1120 - p * (360 + k * 50) + p * p * 120} s={0.9} r={p * 300 * (k % 2 ? 1 : -1)} /> : null; })}
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // Al final, tu mamá no estaba tan equivocada…
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 90], [520, 440])} cy={ip(f, [0, 90], [960, 900])} s={ip(f, [0, 90], [1.0, 1.25])}>
        <Sala>
          <Persona r={XIME} x={830} y={1020} s={0.66} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.8, 0], rubor: 0.6 }} {...pose('encoge', f)} />
          <Cobija y={1320} c="#7a4ab8" />
          <Persona r={CHELA} x={400} y={960} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.6, 0], ojoGuino: f > 30 }} {...pose('jarras', f)} mov={rebote(f, 0.3, 0.3)} />
        </Sala>
        {f > 30 && [[260, 680], [560, 640], [520, 820]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) scale(${0.7 + 0.3 * Math.sin(f / 4 + i)})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#ffd23f" />)}
      </Cam>
    </Stage>
  );
};

const P29: React.FC = () => { // ¡pero le faltaba la explicación científica! (+ remate)
  const f = useCurrentFrame();
  const entra = ip(f, [0, 22], [1400, 880]);
  const da = lin(f, [30, 46], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 122], [990, 1010])} s={ip(f, [0, 122], [0.98, 1.05])}>
        <Sala>
          <Persona r={CHELA} x={200} y={960} s={0.78} cabeza={{ boca: f > 40 ? 'o' : 'sonrisa', cejas: 'arriba', mira: [1, 0.3] }} mov={f > 40 ? susto(f, 40) : undefined}
            {...(f > 70 ? pose('pulgar', f) : pose('jarras', f))} />
          <Persona r={XIME_SUETER} x={560} y={1000} s={0.64} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} {...pose('celebra', f)} mov={salto(f, 70, 90)} />
          <Piernas x={560} y={1000 + 400 * 0.64 + salto(f, 70, 90).dy * 0.64} s={0.64} c="#3a4a8a" cS="#2a386a" calcetin={f > 50} />
          <Persona r={LUPE} x={entra} y={980} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }}
            brazoI={{ e: [-230, 150], m: [-200, 260] }} brazoD={{ e: [200, 150], m: [100, 260] }} />
        </Sala>
        <Pizarron x={ip(da, [0, 1], [entra - 80, 540])} y={ip(da, [0, 1], [1220, 1330])} s={0.55} />
        {f < 50 && f > 40 && [0, 1].map((k) => <Calcetin key={k} x={560 + (k - 0.5) * 120} y={ip(f, [40, 50], [1100, 1420])} s={0.4} c="#ffd23f" />)}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [36, P2, 'barrido'], [81, P3, 'destello'], [120, P4, 'barrido'], [188, P5, 'iris'], [300, P6, 'destello'],
  [387, P7, 'fundido'], [456, P8, 'destello'], [514, P9, 'barrido'], [581, P10, 'zoom'], [692, P11, 'iris'], [761, P12, 'barrido'],
  [855, P13, 'empuje'], [915, P14, 'zoom'], [970, P15, 'barrido'], [1009, P16, 'iris'], [1100, P17, 'empuje'], [1220, P18, 'fundido'],
  [1282, P19, 'barrido'], [1326, P20, 'fundido'], [1378, P21, 'zoom'], [1450, P22, 'destello'], [1553, P23, 'barrido'], [1606, P24, 'iris'],
  [1724, P25, 'barrido'], [1805, P26, 'zoom'], [1919, P27, 'destello'], [1971, P28, 'barrido'], [2061, P29, 'iris'],
];
const CLAVES = ['descalzo', 'enfermar?', 'mamá', 'experimento', 'interesante.', 'frío,', 'virus.', 'helado', 'nada.', '180', 'fría', 'minutos.', '13', 'cinco.', 'explica?',
  'nariz', 'defensas', 'eficacia.', 'multipliquen.', 'curioso:', 'síntoma.', 'contagia,', 'tenías', 'resfriado.', 'equivocada…', 'científica!'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
