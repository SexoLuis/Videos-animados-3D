/**
 * ¿Por qué te dan calambres en la pantorrilla justo de noche? (2026-12-25, cuarta tanda). Protagonista: Vale en pijama. Con El Godín, la Dra. Lupe y el Dr. Ramiro.
 * Ciencia: casi siempre sin causa identificable; músculo cansado y nervios (Mayo Clinic); teoría del pie en punta (AAFP 2012); magnesio ≈ placebo (Cochrane 2020). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto, BrazoPersona } from '../../lib/Reparto';
import { Consultorio, NocheNevada, CasaNevada, Sala } from '../../lib/Invierno';
import { Laboratorio, Gimnasio, Mancuerna } from '../../lib/Lugares';
import { Aula } from '../../lib/Escenas2';
import { Reloj, Ventana } from '../../lib/Escenarios';
import { CamaLado } from '../../lib/Reflujo';
import { Tumbado } from '../../lib/Saliva';
import { DefsK, Neuri, FibraMusculo, Chispa, GatoN } from '../../lib/Caida';
import { Caricatura, Impacto } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Flechota, Flama, Tubo } from '../../lib/Piezas';
import { Palomita, Tache } from '../../lib/Cancer';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { DefsP, PiernaReal, Nudo, Pastilla, Fantasma, Ficha, CamaFrente } from '../../lib/Calambre';
import tiempos from './tiempos.json';

export const TOTAL = 1405;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const PIJ = '#8a5ae0';
const VAL: Rasgos = { ...REPARTO.deportista, ropa: 'playera', color: PIJ, colorS: '#6a40c0', manga: 'corta', extras: [] };
const VALG: Rasgos = { ...REPARTO.deportista };
const GOD: Rasgos = { ...REPARTO.oficinista, ropa: 'playera', color: '#3fb8a8', colorS: '#2a948a', manga: 'corta', extras: [] };
const LUP = REPARTO.doctora, RAM = REPARTO.ramiro;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Noche: React.FC<{ children?: React.ReactNode; c?: string; v?: number; hora?: number }> = ({ children, c = '#2a3a70', v = 700, hora = 2 }) => <g><rect x={-400} y={-400} width={1880} height={2800} fill={c} />{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 120} y={-400} width={56} height={2800} fill="#fff" opacity={0.045} />)}<Ventana x={v} y={480} w={280} h={330} hora={hora} />{children}</g>;
const grito = { boca: 'abierta' as const, cejas: 'preocupado' as const, parpadea: false };
/** Vale sentada en la cama con una pierna estirada hacia la derecha */
const EnCama: React.FC<{ pie?: number; t?: number; corte?: number; cab?: object; bI?: object; bD?: object; rojo?: number; children?: React.ReactNode; mov?: ReturnType<typeof susto>; pierna?: object }> = ({ pie = 0, t = 0, corte = 0, cab, bI, bD, rojo = 0, children, mov, pierna }) => <g>
  <CamaFrente y={1400} /><Persona r={VAL} x={270} y={1050} s={0.92} mov={mov} cabeza={cab} brazoI={bI as never} brazoD={bD as never} brazosDelante={false} />
  <PiernaReal x={600} y={1370} s={0.72} r={-90} pie={pie} t={t} corte={corte} rojo={rojo} pantalon="#6a40c0" {...pierna} />{children}</g>;

const P1: React.FC = () => { // ¿Por qué te dan calambres en la pantorrilla
  const f = useCurrentFrame(), [dx, dy] = shake(f, f > 4 ? 2.5 : 0);
  return <Stage bokeh={false}><DefsP /><Cam {...camViaje(f, [[0, 330 + dx, 1000 + dy, 1.35], [10, 340 + dx, 1010 + dy, 1.3], [32, 510 + dx, 1380 + dy, 1.7], [56, 505 + dx, 1390 + dy, 1.85]])}><Noche><EnCama pie={ip(f, [2, 12], [0, 42])} t={ip(f, [2, 14], [0, 1])} corte={ip(f, [20, 32], [0, 1])} cab={{ ...grito, sudor: 1, mira: [0.8, 0.8] }} mov={susto(f, 1)} bI={{ e: [-250, 60], m: [-230, -160], mano: 'abierta' }} bD={{ e: [250, 60], m: [230, -150], mano: 'abierta' }} rojo={0.3} pierna={{ ojos: 'susto', boca: 'grande' }} /></Noche></Cam></Stage>;
};
const P2: React.FC = () => { // justo de noche?
  const f = useCurrentFrame(), on = f > 12;
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 40], [1, 1.12])}><NocheNevada suelo={1500} muneco={false} farol={false}><CasaNevada x={150} y={1130} w={720} c="#7a4a9a" /><circle cx={860} cy={640} r={110} fill="#fff6c8" {...P} strokeWidth={10} /><Ojitos x={860} y={630} sep={34} r={24} tipo={on ? 'susto' : 'cerrados'} piel="#fff6c8" /><Boquita x={860} y={690} tipo={on ? 'o' : 'sonrisa'} w={24} />{on && [-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0,-430 L0,-540" stroke="#ffd23f" strokeWidth={26} strokeLinecap="round" transform={`translate(510,1330) rotate(${a + Math.sin(f) * 2})`} />)}</NocheNevada></Cam></Stage>;
};
const P3: React.FC = () => { // Porque tu músculo se aprieta…
  const f = useCurrentFrame(), k = ip(f, [6, 30], [0, 1]);
  return <LaminaDoc tono="petroleo"><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 12, 57], [1.25, 1, 1.1])}><PiernaReal x={560} y={1130} s={1.02} pie={k * 34} t={k} ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'grande' : 'plana'} /></Cam><T x={215} y={1260} t="Gemelo" k={78} c="#ffe27a" o={lin(f, [16, 22], [0, 1])} /></LaminaDoc>;
};
const P4: React.FC = () => { // y no suelta.
  const f = useCurrentFrame(), k = pop(f, 6);
  return <Stage colores={['#a82a4a', '#2a0616']} bokeh={false}><DefsK /><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 42], [1.05, 1.16])}><ellipse cx={540} cy={1080} rx={480} ry={360} fill="#ff4a4a" opacity={0.45} filter="url(#ca-bl)" /><FibraMusculo x={540} y={1030} s={1.2} tension={1} />
    <g transform={`translate(540,1330) scale(${k * 1.15})`}><path d="M-420,-130 L420,130 M-420,130 L420,-130" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M-420,-130 L420,130 M-420,130 L420,-130" stroke="#c8ccd8" strokeWidth={32} strokeDasharray="40 16" strokeLinecap="round" /><path d="M-70,-60 L-70,-120 Q-70,-190 0,-190 Q70,-190 70,-120 L70,-60" fill="none" stroke={INK} strokeWidth={52} /><path d="M-70,-60 L-70,-120 Q-70,-190 0,-190 Q70,-190 70,-120 L70,-60" fill="none" stroke="#e8ecf4" strokeWidth={30} /><rect x={-130} y={-80} width={260} height={220} rx={36} fill="#ffc83a" {...P} strokeWidth={12} /><circle cy={14} r={26} fill={INK} /><path d="M0,14 L0,80" stroke={INK} strokeWidth={20} strokeLinecap="round" /></g></Cam></Stage>;
};
const P5: React.FC = () => { // La causa exacta casi nunca se sabe.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1060} s={ip(f, [0, 80], [1.02, 1.12])}><Laboratorio><Persona r={LUP} x={540} y={1210} s={1.12} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 9), -0.6] }} {...pose('encoge', f)} />{[[190, 800, 190], [880, 760, 230], [860, 1180, 150], [170, 1130, 140]].map(([a, b, k], i) => <g key={i} transform={`translate(${a},${b + Math.sin(f / 7 + i) * 18}) rotate(${Math.sin(f / 9 + i * 2) * 12}) scale(${pop(f, 6 + i * 9)})`}><T x={0} y={0} t="?" k={k} c={['#ffd23f', '#7ed957', '#6ec8ff', '#ff8ab0'][i]} /></g>)}</Laboratorio></Cam></Stage>;
};
const P6: React.FC = () => { // Pero hay dos sospechosos:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsK /><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 49], [1, 1.1])}><Ficha><g style={{ filter: 'brightness(0) opacity(.92)' }}><g transform="translate(300,1290) rotate(90) scale(.72)"><FibraMusculo x={0} y={0} tension={0.3} /></g><Neuri x={790} y={1060} s={0.92} /></g>{[300, 790].map((k, i) => <T key={k} x={k} y={1150 + Math.sin(f / 5 + i) * 10} t="?" k={210} c="#ffd23f" />)}</Ficha></Cam></Stage>;
};
const P7: React.FC = () => { // músculos cansados
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsK /><DefsP /><Cam cx={540} cy={1060} s={ip(f, [0, 38], [1.05, 1.15])}><Gimnasio piso={1520}><FibraMusculo x={540} y={1130 + Math.sin(f / 4) * 10} s={1.12} tension={0} />{[-1, 1].map((g) => <g key={g}><path d={`M${540 + g * 170},1290 L${540 + g * 200},1470`} stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={`M${540 + g * 170},1290 L${540 + g * 200},1470`} stroke="#e0404e" strokeWidth={28} strokeLinecap="round" /></g>)}<Mancuerna x={540} y={1500} s={1.35} />{[0, 1, 2, 3].map((i) => { const p = ((f + i * 9) % 32) / 32; return <path key={i} d="M0,-30 C14,-8 24,6 24,20 A24,24 0 0 1 -24,20 C-24,6 -14,-8 0,-30 Z" transform={`translate(${300 + i * 160 + (i - 1.5) * p * 60},${980 - Math.sin(p * 3) * 90})`} fill="#6ec8ff" {...P} opacity={1 - p * 0.5} />; })}</Gimnasio></Cam></Stage>;
};
const P8: React.FC = () => { // y nervios alborotados.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsK /><Cam cx={540} cy={1080} s={ip(f, [0, 61], [1, 1.1])}>{[[270, 830, 0.9, -14], [800, 900, 1, 12], [500, 1310, 0.86, 4]].map(([a, b, s, r], i) => <Neuri key={i} x={a + Math.sin(f * 1.3 + i * 2) * 16} y={b - Math.abs(Math.sin(f / 3 + i)) * 40} s={s} r={r + Math.sin(f / 2 + i) * 8} ojos={i === 1 ? 'susto' : 'feliz'} boca="grande" on={0.5 + 0.5 * Math.sin(f / 2 + i * 2)} />)}{[[530, 700], [170, 1190], [900, 1290], [560, 1010]].map(([a, b], i) => f % 14 < 9 && <Chispa key={i} x={a} y={b} s={1.1 + 0.3 * Math.sin(f + i)} r={f * 9 + i * 40} />)}</Cam></LaminaDoc>;
};
const P9: React.FC = () => { // Y una teoría dice que,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1060} s={ip(f, [0, 42], [1.02, 1.1])}><Aula piso={1500}><rect x={90} y={520} width={900} height={640} rx={20} fill="#1e5a4a" stroke="#a8703a" strokeWidth={26} /><g transform="translate(700,850)" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round"><path d="M-120,-230 Q-190,-90 -130,60 L-130,120 L-160,170 L60,170 Q60,130 -50,110 L-50,40 Q-20,-100 -40,-230" strokeDasharray={1200} strokeDashoffset={1200 - 1200 * lin(f, [0, 24], [0, 1])} /><path d="M110,20 A150,150 0 0 1 80,190 M80,190 l-10,-50 M80,190 l46,-24" stroke="#ffd23f" opacity={lin(f, [20, 26], [0, 1])} /></g><Pers pantalon="#4a5a7a" r={RAM} x={310} y={1120} s={0.94} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, -0.2] }} {...pose('señala', f)} /></Aula></Cam></Stage>;
};
const P10: React.FC = () => { // acostado,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 25], [1, 1.08])}><Noche v={680} c="#3a4a90"><rect x={-400} y={1590} width={1880} height={900} fill="#3a2a3a" {...P} strokeWidth={11} /><CamaLado c={PIJ}><Tumbado r={VAL} x={300} y={1010} s={0.9} rot={-14} L={0} w={0.01} cab={{ boca: 'sonrisa' }} /></CamaLado><path d="M905,1090 Q900,980 950,930 Q990,900 1000,950 Q1000,1040 985,1110 Z" fill={VAL.piel} {...P} strokeWidth={10} /></Noche></Cam><Zzz x={400} y={800} s={1.9} /></Stage>;
};
const P11: React.FC = () => { // tu pie apunta hacia abajo,
  const f = useCurrentFrame(), k = ip(f, [4, 26], [-4, 44]);
  return <LaminaDoc tono="petroleo"><DefsP /><Cam {...camViaje(f, [[0, 540, 1090, 1], [10, 560, 1090, 1.02], [46, 545, 1090, 1.05]])}><rect x={-300} y={1310} width={1700} height={900} rx={40} fill="#f4f1ea" {...P} strokeWidth={12} /><PiernaReal x={590} y={1150} s={0.88} r={-90} pie={k} t={0.1} ojos="sueño" boca="plana" /><g transform="translate(930,900)" opacity={lin(f, [10, 16], [0, 1])}><path d="M-150,-160 Q-10,-150 30,0" fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d="M-150,-160 Q-10,-150 30,0" fill="none" stroke="#ffd23f" strokeWidth={30} strokeLinecap="round" /><path d="M-40,-10 L100,-26 L44,76 Z" fill="#ffd23f" {...P} strokeWidth={10} /></g></Cam></LaminaDoc>;
};
const P12: React.FC = () => { // y la pantorrilla ya está encogida.
  const f = useCurrentFrame(), k = ip(f, [8, 30], [0, 1]);
  const Med: React.FC<{ x: number; y0: number; y1: number; c: string }> = ({ x, y0, y1, c }) => <g strokeLinecap="round" fill="none"><path d={`M${x},${y0} L${x},${y1} M${x - 34},${y0} l68,0 M${x - 34},${y1} l68,0`} stroke={INK} strokeWidth={34} /><path d={`M${x},${y0} L${x},${y1} M${x - 34},${y0} l68,0 M${x - 34},${y1} l68,0`} stroke={c} strokeWidth={17} /></g>;
  return <LaminaDoc tono="ambar"><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 63], [1, 1.04])}><PiernaReal x={345} y={1080} s={0.74} pie={0} t={0} ojos="feliz" /><PiernaReal x={810} y={1080} s={0.74} pie={k * 46} t={k * 0.5} ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'triste' : 'plana'} /><Med x={125} y0={740} y1={1140} c="#7ed957" /><Med x={600} y0={740} y1={1140 - k * 125} c="#ff5a4a" /></Cam>{f > 20 && <g><Palomita x={300} y={1590} s={1.7 * pop(f, 20)} /><Tache x={790} y={1590} s={1.7 * pop(f, 26)} /></g>}</LaminaDoc>;
};
const P13: React.FC = () => { // Llega un chispazo del nervio…
  const f = useCurrentFrame(), q = ip(f, [2, 44], [0, 1], (t) => t);
  return <LaminaDoc tono="noche"><DefsP /><Cam {...camViaje(f, [[0, 600, 720, 1.7], [12, 600, 760, 1.6], [46, 500, 1080, 1.45], [54, 470, 1080, 1.6]])}><PiernaReal x={600} y={1240} s={1.05} pie={40} t={0.2} pulso={q} ojos={q > 0.3 ? 'susto' : 'normal'} boca="o" /></Cam></LaminaDoc>;
};
const P14: React.FC = () => { // ¡y se hace nudo!
  const f = useCurrentFrame(), [dx, dy] = shake(f, f < 16 ? 12 : 3);
  return <Stage colores={['#c83a4a', '#30081a']} bokeh={false}><DefsP /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 8, 38], [0.7, 1.05, 1.12])}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-36,-460 L0,-1300 L36,-460 Z" fill="#ffd23f" opacity={0.35} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.8})`} />)}<Nudo x={540} y={1080} s={1.04} k={ip(f, [0, 10], [0, 1])} /></Cam><Impacto x={540} y={1080} t={f - 3} r={330} /></Stage>;
};
const P15: React.FC = () => { // ¿Qué hago?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1040} s={ip(f, [0, 28], [1.35, 1.55])}><Noche v={-60} c="#4a3a80"><Persona r={VAL} x={540} y={1300} s={1.15} mov={susto(f, 2)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, parpadea: false, mira: [Math.sin(f / 3), 0] }} brazoI={{ e: [-260, 120], m: [-160, -110], mano: 'abierta', rot: 20 }} brazoD={{ e: [260, 120], m: [160, -110], mano: 'abierta', rot: -20 }} /></Noche></Cam></Stage>;
};
const P16: React.FC = () => { // Jala la punta del pie hacia tu cara.
  const f = useCurrentFrame(), k = ip(f, [14, 40], [0, 1]), px = 965 - k * 95, py = 1185 + (1 - k) * 60;
  return <Stage bokeh={false}><DefsP /><Cam cx={560} cy={1090} s={ip(f, [0, 65], [1, 1.08])}><Noche c="#2a5a80" v={640}><EnCama pie={ip(f, [14, 40], [36, -20])} t={1 - k * 0.8} cab={{ boca: k > 0.8 ? 'sonrisa' : 'dientes', cejas: k > 0.8 ? 'arriba' : 'enojo', mira: [0.9, 0.3] }} bI={{ e: [-170, 240], m: [200 - k * 40, 130], mano: 'puño' }} bD={{ e: [260, 190], m: [330 - k * 60, 90], mano: 'puño' }}><Tubo d={`M${560 - k * 50},1140 Q760,${1090 + (1 - k) * 60} ${px + 20},${py - 60} Q${px + 60},${py + 20} ${px + 10},${py + 60} Q760,${1210 + (1 - k) * 30} ${470 - k * 30},1175`} w={34} c="#ffd23f" /></EnCama><Flechota x={760} y={920} s={1.05} r={90} c="#7ed957" o={lin(f, [16, 22], [0, 1])} /></Noche></Cam></Stage>;
};
const P17: React.FC = () => { // El músculo se estira
  const f = useCurrentFrame(), k = ip(f, [3, 26], [0, 1]);
  return <LaminaDoc tono="petroleo"><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 39], [1.08, 1])}><PiernaReal x={580} y={1130} s={1.02} pie={38 - k * 60} t={1 - k} ojos={k > 0.6 ? 'feliz' : 'susto'} boca={k > 0.6 ? 'sonrisa' : 'o'} /><Flechota x={210} y={800} s={0.95} r={180} c="#7ed957" o={k} /><Flechota x={210} y={1330} s={0.95} c="#7ed957" o={k} /></Cam></LaminaDoc>;
};
const P18: React.FC = () => { // y se rinde.
  const f = useCurrentFrame(), w = Math.sin(f / 3) * 12;
  return <Stage colores={['#3a8ab0', '#0a2440']} bokeh={false}><DefsK /><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 30], [1.05, 1.13])}><ellipse cx={540} cy={1500} rx={440} ry={60} fill="#000" opacity={0.3} /><g transform={`rotate(${w},760,1240)`}><path d="M760,1260 L760,660" stroke={INK} strokeWidth={38} strokeLinecap="round" /><path d="M760,1260 L760,660" stroke="#c8965a" strokeWidth={22} strokeLinecap="round" /><path d={`M750,670 Q600,${620 + w * 2} 480,690 Q380,${740 - w * 2} 280,680 L290,920 Q400,${970 - w * 2} 500,920 Q620,${860 + w * 2} 750,910 Z`} fill="#fff" {...P} strokeWidth={12} /></g><FibraMusculo x={520} y={1260} s={1.15} tension={0.05} /></Cam></Stage>;
};
const P19: React.FC = () => { // Después, masaje
  const f = useCurrentFrame(), a = Math.sin(f / 3) * 46;
  return <Stage bokeh={false}><DefsP /><Cam {...camViaje(f, [[0, 480, 1130, 1.15], [42, 540, 1250, 1.4]])}><Noche c="#5a4a90" v={680}><EnCama pie={-8} cab={{ boca: 'sonrisa', cejas: 'arriba', dormido: true }} bI={{ e: [-190, 240], m: [140, 260] }} bD={{ e: [230, 180], m: [300, 220] }} /><BrazoPersona r={VAL} s={[400, 1110]} e={[540 + a * 0.4, 1180]} m={[560 + a, 1440]} mano="abierta" rot={150} /><BrazoPersona r={VAL} s={[420, 1100]} e={[620 - a * 0.3, 1130]} m={[700 - a, 1425]} mano="abierta" rot={190} />{[0, 1, 2].map((i) => { const p = ((f + i * 14) % 42) / 42; return <path key={i} transform={`translate(${560 + i * 90},${1270 - p * 180}) scale(${0.7 + p * 0.5})`} d="M0,36 C-60,-4 -44,-52 -14,-46 Q-2,-42 0,-28 Q2,-42 14,-46 C44,-52 60,-4 0,36 Z" fill="#ff8ab0" {...P} opacity={1 - p} />; })}</Noche></Cam></Stage>;
};
const P20: React.FC = () => { // y a caminar.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsK /><Cam cx={540} cy={1060} s={ip(f, [0, 31], [1.02, 1.1])}><Sala piso={1540}><Pers r={VAL} pantalon="#6a40c0" zapato="#ff8ab0" x={470 + f * 3} y={1130} s={0.98} mov={rebote(f, 1.5, 1)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.7, 0] }} brazoI={{ e: [-240, 170], m: [-190 + Math.sin(f / 3) * 90, 310], mano: 'puño' }} brazoD={{ e: [240, 170], m: [190 + Math.sin(f / 3) * 90, 310], mano: 'puño' }} /><GatoN x={190 + f * 3} y={1400} s={0.8} ojos="feliz" /></Sala></Cam></Stage>;
};
const P21: React.FC = () => { // ¿Y el magnesio?
  const f = useCurrentFrame();
  return <Stage colores={['#7a4ac0', '#160830']} bokeh={false}><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 31], [1.05, 1.18])}><path d="M430,-100 L120,1560 L960,1560 L650,-100 Z" fill="#fff6c0" opacity={0.28} /><ellipse cx={540} cy={1560} rx={430} ry={90} fill="#3a1a6a" {...P} strokeWidth={12} /><ellipse cx={540} cy={1530} rx={400} ry={76} fill="#ffd23f" {...P} strokeWidth={11} /><Pastilla x={540} y={1160} s={1.32 * pop(f, 1)} letra="Mg" boca="grande" ojos="feliz" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0,-34 L8,-8 L34,0 L8,8 L0,34 L-8,8 L-34,0 L-8,-8 Z" transform={`translate(${200 + i * 170},${700 + (i % 2) * 260}) scale(${1 + 0.4 * Math.sin(f / 3 + i)})`} fill="#fff6a0" {...P} strokeWidth={5} />)}</Cam></Stage>;
};
const P22: React.FC = () => { // En los estudios,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1060} s={ip(f, [0, 30], [1.05, 1.15])}><Laboratorio><Persona r={RAM} x={540} y={1130} s={1.05} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0.8] }} brazoI={{ e: [-230, 210], m: [-120, 160], mano: 'puño' }} brazoD={{ e: [230, 210], m: [120, 160], mano: 'puño' }} /><g transform={`translate(540,1300) rotate(${Math.sin(f / 6) * 3})`}><rect x={-170} y={-150} width={340} height={330} rx={18} fill="#b07a4a" {...P} strokeWidth={11} /><rect x={-140} y={-116} width={280} height={270} fill="#fff" {...P} /><rect x={-60} y={-172} width={120} height={50} rx={14} fill="#c8ccd8" {...P} />{[-70, -30, 10, 50, 90].map((k, i) => <path key={k} d={`M-110,${k} L${i % 2 ? 60 : 110},${k}`} stroke="#8a98b8" strokeWidth={13} strokeLinecap="round" strokeDasharray={240} strokeDashoffset={240 - 240 * lin(f, [i * 4, i * 4 + 8], [0, 1])} />)}</g></Laboratorio></Cam></Stage>;
};
const P23: React.FC = () => { // casi no le ganó a una pastilla de mentira.
  const f = useCurrentFrame(), g = (o: number) => Math.max(0, Math.sin(f / 4 + o)) ** 3;
  return <Stage colores={['#2a4a9a', '#080c26']} bokeh={false}><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 80], [1, 1.1])}>{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={i * 44} cy={840 + (i % 3) * 26 + Math.sin(f / 4 + i) * 9} r={42} fill={['#3a3a7a', '#4a3a8a', '#2f4a8a'][i % 3]} {...P} />)}<path d="M-100,1450 L1180,1450 L1300,2300 L-220,2300 Z" fill="#e8ecf4" {...P} strokeWidth={13} />{[990, 1130, 1270].map((k, i) => <g key={k}><path d={`M-100,${k} L1180,${k}`} stroke={INK} strokeWidth={32} /><path d={`M-100,${k} L1180,${k}`} stroke={['#e8303a', '#fff', '#3f7fe0'][i]} strokeWidth={18} /></g>)}
    <Pastilla x={290 + g(0) * 26} y={1210} s={0.92} r={g(0) * 6 - g(2.4) * 9} letra="Mg" guantes={1} golpe={g(0)} ojos="enojo" boca="plana" /><Pastilla x={790 - g(2.4) * 26} y={1210} s={0.92} r={-g(2.4) * 6 + g(0) * 9} c="#ff8ab0" falsa guantes={-1} golpe={g(2.4)} ojos="enojo" />{(g(0) > 0.6 || g(2.4) > 0.6) && <g transform="translate(540,1140)"><path d="M0,-120 L30,-40 L110,-60 L54,8 L110,76 L26,48 L0,124 L-26,48 L-110,76 L-54,8 L-110,-60 L-30,-40 Z" fill="#ffd23f" {...P} strokeWidth={10} /></g>}
    <g transform={`translate(540,770) scale(${pop(f, 34)})`}><rect x={-240} y={-90} width={480} height={190} rx={36} fill="#22222c" {...P} strokeWidth={12} /><T x={0} y={50} t="Casi igual" k={84} c="#ffd23f" /></g></Cam></Stage>;
};
const P24: React.FC = () => { // Pero si la pierna se hincha,
  const f = useCurrentFrame(), k = ip(f, [6, 34], [0, 1]);
  return <Stage colores={['#4a6a9a', '#0c1428']} bokeh={false}><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 43], [1, 1.08])}><rect x={-300} y={1500} width={1700} height={900} fill="#2a3a5a" {...P} strokeWidth={12} /><PiernaReal x={260} y={1120} s={0.82} corte={0} pantalon="#6a40c0" /><PiernaReal x={730} y={1120} s={0.82} corte={0} pantalon="#6a40c0" hincha={k} rojo={k * 0.35} />{k > 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M${480 - i * 16},${830 + i * 110} l-56,${-14 + i * 14}`} stroke="#ffd23f" strokeWidth={22} strokeLinecap="round" />)}</Cam></Stage>;
};
const P25: React.FC = () => { // se pone roja o caliente,
  const f = useCurrentFrame(), k = ip(f, [2, 26], [0.35, 1]), h = ip(f, [6, 40], [0.15, 1]);
  return <Stage colores={['#c8502a', '#30080a']} bokeh={false}><DefsP /><Cam cx={540} cy={1080} s={ip(f, [0, 56], [1.02, 1.12])}><ellipse cx={420} cy={1050} rx={330} ry={460} fill="#ff5a2a" opacity={0.5} filter="url(#ca-bl)" /><PiernaReal x={500} y={1130} s={1} corte={0} hincha={1} rojo={k} pantalon="#6a40c0" /><Flama x={170} y={1290} s={0.95} /><Flama x={240} y={820} s={0.7} /><Flama x={760} y={1230} s={0.8} /><g transform="translate(880,1000) rotate(8)"><rect x={-48} y={-330} width={96} height={520} rx={48} fill="#fff" {...P} strokeWidth={12} /><circle cy={220} r={90} fill="#e8303a" {...P} strokeWidth={12} /><rect x={-22} y={190 - h * 460} width={44} height={h * 460} rx={20} fill="#e8303a" /><path d="M-26,-250 l0,340" stroke="#fff" strokeWidth={9} opacity={0.6} /><Ojitos y={210} sep={30} r={22} tipo="susto" piel="#e8303a" /></g></Cam></Stage>;
};
const P26: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1060} s={ip(f, [0, 33], [1.02, 1.1])}><Consultorio><Persona r={VAL} x={800} y={1060} s={0.86} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.6, 0.7] }} /><Persona r={LUP} x={270} y={1130} s={0.94} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.5] }} brazoI={{ e: [-230, 200], m: [-180, 370] }} brazoD={{ e: [250, 190], m: [330, 110], mano: 'puño' }} /><rect x={330} y={1440} width={900} height={90} rx={36} fill="#5ac8c0" {...P} strokeWidth={11} /><rect x={380} y={1530} width={800} height={700} fill="#e8ecf4" {...P} strokeWidth={11} /><PiernaReal x={600} y={1400} s={0.44} r={-90} corte={0} rojo={0.6} hincha={0.4} pantalon="#6a40c0" /><g transform={`translate(${600 + Math.sin(f / 7) * 50},1240)`}><path d="M-6,0 L60,90" stroke={INK} strokeWidth={34} strokeLinecap="round" /><circle r={86} fill="#c8f0ff" fillOpacity={0.6} stroke={INK} strokeWidth={34} /><circle r={86} fill="none" stroke="#ffd23f" strokeWidth={17} /></g></Consultorio></Cam></Stage>;
};
const P27: React.FC = () => { // Y si gritas a las tres de la mañana…
  const f = useCurrentFrame(), [dx, dy] = shake(f, 3);
  return <Stage bokeh={false}><DefsP /><Cam cx={540 + dx} cy={1060 + dy} s={ip(f, [0, 10, 61], [1.45, 1.05, 1.14])}><Noche v={2000} c="#2a2a60"><Reloj x={830} y={690} r={150} hora={3} /><Persona r={VAL} x={470} y={1240} s={1.12} mov={susto(f, 1)} cabeza={{ ...grito, sudor: 1 }} brazoI={{ e: [-280, 40], m: [-290, -190], mano: 'abierta' }} brazoD={{ e: [280, 60], m: [270, -160], mano: 'abierta' }} /><CamaFrente y={1500} c={PIJ} />{[-1, 1].map((g) => [0, 1, 2].map((i) => <path key={g + '' + i} d={`M${470 + g * (190 + i * 62)},${1010 - i * 24} q${g * 40},60 0,${120 + i * 48}`} fill="none" stroke="#ffd23f" strokeWidth={20} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 3 - i))} />))}</Noche></Cam></Stage>;
};
const P28: React.FC = () => { // avisa que no es un fantasma:
  const f = useCurrentFrame(), v = Math.sin(f * 2.2) * 6;
  return <Stage bokeh={false}><DefsP /><Cam cx={540} cy={1070} s={ip(f, [0, 57], [1.02, 1.12])}><Noche v={60} c="#243a66"><Fantasma x={760} y={960} s={0.92 * pop(f, 1)} /><Persona r={GOD} x={280 + v} y={1290} s={0.98} mov={susto(f, 4)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, parpadea: false, mira: [0.9, -0.5] }} brazoI={{ e: [-200, 180], m: [-110, 20], mano: 'puño' }} brazoD={{ e: [200, 180], m: [110, 20], mano: 'puño' }} /><CamaFrente y={1400 + v * 0.6} c="#3fb8a8" /></Noche></Cam></Stage>;
};
const P29: React.FC = () => { // es tu pantorrilla.
  const f = useCurrentFrame(), k = ip(f, [2, 18], [0, 1]);
  return <Stage bokeh={false}><DefsP /><Cam {...camViaje(f, [[0, 540, 1070, 1.05], [16, 560, 1080, 1.05], [80, 560, 1080, 1.16]])}><Noche v={60} c="#243a66"><rect x={-400} y={1500} width={1880} height={900} fill="#4a3a5a" {...P} strokeWidth={11} /><PiernaReal x={720} y={1130} s={0.92} pie={f > 24 ? Math.sin(f / 4) * 14 : 0} ojos={f > 24 ? 'feliz' : 'normal'} boca={f > 24 ? 'grande' : 'sonrisa'} /><Fantasma x={720 + k * 200} y={1060} s={1.12} sube={k * 1.5} /><Pers pantalon="#2a6a64" r={GOD} x={250} y={1130} s={0.88} mov={rebote(f, 0.7, 0.4)} cabeza={{ boca: f > 22 ? 'plana' : 'o', cejas: f > 22 ? 'cansado' : 'arriba', parpado: f > 22 ? 0.45 : 0, mira: f > 40 ? [0, 0] : [0.9, -0.2] }} {...(f > 22 ? pose('jarras', f) : pose('encoge', f))} /></Noche></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [56, P2, 'barrido'], [96, P3, 'zoom'], [153, P4, 'destello'], [195, P5, 'barrido'], [276, P6, 'iris'], [325, P7, 'barrido'], [363, P8, 'zoom'], [424, P9, 'fundido'], [466, P10, 'barrido'], [491, P11, 'zoom'],
  [537, P12, 'fundido'], [602, P13, 'zoom'], [656, P14, 'destello'], [694, P15, 'barrido'], [722, P16, 'fundido'], [787, P17, 'zoom'], [826, P18, 'empuje'], [856, P19, 'barrido'], [898, P20, 'iris'], [929, P21, 'destello'],
  [960, P22, 'barrido'], [990, P23, 'zoom'], [1070, P24, 'fundido'], [1113, P25, 'zoom'], [1169, P26, 'barrido'], [1202, P27, 'destello'], [1263, P28, 'barrido'], [1320, P29, 'fundido'],
];
const CLAVES = ['calambres', 'noche?', 'aprieta…', 'suelta.', 'nunca', 'sospechosos:', 'cansados', 'nervios', 'acostado,', 'abajo,', 'encogida.', 'chispazo', 'nudo!', 'hago?', 'Jala', 'estira', 'rinde.', 'masaje', 'caminar.', 'magnesio?', 'estudios,', 'mentira.', 'hincha,', 'roja', 'médico.', 'gritas', 'fantasma:', 'pantorrilla.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
