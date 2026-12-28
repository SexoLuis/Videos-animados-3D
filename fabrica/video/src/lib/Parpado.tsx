/**
 * Párpado (28-dic-2026, «parpado-brinca»): OjoParp (ojo macro con párpados; `cierra`, `brinca`, `anillo` = piel abierta que deja ver el músculo orbicular, `seco`), AnilloP (el orbicular como
 * personaje en forma de dona; `aprieta`, `chispas`, `acc`), FibrasMac (fibras del músculo de cerca; `on` = cuántas se disparan), TicP (rayitos junto al ojo de una Persona),
 * Sismo (sismógrafo), AnilloJoya (anillo con un ojo como piedra), BolaCristal y PantallaC (celular con luz). Poner <DefsPb /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Linea: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const DefsPb: React.FC = () => (
  <defs>
    <radialGradient id="pb-mu" cx="50%" cy="50%" r="60%"><stop offset="0.3" stopColor="#ff8a80" /><stop offset="0.75" stopColor="#d83a4a" /><stop offset="1" stopColor="#8a1630" /></radialGradient>
    <linearGradient id="pb-an" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a90" /><stop offset="0.5" stopColor="#e8484e" /><stop offset="1" stopColor="#a8223c" /></linearGradient>
    <radialGradient id="pb-ir" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5a2e12" /><stop offset="0.6" stopColor="#b0702e" /><stop offset="1" stopColor="#4a240c" /></radialGradient>
    <radialGradient id="pb-bl" cx="42%" cy="38%" r="70%"><stop offset="0" stopColor="#fff" /><stop offset="0.75" stopColor="#f2f0f6" /><stop offset="1" stopColor="#c4b4c8" /></radialGradient>
    <linearGradient id="pb-fi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb0a4" /><stop offset="0.45" stopColor="#e04a50" /><stop offset="1" stopColor="#8a1830" /></linearGradient>
    <linearGradient id="pb-or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0a0" /><stop offset="0.5" stopColor="#ffc83a" /><stop offset="1" stopColor="#c87a1a" /></linearGradient>
    <filter id="pb-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);
const Zig: React.FC<Base & { c?: string }> = ({ c = '#ffe45a', ...b }) => <path transform={T(b)} d="M14,-70 L-34,10 L-2,10 L-14,70 L36,-14 L4,-14 Z" fill={c} {...P} strokeWidth={9} />;

/** Ojo macro centrado en (540,1060), ~860 de ancho con s=1. brinca en px (≈20-40). La piel llena la pantalla. */
export const OjoParp: React.FC<{ s?: number; cierra?: number; brinca?: number; anillo?: number; seco?: number; mira?: [number, number]; piel?: string; piel2?: string; prende?: number; ceja?: string; children?: React.ReactNode }> =
  ({ s = 1, cierra = 0, brinca = 0, anillo = 0, seco = 0, mira = [0, 0], piel = '#e8b890', piel2 = '#cc9a70', prende = 0, ceja = '#2a9a58', children }) => {
    const f = useCurrentFrame(), id = 'op' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), v = brinca * (Math.sin(f * 2.3) * 0.6 + Math.sin(f * 3.7) * 0.4);
    const su = 700 + cierra * 640, inf = 1400 - cierra * 20 - Math.abs(v) * 1.3, a = `M110,1080 Q540,${su} 970,1060`, b = `Q540,${inf} 110,1080 Z`, ojo = a + ' ' + b, ix = 540 + mira[0] * 90, iy = 1060 + mira[1] * 50;
    return (
      <g transform={`translate(540,1060) scale(${s}) translate(-540,-1060)`}>
        <rect x={-1500} y={-1500} width={4100} height={5100} fill={piel} /><path d="M1240,-200 Q1090,700 1200,1160 Q1240,1500 1600,1700 L2600,1700 L2600,-200 Z" fill={piel2} stroke={INK} strokeWidth={12} />
        <g transform={`translate(0,${125 * (1 - anillo)})`}><path d="M-60,560 Q260,330 560,370 Q860,400 1060,560 Q840,480 560,480 Q260,470 -60,560 Z" fill={ceja} {...P} strokeWidth={16} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${50 + i * 72},${520 - Math.sin((i + 1) / 14 * 3.1) * 90} l40,-50`} stroke="#9affc0" strokeWidth={11} strokeLinecap="round" opacity={0.8} />)}</g>
        {anillo > 0 && <g opacity={anillo}><ellipse cx={540} cy={1070} rx={690} ry={530} fill="url(#pb-mu)" stroke="#fff0e0" strokeWidth={36} /><ellipse cx={540} cy={1070} rx={708} ry={548} fill="none" stroke={INK} strokeWidth={14} />
          {Array.from({ length: 8 }).map((_, i) => { const on = prende > 0 && (i === 1 || i === 3 || i === 5); return <g key={i} fill="none"><ellipse cx={540} cy={1070 + (on ? v : 0)} rx={472 + i * 27} ry={236 + i * 37} stroke={on ? mix('#8a1630', '#ffe45a', 0.5 + 0.5 * Math.sin(f * 1.4 + i)) : '#8a1630'} strokeWidth={on ? 22 : 11} /><ellipse cx={540} cy={1058 + (on ? v : 0)} rx={472 + i * 27} ry={236 + i * 37} stroke="#ffc4ba" strokeWidth={7} strokeDasharray={`${120 + i * 12} 40`} strokeDashoffset={i * 60} opacity={0.8} /></g>; })}</g>}
        <path d={`M40,1010 Q520,${590 + cierra * 60} 1020,980`} stroke={anillo > 0.5 ? '#ffd8c8' : piel2} strokeWidth={18} fill="none" strokeLinecap="round" /><path d={`M170,1260 Q540,${1490 - v} 880,1260`} stroke={anillo > 0.5 ? '#ffd8c8' : piel2} strokeWidth={18} fill="none" strokeLinecap="round" />
        {brinca > 0 && anillo < 0.5 && <path d={`M330,${1310 + v} Q440,${1270 - v * 2} 540,${1310 + v} T750,${1300 - v}`} stroke={piel2} strokeWidth={26} fill="none" strokeLinecap="round" />}
        <path d={ojo} fill="#ff9aa0" stroke={INK} strokeWidth={70} strokeLinejoin="round" /><path d={ojo} fill="#ff9aa0" stroke={anillo > 0.5 ? '#ff9a8a' : '#f0a88a'} strokeWidth={48} strokeLinejoin="round" /><clipPath id={id}><path d={ojo} /></clipPath>
        <g clipPath={`url(#${id})`}><rect x={90} y={700} width={900} height={740} fill="url(#pb-bl)" />{seco > 0 && <rect x={90} y={700} width={900} height={740} fill="#ff6a5a" opacity={0.25 * seco} />}{Array.from({ length: 10 }).map((_, i) => { const g = i % 2 ? 1 : -1, y0 = 930 + i * 30, x0 = 540 + g * 400; return <path key={i} d={`M${x0},${y0} q${-g * 60},-24 ${-g * 110},6 q${-g * 30},26 ${-g * (60 + 60 * seco)},0 M${x0 - g * 100},${y0} l${-g * 30},${36 - rnd(i) * 70}`} stroke="#e83a48" strokeWidth={5 + 6 * seco} fill="none" strokeLinecap="round" opacity={0.35 + 0.65 * seco} />; })}
          <circle cx={ix} cy={iy} r={186} fill="url(#pb-ir)" {...P} strokeWidth={15} />{Array.from({ length: 36 }).map((_, i) => <path key={i} d="M0,-100 L0,-170" stroke={i % 2 ? '#e8b060' : '#6a3814'} strokeWidth={6} opacity={0.6} transform={`translate(${ix},${iy}) rotate(${i * 10})`} />)}<circle cx={ix} cy={iy} r={94} fill="#120a10" /><circle cx={ix - 66} cy={iy - 74} r={44} fill="#fff" /><circle cx={ix + 60} cy={iy + 66} r={18} fill="#fff" opacity={0.8} /><path d={a + ' L970,900 L110,900 Z'} fill="none" stroke="#000" strokeWidth={60} opacity={0.12} /></g>
        <path d={a} stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" />{Array.from({ length: 13 }).map((_, i) => { const t = 0.06 + i * 0.073, q = 1 - t, X = q * q * 110 + 2 * q * t * 540 + t * t * 970, Y = q * q * 1080 + 2 * q * t * su + t * t * 1060, d = (t - 0.5) * 120, h = cierra > 0.6 ? 80 : -100; return <path key={i} d={`M${X},${Y} q${d * 0.3},${h * 0.6} ${d},${h}`} stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />; })}
        {brinca > 0 && [[210, 1420, 24], [540, 1500, 0], [870, 1420, -24]].map(([x, y, r], i) => <Zig key={i} x={x + v * 0.6} y={y - v} r={r} s={1.15 + 0.2 * Math.sin(f * 1.5 + i)} />)}
        {children}
      </g>
    );
  };

/** El orbicular como personaje: dona roja con fibras; cara en la banda de abajo. aprieta 0-1 cierra el hoyo. ojo = muestra un ojo en el hoyo */
export const AnilloP: React.FC<Base & { aprieta?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; brazos?: 'abajo' | 'firmes' | 'arriba' | 'loco' | 'no'; patas?: boolean; acc?: 'casco' | 'gorro' | 'fiesta' | 'no'; chispas?: boolean; ojo?: boolean }> =
  ({ aprieta = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], brazos = 'abajo', patas = true, acc = 'no', chispas = false, ojo = true, ...b }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 4), z = Math.sin(f * 1.6), j = chispas ? z * 9 : 0, ry = 112 * (1 - aprieta) + 8, id = 'an' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const br: Record<string, [string, string] | null> = { no: null, abajo: [`M-290,60 Q-360,120 ${-340 + w * 8},220`, `M290,60 Q360,120 ${340 - w * 8},220`], firmes: ['M-290,60 Q-350,130 -300,230', 'M290,40 Q440,-20 210,-170'], arriba: [`M-290,20 Q-390,-40 ${-370 + w * 20},-220`, `M290,20 Q390,-40 ${370 + w * 20},-220`], loco: [`M-290,20 Q-400,${-60 + z * 90} ${-390 + z * 30},${-160 + z * 120}`, `M290,20 Q400,${-60 - z * 90} ${390 + z * 30},${-160 - z * 120}`] };
    return (
      <g transform={T({ ...b, x: b.x + j })}><ellipse cy={430} rx={250} ry={28} fill="#000" opacity={patas ? 0.3 : 0} />
        {patas && [-1, 1].map((g) => <g key={g}><Linea d={`M${g * 110},230 L${g * 116},396`} w={34} c="#ff9a90" /><path d={`M${g * 116 - 58},428 q0,-50 58,-50 q60,0 60,50 Z`} fill="#3a3a4c" {...P} strokeWidth={10} /></g>)}
        {br[brazos] && br[brazos]!.map((d, i) => <Linea key={i} d={d} w={32} c="#ff9a90" />)}
        {chispas && <ellipse rx={350} ry={300} fill="#ffe45a" opacity={0.35 + 0.25 * z} filter="url(#pb-gl)" />}
        {ojo && <g><clipPath id={id}><ellipse cy={-50} rx={186} ry={ry} /></clipPath><g clipPath={`url(#${id})`}><rect x={-220} y={-220} width={440} height={340} fill="url(#pb-bl)" /><circle cx={mira[0] * 40} cy={-50} r={84} fill="url(#pb-ir)" {...P} strokeWidth={9} /><circle cx={mira[0] * 40} cy={-50} r={42} fill="#120a10" /><circle cx={mira[0] * 40 - 30} cy={-84} r={20} fill="#fff" /></g></g>}
        <path fillRule="evenodd" d={`M-310,0 A310,270 0 1 1 310,0 A310,270 0 1 1 -310,0 Z M-186,-50 A186,${ry} 0 1 0 186,-50 A186,${ry} 0 1 0 -186,-50 Z`} fill="url(#pb-an)" {...P} strokeWidth={15} />
        {[0, 1, 2, 3].map((i) => <g key={i} fill="none"><ellipse cy={-42 + i * 10} rx={210 + i * 24} ry={ry + 22 + i * (34 + aprieta * 22)} stroke="#8a1a30" strokeWidth={8} strokeDasharray={`${90 + i * 26} 26`} strokeDashoffset={i * 50 + (chispas ? f * 9 : 0)} opacity={0.65} /></g>)}
        {aprieta > 0.85 && <g><path d="M-190,-60 Q0,0 190,-60" stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" />{[-150, -90, -30, 30, 90, 150].map((q) => <path key={q} d={`M${q},${-34 - Math.abs(q) * 0.09} l${q * 0.12},38`} stroke={INK} strokeWidth={15} strokeLinecap="round" />)}</g>}
        <path d="M-262,-90 Q-220,-200 -90,-236" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.75} />
        <ellipse cy={176} rx={150} ry={74} fill="#e8484e" /><Ojitos y={148} sep={58} r={42} tipo={ojos} mira={mira} piel="#e8484e" /><Boquita y={214} tipo={boca} w={36} />
        {chispas && [[-350, -210, -20], [340, -230, 24], [-390, 90, -60], [400, 110, 50], [0, -340, 0]].map(([x, y, r], i) => <Zig key={i} x={x} y={y} r={r} s={1.1 + 0.35 * Math.sin(f * 1.3 + i * 2)} />)}
        {acc === 'casco' && <g><path d="M-220,-196 Q-210,-390 0,-396 Q210,-390 220,-196 Q0,-250 -220,-196 Z" fill="#5a8a4a" {...P} strokeWidth={14} /><path d="M-256,-186 Q0,-262 256,-186 L240,-156 Q0,-226 -240,-156 Z" fill="#7aaa5a" {...P} strokeWidth={12} /><path transform="translate(0,-310) scale(1.6)" d="M0,-30 L9,-9 L31,-9 L13,4 L20,26 L0,12 L-20,26 L-13,4 L-31,-9 L-9,-9 Z" fill="#ffd23f" {...P} strokeWidth={5} /></g>}
        {acc === 'gorro' && <g><path d={`M-210,-206 Q-110,-430 90,-396 Q270,-360 ${330 + w * 8},-170 Q250,-270 200,-206 Z`} fill="#5a7ae0" {...P} strokeWidth={13} /><path d="M-130,-260 l30,-54 M0,-270 l20,-70 M120,-270 l18,-54" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><rect x={-236} y={-240} width={462} height={60} rx={30} fill="#fff" {...P} strokeWidth={11} /><circle cx={334 + w * 8} cy={-160} r={38} fill="#fff" {...P} strokeWidth={10} /></g>}
        {acc === 'fiesta' && <g transform="translate(60,-250) rotate(12)"><path d="M-90,20 L0,-210 L90,20 Q0,50 -90,20 Z" fill="#ff5aa0" {...P} strokeWidth={13} /><path d="M-62,-40 L50,-80 M-80,0 L76,-20" stroke="#ffd23f" strokeWidth={15} /><circle cy={-214} r={30} fill="#ffd23f" {...P} strokeWidth={10} /></g>}
      </g>
    );
  };

/** Fibras del músculo a pantalla completa; las de `on` brillan y se encogen solas */
export const FibrasMac: React.FC<{ on?: number[]; caras?: boolean; k?: number }> = ({ on = [], caras = true, k = 1 }) => {
  const f = useCurrentFrame();
  return <g><rect x={-300} y={-300} width={1700} height={2600} fill="#5a0f28" />{Array.from({ length: 9 }).map((_, i) => { const y = 250 + i * 190, a = on.includes(i) ? k * (0.5 + 0.5 * Math.sin(f * 0.9 + i * 2)) : 0, h = 82 + a * 34, dx = a * 70; return <g key={i}>
    {a > 0.2 && <ellipse cx={540} cy={y} rx={640} ry={130} fill="#ffe45a" opacity={0.5 * a} filter="url(#pb-gl)" />}
    <path d={`M${-200 + dx},${y - 60} Q540,${y - h - 40 * a} ${1280 - dx},${y - 60} L${1280 - dx},${y + 60} Q540,${y + h + 40 * a} ${-200 + dx},${y + 60} Z`} fill="url(#pb-fi)" {...P} strokeWidth={13} />{a > 0 && <path d={`M${-200 + dx},${y - 60} Q540,${y - h - 40 * a} ${1280 - dx},${y - 60} L${1280 - dx},${y + 60} Q540,${y + h + 40 * a} ${-200 + dx},${y + 60} Z`} fill="#ffd23f" opacity={0.55 * a} />}
    {Array.from({ length: Math.round(26) }).map((_, q) => <path key={q} d={`M${-160 + dx + q * (54 - a * 5)},${y - 56} q12,56 0,112`} stroke="#7a1228" strokeWidth={8} fill="none" opacity={0.4} />)}<path d={`M-160,${y - 44} Q540,${y - h - 14} 1240,${y - 44}`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.45} />
    {caras && i > 1 && i < 8 && <g transform={`translate(${280 + ((i * 230) % 560)},${y})`}><Ojitos y={-10} sep={42} r={32} tipo={a > 0 || on.includes(i) ? 'susto' : 'sueño'} piel="#e04a50" /><Boquita y={42} tipo={on.includes(i) ? 'grande' : 'plana'} w={24} /></g>}
    {on.includes(i) && [180, 900].map((x) => <Zig key={x} x={x} y={y - 90} r={x > 500 ? 20 : -20} s={0.8 + a * 0.7} />)}</g>; })}</g>;
};

/** Rayitos junto al ojo derecho de una <Persona x y s> (cabeza en y−200s). en: 'ojo' | 'cachete' | 'boca' */
export const TicP: React.FC<{ x: number; y: number; s?: number; en?: 'ojo' | 'cachete' | 'boca' }> = ({ x, y, s = 1, en = 'ojo' }) => { const f = useCurrentFrame(), v = Math.sin(f * 2.4) * 5, [a, b] = en === 'ojo' ? [54, -28] : en === 'cachete' ? [92, 44] : [0, 104]; return <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}><g transform={`translate(${a},${b})`}>{en === 'ojo' && <path d={`M-38,${30 + v} Q0,${56 + v * 1.6} 38,${30 - v}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />}{[[62, 46, -30], [30, 76, 0], [78, 4, -70]].map(([p, q, r], i) => <Zig key={i} x={p + v} y={q} r={r} s={0.42 + 0.12 * Math.sin(f * 1.4 + i)} />)}</g></g>; };

/** Sismógrafo; k = fuerza de las sacudidas */
export const Sismo: React.FC<Base & { k?: number; w?: number }> = ({ k = 1, w = 760, ...b }) => { const f = useCurrentFrame(), n = 90, a = (i: number) => Math.sin((i - f * 1.6) * 1.9) * 120 * k * (0.35 + 0.65 * Math.abs(Math.sin((i - f * 1.6) * 0.16))); return <g transform={T(b)}><rect x={-w / 2 - 40} y={-190} width={w + 80} height={380} rx={40} fill="#3a4460" {...P} strokeWidth={15} /><rect x={-w / 2} y={-150} width={w} height={300} rx={18} fill="#fffaf0" {...P} strokeWidth={10} />{[-100, -50, 0, 50, 100].map((y) => <path key={y} d={`M${-w / 2 + 8},${y} l${w - 16},0`} stroke="#f0b8a8" strokeWidth={5} />)}<path d={Array.from({ length: n }).map((_, i) => `${i ? 'L' : 'M'}${-w / 2 + 16 + (i * (w - 110)) / n},${a(i)}`).join(' ')} stroke="#e8303a" strokeWidth={11} fill="none" strokeLinejoin="round" /><path d={`M${w / 2 - 88},${a(n)} L${w / 2 + 30},-230`} stroke={INK} strokeWidth={18} strokeLinecap="round" /><circle cx={w / 2 - 88} cy={a(n)} r={16} fill={INK} /></g>; };

export const AnilloJoya: React.FC<Base & { cierra?: number }> = ({ cierra = 0, ...b }) => { const f = useCurrentFrame(), id = 'jo' + React.useId().replace(/[^a-zA-Z0-9]/g, ''); return <g transform={T(b)}><circle cy={230} r={250} fill="none" stroke={INK} strokeWidth={104} /><circle cy={230} r={250} fill="none" stroke="url(#pb-or)" strokeWidth={74} /><path d="M-190,130 A220,220 0 0 0 -190,330" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.85} />{[-150, -50, 50, 150].map((k) => <path key={k} d={`M${k},60 L${k * 1.25},-40`} stroke={INK} strokeWidth={54} strokeLinecap="round" />)}{[-150, -50, 50, 150].map((k) => <path key={k} d={`M${k},60 L${k * 1.25},-40`} stroke="#ffc83a" strokeWidth={30} strokeLinecap="round" />)}
  <circle cy={-160} r={210} fill="url(#pb-bl)" {...P} strokeWidth={16} /><clipPath id={id}><circle cy={-160} r={204} /></clipPath><g clipPath={`url(#${id})`}><circle cx={Math.sin(f / 12) * 40} cy={-160} r={106} fill="url(#pb-ir)" {...P} strokeWidth={11} /><circle cx={Math.sin(f / 12) * 40} cy={-160} r={54} fill="#120a10" /><circle cx={Math.sin(f / 12) * 40 - 40} cy={-206} r={26} fill="#fff" />{cierra > 0 && <rect x={-220} y={-380} width={440} height={430 * cierra} fill="#e8b890" {...P} strokeWidth={14} />}</g>{[[-270, -330], [280, -290], [250, 20]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) scale(${0.7 + 0.5 * Math.abs(Math.sin(f / 5 + i))})`} d="M0,-70 L14,-14 L70,0 L14,14 L0,70 L-14,14 L-70,0 L-14,-14 Z" fill="#fff" {...P} strokeWidth={8} />)}</g>; };

export const BolaCristal: React.FC<Base & { children?: React.ReactNode }> = ({ children, ...b }) => { const f = useCurrentFrame(); return <g transform={T(b)}><ellipse rx={310} ry={300} fill="#c88aff" opacity={0.45 + 0.15 * Math.sin(f / 5)} filter="url(#pb-gl)" /><path d="M-190,170 L190,170 L240,300 L-240,300 Z" fill="url(#pb-or)" {...P} strokeWidth={14} /><circle r={230} fill="#7a4ad8" {...P} strokeWidth={15} /><circle r={206} fill="#b48af8" opacity={0.6} />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={Math.sin(f / 9 + i * 1.6) * 110} cy={Math.cos(f / 11 + i * 2) * 110} rx={90} ry={34} fill="#fff" opacity={0.28} />)}{children}<path d="M-160,-70 Q-130,-150 -50,-176" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.85} /></g>; };
export const PantallaC: React.FC<Base> = (b) => { const f = useCurrentFrame(); return <g transform={T(b)}><path d="M-100,-150 L-420,-700 L420,-700 L100,-150 Z" fill="#9ae0ff" opacity={0.3 + 0.08 * Math.sin(f / 3)} /><rect x={-130} y={-190} width={260} height={400} rx={36} fill="#2a2a3a" {...P} strokeWidth={13} /><rect x={-106} y={-160} width={212} height={340} rx={16} fill="#6ad0ff" />{[0, 1, 2].map((i) => <rect key={i} x={-84} y={-136 + i * 104} width={168} height={82} rx={14} fill={['#fff', '#ffd23f', '#ff8ab0'][i]} stroke={INK} strokeWidth={6} />)}</g>; };
