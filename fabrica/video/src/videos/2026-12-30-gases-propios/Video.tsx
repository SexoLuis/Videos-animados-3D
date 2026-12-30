/**
 * ¿Por qué tus gases casi no te molestan, pero los de otros sí? (2026-12-30, tarea diaria). Protagonista: Doña Rosa (con Don Chema, su nariz, las nubes, el asco-guardia, Mariana, los pañales y los doctores).
 * Ciencia: costumbre, olor esperado y asco como defensa contra enfermedades (mecanismo no del todo aclarado); pañales, Case, Repacholi y Stevenson 2006. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon, Playa } from '../../lib/Invierno';
import { Laboratorio, Cocina } from '../../lib/Lugares';
import { Parque, RayoDolor } from '../../lib/Escenas2';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, BebeEnvuelto, BEBE_R, Flechota } from '../../lib/Piezas';
import { Bacteria, Cifra, Corazones } from '../../lib/Utileria';
import { DefsF as DefsFl, ColonTunel } from '../../lib/Flota';
import { DefsV } from '../../lib/Vientre';
import { DefsF, Elevador } from '../../lib/Fontaneria';
import { DefsC as DefsCa, Bascula } from '../../lib/Cafe';
import { DefsAi, Escenario } from '../../lib/Aire';
import { DefsPi, CajaAl } from '../../lib/Picante';
import { DefsOb, FrascoO } from '../../lib/Obra';
import { CascoO } from '../../lib/Obra';
import { DefsOl, NarizP, NubeO, CaraOlor, GuardiaA, PanalP, EtiquetaO, RosaP, CajaSorpresa, CadenaO, ArcoDet, CartaN } from '../../lib/Olfato';
import tiempos from './tiempos.json';

export const TOTAL = 1434;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; cy?: number }> = ({ c = '#fff', cy = 1080 }) => { const f = useCurrentFrame(); return <g opacity={0.22} transform={`rotate(${f * 0.8},540,${cy})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M540,${cy} L460,-800 L620,-800 Z`} fill={c} transform={`rotate(${i * 30},540,${cy})`} />)}</g>; };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala' };
const D: React.FC = () => <><DefsFl /><DefsV /><DefsF /><DefsCa /><DefsAi /><DefsPi /><DefsOb /><DefsOl /></>;
const RO: Rasgos = { ...R.abuela, ropa: 'vestido', color: '#d83a7a', colorS: '#a82258', color2: '#ffd23f', extras: ['perlas'], manga: 'ninguna' };
const RC: Rasgos = { ...R.abuela, extras: ['perlas'] };
const CH: Rasgos = { ...R.abuelo };
const VERDE = '#a8d84a', MORA = '#b88ae0';
const AIREA: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-280, 150], m: [-120, 60], mano: 'abierta' }, brazoD: { e: [280, 100], m: [230, -150], mano: 'abierta' } };
const TAPA: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-250, 190], m: [-180, 330], mano: 'puño' }, brazoD: { e: [230, 150], m: [24, -128], mano: 'puño' } };

const P1: F = () => { // ¿Por qué tus gases casi no te molestan,
  const f = useCurrentFrame();
  return <S d={70} s0={1.24} s1={1.02} cy={1000}><Sala piso={1580}><Sillon x={540} y={1160} w={900} c="#3a8a8a" /><NubeO x={ip(f, [4, 24], [560, 880])} y={ip(f, [4, 24], [1480, 850]) + Math.sin(f / 6) * 14} s={0.95 * pop(f, 4)} c={VERDE} acc="corona" halo /><Persona r={RC} x={430} y={1090} s={1.18} cabeza={{ boca: 'sonrisa', cejas: 'arriba', dormido: f > 26 && f < 58 }} brazoI={pose('jarras').brazoI} brazoD={{ e: [260, 180], m: [250, 40], mano: 'abierta' }} mov={salto(f, 2, 60)} /><Corazones x={880} y={700} n={4} /></Sala></S>;
};
const P2: F = () => { // pero los de otros sí?
  const f = useCurrentFrame(), z = f > 26;
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [26, 46], [540, 350])} cy={ip(f, [26, 46], [1070, 930])} s={ip(f, [0, 26, 46], [1, 1.05, 2.1])}><Elevador><NubeO x={ip(f, [0, 22], [900, 610])} y={760 + Math.sin(f / 5) * 12} s={0.92} c={MORA} acc="antifaz" ojos="enojo" /><Pers r={CH} x={790} y={1130} s={1} pantalon="#5a4a3a" cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.8, -0.8] }} {...pose('jarras')} /><Pers r={RO} x={330} y={1120} s={1} pantalon="#c8885a" cabeza={{ boca: z ? 'dientes' : 'abierta', cejas: 'preocupado', mira: [0.9, -0.3], parpadea: false }} {...TAPA} mov={susto(f, 4)} /></Elevador></Cam></Stage>;
};
const P3: F = () => { // Porque tu nariz tiene favoritos.
  const f = useCurrentFrame(), e = ip(f, [22, 40], [0, 1]);
  return <S d={70} s0={0.96} s1={1.06} c={['#ff8a5a', '#5a1030']}><Rayos c="#ffe0a0" /><path d="M-300,1560 Q540,1500 1400,1560 L1400,2500 L-300,2500 Z" fill="#c8304a" {...P} strokeWidth={15} /><NubeO x={185} y={990} s={0.74} c={VERDE} acc="corona" halo /><Corazones x={190} y={740} n={4} /><NubeO x={870 + e * 40} y={960 - e * 30} s={0.7} c={MORA} ojos="susto" boca="triste" /><NarizP x={530} y={1210} s={0.92} brazos="para" ojos={f > 20 ? 'enojo' : 'feliz'} mira={[f > 20 ? 0.8 : -0.8, 0]} boca={f > 20 ? 'plana' : 'grande'} /><Impacto x={870} y={1060} t={(f - 24) / 14} r={200} c="#fff27a" /></S>;
};
const P4: F = () => { // La ciencia apunta a tres razones.
  const f = useCurrentFrame();
  return <S d={76} s0={1} s1={1.07}><Laboratorio mesa={false}><Pers r={R.doctora} x={540} y={1290} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.3, -0.7] }} brazoI={{ e: [-280, 150], m: [-300, -20], mano: 'abierta' }} brazoD={{ e: [280, 150], m: [300, -20], mano: 'abierta' }} />{[1, 2, 3].map((n, i) => <g key={n}><circle cx={180 + i * 360} cy={(i === 1 ? 740 : 960)} r={120 * pop(f, 14 + i * 9)} fill={['#e8305a', '#3f7fe0', '#3aa85a'][i]} {...P} strokeWidth={15} /><Cifra x={180 + i * 360} y={(i === 1 ? 740 : 960) + 66} texto={String(n)} s={Math.max(0.01, pop(f, 14 + i * 9))} /></g>)}</Laboratorio></S>;
};
const P5: F = () => { // Primera: la costumbre.
  const f = useCurrentFrame();
  return <S d={58} s0={1.12} s1={1}><Recamara hora={2} camaY={2400}><Sillon x={540} y={1230} w={980} c="#8a4a6a" /><NarizP x={310} y={1210} s={0.86} brazos="abajo" ojos="feliz" boca="sonrisa" mira={[0.8, 0]} /><NubeO x={780} y={1220} s={1} c={VERDE} acc="pantuflas" ojos="feliz" boca="sonrisa" /><g transform={`translate(545,${860 + Math.sin(f / 8) * 8}) scale(${pop(f, 20)})`}><rect x={-150} y={-120} width={300} height={230} rx={18} fill="#e0a050" {...P} strokeWidth={15} /><rect x={-118} y={-90} width={236} height={170} fill="#9ad8f0" {...P} strokeWidth={9} /><g transform="translate(-50,10) scale(0.26)"><NarizP x={0} y={0} patas={false} ojos="feliz" /></g><g transform="translate(56,14) scale(0.3)"><NubeO x={0} y={0} c={VERDE} /></g></g></Recamara></S>;
};
const P6: F = () => { // Ese olor lo fabrican tus bacterias,
  const f = useCurrentFrame(), C = ['#6ec8ff', '#ff8ac0', '#ffd23f', '#b07aff'];
  return <S d={64} s0={1.3} s1={1.02}><ColonTunel>{[[190, 1000, 1.35], [540, 930, 1.3], [890, 1000, 1.35], [330, 1300, 1.5], [760, 1300, 1.5]].map(([x, y, s], i) => <g key={i}><Bacteria x={x} y={y} s={s} c={C[i % 4]} seed={i} baila={1} boca="grande" ojos="feliz" /><CascoO x={x} y={y - 62 * s + Math.sin(f / 4 + i) * 5} s={0.42 * s} /></g>)}{[0, 1, 2, 3, 4].map((i) => { const p = ((f / 44 + i / 5) % 1); return <NubeO key={i} x={120 + i * 210 + Math.sin(f / 7 + i) * 20} y={1200 - p * 560} s={0.18 + p * 0.3} c={VERDE} o={Math.min(1, (1 - p) * 4)} seed={i} />; })}</ColonTunel></S>;
};
const P7: F = () => { // y tu cerebro ya lo conoce.
  const f = useCurrentFrame(), o = (a: number) => lin(f, [a, a + 6], [0, 1]);
  return <L tono="petroleo" d={64} s0={1.16} s1={0.98} cy={1050} fuera={<><Callout x={478} y={1062} tx={520} ty={1500} t="Células del olfato" s={1.3} o={o(10)} /><Callout x={440} y={955} tx={350} ty={860} t="Bulbo" s={1.4} o={o(20)} /></>}><CaraOlor k={lin(f, [4, 40], [0, 1])} ojos="feliz" boca="grande" /></L>;
};
const P8: F = () => { // Segunda: tú sabías que venía.
  const f = useCurrentFrame(), n = f < 34 ? 3 : f < 50 ? 2 : f < 64 ? 1 : 0;
  return <S d={80} s0={1} s1={1.08}><Cocina barraY={2500}><Pers r={RC} x={380} y={1130} s={1.05} pantalon="#6a5a4a" cabeza={{ boca: n ? 'plana' : 'sonrisa', cejas: n ? 'arriba' : 'picaro', mira: [0.8, -0.5] }} brazoI={{ e: [-260, 190], m: [-120, 300], mano: 'abierta' }} brazoD={{ e: [270, 130], m: [230, -90], mano: 'señala' }} mov={n ? undefined : salto(f, 62, 70)} />{f < 32 ? <Reloj x={810} y={760} r={170} hora={2 + f / 60} ojos="feliz" /> : n > 0 ? <Cifra x={820} y={870} texto={String(n)} s={1.5} /> : <NubeO x={810} y={830} s={0.95 * pop(f, 64)} c={VERDE} acc="corona" halo />}</Cocina></S>;
};
const P9: F = () => { // El ajeno te llega por sorpresa.
  const f = useCurrentFrame(), k = f < 26 ? 0 : pop(f, 26, 9, 190), [dx, dy] = shake(f, f > 26 && f < 46 ? 12 : 0);
  return <S d={62} s0={1} s1={1.08}><Parque camino={1500}><g transform={`translate(${dx},${dy})`}><Pers r={RO} x={300} y={1130} s={1} pantalon="#c8885a" cabeza={{ boca: k > 0.2 ? 'abierta' : 'sonrisa', cejas: k > 0.2 ? 'preocupado' : 'arriba', mira: [0.8, k > 0.2 ? -0.4 : 0.6], parpadea: false }} {...(k > 0.2 ? AIREA : { brazoI: pose('jarras').brazoI, brazoD: { e: [270, 180], m: [330, 90], mano: 'señala' as const } })} mov={susto(f, 27)} /><CajaSorpresa x={790} y={1290} s={0.95} abre={k}><NubeO x={0} y={0} s={0.95} c={MORA} acc="antifaz" ojos="enojo" boca="grande" /></CajaSorpresa></g><Impacto x={790} y={900} t={(f - 27) / 15} r={420} c="#fff27a" /></Parque></S>;
};
const P10: F = () => { // Y tercera:
  const f = useCurrentFrame();
  return <S d={32} s0={1.02} s1={1.12}><Escenario piso={1540}><Cifra x={540} y={960} texto="3" s={2.3 * pop(f, 1)} /><NarizP x={540} y={1300} s={0.7} brazos="arriba" ojos="feliz" boca="grande" /></Escenario></S>;
};
const P11: F = () => { // el asco es tu guardia de seguridad.
  const f = useCurrentFrame();
  return <S d={78} s0={1.25} s1={1.02} c={['#4a2a8a', '#0e0626']}><rect x={-400} y={-300} width={1900} height={1860} fill="#3a2a5e" />{Array.from({ length: 14 }).map((_, i) => Array.from({ length: 8 }).map((_, j) => <rect key={i + '-' + j} x={-200 + j * 200 + (i % 2) * 100} y={-300 + i * 130} width={190} height={120} rx={8} fill="#4a3878" stroke={INK} strokeWidth={5} />))}<path d="M270,1560 L270,760 Q540,480 810,760 L810,1560 Z" fill="#160a2a" {...P} strokeWidth={17} /><path d="M270,760 Q540,480 810,760" stroke={Math.floor(f / 5) % 2 ? '#ff5ac0' : '#ffb0e0'} strokeWidth={22} fill="none" /><g transform="translate(540,560) scale(0.36)"><NarizP x={0} y={0} patas={false} ojos="feliz" /></g><rect x={-400} y={1560} width={1900} height={900} fill="#5a3a6a" {...P} strokeWidth={15} /><path d="M330,2400 L380,1570 L700,1570 L750,2400 Z" fill="#c81e3a" {...P} strokeWidth={13} /><GuardiaA x={540} y={1130} s={1} ojos="enojo" mira={[Math.sin(f / 10), 0]} /><CadenaO y={1660} /></S>;
};
const P12: F = () => { // Un olor extraño podría traer
  const f = useCurrentFrame(), x = ip(f, [0, 40], [1180, 640]);
  return <S d={50} s0={1} s1={1.08} c={['#4a7ae0', '#0a1440']}><Rayos c="#b0d0ff" /><rect x={-400} y={1560} width={1900} height={900} fill="#5a6688" {...P} strokeWidth={15} /><GuardiaA x={250} y={1170} s={0.86} mira={[0.9, 0]} alto /><NubeO x={x + 120} y={1180 - Math.abs(Math.sin(f / 4)) * 30} s={1.05} c={MORA} acc="maleta" ojos="normal" boca="sonrisa" mira={[-0.7, -0.6]} /></S>;
};
const P13: F = () => { // microbios extraños,
  const f = useCurrentFrame();
  return <S d={42} s0={1.3} s1={1.04} c={['#0e4a4a', '#041414']}><g transform="translate(540,1130)"><path d="M-110,-400 L-110,-510 L110,-510 L110,-400" fill="none" stroke={INK} strokeWidth={74} /><path d="M-110,-400 L-110,-510 L110,-510 L110,-400" fill="none" stroke="#4ae0c0" strokeWidth={42} /><rect x={-450} y={-400} width={900} height={800} rx={80} fill="#0a3a3a" stroke="#4ae0c0" strokeWidth={26} />{[-250, 250].map((x) => <path key={x} d={`M${x},-390 L${x},390`} stroke="#4ae0c0" strokeWidth={14} opacity={0.5} />)}</g>{[[290, 900, 1.5, '#9a6ae0'], [780, 940, 1.6, '#ff5a6a'], [530, 1150, 1.8, '#7ed957'], [280, 1370, 1.4, '#ff9a3a'], [790, 1360, 1.5, '#4ad0d0']].map(([x, y, s, c], i) => <Bacteria key={i} x={x as number} y={y as number} s={s as number} c={c as string} seed={i} baila={1.2} ojos="enojo" boca="grande" />)}<rect x={-200} y={720 + ((f * 22) % 820)} width={1500} height={22} fill="#7affe0" opacity={0.8} /></S>;
};
const P14: F = () => { // y prende la alarma.
  const f = useCurrentFrame(), [dx, dy] = shake(f, f > 8 ? 9 : 0);
  return <S d={46} s0={1.02} s1={1.12} c={['#d82a3a', '#2a0410']}><Rayos c="#ff9a8a" /><rect x={-400} y={1590} width={1900} height={900} fill="#5a1a2a" {...P} strokeWidth={15} /><g transform={`translate(${dx},${dy})`}><CajaAl x={760} y={860} s={0.95} on={f > 8} /><GuardiaA x={370} y={1190} s={0.92} ojos="susto" boca="grande" mira={[0.7, -0.6]} alto /></g></S>;
};
const P15: F = () => { // Hasta se estudió con pañales:
  const f = useCurrentFrame();
  return <S d={56} s0={1} s1={1.08}><Laboratorio mesa={false}><Persona r={R.ramiro} x={540} y={1010} s={0.96} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [0, 0.8] }} brazoI={{ e: [-270, 170], m: [-280, 0], mano: 'abierta' }} brazoD={{ e: [250, 190], m: [270, 60], mano: 'señala' }} /><rect x={-300} y={1470} width={1700} height={80} fill="#eef4fa" {...P} strokeWidth={14} /><rect x={-300} y={1550} width={1700} height={900} fill="#7a94a8" {...P} strokeWidth={14} />{[190, 540, 890].map((x, i) => <PanalP key={x} x={x} y={1360 - (1 - Math.min(1, pop(f, 4 + i * 6))) * 500} s={0.72} cinta={['#6ec8ff', '#ff8ac0', '#ffd23f'][i]} ojos={i === 1 ? 'susto' : 'normal'} />)}</Laboratorio></S>;
};
const P16: F = () => { // a las mamás les dio menos asco
  const f = useCurrentFrame();
  return <S d={52} s0={1.02} s1={1.14} c={['#ffb0c8', '#8a2a5a']}><Consultorio piso={1580}><Pers r={R.mariana} x={540} y={1070} s={1.12} pantalon="#3a4a7a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.3, 0.9] }} brazoI={{ e: [-260, 190], m: [-160, 260], mano: 'abierta' }} brazoD={{ e: [270, 190], m: [160, 260], mano: 'abierta' }} mov={rebote(f, 0.8, 0.4)} /></Consultorio><PanalP x={540} y={1330} s={0.9} ojos="feliz" boca="sonrisa" /></S>;
};
const P17: F = () => { // el de su propio bebé,
  const f = useCurrentFrame();
  return <S d={38} s0={1} s1={1.1} c={['#6ac0ff', '#1a2a7a']}><Rayos c="#fff" /><ellipse cx={540} cy={1590} rx={430} ry={70} fill="#000" opacity={0.25} /><Pers r={R.mariana} x={540} y={1110} s={1.1} pantalon="#3a4a7a" cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0.9] }} brazoI={{ e: [-270, 200], m: [-130, 330], mano: 'abierta' }} brazoD={{ e: [270, 200], m: [130, 330], mano: 'abierta' }} brazosDelante={false} /><BebeEnvuelto x={540} y={1330} s={1.35} r={{ ...BEBE_R, piel: '#8a5636', pielS: '#6a3e24', cachete: '#c8585e', pelo: '#1d1416', peloBrillo: '#4a3236' }} dormido={false} /><Corazones x={840} y={800} n={5} /><Corazones x={230} y={820} n={4} /><PanalP x={840} y={1500} s={0.58} ojos="feliz" boca="sonrisa" /></S>;
};
const P18: F = () => { // aunque les cambiaran las etiquetas.
  const f = useCurrentFrame(), k = ip(f, [12, 34], [0, 1]), al = Math.sin(k * Math.PI) * 190;
  const cor = <path d="M0,50 L-54,-6 Q-60,-50 -26,-52 Q-4,-52 0,-28 Q4,-52 26,-52 Q60,-50 54,-6 Z" fill="#e8305a" {...P} strokeWidth={9} />, q = <text y={48} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={140} fill={INK}>?</text>;
  return <S d={62} s0={1} s1={1.06} c={['#8a6ae0', '#1c0e4a']}><Rayos c="#d8c8ff" /><rect x={-300} y={1530} width={1700} height={900} fill="#4a3488" {...P} strokeWidth={15} /><PanalP x={280} y={1370} s={0.98} cinta="#ff8ac0" ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'o' : 'sonrisa'} /><PanalP x={800} y={1370} s={0.98} ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'o' : 'sonrisa'} /><EtiquetaO x={280 + k * 520} y={950 - al} s={1.35} r={Math.sin(f / 5) * 6} c="#ffd0e0">{cor}</EtiquetaO><EtiquetaO x={800 - k * 520} y={950 + al * 0.7} s={1.35} r={-Math.sin(f / 5) * 6} c="#c8f0ff">{q}</EtiquetaO></S>;
};
const P19: F = () => { // Eso sí: si tienes dolor fuerte,
  const f = useCurrentFrame(), z = f > 24, [dx] = shake(f, z ? 8 : 0);
  return <S d={70} s0={1} s1={1.16}><Recamara hora={4} camaY={1500}><g transform={`translate(${dx},0)`}><Persona r={RC} x={540} y={1090} s={1.12} cabeza={{ boca: z ? 'dientes' : 'plana', cejas: 'preocupado', mira: [0, z ? 0.9 : 0.1], sudor: z ? 1 : 0 }} brazoI={{ e: [-260, 200], m: [-70, 290], mano: 'abierta' }} brazoD={{ e: [260, 200], m: [70, 310], mano: 'abierta' }} />{z && <><circle cx={540} cy={1410} r={120 + Math.sin(f / 2) * 16} fill="#ff2a2a" opacity={0.4} /><RayoDolor x={300} y={1330} s={1.4} r={-20} /><RayoDolor x={790} y={1330} s={1.4} r={16} /></>}</g></Recamara></S>;
};
const P20: F = () => { // sangre,
  const f = useCurrentFrame();
  return <S d={20} s0={1.05} s1={1.16} c={['#e8f0f8', '#7a94b8']}><Rayos c="#fff" /><g transform={`translate(540,1110) scale(${2.9 * pop(f, 0)})`}><path d="M0,-150 C60,-56 110,10 110,66 A110,110 0 0 1 -110,66 C-110,10 -60,-56 0,-150 Z" fill="#e8203a" {...P} strokeWidth={7} /><path d="M-66,60 q0,46 34,62" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /><text y={98} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={140} fill="#fff">!</text></g></S>;
};
const P21: F = () => { // o bajas de peso sin razón,
  const f = useCurrentFrame(), k = ip(f, [8, 42], [0, 1]);
  return <S d={54} s0={1} s1={1.07} c={['#3aa89a', '#06302e']}><Rayos c="#b8fff0" /><Bascula x={540} y={1530} s={1.25} baja={k} /><g transform={`translate(540,0) scale(${1 - k * 0.14},1) translate(-540,0)`}><Pers r={RC} x={540} y={950} s={0.8} pantalon="#6a5a4a" cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0.9] }} {...pose('encoge', f)} /></g><Flechota x={900} y={1000} s={1.1 * pop(f, 12)} c="#ff5a4a" /></S>;
};
const P22: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={38}><Consultorio piso={1580}><Pers r={R.ramiro} x={770} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Pers r={RC} x={280} y={1120} s={0.95} pantalon="#6a5a4a" cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} mov={rebote(f, 1, 0.5)} /></Consultorio></S>;
};
const P23: F = () => { // Así que no, no huelen a rosas:
  const f = useCurrentFrame();
  return <S d={88} s0={1} s1={1.1}><Playa horizonte={1000}><rect x={-400} y={1330} width={1900} height={1200} fill="#5ab85a" {...P} strokeWidth={15} /><Persona r={RO} x={500} y={1110} s={1.05} cabeza={{ boca: f > 36 ? 'culpable' : 'sonrisa', cejas: f > 36 ? 'picaro' : 'arriba', dormido: f < 34, mira: [0.9, 0.2] }} brazoI={{ e: [-260, 190], m: [-190, 330], mano: 'abierta' }} brazoD={{ e: [270, 150], m: [240, 30], mano: 'abierta' }} />{[[90, 1400, 0.8], [290, 1480, 0.9], [640, 1500, 0.85], [980, 1420, 0.8]].map(([x, y, s], i) => <RosaP key={i} x={x} y={y} s={s} c={['#e8305a', '#ff8ac0', '#ffb03a', '#e8305a'][i]} ojos={f > 36 ? 'susto' : 'feliz'} boca={f > 36 ? 'o' : 'sonrisa'} />)}<NubeO x={860} y={960 + Math.sin(f / 6) * 12} s={0.95 * Math.max(0.01, pop(f, 30))} c={VERDE} acc="corona" /></Playa></S>;
};
const P24: F = () => { // tu nariz... te está haciendo trampa.
  const f = useCurrentFrame(), z = f > 40, [dx, dy] = shake(f, z && f < 54 ? 12 : 0);
  return <S d={120} s0={1.02} s1={1.12} c={['#2a8a5a', '#04200e']}><rect x={-400} y={-300} width={1900} height={2700} fill="#1a5a3e" />{[200, 540, 880].map((x) => <g key={x}><path d={`M${x},-300 L${x},470`} stroke={INK} strokeWidth={12} /></g>)}<path d="M380,470 L700,470 L1000,1500 L80,1500 Z" fill="#fff6b0" opacity={0.25} /><g transform={`translate(${dx},${dy})`}><NarizP x={540} y={1010} s={1.25} brazos="cartas" lentes patas={false} ojos="feliz" boca="grande" />{z && <g transform={`translate(${ip(f, [40, 52], [330, 170])},${ip(f, [40, 52], [1290, 1010])}) rotate(-18)`}><CartaN x={0} y={0} s={1.15} /></g>}{[-1, 0, 1].map((k) => <CartaN key={k} x={540 + k * 96} y={1290 + Math.abs(k) * 16} s={1.05} r={k * 13} palo="nariz" />)}</g><path d="M-200,1450 Q540,1330 1280,1450 L1280,2500 L-200,2500 Z" fill="#2fa86a" {...P} strokeWidth={17} /><path d="M-200,1500 Q540,1380 1280,1500" stroke="#c87a3a" strokeWidth={34} fill="none" /><NubeO x={900} y={870} s={0.68} c={VERDE} acc="corona" ojos={z ? 'susto' : 'normal'} boca={z ? 'o' : 'sonrisa'} mira={[-0.8, 0.5]} />{[[250, 1590, '#e8303a'], [330, 1610, '#3f7fe0'], [760, 1590, '#ffd23f'], [850, 1610, '#e8303a']].map(([x, y, c], i) => <g key={i}>{[0, 1, 2].map((j) => <ellipse key={j} cx={x as number} cy={(y as number) - j * 24} rx={58} ry={24} fill={c as string} {...P} strokeWidth={9} />)}</g>)}<Impacto x={220} y={1060} t={(f - 42) / 16} r={330} c="#fff27a" /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [70, P2, 'barrido'], [118, P3, 'destello'], [188, P4, 'empuje'], [264, P5, 'iris'], [324, P6, 'zoom'], [385, P7, 'zoom'], [449, P8, 'barrido'], [531, P9, 'empuje'], [596, P10, 'iris'],
  [627, P11, 'destello'], [708, P12, 'barrido'], [757, P13, 'zoom'], [797, P14, 'destello'], [843, P15, 'empuje'], [898, P16, 'barrido'], [950, P17, 'iris'], [986, P18, 'empuje'], [1044, P19, 'fundido'], [1115, P20, 'destello'],
  [1133, P21, 'barrido'], [1184, P22, 'empuje'], [1222, P23, 'iris'], [1310, P24, 'zoom'],
];
const CLAVES = ['gases', 'otros', 'favoritos', 'tres', 'costumbre', 'bacterias', 'cerebro', 'sabías', 'sorpresa', 'asco', 'seguridad', 'extraño', 'microbios', 'alarma', 'pañales', 'menos', 'bebé', 'etiquetas', 'dolor', 'sangre', 'peso', 'médico', 'rosas', 'trampa'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
