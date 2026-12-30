/**
 * ¿Por qué, si te aguantas las ganas de hacer popó, se te quitan? (2026-12-30). Protagonista: Kevin (con el paquete, la bolsita, las campanas, el intestino, la Dra. Lupe y el Dr. Ramiro).
 * Ciencia: el recto se estira y sus mecanorreceptores avisan; al apretar el esfínter externo la pared se acomoda, baja la presión y se apaga el aviso; lo que espera pierde agua. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Playa, Sala, CalleNavidad, Sillon } from '../../lib/Invierno';
import { Gimnasio, SalaJuntas, CalendarioPared } from '../../lib/Lugares';
import { Bano, Parque, RayoDolor } from '../../lib/Escenas2';
import { Comedor, Reloj, Plato } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, HojaCal, Flechota } from '../../lib/Piezas';
import { DefsF, PopoP, ColonTunel } from '../../lib/Flota';
import { DefsC, Rollo } from '../../lib/Comezon';
import { DefsT, PuertaB, SentadoTaza, Manometro, Telarana } from '../../lib/Trono';
import { DefsPi, CajaAl, PuertaSal, CuerpoRuta } from '../../lib/Picante';
import { DefsVi, IntP, PiedraP, Candado } from '../../lib/Viaje';
import { DefsBr, Aguita } from '../../lib/Brindis';
import { DefsS, Almohada } from '../../lib/Saliva';
import { DefsOv, BotonPausa, MaletaO } from '../../lib/Ovulo';
import { DefsEp, BolsaR, CampanaS, PedidoA, ChatV } from '../../lib/Espera';
import tiempos from './tiempos.json';

export const TOTAL = 1600;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const KE: Rasgos = { ...R.kevin, ropa: 'chamarra', color: '#7a4ae0', colorS: '#5a30b8', color2: '#ffd23f', accesorio: '#ff5aa0', manga: 'larga' };
const PA = '#2a3a5a';
const D: React.FC = () => <><DefsF /><DefsC /><DefsT /><DefsPi /><DefsVi /><DefsBr /><DefsS /><DefsOv /><DefsEp /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cx?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cx = 540, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };

const Apretado: React.FC<{ x?: number; y?: number; s?: number; v?: number }> = ({ x = 540, y = 1040, s = 1, v = 1 }) => { const f = useCurrentFrame(), [dx] = shake(f, 6 * v); return <Pers r={KE} x={x + dx} y={y} s={s} pantalon={PA} inclina={Math.sin(f / 5) * 3} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.3, 0.2], sudor: 1 }} brazoI={{ e: [-240, 210], m: [-90, 240], mano: 'abierta' }} brazoD={{ e: [240, 210], m: [90, 240], mano: 'puño' }} />; };

const P1: F = () => { // ¿Por qué, si te aguantas las ganas de hacer popó,
  const f = useCurrentFrame(), z = f >= 32;
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [12, 32], [1070, 1240])} s={ip(f, [0, 16, 32], [1.1, 1.18, 3.4])}><CalleNavidad suelo={1580}><Apretado v={0.25} /></CalleNavidad></Cam></Stage>;
  return <L tono="vino" s0={1.18} s1={1} d={90} ><BolsaR llena={1} alarma={1} cierra={1}><PopoP x={540} y={1190} s={1.15} ojos="susto" boca="grande" /></BolsaR><Impacto x={540} y={1100} t={(f - 32) / 16} r={600} c="#fff27a" /></L>;
};
const P2: F = () => { // de pronto se te quitan?
  const f = useCurrentFrame();
  return <S d={56}><Parque camino={1640}><Pers r={KE} x={540} y={1050} s={1.04} pantalon={PA} cabeza={{ boca: f > 16 ? 'sonrisa' : 'o', cejas: 'arriba', mira: [f > 16 ? -0.6 : 0.6, 0] }} {...pose('encoge', f)} mov={salto(f, 14, 70)} />{f > 8 && <text x={840} y={760} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={230 * pop(f, 8)} fill="#ffd23f" stroke={INK} strokeWidth={20} paintOrder="stroke" transform={`rotate(12,840,700)`}>?</text>}</Parque></S>;
};
const P3: F = () => { // Porque tu cuerpo no canceló el pedido:
  const f = useCurrentFrame();
  return <S d={78} s0={1} s1={1.1} c={['#ff9a4a', '#6a1e3a']}><Rayos /><PedidoA x={540} y={1090 + (1 - pop(f, 0)) * 500} s={1.02} r={-3} t={ip(f, [8, 72], [0.05, 0.62])} /></S>;
};
const P4: F = () => { // lo puso en pausa.
  const f = useCurrentFrame(), k = ip(f, [14, 22], [0, 1]);
  return <S d={52} c={['#5a7ae0', '#141a4a']}><Rayos c="#8ad4ff" /><rect x={-300} y={1500} width={1700} height={900} fill="#2a2a5a" {...P} strokeWidth={15} /><BotonPausa x={540} y={1330} s={1.45} hunde={k} /><g transform={`translate(0,${k * 60})`}><IntP x={540} y={960} s={0.98} brazos="arriba" patas={false} ojos={k > 0.5 ? 'feliz' : 'enojo'} boca="grande" /></g><Impacto x={540} y={1340} t={(f - 20) / 16} r={520} c="#fff" /></S>;
};
const P5: F = () => { // Cuando llega la popó,
  const f = useCurrentFrame();
  return <S d={40} s1={1.05}><ColonTunel a={620} b={1500}><g transform={`translate(${ip(f, [0, 36], [60, 620])},${-Math.abs(Math.sin(f / 4)) * 50})`}><PopoP x={0} y={1230} s={1.25} ojos="feliz" boca="grande" /><MaletaO x={-250} y={1330} s={0.85} /></g></ColonTunel></S>;
};
const P6: F = () => { // estira una bolsita
  const f = useCurrentFrame(), k = ip(f, [2, 24], [0, 1]);
  return <L tono="petroleo" d={34} s0={1} s1={1.06}><BolsaR llena={k} ojos="normal" boca="o"><PopoP x={540} y={ip(f, [0, 18], [560, 1210])} s={0.9 + k * 0.35} ojos="feliz" boca="grande" /></BolsaR>{[-1, 1].map((g) => <Flechota key={g} x={540 + g * (330 + k * 120)} y={1440} s={0.8} r={g > 0 ? -90 : 90} c="#fff27a" />)}</L>;
};
const P7: F = () => { // al final de tu intestino,
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#4a5ae0', '#120c3a']}><D /><Cam cx={540} cy={ip(f, [0, 40], [1060, 1200])} s={ip(f, [0, 40], [1, 1.5])}><CuerpoRuta abajo={pop(f, 4)} t={ip(f, [0, 22], [0.4, 1])} /></Cam><Callout x={600} y={1290} tx={760} ty={860} t="Recto" s={1.7} o={lin(f, [12, 18], [0, 1])} /></Stage>;
};
const P8: F = () => { // y sus sensores
  const f = useCurrentFrame();
  return <S d={28} c={['#c83a5a', '#3a0a22']}><path d="M-300,1420 Q540,1260 1400,1420 L1400,2400 L-300,2400 Z" fill="url(#ep-mc)" {...P} strokeWidth={16} /><path d="M-300,1560 Q540,1400 1400,1560 L1400,2400 L-300,2400 Z" fill="url(#ep-mu)" {...P} strokeWidth={12} />{[190, 540, 890].map((x, i) => <CampanaS key={x} x={x} y={1200 - (i === 1 ? 60 : 0)} s={1.7 * pop(f, i * 3)} on={0} ojos="normal" boca="plana" />)}</S>;
};
const P9: F = () => <S d={34} s0={1.05} s1={1.2} c={['#ff4a3a', '#4a0612']}><Rayos c="#ffd23f" o={0.35} /><CajaAl x={540} y={1110} s={1.35} on /></S>; // tocan la alarma.
const P10: F = () => { // Pero tú aprietas
  const f = useCurrentFrame(), [dx] = shake(f, 8);
  return <S d={38} s0={1} s1={1.16} cy={980}><SalaJuntas><Persona r={KE} x={540 + dx} y={1220} s={1.5} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0, 0], sudor: 1, rubor: 1 }} brazoI={{ e: [-230, 180], m: [-110, 60], mano: 'puño' }} brazoD={{ e: [230, 180], m: [110, 60], mano: 'puño' }} /><rect x={-400} y={1500} width={1900} height={1000} fill="#241a34" /></SalaJuntas></S>;
};
const P11: F = () => { // la última puerta.
  const f = useCurrentFrame(), [dx] = shake(f, f > 8 && f < 24 ? 14 : 0);
  return <S d={42} s1={1.06}><g transform={`translate(${dx},0)`}><PuertaSal abre={ip(f, [0, 9], [0.7, 0])}>{f > 8 && <Candado x={540} y={1240} s={1.7 * Math.min(1.1, pop(f, 8))} />}<PopoP x={210} y={1480} s={0.9} ojos={f > 10 ? 'susto' : 'feliz'} boca={f > 10 ? 'o' : 'grande'} mira={[0.8, -0.4]} /><Impacto x={540} y={1160} t={(f - 9) / 16} r={560} c="#fff27a" /></PuertaSal></g></S>;
};
const P12: F = () => { // Entonces la bolsita se relaja,
  const f = useCurrentFrame(), k = ip(f, [10, 40], [0, 1]);
  return <L tono="petroleo" d={60} s0={1.08} s1={1} fuera={<Callout x={770} y={880} tx={800} ty={660} t="Se afloja" s={1.5} o={lin(f, [34, 42], [0, 1])} />}><BolsaR llena={1} relaja={k} alarma={1 - k} ojos={k > 0.5 ? 'feliz' : 'susto'} boca={k > 0.5 ? 'sonrisa' : 'grande'}><PopoP x={540} y={1250} s={1.1} ojos={k > 0.5 ? 'sueño' : 'susto'} boca={k > 0.5 ? 'bostezo' : 'o'} /></BolsaR></L>;
};
const P13: F = () => { // la presión baja,
  const f = useCurrentFrame(), v = ip(f, [6, 28], [0.96, 0.14]);
  return <S d={38} c={['#2ab88a', '#06302a']}><Rayos /><Manometro x={540} y={1070} s={1.4} v={v} ojos={v < 0.5 ? 'feliz' : 'susto'} boca={v < 0.5 ? 'sonrisa' : 'grande'} /></S>;
};
const P14: F = () => { // y la alarma se calla.
  const f = useCurrentFrame(), on = f < 12;
  return <S d={46} s0={1.1} s1={1} c={on ? ['#ff4a3a', '#4a0612'] : ['#3a4a9a', '#0c0e2a']}><CajaAl x={540} y={1130} s={1.3} on={on} ojos={on ? 'susto' : 'cerrados'} boca={on ? 'grande' : 'sonrisa'} />{!on && <Zzz x={770} y={870} s={2.2} />}</S>;
};
const P15: F = () => { // El problema es
  const f = useCurrentFrame();
  return <S d={34} s0={1.04} s1={1.14}><Consultorio piso={1600}><Persona r={R.doctora} x={540} y={1140} s={1.2} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [0, 0] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [290, 60], m: [270, -190 + Math.sin(f / 4) * 14], mano: 'señala' }} /></Consultorio></S>;
};
const P16: F = () => { // que el paquete sigue ahí.
  const f = useCurrentFrame();
  return <S d={50}><Sala piso={1520}><Sillon x={540} y={1290} w={760} c="#3a9a8a" /><PopoP x={520} y={1260} s={1.3} ojos={f % 40 < 20 ? 'normal' : 'sueño'} boca="plana" mira={[Math.sin(f / 7), 0]} /><MaletaO x={900} y={1580} s={1.15} /></Sala></S>;
};
const P17: F = () => { // Y mientras espera,
  const f = useCurrentFrame();
  return <L tono="noche" d={34}><Reloj x={540} y={730} r={170} hora={3 + f / 8} ojos="sueño" /><Telarana x={60} y={560} s={1.2} arana /><PopoP x={540} y={1270} s={1.4} ojos="sueño" boca="bostezo" /></L>;
};
const P18: F = () => { // tu intestino le va exprimiendo
  const f = useCurrentFrame(), k = 0.5 + 0.5 * Math.sin(f / 4.5);
  return <S d={54} s1={1.1}><ColonTunel a={620 + k * 170} b={1500 - k * 170} aprieta={k}><PopoP x={540} y={1070} s={1.35 - f * 0.006} aplasta={k * 0.4} ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'grande' : 'o'} />{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 1.7 + i * 9) % 54) / 54, g = i % 2 ? 1 : -1; return <Aguita key={i} x={540 + g * (190 + p * 210)} y={1060 + (i - 2.5) * 44 + (i < 3 ? -1 : 1) * p * 190} s={0.6} ojos="feliz" />; })}</ColonTunel></S>;
};
const P19: F = () => { // el agua.
  const f = useCurrentFrame();
  return <L tono="petroleo" d={26} s0={1.05} s1={1.15}><rect x={-300} y={1360} width={1700} height={360} fill="#e8404e" {...P} strokeWidth={16} /><rect x={-300} y={1080} width={1700} height={280} fill="url(#ep-mc)" {...P} strokeWidth={14} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-120 + i * 200},1092 l0,256`} stroke="#c84a6a" strokeWidth={12} />)}{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 2.4 + i * 17) % 60) / 60; return <Aguita key={i} x={120 + i * 170} y={760 + p * 780} s={1.05} ojos="feliz" boca="grande" />; })}</L>;
};
const P20: F = () => { // Llegó suave...
  const f = useCurrentFrame();
  return <S d={44} c={['#ff9ac8', '#6a2a6a']}><Rayos /><Almohada x={540} y={1430} s={1.7} ojos="feliz" boca="sonrisa" /><PopoP x={540} y={1070 + Math.sin(f / 5) * 16} s={1.55} aplasta={0.08 + 0.08 * Math.sin(f / 5)} ojos="feliz" boca="grande" /></S>;
};
const P21: F = () => { // y sale como piedra.
  const f = useCurrentFrame(), k = ip(f, [6, 28], [0, 1]), y = 300 + k * k * 850, [dx, dy] = shake(f, f > 27 && f < 46 ? 8 : 0);
  return <S d={64} s0={1} s1={1.1}><g transform={`translate(${dx},${dy})`}><Bano lavaboY={2500} vapor={false}><path d="M-300,1560 L1400,1560 L1400,2400 L-300,2400 Z" fill="#3a5a74" {...P} strokeWidth={14} />{f > 27 && <path d="M200,1600 l110,60 l-60,70 M880,1600 l-90,70 l70,60 M540,1600 l-20,90 l50,60" stroke={INK} strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />}<PiedraP x={540} y={y + 90} s={1.75} ojos="enojo" boca="plana" /><Impacto x={540} y={1500} t={(f - 27) / 18} r={620} c="#fff27a" /></Bano></g></S>;
};
const P22: F = () => { // Una vez no pasa nada.
  const f = useCurrentFrame();
  return <S d={46}><Playa horizonte={1230}><Persona r={{ ...KE, ropa: 'playera', color: '#ffb03a', colorS: '#d08a1a', manga: 'corta' }} x={540} y={1180} s={1.22} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} {...pose('pulgar', f)} mov={rebote(f, 1.2, 0.6)} /></Playa></S>;
};
const P23: F = () => { // Pero si lo haces diario,
  const f = useCurrentFrame();
  return <S d={42} s1={1.05} c={['#e07a2a', '#3a1206']}>{Array.from({ length: 6 }).map((_, i) => <HojaCal key={i} x={200 + (i % 3) * 340} y={i < 3 ? 860 : 1280} s={1.12 * pop(f, i * 4)} r={i % 2 ? 3 : -3} c={['#e8453a', '#3f7fe0', '#2fa86a'][i % 3]}><PiedraP x={0} y={26} s={0.36} /></HojaCal>)}</S>;
};
const P24: F = () => { // puedes acabar estreñido.
  const f = useCurrentFrame(), [dx] = shake(f, 5);
  return <S d={50} s0={1} s1={1.1}><Bano lavaboY={2500} vapor={false}><SentadoTaza x={540} y={1330} s={0.98} pantalon={PA} piel={KE.piel} tiembla={1}><Persona r={KE} x={540 + dx} y={1010} s={0.9} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0, 0], sudor: 1, rubor: 1 }} brazoI={{ e: [-250, 180], m: [-160, 330], mano: 'puño' }} brazoD={{ e: [250, 180], m: [160, 330], mano: 'puño' }} /></SentadoTaza><PiedraP x={180} y={1580} s={0.62} ojos="feliz" boca="grande" /><PiedraP x={920} y={1580} s={0.62} ojos="feliz" boca="grande" /></Bano></S>;
};
const P25: F = () => { // El truco:
  const f = useCurrentFrame();
  return <S d={30} s0={1.02} s1={1.14} c={['#ffb03a', '#6a2a06']}><Rayos o={0.35} /><Persona r={R.ramiro} x={540} y={1200} s={1.35} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojoGuino: true }} brazoI={pose('jarras').brazoI} brazoD={{ e: [280, 80], m: [260, -170 + Math.sin(f / 3) * 12], mano: 'señala' }} /></S>;
};
const P26: F = () => { // ve en cuanto avise.
  const f = useCurrentFrame(), x = ip(f, [0, 34], [60, 560]);
  return <S d={50}><rect x={-400} y={-300} width={1900} height={2000} fill="#4a9ab0" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={2000} fill="#5ab0c4" />)}<path d="M-400,1620 L1500,1620 L1500,2500 L-400,2500 Z" fill="#8a4a3a" {...P} strokeWidth={15} /><PuertaB x={770} y={1080} s={0.98} c="#ff8a5a" abre={ip(f, [4, 20], [0, 0.85])}><rect x={-250} y={-490} width={500} height={1040} fill="#fff2b0" /></PuertaB>{[0, 1, 2].map((i) => <path key={i} d={`M${x - 420 - i * 20},${1000 + i * 150} l-190,0`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} />)}<Pers r={KE} x={x} y={1090} s={0.98} pantalon={PA} inclina={9} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.9, 0] }} brazoI={{ e: [-230, 160], m: [-250 + Math.sin(f / 2) * 60, 40], mano: 'puño' }} brazoD={{ e: [230, 160], m: [270 + Math.sin(f / 2) * 60, 60], mano: 'puño' }} mov={rebote(f, 3, 1.3)} /><CampanaS x={250} y={640} s={0.95} on={1} /></S>;
};
const P27: F = () => { // Después de comer es buen momento,
  const f = useCurrentFrame();
  return <S d={56}><Comedor mesaY={1400} hora={14}><Persona r={KE} x={540} y={1130} s={1.15} cabeza={{ boca: 'mastica', cejas: 'arriba', mira: [0, 0.6], mejillasLlenas: 0.7 }} brazoI={{ e: [-250, 170], m: [-190, 300], mano: 'puño' }} brazoD={{ e: [250, 170], m: [190 - Math.abs(Math.sin(f / 5)) * 90, 250 - Math.abs(Math.sin(f / 5)) * 190], mano: 'puño' }} /><path d="M-300,1440 L1400,1440 L1400,2400 L-300,2400 Z" fill="#fff4e0" {...P} strokeWidth={14} /><Plato x={540} y={1450} s={1.4} montaña={ip(f, [0, 50], [1, 0.3])} /></Comedor></S>;
};
const P28: F = () => { // porque tu intestino se activa.
  const f = useCurrentFrame();
  return <S d={52}><Gimnasio piso={1540}><g transform={`rotate(${Math.sin(f / 3) * 6},540,1500)`}><IntP x={540} y={1110 - Math.abs(Math.sin(f / 4)) * 70} s={1.22} brazos="arriba" camina={1.4} ojos="feliz" boca="grande" /></g></Gimnasio></S>;
};
const P29: F = () => { // Y si llevas semanas estreñido,
  const f = useCurrentFrame();
  return <S d={58} c={['#5a4ae0', '#120c3a']}><CalendarioPared x={540} y={960} s={1.5} cara hojas={ip(f, [4, 50], [0, 5])} />{[0, 1, 2].map((i) => <PiedraP key={i} x={220 + i * 320} y={1540} s={0.78 * pop(f, 8 + i * 9)} ojos={i === 1 ? 'enojo' : 'sueño'} />)}</S>;
};
const P30: F = () => { // te duele mucho
  const f = useCurrentFrame();
  return <S d={28} s0={1.05} s1={1.16} c={['#c8303a', '#3a0814']}><Rayos c="#ff8a6a" /><Persona r={KE} x={540} y={1130} s={1.3} inclina={Math.sin(f / 2) * 3} cabeza={{ boca: 'abierta', cejas: 'preocupado', parpado: 0.4, sudor: 1 }} brazoI={{ e: [-240, 200], m: [-60, 290], mano: 'abierta' }} brazoD={{ e: [240, 200], m: [60, 290], mano: 'abierta' }} /><RayoDolor x={190} y={1330} s={1.3} r={-20} /><RayoDolor x={890} y={1330} s={1.3} r={20} /></S>;
};
const P31: F = () => <S d={30}><Bano lavaboY={1700}><Rollo x={500} y={1080} s={1.45} ojos="susto" boca="triste" />{[[800, 1240, 36], [816, 1340, 24], [784, 1420, 30]].map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} fill="#e8202e" {...P} strokeWidth={8} />)}</Bano></S>; // o ves sangre,
const P32: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={40}><Consultorio piso={1580}><Pers r={R.ramiro} x={760} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Pers r={KE} x={290} y={1100} s={0.95} pantalon={PA} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} mov={rebote(f, 1, 0.5)} /></Consultorio></S>;
};
const P33: F = () => { // Así que no se te quitaron las ganas:
  const f = useCurrentFrame();
  return <S d={66} s0={1} s1={1.14} cy={1040}><CalleNavidad suelo={1600}><Persona r={KE} x={540} y={1160} s={1.3} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0, 0] }} {...pose(f > 34 ? 'piensa' : 'cruzados', f)} /></CalleNavidad></S>;
};
const P34: F = () => { // te dejaron en visto.
  const f = useCurrentFrame();
  return <S d={108} s0={1} s1={1.05} cy={1080} c={['#2ab8a0', '#062a3a']}><Rayos /><ChatV x={540} y={1040 + (1 - pop(f, 0)) * 400} s={0.86} t={f} visto={30} /><IntP x={880} y={1490} s={0.52} brazos="jarras" ojos={f > 32 ? 'enojo' : 'feliz'} boca={f > 32 ? 'triste' : 'sonrisa'} mira={[-0.8, -0.5]} /></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [83, P2, 'barrido'], [137, P3, 'empuje'], [214, P4, 'destello'], [267, P5, 'zoom'], [304, P6, 'zoom'], [334, P7, 'fundido'], [376, P8, 'zoom'], [403, P9, 'destello'], [437, P10, 'barrido'],
  [476, P11, 'zoom'], [516, P12, 'fundido'], [575, P13, 'iris'], [611, P14, 'barrido'], [655, P15, 'empuje'], [686, P16, 'barrido'], [737, P17, 'fundido'], [769, P18, 'zoom'], [822, P19, 'zoom'], [845, P20, 'iris'],
  [889, P21, 'empuje'], [953, P22, 'barrido'], [998, P23, 'iris'], [1038, P24, 'zoom'], [1087, P25, 'destello'], [1114, P26, 'barrido'], [1162, P27, 'empuje'], [1216, P28, 'zoom'], [1268, P29, 'barrido'], [1326, P30, 'destello'],
  [1354, P31, 'empuje'], [1385, P32, 'barrido'], [1426, P33, 'iris'], [1493, P34, 'destello'],
];
const CLAVES = ['aguantas', 'popó', 'quitan', 'pedido', 'pausa', 'bolsita', 'intestino', 'sensores', 'alarma', 'aprietas', 'puerta', 'relaja', 'presión', 'calla', 'paquete', 'exprimiendo', 'agua', 'suave', 'piedra', 'nada', 'diario', 'estreñido', 'truco', 'avise', 'comer', 'activa', 'semanas', 'sangre', 'médico', 'ganas', 'visto'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
