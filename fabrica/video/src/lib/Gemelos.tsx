/**
 * Gemelos (23-dic-2026): los «gemelos» (metáfora de los testículos, nada explícito) con volumen y accesorios,
 * ParColgado (colgados de dos cuerdas de largo distinto), ElevadorDoble y Plomeria (venas testiculares: la izquierda sube
 * hasta la vena renal y la derecha llega directo a la vena cava). En las vistas de frente, el izquierdo de la persona queda a la derecha de la pantalla.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd, Gota } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Rinon } from './Mujeres';
import { GloboRojo } from './Anatomia';
import { Tubo } from './Piezas';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export type AccG = 'gorro' | 'lentes' | 'curita' | 'pijama' | 'banda' | 'moño' | 'casco' | 'ninguno';

export const Gemelo: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; acc?: AccG; ca?: string; r?: number; bolita?: number; seed?: number; tiembla?: number; sudor?: boolean }> =
  ({ x, y, s = 1, c = '#f6a6b6', ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], acc = 'ninguno', ca = '#3f7fe0', r = 0, bolita = 0, seed = 0, tiembla = 0, sudor = false }) => {
    const f = useCurrentFrame();
    const id = 'gm' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
    return (
      <g transform={`translate(${x + tiembla * Math.sin(f * 2.3 + seed) * 5},${y + Math.sin(f / 9 + seed) * 4}) rotate(${r}) scale(${s})`}>
        <defs><radialGradient id={id} cx="36%" cy="28%" r="80%"><stop offset="0" stopColor={mix(c, '#fff', 0.5)} /><stop offset="0.55" stopColor={c} /><stop offset="1" stopColor={mix(c, '#7a1a3a', 0.45)} /></radialGradient></defs>
        <ellipse rx={80} ry={88} fill={`url(#${id})`} {...P} strokeWidth={7} />
        <ellipse cx={-30} cy={-50} rx={25} ry={12} fill="#fff" opacity={0.75} transform="rotate(-24,-30,-50)" />
        {[-1, 1].map((k) => <circle key={k} cx={k * 48} cy={24} r={13} fill="#f0607a" opacity={0.55} />)}
        {bolita > 0 && <g transform={`translate(62,-34) scale(${bolita})`}><circle r={26} fill="#d84a6a" {...P} strokeWidth={5} /><circle cx={-8} cy={-9} r={7} fill="#fff" opacity={0.8} /></g>}
        <Ojitos y={-4} sep={27} r={19} tipo={ojos} mira={mira} piel={c} /><Boquita y={38} tipo={boca} w={18} />
        {acc === 'gorro' && <g><path d="M-74,-40 Q-74,-124 0,-128 Q74,-124 74,-40 Z" fill={ca} {...P} />{[-40, -14, 12, 38].map((k) => <path key={k} d={`M${k},-116 L${k + 3},-52`} stroke="#000" strokeOpacity={0.18} strokeWidth={8} />)}<rect x={-82} y={-58} width={164} height={32} rx={15} fill="#fff" {...P} strokeWidth={5} /><circle cy={-134} r={22} fill="#fff" {...P} strokeWidth={5} /></g>}
        {acc === 'lentes' && <g><path d="M-56,-24 h46 v18 a23,20 0 0 1 -46,0 Z M10,-24 h46 v18 a23,20 0 0 1 -46,0 Z" fill={INK} /><path d="M-12,-18 L12,-18" stroke={INK} strokeWidth={7} /><path d="M-48,-16 l14,0 M18,-16 l14,0" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>}
        {acc === 'curita' && <g transform="translate(30,-58) rotate(24)"><rect x={-44} y={-15} width={88} height={30} rx={15} fill="#ffe0b8" {...P} strokeWidth={4} /><rect x={-15} y={-15} width={30} height={30} fill="#fff4e0" stroke={INK} strokeWidth={3} /></g>}
        {acc === 'pijama' && <g><path d="M-76,-46 Q-30,-140 60,-110 Q130,-90 124,-10 Q104,-60 60,-54 Z" fill={ca} {...P} /><circle cx={122} cy={0} r={18} fill="#fff" {...P} strokeWidth={4} /><rect x={-84} y={-62} width={156} height={28} rx={14} fill="#fff" {...P} strokeWidth={4} /></g>}
        {acc === 'banda' && <g><path d="M-78,-46 Q0,-74 78,-46 L76,-24 Q0,-52 -76,-24 Z" fill={ca} {...P} strokeWidth={5} /><path d={`M-76,-36 q-40,${-14 + Math.sin(f / 2) * 12} -66,6 M-76,-30 q-36,${10 + Math.sin(f / 2) * 10} -60,24`} stroke={ca} strokeWidth={13} fill="none" strokeLinecap="round" /></g>}
        {acc === 'moño' && <g transform="translate(0,78)"><path d="M0,0 L-42,-24 L-42,24 Z M0,0 L42,-24 L42,24 Z" fill={INK} stroke="#fff" strokeWidth={3} /><circle r={10} fill="#ffd23f" {...P} strokeWidth={3} /></g>}
        {acc === 'casco' && <g><path d="M-80,-44 Q-80,-124 0,-124 Q80,-124 80,-44 Z" fill="#ffd23f" {...P} /><rect x={-92} y={-52} width={184} height={18} rx={9} fill="#e0a800" {...P} strokeWidth={4} /></g>}
        {sudor && <Gota x={70} y={-60 + ((f * 1.6 + seed * 9) % 40)} s={1} />}
      </g>
    );
  };

/** Los dos colgados de una barra. li = largo de la cuerda del lado izquierdo de la persona (derecha en pantalla), ld = el otro */
export const ParColgado: React.FC<{ y0?: number; li: number; ld: number; s?: number; dx?: number; pi?: Partial<React.ComponentProps<typeof Gemelo>>; pd?: Partial<React.ComponentProps<typeof Gemelo>>; barra?: boolean; balanceo?: number }> = ({ y0 = 620, li, ld, s = 1.5, dx = 175, pi = {}, pd = {}, barra = true, balanceo = 1 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 13) * 3 * balanceo;
  return (
    <g>
      {barra && <g><rect x={540 - dx - 190} y={y0 - 26} width={2 * dx + 380} height={46} rx={20} fill="#c87a3a" {...P} strokeWidth={8} /><path d={`M${540 - dx - 150},${y0 - 12} L${540 + dx + 120},${y0 - 12}`} stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" /></g>}
      {([[-1, ld, pd], [1, li, pi]] as const).map(([sg, l, p]) => (
        <g key={sg} transform={`rotate(${w * sg},${540 + sg * dx},${y0})`}>
          <path d={`M${540 + sg * dx},${y0} L${540 + sg * dx},${y0 + l - 70 * s}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M${540 + sg * dx},${y0} L${540 + sg * dx},${y0 + l - 70 * s}`} stroke="#f4d8a0" strokeWidth={15} strokeLinecap="round" strokeDasharray="22 6" />
          <Gemelo x={540 + sg * dx} y={y0 + l} s={s} seed={sg + 1} {...p} />
        </g>))}
    </g>
  );
};

/** Dos cubos de elevador con cabinas a alturas distintas y número de piso */
export const ElevadorDoble: React.FC<{ y1: number; y2: number; n1: string; n2: string; ojos?: Ojos }> = ({ y1, y2, n1, n2, ojos = 'feliz' }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2700} fill="#4a5a8a" />{Array.from({ length: 26 }).map((_, r) => Array.from({ length: 13 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 150 + (r % 2) * 75} y={-300 + r * 100} width={142} height={92} rx={6} fill="#55679a" />))}
    {[[285, y1, n1, '#ff8a3a'], [795, y2, n2, '#3fb8a8']].map(([x, y, n, c], i) => <g key={i}>
      <rect x={(x as number) - 215} y={-300} width={430} height={2700} fill="#1e2240" {...P} strokeWidth={9} />{[-190, 190].map((k) => <rect key={k} x={(x as number) + k - 9} y={-300} width={18} height={2700} fill="#8a9ac8" stroke={INK} strokeWidth={4} />)}{[0, 1, 2, 3].map((k) => <path key={k} d={`M${(x as number) - 215},${560 + k * 330} L${(x as number) + 215},${560 + k * 330}`} stroke="#6a7ab0" strokeWidth={12} strokeDasharray="26 18" />)}
      <path d={`M${(x as number) - 60},-300 L${(x as number) - 60},${(y as number) - 170} M${(x as number) + 60},-300 L${(x as number) + 60},${(y as number) - 170}`} stroke={INK} strokeWidth={14} /><path d={`M${(x as number) - 60},-300 L${(x as number) - 60},${(y as number) - 170} M${(x as number) + 60},-300 L${(x as number) + 60},${(y as number) - 170}`} stroke="#c8ccd8" strokeWidth={6} />
      <g transform={`translate(${x},${y})`}><rect x={-172} y={-180} width={344} height={360} rx={26} fill={c as string} {...P} strokeWidth={9} /><rect x={-146} y={-116} width={292} height={262} rx={14} fill="#fff4d8" {...P} strokeWidth={6} /><Gemelo x={0} y={36} s={1.1} ojos={ojos} seed={i * 2} mira={[i ? -1 : 1, 0]} /><rect x={-52} y={-226} width={104} height={92} rx={18} fill="#1a1426" {...P} /><text y={-156} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={72} fill="#ffd23f">{n}</text></g></g>)}
  </g>
);

const punto = (pts: [number, number][], t: number): [number, number] => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), T = L.reduce((a, b) => a + b, 0);
  let d = t * T; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const u = d / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= L[i]; }
  return pts[pts.length - 1];
};
const IZQ: [number, number][] = [[770, 1330], [790, 1200], [772, 1050], [740, 900], [700, 805], [600, 790], [470, 800], [460, 700], [460, 480]];
const DER: [number, number][] = [[310, 1270], [300, 1160], [350, 1040], [440, 950], [460, 800], [460, 480]];
const linea = (p: [number, number][]) => 'M' + p.map((q) => q.join(',')).join(' L');
/** Plomería: resalta 'izq' ilumina la vena izquierda; t = avance de los glóbulos */
export const Plomeria: React.FC<{ resalta?: number; flujo?: boolean; ojosR?: Ojos }> = ({ resalta = 0, flujo = true, ojosR = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><filter id="gm-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter></defs>
      <path d="M170,470 Q120,900 200,1180 Q240,1420 330,1500 L750,1500 Q840,1420 880,1180 Q960,900 910,470 Z" fill="#e0f4ff" fillOpacity={0.2} stroke="#e0f4ff" strokeOpacity={0.75} strokeWidth={8} />
      <Tubo d="M600,430 L600,1060 Q600,1130 690,1200 M600,1060 Q600,1130 520,1200" w={44} c="#e0404a" />
      <Tubo d="M460,430 L460,1090 Q460,1150 400,1210" w={78} c="#4a74e0" />
      <Tubo d="M250,790 L460,800" w={44} c="#4a74e0" />{resalta > 0 && <path d={linea(IZQ.slice(0, 7))} fill="none" stroke="#fff27a" strokeWidth={100} strokeLinecap="round" strokeLinejoin="round" opacity={resalta * (0.6 + 0.2 * Math.sin(f / 3))} filter="url(#gm-bl)" />}
      <Tubo d="M830,770 L700,790 L460,800" w={46} c={resalta > 0.5 ? '#7a9aff' : '#4a74e0'} />
      <Tubo d={linea(DER.slice(0, 4))} w={34} c="#4a74e0" /><Tubo d={linea(IZQ.slice(0, 5))} w={34} c={resalta > 0.5 ? '#7a9aff' : '#4a74e0'} />
      <Rinon x={225} y={800} s={1} ojos={ojosR} /><g transform="translate(860,770) scale(-1,1)"><Rinon x={0} y={0} s={1} ojos={ojosR} /></g>
      {flujo && [0, 1, 2, 3].map((k) => { const p = ((f + k * 30) % 120) / 120; const [x, y] = punto(IZQ, p); return <GloboRojo key={k} x={x} y={y} s={0.55} r={f * 3} cara />; })}
      {flujo && [0, 1].map((k) => { const p = ((f + k * 40) % 80) / 80; const [x, y] = punto(DER, p); return <GloboRojo key={k} x={x} y={y} s={0.55} r={f * 3} cara />; })}
      <Gemelo x={310} y={1330} s={0.95} ojos="feliz" /><Gemelo x={770} y={1410} s={0.95} ojos="feliz" seed={2} />
    </g>
  );
};
