/**
 * ¿Por qué se te rozan los muslos al caminar? (2026-12-29, tercera tanda). Protagonista: Sofi (con las lijas, el sudor, el short, la vaselina, la toalla y la Dra. Lupe).
 * Ciencia: fricción piel-piel o tela-piel; el sudor ablanda la capa externa y la fricción la desgasta. Más de una semana, mal olor o pus → médico. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, mix, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Playa, Sala, CalleNavidad } from '../../lib/Invierno';
import { Gimnasio } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Flama, HojaCal } from '../../lib/Piezas';
import { Gas } from '../../lib/Utileria';
import { DefsC, Jabon } from '../../lib/Comezon';
import { DefsLb, BalsamoP, CorteLab, ProhibeL } from '../../lib/Labio';
import { DefsFo, GranoP } from '../../lib/Folicu';
import { DefsM, Lavadora } from '../../lib/Flujo';
import { DefsT, PuertaB } from '../../lib/Trono';
import { DefsOb, Fuegos } from '../../lib/Obra';
import { DefsRo, PiernasG, PielPiel, LijaP, SudorP, VaselinaP, ShortP, ToallaR, CamisetaS, Desierto, PiernasV, SombreroV } from '../../lib/Roce';
import tiempos from './tiempos.json';

export const TOTAL = 1402;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const SO: Rasgos = { ...R.pareja, ropa: 'tirantes', color: '#ff5a8a', colorS: '#d03a68', manga: 'ninguna', accesorio: '#ffd23f', extras: ['aros'] };
const PI = SO.piel, AZ = '#3a62c8';
const D: React.FC = () => <><DefsRo /><DefsC /><DefsLb /><DefsFo /><DefsM /><DefsT /><DefsOb /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: "petroleo" | "vino" | "noche" | "ambar"; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Llamas: React.FC<{ pts: [number, number, number][]; cara?: boolean }> = ({ pts, cara = false }) => { const f = useCurrentFrame(); return <g>{pts.map(([x, y, s], i) => <Flama key={i} x={x} y={y} s={s * (1 + 0.1 * Math.sin(f / 2 + i))} cara={cara} />)}</g>; };

const P1: F = () => { // ¿Por qué se te rozan los muslos al caminar?
  const f = useCurrentFrame(), z = f >= 26, [dx] = shake(f, 7);
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [8, 26], [1080, 1420])} s={ip(f, [0, 14, 26], [1, 1.1, 2.6])}><Parque camino={1600}><Pers r={SO} x={540} y={1020} s={0.95} pantalon={AZ} cabeza={{ boca: 'sonrisa', mira: [0.4, 0] }} mov={rebote(f, 1.8, 0.9)} /></Parque></Cam></Stage>;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [26, 80], [1, 1.07])}><Parque camino={1650}><g transform={`translate(${dx},0)`}><PiernasG piel={PI} rojo={lin(f, [30, 60], [0, 1])} chispas={1} paso={1.1} caras /></g><Impacto x={540} y={1050} t={(f - 26) / 16} r={560} c="#fff27a" /></Parque></Cam></Stage>;
};
const P2: F = () => { // Porque tus piernas se están
  const f = useCurrentFrame();
  return <S d={44} s0={1} s1={1.08} c={['#ff9a4a', '#7a2a0a']}><PiernasG piel={PI} paso={1.2} caras ojos="enojo" boca="plana" chispas={0.7} /></S>;
};
const P3: F = () => { // lijando solas.
  const f = useCurrentFrame(), k = Math.sin(f / 2.2) * 80;
  return <S d={40} s0={1} s1={1.1} c={['#e8a02a', '#4a1a06']}><LijaP x={350} y={1080 + k} s={1.3} r={-4} /><LijaP x={730} y={1080 - k} s={1.3} r={4} />{Array.from({ length: 12 }).map((_, i) => { const p = ((f * 3 + i * 7) % 36) / 36, a = i * 0.9; return <circle key={i} cx={540 + Math.sin(a) * p * 330} cy={1080 + Math.cos(a) * p * 420 + p * p * 160} r={16 * (1 - p) + 5} fill={i % 2 ? '#fff27a' : '#ff8a2a'} {...P} strokeWidth={5} />; })}</S>;
};
const P4: F = () => { // Con cada paso,
  const f = useCurrentFrame();
  return <S d={42} s0={1} s1={1.05} cy={1100}><CalleNavidad suelo={1560}><Pers r={SO} x={540 + Math.sin(f / 9) * 30} y={1040} s={1.02} pantalon={AZ} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [0, 0.8] }} brazoI={{ e: [-250, 190], m: [-180 - Math.sin(f / 4) * 60, 330 - Math.abs(Math.sin(f / 4)) * 60], mano: 'puño' }} brazoD={{ e: [250, 190], m: [180 - Math.sin(f / 4) * 60, 330 - Math.abs(Math.sin(f / 4)) * 60], mano: 'puño' }} mov={rebote(f, 2, 1)} />{Math.floor(f / 8) % 2 === 0 && <Impacto x={540} y={1530} t={((f % 16) + 1) / 12} r={210} c="#fff27a" />}</CalleNavidad></S>;
};
const P5: F = () => <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(useCurrentFrame(), [0, 42], [1, 1.1])}><PielPiel piel={PI} /></Cam></Stage>; // piel contra piel.
const P6: F = () => { // Y si es tu short,
  const f = useCurrentFrame();
  return <S d={36} c={['#7a5ae0', '#180c3a']}><g opacity={0.25} transform={`rotate(${f},540,1080)`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1080 L460,-700 L620,-700 Z" fill="#fff" transform={`rotate(${i * 30},540,1080)`} />)}</g><ShortP x={540} y={1060 + salto(f, 2, 90).dy} s={1.35} ojos="enojo" boca="plana" /></S>;
};
const P7: F = () => <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(useCurrentFrame(), [0, 42], [1.1, 1])}><PielPiel piel={PI} tela ojos="susto" boca="o" /></Cam></Stage>; // tela contra piel.
const P8: F = () => { // Luego llega el sudor
  const f = useCurrentFrame();
  return <S d={40}><Playa horizonte={1240}><circle cx={820} cy={680} r={150} fill="#ffe27a" {...P} strokeWidth={12} /><SudorP x={ip(f, [0, 14], [-260, 540])} y={1200 - Math.abs(Math.sin(f / 5)) * 40} s={1.6} />{[0, 1, 2, 3].map((i) => <Gota key={i} x={170 + i * 250} y={600 + ((f * 14 + i * 170) % 900)} s={2.6} />)}</Playa></S>;
};
const P9: F = () => { // y lo empeora:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 34], [1, 1.06])}><PielPiel piel={PI} sudor={pop(f, 2)} gasta={lin(f, [0, 30], [0, 0.18])} ojos="susto" boca="triste" vel={1.2} /></Cam></Stage>;
};
const P10: F = () => { // ablanda la capa de afuera,
  const f = useCurrentFrame(), k = lin(f, [4, 38], [0, 1]);
  return <L tono="petroleo" d={46} s0={1.02} s1={1.1} fuera={<Callout x={300} y={1080} tx={360} ty={1480} t="Capa externa" s={1.6} o={lin(f, [8, 14], [0, 1])} />}><CorteLab S={1000 + Math.sin(f / 4) * 8 * k} epi={190 + k * 60} color={mix(PI, '#cfe8f4', k * 0.55)} />{[0, 1, 2, 3, 4].map((i) => { const p = ((f * 2 + i * 11) % 54) / 54; return <Gota key={i} x={130 + i * 205} y={560 + p * 480} s={3} o={p > 0.85 ? (1 - p) / 0.15 : 1} />; })}<SudorP x={540} y={840} s={0.72} mira={[0, 1]} /></L>;
};
const P11: F = () => { // y la fricción la va desgastando.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 64], [1.12, 1])}><PielPiel piel={PI} gasta={lin(f, [0, 46], [0.2, 1])} sudor={0.6} vel={1.5} ojos="susto" boca="grande" /></Cam></Stage>;
};
const P12: F = () => { // Resultado: piel roja,
  const f = useCurrentFrame();
  return <S d={56} s0={1} s1={1.08} cy={1050}><Bano vapor={false} lavaboY={2500}><PiernasG piel={PI} paso={0} rojo={lin(f, [18, 32], [0, 1])} /><Impacto x={540} y={1060} t={(f - 28) / 15} r={420} c="#ff5a4a" /></Bano></S>;
};
const P13: F = () => { // ardor,
  const f = useCurrentFrame(), [dx] = shake(f, 9);
  return <S d={20} s0={1} s1={1.07} c={['#ff5a2a', '#4a0a06']}><g transform={`translate(${dx},0)`}><PiernasG piel={mix(PI, '#ff4a3a', 0.35)} paso={0.3} rojo={1} /></g><Llamas pts={[[400, 1130, 1.7], [680, 1130, 1.7]]} cara /></S>;
};
const P14: F = () => { // y tú caminando como vaquero.
  const f = useCurrentFrame(), x = ip(f, [0, 60], [440, 580]), y = 1000 + Math.sin(f / 4) * 10;
  return <S d={64} s0={1} s1={1.08} cy={1080}><Desierto piso={1520}><PiernasV x={x} y={y + 400} s={0.9} c="#4a6ac8" /><Persona r={SO} x={x} y={y} s={0.92} inclina={Math.sin(f / 4) * 4} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0.6, 0], sudor: 1 }} brazoI={{ e: [-300, 170], m: [-290, 330], mano: 'puño' }} brazoD={{ e: [300, 170], m: [290, 330], mano: 'puño' }} /><SombreroV x={x} y={y - 315} s={0.95} r={Math.sin(f / 4) * 4} /></Desierto></S>;
};
const P15: F = () => { // Y no es por falta de higiene:
  const f = useCurrentFrame();
  return <S d={46}><Bano lavaboY={1660}><Persona r={{ ...SO, ropa: 'albornoz', color: '#fff', colorS: '#c8d4e8', manga: 'larga' }} x={420} y={1130} s={1.12} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0.4, 0] }} {...pose('cruzados', f)} /><Jabon x={810} y={1290} s={0.82} ojos="feliz" /></Bano></S>;
};
const P16: F = () => { // le puede pasar a cualquiera.
  const f = useCurrentFrame();
  return <S d={54} s0={1} s1={1.05}><Gimnasio piso={1520}>{([[R.memo, 170, '#3fae7a'], [R.beto, 420, '#8a5a3a'], [R.ximena, 670, '#c84a8a'], [R.tono, 915, '#4a5a8a']] as [Rasgos, number, string][]).map(([r, x, c], i) => <Pers key={i} r={r} x={x} y={1060 + (i % 2) * 40} s={0.72} pantalon={c} cabeza={{ boca: i % 2 ? 'o' : 'culpable', cejas: 'preocupado', mira: [0, 0.8] }} {...pose('encoge', f)} mov={salto(f, 4 + i * 7, 90)} />)}</Gimnasio></S>;
};
const P17: F = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <S d={28} s0={1.04} s1={1.14}><Consultorio piso={1600}><Persona r={R.doctora} x={540} y={1130} s={1.18} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [290, 60], m: [270, -190], mano: 'señala' }} /></Consultorio></S>;
};
const P18: F = () => { // Vaselina
  const f = useCurrentFrame();
  return <S d={22} c={['#3f9ae0', '#0a2450']}><VaselinaP x={540} y={1150} s={1.5 * pop(f, 0)} tapa={ip(f, [4, 16], [0, 1])} /></S>;
};
const P19: F = () => { // o un bálsamo
  const f = useCurrentFrame();
  return <S d={26} c={['#2ab88a', '#06302a']}><BalsamoP x={540} y={1140} s={1.4 * pop(f, 0)} /></S>;
};
const P20: F = () => { // antes de salir,
  const f = useCurrentFrame();
  return <S d={32}><Sala piso={1600}><PuertaB x={770} y={1070} s={0.96} c="#ff9a5a" abre={ip(f, [4, 22], [0, 0.85])}><rect x={-250} y={-490} width={500} height={1040} fill="#8ad4ff" /><circle cx={90} cy={-250} r={90} fill="#ffe27a" {...P} strokeWidth={10} /><path d="M-250,250 Q0,170 250,250 L250,550 L-250,550 Z" fill="#6ad06a" {...P} strokeWidth={10} /></PuertaB><Pers r={SO} x={300} y={1110} s={0.96} pantalon={AZ} cabeza={{ boca: 'grande', mira: [0.8, 0] }} {...pose('pulgar', f)} mov={rebote(f, 1.4, 0.7)} /></Sala></S>;
};
const P21: F = () => { // shorts que no se suban,
  const f = useCurrentFrame();
  return <S d={44} s0={1} s1={1.08} cy={1050}><Parque camino={1650}><PiernasG piel={PI} short="largo" paso={1} /></Parque></S>;
};
const P22: F = () => { // y cambiarte la ropa sudada.
  const f = useCurrentFrame(), k = ip(f, [26, 46], [0, 1]);
  return <S d={62} c={['#4ab0c8', '#0a2c3a']}><rect x={-300} y={1500} width={1700} height={900} fill="#2a5a70" {...P} strokeWidth={15} /><Lavadora x={740} y={1230} s={0.9} ojos={k > 0.5 ? 'feliz' : 'normal'} boca={k > 0.5 ? 'grande' : 'sonrisa'} gira={k} />{k < 0.97 && <CamisetaS x={270 + k * 470} y={980 + Math.sin(k * 3.14) * -200 + k * 330} s={0.95 - k * 0.65} r={k * 360} />}</S>;
};
const P23: F = () => { // Si ya te rozaste:
  const f = useCurrentFrame();
  return <S d={44} s0={1} s1={1.1}><Sala piso={1620}><Pers r={SO} x={540} y={1080} s={1.02} pantalon={AZ} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} brazoI={{ e: [-260, 210], m: [-110, 400], mano: 'abierta' }} brazoD={{ e: [260, 210], m: [110, 400], mano: 'abierta' }} />{[-1, 1].map((g) => <path key={g} d={`M${540 + g * 210},1560 l${g * 90},-40 M${540 + g * 220},1610 l${g * 100},0 M${540 + g * 210},1660 l${g * 90},40`} stroke="#ff4a3a" strokeWidth={18} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 3)} />)}</Sala></S>;
};
const P24: F = () => { // lava suave,
  const f = useCurrentFrame();
  return <S d={32}><Bano lavaboY={1640}><Jabon x={540} y={1130 + Math.sin(f / 5) * 20} s={1.55} ojos="feliz" boca="sonrisa" r={Math.sin(f / 7) * 5} />{[0, 1, 2, 3].map((i) => <Gota key={i} x={180 + i * 240} y={600 + ((f * 10 + i * 130) % 900)} s={2.4} />)}</Bano></S>;
};
const P25: F = () => { // seca a toquecitos,
  const f = useCurrentFrame(), k = Math.abs(Math.sin(f / 5));
  return <S d={42} c={['#ff9ac0', '#7a2a5a']}><path d="M-200,1500 Q540,1300 1280,1500 L1280,2400 L-200,2400 Z" fill={PI} {...P} strokeWidth={16} /><ellipse cx={540} cy={1470} rx={260} ry={52} fill="#ff4a3a" opacity={0.5 - lin(f, [0, 40], [0, 0.3])} /><ToallaR x={540 + Math.sin(f / 10) * 120} y={1150 - k * 160} s={1.2} />{k < 0.25 && <Impacto x={540} y={1410} t={0.5} r={260} c="#fff" />}</S>;
};
const P26: F = () => { // y nada de tallar.
  const f = useCurrentFrame();
  return <S d={46} c={['#c8303a', '#3a0814']}><LijaP x={540 + Math.sin(f / 2) * (f < 14 ? 60 : 0)} y={1090} s={1.55} ojos={f > 14 ? 'susto' : 'enojo'} boca={f > 14 ? 'triste' : 'grande'} /><ProhibeL x={540} y={1090} s={2.2 * pop(f, 14)} /></S>;
};
const P27: F = () => { // Pero si no mejora en una semana,
  const f = useCurrentFrame();
  return <S d={54} s0={1} s1={1.06} c={['#5a4ae0', '#120c3a']}>{Array.from({ length: 7 }).map((_, i) => <HojaCal key={i} x={[165, 415, 665, 915, 290, 540, 790][i]} y={i < 4 ? 850 : 1210} s={0.88 * pop(f, i * 5)} r={i % 2 ? 3 : -3} c={i === 6 ? '#e8303a' : '#3f7fe0'}><text y={70} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130} fill={INK}>{i + 1}</text></HojaCal>)}</S>;
};
const P28: F = () => { // huele mal
  const f = useCurrentFrame();
  return <S d={24}><Gimnasio piso={1560}><Persona r={SO} x={650} y={1130} s={1.1} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.9, 0.3], mejillasLlenas: 0.8 }} brazoI={{ e: [-200, 160], m: [-20, -70], mano: 'puño' }} />{[[200, 1180, 1.5], [290, 940, 1.1], [130, 860, 0.9]].map(([x, y, s], i) => <Gas key={i} x={x + Math.sin(f / 5 + i) * 20} y={y} s={s} cara={i === 0} />)}</Gimnasio></S>;
};
const P29: F = () => { // o sale pus,
  const f = useCurrentFrame();
  return <L tono="vino" d={36} s0={1.02} s1={1.12}><path d="M-200,1360 Q540,1300 1280,1360 L1280,2400 L-200,2400 Z" fill={mix(PI, '#ff5a4a', 0.4)} {...P} strokeWidth={16} /><GranoP x={540} y={1350} s={1.75} ojos="enojo" boca="grande" /></L>;
};
const P30: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={36}><Consultorio piso={1580}><Pers r={R.ramiro} x={760} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Pers r={SO} x={280} y={1100} s={0.95} pantalon={AZ} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} mov={rebote(f, 1, 0.5)} /></Consultorio></S>;
};
const P31: F = () => { // Así que no caminas raro:
  const f = useCurrentFrame();
  return <S d={50} s0={1} s1={1.1}><CalleNavidad suelo={1580}><PiernasV x={540} y={1420} s={0.9} c={AZ} /><Persona r={SO} x={540} y={1010} s={0.96} inclina={Math.sin(f / 4) * 3} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0, 0] }} {...pose('jarras', f)} /></CalleNavidad></S>;
};
const P32: F = () => { // caminas... con efectos especiales.
  const f = useCurrentFrame(), z = f > 26, [dx, dy] = shake(f, z && f < 60 ? 12 : 0);
  return <S d={128} s0={1} s1={1.12} c={['#ff7a2a', '#3a0620']}><g opacity={0.4} transform={`rotate(${f * 0.8},540,1000)`}>{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M540,1000 L460,-800 L620,-800 Z" fill="#ffd23f" transform={`rotate(${i * 25.7},540,1000)`} />)}</g>{z && <><Llamas pts={[[150, 1240, 3], [930, 1240, 3], [330, 1020, 2.4], [750, 1020, 2.4]]} /><Fuegos n={6} /></>}<path d="M-300,1600 L1400,1600 L1400,2400 L-300,2400 Z" fill="#3a2440" {...P} strokeWidth={15} /><path d="M300,1600 L780,1600 L1000,2300 L80,2300 Z" fill="#e8203a" {...P} strokeWidth={13} /><g transform={`translate(${dx},${dy})`}><Pers r={{ ...SO, lentes: true, lentesForma: 'sol', lentesPasta: '#1d191a' } as Rasgos} x={540} y={1080} s={1.04} pantalon={AZ} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} {...pose(z ? 'celebra' : 'jarras', f)} mov={rebote(f, 1.2, 0.8)} /></g><Impacto x={540} y={1100} t={(f - 26) / 18} r={620} c="#fff27a" /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [77, P2, 'destello'], [119, P3, 'zoom'], [156, P4, 'barrido'], [197, P5, 'zoom'], [237, P6, 'iris'], [270, P7, 'zoom'], [312, P8, 'barrido'], [348, P9, 'zoom'], [381, P10, 'empuje'],
  [426, P11, 'zoom'], [490, P12, 'fundido'], [547, P13, 'destello'], [566, P14, 'barrido'], [627, P15, 'iris'], [671, P16, 'barrido'], [723, P17, 'empuje'], [751, P18, 'destello'], [771, P19, 'barrido'], [796, P20, 'empuje'],
  [826, P21, 'zoom'], [869, P22, 'barrido'], [929, P23, 'fundido'], [970, P24, 'iris'], [1001, P25, 'empuje'], [1041, P26, 'destello'], [1085, P27, 'barrido'], [1137, P28, 'empuje'], [1157, P29, 'zoom'], [1191, P30, 'barrido'], [1224, P31, 'iris'], [1273, P32, 'destello'],
];
const CLAVES = ['rozan', 'muslos', 'lijando', 'paso', 'short', 'sudor', 'ablanda', 'fricción', 'desgastando', 'roja', 'ardor', 'vaquero', 'higiene', 'cualquiera', 'vaselina', 'bálsamo', 'shorts', 'sudada', 'suave', 'toquecitos', 'tallar', 'semana', 'pus', 'médico', 'especiales'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
