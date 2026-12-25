/**
 * ¿Por qué tu orina hace espuma? (2026-12-25, tarea diaria, tema «vergonzoso»). Protagonista: Kevin. Con el Dr. Ramiro, Don Beto, Doña Rosa y Vale.
 * Ciencia: fuerza del chorro, orina concentrada o limpiador vs. proteína que se escapa del filtro del riñón; 16 de 72 pacientes (22 %) con proteinuria. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Playa, Posada, NocheNevada } from '../../lib/Invierno';
import { Laboratorio, Cocina, Oficina } from '../../lib/Lugares';
import { Bano, Lupa, Parque } from '../../lib/Escenas2';
import { Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje, Escala } from '../../lib/Anatomia';
import { Pers, Flechota, HojaCal } from '../../lib/Piezas';
import { Palomita, Tache } from '../../lib/Cancer';
import { DefsF, TazaCorte, TazaFrente, Azulejo, Patito } from '../../lib/Flota';
import { DefsS, Disco } from '../../lib/Sidra';
import { DefsE, Bu, Espumita, Chorro, Tarro, Proteina, RinonReal, Filtro, Tazon, Frasco, Limpiador, Coladera, Cafetera } from '../../lib/Espuma';
import tiempos from './tiempos.json';

export const TOTAL = 1618;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const KEV = REPARTO.kevin, RAM = REPARTO.ramiro;
const NAV: Rasgos = { ...KEV, ropa: 'navideno', color: '#c8283a', colorS: '#9a1a28', color2: '#fff4e0', extras: [] };
const BAR: Rasgos = { ...KEV, ropa: 'mandil', color: '#f4f1ea', colorS: '#d0c8b8', color2: '#2f7a5a', extras: [] };
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke">{t}</text>;

const P1: React.FC = () => { // ¿Por qué tu orina hace espuma?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><DefsE /><Cam cx={540} cy={ip(f, [0, 12, 48], [860, 1010, 1040])} s={ip(f, [0, 12, 48], [1.75, 1.05, 1.12])}><Bano lavaboY={2300}><Persona r={NAV} x={540} y={1050} s={0.98} mov={susto(f, 4)} cabeza={{ boca: 'abierta', cejas: 'arriba', sudor: 1, parpadea: false, mira: [0, 1] }} brazoI={{ e: [-300, 130], m: [-330, -60], mano: 'abierta', rot: -20 }} brazoD={{ e: [300, 130], m: [330, -60], mano: 'abierta', rot: 20 }} /><TazaFrente x={540} y={1470} s={1.05} tanque={false}><Espumita x0={-190} x1={190} y={30} alto={ip(f, [4, 40], [30, 190])} r={42} caras /></TazaFrente></Bano></Cam></Stage>;
};
const P2: React.FC = () => { // Casi siempre,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><DefsE /><Cam {...camViaje(f, [[0, 540, 1000, 0.9], [22, 540, 1080, 2]])}><TazaCorte nivel={1130} frente={<g><Chorro x0={900} y0={300} x1={540} y1={1120} /><Espumita x0={180} x1={900} y={1140} alto={150} r={48} caras boca="grande" /></g>} /></Cam><Impacto x={540} y={1100} t={(f - 12) / 14} r={420} c="#fff6a0" /></Stage>;
};
const P3: React.FC = () => { // por lo mismo que la cerveza:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1050} s={ip(f, [0, 55], [1.02, 1.12])}><Posada piso={1480}><Persona r={REPARTO.beto} x={240} y={1120} s={0.86} mov={rebote(f, 1.2, 0.6)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.8, 0.2] }} brazoI={{ e: [-240, 180], m: [-120, 60], mano: 'puño' }} brazoD={{ e: [230, 200], m: [170, 330] }} /><rect x={-400} y={1450} width={1880} height={900} fill="#8a5230" {...P} strokeWidth={11} /><path d="M-300,1500 L1380,1500" stroke="#fff" strokeWidth={10} opacity={0.2} /></Posada><Tarro x={650} y={1220} s={1.05 * pop(f, 2)} r={Math.sin(f / 6) * 4} /></Cam></Stage>;
};
const P4: React.FC = () => { // la sirves con demasiada fuerza.
  const f = useCurrentFrame(), k = lin(f, [4, 50], [0.1, 1]), [dx, dy] = shake(f, 9);
  return <Stage colores={['#e88a2a', '#3a1404']} bokeh={false}><DefsE /><Cam cx={540 + dx} cy={1060 + dy} s={ip(f, [0, 75], [1, 1.12])}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1000 L400,-600 L680,-600 Z" fill="#fff" opacity={0.08} transform={`rotate(${i * 30 + f},540,1000)`} />)}<rect x={-400} y={1590} width={1880} height={900} fill="#7a4524" {...P} strokeWidth={11} /><path d="M930,380 L760,440 L800,560 L960,520 Z" fill="#2a8a52" {...P} strokeWidth={10} /><Chorro x0={790} y0={510} x1={520} y1={1500 - k * 520} w={90} c="#ffb52a" /><Tarro x={500} y={1300} s={1.35} nivel={k} espuma={0.3 + k * 1.3} ojos="susto" boca="o" />{f > 36 && <Espumita x0={90} x1={940} y={1620} alto={lin(f, [40, 72], [0, 170])} r={50 * lin(f, [36, 44], [0.2, 1])} />}</Cam></Stage>;
};
const P5: React.FC = () => { // El chorro golpea el agua,
  const f = useCurrentFrame(), [dx, dy] = shake(f, 7);
  return <Stage bokeh={false}><DefsF /><DefsE /><Cam cx={540 + dx} cy={1040 + dy} s={ip(f, [0, 48], [1.02, 1.25])}><TazaCorte nivel={1130} frente={<g><Chorro x0={980} y0={300} x1={500} y1={1150} w={60} />{Array.from({ length: 14 }).map((_, i) => { const p = ((f * 3 + i * 17) % 60) / 60, a = -Math.PI * (0.12 + 0.76 * rnd(i)); return <circle key={i} cx={500 + Math.cos(a) * p * 330} cy={1130 + Math.sin(a) * p * 330 + p * p * 220} r={16 * (1 - p) + 5} fill="#9ae4ff" {...P} strokeWidth={5} />; })}<Impacto x={500} y={1130} t={(f % 16) / 16} r={260} /></g>} /></Cam></Stage>;
};
const P6: React.FC = () => { // atrapa aire
  const f = useCurrentFrame(), k = lin(f, [2, 24], [0, 1]);
  return <Stage colores={['#5ac8f0', '#0a3a6a']} bokeh={false}><DefsE /><rect x={-20} y={-20} width={1120} height={900} fill="#dff6ff" /><path d={`M-20,860 Q300,${880 + k * 60} ${400 - k * 20},${900 + k * 420} Q540,${1000 + k * 640} ${680 + k * 20},${900 + k * 420} Q780,${880 + k * 60} 1100,860 L1100,2000 L-20,2000 Z`} fill="#2a9ae0" {...P} strokeWidth={12} /><Chorro x0={540} y0={-40} x1={540} y1={820 + k * 260} w={110} />{[0, 1, 2, 3, 4].map((i) => <Bu key={i} x={540 + (i - 2) * 170 * (1 - k * 0.2)} y={600 + k * (700 + (i % 2) * 130)} r={74 + (i % 2) * 18} cara ojos="susto" boca="o" c="#eafaff" />)}{[[180, 1], [900, -1]].map(([x, g]) => <Flechota key={x} x={x} y={1080} s={1.1} r={g * -20} />)}</Stage>;
};
const P7: React.FC = () => { // y salen burbujas.
  const f = useCurrentFrame();
  return <Stage colores={['#5ac8f0', '#0a3a6a']} bokeh={false}><DefsE /><path d={`M-20,980 Q270,${940 + Math.sin(f / 5) * 20} 540,980 T1100,980 L1100,2000 L-20,2000 Z`} fill="#2a9ae0" {...P} strokeWidth={12} />{Array.from({ length: 12 }).map((_, i) => { const p = ((f * 2.4 + i * 27) % 100) / 100; return <Bu key={i} x={90 + (i % 6) * 180 + Math.sin(f / 6 + i) * 24} y={1780 - p * 820} r={34 + rnd(i) * 44} cara={i % 2 === 0} boca="grande" />; })}<Espumita x0={40} x1={1040} y={990} alto={lin(f, [0, 36], [60, 330])} r={66} caras boca="grande" /></Stage>;
};
const P8: React.FC = () => { // Si tomaste poca agua
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 40], [1.02, 1.12])}><Playa horizonte={1180}><circle cx={850} cy={640} r={120} fill="#ffd23f" {...P} strokeWidth={9} /><Ojitos x={850} y={620} sep={38} r={24} tipo="enojo" piel="#ffd23f" /><Boquita x={850} y={680} tipo="grande" w={30} /><Pers r={{ ...KEV, ropa: 'playera', color: '#ff7a3c', colorS: '#d85a1e', manga: 'corta', extras: [] }} pantalon="#3fb8a8" x={450} y={1050} s={0.92} cabeza={{ boca: 'abierta', cejas: 'cansado', parpado: 0.4, sudor: 1, mira: [0.6, 0.4] }} brazoI={{ e: [-230, 210], m: [-190, 390] }} brazoD={{ e: [280, 140], m: [300, -40], mano: 'puño' }} /><g transform={`translate(735,940) rotate(${160 + Math.sin(f / 5) * 10})`}><path d="M-60,-90 L60,-90 L46,90 L-46,90 Z" fill="#dff2ff" fillOpacity={0.75} {...P} strokeWidth={8} /><path d="M-36,-66 L-28,60" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g><circle cx={760} cy={ip(f, [6, 26], [1060, 1330])} r={13} fill="#6ec8ff" {...P} strokeWidth={5} /></Playa></Cam></Stage>;
};
const P9: React.FC = () => { // o quedó limpiador en la taza,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 48], [1, 1.08])}><Azulejo c1="#d87aa8" c2="#e890ba" /><TazaFrente x={440} y={1260} s={1.35}><ellipse cy={22} rx={186} ry={58} fill="#3ad0c8" opacity={0.8} /><Espumita x0={-150} x1={150} y={30} alto={ip(f, [8, 44], [20, 120])} r={34} c="#d8fffb" caras /></TazaFrente><Limpiador x={880} y={1080} s={0.98} r={-22 + Math.sin(f / 4) * 5} chorrea /></Cam></Stage>;
};
const P10: React.FC = () => { // también hay espuma.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 49], [1.02, 1.1])}><Bano lavaboY={2300}><Persona r={NAV} x={540} y={1090 + Math.sin(f / 6) * 14} s={0.92} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.7, 0.4] }} {...pose('celebra', f)} /><Espumita x0={-60} x1={1140} y={1720} alto={ip(f, [0, 30], [140, 520])} r={92} caras boca="grande" /><Patito x={850} y={1190 + Math.sin(f / 5) * 16} s={0.72} r={Math.sin(f / 7) * 8} /></Bano></Cam></Stage>;
};
const P11: React.FC = () => { // Pero hay otra, y esa no perdona.
  const f = useCurrentFrame(), k = lin(f, [6, 40], [0, 1]);
  return <Stage colores={['#5a1a6a', '#08020e']} bokeh={false}><DefsF /><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 30, 85], [1.25, 1, 1.1])}><Azulejo c1="#2a1e4a" c2="#33255a" /><ellipse cx={540} cy={1000} rx={480} ry={520} fill="#c83aff" opacity={0.35} filter="url(#es-bl)" /><TazaFrente x={540} y={1370} s={1.15} /><Espumita x0={260} x1={820} y={1390} alto={90 + k * 330} r={76} c="#d8a8f0" /><g transform={`translate(540,${1140 - k * 130}) scale(${0.8 + k * 0.5})`}><Bu x={0} y={0} r={200} c="#b86ae8" /><Ojitos y={-14} sep={70} r={50} tipo="enojo" piel="#b86ae8" /><Boquita y={82} tipo="grande" w={58} /></g></Cam></Stage>;
};
const P12: React.FC = () => { // Tus riñones
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam {...camViaje(f, [[0, 540, 1080, 1], [6, 540, 1080, 1], [27, 470, 1370, 2.6]])}><Oficina mesaY={2400}><Persona r={KEV} x={540} y={1110} s={1.08} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1] }} {...pose('jarras', f)} /><ellipse cx={540} cy={1370} rx={190} ry={140} fill="#ffb0a0" opacity={0.6} filter="url(#es-bl)" /><RinonReal x={440} y={1360} s={0.24} entero /><RinonReal x={640} y={1360} s={0.24} entero volteado /></Oficina></Cam></Stage>;
};
const P13: React.FC = () => { // son un colador finísimo:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsE /><Cam cx={540} cy={1050} s={ip(f, [0, 12, 62], [1.25, 0.96, 1])}><RinonReal x={500} y={900} s={0.95} /><g transform={`translate(0,${(1 - pop(f, 14)) * 500})`}><Coladera x={400} y={1390} s={0.78}><Proteina x={-90} y={-30} s={0.8} /><Proteina x={90} y={-30} s={0.8} seed={2} /></Coladera></g></Cam><Callout x={300} y={800} tx={300} ty={530} t="Médula" s={1.4} o={lin(f, [8, 14], [0, 1])} /><Callout x={690} y={700} tx={760} ty={560} t="Corteza" s={1.4} o={lin(f, [14, 20], [0, 1])} /></LaminaDoc>;
};
const P14: React.FC = () => { // dejan pasar agua y desechos,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1080} s={ip(f, [0, 10, 62], [1.5, 1, 1.05])}><Filtro pasan={1} /></Cam><T x={540} y={560} t="Sangre" k={62} c="#ffd0d0" o={lin(f, [8, 14], [0, 1])} /><T x={270} y={1330} t="Agua" k={62} c="#bfe8ff" o={lin(f, [16, 22], [0, 1])} /><T x={760} y={1590} t="Desechos" k={62} c="#d8f27a" o={lin(f, [32, 38], [0, 1])} /></Stage>;
};
const P15: React.FC = () => { // y la proteína se queda en tu sangre,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1020} s={ip(f, [0, 57], [1.05, 1.16])}><Filtro pasan={1} prot={1} /></Cam><T x={540} y={1440} t="Proteína: no pasa" k={66} o={lin(f, [10, 16], [0, 1])} /></Stage>;
};
const P16: React.FC = () => { // como invitada VIP.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 54], [1, 1.1])}><Disco /><path d="M330,1080 L750,1080 L1000,2000 L80,2000 Z" fill="#d0203a" {...P} strokeWidth={11} />{[[180, 1380], [900, 1380], [250, 1160], [830, 1160]].map(([x, y], i) => <g key={i}><rect x={x - 11} y={y - 150} width={22} height={190} rx={9} fill="#ffd23f" {...P} strokeWidth={6} /><circle cx={x} cy={y - 160} r={22} fill="#ffe88a" {...P} strokeWidth={6} /></g>)}<path d="M180,1240 Q190,1180 250,1030 M900,1240 Q890,1180 830,1030" fill="none" stroke="#8a1a4a" strokeWidth={18} strokeLinecap="round" /><Proteina x={540} y={ip(f, [0, 40], [1090, 1230]) - Math.abs(Math.sin(f / 4)) * 26} s={ip(f, [0, 40], [1.3, 1.95])} ojos="feliz" boca="grande" /></Cam>{[0, 1, 2].map((i) => (f + i * 5) % 15 < 4 && <circle key={i} cx={[140, 940, 200][i]} cy={[760, 860, 1500][i]} r={90} fill="#fff" opacity={0.75} filter="url(#es-bl)" />)}</Stage>;
};
const P17: React.FC = () => { // Si el colador se daña,
  const f = useCurrentFrame(), [dx, dy] = shake(f, 14);
  return <Stage bokeh={false}><DefsE /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 40], [1.15, 1.4])}><Filtro pasan={1} dano={ip(f, [6, 26], [0, 1])} prot={0} /><Impacto x={540} y={1140} t={(f - 8) / 16} r={380} c="#ff5a3a" /></Cam></Stage>;
};
const P18: React.FC = () => { // la proteína se escapa.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1140} s={ip(f, [0, 49], [1.3, 1.05])}><Filtro pasan={1} dano={1} caen={1} /></Cam></Stage>;
};
const P19: React.FC = () => { // Y hace espuma,
  const f = useCurrentFrame(), k = pop(f, 2);
  return <LaminaDoc tono="ambar"><DefsE /><Cam cx={540} cy={1080} s={ip(f, [0, 32], [0.9, 1.04])}><Bu x={540} y={1080} r={300 * k} />{Array.from({ length: 8 }).map((_, i) => { const a = i * Math.PI / 4 + f / 40; return <Proteina key={i} x={540 + Math.cos(a) * 340 * k} y={1080 + Math.sin(a) * 340 * k} s={0.62} corona={false} seed={i} />; })}<Ojitos x={540} y={1060} sep={70} r={46} tipo="susto" piel="#fff8d8" /><Boquita x={540} y={1150} tipo="o" w={50} /></Cam></LaminaDoc>;
};
const P20: React.FC = () => { // como clara de huevo batida.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 61], [1.02, 1.1])}><Cocina barraY={1530}><Persona r={REPARTO.abuela} x={540} y={1080} s={0.94} mov={rebote(f, 2, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'enojo', mira: [0, 0.9] }} brazoI={{ e: [-260, 200], m: [-200, 350], mano: 'puño' }} brazoD={{ e: [260, 160], m: [90 + Math.sin(f / 1.6) * 40, 40], mano: 'puño' }} /></Cocina><Tazon x={540} y={1440} s={0.98} k={lin(f, [0, 50], [0.1, 1])} />{[[150, 1530], [270, 1570]].map(([x, y]) => <path key={x} d={`M${x - 56},${y} l18,-20 l18,20 l20,-20 l20,20 l18,-20 l18,20 Q${x + 50},${y + 74} ${x},${y + 74} Q${x - 50},${y + 74} ${x - 56},${y} Z`} fill="#fff0dc" {...P} strokeWidth={7} />)}</Cam></Stage>;
};
const P21: React.FC = () => { // En una clínica de riñón,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1040} s={ip(f, [0, 48], [1.04, 1.12])}><Consultorio><Persona r={RAM} x={330} y={1110} s={0.96} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.2] }} brazoI={{ e: [-230, 200], m: [-190, 370] }} brazoD={{ e: [270, 130], m: [300, 0], mano: 'señala', rot: 60 }} /><rect x={-400} y={1470} width={1880} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /></Consultorio><RinonReal x={800} y={1180} s={0.72 * pop(f, 6)} boca="grande" /></Cam></Stage>;
};
const P22: React.FC = () => { // uno de cada cinco pacientes con esta queja
  const f = useCurrentFrame(), rs = [REPARTO.pareja, REPARTO.leo, REPARTO.beto, REPARTO.deportista, REPARTO.memo];
  return <Stage colores={['#2ab8a8', '#06303a']} bokeh={false}><DefsE /><Cam cx={540} cy={1100} s={ip(f, [0, 72], [1, 1.05])}><rect x={-100} y={1430} width={1300} height={900} fill="#0e5a5e" {...P} strokeWidth={10} />{rs.map((r, i) => { const on = i === 2 ? ip(f, [24, 34], [0, 1]) : 0, x = [130, 335, 540, 745, 950][i]; return <g key={i} opacity={i === 2 ? 1 : 1 - 0.45 * lin(f, [24, 34], [0, 1])}>{on > 0 && <ellipse cx={540} cy={1140} rx={220} ry={420} fill="#ffe27a" opacity={0.6 * on} filter="url(#es-bl)" />}<Pers r={r} x={x} y={1130 - on * 50 + (1 - pop(f, i * 3)) * 900} s={0.42 + on * 0.12} cabeza={{ boca: i === 2 ? 'o' : 'plana', cejas: 'preocupado', mira: [0, 0.3] }} /></g>; })}</Cam><Cifra x={540} y={740} texto="1 de 5" s={0.95 * pop(f, 26)} /></Stage>;
};
const P23: React.FC = () => { // tenía proteína de más.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 53], [1, 1.1])}><Laboratorio mesa={false}><rect x={-400} y={1560} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={10} /></Laboratorio><Frasco x={540} y={1200} s={1.85} espuma={1.3}>{[[-66, 20], [62, 36], [-50, 124], [54, 138]].map(([x, y], i) => <Proteina key={i} x={x} y={y + Math.sin(f / 5 + i) * 6} s={0.44 * pop(f, 4 + i * 4)} seed={i} corona={false} />)}</Frasco></Cam></Stage>;
};
const P24: React.FC = () => { // ¿La pista?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1000} s={ip(f, [0, 31], [1.1, 1.25])}><NocheNevada suelo={1400} muneco={false}><Pers pantalon="#5a4030" r={{ ...RAM, ropa: 'chamarra', color: '#a8845a', colorS: '#86663e', color2: '#f4f1ea', gorra: '#8a6a40', extras: [] }} x={500} y={1090} s={1.05} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.5, 0] }} brazoI={{ e: [-230, 200], m: [-190, 370] }} brazoD={{ e: [260, 180], m: [170, 60], mano: 'puño' }} /></NocheNevada><Lupa x={700} y={900} s={0.95} r={-24} /></Cam></Stage>;
};
const P25: React.FC = () => { // Espuma seguido,
  const f = useCurrentFrame();
  return <Stage colores={['#ff9a5a', '#5a1a0a']} bokeh={false}><DefsE /><g transform={`translate(540,1110) scale(${ip(f, [0, 38], [1.02, 1.1])}) translate(-540,-1110)`}>{Array.from({ length: 7 }).map((_, i) => <HojaCal key={i} x={i < 6 ? 220 + (i % 3) * 320 : 540} y={720 + Math.floor(i / 3) * 370} s={1.12 * pop(f, i * 3)} r={(rnd(i) - 0.5) * 8}><Espumita x0={-66} x1={66} y={60} alto={70} r={26} caras ojos="normal" /></HojaCal>)}</g></Stage>;
};
const P26: React.FC = () => { // cada vez más,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><DefsE /><Azulejo c1="#7a6ad8" c2="#8a7ae6" /><rect x={-20} y={1560} width={1120} height={500} fill="#4a3a9a" {...P} strokeWidth={10} />{[0, 1, 2].map((i) => <TazaFrente key={i} x={185 + i * 355} y={1340} s={0.62} tanque={false}><Espumita x0={-190} x1={190} y={30} alto={ip(f, [i * 6, i * 6 + 14], [10, 90 + i * 270])} r={58} caras ojos={i === 2 ? 'enojo' : 'normal'} /></TazaFrente>)}<path d="M130,1010 L450,880 L890,640" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 - 900 * lin(f, [4, 24], [0, 1])} /><path d="M130,1010 L450,880 L890,640" fill="none" stroke="#ff5a3a" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 - 900 * lin(f, [4, 24], [0, 1])} /></Stage>;
};
const P27: React.FC = () => { // o con pies
  const f = useCurrentFrame(), k = ip(f, [2, 18], [0.75, 1.15]);
  return <Stage colores={['#e8709a', '#3a0a24']} bokeh={false}><DefsE /><Cam cx={540} cy={1100} s={ip(f, [0, 24], [1, 1.1])}><ellipse cx={540} cy={1560} rx={560} ry={120} fill="#7a2a5a" {...P} strokeWidth={10} />{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 210},1290) scale(${g * k},${0.9 + k * 0.1})`}><path d="M-90,-760 L90,-760 L104,-60 Q220,60 240,190 Q220,260 60,256 L-70,250 Q-130,200 -112,80 Z" fill={REPARTO.beto.piel} {...P} strokeWidth={12} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><circle cx={236 - i * 46} cy={206 + i * 10} r={40 - i * 4} fill={REPARTO.beto.piel} {...P} strokeWidth={8} /><ellipse cx={244 - i * 46} cy={196 + i * 10} rx={15} ry={11} fill="#ffd8c8" stroke={INK} strokeWidth={4} /></g>)}<path d="M-100,-40 Q0,0 100,-46 M-98,-80 Q0,-46 98,-86" stroke={REPARTO.beto.pielS} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-54,-640 L-60,-160" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.35} /><circle cx={40} cy={90} r={44} fill={REPARTO.beto.pielS} opacity={0.6} /></g>)}</Cam></Stage>;
};
const P28: React.FC = () => { // y párpados hinchados.
  const f = useCurrentFrame(), k = ip(f, [0, 18], [0.3, 1]);
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={920} s={ip(f, [0, 44], [1.5, 1.75])}><Parque><Persona r={REPARTO.beto} x={540} y={1180} s={1.1} cabeza={{ boca: 'triste', cejas: 'preocupado', parpado: 0.5, parpadea: false }} />{[-1, 1].map((g) => <g key={g}><ellipse cx={540 + g * 70} cy={998} rx={58} ry={24 * k + 4} fill="#e09a78" {...P} strokeWidth={6} /><ellipse cx={540 + g * 70} cy={925} rx={54} ry={17 * k + 3} fill="#e09a78" {...P} strokeWidth={6} /><path d={`M${540 + g * 70 - 30},990 q24,-10 44,0`} stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} /></g>)}</Parque></Cam></Stage>;
};
const P29: React.FC = () => { // Pide un examen de orina.
  const f = useCurrentFrame(), C = ['#7ed957', '#ffd23f', '#6ec8ff', '#b86af0'];
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1060} s={ip(f, [0, 55], [1, 1.08])}><Laboratorio mesa={false}><Persona r={REPARTO.doctora} x={300} y={1130} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.4] }} {...pose('pulgar', f)} /><rect x={-400} y={1500} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={10} /></Laboratorio><Frasco x={720} y={1380} s={0.98} boca="grande" ojos="feliz" /><g transform={`translate(${800},${ip(f, [6, 24], [700, 930])}) rotate(8)`}><rect x={-36} y={-190} width={72} height={390} rx={14} fill="#fff" {...P} strokeWidth={8} />{C.map((c, i) => <rect key={c} x={-24} y={-30 + i * 54} width={48} height={42} rx={8} fill={f > 22 + i * 4 ? c : '#f0ead8'} stroke={INK} strokeWidth={5} />)}</g><Palomita x={930} y={760} s={1.8 * pop(f, 38)} /></Cam></Stage>;
};
const P30: React.FC = () => { // ¿Y si solo pasa a veces?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1040} s={ip(f, [0, 56], [1.04, 1.16])}><Parque><Pers r={KEV} pantalon="#5a5a7a" x={540} y={1010} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [Math.sin(f / 7), -0.5] }} {...pose('encoge', f)} /></Parque>{[0, 1, 2].map((i) => <Bu key={i} x={[190, 880, 820][i]} y={[820, 760, 1330][i] - f * 1.2} r={[56, 74, 44][i]} cara />)}</Cam></Stage>;
};
const Cafe: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-400} y={-300} width={1880} height={2600} fill="#3a6a5a" />{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 124} y={-300} width={58} height={1900} fill="#44785f" />)}{[0, 1].map((r) => <g key={r}><rect x={-60} y={640 + r * 210} width={1200} height={26} fill="#a8703a" {...P} strokeWidth={7} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${10 + i * 140},${560 + r * 210} l76,0 l-10,76 l-56,0 Z`} fill={['#ffd23f', '#ff8a7a', '#fff4e0', '#6ec8ff'][(i + r) % 4]} {...P} strokeWidth={6} />)}</g>)}{children}<rect x={-400} y={1490} width={1880} height={900} fill="#8a5230" {...P} strokeWidth={11} /><rect x={-400} y={1490} width={1880} height={50} fill="#c08a4a" {...P} strokeWidth={8} /></g>;
const P31: React.FC = () => { // Felicidades:
  const f = useCurrentFrame();
  return <Stage colores={['#ffb52a', '#7a1a5a']} bokeh={false}><DefsE /><Cam cx={540} cy={1050} s={ip(f, [0, 36], [1.3, 1.02])}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1000 L390,-600 L690,-600 Z" fill="#fff" opacity={0.16} transform={`rotate(${i * 30 + f * 1.5},540,1000)`} />)}<Pers r={NAV} pantalon="#3a4a7a" x={540} y={1040} s={0.98} mov={salto(f, 6, 130)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} /></Cam>{Array.from({ length: 36 }).map((_, i) => <rect key={i} x={rnd(i) * 1060} y={430 + ((rnd(i + 5) * 1400 + f * (8 + rnd(i) * 8)) % 1400)} width={26} height={16} rx={4} fill={['#ff5a7a', '#7ed957', '#6ec8ff', '#fff27a'][i % 4]} stroke={INK} strokeWidth={4} transform={`rotate(${f * 9 + i * 40},${rnd(i) * 1060},${430 + ((rnd(i + 5) * 1400 + f * (8 + rnd(i) * 8)) % 1400)})`} />)}</Stage>;
};
const P32: React.FC = () => { // no estás enfermo…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1040} s={ip(f, [0, 44], [1.02, 1.1])}><Consultorio><Persona r={RAM} x={300} y={1130} s={0.86} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} {...pose('pulgar', f)} /><Persona r={KEV} x={790} y={1140} s={0.86} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.7, 0] }} brazoI={{ e: [-210, 210], m: [-40, 230], mano: 'puño' }} brazoD={{ e: [210, 210], m: [40, 230], mano: 'puño' }} /><rect x={-400} y={1470} width={1880} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /><Palomita x={545} y={1290} s={2.4 * pop(f, 8)} /></Consultorio></Cam></Stage>;
};
const P33: React.FC = () => { // eres barista.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsE /><Cam cx={540} cy={1070} s={ip(f, [0, 12, 88], [1.25, 1, 1.1])}><Cafe><Persona r={BAR} x={340} y={1130} s={0.98} mov={rebote(f, 0.7, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojoGuino: f > 30, mira: [0.3, 0.2] }} brazoI={{ e: [-250, 200], m: [-190, 330], mano: 'puño' }} brazoD={{ e: [220, 230], m: [200, 90], mano: 'puño' }} /></Cafe><Cafetera x={830} y={1470} s={0.82} /><g transform={`translate(545,1420) scale(${pop(f, 4)})`}><Espumita x0={-100} x1={100} y={-70} alto={ip(f, [6, 60], [30, 170])} r={36} caras boca="grande" /><path d="M-124,-76 L124,-76 Q116,70 50,84 L-50,84 Q-116,70 -124,-76 Z" fill="#fff" {...P} strokeWidth={10} /><path d="M0,40 C-46,6 -30,-34 0,-8 C30,-34 46,6 0,40 Z" fill="#e8453a" stroke={INK} strokeWidth={5} /></g></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'zoom'], [89, P3, 'barrido'], [144, P4, 'zoom'], [219, P5, 'fundido'], [267, P6, 'zoom'], [296, P7, 'empuje'], [335, P8, 'barrido'], [376, P9, 'barrido'], [423, P10, 'iris'],
  [472, P11, 'destello'], [557, P12, 'fundido'], [581, P13, 'zoom'], [643, P14, 'zoom'], [705, P15, 'fundido'], [762, P16, 'iris'], [816, P17, 'destello'], [856, P18, 'fundido'], [905, P19, 'zoom'], [937, P20, 'barrido'],
  [998, P21, 'fundido'], [1046, P22, 'barrido'], [1118, P23, 'zoom'], [1171, P24, 'iris'], [1202, P25, 'barrido'], [1240, P26, 'empuje'], [1270, P27, 'fundido'], [1291, P28, 'zoom'], [1339, P29, 'barrido'],
  [1394, P30, 'fundido'], [1450, P31, 'destello'], [1486, P32, 'barrido'], [1530, P33, 'iris'],
];
const CLAVES = ['espuma?', 'cerveza:', 'fuerza.', 'golpea', 'aire', 'burbujas.', 'poca', 'limpiador', 'otra,', 'perdona.', 'riñones', 'colador', 'desechos,', 'proteína', 'VIP.', 'daña,', 'escapa.', 'huevo', 'clínica', 'cinco', 'más.', 'pista?', 'seguido,', 'párpados', 'examen', 'veces?', 'Felicidades:', 'barista.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
