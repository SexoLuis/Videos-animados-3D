/**
 * ¿Por qué se te ponen blancos los dedos con el frío? (2027-01-02, 2.ª tanda). Protagonista: Diego (con sus dedos, la llave de la sangre, los vasos, los globitos, el oxígeno, el tigre del estrés, los guantes, la Dra. Lupe y el Dr. Ramiro).
 * Ciencia: fenómeno de Raynaud, blanco → azul → rojo. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Persona, pose, susto } from '../../lib/Reparto';
import { Consultorio, CalleNavidad, NocheNevada, Vaho, Sala, Sillon, Carambanos } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { Aula } from '../../lib/Escenas2';
import { SalaControl } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Flama } from '../../lib/Piezas';
import { Cerebro, Corazon } from '../../lib/Cuerpo';
import { Nieve } from '../../lib/Utileria';
import { AbdomenR, DefsFr } from '../../lib/Forro';
import { Megafono, DefsV } from '../../lib/Vientre';
import { Escenario, DefsAi } from '../../lib/Aire';
import { PuertaSalida, DefsLb } from '../../lib/Labio';
import { Taza, DefsC } from '../../lib/Cafe';
import { DedoNervio, DefsCh } from '../../lib/Chispa';
import { DefsTi, TigreP } from '../../lib/Tigre';
import { DefsDe, ManoD, VasoM, DedoV, LlaveR, GuanteP, PalanganaP, O2P, SiluetaC, HormigaD, BufandaD, BLANCO, AZUL, ROJO } from '../../lib/Dedos';
import tiempos from './tiempos.json';

export const TOTAL = 1430;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, DI = REPARTO.diego, PL = DI.piel;
const CASA = { ...DI, ropa: 'sueter' as const, color: '#e8703a', colorS: '#c0501e', color2: '#fff0d0' };
type F = () => React.ReactElement;
const D: React.FC = () => <><DefsFr /><DefsV /><DefsAi /><DefsLb /><DefsC /><DefsCh /><DefsTi /><DefsDe /></>;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode; fuera?: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children, fuera }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={1080} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };
const Num: React.FC<{ x?: number; y?: number; t: string; k?: number; c?: string; r?: number }> = ({ x = 0, y = 0, t, k = 110, c = '#ffd23f', r = 0 }) => <text transform={`translate(${x},${y}) rotate(${r})`} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Paso: React.FC<{ n: number; c: string; f: number }> = ({ n, c, f }) => <g transform={`translate(950,560) scale(${pop(f, 2)})`}><circle r={92} fill={c} {...P} strokeWidth={16} /><text y={44} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={124} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">{n}</text></g>;

const P1: F = () => { // ¿Por qué se te ponen blancos los dedos
  const f = useCurrentFrame(), k = ip(f, [14, 34], [0, 1]), [dx] = shake(f, 4);
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [22, 54], [540, 760])} cy={ip(f, [22, 54], [1010, 1010])} s={ip(f, [22, 54], [1.02, 1.75])}><NocheNevada suelo={1560}><Pers r={DI} x={470 + dx} y={1130} s={1.15} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.9, 0], parpadea: false }} brazoI={{ e: [-230, 200], m: [-80, 250], mano: 'puño' }} /><ManoD x={800} y={1180} s={0.95} piel={PL} k={k} manga="#4a78b8" ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'o' : 'sonrisa'} tiembla={k} /></NocheNevada></Cam></Stage>;
};
const P2: F = () => { // con el frío?
  const f = useCurrentFrame();
  return <S d={44} s0={1.15} s1={1} c={['#4a9ae8', '#0a1e50']}><Rayos /><ManoD x={465} y={1350} s={2.2} piel={PL} tiembla={0.8} /><Nieve n={40} /><Carambanos x0={-20} x1={1100} y={0} n={12} />{f < 16 && <Impacto x={540} y={900} t={f / 15} r={640} c="#fff" />}</S>;
};
const P3: F = () => { // Porque tu cuerpo
  const f = useCurrentFrame();
  return <S d={26} s0={1} s1={1.14}><SalaControl modo={0}><g transform="translate(540,1010) scale(1.7)"><Cerebro ojos="enojo" boca="plana" audifonos /></g><BufandaD x={540} y={1230} w={250} /></SalaControl></S>;
};
const P4: F = () => { // les cerró la llave de la sangre.
  const f = useCurrentFrame(), k = ip(f, [4, 34], [0, 1]);
  return <S d={62} s0={1} s1={1.08} c={['#3a7ac8', '#081a3e']}><Rayos /><LlaveR x={450} y={890} s={1.25} cierra={k} ojos={k > 0.9 ? 'enojo' : 'normal'} boca="plana" />{f > 34 && <Impacto x={735} y={1480} t={(f - 34) / 14} r={360} c="#fff" />}</S>;
};
const P5: F = () => { // Cuando hace frío,
  const f = useCurrentFrame(), [dx] = shake(f, 7);
  return <S d={34} s0={1} s1={1.1}><CalleNavidad suelo={1520}><Pers r={DI} x={540 + dx} y={1110} s={1.15} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], parpadea: false }} brazoI={{ e: [-230, 200], m: [90, 190], mano: 'puño' }} brazoD={{ e: [230, 200], m: [-90, 210], mano: 'puño' }} /><Vaho x={610} y={960} s={1.5} /></CalleNavidad></S>;
};
const P6: F = () => { // tu cuerpo protege lo importante:
  const f = useCurrentFrame(), k = ip(f, [4, 34], [0, 1]);
  return <L tono="noche" d={64} s0={1.03} s1={1.1} fuera={<><Callout x={510} y={1080} tx={640} ty={700} t="Calor" s={1.5} o={lin(f, [10, 16], [0, 1])} /><Callout x={765} y={1350} tx={775} ty={1510} t="Manos frías" s={1.15} o={lin(f, [24, 30], [0, 1])} /></>}><SiluetaC x={470} y={1040} s={0.82} k={k} /></L>;
};
const P7: F = () => { // el corazón
  const f = useCurrentFrame();
  return <S d={26} s0={1} s1={1.12} c={['#ff8a3a', '#4a0e0a']}><Rayos c="#ffe27a" o={0.35} /><g transform="translate(540,1020) scale(1.9)"><Corazon ojos="feliz" boca="sonrisa" /></g><BufandaD x={540} y={1240} w={260} c="#3aa86a" /></S>;
};
const P8: F = () => { // y los órganos.
  return <S d={34} s0={1} s1={1.1} cy={1100} fuera={<Callout x={330} y={930} tx={350} ty={1600} t="Órganos calientitos" s={1.25} />}><AbdomenR forro={0} ojos="feliz" boca="sonrisa" /></S>;
};
const P9: F = () => { // Por eso aprieta los vasos de las manos,
  const f = useCurrentFrame();
  return <S d={74} s0={1} s1={1.05} fuera={<><Callout x={760} y={880} tx={640} ty={540} t="Músculo del vaso" s={1.2} o={lin(f, [8, 14], [0, 1])} /><Callout x={540} y={1080} tx={420} ty={1600} t="Arteriola" s={1.4} o={lin(f, [18, 24], [0, 1])} /></>}><VasoM cierra={ip(f, [10, 50], [0, 0.55])} ojos="normal" /></S>;
};
const P10: F = () => { // para no perder calor.
  const f = useCurrentFrame(), k = ip(f, [8, 26], [0.95, 0]);
  return <S d={42} s0={1} s1={1.06}><Sala piso={1560}><PuertaSalida x={720} y={1580} s={1.12} abre={k} /><Flama x={ip(f, [0, 20], [480, 330])} y={1320 - Math.abs(Math.sin(f / 4)) * 30} s={2} /></Sala>{f > 24 && <Impacto x={720} y={1180} t={(f - 24) / 14} r={380} c="#fff" />}</S>;
};
const P11: F = () => { // Pero en algunas personas
  const f = useCurrentFrame();
  return <S d={38} s0={1} s1={1.1}><CalleNavidad suelo={1560}><Pers r={R.tono} x={130} y={1080} s={0.85} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} /><Pers r={R.mariana} x={950} y={1080} s={0.85} cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} /><path d="M440,-200 L640,-200 L900,1760 L180,1760 Z" fill="#fff6b0" opacity={0.35 * lin(f, [6, 12], [0, 1])} /><Pers r={DI} x={540} y={1090} s={1.05} cabeza={{ boca: f > 10 ? 'o' : 'plana', cejas: 'arriba', mira: [0, 0], parpadea: false }} {...pose('encoge', f)} /></CalleNavidad></S>;
};
const P12: F = () => { // exagera,
  const f = useCurrentFrame(), [dx, dy] = shake(f, 10);
  return <S d={28} s0={1} s1={1.14}><SalaControl modo={0}><g transform={`translate(${400 + dx},${1010 + dy}) scale(1.5)`}><Cerebro ojos="enojo" boca="grande" /></g><Megafono x={700 + dx} y={1080} s={1.9} r={-8} /></SalaControl></S>;
};
const P13: F = () => { // y los cierra de golpe.
  const f = useCurrentFrame(), k = ip(f, [6, 13], [0.3, 1]), [dx, dy] = shake(f, f > 10 && f < 28 ? 12 : 0);
  return <S d={48} s0={1} s1={1.14}><g transform={`translate(${dx},${dy})`}><VasoM cierra={k} vel={1 - k * 0.94} /></g>{f > 10 && <Impacto x={540} y={1080} t={(f - 10) / 16} r={640} c="#fff" />}</S>;
};
const P14: F = () => { // Primero, el dedo se pone blanco:
  const f = useCurrentFrame(), b = [0, 1, 2, 3, 4].map((i) => ip(f, [16 + i * 5, 26 + i * 5], [0, 1]));
  return <S d={64} s0={1} s1={1.07} c={['#3a6ac0', '#08143a']} fuera={<Paso n={1} c="#b8c4d8" f={f} />}><Rayos /><ManoD x={465} y={1350} s={2.2} piel={PL} k={b} ojos="susto" boca="o" tiembla={0.4} /></S>;
};
const P15: F = () => { // casi no llega sangre.
  const f = useCurrentFrame();
  return <S d={44} s0={1.05} s1={1.12} c={['#3a6ac0', '#08143a']} fuera={<Callout x={430} y={1120} tx={470} ty={1610} t="Arteria cerrada" s={1.2} o={lin(f, [5, 11], [0, 1])} />}><DedoV cierra={1} kt={1} /></S>;
};
const P16: F = () => { // Luego azul:
  const f = useCurrentFrame(), k = ip(f, [2, 20], [0, 1]);
  return <S d={40} s0={1} s1={1.1} c={['#8ad0f0', '#12405a']} fuera={<Paso n={2} c="#5a6ae0" f={f} />}><Rayos /><ManoD x={465} y={1350} s={2.2} piel={PL} k={0.35 + k * 0.65} tono={AZUL} ojos="sueño" boca="triste" tiembla={0.6} /></S>;
};
const P17: F = () => { // se le acaba el oxígeno.
  const f = useCurrentFrame(), o = lin(f, [12, 30], [1, 0]);
  return <S d={42} s0={1} s1={1.07}><VasoM cierra={0.35} o2={o} vel={0.15} n={5} tejido="#9aa4e0" />{[[260, 620], [640, 560], [860, 700]].map(([x, y], i) => <O2P key={i} x={x} y={y + 60 - f * 2} s={1.15 * (1 - ip(f, [12 + i * 5, 24 + i * 5], [0, 1]))} ojos="susto" boca="o" />)}<g transform="translate(540,1590)"><Num t="O₂ ↓" k={150} c="#a8e8ff" /></g></S>;
};
const P18: F = () => { // Y al calentarse,
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.1}><Sala piso={1560}><Sillon x={540} y={1130} w={980} c="#8a4a6a" /><Persona r={CASA} x={540} y={1160} s={1.25} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.9] }} brazoI={{ e: [-240, 190], m: [-120, 210], mano: 'abierta' }} brazoD={{ e: [240, 190], m: [120, 210], mano: 'abierta' }} /><Taza x={530} y={1440} s={0.85} /></Sala></S>;
};
const P19: F = () => { // rojo:
  const f = useCurrentFrame();
  return <S d={22} s0={1} s1={1.1} c={['#ffb04a', '#5a1606']} fuera={<Paso n={3} c="#e8303a" f={f} />}><Rayos /><ManoD x={465} y={1350} s={2.2} piel={PL} tono={ROJO} k={ip(f, [0, 10], [0.2, 1])} ojos="susto" boca="grande" brilla="#ff5a3a" /></S>;
};
const P20: F = () => { // la sangre regresa,
  const f = useCurrentFrame();
  return <S d={38} s0={1.06} s1={1}><VasoM cierra={ip(f, [0, 12], [0.9, 0])} vel={2.6} n={12} tejido="#ff9a80" ojos="feliz" boca="sonrisa" /></S>;
};
const P21: F = () => { // con hormigueo.
  const f = useCurrentFrame();
  return <S d={34} s0={1} s1={1.08} c={['#e8603a', '#3a0a06']} fuera={<Callout x={540} y={1250} tx={700} ty={1610} t="Nervio" s={1.4} o={lin(f, [3, 9], [0, 1])} />}><DedoNervio prende={1} piel={PL} />{[0, 1, 2, 3, 4, 5].map((i) => { const q = ((f * 2.4 + i * 30) % 180) / 180, a = Math.PI * (1 - q); return <HormigaD key={i} x={540 + Math.cos(a) * 395} y={930 - Math.sin(a) * 395} r={q * 180 - 90} s={0.9} seed={i} />; })}</S>;
};
const P22: F = () => { // Se llama fenómeno de Raynaud,
  const f = useCurrentFrame();
  return <S d={68} s0={1} s1={1.07}><Aula piso={1560} pizarron={<g>{[BLANCO, AZUL, ROJO].map((c, i) => <ManoD key={i} x={250 + i * 290} y={860} s={0.66 * pop(f, 4 + i * 8)} largo={310} piel={PL} tono={c} ojos={(['susto', 'sueño', 'feliz'] as const)[i]} boca={(['o', 'triste', 'sonrisa'] as const)[i]} />)}</g>}><Pers r={R.doctora} x={540} y={1430} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, -0.6] }} {...pose('señala', f)} /></Aula></S>;
};
const P23: F = () => { // y el estrés también lo dispara.
  const f = useCurrentFrame(), k = ip(f, [14, 34], [0, 1]), [dx] = shake(f, 4);
  return <S d={62} s0={1} s1={1.07}><Oficina mesaY={1640}><TigreP x={760} y={790} s={0.8} pose="asoma" ruge={0.7 + 0.3 * Math.sin(f / 3)} mira={[-0.6, 0.7]} /><Persona r={CASA} x={380 + dx} y={1230} s={1.1} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0.8, -0.8], parpadea: false }} brazoI={{ e: [-240, 200], m: [-120, 60], mano: 'puño' }} /></Oficina><ManoD x={790} y={1370} s={1.05} piel={PL} k={k} manga="#e8703a" manga2="#fff0d0" tiembla={1} /></S>;
};
const P24: F = () => { // Ponte guantes,
  const f = useCurrentFrame();
  return <S d={34} s0={1} s1={1.08} c={['#3aa0e0', '#082a4a']}><Rayos /><Nieve n={26} /><GuanteP x={300} y={1160 - Math.abs(Math.sin(f / 4)) * 40} s={1.15 * pop(f, 0)} r={-8} izq /><GuanteP x={780} y={1160 - Math.abs(Math.cos(f / 4)) * 40} s={1.15 * pop(f, 5)} r={8} /></S>;
};
const P25: F = () => { // y usa agua tibia,
  const f = useCurrentFrame(), y = ip(f, [0, 20], [-460, -130]);
  return <S d={38} s0={1} s1={1.06} c={['#2fb08a', '#06302a']}><Rayos /><PalanganaP x={540} y={1230} s={1.1}><g transform="scale(1,-1)"><ManoD x={-190} y={-y} s={0.85} piel={PL} k={0} ojos="feliz" boca="sonrisa" caras={false} /><ManoD x={190} y={-y} s={0.85} piel={PL} k={0} izq={false} caras={false} /></g></PalanganaP></S>;
};
const P26: F = () => { // nunca hirviendo.
  const f = useCurrentFrame();
  return <S d={38} s0={1} s1={1.08} c={['#e8503a', '#3a0606']}><Rayos /><PalanganaP x={540} y={1160} s={1.02} hierve={1} ojos="enojo" boca="grande" /><g transform={`translate(540,1160) scale(${pop(f, 9, 12, 220)})`} fill="none" opacity={0.95}><circle r={430} stroke={INK} strokeWidth={82} /><path d="M-304,-304 L304,304" stroke={INK} strokeWidth={82} /><circle r={430} stroke="#ff3a3a" strokeWidth={56} /><path d="M-304,-304 L304,304" stroke="#ff3a3a" strokeWidth={56} /></g></S>;
};
const P27: F = () => { // Pero si te salen heridas,
  return <S d={44} s0={1} s1={1.1} c={['#8a5ae0', '#180a3a']}><Rayos /><ManoD x={465} y={1350} s={2.2} piel={PL} k={0.5} curitas ojos="normal" boca="triste" /></S>;
};
const P28: F = () => { // o solo pasa en una mano,
  const f = useCurrentFrame();
  return <S d={50} s0={1} s1={1.07} c={['#2a9ac0', '#062a3e']}><Rayos /><ManoD x={290} y={1260} s={1.1} izq={false} piel={PL} k={ip(f, [4, 18], [0, 1])} ojos="susto" boca="o" tiembla={0.7} /><ManoD x={790} y={1260} s={1.1} piel={PL} k={0} ojos="feliz" boca="sonrisa" mira={[-1, 0]} /></S>;
};
const P29: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={36}><Consultorio piso={1580}><Pers r={R.ramiro} x={775} y={1090} s={0.96} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0] }} {...pose('pulgar', f)} /><Pers r={CASA} x={280} y={1090} s={0.96} cabeza={{ boca: 'sonrisa', mira: [0.9, 0] }} /></Consultorio></S>;
};
const P30: F = () => { // Tus dedos no son dramáticos...
  const f = useCurrentFrame();
  return <S d={80} s0={1} s1={1.08}><Escenario piso={1560}><ManoD x={480} y={1400} s={2.05} piel={PL} k={0} ojos={f > 50 ? 'normal' : 'feliz'} boca={f > 50 ? 'plana' : 'sonrisa'} mira={[f > 50 ? Math.sin(f / 4) : 0, 0]} manga="#2a2a44" manga2="#ffffff" /></Escenario></S>;
};
const P31: F = () => { // Bueno, un poquito.
  const f = useCurrentFrame(), d = (i: number, a: number) => ip(f, [10 + i * 5, 26 + i * 5], [0, a]), [dx] = shake(f, f < 20 ? 6 : 0);
  return <S d={96} s0={1} s1={1.1}><Escenario piso={1560}><ManoD x={480 + dx} y={1400} s={2.05} piel={PL} k={ip(f, [4, 20], [0, 1])} dobla={[d(0, -18), d(1, -13), d(2, 13), d(3, 24), d(4, 22)]} ojos={f > 34 ? 'cerrados' : 'susto'} boca={f > 34 ? 'bostezo' : 'grande'} manga="#2a2a44" manga2="#ffffff" tiembla={f < 30 ? 1 : 0} />{[0, 1, 2, 3, 4].map((i) => { const q = pop(f, 46 + i * 4); return <g key={i} transform={`translate(${150 + i * 195},${1600 - q * 40}) scale(${q})`}><path d="M0,0 L0,130" stroke="#2f8a3a" strokeWidth={20} strokeLinecap="round" /><circle r={54} fill="#ff4a6a" {...P} strokeWidth={13} /><path d="M-22,6 Q0,-34 24,0 Q10,30 -10,14" fill="none" stroke="#a8143a" strokeWidth={11} strokeLinecap="round" /></g>; })}</Escenario></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [56, P2, 'zoom'], [94, P3, 'zoom'], [118, P4, 'barrido'], [183, P5, 'fundido'], [216, P6, 'zoom'], [280, P7, 'iris'], [304, P8, 'zoom'], [339, P9, 'empuje'], [413, P10, 'barrido'],
  [456, P11, 'fundido'], [495, P12, 'zoom'], [523, P13, 'destello'], [571, P14, 'iris'], [638, P15, 'zoom'], [682, P16, 'barrido'], [722, P17, 'zoom'], [763, P18, 'fundido'], [802, P19, 'destello'], [823, P20, 'zoom'],
  [862, P21, 'empuje'], [895, P22, 'barrido'], [962, P23, 'destello'], [1022, P24, 'iris'], [1054, P25, 'barrido'], [1092, P26, 'destello'], [1128, P27, 'iris'], [1170, P28, 'barrido'], [1219, P29, 'fundido'], [1253, P30, 'iris'], [1333, P31, 'destello'],
];
const CLAVES = ['blancos', 'frío', 'llave', 'protege', 'corazón', 'órganos', 'vasos', 'calor', 'exagera', 'golpe', 'blanco', 'sangre', 'azul', 'oxígeno', 'rojo', 'hormigueo', 'Raynaud', 'estrés', 'guantes', 'tibia', 'hirviendo', 'heridas', 'una', 'médico', 'dramáticos', 'poquito'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
