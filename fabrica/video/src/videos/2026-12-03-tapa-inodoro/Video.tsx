/**
 * Al jalar la cadena, el inodoro lanza una nube invisible (2026-12-03) — 42,8 s + remate
 * Protagonista: el barbudo. Secundaria: Sofi (científica con bata en el laboratorio).
 * Estudio de la Universidad de Colorado (Scientific Reports, dic-2022): láseres verdes muestran la nube de gotitas,
 * ~2 m/s, ~1,5 m en 8 s. Nada sucio: solo agua y gotitas con ojitos. Sin texto salvo cifras.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Bacteria, Cifra } from '../../lib/Utileria';
import { Planta } from '../../lib/Escenarios';
import { Consultorio } from '../../lib/Invierno';
import { Bano } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1338;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja;
const SOFI_LAB = { ...SOFI, ropa: 'bata' as const, color: '#f4f6f8', colorS: '#d4dae2', color2: '#8a7ae0', manga: 'larga' as const };
const PISO = 1620;

// ---------- utilería propia ----------
/** Baño con inodoro: azulejos, ventanita, cortina, toallero, papel, planta, tapete y piso de mosaico. children delante */
const BanoInodoro: React.FC<{ children?: React.ReactNode; oscuro?: number }> = ({ children, oscuro = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3e7486" />
      {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 20 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 100 + 4} y={-300 + r * 90 + 4} width={92} height={82} rx={8} fill={(r + c) % 2 ? '#4a8294' : '#447c8e'} />))}
      <rect x={-400} y={1060} width={1880} height={24} fill="#2a5a6a" {...P} strokeWidth={4} />
      {/* ventanita con cielo nocturno */}
      <rect x={760} y={420} width={240} height={200} rx={14} fill="#8a6a4a" {...P} />
      <rect x={776} y={436} width={208} height={168} rx={8} fill="#1b2a55" />
      <circle cx={930} cy={480} r={22} fill="#fff2c0" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={800 + k * 40} cy={520 + (k % 2) * 40} r={3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 12 + k))} />)}
      <line x1={880} y1={436} x2={880} y2={604} stroke={INK} strokeWidth={6} />
      {/* cortina de regadera a la izquierda */}
      <line x1={-400} y1={380} x2={60} y2={380} stroke={INK} strokeWidth={12} />
      <path d={`M-400,380 ${Array.from({ length: 8 }).map((_, i) => `Q${-372 + i * 56},${1560 + Math.sin(f / 22 + i) * 10} ${-344 + i * 56},380`).join(' ')} L50,380 L50,1560 L-400,1560 Z`} fill="#ffd23f" {...P} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={-340 + i * 56} y1={400} x2={-340 + i * 56 + Math.sin(f / 22 + i) * 6} y2={1540} stroke="#e0b020" strokeWidth={10} />)}
      {Array.from({ length: 8 }).map((_, i) => <circle key={'a' + i} cx={-372 + i * 56} cy={380} r={9} fill="#fff" stroke={INK} strokeWidth={3} />)}
      {/* toallero */}
      <g transform="translate(980,60)"><rect x={180} y={700} width={220} height={14} rx={7} fill="#c8ccd8" {...P} strokeWidth={4} />
      <path d="M200,708 L300,708 L300,980 Q250,1000 200,980 Z" fill="#ff8ac0" {...P} strokeWidth={5} />
      <path d="M310,708 L390,708 L390,940 Q350,960 310,940 Z" fill="#6ec8ff" {...P} strokeWidth={5} /></g>
      {/* papel de baño */}
      <g transform="translate(1000,1180)"><rect x={-60} y={-10} width={120} height={14} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} /><ellipse cx={0} cy={30} rx={46} ry={46} fill="#fff" {...P} strokeWidth={5} /><circle cx={0} cy={30} r={14} fill="#c8a060" stroke={INK} strokeWidth={3} /><path d="M-46,30 L-46,110 L-10,104 L-10,60" fill="#fff" stroke={INK} strokeWidth={4} /></g>
      <Planta x={1060} y={PISO - 10} s={0.8} />
      {/* piso de mosaico y tapete */}
      <rect x={-400} y={PISO} width={1880} height={900} fill="#d8dce8" {...P} />
      {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 14 }).map((_, c) => (r + c) % 2 === 0 && <rect key={r + '-' + c} x={-400 + c * 140} y={PISO + r * 70} width={140} height={70} fill="#b8c0d4" />))}
      <ellipse cx={300} cy={PISO + 90} rx={160} ry={40} fill="#8a7ae0" {...P} strokeWidth={5} />
      {children}
      {oscuro > 0 && <rect x={-400} y={-300} width={1880} height={2600} fill="#05070a" opacity={oscuro} />}
    </g>
  );
};

/** Inodoro de frente. (x, y) = base en el piso. tapa: 0 cerrada, 1 abierta. palanca 0-1 */
const Inodoro: React.FC<{ x: number; y: number; s?: number; tapa?: number; palanca?: number; agua?: number; brillo?: string }> = ({ x, y, s = 1, tapa = 1, palanca = 0, agua = 0, brillo }) => {
  const f = useCurrentFrame();
  const lidCy = lin(tapa, [0, 1], [-352, -500]);
  const lidRy = lin(tapa, [0, 1], [50, 150]);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={22} fill="#000" opacity={0.18} />
      {/* tanque */}
      <rect x={-150} y={-660} width={300} height={260} rx={24} fill="#f4f6f8" {...P} />
      <rect x={-166} y={-684} width={332} height={34} rx={12} fill="#e8ecf4" {...P} />
      <path d="M110,-640 L110,-430" stroke="#dfe6ee" strokeWidth={14} strokeLinecap="round" />
      {/* palanca */}
      <g transform={`translate(-120,-610) rotate(${palanca * 35})`}><rect x={-60} y={-12} width={70} height={24} rx={12} fill="#c8ccd8" {...P} strokeWidth={5} /><circle cx={0} cy={0} r={14} fill="#a8b0c0" stroke={INK} strokeWidth={4} /></g>
      {/* pedestal y taza */}
      <path d="M-90,-120 Q-110,-40 -110,0 L110,0 Q110,-40 90,-120 Z" fill="#e8ecf4" {...P} />
      <path d="M-180,-340 Q-180,-130 -60,-110 L60,-110 Q180,-130 180,-340 Z" fill="#f4f6f8" {...P} />
      <path d="M120,-320 Q120,-170 50,-140" fill="none" stroke="#dfe6ee" strokeWidth={14} strokeLinecap="round" />
      {/* aro y agua */}
      <ellipse cx={0} cy={-340} rx={180} ry={56} fill="#f4f6f8" {...P} />
      <ellipse cx={0} cy={-336} rx={130} ry={36} fill={brillo ?? '#6ec8ff'} {...P} strokeWidth={4} />
      {agua > 0 && [0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={-336} rx={30 + ((f * 4 + k * 30) % 100)} ry={8 + ((f * 4 + k * 30) % 100) * 0.27} fill="none" stroke="#fff" strokeWidth={4} opacity={agua * (1 - ((f * 4 + k * 30) % 100) / 100)} />)}
      {/* tapa */}
      <ellipse cx={0} cy={lidCy} rx={170} ry={lidRy} fill="#f4f6f8" {...P} />
      <ellipse cx={-50} cy={lidCy - lidRy * 0.4} rx={40} ry={Math.max(6, lidRy * 0.15)} fill="#fff" opacity={0.7} />
    </g>
  );
};

/** Gotita con ojitos */
const Gotita: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: 'feliz' | 'normal' | 'susto'; o?: number; halo?: string; bicho?: boolean; seed?: number }> = ({ x, y, s = 1, c = '#9fd8ff', ojos = 'feliz', o = 1, halo, bicho = false, seed = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {halo && <circle r={60} fill={halo} opacity={0.35} />}
    <path d="M0,-44 C18,-14 30,0 30,16 A30,30 0 0 1 -30,16 C-30,0 -18,-14 0,-44 Z" fill={c} fillOpacity={0.9} stroke={INK} strokeWidth={4} />
    <ellipse cx={-10} cy={-6} rx={7} ry={4} fill="#fff" opacity={0.8} />
    {bicho && <g transform="translate(6,22) scale(0.16)"><Bacteria x={0} y={0} s={1} c={['#7ed957', '#ff8ac0', '#ffd23f'][seed % 3]} ojos="feliz" boca="grande" seed={seed} /></g>}
    {!bicho && <Ojitos y={12} sep={9} r={6} tipo={ojos} piel={c} />}
  </g>
);

/** Nube de gotitas que sale del inodoro en forma de cono. (x, y) = aro de la taza; h = altura alcanzada (px); p = progreso 0-1 */
const Nube: React.FC<{ x: number; y: number; h: number; n?: number; ancho?: number; c?: string; halo?: string; bicho?: boolean; lados?: boolean; s?: number }> = ({ x, y, h, n = 26, ancho = 1, c, halo, bicho = false, lados = false, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const r = rnd(i + 3), a = rnd(i + 11) - 0.5;
        const yy = y - r * h;
        const xx = lados ? x + (i % 2 ? 1 : -1) * (170 + r * 120) + Math.sin(f / 10 + i) * 10 : x + a * (80 + r * h * 0.7) * ancho + Math.sin(f / 9 + i) * 12;
        const yv = lados ? y - r * 90 : yy + Math.sin(f / 7 + i) * 8;
        return <Gotita key={i} x={xx} y={yv} s={(0.55 + rnd(i + 5) * 0.5) * s} c={c} halo={halo} bicho={bicho && i % 3 === 0} seed={i} ojos={i % 4 === 0 ? 'susto' : 'feliz'} />;
      })}
    </g>
  );
};

/** Láser verde en tripié que proyecta una hoja de luz vertical */
const Laser: React.FC<{ x: number; y: number; dir?: number }> = ({ x, y, dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={`M${x + dir * 40},${y - 20} L${x + dir * 700},${y - 820} L${x + dir * 700},${y + 380} Z`} fill="#3aff6a" opacity={0.08 + 0.03 * Math.sin(f / 3)} />
      <line x1={x + dir * 40} y1={y - 20} x2={x + dir * 620} y2={y - 20} stroke="#3aff6a" strokeWidth={4} opacity={0.8} />
      {[-1, 0, 1].map((k) => <line key={k} x1={x} y1={y + 20} x2={x + k * 70} y2={y + 300} stroke="#3a3a4a" strokeWidth={10} />)}
      <rect x={x - 60} y={y - 50} width={120} height={70} rx={14} fill="#2a2a36" {...P} />
      <circle cx={x + dir * 60} cy={y - 16} r={16} fill="#3aff6a" stroke={INK} strokeWidth={4} />
      <circle cx={x + dir * 60} cy={y - 16} r={40} fill="#3aff6a" opacity={0.3} />
    </g>
  );
};

/** Cámara de alta velocidad en tripié */
const Camara: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    {[-1, 0, 1].map((k) => <line key={k} x1={0} y1={30} x2={k * 80} y2={330} stroke="#3a3a4a" strokeWidth={10} />)}
    <rect x={-90} y={-60} width={180} height={100} rx={16} fill="#3a3a4a" {...P} />
    <rect x={-120} y={-36} width={40} height={56} rx={10} fill="#2a2a36" {...P} strokeWidth={4} />
    <circle cx={-130} cy={-8} r={14} fill="#6ec8ff" stroke={INK} strokeWidth={4} />
    <circle cx={60} cy={-40} r={8} fill="#ff5a5a" />
  </g>
);

/** Velocímetro con aguja (v 0-1) */
const Velocimetro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const f = useCurrentFrame();
  const a = -120 + 240 * v + Math.sin(f) * 2 * v;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={190} fill="#ffd23f" opacity={0.15} />
      <circle r={160} fill="#2a2a36" {...P} />
      <circle r={136} fill="#1a1426" />
      {Array.from({ length: 9 }).map((_, i) => { const ang = ((-120 + i * 30) * Math.PI) / 180; return <line key={i} x1={Math.sin(ang) * 110} y1={-Math.cos(ang) * 110} x2={Math.sin(ang) * 130} y2={-Math.cos(ang) * 130} stroke={i > 6 ? '#ff5a5a' : '#fff'} strokeWidth={8} strokeLinecap="round" />; })}
      <path d="M-100,60 A120,120 0 0 1 -60,-104" fill="none" stroke="#7ed957" strokeWidth={10} opacity={0.6} />
      <path d="M60,-104 A120,120 0 0 1 104,60" fill="none" stroke="#ff5a5a" strokeWidth={10} opacity={0.6} />
      <g transform={`rotate(${a})`}><path d="M-10,0 L0,-120 L10,0 Z" fill="#ff5a5a" stroke={INK} strokeWidth={3} /></g>
      <circle r={20} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Cronómetro (t = segundos mostrados) */
const Cronometro: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-24} y={-200} width={48} height={40} rx={8} fill="#c8ccd8" {...P} strokeWidth={5} />
    <rect x={-50} y={-222} width={100} height={26} rx={10} fill="#ed5446" {...P} strokeWidth={5} />
    <circle r={170} fill="#f4f6f8" {...P} />
    <circle r={146} fill="#fff" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-130} x2={0} y2={-112} stroke={INK} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
    <path d={`M0,0 L0,-140 A140,140 0 ${t > 30 ? 1 : 0} 1 ${Math.sin((t / 60) * Math.PI * 2) * 140},${-Math.cos((t / 60) * Math.PI * 2) * 140} Z`} fill="#ffd23f" opacity={0.5} />
    <g transform={`rotate(${(t / 60) * 360})`}><line x1={0} y1={0} x2={0} y2={-120} stroke="#ed5446" strokeWidth={8} strokeLinecap="round" /></g>
    <circle r={14} fill={INK} />
  </g>
);

/** Regla vertical de 1,5 m (px por metro = k) */
const Regla: React.FC<{ x: number; y: number; alto: number }> = ({ x, y, alto }) => (
  <g>
    <rect x={x - 30} y={y - alto} width={60} height={alto} fill="#ffd23f" {...P} />
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={x - 30} x2={x - (i % 5 === 0 ? 0 : 12)} y1={y - (i * alto) / 15} y2={y - (i * alto) / 15} stroke={INK} strokeWidth={i % 5 === 0 ? 6 : 4} />)}
  </g>
);

/** Cepillo de dientes con ojitos y patitas */
const Cepillo: React.FC<{ x: number; y: number; s?: number; r?: number; corre?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, r = 0, corre = 0, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 2.5) * corre;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {corre > 0 && [-1, 1].map((sg) => <path key={sg} d={`M${sg * 14},150 L${sg * 14 + a * 30 * sg},210`} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
      <rect x={-26} y={-60} width={52} height={220} rx={24} fill="#3fb8a8" {...P} />
      <rect x={-22} y={-140} width={44} height={90} rx={10} fill="#3fb8a8" {...P} strokeWidth={5} />
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-22 + i * 9} y={-180} width={7} height={44} rx={3} fill={i % 2 ? '#fff' : '#6ec8ff'} stroke={INK} strokeWidth={2} />)}
      <Ojitos y={10} sep={12} r={10} tipo={ojos} piel="#3fb8a8" />
      <Boquita y={44} tipo={ojos === 'susto' ? 'o' : 'grande'} w={10} />
      {corre > 0 && [0, 1, 2].map((k) => <line key={'v' + k} x1={-60 - k * 10} y1={-40 + k * 50} x2={-120 - k * 10} y2={-40 + k * 50} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Al jalar la cadena, el inodoro lanza una nube invisible.
  const f = useCurrentFrame();
  const jala = ip(f, [8, 18], [0, 1]);
  const sube = ip(f, [30, 120], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 40, 127], [440, 560, 600])} cy={ip(f, [0, 40, 127], [900, 1120, 1080])} s={ip(f, [0, 40, 127], [2.0, 1.2, 1.15])}>
        <BanoInodoro>
          <Inodoro x={640} y={PISO} tapa={1} palanca={jala > 0.5 && f < 40 ? 1 : 0} agua={f > 20 ? 1 : 0} />
          <Barbudo x={300} y={1130} s={0.95} cabeza={{ boca: sube > 0.4 ? 'o' : 'sonrisa', cejas: sube > 0.4 ? 'arriba' : 'normal', mira: sube > 0.4 ? [0.8, -0.6] : [1, 0.2] }}
            brazoD={f < 40 ? { e: [200, 40], m: [210, 0], mano: 'puño' } : { e: [220, 120], m: [180, 260], mano: 'abierta' }} />
          {f > 20 && <g opacity={ip(f, [20, 35], [0, 0.85])}><Nube x={640} y={PISO - 360} h={lin(sube, [0, 1], [60, 700])} n={22} c="#cfe8ff" /></g>}
        </BanoInodoro>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y lo peor es que llega más alto que tu cara.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={500} cy={ip(f, [0, 99], [1020, 880])} s={ip(f, [0, 99], [1.3, 1.5])}>
        <BanoInodoro>
          <Inodoro x={640} y={PISO} tapa={1} agua={1} />
          <Barbudo x={300} y={1130} s={0.95} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.6, -1], sudor: 1 }}
            brazoI={{ e: [-180, 40], m: [-60, -60], mano: 'abierta' }} brazoD={{ e: [180, 40], m: [60, -60], mano: 'abierta' }} />
          <Nube x={640} y={PISO - 360} h={lin(f, [0, 99], [600, 700])} n={30} c="#cfe8ff" />
          {/* línea de la altura de la cara */}
          <line x1={120} x2={980} y1={900} y2={900} stroke="#ff5a5a" strokeWidth={6} strokeDasharray="20 14" opacity={pop(f, 20)} />
        </BanoInodoro>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Científicos de la Universidad de Colorado iluminaron un inodoro con láseres verdes para ver lo invisible.
  const f = useCurrentFrame();
  const luz = ip(f, [60, 90], [0, 1]);
  const sube = ip(f, [100, 180], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 186], [560, 620])} cy={ip(f, [0, 186], [1080, 1000])} s={ip(f, [0, 90, 186], [1.0, 1.05, 1.25])}>
        <BanoInodoro oscuro={0.5 + luz * 0.35}>
          <Persona r={SOFI_LAB} x={170} y={1240} s={0.75} cabeza={{ boca: luz > 0.5 ? 'o' : 'sonrisa', cejas: luz > 0.5 ? 'arriba' : 'normal', mira: [1, -0.2] }} brazoD={{ e: [200, 40], m: [180, -110], mano: 'señala' }} />
          {/* goggles de laboratorio sobre Sofi */}
          <g transform="translate(170,1060) scale(0.75)"><rect x={-110} y={-60} width={220} height={64} rx={28} fill="#3aff6a" fillOpacity={0.25} stroke={INK} strokeWidth={8} /></g>
          <Camara x={960} y={1120} />
          <Inodoro x={640} y={PISO} tapa={1} agua={1} brillo={mix('#6ec8ff', '#3aff6a', luz)} />
        </BanoInodoro>
        {luz > 0 && <g opacity={luz}>
          <Laser x={140} y={1380} />
          <rect x={600} y={400} width={80} height={1000} fill="#3aff6a" opacity={0.08} />
          <Nube x={640} y={PISO - 360} h={lin(sube, [0, 1], [40, 760])} n={34} c="#a8ffb8" halo="#3aff6a" />
        </g>}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Vieron que cada descarga dispara gotitas a unos dos metros por segundo.
  const f = useCurrentFrame();
  const v = ip(f, [40, 110], [0, 0.72]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 141], [1.1, 1.0])}>
        <BanoInodoro oscuro={0.85}>
          <Inodoro x={540} y={1760} s={0.9} tapa={1} brillo="#3aff6a" agua={1} />
        </BanoInodoro>
        {/* gotitas-cohete con estela */}
        {Array.from({ length: 9 }).map((_, i) => {
          const p = ((f * 0.025 + rnd(i) ) % 1);
          const x = 360 + i * 45 + (i - 4) * p * 60, y = 1440 - p * 1000;
          return (
            <g key={i}>
              <line x1={x} y1={y + 30} x2={x} y2={y + 200} stroke="#3aff6a" strokeWidth={10} strokeLinecap="round" opacity={0.5 * (1 - p)} />
              <Gotita x={x} y={y} s={0.9} c="#a8ffb8" halo="#3aff6a" ojos="susto" o={1 - p * 0.6} />
            </g>
          );
        })}
        <Velocimetro x={830} y={720} s={0.85 * pop(f, 20)} v={v} />
        {f > 100 && <Cifra x={830} y={1000} texto="2 m/s" s={0.55 * pop(f, 100)} />}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // En ocho segundos, la nube sube metro y medio sobre la taza.
  const f = useCurrentFrame();
  const t = lin(f, [0, 60], [0, 8]);
  const sube = ip(f, [0, 70], [0, 1]);
  const k = 1260 / 1.5 * 0.55; // px por metro (escala visual)
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 128], [1080, 1000])} s={ip(f, [0, 128], [1.0, 1.08])}>
        <BanoInodoro>
          <Inodoro x={560} y={PISO} tapa={1} agua={1} />
          <Regla x={850} y={PISO - 340} alto={k * 1.5} />
          <Barbudo x={230} y={1260} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.8] }} brazoD={{ e: [200, 40], m: [160, -120], mano: 'señala' }} />
          <Nube x={560} y={PISO - 360} h={sube * k * 1.5} n={28} c="#cfe8ff" />
          <line x1={420} x2={900} y1={PISO - 340 - k * 1.5} y2={PISO - 340 - k * 1.5} stroke="#ff5a5a" strokeWidth={6} strokeDasharray="18 12" opacity={sube} />
        </BanoInodoro>
        <Cronometro x={230} y={600} s={0.5 * pop(f, 0)} t={t} />
        <Cifra x={230} y={830} texto={`${Math.min(8, Math.round(t))} s`} s={0.45} />
        {f > 70 && <Cifra x={850} y={560} texto="1,5 m" s={0.5 * pop(f, 70)} />}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Esas gotitas pueden llevar microbios, y quedan flotando en el aire.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 130], [1.0, 1.15])}>
        <BanoInodoro oscuro={0.35}>
          <Inodoro x={540} y={PISO + 200} s={0.7} tapa={1} />
        </BanoInodoro>
        {/* gotas grandes con microbios adentro, flotando lento */}
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 150 + (i % 4) * 260 + Math.sin(f / 30 + i) * 30, y = 620 + Math.floor(i / 4) * 420 + Math.cos(f / 25 + i) * 24;
          return (
            <g key={i} transform={`translate(${x},${y}) scale(${(1.6 + rnd(i) * 0.6) * pop(f, i * 6)})`}>
              <circle r={70} fill="#cfe8ff" opacity={0.15} />
              <path d="M0,-60 C24,-20 40,0 40,22 A40,40 0 0 1 -40,22 C-40,0 -24,-20 0,-60 Z" fill="#cfe8ff" fillOpacity={0.5} stroke={INK} strokeWidth={4} />
              <g transform="translate(0,18) scale(0.3)"><Bacteria x={0} y={0} c={['#7ed957', '#ff8ac0', '#ffd23f', '#6ec8ff'][i % 4]} ojos="feliz" boca="grande" baila={0.4} seed={i} /></g>
              <ellipse cx={-14} cy={-10} rx={8} ry={5} fill="#fff" opacity={0.8} />
            </g>
          );
        })}
        {[0, 1, 2].map((k) => <path key={k} d={`M${-100 + ((f * 2 + k * 400) % 1300)},${700 + k * 300} q80,-30 160,0 q60,20 100,-10`} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={6} strokeLinecap="round" />)}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // El estudio no probó que enfermen a alguien, pero bajar la tapa ayuda, aunque no la detiene por completo.
  const f = useCurrentFrame();
  const fase2 = f > 74;
  const baja = ip(f, [80, 105], [1, 0]);
  return (
    <Stage fondo={fase2 ? 'noche' : 'verdoso'} bokeh={false}>
      {!fase2 ? (
        <Cam cx={540} cy={1040} s={ip(f, [0, 74], [1.15, 1.25])}>
          <Consultorio piso={1440}>
            <Persona r={SOFI_LAB} x={540} y={1250} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [0, 0] }}
              brazoI={{ e: [-230, 40], m: [-300, -60], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [300, -60], mano: 'abierta' }} />
            {/* expediente con gráfica de plano (sin conclusión) */}
            <g transform="translate(820,800) rotate(8)"><rect x={-110} y={-140} width={220} height={280} rx={12} fill="#fff" {...P} /><path d="M-80,40 L-30,10 L20,30 L80,0" fill="none" stroke="#c8ccd8" strokeWidth={8} /><rect x={-80} y={-110} width={160} height={16} rx={8} fill="#c8ccd8" /></g>
          </Consultorio>
        </Cam>
      ) : (
        <Cam cx={600} cy={ip(f, [74, 203], [1180, 1120])} s={ip(f, [74, 203], [1.25, 1.35])}>
          <BanoInodoro>
            <Inodoro x={640} y={PISO} tapa={baja} agua={1} palanca={f > 110 && f < 130 ? 1 : 0} />
            <Barbudo x={300} y={1130} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.6] }}
              brazoD={f < 105 ? { e: [220, 60], m: [300, 0], mano: 'abierta' } : { e: [200, 40], m: [210, 0], mano: 'puño' }} />
            {f > 115 && <Nube x={640} y={PISO - 330} h={ip(f, [115, 160], [0, 1])} n={10} lados c="#cfe8ff" s={0.8} />}
          </BanoInodoro>
          {f > 150 && <g transform="translate(870,760)" opacity={pop(f, 150)}><circle r={60} fill="#7ed957" stroke={INK} strokeWidth={5} /><path d="M-24,0 l16,18 l30,-34" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>}
        </Cam>
      )}
    </Stage>
  );
};

const P8: React.FC = () => { // Y otra pista: mejor guarda tu cepillo de dientes lejos del inodoro.
  const f = useCurrentFrame();
  const corre = f > 40;
  const cx = ip(f, [40, 140], [400, 1100]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 143], [360, 620])} cy={1160} s={ip(f, [0, 143], [1.15, 1.05])}>
        <Bano lavaboY={1440} vapor={false}>
          {/* vaso de cepillos */}
          <g transform="translate(400,1410)"><path d="M-50,-110 L50,-110 L40,0 L-40,0 Z" fill="#bfe3f5" fillOpacity={0.8} {...P} /></g>
        </Bano>
        <Inodoro x={40} y={1900} s={0.75} tapa={1} />
        <Cepillo x={corre ? cx : 400} y={corre ? 1330 - Math.abs(Math.sin(f / 3)) * 30 : 1240} s={0.75} r={corre ? 15 : -8} corre={corre ? 1 : 0} ojos={corre ? 'susto' : 'normal'} />
        {/* gotitas que buscan al cepillo */}
        {Array.from({ length: 5 }).map((_, i) => <Gotita key={i} x={-40 + i * 60 + Math.sin(f / 8 + i) * 20} y={1000 + Math.cos(f / 9 + i) * 30 - i * 30} s={0.8} c="#cfe8ff" ojos="feliz" />)}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Así que la próxima vez, tapa, jala... y sal del baño.
  const f = useCurrentFrame();
  const tapa = ip(f, [48, 62], [1, 0]);
  const jala = f > 71 && f < 95;
  const sale = ip(f, [101, 140], [0, 1]);
  const guino = f > 150;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 100, 181], [540, 560, 640])} cy={ip(f, [0, 181], [1100, 1040])} s={ip(f, [0, 100, 181], [1.2, 1.3, 1.15])}>
        <BanoInodoro>
          {/* puerta a la derecha */}
          <rect x={1080} y={760} width={300} height={860} rx={10} fill="#8a5a3a" {...P} />
          <circle cx={1110} cy={1200} r={14} fill="#ffd23f" stroke={INK} strokeWidth={4} />
          <Inodoro x={600} y={PISO} tapa={tapa} palanca={jala ? 1 : 0} agua={jala ? 1 : 0} />
          <g transform={`translate(${sale * 780},0)`}>
            <Barbudo x={300} y={1130} s={0.95}
              cabeza={{ boca: guino ? 'sonrisa' : sale > 0 ? 'grande' : 'sonrisa', cejas: guino ? 'picaro' : 'normal', mira: guino ? [0, 0] : [1, 0.4], ojoGuino: guino && f < 175 }}
              brazoD={f < 95 ? { e: [220, 60], m: [270, -10], mano: 'puño' } : guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
            {sale > 0 && sale < 1 && [0, 1, 2].map((k) => <line key={k} x1={60} y1={1000 + k * 80} x2={-60} y2={1000 + k * 80} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
          </g>
          {jala && <Nube x={600} y={PISO - 330} h={1} n={8} lados c="#cfe8ff" s={0.7} />}
        </BanoInodoro>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [127, P2, 'zoom'], [226, P3, 'iris'], [412, P4, 'destello'], [553, P5, 'barrido'], [681, P6, 'zoom'],
  [811, P7, 'fundido'], [1014, P8, 'barrido'], [1157, P9, 'destello'],
];
const CLAVES = ['invisible', 'cara', 'láseres', 'metros', 'ocho', 'microbios', 'tapa', 'cepillo', 'baño'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
