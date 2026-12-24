/**
 * ¿Por qué te arde el pecho al acostarte después de la cena navideña? (2026-12-24, segunda tanda, de temporada). Protagonista: Don Chema. Con Doña Rosa, la Dra. Lupe y el Dr. Ramiro.
 * Ciencia: reflujo; esfínter esofágico inferior; dormir del lado izquierdo (Schuitenmaker 2022: 35 s vs. 90 s, 57 pacientes, medianas); esperar 3 h; dolor de pecho de alarma. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, CabezaPersona } from '../../lib/Reparto';
import { Consultorio, Posada, Sala, CalleNavidad } from '../../lib/Invierno';
import { Comedor, Recamara, Reloj, Plato } from '../../lib/Escenarios';
import { Laboratorio, Cocina } from '../../lib/Lugares';
import { Grasita } from '../../lib/Escenas2';
import { Cobija, Cifra } from '../../lib/Utileria';
import { Pulmones } from '../../lib/Cuerpo';
import { CorazonX, Hospital } from '../../lib/Mujeres';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Flama, Flechota } from '../../lib/Piezas';
import { Palomita, Tache } from '../../lib/Cancer';
import { DefsS, Copa } from '../../lib/Sidra';
import { DefsR, Acidito, EstEso, ParedMoco, Pavo, Tamal, Crono, CamaLado, Refri, Ambulancia } from '../../lib/Reflujo';
import tiempos from './tiempos.json';

export const TOTAL = 1392;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA: Rasgos = { ...REPARTO.abuelo, ropa: 'navideno', color: '#2f8a5a', colorS: '#1e6a42', color2: '#ffd23f', extras: [] };
const PIJ: Rasgos = { ...REPARTO.abuelo, lentes: false, color: '#6a9ae0', colorS: '#4a7ac0', color2: '#ffffff', extras: [] };
const ROSA: Rasgos = { ...REPARTO.abuela, ropa: 'navideno', color: '#d0283a', colorS: '#a01a2a', color2: '#fff4e0', extras: ['perlas'] };
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke">{t}</text>;
const Almohada: React.FC<{ y?: number }> = ({ y = 950 }) => <g><rect x={220} y={y - 150} width={640} height={320} rx={110} fill="#fff" {...P} strokeWidth={8} /><path d={`M290,${y - 80} Q350,${y - 120} 430,${y - 116}`} fill="none" stroke="#c8d4f0" strokeWidth={14} strokeLinecap="round" /></g>;
/** Chema acostado de perfil (cabeza sobre la almohada de CamaLado) */
const Acostado: React.FC<{ r?: Rasgos; cab?: React.ComponentProps<typeof CabezaPersona> extends infer X ? Partial<X> : never }> = ({ r = PIJ, cab = {} }) => <g><g transform="translate(320,1040) rotate(-74) scale(0.72)"><CabezaPersona r={r} boca="plana" dormido {...(cab as object)} /></g></g>;
const Cuarto: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-400} y={-300} width={1880} height={2600} fill="#2a3a6e" />{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-400 + i * 200} y={-300} width={100} height={1840} fill="#31437c" />)}<rect x={-400} y={1540} width={1880} height={900} fill="#5a3a2a" {...P} strokeWidth={10} /><rect x={640} y={520} width={300} height={320} rx={16} fill="#0e1638" {...P} strokeWidth={16} /><circle cx={830} cy={630} r={52} fill="#ffe8a0" {...P} /><circle cx={856} cy={616} r={44} fill="#0e1638" /><path d="M790,520 L790,840 M640,680 L940,680" stroke={INK} strokeWidth={12} />{children}</g>;

const P1: React.FC = () => { // ¿Por qué te arde el pecho
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={ip(f, [0, 10, 33], [960, 1010, 1070])} s={ip(f, [0, 10, 33], [1.35, 1.1, 1.36])}><Recamara tono={0.8} camaY={1300}><Almohada /><Persona r={CHEMA} x={540} y={1090} s={1.02} mov={susto(f, 0)} cabeza={{ boca: 'abierta', cejas: 'preocupado', sudor: 1, rubor: 1, parpadea: false, mira: [0, 0.7] }} brazoI={{ e: [-290, 200], m: [-130, 230], mano: 'abierta', rot: 50 }} brazoD={{ e: [290, 200], m: [130, 230], mano: 'abierta', rot: -50 }} /><circle cx={540} cy={1240} r={170} fill="#ff7a1a" opacity={0.5} filter="url(#rf-bl)" /><Flama x={540} y={1240} s={1.05 + 0.1 * Math.sin(f / 2)} /></Recamara></Cam></Stage>;
};
const P2: React.FC = () => { // al acostarte
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1080} s={ip(f, [0, 24], [1, 1.06])}><Cuarto><CamaLado c="#d0485a"><Acostado cab={{ boca: 'dientes', cejas: 'preocupado', dormido: false, sudor: 1, parpadea: false }} /></CamaLado><Flama x={560} y={980} s={0.95 + 0.1 * Math.sin(f / 2)} /></Cuarto></Cam></Stage>;
};
const P3: React.FC = () => { // después de la cena navideña?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><DefsS /><Cam cx={540} cy={1050} s={ip(f, [0, 54], [1.02, 1.12])}><Comedor mesaY={1390} hora={2}><Persona r={ROSA} x={250} y={1140} s={0.8} mov={rebote(f, 1.3, 0.5)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, 0.4] }} {...pose('celebra', f)} /><Persona r={CHEMA} x={780} y={1130} s={0.88} mov={rebote(f + 7, 1.6, 0.6)} cabeza={{ boca: 'mastica', mejillasLlenas: 1, cejas: 'arriba', mira: [-0.4, 0.8] }} brazoI={{ e: [-250, 190], m: [-180, 60], mano: 'puño' }} brazoD={{ e: [250, 190], m: [180, 50], mano: 'puño' }} /></Comedor><Pavo x={520} y={1370} s={0.92} /><Tamal x={150} y={1430} s={0.62} /><Tamal x={915} y={1440} s={0.62} ojos="normal" /></Cam></Stage>;
};
const P4: React.FC = () => { // Porque la cena viene de regreso.
  const f = useCurrentFrame();
  if (f < 16) return <Stage bokeh={false}><DefsR /><Cam {...camViaje(f, [[0, 540, 1000, 1.1], [16, 540, 1220, 6]])}><Recamara tono={0.8} camaY={1300}><Persona r={CHEMA} x={540} y={1090} s={1.02} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1] }} /></Recamara></Cam><rect width={1080} height={1920} fill="#d8486a" opacity={lin(f, [9, 16], [0, 1])} /></Stage>;
  const g = f - 16;
  return <Stage colores={['#e86a80', '#5a1030']} bokeh={false}><DefsR /><rect x={-20} y={-20} width={250} height={1960} fill="#ffa8b0" {...P} strokeWidth={14} /><rect x={850} y={-20} width={260} height={1960} fill="#ffa8b0" {...P} strokeWidth={14} />{Array.from({ length: 9 }).map((_, i) => { const y = ((i * 240 + g * 4) % 2160) - 120; return <g key={i}><path d={`M230,${y} Q300,${y + 70} 230,${y + 150}`} fill="#ff8a98" {...P} strokeWidth={9} /><path d={`M850,${y} Q780,${y + 70} 850,${y + 150}`} fill="#ff8a98" {...P} strokeWidth={9} /></g>; })}
    <path d={`M230,${1560 - g * 2} Q400,${1510 - g * 2 + Math.sin(g / 4) * 26} 540,${1560 - g * 2} T850,${1560 - g * 2} L850,2000 L230,2000 Z`} fill="url(#rf-ac)" {...P} strokeWidth={9} />
    <g transform={`translate(0,${ip(g, [0, 54], [420, -40])})`}><Pavo x={490} y={790 + Math.sin(g / 3) * 14} s={0.72} r={-8} cara charola={false} maleta ojos="feliz" boca="grande" /><Tamal x={390} y={1120 + Math.sin(g / 3 + 1) * 14} s={0.86} r={8} maleta /><Tamal x={670} y={1290 + Math.sin(g / 3 + 2) * 14} s={0.8} r={-8} maleta ojos="normal" /></g><Flechota x={940} y={1000} s={1.1} r={180} /><Flechota x={140} y={1000} s={1.1} r={180} /></Stage>;
};
const P5: React.FC = () => { // Entre tu esófago y tu estómago
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsR /><Cam cx={540} cy={1040} s={ip(f, [0, 12, 49], [1.3, 0.96, 1])}><EstEso caraEst="feliz" boca="sonrisa" ojos="normal" /></Cam><T x={215} y={640} t="Esófago" k={64} o={lin(f, [6, 12], [0, 1])} /><T x={800} y={1520} t="Estómago" k={64} o={lin(f, [28, 34], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // hay una puerta de músculo.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsR /><Cam {...camViaje(f, [[0, 540, 1040, 1], [16, 500, 900, 2.3], [57, 500, 890, 2.5]])}><EstEso abre={0.12 * Math.abs(Math.sin(f / 7))} ojos="enojo" /></Cam><Callout x={350} y={890} tx={320} ty={1250} t="Esfínter" s={1.6} o={lin(f, [18, 24], [0, 1])} /></LaminaDoc>;
};
const P7: React.FC = () => { // Pero si cenas enorme,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1050} s={ip(f, [0, 46], [1.02, 1.12])}><Posada piso={1480}><Persona r={CHEMA} x={540} y={1050} s={0.94} panza={0.8} mov={rebote(f, 2, 0.8)} cabeza={{ boca: 'mastica', mejillasLlenas: 1, cejas: 'arriba', mira: [0, 1] }} brazoI={{ e: [-290, 180], m: [-260, 20 + Math.sin(f / 3) * 40], mano: 'puño' }} brazoD={{ e: [290, 180], m: [260, 20 - Math.sin(f / 3) * 40], mano: 'puño' }} /><rect x={-400} y={1480} width={1880} height={900} fill="#d0283a" {...P} strokeWidth={10} /><Plato x={540} y={1470} s={1.9 * (0.6 + 0.4 * pop(f, 2))} montaña={0.62} /><Tamal x={170} y={1440} s={0.8} /><Tamal x={920} y={1440} s={0.8} /></Posada></Cam></Stage>;
};
const P8: React.FC = () => { // con mucha grasa
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1060} s={ip(f, [0, 31], [1.02, 1.1])}><Cocina barraY={1480}><g transform="translate(500,1400)"><path d="M330,-10 L640,-60" stroke={INK} strokeWidth={66} strokeLinecap="round" /><path d="M330,-10 L640,-60" stroke="#4a4a5a" strokeWidth={44} strokeLinecap="round" /><path d="M-370,-60 L370,-60 L310,80 L-310,80 Z" fill="#3a3a4a" {...P} strokeWidth={11} /><ellipse cy={-60} rx={370} ry={76} fill="#22222e" {...P} strokeWidth={11} /><ellipse cy={-56} rx={330} ry={58} fill="#ffc83a" />{Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-260 + i * 58} cy={-56 + (i % 3 - 1) * 26} r={10 + 8 * Math.abs(Math.sin(f / 3 + i))} fill="#fff2b0" stroke="#e8a01a" strokeWidth={4} />)}</g>{[0, 1, 2, 3, 4].map((i) => <Grasita key={i} x={210 + i * 150} y={1290 - Math.abs(Math.sin(f / 5 + i * 1.3)) * (260 + (i % 2) * 180)} s={1.15} seed={i} ojos="feliz" boca="grande" />)}</Cocina></Cam></Stage>;
};
const P9: React.FC = () => { // y alcohol,
  const f = useCurrentFrame();
  return <Stage colores={['#8a3ac0', '#180630']} bokeh={false}><DefsS />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1000 L380,-500 L700,-500 Z" fill="#fff" opacity={0.07} transform={`rotate(${i * 30 + f},540,1000)`} />)}<Copa x={ip(f, [0, 12], [150, 380])} y={1000} s={1.02} r={ip(f, [0, 12], [-20, 12])} caras /><Copa x={ip(f, [0, 12], [930, 700])} y={1000} s={1.02} r={ip(f, [0, 12], [20, -12])} caras />{f > 9 && <Impacto x={540} y={720} t={(f - 9) / 14} r={360} c="#ffe27a" />}</Stage>;
};
const P10: React.FC = () => { // esa puerta se afloja.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsR /><Cam {...camViaje(f, [[0, 500, 900, 2.5], [49, 500, 900, 2.2]])}><EstEso abre={ip(f, [8, 34], [0.05, 1])} ojos={f > 14 ? 'sueño' : 'normal'} nivel={1000} adentro={f > 22 ? <g>{[0, 1].map((i) => <Acidito key={i} x={i ? 590 : 500} y={i ? 960 : ip(f, [22, 49], [1040, 850])} s={0.42} seed={i} />)}</g> : null} /></Cam></LaminaDoc>;
};
const Mini: React.FC<{ rot: number; x: number; y: number; s: number; nivel?: number; abre?: number }> = ({ x, y, s, ...e }) => { const id = 'mn' + React.useId().replace(/[^a-zA-Z0-9]/g, ''); return <g transform={`translate(${x},${y}) scale(${s})`}><circle r={600} fill="#103a5a" {...P} strokeWidth={26} /><clipPath id={id}><circle r={588} /></clipPath><g clipPath={`url(#${id})`}><g transform="translate(-580,-960)"><EstEso {...e} /></g></g></g>; };
const P11: React.FC = () => { // De pie, la gravedad te ayuda.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1060} s={ip(f, [0, 60], [1, 1.06])}><CalleNavidad suelo={1500}><Pers r={{ ...CHEMA }} pantalon="#5a4030" x={400} y={960} s={0.92} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('pulgar', f)} /><Mini rot={0} x={790} y={1190} s={0.36 * pop(f, 6)} abre={0.4} nivel={1090} />{[610, 790, 970].map((x, i) => <Flechota key={x} x={x} y={800} s={0.85 * pop(f, 14 + i * 4)} c="#7ed957" />)}</CalleNavidad></Cam></Stage>;
};
const P12: React.FC = () => { // Acostado,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1060} s={ip(f, [0, 28], [1, 1.05])}><Cuarto><CamaLado c="#3f8ae0"><Acostado cab={{ boca: 'sonrisa' }} /></CamaLado><Mini rot={ip(f, [2, 20], [0, -90])} x={690} y={840} s={0.42} abre={0.8} nivel={ip(f, [2, 20], [1080, 960])} /></Cuarto></Cam></Stage>;
};
const P13: React.FC = () => { // el ácido sube como ola.
  const f = useCurrentFrame(), h = (x: number) => 1180 - 330 * Math.exp(-(((x - (200 + f * 7)) / 300) ** 2)) + Math.sin(x / 90 + f / 3) * 18;
  const pts = Array.from({ length: 50 }).map((_, i) => -100 + i * 26).map((x) => `${x},${h(x)}`), sx = 330 + f * 7;
  return <Stage colores={['#a83a5a', '#3a0a20']} bokeh={false}><DefsR />{Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={800} cy={1000} rx={1100 - i * 130} ry={620 - i * 74} fill={i % 2 ? '#c8506e' : '#b04060'} stroke={i ? '#8a2848' : INK} strokeWidth={8} />)}
    <path d="M-100,330 Q540,560 1200,420 L1200,-100 L-100,-100 Z" fill="#ffa8b0" {...P} strokeWidth={12} /><path d="M-100,1640 Q540,1500 1200,1620 L1200,2100 L-100,2100 Z" fill="#ffa8b0" {...P} strokeWidth={12} />
    <path d={`M${pts.join(' L')} L1300,1640 Q540,1500 -100,1640 Z`} fill="url(#rf-ac)" {...P} strokeWidth={11} /><path d={`M${pts.join(' L')}`} fill="none" stroke="#fbffd8" strokeWidth={22} strokeLinecap="round" transform="translate(0,14)" />
    {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={sx + 60 + rnd(i) * 220} cy={h(sx) - 40 - rnd(i + 3) * 160 + (f * 5 + i * 20) % 120} r={10 + rnd(i) * 14} fill="#d8f85a" {...P} strokeWidth={5} />)}<Acidito x={sx} y={h(sx) - 86} s={1.15} r={14 + Math.sin(f / 4) * 6} tabla /><Acidito x={160} y={1330} s={0.8} seed={2} /><Acidito x={760} y={1420} s={0.7} seed={4} boca="sonrisa" /></Stage>;
};
const P14: React.FC = () => { // Y tu esófago no tiene el escudo
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsR /><ParedMoco x0={-40} x1={534} moco={1} /><ParedMoco x0={546} x1={1120} moco={0} quema={lin(f, [18, 30], [0, 1])} /><rect x={532} y={-20} width={16} height={1960} fill={INK} />
    <T x={268} y={600} t="Estómago" k={62} /><T x={812} y={600} t="Esófago" k={62} />{[0, 1].map((i) => <Acidito key={i} x={150 + i * 230} y={900 - Math.abs(Math.sin(f / 5 + i)) * 90} s={0.85} seed={i} ojos="susto" boca="o" />)}{[0, 1].map((i) => <Acidito key={i} x={700 + i * 230} y={ip(f, [0, 18], [820, 1090]) + Math.sin(f / 4 + i) * 10} s={0.85} seed={i} />)}<g transform={`translate(812,1590) scale(${pop(f, 20)})`}><Tache x={0} y={-60} s={1.5} /></g><g transform={`translate(268,1590) scale(${pop(f, 6)})`}><Palomita x={0} y={-60} s={1.5} /></g></LaminaDoc>;
};
const P15: React.FC = () => { // de moco del estómago:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsR /><Cam cx={540} cy={1070} s={ip(f, [0, 38], [1.02, 1.12])}><ParedMoco moco={1.9} y={1240} />{[0, 1, 2, 3].map((i) => { const k = Math.abs(Math.sin(f / 6 + i * 0.9)); return <Acidito key={i} x={150 + i * 260} y={940 - k * 190} s={0.95} seed={i} ojos={k < 0.3 ? 'susto' : 'enojo'} boca={k < 0.3 ? 'o' : 'grande'} />; })}</Cam><Callout x={330} y={1150} tx={420} ty={1610} t="Moco protector" s={1.6} o={lin(f, [6, 12], [0, 1])} /></LaminaDoc>;
};
const P16: React.FC = () => { // por eso quema.
  const f = useCurrentFrame(), [dx, dy] = shake(f, 8);
  return <LaminaDoc tono="ambar"><DefsR /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 35], [1.1, 1.25])}><ParedMoco moco={0} quema={1} y={1200} />{[0, 1, 2, 3, 4].map((i) => <Flama key={i} x={110 + i * 215} y={1130} s={1.05 + 0.18 * Math.sin(f / 2 + i)} />)}<Acidito x={330} y={860} s={1} seed={1} /><Acidito x={760} y={860} s={1} seed={3} /></Cam></LaminaDoc>;
};
const Desde: React.FC<{ lado: number; ojos?: boolean; feliz?: boolean }> = ({ lado, feliz = true }) => <g><rect x={150} y={560} width={780} height={1060} rx={60} fill="#6b4228" {...P} strokeWidth={12} /><rect x={180} y={600} width={720} height={990} rx={46} fill="#f4f1ea" {...P} strokeWidth={9} /><rect x={270} y={640} width={540} height={270} rx={90} fill="#fff" {...P} strokeWidth={9} />
  <g transform={`translate(540,800) rotate(${lado * 26}) scale(0.84)`}><CabezaPersona r={PIJ} dormido={feliz} boca={feliz ? 'sonrisa' : 'triste'} cejas={feliz ? 'normal' : 'preocupado'} mira={[lado * 0.8, 0]} sudor={feliz ? 0 : 1} /></g><path d={`M${540 - lado * 120},960 Q${540 + lado * 40},930 ${540 + lado * 170},1010 Q${540 + lado * 230},1200 ${540 + lado * 120},1380 L${540 - lado * 180},1380 Q${540 - lado * 220},1100 ${540 - lado * 120},960 Z`} fill={PIJ.color} {...P} strokeWidth={10} /><path d="M170,1130 Q540,1040 910,1130 L910,1600 L170,1600 Z" fill="#d0485a" {...P} strokeWidth={11} /><path d="M170,1130 Q540,1040 910,1130 L910,1200 Q540,1110 170,1200 Z" fill="#fff" {...P} strokeWidth={8} />{[340, 540, 740].map((x) => <path key={x} d={`M${x},1240 q-20,150 8,300`} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={15} strokeLinecap="round" />)}</g>;
const Piso2: React.FC = () => <g>{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-200 + i * 110} y={-100} width={106} height={2200} fill={i % 2 ? '#5a3a6a' : '#64427a'} stroke="#3a2248" strokeWidth={5} />)}<ellipse cx={540} cy={1120} rx={560} ry={700} fill="#3a8a9a" {...P} strokeWidth={10} /><ellipse cx={540} cy={1120} rx={510} ry={646} fill="none" stroke="#ffd23f" strokeWidth={10} strokeDasharray="30 24" /></g>;
const P17: React.FC = () => { // Lo raro es que importa el lado.
  const f = useCurrentFrame(), l = f < 30 ? 1 : -1;
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1080} s={ip(f, [0, 60], [0.98, 1.05])}><Piso2 /><g transform={`translate(540,1080) scale(${f >= 28 && f < 34 ? 0.92 : 1},1) translate(-540,-1080)`}><Desde lado={l} feliz={false} /></g></Cam><Flechota x={110} y={1050} s={1.15 * (l < 0 ? 1.15 : 0.8)} r={90} /><Flechota x={970} y={1050} s={1.15 * (l > 0 ? 1.15 : 0.8)} r={-90} /></Stage>;
};
const P18: React.FC = () => { // En un estudio,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1040} s={ip(f, [0, 27], [1.04, 1.12])}><Laboratorio><Persona r={REPARTO.ramiro} x={300} y={1130} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0.2] }} {...pose('piensa', f)} /><Persona r={REPARTO.doctora} x={820} y={1130} s={0.86} cabeza={{ boca: 'sonrisa', mira: [-0.8, 0.5] }} brazoI={{ e: [-250, 190], m: [-200, 60], mano: 'puño' }} brazoD={{ e: [240, 200], m: [120, 230] }} /></Laboratorio><Crono x={560} y={1150} s={0.55} n={0} p={0} /></Cam></Stage>;
};
const Lado: React.FC<{ rot: number; n: number; p: number; bien: boolean; children?: React.ReactNode }> = ({ rot, n, p, bien, children }) => {
  const f = useCurrentFrame();
  return <LaminaDoc tono={bien ? 'petroleo' : 'vino'}><DefsR /><Cam cx={bien ? 600 : 480} cy={960} s={ip(f, [0, 12], [1.2, 0.88])}><EstEso rot={rot} abre={bien ? 0.25 : 0.9} ojos={bien ? 'feliz' : 'susto'} nivel={bien ? lin(f, [4, 50], [930, 1080]) : 905} ardor={bien ? lin(f, [4, 50], [0.8, 0]) : 1} caraEst={bien ? 'feliz' : undefined} boca="sonrisa" />{children}</Cam><Crono x={540} y={1530} s={0.72} n={n} p={p} c={bien ? '#7ed957' : '#ff3a3a'} /></LaminaDoc>;
};
const P19: React.FC = () => { // el ácido se limpió en treinta y cinco segundos
  const f = useCurrentFrame(), n = Math.round(lin(f, [6, 58], [0, 35]));
  return <Lado rot={90} n={n} p={n / 90} bien />;
};
const P20: React.FC = () => { // durmiendo del lado izquierdo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [0.98, 1.06])}><Piso2 /><Desde lado={1} /><Zzz x={945} y={700} s={1.2} /></Cam><Palomita x={890} y={1430} s={2.6 * pop(f, 24)} /><T x={540} y={1640} t="Lado izquierdo" k={70} o={lin(f, [16, 22], [0, 1])} /></Stage>;
};
const P21: React.FC = () => { // Del derecho, tardó noventa.
  const f = useCurrentFrame(), n = Math.round(lin(f, [4, 46], [0, 90]));
  return <Lado rot={-90} n={n} p={n / 90} bien={false} />;
};
const P22: React.FC = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1020} s={ip(f, [0, 28], [1.06, 1.16])}><Consultorio><Persona r={REPARTO.doctora} x={540} y={1110} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [290, 80], m: [260, -90], mano: 'señala' }} /><rect x={-400} y={1470} width={1880} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /></Consultorio></Cam></Stage>;
};
const P23: React.FC = () => { // Espera tres horas antes de acostarte
  const f = useCurrentFrame(), h = lin(f, [4, 46], [0, 3]);
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1050} s={ip(f, [0, 60], [1, 1.07])}><Sala><Reloj x={540} y={770} r={210} hora={9 + h} ojos="feliz" /><path d={`M540,770 L330,770 A210,210 0 0 1 ${540 + 210 * Math.cos(Math.PI + h * Math.PI / 6)},${770 + 210 * Math.sin(Math.PI + h * Math.PI / 6)} Z`} fill="#7ed957" opacity={0.55} /><Persona r={CHEMA} x={250} y={1230} s={0.76} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.8, 0.4] }} brazoI={{ e: [-230, 200], m: [-160, 330] }} brazoD={{ e: [240, 170], m: [200, 60], mano: 'puño' }} /><Persona r={ROSA} x={830} y={1230} s={0.76} mov={rebote(f + 5, 1.2, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.8, 0.4] }} brazoI={{ e: [-240, 170], m: [-200, 60], mano: 'puño' }} brazoD={{ e: [230, 200], m: [160, 330] }} /><rect x={-300} y={1490} width={1680} height={90} rx={20} fill="#a8703a" {...P} strokeWidth={10} /><rect x={-300} y={1580} width={1680} height={600} fill="#7a4a2a" {...P} strokeWidth={9} />{[['#ff5a5a', 402], ['#3f8ae0', 678]].map(([c, x]) => <g key={x as number} transform={`translate(${x},1285) rotate(${(x as number) < 540 ? 8 : -8})`}><rect x={-46} y={-66} width={92} height={132} rx={12} fill="#fff" {...P} strokeWidth={8} /><path d="M0,26 C-40,-6 -26,-38 0,-14 C26,-38 40,-6 0,26 Z" fill={c as string} {...P} strokeWidth={5} /></g>)}</Sala></Cam><Cifra x={540} y={1640} texto="3 h" s={0.75 * pop(f, 14)} /></Stage>;
};
const P24: React.FC = () => { // y levanta la cabecera.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1080} s={ip(f, [0, 49], [1, 1.05])}><Cuarto><CamaLado incl={ip(f, [6, 26], [0, 9])} c="#3fb8a8"><Acostado cab={{ boca: 'sonrisa' }} /></CamaLado></Cuarto></Cam><Flechota x={125} y={1010} s={1.1 * pop(f, 6)} r={180} /><Palomita x={860} y={960} s={2.2 * pop(f, 30)} /></Stage>;
};
const P25: React.FC = () => { // Si el dolor aprieta,
  const f = useCurrentFrame(), k = 0.5 + 0.5 * Math.sin(f / 3);
  return <Stage colores={['#b82038', '#1e040a']} bokeh={false}><DefsR /><Cam cx={540} cy={1050} s={ip(f, [0, 34], [1, 1.12])}><g transform={`translate(540,1050) scale(${1.9 - k * 0.22},${1.9 + k * 0.08})`}><CorazonX x={0} y={0} s={1.15} bpm={130} ojos="susto" boca="o" /></g>{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * (370 - k * 60)},1060)`}><path d={`M${g * 240},0 L${g * 40},0`} stroke={INK} strokeWidth={110} /><path d={`M${g * 240},0 L${g * 40},0`} stroke="#8a94a8" strokeWidth={88} /><path d={`M${g * 40},-210 Q${g * -70},0 ${g * 40},210 L${g * 90},210 Q${g * 10},0 ${g * 90},-210 Z`} fill="#c8d0e0" {...P} strokeWidth={12} /></g>)}</Cam></Stage>;
};
const P26: React.FC = () => { // se va al brazo
  const f = useCurrentFrame(), p = lin(f, [0, 18], [0, 1]);
  return <Stage bokeh={false} colores={['#7a2432', '#1a0810']}><DefsR /><Cam cx={560} cy={1020} s={ip(f, [0, 24], [1.12, 1.18])}><Persona r={PIJ} x={510} y={1060} s={1.12} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0.8, 0.7] }} brazoI={{ e: [-230, 210], m: [100, 170], mano: 'abierta', rot: 60 }} brazoD={{ e: [250, 210], m: [240, 390] }} /><g fill="none" strokeLinecap="round" strokeDasharray={760} strokeDashoffset={760 * (1 - p)}><path d="M600,1180 Q640,1110 690,1130 L790,1300 L780,1490" stroke="#ff2a2a" strokeWidth={84} opacity={0.5} filter="url(#rf-bl)" /><path d="M600,1180 Q640,1110 690,1130 L790,1300 L780,1490" stroke="#ff3a2a" strokeWidth={26} opacity={0.9} /></g></Cam></Stage>;
};
const P27: React.FC = () => { // o te falta el aire,
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsR /><Cam cx={540} cy={1060} s={ip(f, [0, 35], [1.02, 1.1])}><g transform={`translate(540,1010) scale(2.05)`}><Pulmones periodo={0.7} ojos="susto" boca="o" /></g>{[0, 1, 2].map((i) => { const p = ((f * 3 + i * 33) % 100) / 100; return <g key={i} opacity={1 - p} fill="none" strokeLinecap="round"><path d={`M${430 - p * 200},${600 + i * 26} q-70,-30 -130,0`} stroke="#bfe8ff" strokeWidth={18} /><path d={`M${650 + p * 200},${600 + i * 26} q70,-30 130,0`} stroke="#bfe8ff" strokeWidth={18} /></g>; })}</Cam></LaminaDoc>;
};
const P28: React.FC = () => { // ve a urgencias.
  const f = useCurrentFrame();
  return <Stage colores={['#2a3a7a', '#080c20']} bokeh={false}><DefsR /><Cam cx={540} cy={1070} s={ip(f, [0, 35], [1, 1.06])}><Hospital x={600} y={1390} s={0.86} /><rect x={-400} y={1390} width={1880} height={900} fill="#3a3a4a" {...P} strokeWidth={10} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={((i * 220 - f * 26) % 1980 + 1980) % 1980 - 400} y={1590} width={120} height={20} rx={8} fill="#ffd23f" />)}<Ambulancia x={ip(f, [0, 18], [-420, 480])} y={1330} s={0.92} /></Cam></Stage>;
};
const P29: React.FC = () => { // Y el recalentado…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsR /><Cam cx={540} cy={1050} s={ip(f, [0, 38], [1.02, 1.1])}><Cocina barraY={2100}><rect x={-400} y={1540} width={1880} height={900} fill="#5a3a2a" {...P} strokeWidth={10} /><rect x={-400} y={-300} width={1880} height={2600} fill="#0a0a28" opacity={0.4} /><Refri x={770} y={1060} s={0.98} abierto /><Pers r={PIJ} pantalon="#6a9ae0" zapato="#ed5446" x={ip(f, [0, 26], [120, 270])} y={1090} s={0.82} mov={rebote(f, 1.1, 0.6)} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [1, -0.1] }} brazoI={{ e: [-210, 170], m: [-120, 60], mano: 'abierta' }} brazoD={{ e: [230, 130], m: [290, 20], mano: 'abierta' }} /></Cocina></Cam></Stage>;
};
const P30: React.FC = () => { // que espere a mañana.
  const f = useCurrentFrame(), [dx] = f < 12 ? shake(f, 12) : [0];
  return <Stage bokeh={false}><DefsR /><Cam cx={540 + dx} cy={1050} s={ip(f, [0, 20, 94], [1.12, 1.02, 1.1])}><Cocina barraY={2100}><rect x={-400} y={1540} width={1880} height={900} fill="#5a3a2a" {...P} strokeWidth={10} /><Refri x={540} y={1060} s={0.98} candado={pop(f, 2)} /><Persona r={PIJ} x={165} y={1290} s={0.74} mov={susto(f, 3)} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0.8, -0.3] }} brazoI={{ e: [-210, 190], m: [-60, 220], mano: 'puño' }} brazoD={{ e: [210, 190], m: [60, 220], mano: 'puño' }} /><Persona r={{ ...REPARTO.abuela, color: '#9a5ab8' }} x={905} y={1260} s={0.78} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-0.9, 0] }} {...pose('jarras', f)} /></Cocina></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [33, P2, 'barrido'], [57, P3, 'fundido'], [111, P4, 'zoom'], [182, P5, 'fundido'], [231, P6, 'fundido'], [288, P7, 'barrido'], [334, P8, 'barrido'], [365, P9, 'iris'], [392, P10, 'zoom'],
  [441, P11, 'barrido'], [502, P12, 'empuje'], [530, P13, 'zoom'], [592, P14, 'barrido'], [646, P15, 'fundido'], [684, P16, 'destello'], [719, P17, 'iris'], [779, P18, 'barrido'], [806, P19, 'zoom'], [878, P20, 'fundido'],
  [932, P21, 'barrido'], [995, P22, 'fundido'], [1023, P23, 'barrido'], [1083, P24, 'fundido'], [1132, P25, 'destello'], [1166, P26, 'fundido'], [1190, P27, 'zoom'], [1225, P28, 'barrido'], [1260, P29, 'iris'], [1298, P30, 'destello'],
];
const CLAVES = ['arde', 'acostarte', 'navideña?', 'regreso.', 'esófago', 'puerta', 'enorme,', 'grasa', 'alcohol,', 'afloja.', 'gravedad', 'ácido', 'ola.', 'escudo', 'quema.', 'lado.', 'estudio,', 'segundos', 'izquierdo.', 'noventa.', 'ayuda?', 'tres', 'cabecera.', 'aprieta,', 'brazo', 'aire,', 'urgencias.', 'recalentado…', 'mañana.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
