/**
 * Ayunar tres días puede ponerte ansioso y triste (2026-12-14, tarea diaria) — 44 s + remate
 * Receta «ilustrativa»: 26 planos de 1-3 s, cada trozo de frase ilustrado, escenarios propios (cocina de Leo,
 * gasolinera del cerebro, laboratorio, sala de resonancia, consultorio, taller mecánico) e infografías a color
 * (cuadrícula de 100, almacén de azúcar del hígado, fábrica de cetonas, bidón de emergencia, neuronas con mensajeros).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Leo (con la Dra. Lupe y Doña Rosa).
 * Fuente: Universidad de Münster, JAMA Psychiatry (dic-2026): ayuno de 48 y 72 h; hasta el 85 % con más ansiedad
 * o ánimo bajo a las 72 h; temporal.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Cocina, Laboratorio, CalendarioPared, Microscopio } from '../../lib/Lugares';
import { Reloj, Plato } from '../../lib/Escenarios';
import { Grasita } from '../../lib/Escenas2';
import { Higado } from '../../lib/Mujeres';
import { Ojitos, Boquita, Cerebro, Mensajero } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1374;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora, ROSA = REPARTO.abuela, GODIN = REPARTO.oficinista, CHEMA = REPARTO.abuelo, VALE = REPARTO.deportista;
void VALE;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const panza: Br = { e: [200, 220], m: [40, 260], mano: 'abierta' };

// ======================= utilería =======================
/** Medidor de combustible (v 1 lleno → 0 vacío) */
const Tanque: React.FC<{ x: number; y: number; v: number; s?: number; parpadea?: boolean }> = ({ x, y, v, s = 1, parpadea = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-150,60 A150,150 0 1 1 150,60 Z" fill="#2a2a38" {...P} />
      <path d="M-112,40 A118,118 0 0 1 -60,-80" fill="none" stroke="#ff3a4a" strokeWidth={22} />
      <path d="M-60,-80 A118,118 0 0 1 112,40" fill="none" stroke="#5a5a6a" strokeWidth={22} />
      <path d="M60,-80 A118,118 0 0 1 112,40" fill="none" stroke="#7ed957" strokeWidth={22} />
      <g transform={`rotate(${-70 + v * 140})`}><path d="M-8,20 L0,-110 L8,20 Z" fill="#ff7a3c" stroke={INK} strokeWidth={4} /></g>
      <circle r={16} fill="#c8ccd8" {...P} strokeWidth={4} />
      {/* bomba de gasolina (ícono) */}
      <g transform="translate(0,-30) scale(0.4)" opacity={parpadea && f % 16 < 8 ? 1 : 0.85}>
        <rect x={-40} y={-50} width={80} height={110} rx={10} fill={parpadea && f % 16 < 8 ? '#ff3a4a' : '#ffb03a'} {...P} />
        <rect x={-24} y={-34} width={48} height={30} rx={4} fill="#fff" />
        <path d="M40,-20 q30,0 30,30 l0,40" fill="none" stroke={INK} strokeWidth={10} />
      </g>
    </g>
  );
};

/** Bomba de gasolina con cara */
const Bomba: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-110} y={-300} width={220} height={400} rx={24} fill="#e8303a" {...P} />
    <rect x={-80} y={-260} width={160} height={110} rx={12} fill="#2a2a38" {...P} strokeWidth={5} />
    <rect x={-60} y={-240} width={120} height={70} rx={8} fill="#7ed957" opacity={0.8} />
    <Ojitos x={0} y={-60} sep={34} r={20} tipo="normal" piel="#e8303a" />
    <Boquita x={0} y={-10} tipo="sonrisa" w={18} />
    <rect x={-140} y={100} width={280} height={40} rx={10} fill="#8a8aa0" {...P} />
    <path d="M110,-160 q90,0 90,90 l0,160" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <rect x={180} y={80} width={40} height={70} rx={8} fill="#ffd23f" {...P} strokeWidth={5} />
  </g>
);

/** Cetona: gotita morada con ojitos */
const Cetona: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, seed = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 6}) scale(${s})`}>
      <path d="M0,-80 C40,-30 60,0 60,30 A60,60 0 0 1 -60,30 C-60,0 -40,-30 0,-80 Z" fill="#a86ae0" {...P} />
      <ellipse cx={-24} cy={0} rx={10} ry={18} fill="#fff" opacity={0.5} />
      <Ojitos y={24} sep={20} r={13} tipo={ojos} piel="#a86ae0" />
    </g>
  );
};

/** Cubito de azúcar con cara */
const Azucar: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-40,-30 L0,-50 L40,-30 L40,30 L0,50 L-40,30 Z" fill="#fffaf0" {...P} strokeWidth={5} />
    <path d="M-40,-30 L0,-10 L40,-30 M0,-10 L0,50" fill="none" stroke={INK} strokeWidth={4} />
    <circle cx={-14} cy={14} r={5} fill={INK} /><circle cx={14} cy={14} r={5} fill={INK} />
  </g>
);

/** Almacén (estante) del hígado: n cubitos de 12 */
const Almacen: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-200} y={-220} width={400} height={440} rx={16} fill="#8a5a34" {...P} />
    {[0, 1, 2].map((r) => <rect key={r} x={-180} y={-200 + r * 140} width={360} height={120} fill="#5a3a20" />)}
    {Array.from({ length: 12 }).map((_, i) => i < n && <Azucar key={i} x={-130 + (i % 4) * 87} y={-130 + Math.floor(i / 4) * 140} s={0.75} />)}
  </g>
);

/** Horno/fábrica de cetonas */
const Fabrica: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map((k) => { const p = ((f / 30 + k / 3) % 1); return <circle key={k} cx={100 + Math.sin(p * 6) * 10} cy={-260 - p * 200} r={24 + p * 30} fill="#c8c8d8" opacity={(1 - p) * 0.7 * on} />; })}
      <rect x={70} y={-280} width={60} height={120} fill="#8a8aa0" {...P} />
      <rect x={-180} y={-170} width={360} height={300} rx={20} fill="#6a7a9a" {...P} />
      <rect x={-130} y={-110} width={150} height={120} rx={14} fill="#2a2a38" {...P} strokeWidth={5} />
      <rect x={-118} y={-98} width={126} height={96} rx={10} fill={on > 0.5 ? (f % 10 < 5 ? '#ff7a3c' : '#ffb03a') : '#3a3a48'} />
      {Array.from({ length: 3 }).map((_, k) => <circle key={k} cx={100} cy={-80 + k * 50} r={14} fill={['#ff3a4a', '#ffd23f', '#7ed957'][k]} stroke={INK} strokeWidth={4} />)}
      <rect x={-200} y={130} width={400} height={30} rx={8} fill="#3a3a48" {...P} strokeWidth={5} />
    </g>
  );
};

/** Bidón de emergencia con sirena */
const Bidon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const on = f % 14 < 7;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {on && <path d="M0,-330 L-220,-560 L220,-560 Z" fill="#ff3a4a" opacity={0.18} />}
      <rect x={-34} y={-350} width={68} height={50} rx={14} fill={on ? '#ff3a4a' : '#a8202a'} {...P} />
      <rect x={-170} y={-300} width={340} height={420} rx={30} fill="#e8303a" {...P} />
      <rect x={-60} y={-340} width={120} height={50} rx={12} fill="#c8202a" {...P} strokeWidth={5} />
      <path d="M-130,-260 L130,100 M130,-260 L-130,100" stroke="#c8202a" strokeWidth={22} />
      <circle r={90} fill="#fffaf0" {...P} />
      <Cetona x={0} y={10} s={0.9} />
    </g>
  );
};

/** Neurona simple con cara */
const Neurona: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: 'feliz' | 'normal' | 'susto' | 'enojo' }> = ({ x, y, s = 1, c = '#6ec8ff', ojos = 'normal' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2; return <path key={k} d={`M0,0 Q${Math.cos(a + 0.4) * 90},${Math.sin(a + 0.4) * 90} ${Math.cos(a) * 150},${Math.sin(a) * 150}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />; })}
    {[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2; return <path key={'i' + k} d={`M0,0 Q${Math.cos(a + 0.4) * 90},${Math.sin(a + 0.4) * 90} ${Math.cos(a) * 150},${Math.sin(a) * 150}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" />; })}
    <circle r={80} fill={c} {...P} />
    <Ojitos y={-6} sep={26} r={16} tipo={ojos} piel={c} />
  </g>
);

/** Coche caricatura del cerebro (capó abierto, motor m) */
const Coche: React.FC<{ x: number; y: number; s?: number; capo?: number }> = ({ x, y, s = 1, capo = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-380,40 L-380,-60 Q-360,-100 -300,-110 L-180,-120 L-100,-230 L160,-230 L260,-120 L360,-100 Q400,-80 400,-20 L400,40 Z" fill="#3fb8a8" {...P} />
    <path d="M-80,-210 L140,-210 L220,-125 L-150,-125 Z" fill="#bfe3f5" {...P} strokeWidth={5} />
    <line x1={40} y1={-210} x2={40} y2={-125} stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${-capo * 35},-180,-120)`}><path d="M-380,-60 Q-360,-100 -300,-110 L-180,-120 L-180,-100 L-380,-50 Z" fill="#2f9a8a" {...P} /></g>
    {[-240, 250].map((cx) => <g key={cx}><circle cx={cx} cy={50} r={70} fill="#2a2a38" {...P} /><circle cx={cx} cy={50} r={30} fill="#c8ccd8" {...P} strokeWidth={4} /></g>)}
    <circle cx={385} cy={-50} r={16} fill="#ffd23f" {...P} strokeWidth={4} />
  </g>
);

/** Motor: bloque gris con ícono (azúcar o cetona) */
const Motor: React.FC<{ x: number; y: number; s?: number; tipo: 'azucar' | 'cetona'; r?: number }> = ({ x, y, s = 1, tipo, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-110} y={-80} width={220} height={160} rx={18} fill="#8a8aa0" {...P} />
      {[-60, 0, 60].map((cx) => <rect key={cx} x={cx - 18} y={-120 + (f % 8 < 4 && cx === 0 ? 6 : 0)} width={36} height={50} rx={8} fill="#5a5a6a" {...P} strokeWidth={4} />)}
      {tipo === 'azucar' ? <Azucar x={0} y={10} s={0.8} /> : <Cetona x={0} y={10} s={0.6} />}
    </g>
  );
};

/** Engrane */
const Engrane: React.FC<{ x: number; y: number; r: number; a: number; c?: string }> = ({ x, y, r, a, c = '#ffb03a' }) => (
  <g transform={`translate(${x},${y}) rotate(${a})`}>
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-r * 0.14} y={-r - 22} width={r * 0.28} height={40} rx={6} fill={c} {...P} strokeWidth={5} transform={`rotate(${i * 36})`} />)}
    <circle r={r} fill={c} {...P} />
    <circle r={r * 0.35} fill="#fffaf0" {...P} strokeWidth={5} />
  </g>
);

/** Teléfono con el «reto» (calendario con llama) */
const Tel: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={300} rx={24} fill="#2a2a38" {...P} />
    <rect x={-66} y={-128} width={132} height={250} rx={12} fill="#ffe8a0" />
    <path d="M0,-80 C30,-40 40,-20 30,10 Q0,40 -30,10 C-40,-20 -20,-40 0,-80 Z" fill="#ff7a3c" stroke={INK} strokeWidth={4} />
    <path d="M0,-30 C12,-10 14,0 8,14 Q0,22 -8,14 C-14,0 -6,-10 0,-30 Z" fill="#ffd23f" />
    <Cifra x={0} y={100} texto="72" s={0.3} />
  </g>
);

/** Nube de lluvia de tristeza */
const Nube: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-90 + i * 36} x2={-96 + i * 36} y1={40 + ((f * 6 + i * 23) % 120)} y2={70 + ((f * 6 + i * 23) % 120)} stroke="#6ec8ff" strokeWidth={8} strokeLinecap="round" />)}
      {[[-80, 0, 60], [-20, -30, 74], [50, -10, 66], [100, 14, 46]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#7a8aa0" {...P} />)}
      {[[-80, 0, 54], [-20, -30, 68], [50, -10, 60], [100, 14, 40]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r} fill="#8a9ab0" />)}
    </g>
  );
};

/** Taco */
const Taco: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-100,20 Q-100,-90 0,-90 Q100,-90 100,20 Z" fill="#f0c060" {...P} />
    <path d="M-80,-10 Q-60,-60 0,-66 Q60,-60 80,-10" fill="none" stroke="#5fae3a" strokeWidth={16} strokeLinecap="round" />
    <path d="M-70,-20 Q0,-50 70,-20" fill="none" stroke="#c8503a" strokeWidth={14} strokeLinecap="round" />
    <path d="M-100,20 L100,20" stroke={INK} strokeWidth={6} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Ayunar tres días
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 33], [1.2, 1.1])}>
        <Cocina>
          <CalendarioPared x={830} y={760} s={0.7} />
          <Plato x={300} y={1370} s={0.9} vacio />
          <Persona r={LEO} x={480} y={1180} s={0.86} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [1, -0.5] }} brazoI={abajoI} brazoD={{ e: [240, 40], m: [300, -140], mano: 'abierta' }} />
        </Cocina>
      </Cam>
      <Cifra x={830} y={680} texto="3" s={0.7 * pop(f, 4)} />
    </Stage>
  );
};

const P2: React.FC = () => { // puede ponerte ansioso
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 16 ? 6 : 0);
  const z = ip(f, [0, 16], [1.1, 3.2]);
  return (
    <Stage fondo="calor" bokeh={false}>
      {f < 16 ? (
        <Cam cx={480} cy={ip(f, [0, 16], [1080, 980])} s={z}>
          <Cocina><Persona r={LEO} x={480} y={1180} s={0.86} cabeza={{ boca: 'o', cejas: 'preocupado' }} brazoI={abajoI} brazoD={abajoD} /></Cocina>
        </Cam>
      ) : (
        <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [16, 44], [1.4, 1.0])}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#e88aa0" />
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={500 + rnd(i + 4) * 1300} r={40 + rnd(i + 2) * 60} fill="#f0a8b8" stroke="#d07088" strokeWidth={4} />)}
          <g transform={`translate(540,1100) scale(1.6) rotate(${Math.sin(f) * 3})`}><Cerebro ojos="susto" boca="o" /></g>
          {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 240},760 l20,-60 l20,60`} fill="none" stroke="#ff3a4a" strokeWidth={10} strokeLinecap="round" transform={`translate(0,${-Math.abs(Math.sin(f / 3 + k)) * 20})`} />)}
          <Impacto x={540} y={1100} t={(f - 16) / 14} r={300} c="#fff" />
        </Cam>
      )}
    </Stage>
  );
};

const P3: React.FC = () => { // y triste.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 35], [1.15, 1.25])}>
        <Cocina>
          <Persona r={LEO} x={480} y={1220} s={0.86} inclina={-8} cabeza={{ boca: 'triste', cejas: 'preocupado', parpado: 0.3, mira: [0, 0.8] }} brazoI={abajoI} brazoD={panza} />
          <Plato x={300} y={1370} s={0.9} vacio />
          <Nube x={480} y={760} s={1.0} o={pop(f, 2)} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Pero lo raro es que tu cerebro no se queja por hambre,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a5a', '#4a1808']}>
      <g transform={`translate(380,1050) scale(${1.1 * pop(f, 0)})`}><Cerebro ojos="normal" boca="plana" mira={[1, 0]} /></g>
      <BurbujaSueno x={790} y={760} s={0.8 * pop(f, 30)} desdeX={520} desdeY={900} o={pop(f, 30)}>
        <g transform="scale(0.7)"><Plato x={0} y={20} s={1} montaña={0.9} /></g>
      </BurbujaSueno>
      {f > 55 && <Tache x={860} y={700} s={pop(f, 55)} />}
      <Callout s={1.4} x={380} y={1000} tx={360} ty={1500} t="Cerebro" o={pop(f, 10)} />
    </Info>
  );
};

const P5: React.FC = () => { // se queja por combustible.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 68], [1.05, 1.15])}>
        <rect x={-400} y={-300} width={1880} height={1720} fill="#2a3a5a" />
        <rect x={-400} y={1420} width={1880} height={900} fill="#4a4a58" {...P} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-300 + i * 220} y={1600} width={120} height={20} fill="#ffd23f" />)}
        <path d="M-400,680 L1480,680 L1480,760 L-400,760 Z" fill="#e8303a" {...P} />
        {[100, 540, 980].map((x) => <rect key={x} x={x - 20} y={760} width={40} height={660} fill="#c8ccd8" {...P} />)}
        <Bomba x={800} y={1300} s={1.0} />
        <g transform={`translate(360,1120) scale(1.15)`}><Cerebro ojos="enojo" boca="grande" patas={1} /></g>
        <Tanque x={360} y={760} v={ip(f, [0, 30], [0.3, 0])} s={0.75} parpadea />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Un estudio de la Universidad de Münster
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.05, 1.15])}>
        <Laboratorio>
          <Microscopio x={820} y={1240} s={0.9} />
          <Persona r={LUPE} x={420} y={1200} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [240, 60], m: [320, -60], mano: 'señala' }} />
        </Laboratorio>
      </Cam>
      {/* bandera de Alemania (sin texto) */}
      <g transform={`translate(840,660) scale(${pop(f, 6)})`}>
        <rect x={-6} y={0} width={12} height={220} fill="#8a8aa0" {...P} strokeWidth={4} />
        {['#1a1218', '#e8303a', '#ffd23f'].map((c, i) => <rect key={c} x={6} y={i * 44} width={180} height={44} fill={c} stroke={INK} strokeWidth={4} />)}
      </g>
    </Stage>
  );
};

const P7: React.FC = () => { // puso a hombres sanos
  const f = useCurrentFrame();
  const gente = [LEO, GODIN, CHEMA, { ...LEO, pelo: '#8a4a1e', peloBrillo: '#aa6a3e', ropa: 'playera' as const, color: '#ffc83d', colorS: '#e0a820', lentes: false }];
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 34], [1.1, 1.0])}>
        <Laboratorio mesa={false}>
          {gente.map((r, i) => <Persona key={i} r={r} x={180 + i * 240} y={1220 + (i % 2) * 30} s={0.6 * pop(f, i * 4)} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-230, 120], m: [-120, -60], mano: 'puño' }} brazoD={abajoD} />)}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // a ayunar dos y tres días,
  const f = useCurrentFrame();
  const h = Math.round(lin(f, [0, 55], [0, 72]));
  return (
    <Info c={['#5ac8a0', '#0e3a2a']}>
      {[0, 1, 2].map((d) => <g key={d} transform={`translate(${240 + d * 300},1050) scale(${pop(f, d * 12)})`}>
        <rect x={-120} y={-150} width={240} height={280} rx={18} fill="#fff" {...P} />
        <rect x={-120} y={-150} width={240} height={70} rx={18} fill="#e8453a" {...P} />
        <Plato x={0} y={40} s={0.55} vacio />
        {f > 12 + d * 12 && <path d="M-80,-60 L80,110 M80,-60 L-80,110" stroke="#c0404a" strokeWidth={12} strokeLinecap="round" opacity={0.8} />}
      </g>)}
      <Reloj x={540} y={1450} r={110} hora={f / 4} cara={false} />
      <Cifra x={540} y={740} texto={`${h} h`} s={0.55} />
    </Info>
  );
};

const P9: React.FC = () => { // y les revisó el cerebro.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 48], [1.05, 1.15])}>
        <Laboratorio mesa={false}>
          <rect x={430} y={700} width={560} height={420} rx={20} fill="#2a2a38" {...P} />
          <rect x={455} y={725} width={510} height={370} rx={10} fill="#0e1a30" />
          <g transform="translate(710,910) scale(0.85)"><Cerebro ojos="normal" boca="o" color={f % 20 < 10 ? '#ffb0d0' : '#ff7aa0'} /></g>
          <rect x={460} y={730 + ((f * 6) % 360)} width={500} height={8} fill="#7affd9" opacity={0.7} />
          <Persona r={LUPE} x={250} y={1300} s={0.72} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.5] }} brazoI={abajoI} brazoD={{ e: [240, 0], m: [320, -120], mano: 'señala' }} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // A las setenta y dos horas,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false}>
      <Reloj x={540} y={1150} r={260 * pop(f, 0)} hora={f / 2} cara={false} />
      <Cifra x={540} y={760} texto="72 h" s={0.9 * pop(f, 6)} />
    </Info>
  );
};

const P11: React.FC = () => { // hasta ochenta y cinco de cada cien
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [6, 50], [0, 85]));
  return (
    <Info c={['#7a6ad8', '#1a1040']}>
      {Array.from({ length: 100 }).map((_, i) => {
        const x = 145 + (i % 10) * 88, y = 620 + Math.floor(i / 10) * 88;
        const mal = i < n;
        return <g key={i} transform={`translate(${x},${y})`}>
          <circle r={34} fill={mal ? '#6a8ae0' : '#ffd23f'} stroke={INK} strokeWidth={4} />
          <circle cx={-11} cy={-6} r={5} fill={INK} /><circle cx={11} cy={-6} r={5} fill={INK} />
          <path d={mal ? 'M-12,16 Q0,6 12,16' : 'M-12,8 Q0,18 12,8'} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>;
      })}
      <Cifra x={540} y={1600} texto={`${n} / 100`} s={0.5} />
    </Info>
  );
};

const P12: React.FC = () => { // se sentían más ansiosos o decaídos.
  const f = useCurrentFrame();
  const fase = f < 40;
  return (
    <Stage fondo={fase ? 'calor' : 'noche'} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 84], [1.1, 1.2])}>
        <Cocina>
          {fase ? (
            <Persona r={LEO} x={480} y={1200} s={0.86} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [Math.sin(f / 2), 0] }}
              brazoI={{ e: [-160, 120], m: [-30, -70], mano: 'puño' }} brazoD={{ e: [160, 120], m: [30, -70], mano: 'puño' }} />
          ) : (
            <Persona r={LEO} x={480} y={1240} s={0.86} inclina={-12} cabeza={{ boca: 'triste', cejas: 'cansado', parpado: 0.5 }} brazoI={abajoI} brazoD={abajoD} />
          )}
          {!fase && <Nube x={480} y={780} s={0.9} o={pop(f, 40)} />}
          {fase && <Tanque x={830} y={800} v={0.05} s={0.6} parpadea />}
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // ¿Por qué?
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 27], [1000, 960])} s={ip(f, [0, 27], [1.4, 1.6])}>
        <Cocina>
          <Persona r={LEO} x={540} y={1200} s={0.86} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -1] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [120, -60], mano: 'señala', rot: -40 }} />
        </Cocina>
      </Cam>
      <text x={820} y={840} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={240} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" transform={`rotate(${Math.sin(f / 3) * 8},820,760)`} opacity={pop(f, 0)}>?</text>
    </Stage>
  );
};

const P14: React.FC = () => { // Sin comida, se acaba tu azúcar de reserva.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [10, 70], [12, 0]));
  return (
    <Info c={['#e07a5a', '#3a1208']}>
      <Paso x={170} y={600} n={1} s={pop(f, 0)} />
      <Higado x={300} y={1280} s={1.2} ojos={n < 4 ? 'susto' : 'normal'} boca={n < 4 ? 'o' : 'sonrisa'} />
      <Almacen x={720} y={1000} s={0.95} n={n} />
      {Array.from({ length: 3 }).map((_, k) => { const p = ((f / 20 + k / 3) % 1); return <Azucar key={k} x={720 - p * 300} y={900 - p * 260} s={0.6} o={(1 - p) * (n > 0 ? 1 : 0)} />; })}
      <Callout s={1.4} x={300} y={1240} tx={300} ty={1560} t="Hígado" o={pop(f, 10)} />
      <Callout s={1.4} x={720} y={1200} tx={760} ty={1520} t="Azúcar" o={pop(f, 20)} />
    </Info>
  );
};

const P15: React.FC = () => { // Tu hígado empieza a quemar grasa
  const f = useCurrentFrame();
  return (
    <Info c={['#e07a5a', '#3a1208']}>
      <Paso x={170} y={600} n={2} s={pop(f, 0)} />
      <Higado x={300} y={1100} s={1.1} ojos="enojo" boca="grande" />
      <Fabrica x={740} y={1150} s={0.9} />
      {[0, 1, 2].map((k) => { const p = ((f / 18 + k / 3) % 1); return <Grasita key={k} x={420 + p * 240} y={1000 - Math.sin(p * Math.PI) * 200} s={0.5} ojos="susto" boca="o" seed={k} />; })}
      <Callout s={1.4} x={740} y={1060} tx={780} ty={1520} t="Grasa" o={pop(f, 10)} />
    </Info>
  );
};

const P16: React.FC = () => { // y fabrica cetonas,
  const f = useCurrentFrame();
  return (
    <Info c={['#a86ae0', '#200a40']}>
      <Fabrica x={400} y={1150} s={0.9} />
      {[0, 1, 2, 3, 4].map((k) => <Cetona key={k} x={640 + (k % 3) * 120} y={1250 - Math.floor(k / 3) * 150} s={0.7 * pop(f, k * 6)} seed={k} />)}
      <Callout s={1.4} x={760} y={1150} tx={760} ty={760} t="Cetonas" o={pop(f, 12)} />
    </Info>
  );
};

const P17: React.FC = () => { // un combustible de emergencia.
  const f = useCurrentFrame();
  return (
    <Info c={['#e0303a', '#3a0408']} tarjeta={false} s={ip(f, [0, 57], [1.0, 1.1])}>
      <Bidon x={540} y={1250} s={1.2 * pop(f, 0)} />
      <Impacto x={540} y={1150} t={(f - 2) / 14} r={260} c="#ffd23f" />
    </Info>
  );
};

const P18: React.FC = () => { // Tu cerebro cambia de motor,
  const f = useCurrentFrame();
  const sale = ip(f, [6, 26], [0, 1]), entra = ip(f, [24, 46], [0, 1]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 51], [1.05, 1.12])}>
        <rect x={-400} y={-300} width={1880} height={1720} fill="#5a6a7a" />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-300 + i * 240} y={500} width={140} height={60} rx={6} fill="#8a8aa0" stroke={INK} strokeWidth={4} />)}
        <rect x={-400} y={1420} width={1880} height={900} fill="#3a3a48" {...P} />
        <Coche x={560} y={1330} s={1.0} />
        <Motor x={290 - sale * 200} y={1180 - sale * 260} s={0.7} tipo="azucar" r={-sale * 30} />
        {entra > 0 && <Motor x={290 + (1 - entra) * -300} y={1180 - (1 - entra) * 300} s={0.7} tipo="cetona" />}
        <g transform="translate(720,1040) scale(0.6)"><Cerebro ojos="susto" boca="o" /></g>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // y en el cambio,
  const f = useCurrentFrame();
  return (
    <Info c={['#f0b040', '#5a3008']} tarjeta={false}>
      <Engrane x={420} y={1050} r={150} a={f * 6} />
      <Engrane x={680} y={1240} r={110} a={-f * 8 + 18} c="#6ec8ff" />
      <Engrane x={700} y={880} r={80} a={-f * 10} c="#ff7a3c" />
    </Info>
  );
};

const P20: React.FC = () => { // sus mensajes se desajustan.
  const f = useCurrentFrame();
  const p = (f % 30) / 30;
  return (
    <Info c={['#3a5ab0', '#0a1430']} tarjeta={false} s={ip(f, [0, 62], [1.0, 1.08])}>
      <Neurona x={260} y={900} s={0.9} ojos="normal" />
      <Neurona x={820} y={1300} s={0.9} c="#ff9ab0" ojos="susto" />
      <path d="M340,980 C600,800 400,1300 740,1230" fill="none" stroke="#ffd23f" strokeWidth={14} strokeDasharray="20 16" />
      <g transform={`translate(${340 + p * 400 + Math.sin(f) * 20},${980 + p * 250 + Math.cos(f * 1.3) * 30}) rotate(${Math.sin(f / 2) * 40}) scale(0.7)`}><Mensajero color="#7ed957" /></g>
      {[0, 1, 2].map((k) => <path key={k} transform={`translate(${460 + k * 120},${1080 + Math.sin(f / 3 + k) * 40})`} d="M-30,0 L-10,-20 L10,20 L30,0" fill="none" stroke="#ff3a4a" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />)}
      <Callout s={1.4} x={260} y={900} tx={300} ty={640} t="Neurona" o={pop(f, 8)} />
    </Info>
  );
};

const P21: React.FC = () => { // La buena noticia:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 32], [1.25, 1.35])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={540} y={1260} s={0.88} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={{ e: [-230, -40], m: [-160, -240], mano: 'puño' }} brazoD={{ e: [230, -40], m: [160, -240], mano: 'puño' }} />
          {[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${300 + k * 160},${820 + (k % 2) * 60}) scale(${0.5 + 0.5 * Math.abs(Math.sin(f / 5 + k))})`} d="M0,-40 L10,-10 L40,0 L10,10 L0,40 L-10,10 L-40,0 L-10,-10 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />)}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // es temporal,
  const f = useCurrentFrame();
  const g = ip(f, [2, 20], [0, 180]);
  return (
    <Info c={['#4ab070', '#0a2a18']} tarjeta={false}>
      <g transform={`translate(540,1080) rotate(${g}) scale(${pop(f, 0)})`}>
        <path d="M-150,-260 L150,-260 L150,-230 Q150,-60 20,0 Q150,60 150,230 L150,260 L-150,260 L-150,230 Q-150,60 -20,0 Q-150,-60 -150,-230 Z" fill="#e8f4ff" {...P} />
        <path d={`M-110,${g < 90 ? -210 : 210} Q0,${g < 90 ? -150 : 150} 110,${g < 90 ? -210 : 210} Z`} fill="#ffd23f" stroke={INK} strokeWidth={4} />
        <rect x={-180} y={-290} width={360} height={36} rx={12} fill="#8a5a34" {...P} />
        <rect x={-180} y={254} width={360} height={36} rx={12} fill="#8a5a34" {...P} />
      </g>
      {f > 16 && <Palomita x={800} y={760} s={1.2 * pop(f, 16)} />}
    </Info>
  );
};

const P23: React.FC = () => { // y al volver a comer se pasa.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 59], [1.05, 1.15])}>
        <Cocina>
          <Persona r={ROSA} x={800} y={1220} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-230, 80], m: [-260, -40], mano: 'abierta' }} brazoD={abajoD} />
          <Plato x={800 - 0.8 * 260} y={1220 - 0.8 * 60} s={0.6} montaña={0.8} />
          <Persona r={LEO} x={360} y={1220} s={0.86} cabeza={{ boca: 'mastica', cejas: 'arriba', mejillasLlenas: 0.6 }} brazoI={abajoI} brazoD={{ e: [220, 80], m: [140, -40], mano: 'puño' }} />
          <Taco x={360 + 0.86 * 140} y={1220 - 0.86 * 80} s={0.55} r={-20} />
          <BurbujaSueno x={420} y={700} s={0.6 * pop(f, 20)} desdeX={400} desdeY={920} o={pop(f, 20)}>
            <g transform="scale(0.55)"><Cerebro ojos="feliz" boca="sonrisa" /></g>
          </BurbujaSueno>
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // Si tu reto de ayuno te pone de malas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 65], [1.1, 1.2])}>
        <Cocina>
          <Persona r={LEO} x={420} y={1220} s={0.86} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [1, -0.4] }} brazoI={abajoI} brazoD={{ e: [240, 60], m: [220, -90], mano: 'puño' }} />
          <Tel x={420 + 0.86 * 220 + 20} y={1220 - 0.86 * 90 - 130} s={0.8} />
          {[0, 1].map((k) => <path key={k} transform={`translate(${280 + k * 60},${860 - k * 30}) scale(${0.8 + 0.2 * Math.sin(f / 3 + k)})`} d="M-24,-24 Q0,-10 24,-24 Q10,0 24,24 Q0,10 -24,24 Q-10,0 -24,-24 Z" fill="#ff3a4a" stroke={INK} strokeWidth={4} />)}
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // no eres tú:
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1020} s={ip(f, [0, 29], [1.4, 1.5])}>
        <Cocina>
          <Persona r={LEO} x={540} y={1220} s={0.86} cabeza={{ boca: 'o', cejas: 'arriba' }} brazoI={abajoI} brazoD={{ e: [180, 120], m: [40, 60], mano: 'señala', rot: 180 }} />
          {f > 10 && <Tache x={800} y={860} s={0.9 * pop(f, 10)} />}
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // es tu cerebro en reserva.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a5a', '#4a1808']} tarjeta={false} s={ip(f, [0, 30, 106], [1.0, 1.15, 1.2])}>
      <g transform="translate(540,1000) scale(1.5)"><Cerebro ojos={f > 50 && f < 62 ? 'feliz' : 'sueño'} boca="plana" /></g>
      <Tanque x={540} y={1500} v={0.04} s={0.8} parpadea />
    </Info>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [33, P2, 'zoom'], [77, P3, 'fundido'], [112, P4, 'barrido'], [204, P5, 'destello'], [272, P6, 'barrido'],
  [334, P7, 'empuje'], [368, P8, 'zoom'], [426, P9, 'barrido'], [474, P10, 'iris'], [518, P11, 'zoom'], [576, P12, 'barrido'],
  [660, P13, 'destello'], [687, P14, 'zoom'], [772, P15, 'empuje'], [821, P16, 'zoom'], [863, P17, 'destello'], [920, P18, 'barrido'],
  [971, P19, 'iris'], [996, P20, 'zoom'], [1058, P21, 'destello'], [1090, P22, 'empuje'], [1115, P23, 'barrido'], [1174, P24, 'fundido'],
  [1239, P25, 'destello'], [1268, P26, 'zoom'],
];
const CLAVES = ['ansioso', 'combustible', 'Münster', 'cerebro', 'ochenta', 'azúcar', 'cetonas', 'motor', 'desajustan', 'temporal', 'reserva.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
