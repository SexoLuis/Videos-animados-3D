/**
 * Pelo (25-dic-2026): Pelin (pelito trabajador con casco/maleta/lentes), Arbusto (maceta = metáfora del vello íntimo, nada explícito;
 * `corte` lo poda, `trenzas`, `espuma`, `lentes`), Folic (corte de piel con el folículo convertido en fábrica: bulbo, papila, engranes, reloj),
 * Regla, RastrilloG, MatrizCel (interior del bulbo con células), PieCorte (dos pieles que se rozan) y Melena (pelo largo que crece detrás de una persona).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Reloj } from './Escenarios';
import { GloboRojo } from './Anatomia';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const uid = () => React.useId().replace(/[^a-zA-Z0-9]/g, '');

export const DefsPl: React.FC = () => (
  <defs>
    <linearGradient id="pl-de" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb0a8" /><stop offset="0.6" stopColor="#f08a92" /><stop offset="1" stopColor="#c85a78" /></linearGradient>
    <linearGradient id="pl-ep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0b484" /><stop offset="1" stopColor="#c8804e" /></linearGradient>
    <linearGradient id="pl-pe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a8683a" /><stop offset="0.35" stopColor="#6a3a1e" /><stop offset="1" stopColor="#2a140a" /></linearGradient>
    <radialGradient id="pl-bu" cx="38%" cy="28%" r="80%"><stop offset="0" stopColor="#ffe6c0" /><stop offset="0.55" stopColor="#ffb25a" /><stop offset="1" stopColor="#c8641e" /></radialGradient>
    <radialGradient id="pl-bg" cx="38%" cy="28%" r="80%"><stop offset="0" stopColor="#c8ccd8" /><stop offset="0.55" stopColor="#8a90a8" /><stop offset="1" stopColor="#4a4e66" /></radialGradient>
    <radialGradient id="pl-pa" cx="40%" cy="30%" r="75%"><stop offset="0" stopColor="#ff9aa8" /><stop offset="1" stopColor="#d02a4a" /></radialGradient>
    <radialGradient id="pl-gr" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.7" stopColor="#ffe860" /><stop offset="1" stopColor="#ffb820" /></radialGradient>
    <radialGradient id="pl-ce" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#fff4d8" /><stop offset="0.6" stopColor="#ffc87a" /><stop offset="1" stopColor="#e08a3a" /></radialGradient>
    <radialGradient id="pl-ho" cx="38%" cy="25%" r="85%"><stop offset="0" stopColor="#a8e85a" /><stop offset="0.55" stopColor="#4aa83a" /><stop offset="1" stopColor="#1e6a34" /></radialGradient>
    <linearGradient id="pl-ma" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffa06a" /><stop offset="0.5" stopColor="#e0683a" /><stop offset="1" stopColor="#9a3a1e" /></linearGradient>
    <filter id="pl-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

/** Pelito con cara. origen = centro; mide ~420 de alto. dedos: brazos [ángulo izq, der] en grados (0 = abajo) */
export const Pelin: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; casco?: string; maleta?: boolean; lentes?: boolean; brazos?: [number, number]; seed?: number; mazo?: boolean; c?: string }> =
  ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], casco, maleta = false, lentes = false, brazos = [20, 20], seed = 0, mazo = false, c = '#7a4424' }) => {
    const f = useCurrentFrame() + seed * 7, w = Math.sin(f / 6) * 10;
    const d = `M0,250 C-60,190 70,130 0,60 C-40,10 ${30 + w},-30 0,-80`;
    const br = (g: number, a: number) => <g transform={`translate(${g * 18},10) rotate(${-g * a})`}><path d="M0,0 Q10,46 0,96" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M0,0 Q10,46 0,96" fill="none" stroke={c} strokeWidth={15} strokeLinecap="round" /><circle cy={104} r={19} fill="#fff" {...P} strokeWidth={5} />{mazo && g > 0 && <g transform="translate(0,104) rotate(180)"><rect x={-9} y={0} width={18} height={110} fill="#c8884a" {...P} strokeWidth={5} /><rect x={-50} y={90} width={100} height={54} rx={10} fill="#c8ccd8" {...P} /></g>}</g>;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <path d={d} fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d={d} fill="none" stroke={c} strokeWidth={46} strokeLinecap="round" /><path d={d} fill="none" stroke={mix(c, '#fff', 0.45)} strokeWidth={10} strokeLinecap="round" transform="translate(-10,0)" />
        {br(-1, brazos[0])}{br(1, brazos[1])}
        <circle cy={-120} r={82} fill={c} {...P} strokeWidth={8} /><ellipse cx={-34} cy={-164} rx={26} ry={14} fill="#fff" opacity={0.45} transform="rotate(-28,-34,-164)" />
        <Ojitos y={-124} sep={32} r={25} tipo={ojos} mira={mira} piel={c} /><Boquita y={-76} tipo={boca} w={24} />
        {[-1, 1].map((g) => <circle key={g} cx={g * 56} cy={-88} r={12} fill="#ff7a6a" opacity={0.6} />)}
        {lentes && <g><path d="M-72,-150 L-6,-150 L-10,-110 Q-38,-92 -66,-112 Z M72,-150 L6,-150 L10,-110 Q38,-92 66,-112 Z" fill={INK} /><path d="M-60,-142 l24,0 l-18,26 z M18,-142 l24,0 l-18,26 z" fill="#fff" opacity={0.5} /><path d="M-10,-146 L10,-146" stroke={INK} strokeWidth={8} /></g>}
        {casco && <g><path d="M-78,-158 Q-76,-236 0,-240 Q76,-236 78,-158 Z" fill={casco} {...P} strokeWidth={7} /><rect x={-104} y={-172} width={208} height={26} rx={13} fill={casco} {...P} strokeWidth={7} /><path d="M-14,-238 L-14,-172 M14,-238 L14,-172" stroke={INK} strokeOpacity={0.4} strokeWidth={6} /><path d="M-56,-186 Q-50,-216 -28,-224" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /></g>}
        {maleta && <g transform="translate(96,150)"><path d="M-26,-48 Q-26,-76 0,-76 Q26,-76 26,-48" fill="none" stroke={INK} strokeWidth={12} /><rect x={-64} y={-48} width={128} height={96} rx={14} fill="#e8453a" {...P} strokeWidth={7} /><path d="M-64,-6 L64,-6" stroke={INK} strokeWidth={6} /><rect x={-12} y={-16} width={24} height={22} rx={5} fill="#ffd23f" {...P} strokeWidth={4} /></g>}
      </g>
    );
  };

/** Arbusto en maceta. origen = borde superior de la maceta. corte 0-1 poda; caps = largo de las trenzas 0-1 */
export const Arbusto: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; corte?: number; trenzas?: number; espuma?: number; lentes?: boolean; gorro?: boolean; pelon?: boolean; maceta?: boolean; tiembla?: number }> =
  ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], corte = 0, trenzas = 0, espuma = 0, lentes = false, gorro = false, pelon = false, maceta = true, tiembla = 0 }) => {
    const f = useCurrentFrame(), k = 1 - corte * 0.42, w = Math.sin(f / 9) * 5 + tiembla * Math.sin(f * 2.4) * 6;
    const C = [[-150, -70, 78], [-120, -180, 82], [-40, -250, 88], [60, -250, 88], [130, -170, 84], [150, -70, 78], [0, -120, 150], [-70, -50, 80], [70, -50, 80]];
    const rz = Array.from({ length: 26 }).map((_, i) => { const a = rnd(i + 2) * Math.PI * 2, q = 60 + rnd(i + 8) * 150; return [Math.cos(a) * q * 0.9, -140 + Math.sin(a) * q * 0.75]; });
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <g transform={`translate(${w * 0.5},0) scale(${k})`}>
          {trenzas > 0 && [-1, 1].map((g) => <g key={g}>{Array.from({ length: Math.round(trenzas * 8) }).map((_, i) => <g key={i} transform={`translate(${g * (196 + Math.sin(i / 2 + f / 9) * 12)},${-110 + i * 50})`}><ellipse rx={42} ry={36} fill="url(#pl-ho)" {...P} strokeWidth={7} /><path d="M-24,-12 Q0,18 24,-12" fill="none" stroke="#1e5a2a" strokeWidth={6} /></g>)}<g transform={`translate(${g * 196},${-96 + Math.round(trenzas * 8) * 50})`}><path d="M0,0 L-54,-32 L-54,32 Z M0,0 L54,-32 L54,32 Z" fill="#ff5aa0" {...P} strokeWidth={7} /><circle r={15} fill="#ffd23f" {...P} strokeWidth={5} /></g></g>)}
          {!pelon && <g>{C.map(([a, b, q], i) => <circle key={'o' + i} cx={a} cy={b} r={q + 7} fill={INK} />)}{C.map(([a, b, q], i) => <circle key={'c' + i} cx={a} cy={b} r={q} fill="#4aa83a" />)}
            <ellipse cx={0} cy={-150} rx={190} ry={160} fill="url(#pl-ho)" opacity={0.9} />{C.slice(1, 5).map(([a, b, q], i) => <ellipse key={'b' + i} cx={a - q * 0.3} cy={b - q * 0.35} rx={q * 0.42} ry={q * 0.26} fill="#d8ff9a" opacity={0.6} />)}
            {rz.map(([a, b], i) => <path key={'r' + i} d={`M${a},${b} q14,-24 30,-4 q8,22 -12,24`} fill="none" stroke="#1e5a2a" strokeWidth={7} strokeLinecap="round" opacity={0.65} />)}
            {[-150, -100, -40, 30, 90, 150].map((a, i) => <path key={'p' + i} d={`M${a},${-240 - (3 - Math.abs(i - 2.5)) * 26} q${i % 2 ? 20 : -20},-30 6,-52`} fill="none" stroke="#1e5a2a" strokeWidth={9} strokeLinecap="round" />)}</g>}
          {pelon && <g><path d="M-170,0 Q-190,-230 0,-250 Q190,-230 170,0 Z" fill="#8ad05a" {...P} strokeWidth={9} /><path d="M-130,-60 Q-130,-180 -40,-214" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={18} strokeLinecap="round" />{Array.from({ length: 34 }).map((_, i) => { const a = Math.PI * (0.02 + (i % 17) / 16.6), q = i < 17 ? 1 : 0.72; return <path key={i} d={`M${-Math.cos(a) * 172 * q},${-Math.sin(a) * 238 * q - 8} l${-Math.cos(a) * 24},${-Math.sin(a) * 24}`} stroke={INK} strokeWidth={9} />; })}</g>}
          {espuma > 0 && Array.from({ length: 16 }).map((_, i) => { const a = Math.PI * (i / 15), q = 0.9 + 0.15 * rnd(i); return <g key={i} transform={`translate(${-Math.cos(a) * 190 * q},${-120 - Math.sin(a) * 180 * q}) scale(${espuma})`}><circle r={52 + rnd(i + 4) * 22} fill="#fff" stroke={INK} strokeWidth={6} /></g>; })}{espuma > 0 && Array.from({ length: 16 }).map((_, i) => { const a = Math.PI * (i / 15), q = 0.9 + 0.15 * rnd(i); return <circle key={i} cx={-Math.cos(a) * 190 * q} cy={-120 - Math.sin(a) * 180 * q} r={(46 + rnd(i + 4) * 22) * espuma} fill={i % 3 ? '#fff' : '#e8f4ff'} />; })}
          <Ojitos y={-140} sep={62} r={44} tipo={ojos} mira={mira} piel="#4aa83a" /><Boquita y={-66} tipo={boca} w={40} />{[-1, 1].map((g) => <circle key={g} cx={g * 112} cy={-84} r={22} fill="#ff8a7a" opacity={0.6} />)}
          {lentes && <g><path d="M-124,-186 L-10,-186 L-18,-116 Q-66,-90 -114,-120 Z M124,-186 L10,-186 L18,-116 Q66,-90 114,-120 Z" fill={INK} /><path d="M-104,-174 l42,0 l-34,46 z M30,-174 l42,0 l-34,46 z" fill="#fff" opacity={0.45} /><path d="M-16,-178 L16,-178" stroke={INK} strokeWidth={14} /></g>}
          {gorro && <g transform="translate(20,-300) rotate(10)"><path d="M-110,20 Q-50,-160 110,-140 Q90,-60 110,20 Z" fill="#e8303a" {...P} strokeWidth={9} /><rect x={-130} y={0} width={260} height={52} rx={26} fill="#fff" {...P} strokeWidth={8} /><circle cx={116} cy={-140} r={32} fill="#fff" {...P} strokeWidth={8} /></g>}
        </g>
        {maceta && <g><path d="M-150,10 L150,10 L112,220 Q0,240 -112,220 Z" fill="url(#pl-ma)" {...P} strokeWidth={9} /><rect x={-172} y={-26} width={344} height={62} rx={20} fill="url(#pl-ma)" {...P} strokeWidth={9} /><path d="M-140,-6 L-20,-6" stroke="#fff" strokeOpacity={0.6} strokeWidth={12} strokeLinecap="round" /></g>}
      </g>
    );
  };

export const Engrane: React.FC<{ x: number; y: number; r: number; v: number; c: string }> = ({ x, y, r, v, c }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) rotate(${f * v})`}>{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-r * 0.14} y={-r * 1.2} width={r * 0.28} height={r * 0.5} rx={5} fill={c} {...P} transform={`rotate(${i * 36})`} />)}<circle r={r} fill={c} {...P} strokeWidth={7} /><circle r={r * 0.68} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={8} /><circle r={r * 0.3} fill="#3a3a4a" {...P} /></g>; };

/**
 * Corte de piel con el folículo-fábrica. Superficie en y=800, bulbo en (540,1390).
 * largo: px de pelo fuera; apaga 0-1 (gris, dormido); suelta: px que sube el pelo al caerse; reloj; engranes; nuevo 0-1 (brote que empuja)
 */
export const Folic: React.FC<{ largo?: number; apaga?: number; suelta?: number; reloj?: number | null; engranes?: boolean; ojos?: Ojos; boca?: BocaP; cel?: boolean; ancho?: number; children?: React.ReactNode }> =
  ({ largo = 200, apaga = 0, suelta = 0, reloj = null, engranes = true, ojos = 'feliz', boca = 'sonrisa', cel = true, ancho = 62, children }) => {
    const f = useCurrentFrame(), S = 800, B = 1390, v = 1 - apaga, id = 'fo' + uid();
    const w = Math.sin(f / 13) * 26, base = B - 90 - suelta;
    const pelo = `M540,${base} L540,${S} C540,${S - largo * 0.35} ${560 + w},${S - largo * 0.6} ${540 + w * 1.6},${S - largo}`;
    return (
      <g>
        <rect x={-500} y={S} width={2080} height={1700} fill="url(#pl-de)" />
        {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M-500,${S + 210 + i * 78} ${Array.from({ length: 22 }).map((_, k) => `q50,${(k % 2 ? 1 : -1) * (16 + rnd(i) * 12)} 100,0`).join(' ')}`} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={9} />)}
        {Array.from({ length: 24 }).map((_, i) => <circle key={'g' + i} cx={-380 + (i % 12) * 170 + (Math.floor(i / 12) % 2) * 85} cy={S + 850 + Math.floor(i / 12) * 150} r={88} fill="url(#pl-gr)" stroke="#b87818" strokeWidth={5} />)}
        {/* capilar */}
        <path d={`M960,2300 C960,1800 900,1700 760,1600 Q650,1540 590,1500 M1010,2300 L1010,1300 Q1010,1060 960,960`} fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d={`M960,2300 C960,1800 900,1700 760,1600 Q650,1540 590,1500 M1010,2300 L1010,1300 Q1010,1060 960,960`} fill="none" stroke="#e8404e" strokeWidth={48} strokeLinecap="round" /><path d="M1000,2200 L1000,1300 Q1000,1080 952,974" fill="none" stroke="#ff9a9a" strokeWidth={9} strokeLinecap="round" />
        {[0, 1, 2, 3].map((k) => <GloboRojo key={k} x={1010} y={2000 - ((f * 5 + k * 230) % 900)} s={0.5} perfil={0.4} />)}
        {/* epidermis */}
        <path d={`M-500,${S} L430,${S} Q490,${S + 6} 492,${S + 110} L492,${S + 170} Q-20,${S + 130} -500,${S + 160} Z M1580,${S} L650,${S} Q590,${S + 6} 588,${S + 110} L588,${S + 170} Q1100,${S + 130} 1580,${S + 160} Z`} fill="url(#pl-ep)" {...P} strokeWidth={9} />
        {Array.from({ length: 34 }).map((_, i) => { const x = -480 + i * 62; if (x > 420 && x < 640) return null; return <g key={'e' + i}><ellipse cx={x} cy={S + 104} rx={25} ry={18} fill="#ffcfa4" stroke="#8a4a26" strokeWidth={4} /><circle cx={x} cy={S + 104} r={7} fill="#a85a30" /><ellipse cx={x + 28} cy={S + 60} rx={27} ry={13} fill="#ffd8b0" stroke="#8a4a26" strokeWidth={3} /></g>; })}
        <path d={`M-500,${S + 14} L420,${S + 14} M1580,${S + 14} L660,${S + 14}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={9} />
        {/* glándula sebácea y músculo erector */}
        <path d="M600,1040 Q800,960 900,850" fill="none" stroke={INK} strokeWidth={54} strokeLinecap="round" /><path d="M600,1040 Q800,960 900,850" fill="none" stroke="#d84a5a" strokeWidth={40} strokeLinecap="round" /><path d="M620,1026 Q790,955 880,860" fill="none" stroke="#ff9a9a" strokeWidth={8} strokeLinecap="round" />
        {[[380, 1010, 62], [330, 1070, 56], [410, 1090, 58], [440, 1030, 44]].map(([a, b, q], i) => <circle key={'s' + i} cx={a} cy={b} r={q} fill="url(#pl-gr)" {...P} />)}
        {/* vaina y bulbo */}
        <path d={`M478,${S + 120} L470,1250 Q360,1290 366,1410 Q380,1560 540,1564 Q700,1560 714,1410 Q720,1290 610,1250 L602,${S + 120} Z`} fill={mix('#ffd8b8', '#a8a0b0', apaga)} {...P} strokeWidth={12} />
        <path d={`M500,${S + 60} L498,1270 L582,1270 L580,${S + 60} Z`} fill={mix('#c8643a', '#5a4a58', apaga)} opacity={0.6} />
        <circle cx={540} cy={B} r={250} fill="#ffe27a" opacity={0.35 * v * (0.8 + 0.2 * Math.sin(f / 5))} filter="url(#pl-bl)" />
        {engranes && <g opacity={0.35 + 0.65 * v}><Engrane x={250} y={1430} r={74} v={2.4 * v} c="#6ec8ff" /><Engrane x={835} y={1440} r={74} v={-2.4 * v} c="#7ed957" /><Engrane x={168} y={1580} r={50} v={-3.4 * v} c="#ff8ac0" /></g>}
        {suelta < 800 && <g><path d={pelo} fill="none" stroke={INK} strokeWidth={ancho + 16} strokeLinecap="round" /><path d={pelo} fill="none" stroke="#5a3018" strokeWidth={ancho} strokeLinecap="round" /><path d={pelo} fill="none" stroke="#c88a5a" strokeWidth={ancho * 0.16} strokeLinecap="round" transform={`translate(${-ancho * 0.24},0)`} /></g>}
        {Array.from({ length: 12 }).map((_, i) => { const y = base - ((i * 62 + (suelta ? 0 : f * 2.4 * v)) % 560); return y > S - 0 && y < base ? <path key={'q' + i} d={`M${540 - ancho / 2},${y} Q540,${y + 18} ${540 + ancho / 2},${y}`} fill="none" stroke={INK} strokeOpacity={0.45} strokeWidth={5} /> : null; })}
        <clipPath id={id}><path d="M540,1236 Q706,1270 700,1410 Q690,1546 540,1548 Q390,1546 380,1410 Q374,1270 540,1236 Z" /></clipPath>
        <path d="M540,1236 Q706,1270 700,1410 Q690,1546 540,1548 Q390,1546 380,1410 Q374,1270 540,1236 Z" fill={apaga > 0.5 ? 'url(#pl-bg)' : 'url(#pl-bu)'} {...P} strokeWidth={10} />
        {cel && <g clipPath={`url(#${id})`}>{Array.from({ length: 20 }).map((_, i) => { const p = ((f * v * 0.9 + i * 13) % 100) / 100, x0 = 400 + (i % 7) * 46; return <g key={i} transform={`translate(${x0 + (540 - x0) * p},${1530 - p * 270})`} opacity={(1 - p * 0.6) * (0.3 + 0.7 * v)}><circle r={27 - p * 9} fill="url(#pl-ce)" stroke="#8a4a1a" strokeWidth={4} /><circle r={9 - p * 3} fill="#a8481e" /></g>; })}</g>}
        <path d="M480,1552 Q470,1486 540,1480 Q610,1486 600,1552 Z" fill="url(#pl-pa)" {...P} strokeWidth={7} />
        {reloj === null ? <g><Ojitos x={540} y={1370} sep={62} r={42} tipo={ojos} piel={apaga > 0.5 ? '#8a90a8' : '#ffb25a'} /><Boquita x={540} y={1442} tipo={boca} w={36} /></g> : <Reloj x={540} y={1392} r={118} hora={reloj} ojos={apaga > 0.5 ? 'sueño' : 'feliz'} />}
        <path d="M420,1330 Q440,1280 500,1266" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.75} />
        {children}
      </g>
    );
  };

/** Interior del bulbo: células de la matriz como obreros en una banda que sube */
export const MatrizCel: React.FC<{ vel?: number }> = ({ vel = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-500} y={-300} width={2080} height={2600} fill="#a8481e" />
      {Array.from({ length: 70 }).map((_, i) => <circle key={i} cx={-80 + (i % 9) * 156 + (Math.floor(i / 9) % 2) * 78} cy={420 + Math.floor(i / 9) * 170} r={84} fill="url(#pl-ce)" stroke="#8a3a12" strokeWidth={6} opacity={0.5} />)}
      <path d="M390,1500 L390,-300 L690,-300 L690,1500 Q540,1600 390,1500 Z" fill="#5a3018" {...P} strokeWidth={14} /><path d="M430,1480 L430,-300" stroke="#c88a5a" strokeWidth={26} opacity={0.8} />
      {Array.from({ length: 16 }).map((_, i) => { const y = 1500 - ((i * 120 + f * 7 * vel) % 1900); return <path key={i} d={`M390,${y} Q540,${y + 50} 690,${y}`} fill="none" stroke={INK} strokeOpacity={0.5} strokeWidth={12} />; })}
    </g>
  );
};

/** Regla vertical: 0 abajo en (x,y0), un cm = u px */
export const Regla: React.FC<{ x: number; y0: number; n?: number; u?: number; w?: number }> = ({ x, y0, n = 10, u = 84, w = 170 }) => (
  <g><rect x={x + 10} y={y0 - n * u - 24} width={w} height={n * u + 60} rx={18} fill="#000" opacity={0.25} /><rect x={x} y={y0 - n * u - 34} width={w} height={n * u + 60} rx={18} fill="#ffd23f" {...P} strokeWidth={10} />
    {Array.from({ length: n + 1 }).map((_, i) => <g key={i}><path d={`M${x + 6},${y0 - i * u} l54,0`} stroke={INK} strokeWidth={8} />{i < n && <path d={`M${x + 6},${y0 - i * u - u / 2} l30,0`} stroke={INK} strokeWidth={5} />}<text x={x + 112} y={y0 - i * u + 17} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={48} fill={INK}>{i}</text></g>)}</g>
);

/** Rastrillo grande. origen = cabezal */
export const RastrilloG: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; c?: string }> = ({ x, y, s = 1, r = 0, ojos, c = '#3f8fe0' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-26,30 Q-34,240 -20,430 Q0,460 20,430 Q34,240 26,30 Z" fill={c} {...P} strokeWidth={10} /><path d="M-10,60 Q-16,240 -8,400" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={10} strokeLinecap="round" />
    <rect x={-150} y={-60} width={300} height={104} rx={26} fill="#e8eef4" {...P} strokeWidth={10} /><rect x={-132} y={-72} width={264} height={22} rx={6} fill="#9aa8b8" {...P} strokeWidth={6} /><rect x={-132} y={-40} width={264} height={12} fill="#9aa8b8" /><path d="M-120,-62 L20,-62" stroke="#fff" strokeWidth={6} />
    {ojos && <g><Ojitos y={4} sep={46} r={26} tipo={ojos} piel="#e8eef4" /></g>}
  </g>
);

/** Dos pieles que se rozan de lado a lado. pelos: colchón de vellos entre ellas; roce 0-1 pone roja la piel */
export const PieCorte: React.FC<{ x: number; y: number; s?: number; pelos?: boolean; roce?: number }> = ({ x, y, s = 1, pelos = false, roce = 0 }) => {
  const f = useCurrentFrame(), m = Math.sin(f / 4) * 34, c = mix('#f0b484', '#ff4a4a', roce), h = pelos ? 66 : 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-1, 1].map((g) => (
        <g key={g} transform={`translate(${g * m},0) scale(1,${g})`}>
          <path d={`M-400,${h} L400,${h} L400,${h + 190} Q0,${h + 220} -400,${h + 190} Z`} fill="url(#pl-de)" {...P} strokeWidth={10} /><rect x={-400} y={h} width={800} height={64} rx={20} fill={c} {...P} strokeWidth={9} />
          {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={-360 + i * 80} cy={h + 34} rx={28} ry={14} fill="#fff" opacity={0.3} />)}
          <g transform={`translate(0,${h + 128}) scale(1,${g})`}><Ojitos sep={56} r={34} tipo={pelos ? 'feliz' : 'susto'} piel="#f08a92" /><Boquita y={44} tipo={pelos ? 'sonrisa' : 'triste'} w={26} /></g>
        </g>))}
      {pelos && Array.from({ length: 14 }).map((_, i) => { const a = -350 + i * 54, q = i % 2 ? 1 : -1, d = `M${a + q * m},${q * 70} q${24},${-q * 34} 0,${-q * 60} q-24,${-q * 30} 4,${-q * 52}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={24} /><path d={d} stroke="#7a4424" strokeWidth={13} /></g>; })}
      {!pelos && [-260, -90, 90, 260].map((a, i) => <path key={i} d={`M${a},-34 l14,22 l26,6 l-22,16 l4,28 l-22,-14 l-24,14 l6,-28 l-22,-16 l26,-6 Z`} fill="#ffd23f" {...P} opacity={0.5 + 0.5 * Math.sin(f / 2 + i)} />)}
    </g>
  );
};

/** Melena larga que cae detrás de una persona. (x,y) = coronilla; largo px; w ancho */
export const Melena: React.FC<{ x: number; y: number; w?: number; largo: number; c?: string; cl?: string }> = ({ x, y, w = 210, largo, c = '#1d1416', cl = '#5a3a44' }) => {
  const f = useCurrentFrame(), k = Math.sin(f / 11) * 16;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M0,0 C${-w * 1.1},0 ${-w * 1.05},${largo * 0.4} ${-w - 20 + k},${largo - 30} Q${-w * 0.8 + k},${largo + 30} ${-w * 0.6 + k},${largo - 10} Q${-w * 0.35 + k},${largo + 46} ${-w * 0.1 + k},${largo} Q${w * 0.15 + k},${largo + 46} ${w * 0.4 + k},${largo - 6} Q${w * 0.7 + k},${largo + 36} ${w + 20 + k},${largo - 30} C${w * 1.05},${largo * 0.4} ${w * 1.1},0 0,0 Z`} fill={c} {...P} strokeWidth={12} />
      {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((q, i) => <path key={i} d={`M${w * q * 0.6},60 C${w * q * 1.1},${largo * 0.4} ${w * q * 1.1},${largo * 0.6} ${w * q + k},${largo - 40}`} fill="none" stroke={cl} strokeWidth={13} strokeLinecap="round" opacity={0.75} />)}
    </g>
  );
};
