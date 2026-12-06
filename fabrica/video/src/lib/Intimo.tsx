/**
 * Utilería de salud íntima (sacada del video de cólicos del 2026-12-04): útero caricatura con ojitos,
 * bolsa de agua caliente y pastilla. Nada explícito: el útero es un órgano interno simplificado.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { shake, INK, SW, Gota } from './base';
import { Ojitos, Boquita } from './Cuerpo';
import type { Ojos } from './Cuerpo';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

/** Útero caricatura: cuerpo de pera rosa con trompitas laterales, cavidad con capa acolchada (capa 0-1), aprieta 0-1 */
export const Utero: React.FC<{ x: number; y: number; s?: number; capa?: number; aprieta?: number; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'plana' | 'triste' | 'grande'; escoba?: number; panuelo?: boolean }> = ({ x, y, s = 1, capa = 0.5, aprieta = 0, ojos = 'normal', boca = 'sonrisa', escoba = 0, panuelo = false }) => {
  const f = useCurrentFrame();
  const sx = 1 - aprieta * 0.16 + Math.sin(f / 2) * 0.02 * aprieta;
  const sy = 1 + aprieta * 0.06;
  const [hx, hy] = shake(f, 5 * aprieta);
  return (
    <g transform={`translate(${x + hx},${y + hy}) scale(${s})`}>
      {/* trompas con ovarios */}
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <path d={`M${sg * 120},-130 Q${sg * 230},-220 ${sg * 290},-120`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
          <path d={`M${sg * 120},-130 Q${sg * 230},-220 ${sg * 290},-120`} fill="none" stroke="#f48aa0" strokeWidth={22} strokeLinecap="round" />
          <path d={`M${sg * 290},-120 l${sg * 30},-30 M${sg * 290},-120 l${sg * 42},-4 M${sg * 290},-120 l${sg * 30},26`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          <ellipse cx={sg * 230} cy={-80} rx={40} ry={30} fill="#ffc0cc" {...P} strokeWidth={5} />
        </g>
      ))}
      <g transform={`scale(${sx},${sy})`}>
        <path d="M-170,-150 Q-170,-200 -110,-200 L110,-200 Q170,-200 170,-150 Q170,40 60,140 L40,210 L-40,210 L-60,140 Q-170,40 -170,-150 Z" fill="#f2708c" {...P} />
        <path d="M-150,-60 Q-130,60 -50,130" fill="none" stroke="#c8506a" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        <ellipse cx={-90} cy={-160} rx={50} ry={18} fill="#fff" opacity={0.4} />
        {/* cavidad con la capa acolchada */}
        <path d="M-90,-40 L90,-40 L20,120 L-20,120 Z" fill="#7a1e3a" {...P} strokeWidth={5} />
        {capa > 0.02 && (
          <g>
            <path d={`M-90,-40 L90,-40 L20,120 L-20,120 Z`} fill="#ffb0c0" stroke={INK} strokeWidth={4} transform={`translate(0,${40 * (1 - capa)}) scale(${0.4 + capa * 0.6})`} />
            {[[-40, -10], [0, -10], [40, -10], [-20, 30], [20, 30], [0, 70]].map(([cx, cy], i) => (
              <circle key={i} cx={cx * (0.4 + capa * 0.6)} cy={cy * (0.4 + capa * 0.6) + 40 * (1 - capa)} r={6 * capa} fill="#e0708a" />
            ))}
          </g>
        )}
        <Ojitos y={-120} sep={44} r={24} tipo={ojos} piel="#f2708c" />
        <Boquita y={-70} tipo={boca} w={20} />
        {panuelo && <path d="M-130,-196 Q0,-260 130,-196 L110,-176 Q0,-226 -110,-176 Z" fill="#ffd23f" {...P} strokeWidth={5} />}
        {aprieta > 0.5 && [-1, 1].map((sg) => <Gota key={sg} x={sg * 150} y={-170 + ((f * 2) % 30)} s={0.7} />)}
      </g>
      {escoba > 0 && (
        <g transform={`translate(130,60) rotate(${-30 + Math.sin(f / 3) * 20 * escoba})`}>
          <rect x={-8} y={-160} width={16} height={180} rx={6} fill="#a06a3a" {...P} strokeWidth={4} />
          <path d="M-40,20 L40,20 L56,90 L-56,90 Z" fill="#ffd23f" {...P} strokeWidth={5} />
          {[-36, -12, 12, 36].map((k) => <line key={k} x1={k * 0.8} y1={30} x2={k * 1.2} y2={88} stroke="#c8a020" strokeWidth={4} />)}
        </g>
      )}
    </g>
  );
};

/** Bolsa de agua caliente con ojitos */
export const BolsaCaliente: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1].map((k) => <path key={k} d={`M${-30 + k * 50},-120 q-12,-20 0,-40 q12,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} transform={`translate(0,${-((f * 1.5 + k * 20) % 30)})`} />)}
      <rect x={-24} y={-110} width={48} height={40} rx={8} fill="#ffd23f" {...P} strokeWidth={5} />
      <rect x={-90} y={-80} width={180} height={190} rx={50} fill="#e8505b" {...P} />
      {[-40, 0, 40].map((k) => <line key={k} x1={-60} y1={k + 20} x2={60} y2={k + 20} stroke="#c8404a" strokeWidth={6} strokeLinecap="round" />)}
      <Ojitos y={-20} sep={26} r={14} tipo="feliz" piel="#e8505b" />
    </g>
  );
};

/** Pastilla (cápsula) con ojitos */
export const Pastilla: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-56} width={240} height={112} rx={56} fill="#fff" {...P} />
    <path d="M0,-56 L64,-56 A56,56 0 0 1 64,56 L0,56 Z" fill="#3f9fe0" {...P} />
    <ellipse cx={-60} cy={-30} rx={36} ry={10} fill="#fff" opacity={0.8} />
    <Ojitos y={0} sep={26} r={14} tipo={ojos} piel="#fff" />
  </g>
);

