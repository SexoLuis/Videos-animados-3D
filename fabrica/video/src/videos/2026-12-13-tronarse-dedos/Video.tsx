/**
 * ¿Tronarte los dedos te va a dar artritis? (2026-12-13, guion del usuario; tema de la lista negra permitido por pedido) — 54,6 s + remate
 * Estilo v6: <Realce> + <Caricatura>; explicación de la articulación en láminas caricaturescas (lib/Histologia.tsx).
 * Protagonista: El Godín (el que se truena todo). Don Chema hace de médico que se tronó una mano 50 años (Unger, 1998).
 * La Dra. Lupe explica: líquido sinovial, presión que baja y burbuja de gas (Kawchuk 2015); 215 radiografías (deWeber 2011).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Rejilla, Acabado, Callout, FONDO_LAMINA } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1694;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const CHEMA_DOC: Rasgos = { ...REPARTO.abuelo, ropa: 'bata', color: '#f4f6f8', colorS: '#d4dae2', color2: '#7a9ac8', extras: ['gafete'] };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const truena = { I: { e: [-160, 150] as [number, number], m: [-30, 120] as [number, number], mano: 'puño' as const }, D: { e: [160, 150] as [number, number], m: [30, 120] as [number, number], mano: 'puño' as const } };

// ---------- utilería propia ----------
/** Onomatopeya gráfica del «crac» (sin letras): estrella de impacto amarilla */
const Crac: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  if (t <= 0 || t >= 1) return null;
  const k = Math.sin(t * Math.PI);
  return (
    <g transform={`translate(${x},${y}) scale(${s * (0.6 + k * 0.6)}) rotate(${t * 20})`} opacity={k}>
      <path d="M0,-90 L20,-28 L86,-40 L36,8 L70,70 L4,34 L-40,84 L-30,20 L-92,-6 L-28,-30 Z" fill="#ffe08a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <Impacto x={0} y={0} t={t} r={90} c="#fff" />
    </g>
  );
};

/** Articulación del dedo en corte (lámina): dos falanges, cartílago, cápsula, líquido sinovial y burbuja de gas */
const Articulacion: React.FC<{ x: number; y: number; s?: number; sep?: number; burbuja?: number; liquido?: number; brillo?: number }> = ({ x, y, s = 1, sep = 0, burbuja = 0, liquido = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  const g = sep * 40; // separación de los huesos
  const hueso = (dir: number) => (
    <g transform={`translate(0,${dir * (g / 2)})`}>
      <path d={dir < 0 ? 'M-110,-620 L-110,-150 Q-140,-60 -80,-30 Q0,-10 80,-30 Q140,-60 110,-150 L110,-620 Z' : 'M-110,620 L-110,150 Q-150,60 -90,32 Q0,10 90,32 Q150,60 110,150 L110,620 Z'}
        fill="#f4ead8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* hueso esponjoso */}
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-70 + rnd(i + (dir > 0 ? 30 : 0)) * 140} cy={dir * (180 + rnd(i + 7 + (dir > 0 ? 30 : 0)) * 380)} r={10 + rnd(i) * 10} fill="#e2d2b6" />)}
      {/* cartílago */}
      <path d={dir < 0 ? 'M-112,-90 Q-130,-50 -80,-30 Q0,-10 80,-30 Q130,-50 112,-90 Q0,-60 -112,-90 Z' : 'M-112,90 Q-130,50 -80,30 Q0,10 80,30 Q130,50 112,90 Q0,60 -112,90 Z'}
        fill="#9ad8f0" stroke={INK} strokeWidth={5} />
      <path d={`M-90,${dir * -560} L-90,${dir * -220}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} transform={dir > 0 ? 'scale(1,-1)' : ''} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* cápsula y líquido sinovial */}
      <path d={`M-160,${-200 - g / 2} Q-230,0 -160,${200 + g / 2} L160,${200 + g / 2} Q230,0 160,${-200 - g / 2} Z`} fill="#fff2b8" fillOpacity={0.55 * liquido + 0.2} stroke={INK} strokeWidth={6} strokeDasharray="22 12" />
      {brillo > 0 && <path d={`M-170,-120 Q-210,0 -170,120`} fill="none" stroke="#ffd23f" strokeWidth={20} opacity={0.5 * brillo * (0.6 + 0.4 * Math.sin(f / 4))} />}
      {hueso(-1)}
      {hueso(1)}
      {/* burbuja de gas */}
      {burbuja > 0 && (
        <g transform={`scale(${burbuja})`}>
          <ellipse cx={0} cy={0} rx={70} ry={Math.max(8, 16 + g / 2)} fill="#e8f6ff" stroke={INK} strokeWidth={5} />
          <ellipse cx={-24} cy={-4} rx={16} ry={5} fill="#fff" />
        </g>
      )}
    </g>
  );
};

/** Manómetro de presión (sin números) */
const Presion: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={90} fill="#f4f6f8" {...P} />
    <path d="M-62,40 A75,75 0 1 1 62,40" fill="none" stroke="#c8ccd8" strokeWidth={14} />
    <path d="M-62,40 A75,75 0 0 1 -72,-10" fill="none" stroke="#3fb85a" strokeWidth={14} />
    <path d="M62,40 A75,75 0 0 0 72,-10" fill="none" stroke="#ff3a4a" strokeWidth={14} />
    <g transform={`rotate(${-120 + v * 240})`}><path d="M-6,0 L0,-66 L6,0 Z" fill={INK} /></g>
    <circle r={10} fill={INK} />
  </g>
);

/** Bisagra con aceitera */
const Bisagra: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 8) * 25;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-130} y={-60} width={120} height={120} rx={10} fill="#c8ccd8" {...P} />
      <g transform={`rotate(${a},0,0)`}><rect x={10} y={-60} width={120} height={120} rx={10} fill="#b0b4c0" {...P} /></g>
      <rect x={-14} y={-80} width={28} height={160} rx={12} fill="#8a8aa0" {...P} strokeWidth={5} />
      <g transform="translate(-40,-200) rotate(30)">
        <path d="M-50,0 L50,0 L40,90 L-40,90 Z" fill="#e8453a" {...P} strokeWidth={5} />
        <path d="M40,20 L120,-30" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      </g>
      <path d={`M60,${-150 + ((f * 4) % 90)} q8,10 0,18 q-8,-8 0,-18 Z`} fill="#ffd23f" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** Radiografía de una mano (sin texto) */
const RadioMano: React.FC<{ x: number; y: number; s?: number; ok?: number }> = ({ x, y, s = 1, ok = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={16} fill="#162238" {...P} />
    <ellipse cx={0} cy={110} rx={80} ry={60} fill="#dfe8f4" opacity={0.6} />
    {[-66, -24, 18, 58].map((dx, i) => (
      <g key={i}>
        {[0, 1, 2].map((k) => <rect key={k} x={dx - 11} y={40 - (k + 1) * 62 + (i === 0 || i === 3 ? 22 : 0)} width={22} height={52} rx={10} fill="#eaf2fc" opacity={0.85} />)}
      </g>
    ))}
    <rect x={-112} y={40} width={22} height={70} rx={10} fill="#eaf2fc" opacity={0.85} transform="rotate(-35,-100,80)" />
    {ok > 0 && <g transform={`translate(100,-150) scale(${ok})`}><circle r={40} fill="#3fb85a" stroke={INK} strokeWidth={5} /><path d="M-18,0 L-4,16 L20,-14" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </g>
);

/** Mano grande con un dedo hinchado */
const ManoHinchada: React.FC<{ x: number; y: number; s?: number; h?: number }> = ({ x, y, s = 1, h = 0 }) => {
  const f = useCurrentFrame();
  const piel = '#f1b38a', pielS = '#dc9670';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-170,120 Q-190,-40 -120,-80 L130,-80 Q190,-40 170,120 Q120,260 0,260 Q-120,260 -170,120 Z" fill={piel} {...P} />
      {[-120, -40, 40, 120].map((dx, i) => {
        const hinchado = i === 2 ? h : 0;
        return (
          <g key={i}>
            <rect x={dx - 32 - hinchado * 14} y={-330 + (i === 0 || i === 3 ? 40 : 0)} width={64 + hinchado * 28} height={270} rx={32 + hinchado * 14}
              fill={hinchado > 0.3 ? '#f08a70' : piel} {...P} />
            <path d={`M${dx - 20},${-200 + (i === 0 || i === 3 ? 40 : 0)} q20,10 40,0`} fill="none" stroke={pielS} strokeWidth={5} />
            <rect x={dx - 18} y={-320 + (i === 0 || i === 3 ? 40 : 0)} width={36} height={40} rx={14} fill="#f8d8c8" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      <path d="M-170,60 Q-280,0 -270,-90 Q-230,-110 -200,-50 Q-180,0 -150,10" fill={piel} {...P} />
      {h > 0.5 && [0, 1, 2].map((k) => <path key={k} d={`M${40 + (k - 1) * 70},-380 l10,-30 l10,30`} fill="none" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" transform={`translate(0,${-Math.abs(Math.sin(f / 4 + k)) * 14})`} />)}
    </g>
  );
};

/** Lámina de fondo gris con cuadrícula */
const Lamina: React.FC<{ cx: number; cy: number; s: number; children: React.ReactNode }> = ({ cx, cy, s, children }) => (
  <Stage colores={FONDO_LAMINA} bokeh={false}>
    <Rejilla />
    <Cam cx={cx} cy={cy} s={s}>{children}</Cam>
    <Acabado />
  </Stage>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Tronarte los dedos te va a dar artritis?
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 20, 80], [1180, 1060, 1040])} s={ip(f, [0, 20, 80], [1.8, 1.15, 1.2])}>
        <Oficina>
          <Persona r={GODIN} x={540} y={1260} s={0.88} cabeza={{ boca: f > 30 ? 'sonrisa' : 'dientes', cejas: 'picaro', parpado: f < 30 ? 0.4 : 0 }} brazoI={truena.I} brazoD={truena.D} />
          <Crac x={540} y={1340} t={(f - 18) / 22} s={1.1} />
          <Crac x={420} y={1250} t={(f - 40) / 22} s={0.7} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Un médico se tronó solo una mano durante 50 años para
  const f = useCurrentFrame();
  const anios = Math.round(lin(f, [20, 120], [0, 50]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 140], [1.0, 1.08])}>
        <Consultorio piso={1640}>
          <Persona r={CHEMA_DOC} x={540} y={1340} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.7, 0.2] }}
            brazoI={{ e: [-230, 80], m: [-150, -40 + Math.sin(f / 3) * 10], mano: 'puño' }} brazoD={abajoD} />
          {f % 30 < 12 && <Crac x={360} y={1280} t={(f % 30) / 12} s={0.55} />}
          {/* hojas de calendario que vuelan */}
          {Array.from({ length: 6 }).map((_, i) => { const t = ((f / 40 + i / 6) % 1); return <rect key={i} x={760 + t * 200} y={900 - t * 200 + i * 20} width={70} height={80} rx={6} fill="#fff" stroke={INK} strokeWidth={4} transform={`rotate(${t * 180 + i * 30},${795 + t * 200},${940 - t * 200})`} opacity={1 - t} />; })}
        </Consultorio>
      </Cam>
      {f > 15 && <Cifra x={540} y={720} texto={`${anios} años`} s={0.6 * pop(f, 15)} />}
    </Stage>
  );
};

const P3: React.FC = () => { // comprobarlo… y ninguna de las dos tuvo artritis.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 115], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          <RadioMano x={330} y={960} s={0.9 * pop(f, 5)} ok={pop(f, 60)} />
          <RadioMano x={750} y={960} s={0.9 * pop(f, 15)} ok={pop(f, 75)} />
          <Persona r={CHEMA_DOC} x={540} y={1460} s={0.72} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.6] }}
            brazoI={{ e: [-230, 40], m: [-200, -150], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [200, -150], mano: 'abierta' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Ese «crac» no es un hueso rompiéndose ni rozando contra otro.
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 105], [1.0, 1.06])}>
      <Articulacion x={540} y={1060} s={0.85} sep={0} />
      {/* hueso roto tachado y huesos rozando tachados */}
      <g transform={`translate(250,760) scale(${pop(f, 20)})`}>
        <path d="M-60,-20 L-10,-20 L0,-40 L10,-10 L60,-20 L60,20 L-60,20 Z" fill="#f4ead8" stroke={INK} strokeWidth={5} />
        <path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke="#ff3a4a" strokeWidth={16} strokeLinecap="round" opacity={f > 45 ? 1 : 0} />
      </g>
      <g transform={`translate(830,760) scale(${pop(f, 50)})`}>
        <rect x={-70} y={-40} width={60} height={80} rx={20} fill="#f4ead8" stroke={INK} strokeWidth={5} transform={`translate(${Math.sin(f / 2) * 6},0)`} />
        <rect x={10} y={-40} width={60} height={80} rx={20} fill="#f4ead8" stroke={INK} strokeWidth={5} />
        <path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3a4a" strokeWidth={16} strokeLinecap="round" opacity={f > 80 ? 1 : 0} />
      </g>
      <Callout x={540} y={1060 - 300} tx={620} ty={560} t="Hueso" o={pop(f, 8)} />
    </Lamina>
  );
};

const P5: React.FC = () => { // Dentro de la articulación hay un líquido que lubrica, como el aceite de una bisagra.
  const f = useCurrentFrame();
  const bis = f > 90;
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 90, 181], [1.0, 1.05, 1.0])}>
      <Articulacion x={bis ? 380 : 540} y={1060} s={bis ? 0.6 : 0.85} brillo={ip(f, [10, 40], [0, 1])} />
      <Callout x={540 - 175} y={1060} tx={260} ty={640} t="Líquido sinovial" o={bis ? 0 : pop(f, 20)} />
      <Callout x={540 + 110} y={1060 - 75} tx={800} ty={1440} t="Cartílago" o={bis ? 0 : pop(f, 40)} />
      {bis && <Bisagra x={780} y={1060} s={1.0 * pop(f, 90)} />}
    </Lamina>
  );
};

const P6: React.FC = () => { // Al estirar el dedo, la presión baja y se forma de golpe una burbuja de gas. Ese es el sonido.
  const f = useCurrentFrame();
  const sep = ip(f, [5, 60], [0, 1]);
  const burbuja = pop(f, 85, 8, 220);
  const [sx, sy] = shake(f, f > 85 && f < 100 ? 8 : 0);
  return (
    <Lamina cx={540 + sx} cy={1060 + sy} s={ip(f, [0, 85, 120], [1.0, 1.0, 1.18])}>
      <Articulacion x={540} y={1060} s={0.85} sep={sep} burbuja={burbuja} />
      <Presion x={880} y={720} v={ip(f, [30, 80], [0.8, 0.15])} s={0.9 * pop(f, 25)} />
      <Impacto x={540} y={1060} t={(f - 85) / 18} r={220} c="#ffe08a" />
      {f > 118 && [0, 1, 2].map((k) => <path key={k} d={`M${720 + k * 40},${1000 - k * 10} q30,60 0,120`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8 - ((f / 6 + k) % 1) * 0.7} />)}
      <Callout x={540} y={1060} tx={640} ty={1460} t="Burbuja de gas" o={pop(f, 95)} />
      <Callout x={880} y={720} tx={820} ty={560} t="Presión" o={pop(f, 35)} s={0.9} />
    </Lamina>
  );
};

const P7: React.FC = () => { // Por eso no puedes tronarlo dos veces seguidas: la burbuja tarda unos minutos en volver a formarse, y hasta entonces no hay crac que valga.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 255], [1.05, 1.15])}>
        <Oficina>
          <Persona r={GODIN} x={430} y={1260} s={0.85} cabeza={{ boca: f > 120 ? 'triste' : 'dientes', cejas: 'preocupado', sudor: f > 120 ? 1 : 0, parpado: 0.2 }} brazoI={truena.I} brazoD={truena.D} inclina={Math.sin(f / 5) * 4} />
          <Reloj x={820} y={860} r={120} hora={2 + f / 25} />
          {f > 60 && <g transform={`translate(820,1110) scale(${pop(f, 60)})`}>
            <circle r={44} fill="#e8f6ff" stroke={INK} strokeWidth={5} strokeDasharray="10 8" opacity={0.6} />
            <path d="M-50,-50 L50,50 M50,-50 L-50,50" stroke="#ff3a4a" strokeWidth={12} strokeLinecap="round" />
          </g>}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P7b: React.FC = () => { // la burbuja tarda unos minutos en volver a formarse, y hasta entonces no hay crac que valga.
  const f = useCurrentFrame();
  const b = ip(f, [0, 30, 160], [1, 0.05, 0.6]);
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 168], [1.0, 1.08])}>
      <Articulacion x={420} y={1080} s={0.7} sep={0.4} burbuja={b} />
      <Reloj x={830} y={820} r={110} hora={2 + f / 20} />
      <Callout x={420} y={1080} tx={240} ty={1440} t="Burbuja" o={pop(f, 10)} />
      {f > 40 && f < 140 && <path d="M740,1150 L920,1330 M920,1150 L740,1330" stroke="#ff3a4a" strokeWidth={18} strokeLinecap="round" opacity={0.9} />}
    </Lamina>
  );
};

const P8a: React.FC = () => { // Y no es solo la anécdota del médico:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 65], [1.15, 1.25])}>
        <Consultorio piso={1640}>
          <Persona r={CHEMA_DOC} x={540} y={1320} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.5, 0] }}
            brazoI={{ e: [-230, 80], m: [-150, -40], mano: 'puño' }} brazoD={{ e: [230, 60], m: [280, -40], mano: 'abierta' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y no es solo la anécdota del médico: estudios con radiografías de más de 200 personas no encontraron más artrosis en quienes se truenan los dedos, ni siquiera tras años de hábito.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [10, 80], [0, 200]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 208], [1.0, 1.1])}>
        <Consultorio piso={1640}>
          {/* negatoscopio con radiografías */}
          <rect x={120} y={800} width={840} height={420} rx={20} fill="#3a3a48" {...P} />
          {[0, 1, 2].map((i) => <RadioMano key={i} x={260 + i * 280} y={1010} s={0.85 * pop(f, 5 + i * 8)} ok={pop(f, 150 + i * 12)} />)}
          <Persona r={LUPE} x={540} y={1500} s={0.7} cabeza={{ boca: f > 150 ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [0, -0.8] }}
            brazoI={{ e: [-220, 40], m: [-200, -150], mano: 'señala', rot: -10 }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      {f > 8 && <Cifra x={540} y={720} texto={`+${n}`} s={0.65 * pop(f, 8)} />}
    </Stage>
  );
};

const P8b: React.FC = () => { // ni siquiera tras años de hábito.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.05, 1.12])}>
        <Oficina>
          <Persona r={{ ...GODIN, pelo: '#b8b8c0', peloBrillo: '#dcdce4', arrugas: true }} x={420} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={truena.I} brazoD={truena.D} />
          <RadioMano x={830} y={900} s={0.75 * pop(f, 5)} ok={pop(f, 25)} />
          <Crac x={420} y={1340} t={(f - 10) / 20} s={0.8} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Eso sí, si duele o se hincha, eso ya es otra historia y toca revisión.
  const f = useCurrentFrame();
  const rev = f > 85;
  return (
    <Stage fondo={rev ? 'verdoso' : 'calor'} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 169], [1.0, 1.08])}>
        {!rev ? (
          <Oficina>
            <ManoHinchada x={540} y={1260} s={1.1} h={ip(f, [10, 50], [0, 1])} />
          </Oficina>
        ) : (
          <Consultorio piso={1640}>
            <Persona r={GODIN} x={330} y={1360} s={0.75} cabeza={{ boca: 'triste', cejas: 'preocupado' }} brazoI={abajoI} brazoD={{ e: [220, 100], m: [260, -20], mano: 'abierta' }} />
            <Persona r={LUPE} x={790} y={1360} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, 0], mano: 'abierta' }} brazoD={abajoD} />
          </Consultorio>
        )}
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Compártelo con ese amigo que se truena hasta el cuello.
  const f = useCurrentFrame();
  const gira = f > 50 && f < 75 ? Math.sin((f - 50) / 3) * 18 : 0;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40, 144], [1100, 1020, 1000])} s={ip(f, [0, 40, 144], [1.0, 1.25, 1.3])}>
        <Oficina>
          <Persona r={GODIN} x={540} y={1290} s={0.88} inclina={gira} cabeza={{ boca: f > 75 ? 'sonrisa' : 'dientes', cejas: f > 75 ? 'picaro' : 'normal', parpado: f > 50 && f < 75 ? 0.6 : 0, ojoGuino: f > 85 }}
            brazoI={{ e: [-200, 40], m: [-120, -150], mano: 'abierta' }} brazoD={{ e: [200, 40], m: [120, -150], mano: 'abierta' }} />
          <Crac x={540} y={1090} t={(f - 55) / 20} s={0.9} />
          <g transform={`translate(860,820) scale(${pop(f, 20)})`}>
            <circle r={80} fill="#3fb85a" {...P} />
            <circle cx={-28} cy={0} r={14} fill="#fff" /><circle cx={28} cy={-30} r={14} fill="#fff" /><circle cx={28} cy={30} r={14} fill="#fff" />
            <path d="M-28,0 L28,-30 M-28,0 L28,30" stroke="#fff" strokeWidth={8} />
          </g>
        </Oficina>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada frase (alineación por energía)
const PLANOS: PlanoDef[] = [
  [0, P1], [80, P2, 'barrido'], [220, P3, 'destello'], [335, P4, 'zoom'], [440, P5, 'iris'], [621, P6, 'zoom'],
  [790, P7, 'barrido'], [877, P7b, 'zoom'], [1045, P8a, 'barrido'], [1109, P8, 'iris'], [1317, P8b, 'fundido'], [1381, P9, 'empuje'], [1550, P10, 'destello'],
];
const CLAVES = ['artritis', 'médico', 'ninguna', 'crac', 'líquido', 'burbuja', 'seguidas', 'radiografías', 'hincha', 'cuello'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
