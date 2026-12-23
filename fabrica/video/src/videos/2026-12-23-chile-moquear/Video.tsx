/**
 * ¿Por qué el chile te hace moquear? (2026-12-23, tanda extra pedida por el usuario). Protagonista: Doña Chela. Con Don Beto, Diego y el Dr. Ramiro.
 * Ciencia: capsaicina → TRPV1 → nervio trigémino → glándulas nasales (rinitis gustativa); la leche alivia más que el agua (Penn State). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Posada, CalleNavidad, Pino } from '../../lib/Invierno';
import { Comedor } from '../../lib/Escenarios';
import { Parque } from '../../lib/Escenas2';
import { Cocina, Laboratorio } from '../../lib/Lugares';
import { Bacteria, Corazon } from '../../lib/Utileria';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { CabezaCorte } from '../../lib/Neuro';
import { Tubo, Flama, Gotita, Flechota } from '../../lib/Piezas';
import { Lagrimones } from '../../lib/Cebolla';
import { DefsH, NarizP, ChileP, Capsa, MembranaTRP, Trigemino, MucosaNasal, Leche, Caseina, Pozole, Mocos, Hilo, MOCO } from '../../lib/Chile';
import tiempos from './tiempos.json';

export const TOTAL = 1524;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const CHELA = REPARTO.chela;
const CGALA: Rasgos = { ...CHELA, color: '#c8203a', colorS: '#96142a', color2: '#ffd23f' };
const PIEL = CHELA.piel;

const P1: React.FC = () => { // ¿Por qué el chile te hace moquear?
  const f = useCurrentFrame();
  if (f < 40) {
    const c = camViaje(f, [[0, 540, 990, 1.1], [24, 540, 930, 1.35], [40, 540, 890, 9]]);
    return <Stage bokeh={false}><DefsH /><Cam {...c}><Comedor mesaY={1400}><Persona r={CHELA} x={540} y={1090} s={1.05} mov={susto(f, 6)} cabeza={{ boca: 'abierta', cejas: 'preocupado', rubor: 1, sudor: 1, parpadea: false }} brazoD={{ e: [270, 170], m: [230, -10], mano: 'puño' }} /></Comedor><Mocos x={540} y={1090} s={1.05} k={lin(f, [6, 20], [0, 1])} /><ChileP x={800} y={1000} s={0.42} r={24} /></Cam><rect width={1080} height={1920} fill={MOCO} opacity={lin(f, [33, 40], [0, 1])} /></Stage>;
  }
  const g = f - 40;
  return <LaminaDoc tono="ambar"><DefsH /><NarizP x={540} y={1050} s={ip(g, [0, 16], [3.4, 2])} piel={PIEL} ojos="susto" moco={1.3} roja={0.6} /><Impacto x={540} y={1100} t={g / 14} r={460} /><rect width={1080} height={1920} fill={MOCO} opacity={lin(g, [0, 6], [1, 0])} /></LaminaDoc>;
};
const Sirena: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) scale(${s})`}><circle r={190} cy={-30} fill="#ff2a2a" opacity={0.25 + 0.15 * Math.sin(f / 2.4)} /><path d="M-70,20 Q-70,-100 0,-104 Q70,-100 70,20 Z" fill="#ff3a3a" {...P} strokeWidth={8} /><rect x={-26 + Math.sin(f / 3) * 24} y={-70} width={34} height={80} rx={14} fill="#fff6c0" opacity={0.9} /><rect x={-96} y={14} width={192} height={46} rx={12} fill="#5a5a70" {...P} strokeWidth={8} /></g>; };
const P2: React.FC = () => { // Porque tu nariz cree
  const f = useCurrentFrame();
  return <Stage colores={['#c8483a', '#2a0808']}><DefsH /><Cam cx={540} cy={1060} s={ip(f, [0, 36], [1, 1.14])}><NarizP x={540} y={1120} s={1.8} piel={PIEL} ojos="susto" boca="o" roja={0.5} mira={[Math.sin(f / 3), -0.4]} /><Sirena x={210} y={760} s={1} /><Sirena x={870} y={760} s={1} /></Cam></Stage>;
};
const P3: React.FC = () => { // que hay un incendio.
  const f = useCurrentFrame();
  return <Stage colores={['#ff8a2a', '#5a0a08']} bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 38], [1.02, 1.12])}><path d="M-300,1420 Q-100,300 540,300 Q1180,300 1380,1420 L1380,2300 L-300,2300 Z" fill="#a83048" {...P} strokeWidth={10} />{[0, 1, 2].map((k) => [-1, 1].map((g) => <path key={k + '' + g} d={`M${540 + g * 640},${640 + k * 230} Q${540 + g * 330},${600 + k * 230} ${540 + g * 300},${720 + k * 230} Q${540 + g * 360},${800 + k * 230} ${540 + g * 640},${780 + k * 230} Z`} fill="#e86a80" {...P} strokeWidth={8} />))}
    <circle cx={540} cy={1300} r={480} fill="#ffd23f" opacity={0.3} />{[[200, 1420, 1.5], [540, 1340, 2.3], [880, 1420, 1.5], [360, 1530, 1.2], [730, 1530, 1.2]].map(([x, y, s], i) => <Flama key={i} x={x} y={y} s={s * (1 + 0.06 * Math.sin(f / 2 + i))} />)}{Array.from({ length: 16 }).map((_, i) => { const p = ((f * 1.6 + i * 7) % 50) / 50; return <circle key={i} cx={120 + rnd(i) * 840 + Math.sin(p * 8) * 24} cy={1400 - p * 850} r={7 + rnd(i + 2) * 8} fill="#ffe08a" opacity={1 - p} />; })}</Cam></Stage>;
};
const P4: React.FC = () => { // El chile trae capsaicina,
  const f = useCurrentFrame();
  if (f < 22) return <Stage bokeh={false}><DefsH /><Cam {...camViaje(f, [[0, 540, 1040, 1], [8, 540, 1050, 1.1], [22, 540, 1080, 6]])}><Posada><ChileP x={540} y={1080} s={1.7} r={Math.sin(f / 3) * 4} /></Posada></Cam><rect width={1080} height={1920} fill="#e8222e" opacity={lin(f, [16, 22], [0, 1])} /></Stage>;
  const g = f - 22;
  return <Stage colores={['#e84a3a', '#4a060e']} bokeh={false}><DefsH /><Cam cx={540} cy={1060} s={ip(g, [0, 16], [1.7, 1])}><path d="M130,420 Q540,300 950,420 Q1010,1000 760,1400 Q640,1580 430,1680 Q470,1460 320,1300 Q60,980 130,420 Z" fill="url(#ch-rojo)" {...P} strokeWidth={14} /><path d="M210,470 Q540,370 870,470 Q920,960 690,1330 Q600,1470 510,1530 Q520,1380 400,1230 Q160,940 210,470 Z" fill="#ff9a7a" {...P} strokeWidth={8} /><path d="M470,410 Q540,390 610,410 Q640,800 590,1100 Q560,1260 520,1340 Q500,1180 480,1060 Q430,760 470,410 Z" fill="#fff0c8" {...P} strokeWidth={8} />
    {Array.from({ length: 18 }).map((_, i) => { const k = i % 2 ? 1 : -1, y = 520 + Math.floor(i / 2) * 84; return <g key={i} transform={`translate(${540 + k * (118 - Math.floor(i / 2) * 5)},${y}) rotate(${k * 24})`}><ellipse rx={36} ry={26} fill="#ffe08a" {...P} strokeWidth={5} /><ellipse cx={-9} cy={-7} rx={11} ry={6} fill="#fff" /></g>; })}
    {[[300, 760], [770, 700], [350, 1060], [730, 1040], [540, 900]].map(([x, y], i) => <Capsa key={i} x={x} y={y} s={0.56 * pop(g, 6 + i * 3)} seed={i} antifaz={false} />)}</Cam><Callout x={540} y={900} tx={560} ty={1590} t="Capsaicina" s={1.5} o={lin(g, [14, 22], [0, 1])} /></Stage>;
};
const P5: React.FC = () => { // una molécula tramposa.
  const f = useCurrentFrame();
  return <Stage colores={['#3a2a6a', '#08040f']}><path d="M440,-20 L640,-20 L1000,1560 L80,1560 Z" fill="#fff6c0" opacity={0.18} /><ellipse cx={540} cy={1500} rx={470} ry={76} fill="#fff6c0" opacity={0.3} /><DefsH /><Capsa x={ip(f, [0, 14], [1300, 370])} y={1120} s={ip(f, [14, 50], [2.5, 2.7])} ojos={f > 26 ? 'enojo' : 'feliz'} r={Math.sin(f / 5) * 5} /></Stage>;
};
const P6: React.FC = () => { // No quema de verdad,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={1050} s={ip(f, [0, 32], [1.03, 1.14])}><CalleNavidad><ChileP x={350} y={1130} s={1.35} ojos="feliz" boca="sonrisa" /><g transform="translate(790,1120)"><rect x={-52} y={-400} width={104} height={520} rx={52} fill="#fff" {...P} strokeWidth={9} /><rect x={-20} y={-120} width={40} height={260} fill="#3fa0ff" /><circle cy={180} r={100} fill="#3fa0ff" {...P} strokeWidth={9} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M14,${-340 + k * 66} l34,0`} stroke={INK} strokeWidth={7} />)}<Ojitos y={166} sep={34} r={23} tipo="feliz" piel="#3fa0ff" /><Boquita y={214} tipo="sonrisa" w={24} /></g></CalleNavidad></Cam><g transform="translate(560,720)"><Flama x={0} y={0} s={0.95} /><Tache x={30} y={30} s={1.7 * pop(f, 12)} /></g></Stage>;
};
const P7: React.FC = () => { // pero toca los mismos sensores
  const f = useCurrentFrame();
  const a = lin(f, [22, 32], [0, 1]);
  return <Stage colores={['#ffb08a', '#a8405a']} bokeh={false}><Cam cx={540} cy={ip(f, [0, 40], [1000, 1060])} s={ip(f, [0, 24, 34], [1, 1.08, 1.25])}><MembranaTRP y0={1110} abre={a} ojos={a > 0.3 ? 'susto' : 'normal'} /><Capsa x={ip(f, [0, 22], [240, 520])} y={ip(f, [0, 22], [560, 860])} s={1.15} r={ip(f, [0, 22], [-30, 0])} /></Cam>{f > 21 && <Impacto x={540} y={960} t={(f - 21) / 14} r={360} c="#fff6a0" />}<Callout x={690} y={1200} tx={620} ty={1590} t="Sensor TRPV1" s={1.4} o={lin(f, [8, 16], [0, 1])} /></Stage>;
};
const P8: React.FC = () => { // que detectan el calor.
  const f = useCurrentFrame();
  return <Stage colores={['#ffb08a', '#a8405a']} bokeh={false}><Cam cx={540} cy={1040} s={1.02}><MembranaTRP y0={1140} abre={1} ojos="susto" xs={[270, 810]} /><Flama x={270} y={820} s={1.45} /><Capsa x={790} y={830} s={1.05} /></Cam><text x={540} y={860} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={200 * pop(f, 14)} fill="#fff" stroke={INK} strokeWidth={24} paintOrder="stroke">=</text><Callout x={270} y={980} tx={290} ty={540} t="Calor real" s={1.15} o={lin(f, [4, 12], [0, 1])} /><Callout x={790} y={740} tx={810} ty={640} t="Chile" s={1.3} o={lin(f, [16, 24], [0, 1])} /></Stage>;
};
const P9: React.FC = () => { // Es una falsa alarma…
  const f = useCurrentFrame();
  const j = ip(f, [10, 20], [0, 90]);
  return <Stage bokeh={false}><rect width={1080} height={1920} fill="#8a96b0" />{Array.from({ length: 16 }).map((_, r) => Array.from({ length: 8 }).map((_, c) => <rect key={r + '-' + c} x={c * 150 - (r % 2) * 75} y={r * 126} width={142} height={118} rx={6} fill="#98a4be" />))}<DefsH /><Cam cx={540} cy={1040} s={ip(f, [0, 18, 28], [1, 1.04, 1.14])}><Sirena x={560} y={640} s={1.2} /><rect x={350} y={760} width={420} height={520} rx={40} fill="#e8303f" {...P} strokeWidth={12} /><rect x={400} y={810} width={320} height={90} rx={16} fill="#fff" {...P} /><Flama x={560} y={866} s={0.36} cara={false} /><g transform={`translate(0,${j})`}><rect x={440} y={960} width={240} height={70} rx={24} fill="#fff" {...P} strokeWidth={9} /><path d="M490,960 L490,930 M630,960 L630,930" stroke={INK} strokeWidth={18} strokeLinecap="round" /></g><g transform={`translate(0,${j})`}><Tubo d="M330,1290 Q420,1200 500,1020" w={36} c="#ff6a2a" /></g><Capsa x={250} y={1330} s={1.35} ojos={f > 18 ? 'feliz' : 'normal'} /></Cam>{f > 19 && <rect width={1080} height={1920} fill="#ff2a2a" opacity={0.16 + 0.12 * Math.sin(f / 2.4)} />}</Stage>;
};
const P10: React.FC = () => { // con salsa.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={1050} s={1.06}><Posada><ChileP x={540} y={1040 - Math.abs(Math.sin(f / 3)) * 50} s={1.15} r={Math.sin(f / 3) * 12} maracas ojos="feliz" /><g transform="translate(540,1420)"><ellipse cy={92} rx={240} ry={26} fill="#000" opacity={0.3} />{[-150, 0, 150].map((x) => <path key={x} d={`M${x - 34},50 L${x - 16},104 L${x + 16},104 L${x + 34},50 Z`} fill="#4a4a58" {...P} />)}<path d="M-240,-50 Q-220,70 0,74 Q220,70 240,-50 Z" fill="#5a5a6a" {...P} strokeWidth={9} /><ellipse cy={-50} rx={240} ry={50} fill="#4a4a58" {...P} strokeWidth={9} /><ellipse cy={-48} rx={206} ry={36} fill="#d8301e" />{[[-110, -52], [-30, -38], [60, -58], [130, -46]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={13} fill={i % 2 ? '#4cba4a' : '#ffe08a'} stroke={INK} strokeWidth={4} />)}</g></Posada></Cam></Stage>;
};
const P11: React.FC = () => { // El aviso viaja por el nervio trigémino,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><g transform={`translate(${ip(f, [0, 30], [540, 500])},1060) scale(${ip(f, [0, 30], [1.5, 2])})`}><CabezaCorte x={0} y={0} s={1} brillo={lin(f, [36, 50], [0, 1])} /><Trigemino p={lin(f, [6, 16], [0, 1])} /></g><Callout x={680} y={1160} tx={560} ty={1610} t="Nervio trigémino" s={1.35} o={lin(f, [16, 24], [0, 1])} /></LaminaDoc>;
};
const P12: React.FC = () => { // el cable que conecta tu cara con tu cerebro.
  const f = useCurrentFrame();
  const d = 'M300,1290 Q420,1560 620,1420 Q800,1300 740,1080';
  return <Stage colores={['#6a4ad8', '#120830']}><DefsH /><Cam cx={540} cy={1060} s={ip(f, [0, 74], [1, 1.08])}><Tubo d={d} w={44} c="#ffd23f" /><path d={d} fill="none" stroke="#fff" strokeWidth={14} strokeDasharray="30 70" strokeDashoffset={-f * 11} strokeLinecap="round" /><g transform="translate(740,860) scale(1.5)"><Cerebro ojos={f > 34 ? 'susto' : 'normal'} boca={f > 34 ? 'o' : 'sonrisa'} mira={[-0.6, 0.6]} /></g><NarizP x={300} y={1130} s={1.15} piel={PIEL} ojos="susto" boca="grande" roja={0.6} />{f > 34 && [0, 1, 2].map((k) => <path key={k} d="M0,-60 L-16,-10 L8,-10 L-4,50" transform={`translate(${560 + k * 180},${640 - (k % 2) * 40}) rotate(${(k - 1) * 24})`} stroke="#ffd23f" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}</Cam></Stage>;
};
const P13: React.FC = () => { // Y tu nariz responde como bombera:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={1040} s={ip(f, [0, 58], [1, 1.12])}><CalleNavidad><NarizP x={ip(f, [0, 16], [1300, 540])} y={1130 - Math.abs(Math.sin(f / 3)) * (f < 18 ? 50 : 10)} s={1.7} piel={PIEL} ojos="enojo" boca="grande" acc="bombera" /></CalleNavidad></Cam></Stage>;
};
const P14: React.FC = () => { // ¡agua para todos!
  const f = useCurrentFrame();
  return <Stage colores={['#3fa8e8', '#062a50']} bokeh={false}><DefsH /><Cam cx={540} cy={1040} s={1.04}><NarizP x={540} y={930} s={1.15} piel={PIEL} ojos="feliz" boca="grande" acc="bombera" />{[-1, 1].map((g) => { const d = `M${540 + g * 88},1085 Q${540 + g * 140},1280 ${540 + g * (240 + Math.sin(f / 3) * 40)},1720`; return <g key={g} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={118} /><path d={d} stroke="#6ec8ff" strokeWidth={100} /><path d={d} stroke="#fff" strokeWidth={22} strokeDasharray="60 50" strokeDashoffset={-f * 22} opacity={0.8} /></g>; })}{Array.from({ length: 18 }).map((_, i) => { const p = ((f * 1.4 + i * 5) % 30) / 30, g = i % 2 ? 1 : -1; return <circle key={i} cx={540 + g * (180 + p * 340 * rnd(i))} cy={1380 + p * 300 - Math.sin(p * 3) * 300 * rnd(i + 3)} r={14 + rnd(i) * 14} fill="#bfeaff" stroke={INK} strokeWidth={5} />; })}</Cam></Stage>;
};
const P15: React.FC = () => { // Bueno… moco.
  const f = useCurrentFrame();
  const m = f > 18;
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={ip(f, [0, 24], [1000, 940])} s={ip(f, [0, 16, 26], [1.1, 1.15, 1.6])}><Cocina><Persona r={CHELA} x={540} y={1110} s={1.05} cabeza={{ boca: m ? 'ondulada' : 'plana', cejas: 'cansado', parpado: 0.35, mira: m ? [0, 0.8] : [0, 0], rubor: 1 }} /></Cocina><Mocos x={540} y={1110} s={1.05} k={ip(f, [10, 30], [0.2, 1.5])} /></Cam>{m && <Gotita x={880} y={1430 + Math.sin(f / 4) * 10} s={1.3 * pop(f, 18)} c={MOCO} ojos="feliz" boca="grande" />}</Stage>;
};
const P16: React.FC = () => { // Tiene hasta nombre elegante:
  const f = useCurrentFrame();
  return <Stage colores={['#8a2a5a', '#1e0614']}><DefsH />{[-1, 1].map((g) => <path key={g} d={`M${540 + g * 560},-20 Q${540 + g * 300},700 ${540 + g * 560},1940 Z`} fill="#c8203a" {...P} strokeWidth={10} />)}<Cam cx={540} cy={1060} s={ip(f, [0, 44], [0.98, 1.1])}><rect x={330} y={1410} width={420} height={260} rx={14} fill="#f4e8d0" {...P} strokeWidth={9} /><rect x={296} y={1380} width={488} height={52} rx={12} fill="#fff8e8" {...P} strokeWidth={9} /><NarizP x={540} y={1130} s={1.35} piel={PIEL} ojos="normal" boca="sonrisa" acc="elegante" mira={[Math.sin(f / 7) * 0.6, -0.3]} /></Cam></Stage>;
};
const P17: React.FC = () => { // rinitis gustativa.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 24], [900, 1050])} s={ip(f, [0, 24], [1.7, 1.02])}><MucosaNasal y0={930} moco={ip(f, [4, 34], [0.1, 1])} /></Cam><Callout x={520} y={820} tx={420} ty={590} t="Moco" s={1.4} o={lin(f, [14, 22], [0, 1])} /><Callout x={560} y={1235} tx={450} ty={1620} t="Glándula" s={1.4} o={lin(f, [22, 30], [0, 1])} /></Stage>;
};
const P18: React.FC = () => { // No es alergia
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={1.08}><Parque><g transform={`translate(540,1100) rotate(${Math.sin(f / 5) * 5})`}><path d="M0,0 L0,460" stroke={INK} strokeWidth={42} /><path d="M0,0 L0,460" stroke="#4cba4a" strokeWidth={28} />{Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cy={-170} rx={56} ry={110} fill={i % 2 ? '#ff8ab0' : '#ffb0cc'} {...P} strokeWidth={7} transform={`rotate(${i * 36})`} />)}<circle r={112} fill="#ffd23f" {...P} strokeWidth={8} /><Ojitos y={-10} sep={40} r={28} tipo="feliz" piel="#ffd23f" /><Boquita y={42} tipo="sonrisa" w={34} /></g>{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={((i * 97 + f * 7) % 1100)} cy={640 + rnd(i) * 700 + Math.sin(f / 4 + i) * 20} r={13} fill="#ffe45a" stroke={INK} strokeWidth={4} />)}</Parque></Cam><Tache x={820} y={1420} s={2.6 * pop(f, 8)} /></Stage>;
};
const P19: React.FC = () => { // ni es gripa.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><g transform={`translate(540,1080) rotate(${Math.sin(f / 4) * 9}) scale(1.15)`}>{Array.from({ length: 14 }).map((_, i) => <g key={i} transform={`rotate(${i * 360 / 14})`}><path d="M0,-200 L0,-280" stroke={INK} strokeWidth={26} /><path d="M0,-200 L0,-280" stroke="#7ed957" strokeWidth={14} /><circle cy={-292} r={27} fill="#ff6a8a" {...P} strokeWidth={6} /></g>)}<circle r={214} fill="#5ab84a" {...P} strokeWidth={10} /><circle cx={-60} cy={-80} r={62} fill="#fff" opacity={0.25} />{[[110, 90], [-130, 70], [60, -140]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={26} fill="#3a8a34" />)}<Ojitos y={-20} sep={70} r={48} tipo="enojo" piel="#5ab84a" /><Boquita y={76} tipo="grande" w={56} /></g><Tache x={840} y={1430} s={2.6 * pop(f, 8)} /></LaminaDoc>;
};
const P20: React.FC = () => { // ¿Y para apagar la boca?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 30], [1000, 960])} s={ip(f, [0, 30], [1.1, 1.35])}><Cocina><Persona r={CHELA} x={540} y={1130} s={1.05} mov={rebote(f, 1.6, 0.5)} cabeza={{ boca: 'abierta', cejas: 'preocupado', rubor: 1, sudor: 1 }} brazoI={{ e: [-280, 120], m: [-240, -60 + Math.sin(f / 1.6) * 40], mano: 'abierta' }} brazoD={{ e: [280, 120], m: [240, -60 - Math.sin(f / 1.6) * 40], mano: 'abierta' }} /></Cocina>{[[540, 1050, 0.62], [470, 1080, 0.4], [612, 1080, 0.4]].map(([x, y, s], i) => <Flama key={i} x={x} y={y} s={s * (1 + 0.1 * Math.sin(f / 2 + i))} cara={i === 0} />)}</Cam></Stage>;
};
const P21: React.FC = () => { // El agua ayuda poquito.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><g transform="translate(300,1120)"><ellipse cy={330} rx={180} ry={24} fill="#000" opacity={0.3} /><path d="M-160,-320 L160,-320 L120,320 L-120,320 Z" fill="#e8faff" {...P} strokeWidth={11} /><path d={`M-146,-180 Q-70,${-214 + Math.sin(f / 4) * 16} 0,-180 T146,-180 L112,300 L-112,300 Z`} fill="#4ab8f0" /><path d="M-116,-270 L-86,200" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} /><Ojitos y={10} sep={54} r={36} tipo={f > 30 ? 'susto' : 'feliz'} piel="#4ab8f0" /><Boquita y={86} tipo={f > 30 ? 'plana' : 'grande'} w={36} /></g><Flama x={790} y={1230} s={ip(f, [10, 40], [2.6, 2.15])} />{[0, 1, 2].map((k) => { const p = lin(f, [6 + k * 8, 26 + k * 8], [0, 1]); return p > 0 && p < 1 ? <Gotita key={k} x={430 + p * 300} y={960 - Math.sin(p * 3.1) * 260 + p * 160} s={0.7} c="#6ec8ff" cara={false} /> : null; })}</LaminaDoc>;
};
const P22: React.FC = () => { // En los estudios, la leche funcionó mejor,
  const f = useCurrentFrame();
  if (f < 26) return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 26], [1.08, 1.18])}><Laboratorio><Persona r={REPARTO.ramiro} x={540} y={1110} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoD={{ e: [270, 130], m: [270, -90], mano: 'señala' }} /></Laboratorio></Cam></Stage>;
  const g = f - 26;
  const F = (x: number, s: number) => <Flama x={x} y={870} s={s} />;
  return <LaminaDoc tono="noche"><DefsH /><rect x={70} y={560} width={940} height={1020} rx={50} fill="#fff7ea" {...P} strokeWidth={10} /><path d="M540,620 L540,1520" stroke="#d8c8a8" strokeWidth={8} strokeDasharray="30 20" />{F(300, ip(g, [6, 26], [1.5, 1.15]))}{F(780, ip(g, [6, 30], [1.5, 0.35]))}<g transform="translate(300,1300) scale(0.62)"><path d="M-160,-320 L160,-320 L120,320 L-120,320 Z" fill="#e8faff" {...P} strokeWidth={12} /><path d="M-146,-180 Q0,-220 146,-180 L112,300 L-112,300 Z" fill="#4ab8f0" /><Ojitos y={20} sep={54} r={36} tipo="normal" piel="#4ab8f0" /><Boquita y={96} tipo="plana" w={36} /></g><Leche x={780} y={1300} s={0.88} /><Palomita x={920} y={700} s={1.7 * pop(g, 26)} /></LaminaDoc>;
};
const P23: React.FC = () => { // incluso la descremada.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={1060} s={ip(f, [0, 46], [1, 1.1])}><Cocina barraY={1440}><Leche x={310} y={1210} s={1.12} ojos="normal" boca="sonrisa" /><Leche x={760} y={1210 - Math.abs(Math.sin(f / 4)) * 30} s={1.12} flaca banda="#ff5a8a" /></Cocina></Cam><Palomita x={900} y={740} s={1.8 * pop(f, 18)} /><Callout x={760} y={1330} tx={560} ty={1640} t="Sin grasa" s={1.3} o={lin(f, [16, 24], [0, 1])} /></Stage>;
};
const P24: React.FC = () => { // Parece que sus proteínas
  const f = useCurrentFrame();
  return <Stage colores={['#e8f2ff', '#7a9ad8']} bokeh={false}><DefsH />{[[280, 780, 1.3], [760, 720, 1.1], [540, 1130, 2], [220, 1430, 1.2], [860, 1400, 1.4]].map(([x, y, s], i) => <Caseina key={i} x={x} y={y} s={s * pop(f, i * 3)} seed={i} />)}<Callout x={600} y={1260} tx={420} ty={1610} t="Caseína" s={1.6} o={lin(f, [14, 22], [0, 1])} /></Stage>;
};
const P25: React.FC = () => { // ayudan a quitar la capsaicina.
  const f = useCurrentFrame();
  const q = ip(f, [22, 54], [0, 1]);
  return <Stage colores={['#dce8ff', '#8a9ad0']} bokeh={false}><Cam cx={540} cy={1030} s={ip(f, [0, 60], [1.1, 1])}><MembranaTRP y0={1140} abre={1 - lin(f, [26, 40], [0, 1])} ojos={f > 34 ? 'feliz' : 'susto'} /><g transform={`translate(${q * 640},${-q * 90}) rotate(${q * 14},520,860)`}><Capsa x={520} y={890} s={1.05} ojos={f > 18 ? 'susto' : 'feliz'} boca={f > 18 ? 'o' : 'grande'} /><Caseina x={ip(f, [0, 18], [-200, 370])} y={ip(f, [0, 18], [500, 800])} s={1.1} abraza /><Caseina x={ip(f, [4, 20], [1300, 730])} y={ip(f, [4, 20], [500, 780])} s={1.1} abraza seed={3} /></g></Cam></Stage>;
};
const Mesa: React.FC<{ children?: React.ReactNode }> = ({ children }) => <Comedor mesaY={1380} tono={0.35}><Pino x={960} y={1300} s={0.85} luces nieve={false} />{children}</Comedor>;
const P26: React.FC = () => { // Así que si en la cena de Navidad
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={1050} s={ip(f, [0, 52], [1.14, 1])}><Mesa><Persona r={{ ...REPARTO.beto, ropa: 'navideno', color: '#2f8a5a', colorS: '#1e6a42', color2: '#ffe08a', manga: 'larga' }} x={190} y={1120} s={0.72} mov={rebote(f, 1, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} {...pose('saluda', f)} /><Persona r={{ ...REPARTO.diego, ropa: 'navideno', color: '#3f6fd8', colorS: '#2a50a8', color2: '#fff4e0' }} x={890} y={1120} s={0.72} mov={rebote(f + 5, 1, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('celebra', f)} /><Persona r={CGALA} x={540} y={1080} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} /></Mesa><Pozole x={540} y={1330} s={0.95} cara={false} /></Cam></Stage>;
};
const P27: React.FC = () => { // te ven llorando y moqueando,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={990} s={ip(f, [0, 14, 52], [1.1, 1.4, 1.5])}><Mesa><Persona r={CGALA} x={540} y={1130} s={1.02} mov={rebote(f, 1.4, 0.3)} cabeza={{ boca: 'triste', cejas: 'preocupado', rubor: 1, parpadea: false }} /></Mesa><Lagrimones x={540} y={1130} s={1.02} /><Mocos x={540} y={1130} s={1.02} k={lin(f, [16, 34], [0.2, 1.2])} /></Cam></Stage>;
};
const P28: React.FC = () => { // no digas que te enchilaste.
  const f = useCurrentFrame();
  return <Stage colores={['#e8a03a', '#3a1604']}><DefsH /><Cam cx={540} cy={1060} s={ip(f, [0, 46], [1, 1.1])}><ChileP x={540} y={1090} s={1.7} r={Math.sin(f / 5) * 5} ojos={f > 16 ? 'susto' : 'feliz'} boca={f > 16 ? 'o' : 'grande'} /></Cam><Tache x={780} y={1400} s={3 * pop(f, 14)} /></Stage>;
};
const P29: React.FC = () => { // Di que te emocionó el pozole.
  const f = useCurrentFrame();
  const g = f > 66;
  return <Stage bokeh={false}><DefsH /><Cam cx={540} cy={ip(f, [30, 44], [1040, 1060])} s={ip(f, [0, 40], [1.12, 1])}><Posada><Persona r={CGALA} x={540} y={1010} s={0.95} cabeza={{ boca: g ? 'grande' : 'sonrisa', cejas: g ? 'picaro' : 'preocupado', rubor: 1, dormido: f < 30, ojoGuino: g && f < 94 }} brazoI={{ e: [-230, 200], m: [-190, 330], mano: 'abierta' }} brazoD={{ e: [220, 230], m: [30, 130], mano: 'abierta', rot: -60 }} /></Posada>{f < 66 && <Lagrimones x={540} y={1010} s={0.95} />}<Pozole x={540} y={ip(f, [16, 34], [2100, 1400])} s={1.35} />{[0, 1, 2, 3].map((k) => { const p = ((f + k * 20) % 80) / 80; return f > 30 ? <Corazon key={k} x={[120, 235, 845, 960][k] + Math.sin(p * 7 + k) * 24} y={1250 - p * 640} s={0.8 + (k % 2) * 0.4} o={1 - p} /> : null; })}</Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [58, P2, 'destello'], [94, P3, 'zoom'], [132, P4, 'barrido'], [188, P5, 'fundido'], [240, P6, 'empuje'], [274, P7, 'zoom'], [324, P8, 'fundido'], [370, P9, 'barrido'], [418, P10, 'destello'],
  [452, P11, 'iris'], [522, P12, 'zoom'], [600, P13, 'barrido'], [661, P14, 'empuje'], [706, P15, 'destello'], [754, P16, 'barrido'], [800, P17, 'zoom'], [857, P18, 'barrido'], [881, P19, 'barrido'], [915, P20, 'destello'],
  [965, P21, 'fundido'], [1020, P22, 'barrido'], [1096, P23, 'empuje'], [1145, P24, 'zoom'], [1184, P25, 'fundido'], [1248, P26, 'iris'], [1302, P27, 'zoom'], [1356, P28, 'barrido'], [1404, P29, 'iris'],
];
const CLAVES = ['moquear?', 'nariz', 'incendio.', 'capsaicina,', 'tramposa.', 'quema', 'sensores', 'calor.', 'alarma…', 'salsa.', 'trigémino,', 'cerebro.', 'bombera:', 'agua', 'moco.', 'elegante:', 'gustativa.', 'alergia', 'gripa.', 'boca?', 'poquito.', 'leche', 'descremada.', 'proteínas', 'capsaicina.', 'Navidad', 'moqueando,', 'enchilaste.', 'pozole.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
