/**
 * Acelera (30-dic-2026, «cruda-ansiedad»): CocheC (convertible que maneja el cerebro; `vel`, `susto`), PedalG (pedal gigante; `pisa` 0-1, `tipo` freno/acelerador, `chicle`), GabaP (mensajero de la calma, azul; `medita`),
 * GlutaP (mensajero que activa, naranja con chispas), Tarima (elevador de escenario; `y`), SinapsisA (botón de una neurona, receptores y mensajeros; `on` 0-1, `tipo` gaba/gluta), SubeBaja (`k` -1..1), CurvaAns (ansiedad por horas; `t`),
 * ManosS (palmas sudadas), ElefanteV (elefante rosa transparente), CelGraba (celular grabando; children = lo que graba) y CarreteraC. Poner <DefsAc /> una vez por plano.
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, lin, rnd } from './base';
import { Ojitos, Boquita, Cerebro, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 20} /><path d={d} stroke={c} strokeWidth={w} /></g>;
const Tx: React.FC<{ x: number; y: number; t: string; k?: number; c?: string }> = ({ x, y, t, k = 60, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{t}</text>;

export const DefsAc: React.FC = () => (
  <defs>
    <radialGradient id="ac-ga" cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#d8f4ff" /><stop offset="0.55" stopColor="#6ab8ff" /><stop offset="1" stopColor="#2f6ad0" /></radialGradient>
    <radialGradient id="ac-gl" cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#fff0a0" /><stop offset="0.5" stopColor="#ff9a2a" /><stop offset="1" stopColor="#e0401a" /></radialGradient>
    <linearGradient id="ac-co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a6a" /><stop offset="0.5" stopColor="#e8303a" /><stop offset="1" stopColor="#9a1226" /></linearGradient>
    <linearGradient id="ac-ne" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd87a" /><stop offset="1" stopColor="#e88a2a" /></linearGradient>
    <linearGradient id="ac-n2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c89aff" /><stop offset="1" stopColor="#7a42c8" /></linearGradient>
    <filter id="ac-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);

/** Convertible de lado (va a la derecha); (0,0) = centro, llantas en y≈210 */
export const CocheC: React.FC<Base & { vel?: number; ojos?: Ojos; boca?: BocaP; fuego?: boolean }> = ({ vel = 1, ojos = 'susto', boca = 'grande', fuego = false, ...b }) => {
  const f = useCurrentFrame(), v = Math.sin(f * 1.7) * 5 * vel;
  return <g transform={T(b)}><ellipse cy={240} rx={480} ry={32} fill="#000" opacity={0.35} />
    {fuego && [0, 1, 2].map((i) => <path key={i} d={`M-440,${90 + i * 34} Q-${560 + 50 * Math.sin(f + i)},${50 + i * 30} -${640 + 60 * Math.sin(f * 1.3 + i * 2)},${100 + i * 24} Q-540,${120 + i * 30} -440,${130 + i * 30} Z`} fill={i % 2 ? '#ffd23f' : '#ff7a2a'} {...P} strokeWidth={9} />)}
    <g transform={`translate(0,${v})`}><g transform={`translate(-40,-170) rotate(${-6 * vel}) scale(1.28)`}><Cerebro ojos={ojos} boca={boca} mira={[0.8, 0]} /></g><g transform="translate(190,-84) rotate(24)"><ellipse rx={28} ry={92} fill="none" stroke={INK} strokeWidth={42} /><ellipse rx={28} ry={92} fill="none" stroke="#3a3a4a" strokeWidth={22} /></g><path d="M250,-40 L330,-230" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M250,-40 L330,-230" stroke="#bfe8ff" strokeWidth={16} strokeLinecap="round" />
      <path d="M-450,150 L-470,-20 Q-460,-70 -400,-70 L-250,-66 Q-220,-10 -160,-6 L200,-6 Q240,-60 300,-50 Q470,-20 490,90 L480,160 Z" fill="url(#ac-co)" {...P} strokeWidth={16} /><path d="M-430,-24 Q-420,-44 -380,-44 L-280,-42" stroke="#fff" strokeOpacity={0.7} strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M-440,72 L480,72" stroke="#fff" strokeWidth={18} opacity={0.85} /><circle cx={440} cy={36} r={34} fill="#fff6a0" {...P} strokeWidth={11} /></g>
    {[-270, 290].map((x) => <g key={x} transform={`translate(${x},160)`}><circle r={92} fill="#22222e" {...P} strokeWidth={14} /><g transform={`rotate(${f * 26 * vel})`}><circle r={48} fill="#d8dce8" {...P} strokeWidth={10} />{[0, 60, 120].map((a) => <path key={a} d="M-44,0 L44,0" stroke={INK} strokeWidth={9} transform={`rotate(${a})`} />)}</g></g>)}</g>;
};
/** Carretera de lado con montañas y líneas de velocidad */
export const CarreteraC: React.FC<{ vel?: number; noche?: boolean; children?: React.ReactNode }> = ({ vel = 1, noche = false, children }) => { const f = useCurrentFrame(); return <g><rect x={-500} y={-400} width={2100} height={2900} fill={noche ? '#2a2060' : '#ffb06a'} /><circle cx={820} cy={760} r={150} fill={noche ? '#fff6d8' : '#fff0a0'} {...P} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <path key={i} d="M-300,1420 L0,960 L300,1420 Z" transform={`translate(${((i * 520 - f * 7 * vel) % 2080 + 2080) % 2080 - 500},0)`} fill={noche ? '#4a3a9a' : '#d8683a'} {...P} strokeWidth={13} />)}<rect x={-500} y={1390} width={2100} height={1200} fill="#4a4a5e" {...P} strokeWidth={15} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((i * 380 - f * 46 * vel) % 1900 + 1900) % 1900 - 400} y={1640} width={220} height={28} rx={12} fill="#ffd23f" />)}{Array.from({ length: 10 }).map((_, i) => <path key={'v' + i} d={`M${((i * 337 - f * 70 * vel) % 1700 + 1700) % 1700 - 300},${560 + i * 80} l240,0`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.4} />)}{children}</g>; };

/** Pedal gigante de lado sobre su brazo; `pisa` lo inclina */
export const PedalG: React.FC<Base & { pisa?: number; tipo?: 'freno' | 'acelerador'; chicle?: boolean; ojos?: Ojos; boca?: BocaP }> = ({ pisa = 0, tipo = 'freno', chicle = false, ojos = 'normal', boca = 'plana', ...b }) => {
  const c = tipo === 'freno' ? '#3f8fe0' : '#ff5a2a', f = useCurrentFrame();
  return <g transform={T(b)}><ellipse cy={330} rx={380} ry={40} fill="#000" opacity={0.35} />
    <path d={`M0,300 L0,${40 + pisa * 90}`} stroke={INK} strokeWidth={80} /><path d={`M0,300 L0,${40 + pisa * 90}`} stroke="#a8b0c4" strokeWidth={54} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-62,${290 - i * (56 - pisa * 20)} L62,${268 - i * (56 - pisa * 20)}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />)}
    <g transform={`translate(0,${pisa * 100}) scale(1,${1 - pisa * 0.12})`}><rect x={-280} y={-230} width={560} height={290} rx={56} fill={c} {...P} strokeWidth={17} />{[-200, -100, 0, 100, 200].map((x) => <path key={x} d={`M${x},-206 L${x},-150`} stroke={INK} strokeOpacity={0.45} strokeWidth={22} strokeLinecap="round" />)}<path d="M-244,-160 L-244,0" stroke="#fff" strokeOpacity={0.5} strokeWidth={18} strokeLinecap="round" /><Ojitos y={-70} sep={74} r={48} tipo={ojos} piel={c} /><Boquita y={14} tipo={boca} w={44} /></g>
    {chicle && <g>{[-190, -80, 70, 190].map((x, i) => <path key={x} d={`M${x},${40 + pisa * 90} Q${x + Math.sin(f / 5 + i) * 14},190 ${x * 1.1},320`} stroke="#ff8ac8" strokeWidth={44 - (i % 2) * 14} fill="none" strokeLinecap="round" />)}<path d="M-330,330 Q-300,270 -200,296 Q-100,262 0,298 Q120,262 210,296 Q310,274 330,330 Q0,372 -330,330 Z" fill="#ff8ac8" {...P} strokeWidth={13} /><path d="M-240,310 q50,-16 90,-4" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /></g>}
  </g>;
};

/** GABA: mensajero de la calma */
export const GabaP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; medita?: boolean; brazos?: 'baja' | 'arriba'; halo?: boolean }> = ({ ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], medita = false, brazos = 'baja', halo = true, ...b }) => {
  const f = useCurrentFrame(), d = medita ? Math.sin(f / 12) * 16 : 0, w = Math.sin(f / 6) * 12;
  return <g transform={T(b)}>{halo && <circle r={300} fill="#8ad8ff" opacity={0.45 + 0.1 * Math.sin(f / 8)} filter="url(#ac-bl)" />}<g transform={`translate(0,${d})`}>
    {medita ? <><Ln d="M-150,190 Q-250,250 -60,264 M150,190 Q250,250 60,264" w={44} c="#6ab8ff" /><Ln d="M-150,40 Q-270,110 -200,190" w={30} c="#6ab8ff" /><Ln d="M150,40 Q270,110 200,190" w={30} c="#6ab8ff" /></> : <>{[-1, 1].map((g) => <g key={g}><Ln d={`M${g * 66},150 L${g * 70},260`} w={28} c="#6ab8ff" /><path d={`M${g * 70 - 50},288 q0,-44 50,-44 q56,0 56,44 Z`} fill="#fff" {...P} strokeWidth={10} /><Ln d={brazos === 'arriba' ? `M${g * 150},20 Q${g * 250},-20 ${g * 230 + w},-160` : `M${g * 150},40 Q${g * 240},100 ${g * 210 + w},190`} w={28} c="#6ab8ff" /></g>)}</>}
    <path d="M0,-190 Q90,-190 120,-110 Q200,-60 176,30 Q190,140 80,166 Q0,206 -80,166 Q-190,140 -176,30 Q-200,-60 -120,-110 Q-90,-190 0,-190 Z" fill="url(#ac-ga)" {...P} strokeWidth={15} /><path d="M-118,-60 Q-104,-120 -50,-140" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.85} /><circle cx={-104} cy={54} r={24} fill="#ff8aa8" opacity={0.6} /><circle cx={104} cy={54} r={24} fill="#ff8aa8" opacity={0.6} />
    <Ojitos y={-14} sep={58} r={42} tipo={ojos} mira={mira} piel="#6ab8ff" /><Boquita y={62} tipo={boca} w={38} /><path d="M-150,-96 Q0,-150 150,-96 L144,-62 Q0,-116 -144,-62 Z" fill="#fff" {...P} strokeWidth={10} /><circle cy={-108} r={20} fill="#7ed957" {...P} strokeWidth={8} /></g></g>;
};
/** Glutamato: mensajero que activa */
export const GlutaP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; brazos?: 'arriba' | 'baja'; triste?: boolean }> = ({ ojos = 'susto', boca = 'grande', mira = [0, 0], brazos = 'arriba', triste = false, ...b }) => {
  const f = useCurrentFrame(), k = triste ? 0 : 1, w = Math.sin(f * 0.9) * 24 * k, v = Math.sin(f * 1.9) * 5 * k;
  const est = Array.from({ length: 20 }).map((_, i) => { const a = (i / 20) * Math.PI * 2, r = (i % 2 ? 152 : 206) + (i % 2 ? 0 : Math.sin(f * 0.8 + i) * 12 * k); return `${i ? 'L' : 'M'}${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(' ') + ' Z';
  return <g transform={T(b)}>{!triste && <circle r={300} fill="#ffb03a" opacity={0.5} filter="url(#ac-bl)" />}<g transform={`translate(${v},0)`}>
    {[-1, 1].map((g) => <g key={g}><Ln d={`M${g * 66},140 L${g * 74 + w * 0.4 * g},260`} w={28} c="#ff9a2a" /><path d={`M${g * 74 + w * 0.4 * g - 50},288 q0,-44 50,-44 q56,0 56,44 Z`} fill="#e8303a" {...P} strokeWidth={10} /><Ln d={brazos === 'arriba' ? `M${g * 140},10 Q${g * 260},-20 ${g * 250 + w},-180` : `M${g * 140},40 Q${g * 230},110 ${g * 200},200`} w={28} c="#ff9a2a" /></g>)}
    <path d={est} fill="url(#ac-gl)" {...P} strokeWidth={15} /><path d="M-96,-70 Q-70,-112 -26,-122" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.85} /><Ojitos y={-14} sep={56} r={42} tipo={ojos} mira={mira} piel="#ff9a2a" /><Boquita y={60} tipo={triste ? 'triste' : boca} w={40} /></g></g>;
};
/** Tarima de escenario con pistón; la parte de arriba está en y */
export const Tarima: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 420, c = '#8a4ae0' }) => <g><rect x={x - 50} y={y} width={100} height={1400} fill="#c8d0e0" {...P} strokeWidth={14} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${x - 44},${y + 90 + i * 76} l88,-30`} stroke={INK} strokeOpacity={0.4} strokeWidth={12} />)}<rect x={x - w / 2} y={y} width={w} height={74} rx={26} fill={c} {...P} strokeWidth={15} /><path d={`M${x - w / 2 + 34},${y + 22} l${w * 0.5},0`} stroke="#fff" strokeOpacity={0.5} strokeWidth={13} strokeLinecap="round" /></g>;

/** Sinapsis: arriba el botón con vesículas, abajo la neurona con receptores. `on` = actividad */
export const SinapsisA: React.FC<{ on?: number; tipo?: 'gaba' | 'gluta'; ojos?: Ojos; boca?: BocaP }> = ({ on = 1, tipo = 'gluta', ojos = 'susto', boca = 'grande' }) => {
  const f = useCurrentFrame(), c = tipo === 'gaba' ? '#6ab8ff' : '#ff9a2a', c2 = tipo === 'gaba' ? '#2f6ad0' : '#e0401a';
  return <g><path d="M400,-400 L400,460 Q180,560 190,760 Q200,900 540,900 Q880,900 890,760 Q900,560 680,460 L680,-400 Z" fill="url(#ac-ne)" {...P} strokeWidth={17} /><path d="M240,760 Q236,620 400,540" stroke="#fff" strokeOpacity={0.6} strokeWidth={24} fill="none" strokeLinecap="round" />
    {[[330, 700], [470, 640], [620, 690], [750, 730], [540, 790], [390, 810], [690, 810]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y + Math.sin(f / 6 + i) * 8})`}><circle r={52} fill="#fff4d8" {...P} strokeWidth={9} />{[[-16, -10], [16, -8], [0, 18]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={13} fill={c} stroke={INK} strokeWidth={4} />)}</g>)}
    {on > 0.05 && tipo === 'gluta' && <ellipse cx={540} cy={1420} rx={520} ry={210} fill="#fff27a" opacity={on * (0.55 + 0.25 * Math.sin(f / 2))} filter="url(#ac-bl)" />}
    <path d="M-200,1360 Q100,1220 540,1230 Q980,1220 1300,1360 L1300,2400 L-200,2400 Z" fill="url(#ac-n2)" {...P} strokeWidth={17} /><path d="M20,1390 Q160,1330 300,1312" stroke="#fff" strokeOpacity={0.5} strokeWidth={22} fill="none" strokeLinecap="round" />
    {[220, 380, 540, 700, 860].map((x, i) => { const y = 1236 + Math.abs(x - 540) * 0.12; return <g key={x} transform={`translate(${x},${y})`}>{[-1, 1].map((g) => <path key={g} d={`M${g * 12},60 L${g * 12},-10 Q${g * 14},-56 ${g * 52},-64 L${g * 58},-20 Q${g * 44},-8 ${g * 44},60 Z`} fill={i % 2 ? '#4ad0a0' : '#5ae0b0'} {...P} strokeWidth={10} />)}</g>; })}
    {Array.from({ length: 13 }).map((_, i) => { const p = ((f / 26 + rnd(i)) % 1), x0 = 260 + rnd(i + 5) * 560, x1 = 220 + (i % 5) * 160; return <g key={i} opacity={lin(p, [0, 0.1, 0.92, 1], [0, 1, 1, 0]) * (0.3 + on * 0.7)} transform={`translate(${x0 + (x1 - x0) * p},${900 + p * 280})`}><circle r={23} fill={c} {...P} strokeWidth={8} /><circle cx={-6} cy={-7} r={7} fill="#fff" /><circle r={4} fill={c2} /></g>; })}
    {on > 0.4 && tipo === 'gluta' && [0, 1, 2, 3].map((i) => <path key={i} d="M0,-70 L-34,10 L4,10 L-20,84 L52,-14 L12,-14 L34,-70 Z" transform={`translate(${170 + i * 245},${1640 + (i % 2) * 70}) scale(${0.9 + 0.25 * Math.sin(f / 2 + i * 2)}) rotate(${i * 9 - 14})`} fill="#ffe45a" {...P} strokeWidth={9} />)}
    <Ojitos x={540} y={1430} sep={90} r={64} tipo={ojos} piel="#a06ae0" /><Boquita x={540} y={1540} tipo={boca} w={60} /></g>;
};

/** Sube y baja; k = -1 (izq abajo) … 1 (der abajo). izq/der se dibujan sobre la tabla */
export const SubeBaja: React.FC<{ k: number; y?: number; izq?: React.ReactNode; der?: React.ReactNode }> = ({ k, y = 1360, izq, der }) => { const a = k * 15; return <g><path d={`M540,${y - 30} L390,${y + 260} L690,${y + 260} Z`} fill="#ffd23f" {...P} strokeWidth={16} /><g transform={`translate(540,${y}) rotate(${a})`}><rect x={-480} y={-34} width={960} height={58} rx={26} fill="#e8505b" {...P} strokeWidth={15} /><path d="M-440,-14 L-120,-14" stroke="#fff" strokeOpacity={0.5} strokeWidth={12} strokeLinecap="round" /><circle r={34} fill="#fff" {...P} strokeWidth={11} /><g transform={`translate(-330,-36) rotate(${-a * 0.4})`}>{izq}</g><g transform={`translate(330,-36) rotate(${-a * 0.4})`}>{der}</g></g></g>; };

/** Curva de ansiedad: horas 0-24; t 0-1 avance */
export const CurvaAns: React.FC<{ t: number; children?: (x: number, y: number) => React.ReactNode }> = ({ t, children }) => {
  const X = (u: number) => 170 + u * 760, V = (u: number) => u < 0.3 ? -0.18 * Math.sin((u / 0.3) * Math.PI) : Math.pow(Math.sin(Math.min(1, (u - 0.3) / 0.7) * Math.PI), 1.3), Y = (u: number) => 1290 - V(u) * 520, n = Math.max(2, Math.round(t * 90));
  const d = Array.from({ length: n }).map((_, i) => { const u = (i / (n - 1)) * t; return `${i ? 'L' : 'M'}${X(u)},${Y(u)}`; }).join(' ');
  return <g><rect x={70} y={600} width={940} height={930} rx={44} fill="#fffaf0" {...P} strokeWidth={16} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M160,${770 + i * 173} L950,${770 + i * 173}`} stroke="#d8c8b0" strokeWidth={7} strokeDasharray="22 18" />)}<path d="M160,660 L160,1420 L960,1420" stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`${d} L${X(t)},1412 L170,1412 Z`} fill="#ff6a4a" opacity={0.28} /><path d={d} stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#ff4a3a" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Tx x={190} y={1500} t="0 h" k={54} c="#ffd23f" /><Tx x={900} y={1500} t="24 h" k={54} c="#ffd23f" />{children?.(X(t), Y(t))}</g>;
};

/** Dos palmas grandes con gotas */
export const ManosS: React.FC<{ piel?: string; pielS?: string }> = ({ piel = '#f6d4bc', pielS = '#d8a084' }) => { const f = useCurrentFrame(), v = Math.sin(f * 1.6) * 6; return <g>{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 250 + v},1180) scale(${g * 1.12},1.12) rotate(6)`}>
  <path d="M-110,150 L-90,760 L110,760 L120,150 Z" fill={piel} {...P} strokeWidth={17} />{[[-104, -290, -12], [-36, -350, -3], [36, -330, 5], [104, -250, 14]].map(([x, y, a], i) => <g key={i}><path d={`M${x * 0.94},-20 L${x + a},${y}`} stroke={INK} strokeWidth={94} strokeLinecap="round" /><path d={`M${x * 0.94},-20 L${x + a},${y}`} stroke={piel} strokeWidth={64} strokeLinecap="round" /><path d={`M${x - 22},${y * 0.45} l44,0`} stroke={pielS} strokeWidth={9} strokeLinecap="round" /></g>)}<path d="M-120,120 Q-220,60 -240,-60" stroke={INK} strokeWidth={98} strokeLinecap="round" fill="none" /><path d="M-150,-40 Q-160,190 0,214 Q160,190 152,-30 Q80,-90 0,-80 Q-90,-90 -150,-40 Z" fill={piel} {...P} strokeWidth={17} /><path d="M-120,120 Q-220,60 -240,-60" stroke={piel} strokeWidth={68} strokeLinecap="round" fill="none" />
  <path d="M-100,30 Q0,-30 116,0 M-80,150 Q-70,40 40,-20 M-110,90 Q0,60 110,96" stroke={pielS} strokeWidth={11} fill="none" strokeLinecap="round" /></g>)}
  {Array.from({ length: 16 }).map((_, i) => { const g = i % 2 ? 1 : -1, p = ((f / 40 + rnd(i)) % 1), x = 540 + g * (110 + rnd(i + 3) * 280), y = 860 + rnd(i + 8) * 420 + p * 240; return <g key={i} transform={`translate(${x},${y}) scale(${0.9 + rnd(i + 2) * 0.8})`} opacity={1 - p * p}><path d="M0,-42 C18,-14 30,4 30,20 A30,30 0 0 1 -30,20 C-30,4 -18,-14 0,-42 Z" fill="#6ec8ff" {...P} strokeWidth={8} /><path d="M-13,16 q0,12 9,15" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}</g>; };

/** Elefante rosa imaginario */
export const ElefanteV: React.FC<Base & { o?: number }> = ({ o = 0.85, ...b }) => { const f = useCurrentFrame(), w = Math.sin(f / 5); return <g transform={T(b)} opacity={o}><ellipse rx={300} ry={250} cy={150} fill="#ff9ad0" {...P} strokeWidth={15} />{[-180, -60, 70, 180].map((x) => <rect key={x} x={x - 46} y={330} width={92} height={150} rx={28} fill="#ff8ac8" {...P} strokeWidth={13} />)}{[-1, 1].map((g) => <path key={g} d={`M${g * 120},-190 Q${g * (330 + w * 26)},-290 ${g * (340 + w * 26)},-80 Q${g * 300},60 ${g * 130},0 Z`} fill="#ff8ac8" {...P} strokeWidth={14} />)}<circle cy={-90} r={180} fill="#ffa8d8" {...P} strokeWidth={15} /><Ln d={`M0,-30 Q0,140 ${60 + w * 40},170 Q${130 + w * 50},180 ${120 + w * 50},110`} w={62} c="#ffa8d8" /><Ojitos y={-130} sep={72} r={42} tipo="feliz" piel="#ffa8d8" /><path d="M-60,-270 L0,-400 L60,-270 Q0,-246 -60,-270 Z" fill="#6ae0d0" {...P} strokeWidth={12} /></g>; };

/** Celular en vertical grabando; children = escena miniatura (coordenadas ±120 × ±220) */
export const CelGraba: React.FC<Base & { mano?: string; c?: string; children?: React.ReactNode }> = ({ mano = '#e8b088', c = '#2a2a3a', children, ...b }) => { const f = useCurrentFrame(), id = 'cg' + useId().replace(/[^a-zA-Z0-9]/g, ''); return <g transform={T(b)}><path d="M-60,200 L-80,900 L120,900 L100,200 Z" fill={mano} {...P} strokeWidth={14} /><rect x={-150} y={-270} width={300} height={540} rx={40} fill={c} {...P} strokeWidth={15} /><clipPath id={id}><rect x={-128} y={-240} width={256} height={480} rx={20} /></clipPath><g clipPath={`url(#${id})`}><rect x={-140} y={-250} width={280} height={500} fill="#7a3ad0" />{children}</g><circle cx={-92} cy={-204} r={19} fill="#ff2a2a" opacity={Math.floor(f / 8) % 2 ? 1 : 0.25} stroke="#fff" strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-158,${40 + i * 56} l52,0`} stroke={INK} strokeWidth={52} strokeLinecap="round" />)}{[0, 1, 2, 3].map((i) => <path key={'c' + i} d={`M-158,${40 + i * 56} l52,0`} stroke={mano} strokeWidth={32} strokeLinecap="round" />)}</g>; };
