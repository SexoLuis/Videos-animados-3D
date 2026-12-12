/**
 * Propuesta «un poco más realista» (dic-2026). Fotogramas:
 * 0 actual vs nivel 1 · 1 actual vs nivel 2 · 2 caras nivel 1 · 3 caras nivel 2 · 4 resto del reparto nivel 1 · 5 resto nivel 2
 * Uso: ENTRY=src/Realismo.tsx ESCALA=1 STILLS=../propuestas/realista node stills.mjs 0 1 2 3 4 5
 */
import React from 'react';
import { registerRoot, Composition, useCurrentFrame } from 'remotion';
import { Stage } from './lib/base';
import { Persona, CabezaPersona, REPARTO } from './lib/Reparto';
import type { Rasgos } from './lib/Reparto';
import { EstiloProvider, Estilo } from './lib/Estilo';
import { TERE } from './lib/Mujeres';

const r = REPARTO;
const N1: Partial<Estilo> = { realismo: 1, manos: 'guante' };
const N2: Partial<Estilo> = { realismo: 2, manos: 'guante', cabeza: 0.84, alto: 520, sw: 4, ink: '#2a1c24' };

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
const CARAS: [Rasgos, Record<string, unknown>, string][] = [
  [r.doctora, { boca: 'sonrisa' }, 'feliz'], [r.deportista, { boca: 'o', cejas: 'arriba' }, 'sorpresa'],
  [r.abuelo, { boca: 'triste', cejas: 'preocupado' }, 'tristeza'], [r.pareja, { boca: 'grande', cejas: 'picaro', ojoGuino: true }, 'guiño'],
  [r.oficinista, { boca: 'plana', cejas: 'cansado', parpado: 0.5 }, 'cansancio'], [r.leo, { boca: 'dientes', cejas: 'enojo' }, 'nervios'],
];
const Caras: React.FC = () => (
  <g>{CARAS.map(([rr, c, n], i) => {
    const x = 280 + (i % 2) * 520, y = 520 + Math.floor(i / 2) * 520;
    return <g key={i}><g transform={`translate(${x},${y}) scale(1.05)`}><CabezaPersona r={rr} {...c} /></g><T x={x} y={y + 245} t={n} s={36} c="#ffe27a" /></g>;
  })}</g>
);
const Resto: React.FC = () => (
  <g>{[[r.pareja, 'sonrisa'], [r.oficinista, 'ondulada'], [r.leo, 'grande'], [r.abuela, 'sonrisa'], [r.nino, 'o'], [TERE, 'sonrisa']].map(([rr, b], i) => (
    <Persona key={i} r={rr as Rasgos} x={190 + (i % 3) * 350} y={760 + Math.floor(i / 3) * 720} s={0.55}
      cabeza={{ boca: b as 'sonrisa', cejas: 'arriba' }} brazoD={{ e: [240, 120], m: [220, -40], mano: i % 2 ? 'abierta' : 'puño' }} />
  ))}</g>
);

const Hoja: React.FC = () => {
  const f = useCurrentFrame();
  const niv = f % 2 === 0 ? N1 : N2;
  const nom = f % 2 === 0 ? 'NIVEL 1 · RASGOS REALISTAS' : 'NIVEL 2 · MÁS REALISTA';
  const sub = f % 2 === 0 ? 'misma proporción cartoon, cara y sombras realistas' : 'además cabeza más chica, cuerpo más alto, línea fina';
  if (f < 2) return (
    <Stage fondo="ciruela" bokeh={false}>
      <T x={540} y={120} t={nom} s={58} c="#ffe27a" />
      <T x={540} y={180} t={sub} s={32} w={600} />
      <rect x={30} y={240} width={1020} height={720} rx={30} fill="#000" opacity={0.18} />
      <T x={540} y={300} t="ACTUAL" s={44} c="#c8b8d0" />
      <Fila y={660} />
      <rect x={30} y={1000} width={1020} height={800} rx={30} fill="#aef04e" opacity={0.08} stroke="#aef04e" strokeWidth={4} />
      <T x={540} y={1060} t="PROPUESTA" s={44} c="#aef04e" />
      <EstiloProvider e={niv}><Fila y={1420} /></EstiloProvider>
    </Stage>
  );
  if (f < 4) return (
    <Stage fondo="noche" bokeh={false}>
      <T x={540} y={120} t={nom} s={58} c="#ffe27a" />
      <T x={540} y={180} t="expresiones en primer plano" s={32} w={600} />
      <EstiloProvider e={niv}><Caras /></EstiloProvider>
    </Stage>
  );
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <T x={540} y={120} t={nom} s={58} c="#ffe27a" />
      <T x={540} y={180} t="resto del reparto" s={32} w={600} />
      <EstiloProvider e={niv}><Resto /></EstiloProvider>
    </Stage>
  );
};
registerRoot(() => <Composition id="Video" component={Hoja} durationInFrames={6} fps={30} width={1080} height={1920} />);
