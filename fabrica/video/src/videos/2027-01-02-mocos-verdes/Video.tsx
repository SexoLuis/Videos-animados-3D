/**
 * ¿Por qué tus mocos se ponen verdes? (2027-01-02). Protagonista: Toño (con los neutrófilos-soldado, el virus, la enzima verde, la nariz, el antibiótico, la Dra. Lupe y el Dr. Ramiro).
 * Ciencia: neutrófilos → mieloperoxidasa (enzima verde con hierro) tiñe el moco; en un resfriado es normal y no implica antibiótico. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, mix, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Persona, pose, rebote } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon, NocheNevada } from '../../lib/Invierno';
import { Laboratorio } from '../../lib/Lugares';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, CapilarReal } from '../../lib/Anatomia';
import { Pers, HojaCal } from '../../lib/Piezas';
import { Mocos, DefsH } from '../../lib/Chile';
import { NarizP, DefsOl } from '../../lib/Olfato';
import { Grifo, DefsS as DefsSl } from '../../lib/Saliva';
import { Caverna, MocoP, PanueloA } from '../../lib/Lagrima';
import { TermoP, DefsPi } from '../../lib/Picante';
import { MuestraP, DefsCo } from '../../lib/Concentrado';
import { DefsTr, NeutroP, VirusV, EnzimaV, AntibioP, LapidaT, VelaT, BanderaT, CascoT } from '../../lib/Tropa';
import tiempos from './tiempos.json';

export const TOTAL = 1441;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, TO = { ...REPARTO.tono };
type F = () => React.ReactElement;
const D: React.FC = () => <><DefsH /><DefsOl /><DefsSl /><DefsPi /><DefsCo /><DefsTr /></>;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode; fuera?: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children, fuera }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={1080} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };
const Suelo: React.FC<{ y?: number; c?: string }> = ({ y = 1500, c = '#c8506e' }) => <><rect x={-400} y={y} width={1900} height={1000} fill={c} {...P} strokeWidth={15} />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${-360 + i * 95},${y} q${10},-46 ${Math.sin(i) * 20},-74`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" />)}</>;
const Num: React.FC<{ t: string; k?: number; y?: number; c?: string }> = ({ t, k = 150, y = 84, c = '#e8303a' }) => <text y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={10} paintOrder="stroke">{t}</text>;
const VERDE = '#a8e04a';

const P1: F = () => { // ¿Por qué tus mocos se ponen
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [10, 36], [1020, 905])} s={ip(f, [0, 12, 36], [1.05, 1.14, 3.1])}><NocheNevada suelo={1700}><Persona r={TO} x={540} y={1180} s={1.5} cabeza={{ boca: f > 12 ? 'o' : 'triste', cejas: 'preocupado', mira: [0, f > 12 ? 1 : 0], parpadea: false }} {...pose('encoge', f)} /><Mocos x={540} y={1180} s={1.5} k={ip(f, [4, 24], [0.5, 1.35])} /></NocheNevada></Cam></Stage>;
};
const P2: F = () => { // verdes?
  const f = useCurrentFrame();
  return <L tono="petroleo" s0={1.3} s1={1.06} d={34}><Rayos c="#d8ff8a" o={0.3} /><MocoP x={540} y={1090} s={1.95} ojos="susto" boca="grande" /><Impacto x={540} y={1090} t={f / 16} r={620} c="#e8ffa0" /></L>;
};
const P3: F = () => { // Porque están llenos de
  return <S d={36} s0={1.18} s1={1}><Caverna nivel={1330} delante={<g opacity={0.72}><NeutroP x={330} y={1570} s={0.72} r={-24} caido patas={false} tinte={0.8} /><NeutroP x={760} y={1560} s={0.72} r={30} caido patas={false} tinte={0.8} seed={3} /></g>}><NeutroP x={250} y={1200} s={0.72} r={-16} ojos="susto" boca="o" patas={false} tinte={0.25} /><NeutroP x={800} y={1180} s={0.78} r={14} ojos="susto" boca="o" patas={false} tinte={0.25} seed={2} /><NeutroP x={525} y={1060} s={0.84} r={-4} ojos="sueño" boca="triste" patas={false} tinte={0.25} seed={4} /></Caverna></S>;
};
const P4: F = () => { // soldados caídos.
  const f = useCurrentFrame(), k = ip(f, [2, 18], [0, 1]);
  return <S d={56} c={['#4a7a3a', '#0c1e10']}><Rayos c="#d8ff8a" o={0.16} /><Suelo y={1420} c="#8ccf3a" /><g transform={`translate(540,${1210 + k * 70}) rotate(${k * 84})`}><NeutroP x={0} y={0} s={1.25} caido={f > 12} ojos="susto" boca="o" tinte={k * 0.55} brazos="firme" sinCasco /></g><CascoT x={830} y={1380 - Math.abs(Math.sin(Math.min(f, 30) / 9.6 * 3.14)) * (30 - Math.min(f, 30)) * 9} s={0.95} r={f < 30 ? f * 12 : 352} /></S>;
};
const P5: F = () => { // Cuando un virus
  const f = useCurrentFrame();
  return <S d={28} s0={1.1} s1={1}><NocheNevada suelo={1600} muneco={false}><VirusV x={ip(f, [0, 14], [1300, 540])} y={1080 + Math.sin(f / 4) * 26} s={1.55} brazos lentes /></NocheNevada></S>;
};
const P6: F = () => { // entra a tu nariz,
  const f = useCurrentFrame();
  return <S d={44} s0={1} s1={1.16} c={['#4a8ae0', '#0c1a4a']}><Rayos /><NarizP x={540} y={990} s={1.5} ojos="susto" boca="o" patas={false} mira={[0, 1]} />{[0, 1, 2].map((i) => { const p = lin(f, [i * 7, 24 + i * 7], [0, 1]), g = i % 2 ? 1 : -1; return p < 1 && p > 0 ? <VirusV key={i} x={540 + g * (138 + (1 - p) * 260)} y={1235 + (1 - p) * 420} s={0.52 - p * 0.3} seed={i} /> : null; })}</S>;
};
const P7: F = () => { // ella abre la llave:
  const f = useCurrentFrame(), k = ip(f, [6, 22], [0, 1]);
  return <S d={42} c={['#2a9ab8', '#062a48']}><Grifo x={640} y={960} s={1.1} abre={k} ojos={k > 0.4 ? 'feliz' : 'normal'} boca={k > 0.4 ? 'grande' : 'plana'} /><NarizP x={770} y={1290} s={0.8} ojos="enojo" boca="sonrisa" brazos="arriba" mira={[-0.4, -0.8]} /></S>;
};
const P8: F = () => { // moco transparente,
  const f = useCurrentFrame();
  return <S d={48}><Caverna nivel={1440} agua={1}><MocoP x={540} y={1180 + Math.sin(f / 5) * 12} s={1.5} agua={1} ojos="feliz" boca="grande" /></Caverna></S>;
};
const P9: F = () => { // para sacarlo a empujones.
  const f = useCurrentFrame(), x = lin(f, [0, 50], [0, 1]);
  return <S d={54}><Caverna nivel={1470} agua={1}><MocoP x={210 + x * 330} y={1290 - Math.abs(Math.sin(f / 4)) * 20} s={1.05} agua={1} ojos="enojo" boca="grande" mira={[1, 0]} /><VirusV x={620 + x * 620} y={1270 - Math.abs(Math.sin(f / 4)) * 50} s={0.95} r={f * 5} ojos="susto" boca="o" /></Caverna></S>;
};
const P10: F = () => { // Dos o tres días después
  const f = useCurrentFrame();
  return <S d={46} c={['#8a5ae0', '#1a0a3a']}><Rayos c="#ffe27a" /><g>{[1, 2, 3].map((n, i) => <HojaCal key={n} x={250 + i * 290} y={1130 + (i === 1 ? -150 : 60)} s={1.45 * pop(f, i * 9)} r={[-7, 0, 7][i]} c={['#3f7fe0', '#e8453a', '#2fa86a'][i]}><g transform="scale(1,1)"><Num t={String(n)} k={130} y={56} c={['#3f7fe0', '#e8453a', '#2fa86a'][i]} /></g></HojaCal>)}</g></S>;
};
const P11: F = () => { // llega el ejército:
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.06} c={['#e0607a', '#4a0a2a']}><Suelo y={1420} />{[0, 1, 2, 3].map((i) => <NeutroP key={'a' + i} x={((f * 7 + i * 330) % 1400) - 160} y={1040} s={0.62} marcha={1} seed={i} ojos="enojo" boca="plana" />)}<BanderaT x={250 + f * 5} y={1330} s={0.9} />{[0, 1, 2].map((i) => <NeutroP key={i} x={-60 + i * 400 + f * 6} y={1310} s={0.98} marcha={1} seed={i * 2} ojos="enojo" boca="grande" />)}</S>;
};
const P12: F = () => { // los neutrófilos,
  const f = useCurrentFrame();
  return <L tono="noche" d={38} s0={0.98} s1={1.06} fuera={<><Callout x={555} y={1215} tx={700} ty={1600} t="Núcleo" s={1.5} o={lin(f, [5, 10], [0, 1])} /><Callout x={345} y={1100} tx={330} ty={1560} t="Gránulos" s={1.5} o={lin(f, [11, 16], [0, 1])} /></>}><Rayos c="#8ab0ff" o={0.2} /><NeutroP x={540} y={1060} s={1.5} brazos="saluda" ojos="feliz" boca="grande" /></L>;
};
const P13: F = () => { // un tipo de glóbulo blanco.
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#c83a5a', '#3a0a22']}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 54], [1, 1.12])}><CapilarReal cy={1080} flujo={1.3} leucocito={false} caras /><NeutroP x={lin(f, [0, 54], [300, 640])} y={1090 + Math.sin(f / 6) * 20} s={1.0} r={Math.sin(f / 9) * 9} patas={false} brazos="arriba" ojos="feliz" boca="grande" sinCasco /></Cam><Callout x={430} y={1170} tx={600} ty={1590} t="Glóbulo blanco" s={1.35} o={lin(f, [8, 14], [0, 1])} /></Stage>;
};
const P14: F = () => { // Cada uno trae una enzima
  const f = useCurrentFrame(), k = ip(f, [8, 26], [0, 1]);
  return <S d={46} c={['#5a6ae0', '#10103a']}><Rayos c="#c8ff8a" o={0.22} /><NeutroP x={540} y={1260} s={1.35} brazos="arriba" ojos="feliz" boca="grande" mira={[0, -0.9]} sinCasco /><EnzimaV x={540} y={1040 - k * 270} s={0.25 + k * 0.48} verde={0.5} /></S>;
};
const P15: F = () => { // con hierro para atacar al invasor,
  const f = useCurrentFrame(), a = f > 30;
  return <L tono="ambar" d={66} s0={1.14} s1={1} fuera={!a ? <Callout x={430} y={1215} tx={560} ty={1560} t="Hierro" s={1.7} o={lin(f, [4, 9], [0, 1])} /> : undefined}><EnzimaV x={f < 30 ? 430 : ip(f, [30, 40], [430, 500])} y={1100} s={1.12} verde={0.75} ojos="enojo" boca="grande" brazos mira={[0.8, 0]} /><VirusV x={880 + (a ? Math.min(160, (f - 38 > 0 ? f - 38 : 0) * 12) : 0)} y={1000 - (f > 38 ? (f - 38) * 9 : 0)} s={0.78 * pop(f, 16)} r={f > 38 ? (f - 38) * 16 : 0} ojos="susto" boca="o" />{f > 37 && <Impacto x={850} y={1000} t={(f - 37) / 14} r={380} c="#fff27a" />}</L>;
};
const P16: F = () => { // y esa enzima es verde.
  const f = useCurrentFrame(), k = ip(f, [14, 34], [0, 1]);
  return <L tono="petroleo" d={60} s0={1} s1={1.12} fuera={<Callout x={690} y={1260} tx={560} ty={1620} t="Mieloperoxidasa" s={1.35} o={lin(f, [18, 24], [0, 1])} />}><Rayos c="#c8ff6a" o={k * 0.35} /><EnzimaV x={540} y={1060} s={1.5} verde={k} ojos={k > 0.6 ? 'feliz' : 'normal'} boca={k > 0.6 ? 'grande' : 'sonrisa'} />{f > 30 && <Impacto x={540} y={1060} t={(f - 30) / 16} r={640} c="#d8ff8a" />}</L>;
};
const P17: F = () => { // Así que, cuando miles caen en batalla,
  const f = useCurrentFrame(), [dx, dy] = shake(f, f > 20 && f < 60 ? 5 : 0);
  return <S d={78} s0={1} s1={1.1} c={['#d84a5a', '#3a0618']}><g transform={`translate(${dx},${dy})`}><Suelo y={1430} c="#a83a5a" />{[0, 1, 2, 3, 4].map((i) => { const k = ip(f, [18 + i * 8, 30 + i * 8], [0, 1]), x = 110 + i * 215, g = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${x},${(i % 2 ? 1290 : 1180) + k * 70}) rotate(${k * 86 * g})`}><NeutroP x={0} y={0} s={0.68} seed={i} ojos={k > 0.1 ? 'susto' : 'enojo'} boca={k > 0.1 ? 'o' : 'grande'} caido={k > 0.6} tinte={k * 0.5} brazos={k > 0.1 ? 'firme' : 'arriba'} /></g>; })}{[0, 1, 2].map((i) => <VirusV key={i} x={200 + i * 340 + Math.sin(f / 6 + i) * 50} y={830 + (i % 2) * 70 + Math.cos(f / 5 + i) * 30} s={0.58} seed={i * 2} />)}{[20, 34, 48].map((t, i) => f > t && f < t + 18 ? <Impacto key={t} x={240 + i * 300} y={1060} t={(f - t) / 14} r={280} c={['#fff27a', '#fff', '#c8ff6a'][i]} /> : null)}</g></S>;
};
const P18: F = () => { // tiñen el moco de amarillo,
  const f = useCurrentFrame(), k = ip(f, [6, 34], [0, 1]);
  return <S d={48} c={['#e8a02a', '#4a2206']}><Rayos c="#fff8b0" /><MocoP x={540} y={1120} s={1.85} agua={1 - k} c0="#ffdc3a" ojos={k > 0.6 ? 'susto' : 'normal'} boca="o" /></S>;
};
const P19: F = () => { // o de verde.
  const f = useCurrentFrame();
  return <S d={40} s0={0.98} s1={1.1}><Laboratorio mesa={false}><rect x={-300} y={1450} width={1700} height={900} fill="#7a94a8" {...P} strokeWidth={15} /><rect x={-300} y={1410} width={1700} height={64} fill="#eef4fa" {...P} strokeWidth={14} />{[['#e8f6ff', 205, 0], ['#ffe04a', 540, 0], [VERDE, 865, 1]].map(([c, x, v], i) => <MuestraP key={i} x={x as number} y={1240} s={v ? 0.62 + 0.03 * Math.sin(f / 4) : 0.54} c={c as string} nivel={0.8} ojos={v ? 'susto' : 'feliz'} boca={v ? 'grande' : 'sonrisa'} />)}</Laboratorio></S>;
};
const P20: F = () => { // ¿Y verde significa antibiótico?
  const f = useCurrentFrame();
  return <S d={78} s0={1} s1={1.12} c={['#3f9ae0', '#0a1a4a']}><Rayos c="#fff" o={0.25} /><AntibioP x={430} y={1120} s={1.45 * pop(f, 0)} capa ojos="feliz" boca="grande" /><g transform={`translate(850,960) rotate(${Math.sin(f / 5) * 10}) scale(${pop(f, 30)})`}><Num t="?" k={420} y={140} c="#ffd23f" /></g></S>;
};
const P21: F = () => { // No necesariamente.
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.12}><Consultorio piso={1580}><Persona r={R.doctora} x={540} y={1140} s={1.26} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-300, 170], m: [-178, 320], mano: 'puño' }} brazoD={{ e: [270, 130], m: [250 + Math.sin(f / 2.6) * 34, -70], mano: 'señala', rot: Math.sin(f / 2.6) * 16 }} /></Consultorio></S>;
};
const P22: F = () => { // En un resfriado es normal,
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.1}><Sala piso={1560}><Sillon x={540} y={1060} w={980} c="#3f8a7a" /><Persona r={TO} x={540} y={1110} s={1.3} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose('pulgar', f)} /><Mocos x={540} y={1110} s={1.3} k={0.55} /><path d="M140,1440 Q540,1340 940,1440 L1000,2000 L80,2000 Z" fill="#e8a03a" {...P} strokeWidth={15} /><path d="M140,1440 Q540,1340 940,1440 L952,1510 Q540,1410 128,1510 Z" fill="#fff0c8" {...P} strokeWidth={12} /><PanueloA x={250} y={1470} s={0.9} r={-10} /></Sala></S>;
};
const P23: F = () => { // y el antibiótico no mata virus.
  const f = useCurrentFrame(), g = f > 12 ? Math.abs(Math.sin((f - 12) / 6)) : 0, t = (f - 20) % 19;
  return <S d={70} s0={1} s1={1.08} c={['#7a4ae0', '#180a3e']}><Suelo y={1480} c="#5a3ab0" /><VirusV x={830} y={1150} s={0.95} lentes boca="sonrisa" /><AntibioP x={240} y={1160} s={1.05} espada golpe={g} ojos="enojo" mira={[1, 0]} />{f > 20 && <Impacto x={625} y={1030} t={t / 12} r={220} c="#fff" />}</S>;
};
const P24: F = () => { // Pero si pasan más de diez días,
  const f = useCurrentFrame(), n = Math.min(11, 1 + Math.floor(lin(f, [0, 34], [0, 10.5])));
  return <S d={58} s0={1} s1={1.1} c={['#e8703a', '#3a1206']}><Rayos c="#ffe0a0" /><g transform={`rotate(${Math.sin(f * 1.4) * (n > 10 ? 3 : 1)},540,1100)`}><HojaCal x={540} y={1100} s={2.9}><Num t={n > 10 ? '+10' : String(n)} k={n > 10 ? 96 : 130} y={n > 10 ? 44 : 56} /></HojaCal></g></S>;
};
const P25: F = () => { // tienes fiebre,
  const f = useCurrentFrame();
  return <S d={34} s0={1.04} s1={1.1} c={['#e8303a', '#3a0610']}><Rayos c="#ffb08a" /><Persona r={{ ...TO, piel: '#c8603a', pielS: '#9a4426' }} x={400} y={1180} s={1.25} cabeza={{ boca: 'triste', cejas: 'preocupado', parpado: 0.5, sudor: 1 }} /><TermoP x={860} y={1080} s={0.95} v={ip(f, [0, 20], [0.4, 0.95])} ojos="susto" boca="o" /></S>;
};
const P26: F = () => { // o mejoras y luego empeoras,
  const f = useCurrentFrame(), t = lin(f, [2, 46], [0, 1]), Y = (u: number) => u < 0.5 ? 1340 - Math.sin(u * Math.PI) * 470 : 870 + Math.sin((u - 0.5) * Math.PI) * 560, X = (u: number) => 170 + u * 740;
  const d = Array.from({ length: 60 }).map((_, i) => i / 59).filter((u) => u <= t).map((u, i) => `${i ? 'L' : 'M'}${X(u)},${Y(u)}`).join(' ');
  return <S d={60} s0={1} s1={1.05} c={['#2a8a8a', '#062a36']}><rect x={70} y={620} width={940} height={900} rx={50} fill="#fffaf0" {...P} strokeWidth={16} />{[770, 920, 1070, 1220, 1370].map((y) => <path key={y} d={`M120,${y} L960,${y}`} stroke="#c8d0dc" strokeWidth={7} strokeDasharray="20 18" />)}{d && <><path d={d} stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#e8303a" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={Array.from({ length: 30 }).map((_, i) => i / 59).filter((u) => u <= t).map((u, i) => `${i ? 'L' : 'M'}${X(u)},${Y(u)}`).join(' ')} stroke="#3ab85a" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>}<MocoP x={X(t)} y={Y(t) - 50} s={0.62} ojos={t > 0.52 ? 'susto' : 'feliz'} boca={t > 0.52 ? 'o' : 'grande'} /></S>;
};
const P27: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={38}><Consultorio piso={1580}><Pers r={R.ramiro} x={770} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('saluda', f)} /><Pers r={TO} x={290} y={1090} s={0.95} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} /><Mocos x={290} y={1090} s={0.95} k={0.6} /></Consultorio></S>;
};
const P28: F = () => { // Y la próxima vez que te suenes la nariz...
  const f = useCurrentFrame(), v = f > 22 && f < 62 ? Math.sin(f * 2.4) * 7 : 0;
  return <S d={80} s0={1} s1={1.24} cy={1040}><Sala piso={1640}><Persona r={TO} x={540 + v} y={1180} s={1.5} cabeza={{ boca: 'plana', cejas: f > 20 ? 'enojo' : 'normal', dormido: f > 20 && f < 64, mira: [0, 1], parpadea: false }} brazoI={{ e: [-250, 190], m: [-84, -90], mano: 'puño' }} brazoD={{ e: [250, 190], m: [84, -90], mano: 'puño' }} brazosDelante /><PanueloA x={540 + v} y={1010} s={1.35} />{f > 22 && f < 62 && [0, 1, 2, 3].map((i) => { const p = ((f * 3 + i * 15) % 60) / 60, g = i % 2 ? 1 : -1; return <path key={i} d="M0,-26 C12,-8 20,4 20,16 A20,20 0 0 1 -20,16 C-20,4 -12,-8 0,-26 Z" fill={VERDE} {...P} transform={`translate(${540 + g * (170 + p * 230)},${1010 - p * 130 + p * p * 260}) rotate(${g * 90})`} />; })}</Sala></S>;
};
const P29: F = () => { // un minuto de silencio por los caídos.
  const f = useCurrentFrame();
  return <S d={118} s0={1.06} s1={1} c={['#4a4a8a', '#0a0a24']}><circle cx={850} cy={640} r={100} fill="#fff6d8" {...P} strokeWidth={12} /><path d="M-300,1340 Q200,1230 540,1310 Q900,1230 1400,1340 L1400,2400 L-300,2400 Z" fill="#3a6a4a" {...P} strokeWidth={15} /><Persona r={{ ...TO, ropa: 'saco', color: '#2a2a3a', colorS: '#1a1a28', color2: '#ffffff', accesorio: '#1a1a28', manga: 'larga', extras: [] }} x={540} y={1000} s={1.02} cabeza={{ boca: 'triste', cejas: 'preocupado', dormido: f > 20, mira: [0, 1], parpadea: false }} brazoI={{ e: [-200, 230], m: [-30, 190], mano: 'puño' }} brazoD={{ e: [200, 230], m: [30, 190], mano: 'puño' }} brazosDelante /><path d="M-300,1370 Q300,1320 1400,1370 L1400,2400 L-300,2400 Z" fill="#4a8258" {...P} strokeWidth={14} /><LapidaT x={540} y={1610} s={0.92} /><NeutroP x={180} y={1420} s={0.68} brazos="carga" sinCasco ojos="cerrados" boca="triste" /><NeutroP x={900} y={1420} s={0.68} brazos="carga" sinCasco ojos="cerrados" boca="triste" seed={3} /><VelaT x={370} y={1650} s={0.7} /><VelaT x={710} y={1650} s={0.7} /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [36, P2, 'zoom'], [65, P3, 'zoom'], [99, P4, 'destello'], [149, P5, 'barrido'], [173, P6, 'zoom'], [214, P7, 'iris'], [254, P8, 'zoom'], [298, P9, 'barrido'], [350, P10, 'empuje'],
  [394, P11, 'barrido'], [432, P12, 'destello'], [467, P13, 'zoom'], [516, P14, 'iris'], [559, P15, 'zoom'], [623, P16, 'destello'], [680, P17, 'barrido'], [754, P18, 'zoom'], [798, P19, 'fundido'], [828, P20, 'destello'],
  [907, P21, 'barrido'], [948, P22, 'iris'], [997, P23, 'barrido'], [1065, P24, 'destello'], [1122, P25, 'zoom'], [1151, P26, 'barrido'], [1210, P27, 'iris'], [1245, P28, 'zoom'], [1322, P29, 'fundido'],
];
const CLAVES = ['mocos', 'verdes', 'caídos', 'virus', 'llave', 'transparente', 'ejército', 'neutrófilos', 'hierro', 'verde', 'miles', 'amarillo', 'antibiótico', 'normal', 'diez', 'fiebre', 'empeoras', 'médico', 'silencio'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
