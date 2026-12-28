/**
 * Ovulo (27-dic-2026, «regla-estres»): OvuloP (óvulo con corona de células; `maleta`, `sombrero`, `brazo`, `corre`, `pausa`), OvarioR (ovario en corte con folículos;
 * `suelta` 0-1 abre el folículo maduro), OvarioP (ovario personaje de pie; `flores`), HipofisisR (hipotálamo, tallo y glándula con cara; `brilla`), Pulsos (trazo de pulsos que avanza),
 * BotonPausa, Silueta (cuerpo con ruta cabeza → ovario, `t` 0-1), PruebaE (prueba casera sin resultado), LineaDias (camino de días con ovulación y regla), ParadaBus y MaletaO.
 * Poner <DefsOv /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export const DefsOv: React.FC = () => (
  <defs>
    <radialGradient id="ov-ov" cx="34%" cy="26%" r="88%"><stop offset="0" stopColor="#fff6d8" /><stop offset="0.55" stopColor="#ffcf7a" /><stop offset="1" stopColor="#e8903a" /></radialGradient>
    <radialGradient id="ov-co" cx="34%" cy="26%" r="88%"><stop offset="0" stopColor="#ffe0ec" /><stop offset="1" stopColor="#f08ab0" /></radialGradient>
    <radialGradient id="ov-ova" cx="32%" cy="22%" r="95%"><stop offset="0" stopColor="#ffd0d8" /><stop offset="0.55" stopColor="#f58aa4" /><stop offset="1" stopColor="#b83a66" /></radialGradient>
    <radialGradient id="ov-fo" cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#d8f4ff" /><stop offset="1" stopColor="#6ab4e0" /></radialGradient>
    <radialGradient id="ov-hi" cx="32%" cy="22%" r="95%"><stop offset="0" stopColor="#ffd8a0" /><stop offset="0.55" stopColor="#ff9a4a" /><stop offset="1" stopColor="#b8481a" /></radialGradient>
    <radialGradient id="ov-ce" cx="40%" cy="10%" r="100%"><stop offset="0" stopColor="#ffc0dc" /><stop offset="1" stopColor="#d85a90" /></radialGradient>
    <filter id="ov-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);
const Linea: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 16} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const MaletaO: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#3fa8c8' }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-34,-74 L-34,-112 L34,-112 L34,-74" fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" /><rect x={-104} y={-76} width={208} height={156} rx={22} fill={c} {...P} strokeWidth={12} /><path d="M-54,-70 L-54,74 M54,-70 L54,74" stroke="#ffd23f" strokeWidth={20} /><path d="M-86,-50 L-86,20" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} /><circle cx={0} cy={2} r={24} fill="#ff6a8a" {...P} strokeWidth={7} /></g>;

/** Óvulo personaje; radio ≈ 175 con corona */
export const OvuloP: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; maleta?: boolean; sombrero?: boolean; brazo?: 'saluda' | 'arriba' | 'no'; patas?: boolean; corre?: boolean; corona?: boolean }> =
  ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], maleta = false, sombrero = false, brazo = 'no', patas = false, corre = false, corona = true }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 3), p = corre ? Math.sin(f / 1.8) * 60 : 0, dy = corre ? -Math.abs(Math.sin(f / 1.8)) * 22 : 0;
    return <g transform={`translate(${x},${y + dy}) rotate(${r}) scale(${s})`}>
      {patas && <><Linea d={`M-50,120 L${-56 + p},220 L${-84 + p},224`} w={22} c="#e8903a" /><Linea d={`M50,120 L${56 - p},220 L${84 - p},224`} w={22} c="#e8903a" /></>}
      {maleta && <><Linea d={`M130,30 Q210,60 214,${100 + w * 6}`} w={22} c="#ffcf7a" /><MaletaO x={214} y={212 + w * 6} s={0.8} /></>}
      {brazo !== 'no' && <Linea d={brazo === 'saluda' ? `M-130,20 Q-210,0 ${-216 + w * 26},-90` : `M-120,-20 Q-200,-60 -170,-170`} w={22} c="#ffcf7a" />}
      {brazo === 'arriba' && !maleta && <Linea d="M120,-20 Q200,-60 170,-170" w={22} c="#ffcf7a" />}
      {corona && Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * 6.283, q = 146 + Math.sin(f / 8 + i * 2) * 4; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={31} fill="url(#ov-co)" {...P} strokeWidth={9} />; })}
      <circle r={138} fill="url(#ov-ov)" {...P} strokeWidth={12} /><circle r={120} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={7} /><path d="M-92,-44 Q-74,-92 -28,-104" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
      <ellipse cx={-82} cy={38} rx={24} ry={15} fill="#ff7a7a" opacity={0.55} /><ellipse cx={82} cy={38} rx={24} ry={15} fill="#ff7a7a" opacity={0.55} />
      <Ojitos y={-10} sep={48} r={36} tipo={ojos} mira={mira} piel="#ffe0a0" /><Boquita y={54} tipo={boca} w={34} />
      {sombrero && <g transform="translate(0,-128) rotate(-6)"><ellipse rx={150} ry={30} fill="#f4d890" {...P} strokeWidth={11} /><path d="M-86,-8 Q-84,-104 0,-106 Q84,-104 86,-8 Q0,16 -86,-8 Z" fill="#f4d890" {...P} strokeWidth={11} /><path d="M-86,-20 Q0,6 86,-20" stroke="#e8453a" strokeWidth={22} fill="none" /></g>}
    </g>;
  };

/** Ovario en corte (centro x,y; ancho ≈ 820). El folículo maduro queda arriba a la derecha en (200,-90). */
export const OvarioR: React.FC<{ x: number; y: number; s?: number; suelta?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; dentro?: boolean; late?: number }> = ({ x, y, s = 1, suelta = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], dentro = true, late = 0 }) => {
  const f = useCurrentFrame(), b = 1 + 0.02 * Math.sin(f / 6) + late * 0.04 * Math.sin(f / 1.8);
  const fol: number[][] = [[-300, -60, 30], [-250, -140, 40], [-150, -190, 52], [-10, -170, 66], [-310, 60, 24], [-240, 150, 34]];
  return <g transform={`translate(${x},${y}) scale(${s * b},${s / b})`}>
    <ellipse cy={300} rx={360} ry={44} fill="#000" opacity={0.28} filter="url(#ov-bl)" />
    <path d="M-560,130 Q-470,60 -380,60 L-370,140 Q-470,150 -540,220 Z" fill="#e87a98" {...P} strokeWidth={13} />
    <path d="M-410,20 Q-420,-230 -80,-272 Q300,-300 396,-90 Q450,120 270,220 Q60,310 -190,260 Q-400,210 -410,20 Z" fill="url(#ov-ova)" {...P} strokeWidth={17} />
    <path d="M-340,-60 Q-300,-200 -90,-226" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.5} />
    {[[-90, 210, 70, 170], [60, 220, 160, 150], [-200, 200, -260, 110]].map(([a, c, d, e], i) => <path key={i} d={`M${a},${c} Q${(a + d) / 2 + 30},${(c + e) / 2} ${d},${e}`} stroke={i % 2 ? '#4a6ad0' : '#d81a3a'} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75} />)}
    {fol.map(([a, c, q], i) => <g key={i}><circle cx={a} cy={c} r={q} fill="url(#ov-co)" {...P} strokeWidth={9} /><circle cx={a} cy={c} r={q * 0.6} fill="url(#ov-fo)" stroke={INK} strokeWidth={5} /><circle cx={a} cy={c + q * 0.16} r={q * 0.25} fill="#ffcf7a" stroke={INK} strokeWidth={5} /></g>)}
    <circle cx={200} cy={-90} r={166} fill="url(#ov-co)" {...P} strokeWidth={13} /><circle cx={200} cy={-90} r={136} fill="url(#ov-fo)" {...P} strokeWidth={9} />
    {suelta > 0 && <g opacity={Math.min(1, suelta * 3)}><path d="M236,-262 L262,-214 L292,-236 L300,-186 L344,-190 L372,-120 Q340,-244 236,-262 Z" fill="#ffe0ec" {...P} strokeWidth={9} />{[[300, -300, 24], [380, -250, 18], [420, -170, 26], [350, -330, 14], [450, -260, 13]].map(([a, c, q], i) => <circle key={i} cx={200 + (a - 200) * (0.6 + 0.5 * suelta)} cy={-90 + (c + 90) * (0.6 + 0.5 * suelta)} r={q} fill="#9ad8f4" {...P} strokeWidth={7} />)}</g>}
    {dentro && <OvuloP x={200} y={-90} s={0.62} ojos={ojos === 'susto' ? 'susto' : 'normal'} boca="plana" mira={mira} />}
    <Ojitos x={-110} y={54} sep={62} r={46} tipo={ojos} mira={mira} piel="#ffb0c0" /><Boquita x={-110} y={138} tipo={boca} w={46} />
  </g>;
};
/** Ovario personaje: almendra rosa con brazos y patas; alto ≈ 420 */
export const OvarioP: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; flores?: boolean; mono?: boolean }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], flores = false, mono = false }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5) * 8;
  return <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={330} rx={190} ry={26} fill="#000" opacity={0.3} />
    <Linea d="M-70,170 L-74,310 L-112,314" w={28} c="#e87a98" /><Linea d="M70,170 L74,310 L112,314" w={28} c="#e87a98" /><Linea d={`M-180,20 Q-270,60 ${-226 + w},150`} w={28} c="#f58aa4" />
    <path d="M-215,10 Q-215,-190 0,-196 Q215,-190 215,10 Q205,206 0,210 Q-205,206 -215,10 Z" fill="url(#ov-ova)" {...P} strokeWidth={14} /><path d="M-160,-50 Q-140,-134 -56,-152" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.65} />
    {[[-140, 110, 26], [150, -80, 32], [140, 100, 22], [70, -140, 22]].map(([a, c, q], i) => <g key={i}><circle cx={a} cy={c} r={q} fill="url(#ov-co)" {...P} strokeWidth={7} /><circle cx={a} cy={c} r={q * 0.45} fill="#ffcf7a" stroke={INK} strokeWidth={4} /></g>)}
    <Ojitos y={-20} sep={60} r={46} tipo={ojos} mira={mira} piel="#ffb0c0" /><Boquita y={62} tipo={boca} w={42} />
    {mono && <g transform="translate(0,158)"><path d="M0,0 L-66,-38 L-66,38 Z M0,0 L66,-38 L66,38 Z" fill="#2a2438" {...P} strokeWidth={10} /><circle r={17} fill="#5a4a78" {...P} strokeWidth={8} /></g>}
    {flores && <g transform={`translate(236,${10 + w}) rotate(10)`}><path d="M-56,-20 L56,-20 L14,150 L-14,150 Z" fill="#fff0c8" {...P} strokeWidth={10} />{[[-54, -50, '#ff5a7a'], [54, -50, '#ffd23f'], [0, -92, '#ff8ad0'], [-6, -30, '#fff']].map(([a, c, q], i) => <g key={i} transform={`translate(${a},${c})`}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.257) * 24} cy={Math.sin(k * 1.257) * 24} r={19} fill={q as string} {...P} strokeWidth={6} />)}<circle r={13} fill="#ff9a3c" stroke={INK} strokeWidth={5} /></g>)}<path d={`M-216,${20 - w} Q-120,130 0,90`} stroke="none" fill="none" /></g>}
    {flores && <Linea d={`M180,30 Q236,120 238,${110 + w}`} w={28} c="#f58aa4" />}
  </g>;
};

/** Hipotálamo (arriba) → tallo → hipófisis con cara. Glándula centrada en (x, y+420). brilla 0-1 */
export const HipofisisR: React.FC<{ x: number; y: number; s?: number; brilla?: number; ojos?: Ojos; boca?: BocaP; ojosH?: Ojos }> = ({ x, y, s = 1, brilla = 0, ojos = 'normal', boca = 'sonrisa', ojosH = 'feliz' }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-900,-700 L900,-700 L900,-60 Q640,60 380,-10 Q260,120 90,130 L70,250 L-70,250 L-90,130 Q-260,120 -380,-10 Q-640,60 -900,-60 Z" fill="url(#ov-ce)" {...P} strokeWidth={17} />
  {[[-600, -220], [-420, -380], [420, -380], [600, -220], [-700, -420], [700, -420]].map(([a, b], i) => <path key={i} d={`M${a - 90},${b} q45,-80 90,0 q45,80 90,0`} stroke="#b03a70" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.6} />)}
  <circle cy={-60} r={190} fill="#ffd23f" opacity={0.3 + 0.4 * brilla} filter="url(#ov-bl)" /><ellipse cy={-60} rx={196} ry={132} fill="#ffd84a" {...P} strokeWidth={14} /><path d="M-140,-90 Q-110,-150 -40,-164" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
  <Ojitos y={-76} sep={56} r={38} tipo={ojosH} piel="#ffe88a" /><Boquita y={0} tipo="grande" w={38} />
  <circle cy={420} r={280} fill="#ff9a4a" opacity={0.5 * brilla} filter="url(#ov-bl)" />
  <path d="M-60,240 Q-260,250 -270,410 Q-260,600 -20,600 L20,600 Q260,600 270,410 Q260,250 60,240 Z" fill="url(#ov-hi)" {...P} strokeWidth={15} /><path d="M110,262 Q70,420 116,584" stroke="#8a3010" strokeWidth={11} fill="none" opacity={0.7} /><path d="M-210,370 Q-190,300 -120,284" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.75} />
  <Ojitos x={-56} y={400} sep={58} r={42} tipo={ojos} piel="#ffc080" mira={[0, -0.7]} /><Boquita x={-56} y={488} tipo={boca} w={42} /></g>;

/** Trazo de pulsos: n pulsos en el ancho w, dibujado hasta t 0-1 */
export const Pulsos: React.FC<{ x: number; y: number; w: number; h: number; n: number; t: number; c?: string; titulo?: string }> = ({ x, y, w, h, n, t, c = '#7af0c0', titulo }) => {
  const N = 160, m = Math.max(1, Math.floor(N * t)); const alto = (u: number) => { const q = (u * n) % 1; return q > 0.4 && q < 0.4 + 0.045 * n ? Math.sin(((q - 0.4) / (0.045 * n)) * Math.PI) : 0; };
  const pts = Array.from({ length: m + 1 }).map((_, i) => `${i ? 'L' : 'M'}${x + (i / N) * w},${y - alto(i / N) * h}`).join(' ');
  return <g><rect x={x - 46} y={y - h - 90} width={w + 92} height={h + 160} rx={36} fill="#141030" {...P} strokeWidth={15} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x + (i * w) / 5},${y - h - 60} L${x + (i * w) / 5},${y + 40}`} stroke="#fff" strokeOpacity={0.1} strokeWidth={5} />)}<path d={pts} stroke={c} strokeWidth={34} strokeOpacity={0.25} fill="none" strokeLinejoin="round" /><path d={pts} stroke={c} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={x + (m / N) * w} cy={y - alto(m / N) * h} r={20} fill="#fff" />
    {titulo && <text x={x - 10} y={y - h - 112} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={58} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">{titulo}</text>}</g>;
};

export const BotonPausa: React.FC<{ x: number; y: number; s?: number; hunde?: number }> = ({ x, y, s = 1, hunde = 0 }) => <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={90} rx={270} ry={92} fill="#3a3a4c" {...P} strokeWidth={14} /><path d="M-270,90 L-270,140 A270,92 0 0 0 270,140 L270,90 A270,92 0 0 1 -270,90 Z" fill="#26263a" {...P} strokeWidth={14} />
  <g transform={`translate(0,${hunde * 46})`}><path d="M-206,20 L-206,76 A206,68 0 0 0 206,76 L206,20 Z" fill="#a81a2a" {...P} strokeWidth={13} /><ellipse cy={20} rx={206} ry={74} fill="#ff4a4a" {...P} strokeWidth={13} /><rect x={-62} y={-20} width={40} height={78} rx={9} fill="#fff" /><rect x={22} y={-20} width={40} height={78} rx={9} fill="#fff" /></g></g>;

/** Silueta del cuerpo con ruta cabeza → sangre → ovario. t 0-1 */
export const Silueta: React.FC<{ x: number; y: number; s?: number; t: number; c?: string }> = ({ x, y, s = 1, t, c = '#ffd23f' }) => {
  const f = useCurrentFrame(), ruta = 'M0,-560 C10,-470 -6,-430 0,-340 C10,-200 -30,-40 -10,120 C0,200 60,210 104,262';
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,-740 Q-126,-740 -126,-590 Q-122,-480 -58,-440 L-62,-376 Q-280,-350 -300,-230 L-340,220 Q-300,250 -262,220 L-214,-120 Q-190,60 -232,220 Q-280,420 -250,640 L250,640 Q280,420 232,220 Q190,60 214,-120 L262,220 Q300,250 340,220 L300,-230 Q280,-350 62,-376 L58,-440 Q122,-480 126,-590 Q126,-740 0,-740 Z" fill="#5a4ab0" fillOpacity={0.85} {...P} strokeWidth={16} /><path d="M-96,-620 Q-84,-706 -10,-712" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.5} />
    <ellipse cy={-610} rx={88} ry={70} fill="#ff9ab8" {...P} strokeWidth={10} /><path d="M-60,-620 q22,-34 44,0 q22,34 44,0 q16,-26 30,-4" stroke="#c2557f" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cy={-560} r={24} fill="#ffb03a" {...P} strokeWidth={9} />
    <path d="M-46,300 Q-60,200 -104,226 M46,300 Q60,200 104,226" stroke="#ff9ab8" strokeWidth={24} fill="none" /><path d="M-66,270 Q0,240 66,270 Q60,400 0,440 Q-60,400 -66,270 Z" fill="#f58aa4" {...P} strokeWidth={10} />{[-1, 1].map((g) => <ellipse key={g} cx={g * 118} cy={262} rx={50} ry={38} fill={g > 0 && t > 0.92 ? '#fff27a' : '#ffc0d0'} {...P} strokeWidth={10} />)}
    <path d={ruta} pathLength={1} stroke={c} strokeOpacity={0.35} strokeWidth={34} fill="none" strokeDasharray={`${t} 2`} strokeLinecap="round" /><path d={ruta} pathLength={1} stroke={c} strokeWidth={15} fill="none" strokeDasharray={`${t} 2`} strokeLinecap="round" />
    {t > 0.92 && <circle cx={118} cy={262} r={80 + Math.sin(f / 2) * 12} fill="none" stroke="#fff27a" strokeWidth={13} />}</g>;
};
/** Prueba casera (sin resultado: reloj de espera en la ventanita) */
export const PruebaE: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-108} y={-400} width={216} height={680} rx={100} fill="#fff" {...P} strokeWidth={15} /><path d="M-84,-280 L-84,180" stroke="#c8dcf4" strokeWidth={18} strokeLinecap="round" /><path d="M-66,270 L-54,430 Q0,460 54,430 L66,270 Z" fill="#ff8ad0" {...P} strokeWidth={14} /><rect x={-62} y={-270} width={124} height={220} rx={52} fill="#dff0fa" {...P} strokeWidth={12} />{[0, 1, 2].map((i) => <circle key={i} cx={0} cy={-216 + i * 56} r={16} fill="#6a8ab0" opacity={0.3 + 0.7 * Math.abs(Math.sin(f / 5 - i))} />)}<Ojitos y={30} sep={40} r={32} tipo="normal" piel="#fff" /><Boquita y={96} tipo="o" w={26} /></g>; };

/** Camino de 28+ días en zigzag no: barra recta. ov = posición 0-1 de la ovulación, re = posición de la regla, t = cuántos días encendidos entre las dos (0-1) */
export const LineaDias: React.FC<{ y: number; ov: number; re: number; t?: number; x0?: number; w?: number }> = ({ y, ov, re, t = 1, x0 = 90, w = 900 }) => <g><rect x={x0 - 30} y={y - 44} width={w + 60} height={88} rx={44} fill="#2a1a4a" {...P} strokeWidth={14} />{Array.from({ length: 15 }).map((_, i) => { const u = ov + ((re - ov) * i) / 14, on = i / 14 <= t; return <circle key={i} cx={x0 + u * w} cy={y} r={on ? 22 : 15} fill={on ? '#ffd23f' : '#6a5a9a'} {...P} strokeWidth={6} />; })}</g>;
export const ParadaBus: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={90} y={640} width={34} height={900} fill="#8a94a8" {...P} strokeWidth={12} /><rect x={956} y={640} width={34} height={900} fill="#8a94a8" {...P} strokeWidth={12} /><rect x={124} y={700} width={832} height={620} fill="#bfe8f4" opacity={0.35} /><path d="M170,1240 L420,740 M250,1260 L520,740" stroke="#fff" strokeWidth={24} opacity={0.3} strokeLinecap="round" /><path d="M20,660 Q540,520 1060,660 L1060,716 L20,716 Z" fill="#e8453a" {...P} strokeWidth={14} /><rect x={170} y={1370} width={740} height={54} rx={20} fill="#c88a4a" {...P} strokeWidth={13} />{[250, 800].map((a) => <rect key={a} x={a} y={1424} width={40} height={130} fill="#5a4a5a" {...P} strokeWidth={11} />)}{children}</g>;
