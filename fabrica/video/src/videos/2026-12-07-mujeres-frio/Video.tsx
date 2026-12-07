/**
 * ¿Por qué las mujeres suelen sentir más frío? (2026-12-07) — voz y guion del usuario (ElevenLabs «Titan», 46,8 s) + remate
 * Protagonista: Sofi. Secundarios: el barbudo (su pareja fija), El Godín (oficina) y la Dra. Lupe.
 * Datos del guion: menos masa muscular en promedio → menos calor en reposo; estrógenos y vasos sanguíneos de manos y pies;
 * el ciclo menstrual cambia la temperatura corporal. Metáforas: musculitos-calentador, estrógeno con corona girando una
 * llave del vaso sanguíneo, termómetro empujado por hormonas, termostato en «modo Antártida» con pingüinos.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, mix } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Hormona, Corazones, Cifra, Cobija, Nieve } from '../../lib/Utileria';
import { Musculito } from '../../lib/Escenas2';
import { Sala, Sillon, Consultorio, TejidoCuerpo, Vaho, Carambanos } from '../../lib/Invierno';
import { Oficina, Laboratorio, Gimnasio, CalendarioPared, Microscopio, Mancuerna } from '../../lib/Lugares';
import { Reloj } from '../../lib/Escenarios';
import { Playa } from '../../lib/Invierno';
import tiempos from './tiempos.json';

export const TOTAL = 1460;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja;
const GODIN = REPARTO.oficinista;
const LUPE = REPARTO.doctora;
const ESTROGENO = '#ff8ac0';
const PROGESTERONA = '#ffb04a';

// ---------- utilería propia ----------
/** Aire acondicionado de pared con aletas y ráfagas de aire frío (fuerza 0-1); copos si nieva */
const AireAcondicionado: React.FC<{ x: number; y: number; s?: number; fuerza?: number; copos?: boolean; cara?: 'feliz' | 'malo' }> = ({ x, y, s = 1, fuerza = 1, copos = false, cara = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* ráfagas */}
      {fuerza > 0 && Array.from({ length: 5 }).map((_, i) => {
        const p = ((f * 1.6 + i * 22) % 110) / 110;
        return <path key={i} d={`M${-130 + i * 65},70 q${20 - i * 10},${60 + p * 80} ${-10 - i * 6},${140 + p * 220}`} fill="none" stroke="#bfe8ff" strokeWidth={10}
          strokeLinecap="round" opacity={(1 - p) * 0.8 * fuerza} />;
      })}
      {copos && fuerza > 0 && Array.from({ length: 10 }).map((_, i) => {
        const p = ((f * 1.2 + i * 31) % 120) / 120;
        return <g key={'c' + i} transform={`translate(${-150 + rnd(i) * 300 + Math.sin(f / 8 + i) * 20},${80 + p * 420}) rotate(${f * 3 + i * 40})`} opacity={1 - p}>
          {[0, 60, 120].map((a) => <line key={a} x1={-14} y1={0} x2={14} y2={0} stroke="#fff" strokeWidth={5} strokeLinecap="round" transform={`rotate(${a})`} />)}
        </g>;
      })}
      <rect x={-190} y={-60} width={380} height={130} rx={30} fill="#eef3f8" {...P} />
      <rect x={-170} y={30} width={340} height={26} rx={10} fill="#c8d4e0" {...P} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-160} x2={160} y1={36 + k * 6} y2={36 + k * 6} stroke={INK} strokeWidth={2} opacity={0.5} />)}
      <circle cx={150} cy={-30} r={9} fill={fuerza > 0 ? '#7ed957' : '#888'} stroke={INK} strokeWidth={3} />
      <Ojitos x={-30} y={-14} sep={34} r={16} tipo={cara === 'malo' ? 'enojo' : 'feliz'} piel="#eef3f8" />
      <Boquita x={-30} y={14} tipo={cara === 'malo' ? 'grande' : 'sonrisa'} w={16} />
    </g>
  );
};

/** Control remoto en la mano (botón que se ilumina) */
const Control: React.FC<{ x: number; y: number; s?: number; r?: number; on?: boolean }> = ({ x, y, s = 1, r = 0, on }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-34} y={-90} width={68} height={180} rx={20} fill="#3a3a4a" {...P} strokeWidth={5} />
    <circle cx={0} cy={-56} r={14} fill={on ? '#7ed957' : '#e8303a'} stroke={INK} strokeWidth={3} />
    {on && <circle cx={0} cy={-56} r={30} fill="#7ed957" opacity={0.35} />}
    {[0, 1, 2].map((k) => <rect key={k} x={-18} y={-20 + k * 30} width={36} height={16} rx={6} fill="#6a6a7a" />)}
  </g>
);

/** Bloque de hielo translúcido que encierra lo que lleve dentro (crece con a 0-1) */
const Hielo: React.FC<{ x: number; y: number; w: number; h: number; a: number }> = ({ x, y, w, h, a }) => {
  if (a <= 0) return null;
  const hh = h * a;
  return (
    <g>
      <rect x={x - w / 2} y={y + h / 2 - hh} width={w} height={hh} rx={30} fill="#bfe8ff" opacity={0.45} stroke="#e8f8ff" strokeWidth={8} />
      <rect x={x - w / 2} y={y + h / 2 - hh} width={w} height={hh} rx={30} fill="none" stroke={INK} strokeWidth={5} opacity={0.8} />
      <path d={`M${x - w / 2 + 40},${y + h / 2 - hh + 40} L${x - w / 2 + 120},${y + h / 2 - hh + 40} M${x - w / 2 + 40},${y + h / 2 - hh + 70} L${x - w / 2 + 80},${y + h / 2 - hh + 70}`}
        stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
      <path d={`M${x + w / 2 - 50},${y + h / 2 - 120} l-30,-50 l20,-30`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
    </g>
  );
};

/** Llamita (calor) con ojitos; t = tamaño 0-1 */
const Llama: React.FC<{ x: number; y: number; s?: number; t?: number; seed?: number }> = ({ x, y, s = 1, t = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const w = 1 + Math.sin(f / 3 + seed) * 0.08;
  if (t <= 0.02) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${s * t * w},${s * t / w})`}>
      <circle cy={-50} r={80} fill="#ffb04a" opacity={0.25} />
      <path d="M0,-130 C30,-90 70,-60 60,-10 C54,30 26,44 0,44 C-26,44 -54,30 -60,-10 C-66,-50 -30,-60 -20,-100 C-10,-80 -4,-90 0,-130 Z" fill="#ff7a2a" {...P} strokeWidth={5} />
      <path d="M0,-70 C16,-50 34,-30 28,-4 C24,18 12,26 0,26 C-12,26 -26,18 -28,-4 C-30,-24 -12,-40 0,-70 Z" fill="#ffd23f" />
      <Ojitos y={-6} sep={14} r={8} tipo="feliz" piel="#ffd23f" />
    </g>
  );
};

/** Termómetro grande de pared (nivel 0-1), con bulbo y marcas */
const Termometro: React.FC<{ x: number; y: number; s?: number; nivel: number; cara?: boolean }> = ({ x, y, s = 1, nivel, cara = true }) => {
  const h = 560, top = -h;
  const col = mix('#3f9fe0', '#e8303a', nivel);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-60} y={top - 40} width={120} height={h + 60} rx={60} fill="#f4f6f8" {...P} />
      <rect x={-26} y={top} width={52} height={h} rx={26} fill="#dfe6ee" stroke={INK} strokeWidth={4} />
      <rect x={-20} y={-h * nivel} width={40} height={h * nivel + 20} rx={20} fill={col} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={30} x2={i % 2 ? 46 : 56} y1={top + 40 + i * 64} y2={top + 40 + i * 64} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
      <circle cy={60} r={90} fill={col} {...P} />
      <ellipse cx={-30} cy={30} rx={22} ry={14} fill="#fff" opacity={0.5} />
      {cara && <><Ojitos y={56} sep={28} r={16} tipo={nivel < 0.35 ? 'susto' : 'feliz'} piel={col} /><Boquita y={92} tipo={nivel < 0.35 ? 'o' : 'sonrisa'} w={14} /></>}
    </g>
  );
};

/** Termostato redondo de pared; a = ángulo de la perilla (grados); muestra sol a la derecha y copo/pingüino a la izquierda */
const Termostato: React.FC<{ x: number; y: number; s?: number; a: number; brillo?: number }> = ({ x, y, s = 1, a, brillo = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={230} fill="#6ec8ff" opacity={brillo * 0.3} />
    <rect x={-210} y={-210} width={420} height={420} rx={60} fill="#eef3f8" {...P} />
    <circle r={160} fill="#2a2a3a" {...P} />
    {Array.from({ length: 13 }).map((_, i) => {
      const t = i / 12, an = (-225 + t * 270) * Math.PI / 180;
      return <circle key={i} cx={Math.cos(an) * 128} cy={Math.sin(an) * 128} r={9} fill={mix('#3f9fe0', '#e8303a', t)} stroke={INK} strokeWidth={3} />;
    })}
    {/* sol (caliente) a la derecha, copo (frío) a la izquierda */}
    <g transform="translate(140,170)"><circle r={26} fill="#ffd23f" {...P} strokeWidth={4} />{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={-36} x2={0} y2={-48} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>
    <g transform="translate(-140,170)">{[0, 60, 120].map((r) => <line key={r} x1={-30} x2={30} y1={0} y2={0} stroke="#bfe8ff" strokeWidth={8} strokeLinecap="round" transform={`rotate(${r})`} />)}</g>
    <g transform={`rotate(${a})`}>
      <circle r={90} fill="#4a4a5a" {...P} />
      <rect x={-10} y={-86} width={20} height={56} rx={8} fill="#ffd23f" stroke={INK} strokeWidth={3} />
    </g>
    <Ojitos y={10} sep={30} r={14} tipo={a < -60 ? 'susto' : 'feliz'} piel="#4a4a5a" />
  </g>
);

/** Pingüino caricatura */
const Pinguino: React.FC<{ x: number; y: number; s?: number; seed?: number; mira?: [number, number]; saluda?: boolean }> = ({ x, y, s = 1, seed = 0, mira = [0, 0], saluda = false }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 6 + seed)) * 10;
  const ala = saluda ? -40 + Math.sin(f / 3) * 25 : Math.sin(f / 6 + seed) * 8;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s})`}>
      <ellipse cx={-30} cy={128} rx={34} ry={14} fill="#ff9a3c" {...P} strokeWidth={4} />
      <ellipse cx={30} cy={128} rx={34} ry={14} fill="#ff9a3c" {...P} strokeWidth={4} />
      <g transform={`rotate(${-ala},-80,0)`}><path d="M-80,-10 Q-130,40 -110,90 Q-90,60 -76,30 Z" fill="#22283a" {...P} strokeWidth={5} /></g>
      <g transform={`rotate(${8},80,0)`}><path d="M80,-10 Q130,40 110,90 Q90,60 76,30 Z" fill="#22283a" {...P} strokeWidth={5} /></g>
      <ellipse cy={20} rx={90} ry={120} fill="#22283a" {...P} />
      <ellipse cy={40} rx={62} ry={92} fill="#f4f6f8" />
      <ellipse cx={-30} cy={-70} rx={14} ry={7} fill="#fff" opacity={0.4} />
      <Ojitos y={-50} sep={26} r={16} tipo="feliz" mira={mira} piel="#f4f6f8" />
      <path d="M-16,-24 L16,-24 L0,0 Z" fill="#ff9a3c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* bufanda */}
      <path d="M-70,-4 Q0,24 70,-4 L70,18 Q0,46 -70,18 Z" fill="#e8303a" stroke={INK} strokeWidth={4} />
      <rect x={30} y={10} width={24} height={60} rx={6} fill="#e8303a" stroke={INK} strokeWidth={4} transform="rotate(-10,42,10)" />
    </g>
  );
};

/** Paisaje antártico: cielo con aurora, icebergs, suelo de hielo y nieve */
const Antartida: React.FC<{ children?: React.ReactNode; suelo?: number }> = ({ children, suelo = 1380 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#16234a" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M-400,${560 + k * 70} Q100,${420 + k * 60 + Math.sin(f / 20 + k) * 40} 540,${560 + k * 60} T1480,${520 + k * 70}`} fill="none"
          stroke={['#7affd9', '#7ed957', '#8a7ae0'][k]} strokeWidth={50 - k * 10} opacity={0.25} strokeLinecap="round" />
      ))}
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={460 + rnd(i + 5) * 380} r={2 + rnd(i + 2) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 10 + i))} />)}
      {[[-60, 1, 360], [520, 0.8, 300], [1040, 1.1, 400]].map(([x, s, h], i) => (
        <g key={i} transform={`translate(${x},${suelo})`}>
          <path d={`M-260,0 L-180,${-h * (s as number)} L-60,${-h * (s as number) - 60} L60,${-h * (s as number) + 20} L180,${-h * (s as number) - 30} L280,0 Z`} fill="#dff1ff" {...P} />
          <path d={`M-60,${-h * (s as number) - 60} L-20,0 L-200,0 Z`} fill="#a8d4f0" opacity={0.7} />
        </g>
      ))}
      <rect x={-400} y={suelo} width={1880} height={1000} fill="#eef8ff" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-300 + i * 230},${suelo + 120 + (i % 3) * 140} q60,-20 120,0`} fill="none" stroke="#a8d4f0" strokeWidth={8} strokeLinecap="round" />)}
      {children}
      <Nieve n={40} y0={440} />
    </g>
  );
};

/** Palomita verde (sin texto) */
const Palomita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={90} fill="#7ed957" {...P} />
    <path d="M-44,0 L-12,34 L48,-30" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-44,0 L-12,34 L48,-30" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// brazos útiles
const ABRAZA = { brazoI: { e: [-150, 230] as [number, number], m: [60, 200] as [number, number], mano: 'puño' as const }, brazoD: { e: [150, 230] as [number, number], m: [-60, 190] as [number, number], mano: 'puño' as const } };

// =============== planos ===============
const P1: React.FC = () => { // ¿Eres de las mujeres que encienden el aire acondicionado...
  const f = useCurrentFrame();
  const on = f > 40;
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.2]) : ip(f, [8, 95], [1.2, 1.05]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1150} s={z}>
        <Sala piso={1800}>
          <AireAcondicionado x={540} y={760} s={0.9 * pop(f, 0)} fuerza={on ? lin(f, [40, 55], [0, 1]) : 0} />
          <Sillon x={540} y={1340} w={900} c="#c86a4a" />
          <Persona r={SOFI} x={540} y={1430} s={1.05} inclina={on ? Math.sin(f / 10) * 3 : 0}
            cabeza={{ boca: on ? 'sonrisa' : 'abierta', cejas: on ? 'arriba' : 'cansado', mira: on ? [0, -1] : [0.3, -0.6], sudor: on ? 0 : 1 }}
            brazoI={{ e: [-230, 210], m: [-80, 320] }}
            brazoD={{ e: [240, 60], m: [230, -110], mano: 'puño' }} />
          <Control x={540 + 230 * 1.05} y={1430 - 160} s={0.9} r={-10} on={on} />
          {!on && [0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 240},${1150 - ((f * 2 + k * 30) % 90)} q16,-20 0,-40 q-16,-20 0,-40`} fill="none" stroke="#ffb04a" strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // y cinco minutos después están buscando una cobija?
  const f = useCurrentFrame();
  const frio = lin(f, [10, 50], [0, 1]);
  const [sx] = shake(f, 4 * frio);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 90], [1100, 1180])} s={ip(f, [0, 90], [1.0, 1.15])}>
        <Sala piso={1800}>
          <AireAcondicionado x={540} y={760} s={0.9} copos cara="malo" />
          <Reloj x={900} y={820} r={70} hora={3 + f / 4} />
          <Sillon x={540} y={1340} w={900} c="#c86a4a" />
          <g transform={`translate(${sx},0)`}>
            <Persona r={SOFI} x={540} y={1430} s={1.05}
              cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, -0.8], sudor: 0 }} {...ABRAZA} />
          </g>
          {/* cobija que llega volando desde la izquierda */}
          <g transform={`translate(${ip(f, [40, 70], [-900, 0])},${ip(f, [40, 70], [-200, 0])})`}>
            <Cobija y={1330} c="#3f6fae" />
          </g>
          <Vaho x={540} y={1180} s={0.8} cada={25} />
          <g opacity={0.5 * frio}><Nieve n={20} y0={450} /></g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // ¿O de las que entran a una oficina y sienten que están trabajando dentro de un congelador?
  const f = useCurrentFrame();
  const hielo = ip(f, [110, 140], [0, 1]);
  const frio = lin(f, [30, 110], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 150], [540, 480])} cy={1150} s={ip(f, [0, 110, 150], [1.0, 1.05, 1.18])}>
        <Oficina mesaY={1420} silla={false}>
          <Carambanos x0={-100} x1={1180} y={600} n={16} />
          <AireAcondicionado x={500} y={760} s={0.7} copos fuerza={1} cara="malo" />
          {/* El Godín feliz en mangas cortas */}
          <Persona r={GODIN} x={900} y={1020} s={0.7} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }}
            brazoI={{ e: [-200, 150], m: [-120, 260] }} brazoD={{ e: [210, 160], m: [140, 290] }} />
          <Persona r={SOFI} x={330} y={1240} s={0.9}
            cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.5, -0.4], parpado: 0.2 * frio }} {...ABRAZA} />
          <g opacity={frio}><Vaho x={330} y={1050} s={0.7} cada={22} /></g>
          <g opacity={frio * 0.8}><Nieve n={26} y0={450} /></g>
          <Hielo x={330} y={1120} w={520} h={680} a={hielo} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // ¡No estás exagerando!
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 50], [1.12, 1.02])}>
        <Consultorio piso={1640}>
          <Persona r={SOFI} x={330} y={1380} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.2] }} {...ABRAZA} />
          <Cobija y={1500} c="#3f6fae" />
          <Persona r={LUPE} x={800} y={1360} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-200, 60], m: [-270, -80], mano: 'señala' }} />
          <Palomita x={560} y={800} s={1.2 * pop(f, 6)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Hay ciencia detrás.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 56], [1.0, 1.1])}>
        <Laboratorio>
          <Microscopio x={760} y={1260} s={1.0 * pop(f, 0)} />
          <Persona r={LUPE} x={330} y={1200} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] }}
            brazoD={{ e: [220, 60], m: [330, -60], mano: 'señala' }} />
          <Termometro x={760} y={820} s={0.45 * pop(f, 14)} nivel={0.25 + 0.1 * Math.sin(f / 6)} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // En promedio, las mujeres tienen menos masa muscular que los hombres,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 120], [1.0, 1.08])}>
        <Gimnasio piso={1600}>
          <Persona r={SOFI} x={290} y={1300} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.3, -0.6] }}
            brazoI={{ e: [-220, 60], m: [-180, -90], mano: 'puño' }} brazoD={{ e: [220, 60], m: [180, -90], mano: 'puño' }} />
          <Barbudo x={790} y={1300} s={0.75} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [-0.3, -0.6] }}
            brazoI={{ e: [-220, 60], m: [-180, -90], mano: 'puño' }} brazoD={{ e: [220, 60], m: [180, -90], mano: 'puño' }} />
          <Mancuerna x={290} y={1560} s={0.8} />
          <Mancuerna x={790} y={1560} s={1.1} />
          {/* musculitos: 2 para ella, 3 para él (en promedio) */}
          {[[200, 930], [380, 930]].map(([x, y], i) => <Musculito key={'s' + i} x={x} y={y} s={0.75 * pop(f, 20 + i * 8)} pose="flexiona" seed={i} />)}
          {[[650, 930], [800, 890], [950, 930]].map(([x, y], i) => <Musculito key={'b' + i} x={x} y={y} s={0.85 * pop(f, 50 + i * 8)} pose="flexiona" seed={i + 3} />)}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // y eso puede significar que producen menos calor cuando están en reposo.
  const f = useCurrentFrame();
  const reposo = lin(f, [90, 110], [0, 1]);
  const nivel = ip(f, [0, 120], [0.55, 0.3]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 130], [1.05, 0.98])}>
        <TejidoCuerpo tono={0.3} frio={reposo * 0.6}>
          {[[250, 1560], [540, 1600], [830, 1560]].map(([x, y], i) => (
            <g key={i}>
              <Llama x={x} y={y - 150} s={0.9} t={(i === 1 ? 1 : 0.6) * (1 - 0.6 * reposo)} seed={i} />
              <Musculito x={x} y={y} s={1.0} pose={reposo > 0.5 ? 'duerme' : 'normal'} seed={i} />
            </g>
          ))}
          <Termometro x={540} y={1180} s={0.5} nivel={nivel} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

/** Vaso sanguíneo con llave de paso (cierra 0-1) y glóbulos que corren hacia una mano */
const VasoLlave: React.FC<{ cierra: number; giro: number }> = ({ cierra, giro }) => {
  const f = useCurrentFrame();
  const y = 1300, x0 = -200, x1 = 1280, px = 430;
  const h = 90, hp = h * (1 - cierra * 0.7);
  const d = `M${x0},${y - h / 2} L${px - 90},${y - h / 2} Q${px},${y - hp / 2} ${px + 90},${y - h / 2} L${x1},${y - h / 2} L${x1},${y + h / 2} L${px + 90},${y + h / 2} Q${px},${y + hp / 2} ${px - 90},${y + h / 2} L${x0},${y + h / 2} Z`;
  const vel = 7 * (1 - cierra * 0.8);
  return (
    <g>
      <path d={d} fill="#ff8a8a" {...P} />
      {Array.from({ length: 12 }).map((_, i) => {
        const xx = x0 + 20 + ((i * 120 + f * vel) % (x1 - x0 - 40));
        const pasa = xx < px || i % 3 === 0 || cierra < 0.3;
        if (!pasa) return null;
        return <ellipse key={i} cx={xx} cy={y + Math.sin(i * 2) * 14} rx={26} ry={17} fill="#d8202e" stroke={INK} strokeWidth={4} />;
      })}
      {/* llave de paso */}
      <g transform={`translate(${px},${y - hp / 2 - 10})`}>
        <rect x={-16} y={-110} width={32} height={110} fill="#c8ccd8" {...P} strokeWidth={5} />
        <g transform={`translate(0,-120) rotate(${giro})`}>
          <circle r={70} fill="none" stroke={INK} strokeWidth={26} />
          <circle r={70} fill="none" stroke="#e8303a" strokeWidth={14} />
          {[0, 60, 120].map((a) => <line key={a} x1={-70} x2={70} y1={0} y2={0} stroke={INK} strokeWidth={10} transform={`rotate(${a})`} />)}
          <circle r={18} fill="#c8ccd8" {...P} strokeWidth={4} />
        </g>
      </g>
    </g>
  );
};

const P8: React.FC = () => { // Además, los estrógenos influyen en la regulación de los vasos sanguíneos,
  const f = useCurrentFrame();
  const giro = ip(f, [40, 120], [0, 200]);
  const cierra = ip(f, [40, 120], [0, 0.85]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 136], [500, 560])} cy={1180} s={ip(f, [0, 136], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.4} frio={cierra * 0.4}>
          <VasoLlave cierra={cierra} giro={giro} />
          <Hormona x={430 + 150} y={1000} s={0.95 * pop(f, 24)} c={ESTROGENO} acc="corona" ojos="feliz" boca="sonrisa"
            brazos={[-30 + Math.sin(f / 4) * 20, 30 - Math.sin(f / 4) * 20]} rot={-10} />
          {/* mano al final del vaso, palideciendo */}
          <g transform="translate(1040,1300)">
            <ellipse rx={110} ry={90} fill={mix('#e0a070', '#9ac8ee', cierra)} {...P} />
            {[-60, -20, 20, 60].map((dy, i) => <rect key={i} x={70} y={dy - 18} width={90} height={36} rx={18} fill={mix('#e0a070', '#9ac8ee', cierra)} {...P} strokeWidth={5} />)}
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // haciendo que las manos y los pies puedan sentirse más fríos.
  const f = useCurrentFrame();
  const azul = lin(f, [10, 60], [0, 1]);
  const frota = Math.sin(f / 2.5) * 30;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 112], [1050, 1180])} s={ip(f, [0, 60, 112], [1.6, 1.4, 1.2])}>
        <Sala piso={1800}>
          <Persona r={SOFI} x={540} y={1300} s={1.0} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.6] }}
            brazoI={{ e: [-200, 230], m: [-30 + frota, 120], mano: 'abierta' }} brazoD={{ e: [200, 230], m: [30 - frota, 140], mano: 'abierta' }} />
          {/* manos heladas: tinte azul y escarcha */}
          <ellipse cx={540} cy={1430} rx={200} ry={110} fill="#6ec8ff" opacity={azul * 0.4} />
          <Vaho x={540} y={1320} s={0.6} cada={20} />
          {/* pies con calcetines y carámbanos */}
          <g transform="translate(540,1700)">
            {[-1, 1].map((sg) => (
              <g key={sg} transform={`translate(${sg * 120},0)`}>
                <ellipse rx={110} ry={56} fill={mix('#c86a4a', '#9ac8ee', azul)} {...P} />
                <ellipse cx={0} cy={-10} rx={70} ry={20} fill="#fff" opacity={0.3} />
                <path d="M-60,50 l10,40 l10,-40 M0,52 l10,50 l10,-50 M50,48 l8,36 l8,-36" fill="#dff4ff" stroke={INK} strokeWidth={3} opacity={azul} />
              </g>
            ))}
          </g>
          {azul > 0.5 && [0, 1, 2, 3].map((k) => (
            <g key={k} transform={`translate(${380 + k * 110},${1420 + Math.sin(k) * 40}) rotate(${f * 2 + k * 30}) scale(${0.6 + 0.3 * Math.abs(Math.sin(f / 8 + k))})`}>
              {[0, 60, 120].map((a) => <line key={a} x1={-18} x2={18} y1={0} y2={0} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />)}
            </g>
          ))}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Y durante el ciclo menstrual,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 47], [1.1, 1.0])}>
        <Sala piso={1800}>
          <CalendarioPared x={540} y={980} s={1.1} cara hojas={(f / 20) % 1} />
          <Hormona x={220} y={1450} s={0.7 * pop(f, 6)} c={ESTROGENO} acc="corona" baila={1} seed={0} />
          <Hormona x={860} y={1450} s={0.7 * pop(f, 14)} c={PROGESTERONA} acc="moño" baila={1} seed={2} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // las hormonas también modifican la temperatura corporal.
  const f = useCurrentFrame();
  const nivel = 0.5 + 0.22 * Math.sin(f / 14);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 97], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.3}>
          <Termometro x={540} y={1420} s={1.1} nivel={nivel} />
          {/* la progesterona empuja hacia arriba, el estrógeno jala */}
          <Hormona x={300} y={1100 - 220 * (nivel - 0.5)} s={0.65 * pop(f, 4)} c={PROGESTERONA} acc="moño" brazos={[-60, 60]} ojos="feliz" seed={1} />
          <Hormona x={780} y={1100 + 220 * (nivel - 0.5)} s={0.65 * pop(f, 12)} c={ESTROGENO} acc="corona" brazos={[60, -60]} ojos="feliz" seed={3} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que la próxima vez que necesites tres cobijas en pleno verano,
  const f = useCurrentFrame();
  const [sx] = shake(f, 3);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 126], [560, 520])} cy={1200} s={ip(f, [0, 126], [1.05, 1.15])}>
        <Playa horizonte={1050}>
          {/* el barbudo sudando con abanico */}
          <Barbudo x={810} y={1380} s={0.75} cabeza={{ boca: 'abierta', cejas: 'cansado', mira: [-1, 0], sudor: 1 }}
            brazoD={{ e: [220, 60], m: [200 + Math.sin(f / 2) * 30, -80], mano: 'abierta' }} />
          {/* Sofi bajo tres cobijas */}
          <g transform={`translate(${sx},0)`}>
            <Persona r={SOFI} x={330} y={1400} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.4, -0.3] }} {...ABRAZA} />
            {['#3f6fae', '#e8453a', '#7ed957'].map((c, i) => {
              const t0 = 30 + i * 22;
              const yy = 1540 - i * 105;
              const fondo = i === 0 ? 1820 : yy + 150;
              return (
                <g key={i} transform={`translate(0,${ip(f, [t0, t0 + 14], [-900, 0])})`} opacity={f > t0 ? 1 : 0}>
                  <path d={`M90,${yy} Q330,${yy - 60} 570,${yy} L${590 - i * 6},${fondo} Q330,${fondo + 30} ${70 + i * 6},${fondo} Z`} fill={c} {...P} />
                  <path d={`M90,${yy} Q330,${yy - 60} 570,${yy} L570,${yy + 40} Q330,${yy - 20} 90,${yy + 40} Z`} fill="#f4f1ea" {...P} strokeWidth={4} />
                </g>
              );
            })}
            {f > 30 && <Cifra x={330} y={880} texto={String(Math.min(3, Math.floor((f - 30) / 22) + 1))} s={0.6 * pop(f, 30)} />}
          </g>
          <Vaho x={330} y={1180} s={0.6} cada={24} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // recuerda: tu cuerpo no está fallando…
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1170} s={ip(f, [0, 90], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Persona r={SOFI} x={340} y={1380} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} {...ABRAZA} />
          <Cobija y={1500} c="#3f6fae" />
          <Persona r={LUPE} x={790} y={1360} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }}
            brazoI={{ e: [-210, 120], m: [-330, 60], mano: 'abierta' }} />
          <Palomita x={560} y={830} s={0.9 * pop(f, 50)} />
          <Corazones x={340} y={900} n={4} o={lin(f, [55, 70], [0, 1])} c="#ff8ac0" />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // ¡Simplemente parece que tiene el termostato configurado...
  const f = useCurrentFrame();
  const a = ip(f, [40, 85], [60, -130]);
  const [sx, sy] = f > 80 && f < 95 ? shake(f, 8) : [0, 0];
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1100 + sy} s={ip(f, [0, 60, 97], [1.0, 1.25, 1.4])}>
        <Sala piso={1800}>
          <Termostato x={540} y={1100} s={1.05} a={a} brillo={lin(f, [70, 90], [0, 1])} />
          <g opacity={lin(f, [70, 90], [0, 1])}><Nieve n={24} y0={450} /></g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // ...en modo Antártida! + remate
  const f = useCurrentFrame();
  const guino = f > 40;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 85], [1150, 1200])} s={ip(f, [0, 85], [1.2, 1.05])}>
        <Antartida suelo={1350}>
          <Persona r={SOFI} x={540} y={1380} s={0.95}
            cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [0.6, 0], ojoGuino: guino && f < 70 }}
            brazoI={{ e: [-150, 230], m: [60, 200], mano: 'puño' }}
            brazoD={guino ? { e: [230, 40], m: [210, -120], mano: 'puño' } : { e: [150, 230], m: [-60, 190], mano: 'puño' }} />
          <Cobija y={1520} c="#e8453a" />
          <Pinguino x={170} y={1560} s={0.8 * pop(f, 6)} seed={0} mira={[1, 0]} saluda />
          <Pinguino x={910} y={1580} s={0.75 * pop(f, 14)} seed={2} mira={[-1, 0]} />
          <Pinguino x={760} y={1700} s={0.55 * pop(f, 22)} seed={4} mira={[-1, -0.3]} />
        </Antartida>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [88, P2, 'barrido'], [178, P3, 'zoom'], [330, P4, 'destello'], [378, P5, 'barrido'], [428, P6, 'iris'],
  [546, P7, 'zoom'], [676, P8, 'empuje'], [806, P9, 'barrido'], [918, P10, 'fundido'], [965, P11, 'zoom'],
  [1062, P12, 'barrido'], [1188, P13, 'fundido'], [1278, P14, 'iris'], [1375, P15, 'destello'],
];
const CLAVES = ['cobija?', 'congelador?', 'exagerando!', 'ciencia', 'muscular', 'calor', 'estrógenos', 'fríos.', 'menstrual,', 'temperatura', 'tres', 'fallando…', 'Antártida!'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
