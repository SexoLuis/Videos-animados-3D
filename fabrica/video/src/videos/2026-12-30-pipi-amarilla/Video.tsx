/**
 * ¿Por qué la pipí de la mañana sale más amarilla? (2026-12-30, tercera tanda). Protagonista: el barbudo (con la vasopresina-guardiana, los riñones, el globito jubilado, el pigmento, las vitaminas B y el Dr. Ramiro).
 * Ciencia: hemoglobina → bilirrubina → urobilina (amarillo); de noche sube la vasopresina y el riñón regresa agua a la sangre → mismo pigmento en menos agua. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, mix, Video, PlanoDef, Zzz } from '../../lib/base';
import { REPARTO, Realce, Persona, pose, rebote, salto } from '../../lib/Reparto';
import { Barbudo } from '../../lib/Barbudo';
import { Consultorio, Playa } from '../../lib/Invierno';
import { Laboratorio, Cocina } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Recamara, SalaControl } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, CapilarReal } from '../../lib/Anatomia';
import { Pers } from '../../lib/Piezas';
import { Cerebro } from '../../lib/Cuerpo';
import { Megafono, DefsV } from '../../lib/Vientre';
import { DefsE, RinonReal } from '../../lib/Espuma';
import { Disco, DefsS } from '../../lib/Sidra';
import { Grifo, DefsS as DefsSl } from '../../lib/Saliva';
import { DefsPg, Globito, Moleculin, Betabel } from '../../lib/Pigmento';
import { DefsPi, TermoP } from '../../lib/Picante';
import { DefsLb, ProhibeL, PuertaSalida } from '../../lib/Labio';
import { DefsT, Telarana } from '../../lib/Trono';
import { PiernasC, DefsFr } from '../../lib/Forro';
import { DefsBr, VasoG, TuboCol, VejigaR, VasoA, Aguita } from '../../lib/Brindis';
import { DefsCo, MuestraP, TeP, VitaB, AlcanciaA, BandaR, AMAR } from '../../lib/Concentrado';
import tiempos from './tiempos.json';

export const TOTAL = 1533;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode; fuera?: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children, fuera }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cx?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cx = 540, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };

const BIL = '#f2b01e';
const D: React.FC = () => <><DefsV /><DefsE /><DefsS /><DefsSl /><DefsPg /><DefsPi /><DefsLb /><DefsT /><DefsFr /><DefsBr /><DefsCo /></>;
type BB = React.ComponentProps<typeof Barbudo>;
const Para: React.FC<BB> = ({ x, y, s = 1, ...p }) => <g transform={`translate(${x},${y}) scale(${s})`}><PiernasC x={0} y={415} s={1.16} vel={0} /><Barbudo x={0} y={0} {...p} /></g>;
const Taza: React.FC<{ y?: number }> = ({ y = 1500 }) => <g transform={`translate(540,${y})`}><path d="M-256,10 Q-240,260 -130,330 L-150,700 L150,700 L130,330 Q240,260 256,10 Z" fill="#dfe8f4" {...P} strokeWidth={15} /><ellipse rx={290} ry={96} fill="#fff" {...P} strokeWidth={15} /><ellipse cy={6} rx={220} ry={62} fill="#ffd23f" {...P} strokeWidth={11} /><ellipse cx={-60} cy={-6} rx={70} ry={14} fill="#fff" opacity={0.6} /></g>;
const Riñones: React.FC<{ y: number; s?: number; ojos?: 'feliz' | 'susto' | 'normal'; boca?: 'sonrisa' | 'o' | 'grande' }> = ({ y, s = 0.72, ojos = 'normal', boca = 'o' }) => <><RinonReal x={270} y={y} s={s} ojos={ojos} boca={boca} entero /><RinonReal x={810} y={y} s={s} volteado ojos={ojos} boca={boca} entero /></>;

const P1: F = () => { // ¿Por qué la pipí de la mañana
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [12, 41], [1060, 1420])} s={ip(f, [0, 14, 41], [1.08, 1.16, 2.5])}><Bano lavaboY={2500}><Barbudo x={540} y={1060} s={1.14} cabeza={{ boca: f > 18 ? 'o' : 'bostezo', cejas: f > 18 ? 'arriba' : 'normal', mira: [0, 1], parpado: f > 18 ? 0 : 0.5, parpadea: false }} brazoI={{ e: [-280, 150], m: [-230, -40], mano: 'abierta' }} brazoD={{ e: [270, 180], m: [150, 60], mano: 'puño' }} /><Taza y={1470} /></Bano></Cam></Stage>;
};
const P2: F = () => { // sale más amarilla?
  const f = useCurrentFrame();
  return <L tono="vino" s0={1.25} s1={1.05} d={52}><VejigaR x={540} y={1080} s={1.14} nivel={0.86} ojos="susto" boca="grande" chorro={false} /><Impacto x={540} y={1080} t={f / 16} r={600} c="#fff27a" /></L>;
};
const P3: F = () => { // Porque tu cuerpo pasó la noche
  const f = useCurrentFrame();
  return <S d={46} s0={1.02} s1={1.12}><Recamara hora={2} camaY={1500}><g transform={`translate(0,${Math.sin(f / 9) * 8})`}><Barbudo x={540} y={1190} s={1.3} cabeza={{ boca: 'bostezo', dormido: true }} brazoI={{ e: [-240, 210], m: [-110, 330], mano: 'abierta' }} brazoD={{ e: [240, 210], m: [110, 330], mano: 'abierta' }} /></g><path d="M-300,1470 Q540,1380 1400,1470 L1400,2400 L-300,2400 Z" fill="#5a6ae0" {...P} strokeWidth={16} /><path d="M-300,1480 Q540,1390 1400,1480 L1400,1560 Q540,1470 -300,1560 Z" fill="#dfe6ff" {...P} strokeWidth={13} /></Recamara><Zzz x={800} y={820} s={2.3} /></S>;
};
const P4: F = () => { // ahorrando agua.
  const f = useCurrentFrame();
  return <S d={40} c={['#4a5ae0', '#0c0e3a']}><Rayos c="#8ad4ff" /><AlcanciaA x={540} y={1210} s={1.2} llena={ip(f, [2, 36], [0.25, 0.9])} boca="grande" />{[0, 1, 2].map((i) => { const p = ((f * 2.2 + i * 14) % 42) / 42; return <Aguita key={i} x={540 + Math.sin(i * 2) * 20} y={560 + p * 370} s={1 - p * 0.35} ojos="feliz" />; })}</S>;
};
const P5: F = () => { // Ese amarillo viene de tu sangre:
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#c83a5a', '#3a0a22']}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 66], [1, 1.14])}><CapilarReal cy={1080} flujo={1.3} leucocito={false} caras />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${((f * 7 + i * 330) % 1400) - 150},${1010 + (i % 2) * 150 + Math.sin(f / 6 + i) * 24})`}><Moleculin x={0} y={0} s={0.4 * pop(f, 6 + i * 4)} c={BIL} seed={i} /></g>)}</Cam><Callout x={620} y={1240} tx={700} ty={1600} t="Tu sangre" s={1.5} o={lin(f, [8, 14], [0, 1])} /></Stage>;
};
const P6: F = () => { // cuando un glóbulo rojo se jubila,
  const f = useCurrentFrame();
  return <S d={60} s0={1} s1={1.12}><Playa horizonte={1230}><circle cx={830} cy={690} r={110 + Math.sin(f / 5) * 5} fill="#ffe27a" {...P} strokeWidth={12} /><Globito x={540} y={1130 + salto(f, 8, 80).dy} s={1.7} viejo patas brazo="saluda" ojos="feliz" boca="grande" /></Playa></S>;
};
const P7: F = () => { // su pigmento se recicla,
  const f = useCurrentFrame(), k = ip(f, [2, 38], [0, 1]);
  return <S d={44} s0={1.02} s1={1.08} c={['#3ab88a', '#06302a']} fuera={<Callout x={850} y={1130} tx={760} ty={545} t="Urobilina" s={1.5} o={lin(f, [22, 28], [0, 1])} />}><BandaR y={1300} k={k} izq={<><Globito x={-60 + k * 420} y={-120} s={0.86} viejo ojos="feliz" /><Globito x={-420 + k * 420} y={-120} s={0.86} viejo ojos="feliz" seed={3} /></>} der={<Moleculin x={560 + k * 300} y={-120} s={0.72} c={BIL} />} /></S>;
};
const P8: F = () => { // y una parte acaba en tu pipí.
  const f = useCurrentFrame();
  return <L tono="ambar" d={58} s0={1.02} s1={1.1}><VejigaR x={540} y={1100} s={1.1} nivel={0.62} ojos="feliz" boca="grande" chorro={false} />{[0, 1, 2, 3].map((i) => { const p = lin(f, [i * 8, 26 + i * 8], [0, 1]); return p > 0 ? <Moleculin key={i} x={330 + i * 140} y={590 + p * p * (650 + (i % 2) * 60)} s={0.4} r={p * 200} c={BIL} seed={i} /> : null; })}</L>;
};
const P9: F = () => { // De día tomas agua,
  const f = useCurrentFrame(), k = ip(f, [4, 16], [0, 1]);
  return <S d={38}><Parque camino={1640}><Para x={540} y={1080} s={1.08} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.5, 0.2] }} brazoI={{ e: [-250, 180], m: [-150, 260], mano: 'puño' }} brazoD={{ e: [270, 150], m: [230, 190 - k * 220], mano: 'puño' }} /><VasoA x={790} y={1240 - k * 220} s={0.62} r={-k * 14} nivel={0.8} ojos="feliz" /></Parque></S>;
};
const P10: F = () => { // y el color sale clarito.
  const f = useCurrentFrame();
  return <S d={46}><Laboratorio mesa={false}><rect x={-300} y={1450} width={1700} height={900} fill="#7a94a8" {...P} strokeWidth={15} /><rect x={-300} y={1410} width={1700} height={64} fill="#eef4fa" {...P} strokeWidth={14} /><MuestraP x={540} y={1090} s={1.12} c={AMAR[0]} nivel={0.86} mol={4} ojos="feliz" boca="grande" /></Laboratorio></S>;
};
const P11: F = () => { // Pero de noche no bebes ni un trago.
  const f = useCurrentFrame();
  return <S d={82} s0={1} s1={1.12}><Recamara hora={2} camaY={2400}><rect x={150} y={1440} width={780} height={900} rx={24} fill="#8a4a2a" {...P} strokeWidth={16} /><rect x={110} y={1390} width={860} height={76} rx={20} fill="#b06a3a" {...P} strokeWidth={14} /><circle cx={540} cy={1590} r={26} fill="#ffd23f" {...P} strokeWidth={9} /><VasoA x={540} y={1110} s={1.18} ojos={f > 46 ? 'sueño' : 'normal'} boca={f > 46 ? 'bostezo' : 'triste'} nivel={0.9} /><Telarana x={300} y={760} s={0.95} arana /></Recamara><Zzz x={790} y={850} s={2} /></S>;
};
const P12: F = () => { // Entonces tu cerebro manda a una guardiana,
  const f = useCurrentFrame(), k = ip(f, [26, 58], [0, 1]);
  return <S d={72} s0={1} s1={1.1}><SalaControl modo={0}><g transform="translate(400,960) scale(1.45)"><Cerebro ojos={f > 24 ? 'enojo' : 'normal'} boca={f > 24 ? 'grande' : 'plana'} mira={[0.8, 0.5]} audifonos /></g></SalaControl><rect x={-300} y={1500} width={1700} height={900} fill="#3a4060" {...P} strokeWidth={15} /><VasoG x={720 + k * 110} y={1310 - Math.abs(Math.sin(f / 4)) * 40} s={0.95 * pop(f, 24)} brazos="firme" ojos="feliz" /></S>;
};
const P13: F = () => { // la vasopresina,
  const f = useCurrentFrame();
  return <S d={36} s0={0.96} s1={1.1} c={['#3a6ae0', '#0a1240']}><Rayos c="#8ad4ff" o={0.35} /><VasoG x={540} y={1110 + salto(f, 2, 100).dy} s={1.72} brazos="saluda" ojos="feliz" boca="grande" /></S>;
};
const P14: F = () => { // y ella les ordena a tus riñones:
  const f = useCurrentFrame();
  return <L tono="petroleo" d={56}><VasoG x={540} y={850} s={0.92} ojos="enojo" boca="grande" brazos="firme" /><Megafono x={400} y={1010} s={1.05} r={118} grita /><Megafono x={690} y={1010} s={1.05} r={62} grita /><Riñones y={1420} ojos={f > 14 ? 'susto' : 'normal'} /></L>;
};
const P15: F = () => { // ¡cierren la llave!
  const f = useCurrentFrame(), k = ip(f, [6, 24], [1, 0]);
  return <S d={36} s0={1.02} s1={1.12} c={['#2a9ab8', '#062a48']}><RinonReal x={770} y={1330} s={0.95} entero volteado ojos={k < 0.3 ? 'feliz' : 'susto'} boca={k < 0.3 ? 'sonrisa' : 'o'} /><Grifo x={640} y={880} s={1.1} abre={k} ojos={k > 0.4 ? 'susto' : 'feliz'} boca={k > 0.4 ? 'o' : 'sonrisa'} />{k < 0.05 && <Impacto x={750} y={690} t={(f - 23) / 14} r={300} c="#fff" />}</S>;
};
const P16: F = () => { // Ellos devuelven agua a la sangre.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 62], [1.12, 1])}><TuboCol guarda={1} /></Cam><Callout x={870} y={1330} tx={800} ty={1560} t="Sangre" s={1.6} /><Callout x={580} y={843} tx={600} ty={650} t="Agua de vuelta" s={1.3} o={lin(f, [6, 12], [0, 1])} /></Stage>;
};
const P17: F = () => { // Queda el mismo pigmento,
  const f = useCurrentFrame();
  return <L tono="noche" d={42} s0={1} s1={1.05}><MuestraP x={540} y={1110} s={1.32} c={AMAR[1]} nivel={0.92} mol={7} cara={false} /></L>;
};
const P18: F = () => { // pero en menos agua:
  const f = useCurrentFrame(), k = ip(f, [2, 28], [0, 1]);
  return <L tono="noche" d={36} s0={1.05} s1={1.12}><MuestraP x={540} y={1110} s={1.32} c={mix(AMAR[1], AMAR[3], k)} nivel={0.92 - k * 0.5} mol={7} cara={false} />{[0, 1, 2, 3].map((i) => { const p = ((f * 2.4 + i * 10) % 40) / 40, g = i % 2 ? 1 : -1; return <Aguita key={i} x={540 + g * (330 + p * 130)} y={1120 - p * 430} s={0.8} ojos="feliz" boca="grande" />; })}</L>;
};
const P19: F = () => { // como un té bien cargado.
  const f = useCurrentFrame();
  return <S d={54} s0={1} s1={1.1}><Cocina barraY={1420}><TeP x={510} y={1190} s={1.24} carga={ip(f, [4, 44], [0.05, 1])} boca="grande" /></Cocina></S>;
};
const P20: F = () => { // ¿Y si sale amarillo fosforescente?
  const f = useCurrentFrame();
  return <S d={74} s0={0.98} s1={1.12}><Disco><MuestraP x={540} y={1120 - Math.abs(Math.sin(f / 5)) * 50} s={1.22} c="#e4ff2a" nivel={0.84} brilla={lin(f, [18, 34], [0.2, 1])} ojos="susto" boca="grande" /></Disco></S>;
};
const P21: F = () => { // Casi siempre son vitaminas B
  const f = useCurrentFrame();
  return <S d={48} c={['#ff8a3a', '#5a1a3a']}><Rayos c="#fff27a" o={0.35} />{[0, 1, 2].map((i) => <VitaB key={i} x={[200, 880, 540][i]} y={[1060, 1060, 1170][i] - Math.abs(Math.sin(f / 4 + i)) * 40} s={[0.85, 0.85, 1.2][i] * pop(f, i * 4)} lentes={i === 2} seed={i} />)}</S>;
};
const P22: F = () => { // que te sobraron.
  const f = useCurrentFrame(), k = lin(f, [0, 34], [0, 1]);
  return <S d={32} c={['#4a8ae0', '#0c1a4a']}><rect x={-300} y={1520} width={1700} height={900} fill="#2a3a6a" {...P} strokeWidth={15} /><PuertaSalida x={790} y={1530} s={0.98} abre={0.9} />{[0, 1].map((i) => <VitaB key={i} x={180 + i * 270 + k * 190} y={1240 - Math.abs(Math.sin(f / 3 + i)) * 40} s={0.88} maleta brazos="abajo" boca="triste" ojos="normal" mira={[0.8, 0]} seed={i} />)}</S>;
};
const P23: F = () => { // Pero si sale café,
  const f = useCurrentFrame(), [dx] = shake(f, f > 14 ? 6 : 0);
  return <S d={38} s0={1} s1={1.14} c={['#e87a2a', '#3a1206']}><Rayos c="#ffd8a0" /><MuestraP x={540 + dx} y={1110} s={1.28} c={mix(AMAR[3], '#7a3e16', ip(f, [2, 18], [0, 1]))} nivel={0.72} ojos="susto" boca="triste" /></S>;
};
const P24: F = () => { // o roja sin haber comido betabel,
  const f = useCurrentFrame();
  return <S d={58} s0={1} s1={1.08} c={['#e8405a', '#3a0618']}><Rayos c="#ff9aa8" /><MuestraP x={285} y={1120} s={0.9} c="#e02a3a" nivel={0.72} ojos="susto" boca="o" mira={[0.8, 0]} /><g transform={`translate(0,${(1 - pop(f, 20)) * 700})`}><Betabel x={815} y={1150} s={0.72} manos ojos="normal" boca="triste" mira={[-0.8, 0]} />{f > 32 && <ProhibeL x={815} y={1150} s={1.1 * pop(f, 32)} />}</g></S>;
};
const P25: F = () => { // o sigue oscura aunque tomes agua,
  const f = useCurrentFrame();
  return <S d={62} s0={1} s1={1.06}><Laboratorio mesa={false}><rect x={-300} y={1500} width={1700} height={900} fill="#7a94a8" {...P} strokeWidth={15} /><rect x={-300} y={1460} width={1700} height={64} fill="#eef4fa" {...P} strokeWidth={14} /><MuestraP x={540} y={970} s={0.94} c={AMAR[4]} nivel={0.7} ojos="normal" boca="triste" mira={[0, 1]} />{[0, 1, 2, 3].map((i) => <VasoA key={i} x={165 + i * 250} y={1360} s={0.46 * pop(f, 20 + i * 7)} nivel={0.12} ojos="susto" boca="o" />)}</Laboratorio></S>;
};
const P26: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={36}><Consultorio piso={1580}><Pers r={R.ramiro} x={770} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Para x={290} y={1100} s={0.94} cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} /></Consultorio></S>;
};
const P27: F = () => { // Así que tranquilo:
  const f = useCurrentFrame();
  return <S d={40} s0={1} s1={1.12}><Consultorio piso={1580}><Persona r={R.doctora} x={540} y={1140} s={1.24} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose('ok', f)} mov={rebote(f, 1, 0.4)} /></Consultorio></S>;
};
const P28: F = () => { // no amaneciste enfermo.
  const f = useCurrentFrame();
  return <S d={44} s0={1} s1={1.08}><Recamara hora={0} camaY={1500}><Barbudo x={420} y={1130} s={1.2} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.2] }} brazoI={{ e: [-250, 190], m: [-150, 60], mano: 'puño' }} brazoD={{ e: [250, 170], m: [230, 20], mano: 'puño' }} /><TermoP x={880} y={1080} s={0.78} v={0.35} ojos="feliz" boca="sonrisa" /></Recamara></S>;
};
const P29: F = () => { // Amaneciste... concentrado.
  const f = useCurrentFrame(), z = f >= 41, u = z ? ip(f, [41, 60], [0, 1]) : 0;
  return <Stage bokeh={false} colores={z ? ['#ffcf3a', '#8a3a06'] : ['#5a6ae0', '#10103a']}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 38, 48, 130], [1, 1.14, 1, 1.1])}><Rayos c={z ? '#fff8c0' : '#8ad4ff'} o={z ? 0.45 : 0.2} />
    {z && Array.from({ length: 6 }).map((_, i) => { const a = f / 16 + (i * Math.PI) / 3; return Math.sin(a) < 0 ? <Moleculin key={i} x={540 + Math.cos(a) * 430 * u} y={1060 + Math.sin(a) * 230 * u} s={0.4} c={BIL} seed={i} /> : null; })}
    <g transform={`translate(0,${-u * 40 + (z ? Math.sin(f / 7) * 14 : 0)})`}><Barbudo x={540} y={1130} s={1.36} cabeza={{ boca: z ? 'sonrisa' : 'plana', cejas: z ? 'enojo' : 'arriba', mira: [0, 0], dormido: z && f > 58 }} brazoI={z ? { e: [-270, 170], m: [-138, -205], mano: 'señala' } : { e: [-250, 200], m: [-190, 360] }} brazoD={z ? { e: [270, 170], m: [138, -205], mano: 'señala' } : { e: [250, 200], m: [190, 360] }} /></g>
    {z && Array.from({ length: 6 }).map((_, i) => { const a = f / 16 + (i * Math.PI) / 3; return Math.sin(a) >= 0 ? <Moleculin key={i} x={540 + Math.cos(a) * 430 * u} y={1240 + Math.sin(a) * 230 * u} s={0.46} c={BIL} seed={i} /> : null; })}
    {z && <Impacto x={540} y={1060} t={(f - 41) / 16} r={620} c="#fff" />}</Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [41, P2, 'zoom'], [94, P3, 'fundido'], [139, P4, 'iris'], [177, P5, 'zoom'], [244, P6, 'barrido'], [304, P7, 'empuje'], [347, P8, 'zoom'], [406, P9, 'barrido'], [443, P10, 'empuje'],
  [489, P11, 'fundido'], [570, P12, 'zoom'], [642, P13, 'destello'], [676, P14, 'barrido'], [733, P15, 'destello'], [770, P16, 'zoom'], [833, P17, 'iris'], [874, P18, 'fundido'], [910, P19, 'barrido'], [965, P20, 'destello'],
  [1039, P21, 'iris'], [1088, P22, 'barrido'], [1120, P23, 'destello'], [1159, P24, 'barrido'], [1218, P25, 'empuje'], [1282, P26, 'iris'], [1318, P27, 'zoom'], [1359, P28, 'barrido'], [1403, P29, 'destello'],
];
const CLAVES = ['pipí', 'amarilla', 'ahorrando', 'sangre', 'jubila', 'recicla', 'clarito', 'trago', 'cerebro', 'guardiana', 'vasopresina', 'riñones', 'llave', 'devuelven', 'mismo', 'menos', 'té', 'fosforescente', 'vitaminas', 'sobraron', 'café', 'roja', 'oscura', 'médico', 'tranquilo', 'enfermo', 'concentrado'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
