/**
 * ¿Por qué a veces tu popó flota? (2026-12-23, segunda tanda, rutina lanzada a mano). Protagonista: el barbudo. Con la Dra. Lupe, el Dr. Ramiro y Doña Rosa.
 * Ciencia: gas atrapado, no grasa (Levitt y Duane, NEJM 1972: al comprimir el gas, todas se hundieron); gas = bacterias que fermentan fibra. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO, Realce, pose, rebote, susto } from '../../lib/Reparto';
import { Sala, Sillon, Consultorio, CalleNavidad } from '../../lib/Invierno';
import { Parque } from '../../lib/Escenas2';
import { Cocina, Laboratorio, Oficina } from '../../lib/Lugares';
import { Bacteria, Gas } from '../../lib/Utileria';
import { Hospital } from '../../lib/Mujeres';
import { Grasita } from '../../lib/Escenas2';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { ColonMarco, FondoTejido } from '../../lib/Vientre';
import { Gotita, Flechota, Pers } from '../../lib/Piezas';
import { DefsF, PopoP, BurbujaG, Azulejo, TazaFrente, TazaCorte, ColonTunel, Frijol, Coliflor, PanFibra, Patito, Prensa, Tanque, Diploma } from '../../lib/Flota';
import tiempos from './tiempos.json';

export const TOTAL = 1572;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const Nota: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#ffd23f' }) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-6,0 L-6,-96 L64,-112 L64,-20" fill="none" stroke={INK} strokeWidth={24} strokeLinejoin="round" /><path d="M-6,0 L-6,-96 L64,-112 L64,-20" fill="none" stroke={c} strokeWidth={12} strokeLinejoin="round" /><ellipse cx={-24} cy={2} rx={27} ry={20} fill={c} {...P} /><ellipse cx={46} cy={-18} rx={27} ry={20} fill={c} {...P} /></g>;
const FIESTA = ['#7ed957', '#ff8ac0', '#6ec8ff', '#ffd23f', '#b07aff', '#ff9a4a'];

const P1: React.FC = () => { // ¿Por qué a veces tu popó flota?
  const f = useCurrentFrame();
  if (f < 36) return (
    <Stage bokeh={false}><DefsF /><Cam {...camViaje(f, [[0, 540, 1010, 1.12], [18, 540, 1060, 1.2], [36, 540, 1390, 5.4]])}><Azulejo /><rect x={-400} y={1560} width={1880} height={900} fill="#c8d8e0" {...P} /><g transform="translate(130,1080)"><rect x={-60} y={-60} width={120} height={120} rx={20} fill="#c8ccd8" {...P} /><rect x={-50} y={-10} width={100} height={130} fill="#fff" {...P} /></g>
      <Barbudo x={540} y={1060} s={1} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.9], parpadea: false }} brazoI={{ e: [-300, 110], m: [-250, -60], mano: 'abierta' }} brazoD={{ e: [300, 110], m: [250, -60], mano: 'abierta' }} />
      <TazaFrente x={540} y={1380} s={1.1} tanque={false}><PopoP x={0} y={-20 + Math.sin(f / 4) * 5} s={0.3} ojos="feliz" /></TazaFrente></Cam><rect width={1080} height={1920} fill="#8fe0ff" opacity={lin(f, [29, 36], [0, 1])} /></Stage>
  );
  const g = f - 36;
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1080} s={ip(g, [0, 14], [1.8, 1.05])}><TazaCorte nivel={1140}><PopoP x={540} y={1060 + Math.sin(f / 5) * 14} s={1.75} r={Math.sin(f / 7) * 6} ojos="feliz" /></TazaCorte></Cam><Impacto x={540} y={1060} t={g / 14} r={470} /><rect width={1080} height={1920} fill="#8fe0ff" opacity={lin(g, [0, 6], [1, 0])} /></Stage>;
};
const P2: React.FC = () => { // Porque trae salvavidas…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1050} s={ip(f, [0, 50], [1.02, 1.16])}><TazaCorte nivel={1200}><PopoP x={540} y={ip(f, [0, 16], [700, 1080]) + Math.sin(f / 5) * 12} s={1.55} r={Math.sin(f / 6) * 7} anillo lentes={f > 24} boca="grande" /></TazaCorte></Cam></Stage>;
};
const P3: React.FC = () => { // de gas.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsF /><Cam cx={540} cy={1040} s={ip(f, [0, 14], [1.5, 1.02])}><PopoP x={540} y={1080} s={2.35} corte={lin(f, [4, 12], [0, 1])} /></Cam><Callout x={640} y={1130} tx={520} ty={1610} t="Gas atrapado" s={1.5} o={lin(f, [10, 16], [0, 1])} /></LaminaDoc>;
};
const P4: React.FC = () => { // En tu intestino
  const f = useCurrentFrame();
  if (f < 12) return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 1060, 1.05], [12, 540, 1290, 4.4]])}><Parque><Barbudo x={540} y={1000} s={1.05} cabeza={{ boca: 'sonrisa', mira: [0, 0.7] }} /></Parque></Cam><rect width={1080} height={1920} fill="#ed5446" opacity={lin(f, [6, 12], [0, 1])} /></Stage>;
  return <Stage bokeh={false}><FondoTejido /><Cam cx={540} cy={1080} s={ip(f, [12, 28], [1.35, 1])}><ColonMarco onda={((f * 1.2) % 60) / 60} ojos="feliz" /></Cam><Callout x={890} y={1000} tx={600} ty={1090} t="Colon" s={1.6} o={lin(f, [15, 20], [0, 1])} /></Stage>;
};
const P5: React.FC = () => { // viven millones y millones de bacterias.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1050} s={ip(f, [0, 86], [1.5, 0.98])}><ColonTunel>{Array.from({ length: 34 }).map((_, i) => { const r = Math.floor(i / 6), x = 60 + (i % 6) * 190 + (r % 2) * 90, y = 770 + r * 112; return <Bacteria key={i} x={x + Math.sin(f / 9 + i) * 14} y={y} s={(0.62 + rnd(i) * 0.36) * pop(f, Math.floor(rnd(i + 3) * 30))} c={FIESTA[i % 6]} seed={i} baila={0.5} boca={i % 3 ? 'sonrisa' : 'grande'} />; })}</ColonTunel></Cam><Callout x={250} y={1505} tx={320} ty={1600} t="Criptas de la mucosa" s={1.15} o={lin(f, [44, 54], [0, 1])} /></Stage>;
};
const Entrega: React.FC<{ f: number; children: React.ReactNode; c: string[] }> = ({ f, children, c }) => (
  <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1050} s={1 + f * 0.0014}><ColonTunel>{children}{[120, 330, 750, 960].map((x, i) => <Bacteria key={i} x={x} y={1410 - (i % 2) * 40} s={1.05} c={c[i % c.length]} seed={i} baila={1} ojos={f > 8 ? 'feliz' : 'susto'} />)}</ColonTunel></Cam></Stage>
);
const P6: React.FC = () => { // Cuando les llegan frijoles,
  const f = useCurrentFrame();
  return <Entrega f={f} c={['#7ed957', '#6ec8ff']}>{[[540, 960, 1.5, 0], [270, 850, 1.05, 14], [810, 850, 1.05, -14], [330, 1130, 0.95, -10], [770, 1130, 0.95, 12]].map(([x, y, s, r], i) => <Frijol key={i} x={x} y={ip(f, [2 + i * 3, 18 + i * 3], [300, y])} s={s} r={r + Math.sin(f / 5 + i) * 8} c={i % 2 ? '#3a2430' : '#a02a40'} />)}</Entrega>;
};
const P7: React.FC = () => { // coliflor
  const f = useCurrentFrame();
  return <Entrega f={f} c={['#ff8ac0', '#ffd23f']}><Coliflor x={540} y={ip(f, [0, 12], [300, 1040])} s={1.65} r={Math.sin(f / 4) * 7} /></Entrega>;
};
const P8: React.FC = () => { // o mucha fibra,
  const f = useCurrentFrame();
  return <Entrega f={f} c={['#b07aff', '#ff9a4a']}><PanFibra x={360} y={ip(f, [0, 12], [300, 990])} s={1.15} r={-10 + Math.sin(f / 4) * 5} /><PanFibra x={740} y={ip(f, [4, 16], [300, 1040])} s={1.15} r={12 - Math.sin(f / 4) * 5} /></Entrega>;
};
const P9: React.FC = () => { // arman una fiesta:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><ColonTunel>{[0, 1, 2, 3, 4].map((k) => <path key={k} d="M0,0 L-130,1100 L130,1100 Z" fill={FIESTA[k + 1]} opacity={0.34} transform={`translate(540,720) rotate(${(k - 2) * 26 + Math.sin(f / 6 + k) * 14})`} />)}
    <g transform="translate(540,760)"><path d="M0,-140 L0,-80" stroke={INK} strokeWidth={10} /><circle r={92} fill="#c8d4e8" {...P} strokeWidth={9} />{Array.from({ length: 24 }).map((_, i) => <rect key={i} x={-66 + (i % 6) * 23} y={-46 + Math.floor(i / 6) * 25} width={18} height={18} rx={3} fill={FIESTA[(i + Math.floor(f / 4)) % 6]} opacity={0.85} />)}</g>
    {[[180, 1120, 1.1], [420, 1060, 1.35], [690, 1090, 1.35], [920, 1130, 1.1], [300, 1360, 1.4], [560, 1370, 1.6], [820, 1360, 1.4]].map(([x, y, s], i) => <Bacteria key={i} x={x} y={y} s={s} c={FIESTA[i % 6]} gorro seed={i} baila={1.5} />)}</ColonTunel>
    {Array.from({ length: 34 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={440 + ((f * (6 + rnd(i) * 6) + rnd(i + 5) * 1200) % 1200)} width={20} height={12} rx={3} fill={FIESTA[i % 6]} stroke={INK} strokeWidth={3} transform={`rotate(${f * 6 + i * 40},${rnd(i) * 1080},900)`} opacity={0.95} />)}</Stage>;
};
const P10: React.FC = () => { // fermentan
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsF />{[0, 1, 2, 3].map((k) => { const x = ip(f, [0, 20], [-160, 80]) + k * 86; return k < 3 || f < 14 ? <g key={k}><path d={`M${x + 34},1060 l30,0`} stroke={INK} strokeWidth={14} /><path d="M-40,0 L-20,-36 L20,-36 L40,0 L20,36 L-20,36 Z" transform={`translate(${x},1060)`} fill="#ffcf5a" {...P} strokeWidth={7} /></g> : null; })}
    <Bacteria x={540} y={1060} s={2.6 * (1 + Math.sin(f / 2) * 0.03)} c="#7ed957" ojos="feliz" boca="o" />
    {[0, 1, 2].map((k) => <BurbujaG key={k} x={ip(f, [4 + k * 3, 18 + k * 3], [620, [850, 930, 820][k]])} y={ip(f, [4 + k * 3, 18 + k * 3], [1060, [800, 1060, 1310][k]])} s={pop(f, 4 + k * 3) * 1.15} seed={k} />)}<Callout x={150} y={1100} tx={170} ty={1480} t="Fibra" s={1.4} o={lin(f, [3, 8], [0, 1])} /><Callout x={820} y={1370} tx={560} ty={1610} t="Hidrógeno y metano" s={1.15} o={lin(f, [14, 19], [0, 1])} /></LaminaDoc>;
};
const P11: React.FC = () => { // y sueltan burbujas.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1050} s={1.04}><ColonTunel>{[180, 420, 660, 900].map((x, i) => <Bacteria key={i} x={x} y={1390} s={1.25} c={FIESTA[i]} seed={i} baila={0.8} boca="o" />)}{Array.from({ length: 18 }).map((_, i) => { const p = ((f * 1.5 + i * 11) % 66) / 66; return <BurbujaG key={i} x={150 + ((i * 197) % 800) + Math.sin(p * 9 + i) * 26} y={1330 - p * 640} s={(0.4 + rnd(i) * 0.8) * Math.min(1, p * 5)} cara={i % 2 === 0} seed={i} />; })}</ColonTunel></Cam></Stage>;
};
const P12: React.FC = () => { // Unas burbujas salen…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><ColonTunel aprieta={0.5}>{[0, 1, 2, 3].map((k) => <BurbujaG key={k} x={ip(f, [0, 34], [160 + k * 60, 760 + k * 170])} y={1050 + (k % 2 ? 130 : -130) + Math.sin(f / 3 + k) * 30} s={1.35} seed={k} />)}<g transform={`translate(${520 + (f % 16) * 5},1330)`}><Flechota x={0} y={0} s={1.2} r={-90} c="#7ed957" /></g></ColonTunel></Stage>;
};
const P13: React.FC = () => { // con música.
  const f = useCurrentFrame();
  const [dx] = shake(f, 5);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 30], [1.05, 1.16])}><Sala><Sillon x={540} y={1180} w={920} /><Barbudo x={400 + dx} y={1070} s={0.92} inclina={-6} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [-0.9, -0.3], rubor: 1 }} /><Persona r={REPARTO.abuela} x={820} y={1110} s={0.76} mov={susto(f, 5)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0], parpadea: false }} brazoI={{ e: [-170, 150], m: [-40, -60], mano: 'abierta' }} /><g transform="translate(540,1500)"><rect x={-430} y={-40} width={860} height={56} rx={22} fill="#a8683a" {...P} strokeWidth={9} /><rect x={-380} y={16} width={60} height={200} fill="#8a5028" {...P} /><rect x={320} y={16} width={60} height={200} fill="#8a5028" {...P} /><ellipse cx={80} cy={-46} rx={120} ry={22} fill="#fff" {...P} />{[-50, 0, 50].map((x) => <circle key={x} cx={80 + x} cy={-70} r={26} fill="#e8b878" {...P} />)}</g></Sala></Cam><Gas x={170} y={1400} s={1.15 * pop(f, 2)} />{[0, 1, 2, 3, 4].map((k) => { const p = ((f + k * 9) % 45) / 45; return <Nota key={k} x={150 + k * 60 + Math.sin(p * 6 + k) * 50} y={1400 - p * 700} s={0.8 + (k % 2) * 0.3} c={FIESTA[k]} />; })}</Stage>;
};
const P14: React.FC = () => { // Otras se quedan atrapadas adentro,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1060} s={ip(f, [0, 20, 60], [0.98, 1.02, 1.28])}><ColonTunel a={600} b={1520}><PopoP x={540} y={1100} s={2.1} corte={ip(f, [12, 26], [0, 1])} ojos="susto" boca="o" />{[0, 1, 2, 3].map((k) => { const p = ip(f, [k * 3, 16 + k * 3], [0, 1]); return p < 1 ? <BurbujaG key={k} x={[60, 1020, 180, 900][k] * (1 - p) + 540 * p} y={[800, 800, 1400, 1400][k] * (1 - p) + 1100 * p} s={1 - p * 0.4} ojos="susto" boca="o" /> : null; })}</ColonTunel></Cam></Stage>;
};
const P15: React.FC = () => { // y tu popó termina flotando
  const f = useCurrentFrame();
  const y = ip(f, [2, 24], [1470, 1010]) + Math.sin(f / 5) * 12;
  return <Stage bokeh={false}><DefsF /><TazaCorte nivel={1100}><PopoP x={540} y={y} s={1.4} r={Math.sin(f / 6) * 8} corte={0.45} ojos="feliz" /></TazaCorte>{[230, 850].map((x) => <g key={x} opacity={lin(f, [6, 14], [0, 1])}><Flechota x={x} y={1230 - (f % 16) * 5} s={1.1} r={180} c="#7ed957" /></g>)}</Stage>;
};
const P16: React.FC = () => { // como patito de hule.
  const f = useCurrentFrame();
  const o = (k: number) => Math.sin(f / 7 + k) * 16;
  return <Stage bokeh={false}><DefsF /><Azulejo c1="#e88ab0" c2="#f09cc0" /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1.02, 1.12])}><path d="M-60,1130 L1140,1130 Q1120,1700 900,1740 L180,1740 Q-40,1700 -60,1130 Z" fill="#fff" {...P} strokeWidth={12} /><Patito x={330} y={975 + o(0)} s={1.1} r={o(1) * 0.4} /><PopoP x={760} y={975 + o(2)} s={1.15} r={-o(3) * 0.5} mira={[-1, 0]} /><path d={`M-60,1090 Q200,${1060 + o(4)} 420,1095 T860,1090 T1160,1090 L1160,1240 L-60,1240 Z`} fill="url(#fl-ag)" opacity={0.85} stroke={INK} strokeWidth={8} />{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={-20 + i * 53} cy={1190 + (i % 3) * 22 + o(i) * 0.3} r={36 + rnd(i) * 28} fill="#fff" stroke="#b8d4ec" strokeWidth={5} />)}<rect x={-90} y={1230} width={1260} height={64} rx={30} fill="#fff" {...P} strokeWidth={11} /><path d="M20,1370 Q60,1600 200,1660" fill="none" stroke="#d0deee" strokeWidth={24} strokeLinecap="round" /></Cam></Stage>;
};
const P17: React.FC = () => { // Mucha gente cree que es grasa.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1, 1.08])}><CalleNavidad><Persona r={REPARTO.beto} x={190} y={1240} s={0.72} {...pose('piensa', f)} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0.6, -0.8] }} /><Persona r={REPARTO.chela} x={890} y={1240} s={0.72} {...pose('piensa', f + 9)} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [-0.6, -0.8] }} /><Persona r={REPARTO.kevin} x={540} y={1270} s={0.76} {...pose('encoge', f)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, -0.9] }} /><path d="M-300,1500 Q-60,1420 180,1470 T660,1460 T1300,1480 L1300,2300 L-300,2300 Z" fill="#f4f8ff" {...P} strokeWidth={9} />{[[120, 1560], [420, 1540], [820, 1550]].map(([x, y]) => <path key={x} d={`M${x},${y} q70,-26 150,0`} fill="none" stroke="#c0d4ee" strokeWidth={12} strokeLinecap="round" />)}<Grasita x={540} y={740} s={1.9 * pop(f, 4)} /></CalleNavidad></Cam><Tache x={680} y={840} s={2.4 * pop(f, 34)} /></Stage>;
};
const P18: React.FC = () => { // Pero unos científicos
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={1040} s={ip(f, [0, 32], [1.02, 1.14])}><Laboratorio><Persona r={REPARTO.ramiro} x={300} y={1130} s={0.88} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [0.8, 0.4] }} {...pose('señala', f)} /><Persona r={REPARTO.doctora} x={800} y={1150} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0.4] }} {...pose('jarras', f)} /></Laboratorio><PopoP x={545} y={1330} s={0.6} ojos="susto" boca="o" /></Cam></Stage>;
};
const P19: React.FC = () => { // aplastaron el gas de las popós flotantes,
  const f = useCurrentFrame();
  const a = ip(f, [8, 26], [0, 1]);
  const [dx, dy] = f > 14 && f < 34 ? shake(f, 9) : [0, 0];
  return <Stage colores={['#4a7a8a', '#0a1e2a']} bokeh={false}><DefsF /><Cam cx={540 + dx} cy={1015 + dy} s={ip(f, [0, 30, 74], [0.98, 1.01, 1.03])}><Prensa baja={ip(f, [0, 8, 26], [0, 210, 480])}><PopoP x={540} y={1240} s={1.72} corte={1} aplasta={a * 0.86} /></Prensa>{f > 12 && [0, 1, 2, 3, 4, 5].map((k) => { const p = lin(f, [12 + k * 2, 44 + k * 4], [0, 1]), g = k % 2 ? 1 : -1; return p < 1 ? <BurbujaG key={k} x={540 + g * (260 + p * 330)} y={1400 - p * 420 - k * 40} s={0.8 * (1 - p * 0.3)} ojos="susto" boca="o" /> : null; })}</Cam></Stage>;
};
const P20: React.FC = () => { // ¡y todas se hundieron!
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Laboratorio mesa={false} /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1, 1.06])}><Tanque y0={760}>{[[270, 0, 0.62], [540, 5, 0.78], [810, 2, 0.62]].map(([x, d, s], i) => { const y = ip(f, [4 + d, 30 + d], [730, 1440 - s * 75]); return <g key={i}><PopoP x={x} y={y} s={s} r={Math.sin(f / 4 + i) * 10 * (1 - lin(f, [20, 34], [0, 1]))} ojos="susto" boca="o" />{f > 10 && f < 40 && [0, 1, 2].map((k) => <circle key={k} cx={x + (k - 1) * 40} cy={y - 150 - k * 40} r={13} fill="#fff" opacity={0.7} />)}</g>; })}</Tanque></Cam></Stage>;
};
const P21: React.FC = () => { // Así que si flota de vez en cuando,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><TazaCorte nivel={1150}><PopoP x={ip(f, [0, 60], [400, 680])} y={1070 + Math.sin(f / 6) * 14} s={1.3} r={Math.sin(f / 7) * 9} lentes boca="sonrisa" /></TazaCorte></Stage>;
};
const P22: React.FC = () => { // tranquilo: es normal.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 40], [1050, 990])} s={ip(f, [0, 40], [1.05, 1.28])}><Parque><Barbudo x={540} y={1120} s={1.02} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={{ e: [-290, 170], m: [-178, 320], mano: 'puño' }} brazoD={{ e: [280, 130], m: [290, -60], mano: 'abierta' }} />{[-20, 160, 340, 520, 700, 880, 1080].map((x, i) => <circle key={x} cx={x} cy={1590} r={128} fill={i % 2 ? '#3f9a48' : '#4cae54'} {...P} strokeWidth={8} />)}<rect x={-400} y={1600} width={1880} height={700} fill="#3f9a48" />{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={20 + i * 70} cy={1530 + (i % 3) * 46} r={12} fill={i % 2 ? '#ff8ab0' : '#ffe45a'} stroke={INK} strokeWidth={4} />)}</Parque></Cam><Palomita x={850} y={1400} s={2.7 * pop(f, 24)} /></Stage>;
};
const P23: React.FC = () => { // Pero si dura más de dos semanas,
  const f = useCurrentFrame();
  const n = Math.floor(lin(f, [4, 44], [0, 15]));
  return <Stage colores={['#e8a03a', '#4a2008']} bokeh={false}><DefsF /><Cam cx={540} cy={1080} s={ip(f, [0, 56], [0.98, 1.08])}><rect x={90} y={620} width={900} height={940} rx={44} fill="#fff8ea" {...P} strokeWidth={12} /><path d="M90,770 L90,664 Q90,620 134,620 L946,620 Q990,620 990,664 L990,770 Z" fill="#e8453a" {...P} strokeWidth={12} />{[250, 830].map((x) => <rect key={x} x={x - 18} y={570} width={36} height={110} rx={18} fill="#c8ccd8" {...P} />)}
    {Array.from({ length: 21 }).map((_, i) => { const x = 160 + (i % 7) * 127, y = 870 + Math.floor(i / 7) * 230; return <g key={i}><rect x={x - 54} y={y - 70} width={108} height={180} rx={16} fill={i < n ? '#ffe0b0' : '#f0e4cc'} stroke={INK} strokeWidth={5} /><text x={x} y={y - 22} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={38} fill={INK}>{i + 1}</text>{i < n && <PopoP x={x} y={y + 44} s={0.24} ojos={i > 11 ? 'susto' : 'feliz'} boca={i > 11 ? 'o' : 'sonrisa'} />}</g>; })}</Cam></Stage>;
};
const P24: React.FC = () => { // sale grasosa
  const f = useCurrentFrame();
  return <Stage colores={['#ffd87a', '#8a5a10']} bokeh={false}><DefsF /><ellipse cx={540} cy={1480} rx={450} ry={90} fill="#ffe88a" {...P} strokeWidth={9} /><ellipse cx={420} cy={1460} rx={130} ry={20} fill="#fff" opacity={0.7} /><PopoP x={540} y={1180} s={1.9} grasa={1} ojos="normal" boca="plana" c="#c89a4a" /><Gotita x={ip(f, [0, 30], [230, 210])} y={ip(f, [0, 30], [1180, 1400])} s={1} c="#ffe04a" cara={false} /><Gotita x={860} y={ip(f, [4, 32], [1120, 1420])} s={1.1} c="#ffe04a" cara={false} /></Stage>;
};
const P25: React.FC = () => { // y muy apestosa,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsF /><Azulejo c1="#7aa84a" c2="#8ab85a" /><Cam cx={540} cy={1040} s={ip(f, [0, 38], [1.02, 1.12])}><Barbudo x={560} y={1060} s={0.98} cabeza={{ boca: 'ondulada', cejas: 'enojo', parpado: 0.4, sudor: 1 }} brazoD={{ e: [220, 170], m: [40, -70], mano: 'puño' }} brazoI={{ e: [-280, 90], m: [-300, -140 + Math.sin(f / 2) * 40], mano: 'abierta' }} /><TazaFrente x={540} y={1440} s={0.92} tanque={false}><PopoP x={0} y={-20} s={0.34} grasa={1} /></TazaFrente><Gas x={260} y={1230} s={1.05} c="#a8c83a" /><Gas x={830} y={1240} s={1.2} c="#a8c83a" /></Cam></Stage>;
};
const P26: React.FC = () => { // o bajas de peso sin querer,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1.1, 1])}><Consultorio piso={1560}><Persona r={{ ...REPARTO.oficinista, complexion: 'flaco' }} x={540} y={960} s={0.84} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0.9] }} brazoI={{ e: [-250, 200], m: [-190, 330], mano: 'puño' }} brazoD={{ e: [250, 200], m: [190, 330], mano: 'puño' }} /><path d="M330,1210 Q540,1290 750,1210 L720,1470 L570,1470 L540,1360 L510,1470 L360,1470 Z" fill="#3a4a7a" {...P} strokeWidth={9} /><ellipse cx={540} cy={1216} rx={210} ry={36} fill="#1e2a4a" {...P} strokeWidth={8} /><rect x={250} y={1470} width={580} height={90} rx={24} fill="#f4f6f8" {...P} strokeWidth={10} /><rect x={420} y={1486} width={240} height={56} rx={12} fill="#1a2a3a" /><text x={540} y={1530} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill="#7ed957">{Math.round(lin(f, [4, 40], [72, 61]))} kg</text></Consultorio></Cam><g transform="translate(900,1330)"><Flechota x={0} y={(f % 16) * 4} s={1.3} r={0} c="#ff5a4a" /></g></Stage>;
};
const P27: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 32], [1.05, 1.18])}><Consultorio><Persona r={REPARTO.doctora} x={540} y={1110} s={1.02} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('saluda', f)} /><rect x={-300} y={1440} width={1700} height={50} fill="#c8a070" {...P} strokeWidth={9} /><rect x={-300} y={1490} width={1700} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /><g transform="translate(780,1430)"><rect x={-110} y={-60} width={220} height={64} rx={8} fill="#fff" {...P} /><path d="M-84,-38 L60,-38 M-84,-16 L20,-16" stroke="#8a9ab0" strokeWidth={8} strokeLinecap="round" /></g><g transform="translate(250,1440)"><path d="M-44,-100 L44,-100 L36,0 L-36,0 Z" fill="#6ec8ff" {...P} /><path d="M-16,-100 L-24,-170 M14,-100 L26,-180" stroke={INK} strokeWidth={14} strokeLinecap="round" /></g></Consultorio></Cam></Stage>;
};
const P28: React.FC = () => { // Y si hay sangre, no esperes.
  const f = useCurrentFrame();
  const v = f > 28;
  return <Stage colores={['#c8303a', '#2a0408']} bokeh={false}><DefsF />{!v ? <g><Gotita x={540} y={1070} s={4.4 * pop(f, 0)} c="#e8202e" ojos="susto" boca="o" /><Impacto x={540} y={1070} t={f / 16} r={420} /></g> : <Cam cx={540} cy={1070} s={ip(f, [28, 66], [1.02, 1.1])}><rect x={-300} y={1500} width={1700} height={900} fill="#4a4a5a" {...P} /><Hospital x={760} y={1500} s={1.02} />
      <g transform={`translate(${ip(f, [28, 56], [-420, 350])},${1510 + Math.sin(f * 1.4) * 4})`}><rect x={-270} y={-270} width={420} height={230} rx={24} fill="#fff" {...P} strokeWidth={10} /><path d="M150,-210 L240,-210 L300,-120 L300,-40 L150,-40 Z" fill="#fff" {...P} strokeWidth={10} /><path d="M170,-190 L230,-190 L270,-120 L170,-120 Z" fill="#9adcff" {...P} /><rect x={-270} y={-110} width={570} height={26} fill="#e8303a" /><path d="M-100,-240 l0,100 M-150,-190 l100,0" stroke="#e8303a" strokeWidth={32} /><rect x={0} y={-310} width={90} height={42} rx={12} fill={f % 8 < 4 ? '#ff3a3a' : '#3a7aff'} {...P} />{[-160, 190].map((x) => <g key={x}><circle cx={x} cy={-30} r={50} fill="#2a2a36" {...P} strokeWidth={8} /><circle cx={x} cy={-30} r={20} fill="#c8ccd8" /></g>)}</g></Cam>}<rect width={1080} height={1920} fill="#ff2a2a" opacity={v ? 0.08 + 0.08 * Math.sin(f / 2.2) : 0} /></Stage>;
};
const P29: React.FC = () => { // Ahora piensa en esto:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 40], [1030, 950])} s={ip(f, [0, 40], [1.1, 1.42])}><Cocina><Barbudo x={540} y={1120} s={1.02} inclina={5} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.5, -0.7] }} brazoI={{ e: [-150, 250], m: [70, 250], mano: 'puño' }} brazoD={{ e: [210, 230], m: [90, 10], mano: 'puño', rot: -20 }} /></Cocina></Cam></Stage>;
};
const P30: React.FC = () => { // alguien estudió años
  const f = useCurrentFrame();
  return <Stage colores={['#3a5a8a', '#0a1428']}><DefsF /><Cam cx={540} cy={1040} s={ip(f, [0, 46], [1, 1.1])}>{[[200, 640, -6], [880, 640, 6], [190, 930, 4], [890, 930, -4]].map(([x, y, r], i) => <Diploma key={i} x={x} y={y} r={r} s={pop(f, 3 + i * 5)}><PopoP x={0} y={0} s={0.7} /></Diploma>)}<Persona r={REPARTO.ramiro} x={540} y={1180} s={1} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('jarras', f)} /><rect x={210} y={1500} width={660} height={800} rx={20} fill="#a8683a" {...P} strokeWidth={10} /><rect x={170} y={1470} width={740} height={70} rx={18} fill="#c88a50" {...P} strokeWidth={10} /><g transform="translate(540,776)"><path d="M-130,20 L-120,-40 L120,-40 L130,20 Q0,60 -130,20 Z" fill="#1a1a2a" {...P} strokeWidth={8} /><path d="M-230,-50 L0,-130 L230,-50 L0,26 Z" fill="#2a2a3e" {...P} strokeWidth={9} /><path d={`M0,-52 L190,-30 L${190 + Math.sin(f / 4) * 14},80`} fill="none" stroke="#ffd23f" strokeWidth={11} strokeLinecap="round" /><circle cx={190 + Math.sin(f / 4) * 14} cy={90} r={20} fill="#ffd23f" {...P} /></g></Cam></Stage>;
};
const P31: React.FC = () => { // para aplastar popós.
  const f = useCurrentFrame();
  const g = f % 20, y = g < 8 ? 0 : g < 12 ? (g - 8) * 58 : 232 - (g - 12) * 29;
  const a = g > 10 ? 0.75 : 0;
  return <Stage bokeh={false}><DefsF /><Laboratorio mesa={false} /><Cam cx={540} cy={1060} s={1.03}><rect x={60} y={1480} width={960} height={90} rx={18} fill="#c8ccd8" {...P} strokeWidth={10} />{[230, 850].map((x) => <PopoP key={x} x={x} y={1390} s={0.6} ojos="susto" boca="o" mira={[x < 540 ? 1 : -1, 0]} />)}<PopoP x={540} y={1310} s={1.08} aplasta={a} ojos="cerrados" boca="plana" /><g transform={`translate(540,${810 + y + 60})`}><rect x={-34} y={-420} width={68} height={420} fill="#a8683a" {...P} strokeWidth={9} /><rect x={-190} y={-70} width={380} height={190} rx={26} fill="url(#fl-ac)" {...P} strokeWidth={11} /></g>{g > 10 && <Impacto x={540} y={1330} t={(g - 10) / 10} r={420} />}</Cam></Stage>;
};
const P32: React.FC = () => { // Y tú te quejas de tu trabajo.
  const f = useCurrentFrame();
  const k = f > 60;
  return <Stage bokeh={false}><DefsF /><Cam cx={540} cy={ip(f, [0, 54, 66, 109], [1060, 1040, 960, 950])} s={ip(f, [0, 54, 66, 109], [1.02, 1.08, 1.45, 1.5])}><Oficina><Barbudo x={510} y={1140} s={0.98} cabeza={{ boca: k ? 'culpable' : 'triste', cejas: k ? 'arriba' : 'cansado', parpado: k ? 0 : 0.45, mira: k ? [0, 0] : [0.6, 0.4], sudor: k ? 1 : 0 }} brazoI={{ e: [-250, 190], m: [-130, 60], mano: 'puño' }} brazoD={{ e: [250, 210], m: [190, 300], mano: 'abierta' }} /></Oficina></Cam>{k && <PopoP x={870} y={1390 + ip(f, [60, 72], [600, 0])} s={0.95} lentes boca="grande" r={Math.sin(f / 5) * 6} />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [63, P2, 'fundido'], [113, P3, 'zoom'], [147, P4, 'barrido'], [174, P5, 'zoom'], [260, P6, 'empuje'], [303, P7, 'barrido'], [327, P8, 'barrido'], [358, P9, 'destello'], [405, P10, 'zoom'],
  [432, P11, 'fundido'], [476, P12, 'barrido'], [518, P13, 'destello'], [552, P14, 'zoom'], [618, P15, 'empuje'], [666, P16, 'iris'], [719, P17, 'barrido'], [773, P18, 'fundido'], [804, P19, 'zoom'], [877, P20, 'empuje'],
  [930, P21, 'iris'], [988, P22, 'barrido'], [1042, P23, 'destello'], [1103, P24, 'barrido'], [1134, P25, 'zoom'], [1174, P26, 'barrido'], [1227, P27, 'fundido'], [1262, P28, 'destello'], [1330, P29, 'iris'], [1373, P30, 'barrido'],
  [1426, P31, 'zoom'], [1463, P32, 'fundido'],
];
const CLAVES = ['flota?', 'salvavidas…', 'gas.', 'intestino', 'bacterias.', 'frijoles,', 'coliflor', 'fibra,', 'fiesta:', 'burbujas.', 'música.', 'atrapadas', 'flotando', 'hule.', 'grasa.', 'aplastaron', 'hundieron!', 'normal.', 'semanas,', 'grasosa', 'apestosa,', 'peso', 'médico.', 'sangre,', 'piensa', 'años', 'popós.', 'trabajo.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
