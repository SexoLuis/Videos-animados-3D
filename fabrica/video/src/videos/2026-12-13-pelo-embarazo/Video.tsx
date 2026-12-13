/**
 * ¿Por qué en el embarazo el pelo se ve espectacular… y después se cae a puñados? (2026-12-13, guion del usuario) — 55,1 s + remate
 * Estilo v6: <Realce> + <Caricatura>; explicación del ciclo del pelo como lámina caricaturesca (lib/Histologia.tsx).
 * Protagonista: Caro (mamá primeriza). Secundaria: la Dra. Lupe. El bebé solo aparece envuelto en su cobija.
 * Fuentes: AAD, Johns Hopkins, UPMC, revisión de efluvio telógeno (ver fuentes.md).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Hormona, Cifra } from '../../lib/Utileria';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Bano } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { CalendarioPared } from '../../lib/Lugares';
import { Caricatura, Impacto, Rejilla, Acabado, Callout, CortePiel, FONDO_LAMINA } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1708;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
/** Caro: mamá primeriza (mismos rasgos que en 2026-12-08-depresion-posparto) */
const CARO: Rasgos = {
  nombre: 'Caro', piel: '#e2a77c', pielS: '#c4885e', cachete: '#ec7c7c', peinado: 'chongo', pelo: '#4a2a1c', peloBrillo: '#6e4430',
  pestañas: true, labios: '#c0566a', ropa: 'sudadera', color: '#4fb3c4', colorS: '#368f9e', manga: 'larga', iris: '#4a2c18', extras: ['aros'],
};
const CARO_BATA: Rasgos = { ...CARO, ropa: 'albornoz', color: '#f7b8d2', colorS: '#e091b3', color2: '#fde3ee' };
const LUPE = REPARTO.doctora;
const PELO = '#4a2a1c', PELO_B = '#8a5a3c';
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const ESTRO = '#ff8ab8';

// ---------- utilería propia ----------
/** Melena voluminosa detrás de la cabeza de una Persona (x,y,s = mismos que la Persona) */
const Melena: React.FC<{ x: number; y: number; s: number; v?: number; brillo?: number }> = ({ x, y, s, v = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  const hx = x, hy = y - 200 * s;
  return (
    <g transform={`translate(${hx},${hy}) scale(${s * (0.85 + 0.15 * v)})`}>
      <path d="M-200,40 C-240,-120 -150,-250 0,-250 C150,-250 240,-120 200,40 C215,160 170,250 120,300 L-120,300 C-170,250 -215,160 -200,40 Z" fill={PELO} stroke={INK} strokeWidth={8} />
      {[-150, -90, 90, 150].map((dx, i) => <path key={i} d={`M${dx},-120 Q${dx * 1.25},60 ${dx * 0.9},260`} fill="none" stroke={PELO_B} strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}
      {brillo > 0 && <g opacity={brillo}>
        <path d="M-150,-170 Q-60,-245 60,-225" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} transform={`translate(${-200 + i * 100},${-220 + (i % 2) * 120}) scale(${0.5 + 0.35 * Math.abs(Math.sin(f / 6 + i))})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff6a0" stroke={INK} strokeWidth={4} />)}
      </g>}
    </g>
  );
};

/** Pelito suelto que cae (para lluvias de pelo) */
const PeloSuelto: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,0 C-20,-24 10,20 40,-6" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d="M-40,0 C-20,-24 10,20 40,-6" fill="none" stroke={PELO} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Puñado de pelo en la mano */
const Punado: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 9 }).map((_, i) => {
      const a = -1.2 + i * 0.3;
      const d = `M0,0 C${Math.cos(a) * 60},${-40 + Math.sin(a) * 30} ${Math.cos(a) * 90},${-90 + i * 4} ${Math.cos(a) * 120},${-60 - i * 8}`;
      return <g key={i}><path d={d} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d={d} fill="none" stroke={PELO} strokeWidth={6} strokeLinecap="round" /></g>;
    })}
  </g>
);

/** Bebé envuelto en su cobijita, dormido */
const Bebe: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r + Math.sin(f / 10) * 4}) scale(${s})`}>
      <path d="M-120,10 Q-130,-80 -60,-110 L60,-110 Q130,-80 120,10 Q110,110 0,130 Q-110,110 -120,10 Z" fill="#f7c6d9" {...P} />
      <path d="M-110,0 Q0,60 110,0" fill="none" stroke="#d8a0b8" strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={-80} r={78} fill="#f3c19c" {...P} />
      <circle cx={-44} cy={-60} r={14} fill="#f0857f" opacity={0.7} /><circle cx={44} cy={-60} r={14} fill="#f0857f" opacity={0.7} />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 28 - 14},-90 Q${sg * 28},-80 ${sg * 28 + 14},-90`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
      <path d="M-12,-48 Q0,-38 12,-48" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/**
 * Folículo en corte con su pelo. sup = y de la superficie de la piel; bulbo a sup+280.
 * largo: largo del pelo fuera de la piel. reposo 0..1: bulbo encogido y raíz en «maza» (fase de caída).
 * sale 0..1: el pelo se suelta y sube/cae. fiesta: gorrito de fiesta en la punta.
 */
const Foliculo: React.FC<{ x: number; sup: number; largo: number; reposo?: number; sale?: number; seed?: number; fiesta?: boolean; nuevo?: number }> =
  ({ x, sup, largo, reposo = 0, sale = 0, seed = 0, fiesta = false, nuevo = 0 }) => {
    const f = useCurrentFrame();
    const prof = 280 - reposo * 110;
    const ondaX = (t: number) => Math.sin(t * 3 + f / 14 + seed) * 10 * t;
    const dy = -sale * 260, dx = sale * 80 * (seed % 2 ? 1 : -1), rot = sale * 50 * (seed % 2 ? 1 : -1);
    const tallo = `M0,${prof - 30} L0,0 ` + Array.from({ length: 8 }).map((_, k) => { const t = (k + 1) / 8; return `L${ondaX(t)},${-largo * t}`; }).join(' ');
    return (
      <g transform={`translate(${x},${sup})`}>
        {/* vaina del folículo */}
        <path d={`M-26,-6 L-30,${prof - 40} Q-56,${prof + 30} 0,${prof + 46} Q56,${prof + 30} 30,${prof - 40} L26,-6`} fill="#f0c0cc" stroke={INK} strokeWidth={5} />
        {/* bulbo activo con papila */}
        {reposo < 0.9 && <g opacity={1 - reposo}>
          <ellipse cx={0} cy={prof + 10} rx={42} ry={36} fill="#d0709a" stroke={INK} strokeWidth={5} />
          <ellipse cx={0} cy={prof + 24} rx={18} ry={14} fill="#ffb0c8" stroke={INK} strokeWidth={4} />
          <ellipse cx={-14} cy={prof - 4} rx={10} ry={5} fill="#fff" opacity={0.6} />
        </g>}
        {/* pelo nuevo que asoma */}
        {nuevo > 0 && <g><path d={`M0,${prof} L0,${prof - (prof + 60) * nuevo}`} stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d={`M0,${prof} L0,${prof - (prof + 60) * nuevo}`} stroke={PELO_B} strokeWidth={6} strokeLinecap="round" />
          <ellipse cx={0} cy={prof + 10} rx={34} ry={28} fill="#d0709a" stroke={INK} strokeWidth={5} /></g>}
        {/* el pelo (se puede soltar) */}
        {sale < 1 && <g transform={`translate(${dx},${dy}) rotate(${rot},0,0)`} opacity={1 - Math.max(0, sale - 0.7) / 0.3}>
          <path d={tallo} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <path d={tallo} fill="none" stroke={PELO} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M-2,-20 L${ondaX(0.5) - 2},${-largo * 0.5}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
          {reposo > 0.1 && <circle cx={0} cy={prof - 30} r={16 * reposo} fill="#fff6e8" stroke={INK} strokeWidth={4} />}
          {fiesta && <g transform={`translate(${ondaX(1)},${-largo - 4}) rotate(${Math.sin(f / 6 + seed) * 12})`}>
            <path d="M-22,0 L0,-58 L22,0 Z" fill={['#ffd23f', '#6ec8ff', '#ff9ab0'][seed % 3]} stroke={INK} strokeWidth={4} />
            <circle cx={0} cy={-60} r={8} fill="#fff" stroke={INK} strokeWidth={3} />
          </g>}
        </g>}
      </g>
    );
  };

/** Cinta amarilla de escena del crimen (sin texto: rayas negras) */
const Cinta: React.FC<{ x0: number; y0: number; x1: number; y1: number; t?: number }> = ({ x0, y0, x1, y1, t = 1 }) => {
  const xe = x0 + (x1 - x0) * t, ye = y0 + (y1 - y0) * t;
  return (
    <g>
      <line x1={x0} y1={y0} x2={xe} y2={ye} stroke={INK} strokeWidth={66} strokeLinecap="butt" />
      <line x1={x0} y1={y0} x2={xe} y2={ye} stroke="#ffd23f" strokeWidth={54} />
      <line x1={x0} y1={y0} x2={xe} y2={ye} stroke={INK} strokeWidth={30} strokeDasharray="30 46" />
    </g>
  );
};

/** Ícono de compartir */
const Compartir: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={80} fill="#3fb85a" {...P} />
    <circle cx={-28} cy={0} r={14} fill="#fff" /><circle cx={28} cy={-30} r={14} fill="#fff" /><circle cx={28} cy={30} r={14} fill="#fff" />
    <path d="M-28,0 L28,-30 M-28,0 L28,30" stroke="#fff" strokeWidth={8} />
  </g>
);

const Tache: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x},${y}) scale(${s})`} d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3a4a" strokeWidth={26} strokeLinecap="round" />
);

/** Lámina: fondo gris con cuadrícula + cámara */
const Lamina: React.FC<{ cx: number; cy: number; s: number; children: React.ReactNode }> = ({ cx, cy, s, children }) => (
  <Stage colores={FONDO_LAMINA} bokeh={false}>
    <Rejilla />
    <Cam cx={cx} cy={cy} s={s}>{children}</Cam>
    <Acabado />
  </Stage>
);

const SUP = 1000; // superficie de la piel en las láminas
const XS = [180, 330, 480, 630, 780, 930];

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué en el embarazo el pelo se ve espectacular… y después se cae a puñados?
  const f = useCurrentFrame();
  const despues = f > 96;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 20, 96, 110, 159], [900, 1040, 1040, 1000, 1000])} s={ip(f, [0, 20, 96, 110, 159], [1.7, 1.1, 1.15, 1.3, 1.35])}>
        <Sala piso={1640}>
          {!despues ? (
            <g>
              <Melena x={540} y={1320} s={0.85} v={1} brillo={pop(f, 30)} />
              <Persona r={CARO} x={540} y={1320} s={0.85} panza={1} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={abajoI}
                brazoD={{ e: [230, 60], m: [150, -170], mano: 'abierta' }} />
            </g>
          ) : (
            <g>
              <Persona r={CARO} x={540} y={1320} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', sudor: 1, mira: [0.7, -0.3] }} brazoI={abajoI}
                brazoD={{ e: [240, 40], m: [260, -120], mano: 'puño' }} />
              <Punado x={540 + 0.85 * 260} y={1320 + 0.85 * -150} s={0.9 * pop(f, 100)} />
              {Array.from({ length: 8 }).map((_, i) => <PeloSuelto key={i} x={420 + rnd(i) * 240} y={1000 + ((f - 96) * 5 + i * 60) % 600} r={f * 4 + i * 40} s={0.8} />)}
              <Impacto x={760} y={1190} t={(f - 100) / 16} r={110} c="#ffe08a" />
            </g>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // No es magia ni tu champú nuevo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 69], [1.05, 1.15])}>
        <Bano lavaboY={1500}>
          {/* varita mágica */}
          <g transform={`translate(330,1120) rotate(${-20 + Math.sin(f / 5) * 8}) scale(${pop(f, 0)})`}>
            <rect x={-12} y={-10} width={24} height={240} rx={10} fill="#2a2a38" {...P} strokeWidth={5} />
            <path d="M0,-90 L18,-34 L76,-30 L30,4 L46,60 L0,28 L-46,60 L-30,4 L-76,-30 L-18,-34 Z" fill="#ffd23f" {...P} strokeWidth={5} />
          </g>
          {/* champú */}
          <g transform={`translate(760,1150) scale(${pop(f, 18)})`}>
            <rect x={-80} y={-150} width={160} height={290} rx={40} fill="#9ad8f0" {...P} />
            <rect x={-30} y={-210} width={60} height={64} rx={10} fill="#ff9ab0" {...P} strokeWidth={5} />
            <rect x={-56} y={-70} width={112} height={110} rx={16} fill="#fff" stroke={INK} strokeWidth={4} />
            <path d="M-30,-20 Q0,-60 30,-20 Q0,20 -30,-20 Z" fill="#7ed957" stroke={INK} strokeWidth={3} />
            <ellipse cx={-40} cy={-110} rx={16} ry={30} fill="#fff" opacity={0.6} />
          </g>
          <g opacity={pop(f, 30)}><Tache x={330} y={1160} s={0.9} /></g>
          <g opacity={pop(f, 48)}><Tache x={760} y={1150} s={0.9} /></g>
        </Bano>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Durante el embarazo, los estrógenos dejan cada pelo más tiempo en su etapa de crecimiento,
  const f = useCurrentFrame();
  const crece = ip(f, [30, 140], [180, 420]);
  return (
    <Lamina cx={540} cy={ip(f, [0, 156], [1080, 1040])} s={ip(f, [0, 156], [1.0, 1.06])}>
      <CortePiel y0={SUP} y1={1700} vaso={[880, 1560]} />
      {XS.map((x, i) => <Foliculo key={i} x={x} sup={SUP} largo={crece + (i % 3) * 30} seed={i} />)}
      {[0, 1, 2].map((i) => <Hormona key={i} x={260 + i * 280} y={1440 + Math.sin(f / 8 + i) * 12} s={0.75 * pop(f, 8 + i * 8)} c={ESTRO} acc="corona" ojos="feliz" boca="grande" baila={0.6} seed={i} />)}
      <Callout x={480} y={SUP - 300} tx={560} ty={620} t="Crecimiento" o={pop(f, 40)} />
      <Callout x={540} y={1440} tx={620} ty={1610} t="Estrógenos" o={pop(f, 20)} />
    </Lamina>
  );
};

const P4: React.FC = () => { // así que casi no se cae el que normalmente perderías cada día.
  const f = useCurrentFrame();
  const jala = Math.abs(Math.sin(f / 6)) * 0.18;
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 113], [1.05, 1.12])}>
      <CortePiel y0={SUP} y1={1700} vaso={[880, 1560]} />
      {XS.map((x, i) => <Foliculo key={i} x={x} sup={SUP} largo={360 + (i % 3) * 30} seed={i} reposo={i === 2 || i === 4 ? 0.6 : 0} sale={i === 2 || i === 4 ? jala : 0} />)}
      {[480, 780].map((x, i) => <Hormona key={i} x={x} y={SUP + 160} s={0.6 * pop(f, 10 + i * 10)} c={ESTRO} acc="casco" ojos="enojo" boca="grande" brazos={[-70, -70]} seed={i} />)}
      <Callout x={480} y={SUP - 200} tx={600} ty={560} t="Se queda" o={pop(f, 30)} />
    </Lamina>
  );
};

const P5: React.FC = () => { // Tu melena se llena de invitados que debieron irse hace meses,
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1040} s={ip(f, [0, 107], [1.1, 1.0])}>
      <CortePiel y0={SUP} y1={1700} vaso={[880, 1560]} />
      {Array.from({ length: 11 }).map((_, i) => <Foliculo key={i} x={120 + i * 84} sup={SUP} largo={330 + (i % 4) * 40} seed={i} fiesta={pop(f, 10 + i * 4) > 0.5} />)}
      {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={100 + rnd(i) * 880} y={520 + ((f * 4 + i * 37) % 420)} width={14} height={8} fill={['#ffd23f', '#6ec8ff', '#ff9ab0', '#7ed957'][i % 4]} transform={`rotate(${f * 6 + i * 30},${100 + rnd(i) * 880},${520 + ((f * 4 + i * 37) % 420)})`} />)}
      <Callout x={540} y={SUP - 360} tx={300} ty={1580} t="Pelos que no se van" o={pop(f, 30)} s={0.9} />
    </Lamina>
  );
};

const P6: React.FC = () => { // y por eso se ve más abundante y brillante.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 81], [1040, 1000])} s={ip(f, [0, 81], [1.15, 1.3])}>
        <Sala piso={1640}>
          <Melena x={540} y={1320} s={0.85} v={1.2} brillo={1} />
          <Persona r={CARO} x={540} y={1320} s={0.85} panza={1} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI}
            brazoD={{ e: [230, 40], m: [180, -150], mano: 'abierta' }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Pero cuando nace el bebé, las hormonas bajan de golpe.
  const f = useCurrentFrame();
  const cae = lin(f, [40, 70], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 104], [1.0, 1.08])}>
        <Sala piso={1640}>
          <Persona r={CARO} x={360} y={1340} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.6, 0.6] }}
            brazoI={{ e: [-200, 230], m: [40, 300], mano: 'abierta' }} brazoD={{ e: [200, 230], m: [60, 260], mano: 'abierta' }} />
          <Bebe x={380} y={1560} s={0.55 * pop(f, 0)} r={-70} />
          {[0, 1, 2].map((i) => {
            const y = 780 + cae * (760 - i * 30);
            return <Hormona key={i} x={700 + i * 120} y={y} s={0.6} c={ESTRO} acc="corona" ojos={cae > 0.3 ? 'susto' : 'feliz'} boca={cae > 0.3 ? 'o' : 'sonrisa'} rot={cae * 40 * (i % 2 ? 1 : -1)} seed={i} />;
          })}
          <Impacto x={820} y={1540} t={(f - 70) / 16} r={150} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Todos esos pelos retenidos reciben el aviso al mismo tiempo y entran en modo caída.
  const f = useCurrentFrame();
  const aviso = pop(f, 10);
  const sale = lin(f, [80, 140], [0, 1]);
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 156], [1.02, 1.1])}>
      <CortePiel y0={SUP} y1={1700} vaso={[880, 1560]} />
      {XS.map((x, i) => <Foliculo key={i} x={x} sup={SUP} largo={360 + (i % 3) * 30} seed={i} reposo={lin(f, [30, 80], [0, 1])} sale={sale} />)}
      {/* campana de aviso */}
      <g transform={`translate(540,560) rotate(${Math.sin(f / 2) * 18 * aviso}) scale(${aviso})`}>
        <path d="M-70,40 Q-70,-70 0,-80 Q70,-70 70,40 L90,60 L-90,60 Z" fill="#ffd23f" {...P} />
        <circle cx={0} cy={76} r={18} fill="#ffd23f" {...P} strokeWidth={5} />
        <ellipse cx={-30} cy={-30} rx={14} ry={24} fill="#fff" opacity={0.6} />
      </g>
      <Impacto x={540} y={560} t={(f % 30) / 30} r={110} c="#ffe08a" />
      <Callout x={330} y={SUP + 170} tx={150} ty={1600} t="Fase de caída" o={pop(f, 60)} s={0.9} />
    </Lamina>
  );
};

const P9: React.FC = () => { // Por eso, entre dos y cuatro meses después,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 87], [1.0, 1.08])}>
        <Sala piso={1640}>
          <CalendarioPared x={540} y={1100} s={1.3} hojas={lin(f, [10, 80], [0, 3])} />
        </Sala>
      </Cam>
      <Cifra x={540} y={720} texto="2 - 4 meses" s={0.6 * pop(f, 20)} />
    </Stage>
  );
};

const P10: React.FC = () => { // la ducha, el cepillo y la almohada parecen escena del crimen.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 90 && f < 110 ? 5 : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 130], [1.0, 1.08])}>
        <Bano lavaboY={1520}>
          {/* coladera de la ducha con pelo */}
          <g transform={`translate(230,1640) scale(${pop(f, 0)})`}>
            <ellipse rx={110} ry={40} fill="#8a8aa0" {...P} />
            {Array.from({ length: 6 }).map((_, i) => <PeloSuelto key={i} x={-60 + i * 24} y={-6 + (i % 2) * 10} r={i * 30} s={0.9} />)}
          </g>
          {/* cepillo */}
          <g transform={`translate(560,1420) rotate(-15) scale(${pop(f, 20)})`}>
            <rect x={-150} y={-20} width={170} height={40} rx={18} fill="#c89060" {...P} strokeWidth={5} />
            <ellipse cx={80} cy={0} rx={90} ry={60} fill="#c89060" {...P} strokeWidth={5} />
            {Array.from({ length: 10 }).map((_, i) => <PeloSuelto key={i} x={40 + (i % 5) * 22} y={-30 + Math.floor(i / 5) * 40} r={i * 36} s={0.8} />)}
          </g>
          {/* almohada */}
          <g transform={`translate(860,1300) scale(${pop(f, 40)})`}>
            <path d="M-150,-70 Q0,-100 150,-70 Q170,0 150,70 Q0,100 -150,70 Q-170,0 -150,-70 Z" fill="#f4f6f8" {...P} />
            {Array.from({ length: 8 }).map((_, i) => <PeloSuelto key={i} x={-90 + (i % 4) * 60} y={-30 + Math.floor(i / 4) * 50} r={i * 45} s={0.8} />)}
          </g>
          <Cinta x0={-100} y0={1180} x1={1180} y1={1480} t={lin(f, [70, 100], [0, 1])} />
          <Impacto x={540} y={1330} t={(f - 100) / 16} r={180} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Tranquila: no te estás quedando calva.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 78], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Persona r={CARO} x={330} y={1380} s={0.78} cabeza={{ boca: f > 40 ? 'sonrisa' : 'ondulada', cejas: f > 40 ? 'arriba' : 'preocupado' }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={770} y={1370} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-230, 40], m: [-300, -40 + Math.sin(f / 4) * 20], mano: 'abierta' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Es temporal, se llama efluvio telógeno, y el pelo vuelve a su ritmo en unos meses.
  const f = useCurrentFrame();
  const nuevo = lin(f, [80, 150], [0.1, 1]);
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 163], [1.05, 1.1])}>
      <CortePiel y0={SUP} y1={1700} vaso={[880, 1560]} />
      {XS.map((x, i) => <Foliculo key={i} x={x} sup={SUP} largo={300} seed={i} reposo={1 - nuevo * 0.9} sale={1} nuevo={nuevo} />)}
      {Array.from({ length: 5 }).map((_, i) => <PeloSuelto key={i} x={200 + i * 170} y={700 + ((f * 3 + i * 50) % 260)} r={f * 3 + i * 50} />)}
      <Callout x={330} y={SUP + 220} tx={160} ty={1600} t="Efluvio telógeno" o={pop(f, 20) * (1 - lin(f, [90, 100], [0, 1]))} s={0.9} />
      <Callout x={630} y={SUP + 60} tx={700} ty={600} t="Pelo nuevo" o={lin(f, [100, 110], [0, 1])} />
    </Lamina>
  );
};

const P13: React.FC = () => { // Eso sí, si la caída sigue intensa después de seis meses, toca revisión.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 157], [1.0, 1.1])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={540} y={1380} s={0.85} cabeza={{ boca: f > 100 ? 'sonrisa' : 'plana', cejas: 'arriba', mira: [0, 0] }}
            brazoI={{ e: [-230, 40], m: [-200, -170], mano: 'señala', rot: -10 }} brazoD={f > 100 ? { e: [230, 40], m: [310, -40], mano: 'abierta' } : abajoD} />
        </Consultorio>
      </Cam>
      {f > 30 && <Cifra x={540} y={720} texto="+6 meses" s={0.6 * pop(f, 30)} />}
    </Stage>
  );
};

const P14: React.FC = () => { // Compártelo con esa mamá que está contando pelos en la almohada.
  const f = useCurrentFrame();
  const guino = f > 60;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60, 146], [1120, 1040, 1020])} s={ip(f, [0, 60, 146], [1.0, 1.2, 1.25])}>
        <Recamara hora={3} camaY={1500}>
          <g transform="translate(540,1460)">
            <path d="M-170,-60 Q0,-90 170,-60 Q190,0 170,60 Q0,90 -170,60 Q-190,0 -170,-60 Z" fill="#f4f6f8" {...P} />
            {Array.from({ length: 7 }).map((_, i) => <PeloSuelto key={i} x={-110 + i * 36} y={-14 + (i % 2) * 24} r={i * 40} s={0.8} />)}
          </g>
          <Persona r={CARO_BATA} x={540} y={1260} s={0.8} cabeza={{ boca: guino ? 'sonrisa' : 'plana', cejas: guino ? 'picaro' : 'preocupado', ojoGuino: guino, mira: guino ? [0, 0] : [0, 1] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'señala', rot: -10 } : { e: [200, 220], m: [60, 300], mano: 'señala' }} />
          <Compartir x={860} y={860} s={0.9 * pop(f, 70)} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [161, P2, 'barrido'], [230, P3, 'zoom'], [386, P4, 'fundido'], [499, P5, 'destello'], [606, P6, 'zoom'],
  [687, P7, 'barrido'], [791, P8, 'zoom'], [947, P9, 'barrido'], [1034, P10, 'destello'], [1164, P11, 'barrido'],
  [1242, P12, 'zoom'], [1405, P13, 'barrido'], [1562, P14, 'destello'],
];
const CLAVES = ['espectacular', 'champú', 'estrógenos', 'cae', 'invitados', 'brillante', 'golpe', 'caída', 'meses', 'crimen', 'calva', 'telógeno', 'revisión', 'almohada'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
