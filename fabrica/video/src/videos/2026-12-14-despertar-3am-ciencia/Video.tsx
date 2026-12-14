/**
 * VERSIÓN CIENCIA (pedido del usuario: «más ilustrativo pero científico»; guion con humor): hipnograma con fases,
 * ondas EEG, glándulas suprarrenales, curva del cortisol, sinapsis que aprende. Reutiliza escenas de 2026-12-14-despertar-3am.
 * ¿Por qué te despiertas a las 3 de la mañana? (2026-12-14, elegido por el usuario: pregunta de la gente) — 45,4 s + remate
 * Receta «ilustrativa», muy cartoon: 23 planos de 1-3 s, cada trozo de frase ilustrado, escenarios propios (recámara de
 * Don Chema y Doña Rosa, alberca del sueño, calle de noche, baño, consultorio) e infografías a color (montaña rusa de los
 * ciclos, reloj de 90 min, barra de la noche con el sueño profundo al inicio, cortisol con despertador, cerebro que aprende la hora).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Don Chema (con Doña Rosa y la Dra. Lupe).
 * Fuentes: Sleep Foundation, Cleveland Clinic, The Conversation, Harvard Health.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, CamaPareja, Zzz, BurbujaSueno, Hormona } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Bano } from '../../lib/Escenas2';
import { CalendarioPared } from '../../lib/Lugares';
import { Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import { Hipnograma, OndasEEG, CurvaCortisol, Suprarrenal, Sinapsis, CabezaPerfil, Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1508;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA: Rasgos = { ...REPARTO.abuelo, ropa: 'playera', color: '#7a9ac8', colorS: '#5a7aa8', manga: 'larga', extras: [] };
const ROSA: Rasgos = { ...REPARTO.abuela, ropa: 'playera', color: '#e89ab8', colorS: '#c87a98', manga: 'larga', extras: ['perlas'] };
const CHEMA_DIA = REPARTO.abuelo, LUPE = REPARTO.doctora;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const camaI: Br = { e: [-230, 220], m: [-150, 300] };
const camaD: Br = { e: [230, 220], m: [150, 300] };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };

type Cab = React.ComponentProps<typeof Persona>['cabeza'];
const Cama: React.FC<{ chema: Cab; rosa?: Cab; chemaBrazos?: { i?: Br; d?: Br }; encima?: React.ReactNode; inclina?: number }> = ({ chema, rosa = { dormido: true, boca: 'bostezo' }, chemaBrazos, encima, inclina = 0 }) => (
  <CamaPareja hora={2.4} cobija="#4a5aa8"
    personas={<>
      <Persona r={ROSA} x={720} y={1110} s={0.78} inclina={10} cabeza={rosa} brazoI={camaI} brazoD={camaD} />
      <Persona r={CHEMA} x={370} y={1090} s={0.8} inclina={inclina} cabeza={chema} brazoI={chemaBrazos?.i ?? camaI} brazoD={chemaBrazos?.d ?? camaD} />
    </>}
    encima={encima} />
);

// ======================= utilería =======================
/** Reloj digital del buró con números (sí: son cifras) */
const Digital: React.FC<{ x: number; y: number; s?: number; t?: string; parpadea?: boolean }> = ({ x, y, s = 1, t = '3:00', parpadea = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-150} y={-80} width={300} height={160} rx={26} fill="#2a2a38" {...P} />
      <rect x={-126} y={-58} width={252} height={116} rx={12} fill="#0e0e18" />
      <text x={0} y={36} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={96} fill="#ff4a5a" opacity={parpadea && f % 20 < 6 ? 0.3 : 1}>{t}</text>
      <rect x={-100} y={80} width={40} height={20} fill="#2a2a38" {...P} strokeWidth={4} /><rect x={60} y={80} width={40} height={20} fill="#2a2a38" {...P} strokeWidth={4} />
    </g>
  );
};

/** Montaña rusa de los ciclos de sueño (hipnograma cartoon) con carrito dormido */
const Montana: React.FC<{ x0: number; y0: number; w: number; t: number; ciclos?: number; prof?: number[] }> = ({ x0, y0, w, t, ciclos = 5, prof = [1, 0.9, 0.55, 0.35, 0.25] }) => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 200; i++) {
    const u = i / 200, c = Math.min(ciclos - 1, Math.floor(u * ciclos));
    const d = Math.sin((u * ciclos) * Math.PI) ** 2 * prof[c];
    pts.push([x0 + u * w, y0 + d * 300]);
  }
  const d = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
  const k = Math.min(200, Math.floor(t * 200));
  const [cx, cy] = pts[k];
  return (
    <g>
      {pts.filter((_, i) => i % 10 === 0).map(([x, y], i) => <line key={i} x1={x} y1={y} x2={x} y2={y0 + 360} stroke="#8a6a4a" strokeWidth={6} />)}
      <path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#e8303a" strokeWidth={12} strokeLinejoin="round" />
      <g transform={`translate(${cx},${cy - 40})`}>
        <rect x={-50} y={-30} width={100} height={50} rx={14} fill="#ffd23f" {...P} />
        <circle cx={-28} cy={26} r={14} fill={INK} /><circle cx={28} cy={26} r={14} fill={INK} />
        <circle cx={0} cy={-56} r={34} fill="#f0c8a0" {...P} />
        <path d="M-16,-58 q8,6 14,0 M6,-58 q8,6 14,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M-30,-82 Q0,-120 30,-82 L40,-110" fill="#4a5aa8" stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Barra de la noche: profundo (azul oscuro) al inicio, ligero (celeste) al final */
const BarraNoche: React.FC<{ x: number; y: number; w: number; t: number; marca?: number }> = ({ x, y, w, t, marca = -1 }) => {
  const bloques = [1, 1, 0.8, 0.6, 0.35, 0.2, 0.1, 0.05];
  return (
    <g>
      {bloques.map((b, i) => {
        const bw = w / bloques.length, h = 80 + b * 300, on = t * bloques.length > i;
        return <rect key={i} x={x + i * bw + 6} y={y - h} width={bw - 12} height={h * (on ? 1 : 0)} rx={14} fill={b > 0.5 ? '#2a3a8a' : b > 0.25 ? '#5a7ad8' : '#9ad0f0'} {...P} strokeWidth={5} />;
      })}
      <line x1={x - 10} x2={x + w + 10} y1={y} y2={y} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(${x - 10},${y + 70})`}><circle r={34} fill="#ffe26a" {...P} strokeWidth={4} /><circle cx={14} cy={-10} r={30} fill="#3a4a8a" /></g>
      <g transform={`translate(${x + w + 10},${y + 70})`}><circle r={34} fill="#ffb03a" {...P} strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={0} y1={-44} x2={0} y2={-60} stroke="#ffb03a" strokeWidth={6} transform={`rotate(${k * 60})`} />)}</g>
      {marca >= 0 && <g transform={`translate(${x + w * marca},${y - 470})`}><path d="M-20,0 L20,0 L0,34 Z" fill="#ff4a5a" {...P} strokeWidth={4} /></g>}
    </g>
  );
};

/** Alberca del sueño: parte honda (izq) y parte bajita (der) */
const Alberca: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#1b2a55" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={rnd(i) * 1880 - 400} cy={rnd(i + 9) * 700 + 100} r={3 + rnd(i + 3) * 4} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 10 + i)} />)}
      <circle cx={880} cy={560} r={70} fill="#fff6c0" {...P} />
      <rect x={-400} y={900} width={1880} height={1400} fill="#c8d4e4" {...P} />
      <path d="M40,1000 L1040,1000 L1040,1240 L40,1700 Z" fill="#3fb0e0" {...P} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${80 + i * 160},${1060 + Math.sin(f / 8 + i) * 8} q40,-14 80,0`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
      <path d="M40,1000 L1040,1000" stroke="#fff" strokeWidth={10} />
      {children}
    </g>
  );
};

/** Perro ladrando (el ruido) */
const Perro: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const ladra = f % 16 < 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={110} ry={70} fill="#c8843a" {...P} />
      <rect x={-90} y={40} width={30} height={80} rx={12} fill="#c8843a" {...P} strokeWidth={5} /><rect x={60} y={40} width={30} height={80} rx={12} fill="#c8843a" {...P} strokeWidth={5} />
      <path d={`M100,-20 q50,-40 60,${-20 + Math.sin(f) * 10}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(-110,-60) rotate(${ladra ? -10 : 0})`}>
        <ellipse cx={0} cy={0} rx={70} ry={60} fill="#d8944a" {...P} />
        <ellipse cx={-50} cy={20} rx={40} ry={30} fill="#e8b47a" {...P} strokeWidth={5} />
        <circle cx={-80} cy={10} r={10} fill={INK} />
        <circle cx={-10} cy={-14} r={10} fill={INK} />
        <path d="M20,-40 q30,-40 40,20 Z" fill="#8a5420" {...P} strokeWidth={5} />
        {ladra && <path d="M-80,40 q20,20 40,0" fill="#e8303a" stroke={INK} strokeWidth={4} />}
      </g>
      {ladra && [0, 1, 2].map((k) => <path key={k} d={`M${-220 - k * 30},${-60 - k * 10} q-20,30 0,60`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}
    </g>
  );
};

/** Vejiga con alarma */
const Vejiga: React.FC<{ x: number; y: number; s?: number; llena?: number }> = ({ x, y, s = 1, llena = 1 }) => {
  const f = useCurrentFrame();
  const on = f % 14 < 7;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + llena * 0.08 * Math.sin(f / 3))})`}>
      <path d="M-120,-60 Q-130,-170 0,-170 Q130,-170 120,-60 Q110,60 30,90 L30,140 L-30,140 L-30,90 Q-110,60 -120,-60 Z" fill="#f4b8a0" {...P} />
      <path d={`M-110,${-20 - llena * 120} Q0,${-40 - llena * 120} 110,${-20 - llena * 120} L110,-60 Q100,50 30,80 L-30,80 Q-100,50 -110,-60 Z`} fill="#ffe680" opacity={0.85} />
      <circle cx={-36} cy={-60} r={18} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={36} cy={-60} r={18} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={-36} cy={-56} r={8} fill={INK} /><circle cx={36} cy={-56} r={8} fill={INK} />
      <ellipse cx={0} cy={0} rx={20} ry={24} fill={INK} />
      <g transform="translate(0,-210)"><rect x={-30} y={-40} width={60} height={50} rx={14} fill={on ? '#ff3a4a' : '#a8202a'} {...P} />{on && <path d="M-80,-60 L-40,-30 M80,-60 L40,-30 M0,-90 L0,-50" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" />}</g>
    </g>
  );
};

/** Despertador antiguo (campanas) */
const Despertador: React.FC<{ x: number; y: number; s?: number; suena?: boolean }> = ({ x, y, s = 1, suena = true }) => {
  const f = useCurrentFrame();
  const r = suena ? Math.sin(f * 1.6) * 10 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      {[-1, 1].map((k) => <g key={k}><path d={`M${k * 40},-90 A50,50 0 0 1 ${k * 110},-40 Z`} fill="#ffd23f" {...P} transform={k < 0 ? 'scale(-1,1) translate(0,0)' : undefined} /></g>)}
      <circle r={90} fill="#e8303a" {...P} />
      <circle r={70} fill="#fffaf0" {...P} strokeWidth={4} />
      <line x1={0} y1={0} x2={0} y2={-48} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={0} x2={30} y2={10} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M-60,80 L-80,110 M60,80 L80,110" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {suena && [0, 1].map((k) => <path key={k} d={`M${120 + k * 26},-40 q20,30 0,60 M${-120 - k * 26},-40 q-20,30 0,60`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

/** Íconos de pendientes: recibo, coche, regalo, celular */
const Pendiente: React.FC<{ x: number; y: number; s?: number; t: 0 | 1 | 2 | 3; dormido?: boolean }> = ({ x, y, s = 1, t, dormido = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6 + t) * 8}) scale(${s})`}>
      {t === 0 && <g><path d="M-60,-80 L60,-80 L60,80 L40,66 L20,80 L0,66 L-20,80 L-40,66 L-60,80 Z" fill="#fffaf0" {...P} />{[-50, -20, 10].map((yy) => <line key={yy} x1={-36} x2={36} y1={yy} y2={yy} stroke="#a8a0b0" strokeWidth={6} />)}<text x={0} y={52} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#e8303a">$</text></g>}
      {t === 1 && <g><path d="M-90,20 L-90,-10 L-50,-50 L40,-50 L80,-10 L90,20 Z" fill="#3fb8a8" {...P} /><circle cx={-50} cy={24} r={22} fill={INK} /><circle cx={50} cy={24} r={22} fill={INK} /><rect x={-40} y={-40} width={70} height={30} fill="#bfe3f5" stroke={INK} strokeWidth={4} /></g>}
      {t === 2 && <g><rect x={-70} y={-50} width={140} height={110} rx={8} fill="#e8303a" {...P} /><rect x={-12} y={-50} width={24} height={110} fill="#ffd23f" /><path d="M0,-50 q-50,-50 -50,-10 q20,10 50,10 q30,0 50,-10 q0,-40 -50,10" fill="#ffd23f" {...P} strokeWidth={4} /></g>}
      {t === 3 && <g><rect x={-50} y={-90} width={100} height={180} rx={18} fill="#2a2a38" {...P} /><rect x={-38} y={-72} width={76} height={140} rx={8} fill="#8ac8f0" /><circle cx={30} cy={-60} r={18} fill="#ff3a4a" stroke={INK} strokeWidth={3} /></g>}
      {dormido && <g transform="translate(0,-90)"><path d="M-50,10 Q0,-60 50,10 Z" fill="#4a5aa8" {...P} strokeWidth={4} /><circle cx={56} cy={-20} r={12} fill="#fff" stroke={INK} strokeWidth={3} /></g>}
      {dormido && <path d="M-24,0 q10,8 20,0 M8,0 q10,8 20,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" transform="translate(0,-10)" />}
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // Si te despiertas a las tres de la mañana,
  const f = useCurrentFrame();
  const abre = f > 10;
  const [sx, sy] = shake(f, f > 10 && f < 18 ? 10 : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 70], [1060, 1000]) + sy} s={ip(f, [0, 70], [1.1, 1.3])}>
        <Cama chema={abre ? { boca: 'o', cejas: 'arriba', mira: [0, -0.5] } : { dormido: true, boca: 'bostezo' }} />
      </Cam>
      {abre && <Impacto x={420} y={820} t={(f - 10) / 14} r={200} c="#fff" />}
      <Cifra x={780} y={590} texto="3:00" s={0.7 * pop(f, 12)} />
    </Stage>
  );
};

const P2: React.FC = () => { // tu cuerpo no está descompuesto.
  const f = useCurrentFrame();
  const z = ip(f, [0, 16], [1.0, 3.0]);
  return (
    <Stage fondo="noche" bokeh={false}>
      {f < 16 ? (
        <Cam cx={370} cy={ip(f, [0, 16], [1000, 900])} s={z}><Cama chema={{ boca: 'o', cejas: 'arriba' }} /></Cam>
      ) : (
        <Info c={['#4ab070', '#0a2a18']} tarjeta={false} s={ip(f, [16, 70], [1.3, 1.0])}>
          <g transform="translate(540,1050) scale(1.5)"><Cerebro ojos="normal" boca="sonrisa" /></g>
          {[[260, 760], [820, 760], [240, 1350], [840, 1350]].map(([x, y], i) => <Palomita key={i} x={x} y={y} s={pop(f, 20 + i * 6)} />)}
          <Impacto x={540} y={1050} t={(f - 16) / 14} r={300} c="#fff" />
        </Info>
      )}
    </Stage>
  );
};

const P3: React.FC = () => { // Lo raro es que pasa casi a la misma hora,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a4a9a', '#0a0e2a']} tarjeta={false} s={ip(f, [0, 84], [1.0, 1.08])}>
      <Reloj x={540} y={1100} r={300 * pop(f, 0)} hora={3} cara ojos="normal" />
      {[0, 1, 2].map((k) => <circle key={k} cx={540} cy={1100} r={340 + ((f * 4 + k * 60) % 180)} fill="none" stroke="#ffd23f" strokeWidth={6} opacity={1 - ((f * 4 + k * 60) % 180) / 180} />)}
    </Info>
  );
};

const P4: React.FC = () => { // noche tras noche.
  const f = useCurrentFrame();
  return (
    <Info c={['#3a4a9a', '#0a0e2a']} tarjeta={false}>
      {[0, 1, 2].map((k) => (
        <g key={k} transform={`translate(${200 + k * 340},1080) scale(${pop(f, k * 10)})`}>
          <rect x={-150} y={-260} width={300} height={520} rx={30} fill="#1b2a55" {...P} />
          <circle cx={60} cy={-170} r={40} fill="#fff6c0" {...P} strokeWidth={4} /><circle cx={80} cy={-185} r={36} fill="#1b2a55" />
          <Digital x={0} y={-20} s={0.75} parpadea />
          <g transform="translate(0,160)"><circle r={60} fill="#f0c8a0" {...P} /><circle cx={-20} cy={-6} r={14} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={20} cy={-6} r={14} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={-20} cy={-4} r={6} fill={INK} /><circle cx={20} cy={-4} r={6} fill={INK} /><path d="M-30,-40 Q0,-70 30,-40" fill="#fff" stroke={INK} strokeWidth={3} /></g>
        </g>
      ))}
    </Info>
  );
};

const P5: React.FC = () => { // Tu sueño va por ciclos
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} cx={ip(f, [0, 51], [400, 680])} s={1.15} tarjeta={false}>
      <Montana x0={60} y0={860} w={960} t={lin(f, [0, 51], [0, 0.45])} />
    </Info>
  );
};

const P6: React.FC = () => { // de unos noventa minutos.
  const f = useCurrentFrame();
  const a = lin(f, [0, 36], [0, 180]);
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false}>
      <circle cx={540} cy={1120} r={300} fill="#fff6e6" {...P} />
      <path d={`M540,1120 L540,820 A300,300 0 ${a > 180 ? 1 : 0} 1 ${540 + 300 * Math.sin((a * Math.PI) / 180)},${1120 - 300 * Math.cos((a * Math.PI) / 180)} Z`} fill="#8a7ae0" opacity={0.7} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540} y1={840} x2={540} y2={870} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30},540,1120)`} />)}
      <g transform={`rotate(${a},540,1120)`}><line x1={540} y1={1120} x2={540} y2={870} stroke={INK} strokeWidth={12} strokeLinecap="round" /></g>
      <circle cx={540} cy={1120} r={18} fill={INK} />
      <Cifra x={540} y={720} texto="90 min" s={0.65 * pop(f, 4)} />
    </Info>
  );
};

const P7: React.FC = () => { // El sueño profundo se gasta en la primera mitad de la noche.
  const f = useCurrentFrame();
  return (
    <Info c={['#3a4a9a', '#0a0e2a']}>
      <BarraNoche x={140} y={1380} w={800} t={lin(f, [0, 70], [0, 1])} />
      <path d="M540,640 L540,1420" stroke={INK} strokeWidth={6} strokeDasharray="18 12" opacity={pop(f, 50)} />
      <Callout x={260} y={1000} tx={300} ty={640} t="Profundo" o={pop(f, 20)} s={1.4} />
      <Callout x={840} y={1280} tx={800} ty={760} t="Ligero" o={pop(f, 60)} s={1.4} />
    </Info>
  );
};

const P8: React.FC = () => { // De madrugada, casi todo es sueño ligero,
  const f = useCurrentFrame();
  const x = lin(f, [0, 80], [260, 840]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={1.0}>
        <Alberca>
          {/* Chema flotando en colchoneta: de la parte honda a la bajita */}
          <g transform={`translate(${x},${1080 + (x - 260) * 0.25 + Math.sin(f / 8) * 6})`}>
            <rect x={-170} y={-30} width={340} height={60} rx={30} fill="#ff9ab0" {...P} />
            <circle cx={-110} cy={-50} r={56} fill="#f0c8a0" {...P} />
            <path d="M-136,-50 q10,8 20,0 M-104,-50 q10,8 20,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d="M-160,-80 Q-110,-140 -60,-80 L-40,-110" fill="#4a5aa8" stroke={INK} strokeWidth={5} />
            <rect x={-60} y={-60} width={200} height={40} rx={20} fill="#7a9ac8" {...P} strokeWidth={5} />
          </g>
          <Zzz x={x - 80} y={920} />
        </Alberca>
      </Cam>
      <Callout x={200} y={1400} tx={260} ty={1500} t="Hondo" o={pop(f, 10)} s={1.4} />
      <Callout x={900} y={1130} tx={820} ty={1500} t="Bajito" o={pop(f, 40)} s={1.4} />
    </Stage>
  );
};

const P9: React.FC = () => { // y cualquier ruido,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={1.15}>
        <Cama chema={{ boca: 'o', cejas: 'enojo', mira: [-1, -0.5] }} />
      </Cam>
      <g transform={`scale(${pop(f, 0)})`} style={{ transformOrigin: '220px 700px' }}>
        <circle cx={220} cy={700} r={190} fill="#1b2a55" {...P} />
        <Perro x={260} y={740} s={0.7} />
      </g>
    </Stage>
  );
};

const P10: React.FC = () => { // el calor
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8503a', '#3a0e08']} bokeh={false}>
      <Cam cx={540} cy={1040} s={1.15}>
        <Cama chema={{ boca: 'abierta', cejas: 'cansado', sudor: 1 }} chemaBrazos={{ i: { e: [-230, 60], m: [-300, -40], mano: 'abierta' }, d: { e: [230, 60], m: [80, -60 + Math.sin(f / 2) * 20], mano: 'abierta' } }} />
      </Cam>
      <g transform={`translate(850,760) scale(${pop(f, 0)})`}>
        <rect x={-34} y={-200} width={68} height={260} rx={34} fill="#f4f6f8" {...P} /><rect x={-16} y={-180} width={32} height={240} rx={16} fill="#ff3a4a" /><circle cx={0} cy={80} r={54} fill="#ff3a4a" {...P} />
      </g>
    </Stage>
  );
};

const P11: React.FC = () => { // o las ganas de orinar te despiertan.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 71], [1.05, 1.12])}>
        <Bano>
          <Persona r={CHEMA} x={360} y={1200} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, parpado: 0.4 }} brazoI={{ e: [-160, 200], m: [-40, 260] }} brazoD={{ e: [160, 200], m: [40, 260] }} />
        </Bano>
      </Cam>
      <Vejiga x={800} y={900} s={0.9 * pop(f, 4)} llena={1} />
    </Stage>
  );
};

const P12: React.FC = () => { // Hacia el amanecer, además, sube el cortisol,
  const f = useCurrentFrame();
  const sube = ip(f, [30, 80], [0, 1]);
  return (
    <Info c={['#ffb050', '#4a1a2a']} tarjeta={false}>
      {/* amanecer */}
      <circle cx={250} cy={1500 - ip(f, [0, 60], [0, 200])} r={130} fill="#ffd23f" {...P} />
      <rect x={-400} y={1500} width={1880} height={700} fill="#3a2a4a" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540} y1={1260} x2={540} y2={1040} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" transform={`translate(-290,0) rotate(${-90 + i * 25},540,${1500 - ip(f, [0, 60], [0, 200])})`} opacity={0.6} />)}
      <Hormona x={540} y={1100 - sube * 260} s={1.1 * pop(f, 26)} c="#ff7a3c" acc="casco" ojos="feliz" boca="grande" brazos={[40, -40]} baila={1} />
      <path d={`M780,${1200} l0,-${120 + sube * 120}`} stroke="#ff3a4a" strokeWidth={18} strokeLinecap="round" opacity={sube} />
      <path d={`M740,${1100 - sube * 120} l40,-40 l40,40`} fill="none" stroke="#ff3a4a" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={sube} />
      <Callout x={540} y={1060 - sube * 260} tx={300} ty={640} t="Cortisol" o={pop(f, 40)} s={1.4} />
    </Info>
  );
};

const P13: React.FC = () => { // la hormona que te prepara para despertar.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb050', '#4a1a2a']} tarjeta={false} s={ip(f, [0, 73], [1.0, 1.08])}>
      <g transform="translate(700,1060) scale(1.3)"><Cerebro ojos={f > 30 ? 'susto' : 'sueño'} boca={f > 30 ? 'o' : 'plana'} /></g>
      <Hormona x={320} y={1150} s={1.0} c="#ff7a3c" acc="casco" ojos="feliz" boca="grande" brazos={[60, -60]} />
      <Despertador x={360} y={860} s={0.9} suena />
    </Info>
  );
};

const P14: React.FC = () => { // Y tras varias noches así,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={1.1}>
        <Cama chema={{ boca: 'plana', cejas: 'cansado', mira: [-1, -0.4] }} />
      </Cam>
      <CalendarioPared x={540} y={680} s={0.6 * pop(f, 0)} hojas={1} />
    </Stage>
  );
};

const P15: React.FC = () => { // tu cerebro aprende la hora
  const f = useCurrentFrame();
  return (
    <Info c={['#8a6ae0', '#1a0e40']}>
      <g transform="translate(400,1080) scale(1.1)"><Cerebro ojos="normal" boca="o" mira={[1, -0.4]} /></g>
      {/* libreta con la hora anotada */}
      <g transform={`translate(780,960) rotate(6) scale(${pop(f, 6)})`}>
        <rect x={-150} y={-190} width={300} height={380} rx={16} fill="#fffaf0" {...P} />
        {[-110, -50, 10, 70, 130].map((yy, i) => <g key={yy}><text x={-110} y={yy + 18} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill="#e8303a" opacity={f > 10 + i * 6 ? 1 : 0}>3:00</text><Palomita x={90} y={yy} s={0.4 * (f > 10 + i * 6 ? 1 : 0)} /></g>)}
      </g>
    </Info>
  );
};

const P16: React.FC = () => { // y la repite.
  const f = useCurrentFrame();
  return (
    <Info c={['#8a6ae0', '#1a0e40']} tarjeta={false}>
      {[0, 1, 2].map((k) => <g key={k} opacity={f > k * 10 ? 1 : 0.2}><Despertador x={220 + k * 320} y={1060} s={0.9} suena={Math.floor(f / 10) % 3 === k} /></g>)}
      <path d="M200,1260 Q540,1460 880,1260" fill="none" stroke="#ffd23f" strokeWidth={10} strokeDasharray="20 14" />
      <path d="M860,1230 l24,30 l-36,10" fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    </Info>
  );
};

const P17: React.FC = () => { // El problema no es despertar:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 60], [1.1, 1.2])}>
        <Cama chema={{ boca: 'sonrisa', cejas: 'normal', mira: [0, -0.4] }} />
      </Cam>
      {f > 16 && <Palomita x={820} y={760} s={1.1 * pop(f, 16)} />}
    </Stage>
  );
};

const P18: React.FC = () => { // es ponerte a pensar en tus pendientes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.1}>
        <Cama chema={{ boca: 'o', cejas: 'preocupado', mira: [0.5, -1] }} />
      </Cam>
      <BurbujaSueno x={640} y={720} s={1.0 * pop(f, 2)} desdeX={420} desdeY={900} o={pop(f, 2)}>
        {[0, 1, 2, 3].map((t) => <Pendiente key={t} x={-90 + (t % 2) * 180} y={-50 + Math.floor(t / 2) * 110} s={0.55 * pop(f, 6 + t * 8)} t={t as 0 | 1 | 2 | 3} />)}
      </BurbujaSueno>
    </Stage>
  );
};

const P19: React.FC = () => { // Ahí el estrés te desvela.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={400 + sx} cy={960 + sy} s={ip(f, [0, 65], [1.4, 1.6])}>
        <Cama chema={{ boca: 'dientes', cejas: 'enojo', sudor: 1, mira: [0, 0] }} rosa={{ dormido: true, boca: 'bostezo' }} />
        <Hormona x={620} y={760} s={0.6 * pop(f, 6)} c="#ff3a4a" acc="lentes" ojos="enojo" boca="grande" baila={1} />
      </Cam>
      <Zzz x={820} y={900} />
    </Stage>
  );
};

const P20: React.FC = () => { // Si pasa casi diario,
  const f = useCurrentFrame();
  return (
    <Info c={['#e0505a', '#3a0812']} tarjeta={false}>
      <CalendarioPared x={540} y={1080} s={1.5 * pop(f, 0)} />
      <Digital x={540} y={1500} s={0.8} parpadea />
    </Info>
  );
};

const P21: React.FC = () => { // coméntalo con tu médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 44], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          <Persona r={CHEMA_DIA} x={320} y={1320} s={0.74} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 100], m: [300, 0], mano: 'abierta' }} />
          <Persona r={LUPE} x={780} y={1300} s={0.76} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -40], mano: 'abierta' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // Si no, a dormir:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 45], [1.2, 1.1])}>
        <Cama chema={f > 14 ? { dormido: true, boca: 'sonrisa' } : { boca: 'sonrisa', cejas: 'normal', parpado: 0.6 }} inclina={ip(f, [0, 20], [0, -10])} />
        {f > 14 && <Zzz x={420} y={800} />}
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // tus pendientes también duermen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 110], [1040, 1000])} s={ip(f, [0, 30, 110], [1.1, 1.2, 1.25])}>
        <Cama chema={{ dormido: true, boca: 'sonrisa' }} />
      </Cam>
      <BurbujaSueno x={620} y={720} s={1.0 * pop(f, 0)} desdeX={420} desdeY={900} o={pop(f, 0)}>
        {[0, 1, 2, 3].map((t) => <Pendiente key={t} x={-90 + (t % 2) * 180} y={-40 + Math.floor(t / 2) * 110} s={0.55} t={t as 0 | 1 | 2 | 3} dormido />)}
      </BurbujaSueno>
      <Zzz x={850} y={560} />
      {f > 60 && <Palomita x={180} y={700} s={pop(f, 60)} />}
    </Stage>
  );
};

// ======================= láminas científicas nuevas =======================
/** Fantasma caricatura */
const Fantasma: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6) * 20}) scale(${s})`} opacity={0.92}>
      <path d={`M-110,60 L-110,-60 Q-110,-170 0,-170 Q110,-170 110,-60 L110,60 Q90,${90 + Math.sin(f / 3) * 10} 70,60 Q50,${90 - Math.sin(f / 3) * 10} 30,60 Q10,90 -10,60 Q-30,90 -50,60 Q-70,${90 + Math.sin(f / 3) * 10} -90,60 Z`} fill="#f4f6ff" {...P} />
      <ellipse cx={-36} cy={-70} rx={18} ry={26} fill={INK} /><ellipse cx={36} cy={-70} rx={18} ry={26} fill={INK} />
      <ellipse cx={0} cy={-10} rx={20} ry={26} fill={INK} />
    </g>
  );
};

const N2: React.FC = () => { // no es un fantasma:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={1.12}>
        <Cama chema={{ boca: 'o', cejas: 'arriba', sudor: 1, mira: [1, -0.6] }} rosa={{ dormido: true, boca: 'bostezo' }} />
        <Fantasma x={760} y={760} s={0.9 * pop(f, 2)} />
      </Cam>
      {f > 22 && <Tache x={850} y={600} s={1.1 * pop(f, 22)} />}
    </Stage>
  );
};

const N3: React.FC = () => { // es tu cerebro haciendo guardia.
  const f = useCurrentFrame();
  const z = ip(f, [0, 14], [1.6, 1.0]);
  return (
    <Info c={['#3a4a9a', '#0a0e2a']} tarjeta={false} s={z}>
      <path d={`M640,1000 L1080,${800 + Math.sin(f / 8) * 60} L1080,${1200 + Math.sin(f / 8) * 60} Z`} fill="#fff6a0" opacity={0.3} />
      <g transform="translate(480,1060) scale(1.4)"><Cerebro ojos="normal" boca="plana" mira={[1, 0]} /></g>
      {/* gorra de vigilante y linterna */}
      <path d="M330,850 Q480,740 630,850 L650,880 L310,880 Z" fill="#2a3a6a" {...P} />
      <rect x={440} y={800} width={80} height={40} rx={8} fill="#ffd23f" {...P} strokeWidth={4} />
      <g transform="translate(640,1000) rotate(-10)"><rect x={-60} y={-24} width={120} height={48} rx={12} fill="#4a4a5a" {...P} /><rect x={50} y={-34} width={30} height={68} rx={8} fill="#ffd23f" {...P} strokeWidth={4} /></g>
      <Impacto x={480} y={1060} t={(f - 12) / 14} r={280} c="#fff" />
    </Info>
  );
};

const N5: React.FC = () => { // como si tuvieras alarma.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 52], [1.1, 1.18])}>
        <Cama chema={{ boca: 'abierta', cejas: 'arriba', mira: [0.6, -0.8] }} />
        <Despertador x={760} y={760} s={1.1 * pop(f, 2)} suena />
      </Cam>
    </Stage>
  );
};

const N6: React.FC = () => { // Tu sueño va en ciclos
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']}>
      <Hipnograma x={300} y={1300} w={660} h={560} t={lin(f, [0, 50], [0, 1])} />
    </Info>
  );
};

const N7: React.FC = () => { // de unos noventa minutos.
  const f = useCurrentFrame();
  const w = 660, x0 = 300;
  return (
    <Info c={['#7a6ad8', '#1a1040']}>
      <Hipnograma x={x0} y={1300} w={w} h={560} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x0 + k * 0.19 * w + 6},700 q${0.095 * w},-50 ${0.19 * w - 12},0`} fill="none" stroke="#ff7a3c" strokeWidth={8} strokeLinecap="round" opacity={pop(f, k * 6)} />)}
      <Cifra x={620} y={640} texto="90 min" s={0.55 * pop(f, 4)} />
    </Info>
  );
};

const N8: React.FC = () => { // Al inicio de la noche tienes sueño profundo:
  const f = useCurrentFrame();
  return (
    <Info c={['#2a3a8a', '#0a0e2a']}>
      <Hipnograma x={300} y={1300} w={660} h={560} resaltaN3={ip(f, [6, 30], [0, 1])} />
      <Callout x={420} y={1220} tx={520} ty={1500} t="Sueño profundo" o={pop(f, 16)} s={1.3} />
    </Info>
  );
};

const N9: React.FC = () => { // ondas cerebrales lentas,
  const f = useCurrentFrame();
  return (
    <Info c={['#2a3a8a', '#0a0e2a']} tarjeta={false}>
      <CabezaPerfil x={540} y={800} s={0.9} />
      {[[420, 640], [540, 600], [660, 640]].map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={540 + (i - 1) * 200} y2={1040} stroke={['#ff3a4a', '#ffd23f', '#3fb8a8'][i]} strokeWidth={6} /><circle cx={x} cy={y} r={16} fill={['#ff3a4a', '#ffd23f', '#3fb8a8'][i]} stroke={INK} strokeWidth={4} /></g>)}
      <OndasEEG x={140} y={1280} w={800} amp={130} freq={2.2} c="#7ab0ff" o={pop(f, 4)} />
      <Etiq x={540} y={1530} t="Ondas lentas (delta)" s={1.1} c="#fff" o={pop(f, 14)} />
    </Info>
  );
};

/** Piedra dormida */
const Piedra: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-150,60 Q-170,-60 -60,-100 Q40,-140 120,-80 Q180,-20 150,60 Z" fill="#9a9aa8" {...P} />
    <path d="M-80,-60 q20,10 30,30 M60,-70 q-10,20 0,40" fill="none" stroke="#7a7a88" strokeWidth={6} strokeLinecap="round" />
    <path d="M-60,-10 q16,12 32,0 M20,-10 q16,12 32,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);

const N10: React.FC = () => { // y duermes como piedra.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 58], [1.1, 1.2])}>
        <Cama chema={{ dormido: true, boca: 'bostezo' }} />
        <Piedra x={540} y={1180} s={0.9 * pop(f, 6)} />
        <Zzz x={540} y={980} />
      </Cam>
    </Stage>
  );
};

const N11: React.FC = () => { // De madrugada casi no queda sueño profundo,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a5ab0', '#0a1430']}>
      <Hipnograma x={300} y={1300} w={660} h={560} marca={ip(f, [4, 30], [0.2, 0.5])} />
      <Callout x={300 + 0.6 * 660} y={1300 - 560 * 0.25} tx={620} ty={1520} t="Sueño ligero" o={pop(f, 30)} s={1.3} />
      <Cifra x={850} y={800} texto="3 h" s={0.45 * pop(f, 24)} />
    </Info>
  );
};

const N12: React.FC = () => { // y cualquier cosa te despierta:
  const f = useCurrentFrame();
  return (
    <Info c={['#3a5ab0', '#0a1430']} tarjeta={false}>
      <OndasEEG x={140} y={900} w={800} amp={40} freq={14} c="#ffd23f" o={pop(f, 0)} />
      <Etiq x={540} y={1040} t="Ondas rápidas: sueño ligero" s={1.0} c="#fff" o={pop(f, 8)} />
      <g transform="translate(540,1360)">
        <circle r={150} fill="#f0c8a0" {...P} />
        {[-55, 55].map((ex) => <g key={ex}><ellipse cx={ex} cy={-10} rx={40} ry={f > 20 ? 44 : 6} fill="#fff" stroke={INK} strokeWidth={6} />{f > 20 && <circle cx={ex} cy={-6} r={16} fill={INK} />}</g>)}
        <ellipse cx={0} cy={80} rx={30} ry={f > 20 ? 24 : 8} fill={INK} />
      </g>
      {f > 20 && <Impacto x={540} y={1360} t={(f - 20) / 14} r={240} c="#fff" />}
    </Info>
  );
};

/** Vejiga levantando la manita (pide permiso) */
const N15: React.FC = () => { // o la vejiga pidiendo permiso.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.05, 1.12])}>
        <Bano>
          <Persona r={CHEMA} x={330} y={1200} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, parpado: 0.4 }} brazoI={{ e: [-160, 200], m: [-40, 260] }} brazoD={{ e: [160, 200], m: [40, 260] }} />
        </Bano>
      </Cam>
      <g transform="translate(800,960)">
        <path d={`M90,-40 Q140,-120 ${130 + Math.sin(f / 3) * 10},-230`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d={`M90,-40 Q140,-120 ${130 + Math.sin(f / 3) * 10},-230`} fill="none" stroke="#f4b8a0" strokeWidth={14} strokeLinecap="round" />
        <circle cx={130 + Math.sin(f / 3) * 10} cy={-240} r={28} fill="#f4b8a0" {...P} />
      </g>
      <Vejiga x={800} y={960} s={0.85 * pop(f, 2)} llena={1} />
    </Stage>
  );
};

const N16: React.FC = () => { // Además, hacia el amanecer
  const f = useCurrentFrame();
  const sol = ip(f, [0, 46], [0, 1]);
  return (
    <Stage colores={[`#${['ffb050', 'ff9a5a'][0]}`, '#2a1a4a']} bokeh={false}>
      <rect x={0} y={0} width={1080} height={1920} fill="#1b2a55" opacity={1 - sol * 0.8} />
      <circle cx={540} cy={1500 - sol * 420} r={180} fill="#ffd23f" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={540} y1={1500 - sol * 420 - 220} x2={540} y2={1500 - sol * 420 - 300} stroke="#ffd23f" strokeWidth={12} strokeLinecap="round" transform={`rotate(${-90 + i * 20},540,${1500 - sol * 420})`} opacity={sol} />)}
      <rect x={-10} y={1500} width={1100} height={500} fill="#3a2a4a" {...P} />
      {[[120, 1380, 200], [380, 1320, 260], [700, 1360, 220], [940, 1300, 300]].map(([x, y, h], i) => <rect key={i} x={x - 60} y={y - h + 120} width={120} height={h} fill="#2a1a3a" {...P} />)}
    </Stage>
  );
};

const N17: React.FC = () => { // tus glándulas suprarrenales
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb050', '#4a1a2a']}>
      <g transform="translate(540,1080) scale(0.5)"><path d="M-170,-430 Q-200,-200 -160,120 L-120,520 L-30,520 L0,200 L30,520 L120,520 L160,120 Q200,-200 170,-430 Q0,-480 -170,-430 Z" fill="#bfe3f5" {...P} /><circle cx={0} cy={-560} r={110} fill="#bfe3f5" {...P} /></g>
      {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 40},1070) scale(${k * 0.22},0.22)`}><Suprarrenal x={0} y={0} /></g>)}
      <path d="M560,1060 L780,820" stroke={INK} strokeWidth={5} />
      <g transform={`translate(800,760) scale(${0.85 * pop(f, 6)})`}><circle r={190} fill="#fffaf0" {...P} /><Suprarrenal x={30} y={40} s={0.9} ojos="sueño" /></g>
      <Callout x={760} y={650} tx={420} ty={1280} t="Suprarrenal" o={pop(f, 18)} s={1.3} />
      <Callout x={790} y={830} tx={440} ty={1500} t="Riñón" o={pop(f, 28)} s={1.3} />
    </Info>
  );
};

const N18: React.FC = () => { // empiezan a soltar cortisol,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb050', '#4a1a2a']} tarjeta={false} s={ip(f, [0, 42], [1.0, 1.06])}>
      <Suprarrenal x={480} y={1250} s={1.6} suelta={ip(f, [4, 16], [0, 1])} ojos="feliz" />
      <Hormona x={800} y={760} s={0.9 * pop(f, 18)} c="#ff7a3c" acc="casco" ojos="feliz" boca="grande" brazos={[60, -60]} baila={1} />
      <Callout x={800} y={760} tx={760} ty={560} t="Cortisol" o={pop(f, 24)} s={1.3} />
    </Info>
  );
};

const N19: React.FC = () => { // la hormona que te enciende.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb050', '#4a1a2a']}>
      <CurvaCortisol x={200} y={1400} w={740} h={640} t={ip(f, [0, 36], [0, 1])} />
      <Etiq x={200 + (13.5 / 24) * 740} y={720} t="Al despertar" s={0.85} c="#d0602a" o={pop(f, 36)} />
      {/* foco que se enciende */}
      <g transform="translate(860,620)" opacity={pop(f, 30)}>
        <circle r={60} fill={f > 40 ? '#ffe26a' : '#c8ccd8'} {...P} />
        {f > 40 && [0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={0} y1={-80} x2={0} y2={-110} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" transform={`rotate(${k * 60})`} />)}
        <rect x={-30} y={50} width={60} height={40} rx={8} fill="#8a8aa0" {...P} strokeWidth={4} />
      </g>
    </Info>
  );
};

const N21: React.FC = () => { // tu cerebro aprende la hora.
  const f = useCurrentFrame();
  return (
    <Info c={['#8a6ae0', '#1a0e40']} tarjeta={false}>
      <Sinapsis x={540} y={1150} s={1.1} fuerza={ip(f, [0, 45], [0, 1])} />
      <Digital x={540} y={760} s={0.9} parpadea />
      <Etiq x={540} y={1480} t="Repetición = conexión más fuerte" s={0.9} c="#fff" o={pop(f, 20)} />
    </Info>
  );
};

/** Lluvia de recibos */
const N23: React.FC = () => { // en las deudas a las tres.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={400 + sx} cy={960 + sy} s={ip(f, [0, 52], [1.4, 1.55])}>
        <Cama chema={{ boca: 'dientes', cejas: 'enojo', sudor: 1, mira: [0, -0.6] }} rosa={{ dormido: true, boca: 'bostezo' }} />
      </Cam>
      {Array.from({ length: 7 }).map((_, i) => <Pendiente key={i} x={100 + rnd(i) * 880} y={((f * (4 + rnd(i + 2) * 4) + rnd(i + 5) * 900) % 1100) + 460} s={0.7} t={0} />)}
      <Digital x={820} y={560} s={0.6} parpadea />
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [56, N2, 'destello'], [101, N3, 'zoom'], [162, P3, 'barrido'], [240, N5, 'destello'], [293, N6, 'zoom'],
  [344, N7, 'empuje'], [389, N8, 'barrido'], [480, N9, 'zoom'], [532, N10, 'destello'], [590, N11, 'barrido'], [670, N12, 'zoom'],
  [731, P9, 'destello'], [754, P10, 'barrido'], [778, N15, 'empuje'], [840, N16, 'fundido'], [888, N17, 'zoom'], [953, N18, 'empuje'],
  [995, N19, 'iris'], [1053, P4, 'barrido'], [1101, N21, 'zoom'], [1154, P18, 'barrido'], [1224, N23, 'destello'], [1276, P21, 'empuje'],
  [1341, P22, 'fundido'], [1389, P23, 'destello'],
];
const CLAVES = ['fantasma:', 'guardia.', 'alarma.', 'ciclos', 'profundo:', 'lentas,', 'piedra.', 'despierta:', 'vejiga', 'suprarrenales', 'cortisol,', 'aprende', 'deudas', 'médico.', 'despiertos.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
