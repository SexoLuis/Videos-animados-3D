/**
 * ¿Por qué te quedas ronco después del karaoke? (2026-12-25, segunda tanda, de Navidad). Protagonista: Toño. Con Ximena, Doña Rosa, Sofi y el Dr. Ramiro.
 * Ciencia: pliegues vocales ~115 Hz hombres / ~200 Hz mujeres (U. Minnesota); irritación e hinchazón; no susurrar (Mayo Clinic); >3 semanas o pérdida súbita (NIDCD). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, Posada, Sala, NocheNevada, CalleNavidad, LucesNavidad } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Ojitos } from '../../lib/Cuerpo';
import { FondoTejido, Ondas } from '../../lib/Vientre';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal } from '../../lib/Piezas';
import { Palomita, Tache } from '../../lib/Cancer';
import { DefsVz, PlieguesArriba, TopesCorte, GargantaLado, Micro, NotaM, PantallaKaraoke, PuertaVieja, Ratonera } from '../../lib/Voz';
import tiempos from './tiempos.json';

export const TOTAL = 1380;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const TON: Rasgos = { ...REPARTO.tono, ropa: 'navideno', color: '#c8283a', colorS: '#981a2a', color2: '#ffd23f', manga: 'larga', extras: ['cadena'] };
const TONP: Rasgos = { ...REPARTO.tono, ropa: 'playera', color: '#5ab8c8', colorS: '#3a98a8', manga: 'corta', extras: [] };
const XIM = REPARTO.ximena, ROSA = REPARTO.abuela, RAM = REPARTO.ramiro, SOF = REPARTO.pareja;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Notas: React.FC<{ x: number; y: number; n?: number; rota?: boolean; dir?: number }> = ({ x, y, n = 5, rota = false, dir = 0 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const p = ((f + i * 11) % 55) / 55; return <g key={i} opacity={Math.sin(p * Math.PI)}><NotaM x={x + (i % 2 ? 1 : -1) * (270 + p * 170) * (dir ? 0.4 : 1) + dir * p * 260} y={y - p * 230 + (i % 3) * 60} s={0.75 + p * 0.5} r={Math.sin(f / 5 + i) * 18} c={['#ffd23f', '#7affd9', '#ff8ae0', '#6ec8ff'][i % 4]} rota={rota} /></g>; })}</g>; };
const canta = (f: number) => ({ brazoI: { e: [-280, 60] as [number, number], m: [-330 + Math.sin(f / 4) * 24, -150] as [number, number], mano: 'abierta' as const, rot: -20 }, brazoD: { e: [270, 150] as [number, number], m: [120, 30] as [number, number], mano: 'puño' as const } });

const P1: React.FC = () => { // ¿Por qué te quedas ronco
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsVz /><Cam cx={540} cy={ip(f, [0, 10, 37], [1040, 1060, 1090])} s={ip(f, [0, 10, 37], [1.75, 1.2, 1.35])}><Posada><Persona r={TON} x={540} y={1240} s={1.25} mov={rebote(f, 1.4, 0.7)} cabeza={{ boca: 'abierta', cejas: 'arriba', dormido: true, sudor: 1 }} {...canta(f)} /></Posada><Micro x={655} y={1195} s={0.85} r={18} /><Notas x={540} y={980} n={6} rota /></Cam></Stage>;
};
const P2: React.FC = () => { // después del karaoke navideño?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsVz /><Cam {...camViaje(f, [[0, 540, 1080, 1], [36, 540, 1070, 1.06], [58, 380, 1100, 2.6]])}><Sala piso={1500}>{[-1, 1].map((g) => <path key={g} d={`M${540 + g * 500},300 L${540 + g * (60 + Math.sin(f / 7) * 120)},1600 L${540 + g * (-200 + Math.sin(f / 7) * 120)},1600 Z`} fill={g > 0 ? '#ff8ae0' : '#7affd9'} opacity={0.25} />)}<LucesNavidad x0={-40} y0={520} x1={1120} y1={520} n={16} caida={80} /><PantallaKaraoke x={760} y={860} s={0.95} /><Pers pantalon="#2a3a6a" r={TON} x={380} y={1200} s={0.95} mov={rebote(f, 1.4, 0.8)} cabeza={{ boca: 'abierta', cejas: 'arriba', dormido: true }} {...canta(f)} /><Micro x={470} y={1175} s={0.62} r={18} /><Pers pantalon="#7a3a6a" r={SOF} x={840} y={1330} s={0.72} mov={rebote(f, 1.4, 0.8)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} /></Sala></Cam></Stage>;
};
const P3: React.FC = () => { // Porque tus cuerdas vocales
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 12, 38], [2.4, 1, 1.06])}><PlieguesArriba x={540} y={1110} s={1} abre={0.45 + 0.3 * Math.sin(f / 4)} ojos="feliz" boca="sonrisa" /></Cam>{f > 8 && <Impacto x={540} y={1080} t={(f - 8) / 14} r={520} c="#fff27a" />}</LaminaDoc>;
};
const P4: React.FC = () => { // se dieron de topes toda la noche.
  const f = useCurrentFrame(), k = Math.abs(Math.sin(f / 3.4)), h = k > 0.93, [dx, dy] = h ? shake(f, 16) : [0, 0];
  return <LaminaDoc tono="noche"><DefsVz /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 73], [1, 1.1])}><TopesCorte junta={k} rojo={ip(f, [0, 70], [0, 0.5])} ojos={h ? 'cerrados' : 'enojo'} boca="grande" gorro aire={false} /><Impacto x={540} y={1020} t={h ? 0.35 : 1} r={330} c="#ffd23f" />{f > 40 && <g transform={`translate(540,1500) scale(${pop(f, 40)})`}><Reloj x={0} y={0} r={130} hora={(9 + (f - 40) / 6) % 12} ojos="sueño" /></g>}</Cam></LaminaDoc>;
};
const P5: React.FC = () => { // En tu garganta hay dos pliegues pequeñitos.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsVz /><Cam {...camViaje(f, [[0, 540, 1120, 0.95], [26, 540, 1140, 1], [48, 566, 1345, 3.1], [88, 566, 1345, 3.3]])}><GargantaLado brilla={lin(f, [18, 30], [0, 1])} /></Cam><Callout x={640} y={990} tx={690} ty={1330} t="Pliegues" s={1.7} o={lin(f, [44, 50], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // Cuando hablas, el aire los hace chocar:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsVz /><Cam cx={540} cy={1100} s={ip(f, [0, 12, 73], [1.6, 1, 1.05])}><TopesCorte junta={0.55 + 0.45 * Math.sin(f * 0.9)} ojos="normal" boca="o" /></Cam><Callout x={540} y={1450} tx={650} ty={1580} t="Aire" s={2} o={lin(f, [14, 20], [0, 1])} /><Callout x={870} y={1060} tx={760} ty={1330} t="Músculo" s={1.5} o={lin(f, [28, 34], [0, 1])} /></LaminaDoc>;
};
const Hz: React.FC<{ r: Rasgos; n: number; c: string; onda: number }> = ({ r, n, c, onda }) => {
  const f = useCurrentFrame(), v = Math.round(ip(f, [2, 24], [0, n]));
  return <Cam cx={540} cy={1080} s={ip(f, [0, 60], [1, 1.06])}><Persona r={r} x={540} y={1020} s={0.86} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [230, 170], m: [90, 60], mano: 'abierta', rot: -40 }} /><rect x={70} y={1240} width={940} height={420} rx={60} fill="#140a28" {...P} strokeWidth={13} /><path d={Array.from({ length: 180 }).map((_, i) => `${i ? 'L' : 'M'}${110 + i * 4.8},${1350 + Math.sin(i * onda + f * 0.8) * 62}`).join(' ')} fill="none" stroke={c} strokeWidth={13} strokeLinejoin="round" /><T x={540} y={1600} t={`≈ ${v} / s`} k={150} c={c} /></Cam>;
};
const P7: React.FC = () => <LaminaDoc tono="noche"><DefsVz /><Hz r={TON} n={100} c="#7affd9" onda={0.2} /></LaminaDoc>; // unas cien veces por segundo en los hombres,
const P8: React.FC = () => <LaminaDoc tono="vino"><DefsVz /><Hz r={XIM} n={200} c="#ffd23f" onda={0.4} /></LaminaDoc>; // y unas doscientas en las mujeres.
const P9: React.FC = () => { // Pero si cantas a gritos,
  const f = useCurrentFrame(), [dx, dy] = shake(f, 9);
  return <Stage bokeh={false}><DefsVz /><Cam cx={540 + dx} cy={1040 + dy} s={ip(f, [0, 41], [1.05, 1.2])}><CalleNavidad suelo={1500}><Pers pantalon="#2a3a6a" r={TON} x={330} y={1200} s={1.08} cabeza={{ boca: 'bostezo', cejas: 'enojo', dormido: true, sudor: 1, rubor: 1 }} brazoI={{ e: [-280, 60], m: [-320, -170], mano: 'puño' }} brazoD={{ e: [270, 150], m: [150, 20], mano: 'puño' }} /><Micro x={478} y={1150} s={0.7} r={18} /><Ondas x={480} y={1070} s={1.5} /><Pers pantalon="#7a4098" r={ROSA} x={860} y={1290} s={0.78} mov={susto(f, 4)} cabeza={{ boca: 'dientes', cejas: 'preocupado', dormido: true }} brazoI={{ e: [-270, 60], m: [-165, -200], mano: 'abierta', rot: 20 }} brazoD={{ e: [270, 60], m: [165, -200], mano: 'abierta', rot: -20 }} /></CalleNavidad></Cam></Stage>;
};
const P10: React.FC = () => { // chocan más fuerte.
  const f = useCurrentFrame(), k = Math.abs(Math.sin(f / 1.9)), [dx, dy] = shake(f, 20);
  return <LaminaDoc tono="ambar"><DefsVz /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 44], [1.15, 1.32])}><TopesCorte junta={k} rojo={0.55} ojos="susto" boca="grande" /><Impacto x={540} y={1020} t={(f % 7) / 7} r={400} c="#fff" /></Cam></LaminaDoc>;
};
const P11: React.FC = () => { // Se irritan
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 24], [1.05, 1.15])}><PlieguesArriba x={540} y={1080} s={1.12} abre={0.4} rojo={ip(f, [0, 18], [0.1, 0.95])} vibra={0.6} ojos="enojo" boca="triste" /></Cam></LaminaDoc>;
};
const P12: React.FC = () => { // y se hinchan.
  const f = useCurrentFrame(), h = ip(f, [2, 24], [0, 1]);
  return <LaminaDoc tono="petroleo"><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 32], [1.15, 1.32])}><PlieguesArriba x={540} y={1080} s={1.12} abre={0.4} rojo={0.95} hincha={h * (1 + 0.08 * Math.sin(f / 2))} ojos="susto" boca="o" /></Cam></LaminaDoc>;
};
const P13: React.FC = () => { // Y un pliegue hinchado ya no cierra parejo:
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsVz /><PlieguesArriba x={400} y={800} s={0.62} abre={0} vibra={0.4} ojos="feliz" boca="sonrisa" /><PlieguesArriba x={400} y={1390} s={0.62} abre={0.12} hincha={1} rojo={0.9} vibra={0.4} ojos="susto" boca="triste" /><Palomita x={840} y={700} s={1.7 * pop(f, 3)} /><Tache x={840} y={1290} s={1.7 * pop(f, 20)} /><T x={840} y={900} t="Cierra" k={80} /><T x={840} y={1490} t="Hueco" k={80} c="#ff9a8a" o={lin(f, [20, 26], [0, 1])} /></LaminaDoc>;
};
const P14: React.FC = () => { // se escapa el aire,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 32], [1, 1.1])}><TopesCorte junta={0.62 + 0.06 * Math.sin(f)} hincha={1} rojo={0.8} fuga ojos="susto" boca="o" /></Cam></LaminaDoc>;
};
const P15: React.FC = () => { // y suenas como puerta vieja.
  const f = useCurrentFrame();
  return <Stage colores={['#4a3a6a', '#0a0616']} bokeh={false}><DefsVz /><Cam cx={540} cy={1090} s={ip(f, [0, 63], [1.02, 1.14])}><rect x={-300} y={1630} width={1700} height={800} fill="#3a2430" {...P} strokeWidth={12} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-100 + i * 190},-200 L${-100 + i * 190},1630`} stroke="#5a4a7a" strokeWidth={34} opacity={0.4} />)}<PuertaVieja x={540} y={1110} s={1.02} abre={0.35 + 0.3 * Math.sin(f / 9)} /><path d="M-20,480 L260,480 M-20,480 L-20,760 M-20,480 L200,700 M60,480 Q80,570 -20,600 M150,480 Q160,650 -20,690" fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} /></Cam>{[0, 1, 2].map((i) => <NotaM key={i} x={[930, 960, 900][i]} y={[820, 1080, 1330][i] - (f % 20) * 2} s={0.85} r={Math.sin(f / 3 + i) * 20} c="#c8a0ff" rota />)}</Stage>;
};
const P16: React.FC = () => { // ¿Y hablar bajito?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsVz /><Cam cx={540} cy={1040} s={ip(f, [0, 37], [1.08, 1.24])}><NocheNevada suelo={1420}><Pers pantalon="#2a3a6a" r={TON} x={350} y={1210} s={1} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.9, 0] }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [250, 120], m: [150, -70], mano: 'abierta', rot: 10 }} /><Pers pantalon="#7a3a6a" r={XIM} x={800} y={1240} s={0.94} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-0.9, 0] }} brazoI={{ e: [-260, 70], m: [-172, -150], mano: 'abierta', rot: -14 }} brazoD={{ e: [230, 200], m: [200, 380] }} /></NocheNevada>{[0, 1, 2].map((i) => { const p = ((f + i * 10) % 30) / 30; return <circle key={i} cx={520 + p * 90} cy={1060 - i * 10} r={9 + p * 12} fill="#fff" opacity={0.8 * (1 - p)} />; })}</Cam></Stage>;
};
const P17: React.FC = () => { // ¡Trampa!
  const f = useCurrentFrame(), c = ip(f, [5, 9], [0, 1]), g = f > 8, [dx, dy] = g ? shake(f, 18 * Math.exp(-(f - 8) / 8)) : [0, 0];
  return <Stage colores={['#ffb03a', '#a82a1a']} bokeh={false}><DefsVz /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 28], [1.05, 1.18])}><rect x={-300} y={1330} width={1700} height={1000} fill="#7a3a24" {...P} strokeWidth={13} /><Ratonera x={540} y={1330} s={1.12} cierra={c * 0.62}><g transform={`translate(0,${g ? -10 : -20}) rotate(${g ? 5 : 0}) scale(${g ? 1.75 : 1.5},${g ? 1.15 : 1.5})`}><path d="M-160,-90 Q-160,-180 0,-180 Q160,-180 160,-90 Q160,0 20,0 L-40,60 L-50,0 Q-160,-6 -160,-90 Z" fill="#fff" {...P} strokeWidth={11} /><Ojitos y={-120} sep={44} r={29} tipo={g ? 'susto' : 'feliz'} piel="#fff" /><T x={0} y={-34} t="shh" k={60} c="#8ac8ff" /></g></Ratonera>{g && <Impacto x={540} y={1300} t={(f - 8) / 16} r={460} c="#fff" />}</Cam></Stage>;
};
const P18: React.FC = () => { // Según Mayo Clinic,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsVz /><Cam cx={540} cy={1030} s={ip(f, [0, 10, 37], [1.4, 1.12, 1.18])}><Consultorio><Persona r={RAM} x={540} y={1160} s={1.1} cabeza={{ boca: 'plana', cejas: 'arriba' }} brazoI={{ e: [-230, 230], m: [-60, 250], mano: 'puño' }} brazoD={{ e: [270, 120], m: [250 + Math.sin(f / 2.6) * 24, -90], mano: 'señala' }} /><g transform="translate(420,1450) rotate(-8)"><rect x={-110} y={-90} width={220} height={170} rx={16} fill="#3f7fe0" {...P} strokeWidth={10} /><path d="M0,-86 L0,76" stroke={INK} strokeWidth={8} /><path d="M-86,-50 L-24,-50 M-86,-16 L-24,-16 M-86,18 L-24,18 M24,-50 L86,-50 M24,-16 L86,-16" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g></Consultorio></Cam></Stage>;
};
const P19: React.FC = () => { // susurrar los cansa todavía más.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 68], [1, 1.12])}><TopesCorte junta={0.82 + 0.05 * Math.sin(f / 2)} hincha={0.8} rojo={0.7} fuga ojos="sueño" boca="bostezo" />{[0, 1, 2, 3].map((i) => { const p = ((f + i * 9) % 36) / 36; return <path key={i} d="M0,-26 C12,-8 20,4 20,15 A20,20 0 0 1 -20,15 C-20,4 -12,-8 0,-26 Z" transform={`translate(${[250, 420, 660, 850][i]},${900 - 60 * Math.sin(p * Math.PI) + p * 120}) scale(1.7)`} fill="#6ec8ff" stroke={INK} strokeWidth={5} opacity={1 - p * p} />; })}</Cam><g transform="translate(540,1560)"><rect x={-240} y={-62} width={480} height={124} rx={26} fill="#fff" {...P} strokeWidth={12} /><rect x={244} y={-28} width={30} height={56} rx={10} fill="#fff" {...P} strokeWidth={9} /><rect x={-222} y={-44} width={ip(f, [4, 50], [430, 60])} height={88} rx={16} fill={f > 28 ? '#ff4a3a' : '#7ed957'} /></g></LaminaDoc>;
};
const VasoA: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 0.8 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-70,-110 L70,-110 L54,110 L-54,110 Z" fill="#e8f8ff" fillOpacity={0.75} {...P} strokeWidth={10} /><path d={`M${-54 - 16 * n},${100 - 190 * n} L${54 + 16 * n},${100 - 190 * n} L50,102 L-50,102 Z`} fill="#4ab8ff" /><path d="M-40,-80 L-32,70" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>;
const P20: React.FC = () => { // Mejor toma agua
  const f = useCurrentFrame(), k = ip(f, [3, 12], [0, 1]);
  return <Stage bokeh={false}><DefsVz /><Cam cx={540} cy={1020} s={ip(f, [0, 31], [1.12, 1.28])}><Cocina barraY={1560}><Persona r={TONP} x={540} y={1200} s={1.12} cabeza={{ boca: 'o', cejas: 'arriba', dormido: k > 0.6 }} brazoI={{ e: [-300, 170], m: [-178, 320], mano: 'puño' }} brazoD={{ e: [290, 130], m: [ip(f, [3, 12], [240, 96]), ip(f, [3, 12], [120, -40])], mano: 'puño' }} /><VasoA x={ip(f, [3, 12], [800, 600])} y={ip(f, [3, 12], [1270, 1110])} s={0.8} r={-26 * k} n={ip(f, [12, 31], [0.85, 0.4])} /></Cocina></Cam></Stage>;
};
const P21: React.FC = () => { // y guarda silencio.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 45], [1.02, 1.12])}><PlieguesArriba x={540} y={1060} s={0.98} abre={0.35 + 0.08 * Math.sin(f / 9)} rojo={0.35} ojos="cerrados" boca="sonrisa" /><path d="M20,1330 Q280,1250 540,1320 T1060,1320 L1080,2300 L0,2300 Z" fill="#6a5ae8" {...P} strokeWidth={13} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0,-34 L9,-10 L34,-8 L14,8 L21,33 L0,18 L-21,33 L-14,8 L-34,-8 L-9,-10 Z" transform={`translate(${130 + i * 205},${1450 + (i % 2) * 90}) scale(1.2)`} fill="#ffd23f" {...P} strokeWidth={6} />)}</Cam><Zzz x={760} y={700} s={2} /></LaminaDoc>;
};
const P22: React.FC = () => { // Si perdiste la voz de golpe al gritar,
  const f = useCurrentFrame(), g = f > 22;
  return <Stage bokeh={false}><DefsVz /><Cam cx={540} cy={1040} s={ip(f, [0, 20, 30, 60], [1.05, 1.1, 1.3, 1.36])}><Posada><Pers pantalon="#2a3a6a" r={TON} x={540} y={1200} s={1.08} mov={g ? susto(f, 22) : rebote(f, 1.5, 0.6)} cabeza={{ boca: 'abierta', cejas: g ? 'preocupado' : 'enojo', dormido: !g, parpadea: false, sudor: 1 }} brazoI={{ e: [-250, 150], m: g ? [-60, 10] : [-300, -150], mano: g ? 'abierta' : 'puño', rot: g ? 50 : 0 }} brazoD={{ e: [270, 160], m: [220, 60], mano: 'puño' }} /></Posada>{!g && <Notas x={540} y={960} n={5} />}<Micro x={790} y={1210} s={0.75} r={g ? 60 : 18} />{g && <g transform={`translate(800,770) scale(${pop(f, 24) * 0.8})`}><path d="M-80,-36 L-30,-36 L30,-90 L30,90 L-30,36 L-80,36 Z" fill="#fff" {...P} strokeWidth={11} /><path d="M66,-34 L130,34 M130,-34 L66,34" stroke={INK} strokeWidth={38} strokeLinecap="round" /><path d="M66,-34 L130,34 M130,-34 L66,34" stroke="#ff3a3a" strokeWidth={20} strokeLinecap="round" /></g>}</Cam></Stage>;
};
const P23: React.FC = () => { // o sigues ronco más de tres semanas,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsVz /><Cam cx={540} cy={1070} s={ip(f, [0, 66], [1.02, 1.08])}><Recamara tono={0.3} camaY={2200} hora={0.2} /><Persona r={TONP} x={540} y={1420} s={0.98} cabeza={{ boca: 'triste', cejas: 'preocupado', parpado: 0.35, mira: [0, -0.8] }} brazoI={{ e: [-240, 200], m: [-70, 40], mano: 'abierta', rot: 50 }} brazoD={{ e: [230, 200], m: [200, 380] }} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${220 + i * 320},740) scale(${pop(f, 6 + i * 11) * 1.25})`}><HojaCal x={0} y={0} c={['#ffb03a', '#ff7a3a', '#e8303a'][i]}><T x={0} y={56} t={String(i + 1)} k={120} c="#fff" /></HojaCal></g>)}</Cam></Stage>;
};
const P24: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage colores={['#2a8a9a', '#062a3a']} bokeh={false}><DefsVz /><Cam cx={540} cy={1040} s={ip(f, [0, 32], [1.03, 1.12])}><Consultorio><Persona r={RAM} x={270} y={1190} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0] }} brazoI={{ e: [-230, 200], m: [-180, 370] }} brazoD={{ e: [250, 150], m: [310, 0], mano: 'puño' }} /><Persona r={TONP} x={830} y={1210} s={0.92} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [-0.8, 0], parpadea: false }} brazoI={{ e: [-220, 220], m: [-60, 270], mano: 'puño' }} brazoD={{ e: [220, 220], m: [60, 280], mano: 'puño' }} /><path d="M610,1180 L800,1060 L820,1130 Z" fill="#fff6a0" opacity={0.6} /><g transform="translate(580,1190) rotate(-24)"><rect x={-90} y={-22} width={140} height={44} rx={16} fill="#3a3a4a" {...P} strokeWidth={8} /><circle cx={56} r={27} fill="#fff27a" {...P} strokeWidth={8} /></g><rect x={-400} y={1500} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={10} /></Consultorio></Cam></Stage>;
};
const P25: React.FC = () => { // Tu garganta perdona un karaoke…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 61], [1.02, 1.12])}><FondoTejido /><TopesCorte junta={0.93 + 0.05 * Math.sin(f / 5)} rojo={0.1} ojos="feliz" boca="sonrisa" gorro aire={false} />{[0, 1, 2, 3, 4].map((i) => { const p = ((f + i * 12) % 60) / 60; return <path key={i} d="M0,30 C-46,-4 -30,-42 0,-16 C30,-42 46,-4 0,30 Z" transform={`translate(${540 + Math.sin(i * 2.2) * 130},${1010 - p * 400}) scale(${1.2 + p})`} fill="#ff5a8a" {...P} strokeWidth={5} opacity={1 - p} />; })}</Cam></Stage>;
};
const P26: React.FC = () => { // tus vecinos, quién sabe.
  const f = useCurrentFrame(), CH = REPARTO.chela, CHE = REPARTO.abuelo, KEV = REPARTO.kevin;
  const V: React.FC<{ x: number; y: number; r: Rasgos; t: number }> = ({ x, y, r, t }) => { const on = f > t, id = 'vv' + x + y; return <g transform={`translate(${x},${y})`}><rect x={-165} y={-190} width={330} height={360} rx={14} fill="#fff" {...P} strokeWidth={11} /><clipPath id={id}><rect x={-143} y={-168} width={286} height={316} /></clipPath><rect x={-143} y={-168} width={286} height={316} fill={on ? '#ffe07a' : '#1a2448'} stroke={INK} strokeWidth={7} />{on && <g clipPath={`url(#${id})`}><Persona r={r} x={0} y={150} s={0.62} cabeza={{ boca: 'dientes', cejas: 'enojo', parpado: 0.25, mira: [0, 0.8] }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [180, 60], m: [190 + Math.sin(f / 2) * 20, -110], mano: 'puño' }} /></g>}<rect x={-185} y={160} width={370} height={36} rx={8} fill="#d8dcec" {...P} strokeWidth={9} /></g>; };
  return <Stage colores={['#2a3a6a', '#080a1c']} bokeh={false}><DefsVz /><Cam cx={540} cy={1080} s={ip(f, [0, 120], [1, 1.1])}><rect x={-300} y={470} width={1700} height={2000} fill="#9a4a3a" {...P} strokeWidth={13} />{Array.from({ length: 20 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => <rect key={r + '-' + c} x={-260 + c * 140 + (r % 2) * 70} y={490 + r * 62} width={122} height={44} rx={6} fill="#b05a46" opacity={0.6} />))}<LucesNavidad x0={-60} y0={500} x1={1140} y1={500} n={18} caida={50} /><V x={270} y={770} r={CH} t={6} /><V x={810} y={770} r={CHE} t={16} /><V x={270} y={1210} r={KEV} t={26} /><rect x={-300} y={1610} width={1700} height={900} fill="#eef2ff" {...P} strokeWidth={12} /><Pers pantalon="#2a3a6a" r={TON} x={790} y={1290} s={0.8} mov={rebote(f, 1.4, 0.8)} cabeza={{ boca: 'abierta', cejas: 'arriba', dormido: f < 70, mira: [-0.8, -0.8], sudor: f > 70 ? 1 : 0 }} {...canta(f)} /><Micro x={865} y={1265} s={0.55} r={18} /><Notas x={760} y={1130} n={4} rota /></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [37, P2, 'barrido'], [96, P3, 'zoom'], [134, P4, 'barrido'], [207, P5, 'fundido'], [294, P6, 'zoom'], [367, P7, 'barrido'], [430, P8, 'barrido'], [491, P9, 'destello'], [532, P10, 'zoom'],
  [576, P11, 'fundido'], [600, P12, 'fundido'], [632, P13, 'barrido'], [697, P14, 'empuje'], [729, P15, 'iris'], [792, P16, 'fundido'], [831, P17, 'destello'], [859, P18, 'barrido'], [896, P19, 'zoom'], [965, P20, 'barrido'],
  [996, P21, 'fundido'], [1041, P22, 'destello'], [1101, P23, 'barrido'], [1167, P24, 'iris'], [1199, P25, 'zoom'], [1260, P26, 'empuje'],
];
const CLAVES = ['ronco', 'navideño?', 'cuerdas', 'topes', 'pliegues', 'chocar:', 'cien', 'doscientas', 'gritos,', 'fuerte.', 'irritan', 'hinchan.', 'parejo:', 'escapa', 'puerta', 'bajito?', 'Trampa!', 'Mayo', 'susurrar', 'agua', 'silencio.', 'golpe', 'tres', 'médico.', 'perdona', 'vecinos,'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
