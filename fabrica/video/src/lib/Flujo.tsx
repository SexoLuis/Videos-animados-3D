/**
 * Piezas de «mancha-calzon» (24-dic-2026): prenda con carita y mancha clara, lavadora, tendedero, gotita de flujo, lactobacilo guardia,
 * ácido láctico, epitelio con flujo, escala de pH y macro de tela que pierde el color. Todo con metáforas, nada explícito.
 * Poner <DefsM /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd, lin } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { BocaP } from './Piezas';
import { Bacilo } from './Escenas2';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsM: React.FC = () => (
  <defs>
    <linearGradient id="mc-tela" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.28} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.3} /></linearGradient>
    <radialGradient id="mc-man"><stop offset="0" stopColor="#ffd9b0" /><stop offset="0.65" stopColor="#f0a878" /><stop offset="1" stopColor="#f0a878" stopOpacity={0.15} /></radialGradient>
    <radialGradient id="mc-flu" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#fff0d8" /><stop offset="1" stopColor="#e8c8a0" /></radialGradient>
    <radialGradient id="mc-aci" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#fff6a0" /><stop offset="0.55" stopColor="#ffd23f" /><stop offset="1" stopColor="#f08a1a" /></radialGradient>
    <linearGradient id="mc-met" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#dfe6f0" /><stop offset="1" stopColor="#a8b4c8" /></linearGradient>
    <radialGradient id="mc-agu" cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#c8f4ff" /><stop offset="1" stopColor="#2a8ad0" /></radialGradient>
    <radialGradient id="mc-cel" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#ffd8d8" /><stop offset="1" stopColor="#f08098" /></radialGradient>
    <linearGradient id="mc-ph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff3a3a" /><stop offset="0.28" stopColor="#ffa03a" /><stop offset="0.42" stopColor="#ffe04a" /><stop offset="0.5" stopColor="#6ad06a" /><stop offset="0.7" stopColor="#3a9ae0" /><stop offset="1" stopColor="#6a3ac0" /></linearGradient>
    <filter id="mc-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

const CAL = 'M-216,-128 Q0,-102 216,-128 L210,-30 Q96,6 68,122 Q0,156 -68,122 Q-96,6 -210,-30 Z';
/** Prenda alta con encaje, moño y carita. mancha 0-1 */
export const Calzon: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; mancha?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; cara?: boolean }> = ({ x, y, s = 1, r = 0, c = '#2c2640', mancha = 1, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], cara = true }) => {
  const id = 'cz' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const claro = mix(c, '#ffffff', 0.35);
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d={CAL} transform="translate(12,18)" fill="#000" opacity={0.3} />
      <defs><clipPath id={id}><path d={CAL} /></clipPath></defs>
      <path d={CAL} fill={c} stroke={INK} strokeWidth={18} strokeLinejoin="round" /><path d={CAL} fill={c} stroke={claro} strokeWidth={6} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        <path d={CAL} fill="url(#mc-tela)" />
        <path d="M-216,-96 Q0,-70 216,-96" fill="none" stroke={claro} strokeWidth={5} strokeDasharray="14 9" />
        {[-150, 150].map((k) => <path key={k} d={`M${k},-60 Q${k * 0.7},-20 ${k * 0.55},40`} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={8} strokeLinecap="round" />)}
        <path d="M-62,64 Q0,46 62,64" fill="none" stroke={claro} strokeWidth={4} strokeDasharray="8 7" />
        {mancha > 0 && <ellipse cx={0} cy={102} rx={50 * mancha} ry={34 * mancha} fill="url(#mc-man)" />}
      </g>
      {Array.from({ length: 13 }).map((_, i) => { const t = -204 + i * 34; return <circle key={i} cx={t} cy={-128 + 14 * (1 - (t / 216) ** 2)} r={11} fill={claro} stroke={INK} strokeWidth={4} />; })}
      <g transform="translate(0,-112)"><path d="M0,0 L-34,-20 L-34,20 Z M0,0 L34,-20 L34,20 Z" fill="#ff8ab0" {...P} strokeWidth={5} /><circle r={10} fill="#ff5a90" {...P} strokeWidth={5} /></g>
      {cara && <g><circle cx={-92} cy={-14} r={17} fill="#ff8ab0" opacity={0.7} /><circle cx={92} cy={-14} r={17} fill="#ff8ab0" opacity={0.7} /><Carota y={-36} ojos={ojos} boca={boca} mira={mira} c={c} /></g>}
    </g>
  );
};
/** Ojos y boca con halo claro para que se lean sobre tela oscura */
const Carota: React.FC<{ y: number; ojos: Ojos; boca: BocaP; mira: [number, number]; c: string }> = ({ y, ojos, boca, mira, c }) => {
  const id = 'ct' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return <g><defs><filter id={id} x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius={4} result="g" /><feFlood floodColor="#fff" /><feComposite in2="g" operator="in" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
    <g filter={`url(#${id})`}><Ojitos y={y} sep={40} r={29} tipo={ojos} mira={mira} piel={c} /><Boquita y={y + 48} tipo={boca} w={24} /></g></g>;
};

export const Pinza: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = '#ffd23f' }) => <g transform={`translate(${x},${y})`}><rect x={-13} y={-34} width={26} height={78} rx={8} fill={c} {...P} strokeWidth={5} /><line x1={-13} x2={13} y1={-6} y2={-6} stroke={INK} strokeWidth={5} /></g>;

/** Azotea con tendedero, tinacos y cielo de tarde */
export const Azotea: React.FC<{ cuerda?: number; children?: React.ReactNode }> = ({ cuerda = 640, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="mc-cie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a7ad0" /><stop offset="0.6" stopColor="#9ad8f4" /><stop offset="1" stopColor="#ffe0b0" /></linearGradient></defs>
      <rect x={-500} y={-400} width={2080} height={2800} fill="url(#mc-cie)" />
      <circle cx={900} cy={560} r={150} fill="#fff4b0" opacity={0.35} /><circle cx={900} cy={560} r={84} fill="#ffe05a" {...P} />
      {[[140, 540, 1], [620, 480, 0.7], [1000, 760, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + Math.sin(f / 50 + i) * 24},${y}) scale(${s})`}><path d="M-110,30 Q-130,-20 -70,-24 Q-50,-80 10,-56 Q70,-74 80,-18 Q130,-10 110,30 Z" fill="#fff" {...P} strokeWidth={5} /></g>)}
      {Array.from({ length: 11 }).map((_, i) => { const h = 190 + rnd(i) * 230; return <g key={i}><rect x={-420 + i * 176} y={1290 - h} width={168} height={h + 200} fill={['#e8a07a', '#f2c84a', '#8ac0d8', '#e88aa0'][i % 4]} {...P} strokeWidth={5} />{[0, 1].map((a) => [0, 1].map((b) => <rect key={a + '' + b} x={-392 + i * 176 + a * 64} y={1322 - h + b * 84} width={40} height={52} fill="#3a4a6a" stroke={INK} strokeWidth={4} />))}</g>; })}
      <rect x={-500} y={1270} width={2080} height={1200} fill="#c8704a" {...P} />
      {Array.from({ length: 9 }).map((_, r) => Array.from({ length: 11 }).map((_, k) => <rect key={r + '-' + k} x={-500 + k * 190 + (r % 2) * 95} y={1282 + r * 90} width={180} height={78} rx={6} fill="#d8845a" opacity={0.7} />))}
      <g transform="translate(960,1130)"><path d="M-100,150 L-100,-70 Q-90,-120 -40,-130 L-40,-160 L40,-160 L40,-130 Q90,-120 100,-70 L100,150 Z" fill="#2a2a36" {...P} /><path d="M-70,-50 L-70,120" stroke="#fff" strokeOpacity={0.3} strokeWidth={14} strokeLinecap="round" /></g>
      {cuerda > 0 && <path d={`M-500,${cuerda - 30} Q540,${cuerda + 34} 1580,${cuerda - 30}`} fill="none" stroke={INK} strokeWidth={11} />}
      {cuerda > 0 && <path d={`M-500,${cuerda - 30} Q540,${cuerda + 34} 1580,${cuerda - 30}`} fill="none" stroke="#f4f1ea" strokeWidth={5} />}
      {children}
    </g>
  );
};

/** Lavadora de carga frontal con carita. (0,0) = centro */
export const Lavadora: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; gira?: number; aureola?: boolean }> = ({ x, y, s = 1, ojos = 'normal', boca = 'triste', gira = 1, aureola = false }) => {
  const f = useCurrentFrame();
  const v = Math.sin(f * 1.9) * 3 * gira;
  return (
    <g transform={`translate(${x + v},${y}) scale(${s})`}>
      <ellipse cx={0} cy={318} rx={290} ry={34} fill="#000" opacity={0.3} />
      {aureola && <g><ellipse cx={0} cy={-370 + Math.sin(f / 7) * 8} rx={130} ry={30} fill="none" stroke={INK} strokeWidth={30} /><ellipse cx={0} cy={-370 + Math.sin(f / 7) * 8} rx={130} ry={30} fill="none" stroke="#ffd23f" strokeWidth={18} /></g>}
      <rect x={-250} y={-310} width={500} height={620} rx={40} fill="url(#mc-met)" {...P} strokeWidth={10} />
      <path d="M-250,-190 L250,-190" stroke={INK} strokeWidth={6} /><rect x={-220} y={-284} width={150} height={66} rx={14} fill="#c8d4e4" {...P} strokeWidth={5} /><circle cx={160} cy={-250} r={30} fill="#ff8ab0" {...P} strokeWidth={5} /><path d="M160,-250 l14,-20" stroke={INK} strokeWidth={6} strokeLinecap="round" /><circle cx={80} cy={-250} r={14} fill="#7ed957" {...P} strokeWidth={4} /><circle cx={34} cy={-250} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
      <Ojitos y={-128} sep={62} r={36} tipo={ojos} piel="#dfe6f0" /><Boquita y={-76} tipo={boca} w={32} />
      <circle cy={110} r={168} fill="#8a98b0" {...P} strokeWidth={10} /><circle cy={110} r={132} fill="url(#mc-agu)" {...P} strokeWidth={7} />
      <g transform={`translate(0,110) rotate(${f * 9 * gira})`}>{[['#2c2640', 0], ['#ff8ab0', 120], ['#ffd23f', 240]].map(([c, a]) => <path key={a} transform={`rotate(${a}) translate(0,-56)`} d="M-44,-20 Q0,-44 44,-20 Q50,20 10,30 Q-40,36 -44,-20 Z" fill={c as string} {...P} strokeWidth={5} />)}</g>
      {Array.from({ length: 9 }).map((_, i) => { const a = i * 0.7 + f / 14; return <circle key={i} cx={Math.cos(a) * (50 + rnd(i) * 66)} cy={110 + Math.sin(a) * (50 + rnd(i) * 66)} r={8 + rnd(i + 4) * 9} fill="#fff" opacity={0.75} />; })}
      <path d="M-94,70 Q-76,14 -20,6" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** Gotita de flujo (crema) con carita, tinte opcional */
export const Flujin: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; medalla?: boolean; antifaz?: boolean }> = ({ x, y, s = 1, r = 0, c, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], medalla = false, antifaz = false }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5) * 0.03;
  const d = 'M0,-190 C50,-90 150,-30 150,70 A150,140 0 0 1 -150,70 C-150,-30 -50,-90 0,-190 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * (1 + w)},${s * (1 - w)})`}>
      <ellipse cx={0} cy={214} rx={130} ry={20} fill="#000" opacity={0.25} />
      <path d={d} fill={c ?? 'url(#mc-flu)'} {...P} strokeWidth={10} />
      {c && <path d={d} fill="url(#mc-tela)" />}
      <path d="M-98,60 Q-96,-6 -46,-56" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.9} /><circle cx={-92} cy={100} r={11} fill="#fff" opacity={0.9} />
      <ellipse cx={-92} cy={82} rx={22} ry={13} fill="#ff9a9a" opacity={0.7} /><ellipse cx={92} cy={82} rx={22} ry={13} fill="#ff9a9a" opacity={0.7} />
      {antifaz && <path d="M-112,14 Q-56,-12 0,20 Q56,-12 112,14 L106,72 Q54,86 0,58 Q-54,86 -106,72 Z" fill={INK} />}
      <Ojitos y={40} sep={48} r={32} tipo={ojos} mira={mira} piel={c ?? '#fff0d8'} /><Boquita y={100} tipo={boca} w={30} />
      {medalla && <g transform="translate(0,176)"><path d="M-40,-46 L0,0 L40,-46" fill="none" stroke="#e8323c" strokeWidth={18} /><circle cy={16} r={38} fill="#ffd23f" {...P} /><path d="M-15,16 l11,12 l20,-25" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
  );
};

/** Lactobacilo guardia de antro: lentes oscuros, audífono y moño */
export const Guardia: React.FC<{ x: number; y: number; s?: number; baila?: number; seed?: number; boca?: BocaP; c?: string; brazos?: 'cruzados' | 'alto' }> = ({ x, y, s = 1, baila = 0, seed = 0, boca = 'plana', c = '#5ad0a0', brazos = 'cruzados' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={108} rx={70} ry={12} fill="#000" opacity={0.3} />
    <Bacilo x={0} y={0} c={c} boca={boca as 'plana'} baila={baila} seed={seed} />
    <path d="M-50,-34 L50,-34 L46,-6 Q26,8 6,-8 L0,-16 L-6,-8 Q-26,8 -46,-6 Z" fill="#12101a" {...P} strokeWidth={4} /><path d="M-36,-26 L-22,-26 M14,-26 L28,-26" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <path d="M50,-20 q14,20 0,38 q-10,12 2,22" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <path d="M0,46 L-22,34 L-22,58 Z M0,46 L22,34 L22,58 Z" fill="#e8323c" {...P} strokeWidth={4} />
    {brazos === 'cruzados' ? <g fill="none" strokeLinecap="round"><path d="M-48,60 Q-10,88 34,70 M48,60 Q10,92 -34,74" stroke={INK} strokeWidth={20} /><path d="M-48,60 Q-10,88 34,70 M48,60 Q10,92 -34,74" stroke={c} strokeWidth={10} /></g>
      : <g fill="none" strokeLinecap="round"><path d="M50,40 L112,10 M-50,40 L-70,84" stroke={INK} strokeWidth={22} /><path d="M50,40 L112,10 M-50,40 L-70,84" stroke={c} strokeWidth={11} /><circle cx={118} cy={6} r={20} fill={c} {...P} strokeWidth={5} /></g>}
  </g>
);

/** Ácido láctico: bolita ámbar */
export const Acido: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; cara?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', cara = true }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,20 L-84,52 M40,20 L84,52 M0,-46 L0,-88" stroke={INK} strokeWidth={22} /><path d="M-40,20 L-84,52 M40,20 L84,52 M0,-46 L0,-88" stroke="#fff4d0" strokeWidth={10} />
    {[[-90, 58, '#ff6a5a'], [90, 58, '#ff6a5a'], [0, -94, '#fff']].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={25} fill={c as string} {...P} strokeWidth={6} />)}
    <circle r={58} fill="url(#mc-aci)" {...P} strokeWidth={7} /><path d="M-36,-18 Q-30,-40 -6,-44" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    {cara && <g><Ojitos y={-4} sep={21} r={15} tipo={ojos} piel="#ffd23f" /><Boquita y={24} tipo={boca} w={15} /></g>}
  </g>
);

/** Interior: epitelio en capas (abajo) bañado de flujo. y0 = superficie del epitelio */
export const Mucosa: React.FC<{ y0?: number; children?: React.ReactNode }> = ({ y0 = 1300, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="mc-flui" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a2a5a" /><stop offset="0.45" stopColor="#d06a8a" /><stop offset="1" stopColor="#ffc8b8" /></linearGradient></defs>
      <rect x={-600} y={-500} width={2280} height={3000} fill="url(#mc-flui)" />
      {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={-100 + rnd(i) * 1280 + Math.sin(f / 30 + i) * 20} cy={440 + rnd(i + 6) * 800} rx={60 + rnd(i + 2) * 90} ry={14 + rnd(i + 3) * 14} fill="#fff" opacity={0.1} transform={`rotate(-8,540,900)`} />)}
      {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 13 }).map((_, k) => { const x = -240 + k * 130 + (r % 2) * 65, y = y0 + 34 + r * 96, h = 40 + r * 7; return <g key={r + '-' + k}><ellipse cx={x} cy={y + Math.sin(f / 16 + k) * 3} rx={72} ry={h} fill="url(#mc-cel)" stroke="#a03050" strokeWidth={6} /><ellipse cx={x} cy={y + 4} rx={18} ry={13} fill="#a83a7a" stroke="#701a4a" strokeWidth={4} /><path d={`M${x - 46},${y - h * 0.35} q24,-14 46,-12`} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={6} strokeLinecap="round" /></g>; }))}
      {children}
    </g>
  );
};

/** Escala de pH de 0 a 14 (x0..x1). v = valor marcado */
export const EscalaPH: React.FC<{ y: number; v: number; t?: number }> = ({ y, v, t = 1 }) => {
  const X = (p: number) => 110 + (p / 14) * 860;
  return (
    <g>
      <rect x={84} y={y - 66} width={912} height={132} rx={66} fill="#000" opacity={0.3} transform="translate(8,14)" />
      <rect x={84} y={y - 66} width={912} height={132} rx={66} fill="url(#mc-ph)" {...P} strokeWidth={11} /><path d={`M140,${y - 36} L930,${y - 36}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={13} strokeLinecap="round" />
      {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((p) => <g key={p}><line x1={X(p)} x2={X(p)} y1={y + 24} y2={y + 60} stroke={INK} strokeWidth={6} /><text x={X(p)} y={y + 128} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{p}</text></g>)}
      <rect x={X(3.8)} y={y - 82} width={X(4.5) - X(3.8)} height={164} rx={14} fill="none" stroke="#fff" strokeWidth={9} opacity={t} />
      <path d={`M${X(v)},${y - 84} l-46,-84 l92,0 Z`} fill="#ff5aa0" {...P} strokeWidth={9} />
    </g>
  );
};

/** Vaso o gota con iones de acidez (+). n = cuántos */
export const Iones: React.FC<{ x: number; y: number; w: number; h: number; n: number; seed?: number; t?: number }> = ({ x, y, w, h, n, seed = 0, t = 1 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: Math.floor(n * t) }).map((_, i) => { const a = x + (rnd(i + seed) - 0.5) * w + Math.sin(f / 8 + i) * 8, b = y + (rnd(i * 3 + seed + 5) - 0.5) * h + Math.cos(f / 9 + i * 2) * 8; return <g key={i} transform={`translate(${a},${b})`}><circle r={21} fill="url(#mc-aci)" {...P} strokeWidth={5} /><path d="M-10,0 L10,0 M0,-10 L0,10" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>; })}</g>;
};

/** Macro de tela tejida. robo 0-1: el centro pierde color; (cx,cy) centro de la mancha */
export const TelaMacro: React.FC<{ c?: string; robo?: number; cx?: number; cy?: number; R?: number }> = ({ c = '#34305a', robo = 0, cx = 540, cy = 1080, R = 430 }) => {
  const T = 118;
  return (
    <g>
      <rect x={-500} y={-400} width={2080} height={2800} fill={mix(c, '#000000', 0.6)} />
      {Array.from({ length: 19 }).map((_, r) => Array.from({ length: 13 }).map((_, k) => {
        const x = -200 + k * T, y = 60 + r * T, d = Math.hypot(x - cx, y - cy) / R, q = robo * Math.max(0, Math.min(1, 1.5 - d * 1.25 + rnd(r * 13 + k) * 0.25));
        const col = mix(c, '#f6bd90', q), h = (r + k) % 2 === 0, W = h ? T + 26 : T - 28, H = h ? T - 28 : T + 26;
        return <g key={r + '-' + k} transform={`translate(${x},${y})`}><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={40} fill={col} stroke={mix(col, '#000000', 0.6)} strokeWidth={6} />
          {[-0.24, 0, 0.24].map((j) => h ? <path key={j} d={`M${-W * 0.36},${H * j + 6} Q0,${H * j - 10} ${W * 0.36},${H * j + 6}`} fill="none" stroke={mix(col, '#ffffff', 0.3)} strokeWidth={5} strokeLinecap="round" /> : <path key={j} d={`M${W * j + 6},${-H * 0.36} Q${W * j - 10},0 ${W * j + 6},${H * 0.36}`} fill="none" stroke={mix(col, '#ffffff', 0.18)} strokeWidth={5} strokeLinecap="round" />)}</g>;
      }))}
    </g>
  );
};

/** Partícula de tinte con carita */
export const Tinte: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: Ojos }> = ({ x, y, s = 1, c = '#5a50b0', ojos = 'susto' }) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-44,-20 L0,-52 L46,-22 L42,32 L-4,54 L-46,28 Z" fill={c} {...P} strokeWidth={7} /><path d="M-30,-16 L-2,-36" stroke="#fff" strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" /><Ojitos y={-2} sep={17} r={14} tipo={ojos} piel={c} /><Boquita y={24} tipo="o" w={14} /></g>;

/** Entrada de antro con cadena, alfombra y letrero de neón (corazón) */
export const Antro: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame(), on = 0.75 + 0.25 * Math.sin(f / 3);
  return (
    <g>
      <DefsM />
      <rect x={-400} y={-300} width={1880} height={2600} fill="#2a1450" />
      {Array.from({ length: 14 }).map((_, r) => Array.from({ length: 12 }).map((_, k) => <rect key={r + '-' + k} x={-400 + k * 160 + (r % 2) * 80} y={300 + r * 80} width={150} height={70} rx={6} fill="#3a1e68" />))}
      <circle cx={540} cy={560} r={200} fill="#ff5aa0" opacity={0.35 * on} filter="url(#mc-bl)" />
      <path transform="translate(540,545) scale(0.62)" d="M0,130 C-160,20 -190,-60 -130,-120 C-80,-160 -20,-130 0,-80 C20,-130 80,-160 130,-120 C190,-60 160,20 0,130 Z" fill="none" stroke="#ff8ac8" strokeWidth={30} opacity={on} /><path transform="translate(540,545) scale(0.62)" d="M0,130 C-160,20 -190,-60 -130,-120 C-80,-160 -20,-130 0,-80 C20,-130 80,-160 130,-120 C190,-60 160,20 0,130 Z" fill="none" stroke="#fff" strokeWidth={10} />
      <path d="M290,1430 L290,860 Q290,690 540,690 Q790,690 790,860 L790,1430 Z" fill="#12081e" {...P} strokeWidth={14} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M540,760 L${330 + k * 130 + Math.sin(f / 7 + k) * 50},1430 L${400 + k * 130 + Math.sin(f / 7 + k) * 50},1430 Z`} fill={['#ff5aa0', '#6ec8ff', '#ffd23f', '#7ed957'][k]} opacity={0.4} />)}
      <rect x={-400} y={1430} width={1880} height={900} fill="#1a0c30" {...P} /><path d="M330,1430 L750,1430 L960,2300 L120,2300 Z" fill="#d0203a" {...P} />
      {children}
      {[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 400},1420)`}><rect x={-13} y={-190} width={26} height={230} rx={10} fill="#ffd23f" {...P} /><circle cy={-200} r={26} fill="#ffe88a" {...P} /><ellipse cy={44} rx={56} ry={16} fill="#d0a020" {...P} /></g>)}
    </g>
  );
};

/** Bote de basura */
export const Bote: React.FC<{ x: number; y: number; s?: number; abre?: number }> = ({ x, y, s = 1, abre = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={230} rx={210} ry={26} fill="#000" opacity={0.3} />
    <path d="M-180,-150 L180,-150 L146,220 L-146,220 Z" fill="url(#mc-met)" {...P} strokeWidth={10} />{[-90, -30, 30, 90].map((k) => <path key={k} d={`M${k},-110 L${k * 0.82},190`} stroke={INK} strokeOpacity={0.4} strokeWidth={10} strokeLinecap="round" />)}
    <ellipse cy={-150} rx={184} ry={34} fill="#2a2a36" {...P} strokeWidth={9} />
    <g transform={`translate(-190,-160) rotate(${-68 * abre})`}><path d="M0,0 Q190,-70 380,0 Z" fill="url(#mc-met)" {...P} strokeWidth={9} /><rect x={160} y={-62} width={60} height={24} rx={10} fill="#a8b4c8" {...P} /></g></g>
);

export const contar = (f: number, a: number, b: number, n: number) => Math.floor(lin(f, [a, b], [0, n]));
