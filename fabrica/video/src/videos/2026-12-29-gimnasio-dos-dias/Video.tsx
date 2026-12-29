/**
 * ¿Por qué el gimnasio te duele hasta dos días después? (2026-12-29). Protagonista: Don Beto (con su músculo en obra, las células albañil, el ácido láctico inocente y la Dra. Lupe).
 * Ciencia: dolor muscular de aparición tardía: microdesgarres (sobre todo excéntricos) → inflamación → 1-3 días; no es ácido láctico; efecto de la sesión repetida; alerta de rabdomiólisis. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose, rebote, salto } from '../../lib/Reparto';
import { Consultorio, NocheNevada, Sala } from '../../lib/Invierno';
import { Gimnasio, Mancuerna, Cocina } from '../../lib/Lugares';
import { Parque, RayoDolor, Lupa, Bano } from '../../lib/Escenas2';
import { SalaControl } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje, GloboRojo } from '../../lib/Anatomia';
import { Pers, HojaCal, Gotita, Celular, Flechota } from '../../lib/Piezas';
import { Cerebro } from '../../lib/Cuerpo';
import { DefsK, Neuri } from '../../lib/Caida';
import { Hospital, Higado } from '../../lib/Mujeres';
import { Megafono, DefsV } from '../../lib/Vientre';
import { DefsR, Ambulancia } from '../../lib/Reflujo';
import { DefsP, Ficha } from '../../lib/Calambre';
import { DefsOb, FibrasO, BrazoPesa, BicepP, AlbanilP, CascoO, Cono, Valla, Andamio, LacticoP, CurvaDolor, FrascoO, RefrescoO, BarraP, Fuegos, EscaleraO, Pancarta, Mazo, BarraDolor } from '../../lib/Obra';
import tiempos from './tiempos.json';

export const TOTAL = 1561;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const BG: Rasgos = { ...R.beto, ropa: 'tirantes', color: '#2fb5e0', colorS: '#1a8ab8', manga: 'ninguna', extras: ['smartwatch'] };
const BC: Rasgos = { ...R.beto, ropa: 'sudadera', color: '#7a4ad8', colorS: '#5a30b0', color2: '#ffe08a', manga: 'larga', extras: [] };
const BF: Rasgos = { ...R.beto, ropa: 'saco', color: '#a8203a', colorS: '#7a1026', color2: '#ffd23f', accesorio: '#ffd23f', manga: 'larga', extras: [] };
const D: React.FC = () => <><DefsOb /><DefsK /><DefsV /><DefsR /><DefsP /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const ARRIBA = (k: number) => ({ brazoI: { e: [-300, 40 - k * 220] as [number, number], m: [-290, -10 - k * 460] as [number, number], mano: 'puño' as const }, brazoD: { e: [300, 40 - k * 220] as [number, number], m: [290, -10 - k * 460] as [number, number], mano: 'puño' as const } });

const P1: F = () => { // ¿Por qué el gimnasio te duele
  const f = useCurrentFrame(), k = ip(f, [2, 14], [0, 1]), v = k > 0.9 ? Math.sin(f * 2.2) * 5 : 0;
  return <S d={40} s0={1.25} s1={1.02} cy={1040}><Gimnasio piso={1600}><g transform={`translate(${v},0)`}><Pers r={BG} x={540} y={1240} s={0.98} pantalon="#22223a" cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0, -0.4], sudor: 1, rubor: 1, parpadea: false }} {...ARRIBA(k)} /><BarraP x={540} y={1240 - 24 - k * 450} s={0.95} w={390} /></g></Gimnasio></S>;
};
const P2: F = () => { // hasta dos días después?
  const f = useCurrentFrame(), [dx] = shake(f, 6);
  return <S d={56} s0={1.05} s1={1.12}><EscaleraO y0={1700} /><Pers r={BC} x={400 + dx} y={1000} s={0.84} inclina={-6} pantalon="#4a4a6a" cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.6, 0.9], sudor: 1, parpadea: false }} brazoI={{ e: [-250, 200], m: [-90, 400], mano: 'abierta' }} brazoD={{ e: [270, 60], m: [420, 130], mano: 'puño' }} />{[[250, 1420, -20], [560, 1400, 20], [230, 1580, -30], [590, 1560, 30]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} r={r} s={1} />)}<HojaCal x={810} y={700} s={1.2 * pop(f, 8)} r={6}><text y={46} {...P} strokeWidth={0} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={140} fill="#e8303a">2</text></HojaCal></S>;
};
const P3: F = () => { // Porque tu músculo está en obra,
  const f = useCurrentFrame();
  if (f < 14) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1000, 1.3], [14, 300, 1190, 5]])}><Sala piso={1600}><Persona r={{ ...BC, manga: 'corta' }} x={540} y={1120} s={1.2} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [-0.9, 0.8] }} {...pose('jarras', f)} /></Sala></Cam></Stage>;
  return <L tono="ambar" d={60}><Andamio /><BicepP x={540} y={1040} s={1.12} casco curitas ojos="susto" boca="triste" brazos="abajo" /><Cono x={150} y={1560} s={1.1} /><Cono x={930} y={1560} s={1.1} /><Valla x={540} y={1560} s={0.98} /><Impacto x={540} y={1040} t={(f - 14) / 15} r={520} c="#fff27a" /></L>;
};
const P4: F = () => { // y los albañiles llegaron tarde.
  const f = useCurrentFrame(), x = ip(f, [0, 34], [-520, 0]);
  return <S d={62}><Parque camino={1560}><g transform="translate(790,770)"><circle r={190} fill="#fffaf0" {...P} strokeWidth={18} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0,-160 L0,-132" stroke={INK} strokeWidth={13} transform={`rotate(${i * 30})`} />)}<path d="M0,0 L0,-126" stroke="#e8303a" strokeWidth={18} strokeLinecap="round" transform={`rotate(${f * 14})`} /><path d="M0,0 L0,-84" stroke={INK} strokeWidth={24} strokeLinecap="round" transform={`rotate(${120 + f * 2})`} /><circle r={18} fill={INK} /></g><g transform={`translate(${x},0)`}><AlbanilP x={860} y={1410} s={1.12} ojos="susto" boca="o" tool="pala" /><AlbanilP x={520} y={1330} s={1.22} ojos="normal" boca="sonrisa" tool="mazo" seed={1} /><AlbanilP x={190} y={1420} s={1.1} ojos="sueño" boca="bostezo" tool="no" seed={2} /></g></Parque></S>;
};
const P5: F = () => { // Al cargar,
  const f = useCurrentFrame();
  return <L tono="petroleo" d={26}><BrazoPesa dobla={ip(f, [0, 18], [0.05, 0.8])} ojos="enojo" boca="plana" /></L>;
};
const P6: F = () => { // y sobre todo al bajar la pesa,
  const f = useCurrentFrame(), k = lin(f, [6, 52], [0.8, 0]);
  return <L tono="vino" d={60}><BrazoPesa dobla={k} ojos="susto" boca="triste" brilla={0.5 + 0.5 * Math.sin(f / 3)} /><Flechota x={850} y={800} s={1.5} c="#ff5a3a" /></L>;
};
const P7: F = () => { // tus fibras sufren
  const f = useCurrentFrame(), [dx] = shake(f, 8);
  return <Stage bokeh={false}><D /><Cam cx={540 - dx} cy={1060} s={ip(f, [0, 30], [1.35, 1.05])}><FibrasO ojos="susto" boca="o" rompe={0} /></Cam></Stage>;
};
const P8: F = () => { // desgarres microscópicos.
  const f = useCurrentFrame(), k = ip(f, [2, 14], [0, 1]), [dx] = shake(f, f < 18 ? 14 : 0);
  return <Stage bokeh={false}><D /><Cam cx={540 - dx} cy={ip(f, [0, 60], [1060, 1080])} s={ip(f, [0, 60], [1.05, 1.18])}><FibrasO ojos="susto" boca="grande" rompe={k} />{f > 4 && f < 24 && [[380, 560], [700, 810], [480, 1060], [640, 1310]].map(([x, y], i) => <Impacto key={i} x={x} y={y} t={(f - 5 - i * 2) / 14} r={190} c="#fff27a" />)}</Cam><Lupa x={ip(f, [16, 40], [1200, 720])} y={830} s={1.7} r={30} /></Stage>;
};
const P9: F = () => { // En ese momento,
  const f = useCurrentFrame();
  return <S d={32}><Gimnasio piso={1600}><Pers r={BG} x={480} y={1090} s={1.02} pantalon="#22223a" cabeza={{ boca: 'grande', cejas: 'picaro', mira: [0.8, -0.2], ojoGuino: true }} brazoI={{ e: [-330, 10], m: [-180, -140], mano: 'puño' }} brazoD={{ e: [300, 60], m: [390, -70], mano: 'puño' }} /><Celular x={900} y={960} s={0.62} r={10} texto="10/10" ojos="feliz" />{f > 8 && f < 14 && <rect x={-400} y={-400} width={2000} height={3000} fill="#fff" opacity={0.7} />}</Gimnasio></S>;
};
const P10: F = () => { // ni te enteras.
  const f = useCurrentFrame();
  return <L tono="noche" d={38}><g transform={`translate(0,${Math.sin(f / 3) * 14})`}><Neuri x={540} y={1010} s={1.75} ojos="feliz" boca="sonrisa" /><path d="M365,1000 Q360,790 540,786 Q720,790 715,1000" stroke={INK} strokeWidth={46} fill="none" /><path d="M365,1000 Q360,790 540,786 Q720,790 715,1000" stroke="#ff5aa0" strokeWidth={26} fill="none" />{[364, 716].map((x) => <rect key={x} x={x - 40} y={950} width={80} height={130} rx={34} fill="#ff5aa0" {...P} strokeWidth={13} />)}</g>{[[180, 860], [900, 780], [860, 1300], [210, 1330]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(f / 5 + i) * 16},${y - (f * 2) % 40}) scale(1.2)`}><path d="M-20,60 L-20,-70 L60,-94 L60,36" stroke={INK} strokeWidth={30} fill="none" strokeLinejoin="round" /><path d="M-20,60 L-20,-70 L60,-94 L60,36" stroke="#ffd23f" strokeWidth={14} fill="none" strokeLinejoin="round" /><ellipse cx={-42} cy={62} rx={32} ry={24} fill="#ffd23f" {...P} strokeWidth={9} /><ellipse cx={38} cy={38} rx={32} ry={24} fill="#ffd23f" {...P} strokeWidth={9} /></g>)}</L>;
};
const P11: F = () => { // Luego tu cuerpo manda una cuadrilla:
  const f = useCurrentFrame();
  return <S d={64} s0={1.02} s1={1.1}><SalaControl modo={0} palanca={0}><g transform={`translate(400,${1010 + Math.sin(f / 4) * 10}) scale(1.45)`}><Cerebro ojos="enojo" boca="grande" /></g><CascoO x={390} y={820} s={1.5} r={-4} /><Megafono x={720} y={1090} s={1.7} r={-8} /></SalaControl>{[0, 1, 2].map((i) => <AlbanilP key={i} x={ip(f, [6, 34], [1300, 230 + i * 310])} y={1590} s={0.8} tool={(['pala', 'mazo', 'pala'] as const)[i]} seed={i} ojos="normal" mira={[0, -1]} />)}</S>;
};
const P12: F = () => { // llega líquido,
  const f = useCurrentFrame(), n = ip(f, [0, 26], [1900, 1080]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={1.05}><FibrasO rompe={1} ojos="susto" boca="o" agua={lin(f, [0, 20], [0, 1])} /><path d={`M-200,${n} ` + Array.from({ length: 6 }).map((_, i) => `Q${-200 + i * 260 + 65},${n - 60 + Math.sin(f / 3) * 30} ${-200 + i * 260 + 130},${n} T${-200 + (i + 1) * 260},${n}`).join(' ') + ' L1400,2500 L-200,2500 Z'} fill="#5ab8ff" fillOpacity={0.62} {...P} strokeWidth={15} />{[0, 1, 2, 3, 4].map((i) => <Gotita key={i} x={150 + i * 195} y={n + 90 + Math.sin(f / 4 + i * 2) * 50 + (i % 2) * 210} s={1.35} c="#7ad0ff" boca="grande" />)}</Cam></Stage>;
};
const P13: F = () => { // llegan defensas,
  const f = useCurrentFrame();
  return <L tono="vino" d={42}><path d="M-100,480 L1180,480 L1180,840 L-100,840 Z" fill="#c82a3e" {...P} strokeWidth={18} /><path d="M-100,520 L1180,520" stroke="#fff" strokeWidth={18} opacity={0.3} />{[0, 1, 2, 3].map((i) => <GloboRojo key={i} x={((i * 330 + f * 16) % 1320) - 120} y={650 + (i % 2) * 70} s={1.15} r={f * 4} cara />)}{[270, 540, 810].map((x) => <path key={x} d={`M${x - 100},826 L${x + 100},826 L${x + 84},880 L${x - 84},880 Z`} fill="#5a0f28" {...P} strokeWidth={10} />)}{[0, 1, 2].map((i) => <AlbanilP key={i} x={230 + i * 310} y={ip(f, [i * 4, 18 + i * 4], [780, 1240 + (i % 2) * 150])} s={1.2} tool={(['mazo', 'carretilla', 'pala'] as const)[i]} seed={i} boca="grande" />)}</L>;
};
const P14: F = () => { // todo se inflama,
  const f = useCurrentFrame(), k = ip(f, [2, 24], [0, 1]);
  return <L tono="ambar" d={30} s0={0.98} s1={1.02}><BicepP x={540} y={1130} s={1.05 - k * 0.1} hincha={k} rojo={k} casco ojos="susto" boca="o" brazos="abajo" />{k > 0.8 && [[130, 760, -30], [950, 760, 30]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} r={r} s={1.2} />)}</L>;
};
const P15: F = () => { // y los nervios empiezan a quejarse.
  const f = useCurrentFrame();
  return <S d={62} c={['#e8703a', '#3a0e1a']}><Parque camino={1560}>{[[190, 1130, 0.95, -5], [890, 1130, 0.95, 5], [540, 1090, 1.2, 0]].map(([x, y, s, r], i) => <Neuri key={i} x={x} y={y + Math.abs(Math.sin(f / 4 + i)) * -26} s={s} r={r} ojos="enojo" boca="grande" on={0.6 + 0.4 * Math.sin(f / 3 + i)} />)}{[[330, 770, -8], [760, 770, 8]].map(([x, y, r], i) => <Pancarta key={i} x={x} y={y + Math.sin(f / 3 + i) * 16} r={r} s={1.05}><RayoDolor x={0} y={-14} s={0.95} /></Pancarta>)}<Megafono x={650} y={1190} s={1.35} r={-10} /></Parque></S>;
};
const P16: F = () => { // Por eso duele más entre uno y tres días después.
  const f = useCurrentFrame(), k = lin(f, [2, 54], [0, 1]);
  return <L tono="noche" d={96} s0={1} s1={1.04}><CurvaDolor t={k} banda={lin(f, [28, 40], [0, 1])} /><g transform={`translate(${170 + k * 750},${1320 - 583 * Math.exp(-Math.pow((k * 5 - 2) / (k * 5 < 2 ? 0.8 : 1.15), 2)) - 130}) scale(0.34)`}><BicepP x={0} y={-140} ojos="susto" boca="triste" brazos="arriba" curitas /></g></L>;
};
const P17: F = () => { // ¿Y el ácido láctico?
  const f = useCurrentFrame();
  return <S d={44} s0={1} s1={1.14}><Ficha><LacticoP x={540} y={1210} s={1.35} ojos="susto" boca="triste" mira={[Math.sin(f / 5), 0]} /></Ficha></S>;
};
const P18: F = () => { // Inocente:
  const f = useCurrentFrame(), a = ip(f, [0, 8], [-60, 0]);
  return <S d={30} c={['#3a9a6a', '#06281a']}><path d="M-100,1380 L1180,1380 L1180,2300 L-100,2300 Z" fill="#7a4420" {...P} strokeWidth={16} /><path d="M-100,1450 L1180,1450" stroke="#e0a05a" strokeWidth={20} />{Array.from({ length: 12 }).map((_, i) => { const p = (f / 26 + i / 12) % 1; return <rect key={i} x={60 + ((i * 187) % 960)} y={480 + p * 860} width={34} height={22} fill={['#ffd23f', '#ff5aa0', '#6ae0ff'][i % 3]} {...P} strokeWidth={6} transform={`rotate(${f * 12 + i * 40},${77 + ((i * 187) % 960)},${491 + p * 860})`} />; })}<LacticoP x={400} y={1060} s={1.15} ojos="feliz" boca="grande" halo brazos="arriba" /><g transform={`rotate(${a},940,1700)`}><Mazo x={800} y={1290} s={0.95} r={-60} /></g><Impacto x={760} y={1390} t={(f - 7) / 14} r={280} c="#fff27a" /></S>;
};
const P19: F = () => { // se fue mucho antes
  const f = useCurrentFrame(), x = ip(f, [0, 44], [180, 400]);
  return <L tono="petroleo" d={42}><path d="M-100,1500 L1180,1500 L1180,2300 L-100,2300 Z" fill="#b83a4a" {...P} strokeWidth={16} /><g transform="translate(770,760)"><Higado x={0} y={0} s={1.5} ojos="feliz" boca="grande" /></g><LacticoP x={x} y={1210 + Math.abs(Math.sin(f / 3)) * -20} s={0.92} ojos="feliz" boca="sonrisa" halo maleta mira={[1, -0.5]} /></L>;
};
const P20: F = () => { // de que llegara el dolor.
  const f = useCurrentFrame();
  return <S d={34} s0={1.02} s1={1.14} c={['#c83a3a', '#2a0610']}><Gimnasio piso={1600}><rect x={-400} y={-400} width={2000} height={3000} fill="#1a0a3a" opacity={0.45} /><g transform={`translate(${ip(f, [0, 12], [1000, 540])},1120) scale(4)`}><RayoDolor x={0} y={0} s={1} /><g transform="translate(2,-22)"><ellipse cx={-10} rx={9} ry={10} fill="#fff" stroke={INK} strokeWidth={2.5} /><ellipse cx={12} rx={9} ry={10} fill="#fff" stroke={INK} strokeWidth={2.5} /><circle cx={-9} r={4} fill={INK} /><circle cx={13} r={4} fill={INK} /><ellipse cy={24} cx={-4} rx={6} ry={7} fill="#7a2030" stroke={INK} strokeWidth={2.5} /></g></g><Impacto x={540} y={1120} t={(f - 11) / 15} r={480} c="#fff27a" /></Gimnasio></S>;
};
const P21: F = () => { // La buena noticia:
  const f = useCurrentFrame();
  return <S d={34}><Consultorio piso={1580}><Pers r={R.doctora} x={330} y={1090} s={1.02} pantalon="#3a4a5a" cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, 0] }} mov={rebote(f, 1, 0.6)} {...pose('pulgar', f)} /><BicepP x={830} y={1230} s={0.6} ojos="feliz" boca="grande" curitas brazos="arriba" /></Consultorio></S>;
};
const P22: F = () => { // el músculo se repara y se adapta.
  const f = useCurrentFrame(), k = ip(f, [6, 34], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 68], [1.12, 1])}><FibrasO rompe={1} repara={k} gordas={ip(f, [38, 54], [0, 1])} ojos={k > 0.8 ? 'feliz' : 'normal'} boca={k > 0.8 ? 'grande' : 'plana'} /><AlbanilP x={230} y={1030} s={0.95} tool="mazo" /><AlbanilP x={870} y={1300} s={0.95} tool="pala" seed={1} />{f > 38 && [[380, 560], [700, 810], [480, 1060], [640, 1310]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) scale(${pop(f, 38 + i * 3) * (1.1 + 0.2 * Math.sin(f / 4 + i))})`} d="M0,-70 L14,-14 L70,0 L14,14 L0,70 L-14,14 L-70,0 L-14,-14 Z" fill="#fff27a" {...P} strokeWidth={9} />)}</Cam></Stage>;
};
const P23: F = () => { // La próxima vez, duele menos.
  const f = useCurrentFrame(), tx = (x: number, t: string) => <text x={x} y={1610} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={92} fill="#fff" stroke={INK} strokeWidth={20} paintOrder="stroke">{t}</text>;
  return <L tono="petroleo" d={60}><path d="M90,1500 L990,1500" stroke="#fff" strokeWidth={18} strokeLinecap="round" /><BarraDolor x={310} h={560} c="#e8303a" on={0} /><BarraDolor x={770} h={210} c="#5ad07a" on={24} /><BicepP x={310} y={770} s={0.46} ojos="susto" boca="triste" curitas brazos="arriba" />{f > 24 && <BicepP x={770} y={1110} s={0.46 * pop(f, 28)} ojos="feliz" boca="grande" brazos="fuerte" />}{tx(310, '1.ª')}{tx(770, '2.ª')}</L>;
};
const P24: F = () => { // Mientras tanto, muévete suave,
  const f = useCurrentFrame();
  return <S d={62} cx={540 + ip(f, [0, 62], [-30, 30])}><Parque camino={1540}><Pers r={{ ...BC, gorra: '#ff8a3a', gorraLogo: '#fff' }} x={ip(f, [0, 62], [440, 600])} y={1080} s={1} pantalon="#3a3a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} mov={rebote(f, 1.3, 1)} brazoI={{ e: [-250, 170], m: [-210 + Math.sin(f / 4) * 70, 330], mano: 'puño' }} brazoD={{ e: [250, 170], m: [210 + Math.sin(f / 4) * 70, 330], mano: 'puño' }} /></Parque></S>;
};
const P25: F = () => { // y empieza tu propósito de Año Nuevo
  const f = useCurrentFrame();
  return <S d={54}><NocheNevada suelo={1580} muneco={false} farol={false}><Fuegos n={6} /><Pers r={BF} x={430} y={1130} s={0.98} pantalon="#3a1420" cabeza={{ boca: 'grande', cejas: 'arriba' }} mov={salto(f, 6, 130)} brazoI={{ e: [-280, -60], m: [-290, -230], mano: 'puño' }} brazoD={{ e: [270, 120], m: [330, 20], mano: 'puño' }} /><g transform={`translate(840,1130) rotate(${6 + Math.sin(f / 5) * 3})`}><rect x={-140} y={-200} width={280} height={400} rx={20} fill="#fffaf0" {...P} strokeWidth={14} />{[-120, -20, 80].map((y, i) => <g key={y}><rect x={-104} y={y - 4} width={54} height={54} rx={10} fill="#fff" {...P} strokeWidth={8} />{f > 10 + i * 9 && <path d={`M-96,${y + 22} l18,18 l34,-46`} stroke="#3fae5a" strokeWidth={15} fill="none" strokeLinecap="round" />}<path d={`M-24,${y + 24} L104,${y + 24}`} stroke="#a89a8a" strokeWidth={16} strokeLinecap="round" /></g>)}</g></NocheNevada></S>;
};
const P26: F = () => { // poquito a poco.
  const f = useCurrentFrame();
  return <S d={40} c={['#3a8ae0', '#0a1a4a']}><Gimnasio piso={1640}>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={110 + i * 217} y={1560 - i * 130} width={210} height={1400} fill={['#7ed957', '#ffd23f', '#ff9a3a', '#ff5a5a'][i]} {...P} strokeWidth={15} /><Mancuerna x={215 + i * 217} y={1500 - i * 130 - i * 14} s={(0.7 + i * 0.27) * pop(f, i * 6)} c="#3a4470" /></g>)}</Gimnasio></S>;
};
const P27: F = () => { // Pero si el dolor es insoportable,
  const f = useCurrentFrame(), [dx] = shake(f, 9);
  return <S d={58} s0={1} s1={1.2} c={['#c8203a', '#28040e']}><Sala piso={1700}><rect x={-400} y={-400} width={2000} height={3000} fill="#a01030" opacity={0.45} /><Persona r={BC} x={540 + dx} y={1130} s={1.25} cabeza={{ boca: 'abierta', cejas: 'preocupado', sudor: 1, rubor: 1, parpadea: false }} brazoI={{ e: [-240, 220], m: [120, 130], mano: 'puño' }} brazoD={{ e: [260, 230], m: [-110, 210], mano: 'puño' }} />{[[130, 760, -30], [950, 760, 30], [90, 1130, -70], [990, 1130, 70], [160, 1500, -120], [920, 1500, 120]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} r={r} s={1.35} />)}</Sala></S>;
};
const P28: F = () => { // o tu orina sale oscura,
  const f = useCurrentFrame();
  return <S d={40}><Bano vapor={false} lavaboY={1720}><FrascoO x={300} y={1230} s={1.0} ojos="feliz" /><FrascoO x={765} y={1230} s={1.14} oscuro={lin(f, [4, 26], [0, 1])} ojos="susto" boca="triste" /><g transform={`translate(300,840) scale(${1.5 * pop(f, 6)})`}><circle r={62} fill="#5ad07a" {...P} strokeWidth={9} /><path d="M-28,2 L-6,26 L32,-22" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><g transform={`translate(765,810) scale(${1.5 * pop(f, 18)})`}><path d="M0,-70 L76,62 L-76,62 Z" fill="#ffd23f" {...P} strokeWidth={10} /><path d="M0,-24 L0,20" stroke={INK} strokeWidth={17} strokeLinecap="round" /><circle cy={44} r={9} fill={INK} /></g></Bano></S>;
};
const P29: F = () => { // como refresco de cola,
  const f = useCurrentFrame();
  return <S d={42}><Cocina barraY={1560}><RefrescoO x={330} y={1130} s={0.95} ojos="normal" boca="plana" /><g transform="translate(590,1130)">{[-34, 34].map((y) => <rect key={y} x={-62} y={y - 17} width={124} height={34} rx={14} fill="#fff" {...P} strokeWidth={11} />)}</g><FrascoO x={820} y={1300 + Math.sin(f / 5) * 4} s={0.98} oscuro={1} ojos="susto" boca="o" /></Cocina></S>;
};
const P30: F = () => { // ve a urgencias.
  const f = useCurrentFrame();
  return <S d={36} c={['#4a7ae0', '#0a1440']}><rect x={-300} y={1500} width={1700} height={900} fill="#4a5068" {...P} strokeWidth={15} />{[0, 1, 2, 3].map((i) => <rect key={i} x={((i * 380 - f * 34) % 1520 + 1520) % 1520 - 220} y={1640} width={200} height={26} rx={10} fill="#fff" />)}<Hospital x={640} y={1500} s={0.95} /><Ambulancia x={ip(f, [0, 24], [-300, 480])} y={1430} s={0.98} /></S>;
};
const P31: F = () => { // Así que no estás roto:
  const f = useCurrentFrame();
  return <S d={48} s0={1.06} s1={1.16}><Sala piso={1650}><Persona r={{ ...BC, manga: 'corta' }} x={540} y={1130} s={1.22} cabeza={{ boca: 'culpable', cejas: 'arriba', mira: [Math.sin(f / 8) * 0.8, 0.3] }} {...pose('encoge', f)} />{[[430, 1350, -20], [650, 1290, 24], [610, 1470, -8]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r}) scale(1.35)`}><rect x={-60} y={-21} width={120} height={42} rx={21} fill="#ffdcb0" {...P} strokeWidth={9} /><rect x={-22} y={-21} width={44} height={42} fill="#fff6e4" stroke={INK} strokeWidth={6} /></g>)}</Sala></S>;
};
const P32: F = () => { // estás en remodelación.
  const f = useCurrentFrame();
  return <L tono="ambar" d={110} s0={1.16} s1={1.0}><Andamio x0={70} x1={1010} y0={500} y1={1660} /><Persona r={{ ...BG, color: '#ff7a1a', colorS: '#d85a0a' }} x={540} y={1090} s={1.12} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [0, 0], ojoGuino: f > 40 && f < 58 }} mov={rebote(f, 0.8, 0.5)} brazoI={{ e: [-330, 10], m: [-230, -170], mano: 'puño' }} brazoD={{ e: [330, 10], m: [230, -170], mano: 'puño' }} /><CascoO x={540} y={775 + Math.abs(Math.sin(f / 5)) * -8} s={1.46} /><AlbanilP x={170} y={1370} s={0.86} tool="mazo" /><AlbanilP x={900} y={1370} s={0.86} tool="pala" seed={1} /><Valla x={540} y={1530} s={1.05} /></L>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [38, P2, 'barrido'], [96, P3, 'fundido'], [148, P4, 'barrido'], [209, P5, 'zoom'], [232, P6, 'destello'], [290, P7, 'zoom'], [318, P8, 'destello'], [377, P9, 'barrido'], [406, P10, 'iris'],
  [440, P11, 'barrido'], [504, P12, 'empuje'], [530, P13, 'zoom'], [569, P14, 'destello'], [597, P15, 'barrido'], [660, P16, 'iris'], [756, P17, 'barrido'], [800, P18, 'destello'], [827, P19, 'empuje'], [870, P20, 'destello'],
  [905, P21, 'iris'], [940, P22, 'zoom'], [1008, P23, 'barrido'], [1068, P24, 'fundido'], [1130, P25, 'destello'], [1184, P26, 'empuje'], [1224, P27, 'destello'], [1283, P28, 'barrido'], [1324, P29, 'empuje'], [1366, P30, 'barrido'], [1402, P31, 'iris'], [1450, P32, 'destello'],
];
const CLAVES = ['gimnasio', 'días', 'obra', 'tarde', 'bajar', 'fibras', 'microscópicos', 'enteras', 'cuadrilla', 'líquido', 'defensas', 'inflama', 'nervios', 'tres', 'láctico', 'inocente', 'dolor', 'repara', 'menos', 'suave', 'propósito', 'poquito', 'insoportable', 'oscura', 'cola', 'urgencias', 'roto', 'remodelación'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
