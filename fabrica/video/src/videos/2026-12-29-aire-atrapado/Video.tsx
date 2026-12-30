/**
 * ¿Por qué a veces suena un gasecito ahí abajo, si no es un gas? (2026-12-29, cuarta tanda). Protagonista: Mariana (con la cuevita flexible, los airitos, el suelo pélvico-hamaca y la trompeta).
 * Ciencia: aire atrapado (flato vaginal); no viene del intestino y no huele; ejercicio, relaciones, posparto. Mal olor, dolor o fuga → médico. Ver fuentes.md. Todo con metáforas, nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Sala, Playa } from '../../lib/Invierno';
import { Gimnasio } from '../../lib/Lugares';
import { Bano, Parque, RayoDolor } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Piernas, BebeEnvuelto, Flechota } from '../../lib/Piezas';
import { Gas, Corazones, Corazon } from '../../lib/Utileria';
import { Airito } from '../../lib/Oido';
import { DefsC, Jabon } from '../../lib/Comezon';
import { DefsLb, ProhibeL } from '../../lib/Labio';
import { DefsF, MusculoP } from '../../lib/Fontaneria';
import { DefsT, PuertaB } from '../../lib/Trono';
import { DefsOb, BarraP, Fuegos } from '../../lib/Obra';
import { DefsCc, Perilla } from '../../lib/Caracol';
import { NotaM } from '../../lib/Voz';
import { DefsAi, CuevaR, posCueva, CuevaP, SalonYoga, YogaVela, YogaPerro, Loto, DosRutas, HamacaS, TrompetaP, Escenario, Soplo } from '../../lib/Aire';
import tiempos from './tiempos.json';

export const TOTAL = 1437;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const MA: Rasgos = { ...R.mariana, ropa: 'tirantes', color: '#2fc8b0', colorS: '#1a9a88', manga: 'ninguna', extras: ['aros'] };
const PA = '#ff5a8a';
const D: React.FC = () => <><DefsAi /><DefsC /><DefsLb /><DefsF /><DefsT /><DefsOb /><DefsCc /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.05, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; cy?: number }> = ({ c = '#fff', cy = 1080 }) => { const f = useCurrentFrame(); return <g opacity={0.22} transform={`rotate(${f * 0.8},540,${cy})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M540,${cy} L460,-800 L620,-800 Z`} fill={c} transform={`rotate(${i * 30},540,${cy})`} />)}</g>; };

const P1: F = () => { // ¿Por qué a veces suena un gasecito ahí abajo,
  const f = useCurrentFrame(), son = f > 22, [dx, dy] = shake(f, f > 22 && f < 40 ? 10 : 0);
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [30, 48], [540, 560])} cy={ip(f, [30, 48], [1070, 1180])} s={ip(f, [0, 20, 30, 48], [1, 1.06, 1.06, 1.32])}><SalonYoga piso={1400}>
    <Persona r={R.kevin} x={190} y={1080} s={0.62} cabeza={{ boca: son ? 'o' : 'sonrisa', cejas: son ? 'arriba' : 'normal', mira: [0.9, 0.2] }} mov={susto(f, 24)} /><Persona r={R.ximena} x={900} y={1080} s={0.62} cabeza={{ boca: son ? 'o' : 'sonrisa', cejas: son ? 'arriba' : 'normal', mira: [-0.9, 0.2] }} mov={susto(f, 26)} />
    <g transform={`translate(${dx},${dy})`}><YogaPerro x={560} y={1590} s={1.02} rasgos={MA} pant={PA} cab={{ boca: son ? 'dientes' : 'sonrisa', cejas: son ? 'preocupado' : 'normal', rubor: son ? 1 : 0, sudor: son ? 1 : 0, parpadea: false }} salta={son && f < 34 ? 1 : 0} /></g>
    {son && <><Impacto x={760} y={1110} t={(f - 22) / 14} r={260} c="#fff27a" />{[0, 1, 2].map((i) => { const p = lin(f, [22 + i * 4, 50 + i * 4], [0, 1]); return p > 0 && p < 1 ? <Airito key={i} x={730 + p * 330} y={1130 - p * (i * 70 - 60)} s={1.1 - p * 0.3} boca="grande" seed={i} /> : null; })}</>}
  </SalonYoga></Cam></Stage>;
};
const P2: F = () => { // si no es un gas?
  const f = useCurrentFrame();
  return <S d={38} c={['#8ab82a', '#1c300a']}><Rayos c="#e8ff9a" /><Gas x={540} y={1130 + Math.sin(f / 6) * 14} s={3.1} /><ProhibeL x={540} y={1120} s={2.1 * pop(f, 10)} /></S>;
};
const P3: F = () => { // Porque tu zona íntima atrapó aire.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [0, 16, 77], [540, 640, 640])} cy={ip(f, [0, 16], [1040, 985])} s={ip(f, [0, 16, 77], [0.8, 1.12, 1.24])}><CuevaR ojos="susto" boca="o" brilla={lin(f, [30, 50], [0, 1])}>{[0, 1, 2, 3, 4].map((i) => <Airito key={i} x={470 + (i % 3) * 165 + Math.sin(f / 9 + i * 2) * 34} y={1040 + Math.floor(i / 3) * 160 + Math.cos(f / 8 + i) * 26} s={1.35} ojos={i % 2 ? 'susto' : 'feliz'} boca={i % 2 ? 'o' : 'grande'} seed={i * 1.4} />)}</CuevaR></Cam></Stage>;
};
const P4: F = () => { // Imagina una cuevita flexible.
  const f = useCurrentFrame(), e = f < 32 ? 0 : Math.sin((f - 32) / 4.5);
  return <S d={70} s0={0.98} s1={1.08}><Parque camino={1500}><CuevaP x={540} y={1240} s={1.02} estira={e} ojos={f > 32 ? 'feliz' : 'normal'}><Airito x={0} y={180} s={1.1} /></CuevaP></Parque></S>;
};
const P5: F = () => { // Haces yoga,
  const f = useCurrentFrame();
  return <S d={36} s0={1.02} s1={1.12}><Playa horizonte={1180}><circle cx={800} cy={700} r={120} fill="#ffe27a" {...P} strokeWidth={11} /><Loto x={540} y={1530} s={1.02} rasgos={MA} pant={PA} cab={{ boca: 'sonrisa', dormido: true }} cabezaDy={Math.sin(f / 8) * 5} /></Playa></S>;
};
const P6: F = () => { // levantas las piernas,
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.05}><SalonYoga piso={1420}><YogaVela x={520} y={1590} s={1.12} rasgos={MA} pant={PA} sube={ip(f, [2, 20], [0, 1])} cab={{ boca: 'sonrisa', mira: [0.5, -0.5] }} /></SalonYoga></S>;
};
const P7: F = () => { // y el aire se cuela.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [0, 46], [470, 560])} cy={1080} s={ip(f, [0, 46], [1, 1.1])}><CuevaR ojos="normal" boca="plana">{[0, 1, 2, 3, 4].map((i) => { const [x, y] = posCueva(lin(f, [-6 + i * 6, 26 + i * 6], [0.05, 1 - i * 0.09]), (i - 2) * 80); return <Airito key={i} x={x} y={y} s={1.15} boca="grande" empuja={f < 26 + i * 6 ? 1 : 0} seed={i} />; })}</CuevaR><Soplo x={-60} y={1180} dir={1} c="#fff" s={0.9} /></Cam></Stage>;
};
const P8: F = () => { // Luego cambias de postura,
  const f = useCurrentFrame();
  return <S d={48} s0={1.02} s1={1.1}><Parque camino={1440}><YogaPerro x={550} y={1580} s={1.2} rasgos={MA} pant={PA} tapete="#ff8a3a" cab={{ boca: 'sonrisa', cejas: 'arriba' }} salta={Math.max(0, Math.sin(f / 5)) * 0.4} /></Parque></S>;
};
const P9: F = () => { // la cuevita se aprieta,
  const f = useCurrentFrame(), a = ip(f, [4, 30], [0, 0.85]), [dx] = shake(f, 5);
  return <Stage bokeh={false}><D /><Cam cx={600} cy={1080} s={ip(f, [0, 40], [1.05, 1.14])}><CuevaR aprieta={a} ojos="cerrados" boca="plana">{[0, 1, 2, 3, 4].map((i) => <Airito key={i} x={640 + dx + ((i % 3) - 1) * (165 - a * 80)} y={1070 + Math.floor(i / 3) * (140 - a * 80)} s={1.15 - a * 0.3} ojos="susto" boca="o" seed={i} />)}</CuevaR><Flechota x={640} y={760 + a * 60} s={1.1} /><Flechota x={640} y={1500 - a * 60} s={1.1} r={180} /></Cam></Stage>;
};
const P10: F = () => { // y el aire sale de golpe.
  const f = useCurrentFrame(), [dx, dy] = shake(f, f < 34 ? 13 : 0);
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [0, 20], [560, 430]) + dx} cy={1080 + dy} s={ip(f, [0, 52], [1.12, 1])}><CuevaR aprieta={ip(f, [0, 30, 50], [0.85, 0.85, 0.2])} ojos="susto" boca="o">{[0, 1, 2, 3, 4].map((i) => { const [x, y] = posCueva(1 - lin(f, [i * 5, 15 + i * 5], [0.1, 1.15]), (i - 2) * 40); return <Airito key={i} x={x} y={y} s={1.05} ojos="feliz" boca="grande" empuja={-1} seed={i} />; })}</CuevaR><Soplo x={250} y={1180} s={1.1} dir={-1} n={6} c="#fff27a" /><Impacto x={150} y={1180} t={(f - 3) / 16} r={420} c="#fff27a" /></Cam></Stage>;
};
const P11: F = () => <L tono="noche" d={50} s0={1.02} s1={1.06}><DosRutas /></L>; // No viene de tu intestino:
const P12: F = () => { // por eso no huele.
  const f = useCurrentFrame();
  return <S d={40} s0={1.02} s1={1.12}><Sala piso={1600}><Persona r={R.kevin} x={740} y={1160} s={1.12} inclina={-6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0], dormido: f > 14 }} /><Airito x={300} y={1010} s={3} ojos="feliz" /><g transform={`translate(300,${850 + Math.sin(f / 4) * 5}) scale(1.2)`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-34} rx={22} ry={30} fill="#ff9ac8" {...P} />)}<circle r={20} fill="#ffd23f" {...P} /></g></Sala></S>;
};
const P13: F = () => { // También pasa en la intimidad,
  const f = useCurrentFrame();
  return <S d={54} s0={1} s1={1.1} c={['#8a2a6a', '#1c0620']}><rect x={-500} y={-400} width={2100} height={2900} fill="#7a2a62" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-140 + i * 120},-400 L${-140 + i * 120},1640`} stroke="#9a3a7a" strokeWidth={34} />)}<rect x={-500} y={1630} width={2100} height={900} fill="#4a1a3a" {...P} strokeWidth={14} />
    {[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 440},900)`}><circle r={150} fill="#ffb04a" opacity={0.25 + 0.05 * Math.sin(f / 4)} /><path d="M-50,40 L-28,-60 L28,-60 L50,40 Z" fill="#ffe27a" {...P} strokeWidth={10} /></g>)}
    <PuertaB x={540} y={1080} s={0.98} c="#ff7ab0" /><g transform={`translate(540,900) scale(${1 + 0.08 * Math.sin(f / 3)})`}><Corazon x={0} y={0} s={2.3} cara /></g><Corazones x={540} y={1150} n={8} /><path d={`M610,1545 q60,-40 130,0 l-10,70 l-110,0 Z`} fill="#6ac0ff" {...P} strokeWidth={11} /><path d="M330,1560 q60,-46 130,-4 l-8,60 l-116,0 Z" fill="#ffd23f" {...P} strokeWidth={11} /></S>;
};
const P14: F = () => { // con el ejercicio,
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 7)) * 70;
  return <S d={36} s0={1.02} s1={1.1}><Gimnasio piso={1540}><Pers r={R.deportista} x={540} y={1070 + b * 0.5} s={1.0} pantalon="#2a3a7a" cabeza={{ boca: 'dientes', cejas: 'enojo', sudor: 1, mira: [0, -0.4] }} brazoI={{ e: [-300, 10], m: [-250, -170], mano: 'puño' }} brazoD={{ e: [300, 10], m: [250, -170], mano: 'puño' }} /><BarraP x={540} y={880 + b * 0.5} s={0.95} w={330} /></Gimnasio></S>;
};
const P15: F = () => { // o después de tener un bebé,
  const f = useCurrentFrame();
  return <S d={46} s0={1.03} s1={1.15}><Sala piso={1620}><Persona r={{ ...R.ana, ropa: 'sueter', color: '#8ac86a', colorS: '#6aa84a' }} x={540} y={1140} s={1.22} inclina={5} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.1, 1], ojeras: 0.8 }} brazoI={{ e: [-250, 220], m: [40, 300], mano: 'abierta' }} brazoD={{ e: [260, 210], m: [90, 300], mano: 'abierta' }} /><BebeEnvuelto x={560} y={1370 + Math.sin(f / 9) * 6} s={1.5} /></Sala></S>;
};
const P16: F = () => { // si el suelo pélvico está flojito.
  const f = useCurrentFrame(), o = (a: number) => lin(f, [a, a + 6], [0, 1]);
  return <L tono="vino" d={62} s0={0.98} s1={1.03} cy={1080}><HamacaS floja={ip(f, [6, 36], [0, 1])} ojos={f > 22 ? 'sueño' : 'normal'} boca={f > 22 ? 'bostezo' : 'plana'} /><Callout x={600} y={1500} tx={560} ty={1730} t="Suelo pélvico" s={1.6} o={o(8)} /><Callout x={330} y={1165} tx={400} ty={860} t="Vejiga" s={1.5} o={o(20)} /></L>;
};
const P17: F = () => { // Y casi siempre es normal:
  const f = useCurrentFrame();
  return <S d={66} s0={1.02} s1={1.16}><Consultorio piso={1600}><Persona r={R.doctora} x={540} y={1140} s={1.22} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('pulgar', f)} mov={salto(f, 26, 60)} /></Consultorio></S>;
};
const P18: F = () => { // no es suciedad ni falta de higiene.
  const f = useCurrentFrame();
  return <S d={74} s0={1} s1={1.08}><Bano lavaboY={1680}><Persona r={{ ...MA, ropa: 'albornoz', color: '#fff', colorS: '#c8d4e8', manga: 'larga' }} x={400} y={1130} s={1.12} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0.3, 0] }} {...pose('cruzados', f)} /><g transform={`translate(0,${salto(f, 14, 130).dy})`}><Jabon x={810} y={1300} s={0.9} ojos="feliz" /></g>{Array.from({ length: 9 }).map((_, i) => { const p = ((f + i * 11) % 70) / 70; return <circle key={i} cx={130 + i * 105} cy={1600 - p * 900} r={18 + (i % 3) * 14} fill="#e0f8ff" fillOpacity={0.45} stroke="#fff" strokeWidth={6} opacity={1 - p} />; })}</Bano></S>;
};
const P19: F = () => { // ¿Quieres que suene menos?
  const f = useCurrentFrame(), v = ip(f, [6, 32], [0.95, 0.15]);
  return <S d={40} c={['#5a4ae0', '#120c3a']} s0={1} s1={1.08}><Rayos c="#a8a0ff" /><Perilla x={540} y={1120} s={1.25} v={v} />{[0, 1].map((i) => <NotaM key={i} x={170 + i * 740} y={700 + Math.sin(f / 4 + i) * 30} s={1.5 * (0.3 + v)} c={i ? '#ff7ab0' : '#ffd23f'} />)}</S>;
};
const P20: F = () => { // Entrena ese músculo:
  const f = useCurrentFrame();
  return <S d={54} s0={1.02} s1={1.14}><Gimnasio piso={1530}><MusculoP x={540} y={1160 + salto(f, 20, 90).dy} s={1.02} pose="fuerte" banda ojos="feliz" boca="grande" /></Gimnasio></S>;
};
const P21: F = () => { // aprieta como si aguantaras la pipí,
  const f = useCurrentFrame(), [dx] = shake(f, 5);
  return <S d={64} s0={1} s1={1.1}><Bano lavaboY={2600} vapor={false}><PuertaB x={840} y={1110} s={0.86} c="#5a9ae0" /><Piernas x={400 + dx} y={1450} s={1.1} c={PA} cruza={1} zapato="#fff" /><Persona r={MA} x={400 + dx} y={1060} s={1} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.9, 0.1], sudor: 1 }} brazoI={{ e: [-250, 220], m: [-60, 350], mano: 'puño' }} brazoD={{ e: [250, 220], m: [70, 350], mano: 'puño' }} /></Bano></S>;
};
const P22: F = () => { // y suelta.
  const f = useCurrentFrame();
  return <L tono="petroleo" d={30} s0={1.02} s1={1.05}><HamacaS floja={ip(f, [0, 8, 20], [0, 0, 0.35])} brinco={ip(f, [0, 8, 20], [1, 1, 0])} ojos={f > 12 ? 'feliz' : 'cerrados'} boca={f > 12 ? 'grande' : 'plana'} /></L>;
};
const P23: F = () => { // Pero si huele muy mal,
  const f = useCurrentFrame();
  return <S d={54} s0={1} s1={1.1} c={['#7a9a1a', '#1a2406']}><rect x={-500} y={1560} width={2100} height={900} fill="#4a5a1a" {...P} strokeWidth={14} />{[[220, 830, 1.5], [860, 760, 1.3], [180, 1330, 1.7], [900, 1320, 1.6]].map(([x, y, s], i) => <Gas key={i} x={x + Math.sin(f / 7 + i) * 26} y={y} s={s} cara={i > 1} />)}<Persona r={R.tono} x={540} y={1150} s={1.05} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mejillasLlenas: 0.9, mira: [Math.sin(f / 5), 0.3], parpadea: false }} brazoI={{ e: [-250, 190], m: [-30, -70], mano: 'puño' }} /></S>;
};
const P24: F = () => { // duele,
  const f = useCurrentFrame();
  return <S d={24} s0={1.04} s1={1.14} c={['#e8404a', '#3a0610']}><Rayos c="#ff9a8a" /><Persona r={MA} x={540} y={1090} s={1.25} inclina={6} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} brazoI={{ e: [-250, 210], m: [-60, 330], mano: 'abierta' }} brazoD={{ e: [250, 210], m: [60, 330], mano: 'abierta' }} />{[-1, 1].map((g) => <RayoDolor key={g} x={540 + g * 330} y={1430} s={1.7} r={g * 20} />)}</S>;
};
const P25: F = () => { // o se te escapa algo más,
  const f = useCurrentFrame();
  return <L tono="vino" d={52} s0={1} s1={1.05} cy={1130}><rect x={-500} y={-400} width={2100} height={2900} fill="#ff2a2a" opacity={0.16 + 0.14 * Math.sin(f / 3)} /><HamacaS floja={1} gotea ojos="susto" boca="o" /></L>;
};
const P26: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={36}><Consultorio piso={1580}><Pers r={R.ramiro} x={760} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Pers r={MA} x={280} y={1100} s={0.95} pantalon={PA} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} mov={rebote(f, 1, 0.5)} /></Consultorio></S>;
};
const P27: F = () => { // Así que no fue un gas:
  const f = useCurrentFrame();
  return <S d={56} s0={1.02} s1={1.12}><SalonYoga piso={1560}><Pers r={MA} x={400} y={1090} s={1.02} pantalon={PA} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.5, 0] }} {...pose('jarras', f)} /><g transform={`translate(840,${1010 + Math.sin(f / 6) * 14})`}><Gas x={0} y={0} s={1.45} /><ellipse cy={-190} rx={92} ry={25} fill="none" stroke={INK} strokeWidth={34} /><ellipse cy={-190} rx={92} ry={25} fill="none" stroke="#ffe27a" strokeWidth={18} /></g></SalonYoga></S>;
};
const P28: F = () => { // fue... un solo de trompeta.
  const f = useCurrentFrame(), z = f >= 30, [dx, dy] = shake(f, z && f < 90 ? 7 : 0);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 28, 36, 128], [1.25, 1.35, 1, 1.1])}><Escenario piso={1500}>{z && <Fuegos n={5} />}
    <Pers r={{ ...MA, ropa: 'vestido', color: '#ffc83a', colorS: '#d89a1a', color2: '#fff', manga: 'ninguna' } as Rasgos} x={420} y={1060} s={0.98} pantalon="#5a2a7a" cabeza={{ boca: 'o', cejas: 'arriba', dormido: z, mejillasLlenas: z ? 1 : 0, mira: [0.6, 0] }} brazoI={{ e: [-250, 100], m: [30, -40], mano: 'puño' }} brazoD={{ e: [290, 120], m: [190, 0], mano: 'puño' }} mov={z ? rebote(f, 1.1, 0.7) : undefined} />
    {z ? <><g transform={`translate(${dx},${dy})`}><TrompetaP x={715} y={960 + Math.sin(f / 4) * 14} s={0.66} r={-10} toca /></g>{[0, 1, 2, 3, 4].map((i) => { const p = ((f * 1.6 + i * 12) % 60) / 60; return <NotaM key={i} x={(i % 2 ? 930 : 120) + Math.sin(f / 6 + i) * 40} y={920 - p * 380 + (i % 2 ? -90 : 200)} s={1.3} c={['#ffd23f', '#ff7ab0', '#6ae0ff', '#9aff7a', '#fff'][i]} />; })}{[170, 330].map((x, i) => <Airito key={x} x={x} y={1440 - Math.abs(Math.sin(f / 5 + i)) * 90} s={1.5} boca="grande" seed={i} />)}<Impacto x={715} y={960} t={(f - 30) / 18} r={560} c="#fff27a" /></> : null}
  </Escenario></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [77, P2, 'destello'], [115, P3, 'zoom'], [192, P4, 'iris'], [262, P5, 'barrido'], [295, P6, 'empuje'], [331, P7, 'zoom'], [377, P8, 'barrido'], [426, P9, 'zoom'], [466, P10, 'destello'],
  [518, P11, 'empuje'], [565, P12, 'barrido'], [602, P13, 'iris'], [653, P14, 'barrido'], [686, P15, 'fundido'], [728, P16, 'zoom'], [787, P17, 'empuje'], [850, P18, 'barrido'], [922, P19, 'destello'], [960, P20, 'empuje'],
  [1012, P21, 'barrido'], [1074, P22, 'zoom'], [1102, P23, 'fundido'], [1152, P24, 'destello'], [1170, P25, 'zoom'], [1219, P26, 'barrido'], [1255, P27, 'iris'], [1309, P28, 'destello'],
];
const CLAVES = ['gasecito', 'gas', 'aire', 'cuevita', 'flexible', 'yoga', 'cuela', 'aprieta', 'golpe', 'intestino', 'huele', 'intimidad', 'ejercicio', 'bebé', 'pélvico', 'normal', 'higiene', 'menos', 'músculo', 'pipí', 'mal', 'duele', 'médico', 'trompeta'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
