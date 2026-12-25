/**
 * ¿Por qué el café te manda al baño? (2026-12-25, segunda tanda). Protagonista: El Godín. Con la Dra. Lupe, Ximena, el Dr. Ramiro y Vale.
 * Ciencia: Brown 1990 (Gut): 29 % de 99 lo notaba; en 14 personas el colon se movió a los 4 min, también con descafeinado; gastrina. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Consultorio, CalleNavidad } from '../../lib/Invierno';
import { Oficina, SalaJuntas, Cocina, Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { Recamara, Comedor, Reloj } from '../../lib/Escenarios';
import { Bano, Lupa } from '../../lib/Escenas2';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { FondoTejido, ColonMarco } from '../../lib/Vientre';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, GloboRojo, camViaje } from '../../lib/Anatomia';
import { Pers, Tubo } from '../../lib/Piezas';
import { Tache, Palomita } from '../../lib/Cancer';
import { Crono } from '../../lib/Reflujo';
import { DefsC, Taza, Timbre, PuertaColon, BarrigaReal, CelulaG, Gastrina, Cafeina, GraficaColon, Bascula, Casco } from '../../lib/Cafe';
import tiempos from './tiempos.json';

export const TOTAL = 1410;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GOD = REPARTO.oficinista, LUPE = REPARTO.doctora, RAM = REPARTO.ramiro;
const GODP: Rasgos = { ...GOD, ropa: 'playera', color: '#8ab8f0', colorS: '#6a98d0', manga: 'larga', extras: [] };
const XIM = REPARTO.ximena;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Colonito: React.FC<{ x: number; y: number; s?: number; ojos?: any; boca?: any; casco?: boolean; mira?: [number, number] }> = ({ x, y, s = 1, ojos = 'susto', boca = 'o', casco = false, mira = [0, 0] }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Tubo d="M-150,330 L-150,-40 Q-150,-150 -30,-150 L30,-150 Q150,-150 150,-40 L150,330" w={120} c="#f0805e" />{[-60, 60, 180].map((k) => [-1, 1].map((g) => <path key={k + '-' + g} d={`M${g * 150 - 58},${k} q58,26 116,0`} fill="none" stroke="#b8402e" strokeWidth={11} strokeLinecap="round" />))}<Ojitos y={-160} sep={58} r={46} tipo={ojos} mira={mira} piel="#f0805e" /><Boquita y={-92} tipo={boca} w={40} />{casco && <Casco x={0} y={-236} s={1.25} />}</g>
);

const P1: React.FC = () => { // ¿Por qué el café te manda al baño?
  const f = useCurrentFrame(), g = f > 15, [dx, dy] = g ? shake(f, 5 * Math.exp(-(f - 15) / 7)) : [0, 0];
  return <Stage bokeh={false}><DefsC /><Cam cx={540 + dx} cy={ip(f, [0, 8, 24, 36], [990, 1060, 1060, 1440]) + dy} s={ip(f, [0, 8, 24, 36], [1.7, 1.12, 1.15, 2.3])}><Oficina mesaY={2300} vapor={false}><Persona r={GOD} x={540} y={1180} s={1.15} mov={g ? susto(f, 15) : undefined} cabeza={g ? { boca: 'ondulada', cejas: 'preocupado', sudor: 1, mira: [0, 0.7], parpadea: false } : { boca: 'sonrisa', cejas: 'arriba', mira: [0.6, 0.5] }} brazoI={g ? { e: [-250, 210], m: [-70, 270], mano: 'abierta', rot: 60 } : { e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [270, 170], m: [215, -10], mano: 'puño' }} /><Taza x={795} y={1130} s={0.62} ojos={g ? 'enojo' : 'feliz'} boca="grande" mira={[-0.8, 0.3]} /></Oficina>{g && [0, 1, 2].map((k) => { const p = ((f - 15 + k * 8) % 24) / 24; return <circle key={k} cx={540} cy={1440} r={60 + p * 190} fill="none" stroke="#fff27a" strokeWidth={22 * (1 - p)} opacity={1 - p} />; })}{f > 25 && <g transform={`translate(540,1440) scale(${pop(f, 25)})`}><circle r={190} fill="#8a2a52" {...P} strokeWidth={10} /><circle r={176} fill="none" stroke="#fff27a" strokeWidth={8} /><Colonito x={0} y={-10} s={0.5} /></g>}</Cam></Stage>;
};
const P2: React.FC = () => { // Porque le toca el timbre a tu intestino…
  const f = useCurrentFrame(), a = f % 20 > 8 ? 1 : 0, [dx, dy] = a ? shake(f, 5) : [0, 0];
  return <Stage bokeh={false}><DefsC /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 12, 70], [1.5, 1, 1.1])}><FondoTejido /><rect x={-400} y={1530} width={1880} height={900} fill="#a83a58" {...P} strokeWidth={12} /><PuertaColon x={350} y={1130} s={0.95} /><T x={350} y={1450} t="INTESTINO" k={54} /><Timbre x={700} y={1080} s={0.82} aprieta={a} /><path d={`M880,1300 Q800,1230 ${716 - a * 6},1092`} fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" /><path d={`M880,1300 Q800,1230 ${716 - a * 6},1092`} fill="none" stroke="#ffd23f" strokeWidth={28} strokeLinecap="round" /><Taza x={850} y={1330} s={0.74} ojos="feliz" boca="grande" mira={[-0.9, -0.4]} patas /></Cam></Stage>;
};
const P3: React.FC = () => { // antes de llegar.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 43], [1.02, 1.12])}><FondoTejido /><path d="M900,640 Q1020,760 860,900 Q720,1040 900,1240 Q1000,1400 820,2100 L1500,2100 L1500,600 Z" fill="#c84a68" {...P} strokeWidth={11} /><rect x={-400} y={1530} width={1880} height={900} fill="#a83a58" {...P} strokeWidth={12} /><PuertaColon x={390} y={1130} s={1} abre={ip(f, [2, 11], [0, 1])}><Colonito x={0} y={110} s={1} mira={[0.9, -0.6]} /></PuertaColon><Taza x={850} y={760 + Math.sin(f / 3) * 5} s={0.36} patas /><T x={690} y={1010} t="?" k={150 * pop(f, 12)} c="#ffd23f" /></Cam></Stage>;
};
const P4: React.FC = () => { // Das el primer trago.
  const f = useCurrentFrame(), k = ip(f, [2, 13], [0, 1]);
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1010} s={ip(f, [0, 46], [1.12, 1.32])}><Cocina barraY={1560}><Persona r={GODP} x={540} y={1200} s={1.18} cabeza={{ boca: 'o', cejas: 'arriba', dormido: k > 0.7, rubor: 1 }} brazoI={{ e: [-280, 150], m: [ip(f, [2, 13], [-200, -110]), ip(f, [2, 13], [160, -40])], mano: 'puño' }} brazoD={{ e: [280, 150], m: [ip(f, [2, 13], [200, 110]), ip(f, [2, 13], [160, -40])], mano: 'puño' }} /><Taza x={540} y={1370 - k * 240} s={0.62} r={-6 * k} ojos="feliz" boca="sonrisa" /></Cocina></Cam></Stage>;
};
const P5: React.FC = () => { // El café apenas va en tu estómago,
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsC /><Cam {...camViaje(f, [[0, 540, 640, 1.7], [20, 560, 800, 1.5], [62, 570, 860, 1.3]])}><BarrigaReal nivel={ip(f, [18, 60], [0.12, 0.62])} gota={f < 40 ? (f % 20) / 20 : -1} ojosC="cerrados" /></Cam><Callout x={560} y={925} tx={420} ty={820} t="Estómago" s={1.7} o={lin(f, [26, 32], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // y en cuatro minutos
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1.02, 1.12])}><Crono x={540} y={1010} s={1.75} n={Math.min(4, Math.floor(f / 6) + 1)} p={ip(f, [0, 24], [0, 0.27])} c="#ff8a3c" /><T x={540} y={1500} t="minutos" k={110} c="#ffd23f" /><Taza x={880} y={1390} s={0.45} /></Cam></LaminaDoc>;
};
const P7: React.FC = () => { // tu colon ya puede estar moviéndose.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsC /><Cam {...camViaje(f, [[0, 540, 1240, 1.5], [14, 540, 1130, 1], [62, 540, 1120, 1.06]])}><g transform="translate(0,30)"><ColonMarco onda={(f % 40) / 40} ojos="susto" boca="o" /></g>{[0, 1, 2].map((i) => { const p = ((f + i * 10) % 30) / 30; return <path key={i} d={`M${440 + p * 120},${960 + i * 170} l60,50 l-60,50`} fill="none" stroke="#fff27a" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(p * Math.PI)} />; })}</Cam><Callout x={210} y={1240} tx={330} ty={1330} t="Colon" s={2} o={lin(f, [16, 22], [0, 1])} /></LaminaDoc>;
};
const P8: React.FC = () => { // ¿Quién le avisó?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1030} s={ip(f, [0, 39], [1.05, 1.18])}><Laboratorio mesa={false}><Pers r={LUPE} x={500} y={1200} s={1.12} cabeza={{ boca: 'culpable', cejas: 'enojo', mira: [0.5, 0.2], parpadea: false }} brazoI={{ e: [-300, 170], m: [-178, 320], mano: 'puño' }} brazoD={{ e: [290, 170], m: [210, 10], mano: 'puño' }} /></Laboratorio><Lupa x={690 + Math.sin(f / 8) * 24} y={1000} s={1.25} /></Cam>{[0, 1].map((i) => <T key={i} x={[190, 890][i]} y={[760, 700][i]} t="?" k={170 * pop(f, 6 + i * 6)} c="#ffd23f" />)}</Stage>;
};
const P9: React.FC = () => { // El café ayuda a soltar gastrina,
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 14, 64], [2, 1, 1.07])}>{[-1, 1].map((g) => <g key={g} opacity={0.9}><path d={`M${540 + g * 610},640 Q${540 + g * 400},720 ${540 + g * 330},1000 Q${540 + g * 380},1300 ${540 + g * 640},1400 Z`} fill="#f0808a" {...P} strokeWidth={12} /><circle cx={540 + g * 490} cy={1050} r={56} fill="#a83a70" {...P} strokeWidth={8} /></g>)}<path d="M-60,560 Q270,640 540,570 T1140,580 L1140,430 L-60,430 Z" fill="url(#cf-ca)" {...P} strokeWidth={11} /><CelulaG x={540} y={1040} s={1.08} suelta={lin(f, [10, 20], [0, 1])} />{Array.from({ length: 6 }).map((_, i) => { const p = ((f + i * 8) % 40) / 40; return <circle key={i} cx={380 + i * 64} cy={580 + p * 80} r={14} fill="#8a4a22" stroke="#ffe0b8" strokeWidth={4} opacity={1 - p} />; })}</Cam><Callout x={640} y={1190} tx={640} ty={1560} t="Gastrina" s={1.9} o={lin(f, [36, 42], [0, 1])} /><Callout x={440} y={1010} tx={330} ty={820} t="Célula G" s={1.5} o={lin(f, [14, 20], [0, 1])} /></LaminaDoc>;
};
const P10: React.FC = () => { // una hormona que le dice al colon:
  const f = useCurrentFrame();
  return <Stage colores={['#e84a5a', '#5a0a20']} bokeh={false}><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 49], [1, 1.08])}><path d="M-200,470 Q300,560 540,500 T1300,540 L1300,300 L-200,300 Z M-200,1640 Q300,1560 640,1660 T1300,1600 L1300,2400 L-200,2400 Z" fill="#ff9a94" {...P} strokeWidth={16} />{Array.from({ length: 9 }).map((_, i) => <GloboRojo key={i} x={((rnd(i) * 1500 + f * (14 + rnd(i + 2) * 8)) % 1500) - 200} y={620 + rnd(i + 5) * 900} s={0.7 + rnd(i) * 0.5} />)}{[[260, 780, 0.8], [250, 1430, 0.7]].map(([x, y, s], i) => <Gastrina key={i} x={x + Math.sin(f / 9 + i) * 30} y={y} s={s} seed={i + 2} />)}<Gastrina x={ip(f, [0, 16], [100, 560])} y={1100} s={1.45} mega={1} /></Cam></Stage>;
};
const P11: React.FC = () => { // ¡a trabajar!
  const f = useCurrentFrame(), [dx, dy] = shake(f, 6);
  return <Stage colores={['#ffb03a', '#a83a1a']} bokeh={false}><DefsC />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1100 L420,-700 L660,-700 Z" fill="#fff" opacity={0.18} transform={`rotate(${i * 30 + f * 2},540,1100)`} />)}<Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 8, 33], [1.5, 1.05, 1.12])}><Colonito x={540} y={1330 - Math.abs(Math.sin(f / 3)) * 30} s={1.4} ojos="feliz" boca="grande" casco /><rect x={-200} y={1690} width={1500} height={300} fill="#5a3424" {...P} /><Gastrina x={150} y={1590} s={0.62} mega={1} /></Cam></Stage>;
};
const P12: React.FC = () => { // Y no es solo la cafeína:
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 45], [1, 1.08])}><Cafeina x={550} y={1070} s={1.28} r={Math.sin(f / 9) * 6} ojos="susto" boca="triste" /></Cam><Callout x={330} y={1220} tx={400} ty={1530} t="Cafeína" s={2} o={lin(f, [6, 12], [0, 1])} />{f > 26 && <Tache x={850} y={720} s={2.6 * pop(f, 26)} />}</LaminaDoc>;
};
const P13: React.FC = () => { // en un estudio pequeño,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1070} s={ip(f, [0, 36], [1.04, 1.12])}><Laboratorio mesa={false} /><rect x={40} y={600} width={1000} height={900} rx={60} fill="#fffaf0" {...P} strokeWidth={13} />{Array.from({ length: 14 }).map((_, i) => <g key={i} transform={`translate(${i < 7 ? 156 + i * 128 : 156 + (i - 7) * 128},${i < 7 ? 830 : 1090}) scale(${pop(f, i)})`}><path d="M-46,96 Q-46,30 0,30 Q46,30 46,96 Z" fill={['#3fa8e0', '#ff8a5a', '#7ed957', '#b88af0'][i % 4]} {...P} strokeWidth={7} /><circle cy={-14} r={44} fill={['#f1b38a', '#a8673f', '#f6d4bc', '#c8885a'][(i * 3) % 4]} {...P} strokeWidth={7} /><Ojitos y={-20} sep={17} r={11} tipo="normal" /><path d="M-10,8 q10,9 20,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>)}<T x={540} y={1390} t="14 personas" k={110} c="#ffd23f" /></Cam></Stage>;
};
const P14: React.FC = () => { // el descafeinado hizo lo mismo.
  const f = useCurrentFrame(), t = ip(f, [2, 34], [0.05, 1]);
  return <LaminaDoc tono="petroleo"><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 61], [1, 1.04])}><GraficaColon x={350} y={930} s={0.78} t={t} c="#f05a44" /><Taza x={150} y={820} s={0.52} /><GraficaColon x={350} y={1450} s={0.78} t={t} c="#2fae6a" /><Taza x={150} y={1340} s={0.52} descaf /></Cam>{f > 34 && <g transform={`translate(540,1080) scale(${pop(f, 34) * 0.75})`}><circle r={78} fill="#ffd23f" {...P} strokeWidth={10} /><path d="M-36,-16 L36,-16 M-36,18 L36,18" stroke={INK} strokeWidth={17} strokeLinecap="round" /></g>}</LaminaDoc>;
};
const P15: React.FC = () => { // Además, en la mañana
  const f = useCurrentFrame(), y = ip(f, [0, 36], [1240, 860]);
  return <Stage colores={['#ffc06a', '#e85a5a']} bokeh={false}><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1, 1.07])}><g transform={`translate(540,${y})`}>{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M-22,-250 L0,-330 L22,-250 Z" fill="#ffe23f" {...P} strokeWidth={8} transform={`rotate(${i * 25.7 + f})`} />)}<circle r={220} fill="#ffd23f" {...P} strokeWidth={13} /><path d="M-150,-80 Q-110,-160 -30,-176" fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" /><Ojitos y={-20} sep={76} r={54} tipo="feliz" piel="#ffd23f" /><Boquita y={74} tipo="grande" w={60} /></g><path d="M-200,1300 Q160,1130 520,1290 T1300,1240 L1300,2400 L-200,2400 Z" fill="#5ab86a" {...P} strokeWidth={13} /><path d="M-200,1520 Q260,1370 640,1500 T1300,1470 L1300,2400 L-200,2400 Z" fill="#3a8a52" {...P} strokeWidth={13} />{[150, 880].map((x, i) => <g key={x} transform={`translate(${x},${1330 + i * 20})`}><rect x={-100} y={-90} width={200} height={150} fill={i ? '#8a6ae0' : '#ff8a5a'} {...P} strokeWidth={9} /><path d="M-130,-86 L0,-190 L130,-86 Z" fill="#c0303a" {...P} strokeWidth={9} /><rect x={-34} y={-50} width={68} height={60} fill="#fff27a" {...P} strokeWidth={7} /></g>)}</Cam></Stage>;
};
const P16: React.FC = () => { // tu intestino ya se está despertando.
  const f = useCurrentFrame(), d = f > 34;
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1070} s={ip(f, [0, 65], [1.04, 1.18])}><Recamara tono={0.8} hora={0.15} camaY={1950} /><rect x={120} y={860} width={840} height={560} rx={70} fill="#8a5a3a" {...P} strokeWidth={13} /><rect x={270} y={1010} width={540} height={230} rx={90} fill="#fff" {...P} strokeWidth={11} /><Colonito x={540} y={1190 - (d ? 40 : 0) - Math.sin(f / 7) * 8} s={1.25} ojos={d ? 'sueño' : 'cerrados'} boca={d ? 'bostezo' : 'plana'} /><path d="M70,1400 Q300,1330 540,1390 T1010,1390 L1040,2300 L40,2300 Z" fill="#3f7fe0" {...P} strokeWidth={13} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={210 + i * 220} cy={1540 + (i % 2) * 60} r={38} fill="#ffd23f" opacity={0.9} {...P} strokeWidth={7} />)}</Cam></Stage>;
};
const P17: React.FC = () => { // El café es su segunda alarma.
  const f = useCurrentFrame(), [dx, dy] = shake(f, 9);
  return <Stage bokeh={false}><DefsC /><Cam cx={540 + dx} cy={1060 + dy} s={ip(f, [0, 10, 61], [1.4, 1.02, 1.1])}><Recamara tono={0.8} hora={0.15} camaY={1950} /><rect x={-300} y={1500} width={1700} height={900} fill="#8a5a3a" {...P} strokeWidth={13} /><Taza x={690} y={1300} s={1.25} alarma ojos="enojo" boca="grande" /><g transform="translate(200,1310)"><Reloj x={0} y={40} r={130} hora={7} ojos="sueño" /></g>{[-1, 1].map((g) => [0, 1, 2].map((k) => { const p = ((f + k * 6) % 18) / 18; return <path key={g + '-' + k} d={`M${690 + g * (240 + p * 110)},${940 - p * 30} q${g * 50},70 0,140`} fill="none" stroke="#fff27a" strokeWidth={20 * (1 - p) + 4} strokeLinecap="round" opacity={1 - p} />; }))}</Cam></Stage>;
};
const P18: React.FC = () => { // ¿A ti no te pasa?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1030} s={ip(f, [0, 36], [1.05, 1.2])}><Comedor mesaY={1540} hora={0.2}><Persona r={XIM} x={500} y={1190} s={1.12} cabeza={{ boca: 'culpable', cejas: 'arriba', mira: [0.6, 0.3] }} {...pose('encoge', f)} /></Comedor><Taza x={850} y={1450} s={0.62} ojos="normal" boca="plana" mira={[-0.8, -0.5]} /></Cam></Stage>;
};
const P19: React.FC = () => { // Tranquilo:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={990} s={ip(f, [0, 8, 25], [1.5, 1.2, 1.26])}><CalleNavidad suelo={1500}><Pers r={RAM} x={540} y={1190} s={1.12} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('pulgar', f)} /></CalleNavidad></Cam></Stage>;
};
const P20: React.FC = () => { // en una encuesta, solo tres de cada diez lo notaron.
  const f = useCurrentFrame(), C = ['#3fa8e0', '#7ed957', '#b88af0', '#ff8ac0'];
  return <LaminaDoc tono="noche"><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 92], [1, 1.05])}>{Array.from({ length: 10 }).map((_, i) => { const on = i < 3 && f > 34 + i * 6, x = 140 + (i % 5) * 200, y = i < 5 ? 830 : 1210; return <g key={i} transform={`translate(${x},${y - (on ? Math.abs(Math.sin(f / 3 + i)) * 24 : 0)}) scale(${pop(f, i * 2) * 1.12})`} opacity={i >= 3 && f > 40 ? 0.62 : 1}>{on && <circle cy={20} r={120} fill="#ffd23f" opacity={0.6} filter="url(#cf-bl)" />}<path d="M-72,150 Q-72,54 0,54 Q72,54 72,150 Z" fill={on ? '#ff8a3c' : C[i % 4]} {...P} strokeWidth={9} /><circle cy={-10} r={66} fill={['#f1b38a', '#a8673f', '#f6d4bc', '#c8885a', '#e8b890'][i % 5]} {...P} strokeWidth={9} /><path d="M-66,-20 Q-60,-86 0,-84 Q60,-86 66,-20 Q0,-54 -66,-20 Z" fill={['#2a1a14', '#7a3a1a', '#d8a03a', '#1d1416'][i % 4]} {...P} strokeWidth={7} /><Ojitos y={-8} sep={25} r={18} tipo={on ? 'susto' : 'feliz'} piel="#e8b890" /><Boquita y={32} tipo={on ? 'o' : 'sonrisa'} w={18} />{on && <Taza x={0} y={112} s={0.27} cara={false} />}</g>; })}<g transform={`scale(${pop(f, 52)})`} style={{ transformOrigin: '540px 1530px' }}><T x={540} y={1560} t="3 de 10" k={170} c="#ffd23f" /></g></Cam></LaminaDoc>;
};
const P21: React.FC = () => { // Pero si tienes diarrea por semanas,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1040} s={ip(f, [0, 60], [1.02, 1.14])}><Bano lavaboY={2300}><Pers pantalon="#3f5aa8" r={GODP} x={330} y={1200} s={1.02} mov={rebote(f, 1.5, 0.5)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, parpado: 0.35, mira: [0.6, 0.1] }} brazoI={{ e: [-230, 230], m: [-50, 280], mano: 'puño' }} brazoD={{ e: [230, 230], m: [50, 290], mano: 'puño' }} /><CalendarioPared x={800} y={960} s={1.25} cara mira={-1} hojas={f / 10} /></Bano></Cam></Stage>;
};
const P22: React.FC = () => { // sangre,
  const f = useCurrentFrame(), on = f % 10 < 6;
  return <Stage colores={['#c0202e', '#2a0410']} bokeh={false}><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 19], [1.25, 1.05])}><circle cx={540} cy={1080} r={430} fill="#ff5a5a" opacity={on ? 0.5 : 0.2} filter="url(#cf-bl)" /><path d="M540,640 C640,840 800,980 800,1170 A260,250 0 0 1 280,1170 C280,980 440,840 540,640 Z" fill="#f02a3a" {...P} strokeWidth={15} /><path d="M350,1160 Q356,1010 450,900" fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" opacity={0.75} /><Ojitos x={540} y={1110} sep={90} r={68} tipo="susto" piel="#f02a3a" /><Boquita x={540} y={1260} tipo="triste" w={76} /></Cam></Stage>;
};
const P23: React.FC = () => { // o bajas de peso sin querer,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [1.02, 1.1])}><Recamara tono={0.4} camaY={2100} hora={0.2} /><Bascula x={540} y={1590} s={1.15} baja={ip(f, [6, 46], [0, 1])} /><Pers pantalon="#3f5aa8" r={{ ...GODP, complexion: 'flaco' }} x={540} y={1040} s={0.82} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0.9], parpadea: false }} brazoI={{ e: [-230, 200], m: [-300, 330], mano: 'abierta' }} brazoD={{ e: [230, 200], m: [300, 330], mano: 'abierta' }} /><g transform={`translate(900,${900 + Math.sin(f / 3) * 20})`}><path d="M-36,-150 L36,-150 L36,20 L96,20 L0,140 L-96,20 L-36,20 Z" fill="#ff5a4a" {...P} strokeWidth={11} /></g></Cam></Stage>;
};
const P24: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1040} s={ip(f, [0, 33], [1.04, 1.14])}><Consultorio><Persona r={RAM} x={300} y={1180} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.1] }} brazoI={{ e: [-230, 200], m: [-180, 370] }} brazoD={{ e: [240, 160], m: [330, 90], mano: 'abierta', rot: 40 }} /><Persona r={GOD} x={820} y={1220} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [-0.8, 0] }} brazoI={{ e: [-220, 230], m: [-50, 280], mano: 'puño' }} brazoD={{ e: [220, 230], m: [60, 300], mano: 'puño' }} /><rect x={-400} y={1500} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={10} /></Consultorio><Palomita x={560} y={760} s={2 * pop(f, 8)} /></Cam></Stage>;
};
const P25: React.FC = () => { // Así que, si tienes junta a las nueve…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam {...camViaje(f, [[0, 540, 1090, 1], [34, 540, 1080, 1.02], [58, 230, 830, 1.75], [90, 230, 830, 1.8]])}><SalaJuntas><Reloj x={230} y={800} r={120} hora={9} /><Persona r={REPARTO.deportista} x={190} y={1250} s={0.68} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0.8, 0] }} /><Persona r={REPARTO.beto} x={880} y={1250} s={0.68} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-0.8, 0] }} /><Persona r={GOD} x={540} y={1210} s={0.82} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('saluda', f)} /></SalaJuntas></Cam></Stage>;
};
const P26: React.FC = () => { // no te tomes el café a las ocho cincuenta y cinco.
  const f = useCurrentFrame(), g = f > 58, [dx, dy] = g ? shake(f, 1.5 + 5 * Math.exp(-(f - 58) / 7)) : [0, 0];
  return <Stage bokeh={false}><DefsC /><Cam cx={540 + dx} cy={1040 + dy} s={ip(f, [0, 56, 68, 138], [1.02, 1.08, 1.3, 1.4])}><SalaJuntas baja={g ? 1 : 0}><Reloj x={150} y={790} r={100} hora={8.917} ojos={g ? 'feliz' : 'normal'} /><Persona r={GOD} x={540} y={1150} s={1} mov={g ? susto(f, 58) : undefined} cabeza={g ? { boca: 'dientes', cejas: 'preocupado', sudor: 1, rubor: 1, parpadea: false, mira: [0.7, 0] } : { boca: 'sonrisa', cejas: 'arriba', dormido: f > 20 && f < 50 }} brazoI={g ? { e: [-250, 220], m: [-60, 270], mano: 'puño' } : { e: [-230, 200], m: [-200, 380] }} brazoD={g ? { e: [250, 220], m: [60, 285], mano: 'puño' } : { e: [270, 150], m: [ip(f, [6, 18], [250, 110]), ip(f, [6, 18], [100, -40])], mano: 'puño' }} /><Taza x={g ? 850 : ip(f, [6, 18], [830, 640])} y={g ? 1360 : ip(f, [6, 18], [1300, 1150])} s={0.52} ojos={g ? 'enojo' : 'feliz'} boca="grande" mira={[-0.9, -0.2]} /></SalaJuntas>{g && <Impacto x={540} y={1440} t={((f - 58) % 26) / 26} r={330} c="#fff27a" />}</Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [61, P2, 'zoom'], [130, P3, 'barrido'], [173, P4, 'fundido'], [219, P5, 'zoom'], [286, P6, 'barrido'], [322, P7, 'empuje'], [384, P8, 'destello'], [423, P9, 'zoom'], [487, P10, 'empuje'],
  [536, P11, 'destello'], [569, P12, 'barrido'], [613, P13, 'fundido'], [649, P14, 'barrido'], [711, P15, 'fundido'], [749, P16, 'iris'], [814, P17, 'destello'], [876, P18, 'barrido'], [912, P19, 'zoom'], [937, P20, 'fundido'],
  [1029, P21, 'barrido'], [1089, P22, 'zoom'], [1108, P23, 'fundido'], [1162, P24, 'iris'], [1195, P25, 'barrido'], [1272, P26, 'fundido'],
];
const CLAVES = ['café', 'timbre', 'llegar.', 'trago.', 'estómago,', 'cuatro', 'moviéndose.', 'avisó?', 'gastrina,', 'hormona', 'trabajar!', 'cafeína:', 'pequeño,', 'descafeinado', 'mañana', 'despertando.', 'alarma.', 'pasa?', 'tres', 'semanas,', 'sangre,', 'peso', 'médico.', 'nueve…', 'cincuenta'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
