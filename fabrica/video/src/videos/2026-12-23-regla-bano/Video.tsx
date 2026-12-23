/**
 * ¿Por qué la regla te manda al baño? (2026-12-23, tarea diaria, tema íntimo). Protagonista: Ximena. Con Mariana, el Dr. Ramiro y la Dra. Lupe.
 * Ciencia: prostaglandinas del endometrio que también contraen el intestino; progesterona que lo relaja (ver fuentes.md). Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef, Gota, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Consultorio, Playa, Sala, Sillon, CalleNavidad, NocheNevada } from '../../lib/Invierno';
import { Comedor, Recamara } from '../../lib/Escenarios';
import { Parque, RayoDolor } from '../../lib/Escenas2';
import { Cocina, Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { BolsaCaliente } from '../../lib/Intimo';
import { Hormona, Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita, Intestino, Estomago, Corazon, Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { CurvasCiclo } from '../../lib/Ciencia';
import { Tache } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Tubo, Gotita, Flechota, Pers } from '../../lib/Piezas';
import { FondoTejido, DefsV, UteroReal, ColonMarco, Prosta, Megafono, Ondas, Cien } from '../../lib/Vientre';
import { Colon, ParedColon, Velocimetro, Inodoro, DefsX } from '../2026-12-17-nervios-bano/Video';
import tiempos from './tiempos.json';

export const TOTAL = 1620;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const XIME = REPARTO.ximena;
const XPIJ: Rasgos = { ...XIME, ropa: 'sudadera', color: '#ff8ab0', colorS: '#d8608a', color2: '#fff4e0' };
const XFIESTA: Rasgos = { ...XIME, ropa: 'navideno', color: '#2f9a6a', colorS: '#1e7a50', color2: '#ffe08a' };
const panza = { brazoI: { e: [-240, 220] as [number, number], m: [-60, 300] as [number, number], mano: 'puño' as const }, brazoD: { e: [240, 220] as [number, number], m: [70, 330] as [number, number], mano: 'puño' as const } };

const Vecinos: React.FC<{ aprieta?: number; onda?: number; ojosU?: any; bocaU?: any; ojosC?: any; bocaC?: any; miraC?: [number, number]; mega?: boolean }> = ({ aprieta = 0, onda = -1, ojosU = 'normal', bocaU = 'sonrisa', ojosC = 'normal', bocaC = 'sonrisa', miraC = [0, 0], mega = false }) => (
  <g><FondoTejido /><ColonMarco onda={onda} ojos={ojosC} boca={bocaC} mira={miraC} /><UteroReal x={540} y={1190} s={0.94} aprieta={aprieta} ojos={ojosU} boca={bocaU} />
    {mega && <Megafono x={650} y={1130} s={0.8} r={-52} />}</g>
);

const P1: React.FC = () => { // ¿Por qué la regla te manda al baño?
  const f = useCurrentFrame();
  if (f < 42) {
    const c = camViaje(f, [[0, 520, 960, 1.12], [24, 530, 980, 1.2], [42, 520, 1420, 8]]);
    return <Stage bokeh={false}><Cam {...c}><Sala><CalendarioPared x={850} y={760} s={0.62} cara /><Pers r={XPIJ} x={520} y={1110} s={1.05} mov={susto(f, 6)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0, 0.6] }} {...panza} /></Sala></Cam><rect width={1080} height={1920} fill="#ffa8a0" opacity={lin(f, [34, 42], [0, 1])} /></Stage>;
  }
  const g = f - 42;
  return <Stage bokeh={false}><Cam cx={540} cy={1090} s={ip(g, [0, 18], [1.9, 1.05])}><Vecinos aprieta={0.9} ojosU="enojo" bocaU="grande" ojosC="susto" bocaC="o" onda={(g % 30) / 30} /></Cam><Impacto x={540} y={1100} t={g / 14} r={420} c="#fff6a0" /><rect width={1080} height={1920} fill="#ffa8a0" opacity={lin(g, [0, 6], [1, 0])} /></Stage>;
};
const P2: React.FC = () => { // Porque tu útero grita…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 40], [1090, 1072])} s={ip(f, [0, 12, 50], [1, 1.15, 1.18])}><Vecinos aprieta={0.7} ojosU="enojo" bocaU="grande" ojosC="susto" bocaC="o" miraC={[0, 1]} mega /></Cam><Callout x={400} y={1330} tx={330} ty={1610} t="Útero" s={1.5} o={lin(f, [6, 14], [0, 1])} /></Stage>;
};
const P3: React.FC = () => { // y tu intestino obedece.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 24], [1000, 1050])} s={ip(f, [0, 60], [1.25, 1.06])}><Vecinos onda={(f % 46) / 46} aprieta={0.3} ojosU="enojo" bocaU="grande" ojosC="susto" bocaC="plana" /></Cam><Callout x={200} y={1330} tx={290} ty={1620} t="Intestino grueso" s={1.4} o={lin(f, [8, 16], [0, 1])} /></Stage>;
};
const P4: React.FC = () => { // Cada mes,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 24], [1, 1.12])}><Comedor><CalendarioPared x={540} y={960} s={1.35} cara mira={Math.sin(f / 4)} hojas={1} /></Comedor></Cam></Stage>;
};
const P5: React.FC = () => { // tu útero fabrica prostaglandinas:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino"><DefsV /><g transform={`translate(540,1000) scale(${ip(f, [0, 60], [1.12, 1])}) translate(-540,-1000)`}>
      {/* membrana de la célula del endometrio */}
      {Array.from({ length: 22 }).map((_, i) => <g key={i} transform={`translate(${-20 + i * 54},${640 + Math.sin(i / 2 + f / 12) * 8})`}><path d="M-9,18 q-8,30 0,56 M9,18 q8,30 0,56" stroke={INK} strokeWidth={12} fill="none" /><path d="M-9,18 q-8,30 0,56 M9,18 q8,30 0,56" stroke="#ffe08a" strokeWidth={6} fill="none" /><circle r={23} fill="#ff8ab0" {...P} strokeWidth={5} /><circle cx={-7} cy={-8} r={7} fill="#fff" opacity={0.7} /></g>)}
      {/* ácido graso que entra a la máquina */}
      {[0, 1].map((k) => { const p = ((f + k * 26) % 52) / 52; return <g key={k} transform={`translate(${120 + p * 210},${800 + p * 170}) rotate(${p * 60})`} opacity={p < 0.9 ? 1 : (1 - p) * 10}><path d="M-60,0 l24,-20 l24,20 l24,-20 l24,20 l24,-20" stroke={INK} strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M-60,0 l24,-20 l24,20 l24,-20 l24,20 l24,-20" stroke="#ffe08a" strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>; })}
      <g transform={`translate(480,1120) scale(${1 + Math.sin(f / 2.4) * 0.018},${1 - Math.sin(f / 2.4) * 0.018})`}>
        <ellipse cy={240} rx={240} ry={26} fill="#000" opacity={0.3} /><path d="M-170,-120 L-100,-220 L-20,-220 L10,-120 Z" fill="#8a7ae8" {...P} strokeWidth={8} /><rect x={-200} y={-130} width={400} height={350} rx={60} fill="#6a5ad8" {...P} strokeWidth={9} /><path d="M-160,-92 L60,-92" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.5} />
        <Ojitos y={-20} sep={66} r={44} tipo="feliz" piel="#6a5ad8" /><Boquita y={56} tipo="grande" w={40} />{[-110, 0, 110].map((x, i) => <circle key={x} cx={x} cy={150} r={26} fill={Math.floor(f / 5 + i) % 3 === 0 ? '#ffd23f' : '#4a3aa8'} {...P} strokeWidth={5} />)}<rect x={190} y={10} width={90} height={100} rx={16} fill="#8a7ae8" {...P} /></g>
      {[0, 1, 2].map((k) => { const p = lin(f, [8 + k * 13, 24 + k * 13], [0, 1]); return p > 0 ? <Prosta key={k} x={720 + p * 160} y={1150 - Math.sin(p * Math.PI) * 120 + (k - 1) * 250 * p} s={0.35 + p * 0.6} ojos="feliz" seed={k} /> : null; })}
    </g><Callout x={200} y={860} tx={225} ty={1510} t="Grasa de la célula" s={1.1} o={lin(f, [6, 14], [0, 1])} /><Callout x={480} y={1300} tx={505} ty={1600} t="Enzima COX" s={1.3} o={lin(f, [16, 24], [0, 1])} /></LaminaDoc>
  );
};
const P6: React.FC = () => { // mensajeras que le ordenan apretar
  const f = useCurrentFrame();
  const a = lin(f, [18, 34], [0, 1]);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 60], [1, 1.1])}><FondoTejido /><UteroReal x={540} y={1100} s={1.28} aprieta={a} brilla={a} ojos={f > 20 ? 'susto' : 'normal'} boca={f > 20 ? 'o' : 'plana'} /><Prosta x={150} y={1400} s={0.95} mega={1} /><Prosta x={930} y={1400} s={0.95} mega={-1} seed={2} /></Cam><Callout x={360} y={1060} tx={390} ty={600} t="Miometrio (músculo)" s={1.2} o={lin(f, [22, 30], [0, 1])} /></Stage>;
};
const P7: React.FC = () => { // para soltar su capa interna.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 56], [1.02, 1.16])}><FondoTejido /><UteroReal x={540} y={1060} s={1.35} aprieta={0.6} capa={ip(f, [4, 50], [1, 0.25], L)} cae={lin(f, [4, 12], [0, 1])} ojos="cerrados" boca="plana" /></Cam><Callout x={440} y={900} tx={640} ty={1600} t="Endometrio" s={1.4} o={lin(f, [8, 16], [0, 1])} /></Stage>;
};
const P8: React.FC = () => { // De ahí vienen los cólicos.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 50], [1.1, 1.3])} r={Math.sin(f / 5) * 1.2}><Recamara camaY={1360}><Persona r={XPIJ} x={540} y={1120} s={1.05} inclina={Math.sin(f / 5) * 5} cabeza={{ boca: 'dientes', cejas: 'preocupado', dormido: f % 40 > 20, sudor: 1 }} {...panza} /></Recamara>{[[250, 1330, -30], [830, 1330, 30], [540, 1520, 0]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} s={0.9 + 0.2 * Math.sin(f / 2 + i)} r={r} />)}</Cam></Stage>;
};
/** Edificio por dentro: dos departamentos pared con pared */
const Depas: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2700} fill="#2a3a66" />{Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-200 + rnd(i) * 1500} cy={rnd(i + 5) * 640} r={2 + rnd(i + 2) * 4} fill="#fff" opacity={0.7} />)}
    <path d="M-20,620 L540,480 L1100,620 Z" fill="#8a3a4a" {...P} strokeWidth={9} /><rect x={20} y={620} width={1040} height={960} fill="#c87a5a" {...P} strokeWidth={10} />
    {[[50, '#ffb0c0', '#ff9ab0'], [555, '#ffe0a0', '#ffd080']].map(([x, a, b], i) => <g key={i}><rect x={x as number} y={660} width={475} height={880} fill={a as string} {...P} strokeWidth={8} />{Array.from({ length: 6 }).map((_, k) => <rect key={k} x={(x as number) + 14 + k * 78} y={666} width={36} height={700} fill={b as string} />)}<rect x={x as number} y={1370} width={475} height={170} fill={i ? '#a8703a' : '#8a4a6a'} {...P} /><rect x={(x as number) + 200} y={690} width={80} height={14} fill={INK} /><path d={`M${(x as number) + 190},704 L${(x as number) + 290},704 L${(x as number) + 268},750 L${(x as number) + 212},750 Z`} fill="#ffd23f" {...P} /></g>)}
    <g transform={`translate(792,1130) scale(0.9)`}><Intestino ojos={f > 34 ? 'susto' : 'feliz'} /></g>
    <UteroReal x={288} y={1160} s={0.62} ojos="enojo" boca="grande" aprieta={0.8} />
    <rect x={528} y={640} width={28} height={920} fill="#8a4a3a" {...P} />
    <rect x={-400} y={1580} width={1880} height={900} fill="#3a4a5a" {...P} />
  </g>
);
const P9: React.FC = () => { // El problema es que el intestino vive al lado,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 34, 70], [430, 430, 540])} cy={1070} s={ip(f, [0, 20], [0.95, 1.01])}><Depas f={f} /><Ondas x={440} y={1080} s={0.9} /></Cam>{f > 36 && <Flechota x={700} y={660} s={1.1 * pop(f, 36)} />}</Stage>;
};
const Puerta: React.FC<{ x: number; c: string; abre?: number; children: React.ReactNode; dentro?: React.ReactNode }> = ({ x, c, abre = 0, children, dentro }) => (
  <g transform={`translate(${x},1120)`}><rect x={-190} y={-430} width={380} height={860} rx={12} fill="#6a3a2a" {...P} strokeWidth={9} /><rect x={-164} y={-404} width={328} height={834} fill="#2a1420" /><g transform="translate(0,20)">{dentro}</g><g transform={`translate(-164,0) scale(${1 - abre * 0.72},1) translate(164,0)`}><rect x={-164} y={-404} width={328} height={834} fill={c} {...P} strokeWidth={8} />{[60, -350].map((y) => <rect key={y} x={-124} y={y} width={248} height={320} rx={10} fill="#fff" fillOpacity={0.14} stroke={INK} strokeWidth={5} />)}<circle cx={124} cy={26} r={20} fill="#ffd23f" {...P} strokeWidth={5} /><circle cy={-200} r={100} fill="#fff4e0" {...P} />{children}</g></g>
);
const P10: React.FC = () => { // y las mensajeras se equivocan de puerta.
  const f = useCurrentFrame();
  const px = ip(f, [0, 26], [60, 600]);
  return (
    <Stage bokeh={false}><Cam cx={ip(f, [0, 40, 60], [500, 580, 720])} cy={1080} s={ip(f, [0, 40, 60], [1, 1.06, 1.3])}>
      <DefsV /><rect x={-400} y={-300} width={1880} height={2000} fill="#5a7a8a" />{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 120} y={-300} width={56} height={1900} fill="#648696" />)}<rect x={-400} y={1550} width={1880} height={900} fill="#8a3a4a" {...P} /><path d="M-400,1640 L1480,1640 M-400,1760 L1480,1760" stroke="#ffd23f" strokeWidth={14} strokeDasharray="60 40" />
      <Puerta x={270} c="#e85a78"><g transform="translate(0,-196)"><UteroReal x={0} y={0} s={0.27} cara={false} /></g></Puerta>
      <Puerta x={800} c="#e8a03a" abre={ip(f, [36, 48], [0, 1])} dentro={f > 34 ? <g transform="scale(0.68)"><Intestino ojos="susto" /></g> : null}><g transform="translate(0,-200) scale(0.33)"><Intestino mueve={0} /></g></Puerta>
      {[0, 1, 2].map((k) => <Prosta key={k} x={px - k * 170} y={1450 + (k % 2) * 40} s={0.95} ojos="feliz" seed={k * 2} mega={k === 0 && f > 36 ? 1 : 0} />)}
    </Cam><Tache x={860} y={620} s={1.4 * pop(f, 32)} /></Stage>
  );
};
const P11: React.FC = () => { // Le gritan: ¡aprieta!
  const f = useCurrentFrame();
  const a = lin(f, [20, 28], [0, 1]);
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 40], [1000, 1080])} s={ip(f, [0, 22, 30], [1.02, 1.1, 1.28])}><DefsV /><ParedColon y0={640} aprieta={a} /><Prosta x={250} y={1010} s={0.85} r={0} mega={1} /><Prosta x={840} y={1010} s={0.85} mega={-1} seed={3} />{[380, 720].map((x) => <Ondas key={x} x={x} y={1060} r={90} s={0.6} />)}
    <g transform={`translate(540,${1235 + Math.sin(f * 2) * 5 * a})`}><Ojitos sep={60} r={42} tipo={f > 18 ? 'susto' : 'sueño'} piel="#e8505b" /><Boquita y={66} tipo={f > 18 ? 'o' : 'plana'} w={34} /></g></Cam><Callout x={300} y={1240} tx={340} ty={1600} t="Músculo del intestino" s={1.2} o={lin(f, [4, 12], [0, 1])} /></Stage>;
};
const P12: React.FC = () => { // Y él aprieta.
  const f = useCurrentFrame();
  return <Stage colores={['#e0604a', '#3a0a14']} bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 12, 40], [1, 1.3, 1.36])}><Colon y={1080} onda={ip(f, [0, 38], [0.28, 0.5], L)} bolo={ip(f, [4, 38], [0.46, 0.68], L)} prisa={0.6} /></Cam>{[720, 1440].map((y, i) => <Flechota key={y} x={540} y={y} r={i ? 180 : 0} s={1.1} c="#ffb04a" />)}<Callout x={660} y={850} tx={680} ty={560} t="Contracción" s={1.4} o={lin(f, [4, 12], [0, 1])} /></Stage>;
};
const P13: React.FC = () => { // Todo avanza más rápido…
  const f = useCurrentFrame();
  return <Stage colores={['#3fa0e0', '#0a1a40']} bokeh={false}><Cam cx={540} cy={1060} s={1.03}><Colon y={1230} onda={((f * 1.6) % 46) / 46} bolo={((f * 1.6 + 6) % 52) / 46} prisa={1} doble /><Velocimetro x={540} y={790} s={1.15} v={0.1 + ip(f, [4, 26], [0, 0.82]) + Math.sin(f) * 0.02} /></Cam></Stage>;
};
const P14: React.FC = () => { // y sale más suelto.
  const f = useCurrentFrame();
  return <Stage colores={['#3f8ae0', '#0a1440']} bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 58], [1, 1.12])}><Colon y={1130} onda={-0.5} bolo={ip(f, [0, 58], [0.3, 0.62], L)} agua={1} absorbe={0.2} prisa={1} aguado={lin(f, [6, 22], [0, 1])} /></Cam><Callout x={860} y={790} tx={720} ty={620} t="Capilar" s={1.2} o={lin(f, [6, 14], [0, 1])} /><Callout x={300} y={1290} tx={360} ty={1540} t="Agua sin absorber" s={1.4} o={lin(f, [14, 22], [0, 1])} /></Stage>;
};
const P15: React.FC = () => { // En un estudio,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 28], [1.05, 1.18])}><Laboratorio><Persona r={REPARTO.ramiro} x={540} y={1100} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-250, 200], m: [-90, 230], mano: 'abierta' }} brazoD={{ e: [270, 130], m: [270, -90], mano: 'señala' }} /><g transform="translate(440,1330) rotate(-8)"><rect x={-110} y={-130} width={220} height={270} rx={16} fill="#c87a3a" {...P} /><rect x={-92} y={-104} width={184} height={226} fill="#fff" {...P} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-70} y={-76 + k * 46} width={140 - k * 22} height={18} rx={9} fill={k % 2 ? '#ff8ab0' : '#6ec8ff'} />)}</g></Laboratorio></Cam></Stage>;
};
const P16: React.FC = () => { // veintiocho de cada cien mujeres tuvieron diarrea durante su regla.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><g transform={`translate(540,1000) scale(${ip(f, [0, 120], [1.08, 1.16])}) translate(-540,-1000)`}><Cifra x={540} y={690} texto="28 %" s={0.95 * pop(f, 12)} /><rect x={215} y={770} width={650} height={660} rx={40} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeOpacity={0.4} strokeWidth={4} /><Cien x={261} y={821} n={28} t={lin(f, [4, 48], [0, 1])} /></g><Callout x={420} y={1500} tx={440} ty={1600} t="156 mujeres sanas" s={1.3} o={lin(f, [40, 50], [0, 1])} /></LaminaDoc>;
};
const P17: React.FC = () => { // A otras les pasa al revés:
  const f = useCurrentFrame();
  const cx = ip(f, [0, 24], [300, 0]);
  return (
    <Stage bokeh={false}>
      <g><rect width={1080} height={1920} fill="#2f8ad0" /><Inodoro x={150} y={1450} s={0.6} /><g transform={`translate(${Math.sin(f / 2) * 8},0)`}><Pers r={XPIJ} x={300} y={1040} s={0.72} inclina={-10} mov={rebote(f, 2.6, 0.9)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [-1, 0] }} {...panza} /></g></g>
      <g transform={`translate(${cx},0)`}><path d="M590,-10 L1100,-10 L1100,1930 L490,1930 Z" fill="#8a4ab8" {...P} strokeWidth={12} />
        <path d="M640,1590 L1100,1590 L1100,1930 L510,1930 Z" fill="#5a2a88" /><Pers r={REPARTO.mariana} x={800} y={1040} s={0.72} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.35, mira: [0, -0.6] }} {...pose('cruzados', f)} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M1080,${480 + k * 50} Q${1010 - k * 16},${540 + k * 20} ${960 - k * 30},470`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.8} />)}<path d="M1080,470 L930,640" stroke="#fff" strokeWidth={5} opacity={0.8} /></g>
      <Flechota x={545} y={620} r={-90} s={1.05 * pop(f, 16)} />
    </Stage>
  );
};
const PRO = '#9a7ae8';
const P18: React.FC = () => { // días antes, la progesterona
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><g transform={`translate(540,1000) scale(${ip(f, [0, 48], [1, 1.05])}) translate(-540,-1000)`}><rect x={70} y={640} width={940} height={900} rx={50} fill="#000" opacity={0.3} transform="translate(10,16)" /><rect x={70} y={640} width={940} height={900} rx={50} fill="#fff7ea" {...P} strokeWidth={9} /><CurvasCiclo x={190} y={1380} w={750} h={600} t={lin(f, [0, 26], [0.02, 1])} dia={f > 24 ? 21 : -1} />
    <g transform={`translate(895,1060) scale(${0.8 * pop(f, 18)})`}><Hormona x={0} y={0} s={1} c={PRO} acc="corona" ojos="feliz" baila={0.6} /></g></g></LaminaDoc>;
};
const P19: React.FC = () => { // relaja el intestino
  const f = useCurrentFrame();
  const sw = Math.sin(f / 9) * 4;
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 40], [1.02, 1.14])}><Playa>
    {[60, 1020].map((x, i) => <g key={x}><Tubo d={`M${x + (i ? 30 : -30)},1580 Q${x + (i ? -20 : 20)},1100 ${x},720`} w={64} c="#a8703a" />{[-80, -40, 0, 40, 80].map((r) => <path key={r} d="M0,0 Q-50,-130 0,-270 Q50,-130 0,0 Z" transform={`translate(${x},710) rotate(${r + sw})`} fill="#3aa85a" {...P} />)}</g>)}
    <g transform={`rotate(${sw},540,800)`}><g transform="translate(540,1080) scale(1.05)"><Intestino ojos="cerrados" mueve={0.3} /></g><path d="M70,1130 Q540,1560 1010,1130 Q960,1480 540,1500 Q120,1480 70,1130 Z" fill="#ff8a3a" {...P} strokeWidth={8} />{[250, 400, 550, 700, 830].map((x) => <path key={x} d={`M${x},${1300 + Math.abs(x - 540) * -0.3 + 60} l14,90`} stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" />)}</g>
    <Hormona x={890} y={840} s={0.85} c={PRO} acc="corona" ojos="feliz" /><g transform={`translate(800,900) rotate(${-60 + Math.sin(f / 3) * 22})`}><path d="M0,0 Q-50,-120 0,-230 Q50,-120 0,0 Z" fill="#4cba6a" {...P} /></g><Zzz x={620} y={820} s={1.2} /></Playa></Cam></Stage>;
};
const P20: React.FC = () => { // y las estriñe.
  const f = useCurrentFrame();
  return <Stage colores={['#7a5ad0', '#160a34']} bokeh={false}><Cam cx={540} cy={1080} s={1.1}><Colon y={1130} onda={-0.5} bolo={0.49} agua={1} absorbe={1} /><Zzz x={620} y={1010} s={1.3} /></Cam>
    <g transform={`translate(890,1530) scale(${pop(f, 3)})`}><rect x={-46} y={-190} width={92} height={230} rx={30} fill="#2a2a3a" {...P} strokeWidth={8} />{['#ff3a4a', '#5a4a1a', '#1a4a2a'].map((c, i) => <circle key={c} cx={0} cy={-148 + i * 70} r={27} fill={c} stroke={INK} strokeWidth={5} />)}</g><Callout x={420} y={1130} tx={400} ty={1530} t="Atorado" s={1.5} /></Stage>;
};
const P21: React.FC = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={980} s={ip(f, [0, 28], [1.12, 1.28])}><Cocina><Persona r={XIME} x={540} y={1110} s={1} mov={susto(f, 3)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -0.6] }} {...pose('encoge', f)} /></Cocina></Cam></Stage>;
};
const P22: React.FC = () => { // Agua,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={560} cy={1010} s={1.18}><Parque><Pers r={XIME} x={500} y={1120} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.6, 0.3] }} brazoD={{ e: [270, 200], m: [250, 20], mano: 'puño' }} /></Parque><g transform="translate(752,1130)"><path d="M-62,-150 L62,-150 L48,90 L-48,90 Z" fill="#e8faff" {...P} strokeWidth={8} /><path d={`M-56,-90 Q-28,${-104 + Math.sin(f / 3) * 8} 0,-90 T56,-90 L44,80 L-44,80 Z`} fill="#4ab8f0" /><path d="M-40,-126 L-32,50" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} /><circle cx={2} cy={0} r={30} fill={XIME.piel} {...P} /></g><Gotita x={880} y={930 + Math.sin(f / 3) * 14} s={0.95 * pop(f, 1)} c="#6ec8ff" /></Cam></Stage>;
};
const P23: React.FC = () => { // comida ligera
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1110} s={ip(f, [0, 28], [1.15, 1.3])}><Comedor><Persona r={XIME} x={540} y={1010} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 1] }} /></Comedor>
    <g transform="translate(480,1270)">{[-50, 10, 70].map((x, i) => <path key={x} d={`M${x},-110 q-16,-28 0,-56 q16,-28 0,-56`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" transform={`translate(0,${Math.sin(f / 5 + i) * 8})`} />)}<ellipse cy={50} rx={230} ry={24} fill="#000" opacity={0.3} /><path d="M-200,-60 Q-190,50 -70,54 L70,54 Q190,50 200,-60 Z" fill="#fff" {...P} strokeWidth={8} /><ellipse cy={-60} rx={200} ry={42} fill="#ffc84a" {...P} strokeWidth={8} />{[[-90, -62], [-20, -48], [60, -70], [110, -54]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={17} fill={i % 2 ? '#ff8a3a' : '#4cba6a'} stroke={INK} strokeWidth={4} />)}<Ojitos y={0} sep={34} r={18} tipo="feliz" piel="#fff" /></g>
    <g transform="translate(800,1290) rotate(-14)"><path d="M-120,-50 Q-60,70 90,50 Q116,26 78,14 Q-24,6 -70,-74 Q-104,-92 -120,-50 Z" fill="#ffd84a" {...P} strokeWidth={8} /><path d="M-94,-36 Q-40,38 74,34" stroke="#c89a10" strokeWidth={7} fill="none" /></g></Cam></Stage>;
};
const P24: React.FC = () => { // y calor en la barriga.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 46], [1020, 1120])} s={ip(f, [0, 46], [1.05, 1.3])}><Sala><Sillon y={1160} c="#3f6fae" /><Persona r={XPIJ} x={540} y={1120} s={1} cabeza={{ boca: 'sonrisa', dormido: true, rubor: 1 }} brazosDelante={false} /><circle cx={540} cy={1380} r={190} fill="#ff8a3a" opacity={0.28 + 0.1 * Math.sin(f / 5)} /><BolsaCaliente x={540} y={1370} s={1.35} />{[-1, 1].map((k) => <circle key={k} cx={540 + k * 128} cy={1390} r={34} fill={XIME.piel} {...P} />)}</Sala></Cam></Stage>;
};
const P25: React.FC = () => { // Pero si hay sangre en la popó,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsX /><g transform={`translate(540,1140) scale(${1.25 * pop(f, 0)})`}><Inodoro x={0} y={0} cara /></g>
    <g transform={`translate(340,${1360}) scale(${1.15 * pop(f, 5)})`}><ellipse cy={104} rx={150} ry={20} fill="#000" opacity={0.3} /><path d="M-140,70 Q-150,10 -86,4 Q-96,-54 -34,-58 Q-30,-116 26,-128 Q24,-88 54,-58 Q104,-52 90,4 Q150,12 140,70 Q130,100 0,100 Q-130,100 -140,70 Z" fill="url(#nx-bolo)" {...P} strokeWidth={8} /><path d="M-86,6 Q0,26 90,6 M-34,-56 Q10,-42 52,-56" stroke="#4a2a10" strokeWidth={6} fill="none" /><Ojitos y={40} sep={38} r={24} tipo="susto" piel="#a8703a" /><Boquita y={78} tipo="o" w={18} /></g>
    <Gotita x={740} y={1370} s={1.35 * pop(f, 12)} c="#e8303a" ojos="susto" boca="triste" /><g transform={`translate(820,690) scale(${pop(f, 18) * (1 + 0.06 * Math.sin(f / 2))})`}><path d="M0,-120 L130,100 L-130,100 Z" fill="#ffd23f" stroke={INK} strokeWidth={16} strokeLinejoin="round" /><path d="M0,-50 L0,30" stroke={INK} strokeWidth={26} strokeLinecap="round" /><circle cy={70} r={14} fill={INK} /></g></LaminaDoc>;
};
const Termo: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-30} y={-220} width={60} height={300} rx={30} fill="#fff" {...P} strokeWidth={8} /><rect x={-11} y={-60 - 130 * t + 0} width={22} height={150 + 130 * t} fill="#e8303a" /><circle cy={110} r={54} fill="#e8303a" {...P} strokeWidth={8} /><circle cx={-16} cy={94} r={13} fill="#fff" opacity={0.8} />{[-170, -130, -90, -50].map((k) => <path key={k} d={`M12,${k} l18,0`} stroke={INK} strokeWidth={5} />)}</g>;
const P26: React.FC = () => { // fiebre o un dolor que te tumba,
  const f = useCurrentFrame();
  const c = f < 22 ? 0 : ip(f, [22, 36], [0, 1], (t) => t * t);
  return <Stage bokeh={false}><rect width={1080} height={1920} fill="#2a3a66" /><Cam cx={540} cy={1060} s={1.02}><Recamara camaY={1560}><g transform={`translate(0,${c * 150}) rotate(${c * 78},420,1540)`}><Persona r={XPIJ} x={470} y={1100} s={0.95} cabeza={{ boca: f < 22 ? 'ondulada' : 'abierta', cejas: 'preocupado', rubor: 1, sudor: 1, parpado: 0.3, dormido: f > 34 }} {...panza} /></g></Recamara>{f < 24 && <Termo x={880} y={1060} s={1.4 * pop(f, 0)} t={lin(f, [0, 12], [0, 1])} />}</Cam>{f > 33 && <Impacto x={760} y={1500} t={(f - 33) / 14} r={360} c="#fff6a0" />}{f > 30 && <RayoDolor x={300} y={860} s={1.6} />}</Stage>;
};
const P27: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 44], [1.04, 1.12])}><Consultorio><Pers r={REPARTO.doctora} x={760} y={1120} s={0.85} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} {...pose('pulgar', f)} /><Pers r={XIME} x={300} y={1140} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} /></Consultorio></Cam></Stage>;
};
const Taco: React.FC<{ x: number; y: number; s: number; r?: number; halo?: boolean }> = ({ x, y, s, r = 0, halo }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={112} rx={210} ry={24} fill="#000" opacity={0.3} />
    {[-140, -80, -20, 40, 100].map((a, i) => <circle key={a} cx={a} cy={-76 - Math.sin((i + 0.5) / 5 * Math.PI) * 62} r={46} fill={i % 2 ? '#8a4a2a' : '#4cba6a'} {...P} />)}{[-110, -40, 30, 90].map((a, i) => <circle key={a} cx={a} cy={-104 - Math.sin((i + 0.6) / 4 * Math.PI) * 50} r={15} fill={i % 2 ? '#fff' : '#ff4a3a'} stroke={INK} strokeWidth={4} />)}
    <path d="M-210,100 Q-200,-110 0,-116 Q200,-110 210,100 Q0,124 -210,100 Z" fill="#ffcf5a" {...P} strokeWidth={9} />{[[-120, 40], [-40, -70], [130, 20], [60, 70], [-150, 80]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={20} ry={12} fill="#d8962a" opacity={0.7} />)}<path d="M-160,-20 Q-120,-80 -60,-94" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} />
    <Ojitos y={-6} sep={54} r={36} tipo="feliz" piel="#ffcf5a" /><Boquita y={56} tipo="sonrisa" w={36} />{halo && <g><ellipse cy={-226} rx={92} ry={24} fill="none" stroke={INK} strokeWidth={26} /><ellipse cy={-226} rx={92} ry={24} fill="none" stroke="#ffe45a" strokeWidth={14} /></g>}</g>
);
const P28: React.FC = () => { // Así que no fueron los tacos.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 56], [1, 1.12])}><CalleNavidad><Pers r={XFIESTA} x={270} y={1030} s={0.85} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [1, 0.4], rubor: 1 }} brazoD={{ e: [270, 200], m: [330, 90], mano: 'abierta' }} />
    <rect x={430} y={1340} width={760} height={420} fill="#e8303f" {...P} strokeWidth={9} />{[0, 1, 2, 3].map((k) => <rect key={k} x={470 + k * 180} y={1350} width={84} height={400} fill="#fff4e0" />)}<rect x={400} y={1310} width={820} height={50} rx={12} fill="#a8703a" {...P} /><Taco x={740} y={1210 - Math.abs(Math.sin(f / 5)) * 16} s={1.1} halo /></CalleNavidad></Cam></Stage>;
};
const P29: React.FC = () => { // Fue tu útero,
  const f = useCurrentFrame();
  return <Stage colores={['#3a2a5a', '#08040e']} bokeh={false}><DefsV /><path d="M420,-20 L660,-20 L1040,1580 L40,1580 Z" fill="#fff6c0" opacity={0.2 + 0.03 * Math.sin(f)} /><ellipse cx={540} cy={1560} rx={500} ry={80} fill="#fff6c0" opacity={0.35} /><Cam cx={540} cy={1080} s={ip(f, [0, 8, 32], [0.9, 1.15, 1.2])}><UteroReal x={540} y={1100} s={1.25} ojos="susto" boca="plana" mira={[Math.sin(f / 4), 0]} /><Megafono x={840} y={1380} s={0.9} r={14} grita={false} /></Cam><Gota x={330} y={860 + (f % 24) * 3} s={2} /></Stage>;
};
const Vecino: React.FC<{ x: number; y: number; c: string; children: React.ReactNode; luz?: boolean }> = ({ x, y, c, children, luz = true }) => <g transform={`translate(${x},${y})`}><rect x={-190} y={-150} width={380} height={300} rx={14} fill={INK} /><rect x={-176} y={-136} width={352} height={272} rx={8} fill={luz ? c : '#1a2040'} />{children}<rect x={-206} y={140} width={412} height={30} rx={8} fill="#e8d8c0" {...P} /></g>;
const P30: React.FC = () => { // el vecino más escandaloso del edificio.
  const f = useCurrentFrame();
  const z = f < 78 ? ip(f, [0, 60], [1.04, 1.0]) : ip(f, [78, 98], [1.0, 1.3]);
  const cy = f < 78 ? 1060 : ip(f, [78, 98], [1060, 1200]);
  const T: React.FC<{ s: number; k: number; children: React.ReactNode }> = ({ s, k, children }) => <g transform={`translate(${Math.sin(f * 1.7 + k) * 5},0) scale(${s})`}>{children}</g>;
  return (
    <Stage bokeh={false}><Cam cx={540} cy={cy} s={z}><NocheNevada suelo={1640} muneco={false} farol={false}><DefsV />
      <rect x={60} y={500} width={960} height={1160} fill="#b85a4a" {...P} strokeWidth={10} />{Array.from({ length: 60 }).map((_, i) => <rect key={i} x={76 + (i * 137) % 900} y={520 + Math.floor(i / 6) * 112 + (i % 2) * 40} width={60} height={22} rx={4} fill="#a04a3c" />)}<rect x={30} y={470} width={1020} height={50} rx={10} fill="#e8d8c0" {...P} strokeWidth={8} />
      <Vecino x={290} y={700} c="#ffe08a"><T s={0.75} k={1}><Estomago ojos="enojo" boca="plana" /></T></Vecino><Vecino x={790} y={700} c="#a8e0ff"><T s={0.75} k={2}><Corazon bpm={130} ojos="susto" boca="o" /></T></Vecino>
      <Vecino x={290} y={1420} c="#c8f0a0"><g transform="translate(0,10)"><T s={0.52} k={3}><Intestino ojos="susto" /></T></g></Vecino><Vecino x={790} y={1420} c="#ffc0e0"><T s={0.72} k={4}><Cerebro ojos="enojo" boca="triste" /></T></Vecino>
      <rect x={170} y={870} width={740} height={390} rx={16} fill={INK} /><rect x={186} y={886} width={708} height={358} fill="#ffb0c0" />{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={230 + k * 124} cy={910} r={17} fill={['#ff4a5a', '#ffd23f', '#4ce07a', '#6ec8ff'][(k + Math.floor(f / 5)) % 4]} stroke={INK} strokeWidth={4} />)}
      <UteroReal x={450} y={1080} s={0.62} aprieta={0.8} ojos="feliz" boca="grande" /><Megafono x={690} y={1090} s={1} /><rect x={150} y={1230} width={780} height={34} rx={10} fill="#e8d8c0" {...P} />
      <Ondas x={150} y={1060} r={180} s={0.9} /></NocheNevada>
      {f > 70 && <Persona r={XFIESTA} x={540} y={ip(f, [70, 92], [2300, 1480])} s={0.72} cabeza={{ boca: f > 112 ? 'grande' : 'plana', cejas: f > 112 ? 'picaro' : 'cansado', parpado: f > 112 ? 0 : 0.3, ojoGuino: f > 114 && f < 134 }} brazoI={{ e: [-300, -20], m: [-172, -190], mano: 'puño' }} brazoD={{ e: [300, -20], m: [172, -190], mano: 'puño' }} />}
    </Cam></Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [63, P2, 'zoom'], [112, P3, 'empuje'], [178, P4, 'barrido'], [202, P5, 'zoom'], [271, P6, 'barrido'], [331, P7, 'zoom'], [388, P8, 'destello'], [442, P9, 'iris'], [517, P10, 'barrido'],
  [586, P11, 'zoom'], [636, P12, 'zoom'], [677, P13, 'barrido'], [732, P14, 'fundido'], [790, P15, 'barrido'], [818, P16, 'zoom'], [940, P17, 'empuje'], [993, P18, 'fundido'], [1042, P19, 'iris'], [1080, P20, 'zoom'],
  [1116, P21, 'destello'], [1145, P22, 'destello'], [1162, P23, 'barrido'], [1188, P24, 'empuje'], [1236, P25, 'zoom'], [1284, P26, 'barrido'], [1344, P27, 'fundido'], [1388, P28, 'iris'], [1446, P29, 'destello'], [1478, P30, 'zoom'],
];
const CLAVES = ['baño?', 'grita…', 'intestino', 'prostaglandinas:', 'apretar', 'cólicos.', 'lado,', 'puerta.', '¡aprieta!', 'rápido…', 'suelto.', 'veintiocho', 'diarrea', 'revés:', 'progesterona', 'estriñe.', 'Agua,', 'calor', 'sangre', 'médico.', 'tacos.', 'útero,', 'escandaloso'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
