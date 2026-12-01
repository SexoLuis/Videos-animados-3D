import React from 'react';
import { registerRoot, Composition, useCurrentFrame } from 'remotion';
import { Stage, Fondo } from './lib/base';
import { Barbudo } from './lib/Barbudo';
import { Persona, REPARTO } from './lib/Reparto';
const r = REPARTO;
// [nombre, papel, dibujo, fondo]
const FICHAS: [string, string, React.ReactNode, Fondo][] = [
  ['El Barbudo', 'Protagonista · el que vive todo en carne propia', <Barbudo x={0} y={0} cabeza={{ boca: 'sonrisa' }} brazoD={{ e: [250, 140], m: [280, -20], mano: 'señala', rot: 10 }} />, 'ciruela'],
  ['Dra. Lupe', 'La que explica la ciencia', <Persona r={r.doctora} x={0} y={0} cabeza={{ boca: 'sonrisa', mira: [0.4, 0] }} brazoD={{ e: [260, 120], m: [290, -40], mano: 'señala', rot: 10 }} />, 'ciruela'],
  ['Sofi', 'La pareja del barbudo', <Persona r={r.pareja} x={0} y={0} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} />, 'ciruela'],
  ['Don Chema', 'El abuelo sabio (y dormilón)', <Persona r={r.abuelo} x={0} y={0} cabeza={{ boca: 'sonrisa', cejas: 'cansado' }} />, 'ciruela'],
  ['Doña Rosa', 'La abuela pícara, pareja de Chema', <Persona r={r.abuela} x={0} y={0} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} />, 'ciruela'],
  ['Vale', 'La deportista, pareja del Godín', <Persona r={r.deportista} x={0} y={0} cabeza={{ boca: 'grande', sudor: 1 }} brazoI={{ e: [-260, 60], m: [-230, -110], mano: 'puño' }} />, 'ciruela'],
  ['El Godín', 'El oficinista cansado', <Persona r={r.oficinista} x={0} y={0} cabeza={{ boca: 'ondulada', cejas: 'cansado', parpado: 0.4 }} />, 'ciruela'],
  ['Tito', 'El niño curioso', <Persona r={r.nino} x={0} y={0} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba' }} />, 'ciruela'],
];
const T: React.FC<{ x: number; y: number; t: string; s: number; c?: string; w?: number }> = ({ x, y, t, s, c = '#fff', w = 800 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={w} fontSize={s} fill={c} stroke="#120a18" strokeWidth={s * 0.14} paintOrder="stroke">{t}</text>
);
const Hoja: React.FC = () => {
  const f = useCurrentFrame();
  if (f === 0) {
    return (
      <Stage fondo="ciruela">
        <T x={540} y={150} t="EL REPARTO" s={84} />
        {FICHAS.map(([n, , d], i) => {
          const col = i % 2, fil = Math.floor(i / 2);
          const x = 290 + col * 500, y = 470 + fil * 410;
          return <g key={i}><g transform={`translate(${x},${y}) scale(0.4)`}>{d}</g><T x={x} y={y + 205} t={n} s={40} c="#ffe27a" /></g>;
        })}
      </Stage>
    );
  }
  const [n, papel, d] = FICHAS[(f - 1) % FICHAS.length];
  return (
    <Stage fondo="ciruela">
      <g transform="translate(540,1000) scale(1.25)">{d}</g>
      <T x={540} y={1650} t={n} s={96} c="#ffe27a" />
      <T x={540} y={1730} t={papel} s={40} w={600} />
    </Stage>
  );
};
registerRoot(() => <Composition id="Video" component={Hoja} durationInFrames={30} fps={30} width={1080} height={1920} />);
