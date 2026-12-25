/**
 * ¿Por qué ves lucecitas cuando te tallas los ojos? (2026-12-25, tarea diaria, de Navidad). Protagonista: Ana. Con la Dra. Lupe, Tito y Doña Chela.
 * Ciencia: fosfenos por presión; la presión activa las células de la retina; tallarse seguido y la córnea; destellos, manchas o cortina = oculista. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Consultorio, CalleNavidad, Sala, NocheNevada, Pino, LucesNavidad } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { Recamara, SalaControl } from '../../lib/Escenarios';
import { Parque, Bano } from '../../lib/Escenas2';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { CerebroReal } from '../../lib/Neuro';
import { OjoFrente } from '../../lib/Vista';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Flechota } from '../../lib/Piezas';
import { Palomita, Tache } from '../../lib/Cancer';
import { DefsO, DefsL, OjoReal, Grumo, Brillo, Lucecitas, Fosfenos, Foco, Puno, Retinita, CorneaLado } from '../../lib/Ojo';
import tiempos from './tiempos.json';

export const TOTAL = 1470;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'navideno', color: '#2f8a5a', colorS: '#1e6a42', color2: '#ffd23f', extras: ['aretes'] };
const ANAO = REPARTO.ana, LUPE = REPARTO.doctora;
const ANAP: Rasgos = { ...REPARTO.ana, ropa: 'playera', color: '#b8a0f0', colorS: '#9478d8', manga: 'larga', extras: [] };
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke">{t}</text>;
/** Brazos con los puños tallando los ojos */
const talla = (f: number, v = 1) => { const a = Math.sin(f * 0.8 * v) * 13, b = Math.cos(f * 0.8 * v) * 11; return { brazoI: { e: [-270, 90] as [number, number], m: [-74 + a, -196 + b] as [number, number], mano: 'puño' as const, rot: 20 }, brazoD: { e: [270, 90] as [number, number], m: [74 - a, -196 + b] as [number, number], mano: 'puño' as const, rot: -20 } }; };
const Dedo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <Puno x={x} y={y} s={s} c={ANAO.piel} cara={false} />;

const P1: React.FC = () => { // ¿Por qué ves lucecitas
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1010} s={ip(f, [0, 10, 34], [1.5, 1.12, 1.2])}><Sala piso={1500}><rect x={-400} y={-300} width={1880} height={2600} fill="#0a0620" opacity={0.45} /><Pers pantalon="#3f5aa8" r={ANA} x={540} y={1240} s={1.25} mov={rebote(f, 1.4, 0.4)} cabeza={{ boca: 'abierta', cejas: 'arriba', dormido: true }} {...talla(f)} /></Sala><Lucecitas cx={540} cy={970} rx={390} ry={400} n={14} s={1.1} /></Cam></Stage>;
};
const P2: React.FC = () => { // cuando te tallas los ojos?
  const f = useCurrentFrame(), k = 0.5 + 0.5 * Math.sin(f / 2.2);
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1120} s={ip(f, [0, 55], [1, 1.35])}><OjoFrente x={540} y={1140} s={1.25} entre={0.55 + 0.4 * k} iris={ANAO.iris} piel={ANAO.piel} pielS={ANAO.pielS} rayos={false} /><g transform={`translate(${Math.sin(f / 2.2) * 36},${Math.cos(f / 2.2) * 26})`}><Dedo x={360} y={1330} s={1.3} /></g></Cam><Lucecitas cx={540} cy={1080} rx={440} ry={480} n={12} s={1.25} o={0.65 + 0.35 * k} /></Stage>;
};
const P3: React.FC = () => { // Porque tu ojo no distingue
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsL /><Cam cx={540} cy={1070} s={ip(f, [0, 12, 47], [2.2, 0.98, 1.03])}><OjoReal cx={500} cy={1080} s={1} /><Ojitos x={510} y={1040} sep={86} r={58} tipo="normal" mira={[Math.sin(f / 5), 0]} /><Boquita x={510} y={1150} tipo="plana" w={60} /></Cam>{f > 8 && <Impacto x={500} y={1080} t={(f - 8) / 14} r={480} c="#fff27a" />}{[0, 1, 2].map((i) => <T key={i} x={[210, 860, 560][i]} y={[660, 640, 580][i]} t="?" k={150 * pop(f, 14 + i * 5)} c="#ffd23f" />)}</LaminaDoc>;
};
const P4: React.FC = () => { // entre la luz
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsL /><Cam cx={540} cy={1070} s={ip(f, [0, 23], [1.02, 1.08])}><OjoReal cx={760} cy={1150} s={0.72} luz={1} chispas={0.8} /><Foco x={ip(f, [0, 10], [0, 220])} y={920} s={0.8} r={-10} /></Cam></LaminaDoc>;
};
const P5: React.FC = () => { // y un empujón.
  const f = useCurrentFrame(), k = ip(f, [4, 12], [0, 1]) * (0.8 + 0.2 * Math.sin(f / 2)), [dx, dy] = f > 10 ? shake(f, 10) : [0, 0];
  return <LaminaDoc tono="vino"><DefsL /><Cam cx={540 + dx} cy={1070 + dy} s={ip(f, [0, 41], [1.02, 1.12])}><OjoReal cx={760} cy={1150} s={0.72} aplasta={k} chispas={k} /><Puno x={ip(f, [0, 10], [-160, 340]) + 16 * Math.sin(f / 2)} y={1150} s={1.05} /><Impacto x={470} y={1140} t={((f + 6) % 18) / 18} r={250} c="#ffd23f" /></Cam></LaminaDoc>;
};
const P6: React.FC = () => { // Al fondo del ojo está la retina:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsL /><Cam {...camViaje(f, [[0, 540, 1080, 0.95], [18, 540, 1080, 0.98], [48, 760, 1050, 2], [69, 770, 1040, 2.1]])}><OjoReal cx={480} cy={1080} s={1} luz={lin(f, [6, 14], [0, 1])} /></Cam><Callout x={601} y={907} tx={440} ty={760} t="Retina" s={2} o={lin(f, [44, 50], [0, 1])} /><Callout x={813} y={1054} tx={790} ty={1420} t="Nervio óptico" s={1.5} o={lin(f, [50, 56], [0, 1])} /></LaminaDoc>;
};
const P7: React.FC = () => { // una pantalla llena
  const f = useCurrentFrame();
  return <Stage colores={['#4a1a4a', '#0a0410']} bokeh={false}><DefsL /><Cam cx={540} cy={1060} s={ip(f, [0, 24], [1, 1.08])}><path d="M-60,-20 L130,-20 Q60,800 170,1500 L-60,1500 Z M1140,-20 L950,-20 Q1020,800 910,1500 L1140,1500 Z" fill="#c0203a" {...P} strokeWidth={11} /><path d="M170,600 Q540,540 910,600 L910,1220 Q540,1160 170,1220 Z" fill="#ffb0c4" {...P} strokeWidth={14} />{Array.from({ length: 70 }).map((_, i) => <circle key={i} cx={225 + (i % 14) * 48} cy={680 + Math.floor(i / 14) * 98 - 26 * Math.sin(((i % 14) / 13) * Math.PI)} r={18} fill={(i + Math.floor(f / 3)) % 3 ? '#e86a90' : '#fff27a'} stroke={INK} strokeWidth={4} />)}<path d="M540,1900 L190,600 L890,600 Z" fill="#fff6c0" opacity={0.22} />{Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={20 + i * 180} y={1420} width={150} height={180} rx={40} fill="#d8304a" {...P} strokeWidth={9} /><rect x={-60 + i * 200} y={1560} width={170} height={300} rx={44} fill="#a01a34" {...P} strokeWidth={9} /></g>)}</Cam></Stage>;
};
const P8: React.FC = () => { // de células que detectan luz
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsL /><Cam cx={540} cy={1080} s={ip(f, [0, 12, 58], [1.4, 1, 1.05])}><Retinita on={lin(f, [14, 26], [0, 0.7])} ojos={f > 18 ? 'feliz' : 'normal'} boca="grande" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 230},420 L${40 + i * 230},860`} stroke="#fff27a" strokeWidth={26} strokeLinecap="round" strokeDasharray="60 36" strokeDashoffset={-f * 9} opacity={0.75} />)}</Cam><Callout x={270} y={1080} tx={300} ty={1610} t="Bastón" s={1.5} o={lin(f, [20, 26], [0, 1])} /><Callout x={450} y={1120} tx={640} ty={1610} t="Cono" s={1.5} o={lin(f, [26, 32], [0, 1])} /></LaminaDoc>;
};
const P9: React.FC = () => { // y le avisan al cerebro.
  const f = useCurrentFrame(), d = 'M250,1500 C420,1640 640,1560 620,1340 Q610,1240 560,1180';
  return <LaminaDoc tono="noche"><DefsL /><Cam cx={540} cy={1070} s={ip(f, [0, 48], [1, 1.07])}><path d={d} fill="none" stroke={INK} strokeWidth={76} strokeLinecap="round" /><path d={d} fill="none" stroke="#f6c08a" strokeWidth={56} strokeLinecap="round" /><path d={d} fill="none" stroke="#fff27a" strokeWidth={26} strokeLinecap="round" strokeDasharray="60 70" strokeDashoffset={-f * 16} /><CerebroReal x={560} y={890} s={0.98} izq={f > 16 ? 'alerta' : 'normal'} der={f > 16 ? 'alerta' : 'normal'} /><OjoReal cx={230} cy={1470} s={0.42} chispas={1} /></Cam></LaminaDoc>;
};
const P10: React.FC = () => { // Cuando te tallas,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1030} s={ip(f, [0, 34], [1.02, 1.18])}><Oficina mesaY={1480}><Persona r={ANAO} x={540} y={1160} s={1.08} mov={rebote(f, 1.6, 0.4)} cabeza={{ boca: 'ondulada', cejas: 'cansado', dormido: true }} {...talla(f, 1.2)} /></Oficina></Cam></Stage>;
};
const P11: React.FC = () => { // aplastas el ojo
  const f = useCurrentFrame(), k = 0.5 - 0.5 * Math.cos(f / 3);
  return <LaminaDoc tono="petroleo"><DefsL /><Cam cx={540} cy={1070} s={ip(f, [0, 28], [1, 1.1])}><OjoReal cx={640} cy={1080} s={0.98} aplasta={0.3 + k * 1.1} chispas={k} /><Dedo x={90 + k * 80} y={1080} s={1.2} /><Ojitos x={680} y={1030} sep={80} r={54} tipo="susto" /><Boquita x={680} y={1150} tipo="o" w={60} /></Cam></LaminaDoc>;
};
const P12: React.FC = () => { // como pelota de gel.
  const f = useCurrentFrame(), k = 0.5 - 0.5 * Math.cos(f / 4);
  return <Stage colores={['#ff9a4a', '#6a1a3a']} bokeh={false}><DefsL /><Cam cx={540} cy={1080} s={ip(f, [0, 46], [1, 1.08])}><ellipse cx={540} cy={1500} rx={420} ry={50} fill="#000" opacity={0.3} /><g transform={`translate(540,1090) scale(${1 - 0.34 * k},${1 + 0.24 * k})`}><circle r={330} fill="url(#lz-gel)" {...P} strokeWidth={13} />{Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 420} cy={(rnd(i + 7) - 0.5) * 420} r={12 + rnd(i + 3) * 24} fill={['#fff', '#ff8ae0', '#fff27a'][i % 3]} opacity={0.65} />)}<path d="M-240,-110 Q-190,-240 -60,-276" fill="none" stroke="#fff" strokeWidth={32} strokeLinecap="round" opacity={0.9} /><Ojitos y={-20} sep={96} r={64} tipo="susto" /><Boquita y={110} tipo="o" w={70} /></g><Dedo x={110 + k * 105} y={1090} s={1.25} /><g transform="translate(1080,0) scale(-1,1)"><Dedo x={110 + k * 105} y={1090} s={1.25} /></g></Cam></Stage>;
};
const P13: React.FC = () => { // Esas células se activan,
  const f = useCurrentFrame(), [dx, dy] = shake(f, 12);
  return <LaminaDoc tono="noche"><DefsL /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 39], [1.02, 1.15])}><Retinita on={ip(f, [2, 10], [0, 1])} ojos="susto" boca="grande" />{[0, 1, 2, 3, 4, 5].map((i) => <Brillo key={i} x={100 + i * 180} y={620 + (i % 2) * 90} s={0.8 + 0.5 * Math.sin(f / 2 + i)} c={['#ffe23f', '#7affd9', '#ff8ae0'][i % 3]} />)}</Cam></LaminaDoc>;
};
const P14: React.FC = () => { // aunque todo esté oscuro.
  const f = useCurrentFrame(), k = ip(f, [4, 16], [0, 1]);
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1040} s={ip(f, [0, 53], [1.02, 1.14])}><Recamara tono={0.9} camaY={1420}><Pers pantalon="#3f5aa8" r={ANAP} x={540} y={1190} s={1.08} cabeza={{ boca: 'o', cejas: 'arriba', dormido: true }} {...talla(f)} /></Recamara><rect x={-400} y={-300} width={1880} height={2600} fill="#04020e" opacity={0.72 * k} /><Lucecitas cx={540} cy={990} rx={360} ry={360} n={13} s={1.05} o={k} /></Cam></Stage>;
};
const Jefe: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados'; boca?: 'sonrisa' | 'grande' | 'o' | 'plana' }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa' }) => <g transform={`translate(${x},${y}) scale(${s})`}><Cerebro ojos={ojos} boca={boca} audifonos patas={1} /></g>;
const P15: React.FC = () => { // Y tu cerebro no pregunta.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1050} s={ip(f, [0, 54], [1.02, 1.14])}><SalaControl modo={0}><Jefe x={540} y={1160 + Math.sin(f / 6) * 10} s={1.5} ojos="cerrados" boca="sonrisa" /></SalaControl></Cam><g transform={`translate(860,760) scale(${pop(f, 10)})`}><circle r={120} fill="#fff" {...P} strokeWidth={10} /><T x={0} y={48} t="?" k={150} c="#ffd23f" /><Tache x={60} y={70} s={1.3} /></g></Stage>;
};
const P16: React.FC = () => { // Si llega la señal,
  const f = useCurrentFrame(), d = 'M-60,700 C300,620 260,1100 560,1060 S820,1240 1140,1180', p = lin(f, [0, 25], [0, 1]);
  return <LaminaDoc tono="vino"><DefsL />{[0, 1, 2].map((k) => <g key={k} transform={`translate(0,${-150 + k * 210})`} opacity={k === 1 ? 1 : 0.5}><path d={d} fill="none" stroke={INK} strokeWidth={96} /><path d={d} fill="none" stroke="#f6c08a" strokeWidth={74} /><path d={d} fill="none" stroke="#fff0c8" strokeWidth={14} transform="translate(0,-20)" opacity={0.8} />{Array.from({ length: 1 }).map((_, i) => <path key={i} d={d} fill="none" stroke="#fff27a" strokeWidth={40} strokeLinecap="round" strokeDasharray="160 1500" strokeDashoffset={-p * 1300 + k * 160} />)}</g>)}<g transform={`translate(${60 + p * 860},${900 + Math.sin(p * 6) * 130})`}><Brillo x={0} y={0} s={2.4} /><Ojitos y={-6} sep={22} r={16} tipo="feliz" piel="#fff" /><Boquita y={22} tipo="grande" w={16} /></g></LaminaDoc>;
};
const P17: React.FC = () => { // dice: ¡es luz!
  const f = useCurrentFrame(), on = f > 16;
  return <Stage colores={on ? ['#ffc83a', '#a83a1a'] : ['#3a2a5a', '#0a0618']} bokeh={false}><DefsL />{on && Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,800 L400,-700 L680,-700 Z" fill="#fff" opacity={0.25} transform={`rotate(${i * 30 + f * 2},540,800)`} />)}<Cam cx={540} cy={1050} s={ip(f, [14, 22], [1, 1.1])}><Foco x={540} y={760} s={0.95} on={on} /><Jefe x={540} y={1330} s={1.45} ojos={on ? 'feliz' : 'normal'} boca={on ? 'grande' : 'plana'} />{on && <Impacto x={540} y={780} t={(f - 16) / 14} r={480} c="#fff" />}</Cam></Stage>;
};
const P18: React.FC = () => { // Y te monta un show navideño gratis.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1060} s={ip(f, [0, 75], [1.12, 1])}><CalleNavidad suelo={1500}>{[-1, 1].map((g) => <path key={g} d={`M${540 + g * 460},300 L${540 + g * (120 + Math.sin(f / 9 + g) * 160)},1560 L${540 + g * (-120 + Math.sin(f / 9 + g) * 160)},1560 Z`} fill={g > 0 ? '#ff8ae0' : '#7affd9'} opacity={0.28} />)}<Pino x={170} y={1500} s={1.3} luces /><Pino x={910} y={1500} s={1.3} luces /><LucesNavidad x0={-40} y0={560} x1={1120} y1={560} n={16} caida={130} /><ellipse cx={540} cy={1590} rx={330} ry={70} fill="#ffd23f" {...P} strokeWidth={10} /><g transform={`translate(0,${-Math.abs(Math.sin(f / 4)) * 50}) rotate(${Math.sin(f / 4) * 6},540,1300)`}><Jefe x={540} y={1290} s={1.35} ojos="feliz" boca="grande" /><path d="M430,1100 L560,900 L650,1090 Q540,1050 430,1100 Z" fill="#e8303a" {...P} strokeWidth={10} /><circle cx={562} cy={896} r={34} fill="#fff" {...P} strokeWidth={8} /><path d="M414,1112 Q540,1060 664,1102" fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M414,1112 Q540,1060 664,1102" fill="none" stroke="#fff" strokeWidth={42} strokeLinecap="round" /></g></CalleNavidad><Lucecitas cx={540} cy={1080} rx={400} ry={440} n={10} s={0.95} /></Cam></Stage>;
};
const P19: React.FC = () => { // Se llaman fosfenos.
  const f = useCurrentFrame();
  return <Stage colores={['#1a1040', '#020108']} bokeh={false}><DefsL /><Cam cx={540} cy={1080} s={ip(f, [0, 50], [0.8, 1.15])}><Fosfenos /></Cam><g transform={`translate(540,1100) scale(${pop(f, 14)})`}><rect x={-360} y={-100} width={720} height={180} rx={60} fill="#1a1040" fillOpacity={0.9} {...P} stroke="#fff27a" strokeWidth={10} /><T x={0} y={34} t="Fosfenos" k={120} c="#fff27a" /></g></Stage>;
};
const P20: React.FC = () => { // Pero no abuses.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1030} s={ip(f, [0, 10, 37], [1.4, 1.1, 1.16])}><Consultorio><Persona r={LUPE} x={540} y={1130} s={1.08} cabeza={{ boca: 'plana', cejas: 'enojo' }} brazoI={{ e: [-230, 200], m: [-180, 370] }} brazoD={{ e: [270, 120], m: [250 + Math.sin(f / 2.4) * 34, -90], mano: 'señala' }} /><rect x={-400} y={1520} width={1880} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /></Consultorio></Cam></Stage>;
};
const P21: React.FC = () => { // Tallarte fuerte y seguido
  const f = useCurrentFrame(), [dx, dy] = shake(f, 3);
  return <Stage bokeh={false}><DefsL /><Cam cx={540 + dx} cy={1030 + dy} s={ip(f, [0, 45], [1.05, 1.3])}><Bano lavaboY={2300}><Pers pantalon="#3f5aa8" r={ANAP} x={540} y={1160} s={1.12} mov={rebote(f, 1.2, 0.4)} cabeza={{ boca: 'dientes', cejas: 'enojo', dormido: true, sudor: 1, rubor: 1 }} {...talla(f, 1.9)} /></Bano>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${[300, 780, 260, 820][i]},${[830, 830, 1000, 1000][i]} l${i % 2 ? 70 : -70},${i < 2 ? -50 : 0}`} stroke="#ff5a3a" strokeWidth={22} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 1.5 + i)} />)}</Cam></Stage>;
};
const P22: React.FC = () => { // puede adelgazar tu córnea
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsL /><DefsO /><Cam {...camViaje(f, [[0, 560, 1080, 1], [22, 420, 1080, 1.35], [44, 420, 1080, 1.4]])}><CorneaLado x={600} y={1080} cono={ip(f, [10, 40], [0, 0.6])} ojos="susto" boca="o" /></Cam><Callout x={385} y={960} tx={450} ty={600} t="Córnea" s={1.9} o={lin(f, [4, 10], [0, 1])} /></LaminaDoc>;
};
const P23: React.FC = () => { // y deformarla.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsL /><DefsO /><CorneaLado x={570} y={740} s={0.78} /><CorneaLado x={570} y={1360} s={0.78} cono={ip(f, [0, 16], [0.3, 1])} ojos="susto" boca="triste" /><Palomita x={900} y={560} s={1.5 * pop(f, 4)} /><Tache x={900} y={1180} s={1.5 * pop(f, 12)} /></LaminaDoc>;
};
const P24: React.FC = () => { // ¿Te pican?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1040} s={ip(f, [0, 29], [1.1, 1.25])}><Parque>{Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`translate(${((rnd(i) * 1100 + f * 5) % 1100)},${620 + rnd(i + 4) * 700 + Math.sin(f / 5 + i) * 22})`}><circle r={20} fill="#ffd23f" {...P} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={Math.cos(k * 1.05) * 24} cy={Math.sin(k * 1.05) * 24} r={6} fill="#ffb02a" stroke={INK} strokeWidth={3} />)}</g>)}<Pers pantalon="#3f5aa8" r={REPARTO.nino} x={540} y={1190} s={1.05} cabeza={{ boca: 'ondulada', cejas: 'preocupado', rubor: 1, parpado: 0.35, mira: [0, 0.5] }} brazoI={{ e: [-280, 120], m: [-190, -110], mano: 'abierta', rot: 30 }} brazoD={{ e: [280, 120], m: [190, -110], mano: 'abierta', rot: -30 }} /></Parque></Cam></Stage>;
};
const P25: React.FC = () => { // Mejor un trapo frío.
  const f = useCurrentFrame(), y = ip(f, [2, 14], [600, 985]);
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1040} s={ip(f, [0, 46], [1.08, 1.2])}><NocheNevada suelo={1400}><Pers pantalon="#3f5aa8" r={ANA} x={540} y={1190} s={1.05} cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: true, rubor: 1 }} {...pose('pulgar', f)} /></NocheNevada><g transform={`translate(540,${y})`}><path d="M-190,-52 Q0,-74 190,-52 L196,44 Q0,24 -196,44 Z" fill="#8ad8ff" {...P} strokeWidth={10} /><path d="M-164,-26 Q0,-46 164,-26 M-168,14 Q0,-6 168,14" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} />{[-110, 0, 110].map((q) => <path key={q} d={`M${q},-34 l0,60 M${q - 26},-20 l52,32 M${q + 26},-20 l-52,32`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}</g>{[0, 1, 2].map((i) => { const p = ((f + i * 12) % 36) / 36; return <circle key={i} cx={360 + i * 180} cy={900 - p * 160} r={20 + p * 40} fill="#dff6ff" opacity={0.5 * (1 - p)} />; })}</Cam></Stage>;
};
const Vista: React.FC<{ children?: React.ReactNode }> = ({ children }) => <Stage bokeh={false}><DefsL /><DefsO /><Cam cx={540} cy={1060} s={1.04}><Parque /></Cam>{children}<path d="M-20,-20 L1100,-20 L1100,1940 L-20,1940 Z M-10,1080 A550,640 0 0 0 1090,1080 A550,640 0 0 0 -10,1080 Z" fillRule="evenodd" fill="#0a0610" opacity={0.82} /></Stage>;
const P26: React.FC = () => { // Y si ves destellos sin tallarte,
  const f = useCurrentFrame();
  return <Vista>{[0, 1, 2, 3, 4].map((i) => (f + i * 5) % 20 < 11 && <Brillo key={i} x={[170, 230, 880, 790, 520][i]} y={[1010, 1300, 900, 1350, 700][i]} s={2.1 + (i % 2)} c="#fff" />)}{f % 24 < 7 && <path d="M900,640 L800,860 L890,870 L770,1130" fill="none" stroke="#fff" strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />}</Vista>;
};
const P27: React.FC = () => { // muchas manchas nuevas
  const f = useCurrentFrame();
  return <Vista>{Array.from({ length: 14 }).map((_, i) => <Grumo key={i} x={190 + rnd(i) * 700 + Math.sin(f / 9 + i) * 30} y={680 + rnd(i + 8) * 760 + f * 0.8} s={(0.7 + rnd(i + 3) * 0.7) * pop(f, i * 2)} r={rnd(i) * 180} seed={i} cara={i % 3 === 0} />)}</Vista>;
};
const P28: React.FC = () => { // o una cortina oscura,
  const f = useCurrentFrame(), k = ip(f, [2, 38], [0, 1]);
  return <Vista><g transform={`translate(${(k - 1) * 760},0)`}><path d={`M-60,300 L700,300 ${Array.from({ length: 11 }).map((_, i) => `Q${740 + (i % 2 ? -60 : 40) + Math.sin(f / 5 + i) * 14},${400 + i * 170} 700,${470 + i * 170}`).join(' ')} L-60,2300 Z`} fill="#1a0e2a" {...P} strokeWidth={14} />{[80, 240, 400, 560].map((x) => <path key={x} d={`M${x},320 Q${x + 34},1000 ${x},2300`} fill="none" stroke="#3a2456" strokeWidth={30} />)}</g></Vista>;
};
const P29: React.FC = () => { // ve al oculista hoy mismo.
  const f = useCurrentFrame();
  return <Stage colores={['#2a8a9a', '#062a3a']} bokeh={false}><DefsL /><Cam cx={540} cy={1050} s={ip(f, [0, 65], [1, 1.1])}><rect x={-400} y={1440} width={1880} height={900} fill="#0e4a5a" {...P} strokeWidth={10} /><g transform="translate(540,740)"><rect x={-190} y={-210} width={380} height={440} rx={26} fill="#fff" {...P} strokeWidth={11} />{[[1, 62], [2, 46], [3, 34], [4, 26]].map(([n, q], r) => Array.from({ length: n }).map((_, i) => <path key={r + '-' + i} d="M0,30 C-46,-4 -30,-42 0,-16 C30,-42 46,-4 0,30 Z" fill={INK} transform={`translate(${(i - (n - 1) / 2) * q * 2.1},${-150 + r * 100}) scale(${q / 40}) rotate(${(i * 90 + r * 90) % 360})`} />))}</g><Persona r={LUPE} x={225} y={1180} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0.2] }} brazoI={{ e: [-230, 200], m: [-180, 370] }} brazoD={{ e: [250, 150], m: [330, 20], mano: 'puño' }} /><Persona r={ANAO} x={840} y={1190} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpadea: false, mira: [-0.8, 0] }} brazoI={{ e: [-220, 210], m: [-60, 240], mano: 'puño' }} brazoD={{ e: [220, 210], m: [60, 240], mano: 'puño' }} /><path d="M548,1180 L790,960 L880,1070 Z" fill="#fff6a0" opacity={0.45 + 0.1 * Math.sin(f / 3)} /><g transform="translate(530,1180) rotate(-36)"><rect x={-90} y={-24} width={150} height={48} rx={18} fill="#3a3a4a" {...P} strokeWidth={8} /><circle cx={64} r={30} fill="#fff27a" {...P} strokeWidth={8} /></g><rect x={-400} y={1500} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={10} /></Cam></Stage>;
};
const P30: React.FC = () => { // Tus ojos ya traen luces de Navidad…
  const f = useCurrentFrame(), C = ['#ff5a5a', '#7ed957', '#ffd23f', '#6ec8ff'];
  return <Stage bokeh={false}><DefsL /><Cam cx={540} cy={1010} s={ip(f, [0, 69], [1.12, 1.35])}><CalleNavidad suelo={1500}><Persona r={ANA} x={540} y={1230} s={1.2} mov={rebote(f, 0.8, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba', parpadea: false }} {...pose('jarras', f)} /><LucesNavidad x0={385} y0={840} x1={695} y1={840} n={7} caida={-60} /></CalleNavidad>{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 76},990)`}><circle r={104} fill={C[(Math.floor(f / 6) + (g > 0 ? 1 : 0)) % 4]} opacity={0.4} filter="url(#lz-bl)" /><Brillo x={g * 48} y={-54} s={0.75 + 0.3 * Math.sin(f / 3 + g)} c={C[(Math.floor(f / 6) + (g > 0 ? 1 : 0)) % 4]} /><Brillo x={-g * 14} y={58} s={0.5 + 0.25 * Math.sin(f / 4 + g)} c="#fff" /></g>)}</Cam></Stage>;
};
const P31: React.FC = () => { // pero no las prendas a golpes.
  const f = useCurrentFrame(), g = f > 30, [dx, dy] = f > 28 && f < 46 ? shake(f, 16) : [0, 0];
  return <Stage bokeh={false}><DefsL /><Cam cx={540 + dx} cy={1050 + dy} s={ip(f, [0, 108], [1.02, 1.12])}><Sala piso={1500}><g transform={`rotate(${g ? 5 * Math.exp(-(f - 30) / 14) * Math.sin(f / 2) : 0},770,1560)`}><Pino x={770} y={1570} s={2.1} luces={g} nieve={false} /><Ojitos x={770} y={1190} sep={52} r={36} tipo={g ? 'susto' : 'normal'} piel="#2f7a5a" /><Boquita x={770} y={1270} tipo={g ? 'o' : 'plana'} w={44} /></g><Pers pantalon="#3f5aa8" r={ANA} x={280} y={1180} s={0.98} mov={g ? susto(f, 30) : undefined} cabeza={g ? { boca: 'culpable', cejas: 'preocupado', sudor: 1, mira: [0.8, -0.1] } : { boca: 'dientes', cejas: 'enojo', mira: [0.9, 0] }} brazoI={{ e: [-240, 190], m: [-190, 350], mano: 'puño' }} brazoD={g ? { e: [230, 170], m: [190, -20], mano: 'abierta', rot: 20 } : { e: [ip(f, [18, 29], [250, 230]), 90], m: [ip(f, [18, 29], [130, 390]), ip(f, [18, 29], [-60, 60])], mano: 'puño' }} /></Sala>{f > 28 && <Impacto x={660} y={1230} t={(f - 28) / 16} r={330} c="#fff27a" />}{g && <Lucecitas cx={770} cy={1050} rx={230} ry={320} n={9} s={0.75} />}</Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [34, P2, 'zoom'], [89, P3, 'zoom'], [136, P4, 'barrido'], [159, P5, 'barrido'], [200, P6, 'fundido'], [269, P7, 'iris'], [293, P8, 'zoom'], [351, P9, 'empuje'], [399, P10, 'barrido'],
  [433, P11, 'zoom'], [461, P12, 'barrido'], [507, P13, 'destello'], [546, P14, 'fundido'], [599, P15, 'zoom'], [653, P16, 'fundido'], [680, P17, 'iris'], [722, P18, 'destello'], [797, P19, 'zoom'], [847, P20, 'barrido'],
  [884, P21, 'fundido'], [929, P22, 'zoom'], [974, P23, 'fundido'], [1008, P24, 'barrido'], [1037, P25, 'empuje'], [1083, P26, 'destello'], [1145, P27, 'fundido'], [1181, P28, 'fundido'], [1227, P29, 'iris'], [1292, P30, 'barrido'], [1361, P31, 'fundido'],
];
const CLAVES = ['lucecitas', 'tallas', 'distingue', 'luz', 'empujón.', 'retina:', 'pantalla', 'células', 'cerebro.', 'aplastas', 'gel.', 'activan,', 'oscuro.', 'pregunta.', 'señal,', 'navideño', 'fosfenos.', 'abuses.', 'fuerte', 'córnea', 'deformarla.', 'pican?', 'frío.', 'destellos', 'manchas', 'cortina', 'oculista', 'Navidad…', 'golpes.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
