/**
 * ¿Por qué el celular en el baño podría darte hemorroides? (2026-12-25, cuarta tanda, tema «vergonzoso»). Protagonista: el barbudo. Con Sofi, Kevin, El Godín, Ximena, la Dra. Lupe y el Dr. Ramiro.
 * Ciencia: PLOS One 2025 (125 adultos, colonoscopia): 46 % más riesgo, >5 min 37 % vs 7 %; la taza no da apoyo al suelo pélvico. Asociación, no prueba. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Barbudo } from '../../lib/Barbudo';
import { Consultorio, Sala, CalleNavidad } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { DefsF, Azulejo, Frijol, Coliflor, PanFibra } from '../../lib/Flota';
import { Crono } from '../../lib/Reflujo';
import { DefsC, Rollo, Prohibido } from '../../lib/Comezon';
import { Caricatura, Callout, Impacto } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Celular, HojaCal, Gotita, Flechota, Tubo } from '../../lib/Piezas';
import { Palomita } from '../../lib/Cancer';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { DefsT, SentadoTaza, CelMano, Cojincito, CanalCorte, Asiento, Manometro, CoronaR, Telarana, PuertaB } from '../../lib/Trono';
import tiempos from './tiempos.json';

export const TOTAL = 1405;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUP = REPARTO.doctora, RAM = REPARTO.ramiro, SOF = REPARTO.pareja;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
/** brazos sosteniendo el celular frente al pecho */
const conCel = { brazoI: { e: [-230, 210] as [number, number], m: [-62, 190] as [number, number], mano: 'puño' as const }, brazoD: { e: [230, 210] as [number, number], m: [62, 190] as [number, number], mano: 'puño' as const } };
const BarbaTaza: React.FC<{ x?: number; y?: number; s?: number; cab?: object; oro?: boolean; tiembla?: number; cel?: boolean; bI?: object; bD?: object; dx?: number; encima?: React.ReactNode }> = ({ x = 540, y = 1330, s = 1, cab, oro, tiembla = 0, cel = true, bI, bD, dx = 0, encima }) => <SentadoTaza x={x} y={y} s={s} oro={oro} tiembla={tiembla}>
  <Barbudo x={x + dx} y={y - 330 * s} s={0.86 * s} cabeza={{ boca: 'sonrisa', mira: [0, 0.9], ...cab }} brazoI={(bI ?? conCel.brazoI) as never} brazoD={(bD ?? conCel.brazoD) as never} />{encima}{cel && <CelMano x={x + dx} y={y - 180 * s} s={0.86 * s} />}</SentadoTaza>;

const P1: React.FC = () => { // ¿Por qué el celular en el baño
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam {...camViaje(f, [[0, 540, 860, 1.5], [8, 540, 900, 1.42], [46, 540, 1080, 1.05]])}><Bano lavaboY={2300}><rect x={-400} y={1560} width={1880} height={900} fill="#2a5a6a" {...P} strokeWidth={10} /><BarbaTaza cab={{ cejas: 'arriba', boca: f > 18 ? 'grande' : 'sonrisa' }} /></Bano></Cam></Stage>;
};
const P2: React.FC = () => { // podría darte hemorroides?
  const f = useCurrentFrame(), k = ip(f, [10, 26], [0, 1]), [dx, dy] = shake(f, f > 12 && f < 32 ? 9 : 0);
  return <LaminaDoc tono="vino"><DefsT /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 10, 53], [1.6, 0.98, 1.1])}><Cojincito x={290} y={1000} s={0.72} hincha={k} ojos={k > 0.4 ? 'susto' : 'normal'} boca={k > 0.4 ? 'o' : 'sonrisa'} /><Cojincito x={780} y={1230} s={0.72} hincha={k} seed={2} ojos={k > 0.4 ? 'enojo' : 'normal'} boca={k > 0.4 ? 'triste' : 'sonrisa'} /></Cam><Impacto x={540} y={1080} t={f - 12} r={300} /></LaminaDoc>;
};
const P3: React.FC = () => { // La culpa no es de la pantalla:
  const f = useCurrentFrame();
  return <Stage colores={['#3a7ac8', '#081a3a']} bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.02, 1.14])}>{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M-30,-420 L0,-1300 L30,-420 Z" fill="#fff" opacity={0.12} transform={`translate(540,1080) rotate(${i * 25.7 + f * 0.5})`} />)}<ellipse cx={540} cy={640 + Math.sin(f / 6) * 10} rx={170} ry={42} fill="none" stroke={INK} strokeWidth={46} /><ellipse cx={540} cy={640 + Math.sin(f / 6) * 10} rx={170} ry={42} fill="none" stroke="#ffe27a" strokeWidth={26} />{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 170},1080) scale(${g},1) rotate(${Math.sin(f / 5) * 10})`}><path d="M0,0 Q90,-200 280,-210 Q290,-130 230,-90 Q270,-60 220,0 Q240,40 160,60 Q90,90 0,60 Z" fill="#fff" {...P} strokeWidth={11} /></g>)}<Celular x={540} y={1060} s={1.15} texto="¿Yo?" ojos="feliz" /></Cam></Stage>;
};
const P4: React.FC = () => { // es del trono.
  const f = useCurrentFrame(), [dx] = shake(f, f < 14 ? 14 : 0);
  return <Stage bokeh={false} colores={['#8a2a6a', '#1c0418']}><DefsT /><DefsF /><Azulejo c1="#7a2a5a" c2="#8a3468" /><Cam cx={540 + dx} cy={1080} s={ip(f, [0, 8, 39], [1.6, 1.05, 1.15])}><ellipse cx={540} cy={1050} rx={480} ry={560} fill="#ffc83a" opacity={0.35} filter="url(#tr-bl)" />
    <g transform="translate(540,1230) scale(1.15)"><ellipse cy={400} rx={330} ry={40} fill="#000" opacity={0.35} /><rect x={-230} y={-400} width={460} height={420} rx={50} fill="url(#tr-or)" {...P} strokeWidth={12} /><path d="M-280,40 Q-260,260 -140,300 L-170,400 L170,400 L140,300 Q260,260 280,40 Z" fill="url(#tr-or)" {...P} strokeWidth={12} /><ellipse cy={30} rx={300} ry={92} fill="#ffe88a" {...P} strokeWidth={12} /><ellipse cy={36} rx={228} ry={60} fill="#5a2a14" {...P} strokeWidth={9} /><Ojitos y={-210} sep={84} r={58} tipo="enojo" piel="#ffc83a" /><Boquita y={-110} tipo="plana" w={50} /></g><CoronaR x={540} y={740} s={1.1} r={Math.sin(f / 5) * 5} /></Cam></Stage>;
};
const P5: React.FC = () => { // Todos tenemos
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1060} s={1.04}><Parque camino={1480}>{([[REPARTO.abuela, 200, '#5a3a6a'], [REPARTO.kevin, 540, '#3a3a5a'], [REPARTO.ximena, 880, '#3a5a8a']] as [Rasgos, number, string][]).map(([r, x, c], i) => <Pers key={i} r={r} pantalon={c} x={x} y={1130} s={0.62} mov={rebote(f + i * 5, 1.4, 0.8)} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose(i === 1 ? 'saluda' : 'pulgar', f)} />)}</Parque></Cam></Stage>;
};
const P6: React.FC = () => { // cojincitos con venas ahí abajo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam {...camViaje(f, [[0, 540, 1080, 0.8], [12, 540, 1080, 0.95], [40, 540, 1110, 1.12], [62, 540, 1110, 1.16]])}><CanalCorte /></Cam><Callout x={790} y={1060} tx={690} ty={640} t="Venas" s={1.7} o={lin(f, [20, 26], [0, 1])} /><Callout x={985} y={1330} tx={760} ty={1600} t="Músculo que cierra" s={1.5} o={lin(f, [32, 38], [0, 1])} /></Stage>;
};
const P7: React.FC = () => { // Ayudan a cerrar la puerta.
  const f = useCurrentFrame(), k = ip(f, [4, 26], [1, 0]);
  return <Stage bokeh={false} colores={['#e88ab0', '#5a1a40']}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 51], [1, 1.1])}><rect x={-400} y={1560} width={1880} height={900} fill="#7a2a54" {...P} strokeWidth={12} /><PuertaB x={720} y={1010} abre={k} c="#ff9a5a"><g transform="translate(40,60)"><circle r={150} fill="#c8d84a" {...P} strokeWidth={10} /><Ojitos y={-20} sep={50} r={36} tipo="susto" piel="#c8d84a" /><Boquita y={54} tipo="triste" w={34} /></g></PuertaB>
    <Cojincito x={240 - k * 20} y={900} s={0.78} r={8} brazos="empuja" ojos="enojo" boca="plana" /><Cojincito x={240 - k * 20 + Math.sin(f / 2) * 5} y={1310} s={0.82} r={8} brazos="empuja" ojos="enojo" boca="grande" seed={3} /></Cam>{f > 26 && <Palomita x={880} y={640} s={2 * pop(f, 26)} />}</Stage>;
};
const P8: React.FC = () => { // Pero la taza tiene un hoyo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><DefsF /><Azulejo c1="#4a9a8a" c2="#5aaa9a" /><Cam {...camViaje(f, [[0, 540, 1080, 0.95], [22, 540, 1100, 1], [60, 540, 1130, 1.35]])}><Asiento x={540} y={1130} s={1.02}><g transform={`translate(0,60) scale(${pop(f, 18)})`}><Ojitos y={-60} sep={80} r={58} tipo="feliz" piel="#1e5a8a" /><Boquita y={60} tipo="grande" w={66} /></g></Asiento></Cam></Stage>;
};
const P9: React.FC = () => { // Sentado mucho rato,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1070} s={ip(f, [0, 37], [1.02, 1.12])}><Bano lavaboY={2300}><rect x={-400} y={1560} width={1880} height={900} fill="#2a5a6a" {...P} strokeWidth={10} /><BarbaTaza x={490} cab={{ boca: 'plana', cejas: 'cansado', parpado: 0.45 }} tiembla={0.4} /><g transform="translate(870,770)"><circle r={134} fill="#fff" {...P} strokeWidth={13} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0,-112 L0,-92" stroke={INK} strokeWidth={9} transform={`rotate(${i * 30})`} />)}<path d="M0,0 L0,-62" stroke={INK} strokeWidth={17} strokeLinecap="round" transform={`rotate(${f * 6})`} /><path d="M0,0 L0,-92" stroke="#e8303a" strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 40})`} /></g></Bano></Cam></Stage>;
};
const P10: React.FC = () => { // quedan sin apoyo,
  const f = useCurrentFrame(), b = ip(f, [4, 28], [0, 130]) + Math.sin(f / 3) * 8;
  return <LaminaDoc tono="petroleo"><DefsT /><Cam cx={540} cy={1060} s={ip(f, [0, 33], [1, 1.07])}>
    <path d={`M-300,560 L1380,560 L1380,950 L860,950 Q800,${960 + b * 1.7} 540,${970 + b * 1.8} Q280,${960 + b * 1.7} 220,950 L-300,950 Z`} fill="#f09a9a" {...P} strokeWidth={13} /><path d={`M-300,650 L1380,650`} stroke="#c8486a" strokeWidth={40} opacity={0.5} /><path d={`M230,900 Q540,${900 + b * 1.6} 850,900`} fill="none" stroke="#c8304a" strokeWidth={46} strokeLinecap="round" />
    <Cojincito x={400} y={800 + b * 0.9} s={0.62} r={-8} ojos="susto" boca="o" hincha={0.2} mira={[0, 0.8]} /><Cojincito x={690} y={800 + b * 0.9} s={0.62} r={8} ojos="susto" boca="triste" hincha={0.2} seed={2} mira={[0, 0.8]} />
    {[-1, 1].map((g) => <g key={g}><path d={`M${540 + g * 330},980 Q${540 + g * 300},1060 ${540 + g * 380},1080 L${540 + g * 900},1080 L${540 + g * 900},980 Z`} fill="#fff" {...P} strokeWidth={13} /><path d={`M${540 + g * 370},1090 Q${540 + g * 360},1400 ${540 + g * 200},1600 L${540 + g * 900},1700 L${540 + g * 900},1090 Z`} fill="url(#tr-ce)" {...P} strokeWidth={13} /></g>)}
    <path d="M330,1600 L750,1600 L740,1900 L340,1900 Z" fill="#4ab0e0" {...P} strokeWidth={11} /><Flechota x={540} y={1430} s={1} c="#ff5a4a" /></Cam></LaminaDoc>;
};
const P11: React.FC = () => { // la presión sube…
  const f = useCurrentFrame(), v = ip(f, [2, 32], [0.05, 0.97], (t) => t);
  return <Stage colores={['#a83a3a', '#240608']} bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 42], [1, 1.12])}><Tubo d="M-200,1500 L1300,1500" w={150} c="#5a5ae0" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d="M-30,-34 L20,0 L-30,34" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${((i * 220 + f * 12) % 1320) - 100},1500)`} />)}<Manometro x={540} y={1010} s={1.12} v={v} ojos={v > 0.6 ? 'susto' : 'normal'} boca={v > 0.6 ? 'grande' : 'plana'} />{v > 0.75 && [-1, 1].map((g) => [0, 1].map((i) => { const p = ((f * 2 + i * 15) % 30) / 30; return <circle key={g + '' + i} cx={540 + g * (400 + p * 80)} cy={860 - p * 130} r={30 + p * 40} fill="#fff" {...P} opacity={1 - p} />; }))}</Cam></Stage>;
};
const P12: React.FC = () => { // y se inflan.
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 4)), k = ip(f, [2, 26], [0, 1]);
  return <Stage colores={['#e8689a', '#4a0a34']} bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 39], [1, 1.08])}><ellipse cx={540} cy={1590} rx={480} ry={50} fill="#000" opacity={0.25} /><Cojincito x={420} y={1050} s={0.84 + k * 0.28} hincha={k} ojos="susto" boca="o" /><path d="M620,1330 Q760,1560 880,1480" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M620,1330 Q760,1560 880,1480" fill="none" stroke="#ffd23f" strokeWidth={26} strokeLinecap="round" /><path d={`M900,1180 L900,${960 + b * 130}`} stroke={INK} strokeWidth={36} /><path d={`M820,${960 + b * 130} L980,${960 + b * 130}`} stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d={`M820,${960 + b * 130} L980,${960 + b * 130}`} stroke="#ffd23f" strokeWidth={34} strokeLinecap="round" /><rect x={840} y={1150} width={120} height={410} rx={24} fill="#3a8ae0" {...P} strokeWidth={12} /><path d="M866,1190 L866,1510" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} /><rect x={790} y={1550} width={220} height={36} rx={16} fill="#3a3a4a" {...P} strokeWidth={9} /></Cam></Stage>;
};
const P13: React.FC = () => { // Un estudio revisó a ciento veinticinco personas.
  const f = useCurrentFrame(), n = Math.round(ip(f, [8, 66], [0, 125], (t) => t)), cs = ['#f1b38a', '#c8885a', '#8a5030', '#f4d0b0'];
  return <LaminaDoc tono="petroleo"><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 91], [1, 1.05])}><T x={540} y={1620} t={`${n}`} k={200} c="#ffd23f" />{Array.from({ length: 125 }).map((_, i) => i < n && <g key={i} transform={`translate(${132 + (i % 13) * 68},${672 + Math.floor(i / 13) * 80})`}><path d="M-28,44 Q-28,12 0,12 Q28,12 28,44 Z" fill={['#e8453a', '#3fb8a8', '#8a5ae0', '#ffc83a'][(i * 7) % 4]} stroke={INK} strokeWidth={5} /><circle cy={-6} r={23} fill={cs[(i * 5) % 4]} stroke={INK} strokeWidth={5} /><path d="M-23,-8 A23,23 0 0 1 23,-8 Q0,-22 -23,-8 Z" fill={['#2a1a14', '#6a3a1e', '#d8a03a'][(i * 3) % 3]} /><circle cx={-8} cy={-3} r={3.4} fill={INK} /><circle cx={8} cy={-3} r={3.4} fill={INK} /></g>)}</Cam></LaminaDoc>;
};
const P14: React.FC = () => { // Quienes usaban el celular en el baño
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><DefsF /><Azulejo c1="#6a8ad8" c2="#7a9ae6" /><Cam cx={540} cy={1080} s={ip(f, [0, 53], [1, 1.06])}><rect x={-400} y={1500} width={1880} height={900} fill="#3a4a8a" {...P} strokeWidth={11} />{([[REPARTO.ximena, 190, '#d85a8a'], [REPARTO.kevin, 540, '#3a3a5a'], [REPARTO.oficinista, 890, '#5a6a8a']] as [Rasgos, number, string][]).map(([r, x, c], i) => <SentadoTaza key={i} x={x} y={1290} s={0.52} pantalon={c} piel={r.piel}><Persona r={r} x={x} y={1100} s={0.5} cabeza={{ boca: i === 1 ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [0, 0.9] }} {...conCel} /><CelMano x={x} y={1195} s={0.52} c={['#ff8ab0', '#7ed957', '#3f7fe0'][i]} /></SentadoTaza>)}{[365, 715].map((x) => <rect key={x} x={x - 14} y={700} width={28} height={860} rx={10} fill="#e8a04a" {...P} strokeWidth={9} />)}</Cam></Stage>;
};
const P15: React.FC = () => { // tenían cuarenta y seis por ciento más riesgo.
  const f = useCurrentFrame(), k = ip(f, [8, 40], [0, 1]), a = 380, b = a * (1 + 0.46 * k);
  return <LaminaDoc tono="noche"><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 97], [1, 1.07])}><path d="M120,1500 L980,1500" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><rect x={190} y={1500 - a} width={250} height={a} rx={26} fill="#7ed957" {...P} strokeWidth={12} /><rect x={640} y={1500 - b} width={250} height={b} rx={26} fill="#ff5a4a" {...P} strokeWidth={12} /><path d={`M160,${1500 - a} L930,${1500 - a}`} stroke="#fff" strokeWidth={8} strokeDasharray="24 18" /><Ojitos x={315} y={1300} sep={46} r={34} tipo="feliz" piel="#7ed957" /><Boquita x={315} y={1366} tipo="sonrisa" w={34} /><Ojitos x={765} y={1300} sep={46} r={34} tipo="susto" piel="#ff5a4a" /><Boquita x={765} y={1366} tipo="o" w={34} /><T x={430} y={840} t={`+${Math.round(46 * k)} %`} k={210} c="#ffd23f" /><T x={315} y={1590} t="Sin celular" k={56} /><T x={765} y={1590} t="Con celular" k={56} /></Cam></LaminaDoc>;
};
const P16: React.FC = () => { // No prueba que sea la causa,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1060} s={ip(f, [0, 48], [1.03, 1.13])}><Consultorio><Pers pantalon="#4a5a7a" r={RAM} x={540} y={1130} s={0.98} cabeza={{ boca: 'plana', cejas: 'arriba', dx: 0 } as never} brazoI={{ e: [-300, 170], m: [-178, 320], mano: 'puño' }} brazoD={{ e: [280, 80], m: [260 + Math.sin(f / 3) * 40, -120], mano: 'señala', rot: Math.sin(f / 3) * 14 }} /></Consultorio><T x={200} y={860} t="?" k={230} c="#ffd23f" o={lin(f, [6, 12], [0, 1])} /></Cam></Stage>;
};
const P17: React.FC = () => { // pero muchos pasaban más de cinco minutos sentados.
  const f = useCurrentFrame(), k = ip(f, [22, 56], [0, 1]);
  const Fila: React.FC<{ y: number; v: number; c: string; cel?: boolean }> = ({ y, v, c, cel }) => <g transform={`translate(0,${y})`}><rect x={90} y={-86} width={900} height={172} rx={50} fill="#22222c" fillOpacity={0.75} {...P} strokeWidth={11} />{cel ? <CelMano x={190} y={0} s={0.46} /> : <g><CelMano x={190} y={0} s={0.46} c="#8a8a98" /><path d="M130,-60 L250,60" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M130,-60 L250,60" stroke="#ff3a3a" strokeWidth={20} strokeLinecap="round" /></g>}<rect x={290} y={-46} width={Math.max(50, 12 * v * k)} height={92} rx={24} fill={c} {...P} strokeWidth={9} /><T x={860} y={34} t={`${Math.round(v * k)} %`} k={96} /></g>;
  return <LaminaDoc tono="ambar"><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 98], [1, 1.05])}><Crono x={540} y={850} s={1.1} n={5} p={lin(f, [0, 40], [0, 1])} c="#ff5a4a" /><T x={540} y={1160} t="Más de 5 minutos:" k={72} c="#ffe27a" /><Fila y={1290} v={37} c="#ff5a4a" cel /><Fila y={1500} v={7} c="#7ed957" /></Cam></LaminaDoc>;
};
const P18: React.FC = () => { // ¿Qué hacer?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1040} s={ip(f, [0, 26], [1.15, 1.3])}><Sala piso={1600}><Barbudo x={540} y={1200} s={1.12} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [0.5, -0.8] }} brazoI={{ e: [-150, 250], m: [70, 250], mano: 'puño' }} brazoD={{ e: [210, 230], m: [90, 10], mano: 'puño' }} /></Sala></Cam></Stage>;
};
const P19: React.FC = () => { // Celular afuera,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 36], [1.02, 1.1])}><Sala piso={1580}><PuertaB x={330} y={1030} s={0.98} c="#5ac8c0" /><g transform={`translate(800,${1180 - Math.abs(Math.sin(f / 5)) * 14})`}><path d="M-120,240 L-140,420 M120,240 L140,420" stroke={INK} strokeWidth={34} strokeLinecap="round" /><rect x={-150} y={190} width={300} height={60} rx={20} fill="#c8783a" {...P} strokeWidth={11} /></g><Celular x={800} y={1160} s={0.78} r={4} texto="¡Ey!" ojos="enojo" /></Sala></Cam></Stage>;
};
const P20: React.FC = () => { // fibra,
  const f = useCurrentFrame(), b = (i: number) => -Math.abs(Math.sin(f / 4 + i)) * 46;
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1080} s={ip(f, [0, 24], [1.05, 1.14])}><Cocina barraY={1500}><Coliflor x={310} y={1010 + b(0)} s={1.15} /><Frijol x={790} y={900 + b(1)} s={1.35} r={-14} /><PanFibra x={680} y={1310 + b(2)} s={1.3} r={6} /><Frijol x={240} y={1380 + b(3)} s={1.05} r={16} /></Cocina></Cam></Stage>;
};
const P21: React.FC = () => { // agua,
  const f = useCurrentFrame(), k = ip(f, [0, 12], [0.2, 1]);
  return <Stage colores={['#4ac0e8', '#0a3a5a']} bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 14], [1.02, 1.12])}><path d="M260,620 L820,620 L760,1560 L320,1560 Z" fill="#e8faff" fillOpacity={0.6} {...P} strokeWidth={15} /><path d={`M${278 + (1 - k) * 40},${1560 - k * 800} Q400,${1530 - k * 800} 540,${1560 - k * 800} T${802 - (1 - k) * 40},${1560 - k * 800} L746,1546 L334,1546 Z`} fill="#3aa8f0" /><path d="M320,690 L358,1480" stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={0.8} /><Ojitos x={540} y={1100} sep={90} r={66} tipo="feliz" piel="#3aa8f0" /><Boquita x={540} y={1230} tipo="grande" w={66} /></Cam></Stage>;
};
const P22: React.FC = () => { // y sin pujar de más.
  const f = useCurrentFrame(), [dx] = shake(f, 7), k = pop(f, 20);
  return <Stage bokeh={false}><DefsT /><DefsF /><Azulejo c1="#c85a4a" c2="#d86a5a" /><Cam cx={540} cy={1080} s={1.02}><rect x={-400} y={1560} width={1880} height={900} fill="#7a2a2a" {...P} strokeWidth={10} /><BarbaTaza dx={dx} cel={false} tiembla={1} cab={{ boca: 'dientes', cejas: 'enojo', sudor: 1, rubor: 1, parpado: 0.7 }} bI={{ e: [-250, 200], m: [-150, 330], mano: 'puño' }} bD={{ e: [250, 200], m: [150, 330], mano: 'puño' }} />{[-1, 1].map((g) => [0, 1].map((i) => { const p = ((f * 2 + i * 16) % 32) / 32; return <circle key={g + '' + i} cx={540 + g * (190 + p * 110)} cy={760 - p * 130} r={26 + p * 40} fill="#fff" {...P} opacity={1 - p} />; }))}</Cam><Prohibido x={540} y={1060} r={350} s={k * 0.95} /></Stage>;
};
const P23: React.FC = () => { // Y si ves sangre,
  const f = useCurrentFrame();
  return <Stage colores={['#8a2a3a', '#1a0408']} bokeh={false}><DefsC /><DefsF /><Azulejo c1="#5a7a9a" c2="#6a8aaa" /><Cam cx={540} cy={1080} s={ip(f, [0, 29], [1.05, 1.25])}><Rollo x={440} y={1010} s={1.4} ojos="susto" boca="o" tira={0.9} /><Gotita x={810} y={1330 + Math.sin(f / 4) * 14} s={1.35 * pop(f, 6)} c="#e8202e" ojos="susto" boca="triste" />{[-50, 0, 50].map((a) => <path key={a} d="M0,-190 L0,-260" stroke="#ffd23f" strokeWidth={26} strokeLinecap="round" transform={`translate(810,1330) rotate(${a})`} opacity={f % 12 < 7 ? 1 : 0.3} />)}</Cam></Stage>;
};
const P24: React.FC = () => { // o sigue la molestia después de una semana,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1070} s={ip(f, [0, 69], [1.02, 1.1])}><Sala piso={1600}>{Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`translate(${i < 3 ? 175 : i === 3 ? 540 : 905},${i < 3 ? 1180 - i * 250 : i === 3 ? 640 : 680 + (i - 4) * 250}) scale(${0.68 * pop(f, 4 + i * 6)})`}><HojaCal x={0} y={0}><T x={0} y={46} t={`${i + 1}`} k={120} c="#ffd23f" /></HojaCal></g>)}<ellipse cx={540} cy={1600} rx={330} ry={90} fill="#ff8ab0" {...P} strokeWidth={13} /><ellipse cx={540} cy={1570} rx={120} ry={30} fill="#a83a6a" {...P} strokeWidth={9} /><Barbudo x={540} y={1230} s={0.86} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1 }} brazoI={{ e: [-250, 200], m: [-150, 330], mano: 'puño' }} brazoD={{ e: [250, 200], m: [150, 330], mano: 'puño' }} /><path d="M210,1600 A330,90 0 0 0 870,1600 Q880,1690 760,1720 L320,1720 Q200,1690 210,1600 Z" fill="#ff8ab0" {...P} strokeWidth={13} /><path d="M270,1660 Q420,1700 560,1698" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} /></Sala></Cam></Stage>;
};
const P25: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1060} s={ip(f, [0, 34], [1.02, 1.1])}><Consultorio><Persona r={LUP} x={280} y={1180} s={0.96} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0] }} {...pose('pulgar', f)} /><Barbudo x={810} y={1210} s={0.9} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [-0.9, 0], rubor: 1 } as never} brazoI={{ e: [-200, 210], m: [-70, 250], mano: 'puño' }} brazoD={{ e: [200, 210], m: [70, 260], mano: 'puño' }} /><rect x={-400} y={1530} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={11} /><rect x={400} y={1490} width={280} height={42} rx={10} fill="#fff" {...P} strokeWidth={8} /></Consultorio></Cam></Stage>;
};
const P26: React.FC = () => { // El trono es para reinar cinco minutos…
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#a82a4a', '#2a0618']}><DefsT /><Cam {...camViaje(f, [[0, 540, 820, 1.55], [14, 540, 1060, 1.02], [77, 540, 1060, 1.1]])}>{[-1, 1].map((g) => <g key={g}><path d={`M${540 + g * 640},300 L${540 + g * 330},300 Q${540 + g * 420},900 ${540 + g * 480},1600 L${540 + g * 640},1600 Z`} fill="#d83a5a" {...P} strokeWidth={13} /><path d={`M${540 + g * 440},320 Q${540 + g * 480},900 ${540 + g * 530},1560`} stroke="#8a1a34" strokeWidth={18} fill="none" /></g>)}<rect x={-400} y={1560} width={1880} height={900} fill="#5a1a3a" {...P} strokeWidth={12} /><path d="M300,1600 L780,1600 L980,2300 L100,2300 Z" fill="#e8303a" {...P} strokeWidth={11} />
    <BarbaTaza oro cel={false} cab={{ boca: 'grande', cejas: 'picaro', mira: [0, 0] }} bI={{ e: [-300, 170], m: [-190, 300], mano: 'puño' }} bD={{ e: [290, 130], m: [330, -30], mano: 'puño' }} encima={<CoronaR x={540} y={712 + Math.sin(f / 6) * 4} s={0.78} />} /><Crono x={870} y={870} s={0.6} n={5} p={lin(f, [16, 76], [0, 1])} /></Cam></Stage>;
};
const P27: React.FC = () => { // no para ver la temporada completa.
  const f = useCurrentFrame(), toc = f > 40, n = Math.min(12, 1 + Math.floor(f / 5));
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1070} s={ip(f, [0, 10, 111], [1.3, 1.02, 1.12])}><Bano lavaboY={2300}><rect x={-400} y={-400} width={1880} height={2900} fill="#0a1a3a" opacity={0.45} /><rect x={-400} y={1560} width={1880} height={900} fill="#1c3a4a" {...P} strokeWidth={10} /><Telarana x={0} y={440} s={0.95} arana /><Telarana x={1080} y={440} s={0.95} g={-1} />
    <BarbaTaza x={430} y={1350} s={0.94} cab={{ boca: toc ? 'culpable' : 'plana', cejas: toc ? 'arriba' : 'cansado', parpado: toc ? 0 : 0.5, mira: toc ? [0.9, 0] : [0, 0.9] }} />
    <g transform="translate(150,1590)"><path d="M-80,-120 L80,-120 L62,60 L-62,60 Z" fill="#fff" {...P} strokeWidth={9} /><path d="M-48,-120 L-38,60 M0,-120 L0,60 M48,-120 L38,60" stroke="#e8303a" strokeWidth={20} />{[-56, -20, 20, 56].map((a, i) => <circle key={a} cx={a} cy={-130 - (i % 2) * 22} r={30} fill="#fff6d0" {...P} />)}</g>
    <g transform={`translate(${ip(f, [36, 50], [1500, 880])},0)`}><Pers r={SOF} pantalon="#4a4a8a" x={0} y={1170} s={0.8} mov={rebote(f, 0.8, 0.4)} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-0.9, 0] }} {...pose('jarras', f)} /></g>
    <g transform="translate(830,640) scale(.9)"><rect x={-190} y={-66} width={380} height={132} rx={34} fill="#e8303a" {...P} strokeWidth={11} /><T x={0} y={32} t={`Cap. ${n}`} k={88} /></g></Bano></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [46, P2, 'zoom'], [99, P3, 'barrido'], [161, P4, 'destello'], [200, P5, 'barrido'], [219, P6, 'zoom'], [281, P7, 'fundido'], [332, P8, 'iris'], [392, P9, 'barrido'], [429, P10, 'zoom'], [462, P11, 'empuje'],
  [504, P12, 'fundido'], [543, P13, 'barrido'], [634, P14, 'empuje'], [687, P15, 'zoom'], [785, P16, 'barrido'], [834, P17, 'fundido'], [934, P18, 'iris'], [960, P19, 'barrido'], [996, P20, 'empuje'], [1020, P21, 'fundido'],
  [1034, P22, 'destello'], [1085, P23, 'zoom'], [1114, P24, 'barrido'], [1183, P25, 'iris'], [1217, P26, 'destello'], [1294, P27, 'barrido'],
];
const CLAVES = ['celular', 'hemorroides?', 'pantalla:', 'trono.', 'cojincitos', 'puerta.', 'hoyo.', 'rato,', 'apoyo,', 'presión', 'inflan.', 'veinticinco', 'riesgo.', 'causa,', 'cinco', 'hacer?', 'afuera,', 'fibra,', 'agua,', 'pujar', 'sangre,', 'semana,', 'médico.', 'reinar', 'temporada'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
