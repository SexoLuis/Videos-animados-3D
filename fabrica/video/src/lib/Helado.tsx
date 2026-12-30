/**
 * Piezas de «cerebro-congelado» (30-dic-2026): HeladoP (cono con cara; `guantes`, `muerde`, `lentes`, `brazos`), CerebroHielo (cerebro dentro de un bloque de hielo; `rompe`), CabezaFrio (cabeza en corte con cerebro, paladar
 * y nervio trigémino; `frio`, `nervio`, `frente`, `helado`), BovedaP (el paladar como techo, con pliegues y vasos; `d` −1 encogidos … 1 abiertos; children), VasitoP (vaso de sangre con cara; `d`, `escarcha`), NervioT (nervio de tres ramas
 * con cara; `despierta`), CaraRamas (tres ramas sobre una Persona), CasaT (casa con techo quejumbroso; `queja`), Conmutador (tablero con dos focos). Poner <DefsHe /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos, Cerebro } from './Cuerpo';
import type { BocaP } from './Piezas';
import { CabezaCorteS } from './Saliva';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const DefsHe: React.FC = () => (
  <defs>
    <radialGradient id="he-fr" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#ffd8ea" /><stop offset="0.55" stopColor="#ff8ac0" /><stop offset="1" stopColor="#d0488a" /></radialGradient>
    <radialGradient id="he-me" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#e0fff0" /><stop offset="0.55" stopColor="#8af0c8" /><stop offset="1" stopColor="#3aa888" /></radialGradient>
    <linearGradient id="he-co" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd08a" /><stop offset="1" stopColor="#c8803a" /></linearGradient>
    <linearGradient id="he-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity={0.85} /><stop offset="0.45" stopColor="#9ae4ff" stopOpacity={0.55} /><stop offset="1" stopColor="#3a9ae0" stopOpacity={0.7} /></linearGradient>
    <linearGradient id="he-pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c83a5a" /><stop offset="1" stopColor="#ff9aa4" /></linearGradient>
    <linearGradient id="he-va" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a90" /><stop offset="0.5" stopColor="#e8404e" /><stop offset="1" stopColor="#8a1428" /></linearGradient>
    <linearGradient id="he-ne" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6a8" /><stop offset="0.5" stopColor="#ffd23f" /><stop offset="1" stopColor="#e08a1a" /></linearGradient>
    <filter id="he-bl" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);

export const HeladoP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; guantes?: number; muerde?: number; lentes?: boolean; brazos?: 'no' | 'arriba' | 'jarras' }> = ({ ojos = 'feliz', boca = 'grande', mira = [0, 0], guantes = 0, muerde = 0, lentes = false, brazos = 'no', ...b }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4) * 18, id = 'he' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return <g transform={T(b)}>
    {[-1, 1].map((g) => { const p = ((f * 2 + (g > 0 ? 30 : 0)) % 60) / 60; return <circle key={g} cx={g * (190 + p * 60)} cy={-40 - p * 60} r={34 + p * 40} fill="#e8faff" opacity={0.4 * (1 - p)} filter="url(#he-bl)" />; })}
    {brazos === 'arriba' && <><Ln d={`M-150,40 Q-240,20 ${-240 + w},-110`} w={26} c="#ff8ac0" /><Ln d={`M150,40 Q240,20 ${240 - w},-110`} w={26} c="#ff8ac0" /></>}{brazos === 'jarras' && <><Ln d="M-150,40 Q-260,90 -130,160" w={26} c="#ff8ac0" /><Ln d="M150,40 Q260,90 130,160" w={26} c="#ff8ac0" /></>}
    <path d="M-140,110 L140,110 L16,440 Q0,466 -16,440 Z" fill="url(#he-co)" {...P} strokeWidth={13} /><path d="M-104,130 L46,350 M-40,120 L76,280 M30,120 L106,210 M104,130 L-46,350 M40,120 L-76,280 M-30,120 L-106,210" stroke="#8a4a1a" strokeWidth={8} opacity={0.75} />
    <mask id={id}><rect x={-400} y={-500} width={800} height={1000} fill="#fff" />{muerde > 0 && [0, 1, 2].map((i) => <circle key={i} cx={210 - i * 66} cy={-270 + i * 8} r={96 * muerde} fill="#000" />)}</mask>
    <g mask={`url(#${id})`}><circle cy={-160} r={146} fill="url(#he-me)" {...P} strokeWidth={13} />{[[-70, -210], [10, -260], [70, -190], [-20, -170], [86, -250]].map(([a, c], i) => <path key={i} d={`M${a},${c} l22,${i % 2 ? 12 : -14}`} stroke="#5a2a14" strokeWidth={15} strokeLinecap="round" />)}</g>
    <path d="M-176,60 Q-190,-120 0,-124 Q190,-120 176,60 Q178,120 140,116 Q124,166 96,120 Q60,150 34,118 Q4,178 -34,120 Q-70,150 -96,116 Q-130,146 -146,110 Q-180,112 -176,60 Z" fill="url(#he-fr)" {...P} strokeWidth={13} />
    <path d="M-132,-10 Q-120,-76 -56,-92" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.85} /><Ojitos y={4} sep={62} r={42} tipo={ojos} mira={mira} piel="#ff8ac0" /><Boquita y={76} tipo={boca} w={38} />
    {lentes && <path d="M-124,-30 L124,-30 L112,34 Q62,62 16,8 L-16,8 Q-62,62 -112,34 Z" fill="#141020" {...P} strokeWidth={9} />}
    {guantes > 0 && [-1, 1].map((g) => { const k = Math.max(0, Math.sin(f / 2.4 + (g > 0 ? 3.1 : 0))) * guantes; return <g key={g}><Ln d={`M${g * 150},40 Q${g * 250},0 ${g * 190},${-150 - k * 190}`} w={28} c="#ff8ac0" /><g transform={`translate(${g * 190},${-190 - k * 190})`}><path d="M-62,40 Q-84,-60 0,-74 Q84,-66 66,30 Q60,56 0,58 Q-50,58 -62,40 Z" fill="#3f8ff0" {...P} strokeWidth={12} /><rect x={-46} y={44} width={92} height={34} rx={14} fill="#fff" {...P} strokeWidth={9} /><path d="M-34,-20 Q-26,-46 0,-50" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" /></g></g>; })}
  </g>;
};

/** Cerebro atrapado en un cubo de hielo. rompe 0-1 = los pedazos salen volando */
export const CerebroHielo: React.FC<Base & { rompe?: number; ojos?: Ojos; boca?: BocaP }> = ({ rompe = 0, ojos = 'susto', boca = 'triste', ...b }) => {
  const f = useCurrentFrame(), t = rompe > 0 ? 0 : Math.sin(f * 2.4) * 5;
  return <g transform={T(b)}><ellipse cy={390} rx={430} ry={46} fill="#000" opacity={0.35} /><g transform={`translate(${t},20) scale(1.55)`}><Cerebro ojos={ojos} boca={boca} patas={rompe} color={rompe ? undefined : '#c8a8e8'} /></g>
    {rompe < 1 && <g opacity={1 - rompe}>{([['M-360,-330 L40,-330 L-60,30 L-360,-40 Z', -1, -1], ['M40,-330 L360,-330 L360,-20 L-60,30 Z', 1, -1], ['M-360,-40 L-60,30 L-20,370 L-360,370 Z', -1, 0.5], ['M-60,30 L360,-20 L360,370 L-20,370 Z', 1, 0.5]] as [string, number, number][]).map(([d, gx, gy], i) => <path key={i} d={d} fill="url(#he-hi)" stroke={rompe > 0 ? INK : 'none'} strokeWidth={11} strokeLinejoin="round" transform={`translate(${gx * rompe * 420},${gy * rompe * 420 + rompe * rompe * 300}) rotate(${gx * rompe * 50})`} />)}</g>}
    {rompe === 0 && <g><rect x={-360} y={-330} width={720} height={700} rx={54} fill="none" {...P} strokeWidth={16} /><path d="M-310,-90 L-310,-280 L-130,-280 M-310,-20 L-310,20" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M300,320 L300,150 M220,320 L250,320" stroke="#fff" strokeWidth={16} opacity={0.7} strokeLinecap="round" />
      {[-290, -200, -80, 70, 190, 290].map((x, i) => <path key={x} d={`M${x - 34},366 L${x + 34},366 L${x},${440 + (i % 3) * 44} Z`} fill="#d8f6ff" {...P} strokeWidth={9} />)}{[[-240, 220], [230, -220], [120, 290]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y})`} d="M-34,0 L34,0 M-17,-30 L17,30 M17,-30 L-17,30" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(f / 5 + i)} />)}</g>}
  </g>;
};

/** Cabeza en corte (mira a la izquierda) con el recorrido del dolor. frio, nervio y frente van de 0 a 1 */
export const CabezaFrio: React.FC<Base & { frio?: number; nervio?: number; frente?: number; helado?: boolean; cerebro?: Ojos; bocaC?: BocaP; abre?: number; lengua?: number }> = ({ frio = 0, nervio = 0, frente = 0, helado = true, cerebro = 'normal', bocaC = 'sonrisa', abre = 0.7, ...b }) => {
  const f = useCurrentFrame(), pul = 0.65 + 0.35 * Math.sin(f / 2.6), ram = ['M170,40 Q40,-140 -280,-170', 'M170,40 Q20,90 -230,150', 'M170,40 Q120,240 -60,500'];
  return <CabezaCorteS x={b.x} y={b.y} s={b.s} dormido={false} abre={abre} lengua="susto" bocaL="o" pelo="#7a3a1a">
    <path d="M-210,-250 Q-190,-420 40,-424 Q310,-410 320,-190 Q320,-60 210,-40 Q90,-30 60,-80 Q-110,-60 -180,-130 Q-216,-180 -210,-250 Z" fill="#ff9ac8" {...P} strokeWidth={12} />
    <path d="M-150,-290 q50,-50 100,0 t100,0 t100,0 t100,20 M-160,-190 q50,40 100,0 t100,10 M100,-190 q60,-40 110,10 t70,60 M120,-110 q50,-30 100,10" stroke="#c84a88" strokeWidth={11} fill="none" strokeLinecap="round" /><Ojitos x={20} y={-250} sep={64} r={42} tipo={cerebro} piel="#ff9ac8" /><Boquita x={20} y={-168} tipo={bocaC} w={38} />
    {nervio > 0 && <g fill="none" strokeLinecap="round">{ram.map((d) => <path key={d} d={d} stroke={INK} strokeWidth={42} />)}{ram.map((d) => <path key={d} d={d} stroke="url(#he-ne)" strokeWidth={26} />)}{ram.map((d) => <path key={d} d={d} stroke="#fff" strokeWidth={13} strokeDasharray="18 60" strokeDashoffset={f * 11} opacity={nervio} />)}<ellipse cx={170} cy={40} rx={58} ry={44} fill="#ffd23f" {...P} strokeWidth={12} /><Ojitos x={170} y={36} sep={20} r={16} tipo="susto" piel="#ffd23f" /></g>}
    {frio > 0 && <g><ellipse cx={-130} cy={150} rx={230} ry={90} fill="#5ad8ff" opacity={0.75 * frio * pul} filter="url(#he-bl)" /><path d="M-250,176 Q-120,104 10,112 Q74,120 92,196" stroke="#e8fbff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={frio} />{[-210, -130, -50, 20].map((x, i) => <path key={x} transform={`translate(${x},${186 - i * 12}) rotate(${f * 2 + i * 20})`} d="M-22,0 L22,0 M-11,-19 L11,19 M11,-19 L-11,19" stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}</g>}
    {helado && <HeladoP x={-440} y={330} s={0.62} r={62} ojos="enojo" />}
    {frente > 0 && <g><circle cx={-280} cy={-170} r={190} fill="#ff3a2a" opacity={0.7 * frente * pul} filter="url(#he-bl)" />{[-50, 0, 50].map((a) => <path key={a} transform={`translate(-330,-190) rotate(${a})`} d="M-30,0 L-90,-26 L-80,10 L-160,-6" stroke={INK} strokeWidth={34} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}{[-50, 0, 50].map((a) => <path key={a} transform={`translate(-330,-190) rotate(${a})`} d="M-30,0 L-90,-26 L-80,10 L-160,-6" stroke="#ffe04a" strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}</g>}
  </CabezaCorteS>;
};

/** Vaso de sangre horizontal con cara. d −1 encogido … 1 abierto */
export const VasitoP: React.FC<Base & { d: number; ojos?: Ojos; boca?: BocaP; largo?: number; escarcha?: number }> = ({ d, ojos = 'normal', boca = 'plana', largo = 420, escarcha = 0, ...b }) => {
  const f = useCurrentFrame(), h = 100 + d * 62, L = largo, q = `M${-L},-110 Q${-L * 0.6},${-h} 0,${-h} Q${L * 0.6},${-h} ${L},-110 L${L},110 Q${L * 0.6},${h} 0,${h} Q${-L * 0.6},${h} ${-L},110 Z`, id = 'hv' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return <g transform={T(b)}>{d > 0.4 && <ellipse rx={L} ry={h + 60} fill="#ff6a3a" opacity={0.5} filter="url(#he-bl)" />}<path d={q} fill={escarcha > 0.3 ? '#c8a0d8' : 'url(#he-va)'} {...P} strokeWidth={15} /><clipPath id={id}><path d={q} /></clipPath>
    <g clipPath={`url(#${id})`}>{Array.from({ length: 9 }).map((_, i) => { const u = ((f * (2 + d * 1.6) + i * 48) % 432) / 432, x = -L + u * 2 * L, y = (((i * 37) % 5) - 2) * h * 0.3; return <g key={i} transform={`translate(${x},${y}) scale(${0.7 + 0.2 * d})`}><ellipse rx={40} ry={30} fill="#ff6a6a" stroke="#7a1020" strokeWidth={8} /><ellipse rx={18} ry={11} fill="#c82a3a" /></g>; })}</g>
    <path d={`M${-L * 0.7},${-h * 0.72} Q${-L * 0.3},${-h * 0.82} ${L * 0.1},${-h * 0.8}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.75} />{[-0.75, -0.5, 0.5, 0.75].map((k) => <path key={k} d={`M${k * L},${-105} Q${k * L + 22},0 ${k * L},105`} stroke="#7a1020" strokeWidth={9} fill="none" opacity={0.5} />)}
    {escarcha > 0 && <g opacity={escarcha}>{[-300, -170, -40, 100, 230, 320].map((x, i) => <path key={x} transform={`translate(${x},${i % 2 ? -h * 0.8 : h * 0.8})`} d="M-28,0 L28,0 M-14,-24 L14,24 M14,-24 L-14,24" stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}</g>}
    <g transform={`scale(${0.42 + 0.5 * (d + 1) / 2})`}><Ojitos y={-20} sep={62} r={44} tipo={ojos} piel="#e8404e" /><Boquita y={50} tipo={boca} w={40} /></g></g>;
};

/** El paladar visto como techo abovedado (mundo fijo): pliegues, vasos dentro del tejido, muelas a los lados y lengua de piso. */
export const BovedaP: React.FC<{ d?: number; frio?: number; ojos?: Ojos; boca?: BocaP; children?: React.ReactNode; piso?: boolean }> = ({ d = 0, frio = 0, ojos, boca = 'plana', children, piso = true }) => {
  const f = useCurrentFrame(), v = 24 + d * 15, c = mix('#ff9aa4', '#9ac8f0', frio * 0.6);
  const vs = ['M-60,700 Q200,470 540,560 Q880,470 1140,700', 'M120,640 Q230,760 210,880', 'M960,640 Q850,760 870,880', 'M400,560 Q420,640 380,720', 'M680,560 Q660,640 700,720'];
  return <g><rect x={-400} y={-400} width={1900} height={2900} fill="#4a0c26" />
    <path d="M-400,-400 L1480,-400 L1480,1500 L1000,1500 Q1010,860 540,850 Q70,860 80,1500 L-400,1500 Z" fill={mix('#d8485e', '#5a7ac8', frio * 0.45)} {...P} strokeWidth={16} />
    <g fill="none" strokeLinecap="round">{vs.map((p) => <path key={p} d={p} stroke={INK} strokeWidth={v + 16} />)}{vs.map((p) => <path key={p} d={p} stroke="#ff4a4a" strokeWidth={v} />)}{vs.map((p) => <path key={p} d={p} stroke="#ffd0c8" strokeWidth={v * 0.36} strokeDasharray="16 38" strokeDashoffset={-f * (3 + d * 3)} />)}</g>
    <path d="M40,1500 Q30,830 540,810 Q1050,830 1040,1500 L968,1500 Q960,930 540,916 Q120,930 112,1500 Z" fill={c} {...P} strokeWidth={14} />
    {[0, 1, 2].map((i) => [-1, 1].map((g) => <path key={i + '' + g} d={`M${540 + g * 40},${868 - i * 4} Q${540 + g * (140 + i * 80)},${864 + i * 10} ${540 + g * (190 + i * 90)},${900 + i * 48}`} stroke={mix(c, '#7a1a34', 0.45)} strokeWidth={13} fill="none" strokeLinecap="round" />))}
    {[-1, 1].map((g) => [0, 1].map((i) => <path key={g + '' + i} transform={`translate(${540 + g * (462 - i * 0)},${1330 + i * 190})`} d="M-84,-84 Q-84,-112 0,-104 Q84,-112 84,-84 L74,60 Q58,96 26,64 Q0,46 -26,64 Q-58,96 -74,60 Z" fill="#fffdf4" {...P} strokeWidth={12} />))}
    {piso && <><path d="M60,2200 Q60,1640 330,1590 Q470,1570 540,1620 Q610,1570 750,1590 Q1020,1640 1020,2200 Z" fill="#f0607a" {...P} strokeWidth={15} /><path d="M200,1690 Q260,1640 350,1636" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} /></>}
    {ojos && <g><Ojitos x={540} y={690} sep={96} r={58} tipo={ojos} mira={[0, 0.6]} piel="#d8485e" /><Boquita x={540} y={786} tipo={boca} w={50} /></g>}
    {frio > 0 && Array.from({ length: 9 }).map((_, i) => <path key={i} transform={`translate(${150 + i * 98},${1010 - Math.sin((i / 8) * 3.14) * 90}) scale(${frio})`} d="M-24,-24 L24,-24 L0,76 Z" fill="#d8f6ff" {...P} strokeWidth={9} />)}{children}</g>;
};

/** Nervio trigémino: cuerpo con tres ramas largas. despierta 0-1 */
export const NervioT: React.FC<Base & { despierta?: number; ojos?: Ojos; boca?: BocaP }> = ({ despierta = 0, ojos, boca, ...b }) => {
  const f = useCurrentFrame(), k = despierta, w = (i: number) => Math.sin(f / (k > 0.5 ? 2 : 9) + i * 2) * (k > 0.5 ? 22 : 8);
  const R = [`M-90,-60 Q-260,${-180 + w(0)} -470,${-190 + w(1)}`, `M-110,40 Q-300,${60 + w(2)} -490,${50 + w(3)}`, `M-60,120 Q-190,${270 + w(4)} -400,${330 + w(5)}`];
  return <g transform={T(b)}>{k > 0.4 && <circle r={380} fill="#ffe04a" opacity={0.5 + 0.2 * Math.sin(f / 2)} filter="url(#he-bl)" />}
    <Ln d="M130,-20 Q300,-60 520,-20" w={74} c="#ffc02a" /><path d="M170,-40 Q320,-74 500,-40" stroke="#fff6a8" strokeWidth={14} fill="none" strokeLinecap="round" />
    {R.map((d) => <Ln key={d} d={d} w={46} c="#ffd23f" />)}{k > 0.4 && R.map((d) => <path key={d} d={d} stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray="26 70" strokeDashoffset={f * 14} />)}{[[-470, -190, 1], [-490, 50, 3], [-400, 330, 5]].map(([x, y, i]) => <g key={y} transform={`translate(${x},${y + w(i)})`}>{[-40, 0, 40].map((a) => <path key={a} d="M0,0 L-66,0" transform={`rotate(${a})`} stroke={INK} strokeWidth={30} strokeLinecap="round" />)}{[-40, 0, 40].map((a) => <path key={a} d="M0,0 L-66,0" transform={`rotate(${a})`} stroke="#ffd23f" strokeWidth={15} strokeLinecap="round" />)}</g>)}
    <ellipse rx={196} ry={176} fill="url(#he-ne)" {...P} strokeWidth={15} /><path d="M-130,-70 Q-90,-130 -20,-142" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.85} /><Ojitos y={-20} sep={72} r={52} tipo={ojos ?? (k > 0.5 ? 'susto' : 'cerrados')} piel="#ffd23f" /><Boquita y={74} tipo={boca ?? (k > 0.5 ? 'grande' : 'o')} w={50} /></g>;
};

/** Tres ramas del nervio encima de una cara de frente (cabeza en 0,0; mide ≈300×345) */
export const CaraRamas: React.FC<Base & { t?: number }> = ({ t = 1, ...b }) => { const f = useCurrentFrame(); return <g transform={T(b)}>{[-1, 1].map((g) => ['M172,-10 Q140,-90 40,-116', 'M172,0 Q130,30 60,36', 'M172,10 Q150,110 60,134'].map((d, i) => <g key={g + d} transform={`scale(${g},1)`} fill="none" strokeLinecap="round" opacity={t > i / 3 ? 1 : 0}><path d={d} stroke={INK} strokeWidth={20} /><path d={d} stroke={['#ffd23f', '#5ae08a', '#5ac8ff'][i]} strokeWidth={12} /><path d={d} stroke="#fff" strokeWidth={6} strokeDasharray="8 26" strokeDashoffset={f * 4} /></g>))}</g>; };

/** Casa cuyo techo se queja. queja 0-1 */
export const CasaT: React.FC<Base & { queja?: number; children?: React.ReactNode }> = ({ queja = 0, children, ...b }) => {
  const f = useCurrentFrame(), j = queja * Math.sin(f * 1.8) * 6, e = queja * Math.abs(Math.sin(f / 5)) * 26;
  return <g transform={T(b)}><ellipse cy={560} rx={500} ry={44} fill="#000" opacity={0.3} /><rect x={-370} y={-40} width={740} height={600} fill="#ffb0b8" {...P} strokeWidth={16} /><rect x={-290} y={50} width={580} height={510} rx={250} fill="#5a0e26" {...P} strokeWidth={14} />{children}
    <g transform={`translate(${j},${-e})`}><path d="M-480,20 Q-440,-20 -400,-60 L-60,-420 Q0,-470 60,-420 L400,-60 Q440,-20 480,20 Q470,70 420,70 L-420,70 Q-470,70 -480,20 Z" fill="url(#he-pa)" {...P} strokeWidth={18} />{[-330, -210, -90, 30, 150, 270].map((x, i) => <path key={x} d={`M${x},40 q30,-44 60,0`} stroke="#a02a48" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7 - (i % 2) * 0.1} />)}<path d="M-330,-96 L-70,-370" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.6} />
      <Ojitos y={-190} sep={92} r={58} tipo={queja > 0.4 ? 'enojo' : 'normal'} piel="#e86a7c" /><Boquita y={-76} tipo={queja > 0.4 ? 'grande' : 'plana'} w={64} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-400 + i * 100 - 34},66 l68,0 l-34,${86 + (i % 3) * 44} Z`} fill="#d8f6ff" {...P} strokeWidth={10} />)}
      {queja > 0.4 && [-1, 1].map((g) => [0, 1, 2].map((i) => <path key={g + '' + i} d={`M${g * (250 + i * 70)},${-330 + i * 40} l${g * 90},-70`} stroke="#fff27a" strokeWidth={22} strokeLinecap="round" opacity={(Math.floor(f / 4) + i) % 2 ? 1 : 0.35} />))}</g></g>;
};

/** Tablero con dos focos: arriba la frente, abajo el paladar. on = 'frente' | 'paladar' */
export const Conmutador: React.FC<Base & { on: 'frente' | 'paladar' }> = ({ on, ...b }) => { const f = useCurrentFrame(), foco = (y: number, k: boolean, ic: React.ReactNode) => <g transform={`translate(0,${y})`}>{k && <circle cx={120} r={150} fill="#ff4a2a" opacity={0.6 + 0.3 * Math.sin(f / 2)} filter="url(#he-bl)" />}<rect x={-220} y={-110} width={210} height={220} rx={30} fill="#fff6e0" {...P} strokeWidth={11} />{ic}<circle cx={120} r={84} fill={k ? '#ff4a2a' : '#5a6080'} {...P} strokeWidth={13} /><path d="M76,-20 Q86,-54 116,-58" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
  return <g transform={T(b)}><rect x={-270} y={-330} width={540} height={660} rx={50} fill="#3a4a7a" {...P} strokeWidth={16} />{foco(-150, on === 'frente', <g transform="translate(-115,0)"><path d="M-66,70 L-66,-10 Q-60,-80 0,-80 Q60,-80 66,-10 L66,70 Z" fill="#f0c09a" {...P} strokeWidth={9} /><path d="M-40,-36 L40,-36" stroke="#ff3a2a" strokeWidth={24} strokeLinecap="round" /><circle cx={-24} cy={16} r={9} fill={INK} /><circle cx={24} cy={16} r={9} fill={INK} /></g>)}{foco(150, on === 'paladar', <g transform="translate(-115,0)"><path d="M-76,0 Q-60,-70 0,-70 Q60,-70 76,0 Q60,76 0,76 Q-60,76 -76,0 Z" fill="#7a1434" stroke="#e8607a" strokeWidth={18} /><path d="M-50,-24 Q0,-70 50,-24" stroke="#6ae0ff" strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M-40,48 Q0,10 40,48 Z" fill="#ff8a9a" /></g>)}</g>; };
