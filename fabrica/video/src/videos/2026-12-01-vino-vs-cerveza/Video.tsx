/**
 * ¿El vino y la cerveza le hacen lo mismo a tu corazón? (2026-12-01) — 46,2 s + remate
 * Protagonista: la Dra. Lupe (conduce el experimento). Secundario: el barbudo con su tarro.
 * Video de salud: no se glamoriza el alcohol (remate: agua y caminata).
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, CabezaPersona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Corazon, Ojitos, Boquita, Ojos } from '../../lib/Cuerpo';
import { Corazon as CorazonPlano, Corazones, Cifra } from '../../lib/Utileria';
import { Comedor, Plato, Tapiz, Piso, Planta } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1439;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
type BocaC = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';
const VINO = '#7a1838', CHELA = '#f2b632', VERDE = '#4ccf6a', ROJOB = '#e8453a';

// ---------- utilería propia de este video ----------
/** Copa de vino tinto con carita. Base en (0,0), alto ≈ 340. nivel 0-1 = cuánto vino */
const Copa: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaC; nivel?: number; rot?: number; mira?: [number, number]; sudor?: number; cara?: boolean }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', nivel = 0.5, rot = 0, mira = [0, 0], sudor = 0, cara = true }) => {
  const f = useCurrentFrame();
  const id = 'copa' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const bowl = 'M-95,-340 Q-108,-205 0,-178 Q108,-205 95,-340 Z';
  const top = -340 + (1 - nivel) * 150;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={-4} rx={78} ry={18} fill="#000" opacity={0.25} />
      <defs><clipPath id={id}><path d={bowl} /></clipPath></defs>
      <path d={bowl} fill="#cfeaff" opacity={0.35} />
      <g clipPath={`url(#${id})`}>
        <rect x={-120} y={top} width={240} height={200} fill={VINO} />
        <ellipse cx={0} cy={top} rx={110} ry={10} fill="#a8284e" />
      </g>
      <path d={bowl} fill="none" {...P} />
      <path d="M-70,-320 Q-76,-250 -50,-215" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      <rect x={-9} y={-182} width={18} height={168} rx={8} fill="#dff2ff" {...P} strokeWidth={5} />
      <ellipse cx={0} cy={-12} rx={74} ry={16} fill="#dff2ff" {...P} strokeWidth={5} />
      {cara && <Ojitos y={-275} sep={34} r={21} tipo={ojos} mira={mira} piel={VINO} />}
      {cara && <Boquita y={-228} tipo={boca} w={18} />}
      {sudor > 0 && <Gota x={100} y={-300 + ((f * 1.6) % 50)} o={sudor} />}
    </g>
  );
};

/** Tarro de cerveza con espuma y carita. Base en (0,0), alto ≈ 300 */
const Tarro: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaC; nivel?: number; rot?: number; mira?: [number, number]; sudor?: number; cara?: boolean }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', nivel = 0.85, rot = 0, mira = [0, 0], sudor = 0, cara = true }) => {
  const f = useCurrentFrame();
  const h = 250, top = -h * nivel;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={-2} rx={95} ry={18} fill="#000" opacity={0.25} />
      <path d="M82,-200 Q160,-200 160,-130 Q160,-60 82,-60" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
      <path d="M82,-200 Q160,-200 160,-130 Q160,-60 82,-60" fill="none" stroke="#e6f4ff" strokeWidth={26} strokeLinecap="round" />
      <rect x={-85} y={-h} width={170} height={h} rx={16} fill="#e6f4ff" opacity={0.55} />
      <rect x={-78} y={top} width={156} height={-top - 8} rx={10} fill={CHELA} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={-40 + k * 26} cy={-20 - ((f * 2 + k * 37) % Math.max(10, -top - 30))} r={5} fill="#fff6c8" opacity={0.8} />)}
      {/* espuma */}
      {nivel > 0.05 && [[-60, 0, 30], [-20, -10, 36], [24, -6, 34], [62, 2, 28]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={top + cy} r={r * Math.min(1, nivel * 2)} fill="#fffaf0" {...P} strokeWidth={5} />
      ))}
      {nivel > 0.05 && [[-60, 0, 24], [-20, -10, 30], [24, -6, 28], [62, 2, 22]].map(([cx, cy, r], i) => (
        <circle key={'i' + i} cx={cx} cy={top + cy} r={r * Math.min(1, nivel * 2)} fill="#fffaf0" />
      ))}
      <rect x={-85} y={-h} width={170} height={h} rx={16} fill="none" {...P} />
      <line x1={-56} y1={-h + 30} x2={-56} y2={-30} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      {cara && <Ojitos y={-120} sep={34} r={21} tipo={ojos} mira={mira} piel={CHELA} />}
      {cara && <Boquita y={-72} tipo={boca} w={18} />}
      {sudor > 0 && <Gota x={-100} y={-200 + ((f * 1.6) % 50)} o={sudor} />}
    </g>
  );
};

/** Botella con carita: sidra (verde) o destilado (ámbar). Base en (0,0) */
const Botella: React.FC<{ x: number; y: number; s?: number; tipo: 'sidra' | 'destilado'; ojos?: Ojos; boca?: BocaC; rot?: number }> = ({ x, y, s = 1, tipo, ojos = 'normal', boca = 'sonrisa', rot = 0 }) => {
  const sidra = tipo === 'sidra';
  const c = sidra ? '#5fae3a' : '#c8741e';
  const cuerpo = sidra
    ? 'M-60,0 L-60,-200 Q-60,-250 -24,-275 L-24,-360 L24,-360 L24,-275 Q60,-250 60,-200 L60,0 Z'
    : 'M-80,0 L-80,-180 Q-80,-215 -30,-225 L-22,-300 L22,-300 L30,-225 Q80,-215 80,-180 L80,0 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={-2} rx={sidra ? 70 : 90} ry={16} fill="#000" opacity={0.25} />
      <path d={cuerpo} fill={c} {...P} />
      <rect x={-28} y={sidra ? -380 : -320} width={56} height={26} rx={6} fill={sidra ? '#ffd23f' : '#3a2a1e'} {...P} strokeWidth={5} />
      <rect x={sidra ? -50 : -66} y={-170} width={sidra ? 100 : 132} height={110} rx={10} fill="#f4ecd8" {...P} strokeWidth={5} />
      {sidra ? <g transform="translate(0,-115)"><circle r={26} fill="#e8453a" {...P} strokeWidth={4} /><path d="M0,-26 Q8,-40 18,-38" fill="none" stroke="#3a8a2a" strokeWidth={6} /></g>
        : <g transform="translate(0,-115)"><path d="M-22,-26 L22,-26 L12,26 L-12,26 Z" fill="#c8741e" {...P} strokeWidth={4} /></g>}
      <path d={sidra ? 'M-40,-230 L-40,-190' : 'M-56,-200 L-56,-180'} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      <Ojitos y={sidra ? -220 : -200} sep={26} r={17} tipo={ojos} piel={c} />
      <Boquita y={-35} tipo={boca} w={16} />
    </g>
  );
};

/** Vaso de agua (con brillito) */
const VasoAgua: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-70,-230 L70,-230 L56,0 L-56,0 Z" fill="#e6f4ff" opacity={0.5} />
      <path d={`M-64,-160 Q-30,${-168 + Math.sin(f / 4) * 6} 0,-160 Q30,${-152 + Math.sin(f / 4) * 6} 64,-160 L56,0 L-56,0 Z`} fill="#6ec8ff" />
      {[0, 1, 2].map((k) => <circle key={k} cx={-24 + k * 22} cy={-20 - ((f * 2 + k * 40) % 130)} r={6} fill="#fff" opacity={0.7} />)}
      <path d="M-70,-230 L70,-230 L56,0 L-56,0 Z" fill="none" {...P} />
      <line x1={-44} y1={-205} x2={-36} y2={-30} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
      <path transform={`translate(60,-250) scale(${0.8 + 0.3 * Math.abs(Math.sin(f / 6))})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 0,-26 Z" fill="#fff" />
    </g>
  );
};

/** Carita mini para la multitud */
const PIELES = ['#f1b38a', '#c8885a', '#a8673f', '#f0c8a0', '#e8b088', '#8a5030'];
const PELOS = ['#1d191a', '#6a3a1e', '#b8b8c0', '#3a2416', '#d8a040'];
const Carita: React.FC<{ x: number; y: number; s?: number; i: number; feliz?: boolean }> = ({ x, y, s = 1, i, feliz = true }) => {
  const f = useCurrentFrame();
  const by = Math.sin(f / 6 + i) * 4;
  return (
    <g transform={`translate(${x},${y + by}) scale(${s})`}>
      <path d="M-40,70 Q-40,30 0,30 Q40,30 40,70 Z" fill={['#ed5446', '#3f7fe0', '#4ccf6a', '#ffc83d', '#8a7ae0', '#3fb8a8'][i % 6]} {...P} strokeWidth={4} />
      <circle cx={0} cy={0} r={30} fill={PIELES[i % 6]} {...P} strokeWidth={4} />
      <path d="M-30,-4 Q-30,-34 0,-34 Q30,-34 30,-4 Q14,-20 0,-18 Q-14,-20 -30,-4 Z" fill={PELOS[(i * 7) % 5]} stroke={INK} strokeWidth={3} />
      <circle cx={-10} cy={2} r={4.5} fill={INK} /><circle cx={10} cy={2} r={4.5} fill={INK} />
      <circle cx={-11.5} cy={0.5} r={1.6} fill="#fff" /><circle cx={8.5} cy={0.5} r={1.6} fill="#fff" />
      <path d={feliz ? 'M-9,12 Q0,20 9,12' : 'M-8,15 L8,15'} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

/** Bandera británica simplificada (solo colores) */
const Bandera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const id = 'uk' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-10} y={-20} width={16} height={420} rx={6} fill="#c8a060" {...P} strokeWidth={5} />
      <g transform={`translate(6,-10) skewY(${Math.sin(f / 7) * 4})`}>
        <defs><clipPath id={id}><rect x={0} y={0} width={260} height={150} /></clipPath></defs>
        <g clipPath={`url(#${id})`}>
          <rect width={260} height={150} fill="#1f3f8f" />
          <path d="M0,0 L260,150 M0,150 L260,0" stroke="#fff" strokeWidth={30} />
          <path d="M0,0 L260,150 M0,150 L260,0" stroke="#d8303a" strokeWidth={10} />
          <path d="M130,0 L130,150 M0,75 L260,75" stroke="#fff" strokeWidth={48} />
          <path d="M130,0 L130,150 M0,75 L260,75" stroke="#d8303a" strokeWidth={26} />
        </g>
        <rect width={260} height={150} fill="none" {...P} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Signo de interrogación (solo el símbolo) */
const Pregunta: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = '#ffd23f' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 6) * 6})`} opacity={o}>
      <text x={0} y={90} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={300} stroke={INK} strokeWidth={24} strokeLinejoin="round" fill={INK}>?</text>
      <text x={0} y={90} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={300} fill={c}>?</text>
    </g>
  );
};

/** Barra de riesgo con contorno; crece desde la base y */
const Barra: React.FC<{ x: number; base: number; w?: number; h: number; c: string }> = ({ x, base, w = 170, h, c }) => (
  <g>
    <rect x={x - w / 2} y={base - h} width={w} height={h} rx={14} fill={c} {...P} />
    <rect x={x - w / 2 + 16} y={base - h + 16} width={22} height={Math.max(0, h - 40)} rx={10} fill="#fff" opacity={0.25} />
  </g>
);

/** Polifenol: bolita morada con ojitos y trapito */
const Polifenol: React.FC<{ x: number; y: number; s?: number; frota?: number; seed?: number }> = ({ x, y, s = 1, frota = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const dx = Math.sin(f / 2.2 + seed) * 22 * frota;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 6}) scale(${s})`}>
      <circle r={52} fill="#8a3ab8" {...P} />
      <ellipse cx={-18} cy={-22} rx={16} ry={9} fill="#fff" opacity={0.35} />
      <Ojitos y={-6} sep={20} r={13} tipo="feliz" piel="#8a3ab8" />
      <Boquita y={20} tipo="grande" w={12} />
      <g transform={`translate(${dx},64)`}>
        <path d="M-40,-10 Q0,-22 40,-10 L36,16 Q0,6 -36,16 Z" fill="#6ec8ff" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Destellito */
const Brillo: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return <path transform={`translate(${x},${y}) scale(${s * (0.7 + 0.3 * Math.abs(Math.sin(f / 5 + x)))})`} opacity={o} d="M0,-30 C4,-9 9,-4 30,0 C9,4 4,9 0,30 C-4,9 -9,4 -30,0 C-9,-4 -4,-9 0,-30 Z" fill="#fff6a0" stroke={INK} strokeWidth={3} />;
};

/** Comidas */
const Ensalada: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plato x={0} y={0} vacio />
    {[[-80, -20, -20], [-30, -40, 10], [30, -36, -10], [80, -18, 20], [0, -60, 0]].map(([cx, cy, r], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={52} ry={30} transform={`rotate(${r},${cx},${cy})`} fill={i % 2 ? '#5fae3a' : '#7ed957'} {...P} strokeWidth={5} />
    ))}
    {[[-50, -50], [40, -62], [70, -30]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={18} fill="#e8453a" {...P} strokeWidth={4} />)}
    <circle cx={-6} cy={-28} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
  </g>
);
const Pescado: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plato x={0} y={0} vacio />
    <path d="M70,-20 L130,-60 L130,20 Z" fill="#f08a60" {...P} />
    <ellipse cx={0} cy={-20} rx={100} ry={48} fill="#f8a878" {...P} />
    <path d="M-30,-60 Q-20,-20 -30,20 M10,-64 Q20,-20 10,24" fill="none" stroke="#d8704a" strokeWidth={6} />
    <circle cx={-62} cy={-30} r={10} fill="#fff" {...P} strokeWidth={4} /><circle cx={-62} cy={-30} r={4} fill={INK} />
    <ellipse cx={60} cy={10} rx={26} ry={12} fill="#ffd23f" {...P} strokeWidth={4} />
  </g>
);
const Hamburguesa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={6} cy={4} rx={120} ry={20} fill="#000" opacity={0.25} />
    <path d="M-110,-10 Q-110,10 -90,10 L90,10 Q110,10 110,-10 L110,-30 L-110,-30 Z" fill="#e0a050" {...P} />
    <rect x={-118} y={-70} width={236} height={44} rx={22} fill="#6a3a1e" {...P} />
    <path d="M-110,-70 L-90,-56 L-70,-72 L-50,-56 L-30,-72 L-10,-56 L10,-72 L30,-56 L50,-72 L70,-56 L90,-72 L110,-56 L110,-80 L-110,-80 Z" fill="#7ed957" {...P} strokeWidth={4} />
    <path d="M-100,-82 L100,-82 L60,-50 L40,-82 Z" fill="#ffd23f" {...P} strokeWidth={4} />
    <path d="M-112,-82 Q-112,-180 0,-180 Q112,-180 112,-82 Z" fill="#e8a858" {...P} />
    {[[-50, -140], [0, -155], [45, -135], [-20, -115], [70, -110]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={8} ry={5} fill="#fff6dc" />)}
  </g>
);
const Papas: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-40, -20, 0, 20, 40, -30, 10, 30].map((dx, i) => <rect key={i} x={dx - 9} y={-200 + (i % 3) * 14 - (i > 4 ? 20 : 0)} width={18} height={130} rx={4} fill="#ffd23f" {...P} strokeWidth={4} transform={`rotate(${(i - 3) * 4},${dx},-120)`} />)}
    <path d="M-70,-110 L70,-110 L54,0 L-54,0 Z" fill="#e8453a" {...P} />
    <path d="M-70,-110 Q0,-70 70,-110" fill="none" stroke={INK} strokeWidth={5} />
  </g>
);

/** Binoculares */
const Binoculares: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-1, 1].map((k) => (
      <g key={k}>
        <rect x={k * 62 - 46} y={-50} width={92} height={110} rx={22} fill="#3a3a4a" {...P} />
        <circle cx={k * 62} cy={-50} r={44} fill="#2a2a3a" {...P} />
        <circle cx={k * 62} cy={-50} r={30} fill="#6ec8ff" {...P} strokeWidth={4} />
        <circle cx={k * 62 - 10} cy={-60} r={9} fill="#fff" opacity={0.8} />
      </g>
    ))}
    <rect x={-22} y={-20} width={44} height={50} rx={10} fill="#5a5a6a" {...P} strokeWidth={5} />
  </g>
);

/** Sirena de alarma */
const Sirena: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const on = Math.floor(f / 5) % 2 === 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g opacity={0.35}>{[0, 1].map((k) => <path key={k} d="M0,-60 L-260,-160 L-260,40 Z" fill="#ff5a3a" transform={`rotate(${f * 12 + k * 180},0,-60)`} />)}</g>
      <path d="M-60,0 L-60,-70 Q-60,-120 0,-120 Q60,-120 60,-70 L60,0 Z" fill={on ? '#ff3a2a' : '#b82a2a'} {...P} />
      <ellipse cx={-22} cy={-80} rx={14} ry={22} fill="#fff" opacity={0.6} />
      <rect x={-84} y={-6} width={168} height={36} rx={10} fill="#4a4a5a" {...P} />
    </g>
  );
};

/** Piernas con jeans y tenis para caminar (cadera ≈ y=410 en coordenadas del barbudo) */
const Piernas: React.FC<{ x: number; y: number; s?: number; paso: number }> = ({ x, y, s = 1, paso }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-1, 1].map((k) => {
      const a = Math.sin(paso + (k > 0 ? Math.PI : 0)) * 26;
      return (
        <g key={k} transform={`rotate(${a},${k * 75},400)`}>
          <rect x={k * 75 - 52} y={380} width={104} height={360} rx={40} fill="#3a5a9a" {...P} />
          <line x1={k * 75 + 20} y1={420} x2={k * 75 + 20} y2={700} stroke="#2a4478" strokeWidth={8} />
          <g transform={`translate(${k * 75 + 20},760)`}>
            <path d="M-70,-30 Q-70,-70 -20,-70 L30,-60 Q90,-50 96,-6 L96,10 L-70,10 Z" fill="#fff" {...P} />
            <path d="M-50,-40 L60,-34" stroke="#ed5446" strokeWidth={10} strokeLinecap="round" />
            <rect x={-74} y={4} width={174} height={18} rx={8} fill="#ed5446" {...P} strokeWidth={5} />
          </g>
        </g>
      );
    })}
  </g>
);

/** Parque de noche (árboles, pasto, camino, farol) */
const Parque: React.FC<{ suelo?: number }> = ({ suelo = 1560 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <circle cx={820} cy={620} r={80} fill="#fff6c8" opacity={0.9} {...P} />
      <circle cx={820} cy={620} r={130} fill="#fff6c8" opacity={0.08} />
      <path d={`M-400,${suelo - 260} Q100,${suelo - 420} 500,${suelo - 280} Q900,${suelo - 420} 1480,${suelo - 260} L1480,${suelo} L-400,${suelo} Z`} fill="#1f4a3a" {...P} />
      {[-200, 90, 420, 980, 1260].map((tx, i) => (
        <g key={i} transform={`translate(${tx},${suelo - 40}) rotate(${Math.sin(f / 30 + i) * 1.5})`}>
          <rect x={-22} y={-300} width={44} height={300} fill="#6b3f2a" {...P} />
          <circle cx={0} cy={-380} r={150} fill={i % 2 ? '#3f8a4a' : '#4aa058'} {...P} />
          <circle cx={-60} cy={-420} r={50} fill="#5fbf6a" opacity={0.6} />
        </g>
      ))}
      <rect x={-400} y={suelo} width={1880} height={800} fill="#2f7a3a" {...P} />
      <path d={`M-400,${suelo + 60} L1480,${suelo + 60} L1480,${suelo + 200} L-400,${suelo + 200} Z`} fill="#c8a878" {...P} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-300 + i * 110},${suelo + 10} l10,-26 l10,26`} fill="none" stroke="#5fbf6a" strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

/** Laboratorio/consultorio sencillo */
const Lab: React.FC<{ piso?: number }> = ({ piso = 1500 }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={piso + 300} fill="#2a5a5a" />
    <Tapiz y0={-300} y1={piso - 40} color="#3a7070" />
    <rect x={-400} y={piso - 60} width={1880} height={60} fill="#1f4646" {...P} />
    <Piso y={piso} color="#1f3a3a" />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // El vino y la cerveza no le hacen lo mismo a tu corazón.
  const f = useCurrentFrame();
  const golpe = ip(f, [0, 10], [1.55, 1.0]);
  const [sx, sy] = f < 14 ? shake(f, 14 * (1 - f / 14)) : [0, 0];
  const miraVino = f < 30, miraCerv = f >= 30;
  return (
    <Stage fondo="ciruela">
      <Cam cx={540 + sx} cy={1120 + sy} s={golpe * ip(f, [10, 105], [1, 1.08])}>
        <g transform={`translate(540,${960 + Math.sin(f / 8) * 8}) scale(1.05)`}>
          <Corazon bpm={f > 70 ? 120 : 75} ojos={miraCerv ? 'susto' : 'feliz'} boca={miraCerv ? 'o' : 'sonrisa'} />
        </g>
        <Copa x={225} y={1560} s={1.15 * pop(f, 2)} nivel={0.45} ojos="feliz" boca="sonrisa" rot={Math.sin(f / 7) * 3} />
        <Tarro x={830} y={1560} s={1.1 * pop(f, 6)} nivel={0.8} ojos={miraVino ? 'normal' : 'susto'} boca="o" mira={[-1, -0.5]} rot={Math.sin(f / 6 + 1) * 3} />
        <Cifra x={225} y={760} texto="-21 %" s={0.42 * pop(f, 8)} />
        <Cifra x={845} y={760} texto="+9 %" s={0.42 * pop(f, 26)} />
        {f > 30 && [0, 1].map((k) => <Gota key={k} x={[700, 380][k]} y={830 + ((f * 2 + k * 30) % 60)} s={1.3} />)}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero antes de brindar, espera al final.
  const f = useCurrentFrame();
  const sube = ip(f, [0, 22], [0, 1]);
  const entra = ip(f, [18, 34], [0, 1]);
  const alto = f > 30;
  const hx = 670, hy = 1080; // hombros del barbudo
  const mano: [number, number] = [230 + sube * 70, 180 - sube * 300];
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 30, 83], [700, 540, 570])} cy={ip(f, [0, 83], [1020, 1000])} s={ip(f, [0, 30, 83], [1.2, 0.95, 1.0])}>
        <Comedor hora={0.9}>
          <Tarro x={hx + mano[0] - 10} y={hy + mano[1] + 120} s={0.75} nivel={0.8} ojos={alto ? 'susto' : 'feliz'} boca={alto ? 'o' : 'sonrisa'} rot={alto ? shake(f, 4)[0] : -8} />
          <Barbudo x={hx} y={hy} cabeza={{ boca: alto ? 'o' : 'grande', cejas: alto ? 'arriba' : 'normal', mira: alto ? [-1, 0] : [0.6, -0.6] }}
            brazoI={{ e: [-240, 200], m: [-150, 280] }} brazoD={{ e: [250, 120 - sube * 60], m: mano, mano: 'puño' }} />
          <g transform={`translate(${-400 + entra * 600},0)`}>
            <Persona r={LUPE} x={0} y={1100} s={0.95} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, 0] }}
              brazoD={{ e: [250, -20], m: [250 + pop(f, 28) * 40, -270], mano: 'abierta' }} />
          </g>
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un estudio con más de trescientos cuarenta mil adultos del Reino Unido
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [30, 68], [0, 340000]) / 1000) * 1000;
  const txt = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const filas = 13, cols = 15;
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 116], [1250, 1150])} s={ip(f, [0, 116], [1.35, 0.9])}>
        {Array.from({ length: filas }).map((_, r) => {
          const y = 860 + r * 70;
          const sc = 0.6 + r * 0.06;
          return Array.from({ length: cols + (r % 2) }).map((_, c) => {
            const i = r * 31 + c;
            const x = -260 + c * 115 + (r % 2 ? -57 : 0) + rnd(i) * 20;
            return <g key={i} opacity={pop(f, (filas - r) * 2 + rnd(i + 3) * 8)}><Carita x={x} y={y} s={sc} i={i} /></g>;
          });
        })}
        <g transform={`translate(0,${(1 - pop(f, 86)) * 500})`}><Bandera x={720} y={880} s={1.1} /></g>
        <Cifra x={540} y={720} texto={txt} s={0.62 * pop(f, 28)} />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // comparó qué tomaba cada quien.
  const f = useCurrentFrame();
  const gente: Rasgos[] = [REPARTO.pareja, REPARTO.oficinista, REPARTO.abuelo];
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 66], [480, 600])} cy={1080} s={ip(f, [0, 66], [1.05, 1.12])}>
        <Lab />
        <Persona r={LUPE} x={250} y={1230} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.2] }}
          brazoI={{ e: [-180, 230], m: [-40, 200] }} brazoD={{ e: [200, 160], m: [140 + Math.sin(f / 3) * 10, 100], mano: 'puño' }} />
        {/* tabla con hojas (sin texto) */}
        <g transform="translate(250,1350) rotate(-8)">
          <rect x={-90} y={-120} width={180} height={230} rx={14} fill="#c8a060" {...P} />
          <rect x={-72} y={-96} width={144} height={190} rx={6} fill="#fff" {...P} strokeWidth={4} />
          {[0, 1, 2].map((k) => <g key={k}><rect x={-56} y={-70 + k * 56} width={26} height={26} rx={4} fill="none" stroke={INK} strokeWidth={4} />
            {f > 14 + k * 12 && <path d={`M-52,${-58 + k * 56} l8,10 l16,-20`} fill="none" stroke="#3fb8a8" strokeWidth={7} strokeLinecap="round" />}
            <line x1={-18} y1={-57 + k * 56} x2={50} y2={-57 + k * 56} stroke="#c8ccd8" strokeWidth={8} strokeLinecap="round" /></g>)}
          <rect x={-30} y={-134} width={60} height={28} rx={8} fill="#8a8a9a" {...P} strokeWidth={4} />
        </g>
        {gente.map((r, k) => {
          const x = 560 + k * 200, y = 1250 + (k % 2) * 40;
          const p = pop(f, 6 + k * 12);
          return (
            <g key={k} transform={`translate(${x},${y}) scale(${p})`}>
              <CabezaPersona r={r} boca="sonrisa" mira={[-0.6, 0]} />
              <g transform="translate(0,-330)">
                <circle r={95} fill="#fff" {...P} />
                <circle cx={-40} cy={110} r={16} fill="#fff" {...P} strokeWidth={4} />
                {k === 0 && <Copa x={0} y={70} s={0.42} nivel={0.4} cara={false} />}
                {k === 1 && <Tarro x={-10} y={65} s={0.45} cara={false} />}
                {k === 2 && <Botella x={0} y={70} s={0.36} tipo="destilado" />}
              </g>
            </g>
          );
        })}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Los que tomaban vino con moderación
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 71], [1150, 1100])} s={ip(f, [0, 71], [1.0, 1.18])}>
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 140 + (i % 5) * 200 + (i >= 5 ? 100 : 0), y = i >= 5 ? 1560 : 1420;
          return (
            <g key={i} opacity={pop(f, 4 + i * 2)}>
              <Carita x={x} y={y} s={1.3} i={i + 3} />
              <Copa x={x + 52} y={y + 85} s={0.24} nivel={0.3} cara={false} />
            </g>
          );
        })}
        <Copa x={540} y={1260} s={1.45 * pop(f, 0)} nivel={ip(f, [10, 40], [0.05, 0.3])} ojos="feliz" boca="sonrisa" rot={Math.sin(f / 9) * 2} />
        {/* chorrito que se detiene a tiempo */}
        {f > 8 && f < 40 && <rect x={533} y={640} width={14} height={140} rx={7} fill={VINO} opacity={lin(f, [30, 40], [1, 0])} />}
        {f > 40 && <Brillo x={700} y={850} s={1.2} />}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // tenían veintiuno por ciento menos riesgo de morir del corazón.
  const f = useCurrentFrame();
  const baja = ip(f, [14, 50], [0, 1]);
  const H = 560, base = 1520;
  const hv = H * (1 - 0.42 * baja); // diferencia exagerada ×2 para que se lea
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={ip(f, [0, 124], [1180, 1120])} s={ip(f, [0, 124], [0.98, 1.06])}>
        <line x1={60} y1={base - H} x2={1020} y2={base - H} stroke="#fff" strokeWidth={6} strokeDasharray="22 18" opacity={0.5} />
        <Barra x={260} base={base} h={H} c="#8a8aa0" />
        <Barra x={540} base={base} h={hv} c={VERDE} />
        <rect x={40} y={base} width={1000} height={20} rx={8} fill="#c8ccd8" {...P} />
        <Copa x={540} y={base - hv - 4} s={0.6} nivel={0.3} ojos="feliz" boca="grande" />
        <g transform={`translate(260,${base - H + 110}) scale(0.36)`}><Corazon bpm={80} ojos="normal" boca="plana" /></g>
        <g transform={`translate(865,${1150 + Math.sin(f / 7) * 10}) scale(${0.62 * pop(f, 70)})`}><Corazon bpm={60} ojos="feliz" boca="grande" /></g>
        {f > 90 && <Corazones x={865} y={1030} n={4} />}
        <Cifra x={540} y={830} texto="-21 %" s={0.8 * pop(f, 14)} />
        {baja > 0.2 && <path d={`M700,${base - H + 30} L700,${base - hv - 40}`} stroke={VERDE} strokeWidth={18} strokeLinecap="round" />}
        {baja > 0.2 && <path d={`M676,${base - hv - 66} L700,${base - hv - 30} L724,${base - hv - 66}`} fill="none" stroke={VERDE} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // En cambio, incluso poquita cerveza,
  const f = useCurrentFrame();
  const z = ip(f, [40, 70], [0, 1]);
  return (
    <Stage fondo="ambar">
      <Cam cx={ip(f, [40, 70], [540, 470])} cy={ip(f, [40, 70], [1150, 1250])} s={1 + z * 0.55}>
        <Tarro x={440} y={1480} s={1.5 * pop(f, 0)} nivel={0.16} ojos="normal" boca="sonrisa" mira={[0, 1]} rot={Math.sin(f / 6) * 2} />
        <g transform={`translate(${790 + (f > 45 ? shake(f, 5)[0] : 0)},${1010}) scale(0.55)`}><Corazon bpm={f > 45 ? 110 : 75} ojos={f > 45 ? 'susto' : 'normal'} boca={f > 45 ? 'o' : 'plana'} /></g>
        {f > 45 && [0, 1].map((k) => <Gota key={k} x={[760, 960][k]} y={880 + ((f * 2 + k * 25) % 50)} s={1.1} />)}
        {f > 50 && <circle cx={440} cy={1480 - 0.16 * 250 * 1.5} r={130} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 14" opacity={0.7} transform={`rotate(${f * 2},440,${1480 - 60})`} />}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // sidra o destilados se asoció con nueve por ciento más riesgo.
  const f = useCurrentFrame();
  const sube = ip(f, [42, 70], [0, 1]);
  const H = 480, base = 1520;
  const hr = H * (1 + 0.18 * sube); // diferencia exagerada ×2
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1150} s={ip(f, [0, 87], [1.0, 1.08])}>
        <rect x={40} y={base} width={1000} height={20} rx={8} fill="#c8ccd8" {...P} />
        <Tarro x={150} y={base} s={0.62 * pop(f, 0)} nivel={0.7} ojos={sube > 0.3 ? 'susto' : 'normal'} boca="o" />
        <Botella x={330} y={base} s={0.62 * pop(f, 4)} tipo="sidra" ojos={sube > 0.3 ? 'susto' : 'normal'} boca={sube > 0.3 ? 'o' : 'sonrisa'} />
        <Botella x={490} y={base} s={0.66 * pop(f, 14)} tipo="destilado" ojos={sube > 0.3 ? 'susto' : 'normal'} boca={sube > 0.3 ? 'o' : 'sonrisa'} />
        <line x1={600} y1={base - H} x2={1040} y2={base - H} stroke="#fff" strokeWidth={6} strokeDasharray="22 18" opacity={0.5} />
        <Barra x={700} base={base} h={H} c="#8a8aa0" w={140} />
        <Barra x={900} base={base} h={hr} c={ROJOB} w={140} />
        {sube > 0.2 && <path d={`M1010,${base - 40} L1010,${base - hr + 10}`} stroke={ROJOB} strokeWidth={16} strokeLinecap="round" />}
        {sube > 0.2 && <path d={`M988,${base - hr + 34} L1010,${base - hr} L1032,${base - hr + 34}`} fill="none" stroke={ROJOB} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />}
        <g transform={`translate(900,${base - hr - 110}) scale(0.34)`}><Corazon bpm={sube > 0.3 ? 130 : 80} ojos={sube > 0.3 ? 'susto' : 'normal'} boca={sube > 0.3 ? 'o' : 'plana'} /></g>
        <Cifra x={540} y={720} texto="+9 %" s={0.85 * pop(f, 42)} />
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // ¿Por qué? Quizá por los polifenoles del vino...
  const f = useCurrentFrame();
  const q = pop(f, 0) * (1 - ip(f, [24, 34], [0, 1]));
  const limpia = ip(f, [40, 90], [0, 1]);
  const placas: [number, number, number][] = [[260, 1290, 1], [620, 1290, 1], [440, 910, -1], [840, 910, -1]];
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 97], [520, 600])} cy={1100} s={ip(f, [0, 30, 97], [1.6, 1.35, 1.45])}>
        {/* vaso sanguíneo */}
        <rect x={-400} y={830} width={1880} height={540} fill="#e87080" {...P} />
        <rect x={-400} y={900} width={1880} height={400} fill="#8a1a2a" {...P} />
        {Array.from({ length: 9 }).map((_, i) => {
          const x = ((f * 6 + i * 230) % 2100) - 450;
          return <g key={i} transform={`translate(${x},${960 + (i % 3) * 120})`}><ellipse rx={48} ry={30} fill="#e8404a" {...P} strokeWidth={5} /><ellipse rx={22} ry={12} fill="#b82a34" /></g>;
        })}
        {placas.map(([x, y, k], i) => {
          const sc = Math.max(0, 1 - limpia * 1.1 + (i % 2) * 0.05);
          return <ellipse key={i} cx={x} cy={y - k * 12} rx={90 * sc} ry={42 * sc} fill="#f4d060" {...P} strokeWidth={5} />;
        })}
        {f > 26 && placas.map(([x, y, k], i) => (
          <g key={i} transform={`translate(0,${(1 - pop(f, 28 + i * 4)) * 600 * k})`}>
            <Polifenol x={x} y={y - k * 95} s={0.9} seed={i * 2} frota={limpia < 1 ? 1 : 0.2} />
          </g>
        ))}
        {limpia > 0.7 && placas.map(([x, y, k], i) => <Brillo key={i} x={x + 60} y={y - k * 30} o={lin(limpia, [0.7, 1], [0, 1])} />)}
        <g transform={`translate(540,1000) scale(${q})`}>{q > 0.01 && <Pregunta x={0} y={0} s={1.2} />}</g>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // o porque quien toma vino suele acompañarlo con comida más sana.
  const f = useCurrentFrame();
  const z = ip(f, [72, 100], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540 - z * 250} cy={1200 + z * 60} s={1 + z * 0.5}>
        <rect x={-400} y={-300} width={940} height={2400} fill="#24524a" />
        <rect x={540} y={-300} width={940} height={2400} fill="#6a2a22" />
        <Tapiz y0={-300} y1={1300} color="#ffffff" />
        <line x1={540} y1={-300} x2={540} y2={1340} stroke={INK} strokeWidth={10} />
        <Persona r={REPARTO.pareja} x={270} y={1160} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.4, 0.6] }} />
        <Barbudo x={810} y={1160} s={0.62} panza={0.6} cabeza={{ boca: 'mastica', cejas: 'normal', mira: [-0.4, 0.6] }} brazoI={{ e: [-230, 200], m: [-150, 330] }} brazoD={{ e: [230, 200], m: [150, 330] }} />
        <rect x={-400} y={1340} width={1880} height={500} fill="#8a5a3a" {...P} />
        <rect x={-400} y={1320} width={1880} height={30} fill="#a8724a" {...P} />
        <Copa x={90} y={1440} s={0.62 * pop(f, 0)} nivel={0.3} ojos="feliz" />
        <Ensalada x={250} y={1450} s={0.62 * pop(f, 6)} />
        <Pescado x={430} y={1560} s={0.6 * pop(f, 10)} />
        <Tarro x={630} y={1450} s={0.56 * pop(f, 14)} nivel={0.7} ojos="normal" boca="plana" />
        <Hamburguesa x={820} y={1450} s={0.7 * pop(f, 18)} />
        <Papas x={980} y={1560} s={0.7 * pop(f, 22)} />
        {z > 0.3 && [[170, 1300], [330, 1350], [470, 1440]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.9} o={lin(z, [0.3, 0.8], [0, 1])} />)}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Ojo: es un estudio de observación, no prueba que el vino proteja.
  const f = useCurrentFrame();
  const baja = ip(f, [78, 92], [0, 1]);
  const by = -200 + baja * 330; // binoculares: de los ojos al pecho
  return (
    <Stage colores={['#2e5a6a', '#0a141e']} bokeh={false}>
      <Cam cx={ip(f, [0, 70], [400, 560])} cy={1150} s={ip(f, [0, 70, 134], [1.25, 1.0, 1.05])}>
        <Parque suelo={1380} />
        {/* escena lejana: mesa con dos personas */}
        <g transform="translate(700,1140) scale(0.32)"><CabezaPersona r={REPARTO.pareja} boca="sonrisa" mira={[1, 0]} /></g>
        <g transform="translate(880,1140) scale(0.3)"><CabezaPersona r={REPARTO.oficinista} boca="sonrisa" mira={[-1, 0]} /></g>
        <rect x={640} y={1210} width={300} height={22} rx={8} fill="#c8a060" {...P} strokeWidth={4} />
        <rect x={660} y={1232} width={14} height={120} fill="#8a5a3a" {...P} strokeWidth={4} /><rect x={906} y={1232} width={14} height={120} fill="#8a5a3a" {...P} strokeWidth={4} />
        <Copa x={735} y={1212} s={0.2} nivel={0.3} cara={false} />
        <Tarro x={850} y={1212} s={0.22} cara={false} />
        <Pregunta x={790} y={880} s={0.9 * pop(f, 72)} />
        {/* Dra. Lupe escondida tras un arbusto */}
        <Persona r={LUPE} x={300} y={1300} s={0.95} cabeza={{ boca: baja > 0.5 ? 'plana' : 'sonrisa', cejas: baja > 0.5 ? 'preocupado' : 'normal', mira: [1, 0], parpadea: baja > 0.5 }}
          brazoI={{ e: [-190, 100], m: [-70, by + 40] }} brazoD={{ e: [190, 100], m: [70, by + 40] }} />
        <Binoculares x={300} y={1300 + by * 0.95} s={0.95} />
        {[[120, 1560, 150], [300, 1600, 170], [480, 1560, 140]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y + Math.sin(f / 9 + i) * 4} r={r} fill={i % 2 ? '#3f8a4a' : '#4aa058'} {...P} />
        ))}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Y beber mucho subió el riesgo con todo.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6, 3);
  const items: [number, number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6 - r; c++) items.push([150 + c * 160 + r * 80, 1620 - r * 150, r * 6 + c]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx * 0.5} cy={1150 + sy * 0.5} s={ip(f, [0, 85], [0.95, 1.1])}>
        {items.map(([x, y, i]) => {
          const p = pop(f, 4 + i * 2.2);
          return i % 2
            ? <Tarro key={i} x={x} y={y + (1 - p) * -400} s={0.46} nivel={0.8} ojos="susto" boca="o" rot={Math.sin(f / 3 + i) * 3} />
            : <Copa key={i} x={x} y={y + (1 - p) * -400} s={0.42} nivel={0.6} ojos="susto" boca="o" rot={Math.sin(f / 3 + i) * 3} />;
        })}
        <g transform={`translate(${540 + sx},${900 + sy}) scale(0.95)`}><Corazon bpm={170} ojos="susto" boca="grande" /></g>
        {[[330, 800], [760, 780], [380, 960], [720, 990]].map(([x, y], i) => <Gota key={i} x={x} y={y + ((f * 2.5 + i * 20) % 60)} s={1.4} />)}
        <Sirena x={540} y={690} s={1.1 * pop(f, 0)} />
      </Cam>
      <rect width={1080} height={1920} fill="#ff2a2a" opacity={Math.floor(f / 5) % 2 ? 0.12 : 0} />
    </Stage>
  );
};

const P13: React.FC = () => { // Así que si no tomas, no empieces por esto:
  const f = useCurrentFrame();
  const no = f > 42 && f < 75 ? Math.sin((f - 42) / 3) * 20 : 0;
  const empuja = pop(f, 45);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 95], [560, 540])} cy={ip(f, [0, 95], [1080, 1120])} s={ip(f, [0, 95], [1.0, 1.12])}>
        <Lab piso={1700} />
        <Persona r={LUPE} x={440} y={1450} s={1.45} cabezaDx={no} inclina={no * 0.2}
          cabeza={{ boca: 'plana', cejas: f > 40 ? 'enojo' : 'normal', mira: [0, 0] }}
          brazoI={{ e: [-200, 230], m: [-120, 380] }}
          brazoD={{ e: [220, 90], m: [280 + empuja * 30, -150 - empuja * 30], mano: 'abierta' }} />
        <rect x={-300} y={1640} width={1680} height={700} fill="#5a3424" {...P} />
        <rect x={-300} y={1620} width={1680} height={34} rx={10} fill="#8a5a3a" {...P} />
        <Copa x={ip(f, [45, 70], [800, 1300])} y={1630} s={0.6} nivel={0.4} ojos="susto" boca="o" rot={ip(f, [45, 70], [0, 25])} />
        <Tarro x={ip(f, [48, 72], [960, 1400])} y={1630} s={0.6} nivel={0.7} ojos="susto" boca="o" rot={ip(f, [48, 72], [0, 25])} />
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // tu corazón prefiere agua...
  const f = useCurrentFrame();
  const sale = ip(f, [10, 22], [0, 1]);
  const entra = ip(f, [16, 30], [0, 1]);
  const hx = 540, hy = 1360, s = 1.25;
  const mano: [number, number] = [260, 30];
  const ax = hx + mano[0] * s, ay = hy + mano[1] * s;
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={ip(f, [0, 56], [1180, 1150])} s={ip(f, [0, 56], [1.0, 1.08])}>
        <Tarro x={ax + sale * 500} y={ay + 160 + sale * 200} s={0.85} nivel={0.8} rot={sale * 40} ojos="susto" boca="o" />
        {entra > 0 && <VasoAgua x={ax - 10} y={ay + 140 + (1 - entra) * 500} s={0.95} />}
        <Barbudo x={hx} y={hy} s={s} cabeza={{ boca: entra > 0.5 ? 'grande' : 'culpable', cejas: entra > 0.5 ? 'arriba' : 'picaro', mira: [0, 0] }}
          brazoI={{ e: [-240, 200], m: [-200, 380] }} brazoD={{ e: [270, 220], m: mano, mano: 'puño' }} />
        <CorazonPlano x={hx - 90} y={hy + 160 + Math.sin(f / 4) * 5} s={0.9 * pop(f, 20)} cara />
        {f > 24 && <Corazones x={hx - 90} y={hy + 80} n={3} />}
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // y una buena caminata.
  const f = useCurrentFrame();
  const x = f < 45 ? ip(f, [0, 40], [120, 520]) : ip(f, [50, 88], [520, 1400], (t) => t * t);
  const s = 0.62, y = 940;
  const paso = f * 0.38;
  const rebote = Math.abs(Math.sin(paso)) * -14;
  const mira: [number, number] = f > 30 && f < 55 ? [0, 0] : [1, 0];
  return (
    <Stage colores={['#2e5a6a', '#0a141e']} bokeh={false}>
      <Cam cx={ip(f, [0, 97], [520, 600])} cy={1150} s={ip(f, [0, 97], [1.05, 1.0])}>
        <Parque suelo={1500} />
        <g transform={`translate(0,${rebote})`}>
          <Piernas x={x} y={y} s={s} paso={paso} />
          <Barbudo x={x} y={y} s={s} cabeza={{ boca: 'grande', cejas: f > 30 && f < 55 ? 'picaro' : 'normal', mira, ojoGuino: f > 36 && f < 50 }}
            brazoI={{ e: [-210, 210], m: [-170 + Math.sin(paso) * 70, 390] }} brazoD={{ e: [240, 160], m: [260, 30], mano: 'puño' }} />
          <VasoAgua x={x + 255 * s} y={y + 130 * s} s={0.55} />
        </g>
        <g transform={`translate(${x - 260 + Math.max(0, f - 60) * 6},${880 - Math.abs(Math.sin(f / 4)) * 50}) scale(0.38)`}><Corazon bpm={70} ojos="feliz" boca="grande" /></g>
        <Corazones x={x - 260} y={820} n={3} />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [105, P2, 'barrido'], [188, P3, 'iris'], [304, P4, 'barrido'], [370, P5, 'zoom'], [441, P6, 'empuje'], [565, P7, 'barrido'],
  [664, P8, 'destello'], [751, P9, 'zoom'], [848, P10, 'iris'], [970, P11, 'fundido'], [1104, P12, 'destello'], [1189, P13, 'barrido'],
  [1284, P14, 'zoom'], [1340, P15, 'iris'],
];
const CLAVES = ['corazón', 'brindar', 'mil', 'moderación', 'veintiuno', 'cerveza', 'nueve', 'polifenoles', 'sana', 'observación', 'mucho', 'empieces', 'agua', 'caminata'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
