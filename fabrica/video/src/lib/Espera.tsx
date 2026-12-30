/**
 * Piezas de «ganas-se-quitan» (30-dic-2026): BolsaR (la bolsita al final del intestino, en corte: colon, pared por capas, sensores y anillo de la puerta; `llena`, `relaja`, `alarma`, `cierra`; children = contenido),
 * CampanaS (sensor-campana con cara; `on`), PedidoA (celular gigante con la app del pedido; `pausa`), CajaP (paquete con cara), ChatV (chat gigante con palomitas azules; `t`). Poner <DefsEp /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, pop } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
import { PopoP } from './Flota';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;

export const DefsEp: React.FC = () => (
  <defs>
    <linearGradient id="ep-mu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff8a84" /><stop offset="0.5" stopColor="#d84a5c" /><stop offset="1" stopColor="#8a1e3a" /></linearGradient>
    <linearGradient id="ep-mc" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#ffd4cc" /><stop offset="1" stopColor="#f08a94" /></linearGradient>
    <radialGradient id="ep-lu" cx="50%" cy="42%" r="65%"><stop offset="0" stopColor="#8a2a48" /><stop offset="1" stopColor="#3a0a22" /></radialGradient>
    <linearGradient id="ep-or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2a0" /><stop offset="0.5" stopColor="#ffc82a" /><stop offset="1" stopColor="#c87a10" /></linearGradient>
    <linearGradient id="ep-ca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0c080" /><stop offset="1" stopColor="#b87a3a" /></linearGradient>
    <filter id="ep-bl" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);

/** Sensor de estiramiento: campanita con cara. on 0-1 */
export const CampanaS: React.FC<Base & { on?: number; ojos?: Ojos; boca?: BocaP }> = ({ on = 0, ojos, boca, r = 0, ...b }) => {
  const f = useCurrentFrame(), v = on * Math.sin(f * 1.7 + b.x) * 16;
  return <g transform={T({ ...b, r: r + v })}>
    {on > 0 && <circle r={150} fill={Math.floor(f / 4) % 2 ? '#ff4a2a' : '#ffd23f'} opacity={0.6 * on} filter="url(#ep-bl)" />}
    <circle cy={92} r={24} fill="#c87a10" {...P} strokeWidth={9} />
    <path d="M-88,76 Q-66,40 -64,-20 Q-60,-92 0,-94 Q60,-92 64,-20 Q66,40 88,76 Q0,96 -88,76 Z" fill="url(#ep-or)" {...P} strokeWidth={11} /><circle cy={-104} r={16} fill="#ffc82a" {...P} strokeWidth={8} />
    <path d="M-42,-22 Q-40,-62 -14,-72" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.85} />
    <Ojitos y={-4} sep={27} r={22} tipo={ojos ?? (on > 0.4 ? 'susto' : 'cerrados')} piel="#ffc82a" /><Boquita y={42} tipo={boca ?? (on > 0.4 ? 'grande' : 'sonrisa')} w={22} />
    {on > 0.4 && [-1, 1].map((g) => <path key={g} d={`M${g * 112},-56 q${g * 30},50 0,100 M${g * 146},-76 q${g * 42},70 0,140`} stroke="#fff27a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={(Math.floor(f / 3) + (g > 0 ? 1 : 0)) % 2 ? 1 : 0.3} />)}
  </g>;
};

/** Bolsita del final del intestino en corte (mundo fijo, centro ≈ 540,1080). */
export const BolsaR: React.FC<{ llena?: number; relaja?: number; alarma?: number; cierra?: number; caraY?: number; ojos?: Ojos; boca?: BocaP; sensores?: boolean; children?: React.ReactNode }> = ({ llena = 0, relaja = 0, alarma = 0, cierra = 1, ojos, boca, sensores = true, children }) => {
  const f = useCurrentFrame(), t = alarma * Math.sin(f * 2.2) * 5, q = Math.sin(f / 9) * 6;
  const W = 170 + llena * 130 + relaja * 46 + q, H = 40 * relaja, a = 26 + (1 - cierra) * 74;
  const lado = (g: number, e: number, cierre: boolean) => { const X = (v: number) => 540 + g * (v + e); return cierre
    ? `L${X(a)},1640 Q${X(a)},1500 ${X(a + 14)},1452 Q${X(W + 10)},${1350 + H} ${X(W)},${1090 + H} Q${X(W - 10)},860 ${X(100)},770 Q${X(80)},700 ${X(92)},560 L${X(92)},-300`
    : `M${X(92)},-300 L${X(92)},560 Q${X(80)},700 ${X(100)},770 Q${X(W - 10)},860 ${X(W)},${1090 + H} Q${X(W + 10)},${1350 + H} ${X(a + 14)},1452 Q${X(a)},1500 ${X(a)},1640`; };
  const forma = (e: number) => `${lado(-1, e, false)} L${540 + a + e},1640 ${lado(1, e, true).replace(/^L[^Q]+/, '')} Z`;
  return <g transform={`translate(${t},0)`}>
    {alarma > 0 && <ellipse cx={540} cy={1090} rx={W + 240} ry={500} fill="#ff3a2a" opacity={alarma * (0.4 + 0.2 * Math.sin(f / 2))} filter="url(#ep-bl)" />}
    <path d={forma(104)} fill="url(#ep-mu)" {...P} strokeWidth={15} />
    {[82, 62].map((e) => <path key={e} d={forma(e)} fill="none" stroke="#a02a48" strokeWidth={8} strokeDasharray="46 22" opacity={0.7} />)}
    <path d={forma(44)} fill="url(#ep-mc)" stroke="#a02a48" strokeWidth={9} strokeLinejoin="round" /><path d={forma(0)} fill="url(#ep-lu)" {...P} strokeWidth={12} />
    {[620, 700].map((y) => [-1, 1].map((g) => <path key={y + '' + g} d={`M${540 + g * 96},${y} q${-g * 50},14 ${-g * 62},40`} stroke="#f08a94" strokeWidth={24} fill="none" strokeLinecap="round" />))}
    {[-1, 1].map((g) => <g key={g}>{[0, 1, 2].map((i) => <ellipse key={i} cx={540 + g * (a + 96)} cy={1500 + i * 62} rx={76} ry={30} fill="#e8505b" {...P} strokeWidth={10} />)}{[0, 1, 2].map((i) => <path key={i} d={`M${540 + g * (a + 60)},${1492 + i * 62} q${g * 36},-14 ${g * 70},0`} stroke="#ffc0b8" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>)}
    {children}
    {(ojos || boca) && <g><Ojitos x={540} y={905} sep={62} r={42} tipo={ojos ?? 'normal'} piel="#f08a94" /><Boquita x={540} y={985} tipo={boca ?? 'plana'} w={42} /></g>}
    {sensores && [-1, 1].map((g) => [0, 1].map((i) => <CampanaS key={g + '' + i} x={540 + g * (W + 66 - i * 14)} y={985 + i * 240 + H * 0.8} s={0.72} on={alarma} />))}
  </g>;
};

/** Paquete de cartón con cara */
export const CajaP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number] }> = ({ ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], ...b }) => <g transform={T(b)}><ellipse cy={186} rx={240} ry={28} fill="#000" opacity={0.3} />
  <path d="M-200,-110 L-150,-180 L230,-180 L200,-110 Z" fill="#ffdca0" {...P} strokeWidth={12} /><path d="M200,-110 L230,-180 L230,120 L200,180 Z" fill="#9a6028" {...P} strokeWidth={12} /><rect x={-200} y={-110} width={400} height={290} rx={12} fill="url(#ep-ca)" {...P} strokeWidth={13} />
  <path d="M-34,-180 L26,-180 L30,-110 L-30,-110 Z M-30,-104 L30,-104 L30,-50 L14,-62 L0,-48 L-14,-62 L-30,-50 Z" fill="#6ec8ff" {...P} strokeWidth={7} /><Ojitos y={20} sep={62} r={42} tipo={ojos} mira={mira} piel="#d89a5a" /><Boquita y={104} tipo={boca} w={40} />
  <path d="M-170,-80 L-170,60" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.5} /></g>;

const Cel: React.FC<{ children?: React.ReactNode; fondo: string }> = ({ children, fondo }) => <g><rect x={-370} y={-540} width={764} height={1130} rx={96} fill="#000" opacity={0.35} /><rect x={-380} y={-560} width={760} height={1130} rx={96} fill="#23233a" {...P} strokeWidth={16} /><rect x={-340} y={-518} width={680} height={1046} rx={64} fill={fondo} {...P} strokeWidth={9} /><rect x={-90} y={-496} width={180} height={40} rx={20} fill="#23233a" />{children}<path d="M-300,-440 L-300,120" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.35} /></g>;

/** App del pedido: mapa con ruta de la panza al excusado y el paquete en camino. pausa 0-1 */
export const PedidoA: React.FC<Base & { t?: number; pausa?: number }> = ({ t = 0.5, pausa = 0, ...b }) => {
  const f = useCurrentFrame(), px = -210 + t * 400, py = -90 + Math.sin(t * 6.28) * 120;
  return <g transform={T(b)}><Cel fondo="#bfe8c8">
    <path d="M-336,-300 L336,-180 M-336,80 L336,-20 M-140,-420 L-60,160 M180,-440 L120,160" stroke="#fff" strokeWidth={40} /><path d="M-330,120 Q-120,60 -40,160 L-330,200 Z" fill="#8ad4ff" />
    <path d={Array.from({ length: 21 }).map((_, i) => { const u = i / 20; return `${i ? 'L' : 'M'}${-210 + u * 400},${-90 + Math.sin(u * 6.28) * 120}`; }).join(' ')} fill="none" stroke={INK} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" /><path d={Array.from({ length: 21 }).map((_, i) => { const u = i / 20; return `${i ? 'L' : 'M'}${-210 + u * 400},${-90 + Math.sin(u * 6.28) * 120}`; }).join(' ')} fill="none" stroke="#ff7a3a" strokeWidth={20} strokeLinecap="round" strokeDasharray="30 24" strokeDashoffset={-f * 3 * (1 - pausa)} />
    <g transform="translate(232,-150)"><path d="M0,70 C-74,-10 -80,-110 0,-114 C80,-110 74,-10 0,70 Z" fill="#e8303a" {...P} strokeWidth={11} /><circle cy={-44} r={38} fill="#fff" {...P} strokeWidth={8} /><path d="M-18,-60 l36,0 l0,18 q-4,24 -18,26 q-14,-2 -18,-26 Z" fill="#8ad4ff" {...P} strokeWidth={5} /></g>
    <CajaP x={px} y={py - 40} s={0.5} ojos={pausa > 0.5 ? 'sueño' : 'feliz'} />
    <path d="M-340,190 L340,190 L340,464 Q340,528 276,528 L-276,528 Q-340,528 -340,464 Z" fill="#fff" {...P} strokeWidth={9} />
    {[0, 1, 2, 3].map((i) => <g key={i}>{i < 3 && <path d={`M${-230 + i * 153},290 l153,0`} stroke={i < 2 ? '#3ac86a' : '#c8ccd8'} strokeWidth={18} />}<circle cx={-230 + i * 153} cy={290} r={34} fill={i < 2 ? '#3ac86a' : i === 2 ? '#ffc82a' : '#e0e4ec'} {...P} strokeWidth={9} />{i < 2 && <path d={`M${-246 + i * 153},290 l12,14 l22,-28`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />}{i === 2 && <path d={`M${-238 + i * 153},276 l0,28 M${-222 + i * 153},276 l0,28`} stroke={INK} strokeWidth={9} strokeLinecap="round" />}</g>)}
    <rect x={-230} y={374} width={460} height={90} rx={45} fill={pausa > 0.5 ? '#ffc82a' : '#3ac86a'} {...P} strokeWidth={10} /><path d="M-90,419 L90,419 M-150,419 l10,0" stroke="#fff" strokeWidth={22} strokeLinecap="round" />
  </Cel></g>;
};

/** Chat gigante: el intestino manda mensajes con iconos y quedan en visto (palomitas azules). t = fotograma local */
export const ChatV: React.FC<Base & { t: number; visto?: number }> = ({ t, visto = 30, ...b }) => {
  const f = useCurrentFrame(), az = t > visto;
  const pal = (x: number, y: number, s = 1) => <g transform={`translate(${x},${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[0, 26].map((d) => <path key={d} d={`M${-34 + d},0 l18,20 l34,-42`} stroke={INK} strokeWidth={22} />)}{[0, 26].map((d) => <path key={d} d={`M${-34 + d},0 l18,20 l34,-42`} stroke={az ? '#1aa8ff' : '#c8ccd8'} strokeWidth={12} />)}</g>;
  const glo = (y: number, w: number, h: number, on: number, hijo: React.ReactNode) => { const k = Math.min(1.05, pop(t, on)); return k > 0.02 && <g transform={`translate(300,${y + h}) scale(${k}) translate(-300,${-(y + h)})`}><path d={`M${300 - w},${y + 40} Q${300 - w},${y} ${340 - w},${y} L270,${y} Q300,${y} 300,${y + 40} L300,${y + h} L322,${y + h + 34} L262,${y + h} L${340 - w},${y + h} Q${300 - w},${y + h} ${300 - w},${y + h - 40} Z`} fill="#d8ffc0" {...P} strokeWidth={10} />{hijo}{pal(236, y + h - 34, 0.62)}</g>; };
  return <g transform={T(b)}><Cel fondo="#fbeed8">
    <path d="M-340,-440 L340,-440 L340,-320 L-340,-320 Z" fill="#1a8a78" {...P} strokeWidth={8} /><circle cx={-240} cy={-380} r={46} fill="#ffd0c8" {...P} strokeWidth={8} /><Ojitos x={-240} y={-386} sep={16} r={13} tipo={az ? 'sueño' : 'feliz'} /><path d="M-160,-394 l200,0 M-160,-360 l120,0" stroke="#fff" strokeWidth={18} strokeLinecap="round" />
    {glo(-280, 300, 190, 0, <PopoP x={130} y={-196} s={0.4} />)}
    {glo(-50, 420, 170, 8, <g>{[0, 1, 2].map((i) => <CampanaS key={i} x={-50 + i * 120} y={26} s={0.5} on={az ? 0 : 1} />)}</g>)}
    {glo(170, 260, 150, 16, <text x={150} y={284} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={120} fill="#e8303a" stroke={INK} strokeWidth={8} paintOrder="stroke">?!</text>)}
    <rect x={-300} y={420} width={500} height={76} rx={38} fill="#fff" {...P} strokeWidth={8} /><circle cx={262} cy={458} r={42} fill="#1a8a78" {...P} strokeWidth={8} />{f % 30 < 16 && <path d="M-266,438 l0,40" stroke="#8a94a8" strokeWidth={7} />}
  </Cel>{az && <g transform={`translate(0,730) scale(${pop(t, visto) * 2.5})`}>{pal(0, 0)}</g>}</g>;
};
