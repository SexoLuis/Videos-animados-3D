/**
 * Chispa (26-dic-2026, electricidad estática): Elec (electrón con carita y accesorios), RayoZ (rayo entre dos puntos), Chispota, Silueta (cuerpo lleno de electrones), AlfombraC (alfombra de cerca), ZapatillaC,
 * TejidoS (punto de suéter de cerca), Agua (molécula H₂O; `taxi`), Voltimetro, Perilla de puerta (ManijaP), DedoNervio (yema en corte con terminaciones nerviosas), ManoL (mano de lado que señala), LlaveP,
 * CremaT, BombaG (bomba de gasolina), Puertota (puerta con candado) y DefsCh.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const uidC = () => 'ch' + React.useId().replace(/[^a-zA-Z0-9]/g, '');

export const DefsCh: React.FC = () => (
  <defs>
    <radialGradient id="ch-el" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#e8fbff" /><stop offset="0.45" stopColor="#4ac8ff" /><stop offset="1" stopColor="#1a5ae0" /></radialGradient>
    <radialGradient id="ch-ox" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#ffc0c0" /><stop offset="0.5" stopColor="#ff5a5a" /><stop offset="1" stopColor="#a81a34" /></radialGradient>
    <radialGradient id="ch-hi" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#a8bcd8" /></radialGradient>
    <linearGradient id="ch-me" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c0cade" /><stop offset="1" stopColor="#6a7890" /></linearGradient>
    <linearGradient id="ch-or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2a0" /><stop offset="0.5" stopColor="#ffcc3a" /><stop offset="1" stopColor="#d88a1a" /></linearGradient>
    <linearGradient id="ch-ra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ffe04a" /></linearGradient>
    <filter id="ch-bl" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);

/** Electrón: bolita azul con signo menos en la frente */
export const Elec: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; acc?: 'casco' | 'maleta' | 'bufanda' | 'ninguno'; halo?: boolean; brazos?: 'arriba' | 'no'; cara?: boolean; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', mira = [0, 0], acc = 'ninguno', halo = false, brazos = 'no', cara = true, seed = 0 }) => {
  const f = useCurrentFrame(), b = Math.sin(f / 3.4 + seed * 1.7) * 7;
  return (
    <g transform={`translate(${x},${y + b * s}) rotate(${r}) scale(${s})`}>
      {halo && <circle r={130} fill="#6ae0ff" opacity={0.5} filter="url(#ch-bl)" />}
      {brazos === 'arriba' && [-1, 1].map((g) => <g key={g} fill="none" strokeLinecap="round"><path d={`M${g * 66},10 Q${g * 130},-10 ${g * 124},${-92 + b * 2}`} stroke={INK} strokeWidth={32} /><path d={`M${g * 66},10 Q${g * 130},-10 ${g * 124},${-92 + b * 2}`} stroke="#4ac8ff" strokeWidth={17} /></g>)}
      <circle r={86} fill="url(#ch-el)" {...P} strokeWidth={9} /><path d="M-60,-20 Q-52,-52 -22,-64" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d="M-22,-46 L22,-46" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M-22,-46 L22,-46" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
      {cara && <><Ojitos y={4} sep={32} r={24} tipo={ojos} mira={mira} piel="#4ac8ff" /><Boquita y={46} tipo={boca} w={22} /></>}
      {acc === 'casco' && <g><path d="M-92,-30 Q-86,-116 0,-118 Q86,-116 92,-30 Q0,-58 -92,-30 Z" fill="#ffd23f" {...P} strokeWidth={8} /><path d="M-13,-116 L13,-116 L13,-48 L-13,-48 Z" fill="#fff4b0" stroke={INK} strokeWidth={5} /></g>}
      {acc === 'maleta' && <g transform="translate(106,56)"><path d="M-20,-38 q0,-24 20,-24 q20,0 20,24" stroke={INK} strokeWidth={10} fill="none" /><rect x={-46} y={-38} width={92} height={70} rx={11} fill="#e8703a" {...P} strokeWidth={8} /></g>}
      {acc === 'bufanda' && <g><path d="M-78,52 Q0,100 78,52 L70,86 Q0,128 -70,86 Z" fill="#e8303a" {...P} strokeWidth={8} /><path d={`M40,90 L${62 + b},160 L${96 + b},146 L70,78 Z`} fill="#e8303a" {...P} strokeWidth={8} /></g>}
    </g>
  );
};

/** Rayo en zigzag entre dos puntos, cambia cada 2 fotogramas */
export const RayoZ: React.FC<{ a: [number, number]; b: [number, number]; w?: number; n?: number; amp?: number; seed?: number; o?: number }> = ({ a, b, w = 26, n = 7, amp = 60, seed = 0, o = 1 }) => {
  const f = useCurrentFrame(), k = Math.floor(f / 2) * 7 + seed * 31, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  const d = Array.from({ length: n + 1 }).map((_, i) => { const t = i / n, q = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * amp * (0.4 + rnd(k + i) * 0.7); return `${i ? 'L' : 'M'}${a[0] + dx * t - (dy / L) * q},${a[1] + dy * t + (dx / L) * q}`; }).join(' ');
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o}><path d={d} stroke="#8ae8ff" strokeWidth={w * 3} opacity={0.6} filter="url(#ch-bl)" /><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke="#ffe04a" strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} /></g>;
};

/** Estrella de chispa */
export const Chispota: React.FC<{ x: number; y: number; s?: number; cara?: boolean; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, cara = false, ojos = 'enojo', boca = 'grande' }) => {
  const f = useCurrentFrame(), k = Math.floor(f / 2);
  const est = (R: number, r: number, sd: number) => Array.from({ length: 24 }).map((_, i) => { const q = i % 2 ? r : R * (0.74 + rnd(k * 3 + i + sd) * 0.34), a = (i / 24) * Math.PI * 2; return `${i ? 'L' : 'M'}${Math.cos(a) * q},${Math.sin(a) * q}`; }).join(' ') + ' Z';
  return <g transform={`translate(${x},${y}) scale(${s})`}><circle r={230} fill="#8ae8ff" opacity={0.6} filter="url(#ch-bl)" /><path d={est(250, 130, 0)} fill="#ff9a2a" {...P} strokeWidth={12} /><path d={est(200, 104, 5)} fill="#ffe04a" /><path d={est(130, 78, 9)} fill="#fff" />{cara && <><Ojitos y={-14} sep={42} r={30} tipo={ojos} piel="#fff" /><Boquita y={42} tipo={boca} w={28} /></>}</g>;
};

/** Silueta del cuerpo por dentro, con n electrones amontonados. Centro (540,1080) */
export const Silueta: React.FC<{ n: number; ojos?: Ojos; brillo?: number; escapan?: number }> = ({ n, ojos = 'feliz', brillo = 0.5, escapan = 0 }) => {
  const f = useCurrentFrame(), id = uidC();
  const cuerpo = 'M540,500 C640,500 676,580 660,670 C652,720 630,750 612,766 L618,806 Q760,820 800,900 L880,1240 Q896,1310 840,1324 Q796,1328 780,1270 L716,1030 L708,1300 L700,1660 Q694,1720 630,1716 Q576,1712 574,1660 L550,1340 L530,1340 L506,1660 Q504,1712 450,1716 Q386,1720 380,1660 L372,1300 L364,1030 L300,1270 Q284,1328 240,1324 Q184,1310 200,1240 L280,900 Q320,820 462,806 L468,766 C450,750 428,720 420,670 C404,580 440,500 540,500 Z';
  const pts: [number, number][] = [[480, 1640], [620, 1640], [470, 1480], [624, 1480], [470, 1320], [620, 1320], [540, 1200], [430, 1160], [650, 1160], [540, 1030], [410, 1000], [670, 1000], [480, 890], [610, 890], [310, 1080], [770, 1080], [250, 1240], [830, 1240], [540, 690], [490, 600], [600, 600], [350, 930], [735, 940], [540, 1110], [455, 1400], [635, 1400], [460, 1560], [634, 1560]];
  return (
    <g><DefsCh />{brillo > 0 && <path d={cuerpo} fill="none" stroke="#6ae0ff" strokeWidth={80} opacity={brillo * (0.7 + 0.2 * Math.sin(f / 3))} filter="url(#ch-bl)" />}
      <path d={cuerpo} fill="#1a2a6a" {...P} strokeWidth={26} /><path d={cuerpo} fill="none" stroke="#ffc090" strokeWidth={13} strokeLinejoin="round" /><clipPath id={id}><path d={cuerpo} /></clipPath>
      <g clipPath={`url(#${id})`}><path d="M540,780 L540,1300 M540,860 L300,960 L230,1280 M540,860 L780,960 L850,1280 M540,1300 L450,1700 M540,1300 L630,1700" stroke="#ffe04a" strokeWidth={9} fill="none" opacity={0.55} strokeDasharray="26 18" strokeDashoffset={-f * 4} />{pts.slice(0, Math.min(pts.length, Math.ceil(n))).map(([a, b], i) => { const k = Math.min(1, n - i); return <Elec key={i} x={a + Math.sin(f / 5 + i) * 6} y={b} s={(0.5 + rnd(i) * 0.12) * k} seed={i} ojos={ojos} boca={i % 3 ? 'grande' : 'o'} />; })}</g>
      {escapan > 0 && Array.from({ length: escapan }).map((_, i) => { const p = ((f * 0.024 + i / escapan) % 1), a = (i * 2.4) % 6.28; return <Elec key={'e' + i} x={540 + Math.cos(a) * (230 + p * 420)} y={1050 + Math.sin(a) * (320 + p * 480)} s={0.44} seed={i} acc="maleta" />; })}
    </g>
  );
};

/** Alfombra de cerca: hebras gruesas. y = superficie; dobla sigue a px */
export const AlfombraC: React.FC<{ y: number; px?: number }> = ({ y, px = -999 }) => {
  const C = ['#e84a5a', '#d8304a', '#ff7a6a', '#c0203e'];
  return <g><rect x={-400} y={y + 40} width={1880} height={1200} fill="#8a1a34" />{[0, 1, 2].map((r) => Array.from({ length: 38 }).map((_, i) => { const x = -380 + i * 50 + r * 17, d = Math.max(0, 1 - Math.abs(x - px) / 260), yy = y + r * 84; return <g key={r + '-' + i} fill="none" strokeLinecap="round"><path d={`M${x},${yy + 190} Q${x + 8},${yy + 90 + d * 40} ${x + 16 + d * 60},${yy + d * 84}`} stroke={INK} strokeWidth={46} /><path d={`M${x},${yy + 190} Q${x + 8},${yy + 90 + d * 40} ${x + 16 + d * 60},${yy + d * 84}`} stroke={C[(i + r) % 4]} strokeWidth={33} /></g>; }))}</g>;
};

/** Pantufla/tenis de lado */
export const ZapatillaC: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; pantalon?: string }> = ({ x, y, s = 1, r = 0, c = '#ff5aa0', pantalon = '#4a5ab0' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-190,-200 L-230,-1200 L110,-1200 L90,-200 Z" fill={pantalon} {...P} strokeWidth={14} /><rect x={-176} y={-240} width={250} height={90} rx={26} fill="#fff" {...P} strokeWidth={11} /><path d="M-190,-170 Q-210,-20 -200,0 L360,0 Q380,-110 240,-130 Q130,-150 80,-190 Q-60,-140 -190,-170 Z" fill={c} {...P} strokeWidth={14} /><path d="M-216,-20 L380,-20 Q396,50 340,56 L-190,56 Q-230,50 -216,-20 Z" fill="#fff" {...P} strokeWidth={13} /><path d="M-190,20 L360,20" stroke="#c0cade" strokeWidth={12} strokeDasharray="30 18" /><path d="M96,-168 l40,-34 M144,-146 l40,-34 M194,-132 l36,-32" stroke="#fff" strokeWidth={15} strokeLinecap="round" /><path d="M-160,-130 Q-166,-80 -150,-50" stroke="#fff" strokeOpacity={0.6} strokeWidth={16} fill="none" strokeLinecap="round" /></g>
);

/** Punto de suéter de cerca (trenzas en V) */
export const TejidoS: React.FC<{ c?: string; c2?: string; dx?: number; x0?: number; x1?: number }> = ({ c = '#3fae7a', c2 = '#ffd23f', dx = 0, x0 = -500, x1 = 1580 }) => {
  const id = uidC();
  return <g><clipPath id={id}><rect x={x0} y={-500} width={x1 - x0} height={3000} /></clipPath><g clipPath={`url(#${id})`}><rect x={x0} y={-500} width={x1 - x0} height={3000} fill={mix(c, '#000', 0.45)} />{Array.from({ length: 17 }).map((_, r) => Array.from({ length: 15 }).map((_, k) => { const q = r % 6 === 3 ? c2 : c, x = -420 + k * 140 + dx, y = -200 + r * 140; return x < x0 - 160 || x > x1 + 160 ? null : <g key={r + '-' + k}><path d={`M${x},${y + 150} Q${x - 84},${y + 80} ${x - 56},${y - 10} Q${x + 6},${y + 40} ${x},${y + 150} Z M${x},${y + 150} Q${x + 84},${y + 80} ${x + 56},${y - 10} Q${x - 6},${y + 40} ${x},${y + 150} Z`} fill={q} {...P} strokeWidth={7} /><path d={`M${x - 44},${y + 20} Q${x - 50},${y + 74} ${x - 20},${y + 110} M${x + 44},${y + 20} Q${x + 50},${y + 74} ${x + 20},${y + 110}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={9} fill="none" strokeLinecap="round" /></g>; }))}</g></g>;
};

/** Molécula de agua */
export const Agua: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; taxi?: boolean; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', taxi = false, seed = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 10}) rotate(${r}) scale(${s})`}>{[-1, 1].map((g) => <g key={g}><path d={`M0,0 L${g * 108},-84`} stroke={INK} strokeWidth={36} /><path d={`M0,0 L${g * 108},-84`} stroke="#dfe6f2" strokeWidth={18} /><circle cx={g * 112} cy={-88} r={52} fill="url(#ch-hi)" {...P} strokeWidth={9} /></g>)}<circle r={104} fill="url(#ch-ox)" {...P} strokeWidth={10} /><path d="M-72,-24 Q-62,-60 -26,-76" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /><Ojitos y={0} sep={38} r={27} tipo={ojos} piel="#ff5a5a" /><Boquita y={48} tipo={boca} w={26} />{taxi && <g transform="translate(0,-128)"><rect x={-52} y={-26} width={104} height={46} rx={12} fill="#ffd23f" {...P} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-40 + i * 20} y={i % 2 ? -18 : -3} width={20} height={15} fill={INK} />)}</g>}</g>;
};

/** Voltímetro de aguja, v 0-1 (0 a 10 000 V) */
export const Voltimetro: React.FC<{ x: number; y: number; s?: number; v: number; ojos?: Ojos; boca?: BocaP; texto?: string }> = ({ x, y, s = 1, v, ojos = 'susto', boca = 'o', texto }) => {
  const a = -Math.PI + v * Math.PI, pt = (t: number, R: number) => { const q = -Math.PI + t * Math.PI; return `${Math.cos(q) * R},${Math.sin(q) * R}`; };
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-370} y={-360} width={740} height={720} rx={80} fill="#2a2450" {...P} strokeWidth={15} /><rect x={-340} y={-330} width={680} height={400} rx={54} fill="#fffaf0" {...P} strokeWidth={10} />{[['#4cc06a', 0, 0.33], ['#ffd23f', 0.33, 0.66], ['#e8303a', 0.66, 1]].map(([c, p, q]) => <path key={c as string} d={`M${pt(p as number, 250)} A250,250 0 0 1 ${pt(q as number, 250)}`} stroke={c as string} strokeWidth={56} fill="none" transform="translate(0,20)" />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${pt(i / 10, 214)} L${pt(i / 10, i % 5 ? 194 : 176)}`} stroke={INK} strokeWidth={8} transform="translate(0,20)" />)}
    <g transform="translate(0,20)"><path d={`M0,0 L${Math.cos(a) * 232},${Math.sin(a) * 232}`} stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={`M0,0 L${Math.cos(a) * 228},${Math.sin(a) * 228}`} stroke="#e8303a" strokeWidth={11} strokeLinecap="round" /><circle r={32} fill={INK} /></g>
    <Ojitos y={140} sep={90} r={48} tipo={ojos} piel="#2a2450" />{texto ? <g><rect x={-230} y={206} width={460} height={124} rx={26} fill="#0c1a14" {...P} strokeWidth={9} /><text y={300} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={92} fill="#7eff8a">{texto}</text></g> : <Boquita y={230} tipo={boca} w={46} />}</g>;
};

/** Mano de lado que se estira hacia la derecha (espejo: espeja). Punta del dedo en (0,0) */
export const ManoL: React.FC<{ x: number; y: number; s?: number; r?: number; espejo?: boolean; piel?: string; manga?: string; saluda?: boolean }> = ({ x, y, s = 1, r = 0, espejo = false, piel = '#c8885a', manga = '#8a7ae0', saluda = false }) => {
  const so = mix(piel, '#6a2a1a', 0.3), D = saluda ? ['M-250,-40 L-20,-46', 'M-250,14 L0,10', 'M-250,66 L-14,64', 'M-250,114 L-50,112'] : ['M-250,-40 L-10,-2'];
  return <g transform={`translate(${x},${y}) scale(${espejo ? -s : s},${s}) rotate(${r})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M-1500,60 L-440,40" stroke={INK} strokeWidth={196} /><path d="M-1500,60 L-440,40" stroke={piel} strokeWidth={168} />
    {D.map((d) => <g key={d}><path d={d} stroke={INK} strokeWidth={76} /><path d={d} stroke={piel} strokeWidth={54} /></g>)}
    <path d="M-440,-70 Q-330,-106 -230,-74 L-196,110 Q-240,160 -350,160 L-440,140 Z" fill={piel} {...P} strokeWidth={12} />
    {!saluda && [30, 74, 116].map((b, i) => <g key={b}><path d={`M-230,${b} L${-150 + i * -12},${b}`} stroke={INK} strokeWidth={62} /><path d={`M-236,${b} L${-150 + i * -12},${b}`} stroke={piel} strokeWidth={42} /></g>)}
    <path d="M-330,-60 Q-280,-150 -190,-140" stroke={INK} strokeWidth={72} /><path d="M-334,-56 Q-280,-150 -190,-140" stroke={piel} strokeWidth={50} />
    <path d="M-420,-46 Q-330,-76 -262,-52" stroke="#fff" strokeOpacity={0.5} strokeWidth={16} /><path d="M-380,120 Q-300,136 -240,112" stroke={so} strokeWidth={14} />{!saluda && <path d="M-34,-24 q26,4 28,20" stroke="#fff" strokeWidth={13} />}
    <path d="M-1500,64 L-560,44" stroke={INK} strokeWidth={262} strokeLinecap="butt" /><path d="M-1500,64 L-570,44" stroke={manga} strokeWidth={234} strokeLinecap="butt" /><path d="M-590,-88 L-580,170" stroke={INK} strokeWidth={76} /><path d="M-590,-88 L-580,170" stroke={mix(manga, '#fff', 0.3)} strokeWidth={54} /></g>;
};

/** Manija redonda de puerta con cara, sobre su placa */
export const ManijaP: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number] }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', mira = [0, 0] }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><DefsCh /><rect x={-120} y={-250} width={240} height={560} rx={60} fill="url(#ch-or)" {...P} strokeWidth={13} />{[-200, 262].map((b) => <g key={b} transform={`translate(0,${b})`}><circle r={18} fill="#c88a2a" {...P} /><path d="M-10,0 h20" stroke={INK} strokeWidth={6} /></g>)}<circle cy={14} r={166} fill="#000" opacity={0.25} /><circle r={158} fill="url(#ch-or)" {...P} strokeWidth={13} /><path d="M-108,-50 Q-88,-106 -30,-124" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" /><Ojitos y={-10} sep={54} r={38} tipo={ojos} mira={mira} piel="#ffcc3a" /><Boquita y={58} tipo={boca} w={36} /><path d="M-14,210 a14,14 0 1 1 28,0 l8,44 l-44,0 Z" fill={INK} /></g>
);

/** Yema del dedo en corte (el dedo entra por abajo, la punta arriba en (540,560)): epidermis, dermis, hueso y nervios con terminaciones. prende 0-1 */
export const DedoNervio: React.FC<{ prende?: number; piel?: string; caras?: boolean }> = ({ prende = 0, piel = '#c8885a', caras = true }) => {
  const f = useCurrentFrame(), id = uidC(), ner = prende > 0.4 ? '#fff27a' : '#ffd23f';
  const dedo = 'M170,2300 L170,980 Q180,560 540,556 Q900,560 910,980 L910,2300 Z', den = 'M236,2300 L236,1000 Q246,636 540,632 Q834,636 844,1000 L844,2300 Z';
  const ramas: [string, number, number][] = [['M540,1330 Q420,1240 360,1080 Q300,980 330,850', 330, 850], ['M540,1330 Q480,1180 450,1020 Q430,880 440,750', 440, 750], ['M540,1330 L540,716', 540, 716], ['M540,1330 Q600,1180 630,1020 Q650,880 640,750', 640, 750], ['M540,1330 Q660,1240 720,1080 Q780,980 750,850', 750, 850], ['M450,1020 Q380,960 390,880', 390, 880], ['M630,1020 Q700,960 690,880', 690, 880]];
  return (
    <g><DefsCh /><path d={dedo} fill="#000" opacity={0.3} transform="translate(20,20)" /><path d={dedo} fill={piel} {...P} strokeWidth={18} /><path d="M206,1700 L206,1010 Q220,640 470,600" stroke="#fff" strokeOpacity={0.5} strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d={den} fill="#ff9aa8" {...P} strokeWidth={11} /><clipPath id={id}><path d={den} /></clipPath><g clipPath={`url(#${id})`}>{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${240 + i * 50},${1000 - Math.sin((i / 12) * Math.PI) * 350} q25,60 50,${i < 6 ? -20 : 20}`} stroke="#ffc8d0" strokeWidth={26} fill="none" strokeLinecap="round" />)}{Array.from({ length: 34 }).map((_, i) => <ellipse key={i} cx={280 + rnd(i) * 520} cy={900 + rnd(i + 9) * 900} rx={30} ry={20} fill="#ffd8a0" opacity={0.5} stroke="#e87a88" strokeWidth={4} />)}<path d="M420,2300 L420,1530 Q400,1390 540,1370 Q680,1390 660,1530 L660,2300 Z" fill="#fff6dc" {...P} strokeWidth={11} /><path d="M460,2200 L460,1540 Q460,1440 540,1420" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /></g>
      {ramas.map(([d, a, b], i) => <g key={i} fill="none" strokeLinecap="round">{prende > 0 && <path d={d} stroke="#fff27a" strokeWidth={60} opacity={prende * 0.6} filter="url(#ch-bl)" />}<path d={d} stroke={INK} strokeWidth={36} /><path d={d} stroke={ner} strokeWidth={21} />{prende > 0.2 && <path d={d} stroke="#fff" strokeWidth={13} strokeDasharray="36 90" strokeDashoffset={f * 22 + i * 30} />}<g transform={`translate(${a},${b}) scale(${1 + prende * 0.2 * Math.abs(Math.sin(f / 2 + i))})`}>{[-50, -18, 18, 50].map((r) => <g key={r}><path d="M0,0 L0,-58" stroke={INK} strokeWidth={24} transform={`rotate(${r})`} /><path d="M0,0 L0,-58" stroke={ner} strokeWidth={12} transform={`rotate(${r})`} /></g>)}<circle r={13} fill={ner} /></g></g>)}
      <g><path d="M540,1330 L540,2300" stroke={INK} strokeWidth={130} /><path d="M540,1330 L540,2300" stroke={ner} strokeWidth={106} />{prende > 0.2 && <path d="M540,1330 L540,2300" stroke="#fff" strokeWidth={36} strokeDasharray="70 90" strokeDashoffset={-f * 22} />}<ellipse cx={540} cy={1340} rx={140} ry={124} fill={ner} {...P} strokeWidth={13} /><path d="M440,1300 Q456,1250 510,1236" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" />{caras && <><Ojitos x={540} y={1326} sep={50} r={36} tipo={prende > 0.4 ? 'susto' : 'cerrados'} piel={ner} /><Boquita x={540} y={1392} tipo={prende > 0.4 ? 'grande' : 'plana'} w={34} /></>}</g>
    </g>
  );
};

/** Llave con cara. La punta queda a la derecha en (300,0) */
export const LlaveP: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; capa?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'grande', capa = false }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4) * 20;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{capa && <path d={`M-170,-70 Q-330,${-120 + w} -460,${-60 + w} Q-400,20 -470,${120 - w} Q-320,130 -170,74 Z`} fill="#e8303a" {...P} strokeWidth={12} />}<path d="M20,-34 L290,-34 L316,0 L290,34 L262,34 L262,84 L214,84 L214,34 L184,34 L184,66 L136,66 L136,34 L20,34 Z" fill="url(#ch-me)" {...P} strokeWidth={12} /><path d="M40,-12 L280,-12" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><circle cx={-90} r={138} fill="url(#ch-me)" {...P} strokeWidth={13} /><circle cx={-190} r={22} fill={INK} /><path d="M-176,-66 Q-140,-108 -88,-112" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /><Ojitos x={-72} y={-14} sep={46} r={33} tipo={ojos} piel="#c0cade" /><Boquita x={-72} y={46} tipo={boca} w={32} /></g>;
};

/** Tubo de crema que aprieta */
export const CremaT: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; sale?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', sale = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{sale > 0 && <path d={`M-26,210 Q-40,${220 + sale * 90} 0,${230 + sale * 130} Q40,${220 + sale * 90} 26,210 Z`} fill="#fff" {...P} strokeWidth={9} />}<rect x={-60} y={140} width={120} height={76} rx={16} fill="#ff7aa8" {...P} strokeWidth={11} /><path d="M-150,-260 L150,-260 L106,150 L-106,150 Z" fill="#d8f0ff" {...P} strokeWidth={13} /><rect x={-164} y={-300} width={328} height={56} rx={12} fill="#8ac8f0" {...P} strokeWidth={11} />{[-120, -72, -24, 24, 72, 120].map((k) => <path key={k} d={`M${k},-290 v34`} stroke={INK} strokeWidth={6} />)}<path d="M-118,-220 L-88,100" stroke="#fff" strokeWidth={20} strokeLinecap="round" /><path d="M0,-218 C24,-184 38,-168 38,-148 A38,38 0 0 1 -38,-148 C-38,-168 -24,-184 0,-218 Z" fill="#4ab0ff" {...P} strokeWidth={8} /><Ojitos y={-46} sep={48} r={33} tipo={ojos} piel="#d8f0ff" /><Boquita y={26} tipo={boca} w={32} /></g>
);

/** Bomba de gasolina con cara y vapores */
export const BombaG: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; vapor?: boolean }> = ({ x, y, s = 1, ojos = 'normal', boca = 'plana', vapor = true }) => {
  const f = useCurrentFrame(), mg = 'M230,-160 Q400,-200 400,40 Q400,300 500,250 Q560,210 520,60';
  return <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={446} rx={340} ry={40} fill="#000" opacity={0.3} /><path d={mg} stroke={INK} strokeWidth={54} fill="none" strokeLinecap="round" /><path d={mg} stroke="#3a3a4a" strokeWidth={32} fill="none" strokeLinecap="round" /><rect x={-240} y={-420} width={480} height={850} rx={60} fill="#e8303a" {...P} strokeWidth={15} /><path d="M-196,-370 L-196,360" stroke="#fff" strokeOpacity={0.55} strokeWidth={24} strokeLinecap="round" /><rect x={-164} y={-360} width={328} height={190} rx={26} fill="#142a34" {...P} strokeWidth={11} />{[0, 1, 2].map((i) => <rect key={i} x={-130} y={-332 + i * 48} width={120 + ((Math.floor(f / 4) * 37 + i * 80) % 140)} height={26} rx={8} fill="#7eff8a" />)}<Ojitos y={-60} sep={80} r={52} tipo={ojos} piel="#e8303a" /><Boquita y={40} tipo={boca} w={50} /><path d="M0,120 C44,184 80,220 80,270 A80,80 0 0 1 -80,270 C-80,220 -44,184 0,120 Z" fill="#ffd23f" {...P} strokeWidth={11} />
    <g transform="translate(520,40) rotate(20)"><rect x={-44} y={-90} width={88} height={130} rx={20} fill="#ffd23f" {...P} strokeWidth={11} /><path d="M0,-86 L0,-210 L70,-250" stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" /><path d="M0,-86 L0,-210 L70,-250" stroke="#c0cade" strokeWidth={20} fill="none" strokeLinecap="round" /></g>{vapor && [0, 1, 2].map((i) => { const p = ((f / 40 + i / 3) % 1); return <path key={i} d="M0,0 q26,-34 0,-68 q-26,-34 0,-68" transform={`translate(${590 + i * 40},${-230 - p * 160})`} stroke="#d8c8ff" strokeWidth={19} fill="none" strokeLinecap="round" opacity={(1 - p) * 0.8} />; })}</g>;
};

/** Portón cerrado con cadenas y candado con cara */
export const Puertota: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, ojos = 'enojo', boca = 'plana' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-380} y={-520} width={760} height={1040} rx={40} fill="#5a6a8a" {...P} strokeWidth={18} />{[-1, 1].map((g) => <g key={g}><rect x={g > 0 ? 10 : -340} y={-480} width={330} height={960} rx={18} fill="#8a9cc0" {...P} strokeWidth={12} />{[-380, -60, 260].map((b) => <rect key={b} x={g > 0 ? 50 : -300} y={b} width={250} height={210} rx={16} fill="#7488ac" {...P} strokeWidth={8} />)}</g>)}
    {['M-380,-300 L380,260', 'M380,-300 L-380,260'].map((d) => <g key={d}><path d={d} stroke={INK} strokeWidth={58} /><path d={d} stroke="#d0d8e8" strokeWidth={34} strokeDasharray="44 14" /></g>)}<path d="M-74,-90 L-74,-170 Q-74,-250 0,-250 Q74,-250 74,-170 L74,-90" stroke={INK} strokeWidth={62} fill="none" /><path d="M-74,-90 L-74,-170 Q-74,-250 0,-250 Q74,-250 74,-170 L74,-90" stroke="#d0d8e8" strokeWidth={38} fill="none" /><rect x={-150} y={-110} width={300} height={260} rx={46} fill="#ffcc3a" {...P} strokeWidth={14} /><path d="M-116,-70 L-116,80" stroke="#fff" strokeOpacity={0.7} strokeWidth={18} strokeLinecap="round" /><Ojitos y={-6} sep={56} r={38} tipo={ojos} piel="#ffcc3a" /><Boquita y={78} tipo={boca} w={38} /></g>
);
