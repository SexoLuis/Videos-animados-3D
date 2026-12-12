/**
 * Hoja de elenco completa (para rediseño). Fotograma 0: personajes humanos; fotograma 1: personajes del cuerpo y criaturas.
 * Uso: ENTRY=src/Elenco.tsx ESCALA=1 STILLS=../elenco node stills.mjs 0 1
 */
import React from 'react';
import { registerRoot, Composition, useCurrentFrame } from 'remotion';
import { Stage } from './lib/base';
import { Barbudo } from './lib/Barbudo';
import { Persona, REPARTO } from './lib/Reparto';
import type { Rasgos } from './lib/Reparto';
import { TERE } from './lib/Mujeres';
import { Cerebro, Corazon, Estomago, Pulmones } from './lib/Cuerpo';
import { Nadador } from './lib/Nadador';
import { Hormona, Bacteria } from './lib/Utileria';
import { Gardnerella, Bacilo, Robot } from './lib/Escenas2';
import { Proteina, Higado, Rinon, Hueso, CorazonX } from './lib/Mujeres';

const r = REPARTO;
// Copias de personajes que viven dentro de un video (no están en lib/)
const CARO: Rasgos = {
  nombre: 'Caro', piel: '#e2a77c', pielS: '#c4885e', cachete: '#ec7c7c', peinado: 'chongo', pelo: '#4a2a1c', peloBrillo: '#6e4430',
  pestañas: true, labios: '#c0566a', ropa: 'sudadera', color: '#4fb3c4', colorS: '#368f9e', manga: 'larga', iris: '#4a2c18', extras: ['aros'],
};
const JEFE: Rasgos = {
  nombre: 'Jefe', piel: '#d89a6a', pielS: '#bc7e50', cachete: '#e8786e', peinado: 'calvo', pelo: '#6a5a50', peloBrillo: '#8a7a70',
  bigote: '#3a2a1e', ropa: 'camisa', color: '#5a6a8a', colorS: '#46546e', color2: '#ffd23f', manga: 'larga',
};

const HUMANOS: [string, React.ReactNode][] = [
  ['El Barbudo', <Barbudo x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Dra. Lupe', <Persona r={r.doctora} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Sofi', <Persona r={r.pareja} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Vale', <Persona r={r.deportista} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['El Godín', <Persona r={r.oficinista} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Leo', <Persona r={r.leo} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Don Chema', <Persona r={r.abuelo} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Doña Rosa', <Persona r={r.abuela} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Tito', <Persona r={r.nino} x={0} y={0} s={0.85} cabeza={{ boca: 'sonrisa' }} />],
  ['Tere', <Persona r={TERE} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['Caro', <Persona r={CARO} x={0} y={0} cabeza={{ boca: 'sonrisa' }} />],
  ['El Jefe', <Persona r={JEFE} x={0} y={0} cabeza={{ boca: 'plana' }} />],
];

const CRIATURAS: [string, React.ReactNode, number][] = [
  ['Cerebro', <Cerebro ojos="feliz" boca="sonrisa" audifonos />, 0.55],
  ['Corazón', <Corazon ojos="feliz" boca="sonrisa" />, 0.6],
  ['Estómago', <Estomago ojos="feliz" boca="sonrisa" />, 0.55],
  ['Pulmones', <Pulmones ojos="feliz" boca="sonrisa" />, 0.5],
  ['Nadador', <Nadador x={60} y={0} s={1.1} gorro="#ff5a7a" googles ojos="feliz" boca="grande" />, 0.9],
  ['Hormona', <Hormona x={0} y={0} s={1.4} c="#ff9ab0" acc="corona" ojos="feliz" boca="sonrisa" />, 1],
  ['Bacteria', <Bacteria x={0} y={0} s={1.4} c="#7ed957" gorro ojos="feliz" boca="sonrisa" />, 1],
  ['Bacilo (lactobacilo)', <Bacilo x={0} y={0} s={1.4} ojos="feliz" boca="sonrisa" />, 1],
  ['Gardnerella', <Gardnerella x={0} y={0} s={1.3} antifaz={1} />, 1],
  ['Robot IA', <Robot x={0} y={-60} s={0.6} ojos="feliz" />, 1],
  ['Proteína', <Proteina x={0} y={0} s={1.3} ojos="feliz" boca="sonrisa" />, 1],
  ['Corazón X', <CorazonX x={0} y={0} s={0.9} ojos="feliz" boca="grande" />, 1],
  ['Hígado', <Higado x={0} y={0} s={0.9} ojos="feliz" boca="sonrisa" />, 1],
  ['Riñón', <Rinon x={0} y={0} s={0.9} ojos="feliz" boca="sonrisa" />, 1],
  ['Hueso', <Hueso x={0} y={0} s={0.9} ojos="feliz" boca="sonrisa" />, 1],
];

const T: React.FC<{ x: number; y: number; t: string; s: number; c?: string }> = ({ x, y, t, s, c = '#fff' }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={s} fill={c} stroke="#120a18" strokeWidth={s * 0.14} paintOrder="stroke">{t}</text>
);

const Hoja: React.FC = () => {
  const f = useCurrentFrame();
  if (f === 0) {
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <T x={540} y={130} t="ELENCO · PERSONAS" s={64} />
        {HUMANOS.map(([n, d], i) => {
          const col = i % 3, fil = Math.floor(i / 3);
          const x = 190 + col * 350, y = 360 + fil * 430;
          return <g key={i}><g transform={`translate(${x},${y}) scale(0.36)`}>{d}</g><T x={x} y={y + 190} t={n} s={36} c="#ffe27a" /></g>;
        })}
      </Stage>
    );
  }
  return (
    <Stage fondo="noche" bokeh={false}>
      <T x={540} y={130} t="ELENCO · CUERPO Y CRIATURAS" s={56} />
      {CRIATURAS.map(([n, d, k], i) => {
        const col = i % 3, fil = Math.floor(i / 3);
        const x = 190 + col * 350, y = 330 + fil * 340;
        return <g key={i}><g transform={`translate(${x},${y}) scale(${0.5 * k})`}>{d}</g><T x={x} y={y + 150} t={n} s={32} c="#9ff0ff" /></g>;
      })}
    </Stage>
  );
};
registerRoot(() => <Composition id="Video" component={Hoja} durationInFrames={2} fps={30} width={1080} height={1920} />);
