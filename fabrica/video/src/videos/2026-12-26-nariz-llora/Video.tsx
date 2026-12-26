/**
 * ¿Por qué te moquea la nariz cuando lloras? (2026-12-26, segunda tanda; rutina lanzada a mano). Protagonista: Toño. Con Doña Rosa, el Dr. Ramiro y la Dra. Lupe.
 * Ciencia: puntos lagrimales → canalículos → saco → conducto nasolagrimal → nariz (AAO, Mayo Clinic, Popular Science). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon, CalleNavidad } from '../../lib/Invierno';
import { Laboratorio, Gimnasio, Mancuerna } from '../../lib/Lugares';
import { Bano } from '../../lib/Escenas2';
import { Corazones } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { HojaCal, Pers } from '../../lib/Piezas';
import { NarizP, Mocos, DefsH } from '../../lib/Chile';
import { CabezaOidoNariz } from '../../lib/Oido';
import { Grifo, DefsS } from '../../lib/Saliva';
import { DefsLg, Lagri, Chorritos, OjoMacro, CaraDrenaje, Caverna, MocoP, Tapon, TeleA, PanueloA } from '../../lib/Lagrima';
import tiempos from './tiempos.json';

export const TOTAL = 1488;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const TO: Rasgos = { ...REPARTO.tono, ropa: 'navideno', color: '#2f8a5a', colorS: '#1f6a42', color2: '#ffd23f', manga: 'larga', extras: [] };
const TOP: Rasgos = { ...REPARTO.tono, ropa: 'albornoz', color: '#e8a03a', colorS: '#c07a1e', color2: '#fff4d8', manga: 'larga', extras: [] };
const TOC: Rasgos = { ...REPARTO.tono, ropa: 'chamarra', color: '#3a4a8a', colorS: '#2a386a', color2: '#f4f1ea', accesorio: '#ffd23f', manga: 'larga', extras: [] };
const ROS: Rasgos = { ...REPARTO.abuela, ropa: 'navideno', color: '#c8283a', colorS: '#981a2a', color2: '#ffd23f', extras: ['perlas'] };
const LUP = REPARTO.doctora, RAM = REPARTO.ramiro;
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
const Palomitas: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x},${y}) scale(${s})`}>{[[-80, -120], [-30, -146], [30, -140], [82, -118], [0, -112], [-52, -100], [54, -98]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={36} fill="#fff4c8" {...P} /><circle cx={a - 8} cy={b - 8} r={12} fill="#fff" /></g>)}<path d="M-120,-90 L120,-90 L92,130 L-92,130 Z" fill="#fff" {...P} strokeWidth={9} />{[-1, 0, 1].map((k) => <path key={k} d={`M${k * 74 - 17},-86 L${k * 74 + 17},-86 L${k * 58 + 14},126 L${k * 58 - 14},126 Z`} fill="#e8303a" />)}</g>;
/** Escena final de película: dos siluetas abrazadas al atardecer */
const Pelicula: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-430} y={-280} width={860} height={560} fill="#ff9a6a" /><rect x={-430} y={-280} width={860} height={190} fill="#c84a8a" opacity={0.6} /><circle cy={40} r={170} fill="#ffe08a" /><path d="M-430,110 Q0,60 430,110 L430,280 L-430,280 Z" fill="#7a2a5a" stroke={INK} strokeWidth={7} /><g transform={`rotate(${Math.sin(f / 9) * 2})`}><path d="M-120,250 Q-130,20 -60,-20 L-20,0 L-10,250 Z M120,250 Q140,40 70,10 L20,20 L10,250 Z" fill="#2a1030" /><circle cx={-40} cy={-60} r={52} fill="#2a1030" /><circle cx={42} cy={-34} r={48} fill="#2a1030" /><path d="M70,-70 Q130,-20 104,70 L70,20 Z" fill="#2a1030" /></g><Corazones x={0} y={-120} n={5} /></g>; };

const P1: React.FC = () => { // ¿Por qué te moquea la nariz cuando lloras?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 800, 1.7], [9, 540, 960, 1.12], [32, 540, 940, 1.18], [52, 540, 810, 2.7], [70, 540, 815, 2.9]])}><Sala piso={1560}><Sillon x={540} y={1060} w={980} c="#8a4a6a" /><Persona r={TO} x={540} y={1060} s={1.25} mov={rebote(f, 1.1, 0.35)} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, -0.3], parpadea: false }} brazoI={{ e: [-250, 220], m: [-90, 300], mano: 'puño' }} brazoD={{ e: [250, 220], m: [90, 300], mano: 'puño' }} /><Chorritos x={540} y={1060} s={1.25} k={ip(f, [0, 14], [0.5, 1])} /><Mocos x={540} y={1060} s={1.25} k={ip(f, [0, 30], [0.4, 1.15])} /><Palomitas x={540} y={1420} s={1.05} /></Sala></Cam></Stage>;
};
const P2: React.FC = () => { // Porque tu nariz también está llorando.
  const f = useCurrentFrame();
  return <Stage colores={['#3a5ab0', '#0a1030']} bokeh={false}><DefsLg /><DefsH /><Cam cx={540} cy={1080} s={ip(f, [0, 9, 70], [1.6, 1, 1.08])}>{Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${(i * 97) % 1200 - 60},${((f * 26 + i * 173) % 1500) + 380} l-10,64`} stroke="#8ac8ff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />)}<rect x={-300} y={1500} width={1700} height={900} fill="#26367a" {...P} strokeWidth={12} /><ellipse cx={540} cy={1550} rx={400 + f} ry={50} fill="#6ec8ff" {...P} /><NarizP x={540} y={1130 + Math.sin(f / 3) * 8} s={1.85} ojos="susto" boca="triste" moco={0.75} />{[-1, 1].map((g) => [0, 1, 2].map((i) => { const p = ((f + i * 9 + (g > 0 ? 4 : 0)) % 27) / 27; return <Lagri key={g + '-' + i} x={540 + g * (150 + p * 250)} y={1010 - Math.sin(p * 2.6) * 150 + p * p * 480} s={0.42} cara={false} r={g * p * 50} />; }))}</Cam></Stage>;
};
const P3: React.FC = () => { // Tus lágrimas tienen desagüe.
  const f = useCurrentFrame();
  const L = [0, 1, 2, 3, 4].map((i) => { const p = Math.min(1, ((f * 0.022 + i * 0.2) % 1)), a = p * 7 + i * 1.2, q = (1 - p) * 390; return { i, x: 540 + Math.cos(a) * q, y: 1130 + Math.sin(a) * q * 0.62, s: 0.28 + (1 - p) * 0.55, r: p * 200 }; });
  return <Stage colores={['#5ab8c8', '#123a54']} bokeh={false}><DefsLg /><Cam cx={540} cy={1100} s={ip(f, [0, 66], [1, 1.14])}><rect x={-400} y={-300} width={1880} height={2700} fill="#8ad0d8" />{Array.from({ length: 60 }).map((_, i) => <rect key={i} x={-300 + (i % 10) * 170} y={300 + Math.floor(i / 10) * 170} width={160} height={160} rx={10} fill="#a4e0e4" stroke="#5aa0ac" strokeWidth={5} />)}<ellipse cx={540} cy={1130} rx={560} ry={400} fill="#fff" {...P} strokeWidth={16} /><ellipse cx={540} cy={1140} rx={490} ry={336} fill="#dcecf6" {...P} strokeWidth={9} /><ellipse cx={540} cy={1140} rx={420} ry={280} fill="#7ad2ff" opacity={0.75} />{[1, 2, 3].map((k) => <ellipse key={k} cx={540} cy={1136} rx={k * 118} ry={k * 78} fill="none" stroke="#fff" strokeWidth={13} strokeDasharray={`${k * 100} ${k * 60}`} strokeDashoffset={-f * 14} opacity={0.75} strokeLinecap="round" />)}<ellipse cx={540} cy={1136} rx={96} ry={66} fill="#c0cade" {...P} strokeWidth={10} />{[[-42, 0], [0, -28], [42, 0], [0, 28], [0, 0]].map(([a, b], i) => <ellipse key={i} cx={540 + a} cy={1136 + b} rx={15} ry={11} fill={INK} />)}{L.map((l) => <Lagri key={l.i} x={l.x} y={l.y} s={l.s} r={Math.sin(l.r / 30) * 26} seed={l.i} ojos={l.i % 2 ? 'susto' : 'feliz'} />)}</Cam></Stage>;
};
const P4: React.FC = () => { // En la esquina de cada ojo
  const f = useCurrentFrame();
  if (f < 10) return <Stage colores={['#5a4ac0', '#120c34']} bokeh={false}><Cam {...camViaje(f, [[0, 540, 1000, 1], [10, 440, 860, 4]])}><Persona r={TO} x={540} y={1330} s={1.9} cabeza={{ boca: 'sonrisa', mira: [0, 0], parpadea: false }} /></Cam></Stage>;
  return <Stage bokeh={false}><Cam {...camViaje(f, [[10, 420, 1075, 0.8], [24, 500, 1075, 0.95], [46, 720, 1080, 1.35]])}><OjoMacro mira={[0.8, 0]} brilla={ip(f, [26, 40], [0, 0.7])} /></Cam></Stage>;
};
const P5: React.FC = () => { // hay dos hoyitos diminutos.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 720, 1080, 1.4], [14, 780, 1084, 1.95], [56, 790, 1084, 2.1]])}><OjoMacro mira={[0.9, 0]} brilla={1} caras /></Cam><Callout x={590} y={730} tx={640} ty={560} t="0.3 mm" s={2} o={lin(f, [16, 21], [0, 1])} /><Callout x={575} y={1210} tx={600} ty={1620} t="Punto lagrimal" s={1.5} o={lin(f, [24, 29], [0, 1])} /></Stage>;
};
const P6: React.FC = () => { // Por ahí se van las lágrimas,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsLg /><Cam cx={540} cy={1080} s={ip(f, [0, 50], [1, 1.07])}><path d="M-300,1200 Q300,1130 620,1190 L620,2300 L-300,2300 Z" fill="#ffb0b8" {...P} strokeWidth={13} /><path d="M-300,1230 Q300,1164 600,1222" stroke="#fff" strokeOpacity={0.6} strokeWidth={18} fill="none" /><path d="M620,1190 Q880,1230 1500,1180 L1500,2300 L620,2300 Z" fill="#ffb0b8" {...P} strokeWidth={13} /><ellipse cx={770} cy={1226} rx={196} ry={64} fill="#ffd0d4" {...P} strokeWidth={13} /><ellipse cx={770} cy={1226} rx={136} ry={40} fill="#3a0a1a" {...P} strokeWidth={8} />{[0, 1, 2, 3, 4, 5, 6].map((i) => { const u = f * 0.045 - i * 0.55 + 0.9, c = Math.max(0, Math.min(1, u)); const sx = u < 0 ? 280 + u * 300 : 280 + c * 490, y = u < 0 ? 1070 - Math.abs(Math.sin(f / 4 + i)) * 36 : 1070 - Math.sin(c * Math.PI) * 330 + c * 190; return u < 1 ? <Lagri key={i} x={sx} y={y} s={0.95 * (1 - c * 0.45)} r={c * 160} acc={(['lentes', 'gorro', 'maleta', 'flota', 'gorro', 'lentes', 'maleta'] as const)[i]} seed={i} /> : null; })}<path d="M574,1226 A196,64 0 0 0 966,1226 L906,1226 A136,40 0 0 1 634,1226 Z" fill="#ffd0d4" stroke={INK} strokeWidth={9} /></Cam></LaminaDoc>;
};
const P7: React.FC = () => { // bajan por un tubito…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 400, 800, 2], [12, 420, 900, 1.45], [44, 460, 1060, 1.25]])}><CaraDrenaje flujo={4} brilla={0.9} /></Cam><Callout x={546} y={760} tx={600} ty={610} t="Saco" s={1.7} o={lin(f, [8, 12], [0, 1]) * lin(f, [20, 24], [1, 0])} /><Callout x={510} y={930} tx={640} ty={1560} t="Conducto" s={1.6} o={lin(f, [22, 26], [0, 1])} /></Stage>;
};
const P8: React.FC = () => { // y salen dentro de tu nariz.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.12, 1])}><Caverna nivel={1440}>{[0, 1, 2].map((i) => { const p = (f * 0.03 + i / 3) % 1; return <Lagri key={i} x={262 + p * 190} y={860 + p * p * 620} s={0.72} r={p * 50} acc="flota" boca="grande" seed={i} />; })}</Caverna></Cam><Impacto x={450} y={1440} t={((f % 11) / 11)} r={150} c="#c0f0ff" /></Stage>;
};
const P9: React.FC = () => { // Todo el día pasa un poquito,
  const f = useCurrentFrame(), up = Math.sin(f / 5) * 60;
  return <Stage bokeh={false}><DefsLg /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [1, 1.06])}><Gimnasio piso={1520}><Persona r={REPARTO.tono} x={390} y={1070} s={1.1} mov={rebote(f, 0.7, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, -0.2] }} brazoI={{ e: [-300, 120], m: [-240, -80 - up], mano: 'puño' }} brazoD={{ e: [280, 190], m: [200, 330], mano: 'puño' }} /><Mancuerna x={126} y={982 - up * 1.1} s={1.1} /></Gimnasio><circle cx={790} cy={1330} r={262} fill="#fff" {...P} strokeWidth={16} /><clipPath id="nl-lu"><circle cx={790} cy={1330} r={240} /></clipPath><g clipPath="url(#nl-lu)"><g transform="translate(790,1330) scale(0.62) translate(-440,-1060)"><CaraDrenaje flujo={1} brilla={0.5} /></g></g><circle cx={790} cy={1330} r={240} fill="none" stroke="#ffd23f" strokeWidth={14} /><path d="M560,930 L640,1120" stroke="#fff" strokeWidth={13} strokeDasharray="20 16" /></Cam></Stage>;
};
const P10: React.FC = () => { // y ni lo notas.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsLg /><Cam cx={540} cy={1060} s={ip(f, [0, 40], [1, 1.07])}><CalleNavidad suelo={1500}><Pers pantalon="#2a3a5a" r={TOC} x={610} y={1010} s={1.02} mov={rebote(f, 0.9, 0.5)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.7, -0.5] }} {...pose('jarras', f)} /><Lagri x={ip(f, [0, 40], [120, 300])} y={1450 - Math.abs(Math.sin(f / 3)) * 26} s={0.95} acc="lentes" boca="sonrisa" /></CalleNavidad></Cam></Stage>;
};
const P11: React.FC = () => { // Pero llega el final de la película…
  const f = useCurrentFrame();
  return <Stage colores={['#3a2a5a', '#0a0818']} bokeh={false}><DefsLg /><Cam {...camViaje(f, [[0, 540, 900, 1.35], [26, 540, 1060, 1], [62, 540, 1070, 1.04]])}><path d="M110,1120 L-200,1900 L1280,1900 L970,1120 Z" fill="#ffb08a" opacity={0.18} /><rect x={90} y={1200} width={900} height={70} rx={16} fill="#6a3a2a" {...P} strokeWidth={11} /><TeleA x={540} y={830}><Pelicula /></TeleA>
    <Sillon x={540} y={1470} w={980} c="#8a4a6a" /><g><ellipse cx={330} cy={1420} rx={126} ry={138} fill="#1d1416" {...P} strokeWidth={11} /><path d="M250,1360 Q300,1310 370,1330" stroke="#4a3c3a" strokeWidth={13} fill="none" strokeLinecap="round" /><ellipse cx={200} cy={1430} rx={24} ry={36} fill="#9a6038" {...P} strokeWidth={8} /><ellipse cx={460} cy={1430} rx={24} ry={36} fill="#9a6038" {...P} strokeWidth={8} /><ellipse cx={760} cy={1440} rx={120} ry={130} fill="#b8b8c0" {...P} strokeWidth={11} /><circle cx={760} cy={1290} r={56} fill="#b8b8c0" {...P} strokeWidth={10} /><path d="M700,1390 Q760,1350 820,1390 M690,1440 Q760,1400 830,1440" stroke="#8a8a96" strokeWidth={9} fill="none" strokeLinecap="round" /></g><rect x={30} y={1520} width={1020} height={500} rx={50} fill="#a85a80" {...P} strokeWidth={14} /><path d="M80,1560 L1000,1560" stroke="#d890b0" strokeWidth={15} strokeLinecap="round" /></Cam></Stage>;
};
const P12: React.FC = () => { // y se abre la llave.
  const f = useCurrentFrame(), k = ip(f, [4, 18], [0, 1]), [dx] = shake(f, f > 12 ? 6 : 0);
  return <Stage colores={['#2a7ac0', '#06183a']} bokeh={false}><DefsS /><DefsLg /><Cam cx={540 + dx} cy={1080} s={ip(f, [0, 48], [1.1, 1])}><Rayos c="#a0e4ff" o={0.22} /><Grifo x={700} y={860} s={1.15} abre={k} ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'o' : 'plana'} />{f > 12 && [0, 1, 2, 3].map((i) => { const p = ((f * 0.05 + i / 4) % 1); return <Lagri key={i} x={420 + Math.sin(i * 2) * 26} y={1130 + p * 760} s={0.62} seed={i} ojos="susto" boca="grande" />; })}<path d={`M-200,${1760 - f * 3} Q100,${1720 - f * 3} 400,${1760 - f * 3} T1300,${1750 - f * 3} L1300,2300 L-200,2300 Z`} fill="url(#lg-ag)" {...P} strokeWidth={12} /></Cam></Stage>;
};
const P13: React.FC = () => { // Unas lágrimas ruedan por tus mejillas.
  const f = useCurrentFrame();
  return <Stage colores={['#7a3a8a', '#1a0826']} bokeh={false}><DefsLg /><Cam cx={540} cy={1040} s={ip(f, [0, 10, 78], [1.3, 1, 1.1])}><Rayos c="#e0a8ff" o={0.16} /><Persona r={TO} x={540} y={1490} s={2.15} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, 0.3], parpadea: false }} /><Chorritos x={540} y={1490} s={2.15} k={1.05} w={30} />{[-1, 1].map((g) => [0, 1].map((i) => { const p = ((f * 0.022 + i * 0.5 + (g > 0 ? 0.25 : 0)) % 1); return <Lagri key={g + '-' + i} x={540 + g * (140 + Math.min(1, p * 1.6) * 54 + Math.max(0, p - 0.6) * 60)} y={1010 + p * 460} s={0.5} seed={i} boca="grande" ojos={i ? 'feliz' : 'susto'} r={-g * 8} />; }))}</Cam></Stage>;
};
const P14: React.FC = () => { // Otras caen en la nariz
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 900, 1.35], [38, 540, 1130, 1.25]])}><CaraDrenaje flujo={7} vel={1.8} brilla={0.7} llena={ip(f, [0, 38], [0.15, 0.9])} ojos="triste" /></Cam></Stage>;
};
const P15: React.FC = () => { // y se mezclan con el moco.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1090} s={ip(f, [0, 48], [1, 1.1])}><Caverna nivel={1500} agua={ip(f, [4, 44], [0, 0.9])}><MocoP x={690} y={1290 + Math.sin(f / 5) * 10} s={1.45} agua={ip(f, [4, 44], [0, 0.7])} ojos="susto" boca="o" mira={[-0.6, -0.8]} />{[0, 1, 2, 3].map((i) => { const p = (f * 0.036 + i / 4) % 1; return <Lagri key={i} x={262 + p * 90 + i * 14} y={870 + p * p * 620} s={0.6} r={p * 100} seed={i} />; })}</Caverna></Cam></Stage>;
};
const P16: React.FC = () => { // ¿El resultado?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsLg /><Cam cx={540} cy={1070} s={ip(f, [0, 36], [1, 1.12])}><Laboratorio mesa={false}><Persona r={RAM} x={540} y={960} s={1.0} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.9] }} brazoI={{ e: [-300, 170], m: [-190, 330], mano: 'puño' }} brazoD={{ e: [290, 170], m: [190, 330], mano: 'puño' }} /><rect x={-300} y={1520} width={1700} height={900} fill="#3a6a8a" {...P} strokeWidth={13} /><path d="M480,1130 L480,1250 Q340,1330 340,1440 Q340,1520 440,1520 L640,1520 Q740,1520 740,1440 Q740,1330 600,1250 L600,1130 Z" fill="#e8f8ff" fillOpacity={0.55} {...P} strokeWidth={12} /><path d={`M356,1420 Q450,${1396 + Math.sin(f / 3) * 12} 540,1420 T724,1420 Q734,1506 640,1508 L440,1508 Q346,1506 356,1420 Z`} fill="#a4dcb8" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((i) => <circle key={i} cx={470 + i * 70} cy={1480 - ((f * 3 + i * 30) % 90)} r={12} fill="#fff" opacity={0.8} />)}<rect x={464} y={1104} width={152} height={38} rx={14} fill="#e8f8ff" {...P} strokeWidth={9} /></Laboratorio></Cam></Stage>;
};
const P17: React.FC = () => { // Moco aguado.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsLg /><Cam cx={540} cy={1060} s={ip(f, [0, 9, 44], [1.7, 1, 1.05])}><Rayos o={0.18} c="#c0ffd8" /><MocoP x={540} y={1060} s={1.9} agua={0.75} ojos="sueño" boca="sonrisa" /><Lagri x={190} y={1420} s={0.7} /><Lagri x={890} y={1420} s={0.7} seed={3} /></Cam><Impacto x={540} y={1060} t={f / 14} r={430} c="#c0ffd8" /></LaminaDoc>;
};
const P18: React.FC = () => { // Suénate suavecito,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 42], [1.02, 1.12])}><Bano lavaboY={1540}><Persona r={TOP} x={540} y={1090} s={1.25} cabeza={{ boca: 'plana', cejas: 'normal', dormido: true }} brazoI={{ e: [-280, 160], m: [-84, -90], mano: 'puño' }} brazoD={{ e: [280, 160], m: [84, -90], mano: 'puño' }} brazosDelante={false} /><PanueloA x={540} y={915 + Math.sin(f / 5) * 5} s={0.98} r={Math.sin(f / 6) * 3} />{[-1, 1].map((g) => <g key={g}><circle cx={540 + g * 116} cy={940} r={50} fill={TOP.piel} {...P} strokeWidth={9} /><path d={`M${540 + g * 90},${916} l${-g * 26},6 M${540 + g * 88},${942} l${-g * 28},2`} stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>)}</Bano></Cam></Stage>;
};
const P19: React.FC = () => { // un lado a la vez:
  const f = useCurrentFrame(), k = ip(f, [2, 12], [1, 0]);
  return <LaminaDoc tono="ambar"><DefsLg /><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1, 1.06])}><NarizP x={540} y={1000} s={1.9} ojos="normal" boca="sonrisa" mira={[0.6, 0.6]} />{f > 10 && [0, 1, 2].map((i) => { const p = ((f * 0.05 + i / 3) % 1); return <path key={i} d="M0,0 q30,40 0,80 q-30,40 0,80" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={1 - p} transform={`translate(${650 + i * 24},${1280 + p * 170}) rotate(-14)`} />; })}<g transform={`translate(${-k * 400},0)`}><path d="M-120,1500 L330,1290" stroke={INK} strokeWidth={126} strokeLinecap="round" /><path d="M-120,1500 L330,1290" stroke="#c8885a" strokeWidth={102} strokeLinecap="round" /><ellipse cx={336} cy={1280} rx={32} ry={42} fill="#ffd8c0" stroke={INK} strokeWidth={6} transform="rotate(62,336,1280)" /></g></Cam></LaminaDoc>;
};
const P20: React.FC = () => { // si soplas muy fuerte,
  const f = useCurrentFrame(), k = ip(f, [4, 24], [0, 1]), [dx, dy] = shake(f, f > 14 ? 14 : 3);
  return <Stage colores={['#e8502a', '#3a0a0a']} bokeh={false}><Cam cx={540 + dx} cy={1040 + dy} s={ip(f, [0, 42], [1.05, 1.2])}><Rayos c="#ffd23f" o={0.35} /><Persona r={{ ...TOP, piel: '#c85038', pielS: '#a03824' }} x={540} y={1190} s={1.45 + k * 0.08} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0, 0], mejillasLlenas: 1, sudor: 1, parpadea: false }} brazoI={{ e: [-290, 130], m: [-100, -88], mano: 'puño' }} brazoD={{ e: [290, 130], m: [100, -88], mano: 'puño' }} brazosDelante={false} /><PanueloA x={540} y={1000} s={1.1 + k * 0.3 + Math.sin(f) * 0.05} r={Math.sin(f * 1.3) * 7} />{[-1, 1].map((g) => <circle key={g} cx={540 + g * 156} cy={1010} r={58} fill="#c85038" {...P} strokeWidth={9} />)}{f > 14 && [-1, 1].map((g) => [0, 1, 2].map((i) => <path key={g + '-' + i} d={`M${540 + g * 250},${950 + i * 60} l${g * (90 + ((f * 9 + i * 20) % 70))},${(i - 1) * 50}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" />))}</Cam></Stage>;
};
const P21: React.FC = () => { // la presión llega a tus oídos.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><Cam cx={540} cy={1080} s={ip(f, [0, 10, 56], [1.3, 1, 1.08])}><CabezaOidoNariz x={510} y={1040} s={2.05} t={ip(f, [6, 38], [0.02, 1], (t) => t)} piel={TO.piel} abre={0.8} />{f > 36 && <g>{[0, 1, 2].map((i) => <circle key={i} cx={440} cy={1056} r={70 + ((f * 5 + i * 44) % 132)} fill="none" stroke="#ff5a4a" strokeWidth={13} opacity={1 - ((f * 5 + i * 44) % 132) / 132} />)}</g>}</Cam><Callout x={432} y={934} tx={270} ty={1600} t="Oído" s={1.8} o={lin(f, [34, 38], [0, 1])} /></LaminaDoc>;
};
const P22: React.FC = () => { // Y si un ojo te llora sin parar
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsLg /><Cam cx={540} cy={1030} s={ip(f, [0, 54], [1, 1.1])}><Gimnasio piso={1800}><rect x={-400} y={-300} width={1880} height={2600} fill="#1a2a5a" opacity={0.55} /><Persona r={TOC} x={540} y={1330} s={1.75} cabeza={{ boca: 'plana', cejas: 'cansado', mira: [0.8, 0.2], parpadea: false }} /><Chorritos x={540} y={1330} s={1.75} k={1.1} lados={[1]} w={36} />{[0, 1].map((i) => { const p = ((f * 0.03 + i / 2) % 1); return <Lagri key={i} x={690 + p * 60} y={1080 + p * 620} s={0.55} seed={i} ojos="susto" />; })}</Gimnasio></Cam></Stage>;
};
const P23: React.FC = () => { // por varios días,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsLg /><Cam cx={540} cy={1080} s={ip(f, [0, 37], [1, 1.07])}>{[1, 2, 3, 4].map((n, i) => <HojaCal key={n} x={[300, 780, 300, 780][i]} y={[790, 790, 1260, 1260][i]} s={1.35 * pop(f, i * 5)} r={[-5, 4, 4, -4][i]} c={['#e8453a', '#3f7fe0', '#2f9a5a', '#e89a2a'][i]}><Lagri x={4} y={14} s={0.62} seed={n} ojos="susto" boca="triste" /></HojaCal>)}</Cam></LaminaDoc>;
};
const P24: React.FC = () => { // ve al médico:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 34], [1.02, 1.12])}><Consultorio><Pers pantalon="#2a3a5a" r={TOC} x={790} y={1090} s={0.86} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.8, 0] }} brazoI={{ e: [-210, 200], m: [-60, 250], mano: 'puño' }} brazoD={{ e: [210, 200], m: [60, 250], mano: 'puño' }} /><Chorritos x={790} y={1090} s={0.86} k={0.7} lados={[1]} /><Pers pantalon="#3a5a6a" r={LUP} x={300} y={1060} s={0.94} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('pulgar', f)} /></Consultorio></Cam></Stage>;
};
const P25: React.FC = () => { // quizá se tapó el desagüe.
  const f = useCurrentFrame(), n = 900 - ip(f, [0, 50], [0, 130]);
  return <LaminaDoc tono="petroleo"><DefsLg /><Cam cx={540} cy={1080} s={ip(f, [0, 52], [1, 1.08])}><path d="M240,460 L240,1700 M840,460 L840,1700" stroke={INK} strokeWidth={96} /><rect x={240} y={440} width={600} height={1300} fill="#8a2a4a" /><path d="M240,460 L240,1700 M840,460 L840,1700" stroke="#ffb0c4" strokeWidth={72} /><path d="M222,480 L222,1680 M822,480 L822,1680" stroke="#fff" strokeOpacity={0.4} strokeWidth={13} /><path d={`M282,${n} Q410,${n - 30 * Math.sin(f / 5)} 540,${n} T798,${n} L798,1290 L282,1290 Z`} fill="url(#lg-ag)" stroke={INK} strokeWidth={8} opacity={0.92} />{[[380, 1010], [560, 960], [710, 1020], [460, 1150], [640, 1150]].map(([a, b], i) => <Lagri key={i} x={a} y={b + Math.sin(f / 4 + i) * 10} s={0.68} ojos={i % 2 ? 'susto' : 'enojo'} boca={i % 2 ? 'o' : 'triste'} mira={[0, 0.8]} seed={i} />)}<Tapon x={540} y={1370 + Math.sin(f / 3) * 5} s={1.95} /></Cam></LaminaDoc>;
};
const P26: React.FC = () => { // Así que no digas que te entró una basurita…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 81], [1, 1.1])}><Sala piso={1560}><Sillon x={540} y={1120} w={1060} c="#8a4a6a" /><Persona r={ROS} x={810} y={1130} s={0.9} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [-0.95, 0] }} {...pose('cruzados', f)} /><Persona r={TO} x={320} y={1090} s={0.98} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0.6, -0.5], sudor: 1 }} brazoI={{ e: [-270, 130], m: [-120, -150], mano: 'señala', rot: 20 }} brazoD={{ e: [250, 170], m: [220, 20], mano: 'abierta', rot: 20 }} /><Chorritos x={320} y={1090} s={0.98} k={0.8} /></Sala></Cam></Stage>;
};
const P27: React.FC = () => { // tu nariz ya te delató.
  const f = useCurrentFrame(), g = f < 58 ? ip(f, [6, 56], [0.1, 1]) : 0;
  return <Stage colores={['#c8803a', '#3a1408']} bokeh={false}><DefsH /><Cam {...camViaje(f, [[0, 540, 1000, 1.5], [12, 540, 1050, 1], [54, 540, 1010, 1.18], [112, 540, 1050, 1.06]])}><Rayos c="#fff0b0" o={0.24} /><Persona r={TO} x={540} y={1400} s={1.9} mov={susto(f, 58)} cabeza={{ boca: f > 58 ? 'o' : 'plana', cejas: f > 58 ? 'arriba' : 'preocupado', mira: [0, f > 58 ? 0 : 0.95], parpadea: false }} /><Mocos x={540} y={1400} s={1.9} k={0.8} />{g > 0 && <g transform={`translate(${566 + g * 90},${1100 + g * 70}) scale(${g * 1.55})`}><circle r={120} fill="#c8f07a" opacity={0.72} {...P} strokeWidth={7} /><ellipse cx={-42} cy={-48} rx={30} ry={18} fill="#fff" opacity={0.9} transform="rotate(-35,-42,-48)" /></g>}</Cam>{f > 57 && <Impacto x={680} y={1180} t={(f - 57) / 14} r={330} c="#d8ff9a" />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [72, P2, 'zoom'], [142, P3, 'barrido'], [209, P4, 'iris'], [255, P5, 'fundido'], [312, P6, 'barrido'], [363, P7, 'zoom'], [408, P8, 'zoom'], [471, P9, 'barrido'], [525, P10, 'fundido'], [567, P11, 'iris'],
  [630, P12, 'destello'], [680, P13, 'barrido'], [759, P14, 'zoom'], [799, P15, 'zoom'], [848, P16, 'barrido'], [884, P17, 'destello'], [929, P18, 'fundido'], [973, P19, 'zoom'], [1011, P20, 'destello'], [1055, P21, 'barrido'],
  [1114, P22, 'fundido'], [1169, P23, 'barrido'], [1208, P24, 'fundido'], [1243, P25, 'zoom'], [1294, P26, 'iris'], [1376, P27, 'destello'],
];
const CLAVES = ['moquea', 'lloras?', 'llorando.', 'desagüe.', 'esquina', 'hoyitos', 'lágrimas,', 'tubito…', 'dentro', 'poquito,', 'notas.', 'película…', 'llave.', 'mejillas.', 'nariz', 'moco.', 'resultado?', 'aguado.', 'suavecito,', 'lado', 'fuerte,', 'oídos.', 'parar', 'médico:', 'tapó', 'basurita…', 'delató.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
