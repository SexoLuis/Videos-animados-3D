/**
 * ¿Por qué la sidra del brindis se te sube tan rápido? (2026-12-24, tarea diaria, de temporada). Protagonista: Memo. Con Kevin (el primo), Doña Chela (la tía), Doña Rosa, la Dra. Lupe y el Dr. Ramiro.
 * Ciencia: el CO₂ podría acelerar el paso del alcohol al intestino delgado (Ridout 2003, champaña con y sin gas); estudios pequeños. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Posada, Sala, CalleNavidad, Pino } from '../../lib/Invierno';
import { Comedor, Reloj, Plato } from '../../lib/Escenarios';
import { Laboratorio, Cocina } from '../../lib/Lugares';
import { Parque, Lupa } from '../../lib/Escenas2';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Flechota } from '../../lib/Piezas';
import { DefsS, Burb, Etanol, Copa, Botella, EstomagoX, Villi, CurvaGas, Disco, Coche } from '../../lib/Sidra';
import tiempos from './tiempos.json';

export const TOTAL = 1442;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const MEMO: Rasgos = { ...REPARTO.memo, lentes: false, ropa: 'navideno', color: '#d0283a', colorS: '#a01a2a', color2: '#fff4e0', manga: 'larga', extras: [] };
const DISCO: Rasgos = { ...REPARTO.memo, ropa: 'saco', color: '#ffd23f', colorS: '#d8a41a', color2: '#ff5aa0', accesorio: '#ff5aa0', manga: 'larga' };
const KEVIN: Rasgos = { ...REPARTO.kevin, ropa: 'chamarra', color: '#3a3a4a', colorS: '#262634', color2: '#ff5aa0' };
const CHELA: Rasgos = { ...REPARTO.chela, ropa: 'navideno', color: '#2f9a5a', colorS: '#1e7a44', color2: '#ffd23f', manga: 'larga' };
const T: React.FC<{ x: number; y: number; t: string; k?: number; c?: string; o?: number }> = ({ x, y, t, k = 64, c = '#fff', o = 1 }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke">{t}</text>;
const Mesa: React.FC<{ y: number }> = ({ y }) => <g><rect x={-400} y={y} width={1880} height={1000} fill="#f4ecdc" {...P} strokeWidth={9} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-360 + i * 160} y={y} width={44} height={1000} fill="#e8505b" opacity={0.75} />)}<rect x={-400} y={y - 8} width={1880} height={36} fill="#d0283a" {...P} strokeWidth={8} /></g>;
const Mareo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1, 2, 3].map((k) => { const a = f / 7 + k * Math.PI / 2; return <path key={k} d="M0,-26 L8,-8 L27,-8 L12,5 L18,24 L0,12 L-18,24 L-12,5 L-27,-8 L-8,-8 Z" transform={`translate(${Math.cos(a) * 210},${Math.sin(a) * 46}) scale(1.3)`} fill="#ffd23f" {...P} strokeWidth={5} />; })}</g>; };

const P1: React.FC = () => { // ¿Por qué la sidra del brindis
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={ip(f, [0, 18, 41], [540, 540, 640])} cy={ip(f, [0, 18, 41], [1000, 1010, 900])} s={ip(f, [0, 18, 41], [1.04, 1.08, 1.7])}><Posada piso={1480}>
    <Persona r={CHELA} x={130} y={1180} s={0.7} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, -0.4] }} {...pose('celebra', f)} /><Persona r={MEMO} x={500} y={1110} s={0.98} mov={salto(f, 2, 70)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.7, -0.5] }} brazoI={{ e: [-250, 200], m: [-190, 360], mano: 'puño' }} brazoD={{ e: [290, 60], m: [270, -150], mano: 'puño' }} />
    <Copa x={790} y={845 - 12 * Math.sin(f / 4)} s={0.52} r={8} /><Mesa y={1450} /><Botella x={200} y={1290} s={0.62} corcho={lin(f, [2, 20], [0, 1])} /></Posada></Cam></Stage>;
};
const P2: React.FC = () => { // se te sube tan rápido?
  const f = useCurrentFrame();
  return <Stage colores={['#d0283a', '#2a0614']} bokeh={false}><DefsS />{Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={540} cy={960} rx={1300 - ((i * 150 + f * 7) % 1350)} ry={1500 - ((i * 170 + f * 8) % 1550)} fill="none" stroke={i % 2 ? '#ffd23f' : '#ff8ab0'} strokeWidth={26} opacity={0.35} transform={`rotate(${f * 2 + i * 16},540,960)`} />)}
    <Cam cx={540} cy={1020} s={ip(f, [0, 12, 54], [1.6, 1.12, 1.28])} r={Math.sin(f / 5) * 5}><Persona r={MEMO} x={540} y={1240} s={1.18} inclina={Math.sin(f / 4) * 9} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [Math.cos(f / 3), Math.sin(f / 3)], rubor: 1, parpadea: false }} /><Mareo x={540} y={740} s={1.1} /></Cam>
    {Array.from({ length: 12 }).map((_, i) => { const p = ((f * 1.4 + i * 9) % 80) / 80; return <Burb key={i} x={90 + (i * 197) % 920 + Math.sin(f / 6 + i) * 20} y={1800 - p * 1250} s={0.45 + rnd(i) * 0.35} cara={i % 2 === 0} seed={i} o={p > 0.85 ? (1 - p) * 6 : 1} />; })}</Stage>;
};
const P3: React.FC = () => { // La culpa podría ser de las burbujas.
  const f = useCurrentFrame();
  const c = f > 34;
  return <Stage colores={['#4a3a8a', '#0c0824']} bokeh={false}><DefsS /><path d="M450,-60 L630,-60 L950,1560 L130,1560 Z" fill="#fff6c0" opacity={0.22} /><ellipse cx={540} cy={1560} rx={420} ry={66} fill="#fff6c0" opacity={0.35} /><Cam {...camViaje(f, [[0, 540, 1040, 1], [28, 540, 1040, 1.03], [58, 540, 1000, 1.4]])}><Copa x={540} y={1010} s={1.18} caras ojos={c ? 'susto' : 'feliz'} /></Cam>{c && <Impacto x={540} y={1000} t={(f - 34) / 14} r={420} c="#c8f0ff" />}</Stage>;
};
const P4: React.FC = () => { // El alcohol casi no entra a tu sangre por el estómago.
  const f = useCurrentFrame();
  const g = f - 20;
  if (g < 0) return <Stage bokeh={false}><DefsS /><Cam {...camViaje(f, [[0, 540, 1000, 1.05], [20, 540, 1230, 5]])}><Posada piso={1480}><Persona r={MEMO} x={540} y={1060} s={1} cabeza={{ boca: 'sonrisa', mira: [0, 1] }} brazoI={{ e: [-260, 170], m: [-110, 230] }} brazoD={{ e: [260, 170], m: [110, 230] }} /><Mesa y={1500} /></Posada></Cam><rect width={1080} height={1920} fill="#c83a50" opacity={lin(f, [12, 20], [0, 1])} /></Stage>;
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={540} cy={1040} s={ip(g, [0, 14, 74], [1.35, 1, 1.05])}><EstomagoX cara="normal" caraBoca="plana">
    {[0, 1, 2].map((k) => { const p = Math.abs(Math.sin(g / 9 + k)); return <g key={k}><Etanol x={740 + p * (110 - k * 34)} y={1000 + k * 105} s={0.72} seed={k} ojos={p > 0.9 ? 'susto' : 'normal'} boca={p > 0.9 ? 'o' : 'sonrisa'} mira={[1, 0]} /></g>; })}<Etanol x={540} y={1200} s={0.7} seed={5} /></EstomagoX>
    <Tache x={975} y={1130} s={1.7 * pop(g, 26)} /></Cam><Callout x={850} y={680} tx={700} ty={520} t="Estómago" s={1.3} o={0} /><T x={250} y={840} t="Estómago" k={62} o={lin(g, [6, 12], [0, 1])} /></LaminaDoc>;
};
const P5: React.FC = () => { // Su puerta grande está más abajo:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsS /><Cam {...camViaje(f, [[0, 540, 1040, 1.05], [38, 360, 1240, 2.1]])}><EstomagoX abre={0.05 + 0.1 * Math.abs(Math.sin(f / 5))}><Etanol x={540} y={1215} s={0.6} seed={1} mira={[-1, 0]} ojos="normal" /></EstomagoX></Cam><Flechota x={240} y={720} s={1.15} o={lin(f, [6, 12], [0, 1])} /><Callout x={500} y={1010} tx={640} ty={1500} t="Píloro" s={1.5} o={lin(f, [36, 42], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // el intestino delgado.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1060} s={ip(f, [0, 14, 43], [1.7, 1, 1.05])}><Villi /></Cam><Callout x={345} y={900} tx={420} ty={600} t="Vellosidades" s={1.3} o={lin(f, [6, 12], [0, 1])} /><T x={540} y={1565} t="Sangre" k={56} c="#ffd0d0" o={lin(f, [12, 18], [0, 1])} /></Stage>;
};
const P7: React.FC = () => { // Y para llegar ahí, tiene que hacer fila.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 64], [1.1, 1])}><rect x={-400} y={-300} width={1880} height={2600} fill="#a83a5a" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-400 + i * 170},-300 Q${-340 + i * 170 + Math.sin(f / 14 + i) * 16},600 ${-400 + i * 170},1420`} fill="none" stroke="#c85a78" strokeWidth={54} opacity={0.7} />)}<rect x={-400} y={1400} width={1880} height={900} fill="#ff9aa0" {...P} strokeWidth={10} />{Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-340 + i * 140} cy={1500 + (i % 3) * 90} rx={52} ry={22} fill="#e86a80" opacity={0.7} />)}
    <g transform="translate(180,1100)"><rect x={-170} y={-420} width={330} height={740} rx={150} fill="url(#sd-mus)" {...P} strokeWidth={12} /><path d="M-110,320 L-110,-230 Q-110,-350 -5,-350 Q100,-350 100,-230 L100,320 Z" fill="#7a1a38" {...P} strokeWidth={9} /><path d="M-8,-344 L-8,320" stroke={INK} strokeWidth={8} /><circle cx={-34} cy={0} r={14} fill="#ffd23f" {...P} strokeWidth={5} /><circle cx={18} cy={0} r={14} fill="#ffd23f" {...P} strokeWidth={5} /><Ojitos2 /></g>
    {[0, 1, 2, 3, 4].map((k) => <Etanol key={k} x={440 + k * 175} y={1300} s={1.12} seed={k * 1.3} ojos={k % 2 ? 'sueño' : 'normal'} boca={k % 2 ? 'plana' : 'triste'} mira={[-1, 0]} />)}{[400, 760, 1120].map((x) => <g key={x}><rect x={x - 11} y={1330} width={22} height={210} rx={9} fill="#ffd23f" {...P} /><circle cx={x} cy={1322} r={24} fill="#ffe88a" {...P} /></g>)}{[0, 1].map((k) => <g key={k} fill="none"><path d={`M${400 + k * 360},1370 q180,110 360,0`} stroke={INK} strokeWidth={34} /><path d={`M${400 + k * 360},1370 q180,110 360,0`} stroke="#3f7fe0" strokeWidth={20} /></g>)}</Cam></Stage>;
};
const Ojitos2: React.FC = () => <g>{[-52, 42].map((x) => <g key={x}><circle cx={x} cy={-200} r={30} fill="#fff" {...P} strokeWidth={5} /><circle cx={x + 8} cy={-196} r={13} fill={INK} /><path d={`M${x - 32},-206 L${x - 32},-236 L${x + 32},-236 L${x + 32},-206 Z`} fill="#7a1a38" /></g>)}<path d="M-34,-130 L24,-130" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>;
const P8: React.FC = () => { // Pero las burbujas son gas.
  const f = useCurrentFrame();
  return <Stage colores={['#ffb83a', '#7a3a08']} bokeh={false}><DefsS />{Array.from({ length: 22 }).map((_, i) => { const p = ((f * (1 + rnd(i)) + rnd(i + 2) * 100) % 100) / 100; return <circle key={i} cx={rnd(i + 5) * 1080} cy={1950 - p * 2000} r={16 + rnd(i) * 44} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeOpacity={0.6} strokeWidth={5} />; })}
    <Cam cx={540} cy={1040} s={ip(f, [0, 12, 62], [0.7, 1, 1.12])}><Burb x={540} y={1020} s={5.4} cara={false} />{[[400, 830, -14], [690, 900, 20], [430, 1180, 24], [680, 1200, -20], [545, 1030, 0]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + Math.sin(f / 6 + i) * 16},${y + Math.cos(f / 7 + i) * 16}) rotate(${r + Math.sin(f / 9 + i) * 18}) scale(${pop(f, 6 + i * 4)})`}><path d="M-60,-7 L60,-7 M-60,9 L60,9" stroke={INK} strokeWidth={10} /><circle cx={-74} r={34} fill="#ff5a5a" {...P} strokeWidth={7} /><circle cx={74} r={34} fill="#ff5a5a" {...P} strokeWidth={7} /><circle r={40} fill="#4a4a5a" {...P} strokeWidth={7} /><circle cx={-12} cy={-12} r={10} fill="#fff" opacity={0.6} /><circle cx={-11} cy={2} r={5} fill="#fff" /><circle cx={11} cy={2} r={5} fill="#fff" /></g>)}</Cam><T x={540} y={1620} t="CO₂" k={130} c="#fff" o={lin(f, [28, 34], [0, 1])} /></Stage>;
};
const P9: React.FC = () => { // Los científicos sospechan
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1030} s={ip(f, [0, 38], [1.04, 1.14])}><Laboratorio><Persona r={REPARTO.ramiro} x={270} y={1130} s={0.86} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.9, 0.2] }} {...pose('piensa', f)} /><Persona r={REPARTO.doctora} x={830} y={1140} s={0.84} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.9, 0.3] }} brazoI={{ e: [-250, 200], m: [-170, 170], mano: 'puño' }} brazoD={{ e: [230, 200], m: [200, 370] }} /><Copa x={545} y={1170} s={0.48} caras ojos="susto" /><Lupa x={560 + Math.sin(f / 6) * 24} y={1110} s={1.15} r={24}><g transform="scale(0.9)"><rect x={-110} y={-110} width={220} height={220} fill="#ffc83a" /><Burb x={0} y={6} s={0.95} ojos="susto" boca="o" /></g></Lupa></Laboratorio></Cam></Stage>;
};
const P10: React.FC = () => { // que ese gas empuja,
  const f = useCurrentFrame();
  const h = ip(f, [6, 42], [0, 1]) + Math.sin(f / 3) * 0.08;
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 48], [1, 1.06])}><EstomagoX hincha={h} abre={0.1} nivel={960} cara="susto" caraBoca="o">{[[700, 1020], [830, 1060], [610, 1140], [740, 1190], [840, 940], [520, 1220]].map(([x, y], i) => <Burb key={i} x={x + Math.sin(f / 5 + i) * 12 - ip(f, [10, 42], [0, 30])} y={y + Math.cos(f / 5 + i) * 10} s={0.55 + 0.3 * h} ojos="enojo" boca="grande" seed={i} />)}</EstomagoX></Cam>{[[90, 760, -90], [990, 760, 90]].map(([x, y, r], i) => <Flechota key={i} x={x + (i ? -30 : 60)} y={y - (i ? 200 : 0)} r={i ? r + 130 : r + 180} s={0.01} />)}</LaminaDoc>;
};
const P11: React.FC = () => { // abre la puerta antes,
  const f = useCurrentFrame();
  const a = ip(f, [8, 18], [0, 1]);
  const [dx, dy] = f > 8 && f < 22 ? shake(f, 10) : [0, 0];
  return <LaminaDoc tono="petroleo"><DefsS /><Cam cx={380 + dx} cy={1230 + dy} s={ip(f, [0, 39], [2, 2.25])}><EstomagoX abre={a} nivel={1000}>{[[470, 1220], [560, 1190], [540, 1270]].map(([x, y], i) => <Burb key={i} x={x - a * 40} y={y} s={0.42} ojos="enojo" boca="grande" seed={i} />)}</EstomagoX></Cam>{f > 8 && <Impacto x={470} y={970} t={(f - 8) / 14} r={360} c="#fff27a" />}</LaminaDoc>;
};
const P12: React.FC = () => { // y el alcohol se cuela
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1060} s={ip(f, [0, 33], [1.16, 1.02])}><Villi entra={1}>{Array.from({ length: 9 }).map((_, i) => <Etanol key={i} x={-200 + ((i * 170 + f * 24) % 1500)} y={620 + (i % 3) * 80 + Math.sin(f / 3 + i) * 20} s={0.95} r={16} seed={i} />)}</Villi></Cam></Stage>;
};
const P13: React.FC = () => { // como primo sin invitación.
  const f = useCurrentFrame();
  const x = ip(f, [2, 30], [-260, 300]);
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1030} s={ip(f, [0, 54], [1.02, 1.12])}><Comedor mesaY={1400} hora={2}>
    <Persona r={KEVIN} x={x} y={1130} s={0.94} mov={rebote(f, 1.6, 1)} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [0.9, 0.3] }} brazoI={{ e: [-250, 190], m: [-180, 350], mano: 'puño' }} brazoD={{ e: [260, 110], m: [300, -40], mano: 'paz' }} /><Persona r={{ ...REPARTO.abuela }} x={840} y={1140} s={0.86} mov={f > 24 ? susto(f, 24) : undefined} cabeza={{ boca: f > 24 ? 'o' : 'sonrisa', cejas: f > 24 ? 'enojo' : 'normal', mira: [-0.9, 0] }} {...(f > 24 ? pose('jarras', f) : {})} /></Comedor></Cam></Stage>;
};
const P14: React.FC = () => { // En un experimento,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 34], [1.18, 1.04])}><Laboratorio><Persona r={REPARTO.ramiro} x={540} y={1120} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-280, 130], m: [-290, -60], mano: 'puño' }} brazoD={{ e: [280, 130], m: [290, -60], mano: 'puño' }} />{[-1, 1].map((g) => <Copa key={g} x={540 + g * 290} y={990} s={0.42} gas={g < 0} />)}</Laboratorio></Cam></Stage>;
};
const P15: React.FC = () => { // compararon champaña con gas y champaña sin gas.
  const f = useCurrentFrame();
  return <Stage colores={['#c0306a', '#30061e']} bokeh={false}><DefsS /><path d="M540,-50 L1200,-50 L1200,2000 L540,2000 Z" fill="#2a5aa8" /><path d="M540,-50 L540,2000" stroke={INK} strokeWidth={14} /><g transform={`translate(270,1020) scale(${1.02 * (0.75 + 0.25 * pop(f, 0))})`}><circle r={330} fill="#ffb0d8" opacity={0.28} filter="url(#sd-bl)" /><Copa x={0} y={-60} caras /></g><g transform={`translate(810,1020) scale(${1.02 * pop(f, 42)})`}><circle r={330} fill="#a8d8ff" opacity={0.28} filter="url(#sd-bl)" /><Copa x={0} y={-60} gas={false} /><g transform="translate(0,-60)">{[-30, 30].map((x) => <path key={x} d={`M${x - 16},-10 L${x + 16},-10`} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}<path d="M-20,36 L20,36" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g></g><T x={270} y={1590} t="Con gas" k={78} /><T x={810} y={1590} t="Sin gas" k={78} o={lin(f, [44, 50], [0, 1])} /></Stage>;
};
const P16: React.FC = () => { // Con burbujas, hubo más alcohol en la sangre
  const f = useCurrentFrame();
  return <Stage colores={['#6a3ac0', '#12062e']}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 72], [1, 1.04])}><CurvaGas x={210} y={1430} w={740} h={670} t={lin(f, [4, 50], [0, 1])} /><Etanol x={ip(f, [4, 50], [230, 440])} y={ip(f, [4, 50], [1330, 705])} s={0.85} /></Cam></Stage>;
};
const P17: React.FC = () => { // y reacciones más lentas.
  const f = useCurrentFrame();
  const hit = f > 22, bx = hit ? ip(f, [22, 40], [610, 960]) : lin(f, [0, 22], [-150, 470]), by = hit ? 830 + (f - 22) ** 2 * 1.6 : 780 - Math.sin(f / 22 * Math.PI) * 130;
  return <Stage bokeh={false}><DefsS /><Cam cx={540 + (hit && f < 34 ? shake(f, 10)[0] : 0)} cy={1030} s={1.06}><Parque camino={1440}><Persona r={MEMO} x={620} y={1110} s={0.98} inclina={hit ? 12 : 0} cabeza={{ boca: hit ? 'o' : 'sonrisa', cejas: hit ? 'arriba' : 'cansado', parpado: hit ? 0 : 0.5, mira: hit ? [0.5, 0.5] : [-0.2, 0], rubor: 1 }} brazoI={{ e: [-270, hit ? 60 : 200], m: [f > 36 ? -200 : -230, f > 36 ? -190 : 330 - (hit ? (f - 22) * 14 : 0)], mano: 'abierta' }} brazoD={{ e: [270, hit ? 60 : 200], m: [f > 36 ? 200 : 230, f > 36 ? -190 : 330 - (hit ? (f - 22) * 14 : 0)], mano: 'abierta' }} />
    <g transform={`translate(${bx},${by}) rotate(${f * 14})`}><circle r={84} fill="#ff5a4a" {...P} strokeWidth={9} /><path d="M-84,0 Q0,-40 84,0 M0,-84 Q40,0 0,84" fill="none" stroke="#fff" strokeWidth={13} /></g>{f > 30 && <Mareo x={620} y={720} />}<g>{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-160 + i * 175} cy={1520} r={120} fill={i % 2 ? '#3f9a4a' : '#4ab058'} {...P} strokeWidth={8} />)}<rect x={-400} y={1530} width={1880} height={900} fill="#3f9a4a" /></g></Parque></Cam>{hit && <Impacto x={510} y={800} t={(f - 22) / 14} r={280} />}</Stage>;
};
const P18: React.FC = () => { // Ojo: son estudios chiquitos,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={ip(f, [0, 20, 56], [990, 1000, 1080])} s={ip(f, [0, 20, 56], [1.05, 1.08, 1.3])}><Consultorio><Persona r={REPARTO.doctora} x={540} y={1090} s={1} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0.9] }} brazoI={{ e: [-270, 180], m: [-120, 170], mano: 'ok' }} brazoD={{ e: [280, 80], m: [240, -80], mano: 'señala' }} /><rect x={-400} y={1430} width={1880} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /><g transform="translate(420,1230) rotate(-8)"><rect x={-44} y={-56} width={88} height={112} rx={8} fill="#6ec8ff" {...P} /><rect x={-28} y={-38} width={56} height={24} fill="#fff" stroke={INK} strokeWidth={4} /><path d="M-26,6 L26,6 M-26,24 L14,24" stroke="#fff" strokeWidth={7} /></g></Consultorio></Cam></Stage>;
};
const P19: React.FC = () => { // y no a todos les pasa.
  const f = useCurrentFrame();
  const R = [MEMO, REPARTO.ana, REPARTO.beto, REPARTO.pareja, REPARTO.abuelo, REPARTO.mariana], M = [1, 0, 1, 1, 0, 1];
  return <Stage colores={['#2f9a8a', '#06241e']} bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 46], [1.04, 1])}>{R.map((r, i) => { const x = 200 + (i % 3) * 340, y = 880 + Math.floor(i / 3) * 480; return <g key={i}><rect x={x - 158} y={y - 290} width={316} height={440} rx={40} fill={M[i] ? '#ff8ab0' : '#7ed957'} {...P} strokeWidth={9} /><clipPath id={'nt' + i}><rect x={x - 158} y={y - 290} width={316} height={436} rx={40} /></clipPath><g clipPath={`url(#nt${i})`}><Persona r={r} x={x} y={y + 20} s={0.62} inclina={M[i] ? Math.sin(f / 3 + i) * 10 : 0} cabeza={M[i] ? { boca: 'ondulada', rubor: 1, parpadea: false, mira: [Math.cos(f / 3 + i), Math.sin(f / 3 + i)] } : { boca: 'sonrisa', cejas: 'arriba' }} /></g>{M[i] ? <Mareo x={x} y={y - 230} s={0.5} /> : <Palomita x={x + 110} y={y + 100} s={1.2 * pop(f, 8 + i * 2)} />}</g>; })}</Cam></Stage>;
};
const P20: React.FC = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1010} s={ip(f, [0, 26], [1.06, 1.18])}><Cocina barraY={1410}><Persona r={REPARTO.abuela} x={540} y={1120} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('encoge', f)} /></Cocina></Cam></Stage>;
};
const P21: React.FC = () => { // Cena antes del brindis
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1060} s={ip(f, [0, 45], [1.02, 1.14])}><Comedor mesaY={1360} hora={2}><Persona r={MEMO} x={540} y={1070} s={0.98} mov={rebote(f, 1.4, 0.6)} cabeza={{ boca: 'mastica', cejas: 'arriba', mejillasLlenas: 1, mira: [0, 0.8] }} brazoI={{ e: [-280, 170], m: [-250, 60], mano: 'puño' }} brazoD={{ e: [280, 170], m: [170, 10], mano: 'puño' }} /></Comedor>
    <g transform="translate(540,1385)"><ellipse cy={40} rx={330} ry={60} fill="#fff" {...P} strokeWidth={9} /><path d="M-190,20 Q-200,-130 0,-140 Q200,-130 190,20 Q0,70 -190,20 Z" fill="#c8702a" {...P} strokeWidth={9} />{[-1, 1].map((g) => <g key={g}><path d={`M${g * 130},-10 Q${g * 230},-70 ${g * 240},-10 Q${g * 220},40 ${g * 130},24 Z`} fill="#d8803a" {...P} strokeWidth={8} /><circle cx={g * 252} cy={-24} r={20} fill="#fff4dc" {...P} /></g>)}<path d="M-120,-70 Q-60,-112 20,-112" fill="none" stroke="#ffc88a" strokeWidth={17} strokeLinecap="round" />{[-250, -180, 180, 250].map((x) => <circle key={x} cx={x} cy={48} r={24} fill={x > 0 ? '#e8323c' : '#7ed957'} {...P} />)}{[-60, 0, 60].map((x, i) => <path key={x} d={`M${x},-170 q-24,-34 0,-68 t0,-60`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.35 + 0.3 * Math.sin(f / 5 + i)} />)}</g></Cam></Stage>;
};
const P22: React.FC = () => { // y toma despacio.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 41], [1.04, 1.1])}><Sala><Reloj x={200} y={760} r={130} hora={10 + f / 40} ojos="sueño" /><Persona r={MEMO} x={580} y={1100} s={0.96} cabeza={{ boca: 'sonrisa', cejas: 'normal', parpado: 0.35, mira: [0.7, 0.2] }} brazoI={{ e: [-240, 190], m: [-170, 350], mano: 'puño' }} brazoD={{ e: [270, 160], m: [240, 20], mano: 'puño' }} /><Copa x={820} y={1010} s={0.42} r={-6} /><Mesa y={1440} />
    <g transform={`translate(${220 + f * 2.4},1390) scale(1.25)`}><path d="M-110,40 L120,40 Q160,40 160,-10 L160,-60 L120,-60 Q124,0 70,0 L-60,10 Q-110,14 -110,40 Z" fill="#a8e04a" {...P} strokeWidth={7} /><circle cx={-6} cy={-50} r={82} fill="#ff9a5a" {...P} strokeWidth={8} /><path d="M-6,-50 m0,-10 a14,14 0 1 1 -14,20 a34,34 0 1 1 48,-22 a54,54 0 1 1 -76,-32" fill="none" stroke="#a84a1a" strokeWidth={9} strokeLinecap="round" /><path d="M130,-60 L122,-104 M150,-60 L160,-104" stroke={INK} strokeWidth={8} /><circle cx={121} cy={-108} r={17} fill="#fff" {...P} strokeWidth={5} /><circle cx={162} cy={-108} r={17} fill="#fff" {...P} strokeWidth={5} /><circle cx={126} cy={-106} r={7} fill={INK} /><circle cx={167} cy={-106} r={7} fill={INK} /><path d="M126,-24 q14,12 28,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g></Sala></Cam></Stage>;
};
const P23: React.FC = () => { // Y si tomas, no manejes.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1060} s={ip(f, [0, 56], [1, 1.1])}><CalleNavidad suelo={1400}><Coche x={540} y={1250} s={1.18} ojos={f > 26 ? 'enojo' : 'normal'} /><g transform={`translate(540,${760 + Math.sin(f / 5) * 10}) rotate(${Math.sin(f / 3) * 14})`}><circle cy={-60} r={50} fill="none" stroke={INK} strokeWidth={30} /><circle cy={-60} r={50} fill="none" stroke="#c8d4e4" strokeWidth={16} /><path d="M-26,-14 L26,-14 L26,120 L44,120 L44,146 L26,146 L26,168 L0,190 L-26,168 Z" fill="#ffd23f" {...P} strokeWidth={8} /><rect x={-52} y={-24} width={104} height={74} rx={22} fill="#2a2a36" {...P} strokeWidth={8} /></g></CalleNavidad></Cam>{f > 26 && <g transform={`translate(540,1130) scale(${pop(f, 26)})`}><circle r={330} fill="none" stroke={INK} strokeWidth={84} /><path d="M-226,-226 L226,226" stroke={INK} strokeWidth={84} /><circle r={330} fill="none" stroke="#ff3a3a" strokeWidth={60} /><path d="M-230,-230 L230,230" stroke="#ff3a3a" strokeWidth={60} /></g>}</Stage>;
};
const P24: React.FC = () => { // Porque la sidra te hace creer
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1000} s={ip(f, [0, 45], [1.05, 1.28])}><Posada piso={1480}><Persona r={MEMO} x={390} y={1120} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'picaro', parpado: 0.4, mira: [0.9, 0], rubor: 1 }} brazoI={{ e: [-240, 190], m: [-170, 350], mano: 'puño' }} brazoD={{ e: [250, 200], m: [200, 330], mano: 'puño' }} /><Copa x={830} y={1040} s={0.86} caras r={-10 + Math.sin(f / 5) * 5} /><Mesa y={1440} /></Posada></Cam></Stage>;
};
const P25: React.FC = () => { // que bailas increíble…
  const f = useCurrentFrame();
  const k = Math.floor(f / 11) % 2 ? 1 : -1;
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1050} s={ip(f, [0, 52], [0.98, 1.1])} r={k * 1.5}><Disco><ellipse cx={540} cy={1560} rx={260} ry={34} fill="#000" opacity={0.45} /><Pers r={DISCO} pantalon="#fff" zapato="#ffd23f" x={540} y={960} s={0.76} inclina={k * 8} mov={rebote(f, 2.2, 1.4)} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={k > 0 ? { e: [-250, 200], m: [-160, 300], mano: 'puño' } : { e: [-260, -40], m: [-330, -260], mano: 'señala' }} brazoD={k > 0 ? { e: [260, -40], m: [330, -260], mano: 'señala' } : { e: [250, 200], m: [160, 300], mano: 'puño' }} /></Disco></Cam></Stage>;
};
const Baile: React.FC<{ f: number }> = ({ f }) => <g><ellipse cx={0} cy={590} rx={240} ry={30} fill="#000" opacity={0.35} /><Pers r={MEMO} pantalon="#3a4a7a" x={Math.sin(f / 5) * 26} y={0} s={0.76} inclina={Math.sin(f / 3) * 18} cabeza={{ boca: 'ondulada', dormido: true, rubor: 1, sudor: 1 }} brazoI={{ e: [-270, 40 + Math.sin(f / 3) * 60], m: [-350, 140 - Math.sin(f / 3) * 120], mano: 'abierta' }} brazoD={{ e: [250, 150], m: [120, 60 + Math.cos(f / 3) * 60], mano: 'abierta' }} /><g transform={`translate(${Math.sin(f / 5) * 26 + Math.sin(f / 3) * 40},-262) rotate(${Math.sin(f / 3) * 18})`}><path d="M-112,-18 Q0,-50 112,-18 L112,14 Q0,-18 -112,14 Z" fill="#3f7fe0" {...P} /><path d="M100,0 L170,90 L140,112 L86,16 Z" fill="#2f6ac8" {...P} /></g></g>;
const P26: React.FC = () => { // y tu tía
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={1.05}><Posada piso={1480}><g transform="translate(330,980)"><Baile f={f} /></g><Persona r={CHELA} x={850} y={1200} s={0.94} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.9, 0] }} brazoI={{ e: [-240, 150], m: [-190, -40], mano: 'puño' }} brazoD={{ e: [230, 200], m: [180, 340], mano: 'puño' }} /><g transform="translate(672,1110) rotate(-6)"><rect x={-58} y={-104} width={116} height={208} rx={20} fill="#2a2a36" {...P} strokeWidth={8} /><circle cx={-26} cy={-72} r={14} fill="#6ec8ff" {...P} strokeWidth={5} /><circle cx={12} cy={-72} r={9} fill="#ff3a3a" opacity={f % 16 < 8 ? 1 : 0.2} /></g></Posada></Cam></Stage>;
};
const P27: React.FC = () => { // ya está grabando.
  const f = useCurrentFrame();
  const seg = Math.floor(f / 30) + 7;
  return <Stage bokeh={false}><DefsS /><Cam cx={540} cy={1040} s={ip(f, [0, 14, 88], [1.3, 1, 1.05])}><Posada piso={1700} /><rect x={-300} y={-300} width={1700} height={2600} fill="#12081e" opacity={0.55} /><rect x={150} y={470} width={780} height={1200} rx={96} fill="#000" opacity={0.4} transform="translate(14,20)" /><rect x={150} y={460} width={780} height={1200} rx={96} fill="#22222e" {...P} strokeWidth={14} /><clipPath id="sd-cel"><rect x={186} y={500} width={708} height={1120} rx={66} /></clipPath><g clipPath="url(#sd-cel)"><g transform="translate(540,1060) scale(0.95) translate(-540,-1040)"><Posada piso={1480}><g transform="translate(540,960)"><Baile f={f} /></g></Posada></g>
      {Array.from({ length: 9 }).map((_, i) => { const p = ((f * 1.6 + i * 12) % 100) / 100; return <path key={i} transform={`translate(${800 + Math.sin(p * 9 + i) * 34},${1480 - p * 800}) scale(${0.3 * (1 - p * 0.3)})`} opacity={1 - p} d="M0,130 C-160,20 -190,-60 -130,-120 C-80,-160 -20,-130 0,-80 C20,-130 80,-160 130,-120 C190,-60 160,20 0,130 Z" fill={['#ff3a6a', '#ff8ab0', '#ffd23f'][i % 3]} {...P} strokeWidth={14} />; })}</g>
    <circle cx={290} cy={590} r={26} fill="#ff2a2a" opacity={f % 24 < 14 ? 1 : 0.15} {...P} /><T x={400} y={610} t={`0:0${seg}`} k={56} /><circle cx={540} cy={1540} r={58} fill="none" stroke="#fff" strokeWidth={12} /><rect x={514} y={1514} width={52} height={52} rx={12} fill="#ff2a2a" {...P} /></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [41, P2, 'zoom'], [95, P3, 'fundido'], [162, P4, 'barrido'], [256, P5, 'fundido'], [320, P6, 'zoom'], [363, P7, 'barrido'], [428, P8, 'iris'], [491, P9, 'fundido'], [529, P10, 'zoom'],
  [577, P11, 'fundido'], [616, P12, 'destello'], [649, P13, 'barrido'], [704, P14, 'iris'], [738, P15, 'barrido'], [831, P16, 'fundido'], [904, P17, 'barrido'], [961, P18, 'fundido'], [1017, P19, 'empuje'], [1064, P20, 'barrido'],
  [1090, P21, 'fundido'], [1135, P22, 'barrido'], [1176, P23, 'iris'], [1232, P24, 'fundido'], [1277, P25, 'destello'], [1329, P26, 'barrido'], [1354, P27, 'zoom'],
];
const CLAVES = ['sidra', 'rápido?', 'burbujas.', 'estómago.', 'puerta', 'intestino', 'fila.', 'gas.', 'científicos', 'empuja,', 'abre', 'cuela', 'primo', 'experimento,', 'sangre', 'lentas.', 'chiquitos,', 'ayuda?', 'Cena', 'despacio.', 'manejes.', 'increíble…', 'tía', 'grabando.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
