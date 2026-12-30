/**
 * Punzada (30-dic-2026, «punzada-regla»): PelvisLado (corte de lado: vejiga, útero, final del intestino y suelo pélvico; `aprieta`, `resalta` recto/suelo/utero, `cara`), SarcoP (fibra muscular por dentro que se acorta; `k` 0-1),
 * SiluetaRayo (cuerpo de luz con un rayo que sube; `t` 0-1), RayoG (rayo gigante con cara; `alas`), TinaB (tina con espuma; children = quien se baña), PedestalE (pedestal con placa), PalomaE, MuroP (pared que las mensajeras atraviesan; `rompe`),
 * y CinturonM (músculo que aprieta la puerta; `aprieta`). Poner <DefsPz /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string; b?: number }> = ({ d, w, c, b = 26 }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + b} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const DefsPz: React.FC = () => (
  <defs>
    <linearGradient id="pz-pi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6c49c" /><stop offset="1" stopColor="#d08a5e" /></linearGradient>
    <radialGradient id="pz-ut" cx="38%" cy="28%" r="85%"><stop offset="0" stopColor="#ffc0cc" /><stop offset="0.6" stopColor="#f0708e" /><stop offset="1" stopColor="#b83a62" /></radialGradient>
    <radialGradient id="pz-ve" cx="38%" cy="28%" r="85%"><stop offset="0" stopColor="#fff2a8" /><stop offset="0.6" stopColor="#ffcf4a" /><stop offset="1" stopColor="#d8922a" /></radialGradient>
    <linearGradient id="pz-mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a78" /><stop offset="0.5" stopColor="#e2404a" /><stop offset="1" stopColor="#9a1a30" /></linearGradient>
    <linearGradient id="pz-ra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbd0" /><stop offset="0.5" stopColor="#ffe03a" /><stop offset="1" stopColor="#ff9a1a" /></linearGradient>
    <filter id="pz-bl" x="-120%" y="-120%" width="340%" height="340%"><feGaussianBlur stdDeviation="28" /></filter>
  </defs>
);

/** Corte de lado (frente a la izquierda). Suelo pélvico en y≈1440 */
export const PelvisLado: React.FC<{ aprieta?: number; resalta?: 'recto' | 'suelo' | 'utero' | 'no'; ojosR?: Ojos; ojosU?: Ojos; ojosS?: Ojos; bocaS?: BocaP; children?: React.ReactNode }> = ({ aprieta: a = 0, resalta = 'no', ojosR = 'normal', ojosU = 'normal', ojosS = 'normal', bocaS = 'sonrisa', children }) => {
  const f = useCurrentFrame(), v = a * Math.sin(f * 0.9) * 5, c = 1520 - a * 90, w = 118 - a * 34;
  const recto = 'M1000,520 Q860,600 850,780 Q842,900 872,1010 Q900,1130 850,1240 Q816,1320 822,1420', br = (k: string) => resalta === k ? 0.6 + 0.25 * Math.sin(f / 4) : 0;
  return <g>
    <path d="M150,-300 Q90,300 40,620 Q-10,900 60,1180 Q120,1420 250,1560 L250,2500 L1500,2500 L1500,-300 Z" fill="url(#pz-pi)" {...P} strokeWidth={18} />
    <path d="M230,-300 Q190,300 140,640 Q100,900 160,1140 Q220,1390 360,1500 L1120,1500 L1120,-300 Z" fill="#8a2a48" opacity={0.9} {...P} strokeWidth={13} />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${1010 + Math.sin(i * 0.7) * 34},${470 + i * 158}) rotate(${i * 9 - 14})`}><rect x={-64} y={-62} width={150} height={124} rx={30} fill="#f6ecd4" {...P} strokeWidth={12} /><path d="M-40,-36 L30,-36" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>)}
    {resalta === 'recto' && <path d={recto} stroke="#fff27a" strokeWidth={250} fill="none" opacity={br('recto')} filter="url(#pz-bl)" />}{resalta === 'utero' && <ellipse cx={560} cy={960} rx={330} ry={330} fill="#fff27a" opacity={br('utero')} filter="url(#pz-bl)" />}{resalta === 'suelo' && <ellipse cx={540} cy={1460} rx={480} ry={130} fill="#fff27a" opacity={br('suelo')} filter="url(#pz-bl)" />}
    <g transform={`translate(${v},0)`}><path d={recto} stroke={INK} strokeWidth={w + 58} fill="none" /><path d={recto} stroke="#f0805e" strokeWidth={w + 30} fill="none" /><path d={recto} stroke="#ffc4a4" strokeWidth={w - 26} fill="none" strokeDasharray="60 22" /><Ojitos x={858} y={900} sep={34} r={29} tipo={ojosR} piel="#ffc4a4" /><Boquita x={862} y={962} tipo={a > 0.4 ? 'o' : 'sonrisa'} w={24} /></g>
    <g transform={`translate(${-v},0)`}><path d="M330,1400 L318,1310 Q190,1270 200,1160 Q220,1050 350,1060 Q470,1070 460,1190 Q450,1290 372,1312 L372,1400 Z" fill="url(#pz-ve)" {...P} strokeWidth={14} /><Ojitos x={330} y={1160} sep={40} r={27} tipo={a > 0.4 ? 'susto' : 'feliz'} piel="#ffcf4a" /></g>
    <g transform={`translate(${v},0) rotate(-16,560,1000)`}><path d="M400,820 Q400,690 560,690 Q730,690 730,830 Q730,990 630,1110 L618,1330 Q570,1360 524,1330 L510,1110 Q400,990 400,820 Z" fill="url(#pz-ut)" {...P} strokeWidth={15} /><path d="M480,810 Q560,770 652,812 Q640,960 580,1060 L566,1060 Q490,960 480,810 Z" fill="#8a1a3a" {...P} strokeWidth={10} /><path d="M430,800 Q440,730 520,716" stroke="#fff" strokeOpacity={0.7} strokeWidth={17} fill="none" strokeLinecap="round" /><Ojitos x={566} y={860} sep={42} r={32} tipo={ojosU} piel="#f0708e" /><Boquita x={566} y={930} tipo={a > 0.4 ? 'grande' : 'plana'} w={26} /></g>
    <path d={`M170,1370 Q540,${c * 2 - 1400} 980,1380 L996,1470 Q540,${c * 2 - 1210} 176,1470 Z`} fill="url(#pz-mu)" {...P} strokeWidth={16} />{[26, 54].map((d) => <path key={d} d={`M180,${1372 + d} Q540,${c * 2 - 1400 + d * 2.4} 978,${1382 + d}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={10} fill="none" />)}
    <Ojitos x={560} y={c + 40} sep={54} r={34} tipo={ojosS} piel="#e2404a" /><Boquita x={560} y={c + 92} tipo={bocaS} w={32} />{children}
  </g>;
};

/** Sarcómero: filamentos de actina y miosina que se deslizan. k = acortamiento */
export const SarcoP: React.FC<{ k: number; ojos?: Ojos }> = ({ k, ojos = 'normal' }) => {
  const f = useCurrentFrame(), z = 440 - k * 170, v = k * Math.sin(f * 1.1) * 4;
  return <g transform={`translate(540,1060)`}>{k > 0.3 && <ellipse rx={470} ry={420} fill="#fff27a" opacity={k * 0.35} filter="url(#pz-bl)" />}
    {[-1, 1].map((g) => <g key={g}><path d={`M${g * z + v},-380 ${Array.from({ length: 10 }).map((_, i) => `L${g * z + (i % 2 ? 26 : -26) + v},${-300 + i * 72}`).join(' ')} L${g * z + v},400`} stroke={INK} strokeWidth={54} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${g * z + v},-380 ${Array.from({ length: 10 }).map((_, i) => `L${g * z + (i % 2 ? 26 : -26) + v},${-300 + i * 72}`).join(' ')} L${g * z + v},400`} stroke="#ffd23f" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {[-270, -90, 90, 270].map((y) => <Ln key={y} d={`M${g * z + v},${y} L${g * (z - 330) + v},${y}`} w={20} c="#6ad0ff" b={18} />)}</g>)}
    {[-180, 0, 180].map((y, j) => <g key={y}><Ln d={`M-210,${y} L210,${y}`} w={52} c="#ff5a78" b={24} />{[-180, -120, -60, 60, 120, 180].map((x) => <path key={x} d={`M${x},${y} l${(x < 0 ? -1 : 1) * (18 + Math.sin(f / 2 + x) * 16 * k)},${j % 2 ? -52 : 52}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />)}{[-180, -120, -60, 60, 120, 180].map((x) => <circle key={'b' + x} cx={x + (x < 0 ? -1 : 1) * (18 + Math.sin(f / 2 + x) * 16 * k)} cy={y + (j % 2 ? -56 : 56)} r={18} fill="#ffb0c0" {...P} strokeWidth={7} />)}</g>)}
    <Ojitos y={-6} sep={44} r={30} tipo={ojos} piel="#ff5a78" />
  </g>;
};

/** Rayo gigante con cara */
export const RayoG: React.FC<Base & { ojos?: Ojos; boca?: BocaP; alas?: boolean; lentes?: boolean }> = ({ ojos = 'enojo', boca = 'grande', alas = false, lentes = false, ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 1.8) * 16;
  return <g transform={T(b)}><ellipse rx={300} ry={400} fill="#ffe03a" opacity={0.45 + 0.15 * Math.sin(f / 2)} filter="url(#pz-bl)" />
    {alas && [-1, 1].map((g) => <g key={g} transform={`rotate(${g * w})`}><path d={`M${g * 90},-90 Q${g * 240},-250 ${g * 380},-170 Q${g * 340},-130 ${g * 350},-90 Q${g * 280},-80 ${g * 280},-30 Q${g * 200},-40 ${g * 110},10 Z`} fill="#fff" {...P} strokeWidth={13} /></g>)}
    <path d="M60,-380 L-190,50 L-30,40 L-90,390 L190,-60 L40,-50 L170,-380 Z" fill="url(#pz-ra)" {...P} strokeWidth={17} /><path d="M70,-340 L-110,-30" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.8} />
    <Ojitos x={16} y={-110} sep={50} r={38} tipo={ojos} piel="#ffe03a" /><Boquita x={6} y={-34} tipo={boca} w={32} />
    {lentes && <g transform="translate(16,-112)"><path d="M-104,-32 L104,-32 L92,24 Q54,44 14,16 L0,-2 L-14,16 Q-54,44 -92,24 Z" fill="#1a1a2a" {...P} strokeWidth={9} /><path d="M-80,-14 l30,0 M32,-14 l30,0" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>}
  </g>;
};

/** Silueta de luz con un rayo que sube por la columna; t 0-1 */
export const SiluetaRayo: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame(), Q: [number, number][] = [[540, 1330], [500, 1240], [585, 1180], [496, 1080], [590, 1010], [505, 910], [575, 830], [540, 740]], n = t * (Q.length - 1), k = Math.floor(n), u = n - k;
  const pts = Q.slice(0, k + 1); if (k < Q.length - 1) pts.push([Q[k][0] + (Q[k + 1][0] - Q[k][0]) * u, Q[k][1] + (Q[k + 1][1] - Q[k][1]) * u]); const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' '), [ex, ey] = pts[pts.length - 1];
  return <g><path d="M540,470 Q650,470 650,590 Q650,680 594,716 L600,756 Q760,776 790,880 L850,1240 Q850,1290 800,1290 Q770,1290 762,1250 L716,1010 Q700,1120 740,1290 Q770,1450 720,1660 L700,2100 L570,2100 L556,1500 L524,1500 L510,2100 L380,2100 L360,1660 Q310,1450 340,1290 Q380,1120 364,1010 L318,1250 Q310,1290 280,1290 Q230,1290 230,1240 L290,880 Q320,776 480,756 L486,716 Q430,680 430,590 Q430,470 540,470 Z" fill="#6a5af0" fillOpacity={0.5} stroke="#c8d8ff" strokeWidth={14} />
    <circle cx={540} cy={1340} r={90 + Math.sin(f / 2) * 14} fill="#ff3a4a" opacity={0.75} filter="url(#pz-bl)" /><circle cx={540} cy={1340} r={34} fill="#ff4a4a" {...P} strokeWidth={10} />
    {t > 0 && <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#ffe03a" strokeWidth={90} opacity={0.5} filter="url(#pz-bl)" /><path d={d} stroke={INK} strokeWidth={54} /><path d={d} stroke="#ffe03a" strokeWidth={34} /><path d={d} stroke="#fff" strokeWidth={11} /></g>}{t > 0 && <circle cx={ex} cy={ey} r={30 + Math.sin(f) * 8} fill="#fff" stroke="#ffe03a" strokeWidth={12} />}</g>;
};

/** Tina de baño con espuma; children quedan adentro (dibujar persona con hombros en y≈-190) */
export const TinaB: React.FC<Base & { children?: React.ReactNode }> = ({ children, ...b }) => { const f = useCurrentFrame(); return <g transform={T(b)}><ellipse cy={430} rx={500} ry={40} fill="#000" opacity={0.3} />
  {[-330, -120, 120, 330].map((x, i) => <path key={x} d={`M${x},-120 q${30 * Math.sin(f / 7 + i)},-90 0,-170 q${-30 * Math.sin(f / 7 + i)},-80 0,-150`} stroke="#fff" strokeOpacity={0.45} strokeWidth={22} fill="none" strokeLinecap="round" />)}{children}
  {[-360, 360].map((x) => <path key={x} d={`M${x - 40},330 Q${x},470 ${x + 40},330 Z`} fill="#ffd23f" {...P} strokeWidth={12} />)}<path d="M-500,0 L500,0 Q490,370 260,380 L-260,380 Q-490,370 -500,0 Z" fill="#fff" {...P} strokeWidth={17} /><path d="M-430,80 Q-410,270 -300,320" stroke="#c8d8ec" strokeWidth={22} fill="none" strokeLinecap="round" /><rect x={-540} y={-34} width={1080} height={64} rx={32} fill="#f4f8ff" {...P} strokeWidth={15} />
  {Array.from({ length: 17 }).map((_, i) => { const x = -440 + i * 55, r = 46 + ((i * 37) % 30), y = -50 - ((i * 53) % 34) + Math.sin(f / 8 + i) * 6; return <g key={i}><circle cx={x} cy={y} r={r} fill="#f4faff" {...P} strokeWidth={9} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.22} fill="#fff" /></g>; })}
  {[0, 1, 2, 3].map((i) => { const p = ((f + i * 22) % 88) / 88; return <circle key={i} cx={-300 + i * 200 + Math.sin(f / 9 + i) * 30} cy={-120 - p * 520} r={24 + i * 5} fill="#bfeaff" fillOpacity={0.6} {...P} strokeWidth={7} opacity={1 - p} />; })}</g>; };

export const PedestalE: React.FC<Base> = (b) => <g transform={T(b)}><path d="M-250,0 L250,0 L230,70 L-230,70 Z M-210,70 L210,70 L210,400 L-210,400 Z M-270,400 L270,400 L290,480 L-290,480 Z" fill="#b8bcc8" {...P} strokeWidth={15} /><path d="M-180,100 L-180,370" stroke="#fff" strokeOpacity={0.6} strokeWidth={17} strokeLinecap="round" /><rect x={-120} y={150} width={240} height={150} rx={14} fill="#d8a83a" {...P} strokeWidth={11} /><path d="M12,168 L-38,232 L-4,230 L-16,284 L40,214 L6,216 L24,168 Z" fill="#fff6b0" {...P} strokeWidth={7} /></g>;
export const PalomaE: React.FC<Base & { ojos?: Ojos }> = ({ ojos = 'normal', ...b }) => { const f = useCurrentFrame(), c = Math.max(0, Math.sin(f / 4)) * 14; return <g transform={T(b)}><path d="M-20,90 l0,46 M26,90 l0,46" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M-150,60 Q-120,-40 10,-50 Q110,-40 110,40 Q90,110 -10,106 Q-90,106 -150,60 Z" fill="#9aa8c8" {...P} strokeWidth={12} /><path d="M-90,44 Q-20,-16 60,24 Q10,90 -90,44 Z" fill="#7a88b0" {...P} strokeWidth={9} /><g transform={`translate(${c},0)`}><circle cx={96} cy={-70} r={58} fill="#aab8d8" {...P} strokeWidth={12} /><path d="M146,-76 l52,14 l-50,20 Z" fill="#ffb03a" {...P} strokeWidth={9} /><Ojitos x={100} y={-80} sep={21} r={19} tipo={ojos} piel="#aab8d8" /></g></g>; };

/** Muro de ladrillo; rompe 0-1 abre el hueco del centro */
export const MuroP: React.FC<{ rompe?: number; x?: number }> = ({ rompe = 0, x = 600 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: 17 }).map((_, i) => [0, 1].map((j) => { const cx = x + j * 116 + (i % 2) * 34 - 70, cy = 420 + i * 82, d = Math.abs(cy - 1290), hoy = d < 260 ? rompe : 0; return <g key={i + '-' + j} transform={`translate(${cx + hoy * (260 + i * 14)},${cy + hoy * hoy * 460 - hoy * 120}) rotate(${hoy * (i * 47 + j * 90 + f)})`}><rect x={-56} y={-38} width={112} height={76} rx={9} fill={(i + j) % 3 ? '#d8683a' : '#c0542a'} {...P} strokeWidth={9} /><path d="M-40,-22 L10,-22" stroke="#fff" strokeOpacity={0.35} strokeWidth={9} strokeLinecap="round" /></g>; }))}</g>; };

/** Músculo en forma de cinturón que aprieta la puerta; aprieta 0-1 */
export const CinturonM: React.FC<{ y: number; aprieta?: number; ojos?: Ojos; boca?: BocaP }> = ({ y, aprieta: a = 0, ojos = 'enojo', boca = 'plana' }) => { const f = useCurrentFrame(), v = a * Math.sin(f * 1.1) * 5; return <g transform={`translate(540,${y + v})`}><ellipse rx={560} ry={150} fill="#ff3a2a" opacity={0.4 * a} filter="url(#pz-bl)" /><path d={`M-620,-90 Q0,${-60 + a * 40} 620,-90 L620,90 Q0,${120 - a * 40} -620,90 Z`} fill="url(#pz-mu)" {...P} strokeWidth={17} />{[-46, 0, 46].map((k) => <path key={k} d={`M-620,${k} Q0,${k * 0.5 + 24} 620,${k}`} stroke="#fff" strokeOpacity={0.32} strokeWidth={9} fill="none" />)}{[-330, -230, 230, 330].map((x) => <path key={x} d={`M${x},-70 q${x < 0 ? 26 : -26},70 0,146`} stroke="#8a1228" strokeWidth={11 * a + 2} fill="none" strokeLinecap="round" />)}<Ojitos y={14} sep={70} r={46} tipo={ojos} piel="#e2404a" /><Boquita y={74} tipo={boca} w={36} /></g>; };

