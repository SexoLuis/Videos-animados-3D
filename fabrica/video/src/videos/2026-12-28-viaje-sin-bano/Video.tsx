/**
 * ¿Por qué no puedes ir al baño cuando viajas? (2026-12-28, segunda tanda). Protagonista: Memo (con su intestino de gorro de dormir, el caracol, la popó-piedra y el Dr. Ramiro).
 * Ciencia: el viaje cambia comidas, sueño, horario y baño; sentado, con poca agua y fibra el colon va lento; aguantarse = más agua absorbida (Cleveland Clinic, NIDDK). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, salto, rebote } from '../../lib/Reparto';
import { Consultorio, Sala, Playa, CalleNavidad } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Bano, Parque, RayoDolor } from '../../lib/Escenas2';
import { Recamara, Reloj, Plato, Vaso } from '../../lib/Escenarios';
import { Cielo, Avion, Cabina, Aeropuerto } from '../../lib/Oido';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Piernas, HojaCal, Celular, Gotita } from '../../lib/Piezas';
import { Corazones } from '../../lib/Utileria';
import { DefsV, FondoTejido, ColonMarco } from '../../lib/Vientre';
import { DefsF, PopoP, ColonTunel, TazaFrente } from '../../lib/Flota';
import { DefsLg, Lagri } from '../../lib/Lagrima';
import { DefsT, SentadoTaza, Telarana, PuertaB } from '../../lib/Trono';
import { DefsC, Timbre, PuertaColon } from '../../lib/Cafe';
import { DefsVi, IntP, PiedraP, BotellaA, ManzanaP, PapayaP, PapasP, CaracolV, MaletaV, CalzonV, CepilloV, SobreV, BanoFeo, Candado } from '../../lib/Viaje';
import tiempos from './tiempos.json';

export const TOTAL = 1490;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, RAM = R.ramiro;
const ME: Rasgos = { ...R.memo, lentes: false };
const MV: Rasgos = { ...ME, ropa: 'chamarra', color: '#ff8a3a', colorS: '#d8661a', color2: '#f4f1ea', accesorio: '#3ac8a0', manga: 'larga' };
const D: React.FC = () => <><DefsVi /><DefsF /><DefsLg /><DefsT /><DefsC /><DefsV /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={1080} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };

const P1: F = () => { // ¿Por qué no puedes ir al baño cuando viajas?
  const f = useCurrentFrame(), z = f > 42, [dx, dy] = shake(f, z && f < 56 ? 12 : 0);
  if (!z) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1080, 1.05], [26, 540, 1090, 1.15], [42, 540, 1180, 5]])}><Bano lavaboY={2400}><SentadoTaza x={540} y={1330} s={0.92} pantalon="#5a7ae0" piel={ME.piel}><Persona r={MV} x={540} y={975} s={0.95} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0, 0.2], sudor: 1 }} brazoI={{ e: [-250, 200], m: [-160, 360], mano: 'puño' }} brazoD={{ e: [250, 200], m: [160, 360], mano: 'puño' }} /></SentadoTaza></Bano></Cam></Stage>;
  return <Stage bokeh={false}><D /><Cam cx={540 - dx} cy={1100 - dy} s={ip(f, [42, 54, 74], [1.7, 1, 1.06])}><FondoTejido /><ColonMarco ojos="enojo" boca="plana" c="#f0805e" /><IntP x={540} y={1170} s={0.72} brazos="cruza" ojos="enojo" boca="plana" patas={false} /></Cam><Impacto x={540} y={1120} t={(f - 42) / 15} r={440} c="#fff27a" /></Stage>;
};
const P2: F = () => { // Porque a tu intestino nadie le avisó
  const f = useCurrentFrame();
  return <S d={62}><Recamara hora={8} camaY={1250}><IntP x={400} y={1200} s={0.98} acc="gorro" ojos="susto" boca="o" mira={[0.8, -0.3]} brazos="abajo" /><g transform={`translate(830,1000) scale(${pop(f, 10)}) rotate(${Math.sin(f / 6) * 5})`}><SobreV x={0} y={0} s={0.95} no={f > 26} /></g></Recamara></S>;
};
const P3: F = () => { // de las vacaciones.
  const f = useCurrentFrame();
  return <S d={40} s0={1.02}><Playa horizonte={1120}><Pers r={{ ...R.memo, ropa: 'playera' }} x={300} y={1080} s={0.96} pantalon="#3ac8a0" mov={salto(f, 8, 120)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} /><IntP x={790} y={1240} s={0.8} acc="gorro" ojos="susto" boca="triste" mira={[-0.8, -0.3]} maleta={false} /></Playa></S>;
};
const P4: F = () => { // Él ama la rutina:
  const f = useCurrentFrame();
  return <S d={48}><Sala piso={1560}><IntP x={400} y={1190} s={1} ojos="feliz" boca="grande" brazos="arriba" /><g transform="translate(800,1130)"><rect x={-130} y={-20} width={260} height={470} rx={24} fill="#8a5a3a" {...P} strokeWidth={14} /><path d={`M0,210 L${Math.sin(f / 6) * 60},350`} stroke={INK} strokeWidth={14} /><circle cx={Math.sin(f / 6) * 60} cy={360} r={40} fill="#ffd23f" {...P} strokeWidth={11} /></g><Reloj x={800} y={1040} r={150} hora={7} ojos="feliz" /><Corazones x={560} y={900} n={6} /></Sala></S>;
};
const P5: F = () => { // tu desayuno,
  const f = useCurrentFrame();
  return <S d={30} s0={1.05} s1={1.14}><Cocina barraY={1430}><IntP x={540} y={1130} s={0.95} ojos="feliz" boca="grande" brazos="jarras" patas={false} /></Cocina><g transform={`translate(0,${ip(f, [0, 10], [80, 0])})`}><Plato x={540} y={1450} s={1.35} montaña={0.7} /><Vaso x={900} y={1440} /><ManzanaP x={190} y={1370} s={0.72} /></g></S>;
};
const P6: F = () => { // tu horario,
  const f = useCurrentFrame(), v = Math.sin(f * 2.2) * 5;
  return <L tono="ambar" d={28} s1={1.14}><g transform={`rotate(${v},540,1080)`}>{[-1, 1].map((g) => <g key={g}><path d={`M${540 + g * 190},1330 l${g * 80},110`} stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d={`M${540 + g * 90 - 150 + (g > 0 ? 120 : 0)},790 a96,96 0 0 1 150,-40 Z`} fill="#ffd23f" {...P} strokeWidth={13} transform={`translate(${g * 40},0)`} /></g>)}<Reloj x={540} y={1080} r={300} hora={7} ojos="feliz" /></g></L>;
};
const P7: F = () => { // tu baño.
  const f = useCurrentFrame();
  return <S d={28} s0={1.02} s1={1.12}><Bano lavaboY={2400}><g opacity={0.6} transform={`rotate(${f * 0.8},540,1150)`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1150 L480,300 L600,300 Z" fill="#fff6a0" transform={`rotate(${i * 30},540,1150)`} />)}</g><TazaFrente x={540} y={1240} s={1.15} /><g transform="translate(540,870)"><path transform="scale(2)" d="M0,20 C-44,-14 -30,-44 0,-24 C30,-44 44,-14 0,20 Z" fill="#ff5a7a" {...P} /></g><Corazones x={250} y={1050} n={5} /><Corazones x={840} y={1050} n={5} /></Bano></S>;
};
const P8: F = () => { // Pero viajas…
  const f = useCurrentFrame();
  return <S d={40}><Cielo vel={14}><Avion x={ip(f, [0, 34], [-100, 560], (u) => u)} y={1100} s={1.06} r={-9} boca="grande" /></Cielo></S>;
};
const P9: F = () => { // y todo cambia.
  const f = useCurrentFrame(), a = f / 9;
  const it = [<Reloj key="a" x={0} y={0} r={96} hora={f / 4} ojos="sueño" />, <g key="b" transform="scale(0.62)"><ManzanaP x={0} y={0} ojos="susto" boca="o" /></g>, <g key="c" transform="scale(0.4)"><TazaFrente x={0} y={0} /></g>, <g key="d" transform="scale(0.4)"><path d="M0,0" /><HojaCal x={0} y={0} s={1.7} c="#6a5ae8"><text y={50} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={120} fill={INK}>?</text></HojaCal></g>];
  return <L tono="noche" d={42} s1={1.08}>{[0, 1, 2].map((i) => <ellipse key={i} cx={540} cy={1090} rx={360 - i * 40} ry={400 - i * 40} fill="none" stroke="#d0c0ff" strokeWidth={12} strokeDasharray="120 90" strokeDashoffset={-f * 16 - i * 50} opacity={0.5} />)}<g transform={`rotate(${Math.sin(f / 4) * 12},540,1100)`}><IntP x={540} y={1080} s={0.7} acc="gorro" ojos="susto" boca="o" brazos="arriba" /></g>{it.map((e, i) => <g key={i} transform={`translate(${540 + Math.cos(a + i * 1.57) * 345},${1090 + Math.sin(a + i * 1.57) * 440})`}>{e}</g>)}</L>;
};
const P10: F = () => { // Pasas horas sentado,
  const f = useCurrentFrame();
  return <S d={50} cy={1040}><Cabina asientos={[540]} asientoY={1080}><Persona r={MV} x={540} y={1130} s={0.98} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.5, mira: [0.6, -0.5] }} /><g transform={`translate(860,740) scale(${pop(f, 4)})`}><Reloj x={0} y={0} r={130} hora={2 + f / 7} ojos="sueño" /></g></Cabina></S>;
};
const P11: F = () => { // y sin movimiento,
  const f = useCurrentFrame();
  return <L tono="vino" d={40} fuera={<Callout x={196} y={1330} tx={240} ty={1620} t="Colon" s={1.8} o={lin(f, [6, 11], [0, 1])} />}><path d="M120,300 Q150,900 60,1300 Q40,1700 60,2300 L1020,2300 Q1040,1700 1020,1300 Q930,900 960,300 Z" fill="#ffd8c0" fillOpacity={0.35} stroke="#fff" strokeOpacity={0.7} strokeWidth={11} /><ColonMarco onda={0.2 + f / 240} ojos="sueño" boca="bostezo" /><IntP x={540} y={1180} s={0.56} patas={false} brazos="no" ojos="cerrados" boca="plana" /><Zzz x={650} y={1080} s={1.6} /></L>;
};
const P12: F = () => { // él también se hace lento.
  const f = useCurrentFrame();
  return <S d={52} s1={1.04}><ColonTunel a={620} b={1470}><CaracolV x={430 + f * 1.3} y={1310} s={1}><PopoP x={-40} y={-350} s={0.82} ojos="sueño" boca="bostezo" /></CaracolV></ColonTunel></S>;
};
const P13: F = () => { // Tomas poca agua
  const f = useCurrentFrame();
  return <S d={36}><Aeropuerto piso={1560} banca={false}><Pers r={MV} x={300} y={1100} s={0.96} pantalon="#3a4a7a" cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.9, 0.3] }} {...pose('encoge', f)} /><BotellaA x={800} y={1230} s={1.2} nivel={0.1} ojos="sueño" boca="triste" /></Aeropuerto></S>;
};
const P14: F = () => { // y comes menos fibra.
  const f = useCurrentFrame(), k = ip(f, [6, 44], [0, 1], (u) => u);
  return <S d={48}><Cocina barraY={1520}><g transform={`translate(${k * 330},0)`}><ManzanaP x={655} y={1330 - Math.abs(Math.sin(f / 3)) * 18} s={0.86} ojos="sueño" boca="triste" patas /></g><g transform={`translate(${k * 220},0)`}><PapayaP x={925} y={1270 - Math.abs(Math.cos(f / 3)) * 18} s={0.9} ojos="sueño" boca="triste" /></g><PapasP x={330} y={1310} s={1.25 * pop(f, 0)} /></Cocina></S>;
};
const P15: F = () => { // Y lo peor:
  const f = useCurrentFrame(), [dx] = shake(f, 7);
  return <S d={26} s0={1.3} s1={1.75} cx={540 + dx} cy={1010} c={['#e83a4a', '#3a0414']}>{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M540,1000 L500,-400 L580,-400 Z" fill="#ff7a6a" opacity={0.35} transform={`rotate(${i * 25.7 + f * 0.6},540,1000)`} />)}<Persona r={ME} x={540} y={1210} s={1.1} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 0], sudor: 1 }} /></S>;
};
const P16: F = () => { // te dan ganas,
  const f = useCurrentFrame(), v = Math.sin(f * 1.4) * 8;
  return <S d={33}><CalleNavidad suelo={1560}><Piernas x={540 + v} y={1090 + 415 * 0.98} s={1.12} c="#3a4a7a" cruza={0.9} /><Persona r={MV} x={540 + v} y={1090} s={0.98} inclina={v * 0.5} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.7, 0], sudor: 1 }} brazoI={{ e: [-240, 220], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [240, 220], m: [60, 330], mano: 'puño' }} />{[-1, 1].map((g) => <path key={g} d={`M${540 + g * 330},1180 q${g * 40},60 0,120 t0,120`} stroke="#ffe45a" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f)} />)}</CalleNavidad></S>;
};
const P17: F = () => { // pero ese baño no es el tuyo…
  const f = useCurrentFrame(), on = f % 23 < 18 ? 1 : 0.55;
  return <Stage bokeh={false} colores={['#4a6a4a', '#0a140c']}><D /><Cam {...camViaje(f, [[0, 540, 1080, 1.25], [18, 540, 1080, 0.98], [70, 540, 1060, 1.12]])}><rect x={-300} y={-200} width={1700} height={2400} fill="#4e6a50" />{Array.from({ length: 13 }).map((_, i) => Array.from({ length: 10 }).map((_, j) => <rect key={i + '-' + j} x={-280 + j * 170} y={-180 + i * 150} width={158} height={138} rx={8} fill={(i * 7 + j * 3) % 5 ? '#5e7e5e' : '#48624a'} />))}<rect x={-300} y={1600} width={1700} height={800} fill="#3a4a3a" {...P} strokeWidth={14} /><path d="M540,340 L60,1800 L1020,1800 Z" fill="#f4ff9a" opacity={0.22 * on} /><Telarana x={-20} y={470} s={0.9} arana /><Telarana x={1100} y={470} s={0.8} g={-1} /><BanoFeo x={540} y={1190} s={0.98} />{[0, 1, 2].map((i) => { const p = (f / 40 + i / 3) % 1; return <path key={i} d="M0,0 q-34,-40 0,-80 q34,-40 0,-80" transform={`translate(${300 + i * 240},${960 - p * 160})`} stroke="#c8e86a" strokeWidth={18} fill="none" strokeLinecap="round" opacity={1 - p} />; })}</Cam></Stage>;
};
const P18: F = () => { // y te aguantas.
  const f = useCurrentFrame(), t = Math.abs(Math.sin(f / 2.4));
  return <S d={40}><FondoTejido /><PuertaColon x={690} y={1120} s={1.12} abre={0} /><Candado x={690} y={1240} s={1.25 * pop(f, 4)} r={Math.sin(f * 2) * 5} /><PopoP x={210} y={1420} s={0.95} ojos="susto" boca="grande" mira={[1, -0.2]} r={t * 8} />{t > 0.8 && <path d="M330,1210 l50,-60 M350,1270 l76,-20 M340,1330 l70,24" stroke="#fff27a" strokeWidth={18} strokeLinecap="round" />}</S>;
};
const P19: F = () => { // Mientras esperas,
  const f = useCurrentFrame();
  return <S d={36}><ColonTunel a={620} b={1470}><PopoP x={420} y={1290} s={1.25} ojos="sueño" boca="plana" mira={[0.8, -0.6]} /><Reloj x={800} y={1010} r={130} hora={f / 5} ojos="sueño" /></ColonTunel></S>;
};
const P20: F = () => { // el colon sigue absorbiendo agua.
  const f = useCurrentFrame(), k = lin(f, [0, 64], [0, 1]);
  return <S d={66} s0={1.08} s1={1}><ColonTunel a={620} b={1470}>{Array.from({ length: 12 }).map((_, i) => { const p = (f / 30 + i / 12) % 1, arr = i % 2 ? 1 : -1, x = 540 + ((i * 37) % 9 - 4) * 66; return <Lagri key={i} x={x + p * ((i % 5) - 2) * 40} y={1070 + arr * (90 + p * 440)} s={0.42 * (1 - p * 0.3)} r={arr > 0 ? 180 : 0} cara={false} seed={i} />; })}<PopoP x={540} y={1070} s={1.35 - k * 0.32} ojos="susto" boca="o" mira={[0, k > 0.5 ? 0.7 : -0.7]} grasa={0.8 - k * 0.8} /></ColonTunel><Callout x={250} y={1520} tx={290} ty={1650} t="Agua" s={1.8} o={lin(f, [8, 13], [0, 1])} /></S>;
};
const P21: F = () => { // Lo que era suave…
  const f = useCurrentFrame();
  return <L tono="ambar" d={38}><ellipse cx={540} cy={1420} rx={430} ry={130} fill="#ff9ac0" {...P} strokeWidth={15} /><path d="M160,1390 Q540,1270 920,1390" stroke="#ffd0e4" strokeWidth={24} fill="none" strokeLinecap="round" />{[-1, 1].map((g) => <circle key={g} cx={540 + g * 420} cy={1430} r={34} fill="#ffd23f" {...P} strokeWidth={11} />)}<PopoP x={540} y={1160} s={1.55} ojos="feliz" aplasta={0.14 + 0.1 * Math.sin(f / 3)} />{[[200, 860], [860, 820], [900, 1130]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) scale(${0.8 + 0.4 * Math.sin(f / 5 + i)})`} d="M0,-70 L14,-14 L70,0 L14,14 L0,70 L-14,14 L-70,0 L-14,-14 Z" fill="#fff" {...P} strokeWidth={9} />)}</L>;
};
const P22: F = () => { // se vuelve piedra.
  const f = useCurrentFrame(), y = ip(f, [0, 9], [-500, 0], (u) => u * u), [dx, dy] = shake(f, f > 9 && f < 24 ? 18 : 0);
  return <S d={40} cx={540 + dx} cy={1070 + dy} c={['#5a6478', '#12141c']}><path d="M-300,1500 L1380,1500 L1380,2400 L-300,2400 Z" fill="#6a5a50" {...P} strokeWidth={15} />{f > 9 && <path d="M540,1520 l-150,80 l-60,-20 l-190,120 M540,1520 l170,60 l50,70 l220,40 M540,1520 l20,130 l-60,90" stroke={INK} strokeWidth={17} fill="none" strokeLinejoin="round" />}<PiedraP x={540} y={1190 + y} s={1.75} ojos={f > 14 ? 'enojo' : 'susto'} />{f > 9 && [-1, 1].map((g) => [0, 1, 2].map((i) => { const p = Math.min(1, (f - 9) / 18); return <circle key={g + '-' + i} cx={540 + g * (260 + p * (160 + i * 60))} cy={1500 - i * 50 * p} r={60 * (1 - p * 0.5)} fill="#c8b8a8" opacity={1 - p} />; }))}<Impacto x={540} y={1300} t={(f - 9) / 16} r={460} c="#fff27a" /></S>;
};
const P23: F = () => { // ¿Cómo lo convences?
  const f = useCurrentFrame();
  return <S d={42}><Sala piso={1560}><Pers r={ME} x={280} y={1110} s={0.95} pantalon="#3a4a7a" cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0.9, 0.1] }} {...pose('encoge', f)} /><IntP x={790} y={1210} s={0.88} ojos="enojo" boca="plana" brazos="cruza" mira={[0.9, -0.3]} acc="gorro" /></Sala></S>;
};
const P24: F = () => { // Agua, fruta,
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 4)) * 30;
  return <S d={34}><Parque camino={1560}><BotellaA x={300} y={1230 - b} s={1.12 * pop(f, 0)} brazos /><PapayaP x={650} y={1270 - Math.abs(Math.cos(f / 4)) * 30} s={1.1 * pop(f, 14)} /><ManzanaP x={890} y={1360 - b} s={1.05 * pop(f, 18)} /></Parque></S>;
};
const P25: F = () => { // caminar,
  const f = useCurrentFrame();
  return <S d={22}><Playa horizonte={1050}><Pers r={R.memo} x={330} y={1080} s={0.94} pantalon="#3ac8a0" mov={rebote(f, 1.6)} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={{ e: [-250, 150], m: [-140, 80 + Math.sin(f / 2) * 60], mano: 'puño' }} brazoD={{ e: [250, 150], m: [140, 80 - Math.sin(f / 2) * 60], mano: 'puño' }} /><IntP x={790} y={1240 - Math.abs(Math.sin(f / 2.4)) * 26} s={0.8} acc="sombrero" ojos="feliz" boca="grande" brazos="saluda" camina={1} /></Playa></S>;
};
const P26: F = () => { // y ve al baño a la primera señal.
  const f = useCurrentFrame(), k = ip(f, [24, 52], [0, 1]), on = f > 14;
  if (f < 24) return <S d={24} s0={1} s1={1.12}><FondoTejido /><IntP x={350} y={1230} s={0.95} ojos="feliz" boca="grande" brazos="saluda" /><Timbre x={790} y={980} s={1.25} aprieta={on ? 1 : 0} /></S>;
  return <S d={62}><Bano lavaboY={2400}><PuertaB x={760} y={1090} s={0.98} abre={k} /><Pers r={MV} x={ip(f, [24, 60], [120, 420])} y={1100} s={0.94} pantalon="#3a4a7a" mov={rebote(f, 2)} inclina={8} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [0.9, 0] }} {...pose('señala', f)} />{[0, 1, 2].map((i) => <path key={i} d={`M${-60 + (f * 5) % 60},${1000 + i * 150} l130,0`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} />)}</Bano></S>;
};
const P27: F = () => { // Casi siempre se arregla en unos días.
  const f = useCurrentFrame();
  return <L tono="petroleo" d={54}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${210 + i * 330},770) scale(${1.15 * pop(f, 2 + i * 10)})`}><HojaCal x={0} y={0} c={['#e8303a', '#ffb03a', '#4cba4a'][i]}><text y={56} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={150} fill={INK}>{i + 1}</text></HojaCal></g>)}<IntP x={540} y={1270 - (f > 26 ? Math.abs(Math.sin(f / 4)) * 50 : 0)} s={0.95} ojos={f > 26 ? 'feliz' : f > 12 ? 'normal' : 'sueño'} boca={f > 26 ? 'grande' : 'plana'} brazos={f > 26 ? 'arriba' : 'abajo'} /></L>;
};
const P28: F = () => { // Pero si hay sangre,
  const f = useCurrentFrame();
  return <L tono="vino" d={34}><g transform={`translate(540,1160) scale(${ip(f, [0, 8], [0.6, 1]) * 3})`}><path d="M0,-130 L150,120 Q156,140 134,142 L-134,142 Q-156,140 -150,120 Z" fill="#ffd23f" {...P} strokeWidth={6} /></g><Gotita x={540} y={1230} s={2.1 * pop(f, 5)} c="#e8202e" ojos="susto" boca="o" /></L>;
};
const P29: F = () => { // vómito o dolor fuerte,
  const f = useCurrentFrame(), v = Math.sin(f * 1.2) * 5, verde: Rasgos = { ...ME, piel: '#c4d88a', pielS: '#9ab860', cachete: '#8ab04a' };
  return <S d={52}><Recamara hora={2} camaY={1300}><Pers r={verde} x={540 + v} y={1090} s={1.05} pantalon="#5a7ae0" inclina={v} cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.3, sudor: 1 }} brazoI={{ e: [-260, 220], m: [-60, 290], mano: 'puño' }} brazoD={{ e: [260, 220], m: [70, 300], mano: 'puño' }} />{f > 18 && <g><RayoDolor x={250} y={1330} s={1.5} r={-20} /><RayoDolor x={840} y={1330} s={1.5} r={20} /></g>}</Recamara></S>;
};
const P30: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={30}><Consultorio piso={1520}><Pers r={RAM} x={290} y={1080} s={0.98} pantalon="#4a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('ok', f)} /><Pers r={ME} x={810} y={1090} s={0.94} pantalon="#3a4a7a" cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.8, 0] }} /></Consultorio></S>;
};
const P31: F = () => { // Y para el próximo viaje, empaca bien:
  const f = useCurrentFrame();
  return <S d={72}><Recamara hora={9} camaY={1250}><Persona r={R.memo} x={540} y={1000} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.7] }} {...pose('jarras', f)} /></Recamara><g transform={`translate(0,${ip(f, [0, 14], [500, 0])})`}><rect x={-200} y={1690} width={1500} height={600} fill="#5a7ae0" {...P} strokeWidth={14} /><MaletaV x={540} y={1400} s={0.86} /></g></S>;
};
const P32: F = () => { // calzones, cepillo…
  const f = useCurrentFrame(), a = ip(f, [2, 16], [0, 1]), b = ip(f, [24, 38], [0, 1]);
  return <L tono="petroleo" d={52}><MaletaV x={540} y={1290} s={1.08}><CalzonV x={-160} y={-20 - (1 - a) * 700 - Math.sin(a * 3.14) * 160} s={1.05} r={-8 + (1 - a) * 200} /><CepilloV x={210} y={-90 - (1 - b) * 700} s={0.98} r={10 + (1 - b) * -260} /></MaletaV></L>;
};
const P33: F = () => { // y paciencia.
  const f = useCurrentFrame(), k = pop(f, 4);
  return <S d={86} s1={1.1}><Playa horizonte={1000}><MaletaV x={540} y={1390} s={1}><CalzonV x={-290} y={20} s={0.7} r={-14} /><CepilloV x={320} y={-60} s={0.8} r={16} /><IntP x={0} y={250 - k * 440} s={1} patas={false} acc="sombrero" lentes boca="grande" brazos="saluda" /></MaletaV>{f > 6 && Array.from({ length: 22 }).map((_, i) => { const p = ((f - 6) / 60 + (i % 5) * 0.12) % 1; return <rect key={i} x={60 + ((i * 233) % 960)} y={480 + p * 1000} width={26} height={16} fill={['#ff5a7a', '#ffd23f', '#5ac4f8', '#7ed957'][i % 4]} stroke={INK} strokeWidth={4} transform={`rotate(${f * 8 + i * 40},${73 + ((i * 233) % 960)},${488 + p * 1000})`} opacity={1 - p * p} />; })}</Playa></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [72, P2, 'fundido'], [134, P3, 'barrido'], [173, P4, 'iris'], [222, P5, 'barrido'], [251, P6, 'zoom'], [278, P7, 'destello'], [305, P8, 'barrido'], [342, P9, 'zoom'], [387, P10, 'fundido'],
  [436, P11, 'zoom'], [472, P12, 'fundido'], [522, P13, 'barrido'], [557, P14, 'empuje'], [604, P15, 'destello'], [630, P16, 'barrido'], [663, P17, 'iris'], [730, P18, 'zoom'], [767, P19, 'fundido'], [801, P20, 'zoom'],
  [867, P21, 'iris'], [904, P22, 'destello'], [944, P23, 'barrido'], [986, P24, 'empuje'], [1019, P25, 'barrido'], [1041, P26, 'zoom'], [1104, P27, 'fundido'], [1161, P28, 'destello'], [1194, P29, 'barrido'],
  [1246, P30, 'iris'], [1276, P31, 'fundido'], [1350, P32, 'zoom'], [1403, P33, 'destello'],
];
const CLAVES = ['baño', 'intestino', 'vacaciones', 'rutina', 'cambia', 'sentado', 'lento', 'agua', 'fibra', 'peor', 'ganas', 'aguantas', 'colon', 'suave', 'piedra', 'convences', 'fruta', 'caminar', 'señal', 'días', 'sangre', 'dolor', 'médico', 'empaca', 'calzones', 'paciencia'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
