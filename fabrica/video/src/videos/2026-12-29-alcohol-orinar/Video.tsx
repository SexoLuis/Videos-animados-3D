/**
 * ¿Por qué el alcohol te hace orinar tanto? (2026-12-29, segunda tanda). Protagonista: Leo (con la vasopresina-guardia, los riñones, la vejiga, Kevin, la Dra. Lupe y el Dr. Ramiro).
 * Ciencia: el alcohol frena la vasopresina → el riñón deja de regresar agua a la sangre → más orina. «Romper el sello» es mito. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Posada, NocheNevada } from '../../lib/Invierno';
import { Laboratorio, Oficina } from '../../lib/Lugares';
import { Bano, Lupa } from '../../lib/Escenas2';
import { Recamara, Reloj, SalaControl } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Flama, Flechota } from '../../lib/Piezas';
import { Cerebro } from '../../lib/Cuerpo';
import { Cifra } from '../../lib/Utileria';
import { Megafono, DefsV } from '../../lib/Vientre';
import { DefsE, RinonReal } from '../../lib/Espuma';
import { DefsS, Copa, Etanol, Disco } from '../../lib/Sidra';
import { Grifo, DefsS as DefsSl } from '../../lib/Saliva';
import { HipofisisR, DefsOv } from '../../lib/Ovulo';
import { DefsT, SentadoTaza, PuertaB } from '../../lib/Trono';
import { DefsF, VejigaP } from '../../lib/Fontaneria';
import { DefsH } from '../../lib/Chile';
import { FrascoO, DefsOb, Fuegos } from '../../lib/Obra';
import { ProhibeL } from '../../lib/Labio';
import { DefsBr, VasoG, Presa, TuboCol, VejigaR, SelloL, PasitaP, VasoA, VeloB, Caseta, Aguita } from '../../lib/Brindis';
import tiempos from './tiempos.json';

export const TOTAL = 1377;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const LE: Rasgos = { ...R.leo, ropa: 'saco', color: '#6a3ad0', colorS: '#4a22a0', color2: '#ffd23f', accesorio: '#ffd23f', extras: [] };
const LC: Rasgos = { ...R.leo, extras: [] };
const VA: Rasgos = { ...R.deportista, ropa: 'vestido', color: '#e8306a', colorS: '#b01a4a', color2: '#ffd23f', manga: 'ninguna', extras: ['aros'] };
const D: React.FC = () => <><DefsBr /><DefsV /><DefsE /><DefsS /><DefsSl /><DefsOv /><DefsT /><DefsF /><DefsH /><DefsOb /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const APRIETA = { brazoI: { e: [-240, 220] as [number, number], m: [-36, 400] as [number, number], mano: 'puño' as const }, brazoD: { e: [240, 220] as [number, number], m: [36, 410] as [number, number], mano: 'puño' as const } };
const CONCOPA = { brazoI: { e: [-250, 190] as [number, number], m: [-178, 330] as [number, number], mano: 'puño' as const }, brazoD: { e: [280, 130] as [number, number], m: [270, -40] as [number, number], mano: 'puño' as const } };
const Riñones: React.FC<{ y: number; s?: number; ojos?: 'feliz' | 'susto' | 'normal' | 'enojo'; boca?: 'sonrisa' | 'grande' | 'o'; dx?: number }> = ({ y, s = 0.72, ojos = 'normal', boca = 'sonrisa', dx = 270 }) => <><RinonReal x={540 - dx} y={y} s={s} ojos={ojos} boca={boca} entero /><RinonReal x={540 + dx} y={y} s={s} volteado ojos={ojos} boca={boca} entero /></>;

const P1: F = () => { // ¿Por qué el alcohol te hace orinar tanto?
  const f = useCurrentFrame(), z = f >= 25, [dx] = shake(f, 9);
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [8, 25], [1010, 1330])} s={ip(f, [0, 14, 25], [1.05, 1.12, 2])}><Posada piso={1560}><Persona r={LE} x={520} y={1080} s={1.12} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.7, -0.2] }} {...CONCOPA} mov={rebote(f, 1.4, 0.8)} /><Copa x={830} y={900} s={0.6} r={8} /></Posada></Cam></Stage>;
  return <L tono="vino" s0={1.02} s1={1.12} d={52}><g transform={`translate(${dx * lin(f, [44, 66], [0, 1])},0)`}><VejigaR x={540} y={1080} s={1.12} nivel={ip(f, [25, 58], [0.1, 0.96])} hincha={lin(f, [34, 66], [0, 1])} ojos="susto" boca={f > 42 ? 'grande' : 'o'} /></g><Impacto x={540} y={1080} t={(f - 25) / 16} r={560} c="#fff27a" /></L>;
};
const P2: F = () => { // Porque emborracha al guardia
  const f = useCurrentFrame();
  return <S d={44} s0={0.98} s1={1.1} cy={1080}><Disco><Copa x={210} y={1150} s={0.8} r={-6} caras /><VasoG x={600} y={1190} s={1.45} borracho boca="grande" brazos="copa" />{[0, 1, 2].map((i) => <Etanol key={i} x={180 + i * 330} y={800 + Math.sin(f / 5 + i * 2) * 30} s={0.95} seed={i} />)}</Disco></S>;
};
const P3: F = () => { // que cuida tu agua.
  const f = useCurrentFrame();
  return <S d={42} s0={1} s1={1.08} cy={1120}><Presa abre={ip(f, [6, 26], [0, 1])}><VasoG x={540} y={880} s={0.95} borracho duerme={f > 20} boca="bostezo" brazos="firme" /></Presa></S>;
};
const P4: F = () => { // Ese guardia es una hormona:
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={ip(f, [0, 40], [900, 1090])} s={ip(f, [0, 40], [0.95, 1.12])}><HipofisisR x={540} y={760} s={1} brilla={lin(f, [14, 26], [0, 1])} ojos="feliz" boca="grande" /><VasoG x={540} y={1180 + ip(f, [22, 46], [0, 300])} s={0.62 * pop(f, 20)} brazos="saluda" ojos="feliz" /></Cam><Callout x={390} y={1130} tx={340} ty={1440} t="Hipófisis" s={1.6} o={lin(f, [18, 24], [0, 1])} /></LaminaDoc>;
};
const P5: F = () => { // la vasopresina.
  const f = useCurrentFrame();
  return <S d={42} s0={0.95} s1={1.1} cy={1080} c={['#3a6ae0', '#0a1240']}><g opacity={0.35} transform={`rotate(${f * 0.7},540,1060)`}>{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M540,1060 L470,-700 L610,-700 Z" fill="#8ad4ff" transform={`rotate(${i * 25.7},540,1060)`} />)}</g><VasoG x={540} y={1110 + salto(f, 2, 120).dy} s={1.75} brazos="saluda" ojos="feliz" boca="grande" /></S>;
};
const P6: F = () => { // Su trabajo es gritarle a tus riñones:
  const f = useCurrentFrame();
  return <L tono="petroleo" d={64}><VasoG x={540} y={850} s={0.92} ojos="enojo" boca="grande" brazos="firme" /><Megafono x={400} y={1010} s={1.05} r={118} /><Megafono x={690} y={1010} s={1.05} r={62} /><Riñones y={1420} s={0.72} ojos={f > 20 ? 'susto' : 'normal'} boca="o" /></L>;
};
const P7: F = () => { // ¡no tiren el agua!
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 45], [1.12, 1])}><TuboCol guarda={1} /></Cam><Callout x={870} y={1330} tx={800} ty={1590} t="Sangre" s={1.6} /><Callout x={580} y={843} tx={600} ty={650} t="Agua de vuelta" s={1.3} o={lin(f, [6, 12], [0, 1])} /></Stage>;
};
const P8: F = () => { // Pero llegan las copas del brindis,
  const f = useCurrentFrame(), k = ip(f, [8, 20], [170, 0]);
  return <S d={52} s0={1} s1={1.1} cy={1060}><Posada piso={1580}><Pers r={LE} x={230} y={1150} s={0.92} pantalon="#22284a" cabeza={{ boca: 'grande', mira: [0.8, -0.4] }} {...CONCOPA} mov={rebote(f, 1.2, 0.7)} /><Pers r={VA} x={850} y={1150} s={0.92} pantalon="#e8b088" cabeza={{ boca: 'grande', mira: [-0.8, -0.4] }} brazoI={{ e: [-280, 130], m: [-250, -40], mano: 'puño' }} brazoD={pose('jarras').brazoD} mov={rebote(f + 6, 1.2, 0.7)} /><Copa x={478 - k} y={960} s={0.5} r={14} /><Copa x={612 + k} y={960} s={0.5} r={-14} /><Impacto x={545} y={850} t={(f - 19) / 14} r={280} c="#fff27a" /></Posada></S>;
};
const P9: F = () => { // y tu cerebro deja de mandarla.
  const f = useCurrentFrame();
  return <S d={58} s0={1} s1={1.12} cy={1080}><SalaControl modo={1}><g transform={`translate(540,1020) scale(1.7) rotate(${Math.sin(f / 8) * 7})`}><Cerebro ojos="sueño" boca="grande" /><g transform="translate(20,-150) rotate(12)"><path d="M-60,10 L0,-120 L60,10 Q0,30 -60,10 Z" fill="#ffd23f" {...P} strokeWidth={8} /><path d="M-34,-44 L30,-30 M-48,-10 L46,2" stroke="#e8306a" strokeWidth={14} /><circle cy={-124} r={20} fill="#7ed957" {...P} /></g></g></SalaControl><rect x={60} y={1390} width={960} height={420} rx={40} fill="#3a4060" {...P} strokeWidth={15} /><g transform="translate(540,1520)"><rect x={-150} y={-70} width={300} height={150} rx={70} fill={f < 22 ? '#4ccf6a' : '#5a647c'} {...P} strokeWidth={14} /><circle cx={ip(f, [16, 24], [74, -74])} cy={5} r={56} fill="#fff" {...P} strokeWidth={12} /></g><Etanol x={200} y={1310} s={1.05} /><Etanol x={880} y={1310} s={1.05} seed={3} /></S>;
};
const P10: F = () => { // Sin nadie que los frene,
  const f = useCurrentFrame();
  return <S d={42} c={['#8a3a5a', '#1e0818']}><g transform="translate(0,60)"><rect x={-400} y={1370} width={1900} height={1000} fill="#5a1a38" {...P} strokeWidth={15} /><Caseta x={540} y={1000} s={0.95} /><RinonReal x={190} y={1420} s={0.62} entero ojos={f > 16 ? 'feliz' : 'normal'} boca="grande" /><RinonReal x={890} y={1420} s={0.62} entero volteado ojos={f > 16 ? 'feliz' : 'normal'} boca="grande" /></g></S>;
};
const P11: F = () => { // los riñones abren la llave,
  const f = useCurrentFrame(), k = ip(f, [8, 26], [0, 1]);
  return <S d={54} s0={1.02} s1={1.1} cy={1080} c={['#e8a02a', '#4a1a06']}><RinonReal x={770} y={1330} s={0.95} entero volteado ojos="feliz" boca="grande" /><Grifo x={640} y={880} s={1.1} abre={k} ojos={k > 0.4 ? 'susto' : 'normal'} boca="o" /></S>;
};
const P12: F = () => { // y tu vejiga se llena
  const f = useCurrentFrame();
  return <L tono="vino" d={36} s0={1.02} s1={1.14}><VejigaR x={540} y={1100} s={1.15} nivel={ip(f, [0, 38], [0.1, 0.8])} hincha={lin(f, [6, 38], [0, 0.7])} ojos="susto" boca="o" /></L>;
};
const P13: F = () => { // a toda velocidad.
  const f = useCurrentFrame(), [dx, dy] = shake(f, 8);
  return <S d={44} s0={1} s1={1.1} c={['#ff8a3a', '#5a1208']}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${((i * 337 - f * 60) % 1700 + 1700) % 1700 - 300},${520 + i * 74} l260,0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.4} />)}<VeloB x={540} y={790} s={1.05} v={ip(f, [0, 20], [0.1, 0.98])} /><g transform={`translate(${dx},${dy})`}><VejigaP x={540} y={1400} s={0.8} ojos="susto" brazos="arriba" /></g></S>;
};
const P14: F = () => { // ¿Y eso de que al ir la primera vez
  const f = useCurrentFrame();
  return <S d={54} cy={1070}><NocheNevada suelo={1580} muneco={false}><PuertaB x={770} y={1060} s={0.96} c="#3fb8a8" /><g transform="translate(770,900)"><circle r={86} fill="#fff" {...P} strokeWidth={11} /><path d="M0,-50 C22,-18 36,4 36,22 A36,36 0 0 1 -36,22 C-36,4 -22,-18 0,-50 Z" fill="#ffd23f" {...P} strokeWidth={8} /></g><Pers r={R.kevin} x={310} y={1100} s={0.98} pantalon="#3a3a5a" cabeza={{ boca: 'o', cejas: 'picaro', mira: [0, 0.2] }} {...pose('señala', f)} mov={rebote(f, 1, 0.6)} /></NocheNevada></S>;
};
const P15: F = () => { // se rompe el sello?
  const f = useCurrentFrame(), k = ip(f, [12, 26], [0, 1]), [dx] = shake(f, f > 8 && f < 24 ? 14 : 0);
  return <S d={38} s0={1} s1={1.12} c={['#c88a3a', '#3a1a06']}><rect x={110} y={620} width={860} height={900} rx={30} fill="#f4e4b8" {...P} strokeWidth={16} /><path d="M110,650 L540,1080 L970,650" fill="none" stroke={INK} strokeWidth={14} /><path d="M110,1510 L420,1010 M970,1510 L660,1010" stroke={INK} strokeWidth={10} opacity={0.5} /><SelloL x={540 + dx} y={1090} s={1.35} rompe={k} ojos="susto" boca="o" /><Impacto x={540} y={1090} t={(f - 14) / 14} r={500} c="#fff" /></S>;
};
const P16: F = () => { // Puro mito:
  const f = useCurrentFrame();
  return <S d={28} s0={1.02} s1={1.1}><Consultorio piso={1600}><Persona r={R.doctora} x={540} y={1130} s={1.15} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0, 0.2] }} {...pose('cruzados', f)} /></Consultorio><SelloL x={250} y={1430} s={0.75} rompe={0.35} ojos="susto" boca="triste" /><ProhibeL x={250} y={1430} s={1.05 * pop(f, 5)} /></S>;
};
const P17: F = () => { // no hay ningún sello.
  const f = useCurrentFrame(), x = 540 + Math.sin(f / 9) * 60;
  return <L tono="petroleo" d={52} s0={1.02} s1={1.1} fuera={<Callout x={345} y={960} tx={335} ty={1250} t="300-400 ml" s={1.2} o={lin(f, [10, 16], [0, 1])} />}><VejigaR x={540} y={960} s={1} nivel={0.45} ojos="normal" boca="sonrisa" chorro={false} /><Lupa x={x} y={1400} s={0.95} r={24} /></L>;
};
const P18: F = () => { // Aguantarte no ayuda:
  const f = useCurrentFrame(), v = Math.sin(f * 1.7) * 9;
  return <S d={52} s0={1} s1={1.12}><Disco><Pers r={LE} x={540 + v} y={1080} s={1.05} pantalon="#22284a" cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.6, 0], sudor: 1, parpadea: false }} {...APRIETA} mov={rebote(f, 2.2, 0.8)} /></Disco></S>;
};
const P19: F = () => { // ve cuando lo necesites.
  const f = useCurrentFrame();
  return <S d={46} s0={1} s1={1.08}><Bano vapor={false} lavaboY={2500}><SentadoTaza x={540} y={1330} s={0.98} pantalon="#22284a" piel={LE.piel}><Persona r={LE} x={540} y={1010} s={0.86} cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: true }} {...pose('pulgar', f)} /></SentadoTaza></Bano></S>;
};
const P20: F = () => { // Para no secarte,
  const f = useCurrentFrame();
  return <S d={34} s0={1} s1={1.1} c={['#ffb04a', '#a83a10']}><circle cx={540} cy={690} r={170 + Math.sin(f / 4) * 10} fill="#fff27a" {...P} strokeWidth={13} /><path d="M-200,1360 Q240,1220 640,1370 T1400,1330 L1400,2400 L-200,2400 Z" fill="#e8b86a" {...P} strokeWidth={15} />{[[150, 1600], [560, 1680], [820, 1560]].map(([x, y], i) => <path key={i} d={`M${x},${y} l60,30 l40,-24 l70,40`} stroke="#a8702a" strokeWidth={11} fill="none" strokeLinejoin="round" />)}<PasitaP x={540} y={1250} s={1.35} seca={lin(f, [0, 22], [0, 1])} ojos="normal" /></S>;
};
const P21: F = () => { // toma menos copas
  const f = useCurrentFrame();
  return <S d={34}><Posada piso={1560}>{[0, 1, 2, 3].map((i) => { const cae = i > 0 ? ip(f, [4 + i * 5, 16 + i * 5], [0, 1]) : 0; return <g key={i} opacity={1 - cae * 0.75}><Copa x={180 + i * 240} y={1090 + cae * 90} s={0.66} r={cae * 28} />{cae > 0.3 && <ProhibeL x={180 + i * 240} y={1080} s={0.5 * pop(f, 8 + i * 5)} />}</g>; })}<rect x={-300} y={1405} width={1700} height={70} fill="#c87a3a" {...P} strokeWidth={14} /><rect x={-300} y={1475} width={1700} height={900} fill="#7a3a1a" {...P} strokeWidth={14} /></Posada></S>;
};
const P22: F = () => { // y un vaso de agua entre una y otra.
  const f = useCurrentFrame();
  return <S d={64} s0={1} s1={1.06} c={['#2a9a8a', '#062a30']}><Laboratorio mesa={false}>{[0, 1, 2].map((i) => i === 1 ? <VasoA key={i} x={540} y={1190 + salto(f, 14, 160).dy} s={1.05 * pop(f, 8)} capa /> : <Copa key={i} x={i ? 890 : 190} y={1120} s={0.68} />)}<Flechota x={350} y={870} r={-90} s={0.8 * pop(f, 18)} /><Flechota x={730} y={870} r={-90} s={0.8 * pop(f, 30)} /><rect x={-300} y={1436} width={1700} height={70} fill="#eef4fa" {...P} strokeWidth={14} /><rect x={-300} y={1506} width={1700} height={900} fill="#7a94a8" {...P} strokeWidth={14} /></Laboratorio></S>;
};
const P23: F = () => { // Y si arde,
  const f = useCurrentFrame();
  return <L tono="vino" d={28}><VejigaR x={540} y={960} s={0.92} nivel={0.4} ojos="susto" boca="triste" chorro={false} />{[-1, 0, 1].map((k) => <Flama key={k} x={540 + k * 160} y={1480 + Math.abs(k) * 30} s={1.4 + 0.12 * Math.sin(f / 2 + k)} cara={k === 0} />)}</L>;
};
const P24: F = () => { // hay sangre,
  const f = useCurrentFrame();
  return <S d={24}><Laboratorio><FrascoO x={540} y={1130} s={1.5} ojos="susto" boca="triste" />{[0, 1, 2].map((i) => { const p = ((f + i * 9) % 26) / 26; return <g key={i} transform={`translate(${450 + i * 90},${640 + p * 420}) scale(1.05)`} opacity={1 - p * 0.3}><path d="M0,-50 C22,-18 36,4 36,22 A36,36 0 0 1 -36,22 C-36,4 -22,-18 0,-50 Z" fill="#e8203a" {...P} strokeWidth={9} /></g>; })}</Laboratorio></S>;
};
const P25: F = () => { // o sigues igual sin tomar,
  const f = useCurrentFrame();
  return <S d={50}><Recamara hora={3} camaY={1500}><Persona r={LC} x={430} y={1110} s={1.05} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.8, 0.3], ojeras: 1 }} {...APRIETA} mov={rebote(f, 1.8, 0.7)} /><Copa x={850} y={1090} s={0.5} gas={false} nivel={0} /><ProhibeL x={850} y={1060} s={0.82 * pop(f, 10)} /></Recamara></S>;
};
const P26: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={36}><Consultorio piso={1580}><Pers r={R.ramiro} x={760} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Pers r={LC} x={280} y={1110} s={0.95} pantalon="#3a4a7a" cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} mov={rebote(f, 1, 0.5)} /></Consultorio></S>;
};
const P27: F = () => { // Este Año Nuevo,
  const f = useCurrentFrame();
  return <S d={28} s0={1.12} s1={1}><NocheNevada suelo={1620} muneco={false} farol={false}><Fuegos n={6} /><Reloj x={540} y={1130} r={330} hora={11.93 + lin(f, [0, 26], [0, 0.05])} ojos="feliz" /></NocheNevada></S>;
};
const P28: F = () => { // tu verdadera cuenta regresiva...
  const f = useCurrentFrame(), n = Math.min(2, Math.floor(f / 21)), g = f - n * 21, v = Math.sin(f * 2) * 8;
  return <S d={64} s0={1} s1={1.14} cy={1080} c={['#6a2ad0', '#10062e']}><g opacity={0.3} transform={`rotate(${f},540,900)`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,900 L450,-900 L630,-900 Z" fill="#ffd23f" transform={`rotate(${i * 30},540,900)`} />)}</g><Cifra x={540} y={890} texto={String(3 - n)} s={1.8 * pop(g, 0, 9, 220)} /><Pers r={LE} x={540 + v} y={1370} s={0.84} pantalon="#22284a" cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, -1], sudor: 1, parpadea: false }} {...APRIETA} mov={rebote(f, 2.4, 0.9)} /></S>;
};
const P29: F = () => { // será para llegar al baño.
  const f = useCurrentFrame(), k = ip(f, [0, 26], [0, 1]), ya = f > 26;
  return <Stage bokeh={false} colores={['#ff5a8a', '#4a0a3a']}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 26, 40, 100], [1, 1.05, 1.12, 1.18])}><Posada piso={1580}><PuertaB x={760} y={1060} s={0.98} c="#3fb8a8" abre={ip(f, [6, 20], [0, 0.9])}><g transform="translate(20,240) scale(0.62)"><rect x={-210} y={-420} width={420} height={330} rx={34} fill="#f4f8ff" {...P} strokeWidth={12} /><path d="M-256,10 Q-240,220 -130,270 L-150,390 L150,390 L130,270 Q240,220 256,10 Z" fill="#dfe8f4" {...P} strokeWidth={12} /><ellipse rx={270} ry={100} fill="#fff" {...P} strokeWidth={12} /></g></PuertaB><Pers r={LE} x={-160 + k * 470} y={1110 - (ya ? 0 : Math.abs(Math.sin(f / 2.6)) * 40)} s={0.95} pantalon="#22284a" inclina={ya ? 0 : 10} cabeza={{ boca: ya ? 'grande' : 'dientes', cejas: ya ? 'arriba' : 'preocupado', mira: ya ? [0, 0] : [1, 0], sudor: ya ? 0 : 1 }} {...(ya ? pose('celebra', f) : APRIETA)} mov={ya ? salto(f, 28, 120) : susto(f, 0)} /></Posada>{ya && <Fuegos n={5} />}</Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [75, P2, 'destello'], [115, P3, 'empuje'], [156, P4, 'zoom'], [214, P5, 'iris'], [255, P6, 'barrido'], [320, P7, 'zoom'], [365, P8, 'barrido'], [418, P9, 'zoom'], [478, P10, 'fundido'],
  [519, P11, 'empuje'], [574, P12, 'zoom'], [611, P13, 'destello'], [655, P14, 'barrido'], [706, P15, 'zoom'], [744, P16, 'destello'], [773, P17, 'zoom'], [826, P18, 'barrido'], [879, P19, 'iris'], [924, P20, 'destello'],
  [956, P21, 'barrido'], [987, P22, 'empuje'], [1050, P23, 'zoom'], [1077, P24, 'barrido'], [1099, P25, 'fundido'], [1150, P26, 'iris'], [1187, P27, 'destello'], [1214, P28, 'zoom'], [1277, P29, 'barrido'],
];
const CLAVES = ['alcohol', 'orinar', 'emborracha', 'agua', 'hormona', 'vasopresina', 'riñones', 'tiren', 'brindis', 'cerebro', 'llave', 'velocidad', 'sello', 'mito', 'aguantarte', 'secarte', 'copas', 'vaso', 'arde', 'sangre', 'médico', 'nuevo', 'regresiva', 'baño'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
