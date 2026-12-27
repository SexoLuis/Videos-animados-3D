/**
 * ¿Por qué la última gota siempre cae en el calzón? (2026-12-26, tercera tanda; rutina lanzada a mano). Protagonista: Don Beto. Con el Dr. Ramiro, la Dra. Lupe y los señores del reparto.
 * Ciencia: goteo posmiccional: la orina se queda en la curva de la uretra (NHS, MSD). Tema íntimo contado con plomería: nunca se dibujan genitales. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon, CalleNavidad, NocheNevada, Posada, Nochebuena } from '../../lib/Invierno';
import { Gimnasio, Mancuerna } from '../../lib/Lugares';
import { Parque } from '../../lib/Escenas2';
import { Gas, Cifra } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Flama, Gotita, HojaCal, Pers, Tubo } from '../../lib/Piezas';
import { Grifo, DefsS } from '../../lib/Saliva';
import { Crono } from '../../lib/Reflujo';
import { DefsF, PelvisReal, puntoU, Ultima, Calzon, VejigaP, MusculoP, Sifon, Cierre, ZapatoP, Manguera, Elevador } from '../../lib/Fontaneria';
import tiempos from './tiempos.json';

export const TOTAL = 1438;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GRIS = '#a4abb8';
const BE: Rasgos = { ...REPARTO.beto, ropa: 'navideno', color: '#2f6ab0', colorS: '#1f4a86', color2: '#ffd23f', manga: 'larga', extras: [] };
const BEP: Rasgos = { ...REPARTO.beto, ropa: 'saco', color: '#a4abb8', colorS: '#7a8294', color2: '#e8303a', accesorio: '#e8303a', manga: 'larga', extras: [] };
const BEC: Rasgos = { ...REPARTO.beto, ropa: 'chamarra', color: '#8a3a2a', colorS: '#6a2418', color2: '#f4f1ea', accesorio: '#ffd23f', manga: 'larga', extras: [] };
const RAM = REPARTO.ramiro, LUP = REPARTO.doctora;
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
/** Baño público: azulejo, lámpara y secador; el mingitorio queda tapado por el murete */
const BanoPub: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-400} y={-300} width={1880} height={2600} fill="#2f7a86" />{Array.from({ length: 180 }).map((_, i) => <rect key={i} x={-394 + (i % 12) * 158} y={-294 + Math.floor(i / 12) * 158} width={146} height={146} rx={12} fill={(i + Math.floor(i / 12)) % 2 ? '#4a9aa4' : '#3f8c98'} />)}<rect x={-400} y={1000} width={1880} height={40} fill="#ffd23f" {...P} /><rect x={770} y={640} width={230} height={190} rx={34} fill="#e4ecf6" {...P} strokeWidth={10} /><circle cx={885} cy={720} r={34} fill="#c0cade" {...P} /><path d="M840,830 l0,34 l90,0 l0,-34" fill="#8a9ab4" {...P} /><path d="M90,560 L300,560 L300,820 L90,820 Z" fill="#fff" {...P} strokeWidth={10} /><circle cx={195} cy={640} r={34} fill="#3f7fe0" /><path d="M150,790 L160,690 L230,690 L240,790 Z" fill="#3f7fe0" />{children}</g>;
const Murete: React.FC<{ y: number }> = ({ y }) => <g><rect x={150} y={y} width={780} height={1100} rx={36} fill="#f4f8fc" {...P} strokeWidth={14} /><rect x={120} y={y - 36} width={840} height={80} rx={30} fill="#c8d6e6" {...P} strokeWidth={13} /><path d={`M200,${y + 90} L200,${y + 900}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" /><path d={`M870,${y + 80} L870,${y + 900}`} stroke="#b0c0d4" strokeWidth={40} /></g>;

const P1: React.FC = () => { // ¿Por qué, aunque te sacudas,
  const f = useCurrentFrame(), [dx] = shake(f, f > 26 ? 16 : 2), z = Math.sin(f * 1.7) * (f > 26 ? 12 : 0);
  return <Stage bokeh={false}><DefsF /><Cam {...camViaje(f, [[0, 540, 830, 1.8], [10, 540, 960, 1.04], [60, 540, 945, 1.12]])}><BanoPub><Persona r={BE} x={540 + dx} y={1010} s={1.3} respira={false} cabeza={{ boca: f > 26 ? 'dientes' : 'plana', cejas: f > 26 ? 'enojo' : 'normal', mira: [0, 0.9], parpadea: false }} mov={{ dy: Math.abs(z) * -2, estira: z / 40, pelo: z }} inclina={z * 0.9} brazoI={{ e: [-300, 150], m: [-190, 300 + z], mano: 'puño' }} brazoD={{ e: [300, 150], m: [190, 300 - z], mano: 'puño' }} />{f > 26 && [-1, 1].map((g) => [0, 1, 2].map((i) => <path key={g + '' + i} d={`M${540 + g * (400 + (f % 5) * 8)},${1010 + i * 90} q${g * 40},30 0,60`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" />))}<Murete y={1360} /></BanoPub></Cam></Stage>;
};
const P2: React.FC = () => { // la última gota siempre cae en el calzón?
  const f = useCurrentFrame(), y = ip(f, [0, 44], [520, 1230], (t) => t * t * 0.6 + t * 0.4), m = ip(f, [44, 58], [0, 1]);
  return <Stage colores={['#5ab0e8', '#1a3a8a']} bokeh={false}><DefsF /><Cam {...camViaje(f, [[0, 540, 980, 1.15], [40, 540, 1080, 1], [56, 540, 1190, 1.28], [92, 540, 1190, 1.34]])}>{[[120, 620], [860, 760], [300, 900]].map(([a, b], i) => <g key={i} transform={`translate(${a + Math.sin(f / 20 + i) * 20},${b})`}><ellipse rx={150} ry={50} fill="#fff" opacity={0.8} /><circle cx={-50} cy={-34} r={58} fill="#fff" opacity={0.8} /><circle cx={40} cy={-44} r={70} fill="#fff" opacity={0.8} /></g>)}<rect x={-400} y={1590} width={1880} height={900} fill="#6ac86a" {...P} strokeWidth={12} /><path d="M-300,1060 Q540,1090 1400,1050" stroke={INK} strokeWidth={13} fill="none" />{[300, 780].map((a) => <rect key={a} x={a - 20} y={1030} width={40} height={120} rx={12} fill="#e8a860" {...P} strokeWidth={8} />)}<Calzon x={540} y={1320} s={1.1} r={Math.sin(f / 9) * 2} mancha={m} ojos={f > 40 ? 'susto' : 'normal'} mira={[0, -0.9]} boca="o" />{f < 46 && <Ultima x={540 + Math.sin(f / 7) * 26} y={y} s={0.95} acc="paracaidas" ojos="feliz" boca="grande" r={Math.sin(f / 7) * 8} />}</Cam>{f > 43 && <Impacto x={540} y={1160} t={(f - 43) / 14} r={360} c="#fff27a" />}</Stage>;
};
const P3: React.FC = () => { // Porque estaba escondida en una curva.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 560, 900, 0.8], [18, 556, 1300, 1.9], [66, 556, 1310, 2.15]])}><PelvisReal charco={0.55} caras={false}><Ultima x={556} y={1352 - ip(f, [16, 28], [0, 1]) * 34} s={0.52} acc="antifaz" ojos="normal" mira={[Math.sin(f / 7), 0]} boca="sonrisa" /></PelvisReal></Cam>{f > 14 && <Impacto x={540} y={980} t={(f - 14) / 14} r={360} c="#fff27a" />}</Stage>;
};
const P4: React.FC = () => { // Tu vejiga ya terminó.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsF /><Cam cx={540} cy={1070} s={ip(f, [0, 9, 58], [1.5, 1, 1.07])}><Rayos c="#ffc0d8" o={0.2} /><VejigaP x={540} y={1040} s={1.25} /><g transform={`translate(850,700) scale(${pop(f, 16)}) rotate(8)`}><circle r={110} fill="#4cc06a" {...P} strokeWidth={13} /><path d="M-50,4 L-14,42 L54,-40" stroke="#fff" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></Cam></LaminaDoc>;
};
const P5: React.FC = () => { // Pero la tubería del hombre es larga,
  const f = useCurrentFrame(), k = ip(f, [4, 40], [0, 1]), y0 = 720;
  const Icono: React.FC<{ x: number; m?: boolean }> = ({ x, m }) => <g transform={`translate(${x},1610)`} fill="none" strokeLinecap="round"><path d={m ? 'M30,-30 L74,-74 M36,-78 L76,-78 L76,-38' : 'M0,42 L0,104 M-30,74 L30,74'} stroke={INK} strokeWidth={34} /><circle r={42} stroke={INK} strokeWidth={34} /><path d={m ? 'M30,-30 L74,-74 M36,-78 L76,-78 L76,-38' : 'M0,42 L0,104 M-30,74 L30,74'} stroke="#fff" strokeWidth={18} /><circle r={42} stroke="#fff" strokeWidth={18} /></g>;
  return <LaminaDoc tono="petroleo"><DefsF /><Cam cx={540} cy={1080} s={ip(f, [0, 66], [1, 1.05])}>
    {Array.from({ length: 21 }).map((_, i) => <g key={i}><path d={`M96,${y0 + i * 36} l${i % 5 ? 34 : 62},0`} stroke="#fff" strokeWidth={i % 5 ? 6 : 11} strokeLinecap="round" />{i % 5 === 0 && <path d={`M190,${y0 + i * 36} L980,${y0 + i * 36}`} stroke="#fff" strokeWidth={4} strokeDasharray="14 18" opacity={0.4} />}</g>)}
    <Tubo d={`M400,${y0} L400,${y0 + 720 * k + 1}`} w={112} c="#a8c8dc" borde={26} /><path d={`M400,${y0} L400,${y0 + 720 * k + 1}`} stroke="#20405a" strokeWidth={64} strokeLinecap="round" /><Tubo d={`M770,${y0} L770,${y0 + 144 * Math.min(1, k * 3)}`} w={112} c="#a8c8dc" borde={26} /><path d={`M770,${y0} L770,${y0 + 144 * Math.min(1, k * 3)}`} stroke="#20405a" strokeWidth={64} strokeLinecap="round" />
    <g transform={`translate(400,${y0 - 110}) scale(0.42)`}><VejigaP x={0} y={0} brazos="arriba" /></g><g transform={`translate(770,${y0 - 110}) scale(0.42)`}><VejigaP x={0} y={0} brazos="arriba" /></g><Ultima x={400} y={y0 + 60 + 640 * k} s={0.5} ojos={f > 40 ? 'sueño' : 'normal'} boca={f > 40 ? 'o' : 'sonrisa'} />{[[400, 720 * k], [770, 144 * Math.min(1, k * 3)]].map(([a, b]) => <rect key={a} x={a - 84} y={y0 + b + 30} width={168} height={54} rx={14} fill="url(#ft-me)" {...P} strokeWidth={11} />)}<Icono x={390} m /><Icono x={770} /></Cam>
    <Callout x={470} y={1240} tx={550} ty={1310} t="≈ 20 cm" s={1.9} o={lin(f, [30, 35], [0, 1])} /><Callout x={800} y={830} tx={740} ty={1060} t="≈ 4 cm" s={1.7} o={lin(f, [16, 21], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // y abajo hace una curva,
  const f = useCurrentFrame(), [gx, gy] = puntoU(ip(f, [0, 44], [0.02, 0.5], (t) => t)), c = camViaje(f, [[0, 660, 900, 1.05], [40, 560, 1160, 1.12]]), px = 540 + (598 - c.cx) * c.s, py = 960 + (985 - c.cy) * c.s;
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 660, 900, 1.05], [40, 560, 1160, 1.12]])}><PelvisReal brilla={0.8} ojosM="normal"><Ultima x={gx} y={gy} s={0.5} ojos="susto" boca="grande" /></PelvisReal></Cam><Callout x={px} y={py} tx={px - 200} ty={py - 170} t="Próstata" s={1.5} o={lin(f, [6, 11], [0, 1])} /><Callout x={545} y={1204} tx={610} ty={1610} t="Uretra bulbar" s={1.5} o={lin(f, [22, 27], [0, 1])} /></Stage>;
};
const P7: React.FC = () => { // como la del lavabo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 900, 1.15], [30, 540, 1180, 1.12]])}><rect x={-400} y={-300} width={1880} height={2600} fill="#e8a868" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-300 + i * 140},-300 Q${-280 + i * 140},900 ${-300 + i * 140},2300`} stroke="#c88848" strokeWidth={10} fill="none" />)}<rect x={-60} y={840} width={1200} height={860} rx={30} fill="#7a4a2a" {...P} strokeWidth={16} /><rect x={-20} y={880} width={1120} height={780} rx={20} fill="#4a2a1a" /><g transform="translate(130,1460)"><rect x={-60} y={-160} width={130} height={200} rx={22} fill="#4cc06a" {...P} strokeWidth={10} /><rect x={-24} y={-210} width={60} height={56} rx={10} fill="#fff" {...P} strokeWidth={8} /></g><Sifon x={430} y={1000} s={1}>{f > 14 && <g transform={`translate(125,${360 + Math.sin(f / 5) * 7})`}><Ojitos0 /></g>}</Sifon></Cam></Stage>;
};
const Ojitos0: React.FC = () => <g>{[-1, 1].map((g) => <g key={g}><circle cx={g * 32} r={24} fill="#fff" {...P} /><circle cx={g * 32} cy={-5} r={11} fill={INK} /></g>)}<path d="M-18,36 Q0,52 18,36" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
const P8: React.FC = () => { // Ahí se queda un charquito.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 1240, 1.4], [18, 546, 1320, 2.1], [54, 546, 1320, 2.2]])}><PelvisReal charco={ip(f, [0, 22], [0.1, 0.72])} ojosM="normal" bocaM="plana"><Ultima x={552 + Math.sin(f / 9) * 14} y={1326 + Math.sin(f / 6) * 6} s={0.5} acc="flota" ojos="feliz" boca="grande" r={Math.sin(f / 9) * 8} /></PelvisReal></Cam></Stage>;
};
const P9: React.FC = () => { // Al final, un músculo debería exprimirla.
  const f = useCurrentFrame(), a = f > 24 ? Math.abs(Math.sin((f - 24) / 7)) : 0, t = ip(f, [32, 80], [0.44, 0.97], (q) => q), [gx, gy] = puntoU(t);
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 560, 1430, 1.7], [22, 560, 1400, 1.5], [44, 420, 1240, 1.12], [84, 380, 1220, 1.12]])}><PelvisReal charco={f > 34 ? ip(f, [34, 60], [0.5, 0]) : 0.5} aprieta={a} ojosM={f > 24 ? 'enojo' : 'normal'} bocaM={f > 24 ? 'grande' : 'sonrisa'}><Ultima x={gx} y={gy} s={0.52} ojos="susto" boca="grande" r={-t * 60 + 30} />{f > 34 && [0, 1, 2].map((i) => <path key={i} d={`M${gx + 60 + i * 46},${gy - 22 + i * 14} l40,6`} stroke="#fff" strokeWidth={11} strokeLinecap="round" />)}</PelvisReal></Cam><Callout x={620} y={1290} tx={500} ty={1625} t="Bulboesponjoso" s={1.45} o={lin(f, [44, 50], [0, 1])} /></Stage>;
};
const P10: React.FC = () => { // Si anda flojo…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1090} s={ip(f, [0, 40], [1, 1.1])}><Sala piso={1560}><Sillon x={540} y={1120} w={980} c="#3a7a8a" /><MusculoP x={540} y={1130 + Math.sin(f / 9) * 6} s={1.25} r={-9} pose="flojo" ojos="sueño" boca="o" patas={false} manos={[[-250, 210], [250, 190]]} /><g transform="translate(860,1330)"><path d="M-90,-120 L90,-120 L76,110 L-76,110 Z" fill="#ff8a2a" {...P} strokeWidth={11} />{[-50, 0, 44].map((a, i) => <ellipse key={a} cx={a} cy={-130 - i * 8} rx={42} ry={26} fill="#ffe27a" {...P} strokeWidth={8} transform={`rotate(${i * 30 - 20},${a},-130)`} />)}<circle cy={6} r={44} fill="#fff3c0" {...P} /></g><g transform="translate(230,1350) rotate(-20)"><rect x={-34} y={-90} width={68} height={180} rx={22} fill="#2a2a3a" {...P} strokeWidth={9} />{[-50, -14, 22, 56].map((b, i) => <circle key={b} cy={b} r={11} fill={['#e8303a', '#fff', '#ffd23f', '#4cc06a'][i]} />)}</g></Sala></Cam></Stage>;
};
const P11: React.FC = () => { // no empuja.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 1300, 1.35], [27, 550, 1350, 1.55]])}><PelvisReal charco={0.6} flojo={1} ojosM="cerrados" bocaM="o"><Ultima x={554} y={1336} s={0.52} acc="flota" ojos="sueño" boca="sonrisa" /></PelvisReal></Cam></Stage>;
};
const P12: React.FC = () => { // Y sacudirte ayuda poco:
  const f = useCurrentFrame(), w = Math.sin(f * 1.1) * 60, bx = 250, by = 1000 + w;
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [1, 1.07])}><Parque camino={1500}><Pers pantalon="#3a4a6a" r={BEC} x={620} y={1010} s={1.05} mov={rebote(f, 2.4, 0.5)} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [-0.8, 0.6], sudor: 1 }} brazoI={{ e: [-250, 170], m: [-215, 30 + w * 0.8], mano: 'puño' }} brazoD={{ e: [260, 190], m: [90, 170 + w * 0.3], mano: 'puño' }} brazosDelante={false} /><Manguera d={`M${bx - 70},${by - 20} Q400,${1040 + w * 0.8} 710,${1190 + w * 0.3} Q960,1290 960,1480 Q930,1660 640,1630 T300,1690 Q700,1800 1300,1700`} /><g transform={`translate(${bx - 80},${by - 20}) rotate(${-w * 0.2})`}><rect x={-60} y={-48} width={110} height={96} rx={18} fill="#ffd23f" {...P} strokeWidth={12} /></g><circle cx={394} cy={1042 + w * 0.84} r={46} fill={BEC.piel} {...P} strokeWidth={9} /><circle cx={714} cy={1190 + w * 0.31} r={46} fill={BEC.piel} {...P} strokeWidth={9} />{[0, 1, 2].map((i) => { const p = ((f + i * 8) % 24) / 24; return <Gotita key={i} x={bx - 110 - p * 230} y={by + p * p * 380 - i * 30} s={0.42} c="#7ad2ff" cara={false} />; })}</Parque></Cam></Stage>;
};
const P13: React.FC = () => { // la gota está más atrás.
  const f = useCurrentFrame();
  const d = 'M-200,760 L420,760 C1000,760 1010,1500 540,1500 C120,1500 140,1010 540,1010 C760,1010 780,1290 560,1290';
  return <Stage colores={['#7ad080', '#1a5a3a']} bokeh={false}><DefsF /><Cam {...camViaje(f, [[0, 300, 900, 1.25], [30, 560, 1180, 1.12], [54, 560, 1200, 1.2]])}>{Array.from({ length: 60 }).map((_, i) => <path key={i} d={`M${-380 + (i % 10) * 200 + (i % 3) * 40},${380 + Math.floor(i / 10) * 270} q10,-50 -14,-76 M${-366 + (i % 10) * 200 + (i % 3) * 40},${380 + Math.floor(i / 10) * 270} q10,-40 30,-66`} stroke="#2f8a4a" strokeWidth={11} fill="none" strokeLinecap="round" />)}<Manguera d={d} w={118} corte /><Ultima x={580} y={1286} s={0.86} acc="antifaz" boca="grande" ojos="normal" mira={[Math.sin(f / 6), 0]} brazo="saluda" /><path d="M60,890 Q300,900 380,1120" stroke="#fff" strokeWidth={22} fill="none" strokeDasharray="34 26" strokeDashoffset={-f * 4} strokeLinecap="round" /></Cam></Stage>;
};
const P14: React.FC = () => { // Te subes el cierre,
  const f = useCurrentFrame(), k = ip(f, [6, 30], [0, 1]);
  return <Stage bokeh={false}><Cam cx={540} cy={1030} s={ip(f, [0, 42], [1, 1.08])}><Cierre k={k} c={GRIS} ojos={k > 0.95 ? 'feliz' : 'normal'} />{k > 0.05 && k < 0.95 && [-1, 1].map((g) => <path key={g} d={`M${540 + g * 170},${1700 - k * 900} l0,150 M${540 + g * 230},${1740 - k * 900} l0,100`} stroke="#fff" strokeWidth={16} strokeLinecap="round" />)}</Cam></Stage>;
};
const P15: React.FC = () => { // das dos pasos…
  const f = useCurrentFrame(), p = f / 36, a = Math.max(0, Math.sin(p * Math.PI * 2)), b = Math.max(0, -Math.sin(p * Math.PI * 2)), x = -20 + f * 7;
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1080} s={1.02}><BanoPub /><rect x={-400} y={1540} width={1880} height={800} fill="#d8e4ee" {...P} strokeWidth={13} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-300 + i * 280},1540 L${-500 + i * 340},2300`} stroke="#a8bccc" strokeWidth={10} />)}<ZapatoP x={x + 330 + b * 60} y={1620 - b * 150} r={-b * 16} s={0.94} c="#5a2a14" pantalon="#8a92a2" /><ZapatoP x={x + 120 + a * 80} y={1700 - a * 170} r={-a * 18} s={1} pantalon={GRIS} />{f > 6 && <Cifra x={690} y={660} texto="1" s={pop(f, 6) * 1.2} />}{f > 22 && <Cifra x={900} y={660} texto="2" s={pop(f, 22) * 1.2} />}</Cam></Stage>;
};
const P16: React.FC = () => { // y sale a saludar.
  const f = useCurrentFrame(), k = ip(f, [0, 14], [0, 1]);
  return <Stage colores={['#5a1a4a', '#12040e']} bokeh={false}><DefsF /><Cam cx={540} cy={1080} s={ip(f, [0, 42], [1, 1.1])}><rect x={-400} y={1500} width={1880} height={900} fill="#a8683a" {...P} strokeWidth={14} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-200 + i * 220},1500 L${-500 + i * 320},2300`} stroke="#7a4420" strokeWidth={9} />)}<path d="M540,100 L120,1560 L960,1560 Z" fill="#fff6c0" opacity={0.35} /><ellipse cx={540} cy={1560} rx={400} ry={66} fill="#fff6c0" opacity={0.8} /><Ultima x={540} y={1320 - Math.abs(Math.sin(f / 5)) * 60} s={2 * pop(f, 4)} acc="sombrero" brazo="saluda" ojos="feliz" boca="grande" />{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * (60 + k * 330)},0)`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${g * (i * 130 - 60)},-300 Q${g * (i * 130 - 100)},700 ${g * (i * 130 - 60)},1530 L${g * (i * 130 + 80)},1530 L${g * (i * 130 + 80)},-300 Z`} fill={i % 2 ? '#c81e34' : '#e8303a'} {...P} strokeWidth={9} />)}</g>)}</Cam></Stage>;
};
const P17: React.FC = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 30], [1, 1.12])}><NocheNevada suelo={1400} muneco={false}><Pers pantalon={GRIS} r={BEC} x={540} y={1050} s={1.12} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, -0.6] }} {...pose('encoge', f)} /></NocheNevada></Cam></Stage>;
};
const P18: React.FC = () => { // Espera unos segundos
  const f = useCurrentFrame(), n = Math.max(1, 5 - Math.floor(f / 7));
  return <LaminaDoc tono="noche"><DefsF /><Cam cx={540} cy={1070} s={ip(f, [0, 34], [1.02, 1.1])}><Rayos c="#d0c0ff" o={0.2} /><Crono x={540} y={960} s={1.9} n={n} p={1 - f / 34} /><Ultima x={250} y={1540} s={0.8} brazo="jarras" ojos="sueño" boca="plana" /><Ultima x={830} y={1540} s={0.62} ojos="normal" mira={[-0.4, -1]} boca="o" seed={2} /></Cam></LaminaDoc>;
};
const P19: React.FC = () => { // y aprieta,
  const f = useCurrentFrame(), a = ip(f, [4, 12], [0, 1]), [gx, gy] = puntoU(ip(f, [9, 29], [0.44, 1], (q) => q)), [dx, dy] = shake(f, a * 9);
  return <Stage bokeh={false}><Cam cx={430 + dx} cy={1260 + dy} s={ip(f, [0, 12], [1.35, 1.1])}><PelvisReal charco={0.5 * (1 - a)} aprieta={a} ojosM="enojo" bocaM="grande"><Ultima x={gx} y={gy} s={0.56} ojos="susto" boca="grande" r={-50} /></PelvisReal></Cam>{f > 9 && <Impacto x={690} y={1180} t={(f - 9) / 14} r={360} c="#fff27a" />}</Stage>;
};
const P20: React.FC = () => { // como si aguantaras un gas.
  const f = useCurrentFrame(), [dx] = shake(f, 5);
  return <Stage bokeh={false}><Cam cx={540} cy={1070} s={ip(f, [0, 42], [1, 1.1])}><Elevador><Pers pantalon="#5a3a5a" r={REPARTO.ana} x={230} y={1030} s={0.84} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.9, 0] }} {...pose('cruzados', f)} /><Pers pantalon="#2a3a5a" r={REPARTO.leo} x={870} y={1040} s={0.84} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [-0.9, 0] }} /><Pers pantalon={GRIS} r={{ ...BEP, piel: '#d8705a', pielS: '#b05040' }} x={540 + dx} y={1110} s={1.05} cabeza={{ boca: 'dientes', cejas: 'preocupado', mejillasLlenas: 1, sudor: 1, mira: [0, 0], parpadea: false }} brazoI={{ e: [-260, 190], m: [-210, 330], mano: 'puño' }} brazoD={{ e: [260, 190], m: [210, 330], mano: 'puño' }} /><Gas x={800} y={1590} s={0.55 + Math.sin(f / 4) * 0.05} /></Elevador></Cam></Stage>;
};
const P21: React.FC = () => { // Y entrena ese músculo
  const f = useCurrentFrame(), k = Math.abs(Math.sin(f / 7)), y = 890 - k * 130;
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1080} s={ip(f, [0, 42], [1, 1.08])}><Gimnasio piso={1500}><MusculoP x={540} y={1190} s={1.15} pose="fuerte" banda ojos="enojo" boca="grande" manos={[[-330, (y - 1190) / 1.15], [330, (y - 1190) / 1.15]]} /><Mancuerna x={540} y={y} s={3.2} /></Gimnasio></Cam></Stage>;
};
const P22: React.FC = () => { // todos los días.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsF /><Cam cx={540} cy={1080} s={ip(f, [0, 39], [1, 1.06])}>{Array.from({ length: 7 }).map((_, i) => <HojaCal key={i} x={i < 6 ? 220 + (i % 3) * 320 : 480} y={690 + Math.floor(i / 3) * 370} s={1.12 * pop(f, i * 3)} r={(i % 3 - 1) * 4} c={['#e8453a', '#3f7fe0', '#2f9a5a', '#e89a2a', '#8a5ae0', '#ff5aa0', '#2fb5a6'][i]}><path d="M-50,4 L-14,42 L56,-38" stroke={INK} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-50,4 L-14,42 L56,-38" stroke="#4cc06a" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></HojaCal>)}<MusculoP x={840} y={1470} s={0.42} pose="fuerte" ojos="feliz" boca="grande" /></Cam></LaminaDoc>;
};
const P23: React.FC = () => { // Es muy común,
  const f = useCurrentFrame(); const L: [Rasgos, number, number, number][] = [[REPARTO.kevin, 170, 900, 0.62], [REPARTO.abuelo, 420, 880, 0.62], [REPARTO.memo, 670, 890, 0.62], [REPARTO.oficinista, 910, 900, 0.62], [REPARTO.tono, 260, 1130, 0.78], [BE, 560, 1150, 0.82], [REPARTO.diego, 850, 1130, 0.78]];
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1070} s={ip(f, [0, 30], [1.15, 1])}><CalleNavidad suelo={1400}>{L.map(([r, x, y, s], i) => <Pers key={i} pantalon={GRIS} r={r} x={x} y={y} s={s} mov={rebote(f + i * 5, 1, 0.4)} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0, -0.2] }} brazoD={{ e: [250, -10], m: [220, -250 + Math.sin(f / 4 + i) * 16], mano: 'abierta' }} />)}</CalleNavidad></Cam></Stage>;
};
const P24: React.FC = () => { // y casi siempre inofensivo.
  const f = useCurrentFrame();
  return <Stage colores={['#8ad8ff', '#3a7ad0']} bokeh={false}><DefsF /><Cam cx={540} cy={1070} s={ip(f, [0, 54], [1, 1.1])}>{['#e8303a', '#ff9a3c', '#ffd23f', '#4cc06a', '#3f7fe0'].map((c, i) => <path key={c} d={`M${40 + i * 44},1500 A${500 - i * 44},${500 - i * 44} 0 0 1 ${1040 - i * 44},1500`} stroke={c} strokeWidth={46} fill="none" transform="translate(0,-60)" />)}<path d="M-400,1480 Q200,1380 540,1450 T1500,1430 L1500,2400 L-400,2400 Z" fill="#6ac86a" {...P} strokeWidth={13} />{[[120, 1560], [930, 1570], [260, 1690], [820, 1700]].map(([a, b], i) => <g key={i} transform={`translate(${a},${b}) scale(1.3)`}><path d="M0,0 v60" stroke="#2f8a4a" strokeWidth={10} />{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-24} rx={14} ry={22} fill={i % 2 ? '#ff8ac0' : '#fff'} stroke={INK} strokeWidth={4} transform={`rotate(${r})`} />)}<circle r={13} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>)}<Ultima x={540} y={1220 + Math.sin(f / 7) * 16} s={2.1} acc="aureola" ojos="feliz" boca="sonrisa" brazo="saluda" /></Cam></Stage>;
};
const P25: React.FC = () => { // Pero si el chorro sale débil,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 51], [1, 1.07])}><Grifo x={640} y={900} s={1.1} abre={0.05} ojos="sueño" boca="triste" /><path d={`M374,1130 q${Math.sin(f / 3) * 8},120 0,250 t0,260`} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M374,1130 q${Math.sin(f / 3) * 8},120 0,250 t0,260`} stroke="#ffdc3a" strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray="80 34" strokeDashoffset={-f * 9} /><ellipse cx={374} cy={1650} rx={150 + f} ry={28} fill="#ffdc3a" {...P} strokeWidth={9} /><g transform={`translate(800,1330) scale(${pop(f, 14)})`}><path d="M0,-170 L180,130 L-180,130 Z" fill="#ff9a2a" {...P} strokeWidth={15} /><path d="M0,-74 L0,30" stroke={INK} strokeWidth={34} strokeLinecap="round" /><circle cy={84} r={19} fill={INK} /></g></Cam></LaminaDoc>;
};
const P26: React.FC = () => { // te arde o ves sangre,
  const f = useCurrentFrame(), k = pop(f, 17);
  return <LaminaDoc tono="vino"><Cam cx={540} cy={1080} s={ip(f, [0, 51], [1, 1.07])}><g><circle cx={320} cy={900} r={240} fill="#5a1420" {...P} strokeWidth={14} /><Flama x={320} y={930} s={1.5} /></g><g transform={`translate(740,1330) scale(${k})`}><circle r={250} fill="#f4f1ea" {...P} strokeWidth={14} /><Gotita x={0} y={10} s={1.9} c="#e8202e" ojos="susto" boca="o" /></g></Cam></LaminaDoc>;
};
const P27: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 39], [1.02, 1.12])}><Consultorio><Pers pantalon={GRIS} r={BEC} x={245} y={1080} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [0.8, 0] }} /><Pers pantalon="#3a5a6a" r={RAM} x={715} y={1050} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.7, 0] }} {...pose('pulgar', f)} /></Consultorio></Cam></Stage>;
};
const P28: React.FC = () => { // Mientras tanto… cuidado con el pantalón gris.
  const f = useCurrentFrame(), m = ip(f, [40, 52], [0, 1]), t = f > 88 ? ip(f, [88, 100], [0, 1]) : 0;
  return <Stage bokeh={false}><DefsF /><Cam {...camViaje(f, [[0, 540, 1010, 1.05], [30, 540, 1020, 1.1], [46, 540, 1330, 1.7], [82, 540, 1330, 1.75], [98, 540, 1060, 1.05], [148, 540, 1040, 1.12]])}><Posada piso={1560}><Pers pantalon="#8a2a5a" r={LUP} x={110} y={1080} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.9, 0.6] }} /><Pers pantalon="#2a3a5a" r={{ ...REPARTO.abuela, ropa: 'vestido', manga: 'ninguna', color: '#c8283a', colorS: '#981a2a', color2: '#ffd23f', extras: ['perlas'] }} x={970} y={1080} s={0.72} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.9, 0.6] }} />
    <Pers pantalon="#b4bac6" r={BEP} x={540} y={980} s={0.95} mov={susto(f, 84)} cabeza={{ boca: f > 84 ? 'culpable' : 'sonrisa', cejas: f > 84 ? 'preocupado' : 'normal', mira: f > 84 && f < 104 ? [0, 0.9] : [0, 0], sudor: f > 84 ? 1 : 0 }} brazoI={t > 0 ? { e: [-250, 240], m: [-90, 420], mano: 'puño' } : { e: [-250, 200], m: [-230, 360], mano: 'puño' }} brazoD={t > 0 ? { e: [250, 240], m: [90, 420], mano: 'puño' } : { e: [260, 200], m: [240, 350], mano: 'puño' }} />
    {m > 0 && t < 0.5 && <g><path d="M0,-40 Q42,-40 46,0 Q50,44 4,46 Q-44,46 -46,4 Q-44,-38 0,-40 Z" transform={`translate(618,1452) scale(${m * 0.95})`} fill="#6a7284" stroke="#4a5264" strokeWidth={5} /><Ultima x={618} y={1448} s={0.34 * m} brazo="saluda" ojos="feliz" boca="grande" /></g>}
    {t > 0 && <Nochebuena x={560} y={1330 + (1 - t) * 240 + 200} s={2.4 * t + 0.01} />}</Posada></Cam>{f > 41 && <Impacto x={670} y={1160} t={(f - 41) / 14} r={260} c="#fff27a" />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'barrido'], [149, P3, 'zoom'], [214, P4, 'iris'], [272, P5, 'barrido'], [338, P6, 'zoom'], [384, P7, 'fundido'], [420, P8, 'zoom'], [476, P9, 'fundido'], [560, P10, 'barrido'],
  [599, P11, 'zoom'], [627, P12, 'barrido'], [683, P13, 'zoom'], [737, P14, 'empuje'], [779, P15, 'barrido'], [815, P16, 'iris'], [855, P17, 'fundido'], [885, P18, 'iris'], [917, P19, 'zoom'], [946, P20, 'barrido'],
  [989, P21, 'destello'], [1032, P22, 'barrido'], [1071, P23, 'fundido'], [1096, P24, 'iris'], [1149, P25, 'barrido'], [1200, P26, 'zoom'], [1251, P27, 'fundido'], [1290, P28, 'destello'],
];
const CLAVES = ['sacudas,', 'gota', 'calzón?', 'escondida', 'curva.', 'vejiga', 'larga,', 'curva,', 'lavabo.', 'charquito.', 'músculo', 'flojo…', 'empuja.', 'poco:', 'atrás.', 'cierre,', 'pasos…', 'saludar.', 'ayuda?', 'segundos', 'aprieta,', 'gas.', 'días.', 'común,', 'inofensivo.', 'débil,', 'sangre,', 'médico.', 'gris.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
