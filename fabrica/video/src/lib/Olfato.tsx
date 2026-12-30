/**
 * Olfato (30-dic-2026, «gases-propios»): NarizP (nariz personaje; `brazos` abraza/para/cartas/abajo, `tapa` = pinza), NubeO (gas con cara; `acc` corona/antifaz/maleta/pantuflas, `c`), CaraOlor (cabeza de perfil
 * en corte: cavidad nasal, células olfatorias, bulbo y cerebro; `k` recorrido 0-1, `brilla`), GuardiaA (el asco, guardia de seguridad; `alto` = mano al frente), PanalP (pañal), EtiquetaO, RosaP, CajaSorpresa (`abre`),
 * Cadena (postes y cuerda de antro), ArcoDet (arco detector; `alarma`), CartaN. Poner <DefsOl /> una vez por plano.
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, lin } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 20} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const DefsOl: React.FC = () => (
  <defs>
    <radialGradient id="ol-na" cx="38%" cy="30%" r="85%"><stop offset="0" stopColor="#ffd8ba" /><stop offset="0.55" stopColor="#f2a87c" /><stop offset="1" stopColor="#c8704a" /></radialGradient>
    <radialGradient id="ol-gu" cx="36%" cy="26%" r="90%"><stop offset="0" stopColor="#c8f06a" /><stop offset="0.6" stopColor="#6ab83a" /><stop offset="1" stopColor="#2f7a2a" /></radialGradient>
    <radialGradient id="ol-ce" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#ffc8dc" /><stop offset="0.6" stopColor="#f58ab0" /><stop offset="1" stopColor="#c8527f" /></radialGradient>
    <linearGradient id="ol-pi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0b48a" /><stop offset="1" stopColor="#c8805a" /></linearGradient>
    <filter id="ol-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);

/** Nube de gas con cara; (0,0) = centro, ≈ 300 de ancho */
export const NubeO: React.FC<Base & { c?: string; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; acc?: 'corona' | 'antifaz' | 'maleta' | 'pantuflas' | 'no'; seed?: number; o?: number; halo?: boolean }> = ({ c = '#a8d84a', ojos = 'feliz', boca = 'grande', mira = [0, 0], acc = 'no', seed = 0, o = 1, halo = false, ...b }) => {
  const f = useCurrentFrame(), B: [number, number, number][] = [[-110, 20, 70], [-60, -60, 78], [40, -78, 84], [116, -6, 76], [70, 60, 74], [-40, 70, 78], [0, 0, 100]], q = (i: number) => 1 + Math.sin(f / 6 + i * 1.3 + seed) * 0.06;
  return <g transform={T(b)} opacity={o}>
    {halo && <circle r={250} fill="#fff27a" opacity={0.45} filter="url(#ol-bl)" />}
    {[-70, 0, 76].map((k, i) => <path key={k} d={`M${k},-170 q${24 * Math.sin(f / 5 + i)},-34 0,-62 q${-24 * Math.sin(f / 5 + i)},-30 0,-56`} stroke={c} strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.7} />)}
    {acc === 'pantuflas' && [-1, 1].map((g) => <g key={g}><Ln d={`M${g * 50},110 L${g * 56},200`} w={18} c={c} /><path d={`M${g * 56 - 56},232 q0,-52 56,-52 q62,0 62,52 Z`} fill="#ff8ac0" {...P} strokeWidth={10} /><circle cx={g * 56} cy={192} r={17} fill="#fff" {...P} strokeWidth={6} /></g>)}
    {acc === 'maleta' && <><Ln d="M120,40 Q190,70 196,120" w={18} c={c} /><g transform="translate(200,190)"><path d="M-32,-60 l0,-34 l64,0 l0,34" fill="none" stroke={INK} strokeWidth={17} /><rect x={-92} y={-64} width={184} height={134} rx={22} fill="#8a5a3a" {...P} strokeWidth={12} /><path d="M-46,-64 l0,134 M46,-64 l0,134" stroke="#ffd23f" strokeWidth={13} /></g></>}
    {B.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * q(i) + 11} fill={INK} />)}{B.map(([x, y, r], i) => <circle key={'c' + i} cx={x} cy={y} r={r * q(i)} fill={c} />)}
    {B.slice(1, 4).map(([x, y, r], i) => <circle key={'h' + i} cx={x - 14} cy={y - 22} r={r * 0.42} fill="#fff" opacity={0.32} />)}
    <circle cx={-88} cy={42} r={20} fill="#ff6a7a" opacity={0.4} /><circle cx={88} cy={42} r={20} fill="#ff6a7a" opacity={0.4} />
    {acc === 'antifaz' && <path d="M-124,-46 Q0,-76 124,-46 Q122,40 58,30 Q14,24 0,4 Q-14,24 -58,30 Q-122,40 -124,-46 Z" fill="#2a2238" {...P} strokeWidth={9} />}
    <Ojitos y={-12} sep={54} r={38} tipo={ojos} mira={mira} piel={c} /><Boquita y={56} tipo={boca} w={36} />
    {acc === 'corona' && <path d="M-84,-130 L-104,-238 L-44,-186 L0,-262 L44,-186 L104,-238 L84,-130 Q0,-104 -84,-130 Z" fill="#ffd23f" {...P} strokeWidth={12} />}
  </g>;
};

/** Nariz personaje de frente; (0,0) = centro, ≈ 460 de ancho, pies en y≈360 */
export const NarizP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; brazos?: 'abajo' | 'abraza' | 'para' | 'cartas' | 'arriba'; tapa?: boolean; patas?: boolean; lentes?: boolean }> = ({ ojos = 'normal', boca = 'sonrisa', mira = [0, 0], brazos = 'abajo', tapa = false, patas = true, lentes = false, ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4), h = 1 + Math.max(0, Math.sin(f / 7)) * 0.16;
  const A: Record<string, [string, string]> = { abajo: [`M-190,80 Q-280,140 ${-262 + w * 8},250`, `M190,80 Q280,140 ${262 - w * 8},250`], abraza: ['M-190,70 Q-330,60 -400,-60', 'M190,80 Q280,140 262,250'], para: ['M-190,70 Q-330,60 -400,-60', `M190,70 Q300,60 ${366 + w * 12},-10`], cartas: ['M-190,80 Q-290,190 -150,236', 'M190,80 Q290,190 150,236'], arriba: [`M-190,60 Q-300,-20 ${-290 + w * 24},-180`, `M190,60 Q300,-20 ${290 - w * 24},-180`] };
  const D = 'M-70,-250 Q0,-300 70,-250 Q92,-80 150,-10 Q250,20 240,120 Q226,214 120,196 Q60,236 0,214 Q-60,236 -120,196 Q-226,214 -240,120 Q-250,20 -150,-10 Q-92,-80 -70,-250 Z';
  return <g transform={T(b)}>
    {patas && <><ellipse cy={370} rx={230} ry={28} fill="#000" opacity={0.3} />{[-1, 1].map((g) => <g key={g}><Ln d={`M${g * 74},190 L${g * 82},334`} w={32} c="#f2a87c" /><path d={`M${g * 82 - 60},366 q0,-50 60,-50 q66,0 66,50 Z`} fill="#3f7fe0" {...P} strokeWidth={11} /></g>)}</>}
    {A[brazos].map((d, i) => <Ln key={i} d={d} w={34} c="#f2a87c" />)}
    <path d={D} fill="url(#ol-na)" {...P} strokeWidth={15} />
    <path d="M-34,-220 Q-44,-90 -96,-14" stroke="#fff" strokeOpacity={0.6} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-128,44 Q-176,72 -150,140 M128,44 Q176,72 150,140" stroke="#a8542e" strokeWidth={11} fill="none" strokeLinecap="round" />
    {[-1, 1].map((g) => <ellipse key={g} cx={g * 92} cy={156} rx={42 * h} ry={27 * h} fill="#5a1c1a" {...P} strokeWidth={9} transform={`rotate(${g * -10},${g * 92},156)`} />)}
    {[[-112, 142], [-80, 138], [80, 138], [112, 142]].map(([x, y]) => <path key={x} d={`M${x},${y - 4} q${w * 5},22 ${w * 3},36`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <Ojitos y={-112} sep={56} r={48} tipo={ojos} mira={mira} piel="#f2a87c" /><Boquita y={24} tipo={boca} w={42} />
    {lentes && <g><path d="M-124,-150 L124,-150 L112,-84 Q66,-58 16,-92 L0,-114 L-16,-92 Q-66,-58 -112,-84 Z" fill="#1a1a2a" {...P} strokeWidth={10} /><path d="M-96,-130 l36,0 M36,-130 l36,0" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>}
    {tapa && <g transform="translate(0,176)"><path d="M-150,-26 Q0,-70 150,-26 L150,26 Q0,-10 -150,26 Z" fill="#ffd23f" {...P} strokeWidth={12} /><circle cy={-30} r={30} fill="#c8d0e0" {...P} strokeWidth={10} /></g>}
  </g>;
};

/** Cabeza de perfil (mira a la izquierda) en corte: aire → células olfatorias → bulbo → cerebro. k = avance de la señal */
export const CaraOlor: React.FC<{ k?: number; c?: string; ojos?: Ojos; boca?: BocaP; mol?: string }> = ({ k = 0, c = 'url(#ol-pi)', ojos = 'feliz', boca = 'grande', mol = '#a8e04a' }) => {
  const f = useCurrentFrame(), on = lin(k, [0.35, 0.5], [0, 1]);
  return <g>
    <path d="M1300,520 Q900,400 560,480 Q330,560 316,800 Q312,900 268,1000 L120,1200 Q96,1260 190,1290 L250,1296 Q236,1380 280,1400 Q250,1470 300,1500 Q290,1640 460,1640 L640,1630 L640,2200 L1400,2200 Z" fill={c} {...P} strokeWidth={17} />
    <path d="M196,1236 Q330,1240 420,1210 Q560,1170 700,1240 Q790,1300 780,1420 L770,2200 L920,2200 L920,1400 Q920,1100 640,1040 Q440,1000 360,1060 Q290,1140 196,1236 Z" fill="#8a2440" {...P} strokeWidth={14} />
    {[1090, 1150].map((y, i) => <path key={y} d={`M${400 - i * 30},${y} Q560,${y - 40} ${680 + i * 30},${y + 50} Q560,${y + 30} ${400 - i * 30},${y} Z`} fill="#f08a9a" {...P} strokeWidth={9} />)}
    {Array.from({ length: 9 }).map((_, i) => { const x = 420 + i * 30, y = 1032 - Math.sin(i / 8 * Math.PI) * 16 + i * 2; return <g key={i}><path d={`M${x},${y} L${x + 8},${y - 74}`} stroke={INK} strokeWidth={17} /><path d={`M${x},${y} L${x + 8},${y - 74}`} stroke={on > 0.1 && Math.floor(f / 3 + i) % 2 ? '#fff27a' : '#ffc23f'} strokeWidth={8} /><circle cx={x} cy={y} r={14} fill="#ffc23f" {...P} /></g>; })}
    {on > 0 && <ellipse cx={550} cy={940} rx={220} ry={70} fill="#fff27a" opacity={on * 0.7} filter="url(#ol-bl)" />}
    <path d="M700,930 Q900,980 1010,860" stroke={INK} strokeWidth={56} fill="none" /><path d="M700,930 Q900,980 1010,860" stroke="#ffc23f" strokeWidth={36} fill="none" />{k > 0.5 && <path d="M700,930 Q900,980 1010,860" stroke="#fff" strokeWidth={16} strokeDasharray="30 40" strokeDashoffset={-f * 9} fill="none" />}
    <rect x={400} y={892} width={330} height={76} rx={38} fill="#ffc23f" {...P} strokeWidth={13} /><path d="M440,912 L600,912" stroke="#fff" strokeOpacity={0.7} strokeWidth={13} strokeLinecap="round" />
    <g>{k > 0.65 && <ellipse cx={780} cy={690} rx={400} ry={260} fill="#fff27a" opacity={lin(k, [0.65, 0.85], [0, 0.7])} filter="url(#ol-bl)" />}<path d="M430,790 Q390,640 520,590 Q590,500 730,530 Q860,480 980,560 Q1130,580 1120,720 Q1140,850 1000,870 Q880,900 780,850 Q600,890 430,790 Z" fill="url(#ol-ce)" {...P} strokeWidth={15} /><path d="M520,640 q50,-40 90,10 t90,0 M880,570 q40,40 -6,80 t30,80 M960,800 q50,-40 80,10 M600,800 q40,30 90,0" stroke="#b03a6a" strokeWidth={13} fill="none" strokeLinecap="round" /><Ojitos x={760} y={680} sep={58} r={46} tipo={ojos} mira={[-0.6, 0.4]} piel="#f58ab0" /><Boquita x={760} y={760} tipo={boca} w={40} /></g>
    {Array.from({ length: 7 }).map((_, i) => { const p = ((f / 46 + i / 7) % 1), x = lin(p, [0, 0.45, 1], [-60, 260, 520]), y = lin(p, [0, 0.45, 1], [1330, 1220, 1064]) + Math.sin(f / 4 + i * 2) * 12; return <g key={i} opacity={lin(p, [0, 0.08, 0.9, 1], [0, 1, 1, 0])}><circle cx={x + 24} cy={y - 12} r={16} fill="#ffe45a" {...P} strokeWidth={5} /><circle cx={x} cy={y} r={25} fill={mol} {...P} strokeWidth={7} /></g>; })}
  </g>;
};

/** El asco: guardia de seguridad verde; pies en y≈420 */
export const GuardiaA: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; alto?: boolean; patas?: boolean }> = ({ ojos = 'enojo', boca = 'plana', mira = [0, 0], alto = false, patas = true, ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5) * 6;
  return <g transform={T(b)}>
    {patas && <><ellipse cy={426} rx={260} ry={30} fill="#000" opacity={0.3} />{[-1, 1].map((g) => <g key={g}><Ln d={`M${g * 86},230 L${g * 92},390`} w={50} c="#22263a" /><path d={`M${g * 92 - 66},424 q0,-54 66,-54 q74,0 74,54 Z`} fill="#0e0e16" {...P} strokeWidth={11} /></g>)}</>}
    <Ln d={`M-210,40 Q-330,120 ${-250 + w},220`} w={52} c="#22263a" />
    {!alto && <Ln d={`M210,40 Q330,120 ${250 - w},220`} w={52} c="#22263a" />}
    <path d="M-220,-60 Q-230,-260 0,-270 Q230,-260 220,-60 L230,190 Q220,280 0,284 Q-220,280 -230,190 Z" fill="url(#ol-gu)" {...P} strokeWidth={15} />
    <path d="M-226,60 Q0,20 226,60 L230,190 Q220,280 0,284 Q-220,280 -230,190 Z" fill="#22263a" {...P} strokeWidth={13} /><path d="M-60,44 L0,130 L60,44 Z" fill="#fff" {...P} strokeWidth={9} /><path d="M-14,70 L14,70 L20,170 L0,196 L-20,170 Z" fill="#e8303a" {...P} strokeWidth={8} /><path d="M120,100 l44,12 l-6,50 q-10,26 -34,34 q-20,-14 -24,-36 Z" fill="#ffd23f" {...P} strokeWidth={8} />
    <path d="M-176,-150 Q-150,-220 -80,-236" stroke="#fff" strokeOpacity={0.7} strokeWidth={20} fill="none" strokeLinecap="round" />
    <Ojitos y={-110} sep={74} r={54} tipo={ojos} mira={mira} piel="#6ab83a" /><Boquita y={-22} tipo={boca} w={48} />
    <path d="M-214,-216 Q-230,-330 0,-346 Q230,-330 214,-216 Q0,-268 -214,-216 Z" fill="#22263a" {...P} strokeWidth={14} /><path d="M-190,-226 Q0,-272 190,-226 Q150,-176 0,-190 Q-150,-176 -190,-226 Z" fill="#0e0e16" {...P} strokeWidth={11} /><circle cy={-296} r={30} fill="#ffd23f" {...P} strokeWidth={9} />
    {alto && <g><Ln d="M210,60 Q300,80 300,-20" w={52} c="#22263a" /><g transform={`translate(300,-110) rotate(${w})`}>{[-54, -18, 18, 54].map((k, i) => <path key={k} d={`M${k},0 L${k * 1.2},${-96 - (i === 1 || i === 2 ? 26 : 0)}`} stroke={INK} strokeWidth={50} strokeLinecap="round" />)}{[-54, -18, 18, 54].map((k, i) => <path key={'c' + k} d={`M${k},0 L${k * 1.2},${-96 - (i === 1 || i === 2 ? 26 : 0)}`} stroke="#8ad04a" strokeWidth={30} strokeLinecap="round" />)}<rect x={-78} y={-40} width={156} height={124} rx={48} fill="#8ad04a" {...P} strokeWidth={12} /><path d="M-66,-24 L66,-24" stroke="#8ad04a" strokeWidth={26} /></g></g>}
  </g>;
};

/** Pañal con carita; `sucio` pinta el olor */
export const PanalP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; sucio?: boolean; cinta?: string }> = ({ ojos = 'normal', boca = 'plana', sucio = true, cinta = '#6ec8ff', ...b }) => {
  const f = useCurrentFrame();
  return <g transform={T(b)}>{sucio && [-90, 0, 90].map((k, i) => <path key={k} d={`M${k},-150 q${26 * Math.sin(f / 5 + i)},-40 0,-74 q${-26 * Math.sin(f / 5 + i)},-34 0,-66`} stroke="#b8d84a" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.85} />)}
    <path d="M-220,-110 Q0,-70 220,-110 L226,-10 Q130,10 96,150 Q0,190 -96,150 Q-130,10 -226,-10 Z" fill="#fff" {...P} strokeWidth={14} /><path d="M-214,-60 Q-110,-30 -80,140 M214,-60 Q110,-30 80,140" stroke="#c8d8e8" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-216,-104 l78,14 l-4,44 l-78,-10 Z M216,-104 l-78,14 l4,44 l78,-10 Z" fill={cinta} {...P} strokeWidth={9} />
    <Ojitos y={-10} sep={44} r={34} tipo={ojos} piel="#fff" /><Boquita y={60} tipo={boca} w={32} /></g>;
};
/** Etiqueta colgante con dibujo (children) */
export const EtiquetaO: React.FC<Base & { c?: string; children?: React.ReactNode }> = ({ c = '#ffe27a', children, ...b }) => <g transform={T(b)}><path d="M0,-150 Q20,-120 0,-96" stroke={INK} strokeWidth={10} fill="none" /><path d="M-60,-100 L60,-100 L100,-50 L100,110 L-100,110 L-100,-50 Z" fill={c} {...P} strokeWidth={13} /><circle cy={-70} r={14} fill="#fff" {...P} strokeWidth={7} /><g transform="translate(0,30)">{children}</g></g>;

export const RosaP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; c?: string; cara?: boolean }> = ({ ojos = 'feliz', boca = 'sonrisa', c = '#e8305a', cara = true, ...b }) => { const f = useCurrentFrame(), v = Math.sin(f / 9 + b.x) * 3; return <g transform={T({ ...b, r: (b.r ?? 0) + v })}><Ln d="M0,60 Q-14,220 0,420" w={20} c="#3a9a4a" /><path d="M0,260 Q-110,170 -150,260 Q-90,320 0,300 M0,200 Q100,110 150,190 Q90,260 0,240" fill="#4ab85a" {...P} strokeWidth={10} />
  {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-84} rx={78} ry={70} fill={c} {...P} strokeWidth={11} transform={`rotate(${a})`} />)}<circle r={92} fill={c} {...P} strokeWidth={11} /><path d="M-60,-46 Q0,-92 60,-46" stroke="#fff" strokeOpacity={0.5} strokeWidth={14} fill="none" strokeLinecap="round" />{cara && <><Ojitos y={-6} sep={36} r={27} tipo={ojos} piel={c} /><Boquita y={42} tipo={boca} w={26} /></>}</g>; };

/** Caja sorpresa: `abre` 0-1 dispara a children con un resorte; base en y≈300 */
export const CajaSorpresa: React.FC<Base & { abre?: number; children?: React.ReactNode }> = ({ abre = 0, children, ...b }) => { const h = abre * 470; return <g transform={T(b)}><ellipse cy={306} rx={270} ry={32} fill="#000" opacity={0.3} />
  <g transform={`translate(210,-30) rotate(${abre * 118})`}><rect x={-434} y={-34} width={448} height={56} rx={14} fill="#ffd23f" {...P} strokeWidth={13} /></g>
  {abre > 0.05 && <g><path d={`M0,40 ${Array.from({ length: 8 }).map((_, i) => `L${i % 2 ? -66 : 66},${20 - (h * (i + 0.5)) / 8}`).join(' ')} L0,${-h}`} stroke={INK} strokeWidth={36} fill="none" strokeLinejoin="round" /><path d={`M0,40 ${Array.from({ length: 8 }).map((_, i) => `L${i % 2 ? -66 : 66},${20 - (h * (i + 0.5)) / 8}`).join(' ')} L0,${-h}`} stroke="#d8dce8" strokeWidth={17} fill="none" strokeLinejoin="round" /><g transform={`translate(0,${-h - 90}) scale(${0.4 + abre * 0.7})`}>{children}</g></g>}
  <rect x={-220} y={0} width={440} height={300} rx={20} fill="#8a4ae0" {...P} strokeWidth={15} />{[[-130, 90], [0, 190], [130, 90]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={42} fill="#ff8ac0" {...P} strokeWidth={9} />)}</g>; };

/** Postes dorados con cuerda de terciopelo */
export const CadenaO: React.FC<{ y: number }> = ({ y }) => <g>{[120, 960].map((x) => <g key={x}><path d={`M${x},${y - 250} L${x},${y}`} stroke={INK} strokeWidth={48} /><path d={`M${x},${y - 250} L${x},${y}`} stroke="#ffd23f" strokeWidth={26} /><circle cx={x} cy={y - 270} r={38} fill="#ffd23f" {...P} strokeWidth={12} /><path d={`M${x - 80},${y + 14} q80,-50 160,0 Z`} fill="#ffd23f" {...P} strokeWidth={12} /></g>)}<Ln d={`M150,${y - 220} Q540,${y - 40} 930,${y - 220}`} w={34} c="#e8203a" /></g>;

/** Arco detector de aeropuerto; children pasan por el centro */
export const ArcoDet: React.FC<{ alarma?: number; children?: React.ReactNode }> = ({ alarma = 0, children }) => { const f = useCurrentFrame(), r = alarma > 0 && Math.floor(f / 3) % 2; return <g><path d="M190,1560 L190,720 Q190,620 300,620 L780,620 Q890,620 890,720 L890,1560 L770,1560 L770,740 L310,740 L310,1560 Z" fill="#8a94b0" {...P} strokeWidth={16} /><path d="M220,1500 L220,740" stroke="#fff" strokeOpacity={0.5} strokeWidth={20} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={380 + i * 80} cy={680} r={24} fill={r ? '#ff2a2a' : alarma ? '#8a1a1a' : '#5ae07a'} {...P} strokeWidth={8} />)}{r ? <ellipse cx={540} cy={690} rx={380} ry={120} fill="#ff2a2a" opacity={0.6} filter="url(#ol-bl)" /> : null}{children}</g>; };

export const CartaN: React.FC<Base & { palo?: 'nariz' | 'as' }> = ({ palo = 'as', ...b }) => <g transform={T(b)}><rect x={-80} y={-115} width={160} height={230} rx={20} fill="#fffaf0" {...P} strokeWidth={12} />{palo === 'as' ? <path d="M0,-60 Q70,0 50,36 Q24,58 6,30 L22,72 L-22,72 L-6,30 Q-24,58 -50,36 Q-70,0 0,-60 Z" fill={INK} /> : <path d="M0,62 L-54,2 Q-64,-46 -26,-52 Q-4,-52 0,-26 Q4,-52 26,-52 Q64,-46 54,2 Z" fill="#e8303a" />}</g>;
export const useUid = () => 'o' + useId().replace(/[^a-zA-Z0-9]/g, '');
