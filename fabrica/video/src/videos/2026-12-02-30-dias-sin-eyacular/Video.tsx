/**
 * ¿Qué pasa si no eyaculas en 30 días? (2026-12-02, pedido del usuario) — 44,8 s + remate
 * Protagonista: Leo. Secundaria: la Dra. Lupe.
 * Todo con metáforas y nada explícito: espermatozoides = «nadadores» (lib/Nadador), fábrica, planta de reciclaje con un macrófago
 * comelón, brigada de limpieza nocturna en un sueño, estadio lleno, ADN con grietas, gráfica de testosterona con sello de retractado,
 * próstata como nuez con ojitos, capa de superhéroe que se cae.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix, Zzz } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Cifra, Hormona, BurbujaSueno } from '../../lib/Utileria';
import { Recamara } from '../../lib/Escenarios';
import { Nadador, Helice } from '../../lib/Nadador';
import { TejidoCuerpo, Consultorio } from '../../lib/Invierno';
import { Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1398;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora;
const LEO_PIJAMA: Rasgos = { ...LEO, ropa: 'playera', color: '#6ec8ff', colorS: '#4aa8e0', manga: 'corta', extras: [] };
const GORROS = ['#ff5a7a', '#ffd23f', '#3fb8a8', '#8a7ae0', '#ff9a3c', '#6ec8ff'];
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };

// ---------- utilería ----------
/** Calendario de pared de 30 días que se va tachando (hasta = días tachados) */
const Calendario30: React.FC<{ x: number; y: number; s?: number; hasta: number; brillo?: boolean }> = ({ x, y, s = 1, hasta, brillo = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {brillo && <rect x={-330} y={-330} width={660} height={700} rx={40} fill="#ffd23f" opacity={0.15} />}
    <rect x={-300} y={-300} width={600} height={640} rx={24} fill="#f4f1ea" {...P} />
    <rect x={-300} y={-300} width={600} height={110} rx={24} fill="#ed5446" {...P} />
    {[-180, 180].map((rx) => <g key={rx}><rect x={rx - 14} y={-330} width={28} height={60} rx={12} fill="#c8ccd8" {...P} strokeWidth={4} /></g>)}
    {Array.from({ length: 30 }).map((_, i) => {
      const cx = -240 + (i % 6) * 96, cy = -140 + Math.floor(i / 6) * 96;
      const t = i < hasta;
      return (
        <g key={i}>
          <rect x={cx - 40} y={cy - 40} width={80} height={80} rx={10} fill={t ? '#ffe0e0' : '#fff'} stroke={INK} strokeWidth={4} />
          {t && <path d={`M${cx - 26},${cy - 26} L${cx + 26},${cy + 26} M${cx + 26},${cy - 26} L${cx - 26},${cy + 26}`} stroke="#e8303a" strokeWidth={10} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);

/** Flechas de reciclaje girando */
const Reciclaje: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = '#7ed957', o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${f * 2}) scale(${s})`} opacity={o}>
      <circle r={300} fill={c} opacity={0.08} />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-60,-230 A240,240 0 0 1 150,-180" fill="none" stroke={INK} strokeWidth={64} strokeLinecap="round" />
          <path d="M-60,-230 A240,240 0 0 1 150,-180" fill="none" stroke={c} strokeWidth={46} strokeLinecap="round" />
          <path d="M120,-250 L230,-150 L90,-110 Z" fill={c} {...P} />
        </g>
      ))}
    </g>
  );
};

/** Sello rojo de "retractado" (círculo con X, sin texto) */
const Sello: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = -15, o = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <circle r={170} fill="none" stroke="#e8303a" strokeWidth={24} />
    <circle r={138} fill="none" stroke="#e8303a" strokeWidth={8} />
    <path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#e8303a" strokeWidth={34} strokeLinecap="round" />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={Math.cos(i) * 150} cy={Math.sin(i * 1.7) * 150} r={6} fill="#e8303a" opacity={0.5} />)}
  </g>
);

/** Sello de goma (el mango) */
const SelloGoma: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-40} width={300} height={60} rx={10} fill="#e8303a" {...P} />
    <rect x={-120} y={-100} width={240} height={60} rx={10} fill="#6a4a3a" {...P} />
    <rect x={-30} y={-260} width={60} height={160} rx={20} fill="#8a5a3a" {...P} />
    <circle cx={0} cy={-290} r={60} fill="#a8743a" {...P} />
  </g>
);

/** Documento de estudio con gráfica */
const Documento: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-260} y={-340} width={520} height={680} rx={14} fill="#fff" {...P} />
    <rect x={-210} y={-290} width={420} height={36} rx={10} fill="#3a3a4a" opacity={0.8} />
    {[0, 1, 2].map((k) => <rect key={k} x={-210} y={-220 + k * 34} width={420 - k * 60} height={16} rx={8} fill="#c8ccd8" />)}
    <rect x={-210} y={-90} width={420} height={250} rx={10} fill="#f4f6f8" stroke={INK} strokeWidth={4} />
    <path d="M-190,130 L-120,90 L-50,60 L10,-60 L70,60 L140,90 L190,100" fill="none" stroke="#3f7fe0" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-210} y={200 + k * 32} width={420 - (k % 2) * 80} height={16} rx={8} fill="#c8ccd8" />)}
  </g>
);

/** Macrófago comelón: blob blanco con boca enorme que se abre y cierra */
const Macrofago: React.FC<{ x: number; y: number; s?: number; come?: number }> = ({ x, y, s = 1, come = 0 }) => {
  const f = useCurrentFrame();
  const boca = Math.abs(Math.sin(f / 6)) * come;
  const w = (k: number) => Math.sin(f / 8 + k) * 10;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={210} rx={200} ry={26} fill="#000" opacity={0.2} />
      <path d={`M0,-190 Q${120 + w(1)},-200 ${190 + w(2)},-60 Q${230 + w(3)},80 ${120 + w(4)},180 Q0,${230 + w(5)} ${-130 + w(6)},180 Q${-230 + w(7)},80 ${-190 + w(8)},-60 Q${-120 + w(9)},-200 0,-190 Z`} fill="#f4f1ea" {...P} />
      {[[-80, 90], [90, 110], [30, 150]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={22} fill="#c8a0e0" stroke={INK} strokeWidth={4} />)}
      <ellipse cx={-60} cy={-120} rx={40} ry={18} fill="#fff" opacity={0.8} />
      <Ojitos y={-90} sep={44} r={28} tipo="normal" mira={[1, 0.3]} piel="#f4f1ea" />
      <path d={`M-90,-10 Q0,${-10 + 20} 90,-10 Q60,${-10 + 30 + boca * 120} 0,${-10 + 40 + boca * 130} Q-60,${-10 + 30 + boca * 120} -90,-10 Z`} fill="#7a2030" {...P} />
      <path d={`M-60,-6 l12,18 l12,-16 l12,18 l12,-16 l12,18 l12,-16 l12,18 l12,-18`} fill="#fff" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** Ladrillito (pieza para reconstruir) */
const Ladrillo: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = '#ffd23f', r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-50} y={-26} width={100} height={52} rx={8} fill={c} {...P} strokeWidth={5} />
    {[-24, 24].map((cx) => <rect key={cx} x={cx - 14} y={-40} width={28} height={16} rx={5} fill={c} stroke={INK} strokeWidth={4} />)}
  </g>
);

/** Engrane */
const Engrane: React.FC<{ x: number; y: number; r?: number; v?: number; c?: string }> = ({ x, y, r = 80, v = 1, c = '#8a9ac8' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${f * v * 2})`}>
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-14} y={-r - 22} width={28} height={30} rx={4} fill={c} {...P} strokeWidth={4} transform={`rotate(${i * 36})`} />)}
      <circle r={r} fill={c} {...P} /><circle r={r * 0.6} fill={mix(c, '#000', 0.2)} stroke={INK} strokeWidth={4} /><circle r={r * 0.2} fill={INK} />
    </g>
  );
};

/** Máquina que escupe nadadores */
const Maquina: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-260} width={400} height={420} rx={30} fill="#5a6a9a" {...P} />
      <rect x={-170} y={-230} width={340} height={140} rx={16} fill="#2a3458" {...P} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={-120 + k * 80} cy={-160} r={20} fill={['#ff5a5a', '#ffd23f', '#7ed957', '#6ec8ff'][k]} opacity={(Math.floor(f / 5) + k) % 4 === 0 ? 1 : 0.35} stroke={INK} strokeWidth={3} />)}
      <rect x={140} y={-60} width={100} height={120} rx={10} fill="#3a4a7a" {...P} />
      <rect x={-60} y={-400} width={60} height={150} fill="#8a9ac8" {...P} />
      {[0, 1, 2].map((k) => { const p = ((f / 25 + k / 3) % 1); return <circle key={k} cx={-30 + p * 40} cy={-420 - p * 180} r={26 + p * 30} fill="#fff" opacity={0.45 * (1 - p)} />; })}
      <path d="M-200,100 L200,100" stroke="#ffd23f" strokeWidth={18} strokeDasharray="30 20" />
    </g>
  );
};

/** Próstata: nuez rosada con ojitos */
const Prostata: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'normal'; boca?: 'sonrisa' | 'grande' | 'o' }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 8) * 6}) scale(${s})`}>
      <path d="M0,-120 C90,-130 140,-60 130,20 C120,100 60,130 0,120 C-60,130 -120,100 -130,20 C-140,-60 -90,-130 0,-120 Z" fill="#f4a0b0" {...P} />
      <path d="M0,-110 Q-10,0 0,110" fill="none" stroke="#d87a8a" strokeWidth={10} />
      {[[-70, -40], [70, -30], [-60, 60], [60, 70]].map(([cx, cy], i) => <path key={i} d={`M${cx - 20},${cy} q20,-14 40,0`} fill="none" stroke="#d87a8a" strokeWidth={6} />)}
      <ellipse cx={-50} cy={-80} rx={26} ry={12} fill="#fff" opacity={0.5} />
      <Ojitos y={-10} sep={36} r={22} tipo={ojos} piel="#f4a0b0" />
      <Boquita y={44} tipo={boca} w={18} />
    </g>
  );
};

/** Edificio universitario con columnas (sin texto) */
const Universidad: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-340,-180 L0,-360 L340,-180 Z" fill="#c0553f" {...P} />
    <circle cx={0} cy={-250} r={44} fill="#f4ecd8" {...P} strokeWidth={5} />
    <path d="M0,-280 L0,-250 L22,-236" fill="none" stroke={INK} strokeWidth={5} />
    <rect x={-320} y={-180} width={640} height={40} fill="#f4ecd8" {...P} />
    {[-260, -150, -40, 70, 180, 270].map((cx) => <rect key={cx} x={cx - 24} y={-140} width={48} height={300} fill="#f4ecd8" {...P} strokeWidth={5} />)}
    <rect x={-340} y={160} width={680} height={40} fill="#e0d4b8" {...P} />
    <rect x={-60} y={20} width={120} height={140} rx={60} fill="#6a3a2a" {...P} strokeWidth={5} />
  </g>
);

/** Gráfica de pantalla con curva (montaña rusa de testosterona) */
const Grafica: React.FC<{ p: number; quiebra?: number }> = ({ p, quiebra = 0 }) => {
  const pts = Array.from({ length: 31 }).map((_, d) => [140 + d * 26, 1320 - (d <= 7 ? d / 7 : Math.max(0, 1 - (d - 7) / 5)) * 520]);
  const n = Math.max(2, Math.round(p * 31));
  const dd = pts.slice(0, n).map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1] + (q[0] > 300 && q[0] < 500 ? quiebra * 40 * Math.sin(q[0]) : 0)}`).join(' ');
  return (
    <g>
      <rect x={90} y={640} width={900} height={760} rx={30} fill="#1a2240" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={120} x2={960} y1={700 + i * 90} y2={700 + i * 90} stroke="#2a3460" strokeWidth={4} />)}
      {Array.from({ length: 31 }).map((_, d) => d % 7 === 0 && <line key={'v' + d} x1={140 + d * 26} x2={140 + d * 26} y1={680} y2={1340} stroke="#2a3460" strokeWidth={4} />)}
      <path d={dd} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
      <path d={dd} fill="none" stroke="#ff8ab8" strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

/** Capa de superhéroe y antifaz (sobre una Persona en x,y) */
const Capa: React.FC<{ x: number; y: number; s?: number; cae?: number }> = ({ x, y, s = 1, cae = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + cae * 700}) rotate(${cae * 25}) scale(${s})`} opacity={1 - cae * 0.3}>
      <path d={`M-160,-10 Q-260,${300 + Math.sin(f / 5) * 20} -300,${520} L300,520 Q260,${300 - Math.sin(f / 5) * 20} 160,-10 Z`} fill="#e8303a" {...P} />
      <path d="M-160,-10 Q0,40 160,-10" fill="none" stroke="#ffd23f" strokeWidth={14} />
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Si no eyaculas en treinta días, tu cuerpo recicla.
  const f = useCurrentFrame();
  const hasta = Math.round(lin(f, [8, 55], [0, 30]));
  const recicla = f > 84;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60, 117], [820, 940, 1000])} s={ip(f, [0, 60, 117], [1.8, 1.25, 1.15])}>
        <Recamara hora={2} camaY={1500}>
          <Calendario30 x={540} y={780} s={0.8} hasta={hasta} brillo={hasta >= 30} />
          <Persona r={LEO_PIJAMA} x={540} y={1330} s={0.9} cabeza={{ boca: hasta >= 30 ? 'o' : 'sonrisa', cejas: hasta >= 30 ? 'arriba' : 'normal', mira: [0, -0.8] }}
            brazoD={{ e: [220, 40], m: [180, -120], mano: 'señala' }} />
        </Recamara>
        {f > 40 && <Cifra x={830} y={540} texto={`${hasta}`} s={0.5 * pop(f, 40)} />}
        {recicla && <g opacity={pop(f, 84)}><Reciclaje x={540} y={1060} s={1.2} />
          {[0, 1, 2, 3].map((k) => { const a = (k / 4) * Math.PI * 2 + f / 20; return <Nadador key={k} x={540 + Math.cos(a) * 300} y={1060 + Math.sin(a) * 300} s={0.35} rot={(a * 180) / Math.PI + 90} gorro={GORROS[k]} ojos="feliz" boca="grande" seed={k} />; })}
        </g>}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero el mito más famoso viene de un estudio retractado.
  const f = useCurrentFrame();
  const golpe = 75;
  const baja = ip(f, [golpe - 12, golpe], [-500, 0], (t) => t * t);
  const [sx, sy] = shake(f - golpe, f > golpe && f < golpe + 12 ? 5 * (1 - (f - golpe) / 12) : 0);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540 + sx} cy={1040 + sy} s={ip(f, [0, 70, 106], [1.0, 1.1, 1.2])}>
        {/* escritorio de madera con lámpara */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a2a40" />
        <path d="M200,-300 L880,-300 L1300,1600 L-220,1600 Z" fill="#fff6c0" opacity={0.06} />
        <rect x={-400} y={1500} width={1880} height={800} fill="#6a4a2a" {...P} />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400,${1560 + i * 60} Q540,${1540 + i * 60} 1480,${1560 + i * 60}`} fill="none" stroke="#5a3a1a" strokeWidth={6} />)}
        <Documento x={540} y={1060} s={1.05} r={-3} />
        {f > golpe && <Sello x={560} y={1080} s={1.2 * (1 + Math.max(0, 1 - (f - golpe) / 6) * 0.3)} />}
        {f < golpe + 20 && <g transform={`translate(560,${780 + baja + (f > golpe ? ip(f, [golpe, golpe + 20], [0, -600]) : 0)})`}><SelloGoma x={0} y={0} s={1.1} /></g>}
        {f > golpe && f < golpe + 6 && <rect x={-400} y={-300} width={1880} height={2600} fill="#fff" opacity={0.6} />}
        {f > golpe && [0, 1, 2, 3, 4, 5].map((k) => { const p = Math.min(1, (f - golpe) / 20); const a = k * 1.05; return <line key={k} x1={560 + Math.cos(a) * (200 + p * 80)} y1={1080 + Math.sin(a) * (200 + p * 80)} x2={560 + Math.cos(a) * (260 + p * 120)} y2={1080 + Math.sin(a) * (260 + p * 120)} stroke="#ffd23f" strokeWidth={12} strokeLinecap="round" opacity={1 - p} />; })}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Tus testículos fabrican millones de espermatozoides cada día, haya salida o no.
  const f = useCurrentFrame();
  const puerta = f > 115;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 156], [480, 600])} cy={1060} s={ip(f, [0, 156], [1.15, 1.05])}>
        <TejidoCuerpo tono={0.2}>
          <Engrane x={80} y={700} r={90} v={1} />
          <Engrane x={210} y={610} r={56} v={-1.6} c="#ffd23f" />
          <Engrane x={1000} y={720} r={80} v={-0.9} c="#3fb8a8" />
          <Maquina x={260} y={1080} s={0.9} />
          {/* banda transportadora larga, llena de nadadores */}
          <rect x={320} y={1170} width={900} height={60} rx={30} fill="#5a6a9a" {...P} />
          {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={360 + i * 100} cy={1200} r={18} fill="#8a9ac8" stroke={INK} strokeWidth={4} />)}
          {Array.from({ length: 7 }).map((_, i) => <Nadador key={i} x={360 + ((f * 5 + i * 140) % 900)} y={1110} s={0.36} gorro={GORROS[i % 6]} seed={i} ojos="feliz" boca="grande" />)}
          {/* montaña de nadadores acumulándose */}
          {Array.from({ length: Math.round(lin(f, [20, 150], [3, 16])) }).map((_, i) => <Nadador key={'m' + i} x={700 + (i % 5) * 70 - Math.floor(i / 5) * 20} y={1560 - Math.floor(i / 5) * 60} s={0.3} rot={rnd(i) * 40 - 20} gorro={GORROS[i % 6]} seed={i} ojos={i % 3 ? 'feliz' : 'normal'} />)}
          {/* puerta de salida con señal verde (pictograma), cerrada */}
          <g transform="translate(1000,1300)">
            <rect x={-110} y={-260} width={220} height={360} rx={12} fill="#6a4a3a" {...P} />
            <rect x={-80} y={-330} width={160} height={60} rx={10} fill={puerta ? '#ff5a5a' : '#4ccf6a'} {...P} strokeWidth={5} />
            <g transform="translate(0,-300)"><circle cx={-20} cy={-14} r={8} fill="#fff" /><path d="M-24,-4 L-10,10 L-24,22 M-14,6 L6,0" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" /><path d="M20,-14 l20,14 l-20,14 Z" fill="#fff" /></g>
            <circle cx={70} cy={-60} r={10} fill="#ffd23f" stroke={INK} strokeWidth={3} />
            {puerta && <path d="M-60,-160 L60,-40 M60,-160 L-60,-40" stroke="#ff5a5a" strokeWidth={16} strokeLinecap="round" opacity={pop(f, 115)} />}
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Los que no salen mueren, y tu cuerpo los desarma y reabsorbe.
  const f = useCurrentFrame();
  const come = ip(f, [40, 60], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 123], [1.2, 1.05])}>
        <TejidoCuerpo tono={0} frio={0.2}>
          <Reciclaje x={540} y={1060} s={1.4} o={0.5} />
          {/* nadadores viejitos con bastón entrando a la planta */}
          {[0, 1, 2].map((i) => {
            const x = lin(f, [0, 110], [-100 + i * 140, 360 + i * 30]);
            const dentro = x > 400;
            return !dentro && (
              <g key={i}>
                <Nadador x={x} y={1100 + i * 90} s={0.5} tono="#d8d8e0" ojos="sueño" boca="triste" vel={0.3} seed={i} />
                <line x1={x + 20} y1={1130 + i * 90} x2={x + 30} y2={1210 + i * 90} stroke="#8a5a3a" strokeWidth={8} strokeLinecap="round" />
                <path d={`M${x - 30},${1060 + i * 90} q20,-20 40,-6`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
              </g>
            );
          })}
          <Macrofago x={620} y={1060} s={1.0} come={come} />
          {/* ladrillitos que salen de vuelta hacia arriba (reabsorción) */}
          {Array.from({ length: 6 }).map((_, k) => { const p = (((f - 60) / 40 + k / 6) % 1 + 1) % 1; return f > 60 && <Ladrillo key={k} x={800 + p * 200} y={900 - p * 400} s={0.5} r={p * 180} c={['#ffd23f', '#7ed957', '#6ec8ff'][k % 3]} />; })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // A veces el cuerpo hace limpieza solo, de noche: se llama emisión nocturna.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 151], [1100, 1040])} s={ip(f, [0, 151], [1.1, 1.2])}>
        <Recamara hora={2} camaY={1360}>
          <g transform="translate(540,1180) rotate(-80)"><Persona r={LEO_PIJAMA} x={0} y={0} s={0.7} cabeza={{ dormido: true, boca: 'o' }} /></g>
          <path d="M330,1150 Q600,1110 930,1170 L940,1400 L320,1400 Z" fill="#7a5ad0" {...P} />
          {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${380 + i * 140},1190 q40,40 0,150`} fill="none" stroke="#5a3ab0" strokeWidth={8} />)}
          <Zzz x={300} y={1080} s={1} />
        </Recamara>
        <BurbujaSueno x={600} y={720} s={1.25} desdeX={420} desdeY={1080} o={pop(f, 15)}>
          {/* brigada de limpieza: nadadores con escoba saliendo por una puerta */}
          <rect x={120} y={-90} width={90} height={150} rx={8} fill="#6a4a3a" {...P} strokeWidth={5} />
          <path d="M150,-60 a20,20 0 1 0 20,20 a14,14 0 1 1 -20,-20 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} />
          {[0, 1, 2].map((k) => {
            const x = -170 + ((f * 2.5 + k * 90) % 300);
            return (
              <g key={k}>
                <Nadador x={x} y={-10 + k * 30} s={0.28} gorro={GORROS[k + 2]} ojos="feliz" boca="grande" seed={k} />
                <g transform={`translate(${x - 20},${20 + k * 30}) rotate(${Math.sin(f / 4 + k) * 20})`}><line x1={0} y1={-40} x2={0} y2={30} stroke="#8a5a3a" strokeWidth={6} /><path d="M-14,30 L14,30 L20,50 L-20,50 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>
              </g>
            );
          })}
          {[0, 1, 2].map((k) => <circle key={'b' + k} cx={-140 + k * 80} cy={70 + Math.sin(f / 6 + k) * 6} r={8} fill="#bfe8ff" stroke={INK} strokeWidth={2} />)}
        </BurbujaSueno>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Tras muchos días, hay más espermatozoides, pero varios estudios ven más daño en su ADN.
  const f = useCurrentFrame();
  const zoom = ip(f, [85, 125], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={lin(zoom, [0, 1], [540, 540])} cy={lin(zoom, [0, 1], [1080, 1060])} s={lin(zoom, [0, 1], [0.95, 1.0])}>
        {zoom < 0.5 ? (
          <TejidoCuerpo tono={0.3}>
            {/* estadio lleno de nadadores */}
            {[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M-400,${700 + r * 160} Q540,${640 + r * 160} 1480,${700 + r * 160}`} fill="none" stroke="#5a2a40" strokeWidth={60} />)}
            {Array.from({ length: 36 }).map((_, i) => {
              const r = Math.floor(i / 6), c = i % 6;
              return <Nadador key={i} x={60 + c * 190 + (r % 2) * 80} y={650 + r * 160 + Math.sin(f / 5 + i) * 8} s={0.3 * pop(f, i)} rot={-90} gorro={GORROS[i % 6]} seed={i} ojos="feliz" boca="grande" />;
            })}
            {[0, 1, 2, 3].map((k) => <circle key={k} cx={100 + k * 300} cy={540} r={40} fill="#fff6c0" opacity={0.3 + 0.2 * Math.sin(f / 3 + k)} />)}
          </TejidoCuerpo>
        ) : (
          <TejidoCuerpo tono={0.6}>
            <circle cx={540} cy={1060} r={420} fill="#ff3a3a" opacity={0.1 + 0.05 * Math.sin(f / 3)} />
            <Helice x={540} y={1060} h={900} w={140} />
            {/* grietas y chispas en el ADN */}
            {[[480, 880], [610, 1120], [500, 1300]].map(([gx, gy], i) => (
              <g key={i} opacity={pop(f, 130 + i * 8)}>
                <path d={`M${gx - 60},${gy - 20} L${gx - 20},${gy + 10} L${gx + 10},${gy - 16} L${gx + 60},${gy + 20}`} fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
                <path d={`M${gx - 60},${gy - 20} L${gx - 20},${gy + 10} L${gx + 10},${gy - 16} L${gx + 60},${gy + 20}`} fill="none" stroke="#ff5a5a" strokeWidth={6} strokeLinejoin="round" />
                <circle cx={gx} cy={gy} r={60} fill="#ff5a5a" opacity={0.2 + 0.15 * Math.sin(f / 2 + i)} />
              </g>
            ))}
          </TejidoCuerpo>
        )}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // ¿Y el súper pico de testosterona al séptimo día? Ese estudio fue retractado en 2021.
  const f = useCurrentFrame();
  const p = ip(f, [5, 80], [0, 1], (t) => t);
  const golpe = 124;
  const d = Math.min(30, Math.round(p * 30));
  const hx = 140 + Math.min(d, 30) * 26, hy = 1320 - (d <= 7 ? d / 7 : Math.max(0, 1 - (d - 7) / 5)) * 520;
  const [sx, sy] = shake(f - golpe, f > golpe && f < golpe + 12 ? 5 * (1 - (f - golpe) / 12) : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1040 + sy} s={ip(f, [0, 185], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.2}>
          <Grafica p={p} quiebra={f > golpe ? 1 : 0} />
          <Hormona x={hx} y={hy - 120} s={0.7} c="#ff8ab8" acc="corona" ojos={d === 7 ? 'feliz' : 'normal'} boca="grande" baila={0.3} />
          {f > 40 && d >= 7 && <g opacity={pop(f, 40)}><circle cx={322} cy={700} r={60} fill="#ffd23f" opacity={0.25} /><Cifra x={322} y={740} texto="7" s={0.5} /></g>}
          {f > golpe && <Sello x={560} y={1020} s={1.4 * (1 + Math.max(0, 1 - (f - golpe) / 6) * 0.3)} />}
          {f > golpe && f < golpe + 6 && <rect x={-400} y={-300} width={1880} height={2600} fill="#fff" opacity={0.6} />}
        </TejidoCuerpo>
        {f > 146 && <Cifra x={540} y={1640} texto="2021" s={0.9 * pop(f, 146)} />}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Un estudio de Harvard asoció eyacular más seguido con menos cáncer de próstata, aunque no prueba causa.
  const f = useCurrentFrame();
  const fase2 = f > 100;
  const duda = f > 140;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 190], [540, 560])} cy={ip(f, [0, 100, 190], [960, 1060, 1080])} s={ip(f, [0, 100, 190], [1.0, 1.1, 1.2])}>
        <Consultorio piso={1460}>
          {!fase2 ? (
            <g>
              <Universidad x={540} y={980} s={1.1} />
              {[0, 1, 2].map((k) => <circle key={k} cx={180 + k * 360} cy={560} r={24} fill="#ffd23f" opacity={0.4 + 0.3 * Math.sin(f / 4 + k)} />)}
            </g>
          ) : (
            <g>
              <Persona r={LUPE} x={260} y={1290} s={0.82} cabeza={{ boca: duda ? 'ondulada' : 'sonrisa', cejas: duda ? 'preocupado' : 'normal', mira: [1, 0] }} brazoD={{ e: [200, 40], m: [170, -150], mano: 'señala' }} />
              {/* barras: menos riesgo */}
              <g transform="translate(560,1000)" opacity={pop(f, 105)}>
                <rect x={-150} y={-260} width={420} height={330} rx={16} fill="#f4f1ea" {...P} />
                <rect x={-100} y={-160} width={110} height={210} rx={8} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
                <rect x={80} y={-120} width={110} height={170} rx={8} fill="#7ed957" stroke={INK} strokeWidth={4} />
                <path d="M130,-160 l0,-50 M110,-180 l20,30 l20,-30" fill="none" stroke="#3a8a2a" strokeWidth={8} strokeLinecap="round" />
              </g>
              <Prostata x={800} y={1330} s={0.9 * pop(f, 110)} ojos="feliz" boca={duda ? 'o' : 'grande'} />
              {duda && <Lupa x={560} y={1320} s={0.6 * pop(f, 140)}><path d="M-40,0 L-10,0 M10,0 L40,0" stroke={INK} strokeWidth={8} strokeDasharray="8 8" /></Lupa>}
            </g>
          )}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Así que treinta días sin eyacular no te hacen daño ni te vuelven superhéroe.
  const f = useCurrentFrame();
  const cae = ip(f, [92, 120], [0, 1]);
  const guino = f > 130;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 192], [1080, 1040])} s={ip(f, [0, 80, 192], [1.0, 1.25, 1.4])}>
        <Recamara hora={2} camaY={1500}>
          <Calendario30 x={830} y={720} s={0.45} hasta={30} />
          <Capa x={540} y={1100} s={0.95} cae={cae} />
          <Persona r={{ ...LEO, color: '#3f7fe0', colorS: '#2f5ab0' }} x={540} y={1100} s={0.95}
            cabeza={{ boca: guino ? 'sonrisa' : cae > 0.3 ? 'o' : 'grande', cejas: guino ? 'picaro' : cae > 0.3 ? 'arriba' : 'normal', mira: [0, 0], ojoGuino: guino && f < 180 }}
            brazoI={cae < 0.3 ? { e: [-230, -20], m: [-160, -150], mano: 'puño' } : { e: [-220, 120], m: [-260, 40], mano: 'abierta' }}
            brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : cae < 0.3 ? { e: [230, 100], m: [150, 230], mano: 'puño' } : { e: [220, 120], m: [260, 40], mano: 'abierta' }} />
          {/* escudo de pecho que se despega */}
          <g transform={`translate(${540},${1260 + cae * 400}) rotate(${cae * 60}) scale(0.95)`} opacity={1 - cae}>
            <path d="M0,-70 L70,-40 Q70,40 0,80 Q-70,40 -70,-40 Z" fill="#ffd23f" {...P} />
            <path d="M-20,-30 L20,-30 L0,40 Z" fill="#e8303a" stroke={INK} strokeWidth={4} />
          </g>
        </Recamara>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [117, P2, 'destello'], [223, P3, 'zoom'], [379, P4, 'barrido'], [502, P5, 'iris'], [653, P6, 'zoom'],
  [831, P7, 'destello'], [1016, P8, 'barrido'], [1206, P9, 'destello'],
];
const CLAVES = ['treinta', 'recicla', 'retractado', 'millones', 'reabsorbe', 'nocturna', 'ADN', 'séptimo', 'retractado', 'Harvard', 'próstata', 'causa', 'superhéroe'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
