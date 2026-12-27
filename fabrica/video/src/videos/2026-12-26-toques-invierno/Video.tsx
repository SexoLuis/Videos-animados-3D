/**
 * ¿Por qué das toques al saludar en invierno? (2026-12-26, tercera tanda; rutina lanzada a mano). Protagonista: Sofi. Con Memo, la Dra. Lupe y los electrones.
 * Ciencia: electricidad estática: roce → carga; la humedad la descarga, el aire seco no; miles de voltios (Univ. de Kentucky, McGill). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Sala, Sillon, CalleNavidad, NocheNevada, Posada, Playa } from '../../lib/Invierno';
import { Laboratorio } from '../../lib/Lugares';
import { Bano, Aula } from '../../lib/Escenas2';
import { Corazones, Cifra } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers } from '../../lib/Piezas';
import { DefsCh, Elec, RayoZ, Chispota, Silueta, AlfombraC, ZapatillaC, TejidoS, Agua, Voltimetro, ManoL, ManijaP, DedoNervio, LlaveP, CremaT, BombaG, Puertota } from '../../lib/Chispa';
import tiempos from './tiempos.json';

export const TOTAL = 1446;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SO: Rasgos = { ...REPARTO.pareja, ropa: 'navideno', color: '#8a5ad0', colorS: '#6a3aa8', color2: '#ffd23f', manga: 'larga', extras: ['aros'] };
const SOC: Rasgos = { ...REPARTO.pareja, ropa: 'chamarra', color: '#e85a8a', colorS: '#b83a68', color2: '#fff4e0', manga: 'larga', extras: ['aros'] };
const ME: Rasgos = { ...REPARTO.memo, ropa: 'saco', color: '#2f8a7a', colorS: '#1f6a5c', color2: '#ffd23f', accesorio: '#e8303a', manga: 'larga', extras: [] };
const LUP = REPARTO.doctora;
const PI = SO.piel, PM = ME.piel;
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
/** Pelos parados por la carga alrededor de la cabeza de una Persona */
const Pelos: React.FC<{ x: number; y: number; s: number; c: string; k?: number }> = ({ x, y, s, c, k = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}>{Array.from({ length: 17 }).map((_, i) => { const a = -168 + i * 9.75 * 1, w = Math.sin(f / 2 + i) * 5; return <path key={i} d={`M150,0 Q${190 + k * 40},${w * 2} ${170 + k * 110 + (i % 3) * 22},${w}`} stroke={c} strokeWidth={15} fill="none" strokeLinecap="round" transform={`rotate(${a})`} />; })}</g>; };

const P1: React.FC = () => { // ¿Por qué das toques cuando saludas a alguien en invierno?
  const f = useCurrentFrame(), h = f > 24, k = ip(f, [10, 24], [0, 1]), [dx, dy] = shake(f, h && f < 60 ? 13 : 0);
  return <Stage bokeh={false}><DefsCh /><Cam {...camViaje(f, [[0, 540, 900, 1.25], [14, 540, 1000, 1.12], [26, 540, 1120, 2], [50, 540, 1110, 2.05], [64, 540, 980, 1.08], [92, 540, 980, 1.14]])}><g transform={`translate(${dx},${dy})`}><CalleNavidad suelo={1500}>{h && <Pelos x={250} y={1010} s={0.95} c={SOC.pelo} />}{h && <Pelos x={830} y={1010} s={0.95} c={ME.pelo} />}
    <Pers pantalon="#3a4a8a" r={SOC} x={250} y={1010} s={0.95} mov={susto(f, 25)} cabeza={{ boca: h ? 'grande' : 'sonrisa', cejas: h ? 'arriba' : 'normal', mira: [0.8, h ? 0.4 : 0], parpadea: false }} brazoD={{ e: [200, 190], m: [130 + k * 130, 130], mano: 'puño' }} /><Pers pantalon="#4a3a2a" r={ME} x={830} y={1010} s={0.95} mov={susto(f, 26)} cabeza={{ boca: h ? 'o' : 'sonrisa', cejas: h ? 'arriba' : 'normal', mira: [-0.8, 0], parpadea: false }} brazoI={{ e: [-200, 190], m: [-130 - k * 130, 130], mano: 'puño' }} />
    {h && <Chispota x={540} y={1134} s={f < 56 ? 0.62 : 0.4} />}{h && [[380, 1010], [700, 1010], [420, 1270], [660, 1270]].map(([a, b], i) => <RayoZ key={i} a={[540, 1134]} b={[a, b]} w={11} amp={20} n={5} seed={i} />)}</CalleNavidad></g></Cam>{h && <Impacto x={540} y={980} t={(f - 24) / 14} r={420} c="#fff27a" />}</Stage>;
};
const P2: React.FC = () => { // Porque vas por la vida robando electrones.
  const f = useCurrentFrame(), d = (f * 5) % 300;
  return <Stage bokeh={false}><DefsCh /><Cam cx={540} cy={1070} s={ip(f, [0, 76], [1, 1.09])}><g transform={`translate(${-d * 0.25},0)`}><NocheNevada suelo={1450} muneco={false} /></g>
    <g transform="translate(300,1010)"><path d="M130,20 Q40,-120 -90,-60 Q-250,40 -190,280 Q-120,380 40,340 Q190,300 170,130 Z" fill="#c8a070" {...P} strokeWidth={14} /><path d="M110,-10 L190,60" stroke="#6a4a2a" strokeWidth={26} strokeLinecap="round" /><path d="M-140,40 Q-170,140 -130,250" stroke="#fff" strokeOpacity={0.4} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-60,160 L60,160" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M-60,160 L60,160" stroke="#4ac8ff" strokeWidth={34} strokeLinecap="round" />{[[-90, -80], [10, -110], [90, -60]].map(([a, b], i) => <Elec key={i} x={a} y={b} s={0.58} seed={i} ojos={i === 1 ? 'susto' : 'feliz'} boca={i === 1 ? 'o' : 'grande'} brazos="arriba" />)}</g>
    <Pers pantalon="#2a2a3a" r={{ ...SO, ropa: 'sueter', color: '#f4f1ea', colorS: '#c8c4bc', color2: '#2a2a3a', extras: [] }} x={600} y={1030} s={1.02} mov={rebote(f, 1.7, 0.9)} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [Math.sin(f / 8), 0] }} brazoI={{ e: [-240, 150], m: [-190, 0], mano: 'puño' }} brazoD={{ e: [250, 180], m: [330, 90], mano: 'abierta', rot: 60 }} />
    <g transform={`translate(600,${1030 - 204 + rebote(f, 1.7, 0.9).dy})`}><path d="M-124,-66 Q-60,-92 0,-60 Q60,-92 124,-66 Q132,12 62,20 Q22,20 0,-10 Q-22,20 -62,20 Q-132,12 -124,-66 Z" fill={INK} />{[-54, 54].map((a) => <g key={a}><ellipse cx={a} cy={-28} rx={36} ry={34} fill="#fff" /><circle cx={a + Math.sin(f / 8) * 13} cy={-28} r={17} fill={INK} /></g>)}</g>
    <Elec x={960 - Math.min(1, f / 60) * 40} y={1010} s={0.62} ojos="susto" boca="o" /></Cam></Stage>;
};
const P3: React.FC = () => { // Tus zapatos rozan la alfombra,
  const f = useCurrentFrame(), x = 460 + Math.sin(f / 5) * 130;
  return <Stage colores={['#5a4a8a', '#1a1238']} bokeh={false}><DefsCh /><Cam {...camViaje(f, [[0, 540, 1000, 1], [58, 560, 1200, 1.25]])}>{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-380 + i * 160} y={-200} width={80} height={1600} fill="#fff" opacity={0.05} />)}<ZapatillaC x={x} y={1330} s={1} /><AlfombraC y={1330} px={x + 80} />{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 0.032 + i / 6) % 1); return <Elec key={i} x={x - 160 + i * 90} y={1390 - p * 480} s={0.32 + p * 0.22} seed={i} brazos="arriba" halo />; })}</Cam></Stage>;
};
const P4: React.FC = () => { // el suéter roza tu ropa…
  const f = useCurrentFrame(), dx = Math.sin(f / 4) * 46;
  return <Stage bokeh={false}><DefsCh /><Cam cx={540} cy={1040} s={ip(f, [0, 10, 58], [1.6, 1, 1.08])}><TejidoS c="#8a5ad0" x1={500 + dx} dx={dx} /><rect x={560 + dx * -0.6} y={-400} width={1100} height={2900} fill="#fff4e0" {...P} strokeWidth={14} />{Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${576 - dx * 0.6},${-340 + i * 80} L1500,${-340 + i * 80}`} stroke="#e8d0b0" strokeWidth={13} strokeDasharray="42 18" />)}{[0, 1, 2, 3, 4].map((i) => <RayoZ key={i} a={[500 + dx, 520 + i * 240]} b={[566 - dx * 0.6, 580 + i * 240]} w={11} amp={24} n={4} seed={i} />)}{[0, 1, 2, 3].map((i) => { const p = ((f * 0.03 + i / 4) % 1); return <Elec key={i} x={500 + p * 340} y={680 + i * 250 - Math.sin(p * 3.1) * 90} s={0.72} seed={i} ojos={i % 2 ? 'susto' : 'feliz'} halo />; })}</Cam></Stage>;
};
const P5: React.FC = () => { // y la carga se queda en tu cuerpo.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><Cam cx={540} cy={1090} s={ip(f, [0, 65], [1, 1.04])}><Silueta n={ip(f, [2, 56], [2, 24], (t) => t)} /></Cam><Callout x={626} y={1010} tx={770} ty={620} t="Carga −" s={1.7} o={lin(f, [26, 31], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // Cuando hay humedad,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsCh /><Cam cx={540} cy={1060} s={ip(f, [0, 29], [1, 1.08])}><Playa horizonte={1180}><Pers pantalon="#ffd23f" r={{ ...REPARTO.pareja, ropa: 'tirantes', manga: 'ninguna', color: '#2fb5a6', colorS: '#21948a' }} x={540} y={1080} s={0.98} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'normal', sudor: 1 }} {...pose('paz', f)} />{[[170, 760], [900, 720], [160, 1240], [920, 1210]].map(([a, b], i) => <Agua key={i} x={a} y={b} s={0.8 * pop(f, i * 3)} seed={i} r={i * 14 - 20} />)}</Playa></Cam></Stage>;
};
const P7: React.FC = () => { // se escapa sin que lo notes.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsCh /><Cam cx={540} cy={1080} s={ip(f, [0, 55], [1.08, 1])}><path d="M-300,1330 Q300,1270 540,1300 T1400,1290 L1400,2400 L-300,2400 Z" fill={PI} {...P} strokeWidth={15} /><path d="M-300,1370 Q300,1310 540,1340 T1400,1330" stroke="#fff" strokeOpacity={0.55} strokeWidth={18} fill="none" /><path d={`M-300,1310 Q0,${1230 + Math.sin(f / 5) * 14} 300,1262 T900,1262 T1500,1250 L1500,1300 Q800,1290 540,1296 T-300,1330 Z`} fill="#8ae0ff" opacity={0.85} stroke="#fff" strokeWidth={7} />{[180, 420, 660, 900].map((a, i) => <Elec key={a} x={a} y={1490 + (i % 2) * 70} s={0.62} seed={i} acc="maleta" ojos="normal" mira={[0, -0.9]} />)}{[0, 1, 2, 3].map((i) => { const p = ((f * 0.015 + i / 4) % 1), a = 150 + i * 260 + p * 120, b = 1170 - p * 640; return <g key={i}><Agua x={a} y={b} s={0.86} taxi seed={i} /><Elec x={a} y={b - 190 * 0.86 - 40} s={0.46} seed={i} ojos="feliz" brazos="arriba" /></g>; })}</Cam><Callout x={330} y={1192} tx={420} ty={1640} t="Película de agua" s={1.4} o={lin(f, [14, 19], [0, 1])} /></LaminaDoc>;
};
const P8: React.FC = () => { // Pero el aire de invierno es seco:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsCh /><Cam cx={540} cy={1060} s={ip(f, [0, 58], [1, 1.1])}><Sala piso={1560}><g transform="translate(850,1330)"><rect x={-170} y={-170} width={340} height={330} rx={36} fill="#e8703a" {...P} strokeWidth={13} />{[-110, -55, 0, 55, 110].map((a) => <rect key={a} x={a - 14} y={-130} width={28} height={220} rx={13} fill={f % 8 < 4 ? '#ffe04a' : '#ffb03a'} {...P} />)}{[-90, 0, 90].map((a, i) => <path key={a} d={`M${a},-200 q${24 * Math.sin(f / 6 + i)},-50 0,-90 q-24,-40 0,-90`} stroke="#ffb07a" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.7} />)}</g><Persona r={SO} x={420} y={1130} s={1.25} cabeza={{ boca: 'ondulada', cejas: 'cansado', mira: [0.5, 0.2] }} brazoI={{ e: [-250, 200], m: [-200, 340], mano: 'puño' }} brazoD={{ e: [230, 170], m: [90, 40], mano: 'abierta' }} /></Sala></Cam><g transform={`translate(850,720) scale(${pop(f, 14)})`}><circle r={170} fill="#fff" {...P} strokeWidth={14} /><path d="M0,-108 C44,-44 74,-10 74,32 A74,74 0 0 1 -74,32 C-74,-10 -44,-44 0,-108 Z" fill="none" stroke="#4ab0ff" strokeWidth={15} strokeDasharray="26 16" /><path d="M-112,112 L112,-112" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M-112,112 L112,-112" stroke="#e8303a" strokeWidth={28} strokeLinecap="round" /></g></Stage>;
};
const P9: React.FC = () => { // no hay salida,
  const f = useCurrentFrame();
  return <Stage colores={['#4a5a8a', '#0e1430']} bokeh={false}><DefsCh /><Cam cx={540} cy={1060} s={ip(f, [0, 9, 27], [1.25, 1, 1.05])}><rect x={-400} y={1500} width={1880} height={900} fill="#dce8f8" {...P} strokeWidth={13} /><Puertota x={540} y={980} s={1} />{[150, 360, 720, 930].map((a, i) => <Elec key={a} x={a} y={1530 + (i % 2) * 60} s={0.95} seed={i} acc={i % 2 ? 'bufanda' : 'maleta'} ojos="susto" boca="triste" mira={[0, -0.8]} />)}</Cam></Stage>;
};
const P10: React.FC = () => { // y se amontona.
  const f = useCurrentFrame(), n = Math.floor(ip(f, [0, 34], [4, 34], (t) => t));
  return <Stage colores={['#6a3ab0', '#12082c']} bokeh={false}><DefsCh /><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1, 1.07])}><Rayos c="#8ae8ff" o={0.16} /><path d="M120,640 L120,1660 Q120,1720 180,1720 L900,1720 Q960,1720 960,1660 L960,640" fill="#bfe8ff" fillOpacity={0.2} stroke={INK} strokeWidth={30} strokeLinejoin="round" /><path d="M120,640 L120,1660 Q120,1720 180,1720 L900,1720 Q960,1720 960,1660 L960,640" fill="none" stroke="#dff4ff" strokeWidth={14} />{Array.from({ length: n }).map((_, i) => { const r = Math.floor(i / 6), c = i % 6; return <Elec key={i} x={208 + c * 132 + (r % 2) * 16} y={1630 - r * 138} s={0.8} seed={i} ojos={i % 4 === 1 ? 'susto' : i % 4 === 2 ? 'enojo' : 'feliz'} boca={i % 3 ? 'grande' : 'o'} />; })}<path d="M170,760 L170,1580" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.7} /></Cam></Stage>;
};
const P11: React.FC = () => { // Miles de voltios…
  const f = useCurrentFrame(), v = ip(f, [2, 34], [0, 0.72]), [dx] = shake(f, v * 9);
  return <LaminaDoc tono="ambar"><DefsCh /><Cam cx={540 + dx} cy={1040} s={ip(f, [0, 48], [1, 1.1])}><Rayos o={0.2} /><Voltimetro x={540} y={1060} s={1.25} v={v} texto={`${(Math.round(v * 100) * 100).toLocaleString('en-US').replace(',', ' ')} V`} />{f > 14 && <><RayoZ a={[60, 640]} b={[180, 1000]} w={18} amp={40} /><RayoZ a={[1020, 640]} b={[900, 1000]} w={18} amp={40} seed={3} /></>}</Cam></LaminaDoc>;
};
const P12: React.FC = () => { // en ti.
  const f = useCurrentFrame();
  return <Stage colores={['#3a5ae0', '#0a0c34']} bokeh={false}><DefsCh /><Cam cx={540} cy={1040} s={ip(f, [0, 9, 29], [1.35, 1, 1.05])}><Rayos c="#8ae8ff" o={0.3} /><Pelos x={540} y={1370} s={1.75} c={SO.pelo} k={0.8} /><Persona r={SO} x={540} y={1370} s={1.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0], parpadea: false }} />{[[150, 800], [930, 800], [120, 1180], [960, 1180]].map(([a, b], i) => <RayoZ key={i} a={[540 + (a - 540) * 0.72, b + 40]} b={[a, b - 60]} w={14} amp={26} n={4} seed={i} />)}</Cam></Stage>;
};
const P13: React.FC = () => { // Entonces estiras la mano,
  const f = useCurrentFrame(), k = ip(f, [0, 40], [0, 1]);
  return <Stage bokeh={false}><DefsCh /><Cam {...camViaje(f, [[0, 540, 1060, 1], [43, 560, 1080, 1.22]])}><rect x={-400} y={-300} width={1880} height={2700} fill="#2f7a6a" /><rect x={420} y={-300} width={1200} height={2700} fill="#a8623a" {...P} strokeWidth={18} />{[[520, 380, 420], [520, 1450, 500]].map(([a, b, h]) => <rect key={b} x={a} y={b} width={800} height={h} rx={24} fill="#8a4a28" {...P} strokeWidth={11} />)}{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${460 + i * 110},-300 Q${490 + i * 110},900 ${460 + i * 110},2300`} stroke="#7a3e20" strokeWidth={7} fill="none" opacity={0.5} />)}<ManijaP x={820} y={1080} s={1.05} ojos={k > 0.6 ? 'susto' : 'normal'} boca={k > 0.6 ? 'o' : 'sonrisa'} mira={[-0.9, 0]} /><ManoL x={330 + k * 190} y={1070} s={1} piel={PI} manga={SO.color} />{[0, 1, 2, 3, 4].map((i) => <Elec key={i} x={-60 + k * 190 + i * 78 - 140} y={1110 + (i % 2) * 34} s={0.42} seed={i} ojos="normal" mira={[0.9, 0]} />)}</Cam></Stage>;
};
const P14: React.FC = () => { // y ¡zas!
  const f = useCurrentFrame(), [dx, dy] = shake(f, 20);
  return <Stage colores={['#ffe87a', '#e8601a']} bokeh={false}><DefsCh /><Cam cx={540 + dx} cy={1060 + dy} s={ip(f, [0, 7, 29], [1.7, 1, 1.1])}><Rayos c="#fff" o={0.6} /><ManijaP x={960} y={1080} s={1.15} ojos="susto" boca="grande" /><ManoL x={350} y={1070} s={1.1} r={-3} piel={PI} manga={SO.color} /><RayoZ a={[370, 1066]} b={[770, 1076]} w={40} amp={90} n={6} /><Chispota x={540} y={1070} s={0.8} cara /></Cam><Impacto x={540} y={1060} t={f / 14} r={520} c="#fff" /></Stage>;
};
const P15: React.FC = () => { // Brincan todos juntos.
  const f = useCurrentFrame();
  return <Stage colores={['#2a4ac0', '#080a2c']} bokeh={false}><DefsCh /><Cam cx={540} cy={1080} s={ip(f, [0, 53], [1.1, 1])}><Rayos c="#8ae8ff" o={0.16} /><path d="M-300,1180 L210,1180 Q330,1190 330,1290 Q330,1400 210,1410 L-300,1410 Z" fill={PI} {...P} strokeWidth={15} /><path d="M236,1200 Q300,1220 304,1280 L250,1270 Z" fill="#ff8ab0" {...P} strokeWidth={8} /><circle cx={1010} cy={1320} r={210} fill="url(#ch-or)" {...P} strokeWidth={15} /><path d="M860,1250 Q890,1170 960,1140" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" /><RayoZ a={[330, 1290]} b={[806, 1310]} w={16} amp={36} />{Array.from({ length: 9 }).map((_, i) => { const p = ((f * 0.026 + i / 9) % 1); return <Elec key={i} x={230 + p * 680} y={1200 - Math.sin(p * Math.PI) * (420 + (i % 3) * 110)} s={0.86} r={p * 60 - 30} seed={i} acc="casco" brazos="arriba" halo ojos={i % 3 ? 'feliz' : 'susto'} />; })}</Cam></Stage>;
};
const P16: React.FC = () => { // Esa chispa despierta los nervios de tu dedo.
  const f = useCurrentFrame(), k = ip(f, [20, 30], [0, 1]), dx = Math.sin(f / 3) * 3 * k * lin(f, [30, 44], [1, 0]);
  return <LaminaDoc tono="noche"><Cam {...camViaje(f, [[0, 540, 880, 0.95], [18, 540, 900, 1.2], [79, 540, 980, 1.06]])}><g transform={`translate(${dx},0)`}><DedoNervio prende={k} piel={PI} />{f < 40 && <Chispota x={540} y={ip(f, [0, 18], [380, 548])} s={0.55} cara ojos="feliz" />}</g></Cam><Callout x={762} y={810} tx={800} ty={650} t="Nervio" s={1.6} o={lin(f, [34, 39], [0, 1])} /><Callout x={220} y={1130} tx={250} ty={1640} t="Epidermis" s={1.4} o={lin(f, [44, 49], [0, 1])} /></LaminaDoc>;
};
const P17: React.FC = () => { // ¿Es peligroso?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1030} s={ip(f, [0, 31], [1, 1.13])}><Bano lavaboY={1560}><Persona r={{ ...SO, ropa: 'albornoz', color: '#ff9ac0', colorS: '#d86a98', color2: '#fff' }} x={540} y={1120} s={1.3} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, 0.6], sudor: 1 }} brazoI={{ e: [-250, 220], m: [-150, 340], mano: 'puño' }} brazoD={{ e: [270, 150], m: [210, -30], mano: 'señala' }} /></Bano></Cam></Stage>;
};
const P18: React.FC = () => { // Casi nunca:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 30], [1.02, 1.12])}><Laboratorio mesa={false}><Pers pantalon="#3a5a6a" r={LUP} x={540} y={1030} s={1.12} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose('ok', f)} /></Laboratorio></Cam></Stage>;
};
const P19: React.FC = () => { // dura menos que un parpadeo.
  const f = useCurrentFrame(), b = f < 14 ? 1 : f < 20 ? 1 - (f - 14) / 6 : f < 26 ? 0.02 : Math.min(1, (f - 26) / 6 + 0.02);
  return <LaminaDoc tono="vino"><DefsCh /><Cam cx={540} cy={1080} s={ip(f, [0, 47], [1, 1.06])}><rect x={-300} y={-300} width={1700} height={2700} fill={PI} /><path d="M130,680 Q540,510 950,690" stroke={INK} strokeWidth={66} fill="none" strokeLinecap="round" /><ellipse cx={540} cy={960} rx={400} ry={Math.max(6, 230 * b)} fill="#fff" {...P} strokeWidth={20} />{b > 0.25 && <g><clipPath id="ti-oj"><ellipse cx={540} cy={960} rx={390} ry={Math.max(1, 220 * b)} /></clipPath><g clipPath="url(#ti-oj)"><circle cx={540} cy={960} r={166} fill="#8a5a34" {...P} strokeWidth={13} />{Array.from({ length: 28 }).map((_, i) => <path key={i} d="M0,-86 L0,-150" stroke={i % 2 ? '#d8a060' : '#5a3418'} strokeWidth={8} transform={`translate(540,960) rotate(${i * 12.86})`} />)}<circle cx={540} cy={960} r={80} fill={INK} /><circle cx={490} cy={900} r={34} fill="#fff" /></g></g>}{[-1, 0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${240 + i * 110 + 0},${960 - Math.max(6, 230 * b) * Math.sin(((i + 1.6) / 8) * Math.PI)} q${(i - 2) * 14},-40 ${(i - 2) * 26},${b > 0.3 ? -84 : 84}`} stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />)}
    <path d="M150,1500 L930,1500" stroke={INK} strokeWidth={64} strokeLinecap="round" /><path d="M150,1500 L930,1500" stroke="#fff" strokeWidth={42} strokeLinecap="round" /><path d={`M150,1500 L${150 + 780 * Math.min(1, f / 32)},1500`} stroke="#ff7aa8" strokeWidth={42} strokeLinecap="round" /><RayoZ a={[165, 1330]} b={[165, 1470]} w={18} amp={24} n={4} o={f < 34 ? 1 : 0.6} /></Cam></LaminaDoc>;
};
const P20: React.FC = () => { // ¿Cómo evitarlo?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsCh /><Cam cx={540} cy={1060} s={ip(f, [0, 35], [1, 1.09])}><Aula pizarron={<g />}><Pers pantalon="#3a4a8a" r={SO} x={330} y={1060} s={0.95} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.9, 0] }} {...pose('piensa', f)} /><Elec x={800} y={1230} s={2} ojos="enojo" boca="sonrisa" brazos="arriba" halo mira={[-0.6, 0]} /></Aula></Cam></Stage>;
};
const P21: React.FC = () => { // Ponte crema en las manos,
  const f = useCurrentFrame(), k = ip(f, [6, 28], [0, 1]);
  return <LaminaDoc tono="petroleo"><DefsCh /><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1, 1.08])}><CremaT x={600} y={830} s={1.0} sale={k} /><g transform="translate(480,1370) rotate(6)"><ManoL x={330} y={-20} s={1.25} piel={PI} manga={SO.color} saluda /><path d={`M${-90 - k * 60},-86 Q${60},${-170 - k * 20} ${150 + k * 60},-90 Q${90 + k * 50},${-20 + k * 14} 0,-40 Q-120,-20 ${-90 - k * 60},-86 Z`} fill="#fff" {...P} strokeWidth={11} opacity={k > 0.1 ? 1 : 0} /></g>{[[190, 900], [900, 1100], [860, 1620]].map(([a, b], i) => <path key={i} transform={`translate(${a},${b}) scale(${1.1 + Math.sin(f / 4 + i) * 0.3})`} d="M0,-50 Q8,-8 50,0 Q8,8 0,50 Q-8,8 -50,0 Q-8,-8 0,-50 Z" fill="#fff" {...P} />)}</Cam></LaminaDoc>;
};
const P22: React.FC = () => { // y toca el metal primero con una llave:
  const f = useCurrentFrame(), k = ip(f, [4, 40], [0, 1]);
  return <Stage bokeh={false}><DefsCh /><Cam {...camViaje(f, [[0, 480, 1060, 1], [64, 540, 1060, 1.14]])}><rect x={-400} y={-300} width={1880} height={2700} fill="#3a5a9a" />{Array.from({ length: 30 }).map((_, i) => <g key={i} transform={`translate(${-320 + (i % 6) * 220},${380 + Math.floor(i / 6) * 300})`}><path d="M0,-34 L10,-10 L34,0 L10,10 L0,34 L-10,10 L-34,0 L-10,-10 Z" fill="#6a8ad0" /></g>)}<rect x={560} y={-300} width={1100} height={2700} fill="#d8485a" {...P} strokeWidth={18} /><rect x={640} y={360} width={760} height={420} rx={24} fill="#b02e44" {...P} strokeWidth={11} /><rect x={640} y={1440} width={760} height={600} rx={24} fill="#b02e44" {...P} strokeWidth={11} /><ManijaP x={900} y={1080} s={1.08} ojos="normal" boca="sonrisa" mira={[-0.9, 0]} /><g transform={`translate(${-170 + k * 170},0)`}><LlaveP x={398} y={1080} s={1.05} ojos="normal" boca="sonrisa" /><ManoL x={222} y={1086} s={1} piel={PI} manga={SO.color} /></g></Cam></Stage>;
};
const P23: React.FC = () => { // que el toque se lo lleve ella.
  const f = useCurrentFrame(), z = f > 6 && f < 34, [dx, dy] = shake(f, z ? 14 : 0);
  return <Stage colores={['#ffb03a', '#8a2a0a']} bokeh={false}><DefsCh /><Cam cx={540} cy={1060} s={ip(f, [0, 9, 48], [1.3, 1, 1.08])}><Rayos c="#fff6b0" o={0.4} />{z && [[200, 760], [560, 700], [900, 860], [260, 1420], [700, 1420]].map(([a, b], i) => <RayoZ key={i} a={[450, 1080]} b={[a, b]} w={18} amp={38} n={5} seed={i} />)}<g transform={`translate(${dx},${dy})`}><LlaveP x={500} y={1080} s={1.5} capa r={-8} ojos={z ? 'susto' : 'feliz'} boca="grande" /></g>{!z && f > 30 && [0, 1, 2].map((i) => <path key={i} d="M0,0 q30,-40 0,-80 q-30,-40 0,-80" transform={`translate(${280 + i * 110},${860 - ((f * 3 + i * 20) % 60)})`} stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.75} />)}</Cam></Stage>;
};
/** Gasolinera de noche */
const Gasolinera: React.FC<{ children?: React.ReactNode; rojo?: number }> = ({ children, rojo = 0 }) => <g><rect x={-400} y={-300} width={1880} height={2700} fill="#1a2458" />{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 211) % 1500 - 200} cy={(i * 137) % 900} r={5} fill="#fff" opacity={0.7} />)}<rect x={-300} y={470} width={1700} height={150} rx={20} fill="#fff" {...P} strokeWidth={14} /><rect x={-300} y={520} width={1700} height={44} fill="#e8303a" />{[60, 980].map((a) => <rect key={a} x={a - 34} y={620} width={68} height={920} fill="#c0cade" {...P} strokeWidth={12} />)}<path d="M100,620 L-100,1540 L1180,1540 L960,620 Z" fill="#fff6c0" opacity={0.14} /><rect x={-400} y={1540} width={1880} height={900} fill="#4a5068" {...P} strokeWidth={13} /><path d="M-300,1740 L1400,1740" stroke="#ffd23f" strokeWidth={22} strokeDasharray="120 70" />{rojo > 0 && <rect x={-400} y={-300} width={1880} height={2700} fill="#ff1a2a" opacity={rojo} />}{children}</g>;
const P24: React.FC = () => { // Eso sí: al cargar gasolina,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsCh /><Cam cx={540} cy={1080} s={ip(f, [0, 64], [1, 1.07])}><Gasolinera><BombaG x={310} y={1150} s={0.92} ojos="normal" /><Pers pantalon="#3a4a8a" r={SOC} x={850} y={1100} s={0.84} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-0.8, 0.2] }} brazoI={{ e: [-190, 190], m: [-90, 110], mano: 'puño' }} /></Gasolinera></Cam></Stage>;
};
const P25: React.FC = () => { // una chispa es cosa seria.
  const f = useCurrentFrame(), a = 0.16 + 0.12 * Math.sin(f / 2.5);
  return <Stage bokeh={false}><DefsCh /><Cam cx={540} cy={1060} s={ip(f, [0, 8, 58], [1.4, 1, 1.09])}><Gasolinera rojo={a}><BombaG x={540} y={1230} s={0.86} ojos="susto" boca="o" /><g transform={`translate(250,880) scale(${pop(f, 3)})`}><Chispota x={0} y={0} s={0.72} cara ojos="normal" boca="o" /><path d="M-130,130 L130,-130" stroke={INK} strokeWidth={56} strokeLinecap="round" /><circle r={186} fill="none" stroke={INK} strokeWidth={56} /><circle r={186} fill="none" stroke="#ff2a3a" strokeWidth={34} /><path d="M-130,130 L130,-130" stroke="#ff2a3a" strokeWidth={34} strokeLinecap="round" /></g></Gasolinera></Cam></Stage>;
};
const P26: React.FC = () => { // Y si alguien te dice que entre ustedes hay química…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsCh /><Cam {...camViaje(f, [[0, 540, 1050, 1], [91, 540, 1010, 1.12]])}><Posada piso={1560}><Pers pantalon="#4a3a2a" r={ME} x={290} y={1090} s={0.98} mov={rebote(f, 0.8, 0.4)} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.8, 0] }} brazoI={{ e: [-240, 190], m: [-170, 320], mano: 'puño' }} brazoD={{ e: [230, 130], m: [250, -60], mano: 'señala', rot: 20 }} /><Pers pantalon="#8a2a5a" r={{ ...SO, ropa: 'vestido', manga: 'ninguna', color: '#e8303a', colorS: '#b01a2a', color2: '#ffd23f' }} x={800} y={1090} s={0.96} cabeza={{ boca: 'sonrisa', cejas: f > 50 ? 'picaro' : 'arriba', mira: [-0.8, 0] }} {...pose('jarras', f)} /><Corazones x={540} y={880} n={5} />{f > 50 && <g transform={`translate(548,1200) scale(${pop(f, 50) * 0.8})`}><path d="M-40,-150 L-40,-40 L-140,120 Q-150,170 -96,170 L96,170 Q150,170 140,120 L40,-40 L40,-150 Z" fill="#e8f8ff" fillOpacity={0.85} {...P} strokeWidth={13} /><path d="M-94,60 L94,60 L130,122 Q136,156 96,158 L-96,158 Q-136,156 -130,122 Z" fill="#ff5a8a" /><rect x={-58} y={-172} width={116} height={34} rx={12} fill="#fff" {...P} strokeWidth={10} /></g>}</Posada></Cam></Stage>;
};
const P27: React.FC = () => { // no. Es física.
  const f = useCurrentFrame(), z = f > 24, [dx, dy] = shake(f, z && f < 50 ? 16 : 0);
  return <Stage colores={z ? ['#ffe04a', '#d8601a'] : ['#7a3a9a', '#160824']} bokeh={false}><DefsCh /><Cam {...camViaje(f, [[0, 720, 960, 1.35], [20, 720, 960, 1.45], [28, 540, 1060, 1], [103, 540, 1040, 1.1]])}><g transform={`translate(${dx},${dy})`}><Rayos c="#fff" o={z ? 0.5 : 0.12} />{z && <><Pelos x={280} y={1160} s={1.02} c={ME.pelo} /><Pelos x={800} y={1160} s={1.02} c={SO.pelo} /></>}<Pers pantalon="#4a3a2a" r={ME} x={280} y={1160} s={1.02} mov={susto(f, 25)} cabeza={{ boca: z ? 'dientes' : 'sonrisa', cejas: z ? 'arriba' : 'picaro', mira: [0.6, 0], parpadea: false }} brazoI={{ e: [-240, 190], m: [-170, 320], mano: 'puño' }} brazoD={{ e: [210, 150], m: [230, 20], mano: 'señala', rot: 80 }} /><Pers pantalon="#8a2a5a" r={{ ...SO, ropa: 'vestido', manga: 'ninguna', color: '#e8303a', colorS: '#b01a2a', color2: '#ffd23f' }} x={800} y={1160} s={1.02} cabeza={{ boca: z ? 'grande' : 'plana', cejas: 'picaro', mira: z ? [0, 0] : [-0.8, 0], parpadea: false }} brazoI={{ e: [-210, 150], m: [-190, 20], mano: 'señala', rot: -80 }} brazoD={{ e: [260, 170], m: [170, 310], mano: 'puño' }} />{z && <Chispota x={560} y={1184} s={0.5 + 0.06 * Math.sin(f / 2)} />}{z && f < 60 && [[500, 900], [600, 900], [470, 1450], [640, 1450]].map(([a, b], i) => <RayoZ key={i} a={[560, 1184]} b={[a, b]} w={14} amp={26} n={5} seed={i} />)}</g></Cam>{z && <Impacto x={556} y={1090} t={(f - 24) / 14} r={460} c="#fff" />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [92, P2, 'barrido'], [168, P3, 'empuje'], [226, P4, 'zoom'], [282, P5, 'iris'], [347, P6, 'destello'], [376, P7, 'zoom'], [431, P8, 'fundido'], [490, P9, 'barrido'], [517, P10, 'empuje'],
  [556, P11, 'barrido'], [604, P12, 'zoom'], [633, P13, 'fundido'], [676, P14, 'destello'], [705, P15, 'zoom'], [758, P16, 'zoom'], [837, P17, 'fundido'], [868, P18, 'barrido'], [898, P19, 'zoom'], [945, P20, 'fundido'],
  [980, P21, 'barrido'], [1018, P22, 'fundido'], [1082, P23, 'destello'], [1130, P24, 'barrido'], [1194, P25, 'zoom'], [1252, P26, 'iris'], [1343, P27, 'zoom'],
];
const CLAVES = ['toques', 'invierno?', 'electrones.', 'alfombra,', 'suéter', 'carga', 'humedad,', 'escapa', 'seco:', 'salida,', 'amontona.', 'voltios…', 'mano,', '¡zas!', 'juntos.', 'nervios', 'peligroso?', 'nunca:', 'parpadeo.', 'evitarlo?', 'crema', 'llave:', 'toque', 'gasolina,', 'seria.', 'química…', 'física.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
