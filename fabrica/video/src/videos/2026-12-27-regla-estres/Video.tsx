/**
 * ¿Por qué se te retrasa la regla cuando andas estresada? (2026-12-27, segunda tanda). Protagonista: Ana. Con el óvulo viajero, el ovario, la hipófisis, el cerebro operador y el Dr. Ramiro.
 * Ciencia: cortisol → pulsos de GnRH más lentos → ovulación tardía → regla tardía (Cleveland Clinic, PubMed). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Recamara, Reloj, SalaControl, Comedor } from '../../lib/Escenarios';
import { Hormona, Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal, Flama, BebeEnvuelto, Gotita } from '../../lib/Piezas';
import { CabezaPerfil, Suprarrenal } from '../../lib/Ciencia';
import { RuedaCiclo } from '../../lib/Mujeres';
import { Cerebro } from '../../lib/Cuerpo';
import { DefsOv, OvuloP, OvarioR, OvarioP, HipofisisR, Pulsos, BotonPausa, Silueta, PruebaE, LineaDias, ParadaBus, MaletaO } from '../../lib/Ovulo';
import tiempos from './tiempos.json';

export const TOTAL = 1396;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ANA = REPARTO.ana, RAM = REPARTO.ramiro;
const ANH: Rasgos = { ...ANA, ropa: 'sueter', color: '#4cb8a0', colorS: '#34947e', color2: '#fff4e0', extras: ['aretes'] };
const ANP: Rasgos = { ...ANA, ropa: 'sudadera', color: '#8a7ae0', colorS: '#6a5ac0', color2: '#fff', extras: [] };
const ANV: Rasgos = { ...ANA, ropa: 'vestido', color: '#c0304a', colorS: '#961f36', color2: '#ffd23f', manga: 'ninguna', extras: ['aretes', 'collar'] };
const D: React.FC = () => <DefsOv />;
const Rayos: React.FC<{ c?: string; o?: number; cy?: number }> = ({ c = '#ffd23f', o = 0.28, cy = 1080 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,${cy}) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
/** Torre de papeles pendientes */
const Papeles: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => <g>{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${x + Math.sin(i * 2.3) * 22},${y - i * 40}) rotate(${Math.sin(i * 3.1) * 4})`}><rect x={-120} y={-34} width={240} height={36} rx={6} fill={['#fff8e8', '#ffe0a0', '#dff0fa', '#ffd0d8'][i % 4]} {...P} strokeWidth={9} /></g>)}</g>;
const Ondas2: React.FC<{ x: number; y: number; vel?: number; c?: string; r?: number }> = ({ x, y, vel = 1, c = '#fff27a', r = 520 }) => { const f = useCurrentFrame(); return <g>{[0, 1, 2].map((i) => { const p = ((f * 0.03 * vel + i / 3) % 1); return <circle key={i} cx={x} cy={y} r={120 + p * r} fill="none" stroke={c} strokeWidth={26 * (1 - p) + 4} opacity={1 - p} />; })}</g>; };

const P1: React.FC = () => { // ¿Por qué se te retrasa la regla cuando andas estresada?
  const f = useCurrentFrame(), z = f > 36, [dx, dy] = shake(f, z && f < 54 ? 12 : 0);
  if (!z) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 960, 1.2], [22, 540, 980, 1.26], [36, 540, 1330, 3.6]])}><Oficina mesaY={1500}><Persona r={ANA} x={540} y={1120} s={1.16} mov={susto(f, 5)} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.7, -0.2], sudor: 1, parpadea: false }} brazoI={{ e: [-250, 120], m: [-150, -110], mano: 'abierta' }} brazoD={{ e: [250, 150], m: [290, 10], mano: 'abierta' }} /></Oficina><HojaCal x={905} y={1040} s={1.05} r={8} c="#e8303a"><g transform="translate(0,30)"><path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke="#c8c0d0" strokeWidth={14} strokeLinecap="round" /></g></HojaCal></Cam></Stage>;
  return <LaminaDoc tono="vino"><D /><Cam cx={540 - dx} cy={1090 - dy} s={ip(f, [36, 46, 96], [1.6, 1, 1.07])}><OvarioR x={540} y={1130} s={1.06} ojos="susto" boca="o" mira={[0.8, -0.4]} late={1} /><Reloj x={830} y={690} r={130} hora={9 + f / 14} ojos="sueño" /></Cam><Impacto x={540} y={1080} t={(f - 36) / 14} r={440} c="#fff27a" /><Callout x={330} y={1300} tx={430} ty={1600} t="Ovario" s={1.7} o={lin(f, [52, 57], [0, 1])} /></LaminaDoc>;
};
const P2: React.FC = () => { // Porque tu cerebro puso el óvulo en pausa.
  const f = useCurrentFrame(), h = ip(f, [30, 35], [0, 1]) - ip(f, [44, 52], [0, 0.4]), on = f > 33;
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1060, 1], [28, 540, 1060, 1.04], [40, 540, 1080, 1.16], [80, 540, 1080, 1.2]])}><SalaControl modo={on ? 0 : 1}><rect x={250} y={600} width={580} height={420} rx={40} fill="#0e2a3a" {...P} strokeWidth={18} /><rect x={282} y={632} width={516} height={356} rx={22} fill={on ? '#5a2a4a' : '#1f6a7a'} />
    <g transform={`translate(${on ? 540 : 400 + ((f * 7) % 280)},810)`}><OvuloP x={0} y={0} s={0.62} ojos={on ? 'susto' : 'feliz'} boca={on ? 'o' : 'grande'} patas corre={!on} /></g>{on && <g opacity={0.92}><rect x={690} y={660} width={24} height={76} rx={6} fill="#fff" /><rect x={732} y={660} width={24} height={76} rx={6} fill="#fff" /></g>}</SalaControl><rect x={-300} y={1420} width={1680} height={900} fill="#2a1a34" {...P} strokeWidth={16} /><BotonPausa x={690} y={1430} s={1.02} hunde={h} /><g transform={`translate(335,${1290 + h * 26}) scale(1.35)`}><Cerebro ojos={on ? 'enojo' : 'normal'} boca="plana" audifonos mira={[0.8, 0.4]} patas={1} /></g><g fill="none" strokeLinecap="round"><path d={`M450,1400 Q530,1270 ${660},${1370 + h * 48}`} stroke={INK} strokeWidth={60} /><path d={`M450,1400 Q530,1270 ${660},${1370 + h * 48}`} stroke="#7ed957" strokeWidth={40} /></g></Cam>{f > 33 && <Impacto x={680} y={1420} t={(f - 33) / 14} r={360} c="#ff8a8a" />}</Stage>;
};
const P3: React.FC = () => { // Cada mes, tu hipotálamo
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam {...camViaje(f, [[0, 540, 1040, 1], [16, 540, 1040, 1.05], [34, 565, 1050, 1.55]])}><CabezaPerfil x={520} y={1080} s={1.75} brillo={1} piel={ANA.piel} /></Cam><Callout x={551} y={1115} tx={540} ty={1570} t="Hipotálamo" s={1.8} o={lin(f, [14, 19], [0, 1])} /></LaminaDoc>;
};
const P4: React.FC = () => { // manda una señal por pulsos:
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1000} s={ip(f, [0, 53], [1.1, 1])}><HipofisisR x={540} y={860} s={1} brilla={0.5 + 0.5 * Math.sin(f / 3)} /><Ondas2 x={540} y={800} vel={1.5} /></Cam><Pulsos x={150} y={1540} w={780} h={150} n={5} t={lin(f, [2, 46], [0, 1])} titulo="GnRH" /></LaminaDoc>;
};
const P5: React.FC = () => { // ¡suelten el óvulo!
  const f = useCurrentFrame(), k = ip(f, [6, 26], [0, 1]);
  return <LaminaDoc tono="ambar"><D /><Cam cx={540} cy={1060} s={ip(f, [0, 43], [1, 1.1])}><Rayos o={0.3} /><OvarioR x={440} y={1270} s={0.96} suelta={k} dentro={false} ojos="feliz" boca="grande" mira={[0.6, -0.8]} /><OvuloP x={632 + k * 110} y={1184 - k * 380} s={0.62 + k * 0.45} r={k * 14} brazo="arriba" boca="grande" /></Cam><Impacto x={640} y={1180} t={(f - 6) / 14} r={330} c="#fff27a" /></LaminaDoc>;
};
const P6: React.FC = () => { // La señal llega a la hipófisis,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam {...camViaje(f, [[0, 540, 760, 1.3], [24, 540, 1080, 1], [54, 540, 1130, 1.1]])}><HipofisisR x={540} y={760} s={1.02} brilla={lin(f, [20, 32], [0, 1])} ojos={f > 24 ? 'feliz' : 'normal'} boca={f > 24 ? 'grande' : 'plana'} />{[0, 1, 2, 3, 4].map((i) => { const p = Math.min(1, Math.max(0, (f + 6 - i * 5) / 24)); return p > 0 && p < 1 ? <Hormona key={i} x={540 + Math.sin(i * 2) * 26} y={760 + p * 340} s={0.44} c="#7af0c0" seed={i} /> : null; })}</Cam><Callout x={700} y={1130} tx={640} ty={1590} t="Hipófisis" s={1.7} o={lin(f, [22, 27], [0, 1])} /></LaminaDoc>;
};
const P7: React.FC = () => { // y de ahí, al ovario.
  const f = useCurrentFrame(), t = ip(f, [2, 28], [0, 1], (u) => u);
  return <Stage colores={['#3a3a9a', '#0e0a2a']} bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 760, 1.35], [26, 560, 1130, 1.15], [32, 600, 1240, 1.4]])}><Rayos o={0.12} c="#a8b8ff" /><Silueta x={540} y={1130} s={0.92} t={t} /></Cam><Callout x={608} y={1144} tx={700} ty={800} t="Ovario" s={1.8} o={lin(f, [28, 32], [0, 1])} /></Stage>;
};
const P8: React.FC = () => { // Pero con mucho estrés
  const f = useCurrentFrame(), [dx] = shake(f, 7);
  return <Stage bokeh={false}><Cam cx={540 + dx} cy={1060} s={ip(f, [0, 41], [1.02, 1.18])}><Oficina mesaY={1480}><Flama x={470} y={860} s={0.8} cara={false} /><Flama x={620} y={850} s={0.7} cara={false} /><Persona r={ANA} x={540} y={1150} s={1.2} mov={susto(f, 3)} cabeza={{ boca: 'dientes', cejas: 'enojo', sudor: 1, mira: [Math.sin(f / 2), 0.2], parpadea: false }} brazoI={{ e: [-260, 60], m: [-160, -130], mano: 'abierta' }} brazoD={{ e: [260, 60], m: [160, -130], mano: 'abierta' }} /></Oficina><Papeles x={180} y={1530} n={Math.min(15, 5 + Math.floor(f / 3))} /><Papeles x={900} y={1530} n={Math.min(13, 3 + Math.floor(f / 3))} /></Cam></Stage>;
};
const P9: React.FC = () => { // sube el cortisol,
  const f = useCurrentFrame(), h = ip(f, [4, 32], [0.1, 1]);
  return <LaminaDoc tono="ambar"><D /><Cam cx={540} cy={1070} s={ip(f, [0, 37], [1, 1.07])}><Suprarrenal x={440} y={1270} s={2.1} ojos="susto" />{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 0.03 + i / 6) % 1); return <Hormona key={i} x={330 + (i % 3) * 110 + Math.sin(p * 6 + i) * 40} y={900 - p * 260} s={0.62} c="#ff7a3c" acc="casco" ojos="enojo" boca="grande" seed={i} />; })}<g transform="translate(890,1130)"><rect x={-62} y={-420} width={124} height={800} rx={62} fill="#fff" {...P} strokeWidth={15} /><rect x={-34} y={352 - h * 730} width={68} height={h * 730} rx={34} fill="#ff4a2a" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M62,${-330 + i * 120} h38`} stroke="#fff" strokeWidth={13} strokeLinecap="round" />)}</g></Cam><Callout x={880} y={1380} tx={800} ty={1630} t="Cortisol" s={1.8} o={lin(f, [6, 11], [0, 1])} /></LaminaDoc>;
};
const P10: React.FC = () => { // y esos pulsos se hacen más lentos.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1060} s={ip(f, [0, 78], [1, 1.05])}><Pulsos x={150} y={940} w={780} h={190} n={7} t={lin(f, [0, 30], [0, 1])} titulo="Tranquila" /><Pulsos x={150} y={1430} w={780} h={190} n={3} t={lin(f, [16, 64], [0, 1])} c="#ff8a5a" titulo="Con estrés" /><g transform={`translate(${lin(f, [16, 64], [170, 900])},1560) scale(0.5)`}><path d="M-150,40 Q-150,-20 -90,-20 L120,-20 Q180,-30 190,-90 Q250,-110 250,-50 Q250,40 160,40 Z" fill="#ffd890" {...P} strokeWidth={15} /><circle cx={-10} cy={-70} r={110} fill="#c87a4a" {...P} strokeWidth={17} /><path d="M-10,-70 q30,-20 44,14 q-4,54 -66,40 q-56,-34 -20,-90 q60,-50 110,8" stroke={INK} strokeWidth={13} fill="none" /><circle cx={214} cy={-70} r={12} fill={INK} /></g></Cam></LaminaDoc>;
};
const P11: React.FC = () => { // El óvulo se queda esperando,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 51], [1, 1.09])}><Parque camino={1540}><ParadaBus><OvuloP x={480} y={1190} s={1.12} ojos={f % 40 < 28 ? 'normal' : 'sueño'} boca="plana" mira={[f < 26 ? -0.9 : 0.8, 0.1]} patas sombrero /><MaletaO x={790} y={1290} s={0.95} /><Reloj x={800} y={860} r={110} hora={3 + f / 9} ojos="sueño" /></ParadaBus></Parque></Cam></Stage>;
};
const P12: React.FC = () => { // con la maleta lista.
  const f = useCurrentFrame();
  return <Stage colores={['#ff9ac0', '#5a1a4a']} bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1000, 1.7], [12, 540, 1080, 1.05], [43, 540, 1080, 1.13]])}><Rayos o={0.25} c="#fff" /><ellipse cx={540} cy={1470} rx={420} ry={50} fill="#000" opacity={0.25} /><OvuloP x={470} y={1080} s={1.7} ojos="feliz" boca="grande" maleta sombrero brazo="saluda" patas /></Cam></Stage>;
};
const P13: React.FC = () => { // Y como la regla suele llegar unas dos semanas
  const f = useCurrentFrame();
  return <Stage colores={['#5a6ad0', '#141438']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 72], [1, 1.05])}>{Array.from({ length: 14 }).map((_, i) => { const on = f > 14 + i * 3.2; return <g key={i} transform={`translate(${126 + (i % 7) * 138},${940 + Math.floor(i / 7) * 190}) scale(${on ? 0.42 + 0.1 * pop(f, 14 + i * 3.2) : 0.42})`}><HojaCal x={0} y={0} c={on ? '#ffb03a' : '#6a6a8a'}>{on && <path d="M-46,24 L-12,58 L52,-20" stroke="#3fae7a" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</HojaCal></g>; })}<g transform="translate(540,1420)"><Cifra x={0} y={60} texto="≈14 días" s={0.95 * pop(f, 44)} /></g><OvuloP x={200} y={690} s={0.56} brazo="saluda" /><Gotita x={890} y={690} s={1.4} c="#e8303a" /><path d="M330,680 L780,680 M740,640 L784,680 L740,720" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Cam></Stage>;
};
const P14: React.FC = () => { // después de ovular,
  const f = useCurrentFrame(), k = ip(f, [4, 30], [0, 1]);
  return <LaminaDoc tono="vino"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 37], [1.05, 1.12])}><path d="M1300,520 Q960,520 860,700 M1300,760 Q1040,760 960,860" stroke={INK} strokeWidth={20} fill="none" /><path d="M1400,470 Q900,470 800,700 L740,770 L830,790 L820,880 L900,850 L930,930 Q1000,800 1400,800 Z" fill="#f58aa4" {...P} strokeWidth={16} /><OvarioR x={420} y={1270} s={0.92} suelta={k} dentro={false} ojos="feliz" /><OvuloP x={604 + k * 230} y={1190 - k * 430} s={0.55} r={k * 200} brazo="arriba" /></Cam><Callout x={900} y={600} tx={620} ty={590} t="Trompa" s={1.6} o={lin(f, [10, 15], [0, 1])} /></LaminaDoc>;
};
const P15: React.FC = () => { // si el óvulo sale tarde,
  const f = useCurrentFrame(), x = ip(f, [0, 40], [120, 640], (u) => u);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 41], [1, 1.08])}><Parque camino={1540}><Reloj x={820} y={740} r={170} hora={11 + f / 20} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 260 - i * 20},${1080 + i * 90} l${-130 - (f * 9 + i * 50) % 90},0`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} />)}<OvuloP x={x} y={1240} s={1.15} r={9} ojos="susto" boca="grande" maleta sombrero corre patas /></Parque></Cam></Stage>;
};
const P16: React.FC = () => { // la regla también.
  const f = useCurrentFrame(), k = ip(f, [6, 26], [0, 1]);
  return <Stage colores={['#a83a6a', '#2a0a24']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 39], [1, 1.05])}><Rayos o={0.14} c="#ffb0d0" /><LineaDias y={900} ov={0.08} re={0.58} /><OvuloP x={90 + 0.08 * 900} y={730} s={0.5} /><Gotita x={90 + 0.58 * 900} y={735} s={1.35} c="#e8303a" /><LineaDias y={1400} ov={0.08 + 0.28 * k} re={0.58 + 0.28 * k} t={1} /><OvuloP x={90 + (0.08 + 0.28 * k) * 900} y={1230} s={0.5} ojos="susto" boca="o" /><Gotita x={90 + (0.58 + 0.28 * k) * 900} y={1235} s={1.35} c="#e8303a" ojos="susto" boca="o" />{[[162, 1010], [612, 1010]].map(([a, b], i) => <path key={i} d={`M${a},${b} Q${a + 20},${b + 80} ${a + 252 * k + 6},${b + 110}`} stroke="#ffd23f" strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray="30 30" opacity={k} />)}</Cam></Stage>;
};
const Regla: React.FC<{ a: number; b: number; f0: number }> = ({ a, b, f0 }) => { const f = useCurrentFrame(); return <g><rect x={70} y={1240} width={940} height={170} rx={24} fill="#ffd86a" {...P} strokeWidth={16} /><rect x={70 + 940 * a} y={1240} width={940 * (b - a)} height={170} fill="#5ad07a" {...P} strokeWidth={12} />{Array.from({ length: 41 }).map((_, i) => <path key={i} d={`M${90 + i * 22.5},1240 l0,${i % 5 ? 40 : 76}`} stroke={INK} strokeWidth={i % 5 ? 6 : 10} />)}<path d={`M${70 + 940 * b},1220 l-34,-64 l68,0 Z M${70 + 940 * a},1220 l-34,-64 l68,0 Z`} fill="#fff" {...P} strokeWidth={10} opacity={f >= f0 ? 1 : 1} /></g>; };
const P17: React.FC = () => { // Un ciclo normal dura entre veintiuno
  const f = useCurrentFrame();
  return <Stage colores={['#2a8a9a', '#0a2438']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 64], [1, 1.05])}><Rayos o={0.12} c="#c8fff0" /><Regla a={0.52} b={0.53 + 0.02 * lin(f, [30, 60], [0, 1])} f0={0} /><RuedaCiclo x={540} y={870} s={0.95 * (1 - ip(f, [36, 42], [0, 1]))} dia={(f * 0.7) % 28} /><Cifra x={540} y={1010} texto="21" s={1.75 * pop(f, 40)} /><Gotita x={180} y={820} s={1.5} c="#e8303a" /><OvuloP x={900} y={820} s={0.62} brazo="saluda" /></Cam></Stage>;
};
const P18: React.FC = () => { // y treinta y cinco días,
  const f = useCurrentFrame(), k = ip(f, [0, 18], [0, 1]);
  return <Stage colores={['#2a8a9a', '#0a2438']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 45], [1.05, 1.1])}><Rayos o={0.12} c="#c8fff0" /><Regla a={0.52} b={0.55 + 0.31 * k} f0={0} /><g><Cifra x={270} y={960} texto="21" s={1.1} /><path d="M430,890 L600,890 M566,856 L604,890 L566,924" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><Cifra x={790} y={980} texto="35" s={1.5 * pop(f, 4)} /></g><Cifra x={540} y={1590} texto="días" s={0.75} /></Cam></Stage>;
};
const P19: React.FC = () => { // así que unos días tarde no son drama.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 76], [1, 1.12])}><Sala piso={1560}><Sillon x={540} y={1100} w={900} c="#3a7a8a" /><Pers pantalon="#5a6a9a" r={ANH} x={450} y={1100} s={1.08} mov={rebote(f, 0.5, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: f % 60 > 30, mira: [0.3, 0] }} brazoI={{ e: [-240, 210], m: [-60, 250], mano: 'puño' }} brazoD={{ e: [240, 190], m: [100, 110], mano: 'puño' }} /><g transform="translate(572,1195)"><path d="M-70,-60 L70,-60 L56,60 Q0,84 -56,60 Z" fill="#ffd23f" {...P} strokeWidth={13} /><path d="M66,-34 Q124,-30 112,14 Q100,42 58,34" fill="none" stroke={INK} strokeWidth={17} />{[-26, 22].map((a) => <path key={a} d={`M${a},-84 q22,-30 0,-60 q-22,-30 0,-60`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(f / 6 + a)} />)}</g><OvuloP x={890} y={1200} s={0.72} ojos="feliz" boca="grande" sombrero patas /></Sala></Cam></Stage>;
};
const P20: React.FC = () => { // Pero si pudiera haber embarazo,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 55], [1, 1.07])}><Recamara hora={0.5} camaY={1540}><Pers pantalon="#e88ab0" r={ANP} x={350} y={1150} s={1.05} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.9, -0.9] }} {...pose('piensa', f)} /></Recamara><g transform={`scale(${1})`}><BurbujaSueno x={770} y={800} s={1.02 * pop(f, 6)} desdeX={500} desdeY={1050}><g /></BurbujaSueno>{f > 10 && <BebeEnvuelto x={770} y={800} s={0.78 * pop(f, 10)} />}</g></Cam></Stage>;
};
const P21: React.FC = () => { // hazte una prueba.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 36], [1, 1.1])}><Bano lavaboY={1660}><PruebaE x={690} y={1130} s={1.12 * pop(f, 2)} r={10 + Math.sin(f / 6) * 3} /><Pers r={ANP} pantalon="#5a6a9a" x={270} y={1150} s={0.92} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.9, 0] }} brazoI={{ e: [-200, 210], m: [-60, 190], mano: 'puño' }} brazoD={{ e: [230, 170], m: [330, 60], mano: 'señala', rot: 50 }} /></Bano></Cam></Stage>;
};
const P22: React.FC = () => { // Y si pasan tres meses sin regla,
  const f = useCurrentFrame();
  return <Stage colores={['#d06a3a', '#3a1424']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 61], [1, 1.06])}><Rayos o={0.14} /><g>{[0, 1, 2].map((i) => <HojaCal key={i} x={[250, 540, 830][i]} y={[900, 800, 900][i]} s={1.12 * pop(f, 6 + i * 9, 13, 230)} r={[-7, 0, 7][i]} c={['#e8453a', '#8a5ae0', '#3f8fe0'][i]}><path d="M-48,-30 L48,60 M48,-30 L-48,60" stroke="#e8303a" strokeWidth={22} strokeLinecap="round" transform={`scale(${pop(f, 14 + i * 9)})`} /></HojaCal>)}</g><Pers pantalon="#5a6a9a" r={ANH} x={540} y={1290} s={0.86} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, -0.9], sudor: 1 }} {...pose('encoge', f)} /></Cam></Stage>;
};
const P23: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 34], [1, 1.08])}><Consultorio piso={1500}><Pers pantalon="#3a4a6a" r={RAM} x={290} y={1060} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('señala', f)} /><Pers pantalon="#5a6a9a" r={ANH} x={810} y={1130} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.8, 0] }} /></Consultorio></Cam></Stage>;
};
const P24: React.FC = () => { // Tu ovario no te dejó plantada:
  const f = useCurrentFrame(), k = ip(f, [4, 24], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 62], [1.04, 1.12])}><Comedor mesaY={1450} hora={2}><Persona r={ANV} x={235} y={1170} s={1} cabeza={{ boca: k > 0.6 ? 'o' : 'plana', cejas: k > 0.6 ? 'arriba' : 'cansado', mira: [0.9, 0] }} brazoI={{ e: [-210, 200], m: [-60, 280], mano: 'puño' }} brazoD={{ e: [200, 220], m: [90, 270], mano: 'puño' }} /><OvarioP x={1300 - k * 600} y={1140} s={0.88} mono flores ojos="feliz" boca="grande" mira={[-0.8, 0]} /></Comedor></Cam></Stage>;
};
const P25: React.FC = () => { // tu cerebro le canceló la cita.
  const f = useCurrentFrame(), on = f > 28, [dx] = shake(f, on && f < 44 ? 10 : 0);
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1060, 1], [26, 540, 1060, 1.05], [60, 540, 1080, 1.1], [114, 540, 1080, 1.16]])}><g transform={`translate(${dx},0)`}><Comedor mesaY={1540} hora={2}><g transform={`translate(560,${915 + Math.sin(f / 5) * 8}) scale(1.4)`}><Cerebro ojos={on ? 'feliz' : 'enojo'} boca={on ? 'grande' : 'plana'} audifonos mira={[0, 0.8]} /></g><Persona r={ANV} x={240} y={1290} s={0.84} cabeza={{ boca: on ? 'dientes' : 'o', cejas: on ? 'enojo' : 'arriba', mira: [0.8, -0.6] }} {...pose(on ? 'jarras' : 'reposo', f)} /><OvarioP x={870} y={1290} s={0.78} mono ojos={on ? 'susto' : 'normal'} boca={on ? 'triste' : 'sonrisa'} mira={[-0.6, -0.8]} /></Comedor><g transform={`translate(545,1290) rotate(${on ? Math.sin(f / 4) * 4 : 0})`}><rect x={-120} y={-200} width={240} height={420} rx={36} fill="#2a2438" {...P} strokeWidth={15} /><rect x={-96} y={-160} width={192} height={340} rx={16} fill={on ? '#ffd0d8' : '#dff0fa'} />{on ? <path d="M-54,-50 L54,70 M54,-50 L-54,70" stroke="#e8303a" strokeWidth={34} strokeLinecap="round" transform={`scale(${pop(f, 28)})`} /> : <path d="M0,60 C-90,0 -60,-70 0,-30 C60,-70 90,0 0,60 Z" fill="#ff5a7a" {...P} strokeWidth={11} />}</g></g></Cam>{on && <Impacto x={545} y={1290} t={(f - 28) / 14} r={330} c="#ff9a9a" />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [96, P2, 'barrido'], [176, P3, 'zoom'], [216, P4, 'zoom'], [269, P5, 'destello'], [312, P6, 'empuje'], [366, P7, 'fundido'], [413, P8, 'barrido'], [454, P9, 'zoom'],
  [491, P10, 'barrido'], [569, P11, 'iris'], [620, P12, 'zoom'], [663, P13, 'barrido'], [735, P14, 'zoom'], [772, P15, 'barrido'], [813, P16, 'empuje'], [852, P17, 'destello'], [912, P18, 'fundido'],
  [958, P19, 'iris'], [1034, P20, 'barrido'], [1089, P21, 'zoom'], [1125, P22, 'empuje'], [1186, P23, 'barrido'], [1220, P24, 'iris'], [1282, P25, 'zoom'],
];
const CLAVES = ['regla', 'pausa', 'hipotálamo', 'pulsos', 'hipófisis', 'ovario', 'estrés', 'cortisol', 'lentos', 'maleta', 'semanas', 'tarde', 'también', 'veintiuno', 'treinta', 'drama', 'prueba', 'tres', 'médico', 'plantada', 'canceló'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
