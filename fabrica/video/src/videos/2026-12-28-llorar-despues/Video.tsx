/**
 * ¿Por qué a veces lloras después de la intimidad? (2026-12-28). Protagonista: Toño (con Mariana, el cerebro en la montaña rusa, la mochila del estrés, la Dra. Lupe y la bocina).
 * Ciencia: síntomas poscoitales; 41 % de 1 208 hombres (Maczkowiack y Schweitzer 2018), 46 % de 230 universitarias (Schweitzer 2015); causa sin aclarar. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose } from '../../lib/Reparto';
import { Cerebro } from '../../lib/Cuerpo';
import { Consultorio, Sala, Sillon, TejidoCuerpo, CalleNavidad, NocheNevada, Playa } from '../../lib/Invierno';
import { Cocina, Laboratorio } from '../../lib/Lugares';
import { Bano, Parque, Aula, RayoDolor } from '../../lib/Escenas2';
import { CamaPareja, Corazones, Hormona } from '../../lib/Utileria';
import { Caricatura, Impacto } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal } from '../../lib/Piezas';
import { Chorritos, DefsLg, Lagri } from '../../lib/Lagrima';
import { DefsMr, Feria, EnVia, GraficaB, NubeL, MochilaE, Mascara, OllaP, BocinaP, NotaR, CorazonR, GlobitoD, CabezaL } from '../../lib/Montana';
import tiempos from './tiempos.json';

export const TOTAL = 1396;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, TON = R.tono, LUP = R.doctora;
const TOP: Rasgos = { ...TON, ropa: 'playera', manga: 'corta', color: '#3f9ad8', colorS: '#2a78b0' };
const MAR: Rasgos = { ...R.mariana, ropa: 'playera', manga: 'corta', color: '#ff8ac0', colorS: '#d8669c' };
const D: React.FC = () => <><DefsMr /><DefsLg /></>;
const quieto = { brazoI: { e: [-210, 220] as [number, number], m: [-140, 300] as [number, number] }, brazoD: { e: [210, 220] as [number, number], m: [140, 300] as [number, number] } };
const Preg: React.FC<{ x: number; y: number; r?: number; on: number; s?: number }> = ({ x, y, r = 0, on, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y + Math.sin(f / 6 + x) * 14}) rotate(${r}) scale(${pop(f, on) * s})`}><text textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={240} fill="#ffd23f" stroke={INK} strokeWidth={28} paintOrder="stroke">?</text></g>; };

const P1: React.FC = () => { // ¿Por qué a veces lloras después de la intimidad?
  const f = useCurrentFrame(), z = f > 52, [dx, dy] = shake(f, z && f < 66 ? 12 : 0);
  if (!z) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 500, 1010, 1.2], [32, 420, 960, 1.45], [52, 370, 840, 5]])}><CamaPareja hora={2.4} cobija="#7a4ab0" personas={<><Persona r={MAR} x={740} y={1085} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0.1] }} {...quieto} /><Persona r={TOP} x={370} y={1060} s={0.95} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0.1, -0.4], parpadea: false }} {...quieto} /><Chorritos x={370} y={1060} s={0.95} k={lin(f, [0, 10], [0.5, 1])} /></>} /></Cam></Stage>;
  return <Stage bokeh={false}><TejidoCuerpo tono={0} /><D /><Cam cx={540 - dx} cy={1080 - dy} s={ip(f, [52, 62, 92], [1.9, 1.05, 1.14])}><g transform="translate(540,1080) scale(2.5)"><Cerebro ojos="susto" boca="triste" mira={[0, 0.5]} /></g>{[-1, 1].map((g) => [0, 1, 2].map((i) => { const p = ((f - 52) / 20 + i / 3) % 1; return <Lagri key={g + '-' + i} x={540 + g * (190 + p * 170)} y={1050 + p * 480} s={0.62} cara={false} r={g * -14} seed={i} />; }))}</Cam><Impacto x={540} y={1060} t={(f - 52) / 14} r={430} c="#ffe45a" /></Stage>;
};
const P2: React.FC = () => { // Quizá porque tu cerebro se baja de golpe de la montaña rusa.
  const f = useCurrentFrame(), x = f < 44 ? ip(f, [0, 44], [180, 575], (u) => u) : ip(f, [44, 74, 112], [575, 985, 1280], (u) => u), cae = f > 46, [dx, dy] = shake(f, f > 46 && f < 84 ? 12 : 0);
  return <Stage bokeh={false}><D /><Cam cx={ip(f, [0, 44, 74, 112], [330, 540, 800, 960]) + dx} cy={ip(f, [0, 44, 74, 112], [940, 820, 1180, 1160]) + dy} s={ip(f, [0, 40, 60, 112], [1, 1.25, 1.02, 0.98])} r={cae ? ip(f, [46, 60, 80], [0, -5, 0]) : 0}><Feria><EnVia x={x} s={0.78} ojos={cae ? 'susto' : 'normal'} boca={cae ? 'grande' : 'sonrisa'} llora={cae} />{cae && f < 82 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - 150 + i * 60},${760 + ((f * 40 + i * 130) % 600)} l0,-170`} stroke="#fff" strokeOpacity={0.7} strokeWidth={13} strokeLinecap="round" />)}</Feria></Cam></Stage>;
};
const P3: React.FC = () => { // Y no eres raro.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 40], [1, 1.1])}><Parque camino={1540}><Pers r={R.beto} x={850} y={1090} s={0.92} pantalon="#5a4a3a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Pers r={TON} x={270} y={1090} s={0.94} pantalon="#2a3a6a" cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.9, 0] }} {...pose('encoge', f)} /></Parque></Cam></Stage>;
};
const P4: React.FC = () => { // En una encuesta,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 30], [1.05, 1.12])}><Aula pizarron={<g />}><Pers r={LUP} x={330} y={1080} s={1} pantalon="#3a5a6a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.3] }} {...pose('señala', f)} /><g transform={`translate(800,1120) scale(${pop(f, 2)}) rotate(5)`}><rect x={-190} y={-280} width={380} height={560} rx={30} fill="#a8683a" {...P} strokeWidth={15} /><rect x={-154} y={-226} width={308} height={470} rx={10} fill="#fffaf0" {...P} strokeWidth={9} /><rect x={-80} y={-310} width={160} height={74} rx={20} fill="#c8ccd8" {...P} strokeWidth={11} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(0,${-150 + i * 104})`}><rect x={-126} y={-32} width={64} height={64} rx={12} fill="#fff" {...P} strokeWidth={9} />{f > 5 + i * 5 && <path d="M-116,-4 L-98,18 L-56,-34" stroke="#1fae5a" strokeWidth={17} fill="none" strokeLinecap="round" />}<path d="M-34,-12 L120,-12 M-34,16 L70,16" stroke="#9aa4b8" strokeWidth={13} strokeLinecap="round" /></g>)}</g></Aula></Cam></Stage>;
};
const HOM = [R.oficinista, R.memo, R.leo, R.kevin, R.diego, R.beto, R.ramiro, R.abuelo, TON, { ...R.leo, piel: '#6a3e26', pielS: '#4e2a18', pelo: '#111' }].map((r, i) => ({ ...r, nombre: r.nombre + i }));
const MUJ = [R.ana, R.mariana, R.pareja, R.ximena, R.deportista, R.chela, LUP, R.abuela, { ...R.ana, pelo: '#2a1a14', peloBrillo: '#5a3a2a', piel: '#c8885a', pielS: '#aa6c42' }, { ...R.pareja, pelo: '#d8a03a', peloBrillo: '#f4cc6a', piel: '#f4d0b0', pielS: '#dcb090' }].map((r, i) => ({ ...r, nombre: r.nombre + i }));
const Rejilla10: React.FC<{ g: Rasgos[]; n: number; txt: string; c: string }> = ({ g, n, txt, c }) => { const f = useCurrentFrame(); return <g>{g.map((r, i) => <CabezaL key={i} x={148 + (i % 5) * 196} y={790 + Math.floor(i / 5) * 270} s={0.4} r={r} llora={i < n && f > 10 + i * 4} t={f} on={0} />)}<g transform={`translate(540,1440) scale(${pop(f, 10)})`}><text textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={225} fill={c} stroke={INK} strokeWidth={36} paintOrder="stroke">{txt}</text></g></g>; };
const P5: React.FC = () => { // cuatro de cada diez hombres
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 50], [1, 1.04])}><Rejilla10 g={HOM} n={4} txt="4 de 10" c="#7ad8ff" /></Cam></LaminaDoc>;
};
const P6: React.FC = () => { // lo habían sentido alguna vez.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1040} s={ip(f, [0, 56], [1.05, 1.22])}><Bano lavaboY={1700}><Persona r={{ ...R.memo, lentes: false, ropa: 'albornoz', color: '#8ad0c0', colorS: '#64a898' }} x={540} y={1160} s={1.25} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.4], parpadea: false }} brazoI={{ e: [-230, 200], m: [-190, 380] }} brazoD={{ e: [250, 130], m: [150, -150 + Math.sin(f / 4) * 12], mano: 'puño' }} /><Chorritos x={540} y={1160} s={1.25} k={lin(f, [4, 20], [0.2, 0.9])} lados={[-1]} /></Bano></Cam></Stage>;
};
const P7: React.FC = () => { // En otra, casi la mitad de las mujeres.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 84], [1, 1.05])}><Rejilla10 g={MUJ} n={5} txt="46 %" c="#ffd23f" /></Cam></LaminaDoc>;
};
const P8: React.FC = () => { // Tristeza,
  const f = useCurrentFrame();
  return <Stage colores={['#3a5a9a', '#0c1430']} bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 34], [1, 1.1])}><NocheNevada suelo={1480} muneco={false}><NubeL x={540} y={690} s={1.15} /><Pers r={TON} x={540} y={1150} s={0.95} pantalon="#2a3a6a" cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, 0.8], parpado: 0.35 }} cabezaDy={24} /></NocheNevada></Cam></Stage>;
};
const P9: React.FC = () => { // enojo
  const f = useCurrentFrame(), [dx, dy] = shake(f, 9);
  return <Stage colores={['#c8303a', '#30060c']} bokeh={false}><D /><Cam cx={540 + dx} cy={990 + dy} s={ip(f, [0, 22], [1.1, 1.28])}><g opacity={0.35}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill="#ff9a3a" transform={`translate(540,1000) rotate(${i * 22.5 + f})`} />)}</g><Persona r={{ ...TON, piel: '#c8503a', pielS: '#9a3424' }} x={540} y={1210} s={1.42} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0, 0.2], parpadea: false }} {...pose('jarras', f)} />{[-1, 1].map((g) => [0, 1].map((i) => { const p = (f / 12 + i / 2) % 1; return <circle key={g + '-' + i} cx={540 + g * (250 + p * 160)} cy={860 - p * 130} r={34 + p * 46} fill="#fff" opacity={1 - p} />; }))}</Cam></Stage>;
};
const P10: React.FC = () => { // o llanto,
  const f = useCurrentFrame();
  return <Stage colores={['#4ab0e8', '#0a2a50']} bokeh={false}><D /><Cam cx={540} cy={980} s={ip(f, [0, 22], [1.1, 1.22])}><Persona r={MAR} x={540} y={1200} s={1.4} cabeza={{ boca: 'abierta', cejas: 'preocupado', parpadea: false, dormido: true }} {...pose('encoge', f)} /><Chorritos x={540} y={1200} s={1.4} k={1.1} w={36} /><path d={`M-100,${1560 - f * 4} q80,-50 160,0 t160,0 t160,0 t160,0 t160,0 t160,0 t160,0 t160,0 L1300,2300 L-100,2300 Z`} fill="#7ad2ff" fillOpacity={0.9} {...P} strokeWidth={14} /></Cam></Stage>;
};
const P11: React.FC = () => { // aunque todo haya salido bien.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 62], [1.02, 1.12])}><Playa horizonte={1240}>{[[190, 700, '#ff5aa0', 4], [880, 660, '#ffd23f', 14], [540, 590, '#5ad0ff', 24]].map(([x, y, c, on], i) => { const t = Math.max(0, f - (on as number)) / 22 % 1.5; return <g key={i} opacity={Math.max(0, 1 - t)}>{Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M0,${-30 - t * 110} L0,${-60 - t * 170}`} stroke={c as string} strokeWidth={17} strokeLinecap="round" transform={`translate(${x},${y}) rotate(${k * 30})`} />)}</g>; })}<Pers r={{ ...TOP, color: '#ff8a3a', colorS: '#d8661a' }} x={330} y={1130} s={0.92} pantalon="#3fa8a0" cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.8, 0] }} brazoI={{ e: [-260, 40], m: [-250, -170], mano: 'puño' }} brazoD={{ e: [220, 190], m: [215, 330] }} /><Pers r={{ ...R.mariana, ropa: 'vestido', manga: 'ninguna', color: '#ffd23f', colorS: '#d8a818', color2: '#ff5aa0' }} x={750} y={1130} s={0.9} pantalon="#7a4a2e" cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-0.8, 0] }} brazoI={{ e: [-210, 190], m: [-235, 330] }} brazoD={{ e: [260, 40], m: [250, -170], mano: 'pulgar' }} /><Corazones x={540} y={900} n={6} /></Playa></Cam></Stage>;
};
const P12: React.FC = () => { // ¿La causa?
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 30], [1.3, 1.02])}><g transform="translate(540,1090) scale(1.9)"><Cerebro ojos="normal" boca="plana" mira={[Math.sin(f / 5), -0.3]} /></g><g transform={`translate(${ip(f, [0, 28], [250, 760])},${1000 + Math.sin(f / 5) * 40})`}><path d="M130,130 L290,300" stroke={INK} strokeWidth={84} strokeLinecap="round" /><path d="M130,130 L290,300" stroke="#c87a3a" strokeWidth={54} strokeLinecap="round" /><circle r={190} fill="#dff6ff" fillOpacity={0.35} stroke={INK} strokeWidth={54} /><circle r={190} fill="none" stroke="#ffd23f" strokeWidth={28} /><path d="M-110,-80 Q-70,-130 0,-138" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" /></g></Cam></LaminaDoc>;
};
const P13: React.FC = () => { // Todavía no está clara.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 45], [1.02, 1.12])}><Laboratorio mesa={false}><Pers r={R.ramiro} x={540} y={1130} s={1.1} pantalon="#4a4a5a" cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [Math.sin(f / 8), -0.6] }} {...pose('encoge', f)} /><Preg x={210} y={820} r={-14} on={2} /><Preg x={870} y={820} r={12} on={10} /></Laboratorio></Cam></Stage>;
};
const P14: React.FC = () => { // Se sospecha del bajón de hormonas
  const f = useCurrentFrame(), t = ip(f, [0, 26, 48], [0.2, 0.46, 0.96], (u) => u), cae = t > 0.47;
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 57], [1, 1.05])}><g transform="translate(0,70)"><GraficaB t={t}>{(x, y) => <g><Hormona x={x - 60} y={y - 120} s={1.05} c="#ffb03a" ojos={cae ? 'susto' : 'feliz'} boca={cae ? 'o' : 'grande'} brazos={cae ? [-120, 120] : [20, -20]} rot={cae ? 16 : -10} /><Hormona x={x + 90} y={y - 200} s={0.85} c="#ff7ac0" acc="moño" ojos={cae ? 'susto' : 'feliz'} boca={cae ? 'o' : 'grande'} brazos={cae ? [-120, 120] : [20, -20]} rot={cae ? 24 : 6} seed={2} /></g>}</GraficaB></g></Cam></LaminaDoc>;
};
const P15: React.FC = () => { // y del estrés que ya traías cargando.
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 7)) * 14;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 75], [1.02, 1.12])}><CalleNavidad suelo={1560}><MochilaE x={650} y={1080 + b} s={0.92} r={8} /><Pers r={TON} x={380} y={1240 + b} s={0.92} pantalon="#2a3a6a" inclina={-10} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [-0.4, 0.6], sudor: 1 }} brazoI={{ e: [-230, 190], m: [-120, 70], mano: 'puño' }} brazoD={{ e: [230, 190], m: [120, 70], mano: 'puño' }} /></CalleNavidad></Cam></Stage>;
};
const P16: React.FC = () => { // Y a veces ni siquiera es tristeza:
  const f = useCurrentFrame(), k = ip(f, [22, 40], [0, 1]);
  return <Stage bokeh={false}><TejidoCuerpo frio={0.8} /><D /><Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.02, 1.12])}><Lagri x={170} y={1420} s={1.1} ojos="feliz" boca="grande" seed={3} /><Lagri x={910} y={1450} s={1.2} ojos="feliz" boca="grande" seed={5} /><Lagri x={190} y={820} s={0.9} ojos="feliz" seed={7} /><Lagri x={540} y={1130} s={3.1} ojos="feliz" boca="grande" /><Mascara x={540 + k * 300} y={1200 - k * 270} s={1.5 - k * 0.35} r={k * 28} /></Cam>{k > 0.5 && <Impacto x={540} y={1130} t={(f - 34) / 16} r={350} c="#fff27a" />}</Stage>;
};
const P17: React.FC = () => { // es puro alivio.
  const f = useCurrentFrame(), k = ip(f, [6, 18], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 55], [1.08, 1])}><Cocina barraY={1560}><OllaP x={540} y={1240} s={1.02} k={k} /></Cocina></Cam></Stage>;
};
const P18: React.FC = () => { // No significa que no quieras a tu pareja.
  const f = useCurrentFrame(), k = ip(f, [30, 40], [0, 1]);
  return <Stage colores={['#d84a8a', '#3a0a2a']} bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 70], [1.02, 1.1])}><g opacity={0.25}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill="#ffd0e8" transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>{k < 0.5 ? <CorazonR x={540} y={890} s={1.05 * (1 - k)} roto={0.7} /> : <CorazonR x={540} y={880} s={1.05 * pop(f, 35)} />}<Persona r={TOP} x={300} y={1360} s={0.9} cabeza={{ boca: k > 0.5 ? 'grande' : 'ondulada', cejas: k > 0.5 ? 'arriba' : 'preocupado', mira: [0.6, -0.8] }} {...(k > 0.5 ? pose('celebra', f) : quieto)} /><Persona r={MAR} x={780} y={1360} s={0.86} cabeza={{ boca: k > 0.5 ? 'grande' : 'ondulada', cejas: 'arriba', mira: [-0.6, -0.8] }} {...quieto} /></Cam>{k > 0.4 && <Impacto x={540} y={850} t={(f - 34) / 16} r={330} c="#fff" />}</Stage>;
};
const P19: React.FC = () => { // Puede ayudar hablarlo,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 42], [1.02, 1.1])}><Sala piso={1520}><Sillon x={540} y={1230} w={820} c="#3a8a8a" /><Persona r={TOP} x={310} y={1290} s={0.88} alto={330} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [0.9, 0] }} brazoI={{ e: [-190, 220], m: [-90, 300] }} brazoD={{ e: [220, 160], m: [180, 40], mano: 'abierta' }} /><Persona r={MAR} x={770} y={1290} s={0.86} alto={330} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.9, 0] }} brazoI={{ e: [-190, 220], m: [-90, 300] }} brazoD={{ e: [190, 220], m: [90, 300] }} /><g transform={`translate(320,800) scale(.86) scale(${pop(f, 2)})`}><GlobitoD x={0} y={0} s={1.05} lado={-1}><Lagri x={0} y={8} s={0.8} ojos="normal" boca="triste" /></GlobitoD></g><g transform={`translate(770,800) scale(.86) scale(${pop(f, 14)})`}><GlobitoD x={0} y={0} s={1.05} c="#ffe0ec"><CorazonR x={0} y={-12} s={0.42} /></GlobitoD></g></Sala></Cam></Stage>;
};
const P20: React.FC = () => { // o pedir un abrazo.
  const f = useCurrentFrame(), k = ip(f, [0, 12], [1, 0]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1040} s={ip(f, [0, 43], [1.05, 1.24])}><NocheNevada suelo={1540}><Pers r={R.mariana} x={650 + k * 200} y={1120} s={0.98} inclina={-9} pantalon="#4a3a7a" cabeza={{ dormido: true, boca: 'sonrisa', cejas: 'normal' }} brazoI={{ e: [-230, 190], m: [-330, 130], mano: 'puño' }} brazoD={{ e: [220, 200], m: [120, 290] }} /><Pers r={{ ...TON, ropa: 'sueter', manga: 'larga', color: '#e8453a', colorS: '#b8302a', color2: '#ffd23f' }} x={410 - k * 200} y={1130} s={1.04} inclina={9} pantalon="#2a3a6a" cabeza={{ dormido: true, boca: 'grande', cejas: 'arriba' }} brazoI={{ e: [-230, 200], m: [-130, 290] }} brazoD={{ e: [260, 200], m: [330 + k * 40, 90], mano: 'abierta' }} /><Corazones x={540} y={800} n={7} /></NocheNevada></Cam></Stage>;
};
const P21: React.FC = () => { // Pero si te pasa seguido,
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1090} s={ip(f, [0, 42], [1, 1.06])}>{Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`translate(${200 + (i % 4) * 228},${780 + Math.floor(i / 4) * 300}) scale(${0.86 * pop(f, i * 2)})`}><HojaCal x={0} y={0} c="#e8453a"><Lagri x={0} y={18} s={0.62} ojos={i % 3 ? 'sueño' : 'susto'} boca="triste" seed={i} /></HojaCal></g>)}</Cam></LaminaDoc>;
};
const P22: React.FC = () => { // te angustia,
  const f = useCurrentFrame(), a = f * 5;
  return <Stage colores={['#5a3a8a', '#12081e']} bokeh={false}><D /><Cam cx={540} cy={1000} s={ip(f, [0, 27], [1.05, 1.22])}><g transform={`translate(540,800) rotate(${a})`} opacity={0.6}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} r={330 + i * 90} fill="none" stroke="#c8a0ff" strokeWidth={20} strokeDasharray={`${220 + i * 60} ${160 + i * 40}`} />)}</g><Persona r={TOP} x={540} y={1210} s={1.35} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [Math.sin(f / 3) * 0.6, 0], sudor: 1, parpadea: false }} brazoI={{ e: [-270, 130], m: [-185, -130], mano: 'abierta' }} brazoD={{ e: [270, 130], m: [185, -130], mano: 'abierta' }} /></Cam></Stage>;
};
const P23: React.FC = () => { // o hay dolor,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1140} s={ip(f, [0, 30], [1.02, 1.14])}><Bano lavaboY={2100}><Pers r={{ ...MAR, ropa: 'albornoz', color: '#c8b0f0', colorS: '#a088d0' }} x={540} y={1090} s={1.08} pantalon="#7a4a2e" cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.8], parpadea: false }} brazoI={{ e: [-230, 200], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [230, 200], m: [60, 330], mano: 'puño' }} /><circle cx={540} cy={1450} r={150 + Math.sin(f / 3) * 14} fill="#ff2a2a" opacity={0.3} /><RayoDolor x={330} y={1430} s={1.3} r={-24} /><RayoDolor x={750} y={1430} s={1.3} r={24} /></Bano></Cam></Stage>;
};
const P24: React.FC = () => { // busca ayuda profesional.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 60], [1, 1.1])}><Consultorio piso={1520}><Pers r={LUP} x={290} y={1080} s={0.98} pantalon="#3a5a6a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('ok', f)} /><Pers r={TON} x={800} y={1080} s={0.94} pantalon="#2a3a6a" cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.8, 0] }} {...pose('pulgar', f)} /></Consultorio></Cam></Stage>;
};
const P25: React.FC = () => { // Y si tu pareja llora, tranquilo:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1020} s={ip(f, [0, 66], [1.12, 1.24])}><CamaPareja hora={2.4} cobija="#3a8a6a" personas={<><Persona r={MAR} x={745} y={1085} s={0.84} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, 0.4], parpadea: false }} {...quieto} /><Chorritos x={745} y={1085} s={0.84} /><Persona r={TOP} x={350} y={1065} s={0.92} cabeza={{ boca: f > 36 ? 'ondulada' : 'dientes', cejas: 'preocupado', mira: [0.95, 0], sudor: 1 }} brazoI={{ e: [-210, 220], m: [-140, 300] }} brazoD={{ e: [260, 170], m: [270, 10 + Math.sin(f / 3) * 14], mano: 'abierta' }} /></>} /></Cam></Stage>;
};
const P26: React.FC = () => { // no fue tu playlist.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1110, 1.35], [18, 540, 1080, 1], [102, 540, 1080, 1.1]])}><Sala piso={1560}><BocinaP x={700} y={1230} s={1.05} r={Math.sin(f / 5) * 3} ojos={f > 40 ? 'susto' : 'sueño'} boca={f > 40 ? 'o' : 'triste'} />{[0, 1, 2, 3].map((i) => { const p = (f / 50 + i / 4) % 1; return <NotaR key={i} x={760 + Math.sin(i * 2 + p * 5) * 150} y={930 - p * 420} s={0.7 + p * 0.3} r={Math.sin(f / 7 + i) * 18} c={['#ffd23f', '#5ad0ff', '#ff8ac0', '#7ed957'][i]} />; })}<Pers r={TOP} x={270} y={1130} s={0.95} pantalon="#6a7ab8" cabeza={{ boca: f > 30 ? 'culpable' : 'o', cejas: f > 30 ? 'picaro' : 'arriba', mira: f > 30 ? [0, 0] : [0.9, 0.2] }} {...pose(f > 30 ? 'encoge' : 'señala', f)} /></Sala></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [86, P2, 'zoom'], [198, P3, 'iris'], [238, P4, 'barrido'], [267, P5, 'zoom'], [316, P6, 'fundido'], [370, P7, 'empuje'], [454, P8, 'fundido'], [486, P9, 'destello'],
  [505, P10, 'barrido'], [528, P11, 'iris'], [591, P12, 'zoom'], [620, P13, 'barrido'], [665, P14, 'empuje'], [722, P15, 'barrido'], [796, P16, 'zoom'], [857, P17, 'fundido'], [912, P18, 'iris'],
  [984, P19, 'barrido'], [1025, P20, 'fundido'], [1068, P21, 'empuje'], [1110, P22, 'zoom'], [1137, P23, 'barrido'], [1167, P24, 'iris'], [1227, P25, 'fundido'], [1294, P26, 'destello'],
];
const CLAVES = ['lloras', 'golpe', 'raro', 'encuesta', 'cuatro', 'hombres', 'mitad', 'mujeres', 'tristeza', 'enojo', 'llanto', 'bien', 'causa', 'clara', 'bajón', 'hormonas', 'estrés', 'alivio', 'quieras', 'hablarlo', 'abrazo', 'seguido', 'angustia', 'dolor', 'ayuda', 'tranquilo', 'playlist'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
