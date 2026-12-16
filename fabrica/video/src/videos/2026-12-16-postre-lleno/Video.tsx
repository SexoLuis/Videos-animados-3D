/**
 * ¿Por qué, aunque estés lleno, siempre quieres comer algo dulce después? (2026-12-16, guion del usuario) — 63,5 s + remate
 * Receta «ilustrativa»: 28 planos de 1-4 s, cada trozo de frase ilustrado. Se narra TODO, incluida la pregunta inicial.
 * Gancho: El Godín en la cena, panza llena → zoom extremo a su estómago lleno (Impacto) → llega el pastel.
 * Explicación «superrealista pero cartoon»: saciedad sensorial específica como gráfica (agrado del pollo que baja
 * bocado a bocado y el del pastel que arranca alto), zoom a la cabeza (CabezaCorte) → cerebro aburrido; circuito de
 * recompensa (área tegmental ventral → núcleo accumbens con dopamina); estómago lleno al 100 %; radiografía sin
 * «segundo estómago»; remate: el memorándum que no llega a las ganas de postre.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: El Godín (con Vale y la Dra. Lupe).
 * Fuentes: Rolls et al. 1981 (PubMed), revisión 2016 (PMC), Wikipedia, Deseret News, Irish News.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Comedor, Plato, Reloj, SalaControl } from '../../lib/Escenarios';
import { Aula } from '../../lib/Escenas2';
import { Consultorio, Sala, Sillon } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Estomago, Cerebro, Mensajero } from '../../lib/Cuerpo';
import { Carta } from '../../lib/Mujeres';
import { CerebroReal, CabezaCorte } from '../../lib/Neuro';
import { Ejes, FlujoFlecha } from '../../lib/Ciencia';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache, Paso } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1960;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };

// ======================= utilería =======================
/** Pastel de chocolate con fresa, rebanada y brillo; cara opcional */
const Pastel: React.FC<{ x: number; y: number; s?: number; cara?: boolean; brilla?: number }> = ({ x, y, s = 1, cara = false, brilla = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {brilla > 0 && <g opacity={brilla}>
        <circle r={300 + Math.sin(f / 5) * 12} cy={-60} fill="#ffe27a" opacity={0.25} />
        {Array.from({ length: 8 }).map((_, k) => <path key={k} transform={`rotate(${k * 45 + f * 1.5},0,-60)`} d="M0,-330 L14,-290 L0,-250 L-14,-290 Z" fill="#fff6c0" stroke={INK} strokeWidth={3} />)}
      </g>}
      <ellipse cx={0} cy={120} rx={250} ry={34} fill="#000" opacity={0.2} />
      <ellipse cx={0} cy={110} rx={250} ry={40} fill="#f4f6f8" {...P} />
      <path d="M-200,-40 L-200,90 Q0,140 200,90 L200,-40 Z" fill="#6a3a24" {...P} />
      <path d="M-200,20 Q0,70 200,20" fill="none" stroke="#f4d0a0" strokeWidth={16} />
      <ellipse cx={0} cy={-40} rx={200} ry={60} fill="#8a4a2a" {...P} />
      {/* betún que escurre */}
      <path d="M-200,-40 Q-190,10 -170,-10 Q-150,30 -120,0 Q-90,40 -60,6 Q-20,30 20,6 Q60,40 100,2 Q140,28 170,-6 Q190,14 200,-40" fill="#8a4a2a" {...P} strokeWidth={5} />
      {[-120, -40, 40, 120].map((dx, i) => <circle key={i} cx={dx} cy={-50 + (i % 2) * 10} r={18} fill="#fff" {...P} strokeWidth={4} />)}
      <path d="M-10,-130 Q-50,-110 -30,-70 Q0,-50 30,-70 Q50,-110 10,-130 Z" fill="#e8303a" {...P} strokeWidth={5} />
      <path d="M-14,-130 l-14,-20 M0,-132 l0,-24 M14,-130 l14,-20" stroke="#3fb85a" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={-100} cy={-60} rx={50} ry={12} fill="#fff" opacity={0.3} />
      {cara && <g transform="translate(0,40)">
        <circle cx={-40} cy={0} r={12} fill="#fff" /><circle cx={40} cy={0} r={12} fill="#fff" />
        <circle cx={-38} cy={2} r={7} fill={INK} /><circle cx={42} cy={2} r={7} fill={INK} />
        <path d="M-20,24 Q0,40 20,24" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      </g>}
    </g>
  );
};

/** Pierna de pollo asada; aburrida opcional */
const Pollo: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: 'aburrido' | 'feliz' | 'no'; gris?: number }> = ({ x, y, s = 1, r = 0, cara = 'no', gris = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`} style={{ filter: gris > 0 ? `grayscale(${gris})` : undefined }}>
    <rect x={60} y={-20} width={140} height={40} rx={20} fill="#f4ecd8" {...P} />
    <circle cx={200} cy={-22} r={26} fill="#f4ecd8" {...P} strokeWidth={5} /><circle cx={200} cy={22} r={26} fill="#f4ecd8" {...P} strokeWidth={5} />
    <path d="M-150,-10 Q-150,-120 -20,-110 Q80,-90 90,0 Q80,90 -20,110 Q-150,120 -150,-10 Z" fill="#c8702a" {...P} />
    <path d="M-120,-60 Q-60,-100 0,-80" fill="none" stroke="#f0a050" strokeWidth={16} strokeLinecap="round" />
    {[[-80, 20], [-20, 50], [20, -30]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill="#8a4a1a" />)}
    {cara === 'aburrido' && <g transform="translate(-40,0)">
      <path d="M-40,-10 L-14,-10 M14,-10 L40,-10" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M-46,-24 Q-28,-16 -10,-22 M10,-22 Q28,-16 46,-24" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-18,34 L18,34" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>}
    {cara === 'feliz' && <g transform="translate(-40,0)">
      <circle cx={-26} cy={-10} r={10} fill={INK} /><circle cx={26} cy={-10} r={10} fill={INK} />
      <path d="M-18,24 Q0,40 18,24" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>}
  </g>
);

/** Barra de chocolate a medio abrir */
const Chocolate: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-140} y={-220} width={280} height={300} rx={14} fill="#6a3a24" {...P} />
    {[0, 1].map((c) => [0, 1, 2].map((rr) => <rect key={c + '-' + rr} x={-120 + c * 125} y={-200 + rr * 92} width={115} height={82} rx={10} fill="#8a4a2a" stroke="#4a2414" strokeWidth={5} />))}
    <rect x={-150} y={40} width={300} height={240} rx={12} fill="#e8303a" {...P} />
    <path d="M-150,40 L-120,10 L-90,40 L-60,10 L-30,40 L0,10 L30,40 L60,10 L90,40 L120,10 L150,40" fill="#c8c8d0" {...P} strokeWidth={5} />
    <rect x={-150} y={120} width={300} height={60} fill="#ffd23f" {...P} strokeWidth={5} />
    <path d="M-110,-190 L-110,40" stroke="#fff" strokeWidth={12} opacity={0.25} strokeLinecap="round" />
  </g>
);

/** Cono de helado de tres bolas */
const Helado: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <path d="M-90,0 L0,300 L90,0 Z" fill="#e8a860" {...P} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-80 + k * 40},0 L${-10 + k * 15},${200}`} stroke="#b8783a" strokeWidth={5} />)}
    {[0, 1, 2].map((k) => <path key={'b' + k} d={`M${80 - k * 40},0 L${10 - k * 15},${200}`} stroke="#b8783a" strokeWidth={5} />)}
    <circle cx={-50} cy={-40} r={80} fill="#ffb0c8" {...P} />
    <circle cx={50} cy={-40} r={80} fill="#fff4d8" {...P} />
    <circle cx={0} cy={-140} r={86} fill="#8a4a2a" {...P} />
    <ellipse cx={-30} cy={-170} rx={26} ry={12} fill="#fff" opacity={0.35} />
    <path d="M-10,-230 Q0,-250 14,-232" fill="#e8303a" {...P} strokeWidth={4} />
    <circle cx={4} cy={-236} r={18} fill="#e8303a" {...P} strokeWidth={4} />
  </g>
);

/** Medidor de «ganas» (o de llenado) tipo termómetro horizontal con carita */
const Medidor: React.FC<{ x: number; y: number; s?: number; v: number; c?: string }> = ({ x, y, s = 1, v, c = '#ff5aa0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-50} width={600} height={100} rx={50} fill="#fffaf0" {...P} />
    <rect x={-290} y={-40} width={Math.max(0, 580 * v)} height={80} rx={40} fill={c} />
    <rect x={-280} y={-34} width={Math.max(0, 560 * v)} height={18} rx={9} fill="#fff" opacity={0.4} />
    {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={-300 + 600 * k} y1={-50} x2={-300 + 600 * k} y2={-26} stroke={INK} strokeWidth={5} />)}
  </g>
);

/** Carrito de postres con rueditas */
const Carrito: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-260} y={-20} width={520} height={30} rx={10} fill="#d0d4dc" {...P} />
      <rect x={-260} y={160} width={520} height={30} rx={10} fill="#d0d4dc" {...P} />
      <rect x={-250} y={10} width={20} height={300} fill="#a0a4b0" {...P} strokeWidth={4} /><rect x={230} y={10} width={20} height={300} fill="#a0a4b0" {...P} strokeWidth={4} />
      {[-200, 200].map((cx) => <g key={cx} transform={`translate(${cx},330) rotate(${f * 12})`}><circle r={32} fill="#3a3a4a" {...P} strokeWidth={5} /><line x1={-20} y1={0} x2={20} y2={0} stroke="#fff" strokeWidth={6} /></g>)}
      <Pastel x={-110} y={-90} s={0.38} />
      <g transform="translate(110,-110)"><Helado x={0} y={0} s={0.35} /></g>
      <g transform="translate(-100,120) scale(0.3)"><Chocolate x={0} y={0} /></g>
      {/* flan */}
      <g transform="translate(110,120)">
        <path d="M-70,30 L-50,-40 L50,-40 L70,30 Z" fill="#ffc860" {...P} strokeWidth={5} />
        <ellipse cx={0} cy={-40} rx={50} ry={14} fill="#a05a1a" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Silueta frontal con estómago (radiografía): segundo estómago fantasma opcional */
const SiluetaRX: React.FC<{ x: number; y: number; s?: number; lleno?: number; fantasma?: number; tache?: number }> = ({ x, y, s = 1, lleno = 1, fantasma = 0, tache = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-520} r={110} fill="#bfe3f5" fillOpacity={0.35} stroke="#bfe3f5" strokeWidth={8} />
      <path d="M-170,-400 Q-200,-200 -160,120 L-120,520 L-30,520 L0,200 L30,520 L120,520 L160,120 Q200,-200 170,-400 Q0,-450 -170,-400 Z" fill="#bfe3f5" fillOpacity={0.25} stroke="#bfe3f5" strokeWidth={8} />
      {/* costillas */}
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M-130,${-330 + k * 46} Q0,${-290 + k * 46} 130,${-330 + k * 46}`} fill="none" stroke="#e8f4ff" strokeWidth={10} opacity={0.6} />)}
      <rect x={-12} y={-400} width={24} height={600} rx={10} fill="#e8f4ff" opacity={0.6} />
      {/* esófago y estómago */}
      <path d="M0,-420 L-10,-200" stroke="#ff9ab8" strokeWidth={26} strokeLinecap="round" />
      <g transform={`translate(-20,-60) scale(${0.9 + lleno * 0.12 + Math.sin(f / 6) * 0.01})`}>
        <path d="M10,-150 Q120,-160 130,-40 Q140,90 20,110 Q-120,120 -130,20 Q-60,0 -30,-60 Q-20,-140 10,-150 Z" fill="#ff8aa8" {...P} />
        <path d="M-110,40 Q-20,90 110,20 L120,-40 Q20,40 -110,40 Z" fill="#ffd27a" opacity={lleno} />
        <ellipse cx={40} cy={-90} rx={40} ry={14} fill="#fff" opacity={0.45} />
      </g>
      {fantasma > 0 && <g transform="translate(60,220)" opacity={fantasma}>
        <path d="M10,-110 Q90,-120 100,-30 Q110,70 15,80 Q-90,90 -100,15 Q-45,0 -22,-45 Q-15,-105 10,-110 Z" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 14" />
        <text x={0} y={30} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">?</text>
        {tache > 0 && <Tache x={0} y={-10} s={1.6 * tache} />}
      </g>}
    </g>
  );
};

/** Gráfica de saciedad sensorial específica: agrado del pollo por bocado (baja) y del pastel (empieza alto) */
const GraficaSSS: React.FC<{ t: number; pastel?: number }> = ({ t, pastel = 0 }) => {
  const x0 = 170, y0 = 1460, w = 760, h = 700;
  const n = 6;
  const pts = Array.from({ length: n }).map((_, i) => [x0 + 60 + i * 95, y0 - h * (0.9 - i * 0.13)] as [number, number]);
  const k = Math.max(0, Math.min(n, t * n));
  return (
    <g>
      <Ejes x={x0} y={y0} w={w} h={h} />
      {/* íconos de ejes: carita feliz arriba, bocados abajo */}
      <g transform={`translate(${x0 - 60},${y0 - h + 30})`}><circle r={34} fill="#ffd23f" {...P} strokeWidth={4} /><path d="M-14,8 Q0,20 14,8" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /><circle cx={-12} cy={-8} r={5} fill={INK} /><circle cx={12} cy={-8} r={5} fill={INK} /></g>
      {pts.map(([px], i) => <g key={'b' + i} transform={`translate(${px},${y0 + 50}) scale(0.16)`} opacity={i < k ? 1 : 0.25}><Pollo x={0} y={0} /></g>)}
      <path d={'M' + pts.slice(0, Math.ceil(k)).map(([a, b]) => `${a},${b}`).join(' L')} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <path d={'M' + pts.slice(0, Math.ceil(k)).map(([a, b]) => `${a},${b}`).join(' L')} fill="none" stroke="#e8803a" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      {pts.slice(0, Math.ceil(k)).map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill="#e8803a" stroke={INK} strokeWidth={5} />)}
      {pastel > 0 && <g>
        <rect x={x0 + 640} y={y0 - h * 0.92 * pastel} width={100} height={h * 0.92 * pastel} rx={14} fill="#ff5aa0" {...P} />
        <rect x={x0 + 655} y={y0 - h * 0.92 * pastel + 14} width={22} height={Math.max(0, h * 0.92 * pastel - 30)} rx={10} fill="#fff" opacity={0.35} />
        <g transform={`translate(${x0 + 690},${y0 + 60}) scale(0.18)`}><Pastel x={0} y={0} /></g>
      </g>}
    </g>
  );
};

/** Corte de cerebro de perfil con el circuito de recompensa: ATV (abajo) → núcleo accumbens (adelante) */
const CircuitoRecompensa: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const f = useCurrentFrame();
  const atv: [number, number] = [40, 140], nac: [number, number] = [-150, 40], cpf: [number, number] = [-250, -80];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id="crb" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffe0ea" /><stop offset="1" stopColor="#e07aa0" /></radialGradient></defs>
      <ellipse cx={0} cy={300} rx={340} ry={40} fill="#000" opacity={0.25} />
      <path d="M-330,20 Q-340,-240 -60,-270 Q240,-290 320,-60 Q360,80 240,150 Q180,190 120,170 L90,300 L40,300 L40,190 Q-100,230 -230,170 Q-320,120 -330,20 Z" fill="url(#crb)" {...P} />
      {/* surcos */}
      {[[-260, -100, -120, -200], [-200, 0, -40, -120], [-40, -200, 120, -180], [60, -80, 220, -120], [0, 40, 180, 40], [-260, 80, -100, 110]].map(([a, b, c, d], i) =>
        <path key={i} d={`M${a},${b} Q${(a + c) / 2},${(b + d) / 2 - 50} ${c},${d}`} fill="none" stroke="#b04a78" strokeWidth={9} strokeLinecap="round" />)}
      {/* cerebelo */}
      <path d="M140,160 Q260,170 280,90 Q230,200 140,190 Z" fill="#e8a0c0" {...P} strokeWidth={5} />
      {/* ruta dopamina */}
      <g opacity={t}>
        <FlujoFlecha a={atv} b={nac} c="#ffd23f" curva={-40} />
        <FlujoFlecha a={nac} b={cpf} c="#ffd23f" curva={30} o={lin(t, [0.4, 1], [0, 1])} />
        <circle cx={atv[0]} cy={atv[1]} r={34 + Math.sin(f / 3) * 4} fill="#ffd23f" {...P} strokeWidth={5} />
        <circle cx={nac[0]} cy={nac[1]} r={40 + Math.sin(f / 3 + 1) * 6} fill="#ff5aa0" {...P} strokeWidth={5} />
        {Array.from({ length: 8 }).map((_, k) => {
          const a = (k / 8) * Math.PI * 2 + f / 10;
          return <circle key={k} cx={nac[0] + Math.cos(a) * 70} cy={nac[1] + Math.sin(a) * 60} r={7} fill="#fff6a0" stroke={INK} strokeWidth={2} />;
        })}
      </g>
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // ¿Por qué, aunque estés lleno,
  const f = useCurrentFrame();
  const dentro = f >= 36;
  return (
    <Stage colores={['#c8603a', '#2a0e08']} bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [6, 34], [540, 560])} cy={ip(f, [6, 34], [1080, 1390])} s={ip(f, [6, 34], [1.0, 4.4])}>
          <Comedor mesaY={1460}>
            <Persona r={GODIN} x={540} y={1290} s={0.85} panza={1} cabeza={{ boca: 'o', cejas: 'cansado', sudor: 1 }} brazoI={{ e: [-200, 160], m: [-60, 200], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [80, 220], mano: 'abierta' }} />
          </Comedor>
          <Plato x={540} y={1470} s={0.9} vacio />
        </Cam>
      ) : (
        <Info c={['#ff9aa8', '#4a0a18']} tarjeta={false} s={ip(f, [36, 58], [1.5, 1.05])}>
          <g transform="translate(540,1120) scale(1.9)"><Estomago lleno={1} ojos="susto" boca="o" /></g>
          <Impacto x={540} y={1120} t={(f - 36) / 14} r={460} c="#ffd23f" />
          <Cifra x={540} y={720} texto="100 %" s={0.6 * pop(f, 40)} />
        </Info>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // siempre quieres comer algo dulce después?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8603a', '#2a0e08']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 80], [1.0, 1.12])}>
        <Comedor mesaY={1460}>
          <Persona r={GODIN} x={380} y={1290} s={0.8} panza={1} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0.6] }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [300, -60], mano: 'abierta' }} />
        </Comedor>
        <Pastel x={ip(f, [0, 22], [1300, 760])} y={1380} s={0.75} brilla={pop(f, 20)} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Terminas de comer
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8603a', '#2a0e08']} bokeh={false}>
      <Cam cx={540} cy={1300} s={ip(f, [0, 28], [1.25, 1.4])}>
        <Comedor mesaY={1460}>
          <Persona r={GODIN} x={540} y={1300} s={0.85} panza={1} inclina={-8} cabeza={{ boca: 'sonrisa', cejas: 'cansado', parpado: 0.4 }} brazoI={{ e: [-200, 160], m: [-60, 200], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [80, 220], mano: 'abierta' }} />
        </Comedor>
        <Plato x={540} y={1470} s={0.9} vacio />
        {/* huesitos en el plato */}
        <g transform="translate(560,1440) scale(0.25) rotate(20)"><rect x={-120} y={-20} width={240} height={40} rx={20} fill="#f4ecd8" {...P} /><circle cx={-120} cy={-20} r={26} fill="#f4ecd8" {...P} /><circle cx={-120} cy={20} r={26} fill="#f4ecd8" {...P} /><circle cx={120} cy={-20} r={26} fill="#f4ecd8" {...P} /><circle cx={120} cy={20} r={26} fill="#f4ecd8" {...P} /></g>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // y dices que no puedes ni una cucharada más.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff8a5a', '#3a0e08']} bokeh={false}>
      <Cam cx={540} cy={1120} s={1.05}>
        <Comedor mesaY={1480}>
          <Persona r={GODIN} x={330} y={1300} s={0.8} panza={1} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 40], m: [260 + Math.sin(f / 2) * 30, -60], mano: 'abierta' }} />
          <Persona r={VALE} x={790} y={1300} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -20], mano: 'puño' }} brazoD={abajoD} />
        </Comedor>
        {/* cuchara que ofrece Vale */}
        <g transform={`translate(${790 - 300 * 0.8 - 20},${1300 - 20 * 0.8 - 10}) rotate(-20)`}>
          <rect x={-150} y={-10} width={150} height={20} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
          <ellipse cx={-170} cy={0} rx={40} ry={26} fill="#c8ccd8" {...P} strokeWidth={4} />
          <ellipse cx={-170} cy={-4} rx={30} ry={16} fill="#e8a040" />
        </g>
      </Cam>
      <Tache x={300} y={700} s={1.5 * pop(f, 30)} />
    </Stage>
  );
};

const P5: React.FC = () => { // Pero llega el momento del postre
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb0c8', '#3a0a24']} bokeh={false}>
      <Cam cx={540} cy={1100} s={1.0}>
        <Comedor mesaY={1560}>
          <Persona r={GODIN} x={260} y={1380} s={0.7} panza={1} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
        </Comedor>
        <Carrito x={ip(f, [0, 30], [1400, 720])} y={1180} s={1.0} />
        <Persona r={VALE} x={ip(f, [0, 30], [1400, 720]) + 60} y={900} s={0.55} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-200, 100], m: [-260, 260], mano: 'puño' }} brazoD={abajoD} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y, curiosamente, las ganas de comer regresan.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff7aa0', '#3a0a1a']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 100], [1100, 1000])} s={ip(f, [0, 100], [1.0, 1.15])}>
        <Comedor mesaY={1480}>
          <Persona r={GODIN} x={540} y={1300} s={0.85} panza={1} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0.6], sudor: 0 }} brazoI={{ e: [-220, 0], m: [-260, -180], mano: 'puño' }} brazoD={{ e: [220, 0], m: [260, -180], mano: 'puño' }} />
        </Comedor>
        <Pastel x={540} y={1430} s={0.6} brilla={1} />
      </Cam>
      <Medidor x={540} y={640} s={1.0} v={ip(f, [10, 70], [0.05, 0.95])} />
    </Stage>
  );
};

const P7: React.FC = () => { // Esto tiene una explicación científica
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8a070', '#3a2008']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 76], [1.0, 1.06])}>
        <Aula pizarron={<g>
          <g transform={`translate(330,800) scale(${0.5 * pop(f, 4)})`}><Pollo x={0} y={0} /></g>
          <g transform={`translate(760,820) scale(${0.45 * pop(f, 12)})`}><Pastel x={0} y={0} /></g>
          <path d="M470,800 L590,800" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 16" opacity={pop(f, 18)} />
        </g>}>
          <Persona r={LUPE} x={760} y={1400} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.5] }} brazoI={{ e: [-220, -40], m: [-330, -240], mano: 'señala' }} brazoD={abajoD} />
          <Persona r={GODIN} x={250} y={1500} s={0.65} panza={1} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.6] }} brazoI={abajoI} brazoD={abajoD} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // llamada saciedad sensorial específica.
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad8c8', '#0a2a28']} tarjeta={false} s={ip(f, [0, 84], [1.15, 1.0])}>
      {/* plato dividido: pollo gris vs pastel brillante */}
      <circle cx={540} cy={1120} r={400} fill="#fff" {...P} />
      <circle cx={540} cy={1120} r={330} fill="none" stroke="#e0e4ec" strokeWidth={12} />
      <line x1={540} y1={720} x2={540} y2={1520} stroke={INK} strokeWidth={8} strokeDasharray="22 16" />
      <g opacity={ip(f, [10, 40], [1, 0.45])}><Pollo x={380} y={1120} s={0.9} r={-20} cara="aburrido" /></g>
      <Pastel x={720} y={1160} s={0.62} brilla={pop(f, 30)} />
      <Tache x={380} y={870} s={1.2 * pop(f, 22)} />
      <Palomita x={720} y={870} s={1.2 * pop(f, 36)} />
    </Info>
  );
};

const P9: React.FC = () => { // Cuando comes durante un rato,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8603a', '#2a0e08']} bokeh={false}>
      <Cam cx={540} cy={1100} s={1.0}>
        <Comedor mesaY={1480}>
          <Reloj x={820} y={800} r={140} hora={ip(f, [0, 50], [8, 9.5])} cara ojos="normal" />
          <Persona r={GODIN} x={430} y={1300} s={0.85} cabeza={{ boca: f % 12 < 6 ? 'mastica' : 'sonrisa', cejas: 'normal', mira: [0, 0.6] }} brazoI={abajoI} brazoD={{ e: [200, 40], m: [70, -60 + Math.sin(f / 3) * 30], mano: 'puño' }} />
        </Comedor>
        <Plato x={430} y={1490} s={0.9} montaña={0.6} />
        <g transform={`translate(${430 + 70 * 0.85 + 10},${1300 - 70 * 0.85 + Math.sin(f / 3) * 25}) scale(0.28) rotate(-40)`}><Pollo x={0} y={0} /></g>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // tu cerebro empieza a perder interés
  const f = useCurrentFrame();
  const dentro = f >= 26;
  return (
    <Info c={['#9a8ae8', '#140a3a']} tarjeta={false} s={dentro ? ip(f, [26, 60], [1.3, 1.05]) : ip(f, [0, 24], [1.0, 2.4])} cy={dentro ? 1100 : ip(f, [0, 24], [1100, 1000])}>
      {!dentro ? <CabezaCorte x={540} y={1180} s={1.6} abre={ip(f, [6, 14], [0, 1])} brillo={1} />
        : <g>
          <CerebroReal x={540} y={1120} s={1.15} izq="dormido" der="dormido" />
          <Impacto x={540} y={1100} t={(f - 26) / 14} r={460} />
          <Zzz x={820} y={760} s={1.4} />
        </g>}
    </Info>
  );
};

const P11: React.FC = () => { // en los sabores que estás consumiendo.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffc070', '#4a2008']} s={ip(f, [0, 62], [1.0, 1.03])}>
      <GraficaSSS t={lin(f, [0, 50], [0.1, 1])} />
      <Callout x={735} y={1460 - 700 * (0.9 - 5 * 0.13)} tx={780} ty={760} t="Agrado" o={pop(f, 40)} s={1.2} />
    </Info>
  );
};

const P12: React.FC = () => { // Pero cuando aparece un alimento diferente,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ac8', '#4a0a30']} s={ip(f, [0, 64], [1.0, 1.04])}>
      <GraficaSSS t={1} pastel={ip(f, [8, 40], [0, 1])} />
    </Info>
  );
};

const P13: React.FC = () => { // como algo dulce,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb0d0', '#5a0a3a']} tarjeta={false} s={ip(f, [0, 34], [1.3, 1.05])}>
      <Pastel x={540} y={1200} s={1.6} cara brilla={1} />
    </Info>
  );
};

const P14: React.FC = () => { // tu deseo de comer puede aumentar nuevamente.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff7aa0', '#3a0a1a']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 90], [1.05, 1.2])}>
        <Comedor mesaY={1480}>
          <Persona r={GODIN} x={540} y={1300} s={0.85} panza={1} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [0, 0.8] }} brazoI={{ e: [-220, 80], m: [-120, 160], mano: 'puño' }} brazoD={{ e: [220, 80], m: [120, 160], mano: 'puño' }} />
        </Comedor>
        <Pastel x={540} y={1440} s={0.55} />
        <Corazones x={540} y={900} n={5} />
      </Cam>
      <Medidor x={540} y={640} v={ip(f, [6, 60], [0.2, 1])} />
      <path d={`M880,${780 - ip(f, [6, 60], [0, 60])} l30,-40 l30,40`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    </Stage>
  );
};

const P15: React.FC = () => { // Es como si tu cerebro dijera:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1440']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 56], [1.0, 1.12])}>
        <SalaControl>
          <g transform={`translate(540,1180) scale(${1.3 * pop(f, 2)})`}><Cerebro ojos="normal" boca="o" patas={1} /></g>
        </SalaControl>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // «Del pollo ya tuve suficiente,
  const f = useCurrentFrame();
  return (
    <Info c={['#e8a860', '#3a1a08']} tarjeta={false}>
      <g transform="translate(360,1150) scale(1.2)"><Cerebro ojos="sueño" boca="plana" patas={1} /></g>
      <Pollo x={ip(f, [10, 40], [760, 880])} y={1250} s={0.85} r={ip(f, [10, 40], [0, 30])} cara="aburrido" />
      {/* mano del cerebro empujando: flecha */}
      <path d="M520,1250 L660,1250" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.85} />
      <path d="M630,1220 L670,1250 L630,1280" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
      <Tache x={860} y={980} s={1.3 * pop(f, 24)} />
    </Info>
  );
};

const P17: React.FC = () => { // pero ese pastel todavía lo quiero».
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ac8', '#4a0a30']} tarjeta={false} s={ip(f, [0, 82], [1.0, 1.08])}>
      <g transform={`translate(380,1120) scale(1.2) rotate(${Math.sin(f / 5) * 5})`}><Cerebro ojos="feliz" boca="grande" patas={1} /></g>
      <Pastel x={750} y={1260} s={0.7} cara brilla={1} />
      <Corazones x={560} y={860} n={6} />
    </Info>
  );
};

const P18: React.FC = () => { // Además, los alimentos dulces pueden activar
  const f = useCurrentFrame();
  return (
    <Info c={['#9a8ae8', '#140a3a']} tarjeta={false} s={ip(f, [0, 30], [1.0, 2.2])} cy={ip(f, [0, 30], [1100, 1050])}>
      <CabezaCorte x={540} y={1180} s={1.6} brillo={1} />
      <g transform={`translate(240,1500) scale(${0.35 * pop(f, 0)})`}><Pastel x={0} y={0} /></g>
      <FlujoFlecha a={[330, 1440]} b={[480, 1240]} c="#ff5aa0" o={pop(f, 6)} curva={-60} />
    </Info>
  );
};

const P19: React.FC = () => { // los circuitos cerebrales relacionados con la recompensa y el placer,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffc070', '#3a1408']} tarjeta={false} s={ip(f, [0, 110], [1.15, 1.0])}>
      <CircuitoRecompensa x={540} y={1100} s={1.35} t={lin(f, [6, 50], [0, 1])} />
      <Impacto x={540 - 150 * 1.35} y={1100 + 40 * 1.35} t={(f - 40) / 14} r={200} c="#ffd23f" />
      <Callout x={540 + 40 * 1.35} y={1100 + 140 * 1.35} tx={600} ty={1560} t="Área tegmental" o={pop(f, 20)} s={1.05} />
      <Callout x={540 - 150 * 1.35} y={1100 + 40 * 1.35} tx={360} ty={1660} t="Recompensa" o={pop(f, 50)} s={1.2} />
      <Callout x={540 - 250 * 1.35} y={1100 - 80 * 1.35} tx={300} ty={720} t="Dopamina" o={pop(f, 70)} s={1.2} />
    </Info>
  );
};

const P20: React.FC = () => { // haciendo que tengas ganas de probarlos
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff8a5a', '#3a0e08']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 58], [1100, 1000])} s={ip(f, [0, 58], [1.0, 1.3])}>
        <Comedor mesaY={1480}>
          <Persona r={GODIN} x={460} y={1300} s={0.85} panza={1} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0.8], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [220, 20], m: [330, 80], mano: 'abierta' }} />
        </Comedor>
        <Pastel x={760} y={1440} s={0.6} brilla={1} />
        {/* gotita de antojo */}
        <path transform={`translate(${460 + 30},${1300 - 200 * 0.85 + 90 + ((f * 2) % 40)})`} d="M0,-16 C8,-4 12,4 12,10 A12,12 0 0 1 -12,10 C-12,4 -8,-4 0,-16 Z" fill="#9ad8ff" stroke={INK} strokeWidth={4} />
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // incluso cuando ya estás satisfecho.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9aa8', '#4a0a18']} tarjeta={false} s={ip(f, [0, 76], [1.1, 1.0])}>
      <g transform="translate(540,1180) scale(1.7)"><Estomago lleno={1} ojos="sueño" boca="plana" /></g>
      <Medidor x={540} y={700} v={1} c="#ffb03a" />
      <Palomita x={900} y={700} s={1.1 * pop(f, 20)} />
    </Info>
  );
};

const P22: React.FC = () => { // Por eso puedes tener el estómago lleno
  const f = useCurrentFrame();
  return (
    <Info c={['#3a6ab8', '#0a1430']} tarjeta={false} s={ip(f, [0, 60], [1.0, 1.08])}>
      <SiluetaRX x={540} y={1260} s={1.05} lleno={ip(f, [0, 40], [0.4, 1])} />
      <Callout x={500} y={1200} tx={760} ty={1000} t="Estómago" o={pop(f, 16)} s={1.2} />
    </Info>
  );
};

const P23: React.FC = () => { // y aun así querer chocolate,
  const f = useCurrentFrame();
  return (
    <Info c={['#c8804a', '#2a1008']} tarjeta={false} s={ip(f, [0, 58], [1.2, 1.0])}>
      <Chocolate x={540} y={1100} s={1.6 * pop(f, 0)} r={-10} />
    </Info>
  );
};

const P24: React.FC = () => { // helado o cualquier otro postre.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb0d0', '#4a0a30']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 70], [1.0, 1.1])}>
        <Cocina barraY={1460}>
          <Helado x={300} y={1100} s={1.1 * pop(f, 0)} r={-8} />
          <Carrito x={ip(f, [10, 40], [1400, 760])} y={1180} s={0.9} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // Así que no,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 42], [1.0, 1.15])}>
        <Consultorio>
          <Persona r={LUPE} x={540} y={1260} s={0.85} inclina={Math.sin(f / 3) * 10} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [260, -160], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // no tienes un segundo estómago escondido.
  const f = useCurrentFrame();
  return (
    <Info c={['#3a6ab8', '#0a1430']} tarjeta={false} s={ip(f, [0, 76], [1.0, 1.1])}>
      <SiluetaRX x={540} y={1260} s={1.05} fantasma={pop(f, 6)} tache={pop(f, 40)} />
    </Info>
  );
};

const P27: React.FC = () => { // ¡Tu hambre terminó,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9aa8', '#4a0a18']} tarjeta={false} s={ip(f, [0, 36], [1.0, 1.1])}>
      <g transform="translate(540,1180) scale(1.6)"><Estomago lleno={1} ojos="cerrados" boca="sonrisa" /></g>
      <Zzz x={800} y={820} s={1.5} />
      <Palomita x={300} y={760} s={1.2 * pop(f, 6)} />
    </Info>
  );
};

const P28: React.FC = () => { // pero tus ganas de postre todavía no recibieron el memorándum!
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ac0e8', '#0a2440']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 160], [1.0, 1.1])}>
        <Sala>
          <Sillon x={700} y={1180} w={560} />
          <Persona r={GODIN} x={700} y={1260} s={0.8} panza={1} cabeza={{ boca: f > 70 ? 'dientes' : 'grande', cejas: 'arriba', mira: [-1, 0.4] }} brazoI={{ e: [-220, 40], m: [-300, -120], mano: 'abierta' }} brazoD={{ e: [220, 40], m: [300, -120], mano: 'abierta' }} />
        </Sala>
        {/* el cerebro manda el memo, pero el mensajero va lentísimo */}
        <g transform={`translate(${ip(f, [0, 160], [-60, 260])},1460) scale(0.9)`}><Mensajero color="#7ed957" sobre paso={0.4} /></g>
        <Carta x={ip(f, [0, 160], [40, 340])} y={1250} s={0.4} r={-10} />
        {/* las ganas de postre: pastelito con gorrito de fiesta, comiendo sin enterarse */}
        <g transform={`translate(400,${1160 - Math.abs(Math.sin(f / 5)) * 30})`}>
          <Pastel x={0} y={0} s={0.45} cara />
          <path d="M-30,-90 L0,-190 L30,-90 Z" fill="#ffd23f" {...P} strokeWidth={5} />
          <circle cx={0} cy={-196} r={14} fill="#ff5aa0" {...P} strokeWidth={4} />
        </g>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'destello'], [140, P3, 'barrido'], [168, P4, 'empuje'], [252, P5, 'barrido'], [298, P6, 'zoom'],
  [404, P7, 'iris'], [480, P8, 'barrido'], [564, P9, 'fundido'], [614, P10, 'zoom'], [674, P11, 'barrido'], [736, P12, 'destello'],
  [800, P13, 'zoom'], [834, P14, 'barrido'], [924, P15, 'iris'], [980, P16, 'barrido'], [1037, P17, 'destello'], [1119, P18, 'zoom'],
  [1202, P19, 'zoom'], [1314, P20, 'barrido'], [1372, P21, 'empuje'], [1449, P22, 'iris'], [1510, P23, 'barrido'], [1569, P24, 'destello'],
  [1640, P25, 'barrido'], [1683, P26, 'zoom'], [1760, P27, 'fundido'], [1796, P28, 'destello'],
];
const CLAVES = ['lleno,', 'cucharada', 'postre', 'saciedad', 'interés', 'dulce,', 'pastel', 'recompensa', 'estómago', 'segundo', 'memorándum!'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
