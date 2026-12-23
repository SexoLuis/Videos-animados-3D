/**
 * Flota (23-dic-2026): PopoP (popó kawaii con salvavidas, corte con burbujas, grasa), TazaFrente, TazaCorte (agua de la taza en corte),
 * ColonTunel (interior del colon con pared por capas), BurbujaG, Frijol, Coliflor, PanFibra, Patito, Prensa, Tanque y Diploma.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsF: React.FC = () => (
  <defs>
    <radialGradient id="fl-po" cx="36%" cy="24%" r="85%"><stop offset="0" stopColor="#d89a5a" /><stop offset="0.5" stopColor="#a8683a" /><stop offset="1" stopColor="#6a3a1e" /></radialGradient>
    <radialGradient id="fl-bu" cx="34%" cy="28%" r="78%"><stop offset="0" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="0.45" stopColor="#d8f27a" stopOpacity={0.8} /><stop offset="1" stopColor="#8ab82a" stopOpacity={0.85} /></radialGradient>
    <linearGradient id="fl-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fe0ff" /><stop offset="1" stopColor="#2a86c8" /></linearGradient>
    <linearGradient id="fl-ce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b8c8dc" /></linearGradient>
    <radialGradient id="fl-lu" cx="50%" cy="50%" r="70%"><stop offset="0" stopColor="#d84a5a" /><stop offset="1" stopColor="#5a1430" /></radialGradient>
    <linearGradient id="fl-mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c83a56" /><stop offset="1" stopColor="#ff9aa0" /></linearGradient>
    <radialGradient id="fl-pa" cx="38%" cy="28%" r="80%"><stop offset="0" stopColor="#fff6a0" /><stop offset="0.5" stopColor="#ffd23f" /><stop offset="1" stopColor="#e89a1a" /></radialGradient>
    <linearGradient id="fl-ac" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a94a8" /><stop offset="0.35" stopColor="#f0f4fa" /><stop offset="1" stopColor="#6a7488" /></linearGradient>
    <filter id="fl-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16" /></filter>
  </defs>
);

/** Burbuja de gas con carita */
export const BurbujaG: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; cara?: boolean; seed?: number }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'grande', cara = true, seed = 0 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5 + seed) * 0.05;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + w)},${s * (1 - w)})`}>
      <circle r={70} fill="url(#fl-bu)" stroke={INK} strokeWidth={7} />
      <path d="M-46,-20 Q-38,-48 -10,-54" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><circle cx={40} cy={34} r={8} fill="#fff" opacity={0.7} />
      {cara && <g><Ojitos y={-4} sep={25} r={17} tipo={ojos} piel="#d8f27a" /><Boquita y={30} tipo={boca} w={18} /></g>}
    </g>
  );
};

const CUERPO = 'M-60,-104 Q-20,-120 -14,-176 Q46,-152 58,-104 Q104,-92 92,-40 Q146,-26 126,34 Q184,48 172,104 Q160,152 96,152 L-96,152 Q-160,152 -172,104 Q-184,48 -126,34 Q-146,-26 -92,-40 Q-104,-92 -60,-104 Z';
/** Popó caricatura. corte 0-1 muestra las burbujas de adentro · aplasta 0-1 · grasa = brillo aceitoso · anillo = salvavidas */
export const PopoP: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; anillo?: boolean; corte?: number; aplasta?: number; grasa?: number; cara?: boolean; lentes?: boolean; c?: string }> =
  ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', mira = [0, 0], anillo = false, corte = 0, aplasta = 0, grasa = 0, cara = true, lentes = false, c }) => {
    const f = useCurrentFrame();
    const id = 'pp' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const aro = (atras: boolean) => <g>{Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2, b = ((i + 1) / 12) * Math.PI * 2; if ((Math.sin((a + b) / 2) < 0) !== atras) return null; const p = (t: number, k: number) => `${Math.cos(t) * 206 * k},${72 + Math.sin(t) * 74 * k}`; return <path key={i} d={`M${p(a, 1)} A206,74 0 0 1 ${p(b, 1)}`} fill="none" stroke={i % 2 ? '#fff' : '#ff4a4a'} strokeWidth={58} />; })}</g>;
    const borde = (atras: boolean) => <path d={atras ? 'M-206,72 A206,74 0 0 1 206,72' : 'M-206,72 A206,74 0 0 0 206,72'} fill="none" stroke={INK} strokeWidth={74} strokeLinecap="round" />;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s}) translate(0,152) scale(${1 + aplasta * 0.55},${1 - aplasta * 0.68}) translate(0,-152)`}>
        {anillo && <g>{borde(true)}{aro(true)}</g>}
        <path d={CUERPO} fill={c ?? 'url(#fl-po)'} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <defs><clipPath id={id}><path d={CUERPO} /></clipPath></defs>
        <g clipPath={`url(#${id})`}>
          <path d="M-100,-40 Q0,4 96,-44 M-134,34 Q0,86 130,30" fill="none" stroke="#4a2410" strokeWidth={9} strokeLinecap="round" opacity={0.65} />
          <path d="M-92,-26 Q-30,4 30,2 M-124,52 Q-50,82 20,80" fill="none" stroke="#f0b878" strokeWidth={9} strokeLinecap="round" opacity={0.55} />
          {[[-120, 110], [110, 120], [70, -70], [-60, 128], [128, 80]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#4a2410" opacity={0.5} />)}
          {corte > 0 && <g opacity={corte}><path d={CUERPO} transform="translate(0,6) scale(0.88)" fill="#8a5028" />{[[-90, 100, 34], [0, 112, 42], [96, 98, 32], [-60, 20, 34], [46, 24, 38], [-10, -48, 32], [42, -78, 20], [10, -110, 16], [-130, 78, 16], [140, 70, 15]].map(([a, b, q], i) => { const v = 1 + Math.sin(f / 6 + i * 2) * 0.08; return <g key={i} transform={`translate(${a},${b}) scale(${v * (1 - aplasta * 0.75)})`}><circle r={q} fill="url(#fl-bu)" stroke={INK} strokeWidth={5} />{q > 30 && <g><circle cx={-10} cy={-2} r={5} fill={INK} /><circle cx={10} cy={-2} r={5} fill={INK} /><path d="M-8,10 q8,9 16,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>}</g>; })}</g>}
          {grasa > 0 && <g opacity={grasa}>{[[-70, -60, 40, 16], [-110, 8, 44, 15], [-130, 84, 40, 17], [70, 60, 50, 14], [40, -120, 24, 10]].map(([a, b, w, h], i) => <ellipse key={i} cx={a} cy={b} rx={w} ry={h} fill="#fff6a8" transform={`rotate(-24,${a},${b})`} opacity={0.65 + 0.25 * Math.sin(f / 5 + i)} />)}</g>}
        </g>
        <path d="M-60,-84 Q-34,-98 -20,-112" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.75} />
        {anillo && <g>{borde(false)}{aro(false)}<path d="M-150,122 Q0,166 120,132" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /></g>}
        {cara && corte < 0.5 && <g transform={`translate(0,${anillo ? -40 : -4})`}><ellipse cx={-92} cy={34} rx={22} ry={13} fill="#ff8a7a" opacity={0.75} /><ellipse cx={92} cy={34} rx={22} ry={13} fill="#ff8a7a" opacity={0.75} /><Ojitos y={0} sep={44} r={30} tipo={ojos} mira={mira} piel="#b8733f" /><Boquita y={50} tipo={boca} w={30} />
          {lentes && <g><path d="M-88,-28 L88,-28 L80,20 Q46,36 12,14 L0,-4 L-12,14 Q-46,36 -80,20 Z" fill="#1a1a2a" {...P} /><path d="M-70,-16 L-44,-16 M26,-16 L50,-16" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>}</g>}
      </g>
    );
  };

/** Azulejos de baño a pantalla completa */
export const Azulejo: React.FC<{ c1?: string; c2?: string }> = ({ c1 = '#4a8a9a', c2 = '#5a9cac' }) => (
  <g><rect x={-400} y={-300} width={1880} height={2600} fill="#2a5a6a" />{Array.from({ length: 21 }).map((_, r) => Array.from({ length: 15 }).map((_, c) => <rect key={r + '-' + c} x={-396 + c * 126} y={-296 + r * 126} width={118} height={118} rx={10} fill={(r + c) % 2 ? c1 : c2} />))}</g>
);

/** Excusado de frente; (x,y) = centro de la abertura. children se dibujan dentro del agua */
export const TazaFrente: React.FC<{ x: number; y: number; s?: number; tanque?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, tanque = true, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={400} rx={270} ry={36} fill="#000" opacity={0.3} />
      {tanque && <g><rect x={-210} y={-420} width={420} height={330} rx={34} fill="url(#fl-ce)" {...P} strokeWidth={9} /><rect x={-230} y={-450} width={460} height={60} rx={24} fill="#fff" {...P} strokeWidth={9} /><rect x={-170} y={-350} width={80} height={24} rx={12} fill="#c8ccd8" {...P} strokeWidth={5} /></g>}
      <path d="M-256,10 Q-240,220 -130,270 L-150,390 L150,390 L130,270 Q240,220 256,10 Z" fill="url(#fl-ce)" {...P} strokeWidth={9} />
      <path d="M-206,90 Q-180,200 -100,240" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" />
      <ellipse rx={270} ry={112} fill="#fff" {...P} strokeWidth={9} /><ellipse cy={6} rx={214} ry={80} fill="#9ab0c8" {...P} strokeWidth={7} />
      <ellipse cy={22} rx={186} ry={58} fill="url(#fl-ag)" /><ellipse cy={22} rx={120 + (f % 30) * 2} ry={34 + (f % 30) * 0.7} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - (f % 30) / 30} />
      {children}
    </g>
  );
};

/** Taza vista en corte, a pantalla completa. nivel = y del agua. children van entre el agua de atrás y la de adelante */
export const TazaCorte: React.FC<{ nivel?: number; children?: React.ReactNode; frente?: React.ReactNode }> = ({ nivel = 1130, children, frente }) => {
  const f = useCurrentFrame();
  const id = 'tz' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const cav = 'M60,560 Q70,1360 330,1560 Q540,1690 750,1560 Q1010,1360 1020,560 Z';
  const ola = (d: number, a: number) => `M-60,${nivel + d} ${Array.from({ length: 9 }).map((_, i) => `Q${15 + i * 150},${nivel + d + (i % 2 ? a : -a) * Math.sin(f / 7 + d)} ${90 + i * 150},${nivel + d}`).join(' ')} L1300,2000 L-60,2000 Z`;
  return (
    <g>
      <Azulejo />
      <path d="M-300,480 L1380,480 L1380,2300 L-300,2300 Z" fill="url(#fl-ce)" {...P} strokeWidth={12} />
      <path d={cav} fill="#dfe9f4" {...P} strokeWidth={12} />
      <defs><clipPath id={id}><path d={cav} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <path d="M100,560 Q120,1200 300,1460" fill="none" stroke="#fff" strokeWidth={50} opacity={0.9} />
        <path d={ola(-14, 26)} fill="#5ab8e8" />
      </g>
      {children}
      <g clipPath={`url(#${id})`}>
        <path d={ola(16, 30)} fill="url(#fl-ag)" opacity={0.62} /><path d={ola(16, 30)} fill="none" stroke="#fff" strokeWidth={8} opacity={0.8} />
        {Array.from({ length: 12 }).map((_, i) => { const p = ((f * 1.1 + i * 23) % 100) / 100; return <circle key={i} cx={260 + rnd(i) * 560} cy={1560 - p * (1530 - nivel)} r={6 + rnd(i + 4) * 9} fill="#fff" opacity={0.5} />; })}
      </g>
      {frente}
    </g>
  );
};

/** Interior del colon: pared arriba y abajo con criptas, submucosa y músculo. aprieta 0-1 */
export const ColonTunel: React.FC<{ a?: number; b?: number; aprieta?: number; children?: React.ReactNode }> = ({ a = 640, b = 1470, aprieta = 0, children }) => {
  const f = useCurrentFrame();
  const h = 26 + aprieta * 40;
  const borde = (y: number, sg: number) => `M-300,${y} ` + Array.from({ length: 6 }).map((_, i) => `Q${-150 + i * 300},${y + sg * (h * 3 + Math.sin(f / 14 + i) * 12)} ${i * 300},${y}`).join(' ');
  const pared = (sg: 1 | -1) => {
    const y = sg > 0 ? b : a;
    return (
      <g key={sg}>
        <path d={`${borde(y, -sg)} L1500,${y + sg * 900} L-300,${y + sg * 900} Z`} fill="#ff9aa0" {...P} strokeWidth={10} />
        {Array.from({ length: 14 }).map((_, i) => <g key={i} transform={`translate(${-60 + i * 92},${y + sg * 26}) scale(1,${sg})`}><path d="M-16,-26 Q-22,70 0,84 Q22,70 16,-26 Z" fill="#c8405e" stroke={INK} strokeWidth={5} /><ellipse cy={54} rx={8} ry={12} fill="#ffd0d4" /></g>)}
        <rect x={-300} y={sg > 0 ? y + 140 : y - 200} width={1800} height={60} fill="#ffcf9a" stroke={INK} strokeWidth={5} />
        {[0, 1].map((k) => <path key={k} d={`M-300,${y + sg * (158 + k * 24)} Q200,${y + sg * (180 + k * 10)} 540,${y + sg * (158 + k * 24)} T1400,${y + sg * (166 + k * 20)}`} fill="none" stroke={k ? '#4a6ae0' : '#e8303a'} strokeWidth={13} />)}
        <rect x={-300} y={sg > 0 ? y + 200 : y - 900} width={1800} height={700} fill="#b8304e" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 5 }).map((_, k) => <path key={k} d={`M-300,${y + sg * (224 + k * 30)} L1500,${y + sg * (224 + k * 30)}`} stroke="#e86a80" strokeWidth={10} strokeDasharray="120 24" strokeDashoffset={k * 50 - f * aprieta * 3} />)}
      </g>
    );
  };
  return <g><rect x={-400} y={-300} width={1880} height={2600} fill="url(#fl-lu)" />{Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={540} cy={(a + b) / 2} rx={700 - i * 95} ry={(b - a) / 2 - i * 52} fill="none" stroke="#ff8a98" strokeWidth={9} opacity={0.16} />)}{pared(-1)}{pared(1)}{children}</g>;
};

export const Frijol: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, c = '#8a2a3a', ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-92,-20 Q-88,-74 -30,-68 Q0,-56 30,-68 Q88,-74 92,-20 Q92,62 0,64 Q-92,62 -92,-20 Z" fill={c} {...P} strokeWidth={8} /><path d="M-66,-30 Q-58,-52 -34,-50" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7} /><Ojitos y={-8} sep={28} r={18} tipo={ojos} piel={c} /><Boquita y={28} tipo="grande" w={18} /></g>
);
export const Coliflor: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, ojos = 'feliz' }) => {
  const b: [number, number, number][] = [[-120, -40, 66], [-70, -110, 68], [0, -140, 74], [74, -108, 68], [122, -38, 64], [0, -50, 92], [-60, -30, 70], [62, -30, 70]];
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d="M-60,30 L-40,180 Q0,200 40,180 L60,30 Z" fill="#e4f0b8" {...P} strokeWidth={8} />
      {b.map(([cx, cy, q], i) => <circle key={i} cx={cx} cy={cy} r={q} fill="#fff8e4" stroke={INK} strokeWidth={16} />)}
      {b.map(([cx, cy, q], i) => <g key={'i' + i}><circle cx={cx} cy={cy} r={q} fill="#fff4d8" />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={cx + Math.cos(k * 1.3 + i) * q * 0.55} cy={cy + Math.sin(k * 1.3 + i) * q * 0.55} r={q * 0.2} fill={k % 2 ? '#fff' : '#ead9a8'} />)}</g>)}
      {[-1, 1].map((g) => <path key={g} d={`M${g * 30},110 Q${g * 190},130 ${g * 200},-40 Q${g * 130},-10 ${g * 90},40 Q${g * 60},60 ${g * 30},110 Z`} fill="#6ab84a" {...P} strokeWidth={8} />)}
      <Ojitos y={-36} sep={44} r={30} tipo={ojos} piel="#fff4d8" /><Boquita y={24} tipo="grande" w={30} />
    </g>
  );
};
export const PanFibra: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-170,150 L-170,-40 Q-220,-150 -100,-160 L100,-160 Q220,-150 170,-40 L170,150 Q0,176 -170,150 Z" fill="#a8683a" {...P} strokeWidth={10} /><path d="M-144,126 L-144,-46 Q-186,-128 -94,-134 L94,-134 Q186,-128 144,-46 L144,126 Q0,148 -144,126 Z" fill="#e8b878" />
    {Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={-130 + rnd(i) * 260} cy={-116 + rnd(i + 7) * 230} rx={11} ry={6} fill={i % 2 ? '#8a5028' : '#fff0c8'} transform={`rotate(${rnd(i) * 180},${-130 + rnd(i) * 260},${-116 + rnd(i + 7) * 230})`} />)}
    <Ojitos y={-20} sep={48} r={32} tipo="feliz" piel="#e8b878" /><Boquita y={44} tipo="grande" w={34} />
  </g>
);

export const Patito: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60,-20 Q-120,30 -190,-40 Q-230,120 -80,150 L70,150 Q190,130 160,10 Q140,-50 60,-40 Z" fill="url(#fl-pa)" {...P} strokeWidth={10} />
    <circle cx={60} cy={-110} r={104} fill="url(#fl-pa)" {...P} strokeWidth={10} /><path d="M40,-210 q-10,-40 24,-44 M58,-212 q10,-34 36,-26" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d="M-90,50 Q-20,120 60,50 Q20,20 -20,40 Q-60,20 -90,50 Z" fill="#ffc02a" {...P} strokeWidth={8} />
    <Ojitos x={64} y={-128} sep={36} r={24} tipo={ojos} piel="#ffd23f" /><path d="M20,-90 Q66,-116 112,-90 Q124,-64 66,-52 Q8,-64 20,-90 Z" fill="#ff8a2a" {...P} strokeWidth={8} /><path d="M26,-84 Q66,-70 106,-84" fill="none" stroke={INK} strokeWidth={6} />
    <path d="M-8,-160 Q8,-188 34,-192" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
  </g>
);

/** Prensa hidráulica. baja = px que baja la placa. children = lo que se aplasta (y≈1330) */
export const Prensa: React.FC<{ baja?: number; children?: React.ReactNode }> = ({ baja = 0, children }) => (
  <g>
    <rect x={150} y={560} width={70} height={980} fill="url(#fl-ac)" {...P} strokeWidth={9} /><rect x={860} y={560} width={70} height={980} fill="url(#fl-ac)" {...P} strokeWidth={9} />
    <rect x={110} y={500} width={860} height={110} rx={24} fill="#ffb02a" {...P} strokeWidth={10} />{[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${160 + k * 120},606 l50,-102 l46,0 l-50,102 Z`} fill="#2a2430" />)}
    <rect x={470} y={606} width={140} height={90 + baja} fill="url(#fl-ac)" {...P} strokeWidth={9} />
    <rect x={90} y={1500} width={900} height={110} rx={20} fill="#5a6478" {...P} strokeWidth={10} />
    {children}
    <g transform={`translate(0,${baja})`}><rect x={270} y={690} width={540} height={90} rx={16} fill="url(#fl-ac)" {...P} strokeWidth={10} /><path d="M300,712 L700,712" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} /></g>
  </g>
);

/** Tanque de vidrio con agua; children van dentro */
export const Tanque: React.FC<{ y0?: number; children?: React.ReactNode }> = ({ y0 = 760, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={120} y={600} width={840} height={950} rx={30} fill="#d8f4ff" opacity={0.35} />
      <path d={`M126,${y0} Q330,${y0 - 22 * Math.sin(f / 6)} 540,${y0} T954,${y0} L954,1520 Q954,1544 930,1544 L150,1544 Q126,1544 126,1520 Z`} fill="url(#fl-ag)" opacity={0.85} />
      {children}
      <rect x={120} y={600} width={840} height={950} rx={30} fill="none" stroke={INK} strokeWidth={14} /><rect x={134} y={614} width={812} height={922} rx={20} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} />
      <path d="M180,680 L180,1380" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.55} /><path d="M224,680 L224,980" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

export const Diploma: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-160} y={-115} width={320} height={230} rx={10} fill="#8a5a2a" {...P} strokeWidth={8} /><rect x={-138} y={-93} width={276} height={186} fill="#fff6dc" stroke={INK} strokeWidth={5} />{[0, 1].map((k) => <path key={k} d={`M${-90 + k * 20},${50 + k * 20} L${90 - k * 20},${50 + k * 20}`} stroke="#c8a870" strokeWidth={8} strokeLinecap="round" />)}<g transform="translate(0,-26) scale(0.42)">{children}</g><circle cx={104} cy={66} r={24} fill="#e8303a" {...P} strokeWidth={5} /></g>
);
