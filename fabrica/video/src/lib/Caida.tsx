/**
 * Caída (23-dic-2026): CieloCaida (abismo con muebles que caen), CerebroCables (cables cruzados), Ciudad (se apaga por zonas), Foco,
 * CabezaSag (corte de la cabeza con corteza, cerebelo, tronco y médula), CuerpoMedula (silueta con señal que baja), Neuri (neurona), FibraMusculo,
 * TrazoEMG, GatoN (gato negro), Cigarro, Taza y CamaVista.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, lin, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Tubo } from './Piezas';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export const DefsK: React.FC = () => (
  <defs>
    <radialGradient id="cd-ce" cx="38%" cy="26%" r="85%"><stop offset="0" stopColor="#ffd0e0" /><stop offset="0.5" stopColor="#f58ab0" /><stop offset="1" stopColor="#b04a7a" /></radialGradient>
    <linearGradient id="cd-tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#f09a2a" /></linearGradient>
    <radialGradient id="cd-pi" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#ffe4d0" /><stop offset="1" stopColor="#e0a688" /></radialGradient>
    <linearGradient id="cd-mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a90" /><stop offset="0.5" stopColor="#e04a50" /><stop offset="1" stopColor="#9a2038" /></linearGradient>
    <radialGradient id="cd-fo" cx="40%" cy="30%" r="75%"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ffd23f" /></radialGradient>
    <radialGradient id="cd-ne" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#dff4ff" /><stop offset="0.5" stopColor="#6ec0f8" /><stop offset="1" stopColor="#2a6ab8" /></radialGradient>
    <filter id="cd-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

/** Chispa en zigzag */
export const Chispa: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#ffe45a' }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${r + (f % 4) * 9}) scale(${s})`}><circle r={86} fill="#fff6a0" opacity={0.5} filter="url(#cd-bl)" /><path d="M0,-92 L20,-30 L78,-46 L36,2 L80,44 L20,32 L0,92 L-20,32 L-80,44 L-36,2 L-78,-46 L-20,-30 Z" fill={c} {...P} strokeWidth={8} /><circle r={18} fill="#fff" /></g>;
};

/** Abismo nocturno: líneas de velocidad hacia arriba, nubes, y muebles de recámara que caen */
export const CieloCaida: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const sube = (v: number, k: number) => 2100 - ((f * v + k * 430) % 2400);
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#1e2a68" /><ellipse cx={540} cy={1900} rx={900} ry={700} fill="#5a3aa8" opacity={0.6} />
      {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={540} cy={2000} rx={760 - k * 140} ry={420 - k * 76} fill={mix('#3a2a8a', '#08041a', k / 4)} />)}
      {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={sube(52 + rnd(i) * 30, i * 1.7)} width={8} height={150 + rnd(i) * 160} rx={4} fill="#c8d8ff" opacity={0.45} />)}
      {[[120, 26, 1], [940, 30, 2.6], [560, 22, 4]].map(([x, v, k], i) => <g key={i} transform={`translate(${x},${sube(v, k)})`} opacity={0.85}><circle cx={-60} r={54} fill="#8a9ae0" /><circle r={74} cy={-20} fill="#9aaaf0" /><circle cx={70} r={56} fill="#8a9ae0" /></g>)}
      <g transform={`translate(170,${740 + Math.sin(f / 6) * 30}) rotate(${f * 3})`}><rect x={-60} y={-60} width={120} height={120} rx={20} fill="#fff" {...P} strokeWidth={8} /><circle r={42} fill="#ffd23f" {...P} /><path d="M0,-26 L0,0 L18,12" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(910,${860 + Math.sin(f / 5 + 2) * 30}) rotate(${-f * 2.4})`}><path d="M-60,20 L-30,-70 L30,-70 L60,20 Z" fill="#ff8a5a" {...P} strokeWidth={8} /><rect x={-9} y={20} width={18} height={80} fill="#8a5a3a" {...P} /><rect x={-40} y={94} width={80} height={20} rx={8} fill="#8a5a3a" {...P} /></g>
      <g transform={`translate(900,${1380 + Math.sin(f / 7) * 24}) rotate(${20 + f * 2})`}><path d="M-90,10 Q-90,-40 0,-36 Q100,-40 96,14 Q70,36 -70,34 Z" fill="#6ec8ff" {...P} strokeWidth={8} /><circle cx={-40} cy={-30} r={26} fill="#fff" {...P} /></g>
      <g transform={`translate(190,${1400 + Math.sin(f / 6 + 1) * 24}) rotate(${-14 - f * 1.6})`}><rect x={-110} y={-70} width={220} height={140} rx={50} fill="#fff" {...P} strokeWidth={8} /><path d="M-70,-30 Q-20,-46 30,-34" fill="none" stroke="#b8c8e8" strokeWidth={10} strokeLinecap="round" /></g>
      {children}
    </g>
  );
};

/** Cerebro grande con cables de colores que se enredan; chispa 0-1 */
export const CerebroCables: React.FC<{ x: number; y: number; s?: number; chispa?: number; cruza?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, chispa = 1, cruza = 1, ojos = 'susto', boca = 'o' }) => {
  const f = useCurrentFrame();
  const C = ['#ff4a4a', '#4ad07a', '#4a9aff', '#ffd23f'];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {C.map((c, i) => { const a = -210 + i * 140, b = a + ((-210 + (3 - i) * 140) - a) * cruza, w = Math.sin(f / 3 + i) * 8 * chispa; return <Tubo key={i} d={`M${a},120 C${a + w},300 ${b - w + (i % 2 ? 160 : -160) * cruza},330 ${b},520`} w={26} c={c} borde={12} />; })}
      {C.map((c, i) => { const b = -210 + (3 - i) * 140 * cruza + (1 - cruza) * i * 140; return <g key={i} transform={`translate(${b},540)`}><rect x={-38} y={-20} width={76} height={72} rx={14} fill={c} {...P} strokeWidth={7} /><path d="M-16,52 L-16,84 M16,52 L16,84" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d="M-16,54 L-16,80 M16,54 L16,80" stroke="#e8ecf4" strokeWidth={7} strokeLinecap="round" /></g>; })}
      <path d="M-290,40 Q-350,-90 -240,-160 Q-200,-280 -60,-260 Q0,-310 70,-262 Q210,-280 246,-160 Q350,-90 290,40 Q280,170 130,170 L-130,170 Q-280,170 -290,40 Z" fill="url(#cd-ce)" {...P} strokeWidth={12} />
      <path d="M0,-268 Q-20,-190 0,-130 M-236,-150 q90,-30 110,40 M-150,-230 q60,40 20,90 M-280,10 q80,-50 130,10 M236,-150 q-90,-30 -110,40 M150,-230 q-60,40 -20,90 M280,10 q-80,-50 -130,10 M-130,160 q-10,-60 50,-60 M130,160 q10,-60 -50,-60" fill="none" stroke="#a83a6a" strokeWidth={13} strokeLinecap="round" />
      <path d="M-216,-150 Q-176,-240 -80,-236" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.7} />
      <Ojitos y={-40} sep={78} r={52} tipo={ojos} piel="#f58ab0" /><Boquita y={66} tipo={boca} w={46} />
      {chispa > 0 && [[-130, 340], [120, 310], [0, 420]].map(([a, b], i) => (Math.floor(f / 3) + i) % 3 ? <Chispa key={i} x={a} y={b} s={0.62 * chispa} r={i * 30} /> : null)}
    </g>
  );
};

/** Ciudad de noche: las luces se apagan de izquierda a derecha por zonas (t 0-1) */
export const Ciudad: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame();
  const ed: [number, number, number, string][] = [[-20, 220, 760, '#4a4a8a'], [150, 180, 980, '#5a4a98'], [310, 210, 640, '#3f5a98'], [490, 200, 1020, '#6a4a90'], [670, 190, 720, '#46508e'], [840, 270, 900, '#55488e']];
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#16204e" /><circle cx={860} cy={560} r={92} fill="#fff4c0" {...P} strokeWidth={8} /><circle cx={890} cy={534} r={18} fill="#e8d890" />
      {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={430 + rnd(i + 6) * 460} r={3 + rnd(i + 2) * 5} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 9 + i)} />)}
      {ed.map(([x, w, h, c], i) => {
        const on = t < (i + 0.6) / 6, y = 1560 - h * 0.85;
        const n = Math.floor((1500 - y) / 84), q = Math.floor(w / 62);
        return <g key={i}><rect x={x} y={y} width={w} height={2300 - y} fill={on ? c : '#1c1e40'} {...P} strokeWidth={9} /><rect x={x + 14} y={y - 34} width={w - 28} height={34} fill={on ? c : '#1c1e40'} {...P} strokeWidth={7} />
          {Array.from({ length: n * q }).map((_, k) => <rect key={k} x={x + 18 + (k % q) * ((w - 26) / q)} y={y + 34 + Math.floor(k / q) * 84} width={36} height={50} rx={5} fill={on ? (rnd(k + i * 9) > 0.2 ? '#ffd86a' : '#8a7ac0') : '#2c2e58'} stroke={INK} strokeWidth={4} />)}
          {!on && <g transform={`translate(${x + w / 2},${y + 330})`}><Ojitos y={0} sep={34} r={24} tipo="sueño" piel="#1c1e40" /><Boquita y={40} tipo="plana" w={20} /></g>}</g>;
      })}
      <rect x={-300} y={1560} width={1700} height={900} fill="#22264a" {...P} strokeWidth={9} />{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-60 + k * 210 } y={1650} width={110} height={18} rx={6} fill="#c8c8e8" opacity={0.7} />)}
    </g>
  );
};

export const Foco: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {on && <circle r={300} fill="#fff0a0" opacity={0.4} filter="url(#cd-bl)" />}
    <path d="M0,-560 L0,-250" stroke={INK} strokeWidth={14} /><rect x={-58} y={-260} width={116} height={100} rx={14} fill="#8a94a8" {...P} strokeWidth={8} />{[0, 1, 2].map((k) => <path key={k} d={`M-58,${-240 + k * 28} L58,${-226 + k * 28}`} stroke={INK} strokeWidth={6} />)}
    <path d="M-54,-162 Q-60,-110 -112,-60 A160,160 0 1 0 112,-60 Q60,-110 54,-162 Z" fill={on ? 'url(#cd-fo)' : '#6a7088'} {...P} strokeWidth={10} />
    <path d="M-30,-150 L-44,-30 L-14,-60 L0,-30 L14,-60 L44,-30 L30,-150" fill="none" stroke={on ? '#ff9a2a' : '#3a3e50'} strokeWidth={9} strokeLinejoin="round" /><path d="M-116,20 Q-112,-30 -80,-54" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.8} />
    <Ojitos y={36} sep={50} r={33} tipo={on ? 'feliz' : 'sueño'} piel={on ? '#ffe27a' : '#6a7088'} /><Boquita y={96} tipo={on ? 'grande' : 'plana'} w={32} />
  </g>
);

/** Corte de la cabeza de perfil (mira a la derecha). tronco 0-1 enciende el tronco del cerebro; pulso 0-1 baja por la médula */
export const CabezaSag: React.FC<{ x: number; y: number; s?: number; tronco?: number; pulso?: number; ojosT?: Ojos }> = ({ x, y, s = 1, tronco = 0, pulso = -1, ojosT = 'normal' }) => {
  const f = useCurrentFrame();
  const tr = 'M6,6 Q70,-6 74,50 Q96,70 78,104 Q58,130 62,190 L66,480 L10,480 L6,190 Q-6,120 -8,80 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120,480 Q-110,330 -190,230 Q-310,90 -250,-90 Q-180,-280 40,-280 Q250,-270 280,-80 Q284,-40 320,30 Q330,56 292,64 L296,104 Q300,120 282,130 Q292,150 272,164 Q280,220 220,222 Q160,222 150,260 L160,480 Z" fill="url(#cd-pi)" {...P} strokeWidth={9} />
      <path d="M-216,-60 Q-180,-244 30,-248 Q220,-240 236,-70 Q236,20 130,40 L60,70 Q-60,150 -150,90 Q-226,40 -216,-60 Z" fill="#f4ecd8" stroke={INK} strokeWidth={6} />
      <path d="M-196,-56 Q-164,-222 30,-226 Q204,-220 216,-70 Q214,4 120,16 Q20,10 -40,40 Q-150,60 -190,0 Z" fill="url(#cd-ce)" {...P} strokeWidth={7} />
      <path d="M-150,-120 q50,-30 80,10 q30,40 70,0 M-60,-200 q30,50 80,30 M60,-210 q0,60 60,60 M-180,-30 q60,-30 90,10 M30,-90 q50,-50 100,-6 M150,-140 q-20,50 40,70 M-60,-40 q50,-40 90,0 M70,-20 q50,-30 110,-10" fill="none" stroke="#a83a6a" strokeWidth={8} strokeLinecap="round" />
      <path d="M-84,18 Q10,-46 104,4" fill="none" stroke="#fff0f4" strokeWidth={17} strokeLinecap="round" />
      <g><path d="M-14,54 Q-60,30 -110,50 Q-160,80 -130,120 Q-90,160 -30,134 Q0,120 -14,54 Z" fill="#e87a9a" {...P} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-20,${72 + k * 15} Q-70,${62 + k * 20} -122,${84 + k * 11}`} fill="none" stroke="#a03a62" strokeWidth={5} />)}</g>
      {tronco > 0 && <ellipse cx={40} cy={90} rx={120} ry={150} fill="#fff27a" opacity={tronco * (0.55 + 0.2 * Math.sin(f / 4))} filter="url(#cd-bl)" />}
      <path d={tr} fill={tronco > 0.3 ? 'url(#cd-tr)' : '#f0a0b0'} {...P} strokeWidth={8} /><path d="M20,24 Q14,90 20,180 L24,470" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {tronco > 0.3 && <g><Ojitos x={36} y={62} sep={15} r={11} tipo={ojosT} piel="#f8b84a" /><Boquita x={36} y={88} tipo={ojosT === 'susto' ? 'o' : 'sonrisa'} w={10} /></g>}
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-62} y={210 + k * 68} width={56} height={50} rx={12} fill="#f4ecd8" stroke={INK} strokeWidth={5} />)}
      {pulso >= 0 && <circle cx={38} cy={130 + pulso * 340} r={26} fill="#fff" stroke="#ff8a1a" strokeWidth={9} />}
      <path d="M210,-10 q30,-16 50,4" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M262,166 q-30,6 -46,-4" fill="none" stroke="#a8504a" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Silueta de cuerpo entero con cerebro, médula y nervios. p 0-1: hasta dónde llegó la señal */
export const CuerpoMedula: React.FC<{ x: number; y: number; s?: number; p: number; zas?: number }> = ({ x, y, s = 1, p, zas = 0 }) => {
  const f = useCurrentFrame();
  const ner = [[-80, 'M0,-110 Q-110,-130 -190,40 L-220,190'], [80, 'M0,-110 Q110,-130 190,40 L220,190'], [-1, 'M0,210 Q-70,250 -80,420 L-84,620'], [1, 'M0,210 Q70,250 80,420 L84,620']] as [number, string][];
  const y1 = -230 + Math.min(1, p / 0.7) * 440;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-60,-210 Q-70,-180 -150,-170 Q-220,-150 -236,-30 L-262,190 Q-266,236 -230,236 Q-200,234 -194,196 L-160,20 L-140,220 L-150,640 Q-150,690 -96,690 Q-46,690 -44,640 L0,290 L44,640 Q46,690 96,690 Q150,690 150,640 L140,220 L160,20 L194,196 Q200,234 230,236 Q266,236 262,190 L236,-30 Q220,-150 150,-170 Q70,-180 60,-210 Z" fill="#6a8ae8" fillOpacity={0.55} stroke="#dfe8ff" strokeWidth={9} strokeLinejoin="round" />
      <ellipse cy={-310} rx={112} ry={128} fill="#6a8ae8" fillOpacity={0.55} stroke="#dfe8ff" strokeWidth={9} />
      <path d="M-78,-320 Q-80,-404 0,-408 Q80,-404 78,-320 Q70,-268 0,-270 Q-70,-268 -78,-320 Z" fill="url(#cd-ce)" {...P} /><path d="M0,-404 L0,-272 M-54,-370 q24,-14 34,10 M54,-370 q-24,-14 -34,10 M-58,-310 q24,-14 36,8 M58,-310 q-24,-14 -36,8" stroke="#a83a6a" strokeWidth={6} fill="none" strokeLinecap="round" />
      {ner.map(([, d], i) => <path key={i} d={d} fill="none" stroke={zas > 0 ? '#fff27a' : '#ffcf5a'} strokeWidth={zas > 0 ? 17 : 10} strokeLinecap="round" />)}
      <path d="M0,-270 L0,220" stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d="M0,-270 L0,220" stroke="#ffcf5a" strokeWidth={24} strokeLinecap="round" />{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-26} y={-196 + i * 38} width={52} height={24} rx={9} fill="#f4ecd8" stroke={INK} strokeWidth={4} />)}
      {p > 0 && p < 1 && <g><circle cy={y1} r={62} fill="#fff27a" opacity={0.7} filter="url(#cd-bl)" /><Chispa x={0} y={y1} s={0.62} /></g>}
      {zas > 0 && ner.map(([, d], i) => <path key={i} d={d} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="26 40" strokeDashoffset={-f * 16} strokeLinecap="round" />)}
    </g>
  );
};

/** Neurona con dendritas y axón hacia abajo */
export const Neuri: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; on?: number }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', on = 0 }) => {
  const f = useCurrentFrame();
  const ds = ['M-50,-50 Q-130,-100 -150,-190 M-120,-120 L-210,-120', 'M0,-70 Q10,-150 -30,-220 M4,-140 L60,-210', 'M50,-50 Q140,-90 170,-180 M120,-104 L220,-100', 'M70,10 Q150,20 200,80', 'M-70,10 Q-150,20 -200,80', 'M0,70 Q-20,240 10,420'];
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {on > 0 && <circle r={190} fill="#fff27a" opacity={0.65 * on} filter="url(#cd-bl)" />}
      {ds.map((d, i) => <path key={i} d={d} fill="none" stroke={INK} strokeWidth={i === 5 ? 46 : 34} strokeLinecap="round" />)}{ds.map((d, i) => <path key={'c' + i} d={d} fill="none" stroke={mix('#5ab0f0', '#ffe45a', on)} strokeWidth={i === 5 ? 28 : 18} strokeLinecap="round" />)}
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-32 + (k % 2) * 6} y={120 + k * 72} width={58} height={54} rx={20} fill="#fff4d8" {...P} />)}
      <circle r={94} fill="url(#cd-ne)" {...P} strokeWidth={9} />{on > 0 && <circle r={90} fill="#ffe45a" opacity={0.55 * on} />}<path d="M-62,-26 Q-52,-60 -20,-70" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      <Ojitos y={-6} sep={34} r={25} tipo={ojos} piel="#6ec0f8" /><Boquita y={40} tipo={boca} w={26} />
      {on > 0 && <path d="M0,70 Q-20,240 10,420" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="20 44" strokeDashoffset={-f * 12} strokeLinecap="round" />}
    </g>
  );
};

/** Músculo con haces de fibras. tension 0 = flojo y dormido, 1 = contraído */
export const FibraMusculo: React.FC<{ x: number; y: number; s?: number; r?: number; tension: number }> = ({ x, y, s = 1, r = 0, tension: t }) => {
  const h = 116 + t * 76, w = 330 - t * 70, cae = (1 - t) * 60;
  const cu = `M${-w},0 Q${-w * 0.5},${-h} 0,${-h + cae * 0.5} Q${w * 0.5},${-h} ${w},0 Q${w * 0.5},${h + cae} 0,${h + cae} Q${-w * 0.5},${h + cae} ${-w},0 Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[-1, 1].map((g) => <path key={g} d={`M${g * (w - 40)},-26 L${g * 430},-18 L${g * 430},18 L${g * (w - 40)},26 Z`} fill="#fff0dc" {...P} strokeWidth={8} />)}
      <path d={cu} fill="url(#cd-mu)" {...P} strokeWidth={11} />
      {[-0.7, -0.42, -0.14, 0.14, 0.42, 0.7].map((k) => <path key={k} d={`M${-w + 40},${k * 30} Q0,${k * (h * 1.7) + cae * 0.8 * (0.5 + k / 2)} ${w - 40},${k * 30}`} fill="none" stroke={k < 0 ? '#ffc0b8' : '#8a1a30'} strokeWidth={8} opacity={0.7} strokeLinecap="round" />)}
      <path d={`M${-w * 0.62},${-h * 0.42} Q${-w * 0.36},${-h * 0.76} ${-w * 0.1},${-h * 0.7}`} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.75} />
      <Ojitos y={-6 + cae * 0.4} sep={56} r={38} tipo={t > 0.5 ? 'susto' : 'sueño'} piel="#e04a50" /><Boquita y={66 + cae * 0.5} tipo={t > 0.5 ? 'o' : 'sonrisa'} w={36} />
    </g>
  );
};

/** Trazo tipo monitor: ondas de sueño y un pico muscular en u=pico; t 0-1 dibuja */
export const TrazoEMG: React.FC<{ x: number; y: number; w: number; h: number; t: number; pico?: number; c?: string; calma?: boolean }> = ({ x, y, w, h, t, pico = 0.62, c = '#ffd23f', calma = false }) => {
  const id = 'em' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const n = 220;
  const pts = Array.from({ length: n + 1 }).map((_, i) => { const u = i / n; const v = calma ? Math.sin(u * 26) * (0.2 + u * 0.1) + Math.sin(u * 90) * 0.1 * (1 - u) : (rnd(i) - 0.5) * 0.09 + (Math.abs(u - pico) < 0.055 ? Math.sin(u * 340) * (1 - Math.abs(u - pico) / 0.055) : 0); return `${i ? 'L' : 'M'}${x + u * w},${y - v * h * 0.46}`; }).join(' ');
  return <g><defs><clipPath id={id}><rect x={x - 10} y={y - h} width={(w + 10) * t} height={h * 2} /></clipPath></defs><path d={pts} clipPath={`url(#${id})`} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" /></g>;
};

/** Gato negro sentado o corriendo */
export const GatoN: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; gorro?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', gorro = false }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 6) * 26;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d={`M90,130 Q220,130 ${200 + w},-10 Q${190 + w},-60 ${230 + w},-80`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d={`M90,130 Q220,130 ${200 + w},-10 Q${190 + w},-60 ${230 + w},-80`} fill="none" stroke="#4a4660" strokeWidth={34} strokeLinecap="round" />
      <path d="M-110,170 Q-130,10 0,-10 Q130,10 110,170 Q0,196 -110,170 Z" fill="#4a4660" {...P} strokeWidth={9} /><path d="M-52,170 Q-60,70 0,60 Q60,70 52,170 Z" fill="#8a86a8" />{[-60, 60].map((k) => <ellipse key={k} cx={k} cy={172} rx={40} ry={24} fill="#fff" {...P} strokeWidth={7} />)}
      <g transform="translate(0,-90)"><path d="M-112,-20 L-104,-136 L-34,-92 L34,-92 L104,-136 L112,-20 Q116,80 0,84 Q-116,80 -112,-20 Z" fill="#4a4660" {...P} strokeWidth={9} />{[-1, 1].map((g) => <path key={g} d={`M${g * 88},-104 L${g * 82},-54 L${g * 50},-80 Z`} fill="#ff9ab8" />)}
        <Ojitos y={-14} sep={46} r={32} tipo={ojos} iris="#2a7a3a" piel="#4a4660" /><path d="M-12,20 L12,20 L0,34 Z" fill="#ff9ab8" {...P} strokeWidth={4} /><path d={boca === 'o' ? 'M-12,52 a12,12 0 1 0 24,0 a12,12 0 1 0 -24,0' : 'M-26,40 Q-12,60 0,38 Q12,60 26,40'} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />{[-1, 1].map((g) => [0, 1].map((k) => <path key={g + '' + k} d={`M${g * 62},${26 + k * 18} L${g * 136},${16 + k * 28}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />))}
        {gorro && <g transform="translate(0,-92)"><path d="M-70,6 Q-20,-120 90,-60 Q40,-50 66,6 Z" fill="#6ec8ff" {...P} strokeWidth={7} /><circle cx={96} cy={-56} r={20} fill="#fff" {...P} /></g>}</g>
    </g>
  );
};

export const Cigarro: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{[0, 1, 2].map((k) => { const p = ((f + k * 14) % 42) / 42; return <circle key={k} cx={270 + Math.sin(p * 6 + k) * 30} cy={-60 - p * 260} r={24 + p * 46} fill="#d8dce8" opacity={0.6 * (1 - p)} />; })}<rect x={-270} y={-60} width={150} height={120} rx={20} fill="#f0a04a" {...P} strokeWidth={10} /><rect x={-130} y={-60} width={360} height={120} fill="#fff" {...P} strokeWidth={10} /><path d="M230,-60 L262,-46 L278,0 L262,46 L230,60 Z" fill="#ff5a2a" {...P} strokeWidth={10} /><Ojitos x={40} y={-10} sep={46} r={28} tipo="enojo" piel="#fff" /><Boquita x={40} y={34} tipo="grande" w={26} /></g>;
};

export const TazaCafe: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{[-70, 0, 70].map((k, i) => <path key={k} d={`M${k},-190 q-30,-50 0,-100 q30,-50 0,-100`} fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(f / 5 + i)} transform={`translate(0,${-(f % 20)})`} />)}<path d="M150,-90 Q290,-90 260,40 Q230,120 130,100" fill="none" stroke={INK} strokeWidth={58} /><path d="M150,-90 Q290,-90 260,40 Q230,120 130,100" fill="none" stroke="#ff5a4a" strokeWidth={36} /><path d="M-180,-150 L180,-150 L150,130 Q140,180 80,180 L-80,180 Q-140,180 -150,130 Z" fill="#ff5a4a" {...P} strokeWidth={12} /><ellipse cy={-150} rx={180} ry={46} fill="#fff" {...P} strokeWidth={10} /><ellipse cy={-146} rx={150} ry={32} fill="#5a2a14" /><path d="M-140,-70 L-124,90" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} /><Ojitos y={-10} sep={62} r={42} tipo="susto" piel="#ff5a4a" /><Boquita y={80} tipo="grande" w={42} /></g>;
};
