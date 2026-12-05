/**
 * Dos semanas de ultraprocesados y el cerebro joven — versión 3D realista (Blender/Cycles), misma narración.
 * Los planos son secuencias de imágenes renderizadas a 15 fps (scripts/r3d_ultraprocesados.py) en public/r3d/<plano>/,
 * mostradas con fundido entre fotogramas consecutivos y un zoom de cámara extra por plano.
 * Transiciones, golpes de zoom, subtítulos y marca vienen de la plantilla Video.
 */
import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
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

/** Foto fotorrealista 16:9 dentro de un panel w x h: centro (cx, cy en fracción de la foto) y zoom animados */
const Foto: React.FC<{ src: string; dur: number; c0: [number, number]; c1?: [number, number]; z?: [number, number]; w?: number; h?: number }> = ({ src, dur, c0, c1, z = [1.0, 1.12], w = 1080, h = 1920 }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EZ });
  const s = z[0] + (z[1] - z[0]) * t;
  const H = h * s, W = H * 16 / 9;
  const b = c1 ?? c0;
  const cx = c0[0] + (b[0] - c0[0]) * t, cy = c0[1] + (b[1] - c0[1]) * t;
  const left = Math.min(0, Math.max(w - W, w / 2 - cx * W));
  const top = Math.min(0, Math.max(h - H, h / 2 - cy * H));
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#050507' }}>
      <Img src={staticFile(`r3d/fotos/${src}.png`)} style={{ position: 'absolute', left, top, width: W, height: H }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%)' }} />
    </div>
  );
};

/** Pantalla dividida: arriba la persona, abajo su escena 3D; línea dorada en medio */
const Dividido: React.FC<{ arriba: React.ReactNode; abajo: React.ReactNode; corte?: number }> = ({ arriba, abajo, corte = 960 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp', easing: EZ });
  return (
    <AbsoluteFill style={{ background: '#050507' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: corte, overflow: 'hidden', transform: `translateY(${(1 - a) * -200}px)` }}>{arriba}</div>
      <div style={{ position: 'absolute', left: 0, top: corte, width: 1080, height: 1920 - corte, overflow: 'hidden', transform: `translateY(${(1 - a) * 200}px)` }}>{abajo}</div>
      <div style={{ position: 'absolute', left: 0, top: corte - 4, width: 1080 * a, height: 8, background: 'linear-gradient(90deg,#ffb300,#ffe27a)', boxShadow: '0 0 24px #ffb300' }} />
    </AbsoluteFill>
  );
};

/** Corte dentro de un plano: muestra A hasta el fotograma k y luego B (con destello corto) */
const Corte: React.FC<{ k: number; a: React.ReactNode; b: React.ReactNode }> = ({ k, a, b }) => {
  const f = useCurrentFrame();
  const fl = f >= k && f < k + 6 ? 1 - (f - k) / 6 : 0;
  return <AbsoluteFill>{f < k ? a : <Sequence from={k}>{b}</Sequence>}{fl > 0 && <AbsoluteFill style={{ background: '#fff', opacity: fl * 0.6 }} />}</AbsoluteFill>;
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

// --- planos: personas reales (fotos) en casi todos; el 3D muestra lo que pasa dentro ---
const Sq = (id: string, n: number, dur: number, z: [number, number] = [1.0, 1.1]) => <Secuencia id={id} n={n} dur={dur} z={z} />;
const P1: React.FC = () => <Corte k={66}
  a={<Foto src="barbudo" dur={66} c0={[0.51, 0.3]} z={[2.2, 1.8]} />}
  b={<Dividido arriba={<Foto src="barbudo" dur={86} c0={[0.52, 0.3]} z={[1.6, 1.7]} h={960} />} abajo={Sq('p1', 77, 152, [1.25, 1.1])} />} />;
const P2: React.FC = () => <Foto src="jovenes" dur={117} c0={[0.3, 0.28]} c1={[0.63, 0.28]} z={[1.25, 1.15]} />;
const P3: React.FC = () => <Corte k={100}
  a={<AbsoluteFill><Foto src="lab" dur={100} c0={[0.35, 0.5]} c1={[0.6, 0.5]} z={[1.0, 1.1]} /><Dato texto="22" desde={20} y={1400} s={0.9} /></AbsoluteFill>}
  b={<Foto src="lab" dur={93} c0={[0.45, 0.2]} z={[1.6, 1.8]} />} />;
const P4 = mk('p4', 67, 133, [1.05, 1.2], [50, 50]);
const P5: React.FC = () => <AbsoluteFill><Dividido arriba={<Foto src="lab" dur={127} c0={[0.25, 0.75]} c1={[0.7, 0.78]} z={[1.5, 1.6]} h={960} />} abajo={Sq('p5', 64, 127)} /><Dato texto="=" desde={30} y={1010} s={0.8} /></AbsoluteFill>;
const P6: React.FC = () => <Corte k={80}
  a={<Foto src="escaner" dur={80} c0={[0.87, 0.5]} z={[1.7, 1.5]} />}
  b={<Foto src="escaner" dur={64} c0={[0.68, 0.45]} c1={[0.1, 0.4]} z={[1.15, 1.3]} />} />;
const P7: React.FC = () => <AbsoluteFill><Dividido arriba={<Foto src="jovenes" dur={187} c0={[0.3, 0.25]} z={[1.9, 2.2]} h={960} />} abajo={Sq('p7', 94, 187, [1.0, 1.15])} /><Dato texto="18-21" desde={15} y={1020} s={0.55} /></AbsoluteFill>;
const P8: React.FC = () => <AbsoluteFill><Dividido arriba={<Foto src="jovenes" dur={121} c0={[0.63, 0.27]} z={[1.9, 2.1]} h={960} />} abajo={Sq('p8', 61, 121, [1.05, 1.0])} /><Dato texto="22-25" desde={10} y={1020} s={0.55} /></AbsoluteFill>;
const P9: React.FC = () => <Dividido arriba={<Foto src="lab" dur={167} c0={[0.45, 0.18]} z={[1.8, 2.0]} h={960} />} abajo={Sq('p9', 84, 167)} />;
const P10: React.FC = () => <Foto src="barbudo" dur={118} c0={[0.6, 0.65]} c1={[0.52, 0.35]} z={[1.15, 1.45]} />;
const P11: React.FC = () => <Dividido arriba={<Foto src="barbudo" dur={109} c0={[0.51, 0.28]} z={[1.8, 2.0]} h={960} />} abajo={Sq('p11', 55, 109, [1.1, 1.0])} />;

const PLANOS: PlanoDef[] = [
  [0, P1], [140, P2, 'barrido'], [245, P3, 'iris'], [426, P4, 'zoom'], [547, P5, 'destello'], [662, P6, 'empuje'],
  [794, P7, 'zoom'], [969, P8, 'barrido'], [1078, P9, 'fundido'], [1233, P10, 'empuje'], [1339, P11, 'destello'],
];
const CLAVES = ['cerebro', 'jóvenes.', 'veintidós', 'ultraprocesados;', 'calorías', 'malteada', 'premio', 'nada', 'armando.', 'panza...', 'opina'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
