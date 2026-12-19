/** Demo de volumen (luz, sombras suaves, brillo, pliegues) y reparto ampliado (19-dic-2026). Sin voz. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Sequence } from 'remotion';
import { Stage, lin, MarcaDeAgua } from '../../lib/base';
import { Persona, REPARTO, Realce, Volumen, pose, salto, rebote, susto, mezclaMov } from '../../lib/Reparto';

export const TOTAL = 450;
const R = REPARTO;

const Rotulo: React.FC<{ t: string; y?: number; x?: number; w?: number; size?: number; color?: string }> = ({ t, y = 300, x = 0, w = 1080, size = 64, color = '#fff' }) => {
  const f = useCurrentFrame();
  return <div style={{ position: 'absolute', top: y, left: x, width: w, textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size, color,
    opacity: lin(f, [0, 8], [0, 1]), WebkitTextStroke: '10px #1a1218', paintOrder: 'stroke fill', textShadow: '0 8px 0 #1a1218' }}>{t}</div>;
};

const Comparar: React.FC<{ a: keyof typeof R; b: keyof typeof R; fondo: [string, string] }> = ({ a, b, fondo }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage colores={fondo}>
        <Volumen on={false}>
          <Persona r={R[a]} x={290} y={820} s={0.5} {...pose('saluda', f)} />
          <Persona r={R[b]} x={290} y={1330} s={0.5} {...pose('pulgar', f)} />
        </Volumen>
        <Persona r={R[a]} x={800} y={820} s={0.5} {...pose('saluda', f)} />
        <Persona r={R[b]} x={800} y={1330} s={0.5} {...pose('pulgar', f)} />
        <line x1={540} y1={560} x2={540} y2={1640} stroke="#fff" strokeOpacity={0.3} strokeWidth={6} strokeDasharray="18 14" />
      </Stage>
      <Rotulo t="más volumen" y={250} />
      <Rotulo t="ANTES" x={0} w={540} y={420} size={54} />
      <Rotulo t="AHORA" x={540} w={540} y={420} size={54} color="#ffd23f" />
    </AbsoluteFill>
  );
};

const Nuevos: React.FC = () => {
  const f = useCurrentFrame();
  const L: [keyof typeof R, number, number, Parameters<typeof pose>[0]][] = [['chela', 290, 820, 'saluda'], ['kevin', 800, 820, 'paz'], ['ramiro', 290, 1360, 'ok'], ['ana', 800, 1360, 'jarras']];
  return (
    <AbsoluteFill>
      <Stage colores={['#7a6ae0', '#1e1440']}>
        {L.map(([k, x, y, p], i) => <Persona key={k} r={R[k]} x={x} y={y} s={0.5} {...pose(p, f + i * 7)} mov={k === 'kevin' ? salto(f % 70, 20, 140) : rebote(f + i * 9, 0.4, 0.2)} cabeza={k === 'kevin' ? { boca: 'dientes', cejas: 'picaro' } : {}} />)}
      </Stage>
      <Rotulo t="y más reparto" y={250} />
      {L.map(([k, x, y]) => <div key={k} style={{ position: 'absolute', top: y + 232, left: x - 200, width: 400, textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 40, color: '#ffd23f', WebkitTextStroke: '7px #1a1218', paintOrder: 'stroke fill' }}>{R[k].nombre}</div>)}
    </AbsoluteFill>
  );
};

const Joven: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage colores={['#ff9a5a', '#4a1a20']}>
        <ellipse cx={540} cy={1440} rx={230} ry={34} fill="#000" opacity={0.25} />
        <Persona r={R.diego} x={540} y={1050} s={0.78} {...pose(f < 60 ? 'saluda' : 'paz', f)} mov={mezclaMov(susto(f, 62), salto(f, 95, 150))} cabeza={f >= 62 && f < 92 ? { boca: 'o', cejas: 'arriba' } : { boca: 'sonrisa', cejas: 'picaro' }} />
      </Stage>
      <Rotulo t="Diego" y={300} size={80} color="#ffd23f" />
    </AbsoluteFill>
  );
};

export const Componente: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Realce>
      <Sequence durationInFrames={110}><Comparar a="pareja" b="oficinista" fondo={['#6a8ad8', '#1a1838']} /></Sequence>
      <Sequence from={110} durationInFrames={110}><Comparar a="mariana" b="tono" fondo={['#5ac8a0', '#123a38']} /></Sequence>
      <Sequence from={220} durationInFrames={110}><Nuevos /></Sequence>
      <Sequence from={330} durationInFrames={120}><Joven /></Sequence>
    </Realce>
    <MarcaDeAgua />
  </AbsoluteFill>
);
