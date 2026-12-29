/**
 * Balonazo (29-dic-2026, «golpe-panza»): BalonP (balón villano; `fuego`), TorsoMapa (torso en corte con columna, riñones y los «gemelos» que bajan con `baja` 0-1 estirando sus nervios; `alarma`, `panza`),
 * CableG (cable con pulso), MedulaT (la línea del abdomen y la de los gemelos entran por la misma puerta de la médula), TelefonoP (teléfono de disco), HieloP (bolsa de hielo; `toalla`), Barquito (tormenta),
 * Carrete (extensión eléctrica), CubetaB, DolorMetro (medidor 0-1), SobreDir (sobre con dirección) y BebePanza. Poner <DefsBz /> una vez por plano. Nada explícito: los testículos son los «gemelos» de lib/Gemelos.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd, Gota } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Gemelo } from './Gemelos';
import { Rinon } from './Mujeres';
import { BEBE_R } from './Piezas';
import { CabezaPersona } from './Reparto';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.2} opacity={0.45} transform={`translate(${-w * 0.16},${-w * 0.12})`} /></g>;

export const DefsBz: React.FC = () => (
  <defs>
    <radialGradient id="bz-ba" cx="36%" cy="28%" r="78%"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#eceef6" /><stop offset="1" stopColor="#8a90ac" /></radialGradient>
    <linearGradient id="bz-cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8ac0f4" /><stop offset="0.5" stopColor="#4a86d0" /><stop offset="1" stopColor="#28508e" /></linearGradient>
    <linearGradient id="bz-te" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a6a" /><stop offset="1" stopColor="#b81e36" /></linearGradient>
    <linearGradient id="bz-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8fbff" /><stop offset="1" stopColor="#6ac0ec" /></linearGradient>
    <linearGradient id="bz-md" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4c0" /><stop offset="0.5" stopColor="#ffd45a" /><stop offset="1" stopColor="#c88a1a" /></linearGradient>
    <radialGradient id="bz-ut" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#ffd0c0" /><stop offset="0.6" stopColor="#f08a8a" /><stop offset="1" stopColor="#a83a5a" /></radialGradient>
    <filter id="bz-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);

export const BalonP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; fuego?: boolean; cara?: boolean }> = ({ ojos = 'enojo', boca = 'grande', fuego = false, cara = true, r = 0, ...b }) => {
  const f = useCurrentFrame(), id = 'bz' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const pen = (x: number, y: number, k: number, a: number) => <path key={x + '-' + y} d={'M' + [0, 1, 2, 3, 4].map((i) => { const t = (i * 72 + a) * Math.PI / 180; return `${x + Math.sin(t) * k},${y - Math.cos(t) * k}`; }).join(' L') + ' Z'} fill="#2a2a3a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />;
  return <g transform={T(b)}>
    {fuego && [[0, '#ff6a2a', 1], [0, '#ffd23f', 0.72]].map(([, c, k], i) => <path key={i} transform={`scale(${k})`} d={`M-190,60 Q-220,-120 ${-150 + Math.sin(f / 2) * 20},-330 Q-90,-230 -60,-260 Q-30,-400 ${20 + Math.sin(f / 1.7) * 24},-470 Q50,-300 90,-270 Q130,-300 ${170 + Math.sin(f / 2.3) * 16},-350 Q230,-120 190,60 Z`} fill={c as string} {...P} strokeWidth={i ? 0 : 13} />)}
    <clipPath id={id}><circle r={176} /></clipPath><circle r={180} fill="url(#bz-ba)" {...P} strokeWidth={14} />
    <g clipPath={`url(#${id})`} transform={`rotate(${r})`}>{pen(0, -150, 58, 180)}{pen(-150, -20, 54, 90)}{pen(150, -20, 54, -90)}{pen(-96, 144, 56, 40)}{pen(96, 144, 56, -40)}<path d="M-50,-110 L-100,-60 M50,-110 L100,-60 M-140,30 L-110,94 M140,30 L110,94 M-44,160 L44,160" stroke={INK} strokeWidth={9} /></g>
    <path d="M-120,-70 Q-90,-130 -30,-146" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
    {cara && <g><Ojitos y={-20} sep={52} r={42} tipo={ojos} piel="#eceef6" /><Boquita y={62} tipo={boca} w={42} /></g>}
  </g>;
};

const RX = 210, X0 = 540;
export const posG = (g: number, baja: number): [number, number] => [X0 + g * (140 - baja * 48), 985 + baja * 560];
const nervio = (g: number, baja: number) => { const [x, y] = posG(g, baja); return `M${X0},800 Q${X0 + g * 90},${830 + baja * 60} ${X0 + g * (128 - baja * 10)},${890 + baja * 230} T${x},${y - 60}`; };
/** Torso de frente en corte que llena la pantalla. baja 0 = junto a los riñones, 1 = en su lugar final */
export const TorsoMapa: React.FC<{ baja?: number; alarma?: number; panza?: number; pulso?: number; ojos?: Ojos; boca?: BocaP; nervios?: number; gemelos?: boolean; crece?: number; ojosR?: Ojos; acc?: React.ComponentProps<typeof Gemelo>['acc'] }> =
  ({ baja = 0, alarma = 0, panza = 0, pulso = -1, ojos = 'feliz', boca = 'sonrisa', nervios = 1, gemelos = true, crece = 1, ojosR = 'feliz', acc = 'ninguno' }) => {
    const f = useCurrentFrame(), v = 0.5 + 0.5 * Math.sin(f / 2);
    return <g>
      <path d="M100,-900 Q110,330 190,700 Q230,900 176,1140 Q130,1330 150,2900 L500,2900 L540,1760 L580,2900 L930,2900 Q950,1330 904,1140 Q850,900 890,700 Q970,330 980,-900 Z" fill="url(#bz-cu)" fillOpacity={0.55} stroke="#e8f4ff" strokeWidth={14} strokeLinejoin="round" />
      <path d="M300,1250 Q250,1330 300,1420 Q400,1500 540,1500 Q680,1500 780,1420 Q830,1330 780,1250 Q700,1330 540,1340 Q380,1330 300,1250 Z" fill="#f4ecd8" {...P} strokeWidth={12} opacity={0.75} />
      {Array.from({ length: 24 }).map((_, i) => i - 11).map((i) => <g key={i}><rect x={492} y={330 + i * 78} width={96} height={56} rx={20} fill="#f8f0dc" {...P} strokeWidth={9} /><path d={`M492,${358 + i * 78} l-38,16 M588,${358 + i * 78} l38,16`} stroke="#f8f0dc" strokeWidth={20} strokeLinecap="round" /></g>)}
      <path d="M540,-600 L540,1290" stroke="#ffd45a" strokeWidth={22} />
      {panza > 0 && <g><circle cx={540} cy={1010} r={300 + v * 30} fill="#ff3a3a" opacity={0.6 * panza} filter="url(#bz-gl)" />{[0, 1, 2].map((i) => <circle key={i} cx={540} cy={1010} r={80 + (((f * 5) + i * 90) % 270)} fill="none" stroke="#fff27a" strokeWidth={14} opacity={panza * (1 - (((f * 5) + i * 90) % 270) / 270)} />)}</g>}
      <Rinon x={X0 - RX} y={800} s={1.15} ojos={ojosR} /><g transform={`translate(${X0 + RX},800) scale(-1,1)`}><Rinon x={0} y={0} s={1.15} ojos={ojosR} /></g>
      {nervios > 0 && gemelos && [-1, 1].map((g) => <g key={g} opacity={nervios}>{alarma > 0 && <path d={nervio(g, baja)} stroke="#ff5a3a" strokeWidth={70} fill="none" opacity={alarma * (0.4 + 0.4 * v)} filter="url(#bz-gl)" />}<Ln d={nervio(g, baja)} w={24} c={alarma > 0.3 && v > 0.5 ? '#ff7a4a' : '#ffd45a'} />
        {pulso >= 0 && [0, 0.33, 0.66].map((k) => { const q = 1 - ((pulso + k) % 1), [x, y] = posG(g, baja), px = (1 - q) * (1 - q) * X0 + 2 * q * (1 - q) * (X0 + g * 130) + q * q * x, py = (1 - q) * (1 - q) * 800 + 2 * q * (1 - q) * (880 + baja * 130) + q * q * (y - 60); return <circle key={k} cx={px} cy={py} r={24} fill="#fff" {...P} strokeWidth={8} />; })}</g>)}
      <circle cx={X0} cy={800} r={30} fill="#ffd45a" {...P} strokeWidth={10} />
      {gemelos && [-1, 1].map((g) => { const [x, y] = posG(g, baja); return <Gemelo key={g} x={x} y={y} s={1.02 * crece} ojos={ojos} boca={boca} seed={g + 1} tiembla={alarma * 2} acc={acc} />; })}
    </g>;
  };

export const CableG: React.FC<{ d: string; w?: number; c?: string; pulso?: boolean }> = ({ d, w = 40, c = '#ffd45a', pulso = false }) => { const f = useCurrentFrame(); return <g><Ln d={d} w={w} c={c} />{pulso && <path d={d} fill="none" stroke="#fff" strokeWidth={w * 0.55} strokeLinecap="round" strokeDasharray={`${w * 0.7} ${w * 3}`} strokeDashoffset={-f * 16} />}</g>; };

/** Médula en corte: dos cables (panza a la izquierda, gemelos a la derecha) entran por la misma puerta; k 0-1 avance de la alarma */
export const MedulaT: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useCurrentFrame(), v = Math.sin(f / 2);
  return <g>
    <path d="M400,180 L680,180 L680,780 L400,780 Z" fill="url(#bz-md)" {...P} strokeWidth={14} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${440 + i * 66},180 L${440 + i * 66},760`} stroke="#c88a1a" strokeWidth={9} opacity={0.6} />)}
    <path d="M340,770 L740,770 L770,1000 L310,1000 Z" fill="#f8f0dc" {...P} strokeWidth={15} /><path d="M430,1004 L430,890 A110,100 0 0 1 650,890 L650,1004 Z" fill="#4a1a3a" {...P} strokeWidth={14} /><circle cx={540} cy={920} r={80} fill={v > 0 ? '#ff4a3a' : '#ffb03a'} opacity={0.8 * k} filter="url(#bz-gl)" />
    <CableG d="M230,1400 Q230,1130 440,1080 Q540,1050 520,900" w={48} c="#7ad0a0" /><CableG d="M850,1400 Q850,1130 640,1080 Q560,1050 560,900" w={48} pulso={k > 0} c={k > 0 && v > 0 ? '#ff7a4a' : '#ffd45a'} />
    {k > 0 && <path d="M540,760 L540,180" stroke="#fff" strokeWidth={34} strokeLinecap="round" strokeDasharray="60 90" strokeDashoffset={-0 + f * 22} opacity={0.9} />}
  </g>;
};

export const TelefonoP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; c?: string; suena?: boolean }> = ({ ojos = 'susto', boca = 'grande', c = '#e8404e', suena = true, ...b }) => {
  const f = useCurrentFrame(), v = suena ? Math.sin(f * 1.9) * 6 : 0;
  return <g transform={T({ ...b, r: (b.r ?? 0) + v * 0.5 })}><path d="M-180,170 Q-170,-40 -90,-70 L90,-70 Q170,-40 180,170 Q0,204 -180,170 Z" fill={c} {...P} strokeWidth={13} /><path d="M-130,120 Q-120,0 -70,-26" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.7} />
    <circle cy={66} r={86} fill="#fff4dc" {...P} strokeWidth={11} />{Array.from({ length: 10 }).map((_, i) => { const a = i * 0.56 + 2.5; return <circle key={i} cx={Math.cos(a) * 66} cy={66 + Math.sin(a) * 66} r={11} fill={INK} />; })}<Ojitos y={52} sep={24} r={21} tipo={ojos} piel="#fff4dc" /><Boquita y={92} tipo={boca} w={20} />
    <g transform={`translate(0,${-130 - Math.abs(v) * 5}) rotate(${v * 1.4})`}><path d="M-210,40 Q-224,-60 -120,-66 L120,-66 Q224,-60 210,40 L110,40 Q112,4 80,0 L-80,0 Q-112,4 -110,40 Z" fill={c} {...P} strokeWidth={13} /><path d="M-160,-28 Q-140,-44 -60,-44" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} /></g>
    {suena && [-1, 1].map((g) => [0, 1].map((i) => <path key={g + '' + i} d={`M${g * (250 + i * 44)},${-190 - i * 22} Q${g * (290 + i * 48)},-130 ${g * (250 + i * 44)},${-70 + i * 22}`} fill="none" stroke="#ffe45a" strokeWidth={16} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 3 + i))} />))}</g>;
};

export const HieloP: React.FC<Base & { toalla?: number; ojos?: Ojos; boca?: BocaP }> = ({ toalla = 1, ojos = 'feliz', boca = 'grande', ...b }) => {
  const f = useCurrentFrame();
  return <g transform={T(b)}><ellipse rx={330} ry={300} fill="#9ae4ff" opacity={0.45} filter="url(#bz-gl)" /><path d="M-50,-210 Q-90,-290 -30,-300 L40,-300 Q90,-290 50,-210 Q250,-190 250,30 Q250,220 0,226 Q-250,220 -250,30 Q-250,-190 -50,-210 Z" fill="url(#bz-hi)" {...P} strokeWidth={14} /><rect x={-66} y={-236} width={132} height={40} rx={18} fill="#ff5a6a" {...P} strokeWidth={10} />
    {[[-150, -60, -14], [120, -90, 18], [170, 40, -10], [-30, -120, 8]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y + Math.sin(f / 7 + i) * 5}) rotate(${r})`}><rect x={-42} y={-42} width={84} height={84} rx={16} fill="#fff" fillOpacity={0.75} {...P} strokeWidth={7} /><path d="M-24,-10 L-24,-24 L-8,-24" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
    <path d="M-206,-20 Q-196,-130 -110,-160" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /><Ojitos y={-10} sep={62} r={42} tipo={ojos} piel="#b0e4f8" />
    {toalla > 0 && <g transform={`translate(0,${(1 - toalla) * 300})`} opacity={toalla}><path d="M-292,70 Q0,150 292,70 L276,230 Q0,300 -276,230 Z" fill="#ff9ac0" {...P} strokeWidth={13} /><path d="M-286,120 Q0,200 286,120 M-280,176 Q0,250 280,176" stroke="#fff" strokeWidth={16} fill="none" /><path d="M150,104 L280,20 L330,120 L220,170 Z" fill="#ffb8d4" {...P} strokeWidth={12} /></g>}
    <Boquita y={52} tipo={boca} w={36} /></g>;
};

/** Barquito en tormenta: children va adentro (origen 0,0 = borda) */
export const Barquito: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame(), o = (y: number, k: number, v: number, c: string) => <path d={`M-200,${y} ` + Array.from({ length: 9 }).map((_, i) => { const x = -200 + i * 180 + Math.sin(f / v + k) * 40; return `Q${x + 45},${y - 90} ${x + 90},${y} T${x + 180},${y}`; }).join(' ') + ' L1500,2400 L-200,2400 Z'} fill={c} {...P} strokeWidth={13} />;
  return <g><rect x={-300} y={-300} width={1700} height={2700} fill="#2a4a5a" />{[[200, 560, 1.2], [820, 500, 1.4], [540, 620, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + Math.sin(f / 9 + i) * 16},${y}) scale(${s})`}><path d="M-170,40 Q-200,-40 -110,-50 Q-80,-130 10,-100 Q90,-130 110,-50 Q200,-40 170,40 Z" fill="#5a7a8a" {...P} strokeWidth={11} /></g>)}{Array.from({ length: 26 }).map((_, i) => { const p = ((f * 26 + rnd(i) * 1400) % 1400); return <path key={i} d={`M${rnd(i + 9) * 1180 - 40 - p * 0.15},${420 + p} l-10,56`} stroke="#b8e0f0" strokeWidth={9} strokeLinecap="round" opacity={0.7} />; })}
    {o(1330, 0, 7, '#3a9a8a')}<g transform={`translate(540,${1270 + Math.sin(f / 5) * 34}) rotate(${Math.sin(f / 6) * 13})`}>{children}<path d="M-350,0 L350,0 Q310,210 190,220 L-190,220 Q-310,210 -350,0 Z" fill="#b8642a" {...P} strokeWidth={15} /><path d="M-330,70 L330,70 M-290,140 L290,140" stroke="#7a3a14" strokeWidth={13} /><rect x={-372} y={-22} width={744} height={46} rx={20} fill="#e08a3a" {...P} strokeWidth={13} /></g>{o(1520, 2, 5, '#2a7a72')}{o(1690, 4, 8, '#1c5a58')}</g>;
};

export const Carrete: React.FC<Base & { ojos?: Ojos }> = ({ ojos = 'feliz', ...b }) => { const f = useCurrentFrame(); return <g transform={T(b)}><path d="M-210,250 L-60,-20 L60,-20 L210,250" stroke={INK} strokeWidth={44} fill="none" strokeLinejoin="round" /><path d="M-210,250 L-60,-20 L60,-20 L210,250" stroke="#4a5070" strokeWidth={24} fill="none" /><circle r={230} fill="#3a4060" {...P} strokeWidth={14} /><g transform={`rotate(${f * 7})`}>{[206, 176, 146].map((q) => <circle key={q} r={q} fill="none" stroke="#ff8a2a" strokeWidth={24} />)}{[206, 176, 146].map((q) => <circle key={q} r={q + 13} fill="none" stroke="#a84a0a" strokeWidth={5} strokeDasharray="60 12" />)}</g><circle r={120} fill="#ffd23f" {...P} strokeWidth={12} /><Ojitos y={-16} sep={42} r={32} tipo={ojos} piel="#ffd23f" /><Boquita y={42} tipo="grande" w={32} /></g>; };
export const Enchufe: React.FC<Base> = (b) => <g transform={T(b)}><path d="M-30,-116 L-30,-56 M30,-116 L30,-56" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M-30,-114 L-30,-56 M30,-114 L30,-56" stroke="#d8dce8" strokeWidth={14} strokeLinecap="round" /><path d="M-74,-64 L74,-64 L66,50 Q40,90 0,92 Q-40,90 -66,50 Z" fill="#ff8a2a" {...P} strokeWidth={12} /><path d="M-46,-36 L-40,30" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} /></g>;
export const Contacto: React.FC<Base & { prende?: number }> = ({ prende = 0, ...b }) => <g transform={T(b)}>{prende > 0 && <circle r={220} fill="#fff27a" opacity={0.7 * prende} filter="url(#bz-gl)" />}<rect x={-130} y={-150} width={260} height={300} rx={36} fill="#fffaf0" {...P} strokeWidth={13} /><rect x={-86} y={-104} width={172} height={208} rx={60} fill="#e4dccc" {...P} strokeWidth={9} /><rect x={-46} y={-56} width={22} height={60} rx={9} fill={INK} /><rect x={24} y={-56} width={22} height={60} rx={9} fill={INK} /><circle cy={56} r={16} fill={INK} /></g>;

export const CubetaB: React.FC<Base & { ojos?: Ojos; boca?: BocaP }> = ({ ojos = 'susto', boca = 'triste', ...b }) => <g transform={T(b)}><path d="M-190,-120 L190,-120 L146,180 Q0,214 -146,180 Z" fill="#3f8fe0" {...P} strokeWidth={14} /><ellipse cy={-120} rx={192} ry={46} fill="#1c3a6a" {...P} strokeWidth={13} /><path d="M-150,-60 L-122,130" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} /><path d="M-186,-110 Q0,120 186,-110" stroke={INK} strokeWidth={15} fill="none" /><Ojitos y={40} sep={52} r={34} tipo={ojos} piel="#3f8fe0" /><Boquita y={110} tipo={boca} w={32} /></g>;

/** Medidor de dolor semicircular; v 0-1 */
export const DolorMetro: React.FC<Base & { v: number }> = ({ v, ...b }) => { const f = useCurrentFrame(), a = -90 + v * 180 + (v > 0.9 ? Math.sin(f * 2.2) * 4 : 0), c = ['#7ed957', '#c8e04a', '#ffd23f', '#ff8a2a', '#e8303a'], q = (t: number, R: number) => `${-Math.cos(t * Math.PI) * R},${-Math.sin(t * Math.PI) * R}`; return <g transform={T(b)}><path d="M-370,50 A370,370 0 0 1 370,50 Z" fill="#fffaf0" {...P} strokeWidth={16} />{c.map((k, i) => <path key={k} d={`M${q(i / 5 + 0.008, 330)} A330,330 0 0 1 ${q((i + 1) / 5 - 0.008, 330)} L${q((i + 1) / 5 - 0.008, 220)} A220,220 0 0 0 ${q(i / 5 + 0.008, 220)} Z`} fill={k} {...P} strokeWidth={9} />)}<g transform={`rotate(${a})`}><path d="M-22,0 L0,-290 L22,0 Z" fill="#e8303a" {...P} strokeWidth={11} /></g><circle r={46} fill="#3a3a4c" {...P} strokeWidth={12} /></g>; };

export const SobreDir: React.FC<Base> = (b) => <g transform={T(b)}><rect x={-230} y={-150} width={460} height={300} rx={18} fill="#f4e4b8" {...P} strokeWidth={14} /><path d="M-230,-140 L0,30 L230,-140" fill="none" stroke={INK} strokeWidth={12} strokeLinejoin="round" /><rect x={130} y={-126} width={78} height={92} fill="#e8505b" {...P} strokeWidth={7} /><path d="M-190,70 L-60,70 M-190,106 L-100,106" stroke="#8a6a3a" strokeWidth={14} strokeLinecap="round" /><g transform="translate(60,90)"><path d="M0,40 Q-62,-30 -40,-66 Q0,-110 40,-66 Q62,-30 0,40 Z" fill="#e8303a" {...P} strokeWidth={9} /><circle cy={-46} r={18} fill="#fff" /></g></g>;

export const BebePanza: React.FC<{ s?: number }> = ({ s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(540,1080) scale(${s})`}><circle r={520} fill="#ff9a8a" opacity={0.5} filter="url(#bz-gl)" /><path d="M-430,-60 Q-420,-440 0,-450 Q420,-440 430,-60 Q420,400 0,470 Q-420,400 -430,-60 Z" fill="url(#bz-ut)" {...P} strokeWidth={18} /><path d="M-360,-60 Q-350,-376 0,-386 Q350,-376 360,-60 Q350,330 0,396 Q-350,330 -360,-60 Z" fill="#7a2a5a" opacity={0.45} /><Ln d={`M60,130 Q240,${220 + Math.sin(f / 8) * 20} 260,40 T330,-160`} w={30} c="#ffb0c0" />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-280 + rnd(i) * 560} cy={300 - ((f * 3 + rnd(i + 5) * 600) % 600)} r={10 + rnd(i + 2) * 14} fill="#fff" opacity={0.4} />)}<g transform={`translate(0,${Math.sin(f / 10) * 14}) rotate(${Math.sin(f / 16) * 5})`}><path d="M-60,20 Q-190,60 -170,200 Q-140,310 20,300 Q170,290 180,170 Q180,60 80,20 Z" fill={BEBE_R.piel} {...P} strokeWidth={14} /><Ln d="M120,180 Q190,300 60,300 Q-20,300 -60,270" w={62} c={BEBE_R.piel} /><ellipse cx={-84} cy={268} rx={50} ry={36} fill={BEBE_R.piel} {...P} strokeWidth={12} /><g transform="translate(-10,-110) scale(1.35)"><CabezaPersona r={BEBE_R} boca="sonrisa" dormido /></g><Ln d={`M110,70 Q150,${130 + Math.sin(f / 7) * 8} 40,120`} w={46} c={BEBE_R.piel} /></g><path d="M-370,-140 Q-330,-340 -160,-400" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.7} /></g>; };
export { Ln as LnB, Gota as GotaB };
