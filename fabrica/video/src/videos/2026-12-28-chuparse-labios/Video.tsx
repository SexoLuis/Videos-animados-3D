/**
 * ¿Por qué chuparte los labios los reseca más? (2026-12-28). Protagonista: Ximena (con los labios, su lengua mayordomo, el aire ladrón, las enzimas y el Dr. Ramiro).
 * Ciencia: la saliva se evapora y arrastra humedad, enzimas digestivas irritan, piel delgada y sin glándulas sebáceas; bálsamo sin sabor/perfume, FPS 30, 2-3 semanas (AAD, Univ. de Utah, Ohio State). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose } from '../../lib/Reparto';
import { Consultorio, Sala, CalleNavidad, NocheNevada, Playa } from '../../lib/Invierno';
import { Cocina, Oficina } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal, Flama } from '../../lib/Piezas';
import { DefsLg, Lagri } from '../../lib/Lagrima';
import { DefsRe, EnzimaT } from '../../lib/Recalentado';
import { DefsLb, LabiosP, CaraLabios, LenguaP, CorteLab, VientoP, BalsamoP, CronoL, FresaL, PerfumeL, ProhibeL, CirculoV, PuertaSalida, PanL } from '../../lib/Labio';
import tiempos from './tiempos.json';

export const TOTAL = 1482;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, RAM = R.ramiro;
const XI: Rasgos = { ...R.ximena, labios: '#d85a6a' };
const XC: Rasgos = { ...XI, ropa: 'chamarra', color: '#e8453a', colorS: '#b8302a', color2: '#f4f1ea', accesorio: '#ffd23f' };
const D: React.FC = () => <><DefsLb /><DefsLg /><DefsRe /></>;
/** Lengüita que asoma en la boca de una Persona (coordenadas de la cabeza en x, y−200s) */
const Lame: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => { const f = useCurrentFrame(), a = Math.sin(f / 4) * 34; return <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}><g transform={`translate(${a * 0.6},86) rotate(${-a * 0.9})`}><path d="M-26,-14 Q-32,44 0,50 Q32,44 26,-14 Z" fill="#f0687e" {...P} strokeWidth={6} /><path d="M0,-4 L0,24" stroke="#b8344e" strokeWidth={5} strokeLinecap="round" /></g></g>; };

const P1: React.FC = () => { // ¿Por qué chuparte los labios los reseca más?
  const f = useCurrentFrame(), z = f > 34, [dx, dy] = shake(f, z && f < 48 ? 12 : 0), sec = lin(f, [56, 72], [0.15, 1]);
  if (!z) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 980, 1.25], [18, 540, 970, 1.35], [34, 540, 975, 5]])}><NocheNevada suelo={1560}><Persona r={XC} x={540} y={1130} s={1.15} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.6] }} {...pose('jarras', f)} /><Lame x={540} y={1130} s={1.15} /></NocheNevada></Cam></Stage>;
  return <Stage bokeh={false}><D /><Cam cx={540 - dx} cy={1070 - dy} s={ip(f, [34, 44, 90], [1.6, 1, 1.12])}><CaraLabios fria={0.4}><LabiosP x={540} y={1160} s={1.05} seco={sec} moja={f < 58 ? 0.8 : 0} ojos={f > 60 ? 'susto' : 'normal'} mira={[0, 0.8]} abre={0.5} lengua={f < 60 ? Math.cos((f - 34) / 5) : undefined} /></CaraLabios></Cam><Impacto x={540} y={1150} t={(f - 34) / 14} r={440} c="#fff27a" />{f > 60 && <Impacto x={540} y={1150} t={(f - 60) / 16} r={440} c="#ffb04a" />}</Stage>;
};
const P2: React.FC = () => { // Porque tu saliva se va…
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 50], [1.02, 1.1])}><LabiosP x={540} y={1430} s={0.95} seco={lin(f, [0, 45], [0.1, 0.6])} ojos="sueño" mira={[0, -1]} />{[0, 1, 2, 3, 4].map((i) => { const t = Math.max(0, f - i * 6) / 40; return <Lagri key={i} x={210 + i * 165 + Math.sin(t * 4 + i) * 26} y={1240 - t * 560 + (i % 2) * 60} s={0.95} ojos="feliz" boca="grande" acc="maleta" r={Math.sin(f / 5 + i) * 10} seed={i} />; })}</Cam></LaminaDoc>;
};
const P3: React.FC = () => { // y se lleva su agua.
  const f = useCurrentFrame(), k = ip(f, [6, 42], [0, 1]);
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 48], [1.12, 1])}><CorteLab S={1150} epi={150} seco={k} cara={k > 0.5 ? 'susto' : 'normal'} />{[0, 1, 2].map((i) => { const y = 1010 - k * 270 - (i % 2) * 70, x = 220 + i * 320, yb = 1230 - k * 270; return <g key={i}><path d={`M${x},${y + 90} L${x + 14},${yb - 60}`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M${x},${y + 90} L${x + 14},${yb - 60}`} stroke="#7ad2ff" strokeWidth={17} strokeLinecap="round" /><Lagri x={x} y={y} s={1.05} ojos="enojo" boca="grande" mira={[0, -1]} seed={i} /><Lagri x={x + 14} y={yb} s={0.66} ojos="susto" boca="o" seed={i + 4} /></g>; })}</Cam><Callout x={170} y={1240} tx={175} ty={1600} t="Labio" s={1.7} o={lin(f, [10, 15], [0, 1])} /></LaminaDoc>;
};
const P4: React.FC = () => { // Tus labios casi no tienen defensa:
  const f = useCurrentFrame();
  return <Stage colores={['#5a6ab8', '#10142c']} bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 70], [1, 1.1])}><CalleNavidad suelo={1520}><LabiosP x={500} y={1200} s={0.92} seco={0.35} ojos="susto" mira={[0.8, 0.5]} /><g transform={`translate(${860 + Math.sin(f / 3) * 8},1300) scale(${pop(f, 14)}) rotate(8)`}><path d="M0,-130 Q70,-90 120,-96 Q130,60 0,140 Q-130,60 -120,-96 Q-70,-90 0,-130 Z" fill="#c88a4a" {...P} strokeWidth={13} /><path d="M-70,-60 L70,50 M70,-60 L-60,60" stroke="#fff4dc" strokeWidth={26} /><path d="M20,-120 L-10,-60 L26,-20 L0,40" stroke={INK} strokeWidth={11} fill="none" strokeLinejoin="round" /></g>{[0, 1, 2, 3].map((i) => { const p = (f / 30 + i / 4) % 1; return <g key={i} transform={`translate(${1150 - p * 520},${820 + i * 100 - Math.sin(p * 3.14) * 90}) rotate(${f * 9})`} opacity={p > 0.9 ? 0 : 1}><path d="M0,-60 L0,60 M-52,-30 L52,30 M-52,30 L52,-30" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M0,-60 L0,60 M-52,-30 L52,30 M-52,30 L52,-30" stroke="#dff6ff" strokeWidth={13} strokeLinecap="round" /></g>; })}</CalleNavidad></Cam></Stage>;
};
const Rot: React.FC<{ x: number; y?: number; t: string; c?: string }> = ({ x, y = 690, t, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={92} fill={c} stroke={INK} strokeWidth={20} paintOrder="stroke">{t}</text>;
const Dos: React.FC<{ izq: React.ReactNode; der: React.ReactNode }> = ({ izq, der }) => <g>{izq}{der}<rect x={526} y={560} width={28} height={1500} fill={INK} /><Rot x={265} t="Mejilla" /><Rot x={815} t="Labio" c="#ff9ab0" /></g>;
const P5: React.FC = () => { // su piel es delgadísima
  const f = useCurrentFrame(), k = ip(f, [8, 28], [1, 0]);
  return <LaminaDoc tono="vino"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 52], [1, 1.04])}><Dos izq={<CorteLab x0={-60} w={600} S={860} epi={330} cara="feliz" />} der={<CorteLab x0={540} w={620} S={860 + (1 - k) * 220} epi={330 - (1 - k) * 256} color="#ee9aa0" cara="susto" />} />{[[100, 866, 1184], [970, 1084, 1152]].map(([x, a, b], i) => <path key={i} d={`M${x - 34},${a} L${x + 34},${a} M${x},${a} L${x},${b} M${x - 34},${b} L${x + 34},${b}`} stroke="#1a5af0" strokeWidth={20} strokeLinecap="round" opacity={lin(f, [26, 31], [0, 1])} />)}</Cam></LaminaDoc>;
};
const P6: React.FC = () => { // y no tiene glándulas de grasa.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [1, 1.04])}><Dos izq={<CorteLab x0={-60} w={600} S={900} epi={200} glandula />} der={<CorteLab x0={540} w={620} S={900} epi={80} color="#ee9aa0" seco={0.7} />} /><g transform={`translate(815,1250) scale(${pop(f, 14)})`}><circle r={130} fill="none" stroke="#fff" strokeWidth={13} strokeDasharray="30 24" /><path d="M-60,-60 L60,60 M60,-60 L-60,60" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M-60,-60 L60,60 M60,-60 L-60,60" stroke="#f02a3a" strokeWidth={32} strokeLinecap="round" /></g></Cam><g opacity={lin(f, [6, 11], [0, 1])}><path d="M350,1330 L300,1530" stroke="#fff" strokeWidth={6} /><text x={270} y={1600} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={56} fill="#fff" stroke={INK} strokeWidth={13} paintOrder="stroke">Glándula</text></g></LaminaDoc>;
};
const P7: React.FC = () => { // En invierno,
  const f = useCurrentFrame(), v = Math.sin(f * 1.8) * 5;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 26], [1.05, 1.16])}><NocheNevada suelo={1540} nieve={60}><Pers r={XC} x={540 + v} y={1110} s={1.1} pantalon="#3a4a8a" cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0] }} brazoI={{ e: [-210, 230], m: [90, 190], mano: 'puño' }} brazoD={{ e: [210, 230], m: [-90, 170], mano: 'puño' }} /></NocheNevada></Cam></Stage>;
};
const P8: React.FC = () => { // el aire seco les roba humedad.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 72], [1, 1.07])}><CaraLabios fria={0.8}><LabiosP x={420} y={1290} s={0.88} seco={lin(f, [10, 66], [0, 0.9])} ojos="susto" mira={[0.9, -0.8]} />{[0, 1, 2, 3, 4].map((i) => { const p = (f / 36 + i / 5) % 1; return <Lagri key={i} x={330 + i * 50 + p * (440 - i * 50)} y={1240 - p * 440 - Math.sin(p * 3.14) * 70} s={0.5 * (1 - p * 0.4)} ojos="susto" boca="o" r={p * 60} seed={i} />; })}</CaraLabios><VientoP x={750} y={850} s={0.95} /></Cam></Stage>;
};
const P9: React.FC = () => { // Entonces llega tu lengua,
  const f = useCurrentFrame(), k = ip(f, [2, 20], [0, 1]);
  return <Stage colores={['#8a1a3a', '#1c0410']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 48], [1, 1.08])}><path d="M-300,560 Q540,500 1380,660 L1380,100 L-300,100 Z" fill="#ff9aa8" {...P} strokeWidth={16} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-70 + i * 136},630 l122,0 l-8,130 q-53,40 -106,0 Z`} fill="#fffdf4" {...P} strokeWidth={13} />)}<path d="M400,680 L680,680 L1000,1700 L80,1700 Z" fill="#fff2b0" opacity={0.3} /><ellipse cx={540} cy={1660} rx={620} ry={120} fill="#c83a58" {...P} strokeWidth={14} /><LenguaP x={540} y={1700 - k * 480} s={1.05} r={Math.sin(f / 5) * 5} brazos="saluda" /></Cam>{f > 18 && <Impacto x={540} y={1150} t={(f - 18) / 16} r={400} c="#ffe45a" />}</Stage>;
};
const P10: React.FC = () => { // muy servicial,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 32], [1.02, 1.12])}><Sala piso={1540}><LenguaP x={610} y={1200} s={1.02} charola ojos="feliz" r={-6 + Math.sin(f / 6) * 4} /></Sala></Cam></Stage>;
};
const P11: React.FC = () => { // y los moja.
  const f = useCurrentFrame(), u = Math.cos(f / 6 + 3.1);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 32], [1.05, 1.16])}><CaraLabios><LabiosP x={540} y={1190} s={1.05} seco={lin(f, [0, 20], [0.8, 0.05])} moja={lin(f, [4, 20], [0, 1])} abre={0.4} ojos="feliz" lengua={u} />{[0, 1, 2, 3, 4, 5].map((i) => { const p = (f / 20 + i / 6) % 1; return <Lagri key={i} x={250 + i * 116} y={1010 - Math.sin(p * 3.14) * 170 + p * 60} s={0.3} cara={false} r={-40 + i * 16} seed={i} />; })}</CaraLabios></Cam></Stage>;
};
const P12: React.FC = () => { // Qué alivio…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 40], [1.02, 1.1])}><Playa horizonte={1100}><path d="M60,1590 L300,1240 L380,1240 L170,1590 Z M60,1520 L1000,1520 L1000,1600 L60,1600 Z" fill="#ff8a3a" {...P} strokeWidth={14} /><LabiosP x={560} y={1390} s={0.92} moja={0.8} lentes /><g transform="translate(890,1270)"><path d="M-60,-130 L60,-130 L40,60 L-40,60 Z" fill="#ffd23f" {...P} strokeWidth={11} /><path d="M10,-120 L50,-230" stroke="#e8303a" strokeWidth={16} strokeLinecap="round" /><circle cx={-50} cy={-130} r={40} fill="#ff8a3a" {...P} strokeWidth={9} /></g></Playa></Cam></Stage>;
};
const P13: React.FC = () => { // por unos segundos.
  const f = useCurrentFrame(), [dx] = shake(f, f > 22 ? 12 : 0);
  return <LaminaDoc tono="ambar"><D /><Cam cx={540 + dx} cy={1080} s={ip(f, [0, 38], [1, 1.12])}><CronoL x={540} y={1130} s={1.3} t={Math.min(0.99, f / 30)} /></Cam></LaminaDoc>;
};
const P14: React.FC = () => { // La saliva se evapora
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1.15, 1.02])}><CorteLab S={1330} epi={150} /><path d={`M-60,${1290 + f * 0.9} q75,-36 150,0 t150,0 t150,0 t150,0 t150,0 t150,0 t150,0 t150,0 L1140,1336 L-60,1336 Z`} fill="#6ad0ff" fillOpacity={0.9} {...P} strokeWidth={10} />{Array.from({ length: 9 }).map((_, i) => { const p = (f / 34 + i / 9) % 1, x = 120 + ((i * 397) % 860); return <g key={i} transform={`translate(${x + Math.sin(p * 6 + i) * 34},${1240 - p * 620})`} opacity={1 - p * 0.75}><circle r={50 + p * 44} fill="#e8faff" stroke="#fff" strokeWidth={10} fillOpacity={0.75} /><circle cx={-18} cy={-6} r={8} fill={INK} /><circle cx={18} cy={-6} r={8} fill={INK} /><path d="M-14,14 Q0,28 14,14" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}</Cam><Callout x={250} y={1305} tx={330} ty={1610} t="Saliva" s={1.7} o={lin(f, [4, 9], [0, 1])} /></LaminaDoc>;
};
const P15: React.FC = () => { // y los deja más secos.
  const f = useCurrentFrame(), k = lin(f, [2, 26], [0.3, 1]);
  return <Stage colores={['#ffb04a', '#8a3a10']} bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [1, 1.1])}><g transform="translate(850,700)"><circle r={190} fill="#fff2a0" opacity={0.4} /><circle r={116} fill="#ffe45a" {...P} strokeWidth={14} /></g><path d="M-200,1120 Q300,1010 700,1100 T1400,1060 L1400,2400 L-200,2400 Z" fill="#e89a4a" {...P} strokeWidth={14} /><path d="M-200,1330 Q400,1230 1400,1340 L1400,2400 L-200,2400 Z" fill="#d8803a" {...P} strokeWidth={14} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-60 + (i % 4) * 330},${1540 + Math.floor(i / 4) * 130} l70,40 l90,-34 l60,60 M${10 + (i % 4) * 330},${1580 + Math.floor(i / 4) * 130} l-16,70`} stroke="#7a3410" strokeWidth={13} fill="none" strokeLinejoin="round" />)}<g transform="translate(130,1200)"><path d="M0,120 L0,-190 M0,20 Q-90,20 -90,-80 M0,-30 Q90,-30 90,-130" stroke={INK} strokeWidth={92} fill="none" strokeLinecap="round" /><path d="M0,120 L0,-190 M0,20 Q-90,20 -90,-80 M0,-30 Q90,-30 90,-130" stroke="#3aa85a" strokeWidth={64} fill="none" strokeLinecap="round" /></g><LabiosP x={580} y={1310} s={0.98} seco={k} ojos="sueño" /></Cam></Stage>;
};
const P16: React.FC = () => { // Además, trae enzimas que digieren comida,
  const f = useCurrentFrame(), k = ip(f, [34, 48], [0, 1]), a = Math.abs(Math.sin(f / 4));
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 77], [1, 1.1])}><Cocina barraY={1540}><ellipse cx={540} cy={1520} rx={390} ry={50} fill="#f4f6fa" {...P} strokeWidth={13} /><PanL x={540} y={1330} s={1.15} parte={k} />{[[190, 960, -70], [890, 960, 70]].map(([x, y, r], i) => <EnzimaT key={i} x={x + ip(f, [10, 34], [i ? 300 : -300, 0])} y={y + 110 * k} s={0.78} r={r + (r < 0 ? 185 : -185)} abre={a} ojos="feliz" />)}</Cocina></Cam>{f > 34 && <Impacto x={540} y={1330} t={(f - 34) / 16} r={320} c="#fff27a" />}</Stage>;
};
const EnzD: React.FC<{ x: number; y: number; s: number; r?: number; seed?: number }> = ({ x, y, s, seed = 0 }) => { const f = useCurrentFrame(); return <EnzimaT x={x} y={y - Math.abs(Math.sin(f / 4 + seed)) * 40} s={s} r={Math.sin(f / 5 + seed) * 14} abre={Math.abs(Math.sin(f / 3 + seed))} ojos="enojo" boca="grande" />; };
const P17: React.FC = () => { // y ahí irritan la piel.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.02, 1.1])}><CorteLab S={1230} epi={110} color="#ee9aa0" rojo={lin(f, [4, 40], [0, 1])} seco={lin(f, [8, 40], [0, 0.9])} cara="susto" /><EnzD x={230} y={1010} s={0.72} /><EnzD x={550} y={950} s={0.86} seed={2} /><EnzD x={860} y={1010} s={0.72} seed={4} /></Cam><Callout x={640} y={950} tx={650} ty={620} t="Enzima" s={1.7} o={lin(f, [6, 11], [0, 1])} /></LaminaDoc>;
};
const P18: React.FC = () => { // Arde,
  const f = useCurrentFrame(), [dx] = shake(f, 10);
  return <Stage colores={['#ff7a2a', '#5a0a08']} bokeh={false}><D /><Cam cx={540 + dx} cy={1080} s={ip(f, [0, 24], [1, 1.12])}>{[180, 400, 640, 880].map((x, i) => <Flama key={x} x={x} y={920 + (i % 2) * 50} s={2.1} cara={i % 2 === 0} />)}<LabiosP x={540} y={1290} s={1.08} seco={0.9} rojo={1} ojos="susto" /></Cam></Stage>;
};
const P19: React.FC = () => { // y otra vez los chupas.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={990} s={ip(f, [0, 48], [1.05, 1.3])}><Oficina mesaY={1500}><Persona r={{ ...XI, labios: '#f02a3a' }} x={540} y={1150} s={1.18} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [Math.sin(f / 6) * 0.5, 0.5] }} brazoI={{ e: [-230, 200], m: [-130, 330] }} brazoD={{ e: [230, 200], m: [130, 330] }} /><Lame x={540} y={1150} s={1.18} /></Oficina></Cam></Stage>;
};
const P20: React.FC = () => { // Es un círculo vicioso.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1090} s={ip(f, [0, 56], [0.98, 1.05])}><CirculoV x={540} y={1110} R={335} t={f} iconos={[<LabiosP key="a" x={0} y={20} s={0.3} seco={1} ojos="sueño" />, <LenguaP key="b" x={0} y={6} s={0.33} patas={false} brazos="no" />, <g key="c">{[0, 1, 2].map((i) => <Lagri key={i} x={-64 + i * 64} y={20 - Math.abs(Math.sin(f / 6 + i)) * 40} s={0.42} seed={i} />)}</g>, <LabiosP key="d" x={0} y={20} s={0.3} seco={0.8} rojo={1} ojos="susto" />]} /></Cam></LaminaDoc>;
};
const P21: React.FC = () => { // ¿Cómo salir?
  const f = useCurrentFrame(), k = ip(f, [8, 28], [0, 1]);
  return <Stage colores={['#4a3a7a', '#0e0a1e']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 33], [1, 1.1])}><Sala piso={1560}><PuertaSalida x={770} y={1610} s={1.02} abre={k} /><path d="M600,1610 L940,1610 L1100,1900 L300,1900 Z" fill="#fff6b0" opacity={0.35 * k} /><Pers r={XI} x={290} y={1130} s={0.98} pantalon="#3a4a8a" cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.9, -0.1] }} {...pose('señala', f)} /></Sala></Cam></Stage>;
};
const P22: React.FC = () => { // Bálsamo sin sabor ni perfume,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 60], [1, 1.07])}><Bano lavaboY={1660}><BalsamoP x={540} y={1300} s={1.02 * pop(f, 0)} /><g transform={`translate(245,870) scale(${pop(f, 18)})`}><FresaL x={0} y={0} s={0.95} /><ProhibeL x={0} y={0} s={0.95} o={lin(f, [26, 28], [0, 1])} /></g><g transform={`translate(835,870) scale(${pop(f, 34)})`}><PerfumeL x={0} y={0} s={0.9} /><ProhibeL x={0} y={0} s={0.95} o={lin(f, [44, 46], [0, 1])} /></g></Bano></Cam></Stage>;
};
const P23: React.FC = () => { // protector solar
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 34], [1, 1.1])}><Parque camino={1560}><g transform={`translate(865,700) rotate(${f * 1.4})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M-26,-160 L0,-250 L26,-160 Z" fill="#ff9a2a" {...P} strokeWidth={10} transform={`rotate(${i * 30})`} />)}<circle r={150} fill="#ffe45a" {...P} strokeWidth={14} /></g><g transform="translate(865,700)"><path d="M-80,-20 L-20,0 M80,-20 L20,0" stroke={INK} strokeWidth={15} strokeLinecap="round" /><circle cx={-46} cy={20} r={15} fill={INK} /><circle cx={46} cy={20} r={15} fill={INK} /><path d="M-40,84 Q0,54 40,84" stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" /></g><BalsamoP x={320} y={1220} s={1.12} spf r={Math.sin(f / 6) * 4} /></Parque></Cam></Stage>;
};
const P24: React.FC = () => { // y no arrancarte los pellejitos.
  const f = useCurrentFrame(), k = ip(f, [2, 26], [0, 1]), no = f > 30;
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1080, 1], [28, 480, 1100, 1.06], [70, 480, 1100, 1.1]])}><CaraLabios><LabiosP x={540} y={1160} s={1.02} seco={0.6} pellejo={0.7} ojos="susto" mira={[-0.7, 0.8]} /><g transform={`translate(${0 + k * 300},${1640 - k * 290}) rotate(38)`}>{[-1, 1].map((g) => <g key={g} transform={`rotate(${g * (no ? 16 : 9)})`}><path d={`M${g * 34 - 58},420 L${g * 34 - 54},-60 Q${g * 34},-150 ${g * 34 + 54},-60 L${g * 34 + 58},420 Z`} fill="#f0c09a" {...P} strokeWidth={14} /><path d={`M${g * 34 - 34},-50 Q${g * 34},-128 ${g * 34 + 34},-50 L${g * 34 + 30},14 Q${g * 34},30 ${g * 34 - 30},14 Z`} fill="#6ec8ff" {...P} strokeWidth={9} /></g>)}</g></CaraLabios>{no && <ProhibeL x={330} y={1370} s={0.95 * pop(f, 30)} />}</Cam></Stage>;
};
const P25: React.FC = () => { // Si en tres semanas no mejoran,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1090} s={ip(f, [0, 50], [1, 1.05])}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${210 + i * 330},860) scale(${1.2 * pop(f, 2 + i * 7)})`}><HojaCal x={0} y={0} c={['#ffb03a', '#ff7a3a', '#e8303a'][i]}><text y={56} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={150} fill={INK}>{i + 1}</text></HojaCal></g>)}<LabiosP x={540} y={1430} s={0.9} seco={0.95} ojos="sueño" mira={[0, -0.8]} /></Cam></LaminaDoc>;
};
const P26: React.FC = () => { // o tienes una herida que no cierra,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1080, 1], [26, 640, 1190, 1.45], [60, 640, 1190, 1.55]])}><CaraLabios><LabiosP x={540} y={1160} s={1.02} seco={0.35} herida ojos="susto" mira={[0.7, 0.9]} /><circle cx={724} cy={1246} r={130 + Math.sin(f / 4) * 10} fill="none" stroke="#ffe45a" strokeWidth={17} strokeDasharray="40 26" /></CaraLabios></Cam></Stage>;
};
const P27: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 34], [1, 1.1])}><Consultorio piso={1520}><Pers r={RAM} x={290} y={1080} s={0.98} pantalon="#4a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('ok', f)} /><Pers r={XI} x={810} y={1090} s={0.92} pantalon="#3a4a8a" cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.8, 0] }} /></Consultorio></Cam></Stage>;
};
const P28: React.FC = () => { // Y a tu lengua dile:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 38], [1, 1.08])}><CalleNavidad suelo={1540}><Pers r={XC} x={290} y={1120} s={0.95} pantalon="#3a4a8a" cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.9, 0.2] }} {...pose('jarras', f)} /><LenguaP x={860} y={1250} s={0.76} charola ojos="feliz" mira={[-0.8, -0.2]} /></CalleNavidad></Cam></Stage>;
};
const P29: React.FC = () => { // gracias, pero no ayudes.
  const f = useCurrentFrame(), se = f > 24, w = ip(f, [44, 112], [0, 1], (u) => u);
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1080, 1.12], [24, 540, 1080, 1.02], [118, 560, 1090, 1.12]])}><CalleNavidad suelo={1540}><Pers r={XC} x={270} y={1120} s={0.95} pantalon="#3a4a8a" cabeza={{ boca: se ? 'sonrisa' : 'grande', cejas: 'arriba', mira: [0.9, 0.2] }} {...pose(se ? 'saluda' : 'pulgar', f)} /><LenguaP x={780 + w * 90} y={1250 - Math.abs(Math.sin(f / 4)) * 16 * (w > 0 && w < 1 ? 1 : 0)} s={0.82} ojos={se ? 'sueño' : 'feliz'} boca={se ? 'triste' : 'grande'} maleta={se} mira={[-0.5, 0.6]} r={se ? 6 : 0} />{se && [0, 1].map((i) => { const p = (f / 26 + i / 2) % 1; return <Lagri key={i} x={735 + w * 90 + i * 108} y={1215 + p * 200} s={0.28} cara={false} seed={i} />; })}</CalleNavidad></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [84, P2, 'fundido'], [134, P3, 'zoom'], [182, P4, 'barrido'], [254, P5, 'zoom'], [305, P6, 'fundido'], [359, P7, 'iris'], [384, P8, 'barrido'], [455, P9, 'destello'], [503, P10, 'barrido'],
  [534, P11, 'zoom'], [566, P12, 'iris'], [605, P13, 'destello'], [643, P14, 'zoom'], [679, P15, 'fundido'], [734, P16, 'barrido'], [811, P17, 'zoom'], [871, P18, 'destello'], [893, P19, 'barrido'],
  [941, P20, 'iris'], [997, P21, 'barrido'], [1030, P22, 'empuje'], [1090, P23, 'barrido'], [1121, P24, 'zoom'], [1189, P25, 'fundido'], [1239, P26, 'zoom'], [1294, P27, 'iris'], [1326, P28, 'barrido'], [1364, P29, 'fundido'],
];
const CLAVES = ['chuparte', 'reseca', 'saliva', 'agua', 'defensa', 'delgadísima', 'glándulas', 'invierno', 'roba', 'lengua', 'servicial', 'moja', 'alivio', 'segundos', 'evapora', 'secos', 'enzimas', 'irritan', 'arde', 'círculo', 'salir', 'bálsamo', 'protector', 'pellejitos', 'semanas', 'herida', 'médico', 'gracias', 'ayudes'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
