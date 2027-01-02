/**
 * Panza (2-ene-2027, «panza-antes-regla»): PanzaM (panza enorme con cara, blusa arriba y pantalón abajo, mundo fijo; `k` 0-1 la infla, `agua` y `gas` 0-1 abren una ventana con gotitas o burbujas, `abre` = botón abierto),
 * TejidoH (células con líquido en medio, mundo fijo; `k` 0-1 las separa), GloboP (globo con ombligo; `k` tamaño), SalP (salero; `brazos`, `lluvia`), BotonB (botón que sale volando), PantsR (pantalón de resorte; `capa`, `brilla`), CurvaP (curva de progesterona; `t` 0-1, children en la punta).
 * Poner <DefsPz /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
type Cara = { ojos?: Ojos; boca?: BocaP; mira?: [number, number] };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 20} /><path d={d} stroke={c} strokeWidth={w} /></g>;
const useId = () => 'pz' + React.useId().replace(/[^a-zA-Z0-9]/g, '');

export const DefsPz: React.FC = () => (
  <defs>
    <radialGradient id="pz-ag" cx="40%" cy="20%" r="95%"><stop offset="0" stopColor="#c4f0ff" /><stop offset="0.5" stopColor="#4ab4f4" /><stop offset="1" stopColor="#1a6ac8" /></radialGradient>
    <radialGradient id="pz-gl" cx="34%" cy="26%" r="90%"><stop offset="0" stopColor="#ffd8ec" /><stop offset="0.5" stopColor="#ff7ab4" /><stop offset="1" stopColor="#c8347a" /></radialGradient>
    <radialGradient id="pz-ce" cx="38%" cy="28%" r="90%"><stop offset="0" stopColor="#ffe4ea" /><stop offset="0.6" stopColor="#ff9ab4" /><stop offset="1" stopColor="#d8587e" /></radialGradient>
    <linearGradient id="pz-je" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7aa4f0" /><stop offset="1" stopColor="#2f52a8" /></linearGradient>
    <linearGradient id="pz-pa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d4a4ff" /><stop offset="1" stopColor="#7a42c8" /></linearGradient>
    <filter id="pz-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="30" /></filter>
  </defs>
);

/** Panza enorme de frente; centro (540,1080) */
export const PanzaM: React.FC<Cara & { k?: number; agua?: number; gas?: number; abre?: number; piel?: string; pielS?: string; c?: string; cS?: string }> = ({ k = 0, agua = 0, gas = 0, abre = 0, piel = '#f0c09a', pielS = '#d8a07a', c = '#6ec8ff', cS = '#4aa4e0', ojos = 'normal', boca = 'plana', mira = [0, 0] }) => {
  const f = useCurrentFrame(), id = useId(), w = 318 + k * 150 + Math.sin(f / 7) * 6, h = k * 60, v = Math.max(agua, gas);
  return <g>
    <path d={`M${540 - 330},700 Q${540 - w - 16},${900 - h} ${540 - w},1100 Q${540 - w + 6},1290 ${540 - 300 - k * 40},1420 L${540 + 300 + k * 40},1420 Q${540 + w - 6},1290 ${540 + w},1100 Q${540 + w + 16},${900 - h} ${540 + 330},700 Z`} fill={`url(#${id}s)`} {...P} strokeWidth={17} />
    <defs><radialGradient id={id + 's'} cx="42%" cy="42%" r="75%"><stop offset="0" stopColor={mix(piel, '#ffffff', 0.35)} /><stop offset="0.6" stopColor={piel} /><stop offset="1" stopColor={pielS} /></radialGradient><clipPath id={id}><ellipse cx={540} cy={1100} rx={w - 74} ry={222 + k * 46} /></clipPath></defs>
    {v > 0 && <g opacity={Math.min(1, v * 9)}><ellipse cx={540} cy={1100} rx={w - 74} ry={222 + k * 46} fill={gas > agua ? '#7a2a4a' : '#2a4a8a'} {...P} strokeWidth={14} /><g clipPath={`url(#${id})`}>
      {agua > 0 && <path d={`M60,${1310 - agua * 340 + Math.sin(f / 5) * 12} Q300,${1270 - agua * 340} 540,${1310 - agua * 340} T1020,${1310 - agua * 340 - Math.sin(f / 5) * 12} L1020,1500 L60,1500 Z`} fill="url(#pz-ag)" stroke="#e0f8ff" strokeWidth={10} />}
      {gas > 0 && Array.from({ length: Math.round(gas * 16) }).map((_, i) => <circle key={i} cx={240 + rnd(i) * 600 + Math.sin(f / 9 + i) * 14} cy={930 + rnd(i + 30) * 350 + Math.cos(f / 8 + i) * 14} r={34 + rnd(i + 9) * 34} fill="#c8f08a" fillOpacity={0.85} {...P} strokeWidth={8} />)}</g></g>}
    <path d={`M${540 - w + 60},960 Q${540 - w + 84},${870 - h} ${540 - 190},${820 - h * 0.4}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={24} fill="none" strokeLinecap="round" />
    <Ojitos x={540} y={1030} sep={92} r={60} tipo={ojos} mira={mira} piel={piel} /><Boquita x={540} y={1150} tipo={boca} w={58} />{[-1, 1].map((g) => <ellipse key={g} cx={540 + g * 196} cy={1120} rx={44} ry={28} fill="#ff7a8a" opacity={0.5} />)}
    <path d="M522,1262 Q540,1282 558,1262" stroke={pielS} strokeWidth={15} fill="none" strokeLinecap="round" />
    {/* blusa enrollada */}<path d="M-60,-400 L1140,-400 L1140,420 Q930,560 900,760 Q540,850 180,760 Q150,560 -60,420 Z" fill={c} {...P} strokeWidth={17} /><path d={`M168,720 Q540,${815 - h * 0.3} 912,720 L906,790 Q540,${890 - h * 0.3} 174,790 Z`} fill={cS} {...P} strokeWidth={14} /><path d="M250,560 Q300,650 280,710 M820,560 Q780,650 800,710" stroke={cS} strokeWidth={18} fill="none" strokeLinecap="round" />
    {/* pantalón */}<path d={`M${540 - 330 - k * 50},1390 Q540,${1470 + k * 30} ${540 - 20 - abre * 60},${1440 + k * 16} L540,1640 L${540 + 20 + abre * 60},${1440 + k * 16} Q540,${1470 + k * 30} ${540 + 330 + k * 50},1390 L1000,2500 L80,2500 Z`} fill="url(#pz-je)" {...P} strokeWidth={17} /><path d={`M${540 - 320 - k * 50},1462 Q380,1520 ${500 - abre * 50},1510 M${540 + 320 + k * 50},1462 Q700,1520 ${580 + abre * 50},1510`} stroke="#ffc060" strokeWidth={10} strokeDasharray="26 16" fill="none" />{abre < 0.3 && <circle cx={540} cy={1476} r={30} fill="#ffd23f" {...P} strokeWidth={11} />}
  </g>;
};

/** Células con líquido en medio (mundo fijo). k 0-1 separa las células y sube el agua */
export const TejidoH: React.FC<{ k: number; ojos?: Ojos; boca?: BocaP }> = ({ k, ojos = 'susto', boca = 'o' }) => {
  const f = useCurrentFrame();
  return <g><rect x={-500} y={-400} width={2080} height={2800} fill={mix('#c83a62', '#2a8ae0', k)} />{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={rnd(i) * 1200 - 60} cy={(rnd(i + 5) * 2000 - f * (1 + rnd(i) * 2) + 4000) % 2000} r={10 + rnd(i + 8) * 18} fill="#d8f6ff" opacity={k * 0.8} />)}
    {[-2, -1, 0, 1, 2].flatMap((r) => [-2, -1, 0, 1, 2].map((c) => { const g = 1 + k * 0.34, x = 540 + (c + (r % 2 ? 0.5 : 0)) * 300 * g, y = 1080 + r * 262 * g, n = (r + 2) * 5 + c; return <g key={n} transform={`translate(${x + Math.sin(f / 9 + n) * 10 * k},${y + Math.cos(f / 8 + n) * 10 * k}) scale(${1 - k * 0.1})`}><path d="M-140,-20 Q-146,-124 -20,-130 Q130,-136 142,-20 Q150,110 20,126 Q-130,130 -140,-20 Z" fill="url(#pz-ce)" {...P} strokeWidth={13} /><circle cx={56} cy={56} r={38} fill="#b83a7a" {...P} strokeWidth={9} /><path d="M-104,-44 Q-96,-92 -40,-100" stroke="#fff" strokeOpacity={0.75} strokeWidth={15} fill="none" strokeLinecap="round" />{y > 560 && <><Ojitos x={-10} y={-30} sep={34} r={24} tipo={k > 0.4 ? ojos : 'feliz'} piel="#ff9ab4" /><Boquita x={-16} y={24} tipo={k > 0.4 ? boca : 'sonrisa'} w={20} /></>}</g>; }))}</g>;
};

export const GloboP: React.FC<Base & Cara & { k?: number; hilo?: boolean }> = ({ k = 1, hilo = true, ojos = 'susto', boca = 'o', mira = [0, 0], ...b }) => { const f = useCurrentFrame(), w = 1 + Math.sin(f / 5) * 0.02; return <g transform={T(b)}>{hilo && <path d={`M0,${300 * k} Q${40 + Math.sin(f / 8) * 30},${420 * k} 0,${560 * k} T0,900`} stroke={INK} strokeWidth={12} fill="none" />}<g transform={`scale(${k * w},${k / w})`}><path d="M-38,300 L0,262 L38,300 Z" fill="#c8347a" {...P} strokeWidth={13} /><path d="M0,-290 C170,-290 280,-160 280,-10 C280,150 120,270 0,272 C-120,270 -280,150 -280,-10 C-280,-160 -170,-290 0,-290 Z" fill="url(#pz-gl)" {...P} strokeWidth={17} /><path d="M-196,-70 Q-180,-190 -70,-228" stroke="#fff" strokeOpacity={0.85} strokeWidth={30} fill="none" strokeLinecap="round" /><Ojitos y={-50} sep={80} r={54} tipo={ojos} mira={mira} piel="#ff7ab4" /><Boquita y={60} tipo={boca} w={50} /><path d="M-18,170 Q0,190 18,170" stroke="#9a2460" strokeWidth={14} fill="none" strokeLinecap="round" /></g></g>; };

export const SalP: React.FC<Base & Cara & { brazos?: 'arriba' | 'jarras' | 'no'; lluvia?: boolean }> = ({ brazos = 'jarras', lluvia = false, ojos = 'feliz', boca = 'grande', mira = [0, 0], ...b }) => { const f = useCurrentFrame(), w = Math.sin(f / 4) * 16; return <g transform={T(b)}>{lluvia && Array.from({ length: 18 }).map((_, i) => { const p = ((f * 3 + i * 23) % 100) / 100; return <rect key={i} x={-300 + rnd(i) * 600} y={-340 + p * 900} width={22} height={22} rx={5} fill="#fff" {...P} strokeWidth={6} transform={`rotate(${i * 30},${-290 + rnd(i) * 600},${-330 + p * 900})`} />; })}<ellipse cy={304} rx={210} ry={30} fill="#000" opacity={0.3} />
  {brazos !== 'no' && [-1, 1].map((g) => <Ln key={g} d={brazos === 'arriba' ? `M${g * 150},30 Q${g * 270},0 ${g * 270},${-150 + w}` : `M${g * 150},30 Q${g * 290},90 ${g * 164},170`} w={30} c="#dfe8f4" />)}<path d="M-120,-150 L120,-150 L176,250 Q176,300 130,300 L-130,300 Q-176,300 -176,250 Z" fill="#eef6ff" {...P} strokeWidth={16} /><path d="M-152,90 L152,90 L170,250 Q170,290 130,290 L-130,290 Q-170,290 -170,250 Z" fill="#fff" {...P} strokeWidth={9} /><path d="M-130,-150 Q-130,-280 0,-284 Q130,-280 130,-150 Z" fill="#a8b4c8" {...P} strokeWidth={16} />{[[-60, -206], [0, -236], [60, -206], [0, -184]].map(([a, d]) => <circle key={a + '' + d} cx={a} cy={d} r={12} fill={INK} />)}<path d="M-92,-120 L-118,60" stroke="#fff" strokeWidth={20} strokeLinecap="round" /><Ojitos y={-40} sep={58} r={42} tipo={ojos} mira={mira} piel="#eef6ff" /><Boquita y={46} tipo={boca} w={36} /></g>; };

export const BotonB: React.FC<Base & Cara> = ({ ojos = 'susto', boca = 'o', ...b }) => <g transform={T(b)}><circle r={100} fill="#ffd23f" {...P} strokeWidth={15} /><circle r={74} fill="none" stroke="#c8901a" strokeWidth={10} /><Ojitos y={-14} sep={30} r={24} tipo={ojos} piel="#ffd23f" /><Boquita y={34} tipo={boca} w={20} /></g>;

/** Pantalón de resorte; (0,0) = cintura */
export const PantsR: React.FC<Base & Cara & { capa?: boolean; brilla?: number; estira?: number; brazos?: boolean }> = ({ capa = false, brilla = 0, estira = 0, brazos = true, ojos = 'feliz', boca = 'grande', mira = [0, 0], ...b }) => { const f = useCurrentFrame(), v = Math.sin(f / 5), e = 1 + estira * 0.25 + v * 0.015; return <g transform={T(b)}>{brilla > 0 && <circle cy={230} r={520} fill="#ffe27a" opacity={brilla * 0.6} filter="url(#pz-bl)" />}{capa && <path d={`M-220,10 Q${-420 + v * 30},330 ${-380 + v * 50},680 Q-150,${620 - v * 20} 0,690 Q150,${620 + v * 20} ${380 + v * 50},680 Q${420 + v * 30},330 220,10 Z`} fill="#e8303a" {...P} strokeWidth={17} />}
  <g transform={`scale(${e},1)`}>{brazos && [-1, 1].map((g) => <Ln key={g} d={`M${g * 226},170 Q${g * 370},160 ${g * 236},60`} w={40} c="#a86ae8" />)}<path d="M-226,0 L226,0 Q262,330 232,640 L60,640 L0,330 L-60,640 L-232,640 Q-262,330 -226,0 Z" fill="url(#pz-pa)" {...P} strokeWidth={17} /><path d="M-246,-34 Q0,-64 246,-34 L240,50 Q0,20 -240,50 Z" fill="#5a2aa8" {...P} strokeWidth={15} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-200 + i * 40},-26 L${-198 + i * 39.6},26`} stroke="#c49aff" strokeWidth={9} strokeLinecap="round" />)}<path d={`M-10,24 Q-60,110 ${-50 + v * 10},170 M10,24 Q60,110 ${50 + v * 10},170`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />{[-1, 1].map((g) => <path key={g} d={`M${g * 62},604 L${g * 236},604 L${g * 232},660 L${g * 62},660 Z`} fill="#5a2aa8" {...P} strokeWidth={13} />)}<path d="M-196,110 Q-214,330 -200,520" stroke="#fff" strokeOpacity={0.55} strokeWidth={22} fill="none" strokeLinecap="round" /><Ojitos y={196} sep={72} r={50} tipo={ojos} mira={mira} piel="#a86ae8" /><Boquita y={284} tipo={boca} w={42} /></g></g>; };

/** Curva de progesterona sobre papel; mundo fijo */
export const CurvaP: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => {
  const y = (d: number) => 1410 - 640 * Math.exp(-((d - 21) ** 2) / 22), X = (d: number) => 190 + d * 26, n = Math.max(2, Math.round(t * 84)), pts = Array.from({ length: n }).map((_, i) => `${X(i / 4)},${y(i / 4)}`), D = (n - 1) / 4;
  return <g><rect x={70} y={560} width={940} height={1020} rx={50} fill="#fff6e6" {...P} strokeWidth={17} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M170,${800 + i * 160} L930,${800 + i * 160}`} stroke="#d8c8b0" strokeWidth={6} strokeDasharray="18 16" />)}<rect x={X(14) - 9} y={650} width={18} height={770} rx={9} fill="#ff9ac0" /><path d={`M${X(0)},1412 L${pts.join(' L')} L${X(D)},1412 Z`} fill="#b07aff" opacity={0.35} /><path d={`M${pts.join(' L')}`} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${pts.join(' L')}`} stroke="#8a4ae0" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M160,640 L160,1420 L950,1420" stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />{[1, 7, 14, 21, 28].map((d) => <text key={d} x={X(d)} y={1490} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill={d === 14 ? '#e0407a' : INK}>{d}</text>)}<text x={555} y={1550} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={42} fill={INK}>día del ciclo</text><g transform={`translate(${X(D)},${y(D)})`}>{children}</g></g>;
};
