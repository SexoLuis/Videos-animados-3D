/**
 * Piezas de «comezon-noche» (24-dic-2026, segunda tanda): Durazno con carita (metáfora del trasero), Rollo de papel, Jabon, Toallitas, Perfume, Oxiuro, HuevoO,
 * PielBarrera (capa córnea como muro de ladrillos, epidermis viva y nervio) y Prohibido. Poner <DefsC /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsC: React.FC = () => (
  <defs>
    <radialGradient id="cz-du" cx="34%" cy="26%" r="85%"><stop offset="0" stopColor="#ffe2a8" /><stop offset="0.5" stopColor="#ffb070" /><stop offset="1" stopColor="#ee7a5a" /></radialGradient>
    <radialGradient id="cz-dr" cx="34%" cy="26%" r="85%"><stop offset="0" stopColor="#ffb090" /><stop offset="0.5" stopColor="#ff6a5a" /><stop offset="1" stopColor="#c82a3a" /></radialGradient>
    <linearGradient id="cz-pa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#eef2fa" /><stop offset="1" stopColor="#b8c4d8" /></linearGradient>
    <linearGradient id="cz-ja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc0ea" /><stop offset="1" stopColor="#e05ab0" /></linearGradient>
    <linearGradient id="cz-to" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8ae0ff" /><stop offset="1" stopColor="#2a8ad0" /></linearGradient>
    <linearGradient id="cz-la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe0c0" /><stop offset="1" stopColor="#f0a880" /></linearGradient>
    <radialGradient id="cz-ce" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#ffd0dc" /><stop offset="1" stopColor="#f07a9a" /></radialGradient>
    <linearGradient id="cz-de" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0788e" /><stop offset="1" stopColor="#8a2040" /></linearGradient>
    <linearGradient id="cz-ox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d8cfe8" /></linearGradient>
    <radialGradient id="cz-hu" cx="34%" cy="28%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d8d0a8" /></radialGradient>
    <filter id="cz-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);

/** Durazno con carita. rojo 0-1 = irritado. pepinos = rodajas en los ojos; toalla = turbante de spa */
export const Durazno: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; rojo?: number; pepinos?: boolean; toalla?: boolean; curita?: boolean; gorro?: boolean; hoja?: boolean }> =
  ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], rojo = 0, pepinos = false, toalla = false, curita = false, gorro = false, hoja = true }) => {
    const f = useCurrentFrame();
    const d = 'M0,-190 C70,-260 270,-220 270,10 C270,190 110,260 0,262 C-110,260 -270,190 -270,10 C-270,-220 -70,-260 0,-190 Z';
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <ellipse cy={268} rx={220} ry={26} fill="#000" opacity={0.28} />
        {hoja && !toalla && !gorro && <g><path d="M0,-186 Q-8,-240 14,-272" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M0,-186 Q-8,-240 14,-272" fill="none" stroke="#8a5a3a" strokeWidth={13} strokeLinecap="round" /><path d="M14,-236 Q80,-320 190,-270 Q120,-196 14,-236 Z" fill="#6ad04a" {...P} strokeWidth={8} transform={`rotate(${Math.sin(f / 10) * 5},14,-236)`} /><path d="M30,-240 Q100,-274 168,-266" fill="none" stroke="#2f8a2a" strokeWidth={6} strokeLinecap="round" /></g>}
        <path d={d} fill="url(#cz-du)" {...P} strokeWidth={11} />
        {rojo > 0 && <path d={d} fill="url(#cz-dr)" opacity={rojo} stroke={INK} strokeWidth={11} />}
        <path d="M0,-190 Q-46,-60 -10,70" fill="none" stroke={mix('#c8604a', '#7a1020', rojo)} strokeWidth={12} strokeLinecap="round" opacity={0.75} />
        <path d="M-206,-50 Q-196,-150 -110,-176" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.75} /><circle cx={-214} cy={6} r={10} fill="#fff" opacity={0.7} />
        <ellipse cx={-158} cy={80} rx={40} ry={24} fill="#ff6a6a" opacity={0.55} /><ellipse cx={158} cy={80} rx={40} ry={24} fill="#ff6a6a" opacity={0.55} />
        {pepinos ? [-82, 82].map((g) => <g key={g} transform={`translate(${g},22)`}><circle r={54} fill="#3f9a3a" {...P} strokeWidth={8} /><circle r={41} fill="#d8f4a0" />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy={-21} rx={6} ry={11} fill="#8ac84a" transform={`rotate(${a})`} />)}</g>)
          : <Ojitos y={22} sep={76} r={50} tipo={ojos} mira={mira} piel={mix('#ffb070', '#ff6a5a', rojo)} />}
        <Boquita y={124} tipo={boca} w={42} />
        {curita && <g transform="translate(150,-90) rotate(38)"><rect x={-72} y={-25} width={144} height={50} rx={24} fill="#f4c89a" {...P} strokeWidth={7} /><rect x={-25} y={-25} width={50} height={50} fill="#ffe4c4" stroke={INK} strokeWidth={5} /></g>}
        {toalla && <g><path d="M-210,-130 Q-190,-330 10,-330 Q210,-330 214,-130 Q0,-210 -210,-130 Z" fill="#fff" {...P} strokeWidth={10} /><path d="M-150,-180 Q-80,-300 60,-310 M-40,-196 Q40,-290 140,-270" fill="none" stroke="#b8c8e0" strokeWidth={12} strokeLinecap="round" /><circle cx={30} cy={-338} r={46} fill="#fff" {...P} strokeWidth={9} /></g>}
        {gorro && <g><path d="M-190,-130 Q-120,-330 90,-320 Q240,-300 290,-140 Q230,-200 180,-170 Q0,-230 -190,-130 Z" fill="#5a6ae0" {...P} strokeWidth={10} /><path d="M-206,-120 Q0,-236 204,-120" fill="none" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M-206,-120 Q0,-236 204,-120" fill="none" stroke="#fff" strokeWidth={38} strokeLinecap="round" /><circle cx={292} cy={-120} r={36} fill="#fff" {...P} strokeWidth={8} /></g>}
      </g>
    );
  };

export const Rollo: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; tira?: number }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'sonrisa', tira = 1 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4) * 16;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {tira > 0 && <path d={`M150,-90 L150,${120 + tira * 180} Q${200 + w},${150 + tira * 190} ${240 + w},${120 + tira * 180} L230,-60 Z`} fill="#fff" {...P} strokeWidth={9} />}
      <path d="M-160,-110 L-160,140 Q0,220 160,140 L160,-110 Z" fill="url(#cz-pa)" {...P} strokeWidth={10} />
      <ellipse cy={-110} rx={160} ry={62} fill="#fff" {...P} strokeWidth={10} /><ellipse cy={-110} rx={112} ry={42} fill="none" stroke="#c8d2e4" strokeWidth={7} /><ellipse cy={-110} rx={56} ry={21} fill="#b08a5a" {...P} strokeWidth={8} />
      <Ojitos y={18} sep={50} r={34} tipo={ojos} piel="#f4f6fb" /><Boquita y={88} tipo={boca} w={34} />
    </g>
  );
};

export const Jabon: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'grande' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-230} y={-130} width={460} height={280} rx={110} fill="#a83080" {...P} strokeWidth={10} /><rect x={-230} y={-150} width={460} height={260} rx={110} fill="url(#cz-ja)" {...P} strokeWidth={10} /><rect x={-184} y={-114} width={368} height={186} rx={78} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={9} />
      <path d="M-180,-70 Q-160,-120 -90,-124" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" />
      <Ojitos y={-34} sep={64} r={40} tipo={ojos} piel="#f08aca" /><Boquita y={42} tipo={boca} w={38} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 1.6 + i * 17) % 100) / 100; return <g key={i} opacity={1 - p} transform={`translate(${-200 + i * 82 + Math.sin(f / 7 + i) * 18},${-160 - p * 240})`}>{i % 2 ? <circle r={26 + i * 3} fill="#fff" fillOpacity={0.55} stroke="#fff" strokeWidth={6} /> : <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-20} rx={12} ry={18} fill="#ff8ad0" stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />)}<circle r={11} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>}</g>; })}
    </g>
  );
};

export const Toallitas: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'sonrisa' }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5) * 20;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d={`M-80,-120 Q${-150 + w},-240 ${-60 + w},-300 Q${10 + w},-250 ${70 + w},-310 Q${130 + w},-220 80,-120 Z`} fill="#fff" {...P} strokeWidth={9} /><path d={`M-30,-130 Q${-50 + w},-210 ${-20 + w},-250 M30,-130 Q${60 + w},-200 ${50 + w},-260`} fill="none" stroke="#c0d0e4" strokeWidth={8} strokeLinecap="round" />
      <path d="M-260,-110 Q-240,-130 -200,-128 L200,-128 Q240,-130 260,-110 L246,150 Q230,176 200,172 L-200,172 Q-230,176 -246,150 Z" fill="url(#cz-to)" {...P} strokeWidth={10} />
      <ellipse cy={-122} rx={116} ry={26} fill="#fff" {...P} strokeWidth={8} /><ellipse cy={-122} rx={84} ry={15} fill="#5a7a9a" />
      <path d="M-222,-80 L-214,120" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} /><Ojitos y={0} sep={62} r={40} tipo={ojos} piel="#5ab8ec" /><Boquita y={88} tipo={boca} w={36} />
    </g>
  );
};

export const Perfume: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, ojos = 'susto', boca = 'o' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-52} y={-290} width={104} height={90} rx={18} fill="#ffd23f" {...P} strokeWidth={9} /><rect x={-34} y={-204} width={68} height={44} fill="#e8ecf4" {...P} strokeWidth={8} />
    <path d="M-150,-160 L150,-160 Q200,-150 200,-90 L200,190 Q200,230 160,230 L-160,230 Q-200,230 -200,190 L-200,-90 Q-200,-150 -150,-160 Z" fill="#ffd0f0" {...P} strokeWidth={11} /><path d="M-186,-20 Q0,20 186,-20 L186,186 Q186,216 158,216 L-158,216 Q-186,216 -186,186 Z" fill="url(#cz-ja)" />
    <path d="M-160,-100 L-160,150" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.75} /><Ojitos y={40} sep={66} r={44} tipo={ojos} piel="#f08aca" /><Boquita y={134} tipo={boca} w={36} />
  </g>
);

export const Prohibido: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 330, s = 1 }) => {
  const k = r * 0.7;
  return <g transform={`translate(${x},${y}) scale(${s})`} fill="none"><circle r={r} stroke={INK} strokeWidth={80} /><path d={`M${-k},${-k} L${k},${k}`} stroke={INK} strokeWidth={80} /><circle r={r} stroke="#ff3a3a" strokeWidth={56} /><path d={`M${-k},${-k} L${k},${k}`} stroke="#ff3a3a" strokeWidth={56} /></g>;
};

/** Oxiuro: lombricita blanca con cola en punta. Cabeza en (0,0), cuerpo hacia la izquierda */
export const Oxiuro: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; farol?: boolean; antifaz?: boolean; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', farol = false, antifaz = false, seed = 0 }) => {
  const f = useCurrentFrame(), N = 22;
  const pt = (i: number) => [-i * 21, Math.sin(i * 0.62 - f / 4 + seed) * (10 + i * 1.9)] as const;
  const w = (i: number) => (i < 13 ? 46 : 46 * (1 - (i - 13) / 9.4));
  const lado = (g: number, e: number) => Array.from({ length: N }).map((_, i) => { const [a, b] = pt(i); return `${a},${b + g * (Math.max(2, w(i)) + e)}`; });
  const cuerpo = (e: number) => `M${lado(-1, e).join(' L')} L${lado(1, e).reverse().join(' L')} Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d={cuerpo(4)} fill="url(#cz-ox)" {...P} strokeWidth={10} />
      {Array.from({ length: 14 }).map((_, i) => { const [a, b] = pt(i + 3), q = w(i + 3) * 0.72; return <path key={i} d={`M${a},${b - q} q-9,${q} 0,${q * 2}`} fill="none" stroke="#a898c8" strokeWidth={5} strokeLinecap="round" opacity={0.7} />; })}
      <circle cx={4} cy={pt(0)[1]} r={62} fill="url(#cz-ox)" {...P} strokeWidth={10} /><circle cx={-10} cy={pt(0)[1]} r={48} fill="#f4f0fa" />
      <g transform={`translate(6,${pt(0)[1]})`}>{antifaz && <path d="M-62,-26 Q0,-44 62,-26 L58,14 Q0,30 -58,14 Z" fill="#2a2438" {...P} strokeWidth={5} />}<Ojitos y={-6} sep={25} r={19} tipo={ojos} piel={antifaz ? '#2a2438' : '#f4f0fa'} /><Boquita y={32} tipo={boca} w={18} />
        <g transform="translate(0,-50) rotate(-8)"><path d="M-46,6 Q-30,-84 50,-78 Q96,-70 104,-20 Q70,-50 46,6 Z" fill="#5a6ae0" {...P} strokeWidth={7} /><circle cx={106} cy={-14} r={16} fill="#ffd23f" {...P} strokeWidth={5} /></g>
        {farol && <g transform={`translate(98,40) rotate(${Math.sin(f / 5) * 10})`}><circle cy={52} r={110} fill="#ffe27a" opacity={0.35} filter="url(#cz-bl)" /><path d="M-60,-20 Q0,-40 0,6" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M-30,16 L30,16 L38,84 L-38,84 Z" fill="#fff0a0" {...P} strokeWidth={7} /><rect x={-24} y={2} width={48} height={18} rx={6} fill="#c0553f" {...P} strokeWidth={5} /><rect x={-42} y={80} width={84} height={16} rx={6} fill="#c0553f" {...P} strokeWidth={5} /><path d="M0,34 q18,22 0,40 q-18,-18 0,-40 Z" fill="#ff8a2a" /></g>}</g>
    </g>
  );
};

/** Huevo de oxiuro (ovalado, con un lado plano) y larvita dentro */
export const HuevoO: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; patas?: boolean }> = ({ x, y, s = 1, r = 0, cara = false, patas = false }) => {
  const f = useCurrentFrame(), k = Math.sin(f / 3 + x) * 12;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{patas && [-1, 1].map((g) => <path key={g} d={`M${g * 20},60 L${g * 22 + k * g},96`} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}<path d="M-34,-78 Q54,-70 54,0 Q54,70 -34,78 Q-60,0 -34,-78 Z" fill="url(#cz-hu)" {...P} strokeWidth={8} /><path d="M-6,-46 q34,12 14,38 q-34,16 0,46" fill="none" stroke="#a89a6a" strokeWidth={12} strokeLinecap="round" opacity={cara ? 0.35 : 0.9} /><path d="M-26,-50 Q-36,0 -28,40" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />{cara && <g><Ojitos x={4} y={-8} sep={18} r={14} tipo="feliz" piel="#f0ead0" /><Boquita x={4} y={22} tipo="sonrisa" w={13} /></g>}</g>;
};

/** Corte de piel: muro córneo (y≈1000-1160), epidermis viva y nervio desde abajo. dano 0-1 rompe el muro; nervio 0-1 lo enciende; caras */
export const PielBarrera: React.FC<{ dano?: number; nervio?: number; rojo?: number; ojosN?: Ojos; bocaN?: BocaP; children?: React.ReactNode }> = ({ dano = 0, nervio = 0, rojo = 0, ojosN = 'normal', bocaN = 'plana', children }) => {
  const f = useCurrentFrame();
  const ramas = ['M540,1660 Q520,1480 330,1420 Q250,1380 240,1230', 'M540,1660 Q530,1460 450,1390 Q410,1330 420,1220', 'M540,1660 Q550,1460 640,1390 Q680,1330 670,1220', 'M540,1660 Q560,1480 760,1420 Q840,1380 850,1230'];
  return (
    <g>
      <rect x={-500} y={1150} width={2080} height={260} fill={mix('#ffb0bc', '#ff5a5a', rojo * 0.6)} />
      <path d={`M-500,1390 ${Array.from({ length: 14 }).map((_, i) => `Q${-425 + i * 150},${i % 2 ? 1330 : 1450} ${-350 + i * 150},1390`).join(' ')} L1580,2600 L-500,2600 Z`} fill="url(#cz-de)" {...P} strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-420 + i * 170},${1500 + (i % 3) * 110} q90,-34 180,0 t180,0`} fill="none" stroke="#ffb0c0" strokeWidth={13} strokeLinecap="round" opacity={0.35} />)}
      {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 19 }).map((_, c) => <g key={r + '-' + c} transform={`translate(${-440 + c * 108 + (r % 2) * 54},${1192 + r * 66})`}><ellipse rx={51} ry={31} fill="url(#cz-ce)" {...P} strokeWidth={5} /><ellipse rx={17} ry={12} fill="#a8305a" /><ellipse cx={-22} cy={-13} rx={12} ry={5} fill="#fff" opacity={0.7} /></g>))}
      <rect x={-500} y={984} width={2080} height={174} fill="#ffd86a" opacity={1 - dano * 0.75} />
      {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 14 }).map((_, c) => {
        const x = -440 + c * 148 + (r % 2) * 74, y = 1012 + r * 56, cerca = Math.max(0, 1 - Math.abs(x - 540) / 520), k = dano * cerca, u = rnd(r * 20 + c);
        return <g key={r + '-' + c} transform={`translate(${x + (u - 0.5) * 150 * k},${y - k * (190 - r * 60) * (0.3 + u)}) rotate(${(u - 0.5) * 120 * k})`}><rect x={-68} y={-23} width={136} height={46} rx={13} fill="url(#cz-la)" {...P} strokeWidth={6} /><path d="M-52,-9 L20,-9" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} /></g>;
      }))}
      {rojo > 0 && <ellipse cx={540} cy={1240} rx={560} ry={330} fill="#ff2a2a" opacity={rojo * (0.32 + 0.1 * Math.sin(f / 4))} filter="url(#cz-bl)" />}
      {nervio > 0 && ramas.map((d, i) => <path key={'g' + i} d={d} fill="none" stroke="#fff27a" strokeWidth={56} opacity={0.4 * nervio} filter="url(#cz-bl)" />)}
      <g fill="none" strokeLinecap="round">{[...ramas, 'M540,2300 L540,1660'].map((d, i) => <path key={i} d={d} stroke={INK} strokeWidth={i === 4 ? 66 : 34} />)}{[...ramas, 'M540,2300 L540,1660'].map((d, i) => <path key={i} d={d} stroke={mix('#ffc83a', '#fff27a', nervio)} strokeWidth={i === 4 ? 48 : 20} />)}
        {nervio > 0 && ramas.map((d, i) => <path key={'p' + i} d={d} stroke="#fff" strokeWidth={11} strokeDasharray="30 70" strokeDashoffset={f * 11} opacity={nervio} />)}</g>
      {[[240, 1226], [420, 1216], [670, 1216], [850, 1226]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={20 + nervio * 8 * Math.abs(Math.sin(f / 3 + i))} fill={mix('#ffc83a', '#ff5a2a', nervio)} {...P} strokeWidth={7} />)}
      <g transform={`translate(${540 + Math.sin(f * 1.7) * 7 * nervio},1560)`}><circle r={92} fill={mix('#ffc83a', '#ffea5a', nervio)} {...P} strokeWidth={10} /><path d="M-60,-30 Q-46,-66 -8,-70" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><Ojitos y={-8} sep={36} r={28} tipo={ojosN} piel="#ffc83a" /><Boquita y={44} tipo={bocaN} w={26} /></g>
      {children}
    </g>
  );
};
