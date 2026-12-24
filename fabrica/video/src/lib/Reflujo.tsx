/**
 * Piezas de «agruras-acostarte» (24-dic-2026, segunda tanda): EstEso (esófago + esfínter + estómago en corte; gira y el ácido se queda abajo por gravedad),
 * Acidito (gota de ácido), ParedMoco (pared con o sin escudo de moco), OlaEsofago, CamaLado (cama de perfil que se inclina), Refri, Pavo, Crono y Ambulancia.
 * Poner <DefsR /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export type { Ojos, BocaP };

export const DefsR: React.FC = () => (
  <defs>
    <linearGradient id="rf-mu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a8a" /><stop offset="1" stopColor="#c83a50" /></linearGradient>
    <radialGradient id="rf-lu" cx="50%" cy="40%" r="75%"><stop offset="0" stopColor="#b83a5a" /><stop offset="1" stopColor="#5a1030" /></radialGradient>
    <linearGradient id="rf-ac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e4ff6a" /><stop offset="1" stopColor="#7ab81a" /></linearGradient>
    <radialGradient id="rf-go" cx="35%" cy="35%" r="80%"><stop offset="0" stopColor="#f6ffb0" /><stop offset="0.5" stopColor="#c8f03a" /><stop offset="1" stopColor="#6aa010" /></radialGradient>
    <linearGradient id="rf-mo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8fff4" /><stop offset="1" stopColor="#5ad8c0" /></linearGradient>
    <radialGradient id="rf-pv" cx="38%" cy="25%" r="85%"><stop offset="0" stopColor="#ffc070" /><stop offset="0.5" stopColor="#d87a2a" /><stop offset="1" stopColor="#8a3a10" /></radialGradient>
    <linearGradient id="rf-re" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8af0e0" /><stop offset="1" stopColor="#2a9a9a" /></linearGradient>
    <filter id="rf-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);

/** Gota de ácido con cejas de villano */
export const Acidito: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; seed?: number; tabla?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'grande', mira = [0, 0], seed = 0, tabla = false }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4 + seed) * 0.05;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * (1 + w)},${s * (1 - w)})`}>
      {tabla && <g><path d="M-170,96 Q0,130 190,70 Q0,176 -170,96 Z" fill="#ff5aa0" {...P} strokeWidth={9} /><path d="M-60,40 L-120,-10 M60,40 L130,-20" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M-60,40 L-120,-10 M60,40 L130,-20" stroke="#a8d82a" strokeWidth={11} strokeLinecap="round" /></g>}
      <path d="M0,-118 C34,-54 80,-16 80,34 A80,74 0 0 1 -80,34 C-80,-16 -34,-54 0,-118 Z" fill="url(#rf-go)" {...P} strokeWidth={9} /><path d="M-52,20 Q-48,-16 -22,-46" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
      <Ojitos y={18} sep={29} r={22} tipo={ojos} mira={mira} piel="#c8f03a" /><Boquita y={62} tipo={boca} w={22} />
    </g>
  );
};

const EST = 'M512,850 C560,870 590,830 600,770 C620,640 830,620 890,800 C950,1000 880,1240 700,1340 C560,1410 420,1380 350,1290 C320,1240 380,1190 430,1210 C500,1240 560,1180 560,1090 C560,1000 500,960 488,850 Z';
const TUB = 'M500,-300 L500,850', DUO = 'M372,1262 Q280,1210 236,1300 Q210,1400 230,2300';
/** Esófago y estómago en corte (centro de giro 540,1000). rot: 0 de pie · 90 = acostado del lado izquierdo · -90 = del derecho. El ácido (nivel = y en pantalla) no gira. */
export const EstEso: React.FC<{ rot?: number; abre?: number; nivel?: number; ojos?: Ojos; boca?: BocaP; caraEst?: Ojos; ardor?: number; adentro?: React.ReactNode; children?: React.ReactNode }> = ({ rot = 0, abre = 0, nivel = 1080, ojos = 'normal', boca = 'plana', caraEst, ardor = 0, adentro, children }) => {
  const f = useCurrentFrame(), id = 'ee' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const capa = (w: number, c: string) => <g key={w} stroke={c} fill={c} strokeLinejoin="round"><path d={EST} strokeWidth={w} /><path d={TUB} fill="none" strokeWidth={84 + w} /><path d={DUO} fill="none" strokeWidth={70 + w} /></g>;
  const gap = 6 + abre * 36;
  return (
    <g transform={`rotate(${rot},540,1000)`}>
      <g transform="translate(16,26)" opacity={0.3} filter="url(#rf-bl)">{capa(110, '#000')}</g>
      {capa(118, INK)}{capa(98, '#e85a68')}{capa(58, '#ffd8c8')}{capa(40, '#d8486a')}{capa(24, '#ffa8b0')}{capa(0, '#7a1c40')}
      <defs><clipPath id={id}><path d={EST} /><rect x={458} y={-300} width={84} height={1180} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${610 + i * 50},640 Q${650 + i * 46 + Math.sin(f / 12 + i) * 9},960 ${470 + i * 60},1400`} fill="none" stroke="#e06a84" strokeWidth={15} strokeLinecap="round" opacity={0.4} />)}
        <g transform={`rotate(${-rot},540,1000)`}><path d={`M-900,${nivel} ${Array.from({ length: 20 }).map((_, i) => `Q${-825 + i * 150},${nivel + (i % 2 ? 20 : -20) * Math.sin(f / 6)} ${-750 + i * 150},${nivel}`).join(' ')} L2100,2600 L-900,2600 Z`} fill="url(#rf-ac)" opacity={0.94} stroke="#f8ffc0" strokeWidth={9} />
          {Array.from({ length: 16 }).map((_, i) => { const p = ((f * 1.3 + i * 19) % 100) / 100; return <circle key={i} cx={-200 + rnd(i) * 1500} cy={nivel + 460 - p * 440} r={8 + rnd(i + 4) * 12} fill="#fff" opacity={0.5} />; })}</g>
        {adentro}
      </g>
      {ardor > 0 && <path d="M500,300 L500,800" stroke="#ff7a1a" strokeWidth={190} strokeLinecap="round" opacity={ardor * (0.42 + 0.14 * Math.sin(f / 3))} filter="url(#rf-bl)" />}
      <path d="M640,672 Q800,600 880,760" fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.6} />
      {/* esfínter: dos músculos con ojo cada uno */}
      {[-1, 1].map((g) => <g key={g} transform={`translate(${500 + g * gap},846)`}><path d={`M0,-52 Q${g * 20},-66 ${g * 84},-58 Q${g * 116},0 ${g * 84},58 Q${g * 20},66 0,52 Q${g * -8},0 0,-52 Z`} fill="url(#rf-mu)" {...P} strokeWidth={9} /><path d={`M${g * 30},-46 Q${g * 38},0 ${g * 30},46 M${g * 58},-46 Q${g * 68},0 ${g * 58},46`} fill="none" stroke="#a82a40" strokeWidth={6} /><path d={`M${g * 14},-36 L${g * 70},-42`} stroke="#fff" strokeOpacity={0.6} strokeWidth={9} strokeLinecap="round" /></g>)}
      {ojos && <g transform={`translate(500,838) rotate(${-rot})`}><Ojitos sep={gap + 44} r={25} tipo={ojos} piel="#e85a68" /></g>}
      {caraEst && <g transform={`translate(740,830) rotate(${-rot})`}><Ojitos sep={52} r={36} tipo={caraEst} piel="#b83a5a" /><Boquita y={70} tipo={boca} w={32} /></g>}
      {children}
    </g>
  );
};

/** Pared en corte con ácido encima. moco 0-1 = escudo; quema 0-1 */
export const ParedMoco: React.FC<{ x0?: number; x1?: number; y?: number; moco?: number; quema?: number; seed?: number }> = ({ x0 = -300, x1 = 1380, y = 1180, moco = 1, quema = 0 }) => {
  const f = useCurrentFrame(), n = Math.ceil((x1 - x0) / 92), id = 'pm' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g><defs><clipPath id={id}><rect x={x0} y={-400} width={x1 - x0} height={3000} /></clipPath></defs><g clipPath={`url(#${id})`}>
      <rect x={x0} y={y} width={x1 - x0} height={1400} fill="#c83a50" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x0},${y + 330 + k * 60} q200,-30 400,0 t400,0 t400,0 t400,0 t400,0`} fill="none" stroke="#ff8a8a" strokeWidth={14} opacity={0.5} />)}
      <rect x={x0 - 20} y={y + 180} width={x1 - x0 + 40} height={90} fill="#ffcf9a" {...P} strokeWidth={8} />
      {Array.from({ length: n + 1 }).map((_, i) => <g key={i} transform={`translate(${x0 + i * 92 + 20},${y + Math.sin(f / 5 + i) * 4 * quema})`}><rect x={-44} y={0} width={88} height={188} rx={30} fill={quema > 0.4 ? '#ff6a4a' : '#ffa8b4'} {...P} strokeWidth={8} /><circle cx={0} cy={130} r={20} fill="#a8305a" stroke={INK} strokeWidth={4} /><path d="M-26,34 L-26,100" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />{i % 2 === 0 && <g><Ojitos y={48} sep={17} r={13} tipo={quema > 0.4 ? 'susto' : 'feliz'} piel="#ffa8b4" /><Boquita y={80} tipo={quema > 0.4 ? 'o' : 'sonrisa'} w={12} /></g>}</g>)}
      {moco > 0 && <path d={`M${x0 - 40},${y + 20} L${x0 - 40},${y - 100 * moco} ${Array.from({ length: n + 2 }).map((_, i) => `Q${x0 + i * 100 + 10},${y - (100 + 36 * Math.sin(f / 9 + i)) * moco - 20} ${x0 + i * 100 + 60},${y - 100 * moco}`).join(' ')} L${x1 + 100},${y + 20} Z`} fill="url(#rf-mo)" fillOpacity={0.86} {...P} strokeWidth={9} />}
    </g></g>
  );
};

/** Pavo en su charola */
export const Pavo: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; ojos?: Ojos; boca?: BocaP; charola?: boolean; maleta?: boolean }> = ({ x, y, s = 1, r = 0, cara = false, ojos = 'feliz', boca = 'sonrisa', charola = true, maleta = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {charola && <ellipse cy={44} rx={320} ry={58} fill="#e8ecf6" {...P} strokeWidth={9} />}
    <path d="M-190,20 Q-206,-140 0,-150 Q206,-140 190,20 Q0,78 -190,20 Z" fill="url(#rf-pv)" {...P} strokeWidth={10} />
    {[-1, 1].map((g) => <g key={g}><path d={`M${g * 130},-10 Q${g * 220},-90 ${g * 246},-20 Q${g * 220},46 ${g * 130},30 Z`} fill="url(#rf-pv)" {...P} strokeWidth={9} /><path d={`M${g * 240},-24 L${g * 284},-40`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M${g * 240},-24 L${g * 284},-40`} stroke="#fff4dc" strokeWidth={16} strokeLinecap="round" /></g>)}
    <path d="M-120,-78 Q-60,-120 26,-120" fill="none" stroke="#ffe0a8" strokeWidth={18} strokeLinecap="round" />
    {cara && <g><Ojitos y={-54} sep={44} r={31} tipo={ojos} piel="#d87a2a" /><Boquita y={8} tipo={boca} w={30} /></g>}
    {maleta && <g transform="translate(300,20)"><path d="M-30,-44 Q-30,-84 0,-84 Q30,-84 30,-44" fill="none" stroke={INK} strokeWidth={13} /><rect x={-74} y={-48} width={148} height={116} rx={18} fill="#8a5a3a" {...P} strokeWidth={8} /><path d="M-40,-48 L-40,68 M40,-48 L40,68" stroke="#ffd23f" strokeWidth={13} /></g>}
  </g>
);

export const Tamal: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; maleta?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', maleta = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80,-70 L-40,-150 L0,-90 L44,-156 L80,-70 Z" fill="#e8d88a" {...P} strokeWidth={8} /><rect x={-86} y={-90} width={172} height={220} rx={40} fill="#f4e6a8" {...P} strokeWidth={9} /><path d="M-50,-60 L-54,110 M50,-60 L54,110" stroke="#c8b460" strokeWidth={7} strokeLinecap="round" /><rect x={-92} y={60} width={184} height={26} rx={10} fill="#7ab84a" {...P} strokeWidth={6} />
    <Ojitos y={-20} sep={34} r={25} tipo={ojos} piel="#f4e6a8" /><Boquita y={28} tipo={boca} w={24} />
    {maleta && <g transform="translate(130,70)"><rect x={-44} y={-36} width={88} height={76} rx={12} fill="#3f7fe0" {...P} strokeWidth={7} /><path d="M-16,-36 q0,-26 16,-26 q16,0 16,26" fill="none" stroke={INK} strokeWidth={9} /></g>}
  </g>
);

/** Cronómetro con segundos grandes. p 0-1 = arco */
export const Crono: React.FC<{ x: number; y: number; s?: number; n: number; p: number; c?: string }> = ({ x, y, s = 1, n, p, c = '#7ed957' }) => {
  const a = Math.min(0.9999, p) * Math.PI * 2, R = 152;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-30} y={-236} width={60} height={50} rx={12} fill="#c8ccd8" {...P} strokeWidth={8} /><circle r={194} fill="#2a2a36" {...P} strokeWidth={11} /><circle r={R} fill="#fff" {...P} strokeWidth={7} /><circle r={R - 16} fill="none" stroke="#dde4f0" strokeWidth={28} />
      <path d={`M0,${-(R - 16)} A${R - 16},${R - 16} 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * (R - 16)},${-Math.cos(a) * (R - 16)}`} fill="none" stroke={c} strokeWidth={28} strokeLinecap="round" />
      <text y={40} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={116} fill={INK}>{n}</text>
    </g>
  );
};

/** Cama de perfil, cabecera a la izquierda. incl = grados que sube la cabecera; bloques bajo la pata. children van acostados (origen 540,1180 = colchón) */
export const CamaLado: React.FC<{ incl?: number; c?: string; children?: React.ReactNode; cobija?: boolean }> = ({ incl = 0, c = '#e87a4a', children, cobija = true }) => {
  const h = Math.sin((incl * Math.PI) / 180) * 880;
  return (
    <g>
      <ellipse cx={540} cy={1580} rx={520} ry={44} fill="#000" opacity={0.3} />
      {h > 4 && <g><rect x={60} y={1560 - h} width={130} height={h + 4} rx={10} fill="#ffd23f" {...P} strokeWidth={9} />{h > 60 && <path d={`M60,${1560 - h / 2} L190,${1560 - h / 2}`} stroke={INK} strokeWidth={7} />}</g>}
      <g transform={`rotate(${incl},990,1560)`}>
        <rect x={84} y={860} width={76} height={700} rx={26} fill="#8a5a3a" {...P} strokeWidth={10} /><rect x={950} y={1120} width={64} height={440} rx={24} fill="#8a5a3a" {...P} strokeWidth={10} /><rect x={120} y={1330} width={870} height={90} rx={16} fill="#6b4228" {...P} strokeWidth={9} />
        <rect x={150} y={1210} width={820} height={136} rx={44} fill="#f4f1ea" {...P} strokeWidth={9} /><rect x={166} y={1100} width={240} height={130} rx={56} fill="#fff" {...P} strokeWidth={9} />
        {children}
        {cobija && <path d="M470,1050 Q700,960 950,1080 Q990,1110 980,1330 L470,1330 Q440,1190 470,1050 Z" fill={c} {...P} strokeWidth={10} />}{cobija && <path d="M470,1050 Q500,1180 480,1330 M640,1050 q-20,140 6,270 M800,1050 q-16,140 4,270" fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={14} strokeLinecap="round" />}
      </g>
    </g>
  );
};

/** Refrigerador. abierto muestra el recalentado; candado 0-1 */
export const Refri: React.FC<{ x: number; y: number; s?: number; abierto?: boolean; candado?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, abierto = false, candado = 0, ojos = 'enojo', boca = 'plana' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cy={506} rx={270} ry={32} fill="#000" opacity={0.3} />
    <rect x={-230} y={-500} width={460} height={1000} rx={56} fill="url(#rf-re)" {...P} strokeWidth={12} />
    {abierto ? <g><rect x={-196} y={-466} width={392} height={932} rx={36} fill="#fffbe0" {...P} strokeWidth={9} /><circle r={420} fill="#fff6b0" opacity={0.5} filter="url(#rf-bl)" />{[-170, 120, 400].map((k) => <rect key={k} x={-190} y={k} width={380} height={16} fill="#a8d8e8" {...P} strokeWidth={5} />)}<Pavo x={0} y={-216} s={0.52} cara /><Tamal x={-90} y={52} s={0.52} /><Tamal x={60} y={52} s={0.52} ojos="normal" /><g transform="translate(0,320)"><path d="M-120,-60 L120,-60 L100,76 L-100,76 Z" fill="#e8453a" {...P} strokeWidth={8} /><ellipse cy={-60} rx={124} ry={26} fill="#a8402a" {...P} strokeWidth={8} /></g></g>
      : <g><path d="M-230,-150 L230,-150" stroke={INK} strokeWidth={12} /><rect x={150} y={-380} width={30} height={160} rx={14} fill="#e8ecf4" {...P} strokeWidth={7} /><rect x={150} y={-90} width={30} height={220} rx={14} fill="#e8ecf4" {...P} strokeWidth={7} /><path d="M-190,-440 L-190,-210 M-190,-100 L-190,300" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.55} /><Ojitos y={-320} sep={70} r={46} tipo={ojos} piel="#5ac8c0" /><Boquita y={-226} tipo={boca} w={40} /></g>}
    {candado > 0 && <g transform={`translate(0,110) scale(${candado})`}><path d="M-300,-60 L300,60 M-300,60 L300,-60" stroke={INK} strokeWidth={44} /><path d="M-300,-60 L300,60 M-300,60 L300,-60" stroke="#c8ccd8" strokeWidth={26} strokeDasharray="34 12" /><path d="M-54,-50 L-54,-100 Q-54,-160 0,-160 Q54,-160 54,-100 L54,-50" fill="none" stroke={INK} strokeWidth={42} /><path d="M-54,-50 L-54,-100 Q-54,-160 0,-160 Q54,-160 54,-100 L54,-50" fill="none" stroke="#e8ecf4" strokeWidth={24} /><rect x={-98} y={-62} width={196} height={164} rx={28} fill="#ffc83a" {...P} strokeWidth={10} /><circle cy={6} r={20} fill={INK} /><path d="M0,10 L0,56" stroke={INK} strokeWidth={15} strokeLinecap="round" /></g>}
  </g>
);

export const Ambulancia: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame(), on = Math.floor(f / 5) % 2;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 2) * 4}) scale(${s})`}>
      <ellipse cy={214} rx={440} ry={30} fill="#000" opacity={0.3} /><circle cx={60} cy={-270} r={150} fill={on ? '#ff3a3a' : '#3a8aff'} opacity={0.45} filter="url(#rf-bl)" /><rect x={0} y={-290} width={120} height={60} rx={20} fill={on ? '#ff3a3a' : '#3a8aff'} {...P} strokeWidth={8} />
      <path d="M-420,-236 L190,-236 Q300,-226 340,-60 L410,-30 Q430,-20 430,10 L430,150 L-420,150 Z" fill="#fff" {...P} strokeWidth={12} /><path d="M-420,40 L430,40 L430,92 L-420,92 Z" fill="#ff3a3a" /><path d="M150,-190 L190,-190 Q250,-180 280,-50 L150,-50 Z" fill="#9adcff" {...P} strokeWidth={9} />
      <g transform="translate(-160,-80)"><circle r={92} fill="#ff3a3a" {...P} strokeWidth={8} /><path d="M-18,-60 L18,-60 L18,-18 L60,-18 L60,18 L18,18 L18,60 L-18,60 L-18,18 L-60,18 L-60,-18 L-18,-18 Z" fill="#fff" /></g><Ojitos x={326} y={10} sep={36} r={26} tipo="enojo" piel="#fff" />
      {[-250, 250].map((k) => <g key={k} transform={`translate(${k},156) rotate(${f * 24})`}><circle r={72} fill="#22222c" {...P} strokeWidth={8} /><circle r={34} fill="#c8ccd8" {...P} strokeWidth={6} /><path d="M-28,0 L28,0 M0,-28 L0,28" stroke={INK} strokeWidth={7} /></g>)}
    </g>
  );
};
