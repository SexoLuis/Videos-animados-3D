/**
 * ¿Por qué sientes que te caes al dormirte? (2026-12-23, segunda tanda, rutina lanzada a mano). Protagonista: Ana. Con la Dra. Lupe, el Dr. Ramiro y el reparto.
 * Ciencia: sacudida hípnica (mioclonía del sueño); se sospecha una falla en el tronco del cerebro; hasta 70 % la ha sentido; café, nicotina, estrés, poco sueño, ejercicio intenso. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, salto, rebote } from '../../lib/Reparto';
import { Sala, Sillon, Consultorio, CalleNavidad } from '../../lib/Invierno';
import { Recamara, Reloj, SalaControl } from '../../lib/Escenarios';
import { Cocina, Laboratorio, Oficina, Gimnasio, Mancuerna } from '../../lib/Lugares';
import { Cobija } from '../../lib/Utileria';
import { Lupa } from '../../lib/Escenas2';
import { Cerebro, Pulmones } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers } from '../../lib/Piezas';
import { DefsK, Chispa, CieloCaida, CerebroCables, Ciudad, Foco, CabezaSag, CuerpoMedula, Neuri, FibraMusculo, TrazoEMG, GatoN, Cigarro, TazaCafe } from '../../lib/Caida';
import tiempos from './tiempos.json';

export const TOTAL = 1660;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'sueter', color: '#8a7af0', colorS: '#6a58d0', color2: '#ffd23f', extras: [] };
const DORMIDA = { dormido: true, boca: 'plana' as const, rubor: 0.6 };
const Almohada: React.FC<{ y?: number }> = ({ y = 950 }) => <g><rect x={240} y={y - 150} width={600} height={300} rx={110} fill="#fff" {...P} strokeWidth={8} /><path d={`M300,${y - 80} Q360,${y - 120} 440,${y - 116}`} fill="none" stroke="#c8d4f0" strokeWidth={14} strokeLinecap="round" /></g>;
const Cama: React.FC<{ children: React.ReactNode; c?: string; hora?: number }> = ({ children, c = '#e87a9a', hora = 2 }) => <Recamara hora={hora}><Almohada />{children}<Cobija y={1270} c={c} /></Recamara>;

const P1: React.FC = () => { // ¿Por qué sientes que te caes
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 40], [1040, 960])} s={ip(f, [0, 10, 40], [1.25, 1.05, 1.32])} r={Math.sin(f / 5) * 5}><CieloCaida><Pers pantalon="#6a58d0" zapato="#ffd23f" r={ANA} x={540} y={1090 + Math.sin(f / 4) * 14} s={1.08} inclina={Math.sin(f / 4) * 6} mov={{ dy: 0, estira: 0.25, pelo: -40 }} cabeza={{ boca: 'abierta', cejas: 'preocupado', parpadea: false, sudor: 1 }} brazoI={{ e: [-280, -50], m: [-330 + Math.sin(f / 1.6) * 40, -230], mano: 'abierta' }} brazoD={{ e: [280, -50], m: [330 - Math.sin(f / 1.6) * 40, -230], mano: 'abierta' }} /></CieloCaida></Cam></Stage>;
};
const P2: React.FC = () => { // justo cuando te estás durmiendo?
  const f = useCurrentFrame();
  const j = f > 46;
  const [dx, dy] = j ? shake(f, 10 * lin(f, [46, 62], [1, 0])) : [0, 0];
  return <Stage bokeh={false}><Cam cx={540 + dx} cy={1010 + dy} s={ip(f, [0, 44, 50, 64], [1, 1.12, 1.4, 1.42])}><Cama><Persona r={ANA} x={540} y={1120} s={0.98} mov={j ? susto(f, 46) : undefined} cabeza={j ? { boca: 'o', cejas: 'arriba', parpadea: false } : DORMIDA} {...(j ? pose('celebra', f) : {})} /></Cama>{!j && <Zzz x={700} y={800} s={1.3} />}</Cam>{j && <Impacto x={540} y={920} t={(f - 46) / 14} r={480} />}</Stage>;
};
const P3: React.FC = () => { // Porque a tu cerebro se le cruzan los cables.
  const f = useCurrentFrame();
  if (f < 18) return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 1000, 1.1], [18, 540, 800, 7]])}><Cama><Persona r={ANA} x={540} y={1120} s={0.98} cabeza={{ boca: 'o', cejas: 'arriba', parpadea: false }} /></Cama></Cam><rect width={1080} height={1920} fill="#f58ab0" opacity={lin(f, [11, 18], [0, 1])} /></Stage>;
  const g = f - 18;
  return <Stage colores={['#5a3aa8', '#0e0628']}><DefsK /><Cam cx={540} cy={1060} s={ip(g, [0, 14, 62], [1.6, 1, 1.1])}><CerebroCables x={540} y={905} s={1.12} cruza={ip(g, [4, 26], [0, 1])} chispa={lin(g, [20, 28], [0, 1])} ojos={g > 22 ? 'susto' : 'sueño'} boca={g > 22 ? 'o' : 'sonrisa'} /></Cam></Stage>;
};
const P4: React.FC = () => { // Dormirte no es apagar un foco.
  const f = useCurrentFrame();
  const on = f < 42;
  return <Stage colores={on ? ['#8a6a3a', '#1e1008'] : ['#2a2a44', '#08080f']}><DefsK /><Foco x={540} y={1030} s={1.45} on={on} /><Tache x={820} y={1420} s={2.8 * pop(f, 46)} /></Stage>;
};
const P5: React.FC = () => { // Es apagar una ciudad, colonia por colonia:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsK /><Cam cx={ip(f, [0, 100], [520, 560])} cy={1050} s={ip(f, [0, 100], [1.14, 1.02])}><Ciudad t={lin(f, [26, 96], [0, 1.02])} /></Cam></Stage>;
};
const P6: React.FC = () => { // tus músculos se aflojan
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><DefsK /><FibraMusculo x={540} y={1060} s={1.2} tension={ip(f, [6, 28], [1, 0])} />{f > 20 && <Zzz x={720} y={860} s={1.4} />}<Callout x={640} y={1190} tx={520} ty={1530} t="Músculo relajado" s={1.4} o={lin(f, [18, 26], [0, 1])} /></LaminaDoc>;
};
const P7: React.FC = () => { // y tu respiración se calma.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsK /><g transform={`translate(540,930) scale(${1.7 + 0.08 * Math.sin(f / 9)})`}><Pulmones periodo={3.4} ojos="sueño" boca="sonrisa" /></g><rect x={90} y={1330} width={900} height={250} rx={34} fill="#0a2430" {...P} strokeWidth={10} /><path d={Array.from({ length: 180 }).map((_, i) => { const u = i / 179; return `${i ? 'L' : 'M'}${120 + u * 840},${1455 - Math.sin(u * u * -26 + u * 62) * (76 - u * 34)}`; }).join(' ')} fill="none" stroke="#7affd9" strokeWidth={10} strokeLinecap="round" strokeDasharray={2600} strokeDashoffset={lin(f, [0, 52], [2600, 0])} /></LaminaDoc>;
};
const P8: React.FC = () => { // Los expertos sospechan que,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsK /><Cam cx={540} cy={1030} s={ip(f, [0, 48], [1.02, 1.14])}><Laboratorio><Persona r={REPARTO.doctora} x={330} y={1130} s={0.94} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.9, 0.2] }} {...pose('piensa', f)} /><g transform="translate(790,1150) scale(1.1)"><Cerebro ojos="normal" boca="plana" mira={[-0.8, 0]} /></g><Lupa x={740 + Math.sin(f / 7) * 50} y={1130 + Math.cos(f / 7) * 24} s={1.1} /></Laboratorio></Cam></Stage>;
};
const P9: React.FC = () => { // en el tronco del cerebro,
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsK /><Cam {...camViaje(f, [[0, 540, 1050, 1], [16, 540, 1050, 1.04], [56, 575, 1090, 1.5]])}><CabezaSag x={520} y={1020} s={1.45} tronco={lin(f, [8, 18], [0, 1])} /></Cam><Callout x={ip(f, [16, 56], [580, 560])} y={1160} tx={530} ty={1610} t="Tronco del cerebro" s={1.15} o={lin(f, [14, 22], [0, 1])} /></LaminaDoc>;
};
const P10: React.FC = () => { // a veces salta una chispa por error.
  const f = useCurrentFrame();
  const z = f > 24;
  const [dx, dy] = z ? shake(f, 8) : [0, 0];
  return <Stage colores={['#3a4ab0', '#080a28']}><DefsK /><Cam cx={540 + dx} cy={1050 + dy} s={ip(f, [0, 24, 30, 68], [1.3, 1.02, 1.12, 1.16])}><Neuri x={250} y={880} s={1.15} r={-14} on={z ? 1 : 0} ojos={z ? 'susto' : 'sueño'} boca={z ? 'o' : 'plana'} /><Neuri x={840} y={900} s={1.15} r={14} on={z ? 1 : 0} ojos={z ? 'susto' : 'sueño'} boca={z ? 'o' : 'plana'} />{z && <Chispa x={540} y={1010} s={1.6 * pop(f, 24)} />}</Cam>{z && <Impacto x={540} y={1010} t={(f - 24) / 14} r={400} c="#fff27a" />}<Callout x={840} y={1190} tx={650} ty={1590} t="Neurona" s={1.4} o={lin(f, [6, 14], [0, 1])} /></Stage>;
};
const P11: React.FC = () => { // La señal baja por la médula y…
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsK /><Cam cx={540} cy={ip(f, [0, 64], [1000, 1080])} s={ip(f, [0, 64], [1.12, 1])}><CuerpoMedula x={540} y={990} s={1.02} p={lin(f, [4, 62], [0.02, 0.98])} /></Cam><Callout x={544} y={1000} tx={740} ty={800} t="Médula" s={1.35} o={lin(f, [18, 26], [0, 1])} /></LaminaDoc>;
};
const P12: React.FC = () => { // ¡zas!
  const f = useCurrentFrame();
  const [dx, dy] = shake(f, 14);
  return <Stage colores={['#ffe45a', '#ff7a1a']} bokeh={false}><DefsK /><g transform={`translate(${dx},${dy})`}>{Array.from({ length: 18 }).map((_, i) => <path key={i} d="M0,-260 L38,-1500 L-38,-1500 Z" fill="#fff" opacity={0.5} transform={`translate(540,1040) rotate(${i * 20 + f * 2})`} />)}<CuerpoMedula x={540} y={1000} s={1.02} p={1} zas={1} /></g><Impacto x={540} y={1040} t={f / 14} r={520} /></Stage>;
};
const P13: React.FC = () => { // Tus músculos brincan todos juntos.
  const f = useCurrentFrame();
  const h = (k: number) => Math.abs(Math.sin((f + k) / 5)) * 60;
  if (f < 38) return <LaminaDoc tono="ambar"><DefsK />{[[540, 740, 0.72], [300, 1010, 0.55], [790, 1010, 0.55], [540, 1280, 0.72]].map(([x, y, s], i) => <FibraMusculo key={i} x={x} y={y - h(0)} s={s} r={Math.sin(f / 2 + i) * 6} tension={0.6 + 0.4 * Math.abs(Math.sin(f / 5))} />)}</LaminaDoc>;
  const g = f - 38;
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={1.04}><Sala><Sillon x={540} y={1180} w={920} c="#3f8a8a" /><ellipse cx={540} cy={1450} rx={230 - lin(g, [0, 10], [0, 60])} ry={26} fill="#000" opacity={0.3} /><Pers pantalon="#6a58d0" zapato="#ffd23f" r={ANA} x={540} y={1080} s={0.94} mov={salto(g, 0, 190)} cabeza={{ boca: 'abierta', cejas: 'arriba', parpadea: false }} {...pose('celebra', g)} /><g transform="translate(540,1500)"><rect x={-430} y={-40} width={860} height={56} rx={22} fill="#a8683a" {...P} strokeWidth={9} /><rect x={-380} y={16} width={60} height={200} fill="#8a5028" {...P} /><rect x={320} y={16} width={60} height={200} fill="#8a5028" {...P} /></g><GatoN x={880} y={1300 - ip(g, [4, 12], [0, 120])} s={0.7} ojos="susto" boca="o" /></Sala></Cam></Stage>;
};
const P14: React.FC = () => { // Se llama sacudida hípnica,
  const f = useCurrentFrame();
  const t = lin(f, [2, 48], [0, 1]);
  return <LaminaDoc tono="petroleo"><DefsK /><rect x={70} y={560} width={940} height={980} rx={46} fill="#0a2430" {...P} strokeWidth={12} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M100,${640 + i * 118} L980,${640 + i * 118}`} stroke="#1e5060" strokeWidth={4} />)}{Array.from({ length: 7 }).map((_, i) => <path key={'v' + i} d={`M${140 + i * 134},590 L${140 + i * 134},1510`} stroke="#1e5060" strokeWidth={4} />)}
    <TrazoEMG x={110} y={870} w={860} h={360} t={t} calma c="#7affd9" /><TrazoEMG x={110} y={1260} w={860} h={420} t={t} /><rect x={620} y={590} width={46} height={920} fill="#ffd23f" opacity={0.22 * lin(f, [32, 38], [0, 1])} />
    <Callout x={200} y={700} tx={215} ty={660} t="Cerebro" s={1.25} o={lin(f, [6, 12], [0, 1])} /><Callout x={200} y={1100} tx={215} ty={1060} t="Músculo" s={1.25} o={lin(f, [10, 16], [0, 1])} />{f > 32 && <Impacto x={643} y={1260} t={(f - 32) / 14} r={240} c="#ffd23f" />}</LaminaDoc>;
};
const P15: React.FC = () => { // y hasta siete de cada diez personas la han sentido.
  const f = useCurrentFrame();
  const R = [ANA, REPARTO.beto, REPARTO.mariana, REPARTO.leo, REPARTO.chela, REPARTO.kevin, REPARTO.ximena, REPARTO.tono, REPARTO.pareja, REPARTO.abuelo];
  return <Stage colores={['#e87a4a', '#3a1020']} bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 100], [1, 1.05])}>{R.map((r, i) => { const fila = i < 3 ? 0 : i < 7 ? 1 : 2, n = [3, 4, 3][fila], k = i - [0, 3, 7][fila]; const x = 540 + (k - (n - 1) / 2) * (n === 4 ? 245 : 300), y = 800 + fila * 275; const on = i < 7 && f > 10 + i * 6; return <g key={i} opacity={i < 7 ? 1 : 0.55}>{on && <circle cx={x} cy={y - 90} r={150 * pop(f, 10 + i * 6)} fill="#ffd23f" {...P} strokeWidth={7} />}<Persona r={r} x={x} y={y} s={0.42} mov={on ? susto(f, 10 + i * 6) : undefined} cabeza={on ? { boca: 'o', cejas: 'arriba', parpadea: false } : { dormido: true, boca: 'sonrisa' }} /></g>; })}</Cam><text x={540} y={1640} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={120} fill="#ffd23f" stroke={INK} strokeWidth={22} paintOrder="stroke">{Math.max(0, Math.min(7, Math.floor((f - 4) / 6)))}/10</text></Stage>;
};
const P16: React.FC = () => { // ¿Qué la hace más probable?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 44], [1030, 970])} s={ip(f, [0, 44], [1.08, 1.32])}><Consultorio><Persona r={ANA} x={540} y={1130} s={1.02} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0.6, -0.8] }} {...pose('piensa', f)} /><rect x={-300} y={1500} width={1700} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /></Consultorio></Cam></Stage>;
};
const P17: React.FC = () => { // El café,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cocina barraY={1370}><TazaCafe x={510} y={1185 - Math.abs(Math.sin(f / 2.5)) * 40} s={1.55} r={Math.sin(f / 2) * 4} /></Cocina></Stage>;
};
const P18: React.FC = () => { // la nicotina,
  const f = useCurrentFrame();
  return <Stage colores={['#7a8a4a', '#14180a']}><Cigarro x={520} y={1080} s={1.45} r={-10 + Math.sin(f / 5) * 3} /><Tache x={850} y={1400} s={2.4 * pop(f, 12)} /></Stage>;
};
const P19: React.FC = () => { // el estrés,
  const f = useCurrentFrame();
  const [dx] = shake(f, 7);
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.16}><Oficina><Persona r={REPARTO.oficinista} x={520 + dx} y={1130} s={0.98} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, rubor: 1, parpadea: false }} brazoI={{ e: [-280, 40], m: [-170, -190], mano: 'abierta' }} brazoD={{ e: [280, 40], m: [170, -190], mano: 'abierta' }} />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${ip(f, [k * 5, k * 5 + 8], [1200, 200 + k * 30])},${1370 - k * 44}) rotate(${(k - 1) * 4})`}><rect x={-130} y={-40} width={260} height={42} fill="#fff" {...P} /></g>)}</Oficina></Cam></Stage>;
};
const P20: React.FC = () => { // dormir poco
  const f = useCurrentFrame();
  return <Stage colores={['#3a3a7a', '#080818']}><Reloj x={540} y={1060} r={350} hora={3 + f / 30} ojos="sueño" />{[-1, 1].map((g) => <g key={g} transform={`translate(${540 + g * 250},740) rotate(${g * 34 + Math.sin(f) * 3})`}><path d="M-110,30 Q-100,-90 0,-94 Q100,-90 110,30 Z" fill="#ff5a4a" {...P} strokeWidth={10} /></g>)}</Stage>;
};
const P21: React.FC = () => { // y el ejercicio intenso de noche.
  const f = useCurrentFrame();
  const k = Math.abs(Math.sin(f / 6)) * 130;
  return <Stage bokeh={false}><Cam cx={540} cy={1030} s={ip(f, [0, 64], [1.04, 1.14])}><Gimnasio><g transform="translate(850,640)"><circle r={86} fill="#fff4c0" {...P} strokeWidth={8} /><circle cx={34} cy={-20} r={76} fill="#1a2450" /></g><Persona r={REPARTO.tono} x={540} y={1130} s={0.92} cabeza={{ boca: 'dientes', cejas: 'enojo', sudor: 1, rubor: 1 }} brazoI={{ e: [-280, 40 - k * 0.3], m: [-270, -110 - k], mano: 'puño' }} brazoD={{ e: [280, 40 - k * 0.3], m: [270, -110 - k], mano: 'puño' }} /><g transform={`translate(540,${1130 - (110 + k) * 0.92})`}><rect x={-420} y={-13} width={840} height={26} rx={10} fill="#c8ccd8" {...P} />{[-1, 1].map((g) => [0, 1].map((q) => <rect key={g + '' + q} x={g * (390 - q * 50) - 22} y={-120 + q * 24} width={44} height={240 - q * 48} rx={14} fill={q ? '#ffd23f' : '#e8323c'} {...P} strokeWidth={8} />))}</g><rect x={-300} y={1500} width={1700} height={900} fill="#2a2a3a" {...P} strokeWidth={9} /></Gimnasio></Cam></Stage>;
};
const P22: React.FC = () => { // Casi siempre es inofensiva.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsK /><Cam cx={540} cy={1050} s={ip(f, [0, 56], [1, 1.1])}><CalleNavidad><ellipse cx={540} cy={1500} rx={260} ry={30} fill="#000" opacity={0.25} /><Chispa x={540} y={1130 - Math.abs(Math.sin(f / 5)) * 60} s={3.1} r={-(f % 4) * 9} /><g transform={`translate(540,${1130 - Math.abs(Math.sin(f / 5)) * 60})`}>{[-1, 1].map((g) => <g key={g}><circle cx={g * 50} cy={-20} r={36} fill="#fff" {...P} /><circle cx={g * 50 + 4} cy={-14} r={20} fill={INK} /><circle cx={g * 50 + 12} cy={-24} r={8} fill="#fff" /><ellipse cx={g * 98} cy={26} rx={20} ry={12} fill="#ff9a7a" /></g>)}<path d="M-34,40 Q0,84 34,40 Z" fill="#7a1a2a" {...P} /></g></CalleNavidad></Cam><Palomita x={850} y={1440} s={2.4 * pop(f, 20)} /></Stage>;
};
const P23: React.FC = () => { // Pero si te pasa todas las noches
  const f = useCurrentFrame();
  return <Stage colores={['#3a4aa0', '#080a24']}><DefsK /><Cam cx={540} cy={1080} s={ip(f, [0, 60], [0.98, 1.06])}><rect x={90} y={620} width={900} height={940} rx={44} fill="#f0f2ff" {...P} strokeWidth={12} /><path d="M90,770 L90,664 Q90,620 134,620 L946,620 Q990,620 990,664 L990,770 Z" fill="#5a4ad0" {...P} strokeWidth={12} />{[250, 830].map((x) => <rect key={x} x={x - 18} y={570} width={36} height={110} rx={18} fill="#c8ccd8" {...P} />)}
    {Array.from({ length: 14 }).map((_, i) => { const x = 160 + (i % 7) * 127, y = 960 + Math.floor(i / 7) * 330, on = f > 4 + i * 3; return <g key={i}><rect x={x - 54} y={y - 130} width={108} height={270} rx={16} fill={on ? '#2a3470' : '#d8dcf4'} stroke={INK} strokeWidth={5} />{on && <g><path d="M10,-40 A34,34 0 1 0 32,12 A28,28 0 1 1 10,-40 Z" transform={`translate(${x - 4},${y - 40})`} fill="#ffe08a" stroke={INK} strokeWidth={5} /><Chispa x={x} y={y + 70} s={0.42 * pop(f, 4 + i * 3)} /></g>}</g>; })}</Cam></Stage>;
};
const P24: React.FC = () => { // y no te deja dormir,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 38], [1000, 960])} s={ip(f, [0, 38], [1.12, 1.4])}><Cama c="#4a6ad0" hora={3}><Persona r={ANA} x={540} y={1120} s={0.98} cabeza={{ boca: 'triste', cejas: 'cansado', parpado: 0.45, ojeras: 1 }} /></Cama></Cam></Stage>;
};
const P25: React.FC = () => { // coméntalo con tu médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 48], [1.02, 1.12])}><Consultorio><Persona r={REPARTO.ramiro} x={330} y={1120} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('señala', f)} /><Persona r={REPARTO.ana} x={800} y={1150} s={0.86} mov={rebote(f, 0.8, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0] }} /><rect x={-300} y={1440} width={1700} height={50} fill="#c8a070" {...P} strokeWidth={9} /><rect x={-300} y={1490} width={1700} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /></Consultorio></Cam></Stage>;
};
const P26: React.FC = () => { // Así que tranquilo:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1030} s={ip(f, [0, 44], [1.05, 1.18])}><Sala><Sillon x={540} y={1180} w={920} c="#8a4a6a" /><Persona r={ANA} x={540} y={1120} s={0.98} mov={rebote(f, 0.6, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'normal', dormido: f < 28 }} brazoI={{ e: [-230, 210], m: [-60, 210], mano: 'abierta', rot: 60 }} brazoD={{ e: [230, 210], m: [60, 210], mano: 'abierta', rot: -60 }} /><g transform={`translate(540,1440)`}><rect x={-300} y={-110} width={600} height={230} rx={100} fill="#ffd23f" {...P} strokeWidth={9} /><path d="M-220,-50 Q-160,-84 -80,-78" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g></Sala></Cam></Stage>;
};
const P27: React.FC = () => { // no te caíste de la cama.
  const f = useCurrentFrame();
  return <Stage colores={['#4a5ab8', '#0c1030']} bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 50], [1.02, 1.1])}><rect x={-300} y={1500} width={1700} height={900} fill="#6a4a3a" {...P} strokeWidth={9} /><ellipse cx={540} cy={1560} rx={480} ry={50} fill="#000" opacity={0.3} /><rect x={60} y={820} width={70} height={720} rx={24} fill="#8a5a3a" {...P} strokeWidth={10} /><rect x={950} y={1080} width={60} height={460} rx={24} fill="#8a5a3a" {...P} strokeWidth={10} /><rect x={110} y={1300} width={860} height={110} rx={20} fill="#a8683a" {...P} strokeWidth={10} /><rect x={120} y={1200} width={840} height={120} rx={50} fill="#fff" {...P} strokeWidth={10} /><rect x={140} y={1090} width={300} height={140} rx={60} fill="#fff" {...P} strokeWidth={9} /><clipPath id="cama-clip"><rect x={0} y={400} width={1080} height={890} /></clipPath><g clipPath="url(#cama-clip)"><g transform="translate(330,1080) rotate(-14) scale(0.8)"><Persona r={ANA} x={0} y={150} s={1} cabeza={{ dormido: true, boca: 'sonrisa', rubor: 1 }} /></g></g><path d={`M250,1230 Q440,${1090 + Math.sin(f / 9) * 10} 640,1140 Q880,1130 960,1230 L976,1370 Q600,1400 230,1370 Z`} fill="#e87a9a" {...P} strokeWidth={10} />{[420, 600, 780].map((x) => <path key={x} d={`M${x},1190 q-16,80 6,160`} fill="none" stroke="#b84a6a" strokeWidth={12} strokeLinecap="round" />)}<GatoN x={820} y={1010} s={0.62} ojos="sueño" /></Cam><Palomita x={580} y={760} s={2.2 * pop(f, 16)} /></Stage>;
};
const Interruptor: React.FC<{ on: boolean }> = ({ on }) => <g transform="translate(880,960)"><rect x={-90} y={-140} width={180} height={280} rx={26} fill="#fff" {...P} strokeWidth={10} /><rect x={-44} y={-86} width={88} height={172} rx={16} fill="#c8ccd8" {...P} strokeWidth={7} /><rect x={-36} y={on ? -80 : 6} width={72} height={74} rx={12} fill={on ? '#7ed957' : '#ff5a4a'} {...P} strokeWidth={6} /></g>;
const P28: React.FC = () => { // Tu cerebro iba a apagar la luz…
  const f = useCurrentFrame();
  const x = ip(f, [0, 60], [150, 500]);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 64], [1, 1.08])}><SalaControl modo={0.9}><Interruptor on /><g transform={`translate(${x},${1130 - Math.abs(Math.sin(f / 4)) * 26}) rotate(${Math.sin(f / 4) * 5}) scale(1.2)`}><Cerebro ojos="sueño" boca="sonrisa" patas={1} mira={[1, 0]} /></g><path d={`M${x + 205},1130 Q${x + 290},1110 ${x + 335},1000`} stroke={INK} strokeWidth={38} strokeLinecap="round" fill="none" /><path d={`M${x + 205},1130 Q${x + 290},1110 ${x + 335},1000`} stroke="#7ed957" strokeWidth={22} strokeLinecap="round" fill="none" /><GatoN x={ip(f, [30, 60], [1300, 760])} y={1330} s={0.62} ojos="feliz" /></SalaControl></Cam></Stage>;
};
const P29: React.FC = () => { // y se tropezó con el gato.
  const f = useCurrentFrame();
  const q = ip(f, [2, 24], [0, 1]);
  const c = f > 24;
  const [dx, dy] = c && f < 40 ? shake(f, 12) : [0, 0];
  return <Stage bokeh={false}><DefsK /><Cam cx={ip(f, [44, 60], [540, 555]) + dx} cy={ip(f, [44, 60], [1040, 1100]) + dy} s={ip(f, [0, 44, 60, 102], [1.05, 1.05, 1.22, 1.28])}><SalaControl modo={0.4}><Interruptor on={!c} /><g transform={`translate(${500 - q * 150},${1130 - Math.sin(q * Math.PI) * 330 + q * 90}) rotate(${-q * 200}) scale(1.15)`}><Cerebro ojos={c ? 'cerrados' : 'susto'} boca="o" patas={1} /></g>{c && [0, 1, 2, 3].map((k) => { const a = f / 7 + k * Math.PI / 2; return <path key={k} d="M0,-26 L8,-8 L27,-8 L12,5 L18,24 L0,12 L-18,24 L-12,5 L-27,-8 L-8,-8 Z" transform={`translate(${350 + Math.cos(a) * 200},${960 + Math.sin(a) * 50}) scale(1.4)`} fill="#ffd23f" {...P} strokeWidth={5} />; })}<GatoN x={760} y={1300} s={0.95} ojos={c ? 'normal' : 'susto'} boca={c ? 'sonrisa' : 'o'} /></SalaControl></Cam>{f > 23 && <Impacto x={400} y={1230} t={(f - 23) / 14} r={420} />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [41, P2, 'fundido'], [106, P3, 'zoom'], [185, P4, 'barrido'], [257, P5, 'fundido'], [360, P6, 'zoom'], [404, P7, 'empuje'], [466, P8, 'barrido'], [517, P9, 'iris'], [562, P10, 'zoom'],
  [631, P11, 'empuje'], [698, P12, 'destello'], [718, P13, 'fundido'], [797, P14, 'barrido'], [858, P15, 'iris'], [960, P16, 'fundido'], [1006, P17, 'barrido'], [1031, P18, 'barrido'], [1062, P19, 'zoom'], [1090, P20, 'barrido'],
  [1116, P21, 'empuje'], [1183, P22, 'destello'], [1241, P23, 'barrido'], [1303, P24, 'zoom'], [1342, P25, 'fundido'], [1392, P26, 'iris'], [1438, P27, 'barrido'], [1491, P28, 'zoom'], [1558, P29, 'fundido'],
];
const CLAVES = ['caes', 'durmiendo?', 'cables.', 'foco.', 'ciudad,', 'aflojan', 'calma.', 'sospechan', 'tronco', 'chispa', 'médula', 'zas', 'brincan', 'hípnica,', 'siete', 'probable?', 'café,', 'nicotina,', 'estrés,', 'poco', 'ejercicio', 'inofensiva.', 'noches', 'médico.', 'tranquilo:', 'cama.', 'luz…', 'gato.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
