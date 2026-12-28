/**
 * Viaje (28-dic-2026, «viaje-sin-bano»): IntP (intestino con cara, brazos y patas; `acc` gorro/sombrero, `brazos`, `maleta`), PiedraP (popó endurecida), BotellaA (`nivel` 0-1),
 * ManzanaP, PapayaP, PapasP (papas fritas), CaracolV (caracol de lado que carga a children), MaletaV (maleta abierta; children salen de adentro), CalzonV, CepilloV,
 * SobreV (carta), BanoFeo (excusado ajeno con cara) y Candado. Poner <DefsVi /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;

export const DefsVi: React.FC = () => (
  <defs>
    <radialGradient id="vi-in" cx="38%" cy="28%" r="85%"><stop offset="0" stopColor="#ffc8cc" /><stop offset="0.6" stopColor="#f58a9c" /><stop offset="1" stopColor="#c84a6a" /></radialGradient>
    <radialGradient id="vi-pi" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#d8d0c4" /><stop offset="0.55" stopColor="#948a80" /><stop offset="1" stopColor="#4a4440" /></radialGradient>
    <linearGradient id="vi-ag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#aeeaff" /><stop offset="0.5" stopColor="#5ac4f8" /><stop offset="1" stopColor="#2a86d0" /></linearGradient>
    <radialGradient id="vi-ma" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#ff9a8a" /><stop offset="0.5" stopColor="#f03a44" /><stop offset="1" stopColor="#a01428" /></radialGradient>
    <radialGradient id="vi-pa" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#ffc07a" /><stop offset="0.6" stopColor="#ff8a3a" /><stop offset="1" stopColor="#d85a1a" /></radialGradient>
    <linearGradient id="vi-ml" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4ac8d8" /><stop offset="1" stopColor="#1a7a98" /></linearGradient>
    <filter id="vi-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);

const Linea: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /></g>;
const RUTA: [number, number][] = (() => {
  const v: [number, number][] = [[-176, 170], [-184, -90], [-150, -170], [150, -170], [184, -90], [176, 120], [120, 200], [30, 214]], o: [number, number][] = [];
  for (let i = 0; i < v.length - 1; i++) { const [a, b] = [v[i], v[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 15)); for (let k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
  return o;
})();

/** Intestino personaje; (0,0) = centro, pies en y≈390. acc: gorro de dormir, sombrero de paja */
export const IntP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; brazos?: 'abajo' | 'jarras' | 'cruza' | 'saluda' | 'arriba' | 'no'; acc?: 'gorro' | 'sombrero' | 'no'; lentes?: boolean; patas?: boolean; camina?: number; maleta?: boolean; vivo?: number }> =
  ({ ojos = 'normal', boca = 'sonrisa', mira = [0, 0], brazos = 'abajo', acc = 'no', lentes = false, patas = true, camina = 0, maleta = false, vivo = 1, ...b }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 5) * vivo, p = Math.sin(f / 3) * camina * 30, rr = (i: number) => 46 + 9 * Math.abs(Math.sin(i * 0.5 + f * 0.05 * vivo));
    const B: Record<string, [string, string]> = {
      abajo: [`M-220,30 Q-300,90 ${-286 + w * 8},190`, `M220,30 Q300,90 ${286 - w * 8},190`], jarras: ['M-220,20 Q-360,90 -214,170', 'M220,20 Q360,90 214,170'], cruza: ['', ''],
      saluda: [`M-220,30 Q-300,90 -286,190`, `M220,20 Q320,-20 ${330 + w * 40},-190`], arriba: [`M-220,20 Q-320,-40 ${-300 + w * 22},-230`, `M220,20 Q320,-40 ${300 + w * 22},-230`], no: ['', ''],
    };
    return (
      <g transform={T(b)}>
        <ellipse cy={396} rx={230} ry={26} fill="#000" opacity={patas ? 0.3 : 0} />
        {patas && [-1, 1].map((g) => <g key={g}><Linea d={`M${g * 80},200 L${g * 86 + g * p},366`} w={30} c="#ffd23f" /><path d={`M${g * 86 + g * p - 52},394 q0,-46 52,-46 q56,0 56,46 Z`} fill="#fff" {...P} strokeWidth={10} /><path d={`M${g * 86 + g * p - 44},380 l94,0`} stroke="#e8453a" strokeWidth={9} /></g>)}
        {B[brazos][0] && B[brazos].map((d, i) => <Linea key={i} d={d} w={28} c="#f58a9c" />)}
        {RUTA.map(([x, y], i) => <circle key={'o' + i} cx={x} cy={y} r={rr(i) + 9} fill={INK} />)}{RUTA.map(([x, y], i) => <circle key={'s' + i} cx={x} cy={y} r={rr(i)} fill="#b8485a" />)}{RUTA.map(([x, y], i) => <circle key={'c' + i} cx={x - 3} cy={y - 5} r={rr(i) * 0.84} fill="#f0805e" />)}{RUTA.map(([x, y], i) => <circle key={'l' + i} cx={x - 11} cy={y - 14} r={rr(i) * 0.36} fill="#ffc4a4" opacity={0.7} />)}
        <path d="M-122,-60 Q-130,-122 -60,-118 Q0,-140 60,-118 Q130,-122 124,-56 Q146,0 124,60 Q136,132 62,136 Q0,160 -62,136 Q-136,132 -124,60 Q-146,0 -122,-60 Z" fill="url(#vi-in)" {...P} strokeWidth={11} />
        <path d="M-96,-84 q40,24 80,0 t80,0 M-104,104 q36,-22 70,0 t70,0 t60,-4" stroke="#c84a6a" strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={-84} cy={44} r={20} fill="#ff6a7a" opacity={0.5} /><circle cx={84} cy={44} r={20} fill="#ff6a7a" opacity={0.5} />
        <Ojitos y={-14} sep={52} r={42} tipo={ojos} mira={mira} piel="#f58a9c" /><Boquita y={58} tipo={boca} w={34} />
        {lentes && <g><path d="M-104,-46 L104,-46 L94,12 Q56,34 14,6 L0,-14 L-14,6 Q-56,34 -94,12 Z" fill="#1a1a2a" {...P} strokeWidth={9} /><path d="M-82,-28 l30,0 M30,-28 l30,0" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
        {brazos === 'cruza' && <g><Linea d="M-226,20 Q-250,150 40,120" w={28} c="#f58a9c" /><Linea d="M226,20 Q250,150 -40,150" w={28} c="#f58a9c" /></g>}
        {acc === 'gorro' && <g><path d={`M-170,-196 Q-90,-390 80,-360 Q230,-330 ${280 + w * 8},-170 Q210,-260 160,-196 Z`} fill="#5a7ae0" {...P} strokeWidth={12} /><path d="M-110,-240 l30,-44 M0,-250 l20,-60 M100,-250 l16,-50" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><rect x={-196} y={-222} width={382} height={54} rx={27} fill="#fff" {...P} strokeWidth={10} /><circle cx={284 + w * 8} cy={-160} r={34} fill="#fff" {...P} strokeWidth={9} /></g>}
        {acc === 'sombrero' && <g><ellipse cy={-206} rx={290} ry={54} fill="#f0c860" {...P} strokeWidth={12} /><path d="M-140,-214 Q-130,-350 0,-354 Q130,-350 140,-214 Q0,-180 -140,-214 Z" fill="#ffdc7a" {...P} strokeWidth={12} /><path d="M-140,-232 Q0,-196 140,-232 L138,-262 Q0,-228 -138,-262 Z" fill="#e8453a" {...P} strokeWidth={8} /></g>}
        {maleta && <g transform="translate(300,250)"><path d="M-30,-70 l0,-40 l60,0 l0,40" fill="none" stroke={INK} strokeWidth={16} /><rect x={-86} y={-74} width={172} height={140} rx={22} fill="url(#vi-ml)" {...P} strokeWidth={11} /><path d="M-44,-74 l0,140 M44,-74 l0,140" stroke="#ffd23f" strokeWidth={12} /></g>}
      </g>
    );
  };

export const PiedraP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number] }> = ({ ojos = 'enojo', boca = 'plana', mira = [0, 0], ...b }) => (
  <g transform={T(b)}><ellipse cy={190} rx={270} ry={34} fill="#000" opacity={0.35} />
    <path d="M-60,-130 L-20,-220 L50,-190 L74,-124 L128,-100 L120,-36 L172,-6 L166,52 L222,86 L214,166 L150,196 L-160,196 L-224,160 L-216,84 L-164,54 L-168,-8 L-120,-34 L-126,-96 Z" fill="url(#vi-pi)" {...P} strokeWidth={15} />
    <path d="M-124,-60 L-40,-30 L40,-54 L118,-40 M-168,40 L-70,78 L30,50 L164,60 M-60,-130 L10,-108 L74,-124" stroke="#4a4440" strokeWidth={11} fill="none" strokeLinejoin="round" /><path d="M120,90 l-30,34 l24,40 M-150,120 l40,10 l10,40" stroke={INK} strokeWidth={9} fill="none" strokeLinejoin="round" />
    <path d="M-96,-90 L-50,-112 M-186,104 L-150,82 M-20,-180 L10,-184" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.75} />
    <Ojitos y={0} sep={58} r={42} tipo={ojos} mira={mira} piel="#948a80" /><Boquita y={84} tipo={boca} w={42} /></g>
);

export const BotellaA: React.FC<Base & { nivel?: number; ojos?: Ojos; boca?: BocaP; brazos?: boolean }> = ({ nivel = 1, ojos = 'feliz', boca = 'grande', brazos = false, ...b }) => {
  const f = useCurrentFrame(), id = 'bo' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), y = 290 - nivel * 440, w = Math.sin(f / 5) * 12, c = 'M-60,-260 L60,-260 L60,-200 Q140,-170 140,-90 L140,260 Q140,300 100,300 L-100,300 Q-140,300 -140,260 L-140,-90 Q-140,-170 -60,-200 Z';
  return <g transform={T(b)}><ellipse cy={306} rx={190} ry={26} fill="#000" opacity={0.3} />{brazos && [-1, 1].map((g) => <Linea key={g} d={`M${g * 140},10 Q${g * 230},-10 ${g * 240},${-130 + w * 2}`} w={26} c="#5ac4f8" />)}
    <path d={c} fill="#e8f8ff" fillOpacity={0.75} {...P} strokeWidth={14} /><clipPath id={id}><path d={c} /></clipPath><g clipPath={`url(#${id})`}><path d={`M-160,${y + w} Q-70,${y - w} 0,${y} T160,${y - w} L160,320 L-160,320 Z`} fill="url(#vi-ag)" />{[0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 70} cy={270 - ((f * 3 + i * 50) % 150)} r={12} fill="#fff" opacity={nivel > 0.4 ? 0.7 : 0} />)}</g>
    <path d={c} fill="none" {...P} strokeWidth={14} /><path d="M-104,-90 L-104,200" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.8} /><rect x={-76} y={-330} width={152} height={76} rx={18} fill="#2f6ae0" {...P} strokeWidth={12} /><Ojitos y={20} sep={56} r={42} tipo={ojos} piel="#c8f0ff" /><Boquita y={100} tipo={boca} w={38} /></g>;
};

export const ManzanaP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; patas?: boolean }> = ({ ojos = 'feliz', boca = 'grande', patas = false, ...b }) => { const f = useCurrentFrame(), k = Math.sin(f / 2.5) * 18; return <g transform={T(b)}>{patas && [-1, 1].map((g) => <Linea key={g} d={`M${g * 50},110 L${g * 54 + g * k},210 l${-30},0`} w={20} c="#ffd23f" />)}<path d="M0,-90 Q-60,-140 -130,-96 Q-190,-30 -130,80 Q-70,160 0,126 Q70,160 130,80 Q190,-30 130,-96 Q60,-140 0,-90 Z" fill="url(#vi-ma)" {...P} strokeWidth={12} /><path d="M0,-90 Q-4,-150 24,-180" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M20,-130 Q80,-200 140,-150 Q90,-90 20,-130 Z" fill="#5ac84a" {...P} strokeWidth={10} /><path d="M-116,-40 Q-110,-78 -76,-86" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.8} /><Ojitos y={-6} sep={48} r={36} tipo={ojos} piel="#f03a44" /><Boquita y={56} tipo={boca} w={34} /></g>; };
export const PapayaP: React.FC<Base & { ojos?: Ojos; boca?: BocaP }> = ({ ojos = 'feliz', boca = 'grande', ...b }) => <g transform={T(b)}><path d="M0,-240 Q110,-190 136,20 Q150,210 0,220 Q-150,210 -136,20 Q-110,-190 0,-240 Z" fill="#5aa83a" {...P} strokeWidth={13} /><path d="M0,-212 Q88,-166 110,20 Q122,186 0,194 Q-122,186 -110,20 Q-88,-166 0,-212 Z" fill="url(#vi-pa)" /><path d="M0,-130 Q50,-100 56,-10 Q0,-40 -56,-10 Q-50,-100 0,-130 Z" fill="#c84a1a" stroke={INK} strokeWidth={8} />{[[-20, -60], [20, -66], [0, -96], [-36, -34], [36, -36], [0, -44]].map(([a, c], i) => <circle key={i} cx={a} cy={c} r={11} fill="#1a1218" />)}<Ojitos y={50} sep={44} r={34} tipo={ojos} piel="#ff8a3a" /><Boquita y={112} tipo={boca} w={32} /></g>;
export const PapasP: React.FC<Base & { ojos?: Ojos; boca?: BocaP }> = ({ ojos = 'feliz', boca = 'grande', ...b }) => <g transform={T(b)}>{[-110, -66, -22, 22, 66, 110].map((k, i) => <rect key={k} x={k - 24} y={-250 + (i % 3) * 34} width={48} height={260} rx={10} fill={i % 2 ? '#ffd23f' : '#ffe27a'} {...P} strokeWidth={10} transform={`rotate(${k / 9},${k},0)`} />)}<path d="M-170,-60 Q0,10 170,-60 L132,210 L-132,210 Z" fill="#e8303a" {...P} strokeWidth={13} /><path d="M-130,0 L-108,170" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} /><Ojitos y={66} sep={52} r={38} tipo={ojos} piel="#e8303a" /><Boquita y={134} tipo={boca} w={36} /></g>;

/** Caracol que avanza a la derecha; children se dibujan sobre la concha */
export const CaracolV: React.FC<Base & { ojos?: Ojos; children?: React.ReactNode }> = ({ ojos = 'sueño', children, ...b }) => { const f = useCurrentFrame(), e = Math.sin(f / 9) * 20; return <g transform={T(b)}><path d={`M${-330 - e},120 Q-250,60 -120,70 L160,70 Q230,40 240,-80 Q250,-170 340,-160 Q420,-140 400,-20 Q380,130 260,132 L${-330 - e},132 Z`} fill="#a8d85a" {...P} strokeWidth={13} />{[[300, -150], [370, -146]].map(([a, c], i) => <g key={i}><Linea d={`M${a},${c} L${a + 6},${c - 90 + e * 0.4}`} w={16} c="#a8d85a" /></g>)}<g transform={`translate(342,${-248 + e * 0.4})`}><Ojitos sep={38} r={32} tipo={ojos} piel="#a8d85a" /></g><path d="M330,-50 Q356,-30 386,-46" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-40} cy={-60} r={170} fill="#e89a4a" {...P} strokeWidth={14} /><path d="M-40,-60 q30,-30 50,10 q10,60 -60,60 q-90,-10 -80,-90 q20,-100 120,-90 q110,30 100,130" stroke="#8a4a1a" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-160,-110 Q-130,-190 -60,-200" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />{children}</g>; };

/** Maleta abierta de frente, boca en y=0. children = lo que hay adentro (se asoma por arriba) */
export const MaletaV: React.FC<Base & { children?: React.ReactNode }> = ({ children, ...b }) => <g transform={T(b)}><ellipse cy={350} rx={480} ry={40} fill="#000" opacity={0.3} /><path d="M-400,20 L-430,-430 Q-430,-480 -380,-480 L380,-480 Q430,-480 430,-430 L400,20 Z" fill="#1a7a98" {...P} strokeWidth={16} /><path d="M-360,0 L-384,-420 Q-380,-436 -360,-436 L360,-436 Q380,-436 384,-420 L360,0 Z" fill="#ffe0b0" {...P} strokeWidth={11} />{[-240, -80, 80, 240].map((k) => <path key={k} d={`M${k},-426 L${k * 0.95},0`} stroke="#f0c080" strokeWidth={12} />)}<path d="M-420,0 L420,0 L420,70 L-420,70 Z" fill="#0e4a60" {...P} strokeWidth={12} />{children}<path d="M-440,30 Q0,70 440,30 L420,290 Q416,340 360,340 L-360,340 Q-416,340 -420,290 Z" fill="url(#vi-ml)" {...P} strokeWidth={16} /><path d="M-250,54 L-240,336 M250,54 L240,336" stroke="#ffd23f" strokeWidth={26} /><rect x={-64} y={90} width={128} height={56} rx={24} fill="none" stroke={INK} strokeWidth={36} /><rect x={-64} y={90} width={128} height={56} rx={24} fill="none" stroke="#ffd23f" strokeWidth={16} /><path d="M-390,90 L-378,270" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.55} /></g>;
export const CalzonV: React.FC<Base> = (b) => <g transform={T(b)}><path d="M-170,-110 L170,-110 L200,120 L40,130 L0,30 L-40,130 L-200,120 Z" fill="#fff" {...P} strokeWidth={13} /><rect x={-176} y={-130} width={352} height={48} rx={14} fill="#e8453a" {...P} strokeWidth={11} />{[[-110, 0], [-60, 70], [-140, 80], [100, -20], [60, 60], [140, 70], [0, -30]].map(([a, c], i) => <path key={i} transform={`translate(${a},${c}) scale(0.9)`} d="M0,12 C-28,-10 -18,-30 0,-16 C18,-30 28,-10 0,12 Z" fill="#ff5a7a" />)}</g>;
export const CepilloV: React.FC<Base> = (b) => <g transform={T(b)}><rect x={-34} y={-240} width={68} height={480} rx={32} fill="#3ac8a0" {...P} strokeWidth={13} /><path d="M-10,-40 L-10,200" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} /><path d="M34,-216 l66,0 l0,150 l-66,0 Z" fill="#fff" {...P} strokeWidth={11} /><path d="M40,-180 l54,0 M40,-142 l54,0 M40,-104 l54,0" stroke="#6ec8ff" strokeWidth={12} /></g>;
export const SobreV: React.FC<Base & { no?: boolean }> = ({ no = false, ...b }) => <g transform={T(b)}><rect x={-190} y={-120} width={380} height={250} rx={20} fill="#fff6e0" {...P} strokeWidth={13} /><path d="M-186,-110 L0,40 L186,-110" fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path transform="translate(0,34) scale(1.6)" d="M0,20 C-44,-14 -30,-44 0,-24 C30,-44 44,-14 0,20 Z" fill="#e8303a" {...P} />{no && <g><path d="M-150,-130 L150,150 M150,-130 L-150,150" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M-150,-130 L150,150 M150,-130 L-150,150" stroke="#f02a3a" strokeWidth={36} strokeLinecap="round" /></g>}</g>;

/** Excusado público con cara de villano */
export const BanoFeo: React.FC<Base> = (b) => { const f = useCurrentFrame(), t = Math.abs(Math.sin(f / 7)) * 26; return <g transform={T(b)}><ellipse cy={520} rx={360} ry={40} fill="#000" opacity={0.4} /><rect x={-250} y={-520} width={500} height={420} rx={34} fill="#b8c48a" {...P} strokeWidth={15} /><rect x={-276} y={-566} width={552} height={84} rx={28} fill="#d0d8a0" {...P} strokeWidth={15} /><Ojitos y={-330} sep={96} r={70} tipo="enojo" piel="#b8c48a" mira={[Math.sin(f / 10) * 0.7, 0.4]} /><path d="M-280,-60 Q-300,-190 0,-200 Q300,-190 280,-60 Z" fill="#d0d8a0" {...P} strokeWidth={15} /><path d={`M-300,0 Q-270,310 -160,370 L-180,510 L180,510 L160,370 Q270,310 300,0 Z`} fill="#b8c48a" {...P} strokeWidth={15} /><ellipse cy={t * 0.4} rx={320} ry={120 + t} fill="#d0d8a0" {...P} strokeWidth={15} /><ellipse cy={t * 0.4} rx={246} ry={80 + t} fill="#2a3a1a" {...P} strokeWidth={11} />{[-170, -90, 0, 90, 170].map((k) => <path key={k} d={`M${k - 32},${-70 - t + Math.abs(k) * 0.2} l64,0 l-32,64 Z`} fill="#fffbe0" {...P} strokeWidth={9} />)}{[[-200, 190], [150, 250], [190, 130], [-150, -470], [180, -430]].map(([a, c], i) => <path key={i} d={`M${a},${c} q20,30 0,70 q-24,-30 0,-70`} fill="#6a7a3a" opacity={0.8} />)}</g>; };
export const Candado: React.FC<Base> = (b) => <g transform={T(b)}><path d="M-60,-30 L-60,-90 Q-56,-150 0,-150 Q56,-150 60,-90 L60,-30" fill="none" stroke={INK} strokeWidth={48} /><path d="M-60,-30 L-60,-90 Q-56,-150 0,-150 Q56,-150 60,-90 L60,-30" fill="none" stroke="#c8d0e0" strokeWidth={24} /><rect x={-110} y={-40} width={220} height={180} rx={30} fill="#ffd23f" {...P} strokeWidth={13} /><circle cy={36} r={24} fill={INK} /><path d="M0,40 L0,92" stroke={INK} strokeWidth={20} strokeLinecap="round" /></g>;
