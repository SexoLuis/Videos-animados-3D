/**
 * ¿Por qué te salen granitos en las pompis? (2026-12-27, tarea diaria). Protagonista: El Godín. Con el durazno (metáfora de las pompis), el granito, el pantalón, la silla y la Dra. Lupe.
 * Ciencia: foliculitis: roce, sudor y ropa ajustada irritan el folículo; bacterias de la piel entran (AAD, MSD, Mayo Clinic). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto, salto } from '../../lib/Reparto';
import { Consultorio, Playa } from '../../lib/Invierno';
import { Oficina, Gimnasio, Laboratorio } from '../../lib/Lugares';
import { Bano, Aula, Parque, Lupa } from '../../lib/Escenas2';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Bacteria } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal } from '../../lib/Piezas';
import { Durazno, DefsC, Prohibido } from '../../lib/Comezon';
import { Pelin, DefsPl } from '../../lib/Pelo';
import { Gotita } from '../../lib/Piezas';
import { DefsFo, Hoyito, GranoP, Pantalon, SillaO, Leuco, DuraznoA } from '../../lib/Folicu';
import tiempos from './tiempos.json';

export const TOTAL = 1340;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GO = REPARTO.oficinista, PI = GO.piel;
const GOD: Rasgos = { ...GO, ropa: 'tirantes', manga: 'ninguna', color: '#ffb03a', colorS: '#d8862a', extras: ['smartwatch'] };
const GOP: Rasgos = { ...GO, ropa: 'sudadera', color: '#7a5ad0', colorS: '#5a3aa8', color2: '#f4f1ea', extras: [] };
const LUP = REPARTO.doctora;
const D: React.FC = () => <><DefsC /><DefsFo /><DefsPl /></>;
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
/** Cielo de piel: fondo de tela y piel con pelitos */
const Tela: React.FC<{ y: number; c?: string }> = ({ y, c = '#3a62b8' }) => <g><rect x={-600} y={y - 1400} width={2280} height={1400} fill={c} {...P} strokeWidth={15} />{Array.from({ length: 15 }).map((_, r) => <path key={r} d={`M-600,${y - 40 - r * 84} L1680,${y - 40 - r * 84}`} stroke={r % 2 ? '#26438a' : '#7aa4f0'} strokeWidth={24} strokeDasharray="60 26" strokeDashoffset={r * 40} />)}<path d={`M-600,${y - 20} L1680,${y - 20}`} stroke="#ffc060" strokeWidth={13} strokeDasharray="44 24" /></g>;

const P1: React.FC = () => { // ¿Por qué te salen granitos en las pompis?
  const f = useCurrentFrame(), z = f > 25, [dx, dy] = shake(f, z && f < 42 ? 12 : 0);
  if (!z) return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 960, 1.2], [10, 540, 960, 1.25], [25, 540, 1330, 3.4]])}><Oficina mesaY={1420}><Persona r={GO} x={540} y={1120} s={1.15} mov={susto(f, 4)} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.8], sudor: 1, parpadea: false }} brazoI={{ e: [-250, 200], m: [-190, 350], mano: 'puño' }} brazoD={{ e: [250, 200], m: [190, 350], mano: 'puño' }} /></Oficina></Cam></Stage>;
  return <Stage colores={['#ff9a5a', '#5a1430']} bokeh={false}><D /><Cam cx={540 - dx} cy={1070 - dy} s={ip(f, [25, 34, 74], [1.7, 1, 1.12])}><Rayos o={0.3} c="#ffe08a" /><Durazno x={540} y={1130} s={1.5} ojos="susto" boca="triste" mira={[0.5, -0.9]} rojo={0.15} /><GranoP x={720} y={ip(f, [30, 40], [1010, 960])} s={0.62 * pop(f, 30)} r={24} ojos="feliz" brazos /><GranoP x={300} y={1010} s={0.42 * pop(f, 40)} r={-26} seed={2} /><GranoP x={905} y={1210} s={0.36 * pop(f, 47)} r={62} seed={4} ojos="feliz" /></Cam><Impacto x={540} y={1000} t={(f - 25) / 14} r={440} c="#fff27a" /></Stage>;
};
const P2: React.FC = () => { // Porque te sientas encima
  const f = useCurrentFrame(), k = ip(f, [2, 13], [0, 1]), ap = f > 12 ? 0.55 + 0.3 * Math.exp(-(f - 12) / 5) : 0;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 40], [1, 1.1])}><Oficina mesaY={2700} silla={false}><SillaO x={540} y={1240} s={1.05} hunde={ap} mira={[0, -1]} /><DuraznoA x={540} y={700 + k * 535} s={1.12} ap={ap} ojos={f < 12 ? 'feliz' : 'normal'} boca="grande" /></Oficina></Cam></Stage>;
};
const P3: React.FC = () => { // de miles de pelitos.
  const f = useCurrentFrame(), ap = 0.5 + 0.5 * Math.sin(f / 4);
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1100, 1.35], [18, 540, 1060, 1], [53, 540, 1060, 1.06]])}><rect x={-600} y={-300} width={2280} height={2900} fill="#2a3a7a" /><path d="M-600,1010 Q540,950 1680,1010 L1680,2600 L-600,2600 Z" fill="#ffc09a" {...P} strokeWidth={14} /><path d="M-600,1040 Q540,980 1680,1040" stroke="#fff" strokeOpacity={0.6} strokeWidth={15} fill="none" /><Tela y={730 + ap * 26} />{[0, 1, 2].map((r) => Array.from({ length: 6 }).map((_, i) => { const x = 10 + i * 215 + (r % 2) * 107, y = 1190 + r * 235; return <g key={r + '-' + i}><ellipse cx={x} cy={y} rx={74} ry={24} fill="#b8543a" {...P} strokeWidth={9} /><g transform={`translate(${x},${y}) scale(1,${1 - 0.14 * ap}) translate(0,-215)`}><Pelin x={0} y={0} s={0.86} r={Math.sin(i * 3 + r) * 6} seed={i + r * 7} ojos={(i + r) % 3 ? 'susto' : 'enojo'} boca={(i + r) % 2 ? 'o' : 'triste'} brazos={[150, 150]} /></g><path d={`M${x - 74},${y} A74,24 0 0 0 ${x + 74},${y} L${x + 60},${y + 34} L${x - 60},${y + 34} Z`} fill="#ffc09a" /><path d={`M${x - 74},${y} A74,24 0 0 0 ${x + 74},${y}`} stroke={INK} strokeWidth={9} fill="none" /></g>; }))}</Cam></Stage>;
};
const P4: React.FC = () => { // Muchas veces no es acné.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 57], [1, 1.09])}><Consultorio piso={1500}><Pers pantalon="#3a5a6a" r={LUP} x={300} y={1060} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.8, 0.2] }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [260, 120], m: [330, -20], mano: 'señala', rot: 20 }} /></Consultorio><g transform={`translate(790,1080) scale(${pop(f, 4)})`}><circle r={235} fill="#fff6e4" {...P} strokeWidth={15} /><GranoP x={0} y={100} s={0.8} ojos="normal" boca="plana" /></g>{f > 22 && <Prohibido x={790} y={1080} r={235} s={0.8 + 0.2 * pop(f, 22)} />}</Cam></Stage>;
};
const P5: React.FC = () => { // Cada pelito crece en un agujerito de tu piel:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Cam {...camViaje(f, [[0, 540, 900, 2.4], [22, 540, 1130, 0.92], [84, 540, 1130, 1]])}><Hoyito largo={ip(f, [16, 62], [20, 260])} ojos="feliz" boca="grande" /></Cam><Callout x={800} y={890} tx={690} ty={620} t="Epidermis" s={1.45} o={lin(f, [28, 33], [0, 1])} /><Callout x={790} y={1210} tx={740} ty={1560} t="Dermis" s={1.45} o={lin(f, [44, 49], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // el folículo.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Cam {...camViaje(f, [[0, 540, 1130, 1], [15, 540, 1220, 1.4], [35, 540, 1220, 1.47]])}><Hoyito largo={150} ojos="feliz" boca="grande" /></Cam><Callout x={640} y={1080} tx={700} ty={620} t="Folículo" s={1.9} o={lin(f, [6, 11], [0, 1])} /></LaminaDoc>;
};
const P7: React.FC = () => { // Ahora súmale un pantalón apretado,
  const f = useCurrentFrame(), k = ip(f, [6, 34], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 66], [1, 1.1])}><Recamara hora={0.4} camaY={2100}><Durazno x={540} y={1040} s={1.18} ojos={k > 0.6 ? 'susto' : 'normal'} boca={k > 0.6 ? 'o' : 'plana'} rojo={k * 0.4} mira={[0, 0.8]} /><Pantalon x={540} y={1600 - k * 358} s={1.1} aprieta={k} /></Recamara></Cam>{f > 34 && [-1, 1].map((g) => <path key={g} d={`M${540 + g * 500},1240 l${-g * 130},0 m0,0 l${g * 50},-46 m${-g * 50},46 l${g * 50},46`} transform={`translate(${g * Math.sin(f / 3) * 16},0)`} stroke="#ffd23f" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</Stage>;
};
const P8: React.FC = () => { // sudor…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 27], [1.05, 1.16])}><Gimnasio><Persona r={GOD} x={540} y={1310} s={1.5} mov={{ dy: -9 + 9 * Math.cos(f * 0.45), estira: 0.05 * Math.sin(f * 0.45), pelo: 3 * Math.sin(f * 0.45) }} cabeza={{ boca: 'abierta', cejas: 'cansado', sudor: 1, mira: [0, 0] }} brazoI={{ e: [-250, 150], m: [-150, 10], mano: 'puño' }} brazoD={{ e: [250, 150], m: [150, 10], mano: 'puño' }} />{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 0.04 + i / 6) % 1), g = i % 2 ? 1 : -1; return <Gotita key={i} x={540 + g * (190 + p * 260)} y={900 + i * 60 - Math.sin(p * 3.1) * 150 + p * 260} s={0.75} c="#6ec8ff" ojos="feliz" />; })}</Gimnasio></Cam></Stage>;
};
const P9: React.FC = () => { // y ocho horas sentado encima.
  const f = useCurrentFrame(), h = ip(f, [2, 56], [9, 17], (t) => t);
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 71], [1, 1.08])}><Oficina mesaY={1440} silla><Persona r={GO} x={420} y={1150} s={1.08} cabeza={{ boca: f > 34 ? 'bostezo' : 'plana', cejas: 'cansado', parpado: lin(f, [10, 50], [0.1, 0.6]), mira: [0.8, 0.3] }} inclina={lin(f, [20, 70], [0, 9])} brazoI={{ e: [-230, 230], m: [-90, 310], mano: 'puño' }} brazoD={{ e: [220, 240], m: [150, 310], mano: 'puño' }} /></Oficina><Reloj x={820} y={740} r={200} hora={h} ojos="sueño" /></Cam></Stage>;
};
const P10: React.FC = () => { // El roce irrita el agujerito.
  const f = useCurrentFrame(), m = Math.sin(f / 2.6) * 60, k = ip(f, [6, 48], [0, 0.9]), [dx] = shake(f, k * 6);
  return <LaminaDoc tono="vino"><Cam {...camViaje(f, [[0, 540, 1000, 1.5], [14, 540, 1080, 1], [64, 540, 1080, 1.1]])}><g transform={`translate(${dx},0)`}><Hoyito largo={110} dobla={m} irrita={k} abre={k * 0.3} ojos="susto" boca="o" /><g transform={`translate(${m},0)`}><Tela y={812} /></g>{[-1, 1].map((g) => [0, 1].map((i) => <path key={g + '' + i} d={`M0,-46 L13,-13 L46,0 L13,13 L0,46 L-13,13 L-46,0 L-13,-13 Z`} fill="#ffd23f" {...P} strokeWidth={9} transform={`translate(${540 + g * (190 + i * 190)},${846 + (i % 2) * 20}) scale(${0.8 + 0.4 * Math.abs(Math.sin(f / 2 + i + g))})`} />))}</g></Cam><Callout x={690} y={1000} tx={690} ty={1570} t="Inflamación" s={1.5} o={lin(f, [28, 33], [0, 1])} /></LaminaDoc>;
};
const BC = ['#ffd23f', '#ffb03a', '#e8a0ff', '#ffd23f', '#7ed957'];
const P11: React.FC = () => { // Las bacterias que ya vivían en tu piel
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Cam {...camViaje(f, [[0, 330, 930, 1.5], [63, 540, 1010, 1.08]])}><Hoyito largo={0} irrita={0.5} abre={0.35} ojos="normal" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><Bacteria x={40 + i * 112} y={806 - (i % 2) * 14} s={0.9} c={BC[i % 5]} baila={0.9} seed={i} gorro={false} /></g>)}<g transform="translate(790,900)"><path d="M0,0 L0,-150" stroke={INK} strokeWidth={26} /><path d="M-10,-250 L200,-250 L200,-130 L-10,-130 Z" fill="#ffc83a" {...P} strokeWidth={11} /><path d="M46,-170 L46,-200 L95,-236 L144,-200 L144,-170 Z" fill="#fff" {...P} strokeWidth={8} /></g></Cam><Callout x={330} y={770} tx={420} ty={590} t="Estafilococo" s={1.5} o={lin(f, [12, 17], [0, 1])} /></LaminaDoc>;
};
const P12: React.FC = () => { // encuentran la puerta abierta,
  const f = useCurrentFrame(), a = ip(f, [2, 22], [0, 1]);
  return <LaminaDoc tono="ambar"><Cam cx={540} cy={1040} s={ip(f, [0, 49], [1, 1.16])}><rect x={-600} y={1500} width={2280} height={1200} fill="#f08a6a" {...P} strokeWidth={14} /><path d="M220,1510 L220,860 Q220,560 540,560 Q860,560 860,860 L860,1510 Z" fill="#8a1424" {...P} strokeWidth={24} /><path d="M284,1500 L284,870 Q290,626 540,622 Q790,626 796,870 L796,1500 Z" fill="#ff5a5a" /><path d="M360,1500 L360,920 Q370,740 540,736 Q710,740 720,920 L720,1500 Z" fill="#a01830" /><g transform={`translate(250,0) skewY(${a * 16}) scale(${1 - a * 0.72},1)`}><path d="M0,1505 L0,870 Q0,590 290,590 Q580,590 580,870 L580,1505 Z" fill="#e8a06a" {...P} strokeWidth={15} /><circle cx={500} cy={1120} r={30} fill="#ffd23f" {...P} strokeWidth={9} /><rect x={110} y={800} width={360} height={230} rx={24} fill="#d0804a" {...P} strokeWidth={9} /></g>{[0, 1, 2].map((i) => <Bacteria key={i} x={560 + i * 170} y={1450 + (i % 2) * 90} s={1.35} c={BC[i]} ojos={a > 0.5 ? 'feliz' : 'susto'} boca="grande" baila={1} seed={i + 1} />)}</Cam></LaminaDoc>;
};
const P13: React.FC = () => { // y se meten.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><Cam {...camViaje(f, [[0, 540, 900, 1.15], [28, 540, 1100, 1.4]])}><Hoyito largo={0} irrita={0.7} abre={0.8} ojos="susto" boca="o" />{[0, 1, 2, 3, 4, 5, 6].map((i) => { const p = Math.min(1, Math.max(0, (f + 8 - i * 3) / 20)), x0 = i % 2 ? 940 : 130; return <Bacteria key={i} x={p < 0.5 ? x0 + (540 - x0) * p * 2 : 540} y={p < 0.5 ? 800 - Math.sin(p * 6.28) * 110 : 800 + (p - 0.5) * 2 * (540 - i * 66)} s={0.66} c={BC[i % 5]} seed={i} ojos="feliz" />; })}</Cam></LaminaDoc>;
};
const P14: React.FC = () => { // Tus defensas llegan a pelear,
  const f = useCurrentFrame(), k = ip(f, [0, 16], [0, 1]), [dx, dy] = shake(f, f > 16 ? 9 : 0);
  return <Stage colores={['#e84a5a', '#3a0a24']} bokeh={false}><DefsFo /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 49], [1, 1.1])}>{Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={(i * 217) % 1300 - 100} cy={480 + ((i * 331) % 1300)} rx={80} ry={52} fill="#ff8a8a" stroke="#8a1a34" strokeWidth={7} opacity={0.42} />)}<Leuco x={-160 + k * 480} y={900} s={1.15} mira={[1, 0]} /><Leuco x={-260 + k * 560} y={1360} s={1.3} arma="escudo" seed={2} mira={[1, 0]} /><Leuco x={-400 + k * 600} y={1660} s={0.9} seed={4} mira={[1, 0]} />{[[800, 840, 1.35], [900, 1120, 1.5], [760, 1370, 1.6], [940, 1580, 1.3]].map(([a, b, s], i) => <Bacteria key={i} x={a + (f > 16 ? Math.sin(f / 2 + i) * 12 : 0)} y={b} s={s} c={BC[i]} ojos={i % 2 ? 'susto' : 'enojo'} boca={i % 2 ? 'o' : 'plana'} seed={i} baila={0.6} />)}{f > 14 && <Impacto x={560} y={1110} t={((f - 14) % 14) / 14} r={250} c="#fff27a" />}</Cam></Stage>;
};
const P15: React.FC = () => { // y queda un granito rojo.
  const f = useCurrentFrame(), k = ip(f, [4, 34], [0, 1]);
  return <LaminaDoc tono="vino"><Cam {...camViaje(f, [[0, 540, 1120, 1.3], [24, 540, 1090, 1], [59, 540, 1050, 1.08]])}><Hoyito largo={k < 0.5 ? 120 : 0} irrita={0.5 + k * 0.5} abre={0.5 + 0.7 * k} bulto={k * 170} pus={k} ojos="susto" boca="triste" /></Cam><Callout x={565} y={690} tx={640} ty={570} t="Pus" s={1.7} o={lin(f, [32, 37], [0, 1])} /><Callout x={300} y={910} tx={330} ty={1570} t="Hinchazón" s={1.5} o={lin(f, [24, 29], [0, 1])} /></LaminaDoc>;
};
const P16: React.FC = () => { // Se llama foliculitis.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 57], [1, 1.09])}><Aula pizarron={<g />}><Pers pantalon="#3a5a6a" r={LUP} x={250} y={1080} s={0.92} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0] }} {...pose('señala', f)} /><g transform={`translate(765,1210) scale(${pop(f, 5)})`}><rect x={-20} y={150} width={40} height={300} fill="#8a5a3a" {...P} strokeWidth={10} /><rect x={-200} y={130} width={400} height={50} rx={16} fill="#c88a5a" {...P} strokeWidth={11} /><GranoP x={0} y={120} s={1.15} ojos="feliz" boca="sonrisa" base={false} mira={[-0.6, 0]} /></g></Aula></Cam></Stage>;
};
const P17: React.FC = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 27], [1, 1.12])}><Laboratorio mesa={false}><Pers pantalon="#4a4a5a" r={GO} x={320} y={1060} s={0.98} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.8, 0] }} {...pose('encoge', f)} /><Durazno x={800} y={1230} s={0.95} ojos="normal" boca="triste" rojo={0.35} curita mira={[-0.6, -0.4]} /></Laboratorio></Cam></Stage>;
};
const P18: React.FC = () => { // Ropa floja,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 31], [1, 1.09])}><Playa horizonte={1180}><path d="M-200,650 Q540,740 1280,650" stroke={INK} strokeWidth={15} fill="none" /><Durazno x={540} y={980 + Math.sin(f / 5) * 14} s={1.12} ojos="feliz" boca="grande" /><Pantalon x={540} y={1170 + Math.sin(f / 5) * 14} s={1.05} floja={1} c="#5ad0b0" ojos="feliz" boca="sonrisa" />{[0, 1, 2].map((i) => <path key={i} d="M0,0 q60,-44 120,0 t120,0" transform={`translate(${((f * 9 + i * 400) % 1300) - 200},${820 + i * 250})`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.85} />)}</Playa></Cam></Stage>;
};
const P19: React.FC = () => { // cambiarte pronto si sudaste,
  const f = useCurrentFrame(), k = ip(f, [16, 26], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 51], [1, 1.1])}><Bano lavaboY={1620}><Persona r={f < 21 ? { ...GOD, extras: [] } : { ...GOP, color: '#4ccf8a', colorS: '#2fa868' }} x={520} y={1120} s={1.25} mov={f > 20 ? salto(f, 20, 90, 18) : rebote(f, 1, 0.4)} cabeza={{ boca: f < 21 ? 'ondulada' : 'grande', cejas: f < 21 ? 'cansado' : 'arriba', sudor: f < 21 ? 1 : 0, mira: [0, 0] }} {...pose(f < 21 ? 'reposo' : 'celebra', f)} /><g transform={`translate(${520 + k * 330},${1240 + k * 230}) rotate(${k * 80}) scale(${k > 0 ? 0.62 : 0})`}><path d="M-160,-150 L-60,-150 Q0,-90 60,-150 L160,-150 L170,160 L-170,160 Z" fill="#ffb03a" {...P} strokeWidth={15} />{[-90, 0, 90].map((a) => <path key={a} d={`M${a},10 q22,34 0,56 q-22,-22 0,-56`} fill="#6ec8ff" {...P} strokeWidth={8} />)}</g></Bano></Cam>{f > 15 && f < 30 && <Impacto x={540} y={1100} t={(f - 15) / 14} r={430} c="#8affd0" />}</Stage>;
};
const P20: React.FC = () => { // y no exprimirlos.
  const f = useCurrentFrame(), a = Math.min(1, f / 14);
  return <Stage colores={['#ffb48a', '#8a3a4a']} bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 51], [1.05, 1.14])}><path d="M-600,1290 Q540,1220 1680,1290 L1680,2600 L-600,2600 Z" fill="#f2a27a" {...P} strokeWidth={14} /><path d="M-300,1330 Q540,1262 1380,1330" stroke="#fff" strokeOpacity={0.5} strokeWidth={16} fill="none" /><GranoP x={540} y={1270} s={1.35} ojos="susto" boca="o" />{[-1, 1].map((g) => { const x = 540 + g * (470 - a * 90 + Math.sin(f / 2.5) * 9), d = `M${x + g * 620},1010 L${x + g * 26},1160`; return <g key={g} strokeLinecap="round" fill="none"><path d={d} stroke={INK} strokeWidth={164} /><path d={d} stroke={PI} strokeWidth={136} /><path d={`M${x + g * 76},1112 L${x - g * 6},1132`} stroke={INK} strokeWidth={96} /><path d={`M${x + g * 76},1112 L${x - g * 6},1132`} stroke="#ffe0d0" strokeWidth={74} /><path d={`M${x + g * 230},1050 q${g * 12},40 ${g * 4},80`} stroke="#dc9670" strokeWidth={13} /></g>; })}{f > 18 && <Prohibido x={540} y={1090} r={370} s={0.8 + 0.2 * pop(f, 18)} />}</Cam></Stage>;
};
const P21: React.FC = () => { // Si duelen mucho,
  const f = useCurrentFrame(), [dx] = shake(f, 9);
  return <Stage bokeh={false}><D /><Cam cx={540 + dx} cy={1050} s={ip(f, [0, 30], [1.05, 1.2])}><Oficina mesaY={2700} silla={false}><SillaO x={540} y={1470} s={1.1} ojos="susto" boca="o" respaldo /><Pers pantalon="#4a4a5a" r={GO} x={540} y={1060 - Math.abs(Math.sin(f / 3)) * 46} s={1.1} mov={susto(f, 2)} cabeza={{ boca: 'dientes', cejas: 'enojo', sudor: 1, mira: [0, 0.6], parpadea: false }} {...pose('celebra', f)} /></Oficina></Cam>{[0, 1, 2, 3].map((i) => <path key={i} d="M20,-90 L-50,10 L0,10 L-20,90 L50,-15 L4,-15 Z" fill="#ffd23f" {...P} strokeWidth={9} transform={`translate(${[150, 930, 180, 900][i]},${[800, 780, 1380, 1400][i]}) scale(${1.1 + 0.3 * Math.sin(f / 2 + i)}) rotate(${i * 20 - 30})`} />)}</Stage>;
};
const P22: React.FC = () => { // crecen,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsFo /><Cam cx={540} cy={1070} s={1}><path d="M-600,1540 Q540,1470 1680,1540 L1680,2600 L-600,2600 Z" fill="#f2a27a" {...P} strokeWidth={14} /><GranoP x={540} y={1530} s={ip(f, [0, 20], [0.6, 2.3])} ojos="enojo" boca="grande" base={false} /></Cam></LaminaDoc>;
};
const P23: React.FC = () => { // no se quitan
  const f = useCurrentFrame();
  return <Stage colores={['#5a6ad0', '#141438']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 20], [1, 1.07])}>{[0, 1, 2, 3].map((i) => <HojaCal key={i} x={290 + (i % 2) * 500} y={800 + Math.floor(i / 2) * 560} s={1.65 * pop(f, i * 2, 14, 260)} r={i % 2 ? 4 : -4} c={['#e8453a', '#ffb03a', '#3fae7a', '#8a5ae0'][i]}><GranoP x={0} y={66} s={0.42} seed={i} ojos="feliz" boca="sonrisa" base={false} /></HojaCal>)}</Cam></Stage>;
};
const P24: React.FC = () => { // o te da fiebre,
  const f = useCurrentFrame(), h = Math.min(1, f / 24);
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 34], [1, 1.1])}><Recamara hora={2} camaY={1450}><Persona r={GOP} x={430} y={1290} s={1.42} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, parpado: 0.45, mira: [0.6, 0] }} brazoI={{ e: [-210, 210], m: [60, 200], mano: 'puño' }} brazoD={{ e: [210, 220], m: [-60, 240], mano: 'puño' }} /></Recamara><g transform="translate(890,1080) rotate(8)"><rect x={-56} y={-380} width={112} height={620} rx={56} fill="#fff" {...P} strokeWidth={13} /><circle cy={260} r={104} fill="#fff" {...P} strokeWidth={13} /><circle cy={260} r={74} fill="#ff3a3a" /><rect x={-24} y={220 - h * 540} width={48} height={h * 540 + 20} rx={20} fill="#ff3a3a" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M24,${-300 + i * 80} h30`} stroke={INK} strokeWidth={9} />)}</g></Cam></Stage>;
};
const P25: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 33], [1, 1.08])}><Consultorio piso={1500}><Pers pantalon="#3a5a6a" r={LUP} x={280} y={1060} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.8, 0.3] }} brazoD={{ e: [230, 170], m: [290, 60], mano: 'puño' }} /><Durazno x={800} y={1260} s={0.95} ojos="feliz" boca="sonrisa" curita rojo={0.15} /><Lupa x={600} y={1080} s={0.7} r={30} /></Consultorio></Cam></Stage>;
};
const P26: React.FC = () => { // Y levántate de vez en cuando…
  const f = useCurrentFrame(), up = f > 8;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 52], [1.05, 1])}><Oficina mesaY={2700} silla={false}><SillaO x={790} y={1290} s={0.82} ojos="feliz" boca="grande" /><Pers pantalon="#4a4a5a" r={GO} x={370} y={1060} s={1} mov={salto(f, 5, 190, 22)} cabeza={{ boca: up ? 'grande' : 'plana', cejas: 'arriba', mira: [0, 0] }} {...pose('celebra', f)} /></Oficina></Cam></Stage>;
};
const P27: React.FC = () => { // que tus pompis también quieren recreo.
  const f = useCurrentFrame(), a = Math.sin(f / 9) * 24;
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1060, 1], [64, 540, 1060, 1.03], [92, 540, 1130, 1.3], [122, 540, 1130, 1.34]])}><Parque camino={1560}><path d="M130,1720 L230,600 L850,600 L950,1720" stroke={INK} strokeWidth={50} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M130,1720 L230,600 L850,600 L950,1720" stroke="#e8453a" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><g transform={`rotate(${a},540,600)`}>{[-1, 1].map((g) => <path key={g} d={`M${540 + g * 215},600 L${540 + g * 215},1420`} stroke={INK} strokeWidth={17} strokeDasharray="30 6" />)}<rect x={290} y={1406} width={500} height={52} rx={18} fill="#ffc83a" {...P} strokeWidth={13} /><Durazno x={540} y={1160} s={0.98} ojos="feliz" boca="grande" gorro />{[-1, 1].map((g) => { const d = `M${540 + g * 250},1200 Q${540 + g * 300},1140 ${540 + g * 215},1060`; return <g key={g} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={46} /><path d={d} stroke="#ffb070" strokeWidth={28} /></g>; })}</g></Parque></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [72, P2, 'barrido'], [111, P3, 'zoom'], [164, P4, 'barrido'], [221, P5, 'zoom'], [303, P6, 'fundido'], [336, P7, 'empuje'], [402, P8, 'barrido'], [429, P9, 'iris'],
  [500, P10, 'zoom'], [564, P11, 'fundido'], [627, P12, 'destello'], [676, P13, 'zoom'], [704, P14, 'barrido'], [753, P15, 'zoom'], [812, P16, 'iris'], [869, P17, 'barrido'],
  [896, P18, 'empuje'], [927, P19, 'barrido'], [978, P20, 'zoom'], [1029, P21, 'destello'], [1059, P22, 'zoom'], [1079, P23, 'barrido'], [1099, P24, 'fundido'], [1133, P25, 'iris'], [1166, P26, 'empuje'], [1218, P27, 'destello'],
];
const CLAVES = ['pompis', 'pelitos', 'acné', 'folículo', 'apretado', 'sudor', 'ocho', 'roce', 'bacterias', 'puerta', 'defensas', 'rojo', 'foliculitis', 'floja', 'cambiarte', 'exprimirlos', 'fiebre', 'médico', 'recreo'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
