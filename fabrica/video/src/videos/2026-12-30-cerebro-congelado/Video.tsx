/**
 * ¿Por qué se te congela el cerebro con el helado? (2026-12-30). Protagonista: Ximena (con el helado boxeador, el cerebro, el paladar, el vasito, el nervio de tres ramas, la Dra. Lupe, Don Beto y Ana).
 * Ciencia: el frío en el paladar encoge y luego abre los vasos de golpe; el trigémino lleva el aviso y el dolor se siente en la frente (dolor referido; explicación más aceptada, no cerrada). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, rebote, salto, susto } from '../../lib/Reparto';
import { Consultorio, Playa, Sala, CalleNavidad, NocheNevada } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Parque, Aula, Bano } from '../../lib/Escenas2';
import { Reloj, SalaControl } from '../../lib/Escenarios';
import { Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Flama } from '../../lib/Piezas';
import { Cifra } from '../../lib/Utileria';
import { DefsVi, CaracolV } from '../../lib/Viaje';
import { DefsC, Taza } from '../../lib/Cafe';
import { DefsLb, CronoL, LenguaP, ProhibeL } from '../../lib/Labio';
import { DefsPg, Globito } from '../../lib/Pigmento';
import { DefsS } from '../../lib/Saliva';
import { DefsCh, RayoZ } from '../../lib/Chispa';
import { DefsR, Ambulancia } from '../../lib/Reflujo';
import { DefsHe, HeladoP, CerebroHielo, CabezaFrio, BovedaP, VasitoP, NervioT, CaraRamas, CasaT, Conmutador } from '../../lib/Helado';
import tiempos from './tiempos.json';

export const TOTAL = 1508;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const XI: Rasgos = { ...R.ximena, ropa: 'vestido', color: '#ff8a5a', colorS: '#d86430', color2: '#ffd23f', manga: 'ninguna' };
const XC: Rasgos = { ...R.ximena, ropa: 'sudadera', color: '#ff6a9a', colorS: '#d04a78', color2: '#fff', manga: 'larga' };
const D: React.FC = () => <><DefsVi /><DefsC /><DefsLb /><DefsPg /><DefsS /><DefsCh /><DefsR /><DefsHe /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cx?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cx = 540, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };
const Come: React.FC<{ r?: Rasgos; x?: number; y?: number; s?: number; v?: number; boca?: 'mastica' | 'grande' | 'abierta' }> = ({ r = XI, x = 540, y = 1180, s = 1.25, v = 5, boca = 'grande' }) => { const f = useCurrentFrame(), k = Math.abs(Math.sin(f / v)); return <><Persona r={r} x={x} y={y} s={s} cabeza={{ boca, cejas: 'arriba', mira: [0.5, 0.5], mejillasLlenas: boca === 'mastica' ? 1 : 0 }} brazoI={pose('jarras').brazoI} brazoD={{ e: [270, 190], m: [220 - k * 50, 20 - k * 40], mano: 'puño' }} /><HeladoP x={x + (205 - k * 50) * s} y={y - (150 + k * 40) * s} s={0.52 * s} r={-12} ojos={k > 0.6 ? 'susto' : 'feliz'} muerde={0.8} /></>; };

const P1: F = () => { // ¿Por qué se te congela el cerebro con el helado?
  const f = useCurrentFrame(), z = f >= 28;
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [10, 28], [1040, 850])} s={ip(f, [0, 12, 28], [1, 1.08, 3.6])}><Playa horizonte={1240}><Come /></Playa></Cam></Stage>;
  return <S d={90} s0={1.12} s1={1} c={['#3aa0e8', '#0a1a4a']}><Rayos c="#d8f6ff" /><CerebroHielo x={540} y={1070} s={1.18} /><Impacto x={540} y={1070} t={(f - 28) / 16} r={620} c="#d8f6ff" /></S>;
};
const P2: F = () => <S d={38} s0={1.02} s1={1.12}><Consultorio piso={1600}><Persona r={R.doctora} x={540} y={1150} s={1.25} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-270, 160], m: [-250, -10], mano: 'abierta' }} brazoD={{ e: [270, 160], m: [250, -10], mano: 'abierta' }} /></Consultorio></S>; // Tranquilo:
const P3: F = () => { // tu cerebro ni se enteró del frío.
  const f = useCurrentFrame();
  return <S d={74}><Playa horizonte={1230}><circle cx={850} cy={700} r={130} fill="#ffe27a" {...P} strokeWidth={12} /><path d="M120,1520 L330,1130 L380,1160 L190,1540 Z M880,1500 L960,1500 L960,1560 L160,1560 L160,1500 Z" fill="#e8453a" {...P} strokeWidth={13} /><g transform={`translate(560,${1230 + Math.sin(f / 9) * 14}) rotate(-8) scale(1.7)`}><Cerebro ojos="feliz" boca="sonrisa" patas={0} /><path d="M-92,-34 L92,-34 L82,18 Q46,38 12,8 L-12,8 Q-46,38 -82,18 Z" fill="#141020" {...P} strokeWidth={7} /><path d="M-70,-22 L-48,8 M30,-22 L52,8" stroke="#fff" strokeWidth={7} opacity={0.6} /></g></Playa></S>;
};
const P4: F = () => { // Todo empieza en tu paladar,
  const f = useCurrentFrame();
  return <L tono="petroleo" cx={ip(f, [6, 40], [540, 470])} cy={ip(f, [6, 40], [1100, 1160])} s0={0.95} s1={1.5} d={44} fuera={<Callout x={480} y={1090} tx={262} ty={1330} t="Paladar" s={1.7} o={lin(f, [28, 34], [0, 1])} />}><CabezaFrio x={600} y={1090} s={1.02} frio={pop(f, 8)} helado={false} /></L>;
};
const P5: F = () => { // el techo de tu boca.
  const f = useCurrentFrame();
  return <S d={46} s0={1.06} s1={0.98}><BovedaP ojos="normal" boca="sonrisa"><path d="M540,900 L540,1090" stroke={INK} strokeWidth={20} /><g transform={`rotate(${Math.sin(f / 7) * 7},540,900)`}><circle cx={540} cy={1200} r={190} fill="#fff27a" opacity={0.6} filter="url(#he-bl)" /><path d="M400,1200 Q410,1090 540,1084 Q670,1090 680,1200 Z" fill="#ffd23f" {...P} strokeWidth={14} /><circle cx={540} cy={1214} r={44} fill="#fffbe0" {...P} strokeWidth={10} /></g></BovedaP></S>;
};
const P6: F = () => { // Comes rápido,
  const f = useCurrentFrame();
  return <S d={32} s0={1.05} s1={1.2} cy={1000}><Parque camino={1600}><Come r={XC} v={1.6} boca="mastica" s={1.4} y={1230} />{Array.from({ length: 8 }).map((_, i) => { const p = ((f * 4 + i * 9) % 48) / 48; return <circle key={i} cx={620 + Math.sin(i * 2) * p * 420} cy={1010 - p * 240 + p * p * 520} r={18} fill={i % 2 ? '#ff8ac0' : '#8af0c8'} {...P} strokeWidth={6} />; })}</Parque></S>;
};
const P7: F = () => { // el frío le pega de golpe,
  const f = useCurrentFrame(), g = f % 12 < 6, [dx, dy] = shake(f, 9);
  return <S d={52} s0={1} s1={1.08}><g transform={`translate(${dx},${dy})`}><BovedaP frio={ip(f, [6, 40], [0, 1])} ojos="susto" boca="grande"><HeladoP x={540} y={1430} s={1.02} ojos="enojo" boca="grande" guantes={1} />{g && <Impacto x={540 + (f % 24 < 12 ? -170 : 170)} y={1010} t={0.35} r={230} c="#fff27a" />}</BovedaP></g></S>;
};
const P8: F = () => { // y sus vasitos de sangre se encogen.
  const f = useCurrentFrame(), k = ip(f, [16, 44], [0, 1]);
  return <L tono="noche" d={72} s0={1} s1={1.1} fuera={<Callout x={300} y={1080} tx={330} ty={1530} t="Vaso encogido" s={1.6} o={lin(f, [42, 50], [0, 1])} />}><rect x={-300} y={680} width={1700} height={800} fill="#d87a94" {...P} strokeWidth={15} />{[760, 1400].map((y) => <path key={y} d={`M-300,${y} q140,-50 280,0 t280,0 t280,0 t280,0 t280,0`} stroke="#a83a5a" strokeWidth={13} fill="none" opacity={0.6} />)}<VasitoP x={540} y={1070} s={1.35} d={0.4 - k * 1.3} escarcha={k} ojos={k > 0.4 ? 'susto' : 'normal'} boca={k > 0.4 ? 'o' : 'sonrisa'} />{k > 0.3 && [-1, 1].map((g) => <path key={g} d={`M540,${1070 + g * 330} l0,${-g * 110} M${500},${1070 + g * 262} l40,${-g * 42} l40,${g * 42}`} stroke="#fff27a" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0,${-g * Math.abs(Math.sin(f / 4)) * 24})`} />)}</L>;
};
const P9: F = () => { // Luego tu cuerpo manda sangre calientita,
  const f = useCurrentFrame();
  return <L tono="vino" d={68} s1={1.05}><rect x={-300} y={720} width={1700} height={800} fill="#ff9a90" {...P} strokeWidth={16} /><rect x={-300} y={800} width={1700} height={640} fill="#a81e34" {...P} strokeWidth={12} />{[0, 1, 2].map((i) => <path key={i} d={`M${1300 - ((f * 26 + i * 420) % 1500)},${900 + i * 200} l-200,0`} stroke="#ff8a8a" strokeWidth={20} strokeLinecap="round" />)}{[0, 1, 2].map((i) => { const x = ip(f, [0, 66], [-160, 330]) + i * 290, y = 1130 + (i % 2) * 90 - Math.abs(Math.sin(f / 3 + i)) * 60; return <g key={i}><Flama x={x - 140} y={y + 50} s={1.3} cara={false} /><Globito x={x} y={y} s={1.05} casco ojos="enojo" boca="grande" mira={[0.8, 0]} /></g>; })}</L>;
};
const P10: F = () => { // y se abren de golpe.
  const f = useCurrentFrame(), k = ip(f, [8, 15], [0, 1]), [dx, dy] = shake(f, f > 10 && f < 30 ? 16 : 0);
  return <L tono="ambar" d={46} s0={1} s1={1.1}><g transform={`translate(${dx},${dy})`}><rect x={-300} y={640} width={1700} height={880} fill="#f08a94" {...P} strokeWidth={15} /><VasitoP x={540} y={1080} s={1.42} d={-0.8 + k * 1.9} ojos="susto" boca="grande" /></g><Impacto x={540} y={1080} t={(f - 11) / 16} r={640} c="#ffd23f" /></L>;
};
const P11: F = () => { // Se cree que ese jalón
  const f = useCurrentFrame();
  return <S d={40}><Aula piso={1560} pizarron={<g><path d="M250,820 q70,-60 140,0 t140,0 t140,0 t140,0" stroke="#ff9a9a" strokeWidth={22} fill="none" strokeLinecap="round" /><text x={760} y={760} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={190} fill="#fff27a">?</text></g>}><Pers r={R.ana} x={540} y={1130} s={1.02} pantalon="#2a386a" cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0.5, -0.5] }} {...pose('piensa', f)} /></Aula></S>;
};
const P12: F = () => { // despierta un nervio enorme,
  const f = useCurrentFrame(), k = ip(f, [16, 22], [0, 1]), [dx] = shake(f, k * 10);
  return <L tono="noche" d={54} s0={1.05} s1={1.14}><g transform={`translate(${dx},0)`}><NervioT x={600} y={1080} s={0.86} despierta={k} /></g><Impacto x={570} y={1080} t={(f - 18) / 16} r={600} c="#fff27a" /></L>;
};
const P13: F = () => { // el que lleva los avisos de toda tu cara.
  const f = useCurrentFrame();
  return <L tono="petroleo" d={72} s0={1} s1={1.05} cy={1080} fuera={<><Callout x={620} y={840} tx={790} ty={620} t="Frente" s={1.6} o={lin(f, [10, 16], [0, 1])} /><Callout x={380} y={1130} tx={250} ty={1500} t="Mejilla" s={1.6} o={lin(f, [24, 30], [0, 1])} /><Callout x={660} y={1330} tx={690} ty={1570} t="Mandíbula" s={1.6} o={lin(f, [38, 44], [0, 1])} /></>}><Persona r={XC} x={540} y={1640} s={2.35} cabeza={{ boca: 'plana', cejas: 'arriba', parpadea: false }} respira={false} /><CaraRamas x={540} y={1090} s={2.35} t={lin(f, [4, 40], [0.1, 1])} /></L>;
};
const P14: F = () => { // Y tu cerebro se confunde:
  const f = useCurrentFrame();
  return <S d={52}><SalaControl><g transform={`translate(300,1120) rotate(${Math.sin(f / 4) * 9}) scale(1.35)`}><Cerebro ojos="susto" boca="o" audifonos mira={[Math.sin(f / 3), Math.cos(f / 3)]} patas={1} /></g><Conmutador x={770} y={1090} s={0.98} on={f % 16 < 8 ? 'frente' : 'paladar'} />{[0, 1, 2].map((i) => <text key={i} x={150 + i * 130} y={780 + Math.sin(f / 5 + i) * 26} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130} fill="#ffd23f" stroke={INK} strokeWidth={14} paintOrder="stroke">?</text>)}</SalaControl></S>;
};
const P15: F = () => { // el lío está en el paladar,
  const f = useCurrentFrame();
  return <L tono="petroleo" d={46} s0={1} s1={1.06}><CabezaFrio x={620} y={1080} s={0.98} frio={1} nervio={lin(f, [6, 16], [0, 1])} cerebro="susto" bocaC="o" /></L>;
};
const P16: F = () => { // pero te duele la frente.
  const f = useCurrentFrame(), [dx] = shake(f, 7);
  return <S d={52} s0={1} s1={1.14} cy={1080} c={['#c8303a', '#2a0614']}><Rayos c="#ffb03a" o={0.35} /><g transform={`translate(${dx},0)`}><Persona r={XI} x={540} y={1560} s={2.1} cabeza={{ boca: 'dientes', cejas: 'preocupado', parpado: 0.55, sudor: 1 }} brazoI={{ e: [-250, 40], m: [-150, -300], mano: 'abierta' }} brazoD={{ e: [250, 40], m: [150, -300], mano: 'abierta' }} />{[-1, 1].map((g) => <RayoZ key={g} a={[540 + g * 470, 640]} b={[540 + g * 90, 860]} w={26} seed={g} />)}</g></S>;
};
const P17: F = () => { const f = useCurrentFrame(); return <S d={36} c={['#7a5ae0', '#180c3a']}><Rayos /><CronoL x={540} y={1130} s={1.35} t={(f / 36) * 0.5} /></S>; }; // Dura unos segundos,
const P18: F = () => { // a veces un par de minutos,
  const f = useCurrentFrame();
  return <S d={50}><Sala piso={1580}><Pers r={XC} x={330} y={1120} s={1} pantalon="#3a4a8a" cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.8, -0.3] }} brazoI={{ e: [-240, 60], m: [-120, -260], mano: 'abierta' }} /><Reloj x={790} y={880} r={190} hora={12 + f / 700} ojos="normal" /><Cifra x={800} y={1230} texto="2 min" s={0.72} /></Sala></S>;
};
const P19: F = () => { // y no hace daño.
  const f = useCurrentFrame();
  return <S d={40} c={['#2ab88a', '#06302a']}><Rayos o={0.35} /><path d="M540,560 Q760,660 900,660 Q910,1240 540,1560 Q170,1240 180,660 Q320,660 540,560 Z" fill="#3ad07a" {...P} strokeWidth={20} /><path d="M540,630 Q720,710 836,716 Q838,1190 540,1470 Z" fill="#fff" opacity={0.18} /><g transform={`translate(540,${1040 + salto(f, 4, 50).dy}) scale(1.6)`}><Cerebro ojos="feliz" boca="grande" patas={1} /></g></S>;
};
const P20: F = () => { // ¿Cómo lo apagas?
  const f = useCurrentFrame();
  return <S d={34} s0={1.02} s1={1.12}><CalleNavidad suelo={1600}><Persona r={XC} x={540} y={1170} s={1.3} cabeza={{ boca: 'o', cejas: 'preocupado' }} {...pose('encoge', f)} /></CalleNavidad></S>;
};
const P21: F = () => { // Pega la lengua al paladar,
  const f = useCurrentFrame(), k = ip(f, [2, 16], [0, 1]);
  return <S d={48}><BovedaP frio={1 - ip(f, [14, 40], [0, 1])} d={0} ojos={f > 20 ? 'feliz' : 'susto'} boca={f > 20 ? 'sonrisa' : 'o'} piso={false}>{f > 15 && <ellipse cx={540} cy={1000} rx={330} ry={110} fill="#ffb03a" opacity={0.6 + 0.2 * Math.sin(f / 3)} filter="url(#he-bl)" />}<path d={`M60,2300 Q40,${1560 - k * 60} 170,${1470 - k * 330} Q300,${1380 - k * 420} 540,${1400 - k * 470} Q780,${1380 - k * 420} 910,${1470 - k * 330} Q1040,${1560 - k * 60} 1020,2300 Z`} fill="#f0607a" {...P} strokeWidth={16} /><path d={`M250,${1500 - k * 350} Q360,${1440 - k * 410} 470,${1440 - k * 440}`} stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.7} />{Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={190 + (i % 8) * 100} cy={1720 - k * 120 + Math.floor(i / 8) * 96 + (i % 2) * 34} r={17} fill="#ffb0bc" stroke="#c03a58" strokeWidth={6} />)}<g transform={`translate(540,${1580 - k * 340}) scale(1.25)`}><ellipse cx={-110} rx={62} ry={70} fill="#fff" {...P} strokeWidth={13} /><ellipse cx={110} rx={62} ry={70} fill="#fff" {...P} strokeWidth={13} /><circle cx={-110} cy={-20} r={30} fill={INK} /><circle cx={110} cy={-20} r={30} fill={INK} /><circle cx={-100} cy={-32} r={10} fill="#fff" /><circle cx={120} cy={-32} r={10} fill="#fff" /><path d="M-70,110 Q0,180 70,110" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" /></g></BovedaP></S>;
};
const P22: F = () => { // o toma algo tibio.
  const f = useCurrentFrame();
  return <S d={46}><Cocina barraY={1440}><Taza x={540} y={1120 + Math.sin(f / 6) * 12} s={1.75} ojos="feliz" boca="grande" vapor /></Cocina></S>;
};
const P23: F = () => { // ¿Y para evitarlo?
  const f = useCurrentFrame();
  return <S d={44} c={['#ff8ac0', '#5a1a5a']}><Rayos /><HeladoP x={540} y={1090 + salto(f, 4, 60).dy} s={1.5} ojos="normal" boca="sonrisa" lentes brazos="jarras" /></S>;
};
const P24: F = () => { // Come despacio.
  const f = useCurrentFrame();
  return <S d={44}><Parque camino={1540}><CaracolV x={440 + f * 1.4} y={1420} s={1.25} ojos="feliz"><HeladoP x={-20} y={-390} s={0.92} ojos="sueño" boca="sonrisa" /></CaracolV></Parque></S>;
};
const P25: F = () => { // Pero un dolor de cabeza brutal
  const f = useCurrentFrame(), [dx, dy] = shake(f, 10);
  return <S d={52} s0={1} s1={1.14} cy={1050}><Bano vapor={false} lavaboY={2500}><rect x={-400} y={-300} width={1900} height={2700} fill="#c8142a" opacity={0.35 + 0.15 * Math.sin(f / 3)} /><g transform={`translate(${dx},${dy})`}><Persona r={R.beto} x={540} y={1330} s={1.7} cabeza={{ boca: 'abierta', cejas: 'preocupado', parpado: 0.5, sudor: 1, rubor: 1 }} brazoI={{ e: [-280, 40], m: [-190, -230], mano: 'abierta' }} brazoD={{ e: [280, 40], m: [190, -230], mano: 'abierta' }} /></g></Bano></S>;
};
const P26: F = () => { // y repentino,
  const f = useCurrentFrame(), k = f % 10 < 6;
  return <S d={26} s0={1.1} s1={1.2}><NocheNevada>{k && <rect x={-400} y={-300} width={1900} height={2700} fill="#fff" opacity={0.25} />}<Pers r={R.beto} x={540} y={1180} s={0.95} pantalon="#4a3a2a" cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, -0.8] }} mov={susto(f, 3)} />{k && <><RayoZ a={[300, 480]} b={[500, 840]} w={44} seed={f} /><RayoZ a={[820, 480]} b={[590, 840]} w={44} seed={f + 3} /></>}</NocheNevada></S>;
};
const P27: F = () => { const f = useCurrentFrame(); return <S d={32} c={['#5a7ae0', '#12183a']}><HeladoP x={540} y={1090} s={1.35} ojos="sueño" boca="triste" /><ProhibeL x={540} y={1100} s={2.2 * pop(f, 5)} /></S>; }; // sin nada frío,
const P28: F = () => { // es una urgencia.
  const f = useCurrentFrame();
  return <S d={38}><CalleNavidad suelo={1500}><Ambulancia x={ip(f, [0, 20], [-300, 540])} y={1260} s={1.05} /></CalleNavidad></S>;
};
const P29: F = () => { // Así que no se te congeló el cerebro:
  const f = useCurrentFrame(), k = ip(f, [26, 50], [0, 1]);
  return <S d={74} s0={1} s1={1.08} c={k > 0 ? ['#ffb03a', '#7a2a1a'] : ['#3aa0e8', '#0a1a4a']}><Rayos o={0.32} /><CerebroHielo x={540} y={1070} s={1.15} rompe={k} ojos={k > 0 ? 'feliz' : 'normal'} boca={k > 0 ? 'grande' : 'plana'} /><Impacto x={540} y={1070} t={(f - 26) / 16} r={620} c="#fff" /></S>;
};
const P30: F = () => { // se te quejó... el techo.
  const f = useCurrentFrame(), k = ip(f, [30, 38], [0, 1]), [dx, dy] = shake(f, f > 34 && f < 60 ? 12 : 0);
  return <S d={112} s0={1} s1={1.07}><NocheNevada suelo={1560}><g transform={`translate(${dx},${dy})`}><CasaT x={540} y={1120} s={0.98} queja={k}><g transform="translate(-10,330)"><HeladoP x={0} y={-10} s={0.62} ojos={k > 0.5 ? 'susto' : 'feliz'} boca={k > 0.5 ? 'o' : 'grande'} mira={[0, -0.9]} /></g></CasaT></g><Impacto x={540} y={900} t={(f - 34) / 18} r={620} c="#fff27a" /></NocheNevada></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [80, P2, 'barrido'], [113, P3, 'iris'], [186, P4, 'zoom'], [233, P5, 'zoom'], [279, P6, 'barrido'], [309, P7, 'zoom'], [359, P8, 'zoom'], [430, P9, 'barrido'], [496, P10, 'destello'],
  [540, P11, 'fundido'], [577, P12, 'zoom'], [629, P13, 'fundido'], [700, P14, 'empuje'], [749, P15, 'zoom'], [793, P16, 'destello'], [844, P17, 'iris'], [880, P18, 'barrido'], [929, P19, 'destello'], [967, P20, 'barrido'],
  [1000, P21, 'zoom'], [1047, P22, 'empuje'], [1089, P23, 'iris'], [1131, P24, 'barrido'], [1173, P25, 'destello'], [1225, P26, 'zoom'], [1252, P27, 'barrido'], [1284, P28, 'empuje'], [1320, P29, 'iris'], [1391, P30, 'destello'],
];
const CLAVES = ['congela', 'helado', 'tranquilo', 'enteró', 'paladar', 'techo', 'rápido', 'golpe', 'encogen', 'calientita', 'abren', 'jalón', 'nervio', 'cara', 'confunde', 'frente', 'segundos', 'minutos', 'daño', 'apagas', 'lengua', 'tibio', 'evitarlo', 'despacio', 'brutal', 'repentino', 'urgencia', 'cerebro'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
