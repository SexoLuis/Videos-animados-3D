/**
 * Láminas científicas en estilo cartoon (pedido del usuario el 14-dic-2026: «más ilustrativo pero científico»).
 * Gráficas con ejes y etiquetas cortas, curvas hormonales del ciclo, eje cerebro-ovario, hipnograma con fases,
 * ondas cerebrales (EEG), curva del cortisol en 24 h, riñón con glándula suprarrenal, cerebro en corte lateral,
 * sinapsis que se refuerza, nariz con moléculas de olor. Coordenadas del mundo 1080×1920; contorno INK; sin «FIG.».
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';
import { Ojitos, Boquita } from './Cuerpo';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const FONT = 'Poppins, sans-serif';

/** Texto corto con contorno (etiquetas de ejes) */
export const Etiq: React.FC<{ x: number; y: number; t: string; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; r?: number }> = ({ x, y, t, s = 1, c = INK, a = 'middle', o = 1, r = 0 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={800} fontSize={34 * s} fill={c} opacity={o} transform={r ? `rotate(${r},${x},${y})` : undefined}>{t}</text>
);

/** Marco de gráfica: ejes con flechas y rejilla suave. (x,y) = origen abajo a la izquierda */
export const Ejes: React.FC<{ x: number; y: number; w: number; h: number; xl?: string; yl?: string; grid?: number }> = ({ x, y, w, h, xl, yl, grid = 4 }) => (
  <g>
    {Array.from({ length: grid }).map((_, i) => <line key={i} x1={x} x2={x + w} y1={y - ((i + 1) * h) / grid} y2={y - ((i + 1) * h) / grid} stroke="#d8d0c4" strokeWidth={3} strokeDasharray="10 10" />)}
    <path d={`M${x},${y - h - 20} L${x},${y} L${x + w + 20},${y}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${x - 14},${y - h - 2} L${x},${y - h - 26} L${x + 14},${y - h - 2}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${x + w + 2},${y - 14} L${x + w + 26},${y} L${x + w + 2},${y + 14}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    {xl && <Etiq x={x + w / 2} y={y + 64} t={xl} s={0.9} />}
    {yl && <Etiq x={x - 30} y={y - h / 2} t={yl} s={0.9} r={-90} />}
  </g>
);

/** Curvas hormonales del ciclo de 28 días: estrógeno (rosa), LH (amarilla, pico día 14), progesterona (morada). t 0..1 dibuja; dia marca la línea vertical */
export const CurvasCiclo: React.FC<{ x: number; y: number; w: number; h: number; t?: number; dia?: number; etiquetas?: boolean }> = ({ x, y, w, h, t = 1, dia = -1, etiquetas = true }) => {
  const N = 112;
  const est = (d: number) => 0.18 + 0.62 * Math.exp(-((d - 13) ** 2) / 10) + 0.3 * Math.exp(-((d - 21) ** 2) / 18);
  const lh = (d: number) => 0.08 + 0.9 * Math.exp(-((d - 14) ** 2) / 1.2);
  const pro = (d: number) => 0.06 + 0.75 * Math.exp(-((d - 21) ** 2) / 14);
  const path = (fn: (d: number) => number) => {
    const n = Math.max(2, Math.round(N * t));
    return 'M' + Array.from({ length: n }).map((_, i) => { const d = (i / (N - 1)) * 28; return `${(x + (d / 28) * w).toFixed(1)},${(y - fn(d) * h).toFixed(1)}`; }).join(' L');
  };
  return (
    <g>
      <rect x={x} y={y - h} width={(5 / 28) * w} height={h} fill="#ff4a5a" opacity={0.16} />
      <Ejes x={x} y={y} w={w} h={h} xl="Días del ciclo" yl="Nivel" />
      {[path(est), path(lh), path(pro)].map((d, i) => <path key={i} d={d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />)}
      <path d={path(est)} fill="none" stroke="#ff7ab0" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d={path(lh)} fill="none" stroke="#ffd23f" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d={path(pro)} fill="none" stroke="#9a7ae8" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      {[0, 14, 28].map((d) => <Etiq key={d} x={x + (d / 28) * w} y={y + 30} t={`${d}`} s={0.75} />)}
      {dia >= 0 && <line x1={x + (dia / 28) * w} x2={x + (dia / 28) * w} y1={y} y2={y - h} stroke={INK} strokeWidth={5} strokeDasharray="12 8" />}
      {etiquetas && t > 0.95 && <g>
        <Etiq x={x + (11 / 28) * w} y={y - 0.86 * h} t="Estrógeno" s={0.72} c="#d0407a" a="end" />
        <Etiq x={x + (15 / 28) * w} y={y - 1.02 * h} t="LH" s={0.72} c="#c89a00" a="start" />
        <Etiq x={x + (23 / 28) * w} y={y - 0.86 * h} t="Progesterona" s={0.72} c="#6a4ac8" a="middle" />
      </g>}
    </g>
  );
};

/** Silueta de cabeza de perfil con cerebro e hipotálamo/hipófisis resaltados (mira a la derecha) */
export const CabezaPerfil: React.FC<{ x: number; y: number; s?: number; brillo?: number; piel?: string; c?: string }> = ({ x, y, s = 1, brillo = 0, piel = '#f4c8a8', c = '#ff9ab8' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-150,170 Q-210,40 -170,-90 Q-120,-230 30,-230 Q170,-220 200,-90 Q210,-30 240,20 Q250,40 225,48 L215,80 Q225,110 200,120 Q210,150 170,160 Q140,170 120,170 L110,250 L-110,250 Z" fill={piel} {...P} />
      <path d="M-140,-60 Q-130,-190 30,-200 Q160,-195 175,-80 Q180,0 120,30 Q40,60 -40,40 Q-140,20 -140,-60 Z" fill={c} {...P} strokeWidth={5} />
      {[[-80, -110, 40], [0, -150, 50], [90, -120, 40], [-40, -40, 50], [60, -50, 40]].map(([cx, cy, r], i) => <path key={i} d={`M${cx - r},${cy} q${r / 2},-${r / 2} ${r},0 q${r / 2},${r / 2} ${r},0`} fill="none" stroke="#d0607a" strokeWidth={6} strokeLinecap="round" />)}
      <path d="M-30,30 Q-10,90 -40,140" fill="none" stroke="#d0607a" strokeWidth={22} strokeLinecap="round" />
      <circle cx={30} cy={40} r={26} fill="#ffd23f" {...P} strokeWidth={5} />
      <ellipse cx={30} cy={84} rx={16} ry={14} fill="#ff7a3c" {...P} strokeWidth={4} />
      {brillo > 0 && <circle cx={30} cy={55} r={50 + Math.sin(f / 4) * 8} fill="#ffd23f" opacity={0.35 * brillo} />}
      <circle cx={170} cy={-40} r={10} fill={INK} />
    </g>
  );
};

/** Ovario caricatura con folículos */
export const Ovario: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={80} ry={56} fill="#ffb0c0" {...P} />
    {[[-40, -14, 14], [10, 20, 18], [42, -18, 12], [-10, -26, 9]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff0f4" stroke="#d0607a" strokeWidth={4} />)}
    <Ojitos y={4} sep={22} r={11} tipo={ojos} piel="#ffb0c0" />
    <Boquita y={30} tipo="sonrisa" w={10} />
  </g>
);

/** Flecha animada con puntos que viajan (de a a b) */
export const FlujoFlecha: React.FC<{ a: [number, number]; b: [number, number]; c?: string; o?: number; curva?: number }> = ({ a, b, c = '#ffd23f', o = 1, curva = 0 }) => {
  const f = useCurrentFrame();
  const mx = (a[0] + b[0]) / 2 + curva, my = (a[1] + b[1]) / 2;
  const d = `M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`;
  const ang = Math.atan2(b[1] - my, b[0] - mx);
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" />
      {[0, 1, 2].map((k) => {
        const p = ((f / 30 + k / 3) % 1);
        const px = (1 - p) ** 2 * a[0] + 2 * (1 - p) * p * mx + p ** 2 * b[0], py = (1 - p) ** 2 * a[1] + 2 * (1 - p) * p * my + p ** 2 * b[1];
        return <circle key={k} cx={px} cy={py} r={12} fill="#fff" stroke={INK} strokeWidth={3} />;
      })}
      <path d={`M${b[0]},${b[1]} l${Math.cos(ang + 2.6) * 40},${Math.sin(ang + 2.6) * 40} M${b[0]},${b[1]} l${Math.cos(ang - 2.6) * 40},${Math.sin(ang - 2.6) * 40}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    </g>
  );
};

/** Hipnograma: fases Despierto/REM/N1/N2/N3 durante la noche (x de 23 h a 7 h). t 0..1 dibuja, marca 0..1 hora resaltada */
export const Hipnograma: React.FC<{ x: number; y: number; w: number; h: number; t?: number; marca?: number; resaltaN3?: number }> = ({ x, y, w, h, t = 1, marca = -1, resaltaN3 = 0 }) => {
  // niveles: 0 despierto, 1 REM, 2 N1, 3 N2, 4 N3 (abajo)
  const seq: [number, number][] = [[0, 0], [0.02, 2], [0.04, 3], [0.07, 4], [0.15, 3], [0.17, 1], [0.19, 3], [0.22, 4], [0.29, 3], [0.33, 1], [0.36, 3], [0.39, 4], [0.42, 3],
    [0.47, 1], [0.5, 2], [0.505, 0], [0.515, 2], [0.53, 3], [0.6, 1], [0.66, 2], [0.68, 3], [0.74, 1], [0.8, 2], [0.81, 0], [0.82, 3], [0.88, 1], [0.96, 2], [1, 0]];
  const ly = (n: number) => y - h + (n / 4) * h;
  let d = '';
  seq.forEach(([u, n], i) => {
    if (u > t) return;
    const px = x + u * w;
    d += i === 0 ? `M${px},${ly(n)}` : ` L${px},${ly(seq[i - 1][1])} L${px},${ly(n)}`;
  });
  d += ` L${x + Math.min(t, 1) * w},${ly(seq.filter(([u]) => u <= t).slice(-1)[0][1])}`;
  const nombres = ['Despierto', 'REM', 'N1', 'N2', 'N3'];
  return (
    <g>
      {resaltaN3 > 0 && <rect x={x} y={ly(3.5)} width={w * 0.45} height={h * 0.18} rx={12} fill="#2a3a8a" opacity={0.22 * resaltaN3} />}
      {nombres.map((nm, i) => <g key={i}><line x1={x} x2={x + w} y1={ly(i)} y2={ly(i)} stroke="#d8d0c4" strokeWidth={3} strokeDasharray="10 10" /><Etiq x={x - 16} y={ly(i) + 14} t={nm} s={1.0} a="end" c={i === 4 ? '#2a3a8a' : i === 0 ? '#d03040' : INK} /></g>)}
      <path d={`M${x},${y - h - 20} L${x},${y + 20} L${x + w + 20},${y + 20}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {['23 h', '3 h', '7 h'].map((hh, i) => <Etiq key={hh} x={x + (i / 2) * w} y={y + 80} t={hh} s={1.0} />)}
      <path d={d} fill="none" stroke={INK} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#3f8ae0" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      {marca >= 0 && <g><line x1={x + marca * w} x2={x + marca * w} y1={y + 20} y2={y - h - 30} stroke="#ff3a4a" strokeWidth={6} strokeDasharray="14 10" /><circle cx={x + marca * w} cy={ly(0)} r={18} fill="#ff3a4a" {...P} strokeWidth={4} /></g>}
    </g>
  );
};

/** Ondas cerebrales: lentas (delta, grandes) o rápidas (pequeñas). Se desplazan con el tiempo */
export const OndasEEG: React.FC<{ x: number; y: number; w: number; amp: number; freq: number; c?: string; o?: number }> = ({ x, y, w, amp, freq, c = '#3f8ae0', o = 1 }) => {
  const f = useCurrentFrame();
  const n = 160;
  const d = 'M' + Array.from({ length: n }).map((_, i) => {
    const u = i / (n - 1), px = x + u * w;
    const yy = y + Math.sin(u * freq * Math.PI * 2 - f / 4) * amp + (freq > 6 ? (rnd(i + Math.floor(f / 2)) - 0.5) * amp * 0.6 : 0);
    return `${px.toFixed(1)},${yy.toFixed(1)}`;
  }).join(' L');
  return (
    <g opacity={o}>
      <rect x={x - 20} y={y - amp - 40} width={w + 40} height={amp * 2 + 80} rx={20} fill="#0e1a30" {...P} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={x + (i * w) / 8} x2={x + (i * w) / 8} y1={y - amp - 30} y2={y + amp + 30} stroke="#2a4060" strokeWidth={2} />)}
      <path d={d} fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};

/** Curva del cortisol en 24 h (mínimo de madrugada, pico al despertar). t 0..1 dibuja; marca en hora 0..24 */
export const CurvaCortisol: React.FC<{ x: number; y: number; w: number; h: number; t?: number; marca?: number }> = ({ x, y, w, h, t = 1, marca = -1 }) => {
  // eje x: de 18 h a 18 h del día siguiente
  const fn = (hr: number) => { const hh = (hr + 18) % 24; return 0.1 + 0.85 * Math.exp(-((hh - 7.5) ** 2) / 3.2) + 0.25 * Math.exp(-((hh - 13) ** 2) / 20) - (hh > 0 && hh < 3 ? 0.05 : 0); };
  const n = Math.max(2, Math.round(120 * t));
  const d = 'M' + Array.from({ length: n }).map((_, i) => { const hr = (i / 119) * 24; return `${(x + (hr / 24) * w).toFixed(1)},${(y - Math.min(1, fn(hr)) * h).toFixed(1)}`; }).join(' L');
  return (
    <g>
      <rect x={x + (5 / 24) * w} y={y - h} width={(7 / 24) * w} height={h} fill="#1b2a55" opacity={0.12} />
      <Ejes x={x} y={y} w={w} h={h} xl="Hora del día" yl="Cortisol" />
      {['18 h', '0 h', '6 h', '12 h'].map((hh, i) => <Etiq key={hh} x={x + ((i * 6) / 24) * w} y={y + 30} t={hh} s={0.7} />)}
      <path d={d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#ff7a3c" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      {marca >= 0 && <g><line x1={x + (((marca + 6) % 24) / 24) * w} x2={x + (((marca + 6) % 24) / 24) * w} y1={y} y2={y - h} stroke="#ff3a4a" strokeWidth={6} strokeDasharray="14 10" /></g>}
    </g>
  );
};

/** Riñón con glándula suprarrenal (gorrito) que suelta gotitas de cortisol */
export const Suprarrenal: React.FC<{ x: number; y: number; s?: number; suelta?: number; ojos?: 'feliz' | 'normal' | 'susto' | 'sueño' }> = ({ x, y, s = 1, suelta = 0, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-70,-120 Q-160,-110 -150,20 Q-140,150 -40,150 Q20,150 10,90 Q0,40 30,10 Q60,-30 30,-80 Q0,-130 -70,-120 Z" fill="#c8504a" {...P} />
      <path d="M-20,30 Q20,20 50,40" fill="none" stroke="#8a2a2a" strokeWidth={10} strokeLinecap="round" />
      <path d="M-130,-110 Q-110,-200 -40,-190 Q20,-180 20,-120 Q-50,-100 -130,-110 Z" fill="#ffb03a" {...P} />
      <Ojitos x={-70} y={-150} sep={20} r={11} tipo={ojos} piel="#ffb03a" />
      <Ojitos x={-80} y={10} sep={26} r={14} tipo="sueño" piel="#c8504a" />
      {suelta > 0 && [0, 1, 2, 3, 4].map((k) => {
        const p = ((f / 26 + k / 5) % 1);
        return <g key={k} transform={`translate(${-40 + p * 220 + k * 6},${-170 - p * 160 + Math.sin(p * 8 + k) * 20})`} opacity={(1 - p) * suelta}>
          <path d="M0,-24 C14,-8 20,2 18,12 A18,18 0 0 1 -18,12 C-20,2 -14,-8 0,-24 Z" fill="#ff7a3c" stroke={INK} strokeWidth={4} />
        </g>;
      })}
    </g>
  );
};

/** Sinapsis entre dos neuronas: fuerza 0..1 engrosa la conexión y la ilumina */
export const Sinapsis: React.FC<{ x: number; y: number; s?: number; fuerza?: number }> = ({ x, y, s = 1, fuerza = 0 }) => {
  const f = useCurrentFrame();
  const neur = (cx: number, cy: number, c: string) => (
    <g transform={`translate(${cx},${cy})`}>
      {[0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * Math.PI * 2 + 0.6; return <path key={k} d={`M0,0 L${Math.cos(a) * 120},${Math.sin(a) * 120}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />; })}
      {[0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * Math.PI * 2 + 0.6; return <path key={'i' + k} d={`M0,0 L${Math.cos(a) * 120},${Math.sin(a) * 120}`} stroke={c} strokeWidth={10} strokeLinecap="round" />; })}
      <circle r={66} fill={c} {...P} />
      <Ojitos y={-4} sep={22} r={13} tipo="normal" piel={c} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-200,0 Q0,-60 200,0" fill="none" stroke={INK} strokeWidth={20 + fuerza * 40} strokeLinecap="round" />
      <path d="M-200,0 Q0,-60 200,0" fill="none" stroke="#ffd23f" strokeWidth={10 + fuerza * 36} strokeLinecap="round" opacity={0.5 + fuerza * 0.5} />
      {[0, 1, 2].map((k) => { const p = ((f / (24 - fuerza * 12) + k / 3) % 1); return <circle key={k} cx={-200 + p * 400} cy={-Math.sin(p * Math.PI) * 30} r={10 + fuerza * 8} fill="#fff" stroke={INK} strokeWidth={3} />; })}
      {neur(-250, 0, '#6ec8ff')}
      {neur(250, 0, '#ff9ab0')}
    </g>
  );
};

/** Nariz de perfil con moléculas de olor que entran */
export const NarizOlor: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-60,-200 Q-40,-40 -110,60 Q-120,90 -80,100 L-20,100 Q0,80 -20,60" fill="#f4c8a8" {...P} />
      {[0, 1, 2, 3, 4].map((k) => {
        const p = ((f / 40 + k / 5) % 1);
        return <g key={k} transform={`translate(${-420 + p * 330},${60 + Math.sin(p * 6 + k) * 40})`} opacity={o * (1 - p * 0.3)}>
          <circle r={16} fill="#7ed957" stroke={INK} strokeWidth={4} /><circle cx={22} cy={-10} r={10} fill="#ffd23f" stroke={INK} strokeWidth={3} /><line x1={10} y1={-4} x2={16} y2={-8} stroke={INK} strokeWidth={4} />
        </g>;
      })}
    </g>
  );
};
