/**
 * Piezas de «alcohol-orinar» (29-dic-2026): VasoG (vasopresina = guardia del agua; `borracho`, `duerme`, `brazos`), Presa (muro que guarda el agua; `abre`),
 * TuboCol (túbulo del riñón con canales de agua; `guarda` 0-1 = agua que regresa a la sangre), VejigaR (vejiga en corte que se llena; `nivel`, `sello`),
 * SelloL (sello de cera; `rompe`), PasitaP, VasoA (vaso de agua), VeloB (velocímetro), Caseta (vacía o con children). Poner <DefsBr /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { BocaP } from './Piezas';
import { GloboRojo } from './Anatomia';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type Base = { x: number; y: number; s?: number; r?: number };
const T = ({ x, y, s = 1, r = 0 }: Base) => `translate(${x},${y}) rotate(${r}) scale(${s})`;
const Ln: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /></g>;
const useId = () => 'br' + React.useId().replace(/[^a-zA-Z0-9]/g, '');

export const DefsBr: React.FC = () => (
  <defs>
    <radialGradient id="br-va" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#b8f0ff" /><stop offset="0.5" stopColor="#3aa8f0" /><stop offset="1" stopColor="#1a4ab0" /></radialGradient>
    <linearGradient id="br-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ae4ff" /><stop offset="1" stopColor="#1a7ad8" /></linearGradient>
    <linearGradient id="br-mu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8dce8" /><stop offset="1" stopColor="#7a849c" /></linearGradient>
    <linearGradient id="br-or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff27a" /><stop offset="1" stopColor="#f0a81a" /></linearGradient>
    <radialGradient id="br-ve" cx="35%" cy="28%" r="85%"><stop offset="0" stopColor="#ffc0cc" /><stop offset="0.6" stopColor="#f0708e" /><stop offset="1" stopColor="#b03a64" /></radialGradient>
    <radialGradient id="br-ce" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ff8a7a" /><stop offset="0.6" stopColor="#d8203a" /><stop offset="1" stopColor="#7a0a20" /></radialGradient>
    <radialGradient id="br-pa" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#c88ad0" /><stop offset="0.6" stopColor="#7a3a8a" /><stop offset="1" stopColor="#3a1248" /></radialGradient>
    <filter id="br-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);

/** Vasopresina: molécula en forma de anillo con cola, gorra de policía y placa en forma de gota */
export const VasoG: React.FC<Base & { ojos?: Ojos; boca?: BocaP; mira?: [number, number]; borracho?: boolean; duerme?: boolean; brazos?: 'firme' | 'saluda' | 'alto' | 'jarras' | 'copa'; patas?: boolean; gorra?: boolean }> =
  ({ ojos = 'normal', boca = 'sonrisa', mira = [0, 0], borracho = false, duerme = false, brazos = 'jarras', patas = true, gorra = true, ...b }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 4) * (borracho ? 26 : 6), c = '#3aa8f0';
    const B: Record<string, [string, string]> = {
      firme: ['M-150,40 Q-200,130 -160,210', 'M150,40 Q200,130 160,210'], jarras: ['M-150,30 Q-270,90 -150,150', 'M150,30 Q270,90 150,150'],
      saluda: ['M-150,40 Q-210,130 -160,210', 'M150,30 Q290,-10 190,-120'], alto: ['M-150,40 Q-210,130 -160,210', `M150,30 Q250,40 290,${-90 + w}`], copa: [`M-150,40 Q-250,${60 + w} -260,${-50 + w}`, `M150,40 Q240,${40 - w} 262,${-40 - w}`],
    };
    return (
      <g transform={`${T(b)} rotate(${borracho ? Math.sin(f / 7) * 10 : 0},0,280)`}>
        <ellipse cy={296} rx={180} ry={24} fill="#000" opacity={0.3} />
        {patas && [-1, 1].map((g) => <g key={g}><Ln d={`M${g * 60},150 L${g * (66 + (borracho ? 14 : 0))},262`} w={36} c={c} /><ellipse cx={g * 84} cy={276} rx={52} ry={24} fill="#1a2450" {...P} strokeWidth={10} /></g>)}
        <Ln d={B[brazos][0]} w={34} c={c} />{brazos !== 'saluda' && <Ln d={B[brazos][1]} w={34} c={c} />}
        <circle r={166} fill="url(#br-va)" {...P} strokeWidth={13} />
        {[150, 118, 86, 60, 30].map((a, i) => { const q = (a * Math.PI) / 180; return <circle key={a} cx={Math.cos(q) * 166} cy={Math.sin(q) * 166} r={25} fill={['#ffd23f', '#ff8ac0', '#7ed957', '#ffd23f', '#ff8ac0'][i]} {...P} strokeWidth={8} />; })}
        <path d="M-120,-50 Q-104,-112 -50,-130" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.85} />
        <Ojitos y={-20} sep={56} r={42} tipo={duerme ? 'cerrados' : ojos} mira={borracho ? [Math.sin(f / 5), Math.cos(f / 5)] : mira} piel="#58b8f4" /><Boquita y={60} tipo={boca} w={42} />
        {borracho && [-1, 1].map((g) => <ellipse key={g} cx={g * 104} cy={44} rx={32} ry={20} fill="#ff5a7a" opacity={0.75} />)}
        <path d="M0,86 C22,112 34,124 34,142 A34,34 0 0 1 -34,142 C-34,124 -22,112 0,86 Z" fill="#ffd23f" {...P} strokeWidth={9} />
        {brazos === 'saluda' && <Ln d={B.saluda[1]} w={34} c={c} />}
        {gorra && <g transform={borracho ? 'translate(46,-128) rotate(26)' : 'translate(0,-136)'}><path d="M-150,-6 Q-200,-100 -110,-124 Q0,-160 110,-124 Q200,-100 150,-6 Z" fill="#22347a" {...P} strokeWidth={12} /><path d="M-150,-14 L150,-14 L140,24 L-140,24 Z" fill="#101a44" {...P} strokeWidth={10} /><path d="M-128,22 Q0,84 128,22 Q0,44 -128,22 Z" fill="#101a44" {...P} strokeWidth={10} /><circle cy={-66} r={32} fill="#ffd23f" {...P} strokeWidth={9} /><path d="M-120,-88 Q-70,-116 -30,-120" stroke="#fff" strokeOpacity={0.5} strokeWidth={12} fill="none" strokeLinecap="round" /></g>}
        {borracho && [0, 1, 2].map((k) => { const p = ((f + k * 14) % 42) / 42; return <circle key={k} cx={40 + Math.sin(p * 7 + k) * 34 + k * 30} cy={-10 - p * 330} r={13 + k * 7} fill="#fff" fillOpacity={0.5} stroke="#fff" strokeWidth={5} opacity={1 - p} />; })}
      </g>
    );
  };

/** Muro de presa con agua arriba. abre 0-1: compuerta y chorro. children = lo que está parado en el muro */
export const Presa: React.FC<{ abre?: number; children?: React.ReactNode }> = ({ abre = 0, children }) => {
  const f = useCurrentFrame();
  const ola = (y: number, k: number) => `M-300,${y} ${Array.from({ length: 11 }).map((_, i) => `Q${-225 + i * 150},${y + (i % 2 ? 26 : -26) * Math.sin(f / 7 + k)} ${-150 + i * 150},${y}`).join(' ')} L1500,1500 L-300,1500 Z`;
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={1900} fill="#8ad4ff" /><circle cx={880} cy={520} r={80} fill="#ffe27a" {...P} strokeWidth={9} />
      <path d="M-400,900 L-60,620 L200,840 L460,600 L760,860 L1010,660 L1480,960 L1480,1300 L-400,1300 Z" fill="#4a9a6a" {...P} strokeWidth={10} />
      <path d={ola(1000, 0)} fill="url(#br-ag)" {...P} strokeWidth={11} /><path d={ola(1050, 2)} fill="#1a7ad8" opacity={0.35} />
      <path d="M-400,1180 L1480,1180 L1480,2500 L-400,2500 Z" fill="url(#br-mu)" {...P} strokeWidth={14} /><rect x={-400} y={1150} width={1880} height={64} fill="#eef0f8" {...P} strokeWidth={12} />
      {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 8 }).map((_, c) => <rect key={r + '-' + c} x={-360 + c * 240 + (r % 2) * 120} y={1240 + r * 130} width={220} height={112} rx={8} fill="none" stroke="#5a647c" strokeOpacity={0.55} strokeWidth={8} />))}
      {children}
      <path d="M330,1700 L330,1450 Q330,1330 540,1330 Q750,1330 750,1450 L750,1700 Z" fill="#1a2036" {...P} strokeWidth={14} />
      {abre > 0 && <g><path d={`M360,2300 L${440 - abre * 70},1500 Q540,${1470 - abre * 40} ${640 + abre * 70},1500 L720,2300 Z`} fill="url(#br-ag)" {...P} strokeWidth={10} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${420 + i * 60},${1520 + ((f * 28 + i * 130) % 420)} l0,90`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} />)}</g>}
      <g transform={`translate(0,${-abre * 210})`}><rect x={366} y={1410} width={348} height={290} rx={16} fill="#e8a02a" {...P} strokeWidth={13} />{[0, 1, 2].map((i) => <path key={i} d={`M380,${1480 + i * 74} L700,${1480 + i * 74}`} stroke="#a8620e" strokeWidth={12} />)}</g>
    </g>
  );
};

/** Gotita de agua azul con cara */
export const Aguita: React.FC<Base & { ojos?: Ojos; boca?: BocaP; c?: string }> = ({ ojos = 'feliz', boca = 'sonrisa', c = 'url(#br-ag)', ...b }) => <g transform={T(b)}><path d="M0,-70 C28,-26 50,2 50,30 A50,50 0 0 1 -50,30 C-50,2 -28,-26 0,-70 Z" fill={c} {...P} strokeWidth={8} /><path d="M-30,14 Q-26,-8 -12,-26" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><Ojitos y={20} sep={19} r={15} tipo={ojos} piel="#5ab8f0" /><Boquita y={46} tipo={boca} w={14} /></g>;

/** Túbulo colector del riñón en corte (mundo fijo). guarda 1: los canales se abren y el agua vuelve a la sangre; 0: todo baja a la orina */
export const TuboCol: React.FC<{ guarda?: number; ojos?: Ojos; boca?: BocaP; children?: React.ReactNode }> = ({ guarda = 1, ojos = 'feliz', boca = 'sonrisa', children }) => {
  const f = useCurrentFrame(), n = 7;
  return (
    <g>
      <rect x={-400} y={-300} width={1900} height={2700} fill="#c8506a" />{Array.from({ length: 50 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 1300 - 100} cy={rnd(i + 9) * 2000} rx={50} ry={28} fill="#e0788a" opacity={0.5} transform={`rotate(${rnd(i + 3) * 90},${rnd(i) * 1300 - 100},${rnd(i + 9) * 2000})`} />)}
      <rect x={740} y={-300} width={250} height={2700} fill="#e8303a" {...P} strokeWidth={16} /><rect x={772} y={-300} width={186} height={2700} fill="#a81430" />
      {Array.from({ length: 8 }).map((_, i) => <GloboRojo key={i} x={865 + Math.sin(i * 2) * 34} y={2050 - ((i * 270 + f * 8) % 2160)} s={1.25} r={i * 40 + f * 2} cara={i % 2 === 0} />)}
      <rect x={250} y={-300} width={260} height={2700} fill="#ffe27a" /><rect x={250} y={-300} width={260} height={2700} fill="#f0a81a" opacity={0.25 + 0.3 * guarda} />
      {[0, 1].map((k) => Array.from({ length: 10 }).map((_, i) => { const y = 330 + i * 172; return <g key={k + '-' + i}><rect x={k ? 510 : 110} y={y} width={140} height={164} rx={26} fill="#ffb08a" {...P} strokeWidth={10} /><circle cx={(k ? 510 : 110) + 70} cy={y + 84} r={34} fill="#b86a9a" {...P} strokeWidth={7} />{i % 2 === 1 && !k && <Ojitos x={180} y={y + 82} sep={15} r={12} tipo={ojos} piel="#b86a9a" />}</g>; }))}
      {[0, 1, 2, 3, 4].map((i) => { const y = 498 + i * 344; return <g key={i}><rect x={486} y={y - 28} width={188} height={56} rx={26} fill={guarda > 0.5 ? '#6af0ff' : '#5a647c'} {...P} strokeWidth={10} />{guarda > 0.5 ? <path d={`M506,${y} L654,${y}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" /> : <path d={`M552,${y - 16} L608,${y + 16} M608,${y - 16} L552,${y + 16}`} stroke="#ff5a4a" strokeWidth={12} strokeLinecap="round" />}</g>; })}
      {Array.from({ length: n }).map((_, i) => {
        const p = ((f * 1.5 + i * (90 / n)) % 90) / 90, yc = 498 + (i % 4) * 344;
        if (guarda > 0.5) { const q = Math.min(1, p * 2), h = Math.max(0, (p - 0.5) * 2); return <Aguita key={i} x={380 + h * 470} y={yc - (1 - q) * 330} s={0.78} ojos={ojos} boca={boca} />; }
        return <Aguita key={i} x={330 + (i % 3) * 50} y={300 + p * 1700} s={0.86} ojos="susto" boca="grande" />;
      })}
      {children}
    </g>
  );
};

const VD = 'M-60,330 Q-70,250 -200,214 Q-350,140 -330,-40 Q-280,-290 0,-294 Q280,-290 330,-40 Q350,140 200,214 Q70,250 60,330 Z';
/** Vejiga en corte: pared gruesa, uréteres que gotean y orina que sube con nivel 0-1 */
export const VejigaR: React.FC<Base & { nivel?: number; ojos?: Ojos; boca?: BocaP; hincha?: number; chorro?: boolean; sello?: React.ReactNode }> = ({ nivel = 0.4, ojos = 'normal', boca = 'plana', hincha = 0, chorro = true, sello, ...b }) => {
  const f = useCurrentFrame(), id = useId(), y = 230 - nivel * 440, o = Math.sin(f / 5) * 10;
  return (
    <g transform={T(b)}>
      {[-1, 1].map((g) => <g key={g}><Ln d={`M${g * 250},-190 Q${g * 330},-330 ${g * 300},-620`} w={62} c="#f08aa0" />{chorro && <path d={`M${g * 300},-620 Q${g * 330},-330 ${g * 250},-190`} stroke="#ffe04a" strokeWidth={26} fill="none" strokeDasharray="60 34" strokeDashoffset={-f * 13} />}</g>)}
      <g transform={`scale(${1 + hincha * 0.16 + Math.sin(f / 5) * 0.01 * (1 + hincha)})`}>
        <path d="M-60,300 L-52,470 L52,470 L60,300 Z" fill="#f08aa0" {...P} strokeWidth={14} />
        <path d={VD} fill="url(#br-ve)" {...P} strokeWidth={16} /><path d={VD} transform="translate(0,-6) scale(0.8)" fill="#7a1c40" stroke={INK} strokeWidth={10} />
        <defs><clipPath id={id}><path d={VD} transform="translate(0,-6) scale(0.8)" /></clipPath></defs>
        <g clipPath={`url(#${id})`}><path d={`M-340,${y + o} Q-170,${y - o * 2} 0,${y} T340,${y - o} L340,400 L-340,400 Z`} fill="url(#br-or)" stroke="#fff6b0" strokeWidth={9} />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-220 + i * 56} cy={250 - ((f * 3 + i * 47) % Math.max(60, nivel * 420))} r={7 + (i % 3) * 4} fill="#fff" opacity={0.6} />)}</g>
        <path d="M-280,-90 Q-230,-220 -90,-250" stroke="#fff" strokeOpacity={0.8} strokeWidth={22} fill="none" strokeLinecap="round" />
        <Ojitos y={-70} sep={84} r={58} tipo={ojos} piel={nivel > 0.6 ? '#f0b81a' : '#7a1c40'} /><Boquita y={40} tipo={boca} w={56} />
        {sello && <g transform="translate(0,392)">{sello}</g>}
      </g>
    </g>
  );
};

/** Sello de cera roja; rompe 0-1 lo parte en dos */
export const SelloL: React.FC<Base & { rompe?: number; ojos?: Ojos; boca?: BocaP }> = ({ rompe = 0, ojos = 'normal', boca = 'plana', ...b }) => {
  const id = useId(), d = Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * 6.283, R = i % 2 ? 176 : 206; return `${i ? 'Q' + Math.cos(a - 0.26) * 226 + ',' + Math.sin(a - 0.26) * 226 + ' ' : 'M'}${Math.cos(a) * R},${Math.sin(a) * R}`; }).join(' ') + ' Z', Z = 'L-34,-90 L30,-30 L-26,40 L24,110 L-10,260';
  return <g transform={T(b)}>{[-1, 1].map((g) => <g key={g} transform={`translate(${g * rompe * 130},${rompe * 60}) rotate(${g * rompe * 22})`}><defs><clipPath id={id + (g < 0 ? 'a' : 'b')}><path d={`M10,-260 ${Z} L${g * 300},260 L${g * 300},-260 Z`} /></clipPath></defs>
    <g clipPath={`url(#${id}${g < 0 ? 'a' : 'b'})`}><path d={d} fill="url(#br-ce)" {...P} strokeWidth={15} /><circle r={134} fill="none" stroke="#7a0a20" strokeWidth={12} /><path d="M-120,-90 Q-80,-140 -20,-150" stroke="#fff" strokeOpacity={0.7} strokeWidth={16} fill="none" strokeLinecap="round" /><Ojitos y={-16} sep={48} r={34} tipo={ojos} piel="#d8203a" /><Boquita y={56} tipo={boca} w={36} /></g>
    {rompe > 0.02 && <path d={`M10,-206 L-34,-90 L30,-30 L-26,40 L24,110 L-6,200`} fill="none" stroke={INK} strokeWidth={11} strokeLinejoin="round" />}</g>)}</g>;
};

/** Pasita arrugada y sedienta */
export const PasitaP: React.FC<Base & { ojos?: Ojos; boca?: BocaP; seca?: number }> = ({ ojos = 'sueño', boca = 'triste', seca = 1, ...b }) => <g transform={T(b)}><ellipse cy={236} rx={200} ry={26} fill="#000" opacity={0.3} /><g transform={`scale(${1.12 - seca * 0.12},${1.1 - seca * 0.1})`}><path d="M-190,10 Q-226,-70 -150,-126 Q-120,-206 -40,-186 Q40,-228 104,-166 Q190,-140 184,-50 Q226,30 170,106 Q140,206 40,196 Q-40,230 -104,176 Q-200,140 -190,10 Z" fill="url(#br-pa)" {...P} strokeWidth={15} />
  <g fill="none" stroke="#3a1248" strokeWidth={13} strokeLinecap="round" opacity={0.3 + 0.7 * seca}><path d="M-150,-60 Q-100,-110 -40,-120" /><path d="M40,-140 Q100,-130 130,-80" /><path d="M-160,70 Q-110,60 -90,110" /><path d="M150,40 Q110,60 100,120" /><path d="M-30,150 Q10,130 50,160" /></g><path d="M-130,-100 Q-96,-150 -50,-156" stroke="#fff" strokeOpacity={0.6} strokeWidth={15} fill="none" strokeLinecap="round" /></g><Ojitos y={-20} sep={62} r={44} tipo={ojos} piel="#8a4a9a" /><Boquita y={70} tipo={boca} w={42} /></g>;

/** Vaso de agua con cara y capa opcional */
export const VasoA: React.FC<Base & { ojos?: Ojos; boca?: BocaP; capa?: boolean; nivel?: number }> = ({ ojos = 'feliz', boca = 'grande', capa = false, nivel = 0.86, ...b }) => {
  const f = useCurrentFrame(), id = useId(), y = 210 - nivel * 430, C = 'M-140,-230 L140,-230 L112,214 Q0,236 -112,214 Z';
  return <g transform={T(b)}><ellipse cy={236} rx={170} ry={24} fill="#000" opacity={0.3} />{capa && <path d={`M-120,-150 Q-260,60 ${-250 + Math.sin(f / 4) * 20},230 L${250 + Math.sin(f / 4) * 20},230 Q260,60 120,-150 Z`} fill="#e8303a" {...P} strokeWidth={13} />}<path d={C} fill="#eafaff" {...P} strokeWidth={13} /><defs><clipPath id={id}><path d={C} /></clipPath></defs><g clipPath={`url(#${id})`}><path d={`M-200,${y + Math.sin(f / 5) * 7} Q0,${y - Math.sin(f / 5) * 18} 200,${y + Math.sin(f / 5) * 7} L200,300 L-200,300 Z`} fill="url(#br-ag)" />{[0, 1].map((k) => <rect key={k} x={-80 + k * 80} y={y - 26 + Math.sin(f / 6 + k) * 6} width={72} height={72} rx={14} fill="#fff" fillOpacity={0.75} stroke="#8ad4ff" strokeWidth={6} transform={`rotate(${k ? 14 : -12},${-44 + k * 80},${y})`} />)}</g><path d={C} fill="none" {...P} strokeWidth={13} /><path d="M-104,-190 L-86,120" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.85} /><Ojitos y={0} sep={54} r={38} tipo={ojos} piel="#3a9ae8" /><Boquita y={72} tipo={boca} w={38} /></g>;
};

/** Velocímetro (v 0-1) */
export const VeloB: React.FC<Base & { v: number }> = ({ v, ...b }) => { const f = useCurrentFrame(), a = -120 + v * 240 + (v > 0.85 ? Math.sin(f * 2.3) * 5 : 0); return <g transform={T(b)}><circle r={270} fill="#1a2036" {...P} strokeWidth={18} /><circle r={236} fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={22} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d="M0,-226 L0,-184" stroke={i > 9 ? '#ff4a3a' : i > 6 ? '#ffb03a' : '#7ed957'} strokeWidth={16} strokeLinecap="round" transform={`rotate(${-120 + i * 20})`} />)}<g transform={`rotate(${a})`}><path d="M-16,30 L0,-200 L16,30 Z" fill="#ff4a3a" {...P} strokeWidth={9} /></g><circle r={38} fill="#ffd23f" {...P} strokeWidth={11} /><path d="M0,96 C26,128 40,146 40,168 A40,40 0 0 1 -40,168 C-40,146 -26,128 0,96 Z" fill="url(#br-or)" {...P} strokeWidth={9} /></g>; };

/** Caseta de vigilancia; sin children queda vacía con la gorra olvidada */
export const Caseta: React.FC<Base & { children?: React.ReactNode }> = ({ children, ...b }) => { const f = useCurrentFrame(); return <g transform={T(b)}><ellipse cy={430} rx={330} ry={36} fill="#000" opacity={0.3} /><rect x={-260} y={-380} width={520} height={800} rx={22} fill="#3f7fe0" {...P} strokeWidth={16} /><path d="M-320,-370 L0,-530 L320,-370 Z" fill="#e8303a" {...P} strokeWidth={16} /><rect x={-200} y={-310} width={400} height={380} rx={16} fill="#141a34" {...P} strokeWidth={13} />{children ?? <g><path d="M200,-310 Q120,-300 90,-240 M200,-230 Q150,-230 90,-240 Q110,-280 140,-310" stroke="#c8d0e0" strokeWidth={6} fill="none" opacity={0.7} /><g transform="translate(-10,20) rotate(-8) scale(0.8)"><path d="M-150,-6 Q-200,-100 -110,-124 Q0,-160 110,-124 Q200,-100 150,-6 Z" fill="#3a50b0" {...P} strokeWidth={12} /><path d="M-150,-14 L150,-14 L140,24 L-140,24 Z" fill="#22347a" {...P} strokeWidth={10} /><circle cy={-66} r={32} fill="#ffd23f" {...P} strokeWidth={9} /></g></g>}<rect x={-230} y={66} width={460} height={50} rx={12} fill="#ffd23f" {...P} strokeWidth={13} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-190 + i * 110},180 L${-130 + i * 110},180 L${-170 + i * 110},380 L${-230 + i * 110},380 Z`} fill="#fff" opacity={0.35} />)}<circle cy={-440} r={26} fill={Math.floor(f / 8) % 2 ? '#ffe27a' : '#a87a1a'} {...P} strokeWidth={9} /></g>; };
