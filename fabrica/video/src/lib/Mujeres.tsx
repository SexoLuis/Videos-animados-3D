/**
 * Utilería detallada para videos de salud de las mujeres (12-dic-2026, pedido: «más detalles, protagonistas mujeres»).
 * RuedaCiclo (28 días con fases), Proteina (con gorrito de color), Escalera/Escalon, Mamografo, Radiografia (abstracta),
 * Carta, Hospital, Higado, BolaCristal, RelojChecador, Lazo rosa, Arteria y CorazonX (corazón con sirena), FilaMujeres.
 * Personaje nuevo: TERE (48 años, oficinista, lentes de armazón rojo).
 * Nada explícito: la mamografía se ve como máquina y la radiografía como una mancha gris abstracta con arterias.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, pop, rnd, shake } from './base';
import { Ojitos, Boquita, Corazon } from './Cuerpo';
import { Persona, REPARTO } from './Reparto';
import type { Rasgos } from './Reparto';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type OjosT = 'normal' | 'feliz' | 'sueño' | 'cerrados' | 'susto' | 'enojo';
type BocaT = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

/** Tere: 48 años, oficinista, chongo bajo con canas, lentes de armazón rojo, blusa mostaza */
export const TERE: Rasgos = {
  nombre: 'Tere', piel: '#d99a6c', pielS: '#bb7c50', cachete: '#e8747a', peinado: 'chongo', pelo: '#3a2620', peloBrillo: '#8a7a78',
  pestañas: true, labios: '#b8405a', arrugas: true, lentes: true, ropa: 'camisa', color: '#f0b040', colorS: '#d09020', color2: '#8a3a5a',
  manga: 'larga', iris: '#4a2c18', extras: ['aretes', 'collar', 'reloj'],
};
export const TERE_BATA: Rasgos = { ...TERE, ropa: 'albornoz', color: '#9ad0e8', colorS: '#78b0c8', extras: ['aretes'] };

/** Las fases del ciclo (colores) */
export const FASES = ['#e8303a', '#ff9ab0', '#ffd23f', '#8a7ae0'];

/** Rueda de 28 días: cuatro fases de color, puntitos por día, aguja que marca el día `dia` (0-28) y carita opcional */
export const RuedaCiclo: React.FC<{ x: number; y: number; s?: number; dia?: number; cara?: boolean; ojos?: OjosT }> = ({ x, y, s = 1, dia = 0, cara = true, ojos = 'feliz' }) => {
  const lim = [0, 5, 13, 16, 28];
  const arc = (d0: number, d1: number, r0: number, r1: number) => {
    const a0 = (d0 / 28) * Math.PI * 2 - Math.PI / 2, a1 = (d1 / 28) * Math.PI * 2 - Math.PI / 2;
    const big = d1 - d0 > 14 ? 1 : 0;
    return `M${Math.cos(a0) * r1},${Math.sin(a0) * r1} A${r1},${r1} 0 ${big} 1 ${Math.cos(a1) * r1},${Math.sin(a1) * r1} L${Math.cos(a1) * r0},${Math.sin(a1) * r0} A${r0},${r0} 0 ${big} 0 ${Math.cos(a0) * r0},${Math.sin(a0) * r0} Z`;
  };
  const ang = (dia / 28) * 360;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={250} fill="#000" opacity={0.25} transform="translate(10,14)" />
      <circle r={240} fill="#f4f1ea" {...P} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={arc(lim[i], lim[i + 1], 150, 225)} fill={FASES[i]} {...P} strokeWidth={5} />)}
      {Array.from({ length: 28 }).map((_, i) => {
        const a = ((i + 0.5) / 28) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={Math.cos(a) * 188} cy={Math.sin(a) * 188} r={i < dia ? 11 : 7} fill="#fff" opacity={i < dia ? 0.95 : 0.6} stroke={INK} strokeWidth={2} />;
      })}
      <circle r={150} fill="#fff6ec" {...P} strokeWidth={5} />
      <g transform={`rotate(${ang})`}>
        <path d="M-12,0 L0,-215 L12,0 Z" fill={INK} />
        <circle cx={0} cy={-200} r={16} fill="#fff" {...P} strokeWidth={4} />
      </g>
      <circle r={26} fill={INK} />
      {cara && <><Ojitos y={-60} sep={44} r={22} tipo={ojos} piel="#fff6ec" /><Boquita y={80} tipo="sonrisa" w={22} /></>}
    </g>
  );
};

/** Proteína de la sangre: bolita con bultitos, gorrito de color (su "tipo") y ojitos */
export const Proteina: React.FC<{ x: number; y: number; s?: number; c?: string; gorro?: string; ojos?: OjosT; boca?: BocaT; seed?: number; rot?: number }> =
  ({ x, y, s = 1, c = '#ffb0c0', gorro, ojos = 'feliz', boca = 'sonrisa', seed = 0, rot = 0 }) => {
    const f = useCurrentFrame();
    const w = 1 + Math.sin(f / 6 + seed) * 0.05;
    return (
      <g transform={`translate(${x},${y + Math.sin(f / 9 + seed) * 6}) rotate(${rot + Math.sin(f / 12 + seed) * 6}) scale(${s * w},${s / w})`}>
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a * Math.PI / 180) * 58} cy={Math.sin(a * Math.PI / 180) * 58} r={30} fill={c} {...P} strokeWidth={5} />)}
        <circle r={62} fill={c} />
        <circle r={12} cx={20} cy={26} fill={mix(c, '#000', 0.2)} />
        <ellipse cx={-26} cy={-30} rx={20} ry={10} fill="#fff" opacity={0.5} />
        <Ojitos y={-4} sep={24} r={14} tipo={ojos} piel={c} />
        <Boquita y={30} tipo={boca} w={14} />
        {gorro && <g transform="translate(0,-74)"><path d="M-44,10 Q0,-50 44,10 Z" fill={gorro} {...P} strokeWidth={5} /><circle cx={0} cy={-34} r={10} fill="#fff" {...P} strokeWidth={3} /></g>}
      </g>
    );
  };

/** Escalera vista de lado: n escalones desde x0,y0 bajando; `salto` agranda el escalón k (el «escalón» de la menopausia) */
export const Escalera: React.FC<{ x0: number; y0: number; n?: number; w?: number; h?: number; k?: number; salto?: number; c?: string; barandal?: boolean }> =
  ({ x0, y0, n = 6, w = 170, h = 40, k = -1, salto = 1, c = '#c88a5a', barandal = false }) => {
    let y = y0;
    const pasos: { x: number; y: number; hh: number }[] = [];
    for (let i = 0; i < n; i++) { const hh = i === k ? h * salto : h; pasos.push({ x: x0 + i * w, y, hh }); y += hh; }
    return (
      <g>
        {pasos.map((p, i) => (
          <g key={i}>
            <rect x={p.x} y={p.y} width={w + 4} height={2400} fill={mix(c, '#000', i % 2 ? 0.08 : 0)} {...P} />
            <rect x={p.x} y={p.y} width={w + 4} height={18} fill={mix(c, '#fff', 0.3)} {...P} strokeWidth={4} />
          </g>
        ))}
        {barandal && (
          <g>
            <path d={`M${x0},${y0 - 160} ${pasos.map((p) => `L${p.x + w},${p.y + p.hh - 160}`).join(' ')}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
            <path d={`M${x0},${y0 - 160} ${pasos.map((p) => `L${p.x + w},${p.y + p.hh - 160}`).join(' ')}`} fill="none" stroke="#e8c070" strokeWidth={10} strokeLinecap="round" />
            {pasos.map((p, i) => <line key={i} x1={p.x + w / 2} y1={p.y} x2={p.x + w / 2} y2={p.y - 150 + (p.hh - h) * 0.5} stroke={INK} strokeWidth={8} />)}
          </g>
        )}
      </g>
    );
  };

/** Mamógrafo: columna con brazo en C, dos placas y pantallita; `brillo` ilumina la pantalla */
export const Mamografo: React.FC<{ x: number; y: number; s?: number; brillo?: number; corazon?: number }> = ({ x, y, s = 1, brillo = 0, corazon = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={20} rx={220} ry={30} fill="#000" opacity={0.25} />
      <rect x={-170} y={-30} width={340} height={50} rx={14} fill="#c8ccd8" {...P} />
      <rect x={-60} y={-760} width={120} height={740} rx={20} fill="#eef2f8" {...P} />
      <rect x={-40} y={-700} width={80} height={14} rx={6} fill="#a8b0c0" />
      <g transform={`translate(0,${-430 + Math.sin(f / 30) * 6})`}>
        <path d="M60,-200 L170,-200 Q210,-200 210,-160 L210,160 Q210,200 170,200 L60,200" fill="none" stroke={INK} strokeWidth={56} strokeLinecap="round" />
        <path d="M60,-200 L170,-200 Q210,-200 210,-160 L210,160 Q210,200 170,200 L60,200" fill="none" stroke="#dfe6f0" strokeWidth={40} strokeLinecap="round" />
        <rect x={60} y={-150} width={230} height={26} rx={6} fill="#bfe8ff" opacity={0.85} {...P} strokeWidth={4} />
        <rect x={60} y={40} width={230} height={34} rx={6} fill="#5a6070" {...P} strokeWidth={4} />
        <circle cx={150} cy={-200} r={20} fill="#ffd23f" opacity={0.6 + 0.4 * Math.sin(f / 4)} {...P} strokeWidth={3} />
      </g>
      {/* pantallita */}
      <g transform="translate(-260,-560)">
        <rect x={-10} y={140} width={20} height={500} fill="#8a90a8" {...P} strokeWidth={4} />
        <rect x={-120} y={-80} width={240} height={220} rx={14} fill="#2a2a3a" {...P} />
        <rect x={-104} y={-64} width={208} height={188} rx={6} fill={mix('#0b0e1e', '#3a5a8a', brillo)} />
        {brillo > 0.2 && <path d="M-80,90 Q-90,-30 0,-50 Q90,-30 80,90 Z" fill="#8a9ab8" opacity={brillo * 0.7} />}
        {brillo > 0.2 && [[-40, 20], [0, 0], [30, 40], [50, 10]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} fill="#fff" opacity={brillo} />)}
        {corazon > 0 && <g transform={`translate(0,20) scale(${0.18 * corazon})`}><Corazon bpm={90} ojos="feliz" boca="sonrisa" /></g>}
      </g>
    </g>
  );
};

/** Radiografía abstracta en un negatoscopio: mancha gris con arterias ramificadas; `puntos` 0-1 hace aparecer calcificaciones */
export const Radiografia: React.FC<{ x: number; y: number; s?: number; puntos?: number; sinPuntos?: boolean }> = ({ x, y, s = 1, puntos = 0, sinPuntos = false }) => {
  const f = useCurrentFrame();
  const ramas = ['M-200,260 C-120,120 -60,40 20,-120', 'M-60,40 C0,20 80,0 160,-60', 'M-120,120 C-40,140 60,160 180,120', 'M20,-120 C40,-180 80,-220 140,-240', 'M80,0 C120,40 160,80 200,160'];
  const pts = [[-170, 210], [-140, 160], [-90, 90], [-40, 20], [0, -60], [30, -130], [60, 0], [120, -40], [-60, 132], [40, 150], [130, 140], [80, -200], [150, 70]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-330} width={600} height={660} rx={20} fill="#e8ecf4" {...P} strokeWidth={8} />
      <rect x={-270} y={-300} width={540} height={600} rx={10} fill="#101420" />
      <rect x={-270} y={-300} width={540} height={600} rx={10} fill="#bfe8ff" opacity={0.06 + 0.03 * Math.sin(f / 10)} />
      <path d="M-240,290 Q-260,0 -60,-200 Q120,-300 240,-120 L240,290 Z" fill="#5a6278" opacity={0.85} />
      <path d="M-200,290 Q-210,40 -40,-140 Q100,-230 200,-90 L200,290 Z" fill="#7a849a" opacity={0.6} />
      {ramas.map((d, i) => <path key={i} d={d} fill="none" stroke="#c8d0e0" strokeWidth={i === 0 ? 10 : 6} opacity={0.75} strokeLinecap="round" />)}
      {!sinPuntos && pts.map(([px, py], i) => {
        const o = Math.max(0, Math.min(1, puntos * pts.length - i));
        return o > 0 ? <g key={i}><circle cx={px} cy={py} r={20} fill="#fff" opacity={0.25 * o} /><circle cx={px} cy={py} r={9 * o} fill="#fff" /></g> : null;
      })}
      <rect x={-240} y={-290} width={120} height={16} rx={4} fill="#fff" opacity={0.15} />
    </g>
  );
};

/** Carta: sobre que se abre (abre 0-1); `corazon` dibuja un corazón en la hoja; `plana` = hoja con solo líneas */
export const Carta: React.FC<{ x: number; y: number; s?: number; r?: number; abre?: number; corazon?: boolean; check?: boolean }> = ({ x, y, s = 1, r = 0, abre = 0, corazon = false, check = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <g transform={`translate(0,${-abre * 150})`}>
      <rect x={-110} y={-140} width={220} height={240} rx={8} fill="#fffdf4" {...P} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-80} y1={-100 + k * 30} x2={k === 3 ? 20 : 80} y2={-100 + k * 30} stroke="#b8c0d0" strokeWidth={8} strokeLinecap="round" />)}
      {corazon && <g transform="translate(0,40) scale(0.22)"><Corazon bpm={90} ojos="feliz" boca="sonrisa" /></g>}
      {check && <path d="M-30,40 L-6,64 L40,10" fill="none" stroke="#5fc46a" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
    </g>
    <rect x={-150} y={-90} width={300} height={190} rx={10} fill="#f4e4c0" {...P} />
    <path d="M-150,-90 L0,20 L150,-90" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-150,100 L-40,10 M150,100 L40,10" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={20} r={16} fill="#e8303a" {...P} strokeWidth={4} />
  </g>
);

/** Fachada de hospital de noche con cruz luminosa y ventanas encendidas */
export const Hospital: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-380} y={-700} width={760} height={700} fill="#e8ecf4" {...P} />
      <rect x={-380} y={-720} width={760} height={40} fill="#c8ccd8" {...P} strokeWidth={5} />
      <rect x={-120} y={-900} width={240} height={200} fill="#dfe6f0" {...P} />
      <g transform="translate(0,-800)">
        <circle r={90} fill="#ff3a4a" opacity={0.15 + 0.08 * Math.sin(f / 6)} />
        <rect x={-24} y={-70} width={48} height={140} rx={6} fill="#ff3a4a" {...P} strokeWidth={5} />
        <rect x={-70} y={-24} width={140} height={48} rx={6} fill="#ff3a4a" {...P} strokeWidth={5} />
      </g>
      {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => (
        <rect key={r + '-' + c} x={-340 + c * 118} y={-650 + r * 130} width={80} height={90} rx={6} fill={rnd(r * 9 + c) > 0.35 ? '#ffe08a' : '#3a4a6a'} {...P} strokeWidth={4} />
      )))}
      <rect x={-90} y={-170} width={180} height={170} fill="#6ec8ff" opacity={0.8} {...P} />
      <line x1={0} y1={-170} x2={0} y2={0} stroke={INK} strokeWidth={5} />
      <rect x={-160} y={-200} width={320} height={30} rx={8} fill="#3fb8a8" {...P} strokeWidth={4} />
    </g>
  );
};

/** Hígado con cara */
export const Higado: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT; boca?: BocaT }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-150,-30 Q-140,-110 -20,-110 Q120,-110 160,-60 Q170,-20 120,20 Q40,90 -60,80 Q-150,60 -150,-30 Z" fill="#a8423a" {...P} />
    <path d="M-20,-108 Q-10,-20 -40,76" fill="none" stroke="#7a2a24" strokeWidth={6} />
    <ellipse cx={-80} cy={-70} rx={30} ry={12} fill="#fff" opacity={0.3} />
    <Ojitos x={40} y={-40} sep={24} r={14} tipo={ojos} piel="#a8423a" />
    <Boquita x={40} y={0} tipo={boca} w={14} />
  </g>
);

/** Riñón con cara */
export const Rinon: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT; boca?: BocaT }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,-110 Q60,-130 80,-40 Q90,10 40,0 Q10,10 40,60 Q70,120 -20,120 Q-110,110 -100,0 Q-100,-90 -40,-110 Z" fill="#c0505a" {...P} />
    <ellipse cx={-50} cy={-60} rx={20} ry={10} fill="#fff" opacity={0.3} />
    <Ojitos x={-30} y={-20} sep={20} r={12} tipo={ojos} piel="#c0505a" />
    <Boquita x={-30} y={20} tipo={boca} w={12} />
  </g>
);

/** Hueso con cara */
export const Hueso: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: OjosT; boca?: BocaT }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {[-1, 1].map((k) => <g key={k}><circle cx={k * 130} cy={-30} r={40} fill="#f4ecd8" {...P} /><circle cx={k * 130} cy={30} r={40} fill="#f4ecd8" {...P} /></g>)}
    <rect x={-140} y={-34} width={280} height={68} fill="#f4ecd8" {...P} />
    {[-1, 1].map((k) => <g key={'c' + k}><circle cx={k * 130} cy={-30} r={34} fill="#f4ecd8" /><circle cx={k * 130} cy={30} r={34} fill="#f4ecd8" /></g>)}
    <rect x={-120} y={-28} width={240} height={56} fill="#f4ecd8" />
    <Ojitos y={-4} sep={22} r={12} tipo={ojos} piel="#f4ecd8" />
    <Boquita y={20} tipo={boca} w={10} />
  </g>
);

/** Bola de cristal con contenido mágico */
export const BolaCristal: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-130,170 L130,170 L100,110 L-100,110 Z" fill="#8a5a3a" {...P} />
      <circle cx={0} cy={-20} r={160} fill="#c8a0ff" opacity={0.15 + 0.08 * Math.sin(f / 8)} />
      <circle cx={0} cy={-20} r={140} fill="#2a2050" {...P} />
      <g opacity={0.95}>{children}</g>
      <circle cx={0} cy={-20} r={140} fill="#e8d8ff" opacity={0.18} />
      <ellipse cx={-60} cy={-90} rx={40} ry={18} fill="#fff" opacity={0.5} transform="rotate(-30,-60,-90)" />
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={Math.cos(f / 15 + i) * 100} cy={-20 + Math.sin(f / 15 + i * 2) * 80} r={5} fill="#fff" opacity={0.6} />)}
    </g>
  );
};

/** Reloj checador de fábrica con tarjetas */
export const RelojChecador: React.FC<{ x: number; y: number; s?: number; golpe?: number }> = ({ x, y, s = 1, golpe = 0 }) => {
  const [sx, sy] = shake(golpe * 20, golpe > 0.3 ? 5 : 0);
  return (
    <g transform={`translate(${x + sx},${y + sy}) scale(${s})`}>
      <rect x={-140} y={-220} width={280} height={360} rx={24} fill="#8a90a8" {...P} />
      <circle cx={0} cy={-110} r={80} fill="#f4f1ea" {...P} />
      <line x1={0} y1={-110} x2={0} y2={-170} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={-110} x2={44} y2={-96} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <rect x={-60} y={10} width={120} height={20} rx={6} fill={INK} />
      <rect x={-40} y={-20 + golpe * 30} width={80} height={110} rx={6} fill="#ffd23f" {...P} strokeWidth={4} />
      {[0, 1, 2].map((k) => <line key={k} x1={-26} y1={10 + k * 22 + golpe * 30} x2={26} y2={10 + k * 22 + golpe * 30} stroke="#a88a2a" strokeWidth={5} />)}
      <rect x={-240} y={-200} width={70} height={300} rx={8} fill="#6a6a7a" {...P} strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => <rect key={'t' + k} x={-232} y={-180 + k * 70} width={54} height={50} rx={4} fill={FASES[k]} {...P} strokeWidth={3} />)}
    </g>
  );
};

/** Lazo rosa con cara (prevención) */
export const Lazo: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT }> = ({ x, y, s = 1, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 8) * 6}) scale(${s})`}>
      <path fillRule="evenodd" d="M0,-170 C-90,-170 -95,-40 0,40 L-100,190 L-50,215 L0,110 L50,215 L100,190 L0,40 C95,-40 90,-170 0,-170 Z M0,-125 C-45,-125 -45,-50 0,-15 C45,-50 45,-125 0,-125 Z" fill="#ff7ab0" {...P} />
      <path d="M-60,-120 Q-70,-60 -30,-10" fill="none" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
      <Ojitos y={110} sep={18} r={10} tipo={ojos} piel="#ff7ab0" />
    </g>
  );
};

/** Arteria horizontal con glóbulos; `placa` amarilla o `calcio` blanco (piedritas con cara) pegados a la pared */
export const Arteria: React.FC<{ y: number; w: number; x0?: number; x1?: number; vel?: number; seed?: number; calcio?: number }> =
  ({ y, w, x0 = -300, x1 = 1380, vel = 1, seed = 0, calcio = 0 }) => {
    const f = useCurrentFrame();
    const L = x1 - x0, rx = w * 0.24, sp = rx * 3.2, n = Math.ceil(L / sp) + 1;
    const piedras = [[0.2, -1], [0.38, 1], [0.55, -1], [0.7, 1], [0.85, -1], [0.3, 1], [0.62, -1]];
    return (
      <g>
        <rect x={x0} y={y - w / 2} width={L} height={w} fill="#c8404a" stroke={INK} strokeWidth={8} />
        <rect x={x0} y={y - w / 2 + w * 0.13} width={L} height={w * 0.74} fill="#6a1626" />
        <line x1={x0} y1={y - w / 2 + w * 0.06} x2={x1} y2={y - w / 2 + w * 0.06} stroke="#ff9aa0" strokeWidth={Math.max(3, w * 0.04)} opacity={0.6} />
        {Array.from({ length: n }).map((_, k) => {
          const x = x0 + ((f * 6 * vel + k * sp + seed * 37) % L);
          const yy = y + Math.sin(k * 1.7 + seed) * w * 0.1;
          return (
            <g key={k} transform={`translate(${x},${yy})`}>
              <ellipse rx={rx} ry={rx * 0.82} fill="#e8453a" stroke={INK} strokeWidth={Math.max(3, w * 0.03)} />
              <ellipse rx={rx * 0.45} ry={rx * 0.35} fill="#b8302a" />
            </g>
          );
        })}
        {piedras.map(([p, k], i) => {
          const o = Math.max(0, Math.min(1, calcio * piedras.length - i));
          if (o <= 0) return null;
          const px = x0 + L * p, py = y + k * (w * 0.37 - 4);
          return (
            <g key={'p' + i} transform={`translate(${px},${py}) scale(${o * w / 260})`}>
              <path d="M-50,30 L-40,-24 L-6,-44 L38,-30 L52,20 L20,40 Z" fill="#f4f6f8" {...P} strokeWidth={5} transform={k > 0 ? 'scale(1,-1)' : ''} />
              <Ojitos y={0} sep={14} r={8} tipo="enojo" piel="#f4f6f8" />
            </g>
          );
        })}
      </g>
    );
  };

/** Corazón con cara colocado, sirena opcional */
export const CorazonX: React.FC<{ x: number; y: number; s?: number; bpm?: number; ojos?: OjosT; boca?: 'sonrisa' | 'o' | 'plana' | 'triste' | 'grande'; sirena?: boolean }> =
  ({ x, y, s = 1, bpm = 80, ojos = 'normal', boca = 'sonrisa', sirena = false }) => {
    const f = useCurrentFrame();
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {sirena && (
          <g transform="translate(0,-150)">
            <circle r={150} fill="#ff3a4a" opacity={0.18 + 0.12 * Math.sin(f / 2)} />
            {[0, 180].map((a) => <path key={a} d="M0,0 L-60,-260 L60,-260 Z" fill="#ff5a5a" opacity={0.25} transform={`rotate(${(f * 12) % 360 + a})`} />)}
            <rect x={-50} y={-10} width={100} height={26} rx={6} fill="#4a4a5a" {...P} strokeWidth={5} />
            <path d="M-38,-10 Q-38,-80 0,-80 Q38,-80 38,-10 Z" fill={f % 10 < 5 ? '#ff3a4a' : '#ff8a8a'} {...P} strokeWidth={5} />
          </g>
        )}
        <Corazon bpm={bpm} ojos={ojos as 'normal'} boca={boca} />
      </g>
    );
  };

/** Fila de mujeres del reparto (cabezas y hombros), cada una con su pop de entrada */
const FILA: Rasgos[] = [TERE, REPARTO.pareja, REPARTO.abuela, REPARTO.deportista, { ...REPARTO.pareja, nombre: 'Caro', piel: '#e2a77c', pielS: '#c4885e', peinado: 'chongo', pelo: '#4a2a1c', color: '#4fb3c4', colorS: '#368f9e', ropa: 'sudadera', manga: 'larga' }];
export const FilaMujeres: React.FC<{ x0: number; y: number; dx?: number; s?: number; f0?: number; n?: number; mira?: [number, number]; boca?: 'sonrisa' | 'o' | 'grande' }> =
  ({ x0, y, dx = 200, s = 0.5, f0 = 0, n = 5, mira = [0, 0], boca = 'sonrisa' }) => {
    const f = useCurrentFrame();
    return (
      <g>
        {Array.from({ length: n }).map((_, i) => {
          const r = FILA[i % FILA.length];
          const o = pop(f, f0 + i * 5);
          return (
            <g key={i} transform={`translate(0,${(1 - o) * 200})`} opacity={o}>
              <Persona r={r} x={x0 + i * dx} y={y + (i % 2) * 30} s={s} cabeza={{ boca, cejas: 'arriba', mira }}
                brazoI={{ e: [-220, 200], m: [-190, 380] }} brazoD={{ e: [220, 200], m: [190, 380] }} />
            </g>
          );
        })}
      </g>
    );
  };
