/**
 * Espuma (25-dic-2026, «orina-espuma»): Espumita (montón de burbujas), Chorro, Tarro (cerveza), Proteina (con corona VIP), Particula (agua o desecho),
 * RinonReal (riñón en corte), Filtro (barrera del glomérulo: sangre arriba, orina abajo, `dano` abre un hoyo), Tazon (claras batidas),
 * Frasco (muestra de orina), Limpiador, Coladera y Cafetera. Poner <DefsE /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { BocaP } from './Piezas';
import { GloboRojo } from './Anatomia';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsE: React.FC = () => (
  <defs>
    <radialGradient id="es-bu" cx="34%" cy="28%" r="78%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#fff8d8" /><stop offset="1" stopColor="#f0d88a" /></radialGradient>
    <linearGradient id="es-or" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6a0" /><stop offset="0.5" stopColor="#ffdc3a" /><stop offset="1" stopColor="#e8a81a" /></linearGradient>
    <linearGradient id="es-ce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd86a" /><stop offset="0.5" stopColor="#f5a81e" /><stop offset="1" stopColor="#c0700e" /></linearGradient>
    <radialGradient id="es-pr" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#f0c8ff" /><stop offset="0.55" stopColor="#b86af0" /><stop offset="1" stopColor="#6a24a8" /></radialGradient>
    <radialGradient id="es-ri" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#f0808a" /><stop offset="0.6" stopColor="#c83a4c" /><stop offset="1" stopColor="#7a1428" /></radialGradient>
    <linearGradient id="es-pi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a1a34" /><stop offset="1" stopColor="#e86a78" /></linearGradient>
    <linearGradient id="es-sa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a1230" /><stop offset="1" stopColor="#e04a5a" /></linearGradient>
    <linearGradient id="es-po" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd8c8" /><stop offset="0.5" stopColor="#f59a8a" /><stop offset="1" stopColor="#b84a58" /></linearGradient>
    <linearGradient id="es-ac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c8d0de" /><stop offset="1" stopColor="#7a8498" /></linearGradient>
    <filter id="es-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

/** Una burbuja con carita opcional */
export const Bu: React.FC<{ x: number; y: number; r?: number; ojos?: Ojos; boca?: BocaP; cara?: boolean; c?: string }> = ({ x, y, r = 60, ojos = 'feliz', boca = 'sonrisa', cara = false, c = 'url(#es-bu)' }) => (
  <g transform={`translate(${x},${y}) scale(${r / 60})`}><circle r={60} fill={c} fillOpacity={0.94} {...P} strokeWidth={6} /><path d="M-40,-14 Q-34,-40 -8,-46" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><circle cx={34} cy={30} r={6} fill="#fff" />{cara && <g><Ojitos y={-2} sep={21} r={15} tipo={ojos} piel="#fff8d8" /><Boquita y={26} tipo={boca} w={15} /></g>}</g>
);
/** Capa de espuma: loma de burbujas de x0 a x1 apoyada en y; alto = altura al centro */
export const Espumita: React.FC<{ x0: number; x1: number; y: number; alto: number; r?: number; caras?: boolean; ojos?: Ojos; boca?: BocaP; c?: string; seed?: number }> = ({ x0, x1, y, alto, r = 44, caras = false, ojos = 'feliz', boca = 'sonrisa', c, seed = 0 }) => {
  const f = useCurrentFrame(), n = Math.max(3, Math.round((x1 - x0) / (r * 1.25))), filas = Math.max(1, Math.ceil(alto / (r * 1.05)));
  return <g>{Array.from({ length: filas }).map((_, j0) => { const j = filas - 1 - j0; return Array.from({ length: n }).map((__, i) => {
    const u = (i + (j % 2 ? 0.5 : 0)) / (n - 1), h = Math.sin(Math.min(1, u) * Math.PI) ** 0.5 * alto, yy = j * r * 1.05; if (yy > h + 1 || u > 1) return null;
    const k = 0.72 + rnd(i * 7 + j * 13 + seed) * 0.5 + Math.sin(f / 7 + i + j * 2) * 0.05;
    return <Bu key={j + '-' + i} x={x0 + u * (x1 - x0)} y={y - yy + Math.sin(f / 9 + i * 1.7) * 4} r={r * k} cara={caras && (i + j * 2 + seed) % 3 === 0} ojos={ojos} boca={boca} c={c} />; }); })}</g>;
};
/** Chorro amarillo de (x0,y0) a (x1,y1) en arco */
export const Chorro: React.FC<{ x0: number; y0: number; x1: number; y1: number; w?: number; c?: string }> = ({ x0, y0, x1, y1, w = 46, c = '#ffdc3a' }) => {
  const f = useCurrentFrame(), d = `M${x0},${y0} Q${x1 + (x0 - x1) * 0.12},${y0 + (y1 - y0) * 0.22} ${x1},${y1}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={w + 14} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.24} strokeDasharray="70 46" strokeDashoffset={-f * 26} opacity={0.85} transform={`translate(${-w * 0.18},0)`} /></g>;
};
/** Tarro de cerveza; (x,y) centro. espuma 0-1.6 desborda */
export const Tarro: React.FC<{ x: number; y: number; s?: number; r?: number; nivel?: number; espuma?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, r = 0, nivel = 1, espuma = 1, ojos = 'feliz', boca = 'grande' }) => {
  const f = useCurrentFrame(), t = 200 - 380 * nivel;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={236} rx={220} ry={30} fill="#000" opacity={0.3} /><path d="M170,-90 Q330,-100 320,40 Q310,170 170,150" fill="none" stroke={INK} strokeWidth={64} /><path d="M170,-90 Q330,-100 320,40 Q310,170 170,150" fill="none" stroke="#dff2ff" strokeWidth={42} />
    <path d="M-180,-230 L180,-230 L164,220 L-164,220 Z" fill="#dff2ff" fillOpacity={0.55} {...P} strokeWidth={10} /><path d={`M-172,${t} L172,${t} L156,206 L-156,206 Z`} fill="url(#es-ce)" />
    {Array.from({ length: 9 }).map((_, i) => { const p = ((f * 2 + i * 23) % 100) / 100; return <circle key={i} cx={-130 + i * 32} cy={196 - p * (196 - t)} r={7} fill="#fff" opacity={0.7} />; })}
    {[-80, 0, 80].map((q) => <path key={q} d={`M${q},${t + 40} L${q * 0.92},190`} stroke="#fff" strokeWidth={9} opacity={0.28} />)}<path d="M-148,-190 L-138,160" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} />
    {espuma > 0 && <Espumita x0={-176} x1={176} y={t} alto={60 + 110 * espuma} r={46} />}{espuma > 1 && [-190, 186].map((q, i) => <g key={q}>{[0, 1, 2].map((k) => <Bu key={k} x={q} y={-190 + k * 70 * (espuma - 0.6) + (f % 20)} r={38 - k * 7} />)}</g>)}
    <Ojitos y={30} sep={54} r={36} tipo={ojos} piel="#f5a81e" /><Boquita y={100} tipo={boca} w={38} /></g>;
};
/** Proteína: ovillo de bolitas moradas con carita; corona = invitada VIP */
export const Proteina: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; corona?: boolean; mira?: [number, number]; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', corona = true, mira = [0, 0], seed = 0 }) => {
  const f = useCurrentFrame(), b: [number, number, number][] = [[-70, -20, 44], [-46, 46, 46], [16, 66, 46], [70, 26, 46], [62, -40, 44], [0, -62, 46]];
  return <g transform={`translate(${x},${y}) rotate(${r + Math.sin(f / 8 + seed) * 5}) scale(${s})`}>
    {b.map(([a, c, q], i) => <circle key={'o' + i} cx={a} cy={c + Math.sin(f / 6 + i + seed) * 3} r={q + 7} fill={INK} />)}{b.map(([a, c, q], i) => <circle key={i} cx={a} cy={c + Math.sin(f / 6 + i + seed) * 3} r={q} fill="url(#es-pr)" />)}<circle r={64} fill="#b86af0" /><path d="M-86,-22 Q-20,-70 30,-34 T92,20" fill="none" stroke="#f0c8ff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
    <Ojitos y={2} sep={32} r={24} tipo={ojos} mira={mira} piel="#b86af0" /><Boquita y={42} tipo={boca} w={24} />
    {corona && <g transform="translate(0,-92)"><path d="M-54,10 L-62,-52 L-28,-22 L0,-66 L28,-22 L62,-52 L54,10 Z" fill="#ffd23f" {...P} strokeWidth={7} /><circle cy={-10} r={9} fill="#ff4a6a" stroke={INK} strokeWidth={4} /></g>}</g>;
};
/** Agua (azul) o desecho (verde): lo chiquito que sí pasa */
export const Particula: React.FC<{ x: number; y: number; s?: number; agua?: boolean }> = ({ x, y, s = 1, agua = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{agua ? <path d="M0,-34 C12,-12 24,2 24,14 A24,24 0 0 1 -24,14 C-24,2 -12,-12 0,-34 Z" fill="#6ec8ff" {...P} strokeWidth={5} /> : <path d="M-24,-10 L-8,-26 L18,-20 L26,4 L10,24 L-18,20 Z" fill="#a8d84a" {...P} strokeWidth={5} />}<circle cx={-8} cy={6} r={4} fill={INK} /><circle cx={8} cy={6} r={4} fill={INK} /></g>
);
/** Riñón en corte (≈ 580×700): corteza, pirámides de la médula, pelvis, arteria, vena y uréter */
export const RinonReal: React.FC<{ x: number; y: number; s?: number; volteado?: boolean; ojos?: Ojos; boca?: BocaP; flujo?: number; entero?: boolean }> = ({ x, y, s = 1, volteado = false, ojos = 'feliz', boca = 'sonrisa', flujo = 1, entero = false }) => {
  const f = useCurrentFrame(), d = 'M60,-340 C-180,-360 -300,-180 -290,20 C-280,240 -140,360 60,340 C190,326 200,200 120,110 C70,50 70,-50 120,-110 C200,-200 190,-326 60,-340 Z';
  const tubo = (p: string, c: string, w: number, k: number) => <g fill="none" strokeLinecap="round"><path d={p} stroke={INK} strokeWidth={w + 16} /><path d={p} stroke={c} strokeWidth={w} /><path d={p} stroke="#fff" strokeWidth={w * 0.22} strokeDasharray="22 40" strokeDashoffset={-f * 4 * k} opacity={0.7 * flujo} /></g>;
  return <g transform={`translate(${x},${y}) scale(${volteado ? -s : s},${s})`}><ellipse cx={-40} cy={380} rx={260} ry={36} fill="#000" opacity={0.3} filter="url(#es-bl)" />
    {tubo('M420,-90 L80,-50', '#e8303a', 50, -1)}{tubo('M420,0 L80,0', '#4a6ae0', 54, 1)}{tubo('M80,60 Q220,110 220,480', '#ffd86a', 46, 1)}
    <path d={d} fill="url(#es-ri)" {...P} strokeWidth={11} />
    {!entero && <g><path d={d} transform="translate(-4,0) scale(0.9)" fill="#f2a08a" stroke="#8a1a34" strokeWidth={6} />{[-100, -62, -26, 8, 42, 80].map((a, i) => <g key={i} transform={`translate(66,0) rotate(${a + 10})`}><path d="M-92,0 L-262,-62 Q-292,0 -262,62 Z" fill="url(#es-pi)" stroke={INK} strokeWidth={6} />{[-34, -12, 12, 34].map((q) => <path key={q} d={`M-110,${q * 0.12} L-254,${q}`} stroke="#ffc0b8" strokeWidth={5} opacity={0.6} />)}</g>)}
      <path d="M120,-70 Q20,-170 -20,-110 Q-60,-40 -56,0 Q-60,60 -16,120 Q30,170 120,80 Q80,0 120,-70 Z" fill="#ffd86a" {...P} strokeWidth={7} /><path d="M-26,-70 Q-36,0 -20,70" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.7} /></g>}
    <path d="M-236,-110 Q-190,-270 -50,-312" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
    <g transform={`translate(${entero ? -100 : 20},0) scale(${volteado ? -1 : 1},1)`}><Ojitos y={-20} sep={entero ? 70 : 34} r={entero ? 48 : 26} tipo={ojos} piel={entero ? '#c83a4c' : '#ffd86a'} /><Boquita y={entero ? 70 : 30} tipo={boca} w={entero ? 48 : 24} /></g></g>;
};
/** Barrera del filtro (glomérulo) a pantalla completa. Pared en y≈1080-1200; dano 0-1 abre un hoyo en medio; pasan 0-1 = agua y desechos cayendo; prot = proteínas arriba; caen = proteínas por el hoyo */
export const Filtro: React.FC<{ dano?: number; pasan?: number; prot?: number; caen?: number; ojosP?: Ojos; children?: React.ReactNode }> = ({ dano = 0, pasan = 1, prot = 0, caen = 0, ojosP = 'feliz', children }) => {
  const f = useCurrentFrame(), Y = 1080, dx = (i: number) => (i < 4 ? -1 : 1) * dano * 120;
  return <g><rect x={-400} y={-300} width={1880} height={Y + 360} fill="url(#es-sa)" /><rect x={-400} y={Y + 60} width={1880} height={1400} fill="url(#es-or)" />
    {Array.from({ length: 26 }).map((_, i) => <circle key={'d' + i} cx={((rnd(i) * 1400 + f * 3) % 1400) - 150} cy={380 + rnd(i + 9) * 620} r={12 + rnd(i + 3) * 34} fill="#ff9aa0" opacity={0.16} />)}{Array.from({ length: 16 }).map((_, i) => <circle key={'e' + i} cx={rnd(i + 20) * 1080} cy={Y + 180 + ((rnd(i + 30) * 700 + f * 2) % 700)} r={10 + rnd(i) * 30} fill="#fff8c8" opacity={0.35} />)}
    <path d={`M-400,${Y - 46} Q200,${Y - 66} 540,${Y - 46} T1480,${Y - 46} L1480,${Y - 12} L-400,${Y - 12} Z`} fill="#ffc8d0" opacity={0.55 * (1 - dano)} /><path d={`M-400,${Y - 30} L1480,${Y - 30}`} stroke="#fff" strokeWidth={7} strokeDasharray="60 40" opacity={0.7 * (1 - dano)} />
    {Array.from({ length: 6 }).map((_, i) => <GloboRojo key={i} x={((i * 260 + f * 5) % 1560) - 200} y={540 + (i % 3) * 130 + Math.sin(f / 9 + i) * 12} s={1.9} r={i * 40 + f} cara={i % 2 === 0} />)}
    {pasan > 0 && Array.from({ length: 21 }).map((_, i) => { const p = ((f * 1.5 + i * 31) % 130) / 130, g = i % 7, gx = -4 + g * 155 + 77 + dx(g) * (g === 3 ? 0 : 1); return <Particula key={i} x={gx + (p < 0.42 ? (0.42 - p) * 260 * (rnd(i) - 0.5) : (p - 0.55 > 0 ? (p - 0.55) * 160 * (rnd(i + 4) - 0.5) : 0))} y={700 + p * 1000} s={1.15} agua={i % 3 !== 0} />; })}
    {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${-4 + i * 155 + dx(i)},${Y + 60}) rotate(${(i === 3 ? -1 : i === 4 ? 1 : 0) * dano * 16})`}><rect x={-56} y={-62} width={112} height={124} rx={40} fill="url(#es-po)" {...P} strokeWidth={9} /><path d="M-34,-34 Q-10,-46 20,-42" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} /><Ojitos y={2} sep={20} r={14} tipo={dano > 0.3 ? 'susto' : 'normal'} piel="#f59a8a" /><Boquita y={30} tipo={dano > 0.3 ? 'o' : 'sonrisa'} w={14} />{dano > 0.2 && (i === 3 || i === 4) && <path d="M-40,-50 L-10,-20 L-26,10 L6,40" fill="none" stroke={INK} strokeWidth={7} />}</g>)}
    {prot > 0 && [0, 1, 2].map((i) => <Proteina key={i} x={210 + i * 330} y={Y - 100 - Math.abs(Math.sin(f / 7 + i * 1.1)) * 130 * prot} s={0.95} seed={i} ojos={ojosP} boca="grande" />)}
    {caen > 0 && [0, 1, 2, 3].map((i) => { const p = ((f + i * 13) % 52) / 52; return <Proteina key={i} x={540 + (p > 0.5 ? (p - 0.5) * 760 * (i % 2 ? 1 : -1) : 0)} y={760 + p * 860} s={0.78} r={p * 90 * (i % 2 ? 1 : -1)} seed={i} ojos="feliz" boca="grande" corona={false} />; })}
    {children}</g>;
};
/** Tazón con claras a punto de nieve y batidor */
export const Tazon: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={196} rx={260} ry={30} fill="#000" opacity={0.3} /><Espumita x0={-280} x1={280} y={-10} alto={60 + 190 * k} r={54} c="#fffdf4" />
    <g transform={`translate(${Math.sin(f / 1.6) * 60},-70) rotate(${16 + Math.sin(f / 1.6) * 10})`}><rect x={-20} y={-420} width={40} height={210} rx={18} fill="#e8453a" {...P} strokeWidth={8} />{[-70, -36, 0, 36, 70].map((q) => <path key={q} d={`M0,-210 Q${q * 1.8},-60 0,20`} fill="none" stroke="#8a94a8" strokeWidth={9} />)}</g>
    <path d="M-310,-20 L310,-20 Q290,180 120,200 L-120,200 Q-290,180 -310,-20 Z" fill="#5ab8f0" {...P} strokeWidth={11} /><path d="M-262,20 Q-240,120 -150,160" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.7} /><Ojitos y={70} sep={56} r={34} tipo="feliz" piel="#5ab8f0" /><Boquita y={126} tipo="grande" w={34} /></g>;
};
/** Frasco de muestra */
export const Frasco: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; espuma?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', espuma = 0, children }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={206} rx={170} ry={24} fill="#000" opacity={0.3} /><path d="M-150,-150 L150,-150 L132,200 L-132,200 Z" fill="#eaf6ff" fillOpacity={0.7} {...P} strokeWidth={10} /><path d="M-144,-60 L144,-60 L126,190 L-126,190 Z" fill="url(#es-or)" />{espuma > 0 && <Espumita x0={-130} x1={130} y={-60} alto={70 * espuma} r={26} />}{children}<rect x={-166} y={-210} width={332} height={68} rx={18} fill="#e8453a" {...P} strokeWidth={10} /><path d="M-122,-110 L-112,150" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.8} />{!children && <g><Ojitos y={40} sep={44} r={30} tipo={ojos} piel="#ffdc3a" /><Boquita y={98} tipo={boca} w={30} /></g>}</g>
);
/** Botella de limpiador de baño (azul) */
export const Limpiador: React.FC<{ x: number; y: number; s?: number; r?: number; chorrea?: boolean }> = ({ x, y, s = 1, r = 0, chorrea = false }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{chorrea && [0, 1, 2].map((i) => <circle key={i} cx={-150 - ((f * 6 + i * 30) % 90) * 1.2} cy={-268} r={16} fill="#3ad0c8" {...P} strokeWidth={5} />)}<path d="M-110,220 L-110,-60 Q-110,-150 -40,-170 L-40,-220 L40,-220 L40,-170 Q110,-150 110,-60 L110,220 Q0,240 -110,220 Z" fill="#2a7ae8" {...P} strokeWidth={10} /><path d="M-40,-214 L-130,-284 L-150,-244 L-30,-170 Z M-40,-220 L40,-220 L40,-270 L-60,-270 Z" fill="#ffd23f" {...P} strokeWidth={8} /><rect x={-84} y={-40} width={168} height={180} rx={24} fill="#fff" {...P} strokeWidth={7} /><Ojitos y={24} sep={36} r={26} tipo="feliz" piel="#fff" /><Boquita y={78} tipo="grande" w={28} /><path d="M-86,-60 Q-80,-120 -40,-136" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} /></g>;
};
/** Coladera de cocina con mango */
export const Coladera: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M260,-10 L520,-60" stroke={INK} strokeWidth={58} strokeLinecap="round" /><path d="M260,-10 L520,-60" stroke="#e8453a" strokeWidth={38} strokeLinecap="round" /><ellipse rx={280} ry={70} fill="#8a94a8" {...P} strokeWidth={10} />{children}<path d="M-280,0 Q-250,250 0,260 Q250,250 280,0 Q0,130 -280,0 Z" fill="url(#es-ac)" {...P} strokeWidth={10} />{Array.from({ length: 30 }).map((_, i) => { const a = -230 + (i % 10) * 51, b = 84 + Math.floor(i / 10) * 48; return Math.abs(a) < 262 - (b - 60) * 0.95 ? <circle key={i} cx={a} cy={b + 26 * (1 - Math.abs(a) / 260)} r={9} fill={INK} /> : null; })}</g>
);
/** Máquina de café; (x,y) = centro de la base donde va la taza */
export const Cafetera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-230} y={-560} width={460} height={240} rx={40} fill="#e8453a" {...P} strokeWidth={11} /><rect x={-230} y={-330} width={120} height={350} fill="#b82a2a" {...P} strokeWidth={10} /><rect x={-250} y={0} width={500} height={64} rx={18} fill="url(#es-ac)" {...P} strokeWidth={10} /><rect x={-40} y={-330} width={130} height={56} rx={12} fill="url(#es-ac)" {...P} strokeWidth={8} />{[-1, 1].map((g) => <path key={g} d={`M${25 + g * 26},-274 L${25 + g * 26},-130`} stroke="#5a2e14" strokeWidth={11} strokeDasharray="30 6" strokeDashoffset={-f * 6} />)}<circle cx={-130} cy={-440} r={52} fill="#fff" {...P} strokeWidth={7} /><path d={`M-130,-440 l${36 * Math.cos(f / 9 - 1)},${36 * Math.sin(f / 9 - 1)}`} stroke="#e8453a" strokeWidth={9} strokeLinecap="round" /><Ojitos x={70} y={-460} sep={50} r={34} tipo="feliz" piel="#e8453a" /><Boquita x={70} y={-400} tipo="grande" w={34} /><path d="M-190,-530 L100,-530" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} />{[0, 1, 2].map((i) => { const p = ((f + i * 14) % 42) / 42; return <circle key={i} cx={240 + p * 60 + i * 10} cy={-420 - p * 180} r={24 + p * 36} fill="#fff" opacity={0.4 * (1 - p)} />; })}</g>;
};
