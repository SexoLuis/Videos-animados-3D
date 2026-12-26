/**
 * ¿Es normal tener un seno más grande que el otro? (2026-12-26, segunda tanda; rutina lanzada a mano). Protagonista: Ximena. Con El Godín, Mariana, Ana y la Dra. Lupe.
 * Nada explícito: los senos se cuentan con dos toronjas hermanas. Cleveland Clinic, Breastcancer.org, Mayo Clinic. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, Playa, Sala } from '../../lib/Invierno';
import { Oficina, Gimnasio } from '../../lib/Lugares';
import { Recamara } from '../../lib/Escenarios';
import { Bano, Parque, Lupa } from '../../lib/Escenas2';
import { Hormona } from '../../lib/Utileria';
import { RuedaCiclo } from '../../lib/Mujeres';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Megafono } from '../../lib/Vientre';
import { Pers, BebeEnvuelto, Flechota } from '../../lib/Piezas';
import { Bascula } from '../../lib/Cafe';
import { DefsT, Toronja, BrasierCuna, CorteToronja, Brote, Bomba, Copiadora, ManoG, PieG, Calcetin, Tienda, TC, TC2 } from '../../lib/Toronja';
import tiempos from './tiempos.json';

export const TOTAL = 1251;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const XI: Rasgos = { ...REPARTO.ximena, ropa: 'sudadera', color: '#ff7aa8', colorS: '#d85a88', color2: '#fff', extras: [] };
const XI2: Rasgos = { ...REPARTO.ximena, ropa: 'chamarra', color: '#3fb8a8', colorS: '#2a9488', color2: '#fff4d8', accesorio: '#ffd23f' };
const PIJ: Rasgos = { ...REPARTO.ximena, ropa: 'playera', color: '#8a7ae0', colorS: '#6a5ac0', manga: 'corta', extras: [] };
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'vestido', color: '#ffb04a', colorS: '#e08a2a', color2: '#fff', manga: 'corta', extras: ['aretes'] };
const LUP = REPARTO.doctora, GOD = REPARTO.oficinista;
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
const Alerta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,-110 L120,96 L-120,96 Z" fill="#ffd23f" {...P} strokeWidth={14} /><path d="M0,-40 L0,24" stroke={INK} strokeWidth={26} strokeLinecap="round" /><circle cy={62} r={15} fill={INK} /></g>;

const P1: React.FC = () => { // ¿Es normal tener un seno más grande que el otro?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam {...camViaje(f, [[0, 540, 830, 1.5], [10, 540, 1010, 1.1], [30, 540, 1040, 1.1], [44, 250, 1010, 1.75], [62, 830, 1040, 1.75], [82, 540, 1050, 1.05]])}><Bano lavaboY={1560}><Persona r={XI} x={540} y={1050} s={1.02} mov={susto(f, 2)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [f < 34 ? -0.9 : 0.9, 0.4], parpadea: false }} brazoI={{ e: [-250, 200], m: [-285, 130], mano: 'abierta', rot: -80 }} brazoD={{ e: [250, 200], m: [285, 130], mano: 'abierta', rot: 80 }} /><Toronja x={222} y={1010} s={1.05} c={TC2} ojos="normal" mira={[0.8, 0]} sombra={false} /><Toronja x={850} y={1056} s={0.72} ojos="susto" boca="o" mira={[-0.8, 0]} sombra={false} seed={2} /></Bano></Cam></Stage>;
};
const P2: React.FC = () => { // Sí: son hermanos…
  const f = useCurrentFrame();
  return <Stage colores={['#3a9a8a', '#0a2e34']} bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 10, 57], [1.35, 1, 1.07])}><Rayos o={0.2} /><path d="M540,470 L300,640 M540,470 L780,640" stroke={INK} strokeWidth={9} /><circle cx={540} cy={470} r={16} fill="#c8d0e0" {...P} /><g transform={`rotate(${Math.sin(f / 9) * 2},540,470)`}><rect x={70} y={630} width={940} height={890} rx={30} fill="#d89a3a" {...P} strokeWidth={16} /><rect x={90} y={650} width={900} height={850} rx={20} fill="none" stroke="#ffe08a" strokeWidth={14} /><rect x={136} y={696} width={808} height={758} rx={10} fill="#7ac8f0" {...P} strokeWidth={10} /><path d="M142,1330 Q540,1250 938,1330 L938,1448 L142,1448 Z" fill="#6ac06a" stroke={INK} strokeWidth={7} /><Toronja x={390} y={1090} s={1.25} c={TC2} acc="gorro" boca="grande" brazos="abraza" /><Toronja x={735} y={1210} s={0.8} acc="mono" boca="grande" seed={2} brazos="arriba" /></g></Cam></Stage>;
};
const P3: React.FC = () => { // no gemelos.
  const f = useCurrentFrame(), [dx, dy] = shake(f, f > 8 && f < 22 ? 8 : 0);
  return <Stage colores={['#c83a6a', '#2e0820']} bokeh={false}><DefsT /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 44], [1.04, 1.1])}><Rayos c="#ff9ac0" /><Toronja x={300} y={1080} s={1.18} acc="gorro" ojos="normal" boca="plana" bota={false} mira={[0.8, 0]} /><Toronja x={780} y={1080} s={1.18} acc="gorro" ojos="normal" boca="plana" bota={false} mira={[-0.8, 0]} /><g opacity={lin(f, [6, 9], [0, 1])} transform={`translate(540,1080) scale(${ip(f, [6, 12], [2.2, 1])})`}><Tache x={0} y={0} s={5.2} /></g></Cam></Stage>;
};
const P4: React.FC = () => { // Mírate las manos,
  const f = useCurrentFrame();
  return <Stage colores={['#f0b04a', '#6a2a14']} bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 36], [1.08, 1])}><Rayos c="#fff4c0" o={0.25} /><ManoG x={280} y={1160 + ip(f, [0, 9], [600, 0])} s={1.12} r={-5 + Math.sin(f / 5) * 3} izq /><ManoG x={800} y={1190 + ip(f, [2, 11], [600, 0])} s={0.99} r={5 - Math.sin(f / 5) * 3} /><path d="M40,774 L520,774" stroke="#fff" strokeWidth={9} strokeDasharray="22 16" opacity={lin(f, [12, 15], [0, 1])} /><path d="M560,849 L1040,849" stroke="#fff" strokeWidth={9} strokeDasharray="22 16" opacity={lin(f, [14, 17], [0, 1])} /></Cam></Stage>;
};
const P5: React.FC = () => { // los pies,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 26], [1, 1.07])}><Playa horizonte={640}><ellipse cx={300} cy={1420} rx={190} ry={40} fill="#000" opacity={0.18} /><ellipse cx={770} cy={1360} rx={170} ry={36} fill="#000" opacity={0.18} /><PieG x={300} y={1070 + Math.sin(f / 3) * 8} s={1.32} izq /><PieG x={775} y={1080 - Math.sin(f / 3) * 8} s={1.12} /></Playa></Cam></Stage>;
};
const P6: React.FC = () => { // las cejas:
  const f = useCurrentFrame();
  return <Stage colores={['#5a4ac0', '#120c34']} bokeh={false}><Cam cx={540} cy={990} s={ip(f, [0, 8, 32], [1.5, 1, 1.06])}><Rayos c="#b8a8ff" o={0.22} /><Persona r={{ ...XI, lentes: false }} x={540} y={1500} s={2.35} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, -0.3], parpadea: false }} /><path d="M190,712 L500,712" stroke="#fff" strokeWidth={10} strokeDasharray="24 16" opacity={lin(f, [8, 11], [0, 1])} /><path d={`M590,762 L890,762`} stroke="#fff" strokeWidth={10} strokeDasharray="24 16" opacity={lin(f, [10, 13], [0, 1])} /></Cam></Stage>;
};
const P7: React.FC = () => { // tu cuerpo nunca copia y pega.
  const f = useCurrentFrame(), k = ip(f, [14, 34], [0, 1]), [dx] = shake(f, f > 30 && f < 50 ? 8 : 0);
  return <Stage bokeh={false}><DefsT /><Cam cx={540 + dx} cy={1080} s={ip(f, [0, 65], [1, 1.08])}><Oficina mesaY={2200} silla={false}><Persona r={GOD} x={820} y={900} s={0.8} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [-0.7, 0.7], sudor: 1 }} brazoI={{ e: [-260, 20], m: [-150, -200], mano: 'abierta', rot: 30 }} brazoD={{ e: [260, 20], m: [150, -200], mano: 'abierta', rot: -30 }} /><Copiadora x={500} y={1140} s={1.02} luz={(f * 0.03) % 1} ojos={f > 34 ? 'enojo' : 'normal'} boca={f > 34 ? 'triste' : 'plana'} /><g transform={`translate(500,${1390 + k * 90}) rotate(${k * -4})`}><rect x={-200} y={-30} width={400} height={230} rx={8} fill="#fff" {...P} strokeWidth={9} /><Toronja x={-90} y={98} s={0.5} sombra={false} c={TC2} /><Toronja x={104} y={120} s={0.34} sombra={false} seed={2} /></g>{f > 32 && <Tache x={860} y={1230} s={2.3 * pop(f, 32)} />}</Oficina></Cam></Stage>;
};
const P8: React.FC = () => { // Por dentro hay glándulas,
  const f = useCurrentFrame();
  if (f < 12) return <Stage colores={['#c83a6a', '#2e0820']} bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 12], [1, 3.4])}><Toronja x={540} y={1080} s={1.7} c={TC2} bota={false} /></Cam></Stage>;
  return <LaminaDoc tono="vino"><DefsT /><Cam cx={540} cy={1060} s={ip(f, [12, 20, 54], [1.7, 1, 1.05])}><CorteToronja x={540} y={1080} s={1.04} brilla="glandula" /></Cam><Callout x={270} y={990} tx={300} ty={1625} t="Glándulas" s={1.8} o={lin(f, [18, 23], [0, 1])} /></LaminaDoc>;
};
const P9: React.FC = () => { // conductos
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsT /><Cam cx={540} cy={1200} s={ip(f, [0, 8, 22], [1.1, 1.55, 1.62])}><CorteToronja x={540} y={1080} s={1.04} brilla="conducto" /></Cam><Callout x={480} y={1150} tx={500} ty={1640} t="Conductos" s={1.8} o={lin(f, [2, 6], [0, 1])} /></LaminaDoc>;
};
const P10: React.FC = () => { // y grasa.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 8, 26], [1.5, 1, 1.05])} r={3}><CorteToronja x={540} y={1080} s={1.04} brilla="grasa" caras={false} /></Cam><Callout x={760} y={1370} tx={690} ty={1630} t="Grasa" s={1.8} o={lin(f, [2, 6], [0, 1])} /></LaminaDoc>;
};
const Huerto: React.FC<{ noche?: boolean; children: React.ReactNode }> = ({ noche, children }) => <g><rect x={-400} y={-300} width={1880} height={2600} fill={noche ? '#2a3a7a' : '#7ac8f0'} /><circle cx={860} cy={640} r={104} fill={noche ? '#f4ecc8' : '#ffd23f'} {...P} strokeWidth={9} /><path d="M-300,1180 Q100,1010 540,1140 T1400,1080 L1400,2300 L-300,2300 Z" fill={noche ? '#2a6a5a' : '#5ab86a'} {...P} strokeWidth={10} /><rect x={-300} y={1500} width={1700} height={900} fill={noche ? '#7a4a34' : '#c8875a'} {...P} strokeWidth={12} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={-60 + i * 220} y={1080} width={64} height={420} rx={8} fill="#f4e4c8" {...P} strokeWidth={8} /><path d={`M${-60 + i * 220},1084 l32,-50 l32,50`} fill="#f4e4c8" {...P} strokeWidth={8} /></g>)}<rect x={-300} y={1180} width={1700} height={44} fill="#f4e4c8" {...P} strokeWidth={8} />{children}</g>;
const P11: React.FC = () => { // En la pubertad,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1100} s={ip(f, [0, 30], [1.15, 1.03])}><Huerto noche><Brote x={290} y={1330} s={1.1} k={0.02} c={TC2} /><Brote x={790} y={1330} s={1.1} k={0.02} seed={1} /></Huerto></Cam></Stage>;
};
const P12: React.FC = () => { // las hormonas les avisan a los dos…
  const f = useCurrentFrame(), k = ip(f, [16, 40], [0.02, 0.24]);
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1090} s={ip(f, [0, 56], [1, 1.06])}><Huerto><Brote x={290} y={1380} s={1.1} k={k} c={TC2} ojos={f > 16 ? 'susto' : 'cerrados'} boca={f > 16 ? 'o' : 'plana'} mira={[0.5, -0.8]} /><Brote x={790} y={1380} s={1.1} k={k} seed={1} ojos={f > 16 ? 'susto' : 'cerrados'} boca={f > 16 ? 'o' : 'plana'} mira={[-0.5, -0.8]} /><Hormona x={540} y={700} s={1.5} c="#ff8ac0" acc="gorro" boca="grande" baila={1} brazos={[-30, -30]} /><g transform="translate(330,770) scale(-1,1)"><Megafono x={0} y={0} s={0.8} r={40} /></g><Megafono x={750} y={770} s={0.8} r={40} /></Huerto></Cam></Stage>;
};
const P13: React.FC = () => { // pero cada uno crece a su ritmo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 66], [1, 1.05])}><Huerto><Brote x={290} y={1380} s={1.1} k={ip(f, [2, 46], [0.24, 1.12])} c={TC2} ojos="feliz" boca="grande" /><Brote x={790} y={1380} s={1.1} k={ip(f, [2, 60], [0.24, 0.52])} seed={1} ojos="normal" boca={f > 30 ? 'o' : 'plana'} mira={[-0.9, -0.5]} /><g opacity={0.95}><path d="M540,1490 L540,560" stroke={INK} strokeWidth={48} /><path d="M540,1490 L540,560" stroke="#fff4d8" strokeWidth={34} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M525,${600 + i * 84} l${i % 2 ? 18 : 30},0`} stroke={INK} strokeWidth={7} />)}</g></Huerto></Cam></Stage>;
};
const P14: React.FC = () => { // Y el tamaño también cambia
  const f = useCurrentFrame(), b = 0.5 + 0.5 * Math.sin(f / 2.6), k = ip(f, [0, 42], [0.8, 1.35]);
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 44], [1, 1.07])}><Gimnasio piso={1430}><path d="M790,1390 Q760,1530 600,1440 T440,1300" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M790,1390 Q760,1530 600,1440 T440,1300" stroke="#ffd23f" strokeWidth={20} fill="none" strokeLinecap="round" /><Bomba x={830} y={1230} s={1.25} baja={b} /><Toronja x={350} y={1400 - 160 * k} s={k + b * 0.05} c={TC2} ojos="susto" boca="o" bota={false} mira={[0.8, 0]} /></Gimnasio></Cam></Stage>;
};
const P15: React.FC = () => { // con la regla,
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 8, 26], [1.4, 1, 1.05])}><RuedaCiclo x={540} y={1080} s={1.45} dia={ip(f, [0, 25], [2, 26])} cara={false} /><Toronja x={540} y={1080} s={0.98 + 0.1 * Math.sin(f / 4)} c={TC2} sombra={false} bota={false} boca="plana" ojos="normal" /></Cam></LaminaDoc>;
};
const P16: React.FC = () => { // el embarazo,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 28], [1, 1.07])}><Parque camino={1500}><Pers pantalon="#f6d4bc" zapato="#c8402a" r={ANA} x={540} y={940} s={1.02} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.8] }} brazoI={{ e: [-260, 220], m: [-190, 320], mano: 'abierta' }} brazoD={{ e: [260, 200], m: [180, 250], mano: 'abierta' }} brazosDelante={false} /><defs><radialGradient id="sd-pz" cx="36%" cy="28%" r="78%"><stop offset="0" stopColor="#ffe0a0" /><stop offset="0.6" stopColor="#ffb04a" /><stop offset="1" stopColor="#d07a1e" /></radialGradient></defs><ellipse cx={540} cy={1262 + Math.sin(f / 5) * 3} rx={186} ry={176} fill="url(#sd-pz)" {...P} strokeWidth={8} /><path d="M540,1330 q14,10 0,24" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M540,1300 C500,1262 474,1236 474,1206 A34,34 0 0 1 540,1194 A34,34 0 0 1 606,1206 C606,1236 580,1262 540,1300 Z" fill="#ff5a7a" {...P} strokeWidth={6} transform={`translate(540,1240) scale(${0.75 + 0.1 * Math.sin(f / 2.5)}) translate(-540,-1240)`} />{[[-1, 1330, 24], [1, 1180, -20]].map(([g, y, a]) => <g key={g} transform={`translate(${540 + g * 158},${y}) rotate(${a})`}><ellipse rx={52} ry={38} fill="#f6d4bc" {...P} strokeWidth={8} /></g>)}</Parque></Cam></Stage>;
};
const P17: React.FC = () => { // la lactancia
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 24], [1.02, 1.09])}><Sala piso={1500}><Persona r={{ ...REPARTO.mariana, ropa: 'albornoz', color: '#7ad0c0', colorS: '#58b0a0', color2: '#fff', extras: ['aros'] }} x={540} y={1130} s={1.5} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 0.9] }} brazoI={{ e: [-260, 230], m: [-110, 320], mano: 'abierta' }} brazoD={{ e: [260, 230], m: [130, 250], mano: 'abierta' }} brazosDelante={false} /><BebeEnvuelto x={540} y={1410} s={1.75} /></Sala></Cam></Stage>;
};
const P18: React.FC = () => { // o el peso.
  const f = useCurrentFrame(), b = ip(f, [4, 16], [0, 0.8]) + Math.sin(f / 3) * 0.05;
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 32], [1, 1.07])}><Bano lavaboY={2300}><rect x={-400} y={1500} width={1880} height={900} fill="#c8d8e0" {...P} strokeWidth={12} /><Bascula x={540} y={1430} s={1.2} baja={b} /><Toronja x={400} y={1170 + ip(f, [0, 8], [-300, 0])} s={1.18} c={TC2} ojos="susto" boca="o" sombra={false} mira={[0, 0.9]} /><Toronja x={740} y={1230 + ip(f, [3, 11], [-300, 0])} s={0.8} sombra={false} seed={2} ojos="normal" mira={[0, 0.9]} /></Bano></Cam></Stage>;
};
const P19: React.FC = () => { // ¿El brasier?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1060} s={ip(f, [0, 9, 32], [1.2, 1, 1.06])}><Tienda><Persona r={XI2} x={540} y={960} s={0.98} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.9] }} brazoI={{ e: [-330, 170], m: [-330, 330], mano: 'puño' }} brazoD={{ e: [330, 170], m: [330, 330], mano: 'puño' }} /><g transform={`rotate(${Math.sin(f / 5) * 3},540,1300)`}><BrasierCuna x={540} y={1300} s={0.78} vacio /></g></Tienda></Cam></Stage>;
};
const P20: React.FC = () => { // Ajústalo al más grande,
  const f = useCurrentFrame();
  return <Stage colores={['#e8a03a', '#4a1a14']} bokeh={false}><DefsT /><Cam {...camViaje(f, [[0, 540, 1060, 1], [16, 510, 1080, 0.98], [46, 505, 1080, 1.01]])}><Rayos c="#fff4c0" o={0.22} /><BrasierCuna x={540} y={1160} s={1.1} ojosG="feliz" ojosC="normal" bocaC="plana" />{f > 8 && <Flechota x={330} y={730 + Math.sin(f / 3) * 14} s={1.0} />}</Cam></Stage>;
};
const P21: React.FC = () => { // y ponle relleno al otro.
  const f = useCurrentFrame(), k = ip(f, [6, 24], [0.01, 1]);
  return <Stage colores={['#3a9ab8', '#0a2440']} bokeh={false}><DefsT /><Cam {...camViaje(f, [[0, 660, 1080, 1.2], [26, 660, 1080, 1.2], [44, 540, 1060, 1]])}><Rayos c="#c0f4ff" o={0.2} /><BrasierCuna x={540} y={1160} s={1.1} cojin={k} ojosC={k > 0.8 ? 'feliz' : 'normal'} bocaC={k > 0.8 ? 'grande' : 'o'} /></Cam>{f > 26 && <Impacto x={540} y={1100} t={(f - 26) / 14} r={430} c="#ffd23f" />}</Stage>;
};
const P22: React.FC = () => { // Pero si la diferencia es nueva,
  const f = useCurrentFrame(), k = ip(f, [18, 28], [0.95, 1.5]), a = f > 20 ? 0.5 + 0.5 * Math.sin(f / 2) : 0;
  return <Stage colores={['#a8283a', '#22060c']} bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 47], [1, 1.07])}><rect x={-300} y={1400} width={1700} height={900} fill="#5a1a2a" {...P} strokeWidth={12} /><Rayos c="#ff8a7a" o={0.15 + 0.2 * a} /><Toronja x={260} y={1240} s={0.95} ojos={f > 20 ? 'susto' : 'normal'} boca={f > 20 ? 'o' : 'plana'} mira={[0.9, 0]} seed={2} /><Toronja x={720} y={1400 - 165 * k} s={k} c={TC2} ojos={f > 20 ? 'susto' : 'normal'} boca={f > 20 ? 'o' : 'plana'} bota={false} />{f > 22 && <Alerta x={260} y={800} s={1.2 * pop(f, 22)} />}</Cam></Stage>;
};
const P23: React.FC = () => { // o notas una bolita,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsT /><Cam cx={ip(f, [0, 38], [540, 600])} cy={1060} s={ip(f, [0, 38], [1, 1.16])}><Toronja x={500} y={1120} s={2.1} c={TC2} bolita={pop(f, 6)} ojos="normal" boca="o" mira={[0.9, -0.8]} bota={false} /><g transform={`translate(${ip(f, [0, 12], [300, 0])},0)`}><Lupa x={722} y={1000} s={2.1}><circle r={200} fill="#ff9aa8" /><g transform={`scale(${pop(f, 8)})`}><circle r={52} fill="#e0506a" {...P} strokeWidth={5} /><circle cx={-16} cy={-18} r={13} fill="#fff" opacity={0.85} /></g></Lupa></g></Cam></LaminaDoc>;
};
const P24: React.FC = () => { // la piel hundida
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsT /><Cam cx={ip(f, [0, 27], [540, 600])} cy={1060} s={ip(f, [0, 27], [1, 1.12])}><Toronja x={500} y={1120} s={2.1} c={TC} hoyo={ip(f, [2, 12], [0, 1.15])} ojos="normal" boca="triste" mira={[0.9, -0.4]} bota={false} /></Cam></LaminaDoc>;
};
const P25: React.FC = () => { // o que sale líquido,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1, 1.08])}><Toronja x={540} y={1000} s={1.85} c={TC2} gota={((f % 26) / 26) * 1.2 + 0.05} ojos="susto" boca="o" mira={[0, 0.9]} sombra={false} bota={false} /><ellipse cx={540} cy={1570} rx={150 + f * 2} ry={28} fill="#8adcf8" {...P} /></Cam></LaminaDoc>;
};
const P26: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 38], [1.02, 1.12])}><Consultorio><Pers pantalon="#3a4a8a" r={XI2} x={790} y={1090} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [-0.8, 0] }} brazoI={{ e: [-210, 200], m: [-60, 250], mano: 'puño' }} brazoD={{ e: [210, 200], m: [60, 250], mano: 'puño' }} /><Pers pantalon="#3a5a6a" r={LUP} x={300} y={1060} s={0.94} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('pulgar', f)} /></Consultorio></Cam></Stage>;
};
const P27: React.FC = () => { // Así que no les pidas que sean idénticos…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1080} s={ip(f, [0, 71], [1, 1.08])}><Recamara hora={1} camaY={1900}><Persona r={PIJ} x={540} y={960} s={0.98} mov={rebote(f, 0.5, 0.3)} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [Math.sin(f / 9) * 0.8, 0.9] }} brazoI={{ e: [-280, 170], m: [-178, 320], mano: 'puño' }} brazoD={{ e: [270, 60], m: [250 + Math.sin(f / 2.5) * 34, -130], mano: 'señala' }} /></Recamara><rect x={-300} y={1500} width={1700} height={900} fill="#8a5a3a" {...P} strokeWidth={13} /><Toronja x={300} y={1340} s={1.08} c={TC2} ojos="normal" boca="triste" mira={[0.4, -0.9]} /><Toronja x={790} y={1385} s={0.76} ojos="normal" boca="triste" mira={[-0.4, -0.9]} seed={2} /></Cam></Stage>;
};
const P28: React.FC = () => { // si ni tus calcetines lo logran.
  const f = useCurrentFrame();
  const L: [number, number, number, string, string, 'rayas' | 'puntos' | 'rombos', number, number][] = [[220, 1240, -8, '#e8303a', '#fff', 'rayas', 1, 0.95], [520, 1270, 3, '#3f7fe0', '#ffd23f', 'puntos', 0.7, 0.95], [800, 1230, 6, '#2f9a5a', '#ffb0d0', 'rombos', 1.15, 0.92]];
  return <Stage bokeh={false}><DefsT /><Cam cx={540} cy={1070} s={ip(f, [0, 12, 116], [1.25, 1, 1.07])}><rect x={-400} y={-300} width={1880} height={2600} fill="#e8a8b8" />{Array.from({ length: 13 }).map((_, i) => <rect key={i} x={-400 + i * 150} y={-300} width={72} height={2600} fill="#fff" opacity={0.16} />)}
    <Persona r={PIJ} x={540} y={850} s={0.72} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [0, 0] }} {...pose('encoge', f)} />
    <rect x={20} y={1130} width={1040} height={80} fill="#4a2a1a" {...P} strokeWidth={12} />
    {L.map(([x, y, r, c, c2, d, l, s], i) => <Calcetin key={i} x={x} y={y - pop(f, 3 + i * 5) * 30 + 30 - Math.abs(Math.sin(f / 5 + i)) * 26} r={r + Math.sin(f / 6 + i) * 4} s={s} c={c} c2={c2} dis={d} largo={l} ojos={i === 1 ? 'normal' : 'feliz'} boca={i === 1 ? 'o' : 'grande'} />)}
    <rect x={-20} y={1370} width={1120} height={560} rx={24} fill="#b8743e" {...P} strokeWidth={15} /><path d="M20,1396 L1060,1396" stroke="#e8a868" strokeWidth={16} strokeLinecap="round" /><rect x={390} y={1500} width={300} height={56} rx={28} fill="#ffd23f" {...P} strokeWidth={10} /></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [86, P2, 'destello'], [143, P3, 'barrido'], [187, P4, 'empuje'], [223, P5, 'barrido'], [249, P6, 'zoom'], [281, P7, 'barrido'], [348, P8, 'fundido'], [401, P9, 'zoom'], [417, P10, 'barrido'],
  [445, P11, 'fundido'], [474, P12, 'destello'], [530, P13, 'fundido'], [596, P14, 'barrido'], [639, P15, 'zoom'], [664, P16, 'barrido'], [690, P17, 'fundido'], [713, P18, 'empuje'], [745, P19, 'barrido'],
  [778, P20, 'zoom'], [823, P21, 'fundido'], [873, P22, 'destello'], [919, P23, 'zoom'], [959, P24, 'barrido'], [986, P25, 'barrido'], [1025, P26, 'fundido'], [1063, P27, 'iris'], [1135, P28, 'destello'],
];
const CLAVES = ['grande', 'hermanos…', 'gemelos.', 'manos,', 'pies,', 'cejas:', 'copia', 'glándulas,', 'conductos', 'grasa.', 'pubertad,', 'hormonas', 'ritmo.', 'tamaño', 'regla,', 'embarazo,', 'lactancia', 'peso.', 'brasier?', 'relleno', 'nueva,', 'bolita,', 'hundida', 'líquido,', 'médico.', 'idénticos…', 'calcetines'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
