/**
 * ¿Por qué la cruda te da ansiedad? (2026-12-30, tarea diaria; de Año Nuevo). Protagonista: Ana (con su cerebro al volante, el GABA, el glutamato, los etanoles, Kevin el tímido y los doctores).
 * Ciencia: el alcohol sube la señal calmante (GABA) y baja la que activa (glutamato); al irse hay rebote; más en personas tímidas (UCL/Exeter 2018); suele pasar al día siguiente. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, susto, rebote, salto, CabezaPersona } from '../../lib/Reparto';
import { Consultorio, Posada, Playa, NocheNevada, Sala, Sillon } from '../../lib/Invierno';
import { Parque, Bano } from '../../lib/Escenas2';
import { Recamara, Planta } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Flechota } from '../../lib/Piezas';
import { Cerebro, Pulmones } from '../../lib/Cuerpo';
import { Cobija } from '../../lib/Utileria';
import { CorazonX, Hospital } from '../../lib/Mujeres';
import { DefsS, Copa, Etanol, Disco } from '../../lib/Sidra';
import { DefsR, Ambulancia } from '../../lib/Reflujo';
import { DefsLb, ProhibeL } from '../../lib/Labio';
import { DefsBr, VasoA, VeloB } from '../../lib/Brindis';
import { DefsBz, DolorMetro } from '../../lib/Balonazo';
import { DefsOb, Fuegos } from '../../lib/Obra';
import { DefsAc, CocheC, CarreteraC, PedalG, GabaP, GlutaP, Tarima, SinapsisA, SubeBaja, CurvaAns, ManosS, ElefanteV, CelGraba } from '../../lib/Acelera';
import tiempos from './tiempos.json';

export const TOTAL = 1405;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; cy?: number }> = ({ c = '#fff', cy = 1080 }) => { const f = useCurrentFrame(); return <g opacity={0.22} transform={`rotate(${f * 0.8},540,${cy})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M540,${cy} L460,-800 L620,-800 Z`} fill={c} transform={`rotate(${i * 30},540,${cy})`} />)}</g>; };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala' };
const D: React.FC = () => <><DefsS /><DefsR /><DefsLb /><DefsBr /><DefsBz /><DefsOb /><DefsAc /></>;
const AF: Rasgos = { ...R.ana, ropa: 'vestido', color: '#2fa88a', colorS: '#1a7a62', color2: '#ffd23f', manga: 'ninguna' };
const AP: Rasgos = { ...R.ana, ropa: 'sudadera', color: '#b08ae0', colorS: '#8a62c0', color2: '#fff', extras: [] };
const AS: Rasgos = { ...R.ana, ropa: 'sueter', color: '#e8a02a', colorS: '#c07a12', color2: '#fff4d8', extras: ['aretes'] };
const Gorro: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-70,10 L0,-150 L70,10 Q0,34 -70,10 Z" fill="#ffd23f" {...P} strokeWidth={10} /><path d="M-40,-54 L36,-38 M-56,-12 L54,2" stroke="#e8306a" strokeWidth={16} /><circle cy={-154} r={24} fill="#7ed957" {...P} strokeWidth={8} /></g>;
const CARA: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-280, 60], m: [-160, -110], mano: 'abierta' }, brazoD: { e: [280, 60], m: [160, -110], mano: 'abierta' } };
const cerebro = (x: number, y: number, s: number, p: React.ComponentProps<typeof Cerebro>) => <g transform={`translate(${x},${y}) scale(${s})`}><Cerebro {...p} /></g>;

const P1: F = () => { // ¿Por qué la cruda te da ansiedad?
  const f = useCurrentFrame(), [dx] = shake(f, lin(f, [0, 20, 40, 56], [5, 7, 5, 0]));
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [0, 40, 63], [1010, 960, 790])} s={ip(f, [0, 12, 40, 63], [1.35, 1.14, 1.2, 2.7])}><Recamara hora={7} camaY={1500}><Copa x={930} y={1240} s={0.55} r={22} gas={false} nivel={0.2} /><g transform={`translate(${dx},0)`}><Persona r={AP} x={540} y={1090} s={1.2} cabeza={{ boca: f > 20 ? 'dientes' : 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 4) * 0.9, 0], ojeras: 1, sudor: 1, parpadea: false }} {...CARA} mov={susto(f, 14)} /><Gorro x={630} y={690} r={28} s={0.9} /></g></Recamara></Cam></Stage>;
};
const P2: F = () => { // Porque tu cerebro se quedó
  const f = useCurrentFrame(), [dx, dy] = shake(f, 6);
  return <S d={44} s0={1.3} s1={1.02} cy={1120}><CarreteraC vel={1.4}><g transform={`translate(${dx},${dy})`}><CocheC x={560} y={1320} s={1.02} vel={1.3} fuego ojos="susto" boca="grande" /></g><VeloB x={270} y={740} s={0.62} v={ip(f, [0, 24], [0.3, 0.98])} /></CarreteraC></S>;
};
const P3: F = () => { // con el acelerador pegado.
  const f = useCurrentFrame(), v = Math.sin(f * 2.2) * 5;
  return <S d={48} s0={1.12} s1={1} c={['#7a4a3a', '#1a0a0a']}><rect x={-300} y={1480} width={1700} height={900} fill="#3a3040" {...P} strokeWidth={15} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-40 + i * 145},1500 l-60,500`} stroke="#5a4c62" strokeWidth={16} />)}<g transform={`translate(${v},0)`}><PedalG x={540} y={1170} s={1.42} tipo="acelerador" pisa={0.85} chicle ojos="susto" boca="triste" /></g><Impacto x={540} y={1180} t={(f - 4) / 14} r={560} c="#fff27a" /></S>;
};
const P4: F = () => { // El alcohol pisa el freno:
  const f = useCurrentFrame(), k = ip(f, [14, 26], [0, 1]);
  return <S d={58} s0={1} s1={1.08} c={['#3a5ae0', '#0a1040']}><Rayos c="#a8c8ff" /><rect x={-300} y={1500} width={1700} height={900} fill="#22305a" {...P} strokeWidth={15} /><PedalG x={540} y={1190} s={1.4} tipo="freno" pisa={k} ojos={k > 0.5 ? 'cerrados' : 'normal'} boca="o" />{[-1, 0, 1].map((g, i) => <Etanol key={g} x={540 + g * 220} y={ip(f, [2 + i * 2, 16 + i * 2], [380, 760]) + k * 140} s={1.35} seed={i} />)}<Impacto x={540} y={1000} t={(f - 18) / 14} r={480} c="#fff" /></S>;
};
const dosT = (g: number, h: number) => ({ g, h });
const Sube: React.FC<{ kg: number; kh: number; foco: 'g' | 'h' }> = ({ kg, kh, foco }) => { const { g, h } = dosT(1420 - kg * 330, 1090 + kh * 330); return <><Escena /><Tarima x={290} y={g} c="#3f8fe0" /><Tarima x={790} y={h} c="#e8603a" /><GabaP x={290} y={g - 268} s={foco === 'g' ? 0.92 : 0.8} brazos="arriba" boca="grande" halo={foco === 'g'} /><GlutaP x={790} y={h - 268} s={foco === 'h' ? 0.86 : 0.8} triste={kh > 0.4} brazos={kh > 0.4 ? 'baja' : 'arriba'} ojos={kh > 0.4 ? 'sueño' : 'susto'} /></>; };
const Escena: React.FC = () => <><Rayos c="#d8c8ff" /><path d="M-300,1640 Q540,1600 1400,1640 L1400,2500 L-300,2500 Z" fill="#3a2078" {...P} strokeWidth={15} /></>;
const P5: F = () => { // sube el GABA, que te calma,
  const f = useCurrentFrame(), a = f < 24;
  if (a) return <S d={24} s0={1} s1={1.06} c={['#6a4ae0', '#160a40']}><Sube kg={ip(f, [2, 18], [0, 1])} kh={0} foco="g" /><Flechota x={290} y={1560} s={0.9} r={0} c="#7aff9a" o={0} /></S>;
  return <S d={52} s0={1.02} s1={1.1} c={['#4ab8e0', '#0a2a5a']}><Rayos c="#e0fbff" /><path d="M-300,1500 Q540,1420 1400,1500 L1400,2500 L-300,2500 Z" fill="#2f7ab0" {...P} strokeWidth={15} /><GabaP x={540} y={1060} s={1.5} medita ojos="cerrados" boca="sonrisa" />{[0, 1, 2].map((i) => <circle key={i} cx={540} cy={1060} r={330 + ((f * 4 + i * 80) % 240)} fill="none" stroke="#fff" strokeWidth={10} opacity={0.35 * (1 - ((f * 4 + i * 80) % 240) / 240)} />)}</S>;
};
const P6: F = () => { // y baja el glutamato,
  const f = useCurrentFrame();
  return <S d={42} s0={1} s1={1.07} c={['#6a4ae0', '#160a40']}><Sube kg={1} kh={ip(f, [8, 28], [0, 1])} foco="h" /></S>;
};
const P7: F = () => { // que te activa.
  const f = useCurrentFrame(), o = (a: number) => lin(f, [a, a + 5], [0, 1]);
  return <L tono="noche" d={36} s0={1.25} s1={1} cy={1090} fuera={<><Callout x={640} y={790} tx={690} ty={980} t="Glutamato" s={1.3} o={o(5)} /><Callout x={225} y={1215} tx={250} ty={1030} t="Receptor" s={1.4} o={o(10)} /></>}><SinapsisA on={1} tipo="gluta" /></L>;
};
const P8: F = () => { // Por eso en la fiesta te sientes en paz.
  const f = useCurrentFrame();
  return <S d={68} s0={1} s1={1.1}><Posada piso={1580}><Pers r={R.tono} x={160} y={1090} s={0.82} pantalon="#3a3a5a" cabeza={{ boca: 'grande', mira: [0.8, 0] }} {...pose('celebra', f)} mov={rebote(f, 1.3, 0.9)} /><Pers r={R.beto} x={930} y={1090} s={0.82} pantalon="#5a4a3a" cabeza={{ boca: 'grande', mira: [-0.8, 0] }} {...pose('celebra', f + 5)} mov={rebote(f + 5, 1.3, 0.9)} /><ellipse cx={540} cy={1640} rx={260} ry={34} fill="#000" opacity={0.35} /><Pers r={AF} x={540} y={1070 + Math.sin(f / 9) * 22} s={1} pantalon="#f6d4bc" cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: true }} brazoI={{ e: [-290, 150], m: [-310, -30], mano: 'abierta' }} brazoD={{ e: [290, 150], m: [310, -30], mano: 'abierta' }} /><Gorro x={540} y={715 + Math.sin(f / 9) * 22} s={0.9} /></Posada></S>;
};
const P9: F = () => { // Pero tu cerebro quiere equilibrio,
  const f = useCurrentFrame(), k = Math.sin(f / 7) * 0.5 * Math.max(0, 1 - f / 56);
  return <S d={62} s0={1.02} s1={1.08}><Parque camino={1500}><SubeBaja k={k} y={1370} izq={<GabaP x={0} y={-240} s={0.8} halo={false} brazos="arriba" />} der={<GlutaP x={0} y={-240} s={0.8} />} />{cerebro(540, 1110, 0.95, { ojos: 'normal', boca: 'plana', mira: [Math.sin(f / 7), 0.4] })}</Parque></S>;
};
const P10: F = () => { // y empuja hacia el otro lado.
  const f = useCurrentFrame(), k = ip(f, [6, 28], [0, 1]);
  return <S d={56} s0={1} s1={1.08}><Parque camino={1500}><SubeBaja k={k} y={1370} izq={<GabaP x={0} y={-240} s={0.8} halo={false} brazos="arriba" ojos="susto" boca="o" />} der={<GlutaP x={0} y={-240} s={0.86} ojos="feliz" />} />{cerebro(560 + k * 60, 1090 + k * 50, 0.95, { ojos: 'enojo', boca: 'plana', mira: [1, 0.4] })}<Impacto x={850} y={1400} t={(f - 24) / 14} r={280} c="#fff27a" /></Parque></S>;
};
const P11: F = () => { // Cuando el alcohol se va,
  const f = useCurrentFrame();
  return <S d={42} s0={1} s1={1.05}><Playa horizonte={1050}>{[0, 1, 2].map((i) => <g key={i}><Etanol x={390 + i * 215 + f * 5} y={1290 + (i % 2) * 130} s={1.45} seed={i} mira={[0.9, 0]} ojos="sueño" boca="sonrisa" /><g transform={`translate(${300 + i * 215 + f * 5},${1400 + (i % 2) * 130})`}><path d="M-24,-46 l0,-26 l48,0 l0,26" fill="none" stroke={INK} strokeWidth={13} /><rect x={-66} y={-46} width={132} height={98} rx={16} fill={['#3f7fe0', '#8a4ae0', '#3aa85a'][i]} {...P} strokeWidth={10} /></g></g>)}{cerebro(150, 1230, 0.95, { ojos: 'normal', boca: 'o', mira: [1, 0.2] })}</Playa></S>;
};
const P12: F = () => { // ya nadie frena.
  const f = useCurrentFrame(), [dx, dy] = shake(f, 10);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1120} s={ip(f, [0, 44], [1, 1.16])} r={13}><CarreteraC vel={2} noche><g transform={`translate(${dx},${dy})`}><CocheC x={520} y={1310} s={1.08} vel={1.7} fuego /></g><g transform={`translate(${ip(f, [6, 30], [430, 60])},${ip(f, [6, 18, 30], [1300, 900, 1050])}) rotate(${f * 14}) scale(0.42)`}><PedalG x={0} y={0} tipo="freno" ojos="susto" boca="grande" /></g></CarreteraC></Cam></Stage>;
};
const P13: F = () => { // Corazón rápido,
  const f = useCurrentFrame();
  return <L tono="vino" d={38} s0={1} s1={1.14}><CorazonX x={540} y={1040} s={2.1} bpm={150} ojos="susto" boca="o" /><path d={`M-60,1590 ${Array.from({ length: 12 }).map((_, i) => { const x = i * 130 - ((f * 16) % 130); return `L${x},1590 l24,-26 l22,120 l26,-210 l24,150 l14,-34`; }).join(' ')} L1300,1590`} stroke="#ffe27a" strokeWidth={13} fill="none" strokeLinejoin="round" /></L>;
};
const P14: F = () => <S d={34} s0={1.12} s1={1}><Bano vapor={false} lavaboY={2500}><ManosS piel={R.ana.piel} pielS={R.ana.pielS} /></Bano></S>; // manos sudadas,
const P15: F = () => { // y esa pregunta: ¿qué dije anoche?
  const f = useCurrentFrame(), z = f > 32;
  return <S d={76} s0={1} s1={1.18} cy={1030}><Sala piso={1580}><Sillon x={540} y={1190} w={900} c="#5a4a9a" /><Persona r={AP} x={540} y={1120} s={1.1} cabeza={{ boca: z ? 'dientes' : 'ondulada', cejas: 'preocupado', mira: [0, z ? -0.2 : 0.9], ojeras: 1, parpadea: false }} brazoI={{ e: [-260, 190], m: [-90, 210], mano: 'puño' }} brazoD={{ e: [260, 190], m: [90, 210], mano: 'puño' }} mov={susto(f, 33)} /><g transform="translate(540,1330)"><rect x={-78} y={-130} width={156} height={270} rx={28} fill="#2a2a3a" {...P} strokeWidth={13} /><circle cy={-86} r={18} fill="#6ec8ff" /></g>{[[180, 760, 1], [900, 740, 1.1], [150, 1080, 0.8], [940, 1060, 0.85]].map(([x, y, s], i) => { const k = Math.max(0.01, pop(f, 18 + i * 6)) * s; return <g key={i} transform={`translate(${x},${y + Math.sin(f / 6 + i) * 10}) scale(${k})`}><path d="M-110,-110 L110,-110 Q136,-110 136,-84 L136,50 Q136,76 110,76 L10,76 L-40,130 L-40,76 L-110,76 Q-136,76 -136,50 L-136,-84 Q-136,-110 -110,-110 Z" fill={['#ff8ac0', '#ffd23f', '#7ad8ff', '#9ae07a'][i]} {...P} strokeWidth={12} /><text y={44} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={170} fill={INK}>?</text></g>; })}</Sala></S>;
};
const P16: F = () => { // A las personas tímidas les puede pegar más.
  const f = useCurrentFrame(), a = ip(f, [6, 22], [120, 0]);
  return <S d={82} s0={1} s1={1.08}><Posada piso={1580}><DolorMetro x={760} y={960} s={0.66} v={ip(f, [30, 56], [0.35, 0.95])} /><Pers r={R.kevin} x={380 - a} y={1110} s={1.02} pantalon="#3a3a5a" cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.7, 0.2], rubor: 1, sudor: 1 }} brazoI={{ e: [-250, 200], m: [-60, 250], mano: 'puño' }} brazoD={{ e: [250, 200], m: [60, 260], mano: 'puño' }} mov={rebote(f, 2, 0.4)} /><Planta x={200} y={1640} s={2.1} /></Posada></S>;
};
const P17: F = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <S d={30} s0={1.04} s1={1.13}><Consultorio piso={1580}><Pers r={R.doctora} x={540} y={1110} s={1.08} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} brazoI={pose('jarras').brazoI} brazoD={{ e: [290, 60], m: [270, -190], mano: 'señala' }} mov={salto(f, 4, 60)} /></Consultorio></S>;
};
const P18: F = () => { const f = useCurrentFrame(); return <S d={22} s0={0.96} s1={1.08} c={['#3ac0c8', '#06343e']}><Rayos c="#d0ffff" /><VasoA x={540} y={1120 + salto(f, 0, 90).dy} s={1.75} capa /></S>; }; // Agua,
const P19: F = () => { // comida,
  const f = useCurrentFrame();
  return <S d={22} s0={1} s1={1.08} c={['#ffb04a', '#7a2a0a']}><Rayos c="#fff0b8" /><rect x={-300} y={1430} width={1700} height={900} fill="#c83a4a" {...P} strokeWidth={15} />{[0, 1, 2].map((i) => <path key={i} d={`M${400 + i * 140},780 q${40 * Math.sin(f / 4 + i)},-60 0,-110 q${-40 * Math.sin(f / 4 + i)},-50 0,-100`} stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.6} />)}<path d="M130,960 Q150,1430 540,1440 Q930,1430 950,960 Z" fill="#3f7fe0" {...P} strokeWidth={17} /><path d="M200,1060 q60,44 120,0 t120,0 t120,0 t120,0 t120,0 t80,0" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" /><ellipse cx={540} cy={960} rx={410} ry={110} fill="#ff8a3a" {...P} strokeWidth={16} />{[[360, 950, '#7ed957'], [470, 1000, '#ffe45a'], [600, 930, '#7ed957'], [720, 980, '#ffe45a'], [540, 900, '#fff4d8']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={(y as number) + Math.sin(f / 4 + i) * 6} r={42} fill={c as string} {...P} strokeWidth={9} />)}<g transform="translate(540,1240)"><path d="M-110,-20 q36,-44 72,0 M38,-20 q36,-44 72,0" stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-60,40 Q0,120 60,40 Z" fill="#7a2030" {...P} strokeWidth={11} /></g></S>;
};
const P20: F = () => { // dormir,
  const f = useCurrentFrame();
  return <S d={24} s0={1.02} s1={1.1}><NocheNevada suelo={2400} muneco={false} farol={false}><rect x={110} y={820} width={860} height={760} rx={60} fill="#8a5a3a" {...P} strokeWidth={16} /><rect x={230} y={960} width={620} height={300} rx={90} fill="#fff" {...P} strokeWidth={14} /><g transform={`translate(540,1100) scale(1.02)`}><CabezaPersona r={AP} boca="sonrisa" dormido /></g></NocheNevada><rect x={-300} y={1560} width={1700} height={900} fill="#5a3424" {...P} strokeWidth={15} /><Cobija y={1310} c="#7a5ae0" /></S>;
};
const P21: F = () => { // y no curarla con otra copa.
  const f = useCurrentFrame(), k = pop(f, 26);
  return <S d={58} s0={1} s1={1.07}><Sala piso={1580}><Persona r={AS} x={300} y={1110} s={1.02} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0.9, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [270, 150], m: [310, 20], mano: 'abierta' }} /><Copa x={800} y={1060} s={1.05} caras ojos="feliz" />{f > 25 && <ProhibeL x={795} y={1040} s={1.15 * k} />}</Sala></S>;
};
const P22: F = () => { // Casi siempre se pasa en un día.
  const f = useCurrentFrame(), t = lin(f, [2, 44], [0.04, 1]);
  return <L tono="petroleo" d={54} s0={1} s1={1.04}><CurvaAns t={t}>{(x, y) => <g transform={`translate(${x},${y - 100}) scale(0.42)`}><Cerebro ojos={t > 0.92 ? 'feliz' : t > 0.4 ? 'susto' : 'feliz'} boca={t > 0.92 ? 'grande' : t > 0.4 ? 'o' : 'sonrisa'} /></g>}</CurvaAns></L>;
};
const P23: F = () => { // Pero si tiemblas mucho,
  const f = useCurrentFrame(), v = Math.sin(f * 1.25) * 7;
  return <S d={40} s0={1.02} s1={1.14}><Bano vapor={false} lavaboY={2500}>{[-1, 1].map((g) => <g key={g} opacity={0.35} transform={`translate(${g * 34},0)`}><Persona r={AP} x={540 + v} y={1100} s={1.12} cabeza={{ boca: 'dientes', cejas: 'preocupado', parpadea: false }} {...pose('encoge', f)} /></g>)}<Persona r={AP} x={540 + v} y={1100} s={1.12} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.8], ojeras: 1, sudor: 1, parpadea: false }} {...pose('encoge', f)} /></Bano></S>;
};
const P24: F = () => { // te confundes,
  const f = useCurrentFrame();
  return <S d={28} s0={1.02} s1={1.12} c={['#a05ae0', '#200a40']}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={540} cy={1000} r={((i * 170 + f * 8) % 850) + 20} fill="none" stroke="#e0b8ff" strokeWidth={36} opacity={0.3} />)}<g transform={`rotate(${Math.sin(f / 5) * 8},540,1500)`}><Persona r={AP} x={540} y={1130} s={1.16} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [Math.cos(f / 3), Math.sin(f / 3)], ojeras: 1, parpadea: false }} {...pose('piensa', f)} /></g>{[0, 1, 2, 3, 4].map((i) => { const a = f / 6 + i * 1.256; return <path key={i} d="M0,-44 L13,-14 L46,-12 L20,8 L30,40 L0,22 L-30,40 L-20,8 L-46,-12 L-13,-14 Z" fill="#ffd23f" {...P} strokeWidth={8} transform={`translate(${540 + Math.cos(a) * 300},${680 + Math.sin(a) * 70}) scale(${1 + Math.sin(a) * 0.3})`} />; })}</S>;
};
const P25: F = () => { // o ves cosas que no están,
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.08}><Recamara hora={3} camaY={2400}><ElefanteV x={730 + Math.sin(f / 8) * 16} y={1130} s={0.95} o={0.55 + 0.25 * Math.sin(f / 6)} /><Persona r={AP} x={300} y={1130} s={1} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, -0.1], ojeras: 1, parpadea: false }} brazoI={{ e: [-250, 190], m: [-180, 340], mano: 'puño' }} brazoD={{ e: [260, 130], m: [250, -40], mano: 'señala' }} mov={susto(f, 6)} /></Recamara></S>;
};
const P26: F = () => { // ve a urgencias.
  const f = useCurrentFrame();
  return <S d={40} c={['#4a7ae0', '#0a1440']}><rect x={-300} y={1500} width={1700} height={900} fill="#4a5068" {...P} strokeWidth={15} />{[0, 1, 2, 3].map((i) => <rect key={i} x={((i * 380 - f * 34) % 1520 + 1520) % 1520 - 220} y={1640} width={200} height={26} rx={10} fill="#fff" />)}<Hospital x={640} y={1500} s={0.95} /><Ambulancia x={ip(f, [0, 26], [-300, 480])} y={1430} s={0.98} /></S>;
};
const P27: F = () => { // Y respira:
  const f = useCurrentFrame();
  return <S d={42} s0={1} s1={1.1} c={['#4ab8f0', '#08305a']}><Rayos c="#e0f8ff" /><g transform={`translate(540,1100) scale(${ip(f, [0, 30], [1.5, 1.95])})`}><Pulmones periodo={3} ojos="feliz" boca="grande" /></g></S>;
};
const Baila: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 4) * 11})`}><Pers r={AF} x={0} y={0} s={1} pantalon="#f6d4bc" cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4] }} brazoI={{ e: [-280, 20], m: [-300 + Math.sin(f / 3) * 60, -210], mano: 'abierta' }} brazoD={{ e: [280, 160], m: [170 + Math.sin(f / 3) * 70, 320], mano: 'puño' }} mov={rebote(f, 1.6, 1)} /><Gorro x={40} y={-350} s={0.95} r={14} /></g>;
const P28: F = () => { // nadie recuerda tu baile.
  const f = useCurrentFrame();
  return <S d={62} s0={1.12} s1={1}><Disco><Baila x={540} y={1090} s={1} f={f} /></Disco></S>;
};
const P29: F = () => { // Bueno... solo los que lo grabaron.
  const f = useCurrentFrame(), z = f > 23;
  if (!z) return <S d={24} s0={1.1} s1={1.35} cy={900}><Parque camino={1500}><Persona r={AS} x={540} y={1090} s={1.2} cabeza={{ boca: 'culpable', cejas: 'arriba', mira: [Math.sin(f / 4), 0], parpadea: false }} {...pose('encoge', f)} /></Parque></S>;
  return <S d={120} s0={1.12} s1={1}><Disco><Baila x={540} y={940} s={0.62} f={f} />{[0, 1, 2, 3, 4].map((i) => { const x = [150, 540, 930, 330, 750][i], y = [1230, 1350, 1230, 1520, 1520][i], k = pop(f, 23 + i * 5); return <CelGraba key={i} x={x} y={y + (1 - Math.min(1, k)) * 900} s={i > 2 ? 0.88 : 0.78} r={[-7, 0, 7, -4, 5][i] + Math.sin(f / 7 + i) * 2} mano={[R.tono, R.beto, R.kevin, R.doctora, R.memo][i].piel} c={['#2a2a3a', '#e8305a', '#3f7fe0', '#2fa88a', '#ffb03a'][i]}><Baila x={0} y={-10} s={0.32} f={f} /></CelGraba>; })}</Disco><Impacto x={540} y={1000} t={(f - 24) / 16} r={520} c="#fff" /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [63, P2, 'zoom'], [104, P3, 'destello'], [154, P4, 'empuje'], [212, P5, 'barrido'], [263, P6, 'fundido'], [305, P7, 'zoom'], [336, P8, 'iris'], [403, P9, 'barrido'], [464, P10, 'fundido'],
  [520, P11, 'empuje'], [561, P12, 'destello'], [603, P13, 'zoom'], [639, P14, 'barrido'], [671, P15, 'iris'], [747, P16, 'barrido'], [826, P17, 'empuje'], [855, P18, 'destello'], [875, P19, 'barrido'], [894, P20, 'fundido'],
  [917, P21, 'iris'], [976, P22, 'zoom'], [1031, P23, 'destello'], [1071, P24, 'zoom'], [1098, P25, 'barrido'], [1147, P26, 'empuje'], [1185, P27, 'fundido'], [1224, P28, 'iris'], [1283, P29, 'barrido'],
];
const CLAVES = ['cruda', 'ansiedad', 'acelerador', 'freno', 'gaba', 'glutamato', 'activa', 'paz', 'equilibrio', 'empuja', 'va', 'frena', 'corazón', 'sudadas', 'anoche', 'tímidas', 'agua', 'comida', 'dormir', 'copa', 'día', 'tiemblas', 'confundes', 'urgencias', 'respira', 'baile', 'grabaron'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
