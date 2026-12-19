/** Demo del reparto mejorado (19-dic-2026): respiración, rebote de pelo, estirar/aplastar, poses de manos y reparto nuevo. Sin voz. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Sequence } from 'remotion';
import { Stage, lin, MarcaDeAgua } from '../../lib/base';
import { Persona, REPARTO, Realce, pose, salto, susto, rebote, mezclaMov } from '../../lib/Reparto';

export const TOTAL = 450;
const R = REPARTO;

const Rotulo: React.FC<{ t: string; y?: number; x?: number; w?: number; size?: number }> = ({ t, y = 300, x = 0, w = 1080, size = 64 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: 'absolute', top: y, left: x, width: w, textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size, color: '#fff',
    opacity: lin(f, [0, 8], [0, 1]), WebkitTextStroke: '10px #1a1218', paintOrder: 'stroke fill', textShadow: '0 8px 0 #1a1218' }}>{t}</div>;
};

const AntesAhora: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
    <Stage colores={['#6a8ad8', '#1a1838']}>
      <g>
        <Persona r={R.oficinista} x={290} y={1080} s={0.62} respira={false} />
        <Persona r={R.oficinista} x={800} y={1080} s={0.62} {...pose('saluda', f)} mov={salto(f, 60, 160)} cabeza={{ boca: f > 60 && f < 100 ? 'abierta' : 'sonrisa', cejas: 'arriba' }} />
        <line x1={540} y1={700} x2={540} y2={1500} stroke="#fff" strokeOpacity={0.3} strokeWidth={6} strokeDasharray="18 14" />
      </g>
    </Stage>
      <Rotulo t="ANTES" x={0} w={540} y={560} size={60} />
      <Rotulo t="AHORA" x={540} w={540} y={560} size={60} />
      <Rotulo t="respira · saluda · salta" y={1500} size={48} />
    </AbsoluteFill>
  );
};

const Reparto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
    <Stage colores={['#e08ac0', '#3a1840']}>
      <g>
        <Persona r={R.mariana} x={190} y={820} s={0.5} {...pose('paz', f)} cabeza={{ ojoGuino: true }} />
        <Persona r={R.ximena} x={540} y={820} s={0.5} {...pose('saluda', f + 8)} mov={rebote(f, 0.7, 0.6)} />
        <Persona r={R.memo} x={890} y={820} s={0.5} {...pose('pulgar', f)} cabeza={{ boca: 'dientes' }} />
        <Persona r={R.beto} x={320} y={1290} s={0.5} {...pose('jarras', f)} cabeza={{ cejas: 'picaro' }} />
        <Persona r={R.tono} x={760} y={1290} s={0.5} {...pose('celebra', f)} cabeza={{ boca: 'abierta', cejas: 'arriba' }} />
      </g>
    </Stage>
      <Rotulo t="REPARTO NUEVO" y={300} />
      {[['Mariana', 190, 1080], ['Ximena', 540, 1080], ['Memo', 890, 1080], ['Don Beto', 320, 1550], ['Toño', 760, 1550]].map(([n, x, y]) => (
        <div key={n as string} style={{ position: 'absolute', top: (y as number) - 0, left: (x as number) - 160, width: 320, textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 38, color: '#ffd23f', WebkitTextStroke: '7px #1a1218', paintOrder: 'stroke fill' }}>{n}</div>
      ))}
    </AbsoluteFill>
  );
};

const Acciones: React.FC = () => {
  const f = useCurrentFrame();
  const asustado = f >= 40;
  return (
    <AbsoluteFill>
    <Stage colores={['#5ac8a0', '#123a38']}>
      <g>
        <ellipse cx={300} cy={1330} rx={170 - Math.max(0, -salto(f, 20, 260).dy) * 0.3} ry={26} fill="#000" opacity={0.25} />
        <ellipse cx={780} cy={1330} rx={170} ry={26} fill="#000" opacity={0.25} />
        <Persona r={R.tono} x={300} y={1000} s={0.5} mov={mezclaMov(salto(f, 20, 260), salto(f, 80, 200))} {...pose(f > 20 && f < 120 ? 'celebra' : 'jarras', f)} cabeza={{ boca: f > 14 && f < 110 ? 'abierta' : 'sonrisa', cejas: 'arriba' }} />
        <Persona r={R.memo} x={780} y={1000} s={0.5} mov={susto(f, 40)} {...pose(asustado ? 'encoge' : 'reposo', f)}
          cabeza={asustado ? { boca: 'bostezo', cejas: 'arriba', sudor: 1 } : { boca: 'sonrisa' }} />
      </g>
    </Stage>
      <Rotulo t="se estiran y se aplastan" y={300} size={56} />
      <Rotulo t="SALTO" x={60} w={480} y={1420} size={50} />
      <Rotulo t="SUSTO" x={540} w={480} y={1420} size={50} />
    </AbsoluteFill>
  );
};

const Gestos: React.FC = () => {
  const f = useCurrentFrame();
  const ps = ['piensa', 'ok', 'señala', 'cruzados'] as const;
  const p = ps[Math.min(3, Math.floor(f / 30))];
  return (
    <AbsoluteFill>
    <Stage colores={['#f2b84a', '#4a2a10']}>
      <g>
        <Persona r={R.ximena} x={540} y={1050} s={0.68} {...pose(p, f)} mov={rebote(f, 0.5, 0.25)}
          cabeza={{ boca: p === 'piensa' ? 'culpable' : p === 'cruzados' ? 'plana' : 'sonrisa', mira: p === 'piensa' ? [0.6, -0.7] : p === 'señala' ? [1, 0] : [0, 0], cejas: p === 'cruzados' ? 'enojo' : p === 'piensa' ? 'preocupado' : 'normal' }} />
      </g>
    </Stage>
      <Rotulo t="más gestos" y={300} />
      <Sequence from={Math.floor(f / 30) * 30} durationInFrames={30} key={p}><Rotulo t={p.toUpperCase()} y={1560} size={56} /></Sequence>
    </AbsoluteFill>
  );
};

export const Componente: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Realce>
      <Sequence durationInFrames={120}><AntesAhora /></Sequence>
      <Sequence from={120} durationInFrames={110}><Reparto /></Sequence>
      <Sequence from={230} durationInFrames={110}><Acciones /></Sequence>
      <Sequence from={340} durationInFrames={110}><Gestos /></Sequence>
    </Realce>
    <MarcaDeAgua />
  </AbsoluteFill>
);
