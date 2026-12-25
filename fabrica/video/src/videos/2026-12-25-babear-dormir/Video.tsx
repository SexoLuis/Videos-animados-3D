/**
 * ¿Por qué babeas cuando duermes? (2026-12-25, tercera tanda, con remate navideño). Protagonista: Leo. Con Doña Rosa (la suegra), Vale, la Dra. Lupe y Don Beto.
 * Ciencia: 0,5-1,5 L de saliva al día (Cleveland Clinic); dormido se traga mucho menos; de lado o boca abajo gana la gravedad; nariz tapada (Sleep Foundation). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, CalleNavidad, Sala, Sillon, Pino, LucesNavidad } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Recamara, SalaControl, Ventana } from '../../lib/Escenarios';
import { Ojitos, Boquita, Cerebro } from '../../lib/Cuerpo';
import { CamaLado } from '../../lib/Reflujo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal, Gotita, Flechota } from '../../lib/Piezas';
import { Palomita, Tache } from '../../lib/Cancer';
import { DefsS, SAL, Baba, Charco, Almohada, Tumbado, CabezaCorteS, Botella, Grifo, Planeta } from '../../lib/Saliva';
import tiempos from './tiempos.json';

export const TOTAL = 1325;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO: Rasgos = { ...REPARTO.leo, lentes: false, ropa: 'playera', color: '#7a6ae8', colorS: '#5a4ac0', manga: 'corta', extras: [] };
const LEOD: Rasgos = { ...REPARTO.leo, extras: [] };
const LEON: Rasgos = { ...REPARTO.leo, lentes: false, ropa: 'navideno', color: '#c8283a', colorS: '#981a2a', color2: '#ffd23f', manga: 'larga', extras: [] };
const ROSA: Rasgos = { ...REPARTO.abuela, ropa: 'vestido', color: '#2f8a5a', colorS: '#1e6a42', color2: '#ffd23f', manga: 'larga', extras: ['perlas'] };
const LUP = REPARTO.doctora, BET = REPARTO.beto;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const abraza = { brazoI: { e: [-250, 190] as [number, number], m: [-130, 270] as [number, number], mano: 'abierta' as const, rot: 60 }, brazoD: { e: [250, 190] as [number, number], m: [130, 270] as [number, number], mano: 'abierta' as const, rot: -60 } };
/** pared de recámara de noche con ventana, sin cama */
const Noche: React.FC<{ children?: React.ReactNode; c?: string; v?: number }> = ({ children, c = '#2a3a70', v = 110 }) => <g><rect x={-400} y={-400} width={1880} height={2800} fill={c} />{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 120} y={-400} width={56} height={2800} fill="#fff" opacity={0.045} />)}<Ventana x={v} y={480} w={280} h={330} hora={2} />{children}</g>;
/** gotas que van por una lista de puntos en coordenadas del corte */
const Ruta: React.FC<{ pts: [number, number][]; n?: number; vel?: number; s?: number; rot?: number }> = ({ pts, n = 5, vel = 1, s = 0.42, rot = 0 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const p = ((f * vel + (i * 60) / n) % 60) / 60, q = p * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(q)), u = q - k, x = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, y = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u; return <g key={i} transform={`translate(${x},${y}) rotate(${-rot})`} opacity={Math.min(1, Math.sin(p * Math.PI) * 4)}><Gotita x={0} y={0} s={s} c={SAL} ojos="feliz" boca="grande" /></g>; })}</g>; };

const P1: React.FC = () => { // ¿Por qué babeas cuando duermes?
  const f = useCurrentFrame(), L = ip(f, [2, 50], [90, 400]);
  return <Stage bokeh={false}><DefsS /><Cam {...camViaje(f, [[0, 560, 1050, 1.02], [6, 560, 1050, 1.05], [28, 690, 1180, 1.75], [58, 700, 1240, 1.9]])}><Noche><rect x={-400} y={1330} width={1880} height={1100} fill="#6a5ae0" {...P} strokeWidth={13} /><Almohada x={500} y={1210} s={1.3} moja={0.5} /><Tumbado r={LEO} x={500} y={1040} s={1.35} L={L / 1.35} w={30} cara={f > 26 ? 'feliz' : undefined} /><Charco x={690} y={1640} s={0.8} k={ip(f, [20, 50], [0.3, 1])} /></Noche></Cam><Zzz x={250} y={760} s={1.7} o={lin(f, [8, 20], [1, 0])} /></Stage>;
};
const P2: React.FC = () => { // Porque a tu boca
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsS /><Cam {...camViaje(f, [[0, 540, 1080, 0.9], [8, 540, 1080, 0.95], [32, 440, 1330, 1.75]])}><CabezaCorteS x={560} y={1040} s={1} abre={0.45} lengua="cerrados" bocaL="bostezo" /></Cam></LaminaDoc>;
};
const P3: React.FC = () => { // se le olvida tragar.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 43], [1.02, 1.14])}><SalaControl modo={1} palanca={0} atenua={0.2}><g transform="translate(410,1170) scale(1.5) rotate(-6)"><Cerebro ojos="cerrados" boca="bostezo" audifonos /></g></SalaControl><g transform="translate(790,1300)"><rect x={-150} y={40} width={300} height={150} rx={26} fill="#3a3a4c" {...P} strokeWidth={11} /><ellipse cy={36} rx={118} ry={44} fill="#a81e2a" {...P} strokeWidth={9} /><ellipse cy={6 + Math.sin(f / 3) * 4} rx={118} ry={46} fill={f % 16 < 8 ? '#ff5a4a' : '#e8303a'} {...P} strokeWidth={9} /><path d="M0,-32 C14,-12 26,2 26,16 A26,26 0 0 1 -26,16 C-26,2 -14,-12 0,-32 Z" fill={SAL} {...P} />{f % 16 < 8 && [-60, 0, 60].map((a) => <path key={a} d="M0,-70 L0,-120" stroke="#ffd23f" strokeWidth={15} strokeLinecap="round" transform={`rotate(${a})`} />)}</g></Cam><Zzz x={560} y={860} s={2} /></Stage>;
};
const P4: React.FC = () => { // En un día produces
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 35], [0.92, 0.98])}><CabezaCorteS x={570} y={960} s={0.98} abre={0.15} glandulas={pop(f, 2)} dormido={false} lengua="feliz"><Ruta pts={[[180, 180], [40, 260], [-100, 300], [-200, 320]]} n={4} vel={1.6} s={0.36} /></CabezaCorteS></Cam><T x={540} y={1610} t="Glándulas salivales" k={84} o={lin(f, [8, 14], [0, 1])} c="#ffe27a" /></LaminaDoc>;
};
const P5: React.FC = () => { // hasta litro y medio de saliva.
  const f = useCurrentFrame(), k = ip(f, [2, 42], [0.03, 1]);
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.02, 1.1])}><Cocina barraY={1500} /><Botella x={390} y={1130} s={1.08} nivel={k} ojos={k > 0.9 ? 'susto' : 'feliz'} /><T x={800} y={1150} t={(k * 1.5).toFixed(1).replace('.', ',')} k={210} c="#ffd23f" /><T x={800} y={1290} t="litros" k={92} />{f < 42 && [0, 1, 2].map((i) => <Gotita key={i} x={390} y={470 + ((f * 12 + i * 70) % 210)} s={0.42} c={SAL} />)}</Cam></Stage>;
};
const P6: React.FC = () => { // Y ni lo notas,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1060} s={ip(f, [0, 28], [1.05, 1.12])}><Parque camino={1480}><Pers pantalon="#2a3a6a" r={LEOD} x={540 + Math.sin(f / 8) * 20} y={1130} s={1.02} mov={rebote(f, 1.4, 0.8)} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('saluda', f)} /></Parque></Cam></Stage>;
};
const P7: React.FC = () => { // porque tragas sin pensar.
  const f = useCurrentFrame(), a = Math.max(0, Math.sin(f / 4));
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 12, 49], [1.3, 1.1, 1.2])}><CabezaCorteS x={590} y={900} s={0.98} abre={0.04} atras={a * 0.7} dormido={false} lengua="feliz" bocaL="grande"><Ruta pts={[[-190, 250], [-60, 200], [60, 250], [122, 360], [122, 520], [122, 740]]} n={5} vel={2} s={0.42} /></CabezaCorteS></Cam></LaminaDoc>;
};
/** Persona acostada de perfil simplificada en CamaLado: cabeza sobre la almohada */
const EnCama: React.FC<{ rot: number; L?: number; cab?: object }> = ({ rot, L = 0, cab }) => { const f = useCurrentFrame(); return <CamaLado c="#6a5ae0"><g transform={`translate(300,${1010 + Math.sin(f / 15) * 5})`}><Tumbado r={LEO} x={0} y={0} s={0.92} rot={rot} L={L} w={24} cab={cab} /></g></CamaLado>; };
const P8: React.FC = () => { // Pero dormido,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 29], [0.98, 1.06])}><Noche v={660}><rect x={-400} y={1590} width={1880} height={900} fill="#3a2a3a" {...P} strokeWidth={11} /><EnCama rot={-70} L={40} cab={{ boca: 'sonrisa' }} /></Noche></Cam><Zzz x={420} y={790} s={2} /></Stage>;
};
const P9: React.FC = () => { // tragas mucho menos,
  const f = useCurrentFrame(), Col: React.FC<{ y: number; n: number; c: string; noche?: boolean }> = ({ y, n, c, noche }) => <g transform={`translate(0,${y})`}><rect x={60} y={-210} width={960} height={420} rx={64} fill={c} {...P} strokeWidth={13} />{noche ? <g transform="translate(220,0)"><path d="M40,-120 A124,124 0 1 0 100,90 A100,100 0 0 1 40,-120 Z" fill="#fff0b0" {...P} strokeWidth={10} /><Ojitos x={-30} y={10} sep={30} r={20} tipo="cerrados" /></g> : <g transform="translate(220,0)">{Array.from({ length: 10 }).map((_, i) => <path key={i} d="M0,-122 L0,-158" stroke="#ffd23f" strokeWidth={20} strokeLinecap="round" transform={`rotate(${i * 36 + f})`} />)}<circle r={104} fill="#ffd23f" {...P} strokeWidth={10} /><Ojitos y={-10} sep={36} r={25} tipo="feliz" piel="#ffd23f" /><Boquita y={36} tipo="grande" w={28} /></g>}{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${460 + (i % 6) * 92},${-76 + Math.floor(i / 6) * 156}) scale(${pop(f, 1 + i * 1.6)})`}><Gotita x={0} y={0} s={0.62} c={SAL} ojos={noche ? 'cerrados' : 'feliz'} /></g>)}</g>;
  return <LaminaDoc tono="noche"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 43], [1, 1.04])}><Col y={820} n={12} c="#4ab0e8" /><Col y={1320} n={2} c="#2a2a6a" noche /></Cam></LaminaDoc>;
};
const P10: React.FC = () => { // y tu boca se afloja.
  const f = useCurrentFrame(), k = ip(f, [6, 28], [0, 1]);
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={ip(f, [0, 40], [980, 1090])} s={ip(f, [0, 40, 52], [1.25, 1.75, 1.8])}><Noche v={-60} c="#3a2a60"><Persona r={LEO} x={540} y={1330} s={1.35} inclina={k * 7} cabeza={{ boca: k > 0.55 ? 'abierta' : k > 0.2 ? 'o' : 'plana', cejas: 'cansado', dormido: true }} /><g opacity={0.9 * k}><Baba x={585} y={1172} L={150 * k} w={24} /></g></Noche></Cam><Zzz x={760} y={700} s={1.8} /></Stage>;
};
const P11: React.FC = () => { // Boca arriba,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam {...camViaje(f, [[0, 540, 1080, 1], [6, 540, 1080, 1.02], [27, 320, 1020, 2]])}><Noche v={660} c="#2a4a78"><rect x={-400} y={1590} width={1880} height={900} fill="#3a2a3a" {...P} strokeWidth={11} /><EnCama rot={-8} cab={{ boca: 'abierta' }} /></Noche></Cam></Stage>;
};
const P12: React.FC = () => { // la saliva se va hacia la garganta.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 12, 58], [1.3, 1.02, 1.08])}><Almohada x={640} y={1500} s={1.35} /><CabezaCorteS x={680} y={1080} s={0.92} rot={90} abre={0.4} lengua="cerrados"><Ruta pts={[[-200, 270], [-60, 210], [50, 230], [120, 330], [124, 500], [124, 720]]} n={5} vel={1.5} s={0.42} rot={90} /></CabezaCorteS></Cam><Flechota x={390} y={760} s={0.95} r={0} c="#7ed957" o={lin(f, [10, 16], [0, 1])} /></LaminaDoc>;
};
const P13: React.FC = () => { // ¿De lado
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={560} cy={1090} s={ip(f, [0, 19], [1.05, 1.15])}><Noche c="#4a3a80" v={740}><rect x={-400} y={1360} width={1880} height={1100} fill="#e87a4a" {...P} strokeWidth={13} /><Almohada x={500} y={1240} s={1.3} /><Tumbado r={LEO} x={480} y={1050} s={1.4} rot={-84} L={ip(f, [0, 19], [60, 200])} w={26} /></Noche></Cam></Stage>;
};
const P14: React.FC = () => { // o boca abajo?
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 10, 37], [1.25, 1, 1.05])}><CabezaCorteS x={420} y={900} s={0.86} rot={-90} abre={0.55} lengua="cerrados" bocaL="o" /><Almohada x={540} y={1610} s={1.4} moja={ip(f, [16, 36], [0, 1])} /><Baba x={655} y={1160} L={ip(f, [2, 30], [40, 330])} w={34} cara="feliz" /></Cam></LaminaDoc>;
};
const P15: React.FC = () => { // La gravedad abre la llave.
  const f = useCurrentFrame(), k = ip(f, [16, 30], [0, 1]);
  return <Stage colores={['#5a4ab8', '#120a34']}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 58], [1.02, 1.1])}>{Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 397) % 1080} cy={420 + ((i * 263) % 1300)} r={4 + (i % 3) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 6 + i)} />)}<Grifo x={650} y={900} s={1} abre={k} ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'grande' : 'plana'} /><Planeta x={280} y={1470} s={0.98} ojos={k > 0.4 ? 'enojo' : 'feliz'} boca="grande" mira={[0.6, -1]} brazo={[ip(f, [6, 16], [330, 560]) , ip(f, [6, 16, 30], [-200, -590, -480])]} /><Charco x={420} y={1790} s={1.3} k={k} /></Cam></Stage>;
};
const P16: React.FC = () => { // Y con la nariz tapada es peor:
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsS /><Cam {...camViaje(f, [[0, 540, 1080, 0.95], [14, 540, 1080, 0.98], [36, 400, 1000, 1.75], [63, 400, 1000, 1.85]])}><CabezaCorteS x={600} y={1010} s={1} abre={0.25} moco={pop(f, 14)} lengua="susto" bocaL="triste" /></Cam></LaminaDoc>;
};
const P17: React.FC = () => { // respiras por la boca…
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 42], [1, 1.08])}><CabezaCorteS x={630} y={950} s={0.98} abre={0.9} moco={1} lengua="cerrados" bocaL="o" />{[0, 1, 2, 3].map((i) => { const p = ((f * 1.7 + i * 15) % 60) / 60, d = `M${40 + p * 330},${1225 + i * 22} q34,-26 68,0 t68,0`; return <g key={i} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI)}><path d={d} stroke={INK} strokeWidth={34} /><path d={d} stroke="#d8f8ff" strokeWidth={19} /></g>; })}<Baba x={420} y={1300} L={ip(f, [10, 42], [20, 300])} w={26} /></Cam></LaminaDoc>;
};
const P18: React.FC = () => { // y dejas la puerta abierta.
  const f = useCurrentFrame(), k = ip(f, [2, 16], [1, 0.22]);
  return <Stage colores={['#e8607a', '#5a0a2a']} bokeh={false}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 52], [1.02, 1.12])}>
    <path d="M60,1090 Q160,640 420,700 Q540,760 660,700 Q920,640 1020,1090 Q940,1590 540,1610 Q140,1590 60,1090 Z" fill="#ff7a8a" {...P} strokeWidth={15} /><path d="M170,900 Q260,740 400,760" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.7} /><path d="M190,1090 Q300,860 540,870 Q780,860 890,1090 Q800,1440 540,1450 Q280,1440 190,1090 Z" fill="#4a0a20" {...P} strokeWidth={12} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={262 + i * 94} y={[950, 905, 885, 885, 905, 950][i]} width={86} height={104} rx={22} fill="#fff" {...P} strokeWidth={9} />)}
    <g transform="translate(340,1010)"><rect x={-24} y={-24} width={448} height={464} rx={10} fill="#5a3420" {...P} strokeWidth={11} /><rect width={400} height={430} fill="#ffe27a" /><g transform={`scale(${k},1)`}><path d={`M0,0 L400,${(1 - k) * 60} L400,${430 + (1 - k) * 60} L0,430 Z`} fill="#c8783a" {...P} strokeWidth={11} /><rect x={50} y={60} width={290} height={130} rx={14} fill="none" stroke="#8a4a20" strokeWidth={13} /><rect x={50} y={240} width={290} height={150} rx={14} fill="none" stroke="#8a4a20" strokeWidth={13} /><circle cx={350} cy={230} r={24} fill="#ffd23f" {...P} /></g></g>
    {f > 12 && [0, 1, 2].map((i) => { const p = lin(f, [12 + i * 9, 40 + i * 9], [0, 1]); return p > 0 ? <Gotita key={i} x={600 + p * (i - 1) * 260} y={1290 + p * 300 - Math.abs(Math.sin(p * 9)) * 50} s={0.55 + p * 0.5} c={SAL} ojos="feliz" boca="grande" /> : null; })}</Cam></Stage>;
};
const P19: React.FC = () => { // ¿Es malo?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 26], [1.05, 1.2])}><Recamara tono={0.4} hora={8} camaY={2200}><Persona r={LEO} x={540} y={1150} s={1.1} mov={susto(f, 2)} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, 1], parpadea: false }} {...abraza} /><Almohada x={540} y={1500} s={0.82} moja={1} ojos="normal" boca="triste" /></Recamara></Cam></Stage>;
};
const P20: React.FC = () => { // Casi nunca.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1060} s={ip(f, [0, 8, 32], [1.35, 1.12, 1.18])}><Consultorio><Persona r={LUP} x={540} y={1230} s={1.12} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('pulgar', f)} /></Consultorio><Palomita x={250} y={880} s={2.4 * pop(f, 4)} /></Cam></Stage>;
};
const P21: React.FC = () => { // Destapar la nariz
  const f = useCurrentFrame(), g = f > 10, [dx] = g ? shake(f, 9) : [0];
  return <Stage bokeh={false}><DefsS /><Cam cx={540 + dx} cy={1040} s={ip(f, [0, 28], [1.05, 1.2])}><Bano lavaboY={2300}><Persona r={LEOD} x={540} y={1190} s={1.15} mov={susto(f, 9)} cabeza={{ boca: 'plana', cejas: 'enojo', dormido: true, rubor: 1 }} brazoI={{ e: [-250, 170], m: [-60, -100], mano: 'puño' }} brazoD={{ e: [250, 170], m: [60, -100], mano: 'puño' }} /><path d="M430,1010 Q470,960 540,990 Q610,960 650,1010 Q700,1100 640,1160 Q590,1130 540,1170 Q490,1130 440,1160 Q380,1100 430,1010 Z" fill="#fff" {...P} strokeWidth={11} /><path d="M480,1040 L500,1120 M600,1040 L580,1120 M540,1020 L540,1130" stroke="#b8c8e0" strokeWidth={9} strokeLinecap="round" />{g && [-1, 1].map((q) => [0, 1].map((i) => <path key={q + '' + i} d={`M${540 + q * (150 + i * 40)},${1080 + i * 70} l${q * 110},${-20 + i * 50}`} stroke="#fff" strokeWidth={18} strokeLinecap="round" />))}</Bano></Cam></Stage>;
};
const P22: React.FC = () => { // y cambiar de postura ayuda.
  const f = useCurrentFrame(), a = ip(f, [8, 30], [-86, 0]), m = f > 26;
  return <Stage colores={['#3a8a9a', '#082a3a']} bokeh={false}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 56], [1, 1.08])}><rect x={120} y={560} width={840} height={1400} rx={50} fill="#8a5a3a" {...P} strokeWidth={14} /><rect x={160} y={620} width={760} height={1400} rx={50} fill="#f4f1ea" {...P} strokeWidth={11} /><Almohada x={540} y={880} s={0.9} moja={m ? 0 : 0.6} /><Tumbado r={LEO} x={540} y={900} s={1.08} rot={a} L={m ? 0 : 120} cab={{ boca: m ? 'sonrisa' : 'abierta' }} w={24} /><path d="M140,1180 Q540,1100 940,1180 L940,2100 L140,2100 Z" fill="#ff8a4a" {...P} strokeWidth={13} /><path d="M140,1180 Q540,1100 940,1180 L940,1270 Q540,1190 140,1270 Z" fill="#ffe0c0" {...P} strokeWidth={10} /><g transform={`rotate(${ip(f, [6, 30], [-30, 30])},540,1450)`}><path d="M330,1560 A230,200 0 1 1 750,1560" fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M330,1560 A230,200 0 1 1 750,1560" fill="none" stroke="#ffd23f" strokeWidth={42} strokeLinecap="round" /><path d="M690,1530 L820,1530 L752,1640 Z" fill="#ffd23f" {...P} strokeWidth={11} /></g>{m && <Palomita x={830} y={760} s={2.1 * pop(f, 28)} />}</Cam></Stage>;
};
const P23: React.FC = () => { // Pero si empapas la almohada cada noche,
  const f = useCurrentFrame(), y = ip(f, [0, 60], [1500, 1330]);
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 71], [1.02, 1.08])}><Noche c="#2a2a5a" v={2000}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${220 + i * 320},660) scale(${pop(f, 32 + i * 5) * 1.02})`}><HojaCal x={0} y={0} c="#5a4ac0"><path d="M14,-40 A52,52 0 1 0 44,40 A44,44 0 0 1 14,-40 Z" fill="#ffd23f" {...P} /></HojaCal></g>)}<g transform={`translate(0,${y - 1330 + Math.sin(f / 7) * 14}) rotate(${Math.sin(f / 9) * 4},540,1300)`}><Almohada x={540} y={1330} s={1.15} moja={1} /><Tumbado r={LEO} x={540} y={1180} s={1.12} rot={-80} L={150} w={30} /></g>
    {[0, 1].map((q) => <path key={q} d={`M-300,${y + 60 + q * 110} ${Array.from({ length: 18 }).map((_, i) => `q50,${(i % 2 ? 1 : -1) * 44} 100,0`).join(' ')} L1500,2500 L-300,2500 Z`} transform={`translate(${((f * (q ? 3 : -3)) % 200)},0)`} fill={q ? '#4ab0e0' : '#7ad4f8'} fillOpacity={0.93} {...P} strokeWidth={11} />)}</Noche></Cam></Stage>;
};
const P24: React.FC = () => { // roncas y te ahogas,
  const f = useCurrentFrame(), k = ip(f, [16, 26], [0, 1]);
  return <LaminaDoc tono="vino"><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 42], [1.05, 1.18])}><CabezaCorteS x={680} y={1060} s={0.95} rot={90} abre={0.6} cierra={k} atras={0.3 + k * 0.5} lengua={k > 0.5 ? 'susto' : 'cerrados'} bocaL="o" pelo="#3a2a24" /></Cam>{k > 0.5 && <Tache x={330} y={1510} s={2.2 * pop(f, 24)} />}<Zzz x={620} y={760} s={2.3} o={1 - k} /></LaminaDoc>;
};
const P25: React.FC = () => { // o te cuesta tragar,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 40], [1.05, 1.18])}><Cocina barraY={1620}><Persona r={BET} x={540} y={1200} s={1.1} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, parpadea: false, mira: [0, 0.6] }} brazoI={{ e: [-260, 190], m: [-60, 50], mano: 'abierta', rot: 60 }} brazoD={{ e: [270, 190], m: [270, 20], mano: 'puño' }} /><g transform="translate(850,1190)"><path d="M-60,-90 L60,-90 L46,90 L-46,90 Z" fill="#e8f8ff" fillOpacity={0.8} {...P} strokeWidth={10} /><path d="M-52,-20 L52,-20 L44,84 L-44,84 Z" fill="#4ab8ff" /></g><g transform={`translate(540,${1115 + Math.sin(f / 3) * 8})`}><circle r={52} fill="#ff5a4a" opacity={0.45} /></g></Cocina></Cam></Stage>;
};
const P26: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1060} s={ip(f, [0, 38], [1.02, 1.12])}><Consultorio><Persona r={LUP} x={270} y={1210} s={0.96} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0.2] }} brazoI={{ e: [-230, 200], m: [-180, 370] }} brazoD={{ e: [260, 140], m: [300, -20], mano: 'puño' }} /><Persona r={LEOD} x={820} y={1240} s={0.92} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [-0.9, 0] }} brazoI={{ e: [-220, 220], m: [-60, 270], mano: 'puño' }} brazoD={{ e: [220, 220], m: [60, 280], mano: 'puño' }} /><path d="M600,1160 L770,1040 L800,1130 Z" fill="#fff6a0" opacity={0.6} /><g transform="translate(575,1175) rotate(-24)"><rect x={-90} y={-22} width={140} height={44} rx={16} fill="#3a3a4a" {...P} strokeWidth={8} /><circle cx={56} r={27} fill="#fff27a" {...P} strokeWidth={8} /></g><rect x={-400} y={1530} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={10} /></Consultorio></Cam></Stage>;
};
const SalaN: React.FC<{ children?: React.ReactNode }> = ({ children }) => <Sala piso={1560}><LucesNavidad x0={-40} y0={520} x1={1120} y1={520} n={16} caida={80} /><Pino x={900} y={1560} s={1.25} luces nieve={false} />{children}</Sala>;
const P27: React.FC = () => { // Y si babeaste el sillón de tu suegra
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam {...camViaje(f, [[0, 370, 1200, 1.75], [14, 370, 1200, 1.7], [40, 540, 1090, 1.04], [55, 540, 1090, 1.06]])}><SalaN><Sillon x={500} y={1130} w={760} c="#e8a03a" /><path d="M390,1370 Q400,1210 560,1200 Q760,1190 860,1290 L880,1560 L390,1560 Z" fill="#c8283a" {...P} strokeWidth={12} /><path d="M430,1400 l70,-36 l70,36 l70,-36 l70,36 l70,-36 l60,30" fill="none" stroke="#ffd23f" strokeWidth={18} strokeLinejoin="round" /><path d="M420,1250 Q470,1180 560,1200" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={12} strokeLinecap="round" /><path d="M200,1400 C230,1340 420,1350 430,1420 C450,1500 300,1530 220,1490 C180,1470 180,1430 200,1400 Z" fill="#5ab0e0" opacity={0.85} stroke="#2a6a98" strokeWidth={7} /><Tumbado r={LEON} x={300} y={1130} s={0.98} rot={-74} L={ip(f, [0, 40], [120, 250])} w={26} /></SalaN></Cam><Zzz x={420} y={800} s={1.7} o={lin(f, [28, 38], [0, 1])} /></Stage>;
};
const P28: React.FC = () => { // en plena Navidad…
  const f = useCurrentFrame(), [dx, dy] = shake(f, f < 14 ? 12 : 4);
  return <Stage bokeh={false}><DefsS /><Cam cx={540 + dx} cy={1020 + dy} s={ip(f, [0, 8, 50], [1.5, 1.18, 1.34])}><SalaN><Persona r={ROSA} x={540} y={1210} s={1.2} mov={susto(f, 1)} cabeza={{ boca: 'dientes', cejas: 'enojo', rubor: 1, parpadea: false }} {...pose('jarras', f)} />{[-1, 1].map((g) => [0, 1, 2].map((i) => { const p = ((f * 2 + i * 14) % 42) / 42; return <circle key={g + '' + i} cx={540 + g * (220 + p * 120)} cy={900 - p * 150} r={24 + p * 34} fill="#fff" stroke={INK} strokeWidth={7} opacity={1 - p} />; }))}</SalaN></Cam></Stage>;
};
const P29: React.FC = () => { // dile que fue la gravedad.
  const f = useCurrentFrame(), s = f > 44;
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1080} s={ip(f, [0, 10, 105], [1.25, 1.02, 1.12])}><CalleNavidad suelo={1540}><Pers pantalon="#2a3a6a" r={LEON} x={320} y={1160} s={0.98} mov={rebote(f, 1, 0.5)} cabeza={{ boca: s ? 'culpable' : 'sonrisa', cejas: s ? 'picaro' : 'arriba', mira: s ? [0, 0] : [0.9, 0.3] }} brazoI={{ e: [-280, 150], m: [-340, 40], mano: 'abierta', rot: -50 }} brazoD={{ e: [260, 130], m: [330, 90], mano: 'señala', rot: 80 }} /><Baba x={345} y={1082} L={ip(f, [50, 95], [0, 120])} w={13} /><Planeta x={810} y={1330 - Math.abs(Math.sin(f / 9)) * 30} s={0.92} ojos={s ? 'susto' : 'feliz'} boca={s ? 'o' : 'sonrisa'} gorro mira={[-0.8, -0.4]} /></CalleNavidad></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [58, P2, 'zoom'], [83, P3, 'barrido'], [125, P4, 'zoom'], [160, P5, 'barrido'], [222, P6, 'iris'], [250, P7, 'zoom'], [299, P8, 'fundido'], [328, P9, 'empuje'], [371, P10, 'zoom'], [423, P11, 'barrido'],
  [448, P12, 'zoom'], [509, P13, 'barrido'], [528, P14, 'fundido'], [564, P15, 'destello'], [622, P16, 'zoom'], [685, P17, 'fundido'], [727, P18, 'barrido'], [780, P19, 'iris'], [806, P20, 'destello'], [838, P21, 'barrido'],
  [866, P22, 'fundido'], [923, P23, 'empuje'], [994, P24, 'zoom'], [1036, P25, 'barrido'], [1075, P26, 'iris'], [1113, P27, 'fundido'], [1168, P28, 'destello'], [1218, P29, 'barrido'],
];
const CLAVES = ['babeas', 'tragar.', 'litro', 'pensar.', 'dormido,', 'menos,', 'afloja.', 'arriba,', 'garganta.', 'lado', 'abajo?', 'gravedad', 'tapada', 'boca…', 'puerta', 'malo?', 'nunca.', 'Destapar', 'postura', 'empapas', 'ahogas,', 'cuesta', 'médico.', 'suegra', 'Navidad…', 'gravedad.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
