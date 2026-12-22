/**
 * ¿Qué son las manchitas blancas de las uñas? (2026-12-22, pedido del usuario).
 * Protagonista: Leo. Con Doña Rosa (abuela), Ximena, Ana, la Dra. Lupe y el Dr. Ramiro.
 * Ciencia: leuconiquia punteada; golpe en la matriz → queratina mal armada y aire que refleja la luz (ver fuentes.md).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, mix, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon, CalleNavidad } from '../../lib/Invierno';
import { Parque, Lab3D, RayoDolor } from '../../lib/Escenas2';
import { Cocina, Oficina } from '../../lib/Lugares';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Calle } from '../../lib/Vista';
import { BurbujaSueno } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Tubo, Flechota, HojaCal, Tarj, Pers } from '../../lib/Piezas';
import { DedoArriba, DedoCorte, Celu, FabricaUna, Mancha, puntoUna } from '../../lib/Una';
import tiempos from './tiempos.json';

export const TOTAL = 2284;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const LEO: Rasgos = { ...REPARTO.leo, ropa: 'navideno', color: '#2f9a5a', colorS: '#1f7a44', color2: '#fff4e0', extras: [] };
const Num: React.FC<{ x: number; y: number; t: string; s?: number; c?: string }> = ({ x, y, t, s = 60, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.16} paintOrder="stroke" strokeLinejoin="round">{t}</text>;

const Leche: React.FC<{ x: number; y: number; s?: number; ojos?: any; boca?: any }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa' }) => {
  const f = useCurrentFrame(); const o = Math.sin(f / 6) * 8;
  return <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={14} cy={236} rx={150} ry={26} fill="#000" opacity={0.25} /><path d="M-150,-220 L150,-220 L116,230 L-116,230 Z" fill="#cfeeff" fillOpacity={0.55} {...P} strokeWidth={9} /><path d={`M-138,${-140 + o} Q-60,${-160 - o} 0,${-140 + o} T138,${-140 - o} L112,218 L-112,218 Z`} fill="#fff" stroke="#c8d8e8" strokeWidth={5} /><path d="M-118,-190 L-96,170" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.9} /><Ojitos y={-10} sep={50} r={34} tipo={ojos} piel="#fff" /><Boquita y={66} tipo={boca} w={34} /></g>;
};
const Martillo: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-26} y={-30} width={52} height={480} rx={20} fill="#c87a3a" {...P} strokeWidth={8} /><path d="M-190,-130 L130,-130 Q200,-120 210,-60 L130,0 L-190,0 Z" fill="#8a98ac" {...P} strokeWidth={9} /><rect x={-214} y={-146} width={46} height={162} rx={12} fill="#c8ccd8" {...P} strokeWidth={8} /><path d="M-150,-106 L90,-106" stroke="#fff" strokeOpacity={0.7} strokeWidth={14} strokeLinecap="round" /></g>;
/** Coche de lado con la puerta abierta (0-1) */
const Coche: React.FC<{ abre: number }> = ({ abre }) => (
  <g transform="translate(640,1200)"><ellipse cy={262} rx={620} ry={40} fill="#000" opacity={0.3} />
    <path d="M-560,60 Q-540,-60 -380,-80 L-260,-280 Q-240,-310 -190,-310 L240,-310 Q290,-310 320,-270 L440,-80 Q600,-60 610,60 L610,190 L-560,190 Z" fill="#e8453a" {...P} strokeWidth={10} />
    <path d="M-330,-90 L-220,-266 L-30,-266 L-30,-90 Z M20,-266 L230,-266 L370,-90 L20,-90 Z" fill="#bfe8ff" {...P} strokeWidth={8} />
    {[-340, 400].map((x) => <g key={x}><circle cx={x} cy={190} r={92} fill="#2a2a34" {...P} strokeWidth={9} /><circle cx={x} cy={190} r={42} fill="#c8ccd8" {...P} /></g>)}
    <rect x={-240} y={-80} width={240} height={262} fill="#4a1a1a" {...P} />
    <g transform={`translate(0,0) skewY(${abre * 14}) scale(${1 - abre * 0.45 + 0},1)`}><path d="M0,-90 L0,184 L-250,184 L-250,-90 Z" fill="#ff5a4a" {...P} strokeWidth={10} /><path d="M0,-90 L0,-270 L-190,-270 L-250,-90 Z" fill="#bfe8ff" fillOpacity={0.8} {...P} strokeWidth={9} /><rect x={-220} y={-40} width={70} height={24} rx={12} fill="#fff" {...P} strokeWidth={5} /></g></g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Qué son esas manchitas blancas que te salen en las uñas?
  const f = useCurrentFrame();
  if (f < 42) { const c = camViaje(f, [[0, 540, 990, 1.05], [16, 540, 980, 1.15], [42, 760, 880, 7]]);
    return <Stage bokeh={false}><Cam {...c}><Sala><Sillon y={1180} c="#3f6fae" /><Persona r={LEO} x={500} y={1180} s={1.08} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.2] }} brazoD={{ e: [280, 90], m: [245, -230], mano: 'abierta' }} /></Sala></Cam><rect width={1080} height={1920} fill="#ffd8c0" opacity={lin(f, [34, 42], [0, 1])} /></Stage>; }
  const g = f - 42;
  return <Stage colores={['#3a8a8a', '#0a2a30']}><Cam cx={540} cy={ip(g, [0, 50], [820, 900])} s={ip(g, [0, 20], [2.4, 1.15])}><DedoArriba>{[[600, 740, 1.1], [490, 850, 0.8], [640, 890, 0.6]].map(([x, y, s], i) => <Mancha key={i} x={x} y={y} s={s * pop(g, 6 + i * 6)} />)}</DedoArriba></Cam><Impacto x={600} y={800} t={g / 16} r={420} c="#fff6a0" /><rect width={1080} height={1920} fill="#ffd8c0" opacity={lin(g, [0, 6], [1, 0])} /></Stage>;
};
const P2: React.FC = () => { // No es falta de calcio:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Leche x={540} y={1050} s={1.45 * pop(f, 0)} ojos={f > 14 ? 'susto' : 'feliz'} boca={f > 14 ? 'o' : 'sonrisa'} /><Num x={830} y={720} t="Ca" s={150} c="#ffd23f" /><Tache x={540} y={1040} s={3.2 * pop(f, 16)} /></LaminaDoc>;
};
const P3: React.FC = () => { // casi siempre es un golpe
  const f = useCurrentFrame(); const g = f > 16;
  return <Stage fondo="calor"><Cam cx={540} cy={960} s={ip(f, [0, 14, 20], [0.85, 0.9, 1])} r={g ? Math.sin(f * 2) * Math.exp(-(f - 16) / 6) * 4 : 0}><DedoArriba hinchado={g ? 1 : 0} /></Cam><Martillo x={ip(f, [0, 16], [980, 700], L)} y={ip(f, [0, 16], [640, 880], L)} r={ip(f, [0, 8, 16], [40, 60, -18], L)} s={0.95} />{g && <Impacto x={540} y={840} t={(f - 16) / 14} r={520} c="#fff6a0" />}{g && [[230, 700], [860, 1200], [250, 1230]].map(([x, y], i) => <RayoDolor key={i} x={x} y={y} s={1.5} r={i * 40 - 30} />)}</Stage>;
};
const P4: React.FC = () => { // que ya ni recuerdas.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 46], [1.02, 1.12])}><Recamara hora={0.6} camaY={1330}><Pers r={{ ...LEO, ropa: 'sudadera', color: '#2fb5a6', colorS: '#21948a' }} x={480} y={1190} s={1} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.7, -1] }} {...pose('piensa', f)} /><BurbujaSueno x={770} y={640} s={0.95 * pop(f, 3)} desdeX={600} desdeY={860}><Num x={0} y={50} t="?" s={170} c="#ffd23f" /></BurbujaSueno></Recamara></Cam></Stage>;
};
const P5: React.FC = () => { // Tu abuela te ve la mano
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.08}><Cocina><Persona r={LEO} x={820} y={1120} s={0.82} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-250, 160], m: [-300, -30], mano: 'abierta' }} /><Persona r={REPARTO.abuela} x={280} y={1130} s={0.86} inclina={8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [220, 180], m: [250, 40], mano: 'señala' }} /></Cocina></Cam></Stage>;
};
const P6: React.FC = () => { // y te receta un vaso de leche.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 54], [1.05, 1.2])}><Cocina><Persona r={REPARTO.abuela} x={400} y={1130} s={1} mov={rebote(f, 1.2, 0.4)} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [1, 0] }} brazoD={{ e: [250, 170], m: [310, 110], mano: 'puño' }} /><Leche x={770} y={1160} s={0.8 * pop(f, 2)} /></Cocina></Cam></Stage>;
};
const P7: React.FC = () => { // Pero los estudios
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.1}><Lab3D><Pers r={REPARTO.doctora} x={540} y={1130} s={0.95} mov={rebote(f, 0.8, 0.3)} cabeza={{ boca: 'plana', cejas: 'arriba' }} brazoI={{ e: [-250, 200], m: [-90, 250] }} brazoD={{ e: [270, 130], m: [270, -90], mano: 'señala' }} /></Lab3D></Cam></Stage>;
};
const P8: React.FC = () => { // no encontraron esa relación.
  const f = useCurrentFrame(); const k = ip(f, [16, 26], [0, 1]);
  return <LaminaDoc tono="noche"><Tubo d={`M540,880 L540,${1010 - k * 70}`} w={34} c="#ffd23f" /><Tubo d={`M540,1180 L540,${1040 + k * 70}`} w={34} c="#ffd23f" /><Tarj x={540} y={700} s={1.05 * pop(f, 0)} c="#c8ecff"><Leche x={0} y={10} s={0.62} ojos="normal" boca="plana" /></Tarj><Tarj x={540} y={1370} s={1.05 * pop(f, 6)} c="#ffd0d0"><Mancha x={0} y={10} s={2.1} ojos="normal" /></Tarj><Tache x={540} y={1026} s={1.7 * pop(f, 20)} /></LaminaDoc>;
};
const P9: React.FC = () => { // La verdad está escondida bajo la piel,
  const f = useCurrentFrame();
  return <Stage colores={['#5a4a9a', '#140a30']}><Cam cx={540} cy={ip(f, [0, 60], [900, 960])} s={ip(f, [0, 60], [1, 1.15])}><DedoArriba raiz={ip(f, [20, 46], [0, 1])}><Mancha x={590} y={760} s={0.9} /></DedoArriba></Cam></Stage>;
};
const P10: React.FC = () => { // en la raíz de la uña.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Cam cx={ip(f, [0, 46], [560, 620])} cy={1010} s={ip(f, [0, 46], [0.92, 1.1])}><DedoCorte late={0.5} /></Cam><Callout x={ip(f, [0, 46], [290, 190])} y={870} tx={330} ty={620} t="Uña" s={1.4} o={lin(f, [4, 12], [0, 1])} /><Callout x={810} y={960} tx={720} ty={640} t="Raíz" s={1.5} o={lin(f, [14, 22], [0, 1])} /></LaminaDoc>;
};
const P11: React.FC = () => { // Ahí trabaja la matriz:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Cam cx={ip(f, [0, 24], [620, 830])} cy={1010} s={ip(f, [0, 24, 55], [1.1, 2, 2.2])}><DedoCorte late={1} /></Cam><Impacto x={560} y={1020} t={(f - 18) / 16} r={400} c="#e0c8ff" /><Callout x={650} y={1130} tx={560} ty={1540} t="Matriz" s={1.7} o={lin(f, [16, 24], [0, 1])} /></LaminaDoc>;
};
const P12: React.FC = () => { // una fábrica que hace uña todo el día.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 80], [600, 500])} cy={1010} s={ip(f, [0, 80], [1.05, 1])}><FabricaUna /><Reloj x={230} y={800} r={150} hora={f / 7} ojos="feliz" /></Cam></Stage>;
};
const Taller: React.FC<{ children: React.ReactNode }> = ({ children }) => <Stage colores={['#8a5ab8', '#2a1040']}>{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-60 + k * 250} y={440} width={200} height={260} rx={20} fill="#fff" opacity={0.06} />)}<rect x={-20} y={1380} width={1120} height={60} rx={20} fill="#2a2a36" {...P} /><rect x={-20} y={1440} width={1120} height={600} fill="#4a2a6a" {...P} />{children}</Stage>;
const P13: React.FC = () => { // Sus obreras son células
  const f = useCurrentFrame();
  return <Taller>{[[250, 1000, 0], [540, 940, 6], [830, 1000, 12]].map(([x, y, d], i) => <Celu key={i} x={x} y={y + 240 - Math.abs(Math.sin(f / 5 + i)) * 50} s={0.84 * pop(f, d)} casco c={['#c8a0ff', '#ff9ac8', '#8ac8ff'][i]} boca="grande" />)}</Taller>;
};
const P14: React.FC = () => { // que se llenan de queratina,
  const f = useCurrentFrame(); const q = lin(f, [4, 32], [0, 1]);
  return <Taller><Tubo d="M540,380 L540,720" w={90} c="#8a98ac" />{[0, 1, 2].map((k) => <Tubo key={k} d={`M${505 + k * 35},${720 + ((f * 8 + k * 30) % 90)} q12,30 0,60`} w={14} c="#ffd23f" borde={8} />)}<Celu x={540} y={1130} s={1.7} quer={q} ojos={q > 0.7 ? 'feliz' : 'normal'} boca="o" /><Callout x={420} y={1240} tx={480} ty={1550} t="Queratina" s={1.6} o={lin(f, [10, 18], [0, 1])} /></Taller>;
};
const P15: React.FC = () => { // se aplastan
  const f = useCurrentFrame(); const k = ip(f, [4, 14], [0, 1]);
  return <Taller><g transform={`translate(0,${-300 + k * 320})`}><rect x={450} y={200} width={180} height={700} fill="#8a98ac" {...P} strokeWidth={9} /><rect x={130} y={900} width={820} height={130} rx={24} fill="#ff8a3a" {...P} strokeWidth={9} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${170 + i * 130},1026 l60,-120 l40,0 l-60,120 z`} fill={INK} opacity={0.7} />)}</g><Celu x={540} y={1130 + k * 90} s={1.45} plana={k} quer={1} ojos={k > 0.5 ? 'susto' : 'normal'} boca="o" /></Taller>;
};
const P16: React.FC = () => { // y pierden su núcleo.
  const f = useCurrentFrame(); const k = lin(f, [10, 34], [0, 1]);
  return <Taller><Celu x={540} y={1240} s={1.5} plana={1} quer={1} nucleo={0} ojos="feliz" clara={k * 0.6} /><g transform={`translate(${700 + k * 220},${1240 - Math.sin(k * Math.PI) * 560 - k * 100}) rotate(${k * 360}) scale(1.7)`}><circle r={46} fill="#6a3ac0" {...P} /><Ojitos y={-6} sep={17} r={12} tipo="susto" piel="#6a3ac0" /><Boquita y={18} tipo="o" w={12} /></g>{k > 0 && <Impacto x={700} y={1240} t={(f - 10) / 14} r={260} />}<Callout x={700 + k * 200} y={1160 - Math.sin(k * Math.PI) * 480 - k * 100} tx={420} ty={620} t="Núcleo" s={1.6} o={lin(f, [12, 18], [0, 1])} /></Taller>;
};
/** Capas de células planas. huecos = burbujas de aire entre ellas */
const Capas: React.FC<{ y0?: number; n?: number; huecos?: number; x0?: number; w?: number }> = ({ y0 = 860, n = 5, huecos = 0, x0 = 60, w = 960 }) => {
  const f = useCurrentFrame();
  return <g><rect x={x0 - 10} y={y0 - 20} width={w + 20} height={n * 84 + 30} rx={24} fill={mix('#ffe8e0', '#ffffff', huecos)} fillOpacity={0.5 + huecos * 0.3} {...P} strokeWidth={8} />{Array.from({ length: n }).map((_, r) => Array.from({ length: 4 }).map((_, c) => <rect key={r + '-' + c} x={x0 + 6 + c * (w / 4) - (r % 2) * 20 + 20} y={y0 + r * 84} width={w / 4 - 20} height={66} rx={30} fill="#fff" fillOpacity={0.35} stroke="#c87a80" strokeWidth={5} />))}
    {huecos > 0 && Array.from({ length: 9 }).map((_, i) => { const s = huecos * (0.8 + 0.12 * Math.sin(f / 6 + i)); return <g key={i} transform={`translate(${x0 + 110 + (i % 5) * 190 + (i > 4 ? 90 : 0)},${y0 + 110 + (i > 4 ? 170 : 0) + (i % 2) * 60}) scale(${s})`}><circle r={54} fill="#dff6ff" {...P} /><ellipse cx={-18} cy={-22} rx={14} ry={9} fill="#fff" /><Ojitos y={0} sep={18} r={12} tipo="feliz" piel="#dff6ff" /><Boquita y={22} tipo="sonrisa" w={11} /></g>; })}</g>;
};
const Luz: React.FC<{ x: number; y0: number; y1: number; rebota?: boolean; d?: number }> = ({ x, y0, y1, rebota = false, d = 0 }) => {
  const f = useCurrentFrame(); const p = ((f + d) % 26) / 26;
  const ye = y0 + (y1 - y0) * Math.min(1, p * 2), k = Math.max(0, p * 2 - 1);
  return <g><Tubo d={`M${x},${y0} L${x},${ye}`} w={16} c="#ffe27a" borde={8} />{rebota && k > 0 && <Tubo d={`M${x},${y1} L${x + (d % 2 ? -1 : 1) * k * 120},${y1 - k * 260}`} w={16} c="#fff" borde={8} />}</g>;
};
const P17: React.FC = () => { // Por eso la uña queda transparente,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><g transform={`translate(540,1000) scale(${ip(f, [0, 60], [1.15, 1])}) translate(-540,-1000)`}><rect x={-60} y={1330} width={1200} height={260} fill="#ff8a98" {...P} strokeWidth={8} />{[120, 330, 540, 750, 960].map((x) => <path key={x} d={`M${x - 60},1560 q0,-150 60,-150 q60,0 60,150`} stroke="#d8304a" strokeWidth={16} fill="none" strokeDasharray="26 10" strokeDashoffset={-f * 2} />)}{[160, 350, 540, 730, 920].map((x, i) => <Luz key={x} x={x} y0={560} y1={1380} d={i * 5} />)}<Capas y0={860} /></g></LaminaDoc>;
};
const P18: React.FC = () => { // como un vidrio,
  const f = useCurrentFrame(); const x = Math.sin(f / 6) * 200;
  return <Stage colores={['#6ab0d8', '#1a4a70']} bokeh={false}><Persona r={LEO} x={540} y={1190} s={1.1} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoD={{ e: [280, 60], m: [220 + x * 0.3, -110], mano: 'abierta' }} /><rect x={-20} y={1590} width={1120} height={400} fill="#2a5a80" {...P} /><rect x={90} y={460} width={900} height={1130} rx={24} fill="#dff6ff" fillOpacity={0.22} stroke="#c87a3a" strokeWidth={44} /><rect x={90} y={460} width={900} height={1130} rx={24} fill="none" stroke={INK} strokeWidth={6} /><path d="M160,520 L420,520 L160,1100 Z M520,520 L600,520 L160,1500 L160,1330 Z" fill="#fff" opacity={0.4} /></Stage>;
};
const P19: React.FC = () => { // y se ve el rosita de abajo.
  const f = useCurrentFrame();
  return <Stage colores={['#d86a8a', '#4a1028']}><Cam cx={540} cy={860} s={ip(f, [0, 60], [1.1, 1.45])}><DedoArriba vasos /></Cam><Callout x={650} y={940} tx={560} ty={1540} t="Lecho con sangre" s={1.4} o={lin(f, [10, 18], [0, 1])} /></Stage>;
};
const P20: React.FC = () => { // Pero si te machucas el dedo,
  const f = useCurrentFrame(); const c = f > 18;
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 16, 22], [0.95, 1, 1.15])} r={c ? Math.sin(f * 2) * Math.exp(-(f - 18) / 7) * 3 : 0}><Calle blur={2}><Coche abre={ip(f, [0, 8, 18], [0.7, 1, 0])} /><Pers r={LEO} x={230} y={1100} s={0.82} mov={susto(f, 19)} cabeza={c ? { boca: 'dientes', cejas: 'preocupado', dormido: true, rubor: 1 } : { boca: 'sonrisa', mira: [1, 0] }} brazoD={{ e: [160, 190], m: [205, 90], mano: 'puño' }} /></Calle></Cam>{c && <Impacto x={420} y={1150} t={(f - 18) / 16} r={460} c="#fff6a0" />}{c && <RayoDolor x={560} y={1010} s={1.8} r={20} />}</Stage>;
};
const P21: React.FC = () => { // te muerdes las uñas
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={990} s={1.25}><Oficina silla={false}><Persona r={REPARTO.ximena} x={480} y={1190} s={1.05} mov={rebote(f, 2.4, 0.25)} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [Math.sin(f / 4), 0], sudor: 1 }} brazoI={{ e: [-220, 200], m: [-40, -40 + Math.sin(f) * 5], mano: 'puño' }} brazoD={{ e: [220, 200], m: [40, -40 - Math.sin(f) * 5], mano: 'puño' }} />{[0, 1, 2].map((k) => { const p = ((f * 1.6 + k * 10) % 30) / 30; return <path key={k} d="M-20,0 Q0,-24 20,0 Q0,-8 -20,0 Z" fill="#fff" {...P} strokeWidth={4} transform={`translate(${480 + (k - 1) * 160 * p},${1100 + p * 200}) rotate(${p * 300}) scale(1.4)`} />; })}</Oficina></Cam></Stage>;
};
const P22: React.FC = () => { // o te empujan mucho la cutícula,
  const f = useCurrentFrame(); const e = Math.abs(Math.sin(f / 5));
  return <Stage colores={['#e87aa8', '#5a1838']}><Cam cx={540} cy={960} s={ip(f, [0, 60], [1, 1.25])}><DedoArriba piel="#f0c09a" pielS="#d8a07a" hinchado={e * 0.4} /><g transform={`translate(${590 + e * 10},${960 + e * 60}) rotate(28)`}><path d="M-22,0 L22,0 L30,-60 L30,-620 Q0,-650 -30,-620 L-30,-60 Z" fill="#ffd8a0" {...P} strokeWidth={8} /><path d="M-22,0 Q0,26 22,0 L26,-40 L-26,-40 Z" fill="#ff8a3a" {...P} /></g><Flechota x={300} y={1180} s={0.9} c="#ff5a4a" /></Cam><Callout x={420} y={1070} tx={400} ty={1580} t="Cutícula" s={1.5} o={lin(f, [8, 16], [0, 1])} /></Stage>;
};
const P23: React.FC = () => { // la fábrica se tambalea.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 52], [1, 1.15])} r={Math.sin(f / 2.4) * 1.6}><FabricaUna falla={1} /></Cam><rect width={1080} height={1920} fill="#ff2a2a" opacity={0.1 + 0.1 * Math.sin(f / 3)} /></Stage>;
};
const P24: React.FC = () => { // Unas células salen mal armadas
  const f = useCurrentFrame();
  return <Taller>{[0, 1, 2, 3].map((k) => { const x = 1240 - ((f * 7 + k * 380) % 1520); const m = k % 2 === 0; return <Celu key={k} x={x} y={m ? 1210 : 1300} s={m ? 0.95 : 0.9} plana={m ? 0.35 : 1} quer={m ? 0.5 : 1} nucleo={m ? 1 : 0} mala={m} ojos={m ? 'susto' : 'feliz'} boca={m ? 'triste' : 'sonrisa'} r={m ? Math.sin(f / 4) * 10 : 0} c={m ? '#ff9a8a' : '#c8a0ff'} />; })}<Tache x={540} y={740} s={1.7 * pop(f, 10)} /></Taller>;
};
const P25: React.FC = () => { // y dejan huequitos de aire.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><g transform={`translate(540,1080) scale(${ip(f, [0, 50], [1.5, 1.05])}) translate(-540,-1080)`}><Capas y0={860} huecos={pop(f, 5)} /></g><Callout x={720} y={1060} tx={620} ty={1500} t="Aire atrapado" s={1.6} o={lin(f, [14, 22], [0, 1])} /></LaminaDoc>;
};
const P26: React.FC = () => { // La luz rebota ahí…
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo">{[160, 350, 540, 730, 920].map((x, i) => <Luz key={x} x={x} y0={520} y1={920} rebota d={i * 5 + (i % 2)} />)}<Capas y0={920} huecos={1} /><rect x={-60} y={1390} width={1200} height={230} fill="#b85a68" {...P} strokeWidth={8} /><Impacto x={540} y={920} t={(f % 26) / 26} r={420} c="#fff6c0" /></LaminaDoc>;
};
const P27: React.FC = () => { // y tú ves blanco.
  const f = useCurrentFrame();
  return <Stage colores={['#3a8a8a', '#0a2a30']}><Cam cx={ip(f, [0, 20], [540, 580])} cy={ip(f, [0, 20], [900, 800])} s={ip(f, [0, 20, 52], [1.1, 1.9, 2])}><DedoArriba><Mancha x={580} y={800} s={1.6 * pop(f, 2)} boca="grande" /></DedoArriba></Cam><Impacto x={540} y={960} t={(f - 6) / 18} r={620} c="#fff" /></Stage>;
};
const P28: React.FC = () => { // Como una burbuja atrapada en el hielo.
  const f = useCurrentFrame(); const w = Math.sin(f / 9) * 14;
  return <Stage colores={['#2a7ac0', '#081c40']}><g transform={`translate(540,1040) rotate(${w * 0.25}) scale(${ip(f, [0, 70], [1, 1.12])})`}><ellipse cy={430} rx={440} ry={50} fill="#000" opacity={0.3} /><path d="M-340,-300 L300,-340 L390,-240 L370,360 L-280,390 L-380,270 Z" fill="#8adcff" fillOpacity={0.75} {...P} strokeWidth={10} /><path d="M-340,-300 L-270,-190 L390,-240 M-270,-190 L-280,390" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={12} strokeLinejoin="round" /><path d="M-200,-120 L-90,-130 L-200,120 Z" fill="#fff" opacity={0.55} />{[[-140, 210, 26], [240, -110, 34], [260, 220, 22], [180, 280, 16]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" fillOpacity={0.6} stroke="#fff" strokeWidth={5} />)}<g transform={`translate(${60 + w},${50 + Math.cos(f / 7) * 8})`}><circle r={150} fill="#fff" fillOpacity={0.9} {...P} strokeWidth={8} /><ellipse cx={-56} cy={-70} rx={36} ry={20} fill="#cfeeff" transform="rotate(-30,-56,-70)" /><Ojitos y={-10} sep={50} r={34} tipo="normal" piel="#fff" /><Boquita y={60} tipo="triste" w={30} /></g></g></Stage>;
};
const P29: React.FC = () => { // ¿Y por qué aparece de la nada?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 54], [1.02, 1.18])}><Parque><Pers r={{ ...LEO, ropa: 'camisa', color: '#ffb03a', colorS: '#e08a1a', color2: '#e8453a', manga: 'corta' }} x={480} y={1130} s={1} mov={susto(f, 10)} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [1, 0.2], parpadea: false }} brazoD={{ e: [280, 100], m: [260, -120], mano: 'abierta' }} /><g transform={`translate(860,860) scale(${pop(f, 12)})`}><circle r={170} fill="#8a5ae0" {...P} strokeWidth={9} /><Mancha x={0} y={6} s={2} ojos="feliz" boca="grande" /></g></Parque></Cam>{f > 10 && <Impacto x={870} y={820} t={(f - 10) / 16} r={320} c="#fff6a0" />}</Stage>;
};
const P30: React.FC = () => { // Porque la uña crece unos tres milímetros al mes:
  const f = useCurrentFrame(); const k = lin(f, [20, 74], [0, 1]);
  return <Stage colores={['#3a8a8a', '#0a2a30']}><Cam cx={600} cy={850} s={1.12}><DedoArriba><Mancha x={540} y={910 - k * 90} s={0.9} /></DedoArriba>
    <g transform="translate(850,560)"><rect x={0} y={0} width={150} height={460} rx={14} fill="#ffd23f" {...P} strokeWidth={8} />{Array.from({ length: 16 }).map((_, i) => <line key={i} x1={0} x2={i % 5 ? 46 : 80} y1={440 - i * 28} y2={440 - i * 28} stroke={INK} strokeWidth={6} />)}</g>
    <Tubo d={`M770,910 L770,${910 - k * 90 - 1}`} w={18} c="#a6ff3c" /></Cam><Num x={540} y={1560} t="≈ 3 mm al mes" s={120} c="#ffd23f" /></Stage>;
};
const P31: React.FC = () => { // la mancha se asoma semanas después del golpe.
  const f = useCurrentFrame(); const k = lin(f, [0, 72], [0.03, 0.42]);
  const c = camViaje(f, [[0, 760, 1000, 1.7], [80, 600, 990, 1.25]]);
  return <LaminaDoc tono="petroleo"><Cam {...c}><DedoCorte manchas={[k]} late={0.3} /></Cam>{[1, 2, 3, 4].map((n, i) => <HojaCal key={n} x={190 + i * 234} y={1500} s={0.72 * pop(f, i * 16)} c={['#e8453a', '#ff9a3c', '#3f7fe0', '#4cba6a'][i]}><Num x={0} y={34} t={String(n)} s={110} c="#ffd23f" /></HojaCal>)}</LaminaDoc>;
};
const P32: React.FC = () => { // No la raspes:
  const f = useCurrentFrame(); const x = Math.sin(f / 2) * 60;
  return <Stage fondo="calor"><Cam cx={540} cy={880} s={1.12}><DedoArriba><Mancha x={560} y={800} s={1.3} ojos="susto" boca="o" /></DedoArriba><g transform={`translate(${620 + x},760) rotate(-24)`}><rect x={-120} y={-44} width={620} height={88} rx={40} fill="#ff8ac0" {...P} strokeWidth={8} /><rect x={-100} y={-28} width={420} height={56} rx={26} fill="#c8a08a" />{Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-84 + i * 17} cy={(i % 3) * 14 - 14} r={4} fill="#7a5a48" />)}</g></Cam><Tache x={540} y={1360} s={2.2 * pop(f, 12)} /></Stage>;
};
const P33: React.FC = () => { // viaja sola hasta la punta,
  const f = useCurrentFrame(); const u = lin(f, [0, 46], [0.3, 0.93]); const [x, y] = puntoUna(u);
  return <LaminaDoc tono="ambar"><Cam cx={ip(f, [0, 48], [600, 480], L)} cy={950} s={1.25}><DedoCorte /><g transform={`translate(${x},${y - 70 - Math.abs(Math.sin(f / 3)) * 22})`}><rect x={56} y={-14} width={70} height={56} rx={10} fill="#c87a3a" {...P} strokeWidth={5} /><path d="M74,-14 q17,-26 34,0" fill="none" stroke={INK} strokeWidth={8} /><Mancha x={0} y={0} s={1.15} boca="grande" /></g></Cam><Flechota x={330} y={640} r={90} s={1.1} /></LaminaDoc>;
};
const P34: React.FC = () => { // y en unos seis a nueve meses,
  const f = useCurrentFrame();
  return <Stage fondo="verdoso">{[6, 7, 8, 9].map((n, i) => <HojaCal key={n} x={i % 2 ? 780 : 300} y={i < 2 ? 760 : 1240} s={1.45 * pop(f, i * 6)} r={i % 2 ? 4 : -4} c={['#e8453a', '#ff9a3c', '#3f7fe0', '#4cba6a'][i]}><Num x={0} y={46} t={String(n)} s={150} c="#ffd23f" /></HojaCal>)}</Stage>;
};
const P35: React.FC = () => { // la cortas y adiós.
  const f = useCurrentFrame(); const c = f > 16; const k = lin(f, [16, 44], [0, 1]);
  return <Stage colores={['#8a5ae0', '#1e0e48']}><Cam cx={540} cy={860} s={1.1}><DedoArriba />
    <g transform={`translate(${540 + k * 260},${585 + k * k * 700 - Math.sin(k * 3.1) * 260}) rotate(${k * 200})`}><path d="M-176,30 Q0,-50 176,30 Q0,-6 -176,30 Z" fill="#fffaf0" {...P} strokeWidth={7} /><Mancha x={0} y={-6} s={0.8} boca="grande" /></g>
    <g transform={`translate(${c ? 540 - k * 60 : 540},${ip(f, [0, 12], [380, 500]) - k * 60})`}><path d={`M-210,${c ? 40 : 10} Q0,${c ? 0 : -30} 210,${c ? 40 : 10} L200,-60 Q0,-110 -200,-60 Z`} fill="#c8ccd8" {...P} strokeWidth={8} /><path d={`M-40,-90 L40,-90 L${c ? 50 : 70},-460 L${c ? -30 : -10},-460 Z`} fill="#8a98ac" {...P} strokeWidth={8} /></g></Cam>{c && <Impacto x={540} y={700} t={(f - 16) / 14} r={360} c="#fff6a0" />}</Stage>;
};
const Mini: React.FC<{ x: number; y: number; s: number; children?: React.ReactNode; blanca?: number }> = ({ x, y, s, children, blanca = 0 }) => <g transform={`translate(${x},${y}) scale(${s}) translate(-540,-850)`}><path d="M300,1220 L300,700 Q320,440 540,430 Q760,440 780,700 L780,1220 Z" fill="#d9a273" {...P} strokeWidth={14} /><path d="M362,640 Q372,556 540,548 Q708,556 718,640 L724,900 Q716,1010 540,1022 Q364,1010 356,900 Z" fill={mix('#ffc4c4', '#fdfdf6', blanca)} {...P} strokeWidth={14} />{children}</g>;
const P36: React.FC = () => { // Eso sí: si toda la uña se pone blanca, se engruesa o se despega,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino">
    <Tarj x={ip(f, [70, 84], [540, 300])} y={ip(f, [70, 84], [1020, 740])} s={ip(f, [70, 84], [2, 1.08]) * pop(f, 6)} c="#c8ecff"><Mini x={0} y={10} s={0.42} blanca={lin(f, [40, 66], [0, 1])}><Ojitos x={540} y={780} sep={64} r={44} tipo="susto" piel="#fff" /></Mini></Tarj>
    <Tarj x={780} y={1040} s={1.08 * pop(f, 81)} c="#ffe8c0"><Mini x={0} y={10} s={0.42} blanca={0.3}><path d="M340,660 Q360,520 540,500 Q720,520 740,660 L748,920 Q730,1060 540,1076 Q350,1060 332,920 Z" fill="#e8c860" {...P} strokeWidth={16} />{[620, 720, 820, 920].map((y) => <path key={y} d={`M370,${y} Q540,${y - 40} 710,${y}`} fill="none" stroke="#a88a30" strokeWidth={14} />)}</Mini></Tarj>
    <Tarj x={300} y={1370} s={1.08 * pop(f, 104)} c="#e0d0ff"><Mini x={0} y={10} s={0.42} blanca={0}><path d="M362,640 Q372,556 540,548 Q708,556 718,640 L724,900 Q716,1010 540,1022 Q364,1010 356,900 Z" fill="#c84a5a" /><g transform={`rotate(${ip(f, [108, 120], [0, 20])},540,1010) translate(0,-20)`}><path d="M362,640 Q372,556 540,548 Q708,556 718,640 L724,900 Q716,1010 540,1022 Q364,1010 356,900 Z" fill="#ffe8e0" {...P} strokeWidth={14} /></g></Mini></Tarj></LaminaDoc>;
};
const P37: React.FC = () => { // ve al dermatólogo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.06}><Consultorio><Pers r={REPARTO.ramiro} x={770} y={1120} s={0.84} cabeza={{ boca: 'sonrisa', mira: [-1, 0.2] }} brazoI={{ e: [-240, 170], m: [-250, 0], mano: 'puño' }} /><Pers r={LEO} x={290} y={1140} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [220, 170], m: [230, -10], mano: 'abierta' }} /><g transform={`translate(540,${1080 + Math.sin(f / 6) * 8})`}><circle r={78} fill="#dff6ff" fillOpacity={0.65} {...P} strokeWidth={14} /><path d="M-40,-30 Q-20,-52 10,-50" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /></g></Consultorio></Cam></Stage>;
};
const P38: React.FC = () => { // Así que a tu uña no le falta leche…
  const f = useCurrentFrame();
  return <Stage colores={['#2a9a8a', '#08302c']}><Cam cx={ip(f, [0, 78], [540, 500])} cy={1000} s={ip(f, [0, 78], [0.95, 1.05])}>
    <g transform="translate(-170,120)"><DedoArriba><Ojitos x={540} y={780} sep={70} r={48} tipo="normal" mira={[1, 0]} piel="#ffdcdc" /><Boquita x={540} y={890} tipo={f > 50 ? 'sonrisa' : 'plana'} w={44} /></DedoArriba></g>
    <Leche x={ip(f, [6, 26], [1300, 840])} y={1140} s={0.95} ojos={f > 50 ? 'susto' : 'feliz'} boca={f > 50 ? 'triste' : 'sonrisa'} /><Tache x={850} y={800} s={1.5 * pop(f, 50)} /></Cam></Stage>;
};
const P39: React.FC = () => { // le sobró puerta del coche.
  const f = useCurrentFrame(); const c = f > 22;
  return <Stage bokeh={false}><Cam cx={ip(f, [22, 44], [540, 330])} cy={ip(f, [22, 44], [1000, 960])} s={ip(f, [0, 22, 44, 112], [0.96, 1, 1.35, 1.42])} r={c ? Math.sin(f * 2) * Math.exp(-(f - 22) / 7) * 3 : 0}><CalleNavidad suelo={1330}><Coche abre={ip(f, [0, 12, 22], [0.6, 1, 0])} /><Pers r={LEO} x={240} y={1080} s={0.84} mov={susto(f, 23)} cabeza={c ? { boca: f > 60 ? 'culpable' : 'dientes', cejas: 'preocupado', mira: [0, 0], sudor: 1, rubor: 1, ojoGuino: f > 70 && f < 92 } : { boca: 'sonrisa', mira: [1, 0] }} brazoD={c ? { e: [250, 120], m: [220, -110], mano: 'señala' } : { e: [160, 190], m: [205, 90], mano: 'puño' }} />
    {c && <g transform={`translate(426,${900 + Math.sin(f / 3) * 4}) scale(${0.9 + Math.abs(Math.sin(f / 4)) * 0.14})`}><circle r={74} fill="#ff4a3a" opacity={0.35} /><rect x={-34} y={-64} width={68} height={120} rx={34} fill="#ff6a5a" {...P} /><rect x={-20} y={-52} width={40} height={50} rx={16} fill="#ffdcdc" {...P} strokeWidth={4} /><circle cx={4} cy={-28} r={7} fill="#fff" /></g>}</CalleNavidad></Cam>{c && <Impacto x={420} y={1080} t={(f - 22) / 16} r={460} c="#fff6a0" />}{c && f < 60 && <Gota x={760} y={700 + f * 4} s={1.4} />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [99, P2, 'barrido'], [147, P3, 'destello'], [190, P4, 'fundido'], [238, P5, 'barrido'], [272, P6, 'zoom'], [327, P7, 'barrido'], [358, P8, 'empuje'], [418, P9, 'iris'], [497, P10, 'zoom'],
  [548, P11, 'fundido'], [603, P12, 'zoom'], [684, P13, 'empuje'], [737, P14, 'barrido'], [776, P15, 'barrido'], [800, P16, 'fundido'], [845, P17, 'zoom'], [905, P18, 'barrido'], [934, P19, 'iris'], [996, P20, 'destello'],
  [1043, P21, 'barrido'], [1074, P22, 'empuje'], [1135, P23, 'zoom'], [1190, P24, 'barrido'], [1247, P25, 'zoom'], [1301, P26, 'fundido'], [1352, P27, 'destello'], [1404, P28, 'iris'], [1481, P29, 'barrido'], [1536, P30, 'zoom'],
  [1632, P31, 'fundido'], [1723, P32, 'destello'], [1760, P33, 'barrido'], [1810, P34, 'empuje'], [1860, P35, 'zoom'], [1913, P36, 'fundido'], [2050, P37, 'barrido'], [2093, P38, 'iris'], [2172, P39, 'destello'],
];
const CLAVES = ['manchitas', 'calcio:', 'golpe', 'leche.', 'relación.', 'raíz', 'matriz:', 'fábrica', 'queratina,', 'aplastan', 'núcleo.', 'transparente,', 'rosita', 'machucas', 'muerdes', 'cutícula,', 'tambalea.', 'aire.', 'rebota', 'blanco.', 'burbuja', 'tres', 'semanas', 'raspes:', 'punta,', 'nueve', 'adiós.', 'toda', 'dermatólogo.', 'puerta'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
