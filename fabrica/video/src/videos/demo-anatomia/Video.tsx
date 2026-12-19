/** Demo de la biblioteca lib/Anatomia.tsx (19-dic-2026): viaje brazo → piel → capilar → célula, estilo documental. Sin voz. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Sequence } from 'remotion';
import { Stage, Cam, lin, pop, MarcaDeAgua } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Oficina } from '../../lib/Lugares';
import { Caricatura, Callout } from '../../lib/Histologia';
import { LaminaDoc, Escala, camViaje, PielReal, CapilarReal, CelulaReal } from '../../lib/Anatomia';

export const TOTAL = 420;
const GODIN = REPARTO.oficinista;
type K = [number, number, number, number][];
const enPantalla = (x: number, y: number, c: { cx: number; cy: number; s: number }): [number, number] => [540 + (x - c.cx) * c.s, 960 + (y - c.cy) * c.s];

/** Destello suave entre escalas */
const Flash: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const f = useCurrentFrame();
  const o = f < a || f > b ? 0 : Math.sin(((f - a) / (b - a)) * Math.PI);
  return <AbsoluteFill style={{ background: '#fff', opacity: o * 0.55 }} />;
};

const Brazo: React.FC = () => {
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, 540, 1150, 1], [18, 540, 1150, 1.05], [66, 700, 980, 7]]);
  return (
    <Stage colores={['#7a8ac8', '#141a30']} bokeh={false}>
      <Cam cx={c.cx} cy={c.cy} s={c.s}>
        <Oficina>
          <Persona r={{ ...GODIN, manga: 'corta' }} x={540} y={1150} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, 0.2] }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [220, 40], m: [260, -160], mano: 'abierta' }} />
        </Oficina>
      </Cam>
      <Escala texto="5 cm" o={lin(f, [0, 10], [0, 1])} />
    </Stage>
  );
};

const Piel: React.FC = () => {
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, 540, 1180, 0.56], [70, 540, 1160, 0.62], [130, 308, 880, 3.2]]);
  const callouts: [number, number, number, number, string, number][] = [[-100, 660, -60, 520, 'Capa córnea', 8], [450, 740, 560, 560, 'Epidermis', 14], [60, 820, -40, 930, 'Melanocito', 20], [960, 1010, 900, 1180, 'Glándula sebácea', 26], [200, 1460, 260, 1640, 'Glándula sudorípara', 32], [540, 1260, 640, 1340, 'Colágeno', 38], [400, 1800, 520, 1880, 'Grasa', 44]];
  return (
    <LaminaDoc tono="petroleo">
      <g transform={`translate(540,960) scale(${c.s}) translate(${-c.cx},${-c.cy})`}>
        <PielReal S={600} resalta={f > 70 ? 'capilar' : null} />
      </g>
      {f < 66 && callouts.map(([x, y, tx, ty, t, d], i) => { const [a, b] = enPantalla(x, y, c), [ta, tb] = enPantalla(tx, ty, c); return <Callout key={i} x={a} y={b} tx={ta} ty={tb} t={t} o={pop(f, d) * lin(f, [56, 66], [1, 0])} s={0.95} />; })}
      <Escala texto={f < 90 ? '1 mm' : '100 µm'} />
    </LaminaDoc>
  );
};

const Capilar: React.FC = () => {
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, 540, 1000, 0.62], [90, 540, 1000, 0.8], [140, 350, 1266, 5]]);
  const [a, b] = enPantalla(150, 1000, c), [ta, tb] = enPantalla(300, 560, c);
  const [a2, b2] = enPantalla(350, 1266, c), [ta2, tb2] = enPantalla(500, 1500, c);
  return (
    <LaminaDoc tono="vino">
      <g transform={`translate(540,960) scale(${c.s}) translate(${-c.cx},${-c.cy})`}><CapilarReal cy={1000} /></g>
      {f < 96 && <Callout x={a} y={b} tx={ta} ty={tb} t="Glóbulo rojo" o={pop(f, 10)} s={1} />}
      {f < 96 && <Callout x={a2} y={b2} tx={ta2} ty={tb2} t="Endotelio" o={pop(f, 22)} s={1} />}
      <Escala texto="20 µm" />
    </LaminaDoc>
  );
};

const Celula: React.FC = () => {
  const f = useCurrentFrame();
  const s = lin(f, [0, 100], [0.7, 0.95]);
  const L: [number, number, number, number, string, number][] = [[-10, 20, 200, -330, 'Núcleo', 10], [220, 120, 260, 420, 'Mitocondria', 22], [150, -160, 300, -420, 'Golgi', 34], [-150, -120, -330, -360, 'Retículo', 46]];
  return (
    <LaminaDoc tono="noche">
      <CelulaReal x={540} y={1000} s={s} />
      {L.map(([x, y, tx, ty, t, d], i) => <Callout key={i} x={540 + x * s} y={1000 + y * s * 1} tx={540 + tx} ty={1000 + ty} t={t} o={pop(f, d)} s={1} />)}
      <Escala texto="5 µm" />
    </LaminaDoc>
  );
};

export const Componente: React.FC = () => (
  <Realce><Caricatura>
    <AbsoluteFill style={{ background: '#071820' }}>
      <Sequence from={0} durationInFrames={70}><Brazo /></Sequence>
      <Sequence from={62} durationInFrames={136}><Piel /></Sequence>
      <Sequence from={190} durationInFrames={146}><Capilar /></Sequence>
      <Sequence from={326} durationInFrames={94}><Celula /></Sequence>
      <Flash a={58} b={72} /><Flash a={184} b={196} /><Flash a={320} b={332} />
      <MarcaDeAgua />
    </AbsoluteFill>
  </Caricatura></Realce>
);
