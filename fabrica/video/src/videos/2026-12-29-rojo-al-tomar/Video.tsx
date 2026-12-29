/**
 * ¿Por qué te pones rojo cuando tomas? (2026-12-29, tercera tanda). Protagonista: El Godín (con el hígado, el acetaldehído, la enzima barrendera, Ana, la Dra. Lupe y el antialérgico).
 * Ciencia: ALDH2 deficiente heredada → se acumula acetaldehído → vasos de la cara dilatados. El antihistamínico tapa el rojo, no el daño. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, CabezaPersona, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Posada, NocheNevada, Sala } from '../../lib/Invierno';
import { Laboratorio, Cocina } from '../../lib/Lugares';
import { Bano } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Flechota } from '../../lib/Piezas';
import { Pulmones } from '../../lib/Cuerpo';
import { Hospital } from '../../lib/Mujeres';
import { DefsR, Ambulancia } from '../../lib/Reflujo';
import { DefsS, Copa, Etanol } from '../../lib/Sidra';
import { DefsPg, HigadoReal } from '../../lib/Pigmento';
import { DefsBz, DolorMetro } from '../../lib/Balonazo';
import { DefsLb, ProhibeL } from '../../lib/Labio';
import { DefsBr, VasoA } from '../../lib/Brindis';
import { DefsEs, Toxi, EnzimaE, EscobaP, HeliceE, VasoAbre, FoquitoN, SerieN, GloboT, EsofagoR, CuentaH, BoteB, PastiP } from '../../lib/Escoba';
import tiempos from './tiempos.json';

export const TOTAL = 1465;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const GO: Rasgos = { ...R.oficinista, ropa: 'navideno', color: '#2f6ae0', colorS: '#1f4ab0', color2: '#ffffff', extras: [] };
const rojo = (r: Rasgos, k: number): Rasgos => ({ ...r, piel: mix(r.piel, '#ff3a34', k * 0.85), pielS: mix(r.pielS, '#c81a24', k * 0.85), cachete: mix(r.cachete, '#ff1a2a', k) });
const GR = rojo(GO, 1);
const D: React.FC = () => <><DefsEs /><DefsR /><DefsS /><DefsPg /><DefsBz /><DefsLb /><DefsBr /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: "petroleo" | "vino" | "noche" | "ambar"; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const CONCOPA = { brazoI: { e: [-250, 190] as [number, number], m: [-178, 330] as [number, number], mano: 'puño' as const }, brazoD: { e: [280, 130] as [number, number], m: [270, -40] as [number, number], mano: 'puño' as const } };
const Vapor: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(); return <g>{[-1, 1].map((g) => [0, 1].map((i) => { const p = ((f * 1.6 + i * 16) % 32) / 32; return <circle key={g + '' + i} cx={x + g * (190 + p * 90)} cy={y - p * 120} r={26 + p * 34} fill="#fff" {...P} strokeWidth={7} opacity={1 - p} />; }))}</g>; };

const P1: F = () => { // ¿Por qué te pones rojo cuando tomas?
  const f = useCurrentFrame(), k = lin(f, [10, 32], [0, 1]), [dx] = shake(f, k > 0.9 ? 7 : 0);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [16, 34], [1060, 960])} s={ip(f, [0, 16, 34, 70], [1.02, 1.08, 1.5, 1.6])}><Posada piso={1560}><SerieN y={640} /><Persona r={rojo(GO, k)} x={540 + dx} y={1130} s={1.12} cabeza={{ boca: k > 0.8 ? 'o' : 'grande', cejas: 'arriba', mira: k > 0.5 ? [0, 0] : [0.7, -0.2], parpadea: false }} {...CONCOPA} />{k < 0.5 && <Copa x={850} y={950} s={0.6} r={8} />}{k > 0.8 && <Vapor x={540} y={880} />}<Impacto x={540} y={900} t={(f - 32) / 16} r={430} c="#fff27a" /></Posada></Cam></Stage>;
};
const P2: F = () => { // Porque a tu hígado se le está juntando la basura.
  const f = useCurrentFrame();
  return <L tono="ambar" d={84} s0={1.02} s1={1.1}><HigadoReal x={540} y={870} s={1.05} ojos="susto" boca="triste" mira={[0, 1]} />{Array.from({ length: 15 }).map((_, i) => { const x = 110 + (i % 6) * 172 + (Math.floor(i / 6) % 2) * 80, y = 1590 - Math.floor(i / 6) * 150, a = 4 + i * 4; return <Toxi key={i} x={x} y={ip(f, [a, a + 12], [300, y])} s={0.86} seed={i} ojos={i % 3 ? 'enojo' : 'feliz'} />; })}</L>;
};
const P3: F = () => { // Al tomar,
  const f = useCurrentFrame();
  return <S d={26} s0={1.05} s1={1.16} cy={1020}><Posada piso={1560}><Persona r={GO} x={520} y={1110} s={1.15} cabeza={{ boca: 'mastica', cejas: 'normal', mira: [0.6, 0.4] }} brazoI={CONCOPA.brazoI} brazoD={{ e: [270, 130], m: [190, -20], mano: 'puño' }} /><Copa x={704} y={1072} s={0.52} r={-58} nivel={0.6} /></Posada></S>;
};
const P4: F = () => { // tu hígado convierte el alcohol
  const f = useCurrentFrame();
  return <L tono="vino" d={54}>{[0, 1, 2].map((i) => { const p = ((f * 1.5 + i * 20) % 60) / 60; return <Etanol key={i} x={-60 + p * 420} y={760 + Math.sin(p * 6 + i) * 30} s={0.95 * (p > 0.85 ? (1 - p) / 0.15 : 1)} seed={i} />; })}<HigadoReal x={540} y={1080 + Math.sin(f / 2) * 7} s={1.18} ojos="feliz" boca="grande" gota={1} />{[0, 1].map((i) => { const p = ((f * 1.5 + i * 26 + 10) % 52) / 52; return <Toxi key={i} x={760 + p * 330} y={1330 + p * 130} s={0.8 * Math.min(1, p * 5)} seed={i} ojos="feliz" />; })}</L>;
};
const P5: F = () => { // en algo peor:
  const f = useCurrentFrame(), k = f > 12, [dx] = shake(f, f > 8 && f < 22 ? 14 : 0);
  return <S d={34} s0={1} s1={1.14} c={['#8a3ac0', '#1a0630']}><g transform={`translate(${dx},0)`}>{k ? <Toxi x={540} y={1080} s={2.5 * pop(f, 12)} brazos boca="grande" /> : <Etanol x={540} y={1080} s={2.6 + 0.2 * Math.sin(f)} ojos="susto" boca="o" />}</g><Impacto x={540} y={1080} t={(f - 11) / 14} r={560} c="#c8f06a" /></S>;
};
const P6: F = () => { // el acetaldehído,
  const f = useCurrentFrame();
  return <L tono="petroleo" d={44} s0={1.02} s1={1.12} fuera={<Callout x={690} y={870} tx={610} ty={640} t="Acetaldehído" s={1.6} o={lin(f, [5, 11], [0, 1])} />}><Toxi x={540} y={1130} s={2.4} ojos="enojo" boca="sonrisa" brazos /></L>;
};
const P7: F = () => { // una sustancia tóxica.
  const f = useCurrentFrame();
  return <S d={56}><Laboratorio mesa={false}><rect x={-300} y={1500} width={1700} height={900} fill="#7a94a8" {...P} strokeWidth={14} /><g transform={`translate(330,1190) rotate(${Math.sin(f / 4) * 3})`}><path d="M-190,-250 L190,-250 L190,310 L-190,310 Z" fill="#f0b81a" {...P} strokeWidth={15} />{[-130, 60, 230].map((y) => <rect key={y} x={-206} y={y} width={412} height={34} rx={14} fill="#c8880e" {...P} strokeWidth={11} />)}<path d="M0,-90 L110,40 L-110,40 Z" fill="#fff" {...P} strokeWidth={13} /><path d="M0,-44 L0,-4 M0,18 L0,20" stroke={INK} strokeWidth={20} strokeLinecap="round" /><Toxi x={0} y={-330} s={0.95} ojos="feliz" /></g><Pers r={R.ramiro} x={790} y={1090} s={0.96} pantalon="#3a4a5a" cabeza={{ boca: 'o', cejas: 'preocupado', mira: [-0.9, 0] }} mov={susto(f, 8)} {...pose('encoge', f)} /></Laboratorio></S>;
};
const P8: F = () => { // Normalmente, una enzima
  const f = useCurrentFrame();
  return <L tono="noche" d={42} s0={1} s1={1.1} fuera={<Callout x={420} y={830} tx={400} ty={610} t="Enzima" s={1.7} o={lin(f, [20, 26], [0, 1])} />}><EnzimaE x={440} y={1140 + salto(f, 2, 110).dy} s={1.55} /></L>;
};
const P9: F = () => { // lo barre enseguida.
  const f = useCurrentFrame(), k = ip(f, [2, 30], [0, 1]);
  return <L tono="noche" d={40}><rect x={-300} y={1500} width={1700} height={900} fill="#8a3a5a" {...P} strokeWidth={15} />{[0, 1, 2].map((i) => <Toxi key={i} x={560 + i * 150 + k * 700} y={1420 - (i % 2) * 90 - k * 260} s={0.8} r={k * 500} ojos="susto" boca="o" seed={i} />)}<EnzimaE x={180 + k * 300} y={1190} s={1.05} barre />{[0, 1, 2].map((i) => <circle key={i} cx={470 + k * 300 - i * 60} cy={1480} r={30 + i * 14} fill="#fff" {...P} strokeWidth={7} opacity={0.6} />)}</L>;
};
const P10: F = () => { // Pero hay gente que heredó
  const f = useCurrentFrame();
  return <L tono="petroleo" d={40} s0={0.98} s1={1.16} fuera={<Callout x={620} y={1090} tx={750} ty={1370} t="Gen" s={1.8} o={lin(f, [16, 22], [0, 1])} />}><HeliceE x={540} y={1090} s={1.12} marca={lin(f, [10, 20], [0, 1])} /></L>;
};
const P11: F = () => { // una escoba rota.
  const f = useCurrentFrame();
  return <S d={44} c={['#4a5ac0', '#0c1238']}><rect x={-300} y={1500} width={1700} height={900} fill="#2a2f6a" {...P} strokeWidth={15} /><EnzimaE x={420} y={1180} s={1.35} rota ojos="susto" boca="triste" mira={[0.9, 0.3]} /><Impacto x={760} y={1230} t={(f - 6) / 14} r={260} c="#fff" /></S>;
};
const P12: F = () => { // El tóxico se amontona,
  const f = useCurrentFrame();
  return <S d={56} c={['#5a7a1a', '#141e06']}><rect x={-300} y={1540} width={1700} height={900} fill="#3a4a12" {...P} strokeWidth={15} />{Array.from({ length: 14 }).map((_, i) => { const n = [5, 4, 3, 2]; let r = 0, c = i; while (r < 3 && c >= n[r]) { c -= n[r]; r++; } return <Toxi key={i} x={540 + (c - (n[r] - 1) / 2) * 206} y={1470 - r * 180} s={0.95 * pop(f, 1 + i * 3)} seed={i} ojos={i % 3 === 1 ? 'feliz' : 'enojo'} />; })}<EnzimaE x={540} y={700} s={0.5 * pop(f, 38)} rota ojos="susto" boca="o" /></S>;
};
const P13: F = () => { // abre los vasos de tu cara,
  const f = useCurrentFrame(), d = ip(f, [6, 32], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 46], [1.12, 1])}><VasoAbre d={d}>{[-1, 1].map((g) => <Toxi key={g} x={540} y={1180 + g * (80 + d * 190)} s={0.95} ojos="enojo" boca="grande" brazos r={g > 0 ? 180 : 0} />)}{[-1, 1].map((g) => <Flechota key={g} x={870} y={1180 + g * (130 + d * 60)} r={g > 0 ? 0 : 180} s={0.9} />)}</VasoAbre></Cam></Stage>;
};
const P14: F = () => { // y quedas como foquito de Navidad.
  const f = useCurrentFrame(), on = f > 24 ? 0.75 + 0.25 * Math.sin(f / 3) : 0;
  return <S d={74} s0={1} s1={1.1}><NocheNevada suelo={1600} muneco={false} farol={false}><SerieN y={560} />{f > 24 ? <g transform={`rotate(${Math.sin(f / 7) * 4},540,620)`}><FoquitoN x={540} y={1050 + (1 - pop(f, 24)) * -300} s={1.55} on={on} ojos="susto" boca="o" /><g transform="translate(540,770) scale(1)"><path d="M-150,30 Q-160,-90 -60,-90 Q-30,-130 20,-96 Q90,-130 120,-70 Q170,-60 150,30 Q60,-30 0,-20 Q-80,-30 -150,30 Z" fill="#3a2a1e" {...P} strokeWidth={12} /></g></g> : <Persona r={GR} x={540} y={1130} s={1.15} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0, 0] }} {...pose('encoge', f)} />}<Impacto x={540} y={1080} t={(f - 24) / 14} r={520} c="#fff27a" /></NocheNevada></S>;
};
const P15: F = () => { // Es muy común en personas con raíces del este de Asia.
  const f = useCurrentFrame();
  return <S d={94} s0={0.96} s1={1.12} c={['#2a3a8a', '#060a24']}>{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 197) % 1100} cy={420 + ((i * 331) % 1300)} r={4 + (i % 4) * 2} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 12 + i))} />)}<GloboT x={540} y={1100} s={1.12} k={lin(f, [36, 52], [0, 1])} r={ip(f, [0, 40], [-26, 0])} /></S>;
};
const P16: F = () => { // También puede pasar si tienes rosácea.
  const f = useCurrentFrame(), k = lin(f, [8, 40], [0.1, 0.75]);
  return <S d={74} s0={1} s1={1.14} cy={1050}><Bano vapor={false} lavaboY={1640}><Persona r={{ ...R.ana, cachete: mix(R.ana.cachete, '#ff2a3a', k) }} x={540} y={1160} s={1.25} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [0, 0.2] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [250, 160], m: [140, -60], mano: 'abierta', rot: -30 }} />{[-1, 1].map((g) => <g key={g} opacity={k}><ellipse cx={540 + g * 92} cy={945} rx={76} ry={50} fill="#ff3a4a" opacity={0.45} />{[0, 1, 2].map((i) => <path key={i} d={`M${540 + g * (56 + i * 26)},${925 + i * 12} q${g * 16},${12 - i * 8} ${g * 34},-2`} stroke="#d01a30" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>)}</Bano></S>;
};
const P17: F = () => { // ¿Y tomarte un antialérgico
  const f = useCurrentFrame();
  return <S d={38}><Cocina barraY={1560}><PastiP x={540} y={1140 + salto(f, 3, 130).dy} s={1.65} /></Cocina></S>;
};
const P18: F = () => { // para que no se note?
  const f = useCurrentFrame(), k = lin(f, [4, 30], [1, 0]), id = 'pint18';
  return <S d={38} s0={1.04} s1={1.12}><Sala piso={1640}><Persona r={GR} x={640} y={1160} s={1.22} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.7, 0.2], parpadea: false }} /><clipPath id={id}><rect x={200} y={400} width={(1 - k) * 700} height={620} /></clipPath><g clipPath={`url(#${id})`}><Persona r={GO} x={640} y={1160} s={1.22} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.7, 0.2], parpadea: false }} /></g><PastiP x={ip(f, [4, 30], [120, 250])} y={1080} s={0.92} brocha /></Sala></S>;
};
const P19: F = () => { // Mala idea:
  const f = useCurrentFrame();
  return <S d={36} s0={1.02} s1={1.12}><Consultorio piso={1600}><Persona r={R.doctora} x={600} y={1130} s={1.15} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-0.5, 0.3] }} {...pose('cruzados', f)} /></Consultorio><PastiP x={250} y={1420} s={0.72} ojos="susto" boca="triste" /><ProhibeL x={250} y={1420} s={1.05 * pop(f, 5)} /></S>;
};
const P20: F = () => { // apaga el foquito,
  const f = useCurrentFrame(), on = f < 14 ? 1 : 0;
  return <S d={32} c={on ? ['#8a2a3a', '#1e0610'] : ['#2a2a4a', '#08081a']}><path d="M540,300 L540,760" stroke={INK} strokeWidth={18} /><FoquitoN x={540} y={1050} s={1.6} on={on} ojos={on ? 'feliz' : 'cerrados'} boca={on ? 'grande' : 'plana'} /></S>;
};
const P21: F = () => { // pero la basura sigue ahí.
  const f = useCurrentFrame();
  return <S d={56} c={['#5a7a1a', '#141e06']}><rect x={-300} y={1560} width={1700} height={900} fill="#3a4a12" {...P} strokeWidth={15} /><HigadoReal x={540} y={680} s={0.62} ojos="susto" boca="triste" mira={[0, 1]} /><BoteB x={540} y={1300} s={1.35} llena={1} /></S>;
};
const P22: F = () => { // Y ese tóxico aumenta el riesgo
  const f = useCurrentFrame();
  return <L tono="vino" d={62}><DolorMetro x={540} y={1010} s={1.25} v={ip(f, [14, 46], [0.15, 0.92])} /><Toxi x={540} y={1390} s={1.4} brazos ojos="enojo" /></L>;
};
const P23: F = () => { // de cáncer de esófago.
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#7a1a34', '#2a0614']}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 44], [1.1, 1])}><EsofagoR dano={lin(f, [8, 26], [0, 1])}><Toxi x={540 + Math.sin(f / 5) * 40} y={ip(f, [0, 24], [480, 1050])} s={1.05} ojos="enojo" /></EsofagoR></Cam><Callout x={330} y={1410} tx={400} ty={1600} t="Esófago" s={1.6} o={lin(f, [8, 14], [0, 1])} /></Stage>;
};
const P24: F = () => { // Si te pasa,
  const f = useCurrentFrame();
  return <S d={28} s0={1.05} s1={1.16} cy={1040}><Sala piso={1620}><Persona r={GR} x={540} y={1130} s={1.2} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [290, 60], m: [270, -190], mano: 'señala' }} /></Sala></S>;
};
const P25: F = () => { // lo mejor es tomar menos,
  const f = useCurrentFrame();
  return <S d={44}><Posada piso={1560}>{[0, 1, 2, 3].map((i) => { const c = i > 0 ? ip(f, [4 + i * 6, 16 + i * 6], [0, 1]) : 0; return c < 0.98 && <g key={i} opacity={1 - c}><Copa x={180 + i * 240} y={1090 - c * 260} s={0.66} r={c * 40} /></g>; })}<rect x={-300} y={1405} width={1700} height={70} fill="#c87a3a" {...P} strokeWidth={14} /><rect x={-300} y={1475} width={1700} height={900} fill="#7a3a1a" {...P} strokeWidth={14} /></Posada></S>;
};
const P26: F = () => { // o nada.
  const f = useCurrentFrame();
  return <S d={26} c={['#2ab88a', '#06302a']}><g opacity={0.3} transform={`rotate(${f},540,1080)`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1080 L460,-700 L620,-700 Z" fill="#fff" transform={`rotate(${i * 30},540,1080)`} />)}</g><VasoA x={540} y={1130 + salto(f, 2, 110).dy} s={1.8} capa /></S>;
};
const P27: F = () => { // Y si te cuesta respirar,
  const f = useCurrentFrame(), v = Math.sin(f * 2) * 6;
  return <S d={42} s0={1} s1={1.1} c={['#4a5ac8', '#0a0e36']}><g transform="translate(790,1140) scale(1.35)"><Pulmones periodo={0.7} ojos="susto" boca="o" /></g><Persona r={{ ...GO, piel: '#c8a0c0', pielS: '#a07aa0' }} x={330 + v} y={1160} s={1.08} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [0, -0.6], sudor: 1, parpadea: false }} brazoI={{ e: [-230, 160], m: [-60, 60], mano: 'abierta', rot: 60 }} brazoD={{ e: [230, 160], m: [60, 60], mano: 'abierta', rot: -60 }} /></S>;
};
const P28: F = () => { // corre a urgencias.
  const f = useCurrentFrame();
  return <S d={42} c={['#4a7ae0', '#0a1440']}><rect x={-300} y={1500} width={1700} height={900} fill="#4a5068" {...P} strokeWidth={15} />{[0, 1, 2, 3].map((i) => <rect key={i} x={((i * 380 - f * 34) % 1520 + 1520) % 1520 - 220} y={1640} width={200} height={26} rx={10} fill="#fff" />)}<Hospital x={640} y={1500} s={0.95} /><Ambulancia x={ip(f, [0, 26], [-300, 480])} y={1430} s={0.98} /></S>;
};
const P29: F = () => { // Así que no es pena:
  const f = useCurrentFrame();
  return <S d={38} s0={1.02} s1={1.12}><Posada piso={1580}><Pers r={GR} x={540} y={1120} s={1.02} pantalon="#3a3a5a" cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [270, 120], m: [250 + Math.sin(f / 2) * 50, -100], mano: 'señala' }} /></Posada></S>;
};
const P30: F = () => { // es tu hígado pidiendo la cuenta.
  const f = useCurrentFrame(), k = pop(f, 22);
  return <S d={118} s0={1} s1={1.14} cy={1090}><Posada piso={1700}><HigadoReal x={500} y={1010} s={1.12} ojos={f > 40 ? 'enojo' : 'normal'} boca="plana" mira={[0.4, 0.4]} /><g fill="none" strokeLinecap="round"><path d={`M850,900 Q960,820 ${930 + Math.sin(f / 3) * 22},690`} stroke={INK} strokeWidth={54} /><path d={`M850,900 Q960,820 ${930 + Math.sin(f / 3) * 22},690`} stroke="#b84838" strokeWidth={34} /></g><circle cx={930 + Math.sin(f / 3) * 22} cy={676} r={42} fill="#b84838" {...P} strokeWidth={10} /></Posada><rect x={-300} y={1400} width={1700} height={70} fill="#fff" {...P} strokeWidth={14} /><rect x={-300} y={1470} width={1700} height={900} fill="#e8303a" {...P} strokeWidth={14} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-280 + i * 190} y={1476} width={90} height={890} fill="#fff" opacity={0.85} />)}<Copa x={150} y={1240} s={0.46} gas={false} nivel={0} /><Copa x={290} y={1240} s={0.46} gas={false} nivel={0} /><CuentaH x={790} y={1330} s={1.15 * k} r={6 + Math.sin(f / 6) * 3} /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [69, P2, 'zoom'], [154, P3, 'barrido'], [177, P4, 'zoom'], [227, P5, 'destello'], [257, P6, 'zoom'], [298, P7, 'barrido'], [351, P8, 'iris'], [389, P9, 'barrido'], [425, P10, 'zoom'],
  [461, P11, 'destello'], [502, P12, 'empuje'], [556, P13, 'zoom'], [600, P14, 'destello'], [672, P15, 'fundido'], [764, P16, 'barrido'], [836, P17, 'empuje'], [874, P18, 'barrido'], [912, P19, 'destello'], [947, P20, 'iris'],
  [978, P21, 'empuje'], [1032, P22, 'zoom'], [1092, P23, 'zoom'], [1135, P24, 'barrido'], [1162, P25, 'empuje'], [1205, P26, 'destello'], [1229, P27, 'fundido'], [1270, P28, 'barrido'], [1311, P29, 'iris'], [1347, P30, 'destello'],
];
const CLAVES = ['rojo', 'hígado', 'basura', 'peor', 'acetaldehído', 'tóxica', 'enzima', 'barre', 'heredó', 'rota', 'amontona', 'vasos', 'foquito', 'Navidad', 'Asia', 'rosácea', 'antialérgico', 'mala', 'riesgo', 'esófago', 'menos', 'nada', 'respirar', 'urgencias', 'pena', 'cuenta'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
