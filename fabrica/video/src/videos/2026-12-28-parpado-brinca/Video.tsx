/**
 * ¿Por qué te brinca el párpado? (2026-12-28, segunda tanda). Protagonista: Kevin (con el músculo-anillo, el nervio, la Dra. Lupe, Ana, Don Beto y Doña Chela de adivina).
 * Ciencia: mioquimia palpebral: fibras del orbicular que se disparan solas (3-8 veces por segundo), cansancio, estrés, cafeína, ojo seco; se quita en días o semanas (AAO, Mayo Clinic). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, CabezaPersona, pose } from '../../lib/Reparto';
import { Consultorio, Sala, Playa, CalleNavidad } from '../../lib/Invierno';
import { Cocina, Oficina } from '../../lib/Lugares';
import { Parque, Lupa } from '../../lib/Escenas2';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal } from '../../lib/Piezas';
import { DefsK, Neuri, TazaCafe } from '../../lib/Caida';
import { DefsMr, MochilaE } from '../../lib/Montana';
import { DefsS, Almohada } from '../../lib/Saliva';
import { Megafono, DefsV } from '../../lib/Vientre';
import { DefsPb, OjoParp, AnilloP, FibrasMac, TicP, Sismo, AnilloJoya, BolaCristal, PantallaC } from '../../lib/Parpado';
import tiempos from './tiempos.json';

export const TOTAL = 1468;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, KE = R.kevin;
const KN: Rasgos = { ...KE, ropa: 'chamarra', color: '#7a4ad8', colorS: '#5a30b0', color2: '#f4f1ea', accesorio: '#3ad07a' };
const D: React.FC = () => <><DefsPb /><DefsK /><DefsMr /><DefsS /><DefsV /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={1080} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };

const P1: F = () => { // ¿Por qué te brinca el párpado?
  const f = useCurrentFrame(), z = f > 30, [dx, dy] = shake(f, z && f < 44 ? 12 : 0);
  if (!z) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 960, 1.3], [14, 560, 950, 1.45], [30, 612, 905, 6]])}><Oficina mesaY={1500}><Persona r={KE} x={540} y={1160} s={1.2} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0], parpadea: false }} /><TicP x={540} y={1160} s={1.2} /></Oficina></Cam></Stage>;
  return <Stage bokeh={false}><D /><Cam cx={540 - dx} cy={1060 - dy} s={ip(f, [30, 42, 60], [1.6, 0.98, 1.04])}><OjoParp brinca={34} /></Cam><Impacto x={540} y={1100} t={(f - 30) / 15} r={460} c="#fff27a" /></Stage>;
};
const P2: F = () => { // Porque un músculo finito de tu ojo
  const f = useCurrentFrame(), k = ip(f, [4, 22], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 60], [0.96, 1.02])}><OjoParp s={0.72} anillo={k} mira={[Math.sin(f / 10) * 0.6, 0]} /></Cam><Callout x={860} y={1290} tx={600} ty={1600} t="Músculo orbicular" s={1.5} o={0} /><g opacity={lin(f, [20, 26], [0, 1])}><path d="M760,1330 L700,1560" stroke="#fff" strokeWidth={8} /><circle cx={760} cy={1330} r={15} fill="#fff" {...P} /><text x={540} y={1620} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={60} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">Músculo orbicular</text></g></Stage>;
};
const P3: F = () => { // se está disparando solo.
  return <S d={56} c={['#ff8a2a', '#5a1208']}><AnilloP x={540} y={1130} s={1.08} chispas brazos="loco" ojos="susto" boca="grande" /></S>;
};
const P4: F = () => { // Rodea tu ojo como un anillo,
  const f = useCurrentFrame();
  return <S d={54} c={['#3a5ac8', '#0a0e2e']}><g transform={`rotate(${f * 0.5},540,1100)`} opacity={0.3}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1100 L470,100 L610,100 Z" fill="#fff" transform={`rotate(${i * 30},540,1100)`} />)}</g><path d="M130,1420 L950,1420 L1010,1720 L70,1720 Z" fill="#c8204a" {...P} strokeWidth={16} /><ellipse cx={540} cy={1420} rx={410} ry={70} fill="#7a0e2e" {...P} strokeWidth={14} /><AnilloJoya x={540} y={1050 + Math.sin(f / 9) * 12} s={1} /></S>;
};
const P5: F = () => { // y sirve para parpadear.
  const f = useCurrentFrame(), c = Math.pow(Math.max(0, Math.sin((f - 6) / 5.2)), 1.5);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1.02, 1.08])}><OjoParp s={0.72} anillo={1} cierra={c} /></Cam></Stage>;
};
const P6: F = () => { // Normalmente obedece:
  return <S d={46}><Parque camino={1560}><AnilloP x={540} y={1160} s={0.98} acc="casco" brazos="firmes" ojos="normal" boca="plana" /></Parque></S>;
};
const P7: F = () => { // el nervio manda,
  const f = useCurrentFrame(), p = lin(f, [6, 26], [0, 1]);
  return <L tono="noche" d={34} fuera={<Callout x={300} y={1210} tx={330} ty={1600} t="Nervio facial" s={1.6} o={lin(f, [4, 8], [0, 1])} />}><path d="M300,1180 Q340,1420 620,1360 T800,1300" stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round" /><path d="M300,1180 Q340,1420 620,1360 T800,1300" stroke="#ffe45a" strokeWidth={32} fill="none" strokeLinecap="round" /><circle cx={320 + p * 440} cy={1330 + Math.sin(p * 3.14) * 50} r={42} fill="#fff" {...P} strokeWidth={9} /><Neuri x={300} y={930} s={1.05} ojos="enojo" boca="grande" on={0.7} /><Megafono x={450} y={990} s={1.1} r={20} /><AnilloP x={820} y={1180} s={0.62} acc="casco" brazos="firmes" boca="plana" mira={[-0.8, -0.3]} /></L>;
};
const P8: F = () => { // y él se cierra.
  const f = useCurrentFrame(), k = ip(f, [6, 14], [0, 1]);
  return <L tono="petroleo" d={38}><AnilloP x={540} y={1130} s={1.15} acc="casco" aprieta={k * 0.97} ojos={k > 0.5 ? 'cerrados' : 'normal'} boca={k > 0.5 ? 'sonrisa' : 'plana'} brazos="abajo" /><Impacto x={540} y={1080} t={(f - 11) / 15} r={400} c="#fff27a" /></L>;
};
const P9: F = () => { // Pero a veces unas fibras se disparan
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1010, 0.95], [58, 540, 1060, 1.2]])}><FibrasMac on={f > 16 ? [3, 5] : []} /></Cam></Stage>;
};
const P10: F = () => { // sin permiso,
  const f = useCurrentFrame();
  return <L tono="vino" d={32}><Neuri x={250} y={1010} s={1} ojos="susto" boca="o" /><AnilloP x={730} y={1190} s={0.88} acc="fiesta" brazos="loco" ojos="feliz" boca="grande" r={Math.sin(f / 2.4) * 10} chispas /></L>;
};
const P11: F = () => { // varias veces por segundo.
  const f = useCurrentFrame();
  return <L tono="petroleo" d={54}><Sismo x={540} y={1370} s={1.1} k={0.95} /><g transform={`translate(540,900) scale(${pop(f, 4) * (1 + 0.05 * Math.sin(f * 1.3))})`}><text textAnchor="middle" y={60} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={250} fill="#ffe45a" stroke={INK} strokeWidth={34} paintOrder="stroke">3 a 8</text><text textAnchor="middle" y={170} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={84} fill="#fff" stroke={INK} strokeWidth={20} paintOrder="stroke">por segundo</text></g></L>;
};
const P12: F = () => { // Tú sientes un terremoto…
  const f = useCurrentFrame(), [dx, dy] = shake(f, 26);
  return <S d={46} cx={540 + dx} cy={1070 + dy} s0={1.1} s1={1.2}><CalleNavidad suelo={1500}><path d="M540,1520 l-130,70 l-50,-20 l-220,130 M540,1520 l150,80 l60,-10 l260,120 M540,1520 l30,140 l-50,160" stroke={INK} strokeWidth={24} fill="none" strokeLinejoin="round" /><Pers r={KN} x={540} y={1080} s={1.05} pantalon="#3a3a5a" cabeza={{ boca: 'abierta', cejas: 'preocupado', parpadea: false, sudor: 1 }} brazoI={{ e: [-280, 60], m: [-190, -160] }} brazoD={{ e: [280, 60], m: [190, -160] }} /><TicP x={540} y={1080} s={1.05} />{[0, 1, 2, 3, 4].map((i) => { const p = (f / 20 + i / 5) % 1; return <rect key={i} x={100 + i * 210} y={560 + p * 900} width={50} height={40} rx={8} fill="#8a7a9a" {...P} strokeWidth={9} transform={`rotate(${f * 9 + i * 50},${125 + i * 210},${580 + p * 900})`} />; })}</CalleNavidad></S>;
};
const P13: F = () => { // y los demás casi ni lo notan.
  const f = useCurrentFrame();
  return <S d={72} s0={1.02} s1={1.1}><Sala piso={1580}><Pers r={KE} x={540} y={1180} s={0.82} pantalon="#3a3a5a" cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [Math.sin(f / 7), 0], parpadea: false }} /><TicP x={540} y={1180} s={0.82} /><Pers r={R.ana} x={170} y={1130} s={0.88} pantalon="#2a386a" cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0.9, 0.2] }} {...pose('encoge', f)} /><Pers r={R.beto} x={920} y={1130} s={0.88} pantalon="#5a4a3a" cabeza={{ boca: 'plana', cejas: 'cansado', mira: [-0.9, 0.2] }} /><Lupa x={760} y={1010} s={0.8} r={30} /></Sala></S>;
};
const P14: F = () => { // ¿Qué lo alborota?
  const f = useCurrentFrame();
  return <S d={40}><Consultorio piso={1540}><Pers r={R.doctora} x={300} y={1100} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.9, 0.1] }} {...pose('piensa', f)} /><AnilloP x={800} y={1230} s={0.68} chispas brazos="loco" ojos="susto" boca="grande" /></Consultorio></S>;
};
const P15: F = () => { // Dormir poco,
  return <S d={30}><Recamara hora={3} camaY={1300}><Persona r={{ ...KE, extras: [] }} x={540} y={1160} s={1.08} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.25, ojeras: 1, parpadea: false }} /><Reloj x={880} y={850} r={120} hora={3} ojos="normal" /></Recamara><path d="M-100,1400 Q540,1290 1180,1400 L1180,2300 L-100,2300 Z" fill="#3f6fae" {...P} strokeWidth={14} /></S>;
};
const P16: F = () => { // el estrés,
  const f = useCurrentFrame();
  return <S d={28} c={['#7a4ab8', '#140a2e']}><Oficina mesaY={1560} silla={false}><MochilaE x={540} y={ip(f, [0, 9], [500, 850])} s={0.72} /><Persona r={KE} x={540} y={1330} s={0.98} mov={{ dy: 0, estira: ip(f, [6, 10, 20], [0, -0.7, -0.35]), pelo: 0 }} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, -0.8], sudor: 1 }} brazoI={{ e: [-300, 40], m: [-200, -230] }} brazoD={{ e: [300, 40], m: [200, -230] }} /></Oficina></S>;
};
const P17: F = () => { // demasiado café,
  const f = useCurrentFrame();
  return <S d={34}><Cocina barraY={1560}>{[[250, 940, 0.62], [800, 900, 0.62], [540, 1010, 0.7], [220, 1380, 0.85], [840, 1380, 0.85], [530, 1420, 0.95]].map(([x, y, s], i) => <TazaCafe key={i} x={x} y={y - Math.abs(Math.sin(f / 3 + i)) * 30} s={s * pop(f, i * 3)} r={Math.sin(f / 2.5 + i) * 9} />)}</Cocina></S>;
};
const P18: F = () => { // o los ojos secos y cansados.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 62], [0.96, 1.08])}><OjoParp s={0.88} seco={lin(f, [6, 30], [0.1, 1])} cierra={lin(f, [30, 58], [0, 0.36])} /></Cam><PantallaC x={540} y={1510} s={0.75} /></Stage>;
};
const P19: F = () => { // Casi siempre se quita solo,
  const f = useCurrentFrame(), k = f > 20;
  return <S d={48}><Playa horizonte={1060}><AnilloP x={540} y={1180} s={1} chispas={!k} brazos={k ? 'abajo' : 'loco'} ojos={k ? 'feliz' : 'susto'} boca={k ? 'sonrisa' : 'grande'} /></Playa></S>;
};
const P20: F = () => { // en días o semanas.
  const f = useCurrentFrame(), n = Math.min(14, 1 + Math.floor(f / 2.6));
  return <L tono="ambar" d={48}>{[2, 1].map((i) => <HojaCal key={i} x={540 + i * 26} y={1060 + i * 26} s={2.6} c="#c8761a" />)}<HojaCal x={540} y={1060} s={2.6} c="#e8453a"><text y={58} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={138} fill={INK}>{n}</text></HojaCal>{f < 40 && [0, 1].map((i) => { const p = ((f + i * 6) % 12) / 12; return <g key={i} transform={`translate(${560 + p * 600},${1000 - p * 260}) rotate(${p * 90})`} opacity={1 - p}><rect x={-150} y={-120} width={300} height={260} rx={20} fill="#fffaf0" {...P} strokeWidth={12} /></g>; })}</L>;
};
const P21: F = () => { // Ayúdale:
  const f = useCurrentFrame();
  return <S d={30}><Parque camino={1570}><Pers r={KN} x={290} y={1110} s={0.96} pantalon="#3a3a5a" cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.9, 0.2] }} {...pose('pulgar', f)} /><AnilloP x={800} y={1250} s={0.72} ojos="feliz" boca="grande" brazos="arriba" /></Parque></S>;
};
const P22: F = () => { // duerme,
  const f = useCurrentFrame();
  return <S d={26}><Recamara hora={2} camaY={1300}><Almohada x={540} y={1040} s={1.5} /><g transform={`translate(540,${1030 + Math.sin(f / 9) * 6}) rotate(-6)`}><CabezaPersona r={{ ...KE, extras: [] }} dormido boca="sonrisa" /></g><Zzz x={720} y={900} s={1.8} /></Recamara><path d={`M-100,1220 Q540,${1090 + Math.sin(f / 9) * 14} 1180,1220 L1180,2300 L-100,2300 Z`} fill="#5a7ae0" {...P} strokeWidth={14} /><path d="M-100,1266 Q540,1136 1180,1266" stroke="#fff" strokeWidth={30} fill="none" opacity={0.7} /></S>;
};
const P23: F = () => { // bájale al café
  const f = useCurrentFrame(), k = ip(f, [4, 22], [1.6, 0.85]);
  return <S d={30}><Cocina barraY={1520}><ellipse cx={540} cy={1510} rx={330} ry={44} fill="#f4f6fa" {...P} strokeWidth={13} /><TazaCafe x={540} y={1500 - 180 * k} s={k} />{[-1, 1].map((g) => <path key={g} transform={`translate(${540 + g * 390},${1090 + (f * 6) % 60})`} d="M-40,-90 L40,-90 L40,20 L92,20 L0,120 L-92,20 L-40,20 Z" fill="#7ed957" {...P} strokeWidth={13} />)}</Cocina></S>;
};
const P24: F = () => { // y descansa la vista.
  const f = useCurrentFrame();
  return <S d={48} cy={1040}><Playa horizonte={1130}><circle cx={800} cy={760} r={110} fill="#fff2a0" {...P} strokeWidth={13} /><Pers r={{ ...KE, ropa: 'playera', color: '#3ad0c0', colorS: '#22a898', manga: 'corta', lentes: true, lentesForma: 'sol' }} x={400} y={1130} s={1} pantalon="#ff8a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-300, -40], m: [-110, -200], mano: 'puño' }} brazoD={{ e: [300, -40], m: [110, -200], mano: 'puño' }} />{[0, 1].map((i) => <path key={i} d="M-60,0 Q-30,-40 0,0 Q30,-40 60,0" transform={`translate(${200 + i * 160 + f},${560 + i * 70})`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" />)}</Playa></S>;
};
const P25: F = () => { // Pero si dura más de unas semanas,
  const f = useCurrentFrame();
  return <L tono="vino" d={54}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${180 + i * 240},790) scale(${0.82 * pop(f, i * 8)})`}><HojaCal x={0} y={0} c={['#ffb03a', '#ff7a3a', '#e8303a', '#a01030'][i]}><path d="M-60,-30 L60,70 M60,-30 L-60,70" stroke="#e8303a" strokeWidth={26} strokeLinecap="round" /></HojaCal></g>)}<AnilloP x={540} y={1250} s={0.92} chispas brazos="loco" ojos="enojo" boca="plana" /></L>;
};
const P26: F = () => { // te cierra el ojo por completo,
  const f = useCurrentFrame(), k = ip(f, [6, 18], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1, 0.94])}><OjoParp s={0.95} cierra={k} brinca={k > 0.8 ? 14 : 0} /></Cam><Impacto x={540} y={1160} t={(f - 15) / 15} r={420} c="#ff5a4a" /></Stage>;
};
const P27: F = () => { // o te brinca otra parte de la cara,
  const f = useCurrentFrame(), en = f < 26 ? 'cachete' : 'boca';
  return <S d={64} s0={1.05} s1={1.35} cy={1000} c={['#e87a3a', '#4a1408']}><Consultorio piso={1800}><Persona r={KE} x={540} y={1230} s={1.35} cabeza={{ boca: f % 6 < 3 ? 'ondulada' : 'culpable', cejas: 'preocupado', mira: [0.4, 0.6], parpadea: false }} /><TicP x={540} y={1230} s={1.35} en={en} /></Consultorio></S>;
};
const P28: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={38}><Consultorio piso={1540}><Pers r={R.doctora} x={290} y={1090} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('ok', f)} /><Pers r={KE} x={810} y={1100} s={0.94} pantalon="#3a3a5a" cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.8, 0] }} /></Consultorio></S>;
};
const P29: F = () => { // Así que no es una señal del destino:
  const f = useCurrentFrame(), v = Math.sin(f / 8) * 24;
  return <S d={64}><rect x={-300} y={-200} width={1700} height={2500} fill="#3a1a5e" />{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 540},0) scale(${g},1)`}><path d="M160,-200 L-150,-200 Q-120,500 -20,900 Q-90,1200 -40,1900 L160,1900 Z" fill="#c8204a" {...P} strokeWidth={15} /><path d="M-60,-200 Q-30,500 60,1000 M40,-200 Q60,500 110,1000" stroke="#7a0e2e" strokeWidth={15} fill="none" /></g>)}{Array.from({ length: 10 }).map((_, i) => <path key={i} transform={`translate(${230 + ((i * 151) % 640)},${480 + ((i * 97) % 380)}) scale(${0.2 + 0.18 * Math.abs(Math.sin(f / 7 + i))})`} d="M0,-70 L14,-14 L70,0 L14,14 L0,70 L-14,14 L-70,0 L-14,-14 Z" fill="#ffe45a" />)}<Persona r={{ ...R.chela, color: '#8a3ad8', colorS: '#6420a8' }} x={540} y={1010} s={1.02} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.9] }} brazoI={{ e: [-330, 180], m: [-300, 330 + v * 0.5] }} brazoD={{ e: [330, 180], m: [300, 330 - v * 0.5] }} /><path d="M-100,1560 Q540,1500 1180,1560 L1180,2300 L-100,2300 Z" fill="#5a2a9a" {...P} strokeWidth={15} /><BolaCristal x={540} y={1370} s={0.86}><g transform="scale(0.44)"><AnilloP x={0} y={-20} patas={false} brazos="no" ojos="normal" boca="plana" /></g></BolaCristal>{f > 30 && <g transform={`translate(540,1370) scale(${pop(f, 30)})`}><path d="M-190,-190 L190,190 M190,-190 L-190,190" stroke={INK} strokeWidth={86} strokeLinecap="round" /><path d="M-190,-190 L190,190 M190,-190 L-190,190" stroke="#f02a3a" strokeWidth={54} strokeLinecap="round" /></g>}</S>;
};
const P30: F = () => { // es tu ojo pidiendo una siesta.
  const f = useCurrentFrame(), k = ip(f, [22, 60], [0, 1]);
  return <S d={112} s0={1.02} s1={1.12}><Recamara hora={1} camaY={1300}><Almohada x={540} y={1290} s={2} /><AnilloP x={540} y={1090} s={1} patas={false} brazos="no" acc="gorro" aprieta={k * 0.96} ojos={k > 0.6 ? 'cerrados' : 'sueño'} boca={k > 0.6 ? 'sonrisa' : 'bostezo'} />{k > 0.6 && <Zzz x={780} y={860} s={2} />}</Recamara><path d={`M-100,1430 Q540,${1330 + Math.sin(f / 10) * 14} 1180,1430 L1180,2300 L-100,2300 Z`} fill="#5a7ae0" {...P} strokeWidth={15} /><path d="M-100,1476 Q540,1376 1180,1476" stroke="#fff" strokeWidth={34} fill="none" opacity={0.75} /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [54, P2, 'zoom'], [117, P3, 'destello'], [175, P4, 'iris'], [230, P5, 'zoom'], [281, P6, 'barrido'], [327, P7, 'zoom'], [359, P8, 'fundido'], [397, P9, 'zoom'], [456, P10, 'barrido'],
  [487, P11, 'destello'], [541, P12, 'barrido'], [587, P13, 'fundido'], [660, P14, 'iris'], [699, P15, 'barrido'], [729, P16, 'empuje'], [756, P17, 'barrido'], [789, P18, 'zoom'], [852, P19, 'fundido'], [898, P20, 'iris'],
  [946, P21, 'barrido'], [975, P22, 'fundido'], [999, P23, 'empuje'], [1028, P24, 'barrido'], [1077, P25, 'destello'], [1132, P26, 'zoom'], [1183, P27, 'barrido'], [1249, P28, 'iris'], [1287, P29, 'fundido'], [1352, P30, 'destello'],
];
const CLAVES = ['párpado', 'músculo', 'disparando', 'anillo', 'parpadear', 'obedece', 'nervio', 'cierra', 'fibras', 'permiso', 'segundo', 'terremoto', 'notan', 'alborota', 'dormir', 'estrés', 'café', 'secos', 'solo', 'semanas', 'duerme', 'descansa', 'completo', 'cara', 'médico', 'destino', 'siesta'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
