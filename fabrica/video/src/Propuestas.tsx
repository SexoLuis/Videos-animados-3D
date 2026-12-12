/**
 * Propuestas de rediseño del estilo general (dic-2026). Un fotograma por propuesta: arriba ACTUAL, abajo PROPUESTA.
 * Uso: ENTRY=src/Propuestas.tsx ESCALA=1 STILLS=../propuestas node stills.mjs 0 1 2 3 4 5 6
 */
import React from 'react';
import { registerRoot, Composition, useCurrentFrame } from 'remotion';
import { Stage } from './lib/base';
import { Persona, REPARTO } from './lib/Reparto';
import { EstiloProvider, Estilo } from './lib/Estilo';
import { TERE } from './lib/Mujeres';

const r = REPARTO;
const RECOMENDADA: Partial<Estilo> = { ojos: 'brillantes', cabeza: 1.2, alto: 380, manos: 'guante', cel: true };
const PROPUESTAS: [string, string, Partial<Estilo>][] = [
  ['1 · OJOS «FRIJOL»', 'pupila negra ovalada sin blanco: más moderno y limpio', { ojos: 'frijol' }],
  ['2 · OJOS MÁS GRANDES', 'iris enorme y doble brillo: más expresivos y tiernos', { ojos: 'brillantes' }],
  ['3 · CABEZONES', 'cabeza 25 % más grande, torso más corto: caras más visibles', { cabeza: 1.25, alto: 360 }],
  ['4 · MANOS NUEVAS', 'dedos en abanico detrás de la palma (adiós "peine")', { manos: 'guante' }],
  ['5 · CONTORNO FINO', 'línea más delgada y ciruela oscuro en vez de negro', { sw: 4, ink: '#3a2236' }],
  ['6 · SOMBRA MARCADA', 'sombra de corte limpio + luz de borde: más volumen', { cel: true }],
  ['7 · COMBINACIÓN', 'recomendada: 2 + 3 (suave) + 4 + 6', RECOMENDADA],
];

const T: React.FC<{ x: number; y: number; t: string; s: number; c?: string; w?: number }> = ({ x, y, t, s, c = '#fff', w = 800 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={w} fontSize={s} fill={c} stroke="#120a18" strokeWidth={s * 0.14} paintOrder="stroke">{t}</text>
);

const Fila: React.FC<{ y: number; s?: number }> = ({ y, s = 0.55 }) => (
  <g>
    <Persona r={r.doctora} x={190} y={y} s={s} cabeza={{ boca: 'sonrisa', mira: [0.5, 0] }}
      brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [250, 100], m: [270, -60], mano: 'señala', rot: 10 }} />
    <Persona r={r.deportista} x={540} y={y} s={s} cabeza={{ boca: 'o', cejas: 'arriba' }}
      brazoI={{ e: [-250, 80], m: [-220, -90], mano: 'abierta' }} brazoD={{ e: [250, 80], m: [220, -90], mano: 'abierta' }} />
    <Persona r={r.abuelo} x={890} y={y} s={s} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [-0.5, 0] }}
      brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [240, 120], m: [200, -20], mano: 'puño', rot: -20 }} />
  </g>
);

const FilaGrande: React.FC = () => (
  <g>
    {[[r.pareja, 'sonrisa'], [r.oficinista, 'ondulada'], [r.leo, 'grande'], [r.abuela, 'sonrisa'], [r.nino, 'o'], [TERE, 'sonrisa']].map(([rr, b], i) => (
      <Persona key={i} r={rr as typeof TERE} x={190 + (i % 3) * 350} y={720 + Math.floor(i / 3) * 700} s={0.55}
        cabeza={{ boca: b as 'sonrisa', cejas: 'arriba' }} brazoD={{ e: [240, 120], m: [220, -40], mano: i % 2 ? 'abierta' : 'puño' }} />
    ))}
  </g>
);

const Hoja: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= PROPUESTAS.length) {
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <T x={540} y={130} t="COMBINACIÓN · RESTO DEL REPARTO" s={52} />
        <EstiloProvider e={RECOMENDADA}><FilaGrande /></EstiloProvider>
      </Stage>
    );
  }
  const [titulo, sub, e] = PROPUESTAS[f];
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <T x={540} y={120} t={titulo} s={64} c="#ffe27a" />
      <T x={540} y={180} t={sub} s={32} w={600} />
      <rect x={30} y={240} width={1020} height={720} rx={30} fill="#000" opacity={0.18} />
      <T x={540} y={300} t="ACTUAL" s={44} c="#c8b8d0" />
      <Fila y={660} />
      <rect x={30} y={1000} width={1020} height={760} rx={30} fill="#aef04e" opacity={0.08} stroke="#aef04e" strokeWidth={4} />
      <T x={540} y={1060} t="PROPUESTA" s={44} c="#aef04e" />
      <EstiloProvider e={e}><Fila y={1440} /></EstiloProvider>
    </Stage>
  );
};
registerRoot(() => <Composition id="Video" component={Hoja} durationInFrames={PROPUESTAS.length + 1} fps={30} width={1080} height={1920} />);
