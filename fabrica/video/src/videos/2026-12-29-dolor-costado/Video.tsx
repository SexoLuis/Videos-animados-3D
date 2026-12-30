/**
 * ¿Por qué te da dolor de costado al correr? (2026-12-29, cuarta tanda). Protagonista: el barbudo (con su forro —el peritoneo—, los órganos, el jugo, la Dra. Lupe y el recalentado).
 * Ciencia: dolor abdominal transitorio por ejercicio (ETAP); irritación del peritoneo parietal = principal sospecha, causa no aclarada; ≈70 % de corredores en un año. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, rebote, salto, CabezaPersona } from '../../lib/Reparto';
import { Barbudo } from '../../lib/Barbudo';
import { Pulmones } from '../../lib/Cuerpo';
import { Consultorio, Playa, Sala, Sillon, CalleNavidad, Posada, NocheNevada } from '../../lib/Invierno';
import { Gimnasio, Laboratorio } from '../../lib/Lugares';
import { Parque, RayoDolor } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, HojaCal, Flechota } from '../../lib/Piezas';
import { DefsPg } from '../../lib/Pigmento';
import { DefsR, Pavo, Tamal, Crono } from '../../lib/Reflujo';
import { DefsRe, Topper, PastaP, PapaP, ArrozP } from '../../lib/Recalentado';
import { DefsVi, CaracolV } from '../../lib/Viaje';
import { DefsLb, CronoL } from '../../lib/Labio';
import { DefsOb, Fuegos } from '../../lib/Obra';
import { DefsFr, AbdomenR, TelitaP, CorteForro, PiernasC, AbrigoF, JugoP, Alfiler, Rueda, InclinaF, PistaC, Manaza } from '../../lib/Forro';
import tiempos from './tiempos.json';

export const TOTAL = 1558;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const D: React.FC = () => <><DefsFr /><DefsPg /><DefsR /><DefsRe /><DefsVi /><DefsLb /><DefsOb /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const Rayos: React.FC<{ c?: string; cy?: number }> = ({ c = '#fff', cy = 1080 }) => { const f = useCurrentFrame(); return <g opacity={0.22} transform={`rotate(${f * 0.8},540,${cy})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M540,${cy} L460,-800 L620,-800 Z`} fill={c} transform={`rotate(${i * 30},540,${cy})`} />)}</g>; };
const Txt: React.FC<{ x: number; y: number; t: string; s?: number; c?: string }> = ({ x, y, t, s = 130, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Cinta: React.FC = () => <path d="M-150,-300 Q0,-352 150,-300 L152,-250 Q0,-302 -152,-250 Z" fill="#4ae0d0" {...P} strokeWidth={9} />;
type BB = React.ComponentProps<typeof Barbudo>;
/** Barbudo corriendo de frente, con cinta en la frente */
const Corre: React.FC<BB & { vel?: number; mal?: boolean }> = ({ x, y, s = 1, vel = 1, mal = false, ...p }) => { const f = useCurrentFrame(), w = Math.sin(f / 3.2 * vel), b = -Math.abs(w) * 34; return <g transform={`translate(${x},${y}) scale(${s})`}><g transform={`translate(0,${b * 0.4})`}><PiernasC x={0} y={415} s={1.16} vel={vel} /></g><g transform={`translate(0,${b})`}><Barbudo x={0} y={0} brazoI={{ e: [-250, 170], m: [-150 - w * 40, 110 + w * 110], mano: 'puño' }} brazoD={mal ? { e: [270, 200], m: [140, 300], mano: 'abierta' } : { e: [250, 170], m: [150 - w * 40, 110 - w * 110], mano: 'puño' }} {...p} /><Cinta /></g></g>; };
/** Barbudo parado de cuerpo entero */
const Para: React.FC<BB> = ({ x, y, s = 1, ...p }) => <g transform={`translate(${x},${y}) scale(${s})`}><PiernasC x={0} y={415} s={1.16} vel={0} /><Barbudo x={0} y={0} {...p} /></g>;
const dolorD: Pick<BB, 'brazoI' | 'brazoD'> = { brazoI: { e: [-250, 190], m: [-60, 290], mano: 'abierta' }, brazoD: { e: [270, 200], m: [140, 300], mano: 'abierta' } };

const P1: F = () => { // ¿Por qué te da dolor de costado al correr?
  const f = useCurrentFrame(), z = f >= 24, [dx, dy] = shake(f, z ? 9 : 0);
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [16, 30], [540, 600])} cy={ip(f, [16, 30], [1070, 1105])} s={ip(f, [0, 16, 30, 74], [1, 1.06, 1.32, 1.38])}><PistaC piso={1380}><g transform={`translate(${dx},${dy})`}><Corre x={540} y={1050} s={1.02} mal={z} cabeza={{ boca: z ? 'dientes' : 'grande', cejas: z ? 'preocupado' : 'arriba', mira: z ? [0.7, 1] : [0, 0], sudor: z ? 1 : 0 }} />{z && <><circle cx={700} cy={1340} r={120 + Math.sin(f / 2) * 20} fill="#ff2a2a" opacity={0.42} /><RayoDolor x={800} y={1290} s={1.7} r={16} /></>}</g><Impacto x={700} y={1330} t={(f - 24) / 15} r={420} c="#fff27a" /></PistaC></Cam></Stage>;
};
const P2: F = () => { // Quizá porque tu panza
  const f = useCurrentFrame();
  return <S d={36} s0={1.05} s1={1.2} cy={1150} c={['#ffb03a', '#6a2a06']}><Rayos c="#fff0a0" /><Barbudo x={540} y={1010} s={1.28} panza={1 + Math.sin(f / 4) * 0.2} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1] }} brazoI={{ e: [-290, 200], m: [-150, 330], mano: 'abierta' }} brazoD={{ e: [290, 200], m: [150, 330], mano: 'abierta' }} /></S>;
};
const P3: F = () => { // trae un forro,
  const f = useCurrentFrame();
  return <S d={32} s0={1} s1={1.08} c={['#7a5ae0', '#180c3a']}><Rayos c="#c8b8ff" /><AbrigoF x={540} y={1130} s={1.16} abre={ip(f, [4, 18], [0, 1])} /></S>;
};
const P4: F = () => { // y le estás dando tirones.
  const f = useCurrentFrame(), k = 0.5 + 0.5 * Math.sin(f / 4);
  return <S d={58} s0={0.98} s1={1.08} c={['#ff7a5a', '#4a0a16']}><TelitaP x={540} y={1100} s={0.92} tira={k} ojos="susto" boca="o" manos /></S>;
};
const P5: F = () => { // Ese forro se llama peritoneo:
  const f = useCurrentFrame(), o = (a: number) => lin(f, [a, a + 6], [0, 1]);
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 14, 72], [1.5, 1, 1.05])}><AbdomenR forro={ip(f, [8, 40], [0, 1])} brilla={lin(f, [36, 46], [0, 1])} /><Callout x={810} y={1440} tx={740} ty={1700} t="Peritoneo" s={1.8} o={o(34)} /><Callout x={300} y={890} tx={330} ty={700} t="Hígado" s={1.4} o={o(14)} /><Callout x={780} y={960} tx={760} ty={1130} t="Estómago" s={1.4} o={o(20)} /></Cam></LaminaDoc>;
};
const P6: F = () => { // una telita muy sensible
  const f = useCurrentFrame(), t = f > 16, [dx] = shake(f, t && f < 40 ? 9 : 0);
  return <S d={50} s0={1} s1={1.1} c={['#2ab8c8', '#062a3a']}><Rayos c="#b0fff4" /><TelitaP x={440 + dx} y={1110} s={1.02} irrita={t ? 0.5 : 0} ojos={t ? 'susto' : 'normal'} boca={t ? 'grande' : 'sonrisa'} /><g transform={`translate(${ip(f, [2, 16, 26], [1250, 850, 900])},1080) scale(-1,1)`}><Manaza x={0} y={0} s={0.9} c="#c8885a" manga="#3f7fe0" /></g><Impacto x={760} y={1080} t={(f - 16) / 14} r={280} c="#fff27a" /></S>;
};
const P7: F = () => { // que cubre tu abdomen por dentro.
  const f = useCurrentFrame(), o = (a: number) => lin(f, [a, a + 5], [0, 1]);
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={ip(f, [0, 36], [900, 1080])} s={ip(f, [0, 64], [1.12, 1])}><CorteForro brilla={lin(f, [30, 40], [0, 1])} /><Callout x={150} y={625} tx={200} ty={625} t="Piel" s={1.6} o={o(12)} /><Callout x={640} y={790} tx={690} ty={795} t="Grasa" s={1.6} o={o(18)} /><Callout x={640} y={1000} tx={690} ty={1000} t="Músculo" s={1.6} o={o(24)} /><Callout x={300} y={1124} tx={340} ty={1300} t="Peritoneo" s={1.8} o={o(38)} /></Cam></LaminaDoc>;
};
const P8: F = () => { // La ciencia aún no lo tiene claro,
  const f = useCurrentFrame();
  return <S d={62} s0={1.02} s1={1.12}><Laboratorio mesa={false}><Persona r={R.doctora} x={540} y={1150} s={1.2} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [Math.sin(f / 9) * 0.9, -0.6] }} {...pose('encoge', f)} />{[[190, 760], [890, 740]].map(([x, y], i) => <g key={i} transform={`rotate(${Math.sin(f / 7 + i) * 12},${x},${y})`}><Txt x={x} y={y + 60} t="?" s={250 * pop(f, 6 + i * 8)} c="#ffd23f" /></g>)}</Laboratorio></S>;
};
const P9: F = () => { // pero es la principal sospechosa.
  const f = useCurrentFrame();
  return <S d={72} s0={1} s1={1.2} cy={1090}><Rueda><TelitaP x={540} y={1160} s={1.12} placa ojos={f > 34 ? 'susto' : 'normal'} boca={f > 34 ? 'triste' : 'plana'} />{f > 24 && f < 32 && <rect x={-500} y={-400} width={2100} height={2900} fill="#fff" opacity={1 - (f - 24) / 8} />}</Rueda></S>;
};
const P10: F = () => <S d={20} s0={1.04} s1={1.12}><CalleNavidad suelo={1540}><Corre x={540} y={1040} s={1.04} vel={1.3} cabeza={{ boca: 'grande', cejas: 'arriba' }} /></CalleNavidad></S>; // Corres,
const P11: F = () => <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(useCurrentFrame(), [0, 44], [1.12, 1])}><AbdomenR rebota={1} ojos="susto" boca="o" /></Cam></Stage>; // tus órganos rebotan,
const P12: F = () => { // la telita se irrita,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1090} s={ip(f, [0, 44], [1, 1.16])}><CorteForro frota={1} irrita={lin(f, [4, 26], [0, 1])} ojos="susto" boca="triste" /></Cam></Stage>;
};
const P13: F = () => { // y sientes el piquete.
  const f = useCurrentFrame(), k = ip(f, [2, 14], [0, 1]), z = f > 14, [dx, dy] = shake(f, z && f < 40 ? 12 : 0);
  return <S d={52} s0={1.03} s1={1.14} c={['#ff4a3a', '#3a0410']}><Rayos c="#ffb090" /><g transform={`translate(${dx},${dy})`}><Barbudo x={370} y={1080} s={1.16} cabeza={{ boca: z ? 'abierta' : 'plana', cejas: z ? 'preocupado' : 'normal', mira: [0.9, 0.9], sudor: z ? 1 : 0, parpadea: false }} brazoI={{ e: [-280, 40], m: [-290, -150], mano: 'abierta' }} brazoD={{ e: [270, -10], m: [330, -190], mano: 'abierta' }} /></g><Alfiler x={ip(k, [0, 1], [1100, 580])} y={1360} s={1} r={62} /><Impacto x={600} y={1360} t={(f - 13) / 15} r={330} c="#fff27a" /></S>;
};
const P14: F = () => { // Y si acabas de comer,
  const f = useCurrentFrame();
  return <S d={38} s0={1.02} s1={1.12}><Posada piso={1560}><Barbudo x={540} y={1060} s={1.05} panza={1} cabeza={{ boca: 'mastica', mejillasLlenas: 1, cejas: 'arriba', mira: [0, 0.8] }} brazoI={{ e: [-280, 180], m: [-190, 60], mano: 'puño' }} brazoD={{ e: [280, 180], m: [190, 60], mano: 'puño' }} /><rect x={-500} y={1470} width={2100} height={1000} fill="#c83a4a" {...P} strokeWidth={14} /><Pavo x={540} y={1430} s={0.95} /><Tamal x={170} y={1400} s={0.95} r={-6} /><Tamal x={910} y={1400} s={0.95} r={6} /></Posada></S>;
};
const P15: F = () => <S d={62} s0={0.98} s1={1.07} c={['#3aa8e0', '#062448']}><Rayos c="#b8ecff" /><JugoP x={540} y={1170} s={1.14} cubos={8} /></S>; // o tomaste jugo muy dulce,
const P16: F = () => <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(useCurrentFrame(), [0, 30], [1.02, 1.14])}><AbdomenR rebota={1.2} lleno={1} irrita={1} ojos="susto" boca="triste" /></Cam></Stage>; // peor.
/** Trote sin golpe seco abajo (sen²): el rebote normal hace saltar al verificador de fotogramas */
const suave = (f: number, i: number) => { const k = Math.pow(Math.sin(f * 0.3 + i * 0.7), 2); return { dy: -k * 26, estira: (k - 0.5) * 0.18, pelo: Math.sin(f * 0.6 + i) * 4 }; };
const P17: F = () => { // No eres el único:
  const f = useCurrentFrame();
  return <S d={34} s0={1} s1={1.08}><Playa horizonte={1160}>{([[R.leo, 190, 1000, '#3fae7a'], [R.beto, 890, 1000, '#8a5a3a'], [R.ximena, 540, 1090, '#c84a8a']] as [Rasgos, number, number, string][]).map(([r, x, y, c], i) => <g key={i}><PiernasC x={x} y={y + 340 + suave(f, i).dy * 0.4} s={0.95} c={c} piel={r.piel} vel={1 + i * 0.07} /><Persona r={r} x={x} y={y} s={0.82} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.3, 0.9], sudor: 1 }} brazoI={{ e: [-250, 170], m: [-160, 90], mano: 'puño' }} brazoD={{ e: [270, 200], m: [130, 300], mano: 'abierta' }} mov={suave(f, i)} /></g>)}</Playa></S>;
};
const P18: F = () => { // a siete de cada diez corredores
  const f = useCurrentFrame(), G: Rasgos[] = [R.leo, R.mariana, R.beto, R.ximena, R.tono, R.kevin, R.ana, R.deportista, R.memo, R.diego];
  return <S d={58} s0={1} s1={1.04} cy={1080} c={['#5a4ae0', '#120c3a']}><Txt x={540} y={1690} t="7 / 10" s={170 * pop(f, 26)} c="#ffd23f" />{G.map((r, i) => { const d = i < 7, on = f > 8 + i * 4, x = i < 9 ? 210 + (i % 3) * 330 : 540, y = i < 9 ? 665 + Math.floor(i / 3) * 252 : 1420; return <g key={i} transform={`translate(${x},${y}) scale(${1 + (d && on ? 0.06 * Math.sin(f / 3 + i) : 0)})`}><circle r={122} fill={d && on ? '#ff5a4a' : '#6ac0a0'} {...P} strokeWidth={13} /><g transform="translate(0,12) scale(0.5)"><CabezaPersona r={r} boca={d && on ? 'dientes' : 'sonrisa'} cejas={d && on ? 'preocupado' : 'normal'} /></g></g>; })}</S>;
};
const P19: F = () => { // les pasó en el último año.
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.06} c={['#2ab88a', '#06302a']}><Rayos c="#b8ffe0" />{Array.from({ length: 12 }).map((_, i) => <HojaCal key={i} x={200 + (i % 3) * 340} y={690 + Math.floor(i / 3) * 272} s={0.94 * pop(f, i * 2.4)} r={i % 2 ? 3 : -3} c={['#e8453a', '#3f7fe0', '#ffb02a', '#7a5ae0'][i % 4]}><text y={66} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={118} fill={INK}>{i + 1}</text></HojaCal>)}</S>;
};
const P20: F = () => { // ¿Qué hacer?
  const f = useCurrentFrame();
  return <S d={34} s0={1.04} s1={1.14}><Gimnasio piso={1560}><Pers r={R.deportista} x={540} y={1090} s={1.12} pantalon="#2a3a7a" cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} brazoI={pose('jarras').brazoI} brazoD={{ e: [290, 60], m: [270, -190], mano: 'señala' }} mov={salto(f, 8, 60)} /></Gimnasio></S>;
};
const P21: F = () => { // Baja el ritmo,
  const f = useCurrentFrame();
  return <S d={36} s0={1} s1={1.06}><Parque camino={1500}><Corre x={800} y={950} s={0.92} vel={0.4} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.7, 0.9] }} /><CaracolV x={ip(f, [0, 44], [230, 280])} y={1510} s={0.86} ojos="feliz" /></Parque></S>;
};
const P22: F = () => { // respira hondo,
  const f = useCurrentFrame();
  return <S d={36} s0={1} s1={1.1} c={['#4ab8f0', '#08305a']}><Rayos c="#e0f8ff" /><g transform={`translate(540,1100) scale(${ip(f, [0, 30], [1.5, 1.9])})`}><Pulmones periodo={3} ojos="feliz" boca="grande" /></g>{[0, 1, 2, 3].map((i) => { const p = ((f * 2 + i * 10) % 40) / 40; return <path key={i} d={`M${470 + i * 46},${500 + p * 150} q24,30 0,60`} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={1 - p} />; })}</S>;
};
const P23: F = () => { // presiona donde duele,
  const f = useCurrentFrame();
  return <S d={38} s0={1.12} s1={1.24} cx={580} cy={1090}><PistaC piso={1380}><Para x={540} y={1050} s={1.02} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [0.7, 1] }} {...dolorD} /><circle cx={690} cy={1356} r={110 - Math.min(70, f * 2.4)} fill="none" stroke="#ff3a3a" strokeWidth={16} opacity={0.8} /><Flechota x={890} y={1340} s={0.9} r={90} /></PistaC></S>;
};
const P24: F = () => { // e inclínate hacia adelante.
  const f = useCurrentFrame();
  return <S d={54} s0={1} s1={1.06}><Parque camino={1500}><InclinaF x={290} y={1590} s={1.12} k={ip(f, [6, 28], [0, 1])} cab={{ boca: f > 26 ? 'sonrisa' : 'plana', cejas: 'normal', mira: [0.6, 0.8] }} /></Parque></S>;
};
const P25: F = () => { // Y come fuerte al menos dos horas antes.
  const f = useCurrentFrame(), k = lin(f, [14, 52], [0, 1]);
  return <S d={78} s0={1} s1={1.06} c={['#ff9a3a', '#5a1e06']}><Rayos c="#fff0b8" /><g transform={`scale(${pop(f, 0)})`} style={{ transformOrigin: '540px 700px' }}><Pavo x={540} y={700} s={0.9} cara ojos="feliz" /></g><Crono x={540} y={1100} s={1.12} n={k < 0.5 ? 1 : 2} p={k} c="#4ae0d0" /><g transform={`scale(${pop(f, 54)})`} style={{ transformOrigin: '540px 1560px' }}>{[-1, 1].map((g) => <path key={g} transform={`translate(${540 + g * 170},${1560 - Math.abs(Math.sin(f / 4 + g)) * 30}) scale(1.5)`} d="M-80,36 L-80,-50 Q-50,-70 -20,-40 Q20,-4 70,2 Q92,10 90,36 Z" fill="#ffd23f" {...P} strokeWidth={9} />)}</g></S>;
};
const P26: F = () => { // Si dura horas,
  const f = useCurrentFrame();
  return <S d={28} s0={1} s1={1.1} c={['#8a3ae0', '#1c0638']}><Rayos c="#d8b0ff" /><CronoL x={540} y={1130} s={1.25} t={f / 30 * 1.5} /></S>;
};
const P27: F = () => { // o duele sin hacer ejercicio,
  const f = useCurrentFrame();
  return <S d={58} s0={1.02} s1={1.14}><Sala piso={1560}><Sillon x={540} y={1130} w={860} c="#3a7a8a" /><Barbudo x={540} y={1130} s={1.02} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.6, 1], sudor: 1 }} {...dolorD} /><RayoDolor x={800} y={1360} s={1.6} r={14} /><g transform="translate(540,1590)"><path d="M-210,0 L-210,-60 Q0,-110 210,-60 L210,0 Z" fill="#2a4ab8" {...P} strokeWidth={13} /></g></Sala></S>;
};
const P28: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={40}><Consultorio piso={1580}><Pers r={R.ramiro} x={770} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Para x={280} y={1100} s={0.92} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} /></Consultorio></S>;
};
const P29: F = () => { // Así que tu propósito de Año Nuevo no fracasó:
  const f = useCurrentFrame();
  return <S d={88} s0={1} s1={1.1}><NocheNevada suelo={1500} muneco={false}><Fuegos n={6} /><Corre x={540} y={1050} s={1.04} vel={0.8} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={pose('celebra', f).brazoI as BB['brazoI']} brazoD={pose('celebra', f).brazoD as BB['brazoD']} /></NocheNevada></S>;
};
const P30: F = () => { // solo traía... demasiado recalentado.
  const f = useCurrentFrame(), z = f >= 36, k = Math.abs(Math.sin(f / 5)), [dx, dy] = shake(f, z && f < 52 ? 12 : 0);
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [8, 36], [1070, 1330])} s={ip(f, [0, 8, 36], [1, 1.05, 3.2])}><NocheNevada suelo={1500} muneco={false}><Para x={540} y={1050} s={1.04} panza={1} cabeza={{ boca: 'culpable', cejas: 'arriba', mira: [0, 1] }} brazoI={{ e: [-290, 200], m: [-190, 330], mano: 'abierta' }} brazoD={{ e: [290, 200], m: [190, 330], mano: 'abierta' }} /></NocheNevada></Cam></Stage>;
  return <S d={144} s0={1} s1={1.08} c={['#ff8a4a', '#5a0c1e']}><Rayos c="#fff0a0" /><path d="M-300,1560 Q540,1480 1400,1560 L1400,2500 L-300,2500 Z" fill="#c83a50" {...P} strokeWidth={15} /><g transform={`translate(${dx},${dy})`}>
    <Tamal x={230} y={850 - k * 60} s={1.15} r={-12} /><PapaP x={540} y={790 - (1 - k) * 60} s={0.95} boca="grande" /><Tamal x={850} y={850 - k * 60} s={1.15} r={12} /><Topper x={540} y={1390} s={1.15} tapa={ip(f, [36, 46], [1, 0])}><PastaP x={-120} y={-150 - k * 30} s={0.8} boca="grande" /><ArrozP x={130} y={-150 - (1 - k) * 30} s={0.8} boca="grande" /></Topper></g><Impacto x={540} y={1100} t={(f - 36) / 18} r={620} c="#fff27a" /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [76, P2, 'destello'], [108, P3, 'iris'], [138, P4, 'barrido'], [195, P5, 'zoom'], [267, P6, 'barrido'], [317, P7, 'zoom'], [380, P8, 'empuje'], [440, P9, 'iris'], [512, P10, 'barrido'],
  [532, P11, 'zoom'], [573, P12, 'zoom'], [614, P13, 'destello'], [664, P14, 'barrido'], [699, P15, 'empuje'], [758, P16, 'zoom'], [788, P17, 'barrido'], [821, P18, 'empuje'], [879, P19, 'iris'], [932, P20, 'barrido'],
  [965, P21, 'empuje'], [998, P22, 'zoom'], [1032, P23, 'barrido'], [1070, P24, 'fundido'], [1125, P25, 'destello'], [1203, P26, 'iris'], [1230, P27, 'barrido'], [1287, P28, 'empuje'], [1327, P29, 'destello'], [1414, P30, 'fundido'],
];
const CLAVES = ['dolor', 'costado', 'forro', 'tirones', 'peritoneo', 'sensible', 'abdomen', 'claro', 'sospechosa', 'órganos', 'irrita', 'piquete', 'comer', 'jugo', 'peor', 'siete', 'año', 'ritmo', 'hondo', 'presiona', 'inclínate', 'dos', 'dura', 'médico', 'propósito', 'recalentado'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
