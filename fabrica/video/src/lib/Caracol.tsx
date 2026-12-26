/**
 * Caracol (26-dic-2026, «zumbido-fiesta»): CaracolReal (cóclea en corte con carita), CelPelo (célula ciliada con su mechón; `dobla`, `aplasta`, `muerta`),
 * Membrana (piso donde se plantan las células), Bocina (parlante gigante), Bota (el ruido que pisa), TaponP (tapón de espuma personaje), Perilla (volumen),
 * NervioAud (nervio con pulsos), Onditas, OrejaG (oreja grande de lado), Barras (señal), Sonometro y Regadera. Poner <DefsCc /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsCc: React.FC = () => (
  <defs>
    <radialGradient id="cc-ca" cx="34%" cy="26%" r="85%"><stop offset="0" stopColor="#ffe8f8" /><stop offset="0.5" stopColor="#d89ae8" /><stop offset="1" stopColor="#7a3ab0" /></radialGradient>
    <linearGradient id="cc-ce" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd0a0" /><stop offset="0.45" stopColor="#ff9a7a" /><stop offset="1" stopColor="#c84a5a" /></linearGradient>
    <linearGradient id="cc-mu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c8c8d4" /><stop offset="1" stopColor="#6a6a7e" /></linearGradient>
    <linearGradient id="cc-me" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0a0c0" /><stop offset="1" stopColor="#7a2a5a" /></linearGradient>
    <radialGradient id="cc-co" cx="40%" cy="34%" r="75%"><stop offset="0" stopColor="#6a6a84" /><stop offset="0.6" stopColor="#30303e" /><stop offset="1" stopColor="#121218" /></radialGradient>
    <linearGradient id="cc-ta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe27a" /><stop offset="0.5" stopColor="#ffa82a" /><stop offset="1" stopColor="#e06a1a" /></linearGradient>
    <radialGradient id="cc-pe" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c8d0e4" /><stop offset="1" stopColor="#6a7490" /></radialGradient>
    <filter id="cc-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);
const Linea: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 14} /><path d={d} stroke={c} strokeWidth={w} /></g>;

/** Cóclea en corte. radio ≈ 330; el conducto muestra puntitos (las células) */
export const CaracolReal: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; brilla?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', brilla = 1 }) => {
  const f = useCurrentFrame();
  const esp = (n0: number, n1: number) => Array.from({ length: n1 - n0 }).map((_, k) => { const i = k + n0, a = i * 0.12, q = 300 * Math.exp(-i * 0.0135) - 18; return [Math.cos(a + 0.4) * q, Math.sin(a + 0.4) * q] as [number, number]; });
  const pts = esp(0, 128), d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d="M250,110 Q380,240 520,250 M280,60 Q420,160 540,180" fill="none" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M250,110 Q380,240 520,250 M280,60 Q420,160 540,180" fill="none" stroke="#ffd23f" strokeWidth={38} strokeLinecap="round" />
      <circle r={340} fill="url(#cc-ca)" {...P} strokeWidth={14} />
      <path d={d} fill="none" stroke={INK} strokeWidth={82} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke="#6a2a90" strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke="#a85ad0" strokeWidth={24} strokeLinecap="round" transform="translate(-9,-11)" opacity={0.75} />
      {pts.filter((_, i) => i % 3 === 0).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9 + 4 * Math.sin(f / 3 - i * 0.6)} fill="#ffe27a" stroke={INK} strokeWidth={4} opacity={brilla} />)}
      <path d="M-250,-170 Q-200,-270 -90,-304" fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.7} />
      <circle r={82} cx={-8} cy={6} fill="url(#cc-ca)" {...P} strokeWidth={9} /><Ojitos x={-8} y={-6} sep={30} r={23} tipo={ojos} piel="#d89ae8" /><Boquita x={-8} y={36} tipo={boca} w={22} />
    </g>
  );
};

/** Célula ciliada. (x,y) = base del cuerpo; alto ≈ 330 más el mechón. dobla = grados; aplasta 0-1 = mechón tirado; muerta 0-1 */
export const CelPelo: React.FC<{ x: number; y: number; s?: number; dobla?: number; aplasta?: number; muerta?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; brilla?: number; c?: string }> = ({ x, y, s = 1, dobla = 0, aplasta = 0, muerta = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], brilla = 0, c }) => {
  const g = dobla + aplasta * 84, n = 7;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${muerta * 14}) scale(1,${1 - aplasta * 0.16 - muerta * 0.22})`}>
      {brilla > 0 && <ellipse cy={-170} rx={150} ry={220} fill="#ffe27a" opacity={0.55 * brilla} filter="url(#cc-bl)" />}
      {muerta < 0.9 && Array.from({ length: n }).map((_, i) => { const px = -72 + i * 24, L = 96 + i * 17, q = (g * Math.PI) / 180, ex = px + Math.sin(q) * L, ey = -326 - Math.cos(q) * L + aplasta * i * 3, d = `M${px},-316 Q${px + Math.sin(q) * L * 0.2},${-326 - L * 0.5 * (1 - aplasta * 0.7)} ${ex},${ey}`; const col = mix(mix('#8af0a0', '#3ac86a', i / 6), '#8a8a9a', Math.max(muerta, aplasta * 0.35)); return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={30} /><path d={d} stroke={col} strokeWidth={18} /><path d={d} stroke="#fff" strokeWidth={5} opacity={0.55} transform="translate(-4,0)" /></g>; })}
      <path d="M-96,-322 Q0,-352 96,-322 Q92,-200 118,-120 Q140,-20 60,0 L-60,0 Q-140,-20 -118,-120 Q-92,-200 -96,-322 Z" fill={muerta > 0.5 ? 'url(#cc-mu)' : c ?? 'url(#cc-ce)'} {...P} strokeWidth={12} />
      <path d="M-84,-318 Q0,-342 84,-318" fill="none" stroke="#fff4d8" strokeWidth={15} strokeLinecap="round" /><circle cx={0} cy={-52} r={38} fill="#a8304a" opacity={0.55} /><path d="M-76,-270 Q-76,-190 -92,-130" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} />
      {muerta > 0.5 ? <g stroke={INK} strokeWidth={11} strokeLinecap="round">{[-38, 38].map((k) => <path key={k} d={`M${k - 18},-228 l36,36 M${k + 18},-228 l-36,36`} />)}<path d="M-24,-140 Q0,-160 24,-140" fill="none" /></g> : <g><Ojitos y={-210} sep={40} r={30} tipo={ojos} mira={mira} piel="#ff9a7a" /><Boquita y={-150} tipo={boca} w={28} /></g>}
    </g>
  );
};

/** Piso de tejido con el nervio debajo. y = superficie */
export const Membrana: React.FC<{ y: number; pulso?: number; nervio?: boolean }> = ({ y, pulso = 0, nervio = true }) => {
  const f = useCurrentFrame();
  return <g><path d={`M-400,${y} Q-100,${y - 16} 200,${y} T800,${y} T1500,${y} L1500,2500 L-400,2500 Z`} fill="url(#cc-me)" {...P} strokeWidth={12} />{Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={-160 + i * 92} cy={y + 52 + (i % 2) * 16} rx={34} ry={20} fill="#c85a90" stroke={INK} strokeWidth={5} opacity={0.85} />)}
    {nervio && <g><path d={`M-400,${y + 160} Q300,${y + 120} 1500,${y + 180}`} fill="none" stroke={INK} strokeWidth={66} /><path d={`M-400,${y + 160} Q300,${y + 120} 1500,${y + 180}`} fill="none" stroke="#ffd23f" strokeWidth={48} />{pulso > 0 && <path d={`M-400,${y + 160} Q300,${y + 120} 1500,${y + 180}`} fill="none" stroke="#fff" strokeWidth={30} strokeDasharray="60 130" strokeDashoffset={-f * 16} opacity={pulso} />}</g>}</g>;
};

/** Bocina gigante. pega 0-1 = golpe del cono. Alto ≈ 900 */
export const Bocina: React.FC<{ x: number; y: number; s?: number; pega?: number; ojos?: Ojos; boca?: BocaP; ondas?: -1 | 0 | 1 }> = ({ x, y, s = 1, pega = 0, ojos = 'enojo', boca = 'grande', ondas = 0 }) => {
  const f = useCurrentFrame();
  const cono = (cy: number, q: number) => <g transform={`translate(0,${cy})`}><circle r={q + 18} fill="#5a5a70" {...P} strokeWidth={11} /><circle r={q} fill="url(#cc-co)" {...P} strokeWidth={8} /><circle r={q * (0.72 + pega * 0.1)} fill="none" stroke="#8a8aa8" strokeWidth={8} opacity={0.6} /><circle r={q * (0.4 + pega * 0.12)} fill="#ff5a8a" {...P} strokeWidth={9} /><path d={`M${-q * 0.2},${-q * 0.16} q${q * 0.1},${-q * 0.12} ${q * 0.22},${-q * 0.1}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {ondas !== 0 && [0, 1, 2, 3].map((i) => { const p = ((f * 1.6 + i * 12) % 48) / 48; return <path key={i} d={`M${ondas * (250 + p * 420)},${-120 - p * 160} Q${ondas * (330 + p * 520)},120 ${ondas * (250 + p * 420)},${360 + p * 160}`} fill="none" stroke="#ffd23f" strokeWidth={26} strokeLinecap="round" opacity={(1 - p) * 0.9} />; })}
      <ellipse cy={470} rx={290} ry={36} fill="#000" opacity={0.4} /><rect x={-250} y={-450} width={500} height={910} rx={44} fill="#2a2440" {...P} strokeWidth={14} /><rect x={-222} y={-422} width={444} height={854} rx={30} fill="#3a3258" /><path d="M-206,-390 L-206,200" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.3} />
      <Ojitos y={-330} sep={76} r={48} tipo={ojos} piel="#3a3258" /><Boquita y={-238} tipo={boca} w={44} />{cono(-70, 92)}{cono(210, 172)}
    </g>
  );
};

/** Bota gigante hecha de sonido: el ruido que pisa. (x,y) = suela */
export const Bota: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-190,-60 L-190,-760 L130,-760 L130,-320 Q300,-290 360,-190 Q390,-120 372,-60 Z" fill="#6a3ad0" {...P} strokeWidth={14} /><path d="M-150,-720 L-150,-120" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.35} /><rect x={-210} y={-70} width={600} height={74} rx={20} fill="#22183a" {...P} strokeWidth={13} />{[-150, -50, 50, 150, 250, 340].map((k) => <rect key={k} x={k - 26} y={-6} width={52} height={34} rx={8} fill="#22183a" {...P} strokeWidth={8} />)}{[0, 1, 2].map((k) => <path key={k} d={`M20,${-300 - k * 90} L130,${-330 - k * 90}`} stroke="#ffd23f" strokeWidth={22} strokeLinecap="round" />)}<path d="M-120,-470 q30,-70 60,0 t60,0 t60,0" fill="none" stroke="#ffd23f" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><g transform="translate(180,-180)"><Ojitos sep={46} r={34} tipo="enojo" piel="#6a3ad0" /><Boquita y={52} tipo="grande" w={34} /></g></g>;

/** Tapón de espuma con carita. alto ≈ 300 */
export const TaponP: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; brazos?: boolean; cara?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', brazos = false, cara = true }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4) * 14;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{brazos && <g><Linea d={`M-90,20 Q-170,10 -170,${-70 + w}`} w={26} c="#ffa82a" /><Linea d={`M90,20 Q170,10 170,${-70 - w}`} w={26} c="#ffa82a" /></g>}<path d="M-72,-90 Q-70,-164 0,-168 Q70,-164 72,-90 L112,130 Q0,170 -112,130 Z" fill="url(#cc-ta)" {...P} strokeWidth={12} /><ellipse cy={132} rx={112} ry={32} fill="#e06a1a" {...P} strokeWidth={9} />{[[-40, -110], [30, -80], [-70, 60], [60, 84], [10, 104], [-20, -140]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill="#c8501a" opacity={0.6} />)}<path d="M-46,-100 L-70,60" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.65} />{cara && <g><Ojitos y={-20} sep={40} r={30} tipo={ojos} piel="#ffa82a" /><Boquita y={44} tipo={boca} w={30} /></g>}</g>;
};

/** Perilla de volumen. v 0-1. radio ≈ 230 */
export const Perilla: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => <g transform={`translate(${x},${y}) scale(${s})`}><circle r={300} fill="#22203a" {...P} strokeWidth={13} />{Array.from({ length: 13 }).map((_, i) => { const a = ((-135 + i * 22.5) * Math.PI) / 180, on = i / 12 <= v; return <circle key={i} cx={Math.sin(a) * 256} cy={-Math.cos(a) * 256} r={20} fill={on ? (i > 8 ? '#ff4a4a' : i > 5 ? '#ffd23f' : '#7ed957') : '#4a4866'} {...P} />; })}<g transform={`rotate(${-135 + v * 270})`}>{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-14} y={-214} width={28} height={40} rx={8} fill="#8a94b0" {...P} strokeWidth={5} transform={`rotate(${i * 22.5})`} />)}<circle r={188} fill="url(#cc-pe)" {...P} strokeWidth={12} /><rect x={-14} y={-176} width={28} height={92} rx={14} fill="#ff4a4a" {...P} strokeWidth={8} /></g></g>;

/** Rayas de pitido a los dos lados de una cabeza */
export const Onditas: React.FC<{ x: number; y: number; sep?: number; c?: string; o?: number; s?: number }> = ({ x, y, sep = 220, c = '#ffd23f', o = 1, s = 1 }) => { const f = useCurrentFrame(); return <g opacity={o}>{[-1, 1].map((g) => [0, 1, 2].map((i) => <path key={g + '' + i} d={`M${x + g * (sep + i * 62 * s)},${y - (60 + i * 30) * s} l${g * 26 * s},${(40 + i * 20) * s} l${-g * 34 * s},${(26 + i * 10) * s} l${g * 26 * s},${(44 + i * 20) * s}`} fill="none" stroke={c} strokeWidth={19 * s} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.65 * Math.abs(Math.sin(f / 2.4 - i))} />))}</g>; };

/** Oreja grande de lado. alto ≈ 700. El canal está en (-20,30) */
export const OrejaG: React.FC<{ x: number; y: number; s?: number; r?: number; piel?: string; pielS?: string; cara?: Ojos; boca?: BocaP; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, piel = '#8a5636', pielS = '#5e3620', cara, boca = 'sonrisa', children }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-150,200 Q-230,60 -220,-120 Q-200,-340 30,-350 Q250,-340 250,-110 Q246,30 150,130 Q110,180 100,250 Q80,350 -20,350 Q-130,340 -150,200 Z" fill={piel} {...P} strokeWidth={15} /><path d="M-130,-90 Q-130,-250 30,-262 Q172,-250 170,-110 Q166,-10 90,70" fill="none" stroke={pielS} strokeWidth={36} strokeLinecap="round" /><path d="M-60,-60 Q-40,-170 50,-160 Q110,-140 90,-60" fill="none" stroke={pielS} strokeWidth={26} strokeLinecap="round" /><ellipse cx={-20} cy={30} rx={70} ry={82} fill="#2a0e14" {...P} strokeWidth={10} /><path d="M-110,40 Q-96,110 -40,130" fill="none" stroke={mix(piel, '#ffffff', 0.3)} strokeWidth={22} strokeLinecap="round" /><path d="M-176,-110 Q-164,-290 20,-314" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.45} />{children}{cara && <g><Ojitos x={10} y={186} sep={42} r={30} tipo={cara} piel={piel} /><Boquita x={10} y={246} tipo={boca} w={28} /></g>}</g>;

/** Barras de señal, n de 5 encendidas */
export const Barras: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1, 2, 3, 4].map((i) => { const on = i < n; return <rect key={i} x={-260 + i * 108} y={-70 - i * 62} width={82} height={70 + i * 62} rx={16} fill={on ? (n < 3 ? '#ff5a4a' : '#7ed957') : '#3a3a54'} {...P} strokeWidth={11} />; })}</g>;

/** Sonómetro: aguja 0-1 */
export const Sonometro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-190} y={-170} width={380} height={270} rx={40} fill="#22203a" {...P} strokeWidth={12} />{['#7ed957', '#c8e04a', '#ffd23f', '#ff9a3a', '#ff4a4a'].map((c, i) => { const a = (q: number) => ((-75 + q * 30) * Math.PI) / 180, p = (q: number, R: number) => `${Math.sin(a(q)) * R},${50 - Math.cos(a(q)) * R}`; return <path key={c} d={`M${p(i, 170)} A170,170 0 0 1 ${p(i + 1, 170)} L${p(i + 1, 110)} A110,110 0 0 0 ${p(i, 110)} Z`} fill={c} {...P} strokeWidth={5} />; })}<g transform={`translate(0,50) rotate(${-70 + v * 140})`}><path d="M-10,0 L0,-140 L10,0 Z" fill="#fff" {...P} /><circle r={22} fill="#ff4a4a" {...P} /></g></g>;

/** Regadera inclinada con agua */
export const Regadera: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({ length: 12 }).map((_, i) => { const p = ((f * 2 + i * 11) % 40) / 40; return <path key={i} d="M0,-20 Q14,4 0,14 Q-14,4 0,-20 Z" transform={`translate(${-330 - (i % 4) * 26 - p * 40},${20 + p * 340}) scale(1.4)`} fill="#6ec8ff" {...P} strokeWidth={5} opacity={1 - p * 0.4} />; })}<g transform={`rotate(${r})`}><path d="M130,-60 Q290,-60 270,60 Q250,130 130,120" fill="none" stroke={INK} strokeWidth={46} /><path d="M130,-60 Q290,-60 270,60 Q250,130 130,120" fill="none" stroke="#3aa88a" strokeWidth={26} /><path d="M-110,90 L-290,-60" stroke={INK} strokeWidth={62} /><path d="M-110,90 L-290,-60" stroke="#3aa88a" strokeWidth={42} /><path d="M-350,-40 L-256,-124 L-240,-96 L-324,-14 Z" fill="#ffd23f" {...P} strokeWidth={10} /><path d="M-140,-100 L140,-100 L160,150 L-160,150 Z" fill="#4ac8a4" {...P} strokeWidth={12} /><path d="M-104,-70 L-116,110" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.55} /></g></g>; };
