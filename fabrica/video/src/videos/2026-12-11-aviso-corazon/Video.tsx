/**
 * Tu erección puede avisar un infarto años antes (2026-12-11) — 46,2 s + remate
 * Protagonista: el barbudo. Secundarias: Sofi (pareja) y la Dra. Lupe; cameo de Don Chema.
 * Fuentes: Mayo Clinic (arterias del pene de 1-2 mm; la DE precede 3-5 años), Henry Ford (2-5 años), Cleveland Clinic.
 * Metáforas: arterias como tuberías con glóbulos plomeros, villanos (colesterol, presión, cigarro), flor marchita en el buró,
 * corazón con sirena y corazón que toca la puerta. Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita, Corazon, Mensajero } from '../../lib/Cuerpo';
import { Cifra, CamaPareja, Corazones } from '../../lib/Utileria';
import { Recamara } from '../../lib/Escenarios';
import { TejidoCuerpo, Consultorio } from '../../lib/Invierno';
import { Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { Grasita, Lupa } from '../../lib/Escenas2';
import { Pastilla } from '../../lib/Intimo';
import tiempos from './tiempos.json';

export const TOTAL = 1441;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora, CHEMA = REPARTO.abuelo;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };

// ---------- utilería propia ----------
/** Corazón con cara (de Cuerpo) en x,y con escala, sirena opcional en la cabeza */
const CorazonX: React.FC<{ x: number; y: number; s?: number; bpm?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'sueño' | 'enojo'; boca?: 'sonrisa' | 'o' | 'plana' | 'triste' | 'grande'; sirena?: boolean }> =
  ({ x, y, s = 1, bpm = 80, ojos = 'normal', boca = 'sonrisa', sirena = false }) => {
    const f = useCurrentFrame();
    const giro = (f * 12) % 360;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {sirena && (
          <g transform="translate(0,-150)">
            <circle r={150} fill="#ff3a4a" opacity={0.18 + 0.12 * Math.sin(f / 2)} />
            {[0, 180].map((a) => (
              <path key={a} d="M0,0 L-60,-260 L60,-260 Z" fill="#ff5a5a" opacity={0.25} transform={`rotate(${giro + a})`} />
            ))}
            <rect x={-50} y={-10} width={100} height={26} rx={6} fill="#4a4a5a" {...P} strokeWidth={5} />
            <path d="M-38,-10 Q-38,-80 0,-80 Q38,-80 38,-10 Z" fill={f % 10 < 5 ? '#ff3a4a' : '#ff8a8a'} {...P} strokeWidth={5} />
            <ellipse cx={-12} cy={-52} rx={10} ry={16} fill="#fff" opacity={0.6} />
          </g>
        )}
        <Corazon bpm={bpm} ojos={ojos} boca={boca} />
      </g>
    );
  };

/** Arteria horizontal: pared roja, luz interior, glóbulos que corren; placa amarilla que la estrecha en x = xp */
const Arteria: React.FC<{ y: number; w: number; x0?: number; x1?: number; placa?: number; xp?: number; vel?: number; seed?: number; grietas?: number }> =
  ({ y, w, x0 = -300, x1 = 1380, placa = 0, xp = 560, vel = 1, seed = 0, grietas = 0 }) => {
    const f = useCurrentFrame();
    const L = x1 - x0, rx = w * 0.26, sp = rx * 3.2, n = Math.ceil(L / sp) + 1;
    const tapada = placa > 0.75;
    const alto = placa * w * 0.4;
    return (
      <g>
        <rect x={x0} y={y - w / 2} width={L} height={w} fill="#c8404a" stroke={INK} strokeWidth={8} />
        <rect x={x0} y={y - w / 2 + w * 0.13} width={L} height={w * 0.74} fill="#6a1626" />
        <line x1={x0} y1={y - w / 2 + w * 0.06} x2={x1} y2={y - w / 2 + w * 0.06} stroke="#ff9aa0" strokeWidth={Math.max(3, w * 0.04)} opacity={0.6} />
        {Array.from({ length: n }).map((_, k) => {
          let x = x0 + ((f * 6 * vel + k * sp + seed * 37) % L);
          if (tapada && x > xp - w * 0.9 - alto) {
            x = xp - w * 0.9 - alto - (k % 4) * rx * 1.6 + Math.sin(f / 2 + k) * 3;
          }
          const yy = y + Math.sin(k * 1.7 + seed) * w * 0.12;
          return (
            <g key={k} transform={`translate(${x},${yy})`}>
              <ellipse rx={rx} ry={rx * 0.82} fill="#e8453a" stroke={INK} strokeWidth={Math.max(3, w * 0.03)} />
              <ellipse rx={rx * 0.45} ry={rx * 0.35} fill="#b8302a" />
              {w > 120 && <><circle cx={-rx * 0.28} cy={-rx * 0.25} r={rx * 0.14} fill="#fff" /><circle cx={rx * 0.28} cy={-rx * 0.25} r={rx * 0.14} fill="#fff" /></>}
            </g>
          );
        })}
        {placa > 0.02 && [-1, 1].map((k) => (
          <g key={k}>
            <path d={`M${xp - w * 0.9},${y + k * w * 0.37} Q${xp},${y + k * (w * 0.37 - alto * 2)} ${xp + w * 0.9},${y + k * w * 0.37} Z`} fill="#ffd86a" stroke={INK} strokeWidth={5} />
            {[-0.4, 0, 0.4].map((d, i) => <circle key={i} cx={xp + d * w} cy={y + k * (w * 0.37 - alto * 0.8)} r={Math.max(3, w * 0.035)} fill="#e8b040" />)}
          </g>
        ))}
        {grietas > 0 && [0.2, 0.45, 0.7].map((p, i) => (
          <path key={i} d={`M${x0 + L * p},${y - w / 2} l${w * 0.08},${w * 0.12} l${-w * 0.07},${w * 0.1} l${w * 0.06},${w * 0.1}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={lin(grietas, [i * 0.3, i * 0.3 + 0.3], [0, 1])} />
        ))}
      </g>
    );
  };

/** Cigarro villano */
const Cigarro: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1, 2].map((k) => {
        const p = ((f / 40 + k / 3) % 1);
        return <circle key={k} cx={150 + p * 60} cy={-30 - p * 160} r={20 + p * 30} fill="#9a9aaa" opacity={0.6 * (1 - p)} />;
      })}
      <rect x={-140} y={-34} width={260} height={68} rx={14} fill="#f4f1ea" {...P} />
      <rect x={-140} y={-34} width={80} height={68} rx={14} fill="#e8a040" {...P} />
      <rect x={110} y={-34} width={30} height={68} rx={10} fill={f % 12 < 6 ? '#ff5a2a' : '#ffb03a'} {...P} />
      <Ojitos x={30} y={-4} sep={26} r={15} tipo="enojo" piel="#f4f1ea" />
      <Boquita x={30} y={20} tipo="plana" w={14} />
    </g>
  );
};

/** Manómetro de presión alta con cara, aguja en la zona roja */
const Manometro: React.FC<{ x: number; y: number; s?: number; v?: number }> = ({ x, y, s = 1, v = 0.9 }) => {
  const f = useCurrentFrame();
  const a = -110 + v * 220 + Math.sin(f * 1.3) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-22} y={100} width={44} height={70} fill="#8a90a8" {...P} strokeWidth={5} />
      <circle r={120} fill="#4a4a5a" {...P} />
      <circle r={100} fill="#f4f1ea" {...P} strokeWidth={5} />
      <path d="M54,-84 A100,100 0 0 1 96,30" fill="none" stroke="#ff3a4a" strokeWidth={22} />
      <g transform={`rotate(${a})`}><path d="M-8,0 L0,-86 L8,0 Z" fill="#e8303a" {...P} strokeWidth={4} /></g>
      <circle r={14} fill={INK} />
      <Ojitos y={44} sep={30} r={14} tipo="enojo" piel="#f4f1ea" />
    </g>
  );
};

/** Florero con flor que se marchita (m 0 → erguida, 1 → caída) */
const Flor: React.FC<{ x: number; y: number; s?: number; m?: number }> = ({ x, y, s = 1, m = 0 }) => {
  const curva = m * 120;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M0,-60 Q${curva * 0.3},-140 ${curva},${-200 + m * 90}`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d={`M0,-60 Q${curva * 0.3},-140 ${curva},${-200 + m * 90}`} fill="none" stroke="#5fae3a" strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(${curva},${-200 + m * 90}) rotate(${m * 110})`}>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-30} rx={20} ry={32} fill={m > 0.5 ? '#c86a7a' : '#ff5a7a'} {...P} strokeWidth={4} transform={`rotate(${a})`} />)}
        <circle r={18} fill="#ffd23f" {...P} strokeWidth={4} />
      </g>
      <path d="M-50,-70 L50,-70 L40,40 Q0,56 -40,40 Z" fill="#3fb8a8" {...P} />
      <ellipse cx={-20} cy={-40} rx={10} ry={22} fill="#fff" opacity={0.4} />
    </g>
  );
};

/** Puerta de recámara que retumba cuando la golpean */
const Puerta: React.FC<{ x: number; y: number; golpe?: number }> = ({ x, y, golpe = 0 }) => {
  const [sx] = shake(golpe * 10, golpe > 0.2 ? 6 : 0);
  return (
    <g transform={`translate(${x + sx},${y})`}>
      <rect x={-200} y={-560} width={400} height={760} fill="#4a3428" {...P} />
      <rect x={-170} y={-530} width={340} height={730} fill="#8a5a3a" {...P} />
      <rect x={-130} y={-480} width={260} height={280} rx={10} fill="#7a4a30" {...P} strokeWidth={5} />
      <rect x={-130} y={-160} width={260} height={300} rx={10} fill="#7a4a30" {...P} strokeWidth={5} />
      <circle cx={130} cy={-160} r={20} fill="#ffd23f" {...P} strokeWidth={5} />
    </g>
  );
};

/** Estetoscopio: de las orejas de Lupe al pecho del paciente (coordenadas de mundo) */
const Esteto: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => (
  <g>
    <path d={`M${x0},${y0} C${x0},${y0 + 220} ${x1 - 160},${y1 + 120} ${x1},${y1}`} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d={`M${x0},${y0} C${x0},${y0 + 220} ${x1 - 160},${y1 + 120} ${x1},${y1}`} fill="none" stroke="#3a3a4a" strokeWidth={9} strokeLinecap="round" />
    <circle cx={x1} cy={y1} r={30} fill="#c8ccd8" {...P} />
    <circle cx={x1} cy={y1} r={14} fill="#8a90a8" />
  </g>
);

const enCama = (barbudo: React.ReactNode, sofi: React.ReactNode, encima?: React.ReactNode, hora = 2.2) => (
  <CamaPareja hora={hora} cobija="#8a3a5a" personas={<>{sofi}{barbudo}</>} encima={encima} />
);

// =============== planos ===============
const P1: React.FC = () => { // Tu erección puede avisar un infarto años antes.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 40 && f < 60 ? 8 : 0);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 30, 101], [1000, 1060, 1040]) + sy} s={ip(f, [0, 30, 101], [1.7, 1.2, 1.28])}>
        <Recamara hora={2.2} tono={0.6}>
          <Barbudo x={360} y={1320} s={1.0} cabeza={{ boca: f > 40 ? 'o' : 'ondulada', cejas: 'preocupado', mira: [1, -0.4], sudor: 1 }}
            brazoI={abajoI} brazoD={{ e: [220, 120], m: [150, 60], mano: 'abierta' }} />
          <CorazonX x={730} y={930} s={0.65 * pop(f, 14)} bpm={150} ojos="susto" boca="o" sirena />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que el aviso no llega al pecho:
  const f = useCurrentFrame();
  const mx = ip(f, [10, 80], [700, 560]);
  const my = ip(f, [10, 80], [700, 1450]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 90], [1.05, 1.15])}>
        <TejidoCuerpo tono={0.4}>
          <CorazonX x={540} y={820} s={0.85} bpm={70} ojos="normal" boca="o" />
          <g transform={`translate(${mx},${my}) scale(1.2)`}><Mensajero color="#ffd23f" /></g>
          {[0, 1, 2].map((k) => <path key={k} d={`M${mx + 40},${my - 120 - k * 50} l0,-40`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // llega a la cama.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 51], [1150, 1110])} s={ip(f, [0, 51], [1.2, 1.3])}>
        {enCama(
          <Barbudo x={380} y={1080} s={0.82} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0.6], rubor: 1, sudor: 0.6 }}
            brazoI={{ e: [-230, 220], m: [-150, 300] }} brazoD={{ e: [230, 220], m: [150, 300] }} />,
          <Persona r={SOFI} x={720} y={1090} s={0.78} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0.5] }}
            brazoI={{ e: [-210, 220], m: [-140, 300] }} brazoD={{ e: [210, 220], m: [140, 300] }} />,
          <g transform={`translate(560,${ip(f, [0, 20], [700, 1230])}) scale(${1.1 * pop(f, 2)})`}><Mensajero color="#ffd23f" /></g>,
        )}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Las arterias que llevan sangre al pene miden apenas uno o dos milímetros.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 142], [500, 580])} cy={1060} s={ip(f, [0, 30, 142], [1.5, 1.1, 1.18])}>
        <TejidoCuerpo tono={0.3}>
          <Arteria y={1120} w={70} vel={0.8} seed={1} />
          <Lupa x={560} y={1120} s={1.4} />
          {/* regla milimétrica */}
          <g transform="translate(540,1300)" opacity={pop(f, 60)}>
            <rect x={-260} y={0} width={520} height={70} rx={8} fill="#ffd23f" {...P} />
            {Array.from({ length: 27 }).map((_, i) => <line key={i} x1={-250 + i * 19.2} y1={0} x2={-250 + i * 19.2} y2={i % 5 === 0 ? 36 : 20} stroke={INK} strokeWidth={4} />)}
          </g>
        </TejidoCuerpo>
      </Cam>
      {f > 70 && <Cifra x={540} y={820} texto="1-2 mm" s={0.6 * pop(f, 70)} />}
    </Stage>
  );
};

const P5: React.FC = () => { // Las del corazón son mucho más anchas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 77], [1060, 1100])} s={ip(f, [0, 77], [0.95, 1.05])}>
        <TejidoCuerpo tono={0.6}>
          <Arteria y={1300} w={330} vel={1.2} seed={2} />
          <Arteria y={1640} w={60} vel={0.8} seed={4} />
          <CorazonX x={540} y={830} s={0.8 * pop(f, 4)} bpm={80} ojos="feliz" boca="grande" />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Cuando el colesterol, la presión alta o el tabaco dañan las paredes de las arterias,
  const f = useCurrentFrame();
  const g = lin(f, [89, 140], [0, 1]);
  const [sx, sy] = shake(f, f > 89 ? 4 : 0);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 149], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.2}>
          <Arteria y={1420} w={240} vel={0.8} seed={3} grietas={g} placa={g * 0.35} />
          <g opacity={pop(f, 10)}><Grasita x={240} y={950} s={1.6 * pop(f, 10)} ojos="enojo" boca="grande" /></g>
          <g opacity={pop(f, 38)}><Manometro x={560} y={900} s={0.9 * pop(f, 38)} v={0.95} /></g>
          <g opacity={pop(f, 70)}><Cigarro x={850} y={990} s={0.85 * pop(f, 70)} r={-20} /></g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // los tubos más delgados se tapan primero.
  const f = useCurrentFrame();
  const placa = ip(f, [10, 55], [0.1, 1]);
  const [sx, sy] = shake(f - 55, f > 55 && f < 70 ? 7 : 0);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={ip(f, [0, 84], [1.0, 1.12])}>
        <TejidoCuerpo tono={0.5}>
          <Arteria y={900} w={300} vel={1} seed={5} placa={0.3} />
          <Arteria y={1500} w={110} vel={1} seed={6} placa={placa} />
          {f > 55 && <g transform={`translate(560,${1300 + Math.sin(f / 3) * 6})`}>
            <circle r={44} fill="#ff3a4a" {...P} />
            <rect x={-7} y={-28} width={14} height={34} rx={6} fill="#fff" />
            <circle cx={0} cy={22} r={8} fill="#fff" />
          </g>}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Por eso, en muchos hombres, la disfunción eréctil
  const f = useCurrentFrame();
  const m = ip(f, [50, 80], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 86], [600, 760])} cy={ip(f, [0, 86], [1100, 1060])} s={ip(f, [0, 86], [1.1, 1.35])}>
        {enCama(
          <Barbudo x={380} y={1080} s={0.82} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [1, 0.2], parpado: 0.3 }}
            brazoI={{ e: [-230, 220], m: [-150, 300] }} brazoD={{ e: [230, 220], m: [150, 300] }} />,
          <Persona r={SOFI} x={700} y={1090} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [-1, 0.3] }}
            brazoI={{ e: [-200, 160], m: [-300, 120] }} brazoD={{ e: [210, 220], m: [140, 300] }} />,
          <Flor x={930} y={1050} s={0.8} m={m} />,
        )}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // aparece de dos a cinco años antes que los problemas del corazón.
  const f = useCurrentFrame();
  const fin = f > 100;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 127], [1.0, 1.1])}>
        <Laboratorio mesa={false}>
          <CalendarioPared x={300} y={1080} s={1.0} cara mira={0.6} hojas={lin(f, [20, 100], [0, 5])} />
          <path d="M520,1100 L640,1100" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M600,1060 L660,1100 L600,1140" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M520,1100 L640,1100" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />
          <CorazonX x={830} y={1100} s={0.6 * pop(f, 95)} bpm={fin ? 140 : 70} ojos="susto" boca="o" sirena={fin} />
        </Laboratorio>
      </Cam>
      {f > 19 && <Cifra x={540} y={760} texto="2-5" s={0.75 * pop(f, 19)} />}
    </Stage>
  );
};

const P10: React.FC = () => { // Ojo: no siempre significa eso, y después de los setenta pierde valor como señal.
  const f = useCurrentFrame();
  const chema = pop(f, 92);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 90, 169], [540, 540, 600])} cy={ip(f, [0, 20, 169], [960, 1060, 1080])} s={ip(f, [0, 20, 90, 169], [1.45, 1.2, 1.2, 1.05])}>
        <Consultorio piso={1520}>
          <Persona r={LUPE} x={380} y={1320} s={0.88} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0.3, 0] }}
            brazoD={{ e: [220, 40], m: [200, -170], mano: 'señala', rot: -10 }} brazoI={abajoI} />
          <g transform={`translate(${ip(f, [90, 102], [700, 0])},0)`}>
            <Persona r={CHEMA} x={820} y={1360} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }}
              brazoI={{ e: [-220, 120], m: [-120, 40], mano: 'abierta' }} brazoD={abajoD} />
          </g>
        </Consultorio>
      </Cam>
      {chema > 0.01 && <Cifra x={760} y={760} texto="70+" s={0.55 * chema} />}
    </Stage>
  );
};

const P11: React.FC = () => { // Pero si es nueva o empeora, no pidas solo una pastilla:
  const f = useCurrentFrame();
  const no = f > 75;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 119], [520, 560])} cy={1060} s={ip(f, [0, 119], [1.05, 1.2])}>
        <Consultorio piso={1520}>
          <Barbudo x={330} y={1320} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }}
            brazoI={abajoI} brazoD={{ e: [230, 60], m: [330, -40], mano: 'abierta' }} />
          <Pastilla x={330 + 330 * 0.85} y={1320 - 40 * 0.85 - 70 + Math.sin(f / 6) * 6} s={0.8 * pop(f, 50)} r={-15} ojos="feliz" />
          <Persona r={LUPE} x={800} y={1340} s={0.85} inclina={no ? Math.sin(f / 3) * 8 : 0} cabeza={{ boca: no ? 'plana' : 'sonrisa', cejas: no ? 'enojo' : 'normal', mira: [-1, 0] }}
            brazoI={no ? { e: [-220, 40], m: [-200, -160], mano: 'señala', rot: -20 } : abajoI} brazoD={abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // pide que te revisen el corazón.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 64], [1060, 1000])} s={ip(f, [0, 64], [1.15, 1.35])}>
        <Consultorio piso={1520}>
          <Barbudo x={380} y={1320} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={790} y={1340} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0.4] }}
            brazoI={{ e: [-230, 120], m: [-340, 100] }} brazoD={abajoD} />
          <Esteto x0={790} y0={1240} x1={790 - 340 * 0.85} y1={1340 + 100 * 0.85} />
          <CorazonX x={540} y={830} s={0.55 * pop(f, 12)} bpm={90} ojos="feliz" boca="sonrisa" />
          <Corazones x={540} y={760} n={4} o={lin(f, [20, 40], [0, 1])} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Esa falla no es cosa de la cama:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1110} s={ip(f, [0, 65], [1.15, 1.05])}>
        {enCama(
          <Barbudo x={380} y={1080} s={0.82} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0.5, 0.6] }}
            brazoI={{ e: [-230, 220], m: [-150, 300] }} brazoD={{ e: [230, 220], m: [150, 300] }} />,
          <Persona r={SOFI} x={720} y={1090} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0.3] }}
            brazoI={{ e: [-210, 220], m: [-140, 300] }} brazoD={{ e: [210, 220], m: [140, 300] }} />,
          <Flor x={930} y={1050} s={0.8} m={1} />,
        )}
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // es tu corazón tocando la puerta.
  const f = useCurrentFrame();
  const toc = (f % 18) / 18;
  const golpe = f > 8 && f < 70 ? Math.max(0, 1 - toc * 3) : 0;
  const guino = f > 70;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 70, 117], [600, 420, 400])} cy={ip(f, [0, 70, 117], [1080, 1020, 1000])} s={ip(f, [0, 70, 117], [1.0, 1.35, 1.45])}>
        <Recamara hora={2.2} tono={0.3}>
          <Puerta x={760} y={1380} golpe={golpe} />
          <g transform={`translate(${560 - golpe * 20},1100)`}>
            <CorazonX x={0} y={0} s={0.5} bpm={90} ojos={guino ? 'feliz' : 'normal'} boca="grande" />
            <circle cx={110 + golpe * 25} cy={-10} r={24} fill="#e8505b" {...P} strokeWidth={5} />
          </g>
          {golpe > 0.4 && [0, 1, 2].map((k) => <path key={k} d={`M${830 + k * 30},${1060 - k * 40} l40,-20`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}
          <Barbudo x={300} y={1380} s={0.95} cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: guino ? [0, 0] : [1, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : abajoD} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [101, P2, 'zoom'], [191, P3, 'destello'], [242, P4, 'zoom'], [384, P5, 'empuje'], [461, P6, 'barrido'], [610, P7, 'zoom'],
  [694, P8, 'fundido'], [780, P9, 'barrido'], [907, P10, 'iris'], [1076, P11, 'barrido'], [1195, P12, 'zoom'], [1259, P13, 'fundido'], [1324, P14, 'destello'],
];
const CLAVES = ['infarto', 'pecho', 'cama', 'milímetros', 'anchas', 'colesterol', 'delgados', 'eréctil', 'cinco', 'setenta', 'pastilla', 'revisen', 'falla', 'puerta'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
