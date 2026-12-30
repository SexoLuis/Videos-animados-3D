/**
 * La punzada «ahí atrás» durante la regla (2026-12-30, pedido del usuario). Protagonista: Sofi (con el rayo elegante, el útero, las prostaglandinas, la hamaca, el durazno, la Dra. Lupe y la paloma).
 * Ciencia: proctalgia fugaz = espasmo breve del esfínter o del suelo pélvico; la menstruación puede acompañarla (Cleveland Clinic); vínculo con prostaglandinas dicho «se cree»; señales de endometriosis → ginecóloga. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon, CalleNavidad, NocheNevada } from '../../lib/Invierno';
import { Cocina, CalendarioPared } from '../../lib/Lugares';
import { Bano, Parque, RayoDolor } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, HojaCal, Flama } from '../../lib/Piezas';
import { Pulmones, Intestino } from '../../lib/Cuerpo';
import { RuedaCiclo } from '../../lib/Mujeres';
import { BolsaCaliente } from '../../lib/Intimo';
import { DefsC, Durazno, Rollo } from '../../lib/Comezon';
import { DefsV, FondoTejido, UteroReal, Prosta, Ondas } from '../../lib/Vientre';
import { DefsAi, HamacaS, Escenario } from '../../lib/Aire';
import { DefsPi, PuertaSal } from '../../lib/Picante';
import { DefsT, SentadoTaza } from '../../lib/Trono';
import { DefsMr, NubeL } from '../../lib/Montana';
import { DefsLb, CronoL } from '../../lib/Labio';
import { TazaCafe } from '../../lib/Caida';
import { DefsPz, PelvisLado, SarcoP, RayoG, SiluetaRayo, TinaB, PedestalE, PalomaE, MuroP, CinturonM } from '../../lib/Punzada';
import tiempos from './tiempos.json';

export const TOTAL = 2180;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const D: React.FC = () => <><DefsC /><DefsV /><DefsAi /><DefsPi /><DefsT /><DefsMr /><DefsLb /><DefsPz /></>;
const SO: Rasgos = { ...R.pareja, ropa: 'sudadera', color: '#ff9a4a', colorS: '#d8702a', color2: '#fff4e0', manga: 'larga' };
const SC: Rasgos = { ...R.pareja, ropa: 'chamarra', color: '#2f8a9a', colorS: '#1e6472', color2: '#ffd23f', manga: 'larga', accesorio: undefined };
const SB: Rasgos = { ...R.pareja, ropa: 'albornoz', color: '#f4f0ff', colorS: '#c8c0e0', manga: 'larga' };
const GRIS: Rasgos = { ...SC, piel: '#b8bcc8', pielS: '#969aa8', cachete: '#a8acb8', pelo: '#8a8e9c', peloBrillo: '#c8ccd8', color: '#a8acba', colorS: '#888c9a', color2: '#c0c4d0', labios: '#8a8e9c', iris: '#7a7e8c' };
type F = () => React.ReactElement;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala' };
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; cy?: number }> = ({ c = '#fff', cy = 1080 }) => { const f = useCurrentFrame(); return <g opacity={0.22} transform={`rotate(${f * 0.8},540,${cy})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M540,${cy} L460,-800 L620,-800 Z`} fill={c} transform={`rotate(${i * 30},540,${cy})`} />)}</g>; };
const TIESA: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-280, 130], m: [-330, 300], mano: 'abierta' }, brazoD: { e: [280, 130], m: [330, 300], mano: 'abierta' } };
const PANZA: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-250, 210], m: [-60, 300], mano: 'puño' }, brazoD: { e: [250, 210], m: [70, 320], mano: 'puño' } };
const o = (f: number, a: number) => lin(f, [a, a + 6], [0, 1]);

const P1: F = () => { // Te llega la regla,
  const f = useCurrentFrame();
  return <S d={36} s0={1.16} s1={1.04}><Sala piso={1580}><CalendarioPared x={830} y={800} s={0.8} cara /><circle cx={830} cy={850} r={70 * pop(f, 8)} fill="none" stroke="#e8203a" strokeWidth={20} /><Persona r={SO} x={400} y={1110} s={1.12} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0.9, -0.5] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [270, 120], m: [250, -50], mano: 'señala' }} /></Sala></S>;
};
const P2: F = () => { // estás tranquila,
  const f = useCurrentFrame();
  return <S d={36} s0={1} s1={1.08}><Cocina barraY={2500}><Persona r={SO} x={540} y={1110} s={1.16} cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: true }} brazoI={{ e: [-250, 200], m: [-90, 180], mano: 'puño' }} brazoD={{ e: [250, 200], m: [90, 180], mano: 'puño' }} /><TazaCafe x={540} y={1235 + Math.sin(f / 7) * 6} s={0.62} /></Cocina></S>;
};
const P3: F = () => { // y de pronto... ¡zas!
  const f = useCurrentFrame(), z = f >= 34, [dx, dy] = shake(f, z ? lin(f, [34, 52], [13, 0]) : 0);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [30, 40], [1070, 1090])} s={ip(f, [0, 30, 38], [1, 1.05, 1.24])}><CalleNavidad suelo={1540}><g transform={`translate(${dx},${dy})`}><Pers r={SC} x={ip(f, [0, 32], [330, 540], (t) => t)} y={1090} s={1.04} pantalon="#3a3a6a" cabeza={{ boca: z ? 'dientes' : 'sonrisa', cejas: z ? 'arriba' : 'normal', mira: z ? [0, 0] : [0.6, 0], sudor: z ? 1 : 0, parpadea: false }} {...(z ? TIESA : {})} mov={z ? susto(f, 34) : rebote(f, 1, 0.7)} />{z && <RayoG x={ip(f, [34, 39], [930, 790])} y={ip(f, [34, 39], [600, 1390])} s={0.62} r={34} />}</g></CalleNavidad></Cam><Impacto x={700} y={1330} t={(f - 34) / 15} r={420} c="#fff27a" />{f >= 34 && f < 38 && <rect width={1080} height={1920} fill="#fff" opacity={0.4 * (1 - (f - 34) / 4)} />}</Stage>;
};
const P4: F = () => { // Una punzada ahí atrás
  const f = useCurrentFrame(), z = f > 10;
  return <S d={42} s0={1} s1={1.12} c={['#ff7a5a', '#4a0a1e']}><Rayos c="#ffe0a0" /><path d="M-300,1590 Q540,1530 1400,1590 L1400,2500 L-300,2500 Z" fill="#8a2040" {...P} strokeWidth={15} /><Durazno x={540} y={1270} s={1.35} ojos={z ? 'susto' : 'normal'} boca={z ? 'grande' : 'sonrisa'} rojo={z ? 0.8 : 0} /><RayoG x={ip(f, [2, 11], [1150, 800])} y={ip(f, [2, 11], [500, 860])} s={0.72} r={38} /><Impacto x={650} y={1040} t={(f - 10) / 15} r={380} c="#fff27a" /></S>;
};
const P5: F = () => { // que te deja congelada.
  const f = useCurrentFrame(), k = pop(f, 6, 12, 170);
  return <S d={52} s0={1.02} s1={1.1} c={['#8ad8ff', '#123a7a']}><Rayos c="#fff" /><rect x={-300} y={1600} width={1700} height={900} fill="#e8f6ff" {...P} strokeWidth={15} /><Pers r={{ ...SC, piel: '#a8c8e0', pielS: '#84a8c8', cachete: '#8ab0d8' }} x={540} y={1040} s={0.98} pantalon="#3a3a6a" cabeza={{ boca: 'dientes', cejas: 'arriba', mira: [Math.sin(f / 4) * 0.8, 0], parpadea: false }} {...TIESA} respira={false} /><g transform={`translate(540,1690) scale(${k}) translate(-540,-1690)`}><path d="M110,1690 L130,640 Q300,560 540,590 Q800,560 950,650 L970,1690 Z" fill="#bfeaff" fillOpacity={0.5} {...P} strokeWidth={16} /><path d="M190,1500 L206,760 M270,980 L280,730" stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={0.85} />{[[230, 610], [430, 580], [660, 585], [860, 615]].map(([x, y], i) => <path key={i} d={`M${x - 34},${y} L${x},${y + 110 + (i % 2) * 50} L${x + 34},${y} Z`} fill="#e8f8ff" {...P} strokeWidth={9} />)}</g></S>;
};
const P6: F = () => { // No es tu imaginación:
  const f = useCurrentFrame(), k = f > 22 ? 0 : pop(f, 2);
  return <S d={42} s0={1} s1={1.08}><Parque camino={1500}><Pers r={SC} x={350} y={1130} s={1} pantalon="#3a3a6a" cabeza={{ boca: f > 22 ? 'o' : 'ondulada', cejas: 'preocupado', mira: [0.8, -0.8] }} {...pose('piensa', f)} />{k > 0.05 && <g transform={`translate(780,830) scale(${k})`}><path d="M-210,70 Q-290,0 -210,-70 Q-200,-170 -80,-150 Q0,-220 90,-150 Q210,-170 210,-60 Q290,20 200,80 Q160,170 40,130 Q-60,190 -120,120 Q-190,140 -210,70 Z" fill="#fff" {...P} strokeWidth={14} /><g transform="translate(0,-14) scale(0.32)"><RayoG x={0} y={0} /></g></g>}{k > 0.05 && [[600, 960, 26], [560, 1010, 17]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r * k} fill="#fff" {...P} strokeWidth={9} />)}<Impacto x={780} y={820} t={(f - 22) / 14} r={260} c="#fff" /></Parque></S>;
};
const P7: F = () => { // es un calambre en la última puerta.
  const f = useCurrentFrame(), a = ip(f, [16, 28], [0, 1]), [dx] = shake(f, a * 5);
  return <S d={82} s0={1} s1={1.1} cy={1090}><g transform={`translate(${dx},0)`}><g transform={`translate(540,0) scale(${1 - a * 0.13},1) translate(-540,0)`}><PuertaSal /></g><CinturonM y={1180} aprieta={a} ojos={a > 0.5 ? 'enojo' : 'normal'} boca={a > 0.5 ? 'grande' : 'plana'} />{a > 0.5 && <><RayoDolor x={190} y={900} s={1.4} r={-20} /><RayoDolor x={900} y={900} s={1.4} r={20} /></>}</g><Impacto x={540} y={1180} t={(f - 20) / 16} r={520} c="#fff27a" /></S>;
};
const P8: F = () => { const f = useCurrentFrame(); return <S d={26} s0={1.02} s1={1.1} c={['#ff8ab0', '#5a1040']}><Rayos c="#ffe0ec" /><RuedaCiclo x={540} y={1100} s={1.45} dia={lin(f, [0, 24], [0, 28])} /></S>; }; // Cada mes,
const P9: F = () => { // tu útero suelta prostaglandinas:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 12, 70], [1.7, 1, 1.07])}><FondoTejido /><UteroReal x={540} y={1000} s={1.2} ojos="feliz" boca="grande" brilla={lin(f, [16, 30], [0, 0.8])} />{[0, 1, 2, 3].map((i) => { const p = ip(f, [16 + i * 7, 40 + i * 7], [0, 1]), g = [-1, 1, -0.42, 0.42][i]; return p > 0 ? <Prosta key={i} x={540 + g * 370 * p} y={1120 + p * 320 - Math.sin(p * Math.PI) * 90} s={0.3 + p * 0.52} ojos="feliz" boca="grande" seed={i * 2} /> : null; })}</Cam><Callout x={905} y={1395} tx={740} ty={1590} t="Prostaglandina" s={1.3} o={o(f, 46)} /></Stage>;
};
const P10: F = () => { // mensajeras que le ordenan apretar
  const f = useCurrentFrame(), a = lin(f, [14, 34], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 54], [1, 1.1])}><FondoTejido /><UteroReal x={540} y={1050} s={1.2} aprieta={a} brilla={a} ojos={a > 0.4 ? 'susto' : 'normal'} boca={a > 0.4 ? 'o' : 'plana'} /><Prosta x={160} y={1440} s={0.98} mega={1} /><Prosta x={920} y={1440} s={0.98} mega={-1} seed={2} /></Cam></Stage>;
};
const P11: F = () => { // para soltar su capa interna.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 58], [1.12, 1.36])}><FondoTejido /><UteroReal x={540} y={1050} s={1.25} aprieta={0.5} capa={1 - lin(f, [14, 54], [0, 0.8])} cae={lin(f, [10, 54], [0, 1])} ojos="enojo" boca="plana" /></Cam><Callout x={640} y={1030} tx={690} ty={1500} t="Endometrio" s={1.25} o={o(f, 10)} /></Stage>;
};
const P12: F = () => { // De ahí vienen los cólicos.
  const f = useCurrentFrame(), v = Math.sin(f * 1.1) * 4;
  return <S d={56} s0={1} s1={1.13}><Recamara hora={4} camaY={1500}><Persona r={SO} x={540 + v} y={1100} s={1.12} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.9], sudor: 1 }} {...PANZA} /><circle cx={540} cy={1430} r={120 + Math.sin(f / 2) * 14} fill="#ff2a2a" opacity={0.35} /><RayoDolor x={300} y={1330} s={1.4} r={-20} /><RayoDolor x={790} y={1330} s={1.4} r={16} /></Recamara></S>;
};
const P13: F = () => { // Pero esas mensajeras no respetan paredes.
  const f = useCurrentFrame(), k = ip(f, [30, 58], [0, 1]), x = f < 30 ? ip(f, [0, 30], [-160, 380], (t) => t * t) : 380 + ip(f, [30, 66], [0, 380]);
  return <S d={84} s0={1.02} s1={1.08} c={['#6a4ae0', '#1a0a4a']}><Rayos c="#d8c8ff" /><rect x={-300} y={1580} width={1700} height={900} fill="#3a2078" {...P} strokeWidth={15} /><MuroP x={560} rompe={k} /><Prosta x={x} y={1330} s={1.5} ojos="enojo" boca="grande" /><Prosta x={x - 270} y={1440} s={1.05} ojos="feliz" boca="grande" seed={2} /><Impacto x={600} y={1200} t={(f - 30) / 16} r={460} c="#fff27a" /></S>;
};
const P14: F = () => { // Justo detrás del útero vive el final del intestino,
  const f = useCurrentFrame(), k = f > 44;
  return <Stage bokeh={false} colores={['#2a9aa8', '#06303a']}><D /><Cam cx={ip(f, [38, 58], [540, 620])} cy={ip(f, [38, 58], [1050, 1090])} s={ip(f, [0, 14, 38, 58], [1.4, 1, 1.02, 1.08])}><PelvisLado resalta={k ? 'recto' : 'utero'} ojosR={k ? 'feliz' : 'normal'} ojosU="normal" /></Cam>{!k && <Callout x={480} y={1010} tx={350} ty={700} t="Útero" s={1.5} o={o(f, 10)} />}<Callout x={786} y={1100} tx={620} ty={1645} t="Final del intestino" s={1.25} o={o(f, 50)} /></Stage>;
};
const P15: F = () => { // y debajo, el suelo pélvico:
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#2a9aa8', '#06303a']}><D /><Cam cx={ip(f, [0, 24], [620, 545])} cy={ip(f, [0, 24], [1090, 1240])} s={ip(f, [0, 24, 66], [1.08, 1.24, 1.3])}><PelvisLado resalta="suelo" ojosS="feliz" bocaS="grande" /></Cam><Callout x={400} y={1235} tx={440} ty={1590} t="Suelo pélvico" s={1.5} o={o(f, 20)} /></Stage>;
};
const P16: F = () => <L tono="vino" d={84} s0={1.04} s1={1.12} cy={1130}><HamacaS floja={0.12 + 0.1 * Math.sin(useCurrentFrame() / 9)} ojos="feliz" boca="grande" /></L>; // una hamaca de músculos que lo sostiene todo.
const P17: F = () => { // Se cree que a ellos también les llega la orden:
  const f = useCurrentFrame(), z = f > 28;
  return <L tono="vino" d={70} s0={1.12} s1={1.02} cy={1110}><HamacaS floja={0.1} ojos={z ? 'susto' : 'normal'} boca={z ? 'o' : 'plana'} />{[0, 1, 2].map((i) => <Prosta key={i} x={250 + i * 290} y={ip(f, [i * 6, 24 + i * 6], [300, i === 1 ? 730 : 830])} s={0.85} ojos="enojo" boca="grande" mega={z ? (i === 2 ? -1 : 1) : 0} seed={i * 2} />)}</L>;
};
const P18: F = () => { // ¡aprieten!
  const f = useCurrentFrame(), a = ip(f, [0, 7], [0, 1]);
  return <Stage bokeh={false} colores={['#d82a3a', '#3a0410']}><D /><Cam cx={620} cy={1160} s={ip(f, [0, 8, 32], [1.05, 1.3, 1.34])}><PelvisLado aprieta={a} resalta="suelo" ojosR="susto" ojosU="susto" ojosS="enojo" bocaS="grande" /></Cam><Impacto x={540} y={1250} t={(f - 3) / 16} r={520} c="#fff27a" /></Stage>;
};
const P19: F = () => { // Y cuando un músculo se aprieta de golpe,
  const f = useCurrentFrame(), k = ip(f, [30, 42], [0, 1]);
  return <L tono="noche" d={66} s0={1.25} s1={1} fuera={<><Callout x={300} y={870} tx={330} ty={620} t="Actina" s={1.4} o={o(f, 8)} /><Callout x={600} y={1240} tx={640} ty={1600} t="Miosina" s={1.4} o={o(f, 14)} /></>}><SarcoP k={k} ojos={k > 0.5 ? 'susto' : 'normal'} /><Impacto x={540} y={1060} t={(f - 32) / 15} r={480} c="#fff27a" /></L>;
};
const P20: F = () => { // sientes un rayo que sube.
  const f = useCurrentFrame();
  return <S d={56} s0={1} s1={1.08} c={['#2a1a8a', '#06021e']}><SiluetaRayo t={ip(f, [16, 40], [0, 1], (t) => t)} /></S>;
};
const Chistera: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-86,0 L-96,-190 Q0,-216 96,-190 L86,0 Z" fill="#22223a" {...P} strokeWidth={13} /><path d="M-90,-50 L90,-50 L87,-8 L-87,-8 Z" fill="#e8203a" {...P} strokeWidth={9} /><ellipse rx={168} ry={30} fill="#22223a" {...P} strokeWidth={13} /></g>;
const Elegante: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x},${y}) scale(${s})`}><RayoG x={0} y={0} ojos="feliz" boca="sonrisa" /><Chistera x={110} y={-368} s={1.05} r={7} /><circle cx={66} cy={-110} r={56} fill="none" stroke={INK} strokeWidth={22} /><circle cx={66} cy={-110} r={56} fill="none" stroke="#ffd23f" strokeWidth={10} /><path d="M100,-66 Q150,40 110,130" stroke="#ffd23f" strokeWidth={8} fill="none" /><path d="M-4,40 L-90,-6 L-90,92 Z M-4,40 L82,-6 L82,92 Z" fill="#e8203a" {...P} strokeWidth={11} /><circle cx={-4} cy={42} r={22} fill="#e8203a" {...P} strokeWidth={9} /></g>;
const P21: F = () => { const f = useCurrentFrame(); return <S d={50} s0={1.12} s1={1}><Escenario piso={1560}><Elegante x={540} y={1190 + salto(f, 4, 110).dy} s={0.92} /></Escenario></S>; }; // Hasta tiene nombre elegante:
const P22: F = () => { // proctalgia fugaz.
  const f = useCurrentFrame(), k = pop(f, 2);
  return <S d={54} s0={1} s1={1.07} c={['#6a3ad0', '#14063a']}><Rayos c="#e0c8ff" /><Elegante x={540} y={1020} s={0.68} /><g transform={`translate(540,1490) scale(${k})`}><rect x={-440} y={-125} width={880} height={250} rx={40} fill="#ffd23f" {...P} strokeWidth={17} /><rect x={-412} y={-98} width={824} height={196} rx={26} fill="#fff6d8" {...P} strokeWidth={8} /><text y={-6} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={98} fill={INK}>Proctalgia</text><text y={80} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={84} fill="#c81e3a">fugaz</text></g></S>;
};
const P23: F = () => { // Fugaz, porque suele durar de segundos a minutos,
  const f = useCurrentFrame();
  return <S d={86} s0={1} s1={1.08} c={['#2ab0a0', '#06302e']}><Rayos c="#c8fff4" /><CronoL x={560} y={1150} s={1.3} t={f / 30} /><RayoG x={ip(f, [0, 88], [180, 900], (t) => t)} y={650 + Math.sin(f / 6) * 30} s={0.42} r={14} alas ojos="feliz" /></S>;
};
const P24: F = () => { // y se va como llegó.
  const f = useCurrentFrame(), p = ip(f, [8, 40], [0, 1], (t) => t * t);
  return <S d={42} s0={1} s1={1.05}><NocheNevada suelo={1520} muneco={false}><Pers r={SC} x={290} y={1120} s={0.95} pantalon="#3a3a6a" cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.9, -0.7] }} {...pose('saluda', f)} /><RayoG x={740 + p * 250} y={1080 - p * 520} s={0.66 - p * 0.3} r={16} alas ojos="feliz" boca="sonrisa" lentes /></NocheNevada></S>;
};
const P25: F = () => { // ¿Qué haces mientras?
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.08}><Consultorio piso={1580}><Pers r={R.doctora} x={770} y={1100} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.8, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [270, 60], m: [240, -170], mano: 'señala' }} /><Pers r={SC} x={280} y={1120} s={0.95} pantalon="#3a3a6a" cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.8, -0.2] }} {...pose('encoge', f)} /></Consultorio></S>;
};
const P26: F = () => { const f = useCurrentFrame(); return <S d={36} s0={1} s1={1.08} c={['#4ab8f0', '#08305a']}><Rayos c="#e0f8ff" /><g transform={`translate(540,1100) scale(${ip(f, [0, 28], [1.45, 1.92])})`}><Pulmones periodo={3} ojos="feliz" boca="grande" /></g></S>; }; // Respira hondo,
const P27: F = () => { // afloja las pompis,
  const f = useCurrentFrame(), k = ip(f, [6, 22], [0, 1]);
  return <S d={40} s0={1.02} s1={1.08}><Parque camino={1500}><g transform={`translate(540,1580) scale(${0.84 + k * 0.2 + Math.sin(f / 5) * 0.02 * k},${1.1 - k * 0.14}) translate(-540,-1580)`}><Durazno x={540} y={1230} s={1.3} ojos={k > 0.5 ? 'feliz' : 'enojo'} boca={k > 0.5 ? 'grande' : 'plana'} rojo={0.7 * (1 - k)} /></g></Parque></S>;
};
const P28: F = () => { const f = useCurrentFrame(); return <S d={36} s0={1} s1={1.1} c={['#ff9a3a', '#5a1206']}><Rayos c="#fff0a0" /><circle cx={540} cy={1100} r={420 + Math.sin(f / 4) * 24} fill="#ffe07a" opacity={0.35} /><Flama x={540} y={1360} s={3.7 + Math.sin(f / 3) * 0.2} /></S>; }; // y pon calor:
const P29: F = () => { // una bolsa tibia
  const f = useCurrentFrame();
  return <S d={30} s0={1.04} s1={1.12}><Sala piso={1580}><Sillon x={540} y={1180} w={900} c="#4a6ac0" /><Persona r={SO} x={540} y={1110} s={1.1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: true }} brazoI={{ e: [-260, 200], m: [-130, 300], mano: 'abierta' }} brazoD={{ e: [260, 200], m: [130, 300], mano: 'abierta' }} /><circle cx={540} cy={1430} r={200 + Math.sin(f / 4) * 12} fill="#ff8a3a" opacity={0.3} /><BolsaCaliente x={540} y={1420} s={1.6} /></Sala></S>;
};
const P30: F = () => { // o un baño calientito.
  return <S d={48} s0={1} s1={1.07}><Bano vapor={false} lavaboY={2500}><TinaB x={540} y={1300} s={0.96}><Persona r={{ ...R.pareja, ropa: 'playera', color: R.pareja.piel, colorS: R.pareja.pielS, manga: 'ninguna', extras: [] }} x={0} y={-60} s={1.02} cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: true }} brazoI={{ e: [-260, 40], m: [-380, -10], mano: 'abierta' }} brazoD={{ e: [260, 40], m: [380, -10], mano: 'abierta' }} /></TinaB></Bano></S>;
};
const P31: F = () => { // Pero ojo: si te pasa en cada regla,
  const f = useCurrentFrame();
  return <S d={78} s0={1} s1={1.05} c={['#ff6a4a', '#4a0a1a']}><Rayos c="#ffd0a0" />{[0, 1, 2, 3].map((i) => <HojaCal key={i} x={290 + (i % 2) * 500} y={800 + Math.floor(i / 2) * 520} s={1.55 * pop(f, 6 + i * 10, 14, 240)} r={i % 2 ? 4 : -4} c={['#e8453a', '#e85a9a', '#8a5ae0', '#3f7fe0'][i]}><g transform="translate(0,30) scale(0.24)"><RayoG x={0} y={0} /></g></HojaCal>)}</S>;
};
const P32: F = () => { // te duele al ir al baño,
  const f = useCurrentFrame(), v = Math.sin(f * 1.1) * 3;
  return <S d={44} s0={1} s1={1.09}><Bano vapor={false} lavaboY={2500}><SentadoTaza x={540} y={1330} s={0.98} pantalon="#3a3a6a" piel={SO.piel}><Persona r={SO} x={540 + v} y={1010} s={0.86} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.6], sudor: 1 }} {...PANZA} /></SentadoTaza><RayoDolor x={230} y={1180} s={1.4} r={-18} /><RayoDolor x={860} y={1180} s={1.4} r={18} /></Bano></S>;
};
const P33: F = () => { // sale sangre,
  const f = useCurrentFrame();
  return <S d={24} s0={1.02} s1={1.1} c={['#8ac0e0', '#1a3a6a']}><Rayos c="#fff" /><Rollo x={480} y={1080} s={1.8} ojos="susto" boca="triste" tira={0.9} />{[[826, 1230, 1.1], [798, 1325, 0.7], [856, 1350, 0.55]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={34 * s * pop(f, 2 + i * 3)} fill="#e8203a" stroke="#8a0a1a" strokeWidth={6} />)}</S>;
};
const P34: F = () => { // o no te deja hacer tu vida,
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.08}><Recamara hora={11} camaY={1180}><Persona r={SO} x={540} y={1130} s={1.02} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [-0.8, -0.5], ojeras: 1 }} {...PANZA} /><path d="M40,1400 Q300,1340 540,1390 Q800,1340 1040,1400 L1060,2300 L20,2300 Z" fill="#7a5ab0" {...P} strokeWidth={15} /><path d="M40,1400 Q300,1340 540,1390 Q800,1340 1040,1400 L1040,1480 Q800,1420 540,1470 Q300,1420 40,1480 Z" fill="#f4f0ff" {...P} strokeWidth={13} /><RayoG x={880} y={1190 + Math.sin(f / 5) * 10} s={0.5} r={10} /></Recamara></S>;
};
const P35: F = () => { // ve con tu ginecóloga.
  const f = useCurrentFrame();
  return <S d={42}><Consultorio piso={1580}><Pers r={R.doctora} x={770} y={1080} s={1} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Pers r={SO} x={280} y={1110} s={0.95} pantalon="#3a3a6a" cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} mov={rebote(f, 1, 0.5)} /></Consultorio></S>;
};
const P36: F = () => { // Podría ser endometriosis.
  const f = useCurrentFrame(), M: [number, number, number][] = [[250, 800, 1], [850, 850, 1.15], [310, 1330, 1.1], [790, 1330, 0.95]];
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 12, 58], [1.4, 1, 1.07])}><FondoTejido /><UteroReal x={540} y={1070} s={1.05} ojos="susto" boca="triste" />{M.map(([x, y, s], i) => { const k = pop(f, 10 + i * 6) * s; return <g key={i} transform={`translate(${x},${y}) scale(${Math.max(0.01, k)}) rotate(${i * 40})`}><circle r={94} fill="#ff2a3a" opacity={0.3 + 0.12 * Math.sin(f / 3 + i)} /><path d="M-54,-16 Q-50,-60 -6,-52 Q46,-66 56,-14 Q74,34 26,50 Q-14,72 -46,38 Q-76,20 -54,-16 Z" fill="#c81e3a" {...P} strokeWidth={11} /><circle cx={-16} cy={-12} r={12} fill="#ff8a9a" /><circle cx={18} cy={12} r={9} fill="#ff8a9a" /></g>; })}</Cam><Callout x={790} y={1370} tx={730} ty={1580} t="Tejido fuera de lugar" s={1.25} o={o(f, 30)} /></Stage>;
};
const Plaza: React.FC<{ children?: React.ReactNode }> = ({ children }) => <CalleNavidad suelo={1500}>{children}</CalleNavidad>;
const Est: React.FC<{ y?: number; ojosV?: boolean }> = ({ y = 0, ojosV = false }) => { const f = useCurrentFrame(); return <g transform={`translate(0,${y})`}><Pers r={GRIS} x={540} y={890} s={0.72} pantalon="#989caa" zapato="#7a7e8c" cabeza={{ boca: 'dientes', cejas: 'arriba', mira: ojosV ? [Math.sin(f / 5), 0] : [0, 0], parpadea: ojosV }} brazoI={{ e: [-250, 210], m: [-150, 330], mano: 'puño' }} brazoD={{ e: [290, 20], m: [300, -200], mano: 'abierta' }} respira={false} /><PedestalE x={540} y={1430} s={0.86} /></g>; };
const P37: F = () => { // Así que si te ven quieta como estatua a media calle,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [0, 50], [880, 1080])} s={ip(f, [0, 50, 88], [1.5, 1, 1.05])}><Plaza><Est ojosV /><PalomaE x={ip(f, [10, 36], [1250, 790])} y={ip(f, [10, 36], [520, 1300])} s={0.9} /></Plaza></Cam></Stage>;
};
const P38: F = () => { // no estás posando:
  const f = useCurrentFrame(), fl = f > 18 && f < 24;
  return <S d={40} s0={1} s1={1.05} cy={1040}><Plaza><Est y={50} ojosV />{[[180, R.beto], [900, R.ximena]].map(([x, r], i) => <g key={i}><Persona r={r as Rasgos} x={x as number} y={1450} s={0.82} cabeza={{ boca: 'grande', mira: [i ? -0.8 : 0.8, -0.8] }} brazoI={{ e: [-240, 120], m: [-80, -20], mano: 'puño' }} brazoD={{ e: [240, 120], m: [80, -20], mano: 'puño' }} /><rect x={(x as number) - 62} y={1370} width={124} height={86} rx={18} fill="#2a2a3a" {...P} strokeWidth={11} /><circle cx={x as number} cy={1413} r={26} fill="#6ec8ff" {...P} strokeWidth={8} /></g>)}</Plaza>{fl && <rect x={-400} y={-400} width={1900} height={2800} fill="#fff" opacity={0.35 * (1 - (f - 18) / 6)} />}</S>;
};
const P39: F = () => { // estás esperando... a que pase la tormenta.
  const f = useCurrentFrame(), fin = ip(f, [88, 112], [0, 1]), x = 540 + fin * 900;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 140], [1, 1.1])}><Parque camino={1540}><rect x={-400} y={-400} width={1900} height={2900} fill="#1a2458" opacity={0.42 * (1 - fin)} /><NubeL x={x} y={690} s={1.05} rayo={f > 10 && f < 86} /><Pers r={SC} x={540} y={1190} s={1} pantalon="#3a3a6a" cabeza={{ boca: fin > 0.6 ? 'grande' : 'plana', cejas: fin > 0.6 ? 'arriba' : 'cansado', mira: [0, fin > 0.6 ? 0 : -0.7] }} {...(fin > 0.6 ? pose('celebra', f) : pose('cruzados', f))} mov={fin > 0.6 ? salto(f, 108, 110) : undefined} /><PalomaE x={880} y={1530} s={0.85} ojos={fin > 0.6 ? 'feliz' : 'normal'} /></Parque></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [35, P2, 'barrido'], [69, P3, 'empuje'], [125, P4, 'destello'], [164, P5, 'iris'], [216, P6, 'barrido'], [257, P7, 'zoom'], [339, P8, 'iris'], [363, P9, 'zoom'], [431, P10, 'fundido'],
  [485, P11, 'zoom'], [545, P12, 'barrido'], [603, P13, 'empuje'], [687, P14, 'zoom'], [777, P15, 'fundido'], [843, P16, 'zoom'], [929, P17, 'fundido'], [1000, P18, 'destello'], [1030, P19, 'zoom'], [1097, P20, 'iris'],
  [1152, P21, 'barrido'], [1203, P22, 'destello'], [1258, P23, 'empuje'], [1348, P24, 'fundido'], [1392, P25, 'barrido'], [1433, P26, 'zoom'], [1468, P27, 'iris'], [1508, P28, 'destello'], [1543, P29, 'barrido'], [1570, P30, 'empuje'],
  [1617, P31, 'destello'], [1694, P32, 'barrido'], [1737, P33, 'zoom'], [1761, P34, 'fundido'], [1812, P35, 'empuje'], [1853, P36, 'zoom'], [1911, P37, 'iris'], [1997, P38, 'barrido'], [2036, P39, 'fundido'],
];
const CLAVES = ['regla', 'tranquila', 'zas', 'punzada', 'congelada', 'calambre', 'puerta', 'prostaglandinas', 'apretar', 'capa', 'cólicos', 'paredes', 'intestino', 'pélvico', 'hamaca', 'aprieten', 'golpe', 'rayo', 'elegante', 'proctalgia', 'segundos', 'llegó', 'respira', 'pompis', 'calor', 'bolsa', 'calientito', 'ojo', 'cada', 'duele', 'sangre', 'vida', 'ginecóloga', 'endometriosis', 'estatua', 'posando', 'tormenta'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
