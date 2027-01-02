/**
 * ¿Por qué el estrés te quita las ganas? (2027-01-02). Protagonista: El Godín con Vale (y el tigre = el estrés, el cortisol con sirena, las hormonas del deseo, su cerebro, la Dra. Lupe).
 * Ciencia: el estrés distrae del deseo y el cortisol alto puede suprimir las hormonas que lo impulsan (Cleveland Clinic). Ver fuentes.md. Nada explícito: todo con metáforas.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { REPARTO, Realce, Persona, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon, CalleNavidad } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { Parque } from '../../lib/Escenas2';
import { Recamara, SalaControl, Comedor } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, HojaCal } from '../../lib/Piezas';
import { Cerebro } from '../../lib/Cuerpo';
import { Corazones, BurbujaSueno } from '../../lib/Utileria';
import { PiernasC, DefsFr } from '../../lib/Forro';
import { RosaP, DefsOl } from '../../lib/Olfato';
import { RinonReal, DefsE } from '../../lib/Espuma';
import { PedalG, DefsAc } from '../../lib/Acelera';
import { GlobitoD, DefsMr } from '../../lib/Montana';
import { Coche, DefsS } from '../../lib/Sidra';
import { PuertaSalida, DefsLb } from '../../lib/Labio';
import { DefsTr, CascoT } from '../../lib/Tropa';
import { DefsTi, TigreP, CortiP, DeseoP, Suprarrenal, AlarmaT, BarreraT, CerilloT, FrascoM } from '../../lib/Tigre';
import tiempos from './tiempos.json';

export const TOTAL = 1402;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, GO = REPARTO.oficinista, VA = REPARTO.deportista;
const VF = { ...VA, ropa: 'vestido' as const, color: '#c8305a', colorS: '#962044', color2: '#ffd23f', manga: 'ninguna' as const, extras: ['aros', 'collar'] as typeof VA.extras };
const PJ = { ...GO, ropa: 'playera' as const, color: '#6a8ae0', colorS: '#4a68b8', manga: 'corta' as const, extras: [] as typeof GO.extras };
const PV = { ...VA, ropa: 'playera' as const, color: '#f08ab8', colorS: '#c86490', manga: 'corta' as const, extras: [] as typeof VA.extras };
type F = () => React.ReactElement;
const D: React.FC = () => <><DefsFr /><DefsOl /><DefsE /><DefsAc /><DefsMr /><DefsS /><DefsLb /><DefsTr /><DefsTi /></>;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode; fuera?: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children, fuera }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={1080} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };
const Num: React.FC<{ x?: number; y?: number; t: string; k?: number; c?: string; r?: number }> = ({ x = 0, y = 0, t, k = 110, c = '#ffd23f', r = 0 }) => <text transform={`translate(${x},${y}) rotate(${r})`} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Mesa: React.FC<{ y?: number }> = ({ y = 1430 }) => <><rect x={-200} y={y} width={1480} height={700} fill="#c83a4a" {...P} strokeWidth={15} /><path d={`M-200,${y} L1280,${y} L1280,${y + 70} ${Array.from({ length: 15 }).map((_, i) => `q-50,60 -100,0`).join(' ')} Z`} fill="#fff" {...P} strokeWidth={12} /></>;
const VelaM: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(), w = Math.sin(f / 3) * 5; return <g transform={`translate(${x},${y})`}><circle cy={-210} r={110} fill="#ffc83a" opacity={0.35} filter="url(#ti-bl)" /><rect x={-26} y={-150} width={52} height={150} rx={10} fill="#fff6e0" {...P} strokeWidth={10} /><path d={`M0,-154 Q-30,-180 ${w},-240 Q32,-180 0,-154 Z`} fill="#ffb02a" {...P} strokeWidth={9} /><rect x={-56} y={-14} width={112} height={24} rx={12} fill="#ffc83a" {...P} strokeWidth={10} /></g>; };

const P1: F = () => { // ¿Por qué el estrés
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [0, 26], [1040, 960])} s={ip(f, [0, 26], [1.05, 1.5])}><Oficina mesaY={1620}><Persona r={GO} x={540} y={1180} s={1.5} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, mira: [Math.sin(f / 3) * 0.4, 0], parpadea: false }} brazoI={{ e: [-270, 150], m: [-140, -210], mano: 'abierta' }} brazoD={{ e: [270, 150], m: [140, -210], mano: 'abierta' }} /></Oficina></Cam></Stage>;
};
const P2: F = () => { // te quita las ganas?
  const f = useCurrentFrame(), k = ip(f, [8, 22], [0, 1]);
  return <L tono="vino" d={40} s0={1.25} s1={1.05}><Rayos c="#ff9ac0" o={0.3 * (1 - k)} /><DeseoP x={540} y={1090} s={1.7} apaga={k} ojos={k > 0.5 ? 'susto' : 'feliz'} boca={k > 0.5 ? 'o' : 'grande'} />{f < 24 && f > 6 && <Impacto x={540} y={860} t={(f - 6) / 16} r={500} c="#8ad4ff" />}</L>;
};
const P3: F = () => { // Porque tu cerebro cree
  const f = useCurrentFrame();
  return <S d={46} s0={1} s1={1.16}><SalaControl modo={0}><g transform="translate(540,1010) scale(1.75)"><Cerebro ojos="susto" boca="o" mira={[Math.sin(f / 3), 0]} audifonos /></g></SalaControl></S>;
};
const P4: F = () => { // que te persigue un tigre.
  const f = useCurrentFrame(), [dx, dy] = shake(f, 5), b = Math.abs(Math.sin(f / 3.2)) * 34;
  return <S d={46} s0={1.02} s1={1.1}><CalleNavidad suelo={1480}><g transform={`translate(${dx},${dy})`}><TigreP x={560} y={ip(f, [0, 30], [960, 860])} s={ip(f, [0, 34], [0.85, 1.12])} pose="ataca" ruge={0.8 + 0.2 * Math.sin(f / 3)} mira={[0, 0.8]} /><g transform={`translate(0,${-b})`}><PiernasC x={540} y={1700} s={0.9} vel={1.5} c="#2a3a6a" zapato="#2a2a36" /><Persona r={GO} x={540} y={1385} s={0.8} cabeza={{ boca: 'abierta', cejas: 'preocupado', sudor: 1, mira: [0, 0.2], parpadea: false }} brazoI={{ e: [-260, 20], m: [-300, -180 + b * 2], mano: 'abierta' }} brazoD={{ e: [260, 20], m: [300, -120 - b * 2], mano: 'abierta' }} /></g></g></CalleNavidad></S>;
};
const P5: F = () => { // Y con un tigre atrás,
  const f = useCurrentFrame(), k = ip(f, [6, 26], [0, 1]);
  return <S d={46} s0={1} s1={1.07}><Comedor mesaY={1430} hora={2}><TigreP x={540} y={1160 - k * 365} s={1.05} pose="asoma" mira={[0, 1]} /><Persona r={GO} x={250} y={1230} s={0.98} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0.7, -0.8], parpadea: false }} /><Persona r={VF} x={830} y={1230} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0] }} /></Comedor><Mesa /><VelaM x={540} y={1440} /></S>;
};
const P6: F = () => { // nadie se pone romántico.
  const f = useCurrentFrame(), [dx] = shake(f, 5);
  return <S d={62} s0={1} s1={1.1} cx={540}><Comedor mesaY={1430} hora={2}><TigreP x={250} y={690} s={0.62} pose="asoma" mira={[0, 1]} ruge={f > 30 ? 0.6 : 0} /><Persona r={GO} x={280 + dx} y={1230} s={1.05} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0, -0.9], parpadea: false }} brazoI={{ e: [-220, 200], m: [-120, 60], mano: 'puño' }} brazoD={{ e: [220, 200], m: [120, 60], mano: 'puño' }} /><Persona r={VF} x={820} y={1230} s={1.05} cabeza={{ boca: f > 34 ? 'triste' : 'sonrisa', cejas: f > 34 ? 'preocupado' : 'arriba', mira: [-0.9, 0] }} brazoI={{ e: [-210, 150], m: [-250, -20], mano: 'puño' }} /><RosaP x={560} y={1120} s={0.7} r={f > 34 ? 26 : 0} cara ojos={f > 34 ? 'sueño' : 'feliz'} boca={f > 34 ? 'triste' : 'sonrisa'} /></Comedor><Mesa /></S>;
};
const P7: F = () => { // Para tu cuerpo,
  const f = useCurrentFrame();
  return <L tono="noche" d={34} s0={1} s1={1.1}><g transform="translate(540,1235) scale(0.84)"><path d="M0,-740 Q-126,-740 -126,-590 Q-122,-480 -58,-440 L-62,-376 Q-280,-350 -300,-230 L-340,220 Q-300,250 -262,220 L-214,-120 Q-190,60 -232,220 Q-280,420 -250,640 L250,640 Q280,420 232,220 Q190,60 214,-120 L262,220 Q300,250 340,220 L300,-230 Q280,-350 62,-376 L58,-440 Q122,-480 126,-590 Q126,-740 0,-740 Z" fill="#5a6ae0" {...P} strokeWidth={17} /><g transform="translate(0,-610) scale(0.44)"><Cerebro ojos="susto" boca="o" /></g><DeseoP x={0} y={-130} s={0.62} patas={false} ojos="susto" boca="o" /><RinonReal x={-96} y={200} s={0.26} volteado ojos="susto" boca="o" /><RinonReal x={96} y={200} s={0.26} ojos="susto" boca="o" /></g>{[0, 1].map((i) => <circle key={i} cx={540} cy={1080} r={300 + ((f * 14 + i * 180) % 360)} fill="none" stroke="#ff6a5a" strokeWidth={16} opacity={1 - ((f * 14 + i * 180) % 360) / 360} />)}</L>;
};
const P8: F = () => { // las deudas, el jefe y el tráfico
  const f = useCurrentFrame(), B = [[0, '#e8a02a'], [24, '#3a6ab8'], [40, '#c8404a']] as const;
  return <S d={70} s0={1} s1={1.04} c={['#4a2a6a', '#140a2a']}>{B.map(([t, c], i) => { const k = pop(f, t, 14, 220), y = 690 + i * 360; return <g key={i} transform={`translate(${(1 - k) * (i % 2 ? 1200 : -1200)},0)`}><defs><clipPath id={`pn${i}`}><rect x={70} y={y - 165} width={940} height={330} rx={44} /></clipPath></defs><rect x={70} y={y - 165} width={940} height={330} rx={44} fill={c} /><g clipPath={`url(#pn${i})`}>{i === 0 && <><TigreP x={330} y={y - 10} s={0.52} />{[0, 1, 2].map((n) => <Num key={n} x={620 + n * 130} y={y + 40 + Math.sin(f / 4 + n) * 24} t="$" k={190} c="#fff27a" r={-10 + n * 10} />)}</>}{i === 1 && <><TigreP x={740} y={y - 40} s={0.5} acc="corbata" ruge={0.9} /><Persona r={GO} x={300} y={y + 110} s={0.62} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.9, 0], sudor: 1 }} /></>}{i === 2 && <>{[0, 1, 2].map((n) => <Coche key={n} x={230 + n * 320 + Math.sin(f / 2 + n) * 5} y={y + 60} s={0.42} ojos="enojo" boca="grande" />)}<TigreP x={550} y={y - 60} s={0.34} acc="casco" ruge={0.8} /></>}</g><rect x={70} y={y - 165} width={940} height={330} rx={44} fill="none" {...P} strokeWidth={17} /></g>; })}</S>;
};
const P9: F = () => { // son eso: peligro.
  const f = useCurrentFrame(), k = f >= 24 ? pop(f, 24, 9, 200) : 0, [dx, dy] = shake(f, f > 24 ? 9 : 0);
  return <S d={58} s0={1} s1={1.1} c={['#e8303a', '#2a0408']}><Rayos c="#ffd23f" o={0.35} /><g transform={`translate(${dx},${dy})`}><g transform={`translate(540,1090) scale(${0.8 + k * 0.45})`}><path d="M0,-420 L440,340 Q450,400 390,400 L-390,400 Q-450,400 -440,340 Z" fill="#ffd23f" stroke={INK} strokeWidth={40} strokeLinejoin="round" /><TigreP x={0} y={130} s={0.74} pose="asoma" ruge={k} /></g></g>{k > 0 && <Impacto x={540} y={1100} t={(f - 24) / 16} r={680} c="#fff27a" />}</S>;
};
const P10: F = () => { // Entonces suelta cortisol,
  const f = useCurrentFrame();
  return <L tono="petroleo" d={56} s0={1.18} s1={1} fuera={<><Callout x={790} y={790} tx={650} ty={590} t="Glándula suprarrenal" s={1.25} o={lin(f, [6, 12], [0, 1])} /><Callout x={800} y={1400} tx={700} ty={1640} t="Riñón" s={1.4} o={lin(f, [12, 18], [0, 1])} /></>}>{[[270, -1], [810, 1]].map(([x, g]) => <g key={x}><RinonReal x={x} y={1210} s={0.78} volteado={g > 0} entero ojos="normal" boca="o" /><Suprarrenal x={x - g * 10} y={950} s={1} r={g * 10} aprieta={1} /></g>)}{[0, 1, 2, 3].map((i) => { const p = lin(f, [14 + i * 8, 44 + i * 8], [0, 1]), g = i % 2 ? 1 : -1; return p > 0 && p < 1 ? <CortiP key={i} x={540 + g * (240 - p * 190)} y={900 + p * p * 700 - Math.sin(p * 3.1) * 90} s={0.3 + p * 0.14} patas={false} on={false} seed={i} /> : null; })}</L>;
};
const P11: F = () => { // la hormona de la alarma.
  const f = useCurrentFrame(), [dx] = shake(f, 4);
  return <S d={54} s0={1} s1={1.1} c={['#c83a2a', '#2a0608']}><Rayos c="#ffb03a" o={0.3} /><CortiP x={540 + dx} y={1130} s={1.65} /></S>;
};
const P12: F = () => { // Si suena un ratito,
  const f = useCurrentFrame();
  return <S d={38}><Recamara hora={0} camaY={2400}><rect x={150} y={1440} width={780} height={900} rx={24} fill="#8a4a2a" {...P} strokeWidth={16} /><rect x={110} y={1390} width={860} height={76} rx={20} fill="#b06a3a" {...P} strokeWidth={14} /><AlarmaT x={540} y={1120} s={1.15} on={f < 26 ? 1 : 0} hora={lin(f, [0, 26], [0.01, 0.12])} ojos={f < 26 ? 'susto' : 'feliz'} boca={f < 26 ? 'grande' : 'sonrisa'} /></Recamara></S>;
};
const P13: F = () => { // no pasa nada.
  const f = useCurrentFrame();
  return <S d={34}><Parque camino={1640}><Pers r={GO} x={540} y={1090} s={1.12} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose('pulgar', f)} mov={rebote(f, 1, 0.4)} /></Parque></S>;
};
const P14: F = () => { // Pero si suena por semanas,
  const f = useCurrentFrame();
  return <S d={54} s0={1} s1={1.12} c={['#8a2ab8', '#1a0630']}><Rayos c="#ff8a8a" o={0.25} />{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 2.2 + i * 17) % 100) / 100; return <HojaCal key={i} x={180 + ((i * 313) % 760) + Math.sin(f / 7 + i) * 30} y={480 + p * 1250} s={0.95} r={(p - 0.5) * 90 * (i % 2 ? 1 : -1)} c={['#e8453a', '#3f7fe0', '#2fa86a'][i % 3]}><path d="M-60,0 L60,0 M-60,44 L60,44 M-60,88 L20,88" stroke="#a8b4cc" strokeWidth={16} strokeLinecap="round" /></HojaCal>; })}<AlarmaT x={540} y={1120} s={1.35} on={1.4} hora={f / 20} ojos="enojo" boca="grande" /></S>;
};
const P15: F = () => { // el cortisol puede frenar
  const f = useCurrentFrame(), k = ip(f, [16, 28], [0, 1]), [dx] = shake(f, f > 24 ? 5 : 0);
  return <S d={48} s0={1} s1={1.1} c={['#e87a2a', '#3a0e06']}><Rayos c="#ffe27a" /><PedalG x={540 + dx} y={1370} s={1.15} pisa={k} tipo="freno" ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'o' : 'plana'} /><CortiP x={540 + dx} y={710 + k * 115 - (1 - k) * 60} s={0.9} /></S>;
};
const P16: F = () => { // las hormonas del deseo.
  const f = useCurrentFrame(), b = ip(f, [6, 20], [0, 1]), a = ip(f, [20, 36], [0, 1]);
  return <L tono="vino" d={58} s0={1} s1={1.06}><rect x={-400} y={1450} width={1900} height={1000} fill="#5a1a4a" {...P} strokeWidth={15} />{[0, 1, 2].map((i) => <DeseoP key={i} x={150 + i * 235 + Math.min(f, 18) * 1.5} y={[1215, 1180, 1225][i]} s={0.72} seed={i} apaga={Math.max(0, Math.min(1, a * 1.6 - (2 - i) * 0.25))} mira={[1, 0]} />)}<BarreraT x={800} y={1560} baja={b} w={720} /><CortiP x={925} y={1230} s={0.72} brazos="alto" on={false} ojos="enojo" boca="plana" /></L>;
};
const P17: F = () => { // Además, tu mente está haciendo cuentas,
  const f = useCurrentFrame(), N = ['$', '+', '8', '−', '$', '5', '×', '9', '$', '%'];
  return <S d={76} s0={1} s1={1.1} c={['#2a7a9a', '#06202e']}>{N.map((t, i) => { const a = (i / N.length) * 6.283 + f / 30; return <Num key={i} x={540 + Math.cos(a) * 420} y={1120 + Math.sin(a) * 440} t={t} k={130} c={['#ffd23f', '#fff', '#ff8a8a'][i % 3]} r={Math.sin(f / 6 + i) * 14} />; })}<g transform="translate(540,1000) scale(1.5)"><Cerebro ojos="susto" boca="o" mira={[0, 0.9]} /></g><g transform={`translate(540,1370) rotate(${Math.sin(f / 4) * 3})`}><rect x={-170} y={-150} width={340} height={350} rx={34} fill="#3a4260" {...P} strokeWidth={15} /><rect x={-136} y={-118} width={272} height={84} rx={14} fill="#b8f0b0" {...P} strokeWidth={10} /><text x={120} y={-54} textAnchor="end" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={60} fill="#1a3a1a">{String((f * 137) % 99999)}</text>{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-136 + (i % 4) * 72} y={-10 + Math.floor(i / 4) * 64} width={54} height={48} rx={12} fill={Math.floor(f / 3) % 12 === i ? '#fff27a' : i % 4 === 3 ? '#ff9a3a' : '#e8ecf6'} {...P} strokeWidth={8} />)}</g></S>;
};
const P18: F = () => { // no pensando en tu pareja.
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.06}><Sala piso={1560}><Sillon x={540} y={1110} w={1040} c="#3f7a8a" /><Persona r={PV} x={800} y={1180} s={1.02} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [-0.9, 0] }} {...pose('cruzados', f)} /><Persona r={PJ} x={290} y={1180} s={1.02} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-0.5, -0.9] }} {...pose('piensa', f)} /><BurbujaSueno x={560} y={640} s={0.95 * pop(f, 4)} desdeX={380} desdeY={860}><Num x={0} y={50} t="$ $ $" k={130} c="#e8303a" /></BurbujaSueno></Sala></S>;
};
const P19: F = () => { // Muchas veces no es falta de amor:
  const f = useCurrentFrame();
  return <S d={66} s0={1} s1={1.1}><Parque camino={1640}><Pers r={VA} x={735} y={1110} s={1.02} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0] }} /><Pers r={GO} x={345} y={1110} s={1.02} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0] }} /><DeseoP x={540} y={1030 + Math.sin(f / 5) * 16} s={0.56 * pop(f, 8)} patas={false} /><Corazones x={540} y={820} n={6} /></Parque></S>;
};
const P20: F = () => { // es modo supervivencia.
  const f = useCurrentFrame(), x = Math.sin(f / 8) * 200;
  return <S d={60} s0={1} s1={1.1} c={['#4a6a3a', '#0a160a']}><Rayos c="#d8ff8a" o={0.16} /><g transform={`translate(${540 + x},850)`}><TigreP x={0} y={0} s={0.72} pose="asoma" mira={[-x / 250, 1]} /></g><Persona r={{ ...GO, color: '#8a9a6a', colorS: '#6a7a4a' }} x={540} y={1330} s={1.2} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [x / 220, -0.9], parpadea: false }} /><CascoT x={540} y={965} s={1.16} />{[-1, 0, 1].map((r) => Array.from({ length: 6 }).map((_, i) => <g key={r + '' + i} transform={`translate(${-40 + i * 232 + Math.abs(r) * 116},${1660 - r * 110})`}><ellipse rx={132} ry={72} fill={(i + r + 2) % 2 ? '#c8a468' : '#dcbc84'} {...P} strokeWidth={14} /><path d="M-70,-30 Q-20,-46 40,-40" stroke="#fff" strokeOpacity={0.6} strokeWidth={12} fill="none" strokeLinecap="round" /></g>))}</S>;
};
const P21: F = () => { // Dormir bien,
  const f = useCurrentFrame();
  return <S d={34} s0={1.02} s1={1.1}><Recamara hora={2} camaY={1500}><Persona r={PJ} x={540} y={1210} s={1.35} cabeza={{ boca: 'sonrisa', dormido: true }} /><path d="M-300,1470 Q540,1380 1400,1470 L1400,2400 L-300,2400 Z" fill="#5a6ae0" {...P} strokeWidth={16} /><path d="M-300,1480 Q540,1390 1400,1480 L1400,1560 Q540,1470 -300,1560 Z" fill="#dfe6ff" {...P} strokeWidth={13} /></Recamara><Zzz x={800} y={820} s={2.3} /></S>;
};
const P22: F = () => { // moverte
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 3.2)) * 30;
  return <S d={30}><Parque camino={1560}><g transform={`translate(0,${-b})`}><PiernasC x={540} y={1500} s={1.15} vel={1.3} c="#3a4ab8" /><Persona r={{ ...PJ, extras: ['smartwatch'] }} x={540} y={1100} s={1.08} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [0, 0] }} brazoI={{ e: [-230, 150], m: [-120, 40 + b * 3], mano: 'puño' }} brazoD={{ e: [230, 150], m: [120, 130 - b * 3], mano: 'puño' }} /></g></Parque></S>;
};
const P23: F = () => { // y hablarlo en pareja puede ayudar.
  const f = useCurrentFrame();
  return <S d={68} s0={1} s1={1.06}><Sala piso={1560}><Sillon x={540} y={1160} w={1040} c="#c8704a" /><Persona r={PJ} x={290} y={1230} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0] }} brazoD={{ e: [230, 180], m: [250, 50], mano: 'abierta' }} /><Persona r={PV} x={790} y={1230} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0] }} brazoI={{ e: [-230, 190], m: [-180, 60], mano: 'abierta' }} /><GlobitoD x={330} y={700} s={0.92 * pop(f, 6)} lado={-1}><g transform="translate(0,-10) scale(0.3)"><TigreP x={0} y={0} pose="asoma" ojos="normal" /></g></GlobitoD><GlobitoD x={760} y={700} s={0.92 * pop(f, 26)} lado={1}><g transform="translate(0,-6) scale(0.44)"><DeseoP x={0} y={20} patas={false} /></g></GlobitoD></Sala></S>;
};
const P24: F = () => { // Si dura meses,
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.05} c={['#3f7fe0', '#0a1440']}><Rayos />{Array.from({ length: 6 }).map((_, i) => <HojaCal key={i} x={245 + (i % 3) * 295} y={i < 3 ? 900 : 1300} s={1.08 * pop(f, i * 4)} r={i % 2 ? 4 : -4} c={['#e8453a', '#ff9a3a', '#2fa86a'][i % 3]}><g transform="translate(0,36) scale(0.24)"><DeseoP x={0} y={-30} apaga={1} patas={false} seed={i} /></g></HojaCal>)}</S>;
};
const P25: F = () => { // o empezó con una medicina nueva,
  const f = useCurrentFrame();
  return <S d={60} s0={1} s1={1.14} c={['#2fa88a', '#062a28']}><Rayos /><FrascoM x={540} y={1120} s={1.5 * pop(f, 0, 14)} ojos={f > 26 ? 'susto' : 'normal'} boca="o" mira={[0, 0]} /></S>;
};
const P26: F = () => { // coméntalo con tu médico.
  const f = useCurrentFrame();
  return <S d={50}><Consultorio piso={1580}><Pers r={R.doctora} x={775} y={1100} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0] }} {...pose('ok', f)} /><Pers r={GO} x={290} y={1100} s={0.98} cabeza={{ boca: 'sonrisa', mira: [0.9, 0] }} /></Consultorio></S>;
};
const P27: F = () => { // Porque para encender la chispa...
  const f = useCurrentFrame(), k = ip(f, [30, 42], [0, 1]), ap = f < 32 ? 1 : 1 - k;
  return <S d={62} s0={1} s1={1.12} c={['#8a2a6a', '#1a0620']}><Rayos c="#ffb03a" o={0.12 + k * 0.25} /><DeseoP x={400} y={1210} s={1.35} apaga={ap} mira={[0.8, -0.6]} ojos={ap > 0.5 ? 'normal' : 'feliz'} /><CerilloT x={ip(f, [0, 26], [1100, 560])} y={960 - (f > 44 ? (f - 44) * 3 : 0)} s={0.95} r={-36} prende={pop(f, 8)} />{k > 0 && <Impacto x={400} y={980} t={(f - 32) / 14} r={420} c="#fff27a" />}</S>;
};
const P28: F = () => { // primero hay que sacar al tigre del cuarto.
  const f = useCurrentFrame(), k = lin(f, [22, 74], [0, 1]), fin = f > 82;
  return <S d={126} s0={1} s1={1.05}><Recamara hora={2} camaY={2400}><PuertaSalida x={820} y={1560} s={1.02} abre={fin ? 0 : 0.95} />{!fin && <g transform={`translate(${ip(f, [22, 78], [500, 860])},${1000 - Math.abs(Math.sin(f / 5)) * 18 * (k > 0 ? 1 : 0)}) scale(${0.86 - k * 0.28})`}><TigreP x={0} y={0} acc="maleta" ojos={k > 0 ? 'susto' : 'feliz'} mira={[k > 0 ? -0.6 : 0, 0]} /></g>}</Recamara><g transform={`translate(${ip(f, [14, 40, 76, 92], [-40, 0, 130, 60])},0)`}><Pers r={PJ} x={230} y={1130} s={1.02} cabeza={{ boca: fin ? 'sonrisa' : 'dientes', cejas: fin ? 'arriba' : 'enojo', mira: [fin ? 0 : 0.9, 0], parpadea: false }} {...(fin ? pose('pulgar', f) : { brazoI: { e: [-120, 210], m: [140, 150], mano: 'abierta' as const }, brazoD: { e: [230, 110], m: [330, 20], mano: 'abierta' as const } })} /></g>{fin && <><Pers r={PV} x={800} y={1130} s={1.02} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.7, 0] }} {...pose('jarras', f)} /><DeseoP x={545} y={800} s={0.72 * pop(f, 88)} patas={false} /><Corazones x={545} y={700} n={6} /></>}{f > 80 && <Impacto x={820} y={1200} t={(f - 80) / 16} r={460} c="#fff" />}</S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [26, P2, 'zoom'], [63, P3, 'zoom'], [103, P4, 'barrido'], [143, P5, 'fundido'], [185, P6, 'zoom'], [245, P7, 'iris'], [274, P8, 'barrido'], [338, P9, 'destello'], [397, P10, 'zoom'],
  [450, P11, 'destello'], [501, P12, 'barrido'], [537, P13, 'iris'], [568, P14, 'destello'], [619, P15, 'empuje'], [665, P16, 'zoom'], [716, P17, 'iris'], [790, P18, 'barrido'], [840, P19, 'fundido'], [905, P20, 'destello'],
  [962, P21, 'fundido'], [992, P22, 'barrido'], [1011, P23, 'empuje'], [1079, P24, 'iris'], [1113, P25, 'barrido'], [1170, P26, 'iris'], [1217, P27, 'zoom'], [1276, P28, 'fundido'],
];
const CLAVES = ['estrés', 'ganas', 'cerebro', 'tigre', 'romántico', 'deudas', 'jefe', 'tráfico', 'peligro', 'cortisol', 'alarma', 'ratito', 'semanas', 'frenar', 'deseo', 'cuentas', 'amor', 'supervivencia', 'dormir', 'moverte', 'hablarlo', 'meses', 'medicina', 'médico', 'chispa'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
