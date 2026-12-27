/**
 * ¿Por qué el recalentado te puede dar más gases? (2026-12-27, tarea diaria, de temporada). Protagonista: Doña Chela. Con Memo, Kevin, el Dr. Ramiro, el nudo de almidón y las bacterias.
 * Ciencia: almidón resistente (retrogradación): se forma al enfriar, se mantiene en buena parte al recalentar, llega al colon y las bacterias lo fermentan (Harvard Health, CUH NHS, OSU). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto, salto } from '../../lib/Reparto';
import { Consultorio, Posada, Sala, CalleNavidad } from '../../lib/Invierno';
import { Cocina, Laboratorio } from '../../lib/Lugares';
import { Comedor, Recamara, Reloj } from '../../lib/Escenarios';
import { Aula, Parque } from '../../lib/Escenas2';
import { Bacteria, Gas } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal } from '../../lib/Piezas';
import { DefsR, Refri, Crono } from '../../lib/Reflujo';
import { DefsF, BurbujaG, ColonTunel } from '../../lib/Flota';
import { DefsV, FondoTejido, ColonMarco } from '../../lib/Vientre';
import { DefsS, Villi } from '../../lib/Sidra';
import { DefsRe, ArrozP, PapaP, PastaP, CadenaG, Nudo, EnzimaT, MicroO, Topper, Barritas } from '../../lib/Recalentado';
import tiempos from './tiempos.json';

export const TOTAL = 1482;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CH: Rasgos = { ...REPARTO.chela, ropa: 'navideno', color: '#c0303a', colorS: '#96202c', color2: '#fff4e0', manga: 'larga' };
const CHB: Rasgos = { ...REPARTO.chela, ropa: 'albornoz', color: '#8a7ae0', colorS: '#6a5ac0', color2: '#fff', manga: 'larga', extras: [] };
const CHM: Rasgos = { ...REPARTO.chela, ropa: 'mandil', color: '#e88a3a', colorS: '#c46a22', color2: '#fff4e0', manga: 'larga' };
const RAM = REPARTO.ramiro, ME: Rasgos = { ...REPARTO.memo, ropa: 'sueter', color: '#3fae7a', colorS: '#2a8a5c', color2: '#ffd23f', manga: 'larga' };
const D: React.FC = () => <><DefsR /><DefsF /><DefsRe /><DefsV /><DefsS /></>;
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
const BC = ['#7ed957', '#ff8ac0', '#6ec8ff', '#ffb03a', '#b88aff', '#ffe04a'];
/** Interior del refrigerador: repisas de vidrio, luz fría y escarcha */
const Frio: React.FC<{ children?: React.ReactNode; ys?: number[] }> = ({ children, ys = [980, 1500] }) => <g><rect x={-400} y={-300} width={1880} height={2700} fill="#a8dcf0" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-380 + i * 160} y={-300} width={70} height={2700} fill="#c8ecfa" />)}<rect x={300} y={470} width={480} height={56} rx={26} fill="#fffbe0" {...P} strokeWidth={10} /><ellipse cx={540} cy={620} rx={640} ry={330} fill="#fff" opacity={0.5} filter="url(#re-bl)" />{[-60, 1090].map((a) => <rect key={a} x={a} y={400} width={50} height={1900} fill="#7ab8d8" {...P} strokeWidth={10} />)}{ys.map((y) => <g key={y}><rect x={-400} y={y} width={1880} height={40} fill="#e8fbff" fillOpacity={0.9} {...P} strokeWidth={11} /><path d={`M-400,${y + 11} L1480,${y + 11}`} stroke="#fff" strokeWidth={9} /></g>)}{children}</g>;

const P1: React.FC = () => { // ¿Por qué el recalentado te puede dar más gases?
  const f = useCurrentFrame(), z = f > 27, [dx, dy] = shake(f, z && f < 48 ? 13 : 0), h = ip(f, [28, 40], [0, 1]);
  if (!z) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 940, 1.2], [12, 540, 960, 1.25], [27, 540, 1290, 3.2]])}><Comedor mesaY={1430} hora={0.3}><Persona r={CH} x={540} y={1100} s={1.12} cabeza={{ boca: 'mastica', cejas: 'arriba', mira: [0, 0.8] }} brazoI={{ e: [-250, 200], m: [-140, 330], mano: 'puño' }} brazoD={{ e: [240, 180], m: [110, 60 + Math.sin(f / 3) * 30], mano: 'puño' }} /></Comedor><PastaP x={300} y={1470} s={0.66} /><ArrozP x={790} y={1470} s={0.66} /></Cam></Stage>;
  return <Stage bokeh={false}><D /><Cam cx={540 - dx} cy={1090 - dy} s={ip(f, [27, 36, 87], [1.6, 1, 1.09])}><Comedor mesaY={2500} hora={0.3}><Persona r={CH} x={540} y={1190} s={1.42} panza={h * 1.5 + 0.1 * Math.sin(f / 2)} mov={susto(f, 30)} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [Math.sin(f / 7), 0.3], sudor: 1, parpadea: false }} brazoI={{ e: [-280, 230], m: [-150, 330], mano: 'abierta' }} brazoD={{ e: [280, 230], m: [150, 330], mano: 'abierta' }} />{[0, 1, 2, 3, 4].map((i) => { const p = ((f * 0.02 + i / 5) % 1), g = i % 2 ? 1 : -1; return <Gas key={i} x={540 + g * (330 + p * 120)} y={1640 - p * 760} s={(0.6 + p * 0.6) * h} o={1 - p * p} />; })}</Comedor></Cam><Impacto x={540} y={1300} t={(f - 27) / 14} r={440} c="#d8f27a" /></Stage>;
};
const P2: React.FC = () => { // Porque, en el refri,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1060, 1], [30, 540, 1050, 1.06], [44, 540, 1060, 1.7]])}><Cocina barraY={2500}><rect x={-400} y={1560} width={1880} height={900} fill="#4a3a4a" {...P} strokeWidth={13} /><Refri x={540} y={1100} s={1.08} ojos={f % 30 < 24 ? 'normal' : 'cerrados'} boca="plana" /><rect x={-400} y={-300} width={1880} height={2700} fill="#0a1038" opacity={0.32} />{[-1, 1].map((g) => <path key={g} d={`M${540 + g * 330},${900} q${g * 30},40 0,80 q${-g * 30},40 0,80`} stroke="#c8f4ff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(f / 4)} />)}</Cocina></Cam></Stage>;
};
const P3: React.FC = () => { // tu comida cambió en secreto.
  const f = useCurrentFrame(), a = Math.sin(f / 6);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 66], [1.1, 1])}><Frio ys={[1000, 1560]}><PapaP x={540} y={790} s={0.94} ojos="normal" boca="plana" mira={[a, 0]} /><ArrozP x={270} y={1356} s={0.98} mira={[a, 0]} boca="plana" /><PastaP x={800} y={1356} s={0.98} mira={[-a, 0]} boca="plana" />{([[540, 784, 0.94, 66], [270, 1417, 0.98, 58], [800, 1417, 0.98, 58]] as number[][]).map(([x, y, s, q], i) => <g key={i} transform={`translate(${x},${y}) scale(${s * pop(f, 14 + i * 5)})`}><path d={`M${-q - 62},-48 Q0,-70 ${q + 62},-48 L${q + 52},34 Q${q},56 26,24 L-26,24 Q${-q},56 ${-q - 52},34 Z`} fill="#2a2438" {...P} strokeWidth={9} />{[-1, 1].map((g) => <g key={g}><ellipse cx={g * q} cy={-4} rx={34} ry={27} fill="#fff" /><circle cx={g * q + a * 13} cy={-2} r={15} fill={INK} /></g>)}</g>)}</Frio></Cam></Stage>;
};
const P4: React.FC = () => { // Cuando el arroz, la papa o la pasta
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 65], [1, 1.07])}><Cocina barraY={1500}>{[[270, 1330], [540, 1330], [810, 1330]].map(([x], i) => [0, 1].map((k) => <path key={i + '-' + k} d={`M${x - 40 + k * 80},${1000 - i % 2 * 0} q26,-40 0,-80 q-26,-40 0,-80`} transform={`translate(0,${-((f * 2.4 + i * 14 + k * 20) % 60)})`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={f > [6, 28, 44][i] ? 0.65 : 0} />))}</Cocina><ArrozP x={215} y={1350} s={0.8 * pop(f, 2)} /><PapaP x={540} y={1360} s={0.74 * pop(f, 26)} boca="grande" /><PastaP x={865} y={1350} s={0.8 * pop(f, 40)} /></Cam></Stage>;
};
const P5: React.FC = () => { // se enfrían,
  const f = useCurrentFrame(), k = ip(f, [0, 14], [0, 1]), t = Math.sin(f * 2.3) * 7 * k;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 29], [1, 1.09])}><Frio ys={[1000, 1560]}><PapaP x={540 + t} y={790} s={0.94} frio={k} ojos="susto" boca="o" /><ArrozP x={270 - t} y={1356} s={0.98} frio={k} ojos="susto" boca="o" /><PastaP x={800 + t} y={1356} s={0.98} frio={k} ojos="susto" boca="o" /></Frio></Cam></Stage>;
};
const P6: React.FC = () => { // parte de su almidón se aprieta
  const f = useCurrentFrame(), k = ip(f, [24, 48], [0, 1]);
  return <LaminaDoc tono="noche"><D /><Cam {...camViaje(f, [[0, 540, 1060, 2.4], [16, 540, 1060, 0.95], [53, 540, 1060, 1]])}><CadenaG k={k} /></Cam><Callout x={290} y={860} tx={300} ty={590} t={k < 0.5 ? 'Almidón suelto' : 'Almidón apretado'} s={1.55} o={lin(f, [14, 18], [0, 1])} /><Callout x={690} y={1186} tx={690} ty={1560} t="Glucosa" s={1.5} o={lin(f, [30, 34], [0, 1])} /></LaminaDoc>;
};
const P7: React.FC = () => { // como un nudo.
  const f = useCurrentFrame();
  return <Stage colores={['#3a6ad0', '#0c1440']} bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 9, 31], [1.35, 1, 1.07])}><Rayos c="#8ae8ff" o={0.22} /><Nudo x={540} y={1110} s={1.7} ojos="enojo" boca="sonrisa" aprieta={1} /></Cam></Stage>;
};
const P8: React.FC = () => { // Y tu intestino delgado no puede desatarlo.
  const f = useCurrentFrame(), roto = f > 54, a = roto ? 0.8 : 0.5 + 0.5 * Math.sin(f / 2.4), [dx] = shake(f, f > 54 && f < 66 ? 12 : 0);
  return <LaminaDoc tono="vino"><D /><Cam {...camViaje(f, [[0, 540, 1010, 1.5], [18, 540, 1070, 1], [86, 540, 1070, 1.07]])}><g transform="translate(0,290)"><Villi /></g><g transform={`translate(${dx},0)`}><Nudo x={540} y={880} s={0.8} ojos={roto ? 'feliz' : 'enojo'} boca={roto ? 'grande' : 'plana'} r={Math.sin(f / 4) * 4} /></g><EnzimaT x={205 + dx} y={960} s={0.66} r={58} abre={a} rota={roto} ojos={roto ? 'susto' : 'enojo'} boca={roto ? 'triste' : 'grande'} /><EnzimaT x={875 - dx} y={960} s={0.66} r={-58} abre={1 - a * 0.7} rota={roto} ojos={roto ? 'susto' : 'enojo'} boca={roto ? 'triste' : 'grande'} /></Cam>{f > 53 && <Impacto x={540} y={860} t={(f - 53) / 14} r={360} c="#fff27a" />}<Callout x={200} y={930} tx={230} ty={585} t="Enzima" s={1.5} o={lin(f, [18, 23], [0, 1])} /><Callout x={345} y={1330} tx={400} ty={1600} t="Vellosidades" s={1.45} o={lin(f, [30, 35], [0, 1])} /></LaminaDoc>;
};
const P9: React.FC = () => { // Aunque lo recalientes,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 39], [1, 1.1])}><Cocina barraY={1440}><MicroO x={540} y={1120} s={0.98} seg={Math.max(0, 30 - Math.floor(f / 1.6))}><g transform={`scale(${Math.cos(f / 7) > 0 ? 1 : 1},1)`}><Nudo x={Math.sin(f / 7) * 40} y={-20} s={0.72} ojos="cerrados" boca="sonrisa" r={Math.sin(f / 7) * 8} /></g></MicroO></Cocina></Cam></Stage>;
};
const P10: React.FC = () => { // buena parte sigue así.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 10, 52], [1.25, 1, 1.08])}><Laboratorio mesa><Rayos o={0.14} /><Nudo x={540} y={1130} s={1.3} vapor lentes brazos="arriba" boca="grande" /></Laboratorio></Cam></Stage>;
};
const P11: React.FC = () => { // Entonces llega entero al colon,
  const f = useCurrentFrame(), k = ip(f, [6, 50], [0, 1], (t) => t);
  return <LaminaDoc tono="vino"><FondoTejido /><Cam {...camViaje(f, [[0, 540, 1080, 1], [44, 540, 1080, 1.04], [65, 440, 1230, 1.28]])}><path d="M380,980 Q700,900 700,1040 Q700,1160 440,1140 Q340,1140 360,1240 Q400,1330 620,1290" stroke={INK} strokeWidth={104} fill="none" strokeLinecap="round" /><path d="M380,980 Q700,900 700,1040 Q700,1160 440,1140 Q340,1140 360,1240 Q400,1330 620,1290" stroke="#ff9ab0" strokeWidth={78} fill="none" strokeLinecap="round" /><path d="M380,980 Q700,900 700,1040 Q700,1160 440,1140 Q340,1140 360,1240 Q400,1330 620,1290" stroke="#fff" strokeOpacity={0.35} strokeWidth={17} strokeDasharray="30 40" strokeDashoffset={-f * 4} fill="none" strokeLinecap="round" /><ColonMarco ojos="susto" boca="o" /><g><Nudo x={620 - k * 270} y={1010 + k * 260 - Math.abs(Math.sin(f / 5)) * 40} s={0.6} maleta ojos="feliz" boca="grande" /></g></Cam><Callout x={880} y={1100} tx={760} ty={1590} t="Colon" s={1.7} o={lin(f, [12, 17], [0, 1])} /></LaminaDoc>;
};
const P12: React.FC = () => { // donde viven billones de bacterias…
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><D /><Cam {...camViaje(f, [[0, 540, 1060, 1.9], [26, 540, 1060, 1], [75, 540, 1060, 1.05]])}><ColonTunel a={600} b={1560}>{Array.from({ length: 30 }).map((_, i) => <Bacteria key={i} x={20 + (i % 6) * 208 + (Math.floor(i / 6) % 2) * 100} y={760 + Math.floor(i / 6) * 172} s={(0.92 + (i % 3) * 0.12) * pop(f, i * 0.8)} c={BC[(i * 5) % 6]} seed={i} baila={0.7} ojos={i % 4 ? 'feliz' : 'normal'} />)}</ColonTunel></Cam></LaminaDoc>;
};
const P13: React.FC = () => { // con hambre.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 33], [1, 1.14])}><ColonTunel a={600} b={1560}>{[[270, 1290, 2.3], [810, 1290, 2.3], [540, 960, 2.4]].map(([a, b, s], i) => <g key={i}><Bacteria x={a} y={b} s={s} c={BC[i]} seed={i} ojos="susto" boca="bostezo" baila={0.4} />{[-1, 1].map((g) => <g key={g} transform={`translate(${a + g * 175},${b + 60 + Math.sin(f / 2.5) * 26 * g}) rotate(${g * 10})`}>{g < 0 ? <path d="M0,130 L0,-30 M-24,-90 L-24,-50 Q-24,-26 0,-26 Q24,-26 24,-50 L24,-90 M0,-90 L0,-30" stroke={INK} strokeWidth={25} fill="none" strokeLinecap="round" /> : <path d="M0,130 L0,0 Q-28,-60 0,-110 Q34,-60 0,0" stroke={INK} strokeWidth={26} fill="#fff" strokeLinecap="round" />}{g < 0 ? <path d="M0,130 L0,-30 M-24,-90 L-24,-50 Q-24,-26 0,-26 Q24,-26 24,-50 L24,-90 M0,-90 L0,-30" stroke="#e8f0fa" strokeWidth={11} fill="none" strokeLinecap="round" /> : <path d="M0,130 L0,0 Q-28,-60 0,-110 Q34,-60 0,0" stroke="#e8f0fa" strokeWidth={11} fill="#e8f0fa" strokeLinecap="round" />}</g>)}</g>)}</ColonTunel></Cam></LaminaDoc>;
};
/** Mesa larga del banquete con mantel y luces */
const Banquete: React.FC<{ children?: React.ReactNode; frente?: React.ReactNode }> = ({ children, frente }) => <ColonTunel a={560} b={1700}><path d="M-60,620 Q270,740 540,640 T1140,620" stroke={INK} strokeWidth={9} fill="none" />{Array.from({ length: 11 }).map((_, i) => <path key={i} d="M-30,0 L30,0 L0,56 Z" fill={BC[i % 6]} {...P} transform={`translate(${-10 + i * 110},${656 + Math.sin(i * 0.9) * 28})`} />)}{children}<path d="M-100,1330 L1180,1330 L1180,1620 Q1080,1560 980,1620 T780,1620 T580,1620 T380,1620 T180,1620 T-20,1620 L-100,1620 Z" fill="#fff6e4" {...P} strokeWidth={13} /><path d="M-100,1380 L1180,1380" stroke="#e8453a" strokeWidth={22} strokeDasharray="50 26" />{frente}</ColonTunel>;
const P14: React.FC = () => { // Se dan su propio banquete,
  const f = useCurrentFrame(), k = ip(f, [6, 47], [1, 0.62]);
  return <LaminaDoc tono="vino"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 47], [1.12, 1])}><Banquete frente={<g><ellipse cx={540} cy={1340} rx={290} ry={46} fill="#e8f0fa" {...P} strokeWidth={12} /><Nudo x={540} y={1330 - 226 * 0.92 * k} s={0.92 * k} ojos="susto" boca="o" />{[0, 1, 2, 3, 4].map((i) => { const p = ((f * 0.05 + i / 5) % 1); return <circle key={i} cx={540 + (i - 2) * 70 * (1 + p)} cy={1200 - Math.sin(p * 3.1) * 150} r={17} fill="#ffd86a" {...P} opacity={1 - p * 0.5} />; })}</g>}>{[[140, 1210], [300, 1010], [540, 900], [780, 1010], [940, 1210]].map(([a, b], i) => <Bacteria key={i} x={a} y={b} s={1.7} c={BC[i]} gorro seed={i} baila={1} ojos="feliz" boca={(f + i * 3) % 10 < 5 ? 'grande' : 'plana'} />)}</Banquete></Cam></LaminaDoc>;
};
const P15: React.FC = () => { // y lo que sueltan es gas.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 63], [1, 1.08])}><ColonTunel a={560} b={1600}>{[[180, 1430], [540, 1460], [900, 1430]].map(([a, b], i) => <Bacteria key={i} x={a} y={b} s={2} c={BC[i]} gorro seed={i} baila={0.7} ojos="feliz" boca="o" />)}{Array.from({ length: 12 }).map((_, i) => { const p = ((f * 0.017 + i / 12) % 1); return <BurbujaG key={i} x={[180, 540, 900][i % 3] + Math.sin(p * 7 + i) * 90} y={1300 - p * 640} s={(0.4 + p * 1) * Math.min(1, f / 10 + (i % 3) * 0.2)} seed={i} />; })}</ColonTunel></Cam><Callout x={270} y={900} tx={290} ty={600} t="H₂, CO₂ y metano" s={1.35} o={lin(f, [22, 27], [0, 1])} /></LaminaDoc>;
};
const P16: React.FC = () => { // Mucho gas.
  const f = useCurrentFrame(), y = ip(f, [0, 38], [1260, 1010]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 38], [1.08, 1])}><CalleNavidad suelo={1650}><path d={`M540,${y + 420} Q${540 + Math.sin(f / 5) * 60},1600 700,1660`} stroke="#fff" strokeWidth={12} fill="none" /><g transform={`rotate(${Math.sin(f / 6) * 7},540,${y})`}><Pers pantalon="#3a4a7a" r={CH} x={540} y={y} s={0.95} panza={1.9} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1], parpadea: false }} brazoI={{ e: [-280, 110], m: [-380, 60], mano: 'abierta', rot: -70 }} brazoD={{ e: [280, 110], m: [380, 60], mano: 'abierta', rot: 70 }} /></g>{[0, 1, 2].map((i) => <Gas key={i} x={260 + i * 280} y={1610 + (i % 2) * 40} s={1.1 + Math.sin(f / 5 + i) * 0.1} />)}</CalleNavidad></Cam></Stage>;
};
const P17: React.FC = () => { // ¿Es malo?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 27], [1, 1.15])}><Sala piso={1560}><Persona r={CH} x={540} y={1240} s={1.45} panza={0.7} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.4, -0.5] }} {...pose('piensa', f)} /></Sala></Cam></Stage>;
};
const P18: React.FC = () => { // Al contrario:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 36], [1.02, 1.13])}><Consultorio piso={1500}><Pers pantalon="#3a4a6a" r={RAM} x={540} y={1060} s={1.12} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} {...pose('pulgar', f)} /></Consultorio></Cam></Stage>;
};
const P19: React.FC = () => { // ese almidón resistente
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1070} s={ip(f, [0, 39], [1.04, 0.98])}><Barritas k={ip(f, [2, 22], [0, 1])} /></Cam></LaminaDoc>;
};
const P20: React.FC = () => { // alimenta a tus bacterias buenas.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 65], [1, 1.08])}><ColonTunel a={560} b={1600}><Nudo x={540} y={860} s={0.8} brazos="arriba" ojos="feliz" boca="grande" />{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 0.03 + i / 6) % 1), g = (i % 3) - 1; return <path key={i} d="M46,0 L23,40 L-23,40 L-46,0 L-23,-40 L23,-40 Z" fill="url(#re-gl)" {...P} strokeWidth={9} transform={`translate(${540 + g * p * 340},${960 + p * 320 - Math.sin(p * 3.1) * 90}) rotate(${f * 6}) scale(0.75)`} />; })}{[[190, 1390], [540, 1430], [890, 1390]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={190} fill="#ffe87a" opacity={0.35} filter="url(#re-bl)" /><Bacteria x={a} y={b} s={1.95} c={BC[i]} flor={i !== 1} casco={i === 1} seed={i} baila={0.8} ojos="feliz" boca="grande" /></g>)}</ColonTunel></Cam></LaminaDoc>;
};
const P21: React.FC = () => { // Eso sí:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 28], [1, 1.12])}><Aula pizarron={<g />}><Pers pantalon="#6a3a2a" r={CHM} x={540} y={1060} s={1.08} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0, 0] }} brazoD={{ e: [270, 150], m: [220, -70 + Math.sin(f / 3) * 14], mano: 'señala' }} /></Aula></Cam></Stage>;
};
const P22: React.FC = () => { // guárdalo antes de dos horas,
  const f = useCurrentFrame(), t = ip(f, [6, 22], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 57], [1, 1.07])}><Comedor mesaY={1480} hora={2}><g /></Comedor><Topper x={540} y={1390} s={1.2} tapa={t}>{<g><PapaP x={-130} y={-60} s={0.5} /><ArrozP x={120} y={-60} s={0.5} /></g>}</Topper><g transform={`translate(540,${830}) scale(${pop(f, 14)})`}><circle r={240} fill="#fff" {...P} strokeWidth={17} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0,-216 L0,-186" stroke={INK} strokeWidth={13} transform={`rotate(${i * 30})`} />)}<path d={`M0,0 L0,-190 A190,190 0 0 1 ${Math.sin(1.047) * 190},${-Math.cos(1.047) * 190} Z`} fill="#7ed957" {...P} strokeWidth={9} /><text y={130} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130} fill={INK}>2 h</text><path d={`M0,0 L0,-180`} stroke={INK} strokeWidth={19} strokeLinecap="round" transform={`rotate(${ip(f, [14, 50], [0, 60])})`} /><circle r={20} fill="#e8303a" {...P} /></g></Cam></Stage>;
};
const P23: React.FC = () => { // y cómelo en menos de cuatro días.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 70], [1, 1.06])}><Frio ys={[1610]}>{[1, 2, 3, 4].map((n, i) => <HojaCal key={n} x={300 + (i % 2) * 480} y={740 + Math.floor(i / 2) * 420} s={1.42 * pop(f, i * 9)} r={i % 2 ? 3 : -3} c={['#7ed957', '#7ed957', '#ffd23f', '#e8453a'][i]}><text y={52} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={150} fill={INK}>{n}</text></HojaCal>)}<Topper x={540} y={1512} s={0.62} ojos={f > 36 ? 'susto' : 'feliz'} boca={f > 36 ? 'o' : 'grande'} c="#ff8a4a" /></Frio></Cam></Stage>;
};
const P24: React.FC = () => { // Y si tienes dolor fuerte,
  const f = useCurrentFrame(), [dx] = shake(f, 2.5);
  return <Stage bokeh={false}><Cam cx={540 + dx} cy={1070} s={ip(f, [0, 43], [1, 1.13])}><Recamara hora={2} camaY={1500}><Persona r={CHB} x={540} y={1250} s={1.42} inclina={7} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0, 0.8], parpadea: false }} brazoI={{ e: [-250, 220], m: [-40, 290], mano: 'puño' }} brazoD={{ e: [250, 220], m: [50, 310], mano: 'puño' }} /></Recamara></Cam>{[0, 1, 2, 3].map((i) => <path key={i} d="M20,-90 L-50,10 L0,10 L-20,90 L50,-15 L4,-15 Z" fill="#ffd23f" {...P} strokeWidth={9} transform={`translate(${[130, 950, 150, 930][i]},${[1100, 1080, 1480, 1500][i]}) scale(${1.2 + 0.3 * Math.sin(f / 2 + i)}) rotate(${i * 20 - 30})`} />)}</Stage>;
};
const P25: React.FC = () => { // fiebre o sangre,
  const f = useCurrentFrame(), h = Math.min(1, f / 14), k = pop(f, 15);
  return <Stage colores={['#e8505b', '#3a0a1c']} bokeh={false}><Cam cx={540} cy={1070} s={ip(f, [0, 38], [1, 1.08])}><Rayos c="#fff" o={0.1} /><g transform={`translate(290,1060) rotate(-6) scale(1.35)`}><rect x={-56} y={-380} width={112} height={620} rx={56} fill="#fff" {...P} strokeWidth={13} /><circle cy={260} r={104} fill="#fff" {...P} strokeWidth={13} /><circle cy={260} r={74} fill="#ff3a3a" /><rect x={-24} y={220 - h * 540} width={48} height={h * 540 + 20} rx={20} fill="#ff3a3a" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M24,${-300 + i * 80} h30`} stroke={INK} strokeWidth={9} />)}</g><g transform={`translate(770,1110) scale(${k * 3})`}><path d="M0,-92 C30,-40 62,-6 62,36 A62,62 0 0 1 -62,36 C-62,-6 -30,-40 0,-92 Z" fill="#d8142a" {...P} strokeWidth={5} /><path d="M-38,20 Q-36,-10 -16,-34" stroke="#fff" strokeOpacity={0.8} strokeWidth={11} fill="none" strokeLinecap="round" /></g></Cam></Stage>;
};
const P26: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 36], [1, 1.07])}><Consultorio piso={1500}><Pers pantalon="#3a4a6a" r={RAM} x={270} y={1060} s={0.93} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.9, 0.2] }} brazoD={{ e: [230, 160], m: [290, 60], mano: 'abierta' }} /><Pers pantalon="#5a4a9a" r={CHB} x={800} y={1080} s={0.93} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [-0.9, 0] }} brazoI={{ e: [-210, 210], m: [-20, 270], mano: 'puño' }} /></Consultorio></Cam></Stage>;
};
const P27: React.FC = () => { // Así que no fuiste tú…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1050} s={ip(f, [0, 52], [1, 1.09])}><Sala piso={1560}><Pers pantalon="#3a4a7a" r={CH} x={300} y={1080} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.7, 0] }} {...pose('encoge', f)} /><Pers pantalon="#4a3a2a" r={ME} x={800} y={1080} s={0.98} cabeza={{ boca: 'ondulada', cejas: 'enojo', mira: [-0.9, 0] }} brazoI={{ e: [-190, 190], m: [-20, -40], mano: 'puño' }} /><Gas x={550} y={1500} s={1.1 + 0.1 * Math.sin(f / 5)} /></Sala></Cam></Stage>;
};
const P28: React.FC = () => { // fue la posada de tus bacterias.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1080, 1.35], [16, 540, 1080, 1], [66, 540, 1080, 1.03], [92, 540, 1150, 1.25], [115, 540, 1150, 1.3]])}><Posada piso={1560} papelY={620}>{[[150, 1080, 1.35], [380, 1000, 1.3], [700, 1000, 1.3], [930, 1080, 1.35]].map(([a, b, s], i) => <Bacteria key={i} x={a} y={b + 60} s={s} c={BC[(i + 3) % 6]} gorro seed={i + 5} baila={1} />)}<Nudo x={540} y={1210} s={0.95} brazos="arriba" lentes boca="grande" r={Math.sin(f / 5) * 7} />{[[170, 1470, 2], [540, 1580, 2.1], [910, 1470, 2]].map(([a, b, s], i) => <Bacteria key={'f' + i} x={a} y={b} s={s} c={BC[i]} gorro seed={i} baila={1} />)}{[0, 1, 2, 3].map((i) => { const p = ((f * 0.014 + i / 4) % 1); return <BurbujaG key={i} x={(i % 2 ? 990 : 90) + Math.sin(p * 6) * 30} y={1450 - p * 900} s={0.75 + p * 0.4} seed={i} />; })}</Posada></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [87, P2, 'barrido'], [131, P3, 'zoom'], [197, P4, 'barrido'], [262, P5, 'destello'], [291, P6, 'zoom'], [344, P7, 'destello'], [375, P8, 'zoom'], [461, P9, 'barrido'], [500, P10, 'iris'],
  [552, P11, 'empuje'], [617, P12, 'zoom'], [692, P13, 'fundido'], [725, P14, 'iris'], [772, P15, 'fundido'], [835, P16, 'barrido'], [874, P17, 'iris'], [902, P18, 'barrido'], [938, P19, 'empuje'],
  [977, P20, 'zoom'], [1042, P21, 'barrido'], [1070, P22, 'iris'], [1128, P23, 'empuje'], [1198, P24, 'destello'], [1241, P25, 'barrido'], [1279, P26, 'iris'], [1315, P27, 'barrido'], [1367, P28, 'destello'],
];
const CLAVES = ['gases', 'refri', 'secreto', 'arroz', 'papa', 'pasta', 'enfrían', 'nudo', 'delgado', 'recalientes', 'colon', 'billones', 'hambre', 'banquete', 'gas', 'contrario', 'resistente', 'buenas', 'dos', 'cuatro', 'fuerte', 'médico', 'posada'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
