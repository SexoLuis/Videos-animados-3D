/**
 * ¿Por qué el vello de abajo no crece como tu cabello? (2026-12-25, tercera tanda). Protagonista: Diego. Con Memo, Mariana, Ximena, la Dra. Lupe y el Dr. Ramiro.
 * Metáfora: el vello = un arbusto en maceta; el folículo = fábrica con reloj. Nada explícito.
 * Ciencia: fase de crecimiento ≈6-9 meses y 6-9 cm (Better Health Channel) vs. años en la cabeza; rasurar no engrosa (Mayo Clinic). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, Playa, CalleNavidad, Posada } from '../../lib/Invierno';
import { Oficina, Laboratorio } from '../../lib/Lugares';
import { Bano, Parque, RayoDolor } from '../../lib/Escenas2';
import { Reloj } from '../../lib/Escenarios';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { BurbujaSueno } from '../../lib/Utileria';
import { Jabon, DefsC } from '../../lib/Comezon';
import { RelojChecador } from '../../lib/Mujeres';
import { Azulejo } from '../../lib/Flota';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal, Gotita } from '../../lib/Piezas';
import { Palomita, Tache } from '../../lib/Cancer';
import { DefsPl, Pelin, Arbusto, Folic, MatrizCel, Engrane, Regla, RastrilloG, PieCorte, Melena } from '../../lib/Pelo';
import tiempos from './tiempos.json';

export const TOTAL = 1420;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const DIE: Rasgos = { ...REPARTO.diego, gorra: undefined, ropa: 'albornoz', color: '#5ab8e8', colorS: '#3a90c0', color2: '#e8f8ff', manga: 'corta', extras: [] };
const DIEC: Rasgos = { ...REPARTO.diego, ropa: 'navideno', color: '#2f9a5a', colorS: '#1e7a42', color2: '#ffd23f', manga: 'larga', extras: [] };
const DIEP: Rasgos = { ...REPARTO.diego, ropa: 'playera', color: '#ff8a4a', colorS: '#d8682a', manga: 'corta', extras: [] };
const MEMO: Rasgos = { ...REPARTO.memo, ropa: 'chamarra', color: '#8a2a3a', colorS: '#6a1a2a', color2: '#f4f1ea', manga: 'larga' };
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'vestido', color: '#2f9a8a', colorS: '#1e7a6a', color2: '#ffd23f', manga: 'ninguna' };
const RAM = REPARTO.ramiro, LUP = REPARTO.doctora, XIM = REPARTO.ximena;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const abraza = { brazoI: { e: [-250, 190] as [number, number], m: [-130, 330] as [number, number], mano: 'abierta' as const, rot: 60 }, brazoD: { e: [250, 190] as [number, number], m: [130, 330] as [number, number], mano: 'abierta' as const, rot: -60 } };

const P1: React.FC = () => { // ¿Por qué el vello de abajo
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsPl /><Cam {...camViaje(f, [[0, 540, 960, 1.7], [8, 540, 980, 1.6], [24, 540, 1330, 1.75], [51, 540, 1330, 1.85]])}><Bano lavaboY={2300}><Persona r={DIE} x={540} y={1160} s={1.05} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 1], parpadea: false }} {...abraza} /><Arbusto x={540} y={1490} s={0.82} ojos={f > 16 ? 'normal' : 'cerrados'} mira={[0, -1]} /></Bano></Cam></Stage>;
};
const P2: React.FC = () => { // no crece como tu cabello?
  const f = useCurrentFrame(), L = ip(f, [2, 40], [330, 980]);
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={1060} s={ip(f, [0, 55], [1.02, 1.12])}><CalleNavidad suelo={1500}><Melena x={330} y={780} w={205} largo={L} c="#d8a03a" cl="#fff0a8" /><Pers pantalon="#3a3a6a" r={MEMO} x={330} y={1180} s={0.98} mov={rebote(f, 1, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-300, 40], m: [-230, -170], mano: 'abierta' }} brazoD={{ e: [230, 200], m: [200, 380] }} /><Arbusto x={810} y={1470} s={0.95} ojos="susto" boca="triste" mira={[-1, -0.6]} corte={0.25} gorro /></CalleNavidad></Cam></Stage>;
};
const P3: React.FC = () => { // Porque tiene contrato temporal.
  const f = useCurrentFrame(), g = f > 30, [dx, dy] = g ? shake(f, 16 * Math.exp(-(f - 30) / 6)) : [0, 0];
  return <Stage bokeh={false}><DefsPl /><Cam cx={540 + dx} cy={1070 + dy} s={ip(f, [0, 10, 61], [1.35, 1.04, 1.12])}><Oficina mesaY={2300} silla={false}><rect x={-300} y={1500} width={1700} height={900} fill="#8a5a3a" {...P} strokeWidth={12} /><path d="M-300,1530 L1400,1530" stroke="#fff" strokeOpacity={0.3} strokeWidth={12} />
    <Pelin x={270} y={1240} s={1.12} casco="#ffd23f" ojos={g ? 'susto' : 'feliz'} boca={g ? 'o' : 'sonrisa'} brazos={[30, 70]} />
    <g transform="translate(720,1110) rotate(5)"><rect x={-250} y={-330} width={520} height={690} rx={20} fill="#000" opacity={0.25} /><rect x={-262} y={-344} width={520} height={690} rx={20} fill="#fffaf0" {...P} strokeWidth={11} /><rect x={-200} y={-290} width={390} height={44} rx={16} fill="#3f7fe0" />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-200} y={-206 + i * 50} width={[390, 340, 380, 300, 370, 200][i]} height={20} rx={10} fill="#c8c4bc" />)}<path d="M-190,250 q40,-70 60,0 t60,-10 t70,-6" fill="none" stroke="#2a4ac8" strokeWidth={11} strokeLinecap="round" /><path d="M-200,286 L60,286" stroke={INK} strokeWidth={6} />
      {f > 22 && <g transform={`rotate(-14) scale(${ip(f, [22, 30], [3, 1])})`} opacity={lin(f, [22, 27], [0, 1])}><rect x={-245} y={-66} width={490} height={136} rx={22} fill="#fff" fillOpacity={0.75} stroke="#e8303a" strokeWidth={16} /><text y={28} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={80} fill="#e8303a">TEMPORAL</text></g>}</g>{g && <Impacto x={720} y={1110} t={(f - 30) / 14} r={420} c="#ffd23f" />}</Oficina></Cam></Stage>;
};
const P4: React.FC = () => { // Cada pelo nace en una fábrica bajo tu piel:
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsPl /><Cam {...camViaje(f, [[0, 540, 700, 1.7], [22, 540, 760, 1.35], [60, 540, 1390, 1.5], [84, 540, 1390, 1.62]])}><Folic largo={330} ojos={f > 52 ? 'feliz' : 'cerrados'} /></Cam></LaminaDoc>;
};
const P5: React.FC = () => { // el folículo.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsPl /><Cam cx={540} cy={1130} s={ip(f, [0, 10, 36], [1.5, 0.98, 1.02])}><Folic largo={260} /></Cam><Callout x={690} y={1215} tx={735} ty={1010} t="Folículo" s={1.6} o={lin(f, [3, 8], [0, 1])} /><Callout x={350} y={900} tx={300} ty={1050} t="Grasa" s={1.6} o={lin(f, [10, 15], [0, 1])} /><Callout x={720} y={1410} tx={600} ty={1590} t="Sangre" s={1.6} o={lin(f, [16, 21], [0, 1])} /></LaminaDoc>;
};
const P6: React.FC = () => { // Y cada fábrica trae su reloj.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsPl /><Cam cx={540} cy={ip(f, [0, 14], [1180, 1330])} s={ip(f, [0, 14, 66], [1, 1.75, 1.9])}><Folic largo={260} reloj={(f / 9) % 12} /></Cam></LaminaDoc>;
};
const P7: React.FC = () => { // En tu cabeza, trabaja años
  const f = useCurrentFrame(), n = Math.min(6, 1 + Math.floor(f / 8));
  return <LaminaDoc tono="noche"><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 56], [0.94, 1])}><Folic largo={ip(f, [0, 50], [200, 900])} reloj={(f / 2.4) % 12} /></Cam><g transform={`translate(880,700) rotate(5) scale(${1.2 + 0.12 * Math.max(0, 1 - (f % 8) / 4)})`}><HojaCal x={0} y={0} c="#7a5ae0"><T x={0} y={58} t={String(n)} k={130} c="#ffd23f" /></HojaCal></g><T x={880} y={960} t="años" k={74} o={lin(f, [28, 34], [0, 1])} /></LaminaDoc>;
};
const P8: React.FC = () => { // sin parar.
  const f = useCurrentFrame(), [dx, dy] = shake(f, 6), h = (k: number) => 90 + 60 * Math.sin(f / 1.6 + k);
  return <Stage bokeh={false}><DefsPl /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 26], [1.02, 1.12])}><MatrizCel vel={2.4} /><Ojitos x={540} y={1090} sep={64} r={46} tipo="susto" piel="#5a3018" /><Boquita x={540} y={1180} tipo="grande" w={44} /><Pelin x={215} y={1280} s={1.05} casco="#ffd23f" ojos="enojo" boca="grande" brazos={[30, h(0)]} mazo seed={1} /><Pelin x={870} y={1280} s={1.05} casco="#ff8a4a" ojos="enojo" boca="grande" brazos={[30, h(2)]} mazo seed={4} /></Cam></Stage>;
};
const P9: React.FC = () => { // Por eso el cabello te puede llegar a la cintura.
  const f = useCurrentFrame(), L = ip(f, [6, 52], [300, 800]);
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={ip(f, [0, 50], [980, 1090])} s={ip(f, [0, 50, 74], [1.2, 1, 1.05])}><Posada piso={1580}><Melena x={540} y={760} w={270} largo={L} c="#c8402a" cl="#ff9a6a" /><Pers pantalon="#5a2a6a" r={ANA} x={540} y={1180} s={1} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.7, 0.6] }} {...pose('jarras', f)} /><g opacity={lin(f, [6, 12], [0, 1])}><path d={`M850,${790} L850,${760 + L}`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M850,${790} L850,${760 + L}`} stroke="#ffd23f" strokeWidth={17} strokeLinecap="round" />{[790, 760 + L].map((y, i) => <path key={i} d={`M800,${y} L900,${y}`} stroke={INK} strokeWidth={26} strokeLinecap="round" />)}{[790, 760 + L].map((y, i) => <path key={'a' + i} d={`M802,${y} L898,${y}`} stroke="#ffd23f" strokeWidth={13} strokeLinecap="round" />)}</g></Posada></Cam></Stage>;
};
const P10: React.FC = () => { // Abajo, el turno dura
  const f = useCurrentFrame(), g = Math.max(0, Math.sin(Math.min(Math.PI, Math.max(0, (f - 12) / 5))));
  return <Stage colores={['#2a8a8a', '#062a34']} bokeh={false}><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 39], [1.02, 1.14])}>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-300 + i * 220} y={-300} width={200} height={1880} fill="#3a9a9a" opacity={0.4} />)}<rect x={-300} y={1560} width={1700} height={900} fill="#4a3a34" {...P} strokeWidth={12} /><RelojChecador x={760} y={1080} s={1.45} golpe={g} /><Pelin x={330} y={1290} s={1.2} casco="#ffd23f" ojos="normal" mira={[1, -0.3]} brazos={[20, 90 + g * 30]} /></Cam></Stage>;
};
const P11: React.FC = () => { // de seis a nueve meses.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 52], [1, 1.05])}><T x={540} y={700} t="6 – 9 meses" k={124} c="#ffd23f" />
    {Array.from({ length: 12 }).map((_, i) => { const on = f > 2 + i * 2.6, c = i < 6 ? '#7ed957' : i < 9 ? '#ffb03a' : '#8a8a9a', vivo = i < 9; return <g key={i} transform={`translate(${186 + (i % 4) * 236},${900 + Math.floor(i / 4) * 262}) scale(${on ? 0.9 * pop(f, 2 + i * 2.6) : 0})`} opacity={vivo ? 1 : 0.55}><HojaCal x={0} y={0} c={c}>{vivo ? <T x={0} y={50} t={String(i + 1)} k={110} c={c} /> : <g><Ojitos y={0} sep={34} r={22} tipo="cerrados" piel="#fff" /><Boquita y={46} tipo="plana" w={20} /></g>}</HojaCal></g>; })}</Cam></LaminaDoc>;
};
const P12: React.FC = () => { // El pelito llega a unos nueve centímetros,
  const f = useCurrentFrame(), h = ip(f, [4, 56], [0.6, 9]), top = 1500 - h * 84, k = `M430,1520 C${430 + 60},${1520 - h * 25} ${430 - 70},${1520 - h * 55} 430,${top}`;
  return <LaminaDoc tono="petroleo"><DefsPl /><Cam cx={540} cy={1090} s={ip(f, [0, 72], [1, 1.05])}><rect x={-300} y={1500} width={1700} height={900} fill="url(#pl-de)" {...P} strokeWidth={12} /><rect x={-300} y={1500} width={1700} height={90} fill="url(#pl-ep)" {...P} strokeWidth={10} /><Regla x={640} y0={1500} n={10} />
    <path d={k} fill="none" stroke={INK} strokeWidth={68} strokeLinecap="round" /><path d={k} fill="none" stroke="#7a4424" strokeWidth={50} strokeLinecap="round" /><path d={k} fill="none" stroke="#d89a6a" strokeWidth={10} strokeLinecap="round" transform="translate(-12,0)" />
    <g transform={`translate(430,${top - 10})`}><circle r={84} fill="#7a4424" {...P} strokeWidth={9} /><ellipse cx={-30} cy={-44} rx={26} ry={13} fill="#fff" opacity={0.45} /><Ojitos y={-4} sep={32} r={25} tipo={f > 54 ? 'feliz' : 'normal'} mira={[0.8, 0]} piel="#7a4424" /><Boquita y={42} tipo={f > 54 ? 'grande' : 'plana'} w={24} /></g>
    <path d={`M530,${top} L630,${top}`} stroke="#fff" strokeWidth={10} strokeDasharray="20 12" /><T x={200} y={top + 20} t={`${Math.round(h)} cm`} k={104} c="#ffd23f" /></Cam></LaminaDoc>;
};
const P13: React.FC = () => { // se cae…
  const f = useCurrentFrame(), k = ip(f, [2, 12], [0, 1]);
  return <LaminaDoc tono="noche"><DefsPl /><Cam cx={540} cy={1040} s={ip(f, [0, 25], [1.02, 1.08])}><Folic largo={0} suelta={900} apaga={k} ojos="cerrados" boca="bostezo" engranes /><g transform={`translate(${ip(f, [2, 26], [540, 720])},${ip(f, [2, 10, 26], [760, 600, 690])}) rotate(${ip(f, [2, 26], [0, 62])})`}><Pelin x={0} y={0} s={0.85} ojos="susto" boca="o" maleta brazos={[120, 130]} /></g></Cam></LaminaDoc>;
};
const P14: React.FC = () => { // y contratan a otro.
  const f = useCurrentFrame();
  return <Stage colores={['#ffb03a', '#a83a1a']} bokeh={false}><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 39], [1.02, 1.12])}><rect x={-300} y={1540} width={1700} height={900} fill="#6a3424" {...P} strokeWidth={12} />
    <g transform="translate(850,1130)"><rect x={-170} y={-420} width={420} height={830} rx={16} fill="#8a4a34" {...P} strokeWidth={12} /><rect x={-120} y={-330} width={330} height={740} rx={14} fill="#2a1420" {...P} strokeWidth={9} /><rect x={-150} y={-400} width={390} height={56} rx={12} fill="#7ed957" {...P} /><Engrane x={30} y={-120} r={92} v={2} c="#6ec8ff" /><Engrane x={110} y={110} r={74} v={-2.5} c="#7ed957" /><Engrane x={-30} y={240} r={56} v={3} c="#ff8ac0" /></g>
    {[0, 1, 2].map((i) => <Pelin key={i} x={ip(f, [0, 30], [120, 200]) + i * 190} y={1300 + Math.abs(Math.sin(f / 4 + i)) * -26} s={0.86 + i * 0.12} casco={['#6ec8ff', '#ff8ac0', '#ffd23f'][i]} ojos="feliz" boca="grande" brazos={[30, i === 2 ? 130 : 40]} maleta={i < 2} seed={i * 3} />)}</Cam></Stage>;
};
const P15: React.FC = () => { // ¿Y si lo rasuras, sale más grueso?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={1070} s={ip(f, [0, 71], [1.02, 1.14])}><Bano lavaboY={2300}><Persona r={DIE} x={350} y={1190} s={0.98} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.8, 0.6] }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [270, 200], m: [260, 60], mano: 'puño' }} /><RastrilloG x={650 + Math.sin(f / 5) * 12} y={1060} s={0.62} r={-24} /><rect x={-300} y={1610} width={1700} height={800} fill="#f4f6f8" {...P} strokeWidth={12} /><Arbusto x={800} y={1440} s={0.88} espuma={ip(f, [4, 18], [0, 1])} ojos="susto" boca="o" mira={[-0.7, -0.7]} tiembla={1} /></Bano></Cam></Stage>;
};
const P16: React.FC = () => { // No.
  const f = useCurrentFrame();
  return <Stage colores={['#e8485a', '#4a0a1e']} bokeh={false}><DefsPl /><Cam cx={540} cy={1060} s={ip(f, [0, 8, 20], [1.4, 1.1, 1.14])}><Laboratorio mesa={false} /><rect x={-300} y={-300} width={1700} height={2600} fill="#c81e3a" opacity={0.35} /><Impacto x={540} y={1060} t={f / 18} r={560} c="#ffd23f" /><Persona r={LUP} x={540} y={1240} s={1.15} cabeza={{ boca: 'plana', cejas: 'enojo', dormido: false }} brazoI={{ e: [-220, 250], m: [60, 60], mano: 'puño' }} brazoD={{ e: [270, 60], m: [220 + Math.sin(f / 1.6) * 40, -160], mano: 'señala' }} /><Tache x={230} y={820} s={2.4 * pop(f, 2)} /></Cam></Stage>;
};
const P17: React.FC = () => { // La navaja deja la punta plana,
  const f = useCurrentFrame(), c = ip(f, [14, 28], [0, 1]), Pel: React.FC<{ x: number; cort: boolean; o?: Parameters<typeof Ojitos>[0]['tipo'] }> = ({ x, cort, o = 'normal' }) => <g transform={`translate(${x},0)`}><path d={cort ? 'M-62,1500 L-62,1000 L62,1000 L62,1500 Z' : 'M-62,1500 L-62,1000 Q-52,760 0,600 Q52,760 62,1000 L62,1500 Z'} fill="url(#pl-pe)" {...P} strokeWidth={12} />{cort && <ellipse cy={1000} rx={62} ry={20} fill="#e8b080" {...P} strokeWidth={8} />}<path d="M-34,1480 L-34,1060" stroke="#e0a070" strokeWidth={12} strokeLinecap="round" /><Ojitos y={1190} sep={30} r={24} tipo={o} piel="#6a3a1e" /><Boquita y={1250} tipo={o === 'susto' ? 'o' : 'sonrisa'} w={22} /></g>;
  return <LaminaDoc tono="petroleo"><DefsPl /><Cam cx={540} cy={1090} s={ip(f, [0, 61], [1, 1.1])}><Pel x={240} cort={c > 0.1} o={c > 0.1 ? 'susto' : 'normal'} /><Pel x={540} cort={c > 0.45} o={c > 0.45 ? 'susto' : 'normal'} /><Pel x={840} cort={c > 0.8} o={c > 0.8 ? 'susto' : 'normal'} />
    {f > 14 && [240, 540, 840].map((x, i) => { const t0 = 14 + i * 4, p = Math.max(0, f - t0); return p > 0 ? <path key={x} d="M-62,0 Q-52,-240 0,-400 Q52,-240 62,0 Z" transform={`translate(${x + p * 7},${1000 - p * 12 + p * p * 0.5}) rotate(${p * 6})`} fill="url(#pl-pe)" {...P} strokeWidth={10} opacity={Math.max(0, 1 - p / 26)} /> : null; })}
    <g transform={`translate(${ip(f, [6, 28], [-400, 1300])},1000)`}><path d="M-330,-60 L200,-60 L270,10 L-330,30 Z" fill="#dfe8f2" {...P} strokeWidth={12} /><path d="M-300,-36 L190,-36" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><Ojitos x={-60} y={-20} sep={34} r={22} tipo="enojo" piel="#dfe8f2" /></g>
    <rect x={-300} y={1480} width={1700} height={900} fill="url(#pl-de)" {...P} strokeWidth={12} /><rect x={-300} y={1480} width={1700} height={90} fill="url(#pl-ep)" {...P} strokeWidth={10} /></Cam><Callout x={840} y={990} tx={780} ty={800} t="Punta plana" s={1.8} o={lin(f, [36, 42], [0, 1])} /></LaminaDoc>;
};
const P18: React.FC = () => { // y por eso raspa.
  const f = useCurrentFrame(), [dx] = shake(f, 7);
  return <Stage bokeh={false}><DefsPl /><Cam cx={540 + dx} cy={1080} s={ip(f, [0, 40], [1.08, 1.24])}><Parque camino={1500}><Persona r={DIEP} x={540} y={1180} s={1.1} mov={susto(f, 3)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, parpadea: false }} {...abraza} /><Arbusto x={540} y={1560} s={1} pelon ojos="enojo" boca="sonrisa" />{[[270, 1200, -40], [810, 1200, 40], [250, 1430, -80], [830, 1430, 80]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} s={0.75} r={r} />)}</Parque></Cam></Stage>;
};
const P19: React.FC = () => { // Tampoco es falta de higiene:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsPl /><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 47], [1.02, 1.12])}><Azulejo c1="#5ab8c8" c2="#6ac8d8" />
    <path d="M800,440 L980,440 L980,520 L800,520 Z" fill="#c8ccd8" {...P} strokeWidth={9} transform="translate(-350,40)" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${460 + i * 15},${570 + ((f * 22 + i * 97) % 640)} l0,70`} stroke="#e8faff" strokeWidth={9} strokeLinecap="round" />)}
    <Arbusto x={540} y={1470} s={1.2} ojos="feliz" boca="grande" maceta={false} espuma={0} /><Jabon x={210} y={1330 + Math.sin(f / 4) * 20} s={0.52} r={-16} ojos="feliz" boca="sonrisa" />
    <path d="M30,1420 L1050,1420 Q1040,1760 860,1760 L220,1760 Q40,1760 30,1420 Z" fill="#fff" {...P} strokeWidth={13} /><path d="M80,1470 Q90,1690 240,1712" fill="none" stroke="#c8e0f0" strokeWidth={22} strokeLinecap="round" /><rect x={0} y={1390} width={1080} height={66} rx={33} fill="#fff" {...P} strokeWidth={12} />
    {Array.from({ length: 13 }).map((_, i) => <circle key={i} cx={90 + i * 76} cy={1394 + (i % 2) * 14} r={44 + (i % 3) * 10} fill="#fff" stroke="#8ac8e8" strokeWidth={6} />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0,-34 C4,-10 10,-4 34,0 C10,4 4,10 0,34 C-4,10 -10,4 -34,0 C-10,-4 -4,-10 0,-34 Z" transform={`translate(${[250, 830, 190, 890, 560][i]},${[900, 870, 1100, 1090, 790][i]}) scale(${1.2 + 0.5 * Math.sin(f / 4 + i * 2)})`} fill="#fff27a" {...P} strokeWidth={4} />)}<Palomita x={880} y={1270} s={2 * pop(f, 14)} /></Cam></Stage>;
};
const P20: React.FC = () => { // se cree que reduce el roce.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [1, 1.04])}><PieCorte x={540} y={770} s={0.98} roce={ip(f, [0, 30], [0.2, 0.9])} /><PieCorte x={540} y={1330} s={0.98} pelos /></Cam><Tache x={970} y={560} s={1.5 * pop(f, 6)} /><Palomita x={970} y={1070} s={1.5 * pop(f, 16)} /></LaminaDoc>;
};
const P21: React.FC = () => { // Quitarlo o dejarlo es tu gusto.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 72], [1.02, 1.08])}><Parque camino={1440}><Pers pantalon="#2a4a8a" r={DIEP} x={540} y={1080} s={0.9} mov={rebote(f, 1, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [f % 40 < 20 ? -0.9 : 0.9, 0.5] }} {...pose('encoge', f)} /><Arbusto x={215} y={1440} s={0.92 * pop(f, 1)} corte={0.55} ojos="feliz" boca="grande" lentes /><Arbusto x={865} y={1440} s={0.92 * pop(f, 14)} ojos="feliz" boca="grande" /></Parque></Cam></Stage>;
};
const Bulto: React.FC<{ k: number; pus?: number }> = ({ k, pus = 0 }) => { const f = useCurrentFrame(), l = 1 + 0.04 * Math.sin(f / 3); return (
  <g><rect x={-300} y={1290} width={1700} height={1000} fill="url(#pl-de)" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-300,${1500 + i * 80} ${Array.from({ length: 17 }).map((_, q) => `q50,${q % 2 ? 22 : -22} 100,0`).join(' ')}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={10} />)}
    <circle cx={540} cy={1260} r={420 * k} fill="#ff2a3a" opacity={0.4} filter="url(#pl-bl)" />
    <path d={`M-300,1290 L${540 - 330 * k},1290 Q${540 - 250 * k},${1290 - 420 * k * l} 540,${1290 - 430 * k * l} Q${540 + 250 * k},${1290 - 420 * k * l} ${540 + 330 * k},1290 L1400,1290 L1400,1390 L${540 + 300 * k},1390 Q540,${1390 + 60 * k} ${540 - 300 * k},1390 L-300,1390 Z`} fill="url(#pl-ep)" {...P} strokeWidth={12} />
    <path d={`M${540 - 290 * k},1300 Q${540 - 220 * k},${1310 - 400 * k * l} 540,${1310 - 408 * k * l} Q${540 + 220 * k},${1310 - 400 * k * l} ${540 + 290 * k},1300 Z`} fill="#e8384a" {...P} strokeWidth={9} /><ellipse cx={540 - 110 * k} cy={1290 - 290 * k} rx={60 * k} ry={28 * k} fill="#fff" opacity={0.7} transform={`rotate(-32,${540 - 110 * k},${1290 - 290 * k})`} />
    {pus > 0 && <ellipse cx={540} cy={1290 - 410 * k * l} rx={120 * k} ry={56 * k} fill="#fff2a0" {...P} strokeWidth={9} />}
    <path d="M540,1700 C420,1600 460,1480 560,1450 C680,1420 660,1330 560,1350" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M540,1700 C420,1600 460,1480 560,1450 C680,1420 660,1330 560,1350" fill="none" stroke="#7a4424" strokeWidth={28} strokeLinecap="round" />
    <Ojitos x={540} y={1290 - 180 * k} sep={74 * k} r={50 * k} tipo="enojo" piel="#e8384a" /><Boquita x={540} y={1290 - 84 * k} tipo="triste" w={48 * k} /></g>); };
const P22: React.FC = () => { // Pero si te sale una bolita que duele,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsPl /><Cam cx={540} cy={1140} s={ip(f, [0, 64], [1, 1.1])}><Bulto k={ip(f, [2, 34], [0.25, 0.82])} />{f > 38 && [[250, 860, -40], [540, 780, 0], [830, 860, 40]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} s={0.95 * pop(f, 38 + i * 4)} r={r} />)}</Cam></LaminaDoc>;
};
const P23: React.FC = () => { // crece o suelta pus,
  const f = useCurrentFrame(), k = ip(f, [2, 18], [0.82, 1.15]);
  return <LaminaDoc tono="vino"><DefsPl /><Cam cx={540} cy={1140} s={ip(f, [0, 47], [1.04, 1.1])}><Bulto k={k} pus={f > 20 ? 1 : 0} />{f > 24 && [0, 1, 2].map((i) => { const p = lin(f, [24 + i * 5, 46 + i * 5], [0, 1]); return p > 0 ? <Gotita key={i} x={540 + [-1, 1, -0.4][i] * p * 330} y={800 - Math.sin(p * Math.PI) * 80 + p * 330} s={0.62} c="#fff2a0" ojos="enojo" boca="plana" /> : null; })}</Cam></LaminaDoc>;
};
const P24: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={1060} s={ip(f, [0, 34], [1.02, 1.12])}><Consultorio><Persona r={RAM} x={280} y={1210} s={0.96} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.9, 0.2] }} brazoI={{ e: [-230, 200], m: [-180, 370] }} brazoD={{ e: [260, 150], m: [270, -40], mano: 'pulgar' }} /><Persona r={DIEC} x={820} y={1260} s={0.9} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [-0.9, 0], rubor: 1 }} {...abraza} /><rect x={-400} y={1610} width={1880} height={900} fill="#c8d4e4" {...P} strokeWidth={10} /><Arbusto x={820} y={1560} s={0.6} ojos="normal" boca="plana" mira={[-1, 0]} /></Consultorio></Cam></Stage>;
};
const P25: React.FC = () => { // Así que tranquilo:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 34], [1.02, 1.1])}><Playa><Pers pantalon="#ff5a5a" r={{ ...DIEP, lentes: true, lentesForma: 'sol' }} x={330} y={1140} s={0.94} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('paz', f)} /><Arbusto x={790} y={1480} s={1.05} lentes boca="sonrisa" ojos="feliz" /></Playa></Cam></Stage>;
};
const P26: React.FC = () => { // ahí abajo, nunca vas a necesitar
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.02, 1.08])}><rect x={-300} y={-300} width={1700} height={2600} fill="#7a3a6a" />{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-300 + i * 180} y={-300} width={90} height={1880} fill="#8a4a7a" />)}<rect x={-300} y={1580} width={1700} height={900} fill="#3a2030" {...P} strokeWidth={12} /><Persona r={XIM} x={800} y={1240} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0.3] }} brazoI={{ e: [-250, 150], m: [-250, -30], mano: 'puño' }} brazoD={{ e: [230, 200], m: [200, 380] }} /><g transform="translate(555,1200) rotate(-20)"><rect x={-20} y={-10} width={40} height={150} rx={18} fill="#ff5aa0" {...P} strokeWidth={8} /><rect x={-70} y={-110} width={140} height={110} rx={26} fill="#ffd23f" {...P} strokeWidth={8} />{[-44, -15, 14, 43].map((q) => <path key={q} d={`M${q},-110 l0,-34`} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}</g><Arbusto x={285} y={1500} s={1.05} ojos="susto" boca="o" mira={[0.9, -0.5]} corte={0.15} /><BurbujaSueno x={300} y={790} s={0.95} desdeX={300} desdeY={1120} o={lin(f, [16, 22], [0, 1])}><g transform="translate(0,40)"><Arbusto x={0} y={36} s={0.36} maceta={false} trenzas={1} ojos="feliz" /></g></BurbujaSueno>{f > 34 && <Tache x={420} y={690} s={1.6 * pop(f, 34)} />}</Cam></Stage>;
};
const P27: React.FC = () => { // trenzas.
  const f = useCurrentFrame(), k = ip(f, [2, 12], [0.1, 1]);
  return <Stage bokeh={false}><DefsPl /><Cam cx={540} cy={1080} s={ip(f, [0, 10, 90], [1.3, 1.04, 1.16])}><Bano lavaboY={2300}><Persona r={DIE} x={540} y={1090} s={1.1} mov={susto(f, 6)} cabeza={{ boca: f > 40 ? 'culpable' : 'abierta', cejas: 'arriba', mira: [0, f > 40 ? 0 : 1], parpadea: false, rubor: 1 }} {...abraza} /><Arbusto x={540} y={1500} s={0.95} trenzas={k} ojos="feliz" boca="grande" /></Bano>{f > 3 && <Impacto x={540} y={1330} t={(f - 3) / 16} r={520} c="#ff8ac0" />}</Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [39, P2, 'barrido'], [94, P3, 'destello'], [156, P4, 'zoom'], [240, P5, 'fundido'], [276, P6, 'zoom'], [342, P7, 'fundido'], [397, P8, 'zoom'], [424, P9, 'barrido'], [499, P10, 'empuje'],
  [539, P11, 'barrido'], [591, P12, 'zoom'], [665, P13, 'fundido'], [690, P14, 'barrido'], [729, P15, 'iris'], [800, P16, 'destello'], [820, P17, 'zoom'], [881, P18, 'barrido'], [921, P19, 'iris'],
  [968, P20, 'zoom'], [1022, P21, 'barrido'], [1094, P22, 'zoom'], [1158, P23, 'fundido'], [1205, P24, 'barrido'], [1241, P25, 'empuje'], [1277, P26, 'iris'], [1339, P27, 'destello'],
];
const CLAVES = ['vello', 'cabello?', 'temporal.', 'fábrica', 'folículo.', 'reloj.', 'años', 'cintura.', 'Abajo,', 'nueve', 'cae…', 'otro.', 'grueso?', 'No.', 'plana,', 'raspa.', 'higiene:', 'roce.', 'gusto.', 'bolita', 'pus,', 'médico.', 'tranquilo:', 'trenzas.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
