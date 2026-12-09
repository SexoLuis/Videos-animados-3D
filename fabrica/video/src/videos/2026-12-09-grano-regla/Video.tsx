/**
 * ¿Por qué sale el grano justo antes de la regla? (2026-12-09) — voz y guion del usuario (ElevenLabs «Dan», 58,4 s) + remate
 * Protagonista: Sofi. Secundarias: la Dra. Lupe y otras mujeres del reparto.
 * Metáforas: hormonas con accesorios (el estrógeno se va de vacaciones con maleta, la progesterona con corona manda),
 * corte de piel con glándula de grasa, poro con puerta que se cierra, bacterias en bufé y el grano con carita que se va.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, mix, Zzz, rnd } from '../../lib/base';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import { CabezaProps } from '../../lib/Barbudo';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Cifra, BurbujaSueno, Hormona, Bacteria, Corazones } from '../../lib/Utileria';
import { Bano, Parque } from '../../lib/Escenas2';
import { Sala, Sillon, Consultorio, TejidoCuerpo, Posada } from '../../lib/Invierno';
import { CalendarioPared } from '../../lib/Lugares';
import { SalaControl } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1807;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja;
const LUPE = REPARTO.doctora;
const MUJERES = [REPARTO.pareja, REPARTO.deportista, REPARTO.doctora, REPARTO.abuela];
const ESTRO = '#ff8ac0';
const PROGE = '#ffb04a';

// ---------- utilería propia ----------
/** El grano: bulto rojo-rosado con punta blanca; con carita opcional */
const Granito: React.FC<{ x: number; y: number; s?: number; cara?: boolean; ojos?: 'normal' | 'feliz' | 'susto' | 'cerrados'; brilla?: number; sombrero?: boolean }> = ({ x, y, s = 1, cara = false, ojos = 'feliz', brilla = 0, sombrero = false }) => {
  const f = useCurrentFrame();
  const late = 1 + Math.sin(f / 4) * 0.04;
  return (
    <g transform={`translate(${x},${y}) scale(${s * late},${s / late})`}>
      {brilla > 0 && <circle r={90} fill="#ff6a6a" opacity={0.25 * brilla} />}
      <ellipse cx={0} cy={6} rx={56} ry={44} fill="#e8505b" opacity={0.45} />
      <path d="M-44,20 Q-44,-40 0,-44 Q44,-40 44,20 Q0,34 -44,20 Z" fill="#f0707a" {...P} strokeWidth={5} />
      <ellipse cx={0} cy={-30} rx={16} ry={12} fill="#fff4d0" stroke={INK} strokeWidth={3} />
      <ellipse cx={-5} cy={-34} rx={6} ry={3} fill="#fff" />
      {cara && <Ojitos y={-2} sep={16} r={9} tipo={ojos} piel="#f0707a" />}
      {cara && <Boquita y={14} tipo={ojos === 'susto' ? 'o' : 'sonrisa'} w={10} />}
      {sombrero && (
        <g transform="translate(6,-48) rotate(-8)">
          <ellipse rx={46} ry={10} fill="#3a2a5a" {...P} strokeWidth={4} />
          <path d="M-24,0 L-20,-34 L20,-34 L24,0 Z" fill="#3a2a5a" {...P} strokeWidth={4} />
          <rect x={-22} y={-12} width={44} height={8} fill="#ff5aa0" />
        </g>
      )}
    </g>
  );
};

/** Persona con grano en la barbilla (sin inclinar la cabeza). g = tamaño del grano 0-1 */
const ConGrano: React.FC<{ r: Rasgos; x: number; y: number; s: number; g: number; cabeza?: CabezaProps; cara?: boolean; ojosG?: 'normal' | 'feliz' | 'susto' | 'cerrados'; brilla?: number;
  brazoI?: any; brazoD?: any }> = ({ r, x, y, s, g, cabeza, cara, ojosG, brilla = 0, brazoI, brazoD }) => (
  <g>
    <Persona r={r} x={x} y={y} s={s} cabeza={cabeza} brazoI={brazoI} brazoD={brazoD} />
    {g > 0.01 && <Granito x={x + 72 * s} y={y - 200 * s + 152 * s} s={s * 0.42 * g} cara={cara} ojos={ojosG} brilla={brilla} />}
  </g>
);

/** Barra de chocolate con envoltura */
const Chocolate: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; mordida?: boolean }> = ({ x, y, s = 1, r = 0, cara = true, mordida = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d={mordida ? 'M-70,-110 L20,-110 Q30,-90 50,-96 Q60,-80 70,-84 L70,110 L-70,110 Z' : 'M-70,-110 L70,-110 L70,110 L-70,110 Z'} fill="#6a3a22" {...P} />
    {[0, 1, 2].map((i) => [0, 1].map((j) => (i > 0 || j === 0 || !mordida) && <rect key={i + '-' + j} x={-58 + j * 62} y={-98 + i * 50} width={54} height={42} rx={6} fill="#7e4a2c" stroke="#4a2414" strokeWidth={4} />))}
    <path d="M-70,40 L70,10 L70,110 Q70,122 58,122 L-58,122 Q-70,122 -70,110 Z" fill="#e8453a" {...P} />
    <path d="M-70,40 L70,10" stroke="#ffd23f" strokeWidth={10} />
    {cara && <Ojitos y={74} sep={24} r={13} tipo="feliz" piel="#e8453a" />}
  </g>
);

/** X roja grande que tacha (0-1) */
const Tacha: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => t <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${s * t})`}>
    {[-1, 1].map((sg) => (
      <g key={sg}>
        <line x1={-150} y1={-150 * sg} x2={150} y2={150 * sg} stroke={INK} strokeWidth={56} strokeLinecap="round" />
        <line x1={-150} y1={-150 * sg} x2={150} y2={150 * sg} stroke="#e8303a" strokeWidth={38} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** Gato negro de "mala suerte" (cara sola) */
const GatoNegro: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 9) * 5})`}>
      <path d="M-90,-40 L-80,-130 L-30,-80 L30,-80 L80,-130 L90,-40 Q100,80 0,90 Q-100,80 -90,-40 Z" fill="#2a2430" {...P} />
      <ellipse cx={-36} cy={-10} rx={20} ry={24} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      <ellipse cx={36} cy={-10} rx={20} ry={24} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      <ellipse cx={-36} cy={-10} rx={6} ry={18} fill={INK} /><ellipse cx={36} cy={-10} rx={6} ry={18} fill={INK} />
      <path d="M-8,24 L8,24 L0,34 Z" fill="#ff8ac0" />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 20},34 L${sg * 80},26 M${sg * 20},40 L${sg * 80},46`} stroke="#ddd" strokeWidth={3} />)}
    </g>
  );
};

/** Maleta de viaje */
const Maleta: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-26,-70 L-26,-96 L26,-96 L26,-70" fill="none" stroke={INK} strokeWidth={12} />
    <rect x={-80} y={-70} width={160} height={130} rx={16} fill="#3fb8a8" {...P} />
    <rect x={-80} y={-20} width={160} height={14} fill="#2a8a7a" />
    <circle cx={-40} cy={20} r={14} fill="#ffd23f" stroke={INK} strokeWidth={3} />
    <rect x={10} y={8} width={44} height={28} rx={6} fill="#ff8ac0" stroke={INK} strokeWidth={3} />
  </g>
);

/** Palmera chiquita (vacaciones) */
const Palmera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-14,0 Q-24,-150 10,-280 L30,-280 Q8,-150 14,0 Z" fill="#a8703a" {...P} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(20,-280) rotate(${-150 + i * 60 + Math.sin(f / 10 + i) * 5})`} d="M0,0 Q60,-40 140,0 Q60,-10 0,0 Z" fill="#4ccf6a" {...P} strokeWidth={5} />)}
      <circle cx={10} cy={-270} r={14} fill="#7a4a2a" {...P} strokeWidth={4} /><circle cx={34} cy={-266} r={14} fill="#7a4a2a" {...P} strokeWidth={4} />
    </g>
  );
};

/**
 * Corte de piel con un poro: superficie en y=sy, folículo hacia abajo, glándula de grasa con carita.
 * grasa 0-1 (gotas que suben), cierre 0-1 (puerta del poro), hincha 0-1 (piel inflamada), bact = n.º de bacterias dentro.
 */
const PielCorte: React.FC<{ sy?: number; grasa: number; cierre: number; hincha?: number; bact?: number; comen?: boolean; glandulaOjos?: 'normal' | 'susto' | 'feliz' | 'cerrados' }> = ({ sy = 860, grasa, cierre, hincha = 0, bact = 0, comen = false, glandulaOjos = 'normal' }) => {
  const f = useCurrentFrame();
  const cw = 70; // medio ancho del canal
  const bulto = hincha * 60;
  // superficie de la piel: dos lomas a los lados del poro que se inflan
  const sup = `M-400,${sy} L300,${sy} Q${540 - cw - 40},${sy - bulto} ${540 - cw},${sy} L${540 + cw},${sy} Q${540 + cw + 40},${sy - bulto} 780,${sy} L1480,${sy}`;
  const nGotas = Math.round(4 + grasa * 14);
  return (
    <g>
      {/* aire arriba (zona de subtítulos): degradado oscuro */}
      <rect x={-400} y={-300} width={1880} height={sy + 300} fill="#2a1830" />
      {/* epidermis */}
      <path d={`${sup} L1480,${sy + 110} L-400,${sy + 110} Z`} fill={mix('#f1b38a', '#f08080', hincha * 0.5)} {...P} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-380 + i * 120},${sy + 50} q30,-12 60,0`} fill="none" stroke="#dc9670" strokeWidth={5} />)}
      {/* dermis */}
      <rect x={-400} y={sy + 110} width={1880} height={1400} fill={mix('#f4a0a0', '#f07080', hincha * 0.6)} {...P} />
      {Array.from({ length: 22 }).map((_, i) => <path key={'v' + i} d={`M${-360 + rnd(i) * 1800},${sy + 200 + rnd(i + 7) * 900} q40,${-20 + rnd(i + 3) * 40} 90,0 q40,20 80,-10`} fill="none" stroke="#e07080" strokeWidth={6} opacity={0.6} />)}
      {/* vaso sanguíneo */}
      <path d={`M-400,${sy + 820} Q200,${sy + 760} 540,${sy + 840} Q900,${sy + 920} 1480,${sy + 820}`} fill="none" stroke={INK} strokeWidth={60} />
      <path d={`M-400,${sy + 820} Q200,${sy + 760} 540,${sy + 840} Q900,${sy + 920} 1480,${sy + 820}`} fill="none" stroke="#c8303a" strokeWidth={48} />
      {/* folículo (canal) */}
      <path d={`M${540 - cw},${sy} L${540 - cw + 10},${sy + 520} Q540,${sy + 600} ${540 + cw - 10},${sy + 520} L${540 + cw},${sy} Z`} fill="#f8d8c0" {...P} />
      <path d={`M540,${sy + 560} Q${530 + Math.sin(f / 20) * 6},${sy + 200} ${560},${sy - 220}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      {/* gotas de grasa en el canal */}
      {Array.from({ length: nGotas }).map((_, i) => {
        const vel = cierre > 0.5 ? 0.4 : 2.2;
        const tope = sy + 30 + cierre * 30;
        const p = ((f * vel + i * 37) % 480) / 480;
        let gy = sy + 500 - p * 520;
        if (cierre > 0.5) gy = Math.max(gy, tope + (i % 5) * 34); // se amontonan bajo la puerta
        const gx = 540 + Math.sin(i * 2.3) * (cw - 30);
        const sale = cierre < 0.5 && gy < sy ? 1 : 0;
        return <ellipse key={i} cx={gx} cy={sale ? sy - 10 : gy} rx={18} ry={15} fill="#ffe066" stroke={INK} strokeWidth={4} opacity={sale ? 0 : 1} />;
      })}
      {/* glándula de grasa con carita */}
      <g transform={`translate(${540 + cw + 70},${sy + 400}) scale(${1 + grasa * 0.25 + Math.sin(f / 4) * 0.04 * grasa})`}>
        <path d="M-60,-10 Q-70,-80 0,-84 Q80,-86 84,-10 Q90,70 10,76 Q-70,80 -60,-10 Z" fill="#ffd84a" {...P} />
        {[[-24, 40], [40, 30], [30, -50]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={10} fill="#f0b820" />)}
        <Ojitos y={-14} sep={22} r={15} tipo={glandulaOjos} piel="#ffd84a" />
        <Boquita y={22} tipo={grasa > 0.6 ? 'grande' : 'sonrisa'} w={16} />
      </g>
      <path d={`M${540 + cw + 10},${sy + 400} L${540 + cw - 6},${sy + 400}`} stroke={INK} strokeWidth={30} />
      <path d={`M${540 + cw + 14},${sy + 400} L${540 + cw - 10},${sy + 400}`} stroke="#ffd84a" strokeWidth={18} />
      {/* bacterias dentro */}
      {Array.from({ length: bact }).map((_, i) => (
        <Bacteria key={i} x={540 + (i % 2 ? 1 : -1) * 18} y={sy + 150 + i * 110} s={0.42} c={['#9a6ae0', '#7ed957', '#6ec8ff', '#ff9a3c'][i % 4]}
          gorro={comen} boca={comen ? 'grande' : 'sonrisa'} ojos={comen ? 'feliz' : 'normal'} baila={comen ? 0.6 : 0.2} seed={i} />
      ))}
      {/* puerta del poro */}
      {[-1, 1].map((sg) => (
        <g key={sg} transform={`translate(${540 + sg * (cw + 4 - cierre * cw)},${sy - 6})`}>
          <rect x={sg < 0 ? -cw : 0} y={-16} width={cw} height={32} rx={8} fill="#c8805a" {...P} strokeWidth={5} />
          <circle cx={sg < 0 ? -12 : 12} cy={0} r={6} fill="#ffd23f" stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/** Boleto de entrada (sin texto) */
const Boleto: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-130,-60 L130,-60 L130,-20 Q110,0 130,20 L130,60 L-130,60 L-130,20 Q-110,0 -130,-20 Z" fill="#ffd23f" {...P} />
    <line x1={60} y1={-52} x2={60} y2={52} stroke={INK} strokeWidth={4} strokeDasharray="8 8" />
    <path d="M-40,-30 L-30,-6 L-4,-6 L-24,10 L-16,34 L-40,20 L-64,34 L-56,10 L-76,-6 L-50,-6 Z" fill="#ff5aa0" stroke={INK} strokeWidth={4} />
    <circle cx={96} cy={0} r={16} fill="#ff5aa0" stroke={INK} strokeWidth={4} />
  </g>
);

/** Gorrito de fiesta (cono) para colocar sobre una hormona */
const GorroFiesta: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = '#3f7fe0', r = 10 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,0 L0,-110 L40,0 Z" fill={c} {...P} strokeWidth={5} />
    <path d="M-26,-36 L26,-36 M-14,-72 L14,-72" stroke="#fff" strokeWidth={8} />
    <circle cx={0} cy={-114} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
  </g>
);

/** Confeti que cae */
const Confeti: React.FC<{ n?: number; y0?: number }> = ({ n = 30, y0 = 450 }) => {
  const f = useCurrentFrame();
  const cols = ['#ff5aa0', '#ffd23f', '#4ccf6a', '#6ec8ff', '#ff9a3c'];
  return <g>{Array.from({ length: n }).map((_, i) => {
    const y = y0 + ((f * (3 + rnd(i) * 3) + rnd(i + 9) * 1400) % 1400);
    const x = rnd(i + 3) * 1080 + Math.sin(f / 10 + i) * 30;
    return <rect key={i} x={x} y={y} width={18} height={10} fill={cols[i % 5]} transform={`rotate(${f * 4 + i * 30},${x},${y})`} />;
  })}</g>;
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué el grano más grande de tu vida siempre sale justo antes de la regla…
  const f = useCurrentFrame();
  const g = ip(f, [6, 26], [0, 1.25]);
  const z = f < 26 ? ip(f, [0, 26], [1.0, 1.25]) : ip(f, [26, 136], [1.25, 1.35]);
  const [sx, sy] = f > 24 && f < 44 ? shake(f, 9 * Math.exp(-(f - 24) / 7)) : [0, 0];
  const cy = ip(f, [0, 26, 136], [1150, 1240, 1260]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540 + sx} cy={cy + sy} s={z}>
        <Bano lavaboY={1820}>
          <ConGrano r={SOFI} x={540} y={1640} s={2.2} g={g} brilla={lin(f, [26, 40], [0, 1])}
            cabeza={{ boca: f > 26 ? 'o' : 'sonrisa', cejas: f > 26 ? 'arriba' : 'normal', mira: f > 26 ? [0.3, 0.8] : [0, 0] }}
            brazoI={{ e: [-200, 220], m: [-60, 330] }} brazoD={{ e: [200, 220], m: [60, 330] }} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // y justo antes de la fiesta?
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 59], [500, 560])} cy={1180} s={ip(f, [0, 59], [1.0, 1.12])}>
        <Posada piso={1560}>
          <ConGrano r={SOFI} x={540} y={1500} s={1.0} g={1.3} brilla={0.6 + 0.4 * Math.sin(f / 3)}
            cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [-0.6, 0.2], sudor: 1 }}
            brazoI={{ e: [-210, 120], m: [-80, -60], mano: 'abierta' }} />
          <Confeti n={24} y0={500} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // No es mala suerte ni es el chocolate:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 73], [1.05, 1.15])}>
        <Sala piso={1700}>
          <Sillon x={540} y={1300} w={900} c="#6a5ac0" />
          <g transform={`translate(300,1040) scale(${pop(f, 0)})`}><GatoNegro x={0} y={0} s={1.0} /><Tacha x={0} y={0} s={0.7} t={pop(f, 18)} /></g>
          <g transform={`translate(780,1050) scale(${pop(f, 30)})`}><Chocolate x={0} y={0} s={1.0} r={10} /><Tacha x={0} y={0} s={0.7} t={pop(f, 50)} /></g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // son tus hormonas haciendo una fiesta sin invitarte.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 94], [1.12, 1.0])}>
        <TejidoCuerpo tono={0.3}>
          {[[300, 1050, ESTRO, 0], [760, 1000, PROGE, 1], [520, 1380, '#9a7ae0', 2], [860, 1420, '#6ec8ff', 3], [200, 1420, '#7ed957', 4]].map(([x, y, c, i]) => (
            <g key={i as number}>
              <Hormona x={x as number} y={y as number} s={0.7 * pop(f, (i as number) * 5)} c={c as string} baila={1} seed={i as number} boca="grande" brazos={[-60 + Math.sin(f / 4 + (i as number)) * 30, 60 - Math.sin(f / 4) * 30]} />
              <GorroFiesta x={(x as number) + 10} y={(y as number) - 60 - Math.abs(Math.sin(f / 5 + (i as number))) * 20} s={0.6 * pop(f, (i as number) * 5)} c={['#3f7fe0', '#ff5aa0', '#ffd23f', '#4ccf6a', '#ff9a3c'][i as number]} />
            </g>
          ))}
          {/* Sofi mirando por una ventanita, sin invitación */}
          <BurbujaSueno x={830} y={700} s={0.6 * pop(f, 40)} desdeX={760} desdeY={900}>
            <g transform="scale(0.5) translate(-540,-1150)">
              <ConGrano r={SOFI} x={540} y={1300} s={0.9} g={1.2} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-0.8, 0.4] }} />
            </g>
          </BurbujaSueno>
          <Confeti n={20} y0={480} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Una semana antes de la regla, el estrógeno se va de vacaciones
  const f = useCurrentFrame();
  const camina = ip(f, [40, 100], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1170} s={ip(f, [0, 100], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.2}>
          <CalendarioPared x={360} y={920} s={0.7} cara hojas={lin(f, [0, 35], [0, 1])} />
          <Palmera x={930} y={1560} s={1.0 * pop(f, 30)} />
          <g transform={`translate(${560 + camina * 360},${1300 + Math.abs(Math.sin(f / 4)) * -16 * (camina > 0 && camina < 1 ? 1 : 0)})`}>
            <Hormona x={0} y={0} s={0.85} c={ESTRO} acc="lentes" boca="sonrisa" brazos={[30, -40]} />
            <Maleta x={-120} y={80} s={0.8} r={-6} />
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y la progesterona toma el mando. ¿Y cuál es su primera orden?
  const f = useCurrentFrame();
  const pal = ip(f, [40, 60], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 114], [540, 640])} cy={1200} s={ip(f, [0, 114], [1.0, 1.15])}>
        <SalaControl modo={0} palanca={pal}>
          <Hormona x={620} y={1180} s={1.1 * pop(f, 6)} c={PROGE} acc="corona" boca={f > 70 ? 'grande' : 'sonrisa'} ojos={f > 70 ? 'enojo' : 'feliz'} brazos={[0, f > 40 ? -70 : 0]} />
        </SalaControl>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // "¡Piel, produce grasa… y mucha!"
  const f = useCurrentFrame();
  const g = ip(f, [10, 80], [0.1, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 88], [540, 640])} cy={ip(f, [0, 88], [1180, 1240])} s={ip(f, [0, 60, 88], [1.0, 1.05, 1.25])}>
        <PielCorte grasa={g} cierre={0} glandulaOjos={g > 0.6 ? 'susto' : 'normal'} />
        <g transform="translate(200,700)">
          <Hormona x={0} y={0} s={0.6} c={PROGE} acc="corona" boca="grande" ojos="enojo" brazos={[0, -80]} />
        </g>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Encima, la piel se hincha un poquito y aprieta los poros, como una puerta que se cierra con la grasa adentro.
  const f = useCurrentFrame();
  const h = ip(f, [20, 70], [0, 1]);
  const c = ip(f, [100, 140], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 186], [1250, 1100])} s={ip(f, [0, 100, 186], [1.0, 1.05, 1.35])}>
        <PielCorte grasa={1} cierre={c} hincha={h} glandulaOjos={c > 0.8 ? 'susto' : 'normal'} />
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // ¿El resultado? Las bacterias de tu piel encuentran bufé libre…
  const f = useCurrentFrame();
  const n = Math.min(4, Math.floor(lin(f, [20, 70], [0, 4.99])));
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1240} s={ip(f, [0, 128], [1.15, 1.25])}>
        <PielCorte grasa={1} cierre={1} hincha={1} bact={n} comen={f > 70} glandulaOjos="cerrados" />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // y ¡pum! Grano gigante en la barbilla.
  const f = useCurrentFrame();
  const g = f < 10 ? 0.4 : 0.4 + 1.5 * pop(f, 10, 8, 200);
  const [sx, sy] = f > 10 && f < 32 ? shake(f, 14 * Math.exp(-(f - 10) / 8)) : [0, 0];
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560 + sx} cy={ip(f, [0, 76], [1200, 1300]) + sy} s={ip(f, [0, 12, 76], [1.2, 1.4, 1.5])}>
        <Bano lavaboY={1820}>
          <ConGrano r={SOFI} x={540} y={1640} s={2.2} g={g} brilla={1} cara ojosG="feliz"
            cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.4, 0.8], sudor: 1 }}
            brazoI={{ e: [-200, 220], m: [-60, 330] }} brazoD={{ e: [200, 220], m: [60, 330] }} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Por eso 6 de cada 10 mujeres dicen que su cara "florece" justo en esos días.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1230} s={ip(f, [0, 152], [1.0, 1.06])}>
        <Parque camino={1700}>
          {Array.from({ length: 10 }).map((_, i) => {
            const col = i % 5, fila = Math.floor(i / 5);
            const x = 140 + col * 200, y = 1060 + fila * 380;
            const t0 = 4 + i * 4;
            const conGrano = [0, 2, 3, 5, 7, 9].includes(i);
            const g = conGrano ? pop(f, 50 + i * 4) : 0;
            return (
              <g key={i} transform={`translate(${x},${y}) scale(${pop(f, t0)}) translate(${-x},${-y})`}>
                <ConGrano r={MUJERES[i % 4]} x={x} y={y} s={0.36} g={g * 1.6}
                  cabeza={{ boca: g > 0.5 ? 'o' : 'sonrisa', cejas: g > 0.5 ? 'arriba' : 'normal' }} />
              </g>
            );
          })}
          <Cifra x={540} y={1850} texto="6/10" s={0.8 * pop(f, 50)} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // No es tu imaginación: es tu ciclo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 72], [520, 580])} cy={1130} s={ip(f, [0, 72], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <CalendarioPared x={540} y={820} s={0.6 * pop(f, 0)} cara hojas={(f / 30) % 1} />
          <ConGrano r={SOFI} x={790} y={1420} s={0.85} g={1.2} cabeza={{ boca: f > 36 ? 'sonrisa' : 'o', cejas: 'arriba', mira: [-1, -0.3] }} />
          <Persona r={LUPE} x={260} y={1400} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, -0.4] }}
            brazoD={{ e: [220, 0], m: [330, -120], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // La buena noticia: cuando llega la regla, las hormonas se calman y el grano se va como
  const f = useCurrentFrame();
  const vuelve = ip(f, [20, 70], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 117], [1.1, 1.0])}>
        <TejidoCuerpo tono={0.1}>
          <CalendarioPared x={820} y={880} s={0.6} cara hojas={lin(f, [0, 20], [0, 1])} />
          <Hormona x={340} y={1250} s={0.9} c={PROGE} acc="corona" ojos={f > 60 ? 'cerrados' : 'sueño'} boca={f > 60 ? 'bostezo' : 'plana'} rot={f > 60 ? -12 : 0} />
          {f > 60 && <Zzz x={420} y={1080} />}
          <g transform={`translate(${1250 - vuelve * 520},1350)`}>
            <Hormona x={0} y={0} s={0.75} c={ESTRO} acc="lentes" boca="sonrisa" brazos={[30, -40]} />
            <Maleta x={110} y={80} s={0.7} r={6} />
          </g>
          {/* el termómetro de "inflamación" baja */}
          <g transform="translate(150,1620)">
            <rect x={-30} y={-220} width={60} height={240} rx={30} fill="#f4f6f8" {...P} />
            <rect x={-16} y={-200 + ip(f, [40, 110], [20, 170])} width={32} height={200 - ip(f, [40, 110], [20, 170])} rx={14} fill={mix('#e8303a', '#6ec8ff', ip(f, [40, 110], [0, 1]))} />
            <circle cx={0} cy={30} r={40} fill={mix('#e8303a', '#6ec8ff', ip(f, [40, 110], [0, 1]))} {...P} />
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P13b: React.FC = () => { // llegó… sin pedir perdón.
  const f = useCurrentFrame();
  const sale = ip(f, [10, 80], [0, 1]);
  const s = 2.2, x = 540, y = 1640;
  const gx0 = x + 72 * s, gy0 = y - 200 * s + 152 * s;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 87], [600, 720])} cy={1250} s={ip(f, [0, 87], [1.25, 1.1])}>
        <Bano lavaboY={1820}>
          <Persona r={SOFI} x={x} y={y} s={s} cabeza={{ boca: sale > 0.4 ? 'sonrisa' : 'o', cejas: 'arriba', mira: [1, 0.4] }}
            brazoI={{ e: [-200, 220], m: [-60, 330] }} brazoD={{ e: [200, 220], m: [60, 330] }} />
          <Granito x={gx0 + sale * 520} y={gy0 - Math.abs(Math.sin(f / 3)) * 30 * (sale > 0 && sale < 1 ? 1 : 0) - sale * 40} s={0.9} cara ojos="normal" sombrero />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Así que no fue el chocolate: fue tu progesterona organizando una fiesta…
  const f = useCurrentFrame();
  const burb = pop(f, 62);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 124], [480, 560])} cy={1180} s={ip(f, [0, 124], [1.0, 1.1])}>
        <Sala piso={1780}>
          <Sillon x={420} y={1360} w={800} c="#6a5ac0" />
          <ConGrano r={SOFI} x={400} y={1470} s={0.95} g={0.8}
            cabeza={{ boca: 'sonrisa', cejas: f > 50 ? 'picaro' : 'arriba', mira: f > 60 ? [1, -0.6] : [0.6, 0.3] }}
            brazoD={{ e: [200, 120], m: [250, 0], mano: 'puño' }} />
          <Chocolate x={660} y={1380} s={0.45} r={-10} mordida cara={false} />
          {burb > 0 && (
            <BurbujaSueno x={790} y={830} s={0.8 * burb} desdeX={560} desdeY={1100}>
              <g transform="translate(-10,10)">
                <Hormona x={0} y={0} s={0.7} c={PROGE} acc="corona" baila={1} boca="grande" brazos={[-70, 70]} />
                <Corazones x={0} y={-40} n={3} o={0.8} c="#ffd23f" />
              </g>
            </BurbujaSueno>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // y tu cara pagó la entrada.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 58], [1240, 1280])} s={ip(f, [0, 8, 58], [1.15, 1.3, 1.35])}>
        <Bano lavaboY={1820}>
          <ConGrano r={SOFI} x={540} y={1640} s={2.2} g={1.2} cara ojosG="feliz"
            cabeza={{ boca: 'plana', cejas: 'cansado', mira: [0.5, 0.7], parpado: 0.35 }}
            brazoI={{ e: [-200, 220], m: [-60, 330] }} brazoD={{ e: [200, 220], m: [60, 330] }} />
          <Boleto x={760} y={1660} s={0.7 * pop(f, 6)} r={-14} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // ¿A ti también te visita el mismo grano cada mes? + remate
  const f = useCurrentFrame();
  const guino = f > 90;
  const asoma = ip(f, [30, 60], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 143], [1200, 1160])} s={ip(f, [0, 143], [1.15, 1.05])}>
        <Sala piso={1780}>
          <Sillon x={540} y={1360} w={900} c="#6a5ac0" />
          <CalendarioPared x={850} y={880} s={0.55} cara hojas={(f / 40) % 1} />
          <g transform={`translate(${850 + 150 * asoma},${960 - 40 * asoma}) rotate(${Math.sin(f / 5) * 10})`}>
            <Granito x={0} y={0} s={0.9 * asoma + 0.01} cara ojos="feliz" sombrero />
          </g>
          <Persona r={SOFI} x={430} y={1480} s={1.0}
            cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [1, -0.5], ojoGuino: guino && f < 120 }}
            brazoI={{ e: [-200, 210], m: [-60, 300] }} brazoD={guino ? { e: [230, 40], m: [260, -110], mano: 'señala' } : { e: [200, 210], m: [60, 300] }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [136, P2, 'barrido'], [195, P3, 'destello'], [268, P4, 'zoom'], [362, P5, 'empuje'], [462, P6, 'barrido'],
  [576, P7, 'zoom'], [664, P8, 'fundido'], [850, P9, 'iris'], [978, P10, 'destello'], [1054, P11, 'barrido'],
  [1206, P12, 'iris'], [1278, P13, 'fundido'], [1395, P13b, 'barrido'], [1482, P14, 'destello'], [1606, P15, 'zoom'], [1664, P16, 'fundido'],
];
const CLAVES = ['grano', 'fiesta?', 'chocolate:', 'hormonas', 'vacaciones', 'progesterona', 'grasa…', 'poros,', 'puerta', 'bacterias', 'gigante', '6', 'ciclo.', 'calman', 'perdón.', 'entrada.', 'mes?'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
