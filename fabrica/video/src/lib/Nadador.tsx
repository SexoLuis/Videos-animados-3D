/**
 * Nadador (espermatozoide caricatura: renacuajo con ojitos, gorro de natación o googles) y Hélice de ADN.
 * Sacados de 2026-12-01-esperma-no-se-acaba para reutilizarlos. Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, Gota } from './base';
import { Ojitos, Boquita } from './Cuerpo';
import type { Ojos } from './Cuerpo';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

/** Hélice de ADN brillante (vertical, centrada en x,y) */
export const Helice: React.FC<{ x: number; y: number; h?: number; w?: number; o?: number }> = ({ x, y, h = 70, w = 20, o = 1 }) => {
  const f = useCurrentFrame();
  const n = 16;
  const pa: string[] = [], pb: string[] = [];
  const rungs: React.ReactNode[] = [];
  for (let k = 0; k <= n; k++) {
    const t = k / n, yy = -h / 2 + t * h, a = t * Math.PI * 3 + f / 6;
    pa.push(`${Math.sin(a) * w},${yy}`); pb.push(`${-Math.sin(a) * w},${yy}`);
    if (k % 2 === 1) rungs.push(<line key={k} x1={Math.sin(a) * w} x2={-Math.sin(a) * w} y1={yy} y2={yy} stroke={k % 4 === 1 ? '#ffd23f' : '#7affd9'} strokeWidth={w * 0.28} strokeLinecap="round" />);
  }
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <ellipse rx={w * 2.2} ry={h * 0.7} fill="#9ff0ff" opacity={0.35 + Math.sin(f / 4) * 0.1} />
      {rungs}
      <polyline points={pa.join(' ')} fill="none" stroke={INK} strokeWidth={w * 0.5} strokeLinecap="round" />
      <polyline points={pa.join(' ')} fill="none" stroke="#ff8ad8" strokeWidth={w * 0.28} strokeLinecap="round" />
      <polyline points={pb.join(' ')} fill="none" stroke={INK} strokeWidth={w * 0.5} strokeLinecap="round" />
      <polyline points={pb.join(' ')} fill="none" stroke="#7affd9" strokeWidth={w * 0.28} strokeLinecap="round" />
    </g>
  );
};

/** Nadador: renacuajo caricatura (cabeza ovalada, colita ondulante, ojitos). Mira a la derecha. */
export const Nadador: React.FC<{
  x: number; y: number; s?: number; rot?: number; gorro?: string; googles?: boolean; ojos?: Ojos; boca?: BocaN; seed?: number; vel?: number;
  adn?: number; tono?: string; mira?: [number, number]; sudor?: number; flip?: boolean;
}> = ({ x, y, s = 1, rot = 0, gorro, googles = false, ojos = 'normal', boca = 'sonrisa', seed = 0, vel = 1, adn = 0, tono = '#eef8ff', mira = [0.4, 0], sudor = 0, flip = false }) => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: 14 }).map((_, k) => {
    const t = k / 13;
    return `${(-62 - t * 230).toFixed(1)},${(Math.sin(t * 5 - f * 0.45 * vel + seed) * (5 + t * 30)).toFixed(1)}`;
  });
  const d = 'M' + pts.join(' L');
  const bob = Math.sin(f / 6 + seed) * 4;
  const ex = 22;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
      <path d={d} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={tono} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={-66} cy={0} rx={24} ry={19} fill="#bfe3f5" {...P} strokeWidth={5} />
      {adn > 0 && <circle r={120} fill="#9ff0ff" opacity={0.22 * adn} />}
      <ellipse cx={0} cy={0} rx={72} ry={58} fill={tono} {...P} />
      <path d="M-62,22 Q0,64 64,20 Q20,46 -62,22 Z" fill="#bfe3f5" />
      <ellipse cx={-26} cy={-30} rx={20} ry={9} fill="#fff" opacity={0.9} />
      {adn > 0 && <Helice x={-36} y={2} h={74} w={16} o={adn} />}
      {gorro && (
        <g>
          <path d="M-70,-12 A70,58 0 0 1 70,-12 Q0,-34 -70,-12 Z" fill={gorro} {...P} />
          <path d="M-44,-44 Q-10,-66 30,-58" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {googles && <line x1={-70} y1={2} x2={4} y2={2} stroke={INK} strokeWidth={10} strokeLinecap="round" />}
      <Ojitos x={ex} y={4} sep={20} r={15} tipo={ojos} piel={tono} mira={mira} />
      {googles && [ex - 20, ex + 20].map((gx) => <circle key={gx} cx={gx} cy={4} r={19} fill="#6ec8ff" fillOpacity={0.3} stroke="#ff5a7a" strokeWidth={6} />)}
      {googles && [ex - 20, ex + 20].map((gx) => <circle key={'c' + gx} cx={gx} cy={4} r={23} fill="none" stroke={INK} strokeWidth={3} />)}
      <Boquita x={ex} y={34} tipo={boca} w={12} />
      {sudor > 0 && <Gota x={-40} y={-50 + ((f * 1.6 + seed * 10) % 30)} s={0.8} o={sudor} />}
    </g>
  );
};
