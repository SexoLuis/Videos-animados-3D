/**
 * ¿Cómo le cambian a alguien casi toda la panza en una sola cirugía? Trasplante multivisceral (2026-12-29, pedido del usuario). Paciente: Memo. Con la Dra. Lupe y el Dr. Ramiro de cirujanos, los cuatro órganos, la hielera, la camarita y el corazón del donante.
 * Ciencia y URLs en fuentes.md. Sin sangre ni imágenes gráficas.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, rebote, salto } from '../../lib/Reparto';
import { Barbudo } from '../../lib/Barbudo';
import { Estomago } from '../../lib/Cuerpo';
import { Consultorio, CalleNavidad } from '../../lib/Invierno';
import { Parque, Bacilo } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, HojaCal, Flechota } from '../../lib/Piezas';
import { Corazones } from '../../lib/Utileria';
import { DefsPg, HigadoReal } from '../../lib/Pigmento';
import { Rinon } from '../../lib/Mujeres';
import { DefsR, Ambulancia } from '../../lib/Reflujo';
import { DefsLb, CronoL } from '../../lib/Labio';
import { DefsVi, ManzanaP, PapayaP } from '../../lib/Viaje';
import { DefsFo, Leuco } from '../../lib/Folicu';
import { DefsT, PuertaB, Manometro } from '../../lib/Trono';
import { TeleA } from '../../lib/Lagrima';
import { Pastilla, CamaFrente } from '../../lib/Calambre';
import { DefsTr, Quirofano, Cirujano, RacimoO, VientreT, PancreasP, IntDelg, HieleraT, SueroN, VenaT, BultoT, Costura, TunelInt, CamaritaP, Uvas, CorazonD } from '../../lib/Trasplante';
import tiempos from './tiempos.json';

export const TOTAL = 2306;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const PAC: Rasgos = { ...R.memo, lentes: false, ropa: 'playera', color: '#a8d8f0', colorS: '#7ab4d4', extras: [] };
const D: React.FC = () => <><DefsTr /><DefsPg /><DefsR /><DefsLb /><DefsVi /><DefsFo /><DefsT /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.05, d = 50, cy = 1080, children }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></LaminaDoc>; };
const Rayos: React.FC<{ c?: string; cy?: number }> = ({ c = '#fff', cy = 1080 }) => { const f = useCurrentFrame(); return <g opacity={0.24} transform={`rotate(${f * 0.8},540,${cy})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M540,${cy} L460,-800 L620,-800 Z`} fill={c} transform={`rotate(${i * 30},540,${cy})`} />)}</g>; };
const Txt: React.FC<{ x: number; y: number; t: string; s?: number; c?: string }> = ({ x, y, t, s = 130, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
/** Número de paso en la esquina */
const Paso: React.FC<{ n: number }> = ({ n }) => { const f = useCurrentFrame(); return <g transform={`translate(150,640) scale(${0.92 * pop(f, 1)})`}><circle r={104} fill="#ffd23f" {...P} strokeWidth={15} /><text y={52} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={150} fill={INK}>{n}</text></g>; };
const Nombre: React.FC<{ t: string }> = ({ t }) => { const f = useCurrentFrame(); return <g transform={`translate(540,1570) scale(${pop(f, 3)})`}><Txt x={0} y={0} t={t} s={t.length > 10 ? 84 : 104} c="#ffd23f" /></g>; };
const bL = R.doctora, bR = R.ramiro;

const P1: F = () => { // ¿Cómo le cambian a alguien casi toda la panza en una sola cirugía?
  const f = useCurrentFrame();
  if (f < 62) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [30, 62], [1070, 1310])} s={ip(f, [0, 30, 62], [1, 1.07, 3.4])}><Quirofano piso={1600}><Pers r={PAC} x={540} y={1080} s={1.1} pantalon="#a8d8f0" cabeza={{ boca: f > 14 ? 'o' : 'plana', cejas: 'arriba', mira: [0, f > 10 ? 1 : 0] }} brazoI={{ e: [-270, 180], m: [-150, 310], mano: 'abierta' }} brazoD={{ e: [270, 180], m: [150, 310], mano: 'abierta' }} /></Quirofano></Cam></Stage>;
  const [dx, dy] = shake(f, f < 74 ? 10 : 0);
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [62, 76, 128], [1.5, 1, 1.06])}><VientreT viejos={f < 100 ? 1 : 0.9999 - ip(f, [100, 130], [0, 0.35])} /><Impacto x={540} y={1080} t={(f - 62) / 16} r={620} c="#fff27a" /></Cam></LaminaDoc>;
};
const P2: F = () => { // Se llama trasplante multivisceral:
  const f = useCurrentFrame();
  return <S d={84} s0={1} s1={1.12}><Quirofano piso={1560}><Cirujano r={bL} x={300} y={1080} s={1.02} cabeza={{ cejas: 'arriba', mira: [0.3, 0] }} {...pose('cruzados', f)} /><Cirujano r={bR} x={790} y={1070} s={1.02} c="#4a8ae0" cabeza={{ cejas: 'normal', mira: [-0.3, 0] }} {...pose('cruzados', f)} /><rect x={-300} y={1500} width={1700} height={1000} fill="#8ae0d0" {...P} strokeWidth={15} /></Quirofano></S>;
};
const P3: F = () => <L tono="petroleo" d={44} s0={1.04} s1={1.1}><VientreT nuevos={1} /></L>; // varios órganos del abdomen,
const P4: F = () => { // de un mismo donante,
  const f = useCurrentFrame();
  return <S d={40} s0={1.02} s1={1.1} c={['#ffb84a', '#6a2a0a']}><Rayos c="#fff6c0" cy={900} /><Pers r={{ ...R.mariana, ropa: 'sueter', color: '#fff4e0', colorS: '#e0ccaa' }} x={540} y={1060} s={1.08} pantalon="#8a6a4a" cabeza={{ boca: 'sonrisa', dormido: false, mira: [0, 0.3] }} brazoI={{ e: [-240, 200], m: [-90, 250], mano: 'abierta' }} brazoD={{ e: [240, 200], m: [90, 250], mano: 'abierta' }} /><CorazonD x={540} y={1270 + Math.sin(f / 7) * 8} s={0.62} /></S>;
};
const P5: F = () => { // y todos en bloque.
  const f = useCurrentFrame(), k = ip(f, [2, 20], [1, 0]);
  return <S d={56} s0={1} s1={1.1} c={['#3a8ae0', '#081c48']}><Rayos c="#c8e8ff" /><g transform={`translate(0,${salto(f, 22, 70).dy})`}>{k > 0.02 ? <><HigadoReal x={400 - k * 400} y={860 - k * 200} s={0.68} /><g transform={`translate(${720 + k * 400},${880 - k * 200}) scale(1.1)`}><Estomago /></g><PancreasP x={590} y={1060 + k * 700} s={0.88} /><IntDelg x={540} y={1330 + k * 700} s={1.06} /></> : <RacimoO x={540} y={1110} s={1.08} boca="grande" brilla={1} />}</g><Impacto x={540} y={1110} t={(f - 19) / 16} r={600} c="#fff27a" /></S>;
};
const P6: F = () => { // Normalmente son cuatro:
  const f = useCurrentFrame();
  return <S d={46} s0={1} s1={1.1}><Quirofano piso={1600}><Cirujano r={bL} x={420} y={1120} s={1.18} tapa={false} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('jarras', f)} /><g transform={`translate(850,${1080}) scale(${pop(f, 12)})`}><Txt x={0} y={130} t="4" s={440} c="#ffd23f" /></g></Quirofano></S>;
};
const P7: F = () => <S d={26} c={['#ffb03a', '#6a2406']}><Rayos c="#fff0b0" /><g transform="translate(540,1060) scale(2.1)"><Estomago boca="grande" amasa={0.8} /></g><Nombre t="Estómago" /></S>;
const P8: F = () => <S d={26} c={['#2ab88a', '#06302a']}><Rayos c="#b8ffe0" /><PancreasP x={530} y={1070} s={1.62} boca="grande" /><Nombre t="Páncreas" /></S>;
const P9: F = () => <S d={34} c={['#7a5ae0', '#180c3a']}><Rayos c="#d0c0ff" /><IntDelg x={540} y={1050} s={1.42} boca="grande" /><Nombre t="Intestino delgado" /></S>;
const P10: F = () => <S d={30} c={['#3a9ae0', '#062048']}><Rayos c="#c0e8ff" /><HigadoReal x={540} y={1070} s={1.12} boca="grande" /><Nombre t="Hígado" /></S>;
const P11: F = () => { // Si tu hígado funciona, te lo dejan.
  const f = useCurrentFrame(), n = ip(f, [20, 40], [0, 1]);
  return <L tono="petroleo" d={64} s0={1} s1={1.07}><VientreT propio nuevos={n > 0.01 ? n : 0} boca="grande" /><Callout x={260} y={860} tx={300} ty={640} t="El tuyo se queda" s={1.6} o={lin(f, [26, 32], [0, 1])} /></L>;
};
const P12: F = () => { // Y a veces se suma un riñón.
  const f = useCurrentFrame(), k = ip(f, [10, 28], [0, 1]);
  return <S d={58} s0={1} s1={1.07} c={['#ff7a9a', '#4a0a2a']}><Rayos c="#ffd0dc" /><RacimoO x={400} y={1120} s={0.94} ojos={k > 0.9 ? 'feliz' : 'normal'} /><Rinon x={1250 - k * 390} y={1180 - Math.sin(k * 3.14) * 260 + (k >= 1 ? salto(f, 34, 50).dy : 0)} s={1.7} ojos="feliz" boca="grande" /></S>;
};
const P13: F = () => { // ¿Para quién es?
  const f = useCurrentFrame();
  return <S d={36} s0={1.02} s1={1.12}><Consultorio piso={1580}><Pers r={PAC} x={320} y={1090} s={0.98} pantalon="#7ab4d4" cabeza={{ boca: 'triste', cejas: 'preocupado', ojeras: 1, mira: [0.8, 0] }} /><Pers r={bL} x={780} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('piensa', f)} /></Consultorio></S>;
};
const P14: F = () => { // Para quien tiene un intestino que ya no lo alimenta,
  const f = useCurrentFrame();
  return <L tono="vino" d={82} s0={1} s1={1.08}><IntDelg x={540} y={1130} s={1.42} ojos="sueño" boca="triste" mueve={0.15} c="#b8a8b4" />{[0, 1, 2].map((i) => { const p = ((f + i * 27) % 81) / 81, X = 160 + i * 380; return <g key={i} opacity={p > 0.9 ? (1 - p) * 10 : 1}>{i === 1 ? <PapayaP x={X} y={560 + Math.abs(Math.sin(p * 9)) * -110 * (1 - p) + Math.min(1, p * 4) * 90} s={0.5} r={f * 3} /> : <ManzanaP x={X} y={560 + Math.abs(Math.sin(p * 9)) * -110 * (1 - p) + Math.min(1, p * 4) * 90} s={0.55} r={f * 3} />}</g>; })}</L>;
};
const P15: F = () => { // recibe su comida por la vena,
  const f = useCurrentFrame();
  return <S d={50} s0={1.02} s1={1.1}><Quirofano piso={1500} luz={0}><Persona r={PAC} x={400} y={1170} s={1.05} cabeza={{ boca: 'plana', cejas: 'cansado', ojeras: 1, parpado: 0.3, mira: [0.8, -0.7] }} brazoD={{ e: [230, 180], m: [330, 330], mano: 'abierta' }} /><CamaFrente y={1520} c="#5ab0c8" /><SueroN x={850} y={840} s={0.92} hasta={[690, 1440]} /></Quirofano></S>;
};
const P16: F = () => { // y eso ya le causa problemas.
  const f = useCurrentFrame();
  return <S d={62} s0={1} s1={1.08}><VenaT>{[0, 1, 2, 3].map((i) => <Bacilo key={i} x={ip(f, [i * 4, 26 + i * 4], [-250, 230 + i * 215])} y={930 + (i % 2) * 300 + Math.sin(f / 5 + i) * 20} s={1.7} c={i % 2 ? '#8ae04a' : '#c8e04a'} ojos="enojo" boca="grande" rot={i * 14 - 20} seed={i} />)}<rect x={-500} y={-400} width={2100} height={2900} fill="#ff2a2a" opacity={0.12 + 0.12 * Math.sin(f / 3)} /></VenaT></S>;
};
const P17: F = () => <S d={48} s0={1} s1={1.12} c={['#b03a6a', '#2a0418']}><Rayos c="#ffb0d0" /><BultoT x={540} y={1110} s={1.16} /></S>; // También por ciertos tumores,
const P18: F = () => { // o coágulos en las venas del abdomen.
  const f = useCurrentFrame();
  return <S d={70} s0={1} s1={1.07}><VenaT coagulo={Math.min(1.1, pop(f, 4))} /></S>;
};
const P19: F = () => { // ¿Y cómo se hace?
  const f = useCurrentFrame();
  return <S d={46} s0={1.02} s1={1.16}><Quirofano piso={1600}><Cirujano r={bL} x={540} y={1130} s={1.22} cabeza={{ cejas: 'picaro' }} brazoI={{ e: [-280, 160], m: [-220, -40], mano: 'abierta' }} brazoD={{ e: [280, 160], m: [220, -40], mano: 'abierta' }} mov={salto(f, 14, 50)} /></Quirofano></S>;
};
const P20: F = () => { // Uno: llegan los órganos,
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.06}><CalleNavidad suelo={1440}><Ambulancia x={ip(f, [0, 30], [-460, 560])} y={1390} s={1.06} /></CalleNavidad><Paso n={1} /></S>;
};
const P21: F = () => { // y el reloj corre.
  const f = useCurrentFrame();
  return <S d={50} s0={1} s1={1.08} c={['#e8404a', '#3a0610']}><Rayos c="#ffb8a8" /><CronoL x={540} y={860} s={0.98} t={f / 30 * 1.7} /><HieleraT x={540 + Math.sin(f / 6) * 60} y={1420} s={0.8} corre ojos="susto" boca="o" r={Math.sin(f / 3) * 3} /></S>;
};
const P22: F = () => { // Dos: retiran los dañados.
  const f = useCurrentFrame();
  return <L tono="vino" d={64} s0={1.06} s1={1}><VientreT viejos={ip(f, [16, 54], [1, 0.001])} />{f > 18 && f < 54 && <Flechota x={910} y={820} s={1.2} r={180} />}<Paso n={2} /></L>;
};
const P23: F = () => { // Tres: colocan los nuevos juntos,
  const f = useCurrentFrame(), [dx, dy] = shake(f, f > 34 && f < 46 ? 8 : 0);
  return <L tono="petroleo" d={64} s0={1} s1={1.08}><g transform={`translate(${dx},${dy})`}><VientreT nuevos={ip(f, [12, 36], [0.001, 1])} boca="grande" /></g><Impacto x={540} y={1100} t={(f - 35) / 16} r={560} c="#8affee" /><Paso n={3} /></L>;
};
const P24: F = () => { // como un racimo de uvas.
  const f = useCurrentFrame();
  return <S d={50} s0={1} s1={1.08} c={['#8ac84a', '#1c3a0a']}><Rayos c="#e8ffb8" /><Uvas x={275} y={1130} s={0.8 * pop(f, 0)} r={Math.sin(f / 9) * 4} /><g transform={`translate(795,1130) scale(${pop(f, 10)}) rotate(${-Math.sin(f / 9) * 4})`}><RacimoO x={0} y={0} s={0.6} boca="grande" /></g></S>;
};
const P25: F = () => { // Cuatro: conectan arterias, venas y tubo digestivo.
  const f = useCurrentFrame(), k = (a: number) => ip(f, [a, a + 14], [0, 1]) >= 0.999 ? 1 : ip(f, [a, a + 14], [0, 1]);
  const A = (x: number, y: number, t: string, a: number) => <g opacity={lin(f, [a, a + 5], [0, 1])}><Txt x={x} y={y} t={t} s={68} c="#fff" /></g>;
  return <L tono="noche" d={112} s0={1} s1={1.05}><Costura k={[k(32), k(58), k(80)]} />{A(540, 860, 'Arterias', 32)}{A(540, 1212, 'Venas', 58)}{A(540, 1618, 'Tubo digestivo', 72)}{[[700, 45], [1040, 71], [1410, 93]].map(([y, a]) => <Impacto key={y} x={540} y={y} t={(f - a) / 14} r={260} c="#fff27a" />)}<g transform="translate(6,10) scale(0.85)"><Paso n={4} /></g></L>;
};
const P26: F = () => { // Puede durar doce horas o más.
  const f = useCurrentFrame();
  return <S d={72} s0={1} s1={1.08}><Quirofano piso={1560} noche={lin(f, [6, 56], [0, 1])}><Cirujano r={bL} x={290} y={1130} s={0.95} cabeza={{ cejas: f > 36 ? 'cansado' : 'normal', parpado: lin(f, [30, 50], [0, 0.35]), sudor: f > 36 ? 1 : 0, mira: [0.2, 0.9] }} /><Cirujano r={bR} x={800} y={1130} s={0.95} c="#4a8ae0" cabeza={{ cejas: f > 36 ? 'cansado' : 'normal', parpado: lin(f, [30, 50], [0, 0.35]), sudor: f > 36 ? 1 : 0, mira: [-0.2, 0.9] }} /><rect x={-300} y={1420} width={1700} height={1000} fill="#8ae0d0" {...P} strokeWidth={15} /><Txt x={540} y={1610} t={`${Math.min(12, Math.floor(lin(f, [2, 34], [0, 12.4])))} h${f > 44 ? ' +' : ''}`} s={210} c="#ffd23f" /></Quirofano></S>;
};
const P27: F = () => { // Después dejan una salida temporal del intestino en el abdomen:
  const f = useCurrentFrame();
  return <L tono="petroleo" d={102} s0={1} s1={1.12} cy={1110}><VientreT nuevos={1} salida={ip(f, [22, 58], [0.001, 1])} /><Callout x={860} y={1370} tx={760} ty={1655} t="Salida temporal" s={1.7} o={lin(f, [40, 47], [0, 1])} /></L>;
};
const P28: F = () => { // por ahí entra una camarita,
  const f = useCurrentFrame();
  return <S d={48} s0={1} s1={1.08}><TunelInt vel={1.4}><CamaritaP x={540} y={ip(f, [0, 22], [2100, 1080])} s={0.98} /></TunelInt></S>;
};
const P29: F = () => { // para vigilar el rechazo.
  const f = useCurrentFrame();
  return <S d={48} s0={1} s1={1.07}><Consultorio piso={1600}><TeleA x={540} y={780} s={0.94}><g transform="translate(-540,-1090)"><TunelInt rojo={0.12} /></g><path d={`M-430,${-280 + ((f * 9) % 560)} l860,0`} stroke="#5affa0" strokeWidth={12} opacity={0.8} /></TeleA><Persona r={bR} x={540} y={1420} s={0.96} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [Math.sin(f / 6) * 0.6, -1] }} {...pose('piensa', f)} /></Consultorio></S>;
};
const P30: F = () => { // Porque el intestino está lleno de defensas,
  const f = useCurrentFrame();
  return <S d={74} s0={1} s1={1.06}><TunelInt vel={0.5} rojo={0.2}>{[[540, 1080, 1.15], [230, 820, 0.95], [850, 820, 0.95], [220, 1360, 0.95], [860, 1360, 0.95], [540, 1530, 0.9], [540, 690, 0.8]].map(([x, y, s], i) => <Leuco key={i} x={x} y={y} s={s * pop(f, i * 5)} arma={i % 2 ? 'escudo' : 'espada'} ojos="enojo" seed={i} g={i % 2 ? 1 : -1} />)}</TunelInt></S>;
};
const P31: F = () => { // y es de los órganos más difíciles de trasplantar.
  const f = useCurrentFrame();
  return <S d={92} s0={1} s1={1.07} c={['#ff8a3a', '#5a1206']}><Rayos c="#ffe0a0" /><IntDelg x={540} y={870} s={1.05} ojos="enojo" boca="grande" /><Manometro x={540} y={1430} s={0.92} v={ip(f, [6, 50], [0.1, 0.96]) + (f > 50 ? Math.sin(f) * 0.02 : 0)} ojos={f > 40 ? 'susto' : 'normal'} /></S>;
};
const P32: F = () => { // Por eso hay que tomar medicinas antirrechazo de por vida.
  const f = useCurrentFrame();
  return <S d={104} s0={1} s1={1.07} c={['#3ab0c8', '#062a3a']}><Rayos c="#c8f6ff" />{Array.from({ length: 6 }).map((_, i) => <HojaCal key={i} x={190 + (i % 3) * 350} y={720 + Math.floor(i / 3) * 270} s={0.94 * pop(f, 26 + i * 6)} r={i % 2 ? 4 : -4} c={['#e8453a', '#3f7fe0', '#ffb02a', '#7a5ae0', '#2ab88a', '#ff5aa0'][i]}><g transform="translate(0,20) rotate(35)"><rect x={-30} y={-58} width={60} height={116} rx={30} fill="#fff" {...P} strokeWidth={8} /><path d="M-30,0 L30,0 L30,28 A30,30 0 0 1 -30,28 Z" fill="#ff5a7a" {...P} strokeWidth={7} /></g></HojaCal>)}<Pastilla x={250} y={1400} s={0.84} c="#ff5a7a" ojos="feliz" boca="grande" /><Persona r={PAC} x={710} y={1370} s={0.92} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0] }} {...pose('pulgar', f)} /></S>;
};
const P33: F = () => { // Los riesgos son serios:
  const f = useCurrentFrame();
  return <S d={48} s0={1.02} s1={1.14} c={['#6a4a9a', '#160a2a']}><Rayos c="#d0b8ff" /><Persona r={bR} x={540} y={1190} s={1.16} cabeza={{ boca: 'plana', cejas: 'preocupado' }} {...pose('cruzados', f)} />{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 370},760) scale(${pop(f, 6) * (1 + 0.06 * Math.sin(f / 3))})`}><path d="M0,-130 L140,110 L-140,110 Z" fill="#ffd23f" {...P} strokeWidth={18} /><path d="M0,-50 L0,30" stroke={INK} strokeWidth={30} strokeLinecap="round" /><circle cy={74} r={17} fill={INK} /></g>)}</S>;
};
const P34: F = () => { // rechazo
  const f = useCurrentFrame(), [dx] = shake(f, 8);
  return <L tono="vino" d={28} s0={1.02} s1={1.1}><RacimoO x={540 + dx} y={1110} s={0.92} ojos="susto" boca="o" />{[-1, 1].map((g) => [880, 1190, 1490].map((y, i) => <Leuco key={g + '' + y} x={540 + g * (450 - Math.abs(Math.sin(f / 4 + i)) * 60)} y={y} s={0.82} g={-g} seed={i + g} />))}</L>;
};
const P35: F = () => { // e infecciones.
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.1} c={['#5a8a1a', '#101c04']}><Rayos c="#e0ff9a" />{Array.from({ length: 9 }).map((_, i) => <Bacilo key={i} x={210 + (i % 3) * 330 + Math.sin(f / 5 + i) * 20} y={790 + Math.floor(i / 3) * 330} s={(i === 4 ? 2.5 : 1.7) * pop(f, i * 1.5)} rot={i * 23 - 60} c={['#8ae04a', '#c8e04a', '#4ac88a'][i % 3]} ojos="enojo" boca="grande" seed={i} />)}</S>;
};
const P36: F = () => { // Pero cuando ya no quedan opciones,
  const f = useCurrentFrame(), k = ip(f, [28, 50], [0, 0.85]);
  return <S d={60} s0={1} s1={1.06} c={['#4a4a7a', '#0c0c20']}><rect x={-500} y={1440} width={2100} height={1000} fill="#2a2a48" {...P} strokeWidth={14} />{[-1, 1].map((g) => <PuertaB key={g} x={540 + g * 370} y={1080} s={0.62} c="#6a6a8a" />)}<PuertaB x={540} y={1040} s={0.74} c="#ffb84a" abre={k}><rect x={-250} y={-490} width={500} height={1040} fill="#fff6c0" /></PuertaB>{k > 0.2 && <path d="M360,1440 L720,1440 L980,2300 L100,2300 Z" fill="#fff6c0" opacity={0.5 * k} />}<Persona r={PAC} x={540} y={1470} s={0.8} cabeza={{ boca: k > 0.4 ? 'grande' : 'triste', cejas: k > 0.4 ? 'arriba' : 'preocupado', ojeras: 1 }} /></S>;
};
const P37: F = () => { // puede salvar una vida.
  const f = useCurrentFrame();
  return <S d={50} s0={1} s1={1.1}><Parque camino={1500}><Corazones x={540} y={1000} n={8} /><Pers r={{ ...R.memo, lentes: false }} x={540} y={1060} s={1.06} pantalon="#3a4a8a" cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} mov={salto(f, 6, 140)} /></Parque></S>;
};
const P38: F = () => { // Y todo empieza con alguien que dijo:
  const f = useCurrentFrame();
  return <S d={70} s0={1} s1={1.14} c={['#ffb03a', '#5a1e06']}><Rayos c="#fff6c0" /><CorazonD x={540} y={1100 + Math.sin(f / 9) * 14} s={1.5 * pop(f, 0)} />{Array.from({ length: 10 }).map((_, i) => { const p = ((f * 1.4 + i * 9) % 90) / 90; return <circle key={i} cx={100 + i * 98} cy={1650 - p * 1150} r={11 + (i % 3) * 5} fill="#fff6c0" opacity={(1 - p) * 0.9} />; })}</S>;
};
const P39: F = () => { // sí, quiero donar.
  const f = useCurrentFrame(), al = { e: [270, -20] as [number, number], m: [250, -230 + Math.sin(f / 4) * 12] as [number, number], mano: 'abierta' as const };
  return <S d={108} s0={1} s1={1.09}><Parque camino={1560}><Corazones x={540} y={900} n={9} c="#ffd23f" />{([[R.ana, 170, 900, '#3a4a8a'], [R.tono, 910, 900, '#4a5a8a']] as [Rasgos, number, number, string][]).map(([r, x, y, c], i) => <Pers key={i} r={r} x={x} y={y} s={0.74} pantalon={c} cabeza={{ boca: 'sonrisa' }} brazoD={al} mov={rebote(f, 1, 0.5)} />)}<Barbudo x={540} y={1160} s={1.1} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-240, 220], m: [-60, 250], mano: 'abierta' }} brazoD={al} /><CorazonD x={500} y={1420} s={0.5} /></Parque><Impacto x={500} y={1420} t={(f - 4) / 18} r={420} c="#fff27a" /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [128, P2, 'barrido'], [212, P3, 'zoom'], [256, P4, 'fundido'], [294, P5, 'destello'], [348, P6, 'barrido'], [393, P7, 'destello'], [414, P8, 'barrido'], [436, P9, 'barrido'], [468, P10, 'empuje'],
  [495, P11, 'zoom'], [558, P12, 'iris'], [615, P13, 'barrido'], [648, P14, 'zoom'], [729, P15, 'fundido'], [778, P16, 'zoom'], [840, P17, 'destello'], [887, P18, 'zoom'], [955, P19, 'empuje'], [999, P20, 'barrido'],
  [1048, P21, 'destello'], [1097, P22, 'zoom'], [1160, P23, 'fundido'], [1222, P24, 'iris'], [1271, P25, 'zoom'], [1382, P26, 'barrido'], [1453, P27, 'zoom'], [1555, P28, 'iris'], [1603, P29, 'barrido'], [1650, P30, 'zoom'],
  [1722, P31, 'destello'], [1812, P32, 'empuje'], [1915, P33, 'barrido'], [1963, P34, 'zoom'], [1987, P35, 'destello'], [2023, P36, 'fundido'], [2081, P37, 'destello'], [2129, P38, 'iris'], [2198, P39, 'fundido'],
];
const CLAVES = ['panza', 'multivisceral', 'donante', 'bloque', 'cuatro', 'estómago', 'páncreas', 'intestino', 'hígado', 'dejan', 'riñón', 'quién', 'alimenta', 'vena', 'problemas', 'tumores', 'coágulos', 'uno', 'reloj', 'dos', 'dañados', 'tres', 'racimo', 'arterias', 'venas', 'digestivo', 'doce', 'temporal', 'camarita', 'rechazo', 'defensas', 'difíciles', 'antirrechazo', 'riesgos', 'infecciones', 'opciones', 'vida', 'donar'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
