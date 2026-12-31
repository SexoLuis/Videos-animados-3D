/**
 * ¿Por qué se te oscurecen la entrepierna y las axilas? (2026-12-30, tercera tanda). Protagonista: Mariana (con los melanocitos-fabriquita, la esponja, el rastrillo, el limón, la Dra. Lupe y el Dr. Ramiro).
 * Ciencia: roce, ropa apretada y rasurado irritan → los melanocitos sueltan más melanina (hiperpigmentación posinflamatoria); gruesa y aterciopelada = posible acantosis nigricans. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, rebote, salto, susto } from '../../lib/Reparto';
import { Consultorio, Playa, CalleNavidad, Posada } from '../../lib/Invierno';
import { Gimnasio, Laboratorio } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers } from '../../lib/Piezas';
import { DefsPl, RastrilloG } from '../../lib/Pelo';
import { DefsCh, CremaT, LlaveP } from '../../lib/Chispa';
import { DefsFo, Pantalon } from '../../lib/Folicu';
import { DefsLb, ProhibeL, CirculoV } from '../../lib/Labio';
import { DefsRo, PiernasG, PielPiel, LijaP, Desierto } from '../../lib/Roce';
import { DefsTi, MelaP, CorteTinta, AxilaM, SombraM, CuelloP, EsponjaP, MugreP, LimonP, BicarbP, FrascoT, AzucarP, CeldaIns, GlucoM } from '../../lib/Tinta';
import tiempos from './tiempos.json';

export const TOTAL = 1587;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode; fuera?: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children, fuera }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cx?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cx = 540, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };

const PI = '#c08458';
const MA: Rasgos = { ...R.mariana, piel: PI, pielS: '#9a6440', ropa: 'tirantes', manga: 'ninguna', color: '#ff5aa0', colorS: '#d83a80' };
const MB: Rasgos = { ...MA, ropa: 'albornoz', color: '#9ad0e8', colorS: '#78b0c8', color2: '#f4f1ea', manga: 'larga', extras: ['aros'] };
const MN: Rasgos = { ...MA, ropa: 'navideno', color: '#e8303a', colorS: '#b81a2a', color2: '#2fa86a', manga: 'larga' };
const AZ = '#3a4a9a';
const D: React.FC = () => <><DefsPl /><DefsCh /><DefsFo /><DefsLb /><DefsRo /><DefsTi /></>;
const espuma = (n: number, f: number, y0: number) => Array.from({ length: n }).map((_, i) => <circle key={i} cx={60 + ((i * 211) % 980)} cy={y0 + ((i * 97) % 190) + Math.sin(f / 5 + i) * 10} r={34 + (i % 4) * 14} fill="#fff" fillOpacity={0.92} {...P} strokeWidth={8} />);

const P1: F = () => { // ¿Por qué se te oscurecen la entrepierna
  const f = useCurrentFrame(), z = f >= 20;
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [4, 20], [1060, 1330])} s={ip(f, [0, 8, 20], [1.05, 1.12, 3])}><Gimnasio piso={1560}><Pers r={MA} x={540} y={1050} s={1.02} pantalon={AZ} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 1], parpadea: false }} {...pose('jarras', f)} /></Gimnasio></Cam></Stage>;
  return <S s0={1.1} s1={1.2} d={52} cy={1080} c={['#ffb04a', '#8a2a3a']}><Rayos /><PiernasG piel={PI} paso={0.15} caras ojos="susto" boca="o" color="#3f7fe0" /><SombraM k={lin(f, [20, 30], [0.2, 1])} /><Impacto x={540} y={1050} t={(f - 20) / 16} r={560} c="#fff27a" /></S>;
};
const P2: F = () => { // y las axilas?
  const f = useCurrentFrame();
  return <S d={34} s0={1.12} s1={1} c={['#7a5ae0', '#1a0c3a']}><Rayos c="#c8a8ff" /><AxilaM piel={PI} oscura={lin(f, [0, 12], [0.2, 1])} /></S>;
};
const P3: F = () => { // No es mugre,
  const f = useCurrentFrame();
  return <S d={30} c={['#4ab8a0', '#062a30']}><Rayos /><MugreP x={540} y={1090} s={1.25} ojos={f > 10 ? 'susto' : 'enojo'} boca={f > 10 ? 'triste' : 'grande'} /><ProhibeL x={540} y={1090} s={1.78 * pop(f, 9)} /></S>;
};
const P4: F = () => { // así que deja de tallarte.
  const f = useCurrentFrame(), k = Math.sin(f / 1.7) * 60;
  return <S d={54} s0={1} s1={1.14}><Bano lavaboY={2500}><Persona r={MB} x={540} y={1130} s={1.22} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [-0.5, 0.8], sudor: 1 }} brazoI={{ e: [-260, 190], m: [-200, 330], mano: 'puño' }} brazoD={{ e: [250, 210], m: [40 + k * 0.6, 240], mano: 'puño' }} /><EsponjaP x={560 + k} y={1450} s={0.86} r={-8 + k * 0.1} />{[0, 1, 2, 3, 4].map((i) => { const p = ((f * 2 + i * 9) % 45) / 45; return <circle key={i} cx={330 + i * 110} cy={1420 - p * 330} r={18 + i * 5} fill="#fff" fillOpacity={0.75 * (1 - p)} {...P} strokeWidth={5} opacity={1 - p} />; })}</Bano></S>;
};
const P5: F = () => { // Tu piel tiene fabriquitas de tinta:
  const f = useCurrentFrame();
  return <L tono="petroleo" d={72} s0={0.94} s1={1.12} cy={1160} fuera={<><Callout x={300} y={900} tx={360} ty={600} t="Epidermis" s={1.5} o={lin(f, [14, 20], [0, 1])} /><Callout x={401} y={1100} tx={430} ty={1590} t="Fabriquita de tinta" s={1.35} o={lin(f, [36, 42], [0, 1])} /></>}><CorteTinta S={840} ojos="feliz" boca="grande" tinta={0.12} suelta={0.5} /></L>;
};
const P6: F = () => { // células que hacen melanina,
  const f = useCurrentFrame();
  return <L tono="vino" d={50} s0={0.9} s1={1.1} fuera={<><Callout x={600} y={1240} tx={640} ty={1560} t="Melanocito" s={1.6} o={lin(f, [6, 12], [0, 1])} /><Callout x={860} y={770} tx={800} ty={610} t="Melanina" s={1.5} o={lin(f, [24, 30], [0, 1])} /></>}><MelaP x={540} y={1110} s={1.75} nivel={ip(f, [0, 40], [0.2, 0.95])} boca="grande" />{Array.from({ length: 14 }).map((_, i) => { const p = ((f * 1.3 + i * 8) % 56) / 56, g = i % 2 ? 1 : -1; return <circle key={i} cx={540 + g * (270 + (i % 3) * 60 + Math.sin(i + p * 5) * 26)} cy={840 - p * 330} r={15 + (i % 3) * 7} fill="#2a120a" stroke="#d89a6a" strokeWidth={5} opacity={1 - p} />; })}</L>;
};
const P7: F = () => { // tu color natural.
  const f = useCurrentFrame(), G = [R.memo, R.deportista, MA, R.doctora];
  return <S d={42}><Playa horizonte={1240}>{G.map((r, i) => <Pers key={i} r={r} x={150 + i * 260} y={1130 + (i % 2) * 50} s={0.68} pantalon={['#3f7fe0', '#e8306a', AZ, '#3a5a6a'][i]} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose((['saluda', 'paz', 'celebra', 'pulgar'] as const)[i], f)} mov={rebote(f + i * 5, 1.4, 0.7)} />)}</Playa></S>;
};
const P8: F = () => { // Cuando algo irrita la piel,
  const f = useCurrentFrame(), k = Math.sin(f / 2.4) * 190;
  return <L tono="ambar" d={48} s0={1.02} s1={1.08} cy={1150}><CorteTinta S={1010} irrita={lin(f, [4, 36], [0, 1])} tinta={0.12} ojos="normal" boca="o" mira={[0, -1]} /><LijaP x={540 + k} y={850} s={0.92} r={0} ojos="enojo" boca="grande" /></L>;
};
const P9: F = () => { // ellas se asustan,
  const f = useCurrentFrame(), [dx] = shake(f, 9);
  return <S d={30} s0={1.02} s1={1.2} c={['#ff4a3a', '#4a0612']}><Rayos c="#ffd23f" o={0.35} /><MelaP x={540 + dx} y={1130} s={1.8} ojos="susto" boca="grande" grita nivel={0.95} /></S>;
};
const P10: F = () => { // y sueltan tinta de más.
  const f = useCurrentFrame(), k = ip(f, [4, 40], [0.12, 0.9]);
  return <L tono="vino" d={54} s0={1.14} s1={1} cy={1150} fuera={<Callout x={520} y={1010} tx={590} ty={610} t="Melanina extra" s={1.4} o={lin(f, [20, 26], [0, 1])} />}><CorteTinta S={840} irrita={0.8} tinta={k} suelta={1} ojos="susto" boca="grande" grita /></L>;
};
const P11: F = () => { // ¿Y quién la irrita?
  const f = useCurrentFrame();
  return <S d={42} s0={1} s1={1.12}><Laboratorio mesa={false}><Persona r={R.doctora} x={540} y={1160} s={1.26} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [Math.sin(f / 6), 0] }} {...pose('piensa', f)} /></Laboratorio></S>;
};
const P12: F = () => <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(useCurrentFrame(), [0, 48], [1, 1.12])}><PielPiel piel={PI} vel={1.4} ojos="enojo" boca="grande" /></Cam></Stage>; // El roce de tus piernas,
const P13: F = () => { // la ropa apretada,
  const f = useCurrentFrame(), [dx] = shake(f, 5);
  return <S d={36} c={['#5a7ae0', '#101a4a']}><Rayos c="#ffd23f" /><Pantalon x={540 + dx} y={760} s={1.2} aprieta={1} /></S>;
};
const P14: F = () => { // y el rastrillo.
  const f = useCurrentFrame(), x = ip(f, [2, 30], [860, 330]);
  return <L tono="petroleo" d={34}><CorteTinta S={1160} irrita={0.7} tinta={0.3} ojos="susto" boca="o" mira={[0, -1]} />{Array.from({ length: 12 }).map((_, i) => 70 + i * 84 < x - 80 && <path key={i} d={`M${70 + i * 84},1160 q14,-60 ${i % 2 ? 26 : -10},-110`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" />)}<RastrilloG x={x} y={1096} s={1.15} r={215} ojos="enojo" c="#e8303a" /></L>;
};
const P15: F = () => { // Es muy común,
  const f = useCurrentFrame();
  return <S d={28}><CalleNavidad suelo={1600}><Pers r={R.tono} x={210} y={1120} s={0.86} pantalon="#4a3a2a" {...pose('saluda', f)} cabeza={{ boca: 'sonrisa' }} /><Pers r={MN} x={540} y={1090} s={0.92} pantalon={AZ} {...pose('ok', f)} cabeza={{ boca: 'grande', cejas: 'arriba' }} mov={rebote(f, 1.4, 0.7)} /><Pers r={R.kevin} x={870} y={1120} s={0.86} pantalon="#2a3a5a" {...pose('encoge', f)} cabeza={{ boca: 'sonrisa' }} /></CalleNavidad></S>;
};
const P16: F = () => { // sobre todo en pieles morenas.
  const f = useCurrentFrame();
  return <S d={56} s0={1} s1={1.1}><Parque camino={1640}><Pers r={R.chela} x={230} y={1150} s={0.88} pantalon="#6a3a8a" cabeza={{ boca: 'sonrisa', mira: [0.4, 0] }} {...pose('jarras', f)} /><Pers r={R.beto} x={860} y={1140} s={0.9} pantalon="#4a3a2a" cabeza={{ boca: 'sonrisa', mira: [-0.4, 0] }} {...pose('pulgar', f)} /><Pers r={MA} x={540} y={1110} s={1.02} pantalon={AZ} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} {...pose('jarras', f)} mov={salto(f, 10, 80)} /></Parque></S>;
};
const P17: F = () => { // Y entre más tallas,
  const f = useCurrentFrame(), k = Math.sin(f / 1.8) * 210;
  return <L tono="petroleo" d={38} cy={1120}><CorteTinta S={1060} irrita={0.2} tinta={0.35} ojos="normal" boca="o" mira={[0, -1]} />{espuma(9, f, 930)}<EsponjaP x={540 + k} y={880} s={1.05} r={k * 0.03} /></L>;
};
const P18: F = () => { // más irritas,
  const f = useCurrentFrame(), k = Math.sin(f / 1.3) * 210, [dx] = shake(f, 8);
  return <L tono="vino" d={26} s0={1.1} s1={1.18} cy={1120}><g transform={`translate(${dx},0)`}><CorteTinta S={1060} irrita={1} tinta={0.5} ojos="susto" boca="grande" grita mira={[0, -1]} /></g><EsponjaP x={540 + k} y={880} s={1.05} r={k * 0.03} /></L>;
};
const P19: F = () => { // y más tinta sale.
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.06} c={['#8a5ae0', '#180a3a']}><CirculoV x={540} y={1110} R={315} t={f} iconos={[<EsponjaP key="a" x={0} y={0} s={0.62} />, <LijaP key="b" x={0} y={0} s={0.62} ojos="enojo" />, <MelaP key="c" x={0} y={0} s={0.74} grita ojos="susto" boca="grande" nivel={0.95} />, <FrascoT key="d" x={0} y={0} s={0.72} derrama={1} ojos="susto" boca="o" />]} /></S>;
};
const P20: F = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <S d={28} s0={1.04} s1={1.14}><Consultorio piso={1600}><Persona r={R.doctora} x={540} y={1130} s={1.18} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [290, 60], m: [270, -190 + Math.sin(f / 3) * 12], mano: 'señala' }} /></Consultorio></S>;
};
const P21: F = () => { // Ropa floja,
  const f = useCurrentFrame();
  return <S d={30} c={['#4ac8b0', '#06323a']}><Rayos /><Pantalon x={540} y={760 + Math.sin(f / 6) * 20} s={1.12} floja={1} ojos="feliz" boca="sonrisa" /></S>;
};
const P22: F = () => { // crema humectante,
  const f = useCurrentFrame();
  return <L tono="petroleo" d={34}><CorteTinta S={1290} tinta={0.2} ojos="feliz" boca="sonrisa" /><path d={`M${540 - ip(f, [6, 28], [40, 430])},1290 Q540,${1290 - ip(f, [6, 28], [30, 150])} ${540 + ip(f, [6, 28], [40, 430])},1290 Z`} fill="#fff" {...P} strokeWidth={12} /><CremaT x={540} y={870} s={1.05} sale={1} /></L>;
};
const P23: F = () => { // y rasurarte con gel,
  const f = useCurrentFrame(), x = ip(f, [4, 42], [830, 380]);
  return <L tono="petroleo" d={44}><CorteTinta S={1210} tinta={0.15} ojos="feliz" boca="grande" />{Array.from({ length: 12 }).map((_, i) => { const q = 40 + i * 90; return q < x + 40 ? <circle key={i} cx={q} cy={1168 - (i % 3) * 26 + Math.sin(f / 5 + i) * 6} r={66 + (i % 3) * 14} fill="#c8f4ff" {...P} strokeWidth={9} /> : null; })}<RastrilloG x={x} y={1130} s={1.15} r={215} ojos="feliz" /></L>;
};
const P24: F = () => { // nunca en seco.
  const f = useCurrentFrame();
  return <S d={38}><Desierto piso={1400}><RastrilloG x={540} y={900} s={1.35} ojos={f > 12 ? 'susto' : 'sueño'} c="#e8303a" /></Desierto><ProhibeL x={540} y={1100} s={1.78 * pop(f, 10)} /></S>;
};
const P25: F = () => { // Olvídate del limón
  const f = useCurrentFrame();
  return <S d={32} c={['#6ac84a', '#123a16']}><Rayos c="#ffff8a" /><LimonP x={540} y={1090} s={1.2} ojos={f > 13 ? 'susto' : 'feliz'} boca={f > 13 ? 'triste' : 'grande'} /><ProhibeL x={540} y={1090} s={1.78 * pop(f, 13)} /></S>;
};
const P26: F = () => { // y del bicarbonato:
  const f = useCurrentFrame();
  return <S d={34} c={['#ff8a5a', '#5a1420']}><Rayos /><BicarbP x={520} y={1110} s={1.05} ojos={f > 14 ? 'susto' : 'feliz'} boca={f > 14 ? 'triste' : 'sonrisa'} /><ProhibeL x={540} y={1090} s={1.78 * pop(f, 14)} /></S>;
};
const P27: F = () => { // pueden irritarte más.
  const f = useCurrentFrame();
  return <L tono="ambar" d={48} s0={1} s1={1.1} cy={1150}><CorteTinta S={1090} irrita={lin(f, [4, 26], [0.1, 1])} tinta={0.45} ojos="susto" boca="grande" grita={f > 10} mira={[0, -1]} /><LimonP x={300} y={850} s={0.72} r={-14} gotea /><BicarbP x={800} y={860} s={0.56} r={16} ojos="enojo" boca="grande" /></L>;
};
const P28: F = () => { // Pero ojo:
  const f = useCurrentFrame();
  return <S d={27} s0={1.02} s1={1.16} c={['#ffb03a', '#6a2a06']}><Rayos o={0.35} /><Persona r={R.ramiro} x={540} y={1200} s={1.35} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [280, 80], m: [260, -170 + Math.sin(f / 3) * 12], mano: 'señala' }} /></S>;
};
const P29: F = () => { // si la piel se ve gruesa y aterciopelada,
  const f = useCurrentFrame(), k = ip(f, [6, 40], [0, 1]);
  return <L tono="noche" d={70} s0={1} s1={1.05} cy={1150} fuera={<><Callout x={120} y={1085} tx={130} ty={700} t="Normal" s={1.4} o={lin(f, [6, 12], [0, 1])} /><Callout x={800} y={850} tx={680} ty={620} t="Engrosada" s={1.4} o={lin(f, [28, 34], [0, 1])} /></>}><CorteTinta S={1010} gruesa={k} tinta={0.15 + k * 0.6} mela={false} /><g><defs><clipPath id="mitad"><rect x={-400} y={-400} width={930} height={3000} /></clipPath></defs><g clipPath="url(#mitad)"><rect x={-400} y={-400} width={940} height={1500} fill="#24306a" /><CorteTinta S={1010} tinta={0.15} mela={false} /></g><path d="M530,560 L530,2200" stroke="#fff" strokeWidth={16} strokeDasharray="40 26" /></g></L>;
};
const P30: F = () => { // también en el cuello,
  const f = useCurrentFrame();
  return <S d={36} s0={1} s1={1.16} cy={1180} c={['#4a9ae0', '#0c1a4a']}><CuelloP oscura={lin(f, [2, 18], [0.1, 1])} piel={PI} /></S>;
};
const P31: F = () => { // puede ser señal de resistencia a la insulina.
  const f = useCurrentFrame(), g = Math.abs(Math.sin(f / 5)), x = 240 - g * 120;
  return <L tono="noche" d={82} s0={1} s1={1.08} fuera={<><Callout x={170} y={1190} tx={220} ty={1590} t="Insulina" s={1.5} o={lin(f, [44, 50], [0, 1])} /><Callout x={790} y={800} tx={820} ty={610} t="Célula" s={1.5} o={lin(f, [8, 14], [0, 1])} /></>}><CeldaIns x={800} y={1130} s={0.92} terca={1} ojos="cerrados" boca="plana" /><LlaveP x={x} y={1165} s={0.66} ojos="susto" boca="o" />{[0, 1, 2].map((i) => <AzucarP key={i} x={130 + i * 190} y={780 + (i % 2) * 70 + Math.sin(f / 6 + i) * 12} s={0.72} mira={[0.8, 0.4]} />)}{g < 0.25 && <Impacto x={440} y={1165} t={g * 2} r={150} c="#fff27a" />}</L>;
};
const P32: F = () => { // Ahí, pide que te revisen el azúcar.
  const f = useCurrentFrame(), n = Math.round(ip(f, [10, 44], [40, 92]));
  return <S d={72} s0={1} s1={1.08}><Consultorio piso={1600}><Pers r={R.ramiro} x={240} y={1130} s={0.9} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [0.8, 0.3] }} {...pose('pulgar', f)} /><GlucoM x={740} y={1130 + (1 - pop(f, 4)) * 700} s={1.12} r={5} n={String(n)} /></Consultorio></S>;
};
const P33: F = () => { // Así que no es mugre:
  const f = useCurrentFrame(), p = ip(f, [16, 38], [0, 1]);
  return <S d={46} s0={1} s1={1.1}><Bano lavaboY={2500}><Persona r={MB} x={540} y={1150} s={1.25} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [f > 16 ? 0.9 : 0, f > 16 ? -0.2 : 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [280, 90], m: [f > 16 ? 330 : 200, f > 16 ? -120 : 40], mano: 'abierta' }} /><EsponjaP x={760 + p * 560} y={1160 - Math.sin(p * Math.PI) * 420} s={0.7} r={p * 400} ojos="susto" boca="grande" /></Bano></S>;
};
const P34: F = () => { // es tu piel... pasándose de tinta.
  const f = useCurrentFrame(), z = f >= 34, k = ip(f, [34, 70], [0, 1]), [dx] = shake(f, z && f < 60 ? 10 : 0);
  return <Stage bokeh={false}><D /><Cam cx={540 + dx} cy={1080} s={ip(f, [0, 32, 40, 130], [1, 1.1, 0.98, 1.08])}><Posada piso={1580}>
    <Persona r={MN} x={540} y={1010} s={1} mov={z ? susto(f, 34) : rebote(f, 1, 0.5)} cabeza={{ boca: z ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [0, z ? 0.9 : 0.4] }} {...pose(z ? 'celebra' : 'jarras', f)} />
    {z && Array.from({ length: 16 }).map((_, i) => { const p = ((f * 1.5 + i * 11) % 60) / 60, a = -0.5 - (i / 15) * 2.1; return <circle key={i} cx={540 + Math.cos(a) * p * 640} cy={1330 + Math.sin(a) * p * 760 + p * p * 420} r={16 + (i % 4) * 8} fill="#3a1a10" stroke="#d89a6a" strokeWidth={5} />; })}
    <FrascoT x={540} y={1450} s={1.12} derrama={k} ojos={z ? 'susto' : 'feliz'} boca={z ? 'o' : 'sonrisa'} /><MelaP x={175} y={1450} s={0.86} ojos="feliz" boca="grande" grita={z} seed={1} nivel={0.9} /><MelaP x={905} y={1450} s={0.86} ojos="feliz" boca="grande" grita={z} seed={2} nivel={0.9} />{z && <Impacto x={540} y={1300} t={(f - 34) / 16} r={560} c="#fff27a" />}</Posada></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [51, P2, 'barrido'], [84, P3, 'destello'], [113, P4, 'barrido'], [168, P5, 'zoom'], [240, P6, 'zoom'], [290, P7, 'iris'], [332, P8, 'barrido'], [380, P9, 'destello'], [410, P10, 'zoom'],
  [464, P11, 'fundido'], [507, P12, 'zoom'], [556, P13, 'barrido'], [592, P14, 'empuje'], [627, P15, 'iris'], [654, P16, 'barrido'], [711, P17, 'zoom'], [749, P18, 'destello'], [774, P19, 'iris'], [826, P20, 'barrido'],
  [855, P21, 'empuje'], [886, P22, 'zoom'], [920, P23, 'barrido'], [965, P24, 'destello'], [1004, P25, 'barrido'], [1036, P26, 'empuje'], [1070, P27, 'zoom'], [1119, P28, 'destello'], [1146, P29, 'zoom'], [1216, P30, 'barrido'],
  [1252, P31, 'zoom'], [1335, P32, 'barrido'], [1409, P33, 'iris'], [1456, P34, 'destello'],
];
const CLAVES = ['oscurecen', 'entrepierna', 'axilas', 'mugre', 'tallarte', 'fabriquitas', 'melanina', 'natural', 'irrita', 'asustan', 'tinta', 'roce', 'apretada', 'rastrillo', 'común', 'morenas', 'irritas', 'ayuda', 'floja', 'crema', 'gel', 'seco', 'limón', 'bicarbonato', 'ojo', 'aterciopelada', 'cuello', 'insulina', 'azúcar'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
