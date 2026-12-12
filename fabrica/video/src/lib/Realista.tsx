/**
 * Rasgos semi-realistas para CabezaPersona (rediseño dic-2026, perilla `realismo` de lib/Estilo.tsx).
 * Misma geometría base que la cabeza cartoon (centro 0,0; ojos en ±52; boca en y≈96) para que lentes, pelo y orejas sigan cuadrando.
 * Nivel 1: rasgos realistas con contorno normal. Nivel 2: además ojos más chicos, contorno fino y sombras más suaves.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Gota } from './base';
import type { Rasgos } from './Reparto';

type BocaR = string;
const mixHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = (sh: number) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t);
  return '#' + ((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1);
};

/** Contorno de la cara con mandíbula y barbilla (en vez de óvalo) */
export const caraPath = (rx: number, ry: number) => {
  const k = rx / 146, q = ry / 166;
  return `M0,${-166 * q} C${92 * k},${-166 * q} ${146 * k},${-112 * q} ${146 * k},${-24 * q} C${146 * k},${44 * q} ${126 * k},${104 * q} ${86 * k},${138 * q} C${56 * k},${162 * q} ${28 * k},${172 * q} 0,${172 * q} C${-28 * k},${172 * q} ${-56 * k},${162 * q} ${-86 * k},${138 * q} C${-126 * k},${104 * q} ${-146 * k},${44 * q} ${-146 * k},${-24 * q} C${-146 * k},${-112 * q} ${-92 * k},${-166 * q} 0,${-166 * q} Z`;
};

/** Relleno de piel con degradado y sombras suaves (va dentro del clip de la cara) */
export const PielRealista: React.FC<{ r: Rasgos; rx: number; ry: number; uid: string; nivel: number }> = ({ r, rx, ry, uid, nivel }) => {
  const luz = mixHex(r.piel, '#ffffff', 0.16);
  const osc = mixHex(r.pielS, '#3a1a1a', 0.18);
  return (
    <g>
      <defs>
        <radialGradient id={uid + 'g'} cx="40%" cy="38%" r="70%">
          <stop offset="0" stopColor={luz} /><stop offset="0.55" stopColor={r.piel} /><stop offset="1" stopColor={r.pielS} />
        </radialGradient>
        <filter id={uid + 'b'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={nivel > 1 ? 14 : 10} /></filter>
        <filter id={uid + 'b2'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={5} /></filter>
      </defs>
      <rect x={-rx - 20} y={-ry - 20} width={rx * 2 + 40} height={ry * 2 + 60} fill={`url(#${uid}g)`} />
      <g filter={`url(#${uid}b)`}>
        {/* lado en sombra, cuencas de los ojos, bajo la barbilla, sienes */}
        <path d={`M${rx * 0.45},${-ry} C${rx * 0.8},${-ry * 0.2} ${rx * 0.75},${ry * 0.5} ${rx * 0.25},${ry}  L${rx + 20},${ry + 20} L${rx + 20},${-ry} Z`} fill={osc} opacity={0.45} />
        {[-1, 1].map((s) => <ellipse key={s} cx={s * 52} cy={-40} rx={46} ry={22} fill={osc} opacity={0.28} />)}
        <ellipse cx={0} cy={ry + 6} rx={rx * 0.7} ry={34} fill={osc} opacity={0.5} />
        {[-1, 1].map((s) => <ellipse key={'m' + s} cx={s * (rx - 18)} cy={60} rx={26} ry={60} fill={osc} opacity={0.25} />)}
        {/* luces: frente, puente de la nariz, pómulos, barbilla */}
        <ellipse cx={-30} cy={-112} rx={64} ry={26} fill="#fff" opacity={0.22} />
        <ellipse cx={-4} cy={6} rx={9} ry={34} fill="#fff" opacity={0.25} />
        {[-1, 1].map((s) => <ellipse key={'p' + s} cx={s * 84} cy={22} rx={26} ry={14} fill="#fff" opacity={s < 0 ? 0.2 : 0.08} />)}
        <ellipse cx={-6} cy={ry * 0.88} rx={20} ry={10} fill="#fff" opacity={0.18} />
      </g>
    </g>
  );
};

/** Ojos, cejas, nariz, mejillas y boca realistas */
export const RasgosRealistas: React.FC<{
  r: Rasgos; ink: string; nivel: number; uid: string; boca: BocaR; cejas: [number, number, number, number]; mira: [number, number];
  parpado: number; bl: number; guino: boolean; dormido: boolean; rubor: number; sudor: number;
}> = ({ r, ink, nivel, uid, boca, cejas, mira, parpado, bl, guino, dormido, rubor, sudor }) => {
  const f = useCurrentFrame();
  const [ai, ad, hi, hd] = cejas;
  const ew = nivel > 1 ? 31 : 35; // medio ancho del ojo
  const eh = nivel > 1 ? 17 : 21; // alto del ojo
  const ir = nivel > 1 ? 13 : 16; // radio del iris
  const lw = nivel > 1 ? 4.5 : 6; // grosor del párpado
  const ey = -24;
  const labio = r.labios ?? mixHex(r.pielS, '#b04a4a', 0.35);
  const labioS = mixHex(labio, '#3a0a14', 0.3);
  const iris = r.iris ?? '#5a3418';

  const ojo = (x: number, cerrado: boolean) => {
    const sg = x < 0 ? -1 : 1;
    const ab = Math.max(0.05, bl * (1 - parpado * 0.8)); // apertura
    const top = ey - eh * ab, bot = ey + eh * 0.55;
    const inX = x - sg * ew, outX = x + sg * ew;
    if (cerrado || bl < 0.15) {
      return (
        <g key={x}>
          <path d={`M${inX},${ey} Q${x},${ey + 10} ${outX},${ey - 4}`} fill="none" stroke={ink} strokeWidth={lw} strokeLinecap="round" />
          {r.pestañas && <path d={`M${outX},${ey - 4} l${sg * 10},6`} stroke={ink} strokeWidth={lw - 1} strokeLinecap="round" />}
        </g>
      );
    }
    const forma = `M${inX},${ey + 2} Q${x - sg * ew * 0.3},${top - 6} ${outX},${ey - 6} Q${x + sg * ew * 0.2},${bot + 4} ${inX},${ey + 2} Z`;
    const px = x + mira[0] * ew * 0.35, py = ey + 1 + mira[1] * eh * 0.3;
    return (
      <g key={x}>
        <defs>
          <clipPath id={`${uid}o${sg}`}><path d={forma} /></clipPath>
          <radialGradient id={`${uid}i${sg}`}><stop offset="0" stopColor={mixHex(iris, '#ffe8a0', 0.35)} /><stop offset="0.6" stopColor={iris} /><stop offset="1" stopColor={mixHex(iris, '#000', 0.55)} /></radialGradient>
        </defs>
        <path d={forma} fill="#f6f1ec" />
        <g clipPath={`url(#${uid}o${sg})`}>
          <circle cx={px} cy={py} r={ir} fill={`url(#${uid}i${sg})`} />
          {Array.from({ length: 10 }).map((_, k) => { const a = (k / 10) * Math.PI * 2; return <line key={k} x1={px + Math.cos(a) * ir * 0.45} y1={py + Math.sin(a) * ir * 0.45} x2={px + Math.cos(a) * ir * 0.9} y2={py + Math.sin(a) * ir * 0.9} stroke="#fff" strokeOpacity={0.18} strokeWidth={1.5} />; })}
          <circle cx={px} cy={py} r={ir * 0.42} fill="#0e0a0c" />
          <circle cx={px - ir * 0.35} cy={py - ir * 0.4} r={ir * 0.24} fill="#fff" />
          <circle cx={px + ir * 0.4} cy={py + ir * 0.35} r={ir * 0.1} fill="#fff" opacity={0.8} />
          {/* sombra del párpado sobre el ojo */}
          <path d={`M${inX - 10},${top - 30} L${outX + 10},${top - 30} L${outX + 10},${ey - 6} Q${x},${top + 6} ${inX - 10},${ey}`} fill={r.pielS} opacity={0.35} />
        </g>
        {/* párpado superior, pliegue y párpado inferior */}
        <path d={`M${inX},${ey + 2} Q${x - sg * ew * 0.3},${top - 6} ${outX},${ey - 6}`} fill="none" stroke={ink} strokeWidth={lw} strokeLinecap="round" />
        <path d={`M${inX + sg * 4},${ey - 6} Q${x - sg * ew * 0.2},${top - 16 - (1 - ab) * 4} ${outX + sg * 2},${ey - 14}`} fill="none" stroke={mixHex(r.pielS, ink, 0.35)} strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
        <path d={`M${inX + sg * 6},${ey + 4} Q${x + sg * ew * 0.2},${bot + 4} ${outX - sg * 2},${ey - 3}`} fill="none" stroke={mixHex(r.pielS, ink, 0.3)} strokeWidth={2} strokeLinecap="round" opacity={0.7} />
        {r.pestañas && [0, 1, 2].map((k) => <path key={k} d={`M${outX - sg * k * 9},${ey - 6 - k * 3.5 * ab} l${sg * 9},${-6 - k}`} stroke={ink} strokeWidth={3} strokeLinecap="round" />)}
      </g>
    );
  };

  const ceja = (sg: number, a: number, h: number) => {
    const dy = h * 0.8;
    const d = `M${sg * 22},${-70 + dy} Q${sg * 52},${-86 + dy} ${sg * 88},${-72 + dy} Q${sg * 56},${-78 + dy} ${sg * 24},${-62 + dy} Z`;
    const col = r.peinado === 'calvo' ? '#cfcfcf' : r.pelo;
    return <path d={d} fill={col} stroke={col} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${a * 0.8},${sg * 55},${-72 + dy})`} />;
  };

  const by = 98;
  const mueca = (() => {
    const L = (d: string, w = 4) => <path d={d} fill="none" stroke={mixHex(labioS, ink, 0.4)} strokeWidth={w} strokeLinecap="round" />;
    const abierta = (w: number, h: number, dientes = true) => (
      <g>
        <path d={`M${-w},0 Q0,${-h * 0.25} ${w},0 Q0,${h * 1.3} ${-w},0 Z`} fill="#4a1520" />
        {dientes && <path d={`M${-w * 0.75},${h * 0.02} Q0,${-h * 0.1} ${w * 0.75},${h * 0.02} L${w * 0.7},${h * 0.22} Q0,${h * 0.3} ${-w * 0.7},${h * 0.22} Z`} fill="#f4efe8" />}
        <ellipse cx={0} cy={h * 0.75} rx={w * 0.5} ry={h * 0.22} fill="#c45a68" />
        <path d={`M${-w},0 Q0,${-h * 0.25} ${w},0`} fill="none" stroke={labio} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${-w * 0.9},${h * 0.2} Q0,${h * 1.45} ${w * 0.9},${h * 0.2}`} fill="none" stroke={labio} strokeWidth={9} strokeLinecap="round" />
      </g>
    );
    switch (boca) {
      case 'grande': return abierta(36, 40);
      case 'abierta': return abierta(30, 30);
      case 'bostezo': return <g><ellipse cx={0} cy={14} rx={24} ry={32} fill="#4a1520" /><ellipse cx={0} cy={32} rx={13} ry={7} fill="#c45a68" /><ellipse cx={0} cy={14} rx={24} ry={32} fill="none" stroke={labio} strokeWidth={8} /></g>;
      case 'o': return <g><ellipse cx={0} cy={8} rx={14} ry={18} fill="#4a1520" /><ellipse cx={0} cy={8} rx={15} ry={19} fill="none" stroke={labio} strokeWidth={8} /></g>;
      case 'dientes': return <g><path d="M-34,-4 Q0,-12 34,-4 Q30,24 0,26 Q-30,24 -34,-4 Z" fill="#f4efe8" stroke={labio} strokeWidth={7} /><line x1={-30} x2={30} y1={10} y2={10} stroke="#c8beb4" strokeWidth={2} />{[-16, 0, 16].map((x) => <line key={x} x1={x} x2={x} y1={-6} y2={24} stroke="#c8beb4" strokeWidth={2} />)}</g>;
      case 'triste': return <g><path d="M-22,10 Q0,0 22,10 Q0,6 -22,10 Z" fill={labio} />{L('M-28,12 Q0,-4 28,12')}<path d="M-16,14 Q0,22 16,14" fill="none" stroke={labioS} strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g>;
      case 'ondulada': return <g>{L('M-28,4 Q-18,-4 -8,4 Q2,12 12,2 Q22,-6 28,4', 4.5)}<path d="M-14,10 Q0,18 14,10" fill="none" stroke={labio} strokeWidth={6} strokeLinecap="round" /></g>;
      case 'plana': return <g><path d="M-22,-2 Q-8,-8 0,-4 Q8,-8 22,-2 Q0,0 -22,-2 Z" fill={labioS} />{L('M-26,0 L26,0')}<path d="M-16,4 Q0,14 16,4" fill={labio} /></g>;
      case 'culpable': return <g>{L('M-28,2 Q-8,10 6,2 Q20,-6 28,-10')}<path d="M-14,8 Q0,14 10,6" fill="none" stroke={labio} strokeWidth={6} strokeLinecap="round" /></g>;
      case 'mastica': { const m = Math.abs(Math.sin(f / 3)); return <g>{L(`M-26,${m * 3} Q0,${8 - m * 6} 26,${m * 3}`)}<path d="M-16,8 Q0,16 16,8" fill="none" stroke={labio} strokeWidth={6} strokeLinecap="round" /></g>; }
      default: // sonrisa
        return (
          <g>
            <path d="M-30,-2 Q-12,-8 0,-4 Q12,-8 30,-2 Q0,6 -30,-2 Z" fill={labioS} />
            <path d="M-30,-2 Q0,18 30,-2 Q0,10 -30,-2 Z" fill="#f4efe8" />
            <path d="M-30,-2 Q0,18 30,-2" fill="none" stroke={mixHex(labioS, ink, 0.5)} strokeWidth={3.5} strokeLinecap="round" />
            <path d="M-22,8 Q0,24 22,8 Q0,16 -22,8 Z" fill={labio} />
            <path d="M-8,14 Q0,17 8,14" fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.45} strokeLinecap="round" />
            {[-1, 1].map((s) => <path key={s} d={`M${s * 34},-6 q${s * 5},4 ${s * 2},10`} fill="none" stroke={r.pielS} strokeWidth={3} strokeLinecap="round" />)}
          </g>
        );
    }
  })();

  return (
    <g>
      {/* rubor suave */}
      <g filter={`url(#${uid}b)`}>
        {[-1, 1].map((s) => <ellipse key={s} cx={s * 86} cy={40} rx={34} ry={20} fill={r.cachete} opacity={0.35 + rubor * 0.3} />)}
      </g>
      {r.pecas && [[-96, 14], [-82, 26], [-108, 30], [96, 14], [82, 26], [108, 30], [-20, 24], [20, 24]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill={r.pielS} opacity={0.8} />)}
      {r.arrugas && (
        <g fill="none" stroke={r.pielS} strokeWidth={3.5} strokeLinecap="round" opacity={0.9}>
          <path d="M-56,-126 Q0,-136 56,-126" /><path d="M-40,-110 Q0,-118 40,-110" />
          <path d="M-96,-22 l-12,-6 M-96,-12 l-14,2 M96,-22 l12,-6 M96,-12 l14,2" />
          <path d="M-46,50 Q-58,78 -44,104 M46,50 Q58,78 44,104" />
        </g>
      )}
      {ojo(-52, dormido)}
      {guino ? <path d={`M${52 - ew},${ey} Q52,${ey - 12} ${52 + ew},${ey}`} fill="none" stroke={ink} strokeWidth={lw} strokeLinecap="round" /> : ojo(52, dormido)}
      {ceja(-1, ai, hi)}
      {ceja(1, ad, hd)}
      {/* nariz: sombra lateral del puente, punta y fosas */}
      <path d="M10,-10 Q18,18 22,34" fill="none" stroke={r.pielS} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      <path d="M-20,38 Q-26,50 -12,52 Q0,58 12,52 Q26,50 20,38" fill="none" stroke={mixHex(r.pielS, ink, 0.3)} strokeWidth={3.5} strokeLinecap="round" />
      {[-1, 1].map((s) => <ellipse key={s} cx={s * 10} cy={49} rx={5} ry={3} fill={mixHex(r.pielS, ink, 0.45)} />)}
      <ellipse cx={-3} cy={34} rx={6} ry={5} fill="#fff" opacity={0.35} />
      {r.arrugas && <path d="M-30,56 Q-40,76 -32,92 M30,56 Q40,76 32,92" fill="none" stroke={r.pielS} strokeWidth={3} strokeLinecap="round" />}
      {r.bigote && <path d="M-60,76 Q-30,58 0,70 Q30,58 60,76 Q40,92 0,84 Q-40,92 -60,76 Z" fill={r.bigote} stroke={mixHex(r.bigote, ink, 0.5)} strokeWidth={3} />}
      <g transform={`translate(0,${by})`}>{mueca}</g>
      {/* hoyuelo de barbilla */}
      <path d="M-10,138 Q0,144 10,138" fill="none" stroke={r.pielS} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      {sudor > 0 && [[-112, -60], [120, -40], [-96, 40]].map(([x, y], i) => <Gota key={i} x={x} y={y + ((f * 1.4 + i * 30) % 60)} s={0.8} o={sudor} />)}
    </g>
  );
};
