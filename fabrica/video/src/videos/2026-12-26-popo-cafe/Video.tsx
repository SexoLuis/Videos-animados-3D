/**
 * ¿Por qué tu popó es café? (2026-12-26, tarea diaria). Protagonista: Don Chema (jubilado). Con Doña Rosa y la Dra. Lupe.
 * Ciencia: glóbulos rojos (110-120 días) → bilirrubina → bilis → bacterias → estercobilina; verde, roja, negra o blanca (Mayo Clinic, Cleveland Clinic). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto, salto } from '../../lib/Reparto';
import { Consultorio, Playa, Posada } from '../../lib/Invierno';
import { Cocina, Laboratorio } from '../../lib/Lugares';
import { Comedor } from '../../lib/Escenarios';
import { Bacteria } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { FondoTejido, ColonMarco } from '../../lib/Vientre';
import { HojaCal, Gotita, Pers } from '../../lib/Piezas';
import { DefsF, PopoP, Azulejo, TazaFrente, TazaCorte, ColonTunel } from '../../lib/Flota';
import { DefsPg, Globito, Moleculin, HigadoReal, Macro, OllaC, GorroChef, Betabel, Espinaca, Cubeta, Barra, Caballete, Campana } from '../../lib/Pigmento';
import tiempos from './tiempos.json';

export const TOTAL = 1392;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHE: Rasgos = { ...REPARTO.abuelo, ropa: 'albornoz', color: '#3f7fb8', colorS: '#2c5f90', color2: '#f4f1ea', extras: [] };
const CHF: Rasgos = { ...REPARTO.abuelo, ropa: 'navideno', color: '#2f8a5a', colorS: '#1f6a42', color2: '#ffd23f' };
const ROS: Rasgos = { ...REPARTO.abuela, ropa: 'navideno', color: '#c8283a', colorS: '#981a2a', color2: '#ffd23f', extras: ['perlas'] };
const LUP = REPARTO.doctora;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Defs: React.FC = () => <><DefsF /><DefsPg /></>;
const BIL = '#ffd23f', EST = '#a05a2c';
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
/** Baño con excusado al frente y Don Chema detrás */
const BanoC: React.FC<{ c1?: string; c2?: string; children?: React.ReactNode; enTaza?: React.ReactNode }> = ({ c1, c2, children, enTaza }) => <g><Azulejo c1={c1} c2={c2} /><rect x={-400} y={1560} width={1880} height={900} fill="#c8d8e0" {...P} /><g transform="translate(110,1010)"><rect x={-60} y={-60} width={120} height={120} rx={20} fill="#c8ccd8" {...P} /><rect x={-50} y={-10} width={100} height={130} fill="#fff" {...P} /></g>{children}<TazaFrente x={540} y={1390} s={1.1} tanque={false}>{enTaza}</TazaFrente></g>;
const Vaso: React.FC<{ children?: React.ReactNode }> = ({ children }) => { const f = useCurrentFrame(); return <LaminaDoc tono="vino"><Defs /><path d="M-100,640 Q300,560 600,640 T1300,620 L1300,1560 Q900,1640 500,1560 T-100,1580 Z" fill="#a81e34" {...P} strokeWidth={14} /><path d="M-100,700 Q300,620 600,700 T1300,680 L1300,1500 Q900,1580 500,1500 T-100,1520 Z" fill="#6a0e20" {...P} strokeWidth={8} />{Array.from({ length: 9 }).map((_, i) => <g key={i}><ellipse cx={((i * 160 - f * 1) % 1400 + 1400) % 1400 - 100} cy={655} rx={46} ry={17} fill="#e86a78" stroke={INK} strokeWidth={5} /><ellipse cx={((i * 160 - f * 1) % 1400 + 1400) % 1400 - 100} cy={1545} rx={46} ry={17} fill="#e86a78" stroke={INK} strokeWidth={5} /></g>)}{children}</LaminaDoc>; };

const P1: React.FC = () => { // ¿Por qué tu popó es café?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam {...camViaje(f, [[0, 540, 900, 1.5], [8, 540, 1010, 1.12], [22, 540, 1080, 1.1], [40, 540, 1330, 2.5], [57, 540, 1330, 2.7]])}>
    <BanoC enTaza={<PopoP x={0} y={-42 + Math.sin(f / 4) * 4} s={0.62} ojos="feliz" />}><Persona r={CHE} x={540} y={1010} s={1.02} mov={susto(f, 2)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.95], parpadea: false }} brazoI={{ e: [-280, 150], m: [-120, 10], mano: 'puño' }} brazoD={{ e: [290, 130], m: [270, -60], mano: 'abierta' }} /></BanoC></Cam></Stage>;
};
const P2: React.FC = () => { // Porque la pintan tus glóbulos rojos…
  const f = useCurrentFrame(), k = ip(f, [6, 58], [0, 1], (t) => t), id = 'pin';
  return <Stage colores={['#3a9ab8', '#0a2a48']} bokeh={false}><Defs /><defs><clipPath id={id}><rect x={0} y={1420 - k * 760} width={1080} height={900} /></clipPath></defs><Cam cx={540} cy={1060} s={ip(f, [0, 12, 74], [1.3, 1, 1.07])}>
    <rect x={-300} y={1390} width={1700} height={900} fill="#e8d8b8" {...P} strokeWidth={12} />{[180, 900, 520].map((a, i) => <ellipse key={a} cx={a} cy={1470 + i * 40} rx={70} ry={20} fill="#8a4a22" opacity={0.7} />)}
    <PopoP x={540} y={1100} s={1.95} c="#f2ece0" ojos="normal" boca="o" mira={[0, 0.6]} /><g clipPath={`url(#${id})`}><PopoP x={540} y={1100} s={1.95} ojos="normal" boca="o" mira={[0, 0.6]} /></g>
    <g transform="translate(150,1180)"><Globito x={0} y={0} s={0.92} brazo="pinta" viejo patas /></g><g transform="translate(930,960) scale(-1,1)"><Globito x={0} y={0} s={0.8} brazo="pinta" viejo patas seed={2} /></g></Cam></Stage>;
};
const P3: React.FC = () => { // jubilados.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1070} s={ip(f, [0, 8, 48], [0.8, 1.04, 1.12])}><Playa horizonte={1050}><g transform="translate(540,1330)"><path d="M-330,150 L330,150 L400,-20" fill="none" stroke={INK} strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" /><path d="M-330,150 L330,150 L400,-20" fill="none" stroke="#ff8a5a" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /></g><Globito x={540} y={1160 + Math.sin(f / 6) * 8} s={1.75} viejo ojos="feliz" boca="grande" brazo="saluda" /></Playa></Cam><Impacto x={540} y={1130} t={f / 14} r={420} c="#ffd23f" /></Stage>;
};
const P4: React.FC = () => { // Cada glóbulo rojo trabaja
  const f = useCurrentFrame();
  return <Vaso><Cam cx={540} cy={1080} s={ip(f, [0, 46], [1.02, 1.1])}>{[[-150, 900, 0.95], [170, 1290, 1.05], [440, 900, 1.05], [780, 1300, 1], [980, 890, 0.9], [-420, 1260, 0.95]].map(([x, y, s], i) => <Globito key={i} x={x + f * 5} y={y + Math.sin(f / 4 + i) * 18} s={s} r={Math.sin(f / 6 + i) * 9} casco caja seed={i} ojos={i % 2 ? 'normal' : 'feliz'} mira={[0.8, 0]} />)}</Cam></Vaso>;
};
const P5: React.FC = () => { // unos cuatro meses.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 41], [1, 1.06])}>{[1, 2, 3, 4].map((n, i) => <HojaCal key={n} x={[300, 780, 300, 780][i]} y={[760, 760, 1130, 1130][i]} s={1.28 * pop(f, 1 + i * 6)} r={[-5, 4, 4, -4][i]} c={['#e8453a', '#3f7fe0', '#2f9a5a', '#e89a2a'][i]}><T x={4} y={56} t={String(n)} k={170} c="#ffd23f" /></HojaCal>)}<T x={540} y={1560} t="≈ 120 días" k={110} o={lin(f, [18, 24], [0, 1])} /></Cam></LaminaDoc>;
};
const P6: React.FC = () => { // Cuando se gasta,
  const f = useCurrentFrame();
  return <Vaso><Cam cx={540} cy={1080} s={ip(f, [0, 30], [1.05, 1.2])}><Globito x={540} y={1100 + Math.sin(f / 5) * 8} s={2.1} viejo gasta={lin(f, [0, 14], [0.2, 1])} ojos="sueño" boca="triste" /></Cam></Vaso>;
};
const P7: React.FC = () => { // tu cuerpo lo desarma,
  const f = useCurrentFrame(), k = ip(f, [10, 32], [0, 1]), [dx, dy] = shake(f, f > 8 ? 5 : 0);
  const trozo = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  return <LaminaDoc tono="noche"><Defs /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 10, 40], [1.3, 1, 1.05])}><Macro x={330} y={960} s={1.05} ojos="normal" boca="grande" mira={[0.8, 0.5]} gira={40 + Math.sin(f / 1.6) * 24} />{trozo.map(([a, b], i) => <g key={i} transform={`translate(${730 + a * k * 85},${1270 + b * k * 105}) rotate(${a * b * k * 34})`}><path d={`M0,0 L${a * 150},0 A150,150 0 0 ${a * b > 0 ? 1 : 0} 0,${b * 150} Z`} fill="url(#pg-gl)" {...P} strokeWidth={10} /><path d={`M${a * 34},${b * 84} L${a * 84},${b * 34}`} stroke="#ffb0a8" strokeWidth={13} strokeLinecap="round" /></g>)}{k > 0.2 && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${730 + Math.cos(i * 1.26 + 0.5) * k * 235},${1270 + Math.sin(i * 1.26 + 0.5) * k * 230}) rotate(${f * 8})`}><circle r={24} fill="#c8d0e0" {...P} strokeWidth={8} /><circle r={9} fill={INK} /></g>)}</Cam><Callout x={230} y={1120} tx={260} ty={1590} t="Macrófago" s={1.7} o={lin(f, [8, 14], [0, 1])} /></LaminaDoc>;
};
const P8: React.FC = () => { // y queda un pigmento amarillo:
  const f = useCurrentFrame(), k = ip(f, [8, 34], [0, 1]);
  return <Stage colores={['#6a3a8a', '#140824']} bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 55], [1, 1.12])}><Rayos o={0.3 * k} /><ellipse cx={540} cy={1080} rx={430 * k + 60} ry={360 * k + 60} fill="#ffd23f" opacity={0.6} filter="url(#pg-bl)" />{[0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.05 + 0.3, q = 250 + k * 240; return <path key={i} d="M-60,-20 Q-20,-70 50,-40 L64,30 Q0,60 -50,40 Z" fill="#c02030" {...P} strokeWidth={9} transform={`translate(${540 + Math.cos(a) * q},${1080 + Math.sin(a) * q}) rotate(${i * 60 + f * 3})`} opacity={1 - k * 0.45} />; })}<Gotita x={540} y={1060 + Math.sin(f / 5) * 10} s={0.6 + k * 2.5} c={BIL} ojos={k > 0.7 ? 'feliz' : 'cerrados'} boca={k > 0.7 ? 'grande' : 'plana'} /></Cam></Stage>;
};
const P9: React.FC = () => { // la bilirrubina.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 9, 40], [1.7, 1, 1.05])}><ellipse cx={540} cy={1020} rx={430} ry={260} fill="#ffd23f" opacity={0.4} filter="url(#pg-bl)" /><Moleculin x={540} y={1020} s={1.36} c={BIL} /></Cam><T x={540} y={1540} t="Bilirrubina" k={120} c="#ffe27a" o={lin(f, [5, 10], [0, 1])} /></LaminaDoc>;
};
const P10: React.FC = () => { // El hígado la manda al intestino,
  const f = useCurrentFrame();
  if (f < 14) return <Stage bokeh={false}><Defs /><Cam {...camViaje(f, [[0, 540, 1000, 1.1], [14, 500, 1300, 4.4]])}><Cocina barraY={1500}><Persona r={CHF} x={540} y={1040} s={1.1} cabeza={{ boca: 'sonrisa', mira: [0, 0.8] }} /></Cocina></Cam><rect width={1080} height={1920} fill="#a84038" opacity={lin(f, [8, 14], [0, 1])} /></Stage>;
  const p = ip(f, [20, 50], [0, 1], (t) => t);
  return <Stage bokeh={false}><FondoTejido /><Defs /><Cam cx={540} cy={1080} s={ip(f, [14, 26], [1.4, 1])}><HigadoReal x={510} y={840} s={1.08} gota={1} ojos="feliz" boca="grande" mira={[0.3, 0.8]} /><path d="M-100,1510 Q300,1430 585,1470 T1200,1500" fill="none" stroke={INK} strokeWidth={196} /><path d="M-100,1510 Q300,1430 585,1470 T1200,1500" fill="none" stroke="#f0907a" strokeWidth={172} /><path d="M-100,1490 Q300,1410 585,1450 T1200,1480" fill="none" stroke="#ffc8b0" strokeWidth={30} opacity={0.7} strokeDasharray="60 46" /><Moleculin x={586} y={1130 + p * 330} s={0.34} c={BIL} brazos={false} /></Cam><Callout x={190} y={1000} tx={200} ty={1290} t="Hígado" s={1.7} o={lin(f, [18, 23], [0, 1])} /><Callout x={300} y={1470} tx={330} ty={1625} t="Intestino" s={1.5} o={lin(f, [30, 35], [0, 1])} /></Stage>;
};
const P11: React.FC = () => { // mezclada con la bilis.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 46], [1, 1.08])}><path d="M150,700 L150,1180 Q150,1520 540,1520 Q930,1520 930,1180 L930,700" fill="#fff" fillOpacity={0.12} stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={`M164,${960} Q340,${930 + Math.sin(f / 4) * 20} 540,960 T916,960 L916,1180 Q916,1506 540,1506 Q164,1506 164,1180 Z`} fill="url(#pg-ve)" opacity={0.95} /><path d="M200,740 L200,1180" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.6} /><g transform={`rotate(${Math.sin(f / 4) * 10},540,1200)`}><Moleculin x={540} y={1170} s={1.0} c={BIL} ojos="feliz" boca="o" r={Math.sin(f / 3) * 12} /></g>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={230 + i * 124} cy={1440 - ((f * 6 + i * 90) % 440)} r={13 + (i % 3) * 7} fill="#e8ffa0" stroke={INK} strokeWidth={5} opacity={0.85} />)}<path d={`M540,440 L540,${ip(f, [0, 8], [460, 950])}`} stroke={INK} strokeWidth={84} strokeLinecap="round" /><path d={`M540,440 L540,${ip(f, [0, 8], [460, 950])}`} stroke="#9ad04a" strokeWidth={62} strokeLinecap="round" /></Cam><Callout x={800} y={1360} tx={700} ty={1610} t="Bilis" s={1.8} o={lin(f, [10, 15], [0, 1])} /></LaminaDoc>;
};
const COL = ['#7ed957', '#6ec8ff', '#ff8ac0', '#b07aff', '#ff9a4a'];
const P12: React.FC = () => { // Ahí la esperan tus bacterias,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 48], [1.3, 1.02])}><ColonTunel>{[[130, 1080, 0.95], [370, 1130, 0.85], [720, 1130, 0.85], [950, 1080, 0.95], [210, 1330, 1.25], [540, 1370, 1.4], [870, 1330, 1.25]].map(([x, y, s], i) => <Bacteria key={i} x={x} y={y} s={s} c={COL[i % 5]} seed={i} baila={1.1} boca="grande" ojos="feliz" />)}<Moleculin x={ip(f, [2, 26], [-250, 540])} y={820} s={0.72} c={BIL} ojos="susto" boca="o" /></ColonTunel></Cam></Stage>;
};
const P13: React.FC = () => { // y se ponen a cocinar.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 46], [1, 1.1])}><ColonTunel>{[[190, 930, 1.35, 0], [890, 930, 1.35, 2], [540, 850, 1.3, 1]].map(([x, y, s, i]) => <g key={i}><Bacteria x={x} y={y} s={s} c={COL[i + 1]} seed={i} baila={0.6} boca="grande" /><GorroChef x={x} y={y - 66 * s + Math.sin(f / 4 + i) * 6} s={s * 0.8} r={Math.sin(f / 5 + i) * 6} /></g>)}<OllaC x={540} y={1220} s={1.2} k={ip(f, [4, 44], [0, 1])} /><g transform={`rotate(${Math.sin(f / 3) * 16},540,1190)`}><path d="M560,1180 L700,840" stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d="M560,1180 L700,840" stroke="#d89a5a" strokeWidth={20} strokeLinecap="round" /></g></ColonTunel></Cam></Stage>;
};
const P14: React.FC = () => { // ¿El resultado?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 37], [1, 1.12])}><Laboratorio mesa={false}><Persona r={LUP} x={540} y={960} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.8] }} brazoI={{ e: [-290, 180], m: [-250, 320], mano: 'puño' }} brazoD={{ e: [290, 160], m: [230, 100], mano: 'puño' }} /><rect x={-300} y={1460} width={1700} height={900} fill="#e8303a" {...P} strokeWidth={13} /><Campana x={540} y={1450} s={0.96} abre={ip(f, [24, 37], [0, 0.3])}><ellipse cy={-20} rx={260} ry={60} fill="#ffd23f" opacity={lin(f, [24, 34], [0, 0.9])} filter="url(#pg-bl)" /></Campana></Laboratorio></Cam></Stage>;
};
const P15: React.FC = () => { // Estercobilina:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 9, 38], [1.8, 1, 1.05])}><Rayos o={0.2} /><ellipse cx={540} cy={1040} rx={430} ry={260} fill="#ffb04a" opacity={0.5} filter="url(#pg-bl)" /><Moleculin x={540} y={1050} s={1.34} c={EST} artista /></Cam><Impacto x={540} y={1040} t={f / 14} r={430} c="#ffd23f" /><T x={540} y={1550} t="Estercobilina" k={112} c="#ffc890" o={lin(f, [5, 10], [0, 1])} /></LaminaDoc>;
};
const P16: React.FC = () => { // el pintor oficial del color café.
  const f = useCurrentFrame(), k = ip(f, [6, 56], [0, 1], (t) => t), w = Math.sin(f / 2.5);
  return <Stage bokeh={false}><Defs /><defs><clipPath id="lz"><rect x={-230} y={-260} width={460 * k} height={470} /></clipPath></defs><Cam cx={540} cy={1080} s={ip(f, [0, 73], [1, 1.09])}><rect x={-400} y={-300} width={1880} height={2600} fill="#e0b070" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-300} width={76} height={2600} fill="#fff" opacity={0.12} />)}<rect x={-400} y={1500} width={1880} height={900} fill="#8a5030" {...P} strokeWidth={12} />{[['#ffd23f', 90, 600], ['#e88a3a', 330, 560], ['#a05a2c', 800, 540]].map(([c, a, b], i) => <g key={i} transform={`translate(${a},${b}) rotate(${i * 5 - 4})`}><rect x={-80} y={-60} width={160} height={150} fill="#fffaf0" {...P} strokeWidth={10} /><circle cx={0} cy={16} r={44} fill={c as string} {...P} /></g>)}
    <Caballete x={740} y={1060} s={0.98}><PopoP x={0} y={-10} s={1.0} c="#fffaf0" cara={false} /><g clipPath="url(#lz)"><PopoP x={0} y={-10} s={1.0} /></g></Caballete><Moleculin x={300} y={1250} s={0.72} c={EST} artista mira={[0.8, -0.3]} boca="sonrisa" />
    <g transform={`translate(${520 + k * 270 + w * 14},${1080 + w * 80}) rotate(-40)`}><rect x={-13} y={0} width={26} height={230} rx={12} fill="#e8303a" {...P} strokeWidth={8} /><rect x={-22} y={-30} width={44} height={46} rx={6} fill="#c8d0e0" {...P} strokeWidth={8} /><path d="M-26,-30 L26,-30 L16,-104 Q0,-124 -16,-104 Z" fill="#7a3e1a" {...P} strokeWidth={8} /></g></Cam></Stage>;
};
const P17: React.FC = () => { // ¿Te salió verde?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam {...camViaje(f, [[0, 540, 1080, 1], [14, 540, 1100, 1.05], [35, 540, 1110, 1.1]])}><BanoC c1="#b87a9a" c2="#c88aaa" enTaza={<PopoP x={0} y={-52} s={0.78 * pop(f, 2)} c="#5ab83a" ojos="normal" boca="o" />}><Persona r={CHE} x={540} y={960} s={0.96} mov={susto(f, 3)} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [0, 0.95], parpadea: false, sudor: 1 }} brazoI={{ e: [-290, 40], m: [-160, -190], mano: 'abierta', rot: 30 }} brazoD={{ e: [290, 40], m: [160, -190], mano: 'abierta', rot: -30 }} /></BanoC></Cam></Stage>;
};
const P18: React.FC = () => { // Quizá pasó con demasiada prisa,
  const f = useCurrentFrame(), x = ip(f, [0, 52], [330, 700], (t) => t);
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={1.04} r={-3}><ColonTunel>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${((i * 260 - f * 62) % 1600 + 1600) % 1600 - 200},${740 + (i % 6) * 120} l${170 + (i % 3) * 60},0`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.65} />)}<Moleculin x={((1500 - f * 32) % 1900) - 200} y={1340} s={0.6} c={EST} artista ojos="susto" boca="o" /><g transform={`translate(${x},${1030 - Math.abs(Math.sin(f / 3)) * 26}) rotate(12)`}><rect x={-230} y={196} width={460} height={34} rx={17} fill="#ff5a4a" {...P} strokeWidth={10} />{[-140, 140].map((a) => <g key={a} transform={`translate(${a},250) rotate(${f * 40})`}><circle r={34} fill="#ffd23f" {...P} strokeWidth={9} /><path d="M-20,0 L20,0" stroke={INK} strokeWidth={7} /></g>)}<PopoP x={0} y={40} s={1.12} c="#5ab83a" ojos="feliz" boca="grande" lentes /></g></ColonTunel></Cam></Stage>;
};
const P19: React.FC = () => { // o fueron las espinacas.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1, 1.1])}><Cocina barraY={1420}>{[[220, 1140, 0.95, -12], [860, 1140, 0.95, 12], [540, 1060, 1.3, 0]].map(([a, b, s, r], i) => <Espinaca key={i} x={a} y={b - Math.abs(Math.sin(f / 4 + i)) * 40} s={s * pop(f, i * 4)} r={r + Math.sin(f / 5 + i) * 7} c={['#2f8a3a', '#4ab04a', '#3aa04a'][i]} />)}</Cocina></Cam></Stage>;
};
const P20: React.FC = () => { // ¿Roja?
  const f = useCurrentFrame(), [dx, dy] = shake(f, f < 12 ? 10 : 0);
  return <Stage bokeh={false}><Defs /><Cam cx={540 + dx} cy={1060 + dy} s={ip(f, [0, 7, 30], [2, 1.05, 1.12])}><TazaCorte nivel={1220}><PopoP x={540} y={1090} s={1.7} c="#d02a4a" ojos="susto" boca="o" /></TazaCorte></Cam></Stage>;
};
const P21: React.FC = () => { // Acuérdate del betabel
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 10, 36], [1.3, 1, 1.06])}><Comedor mesaY={1460} hora={1}><path d="M540,300 L180,1500 L900,1500 Z" fill="#fff6c0" opacity={0.28} /><ellipse cx={540} cy={1480} rx={360} ry={60} fill="#fff6c0" opacity={0.6} /><Betabel x={540} y={1150} s={1.02} ojos="normal" boca="sonrisa" mira={[Math.sin(f / 4), -0.4]} /></Comedor></Cam></Stage>;
};
const P22: React.FC = () => { // de la ensalada navideña.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 47], [1.02, 1.12])}><Posada><Persona r={ROS} x={540} y={1010} s={1.05} mov={rebote(f, 0.6, 0.4)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.6] }} brazoI={{ e: [-290, 200], m: [-270, 320], mano: 'puño' }} brazoD={{ e: [290, 200], m: [270, 320], mano: 'puño' }} /><g transform="translate(540,1400)">{[[-190, -40, '#b02060'], [-110, -90, '#f08a2a'], [-20, -110, '#b02060'], [70, -100, '#ffe8a0'], [160, -60, '#b02060'], [-60, -40, '#ffe8a0'], [40, -40, '#d83a7a'], [110, -20, '#f08a2a'], [-140, -10, '#d83a7a']].map(([a, b, c], i) => <g key={i} transform={`translate(${a},${(b as number) + Math.sin(f / 5 + i) * 3})`}><circle r={56} fill={c as string} {...P} strokeWidth={9} /><circle r={30} fill="none" stroke="#fff" strokeWidth={7} opacity={0.45} /></g>)}{[-150, -50, 60, 150].map((a, i) => <ellipse key={a} cx={a} cy={-96 - (i % 2) * 30} rx={14} ry={22} fill="#e8c080" {...P} strokeWidth={5} transform={`rotate(${i * 40},${a},-90)`} />)}<path d="M-300,-20 Q-280,200 0,210 Q280,200 300,-20 Z" fill="#3f9ad0" {...P} strokeWidth={13} /><path d="M-250,60 q40,-50 80,0 t80,0 t80,0 t80,0 t80,0 t80,0" fill="none" stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" /></g></Posada></Cam></Stage>;
};
const P23: React.FC = () => { // Pero si sale negra como chapopote,
  const f = useCurrentFrame();
  return <Stage colores={['#c87a2a', '#2a1006']} bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 65], [1, 1.1])}><rect x={-300} y={1440} width={1700} height={900} fill="#4a4a5a" {...P} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-120 + i * 340} y={1600} width={190} height={34} rx={8} fill="#ffd23f" />)}<Cubeta x={270} y={1190} s={1.15} /><PopoP x={760} y={1200} s={1.35} c="#26222e" ojos="normal" boca="triste" /><path d={`M560,1500 Q600,1440 720,1450 Q860,1420 950,1470 Q1020,1520 900,1545 Q700,1570 560,1500 Z`} fill="#16121c" {...P} strokeWidth={9} />{f > 30 && <g transform={`translate(760,770) scale(${pop(f, 30) * 1.2})`}><path d="M0,-130 L140,110 L-140,110 Z" fill="#ffd23f" {...P} strokeWidth={15} /><T x={0} y={88} t="!" k={170} c="#e8303a" /></g>}</Cam></Stage>;
};
const P24: React.FC = () => { // con sangre,
  const f = useCurrentFrame(), a = 0.5 + 0.5 * Math.sin(f / 2);
  return <Stage colores={[mix('#a81a2a', '#e83a3a', a), '#2a0408']} bokeh={false}><Defs /><Rayos c="#ff8a7a" o={0.3} /><Cam cx={540} cy={1080} s={ip(f, [0, 8, 30], [0.7, 1.05, 1.1])}><Gotita x={540} y={1080} s={3.7} c="#e8202e" ojos="susto" boca="o" /><Gotita x={190} y={1330} s={1.3} c="#e8202e" cara={false} /><Gotita x={900} y={900} s={1.3} c="#e8202e" cara={false} /></Cam></Stage>;
};
const P25: React.FC = () => { // o blanca como plastilina,
  const f = useCurrentFrame();
  return <Stage colores={['#4a8ac8', '#0c1e40']} bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 53], [1, 1.09])}><rect x={-300} y={1420} width={1700} height={900} fill="#e8b878" {...P} strokeWidth={12} /><PopoP x={540} y={1130} s={1.75} c="#f4f0e6" ojos="normal" boca="triste" />{[[200, 1530, -8, '#ff6a6a'], [540, 1560, 3, '#f4f0e6'], [880, 1525, 8, '#7ed957'], [160, 760, 14, '#ffd23f'], [920, 760, -14, '#6ec8ff']].map(([x, y, r, c], i) => <Barra key={i} x={x as number} y={(y as number) + (i > 2 ? Math.sin(f / 6 + i) * 16 : 0)} r={r as number} s={0.95 * pop(f, i * 4)} c={c as string} />)}</Cam></Stage>;
};
const P26: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 38], [1.02, 1.12])}><Consultorio><Pers pantalon="#5a4a3a" r={REPARTO.abuelo} x={790} y={1080} s={0.86} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.8, 0] }} brazoI={{ e: [-210, 200], m: [-60, 250], mano: 'puño' }} brazoD={{ e: [210, 200], m: [60, 250], mano: 'puño' }} /><Pers pantalon="#3a5a6a" r={LUP} x={300} y={1060} s={0.94} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('pulgar', f)} /></Consultorio></Cam></Stage>;
};
const P27: React.FC = () => { // Así que antes de jalarle…
  const f = useCurrentFrame(), [dx] = shake(f, f > 26 ? 4 : 0);
  return <Stage bokeh={false}><Defs /><Cam cx={540 + dx} cy={1060} s={ip(f, [0, 52], [1, 1.22])}><Azulejo c1="#4a9a8a" c2="#5aac9c" /><Globito x={300} y={ip(f, [6, 20], [1100, 800])} s={0.95} viejo brazo="saluda" boca="grande" /><rect x={60} y={1010} width={960} height={900} rx={70} fill="url(#fl-ce)" {...P} strokeWidth={15} /><rect x={10} y={910} width={1060} height={130} rx={50} fill="#fff" {...P} strokeWidth={15} /><path d="M130,1110 L130,1560" stroke="#fff" strokeWidth={32} strokeLinecap="round" /><g transform={`rotate(${ip(f, [26, 40], [0, 9])},340,1220)`}><rect x={330} y={1180} width={420} height={80} rx={40} fill="url(#pg-ac)" {...P} strokeWidth={13} /><circle cx={340} cy={1220} r={66} fill="url(#pg-ac)" {...P} strokeWidth={13} /></g>
    <g transform={`translate(${ip(f, [2, 20], [420, 0])},${ip(f, [2, 20], [-200, 0]) + (f > 26 ? 12 : 0)})`}><path d="M1300,700 Q1000,860 800,1080" fill="none" stroke={INK} strokeWidth={196} strokeLinecap="round" /><path d="M1300,700 Q1000,860 800,1080" fill="none" stroke="#3f7fb8" strokeWidth={170} strokeLinecap="round" /><path d="M860,980 L910,1050" stroke="#f4f1ea" strokeWidth={50} strokeLinecap="round" /><ellipse cx={760} cy={1120} rx={118} ry={98} fill="#f0c8a0" {...P} strokeWidth={13} transform="rotate(-38,760,1120)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${680 + i * 44},${1150 + i * 14} Q${620 + i * 46},${1160 + i * 8} ${626 + i * 44},${1216}`} fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${680 + i * 44},${1150 + i * 14} Q${620 + i * 46},${1160 + i * 8} ${626 + i * 44},${1216}`} fill="none" stroke="#f0c8a0" strokeWidth={42} strokeLinecap="round" />)}</g></Cam></Stage>;
};
const P28: React.FC = () => { // despídete con respeto:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 48], [1.02, 1.12])}><BanoC enTaza={<PopoP x={0} y={-50} s={0.72} ojos="feliz" boca="sonrisa" />}><Persona r={CHE} x={540} y={1030} s={0.94} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, 0.9] }} brazoI={{ e: [-240, 200], m: [20, 150], mano: 'abierta', rot: 80 }} brazoD={{ e: [300, 10], m: [150, -240], mano: 'abierta', rot: -60 }} /><g transform="translate(650,775)"><path d="M0,0 q34,30 14,64 q-34,0 -14,-64" fill="#6ec8ff" {...P} strokeWidth={5} opacity={lin(f, [10, 14], [0, 1])} transform={`translate(-50,${ip(f, [12, 40], [0, 90])})`} /></g></BanoC></Cam></Stage>;
};
const P29: React.FC = () => { // ahí van tus jubilados.
  const f = useCurrentFrame(), v = Math.sin(f / 7);
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1070} s={ip(f, [0, 100], [1.12, 1.0])}><TazaCorte nivel={1270}><g transform={`translate(${540 + Math.sin(f / 16) * 60},${1200 + v * 18}) rotate(${v * 5})`}><Globito x={-250} y={-60} s={0.72} viejo brazo="saluda" boca="grande" /><Globito x={250} y={-60} s={0.72} viejo brazo="saluda" boca="grande" seed={2} /><g transform="translate(0,-250)"><Globito x={0} y={0} s={0.8} viejo brazo="saluda" boca="grande" seed={4} mira={[0, 0]} /></g><PopoP x={0} y={70} s={1.3} anillo ojos="feliz" boca="grande" /></g></TazaCorte></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [57, P2, 'zoom'], [129, P3, 'destello'], [166, P4, 'zoom'], [212, P5, 'barrido'], [253, P6, 'fundido'], [283, P7, 'barrido'], [323, P8, 'destello'], [378, P9, 'zoom'], [418, P10, 'fundido'], [468, P11, 'empuje'],
  [514, P12, 'zoom'], [562, P13, 'barrido'], [608, P14, 'iris'], [645, P15, 'destello'], [683, P16, 'barrido'], [756, P17, 'iris'], [791, P18, 'zoom'], [843, P19, 'barrido'], [893, P20, 'destello'], [920, P21, 'barrido'],
  [956, P22, 'fundido'], [1003, P23, 'empuje'], [1068, P24, 'zoom'], [1096, P25, 'barrido'], [1150, P26, 'fundido'], [1188, P27, 'zoom'], [1242, P28, 'fundido'], [1291, P29, 'iris'],
];
const CLAVES = ['café?', 'pintan', 'jubilados.', 'cuatro', 'gasta,', 'desarma,', 'amarillo:', 'bilirrubina.', 'hígado', 'bilis.', 'bacterias,', 'cocinar.', 'resultado?', 'Estercobilina:', 'pintor', 'verde?', 'prisa,', 'espinacas.', 'Roja?', 'betabel', 'negra', 'sangre,', 'blanca', 'médico.', 'respeto:'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
