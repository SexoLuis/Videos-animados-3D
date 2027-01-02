/**
 * Tropa (2-ene-2027, «mocos-verdes»): NeutroP (neutrófilo = soldado con casco, núcleo de lóbulos y gránulos verdes; `brazos` saluda/firme/arriba/carga, `caido`, `sinCasco`, `marcha`), VirusV (virus con picos; `lentes`, `maleta`),
 * EnzimaV (mieloperoxidasa con su hierro; `verde` 0-1, `brazos`), AntibioP (cápsula de antibiótico; `espada`, `capa`), LapidaT (lápida-pañuelo con casco encima), VelaT (vela de memorial) y BanderaT. Poner <DefsTr /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
type Cara = { ojos?: Ojos; boca?: BocaP; mira?: [number, number] };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 20} /><path d={d} stroke={c} strokeWidth={w} /></g>;
const Equis: React.FC<{ y?: number; sep?: number; k?: number }> = ({ y = 0, sep = 54, k = 24 }) => <g stroke={INK} strokeWidth={14} strokeLinecap="round">{[-1, 1].map((g) => <path key={g} d={`M${g * sep - k},${y - k} l${2 * k},${2 * k} M${g * sep + k},${y - k} l${-2 * k},${2 * k}`} />)}</g>;

export const DefsTr: React.FC = () => (
  <defs>
    <radialGradient id="tr-ne" cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#d6e2ff" /><stop offset="1" stopColor="#8a9ee0" /></radialGradient>
    <linearGradient id="tr-ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ab04a" /><stop offset="1" stopColor="#4a6a22" /></linearGradient>
    <radialGradient id="tr-vi" cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#ffb0a0" /><stop offset="0.5" stopColor="#f0505a" /><stop offset="1" stopColor="#8a1440" /></radialGradient>
    <radialGradient id="tr-fe" cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#ffe0b0" /><stop offset="0.5" stopColor="#e87a2a" /><stop offset="1" stopColor="#8a3208" /></radialGradient>
    <linearGradient id="tr-la" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f8ff" /><stop offset="1" stopColor="#a8b4cc" /></linearGradient>
    <filter id="tr-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="30" /></filter>
  </defs>
);

export const CascoT: React.FC<Base> = (b) => <g transform={T(b)}><path d="M-146,20 Q-144,-120 0,-126 Q144,-120 146,20 Z" fill="url(#tr-ca)" {...P} strokeWidth={14} /><path d="M-176,26 Q0,-22 176,26 L164,54 Q0,10 -164,54 Z" fill="#5a7a2a" {...P} strokeWidth={12} /><path d="M-104,-22 Q-92,-80 -36,-96" stroke="#fff" strokeOpacity={0.6} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M0,-86 l11,24 26,3 -19,18 5,26 -23,-13 -23,13 5,-26 -19,-18 26,-3 Z" fill="#fff" {...P} strokeWidth={7} /></g>;

/** Neutrófilo; (0,0) = centro, radio ≈ 170, pies en y≈300 */
export const NeutroP: React.FC<Base & Cara & { brazos?: 'saluda' | 'firme' | 'arriba' | 'carga'; caido?: boolean; sinCasco?: boolean; patas?: boolean; marcha?: number; nucleo?: boolean; seed?: number; tinte?: number }> = ({ brazos = 'firme', caido = false, sinCasco = false, patas = true, marcha = 0, nucleo = true, seed = 0, tinte = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4 + seed), m = Math.sin(f / 3 + seed) * marcha, c = mix('#c4d4ff', '#a8e04a', tinte);
  const A = { saluda: ['M-150,50 Q-230,110 -196,190', 'M146,30 Q290,20 168,-70'], firme: ['M-150,50 Q-230,110 -196,190', 'M150,50 Q230,110 196,190'], arriba: [`M-150,20 Q-250,-30 ${-240 + w * 16},-150`, `M150,20 Q250,-30 ${240 + w * 16},-150`], carga: ['M-140,70 Q-190,170 -70,180', 'M140,70 Q190,170 70,180'] }[brazos];
  return <g transform={T(b)}>{!caido && <ellipse cy={312} rx={170} ry={24} fill="#000" opacity={0.3} />}
    {patas && [-1, 1].map((g) => <g key={g} transform={`translate(0,${g * m * 26})`}><Ln d={`M${g * 64},140 L${g * 72},270`} w={30} c={c} /><path d={`M${g * 72 - 54},304 q0,-50 52,-50 q62,0 62,50 Z`} fill="#4a3424" {...P} strokeWidth={11} /></g>)}
    {(brazos !== 'carga') && A.map((d, i) => <Ln key={i} d={d} w={30} c={c} />)}
    <g transform={`scale(${1 + w * 0.015},${1 - w * 0.015})`}>{Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * 6.283, q = 146 + Math.sin(f / 7 + i * 2) * 7; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={42} fill={c} {...P} strokeWidth={14} />; })}<circle r={154} fill="url(#tr-ne)" />{tinte > 0 && <circle r={154} fill="#a8e04a" opacity={tinte * 0.7} />}
      {nucleo && <g opacity={0.9}><path d="M-86,92 Q-30,120 0,92 Q40,70 88,96" stroke="#6a4ac0" strokeWidth={24} fill="none" />{[[-84, 92, 38], [0, 96, 34], [84, 94, 38]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#8a6ae0" {...P} strokeWidth={8} /><ellipse cx={x - 10} cy={y - 12} rx={11} ry={7} fill="#fff" opacity={0.6} /></g>)}</g>}
      {[[-118, 20], [-126, -24], [120, 14], [128, -30], [-60, 44], [60, 42]].map(([x, y], i) => <circle key={i} cx={x + Math.sin(f / 6 + i) * 4} cy={y} r={13} fill="#5ad04a" {...P} strokeWidth={6} />)}</g>
    {caido ? <><Equis y={-20} /><path d="M-26,42 Q0,24 26,42" stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" /></> : <><Ojitos y={-24} sep={54} r={42} tipo={ojos} mira={mira} piel="#d6e2ff" /><Boquita y={42} tipo={boca} w={36} /></>}
    {!sinCasco && <CascoT x={0} y={-98} s={1.02} />}
    {brazos === 'saluda' && <Ln d={A[1]} w={30} c={c} />}{brazos === 'carga' && <>{A.map((d, i) => <Ln key={i} d={d} w={30} c={c} />)}<CascoT x={0} y={200} s={0.7} /></>}
  </g>;
};

/** Virus con picos; (0,0) = centro, radio ≈ 170 */
export const VirusV: React.FC<Base & Cara & { lentes?: boolean; seed?: number; brazos?: boolean }> = ({ lentes = false, seed = 0, brazos = false, ojos = 'enojo', boca = 'grande', mira = [0, 0], ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4 + seed);
  return <g transform={T(b)}><g transform={`rotate(${Math.sin(f / 11 + seed) * 14})`}>{Array.from({ length: 11 }).map((_, i) => <g key={i} transform={`rotate(${i * 32.7})`}><path d="M0,-120 L0,-196" stroke={INK} strokeWidth={34} /><path d="M0,-120 L0,-196" stroke="#f0707a" strokeWidth={16} /><circle cy={-204} r={28} fill="#ffb03a" {...P} strokeWidth={11} /><circle cx={-8} cy={-212} r={8} fill="#fff" opacity={0.8} /></g>)}</g>
    {brazos && [-1, 1].map((g) => <Ln key={g} d={`M${g * 120},40 Q${g * 250},40 ${g * 260},${-60 + w * 20}`} w={26} c="#f0505a" />)}
    <circle r={138} fill="url(#tr-vi)" {...P} strokeWidth={15} /><path d="M-96,-40 Q-80,-94 -28,-108" stroke="#fff" strokeOpacity={0.8} strokeWidth={18} fill="none" strokeLinecap="round" />{[[-70, 78, 15], [76, 74, 19], [88, -50, 12]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8a1440" opacity={0.55} />)}
    {lentes ? <g><path d="M-112,-50 L-10,-50 L-18,6 Q-60,26 -102,4 Z M10,-50 L112,-50 L102,4 Q60,26 18,6 Z" fill="#1a1a2a" {...P} strokeWidth={9} /><path d="M-20,-38 L20,-38" stroke={INK} strokeWidth={14} /><path d="M-92,-34 l32,0 M32,-34 l32,0" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g> : <Ojitos y={-20} sep={50} r={40} tipo={ojos} mira={mira} piel="#f0505a" />}<Boquita y={58} tipo={boca} w={42} /></g>;
};

/** Mieloperoxidasa: enzima con su grupo hemo (anillo) y un átomo de hierro al centro; (0,0) = centro, ≈ 480 de ancho */
export const EnzimaV: React.FC<Base & Cara & { verde?: number; brazos?: boolean; fe?: number }> = ({ verde = 1, brazos = false, fe = 1, ojos = 'feliz', boca = 'grande', mira = [0, 0], ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5), c = mix('#c8ccd8', '#58cc3a', verde), id = 'en' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return <g transform={T(b)}><defs><radialGradient id={id} cx="36%" cy="24%" r="90%"><stop offset="0" stopColor={mix(c, '#ffffff', 0.7)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={mix(c, '#0a3a1a', 0.55)} /></radialGradient></defs>
    {verde > 0.6 && <circle r={330} fill="#b0ff5a" opacity={(verde - 0.6) * (1 + 0.2 * Math.sin(f / 4))} filter="url(#tr-bl)" />}
    {brazos && [-1, 1].map((g) => <Ln key={g} d={`M${g * 210},0 Q${g * 320},-20 ${g * 310},${-150 + w * 24 * g}`} w={34} c={c} />)}
    <path d={`M-60,-230 Q20,-290 110,-226 Q230,-236 240,-110 Q320,-20 236,70 Q250,210 110,214 Q20,290 -80,216 Q-220,226 -230,90 Q-320,0 -236,-100 Q-210,-236 -60,-230 Z`} fill={`url(#${id})`} {...P} strokeWidth={16} /><path d="M-190,-70 Q-170,-170 -70,-186" stroke="#fff" strokeOpacity={0.85} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M150,-160 q40,10 46,60 M176,120 q-20,40 -66,44 M-196,80 q10,50 50,70" stroke={INK} strokeOpacity={0.35} strokeWidth={12} fill="none" strokeLinecap="round" />
    <Ojitos y={-112} sep={64} r={48} tipo={ojos} mira={mira} piel={c} /><Boquita y={-38} tipo={boca} w={42} />
    <g transform="translate(0,104)" opacity={fe}><circle r={96} fill="#12301a" opacity={0.55} />{[45, 135, 225, 315].map((a) => <g key={a} transform={`rotate(${a + Math.sin(f / 14) * 6})`}><path d="M0,-28 L0,-60" stroke="#fff" strokeWidth={9} /><path d="M0,-94 L24,-76 L15,-50 L-15,-50 L-24,-76 Z" fill="#ffd23f" {...P} strokeWidth={8} /></g>)}<circle r={44 + Math.sin(f / 4) * 2} fill="url(#tr-fe)" {...P} strokeWidth={11} /><text y={16} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke">Fe</text></g></g>;
};

/** Cápsula de antibiótico; (0,0) = centro, ≈ 260×440, pies en y≈330 */
export const AntibioP: React.FC<Base & Cara & { espada?: boolean; golpe?: number; capa?: boolean }> = ({ espada = false, golpe = 0, capa = false, ojos = 'enojo', boca = 'grande', mira = [0, 0], ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4) * 14;
  return <g transform={T(b)}><ellipse cy={338} rx={160} ry={22} fill="#000" opacity={0.3} />{capa && <path d={`M-100,-60 Q-250,120 ${-230 + w},270 Q-100,230 0,260 Q100,230 ${230 + w},270 Q250,120 100,-60 Z`} fill="#3f7fe0" {...P} strokeWidth={13} />}{[-1, 1].map((g) => <g key={g}><Ln d={`M${g * 56},200 L${g * 60},306`} w={30} c="#ff8a4a" /></g>)}<Ln d={`M-124,30 Q-220,90 ${-190 + w},170`} w={28} c="#ff8a4a" />
    <path d="M-130,0 L-130,-110 A130,130 0 0 1 130,-110 L130,0 Z" fill="#fff" {...P} strokeWidth={15} /><path d="M-130,0 L-130,100 A130,130 0 0 0 130,100 L130,0 Z" fill="#ff6a2a" {...P} strokeWidth={15} /><path d="M-92,150 L-92,-110 Q-90,-180 -40,-198" stroke="#fff" strokeOpacity={0.75} strokeWidth={18} fill="none" strokeLinecap="round" /><Ojitos y={-90} sep={50} r={40} tipo={ojos} mira={mira} piel="#fff" /><Boquita y={-20} tipo={boca} w={36} />
    <path d="M-22,60 h44 v36 h36 v44 h-36 v36 h-44 v-36 h-36 v-44 h36 Z" transform="translate(0,-14)" fill="#fff" {...P} strokeWidth={10} />
    <Ln d={espada ? 'M124,30 Q200,30 220,-20' : `M124,30 Q220,90 ${190 - w},170`} w={28} c="#ff8a4a" />{espada && <g transform={`translate(224,-30) rotate(${20 + golpe * 62})`}><path d="M-20,-20 L-20,-230 L0,-274 L20,-230 L20,-20 Z" fill="#e8f0fa" {...P} strokeWidth={12} /><rect x={-60} y={-28} width={120} height={28} rx={12} fill="#ffc83a" {...P} strokeWidth={11} /><rect x={-15} y={0} width={30} height={62} rx={11} fill="#8a4a2a" {...P} strokeWidth={10} /></g>}</g>;
};

/** Lápida hecha de pañuelo; base en y=0 */
export const LapidaT: React.FC<Base & { flor?: boolean }> = ({ flor = true, ...b }) => <g transform={T(b)}><ellipse cy={6} rx={170} ry={26} fill="#000" opacity={0.35} /><path d="M-130,0 L-130,-210 Q-130,-330 0,-330 Q130,-330 130,-210 L130,0 Z" fill="url(#tr-la)" {...P} strokeWidth={14} /><path d="M-98,-60 L-98,-204 Q-96,-290 -24,-298" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-70,-120 Q-76,-154 -50,-160 Q-56,-204 0,-208 Q56,-204 50,-160 Q76,-154 70,-120 Q0,-92 -70,-120 Z" fill="#8ccf3a" {...P} strokeWidth={11} /><CascoT x={0} y={-326} s={0.78} />{flor && [-70, 0, 70].map((x, i) => <g key={x} transform={`translate(${x},${-10})`}><path d="M0,10 L0,-34" stroke="#3a8a3a" strokeWidth={10} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 15} cy={-44 + Math.sin(a / 57.3) * 15} r={12} fill={['#ff8ac0', '#fff', '#ffb03a'][i]} {...P} strokeWidth={5} />)}<circle cy={-44} r={9} fill="#ffd23f" /></g>)}</g>;

export const VelaT: React.FC<Base> = (b) => { const f = useCurrentFrame(), w = Math.sin(f / 3) * 5; return <g transform={T(b)}><circle cy={-170} r={130} fill="#ffc83a" opacity={0.4 + 0.08 * Math.sin(f / 3)} filter="url(#tr-bl)" /><rect x={-36} y={-110} width={72} height={110} rx={12} fill="#fff6e0" {...P} strokeWidth={11} /><path d={`M0,-114 Q-34,-140 ${w},-206 Q36,-140 0,-114 Z`} fill="#ffb02a" {...P} strokeWidth={9} /></g>; };

export const BanderaT: React.FC<Base> = (b) => { const f = useCurrentFrame(), w = Math.sin(f / 4) * 18; return <g transform={T(b)}><path d="M0,0 L0,-460" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M0,0 L0,-460" stroke="#c87a3a" strokeWidth={16} strokeLinecap="round" /><path d={`M8,-450 Q80,${-490 + w} 150,-450 Q210,${-410 - w} 270,-440 L270,-280 Q210,${-250 - w} 150,-290 Q80,${-330 + w} 8,-290 Z`} fill="#fff" {...P} strokeWidth={13} /><circle cx={140} cy={-370} r={46} fill="#8a6ae0" {...P} strokeWidth={10} /></g>; };
