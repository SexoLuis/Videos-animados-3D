/**
 * Dos semanas de ultraprocesados y el cerebro joven — versión 3D realista (Blender/Cycles), misma narración.
 * Los planos son secuencias de imágenes renderizadas a 15 fps (scripts/r3d_ultraprocesados.py) en public/r3d/<plano>/,
 * mostradas con fundido entre fotogramas consecutivos y un zoom de cámara extra por plano.
 * Transiciones, golpes de zoom, subtítulos y marca vienen de la plantilla Video.
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { Video, PlanoDef, pop } from '../../lib/base';
import { Cifra } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1448;
const EZ = Easing.bezier(0.45, 0, 0.55, 1);

/** Secuencia 3D: n imágenes a 15 fps; z = [zoom inicial, zoom final]; o = origen del zoom (en %) */
const Secuencia: React.FC<{ id: string; n: number; z?: [number, number]; o?: [number, number]; dur: number }> = ({ id, n, z = [1.0, 1.12], o = [50, 50], dur }) => {
  const f = useCurrentFrame();
  const x = Math.min(n - 1, f / 2);
  const i = Math.floor(x), fr = x - i, j = Math.min(n - 1, i + 1);
  const src = (k: number) => staticFile(`r3d/${id}/f${String(k).padStart(4, '0')}.jpg`);
  const s = interpolate(f, [0, dur], z, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EZ });
  const st: React.CSSProperties = { position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' };
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${o[0]}% ${o[1]}%`, background: '#050507' }}>
      <Img src={src(i)} style={st} />
      {fr > 0.01 && j !== i && <Img src={src(j)} style={{ ...st, opacity: fr }} />}
      {/* viñeta y grano suave de cine */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)' }} />
    </AbsoluteFill>
  );
};

/** Cifra dorada que aparece con rebote */
const Dato: React.FC<{ texto: string; desde: number; y?: number; s?: number }> = ({ texto, desde, y = 560, s = 0.7 }) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Cifra x={540} y={y} texto={texto} s={s * pop(f, desde)} /></svg>
    </AbsoluteFill>
  );
};

const mk = (id: string, n: number, dur: number, z: [number, number], o?: [number, number], extra?: React.ReactNode): React.FC => () => (
  <AbsoluteFill><Secuencia id={id} n={n} dur={dur} z={z} o={o} />{extra}</AbsoluteFill>
);

const P1 = mk('p1', 77, 152, [1.25, 1.05], [50, 45]); // golpe de zoom inicial que se abre
const P2 = mk('p2', 59, 117, [1.0, 1.1], [35, 35]);
const P3 = mk('p3', 97, 193, [1.0, 1.15], [50, 60], <Dato texto="22" desde={40} y={620} s={0.9} />);
const P4 = mk('p4', 67, 133, [1.05, 1.2], [50, 50]);
const P5 = mk('p5', 64, 127, [1.0, 1.12], [50, 45], <Dato texto="=" desde={30} y={640} s={0.9} />);
const P6 = mk('p6', 72, 144, [1.0, 1.15], [55, 45]);
const P7 = mk('p7', 94, 187, [1.0, 1.22], [40, 45], <Dato texto="18-21" desde={15} y={600} s={0.6} />);
const P8 = mk('p8', 61, 121, [1.08, 1.0], [50, 45], <Dato texto="22-25" desde={10} y={600} s={0.6} />);
const P9 = mk('p9', 84, 167, [1.0, 1.12], [50, 40]);
const P10 = mk('p10', 59, 118, [1.0, 1.15], [50, 55]);
const P11 = mk('p11', 55, 109, [1.1, 1.0], [45, 45]);

const PLANOS: PlanoDef[] = [
  [0, P1], [140, P2, 'barrido'], [245, P3, 'iris'], [426, P4, 'zoom'], [547, P5, 'destello'], [662, P6, 'empuje'],
  [794, P7, 'zoom'], [969, P8, 'barrido'], [1078, P9, 'fundido'], [1233, P10, 'empuje'], [1339, P11, 'destello'],
];
const CLAVES = ['cerebro', 'jóvenes.', 'veintidós', 'ultraprocesados;', 'calorías', 'malteada', 'premio', 'nada', 'armando.', 'panza...', 'opina'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
