/**
 * ¿Por qué tu ropa interior oscura tiene una mancha clara? (2026-12-24, tarea diaria, tema íntimo). Protagonista: Mariana. Con la Dra. Lupe y Toño.
 * Ciencia: el flujo sano es ácido (pH 3.8–4.5) por el ácido láctico de los lactobacilos y destiñe la tela. Ver fuentes.md. Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon } from '../../lib/Invierno';
import { Recamara } from '../../lib/Escenarios';
import { Bano, Parque, Bacilo, Gardnerella } from '../../lib/Escenas2';
import { Gas } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { FondoTejido, UteroReal } from '../../lib/Vientre';
import { Flechota } from '../../lib/Piezas';
import { Reloj } from '../../lib/Escenarios';
import { DefsM, Calzon, Pinza, Azotea, Lavadora, Flujin, Guardia, Acido, Mucosa, EscalaPH, Iones, TelaMacro, Tinte, Antro, Bote } from '../../lib/Flujo';
import tiempos from './tiempos.json';

export const TOTAL = 1464;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const MARI = REPARTO.mariana;
const MCASA: Rasgos = { ...MARI, ropa: 'sudadera', color: '#ff7a9a', colorS: '#d8567a', color2: '#fff4e0' };
const MFIESTA: Rasgos = { ...MARI, ropa: 'vestido', color: '#2f9ad0', colorS: '#1e78a8', color2: '#ffd23f', manga: 'ninguna' };
const LACT = ['#5ad0a0', '#7ed957', '#6ec8ff', '#a8e04a'];
const Barra: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = '#8a5a3a', c2 = '#c8a070' }) => <g><rect x={-400} y={y} width={1880} height={56} fill={c2} {...P} strokeWidth={9} /><rect x={-400} y={y + 56} width={1880} height={1100} fill={c} {...P} strokeWidth={9} /></g>;
const Foco: React.FC<{ x?: number }> = ({ x = 540 }) => <g><path d={`M${x - 90},-60 L${x + 90},-60 L${x + 380},1500 L${x - 380},1500 Z`} fill="#fff6c0" opacity={0.22} /><ellipse cx={x} cy={1490} rx={390} ry={60} fill="#fff6c0" opacity={0.35} /></g>;

const P1: React.FC = () => { // ¿Por qué tu ropa interior oscura
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam {...camViaje(f, [[0, 540, 1000, 1.02], [26, 540, 1000, 1.06], [60, 540, 1262, 3.3]])}><Azotea cuerda={620}>
    <Persona r={MCASA} x={540} y={1010} s={0.96} mov={susto(f, 8)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.9], parpadea: false }} brazoI={{ e: [-280, 150], m: [-215, 200], mano: 'puño' }} brazoD={{ e: [280, 150], m: [215, 200], mano: 'puño' }} />
    <Calzon x={540} y={1290} s={1} ojos="normal" boca="plana" mancha={1} />
    {[-206, 206].map((g) => <g key={g}><circle cx={540 + g} cy={1200} r={38} fill={MARI.piel} {...P} />{[-14, 4, 22].map((k) => <path key={k} d={`M${540 + g + k - 6},1206 l0,24`} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}</g>)}
  </Azotea></Cam></Stage>;
};
const P2: React.FC = () => { // tiene una mancha clara,
  const f = useCurrentFrame();
  return <Stage colores={['#8a5ae0', '#1a0a40']}><DefsM /><Cam cx={540} cy={1060} s={ip(f, [0, 12, 44], [1.5, 1, 1.12])}><circle cx={540} cy={1060} r={480} fill="#b08aff" opacity={0.35} filter="url(#mc-bl)" /><Calzon x={540} y={1000} s={1.95} ojos="susto" boca="o" mira={[0, 1]} mancha={ip(f, [2, 16], [0.2, 1])} /><Flechota x={800} y={1290} s={1.1} r={78} /></Cam><Impacto x={540} y={1214} t={(f - 4) / 14} r={260} c="#ffe0b0" /></Stage>;
};
const Cloro: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={262} rx={170} ry={22} fill="#000" opacity={0.3} /><rect x={-46} y={-300} width={92} height={74} rx={14} fill="#2f6ae0" {...P} strokeWidth={9} /><path d="M-60,-226 L60,-226 Q150,-180 150,-80 L150,220 Q150,256 114,256 L-114,256 Q-150,256 -150,220 L-150,-80 Q-150,-180 -60,-226 Z" fill="#f4f8ff" {...P} strokeWidth={10} /><path d="M92,-130 Q112,-110 112,-20 L78,-20 L70,-110 Z" fill="#8aa0c0" {...P} /><path d="M-118,-70 Q-118,-160 -60,-186" fill="none" stroke="#c8d8f0" strokeWidth={18} strokeLinecap="round" /><rect x={-150} y={20} width={300} height={170} fill="#6ec8ff" {...P} /><path d="M-60,64 q30,-30 60,0 t60,0 M-60,110 q30,-30 60,0 t60,0" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><circle cx={-54} cy={-50} r={34} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={30} cy={-50} r={34} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={-46} cy={-46} r={14} fill={INK} /><circle cx={24} cy={-46} r={14} fill={INK} /><path d="M-30,8 Q-10,-8 12,8" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>;
const P3: React.FC = () => { // como de cloro?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 40], [1, 1.08])}><rect x={-400} y={-300} width={1880} height={2600} fill="#e8e0c8" />{Array.from({ length: 9 }).map((_, i) => <g key={i}><path d={`M-400,${520 + i * 120} L1480,${520 + i * 120}`} stroke="#a89a78" strokeWidth={i % 2 ? 4 : 9} /></g>)}<rect x={-400} y={1470} width={1880} height={900} fill="#6a5a4a" {...P} strokeWidth={9} /><Foco /><Cloro x={540} y={1200} s={1.3 * (0.7 + 0.3 * pop(f, 0))} /><g transform="translate(540,1420)"><rect x={-190} y={-66} width={380} height={120} rx={12} fill="#1a1a24" {...P} strokeWidth={9} /><text y={28} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill="#fff" letterSpacing={8}>?¿?</text></g></Cam></Stage>;
};
const P4: React.FC = () => { // Tranquila:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 30], [1.05, 1.24])}><Consultorio><Persona r={REPARTO.doctora} x={540} y={1100} s={1.05} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-270, 130], m: [-250, -40 + Math.sin(f / 4) * 14], mano: 'abierta', rot: -10 }} brazoD={{ e: [270, 130], m: [250, -40 + Math.sin(f / 4) * 14], mano: 'abierta', rot: 10 }} /><Barra y={1430} /></Consultorio></Cam></Stage>;
};
const P5: React.FC = () => { // no la arruinó la lavadora.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 46], [1.02, 1.12])}><rect x={-400} y={-300} width={1880} height={2600} fill="#3f8a9a" />{Array.from({ length: 13 }).map((_, r) => Array.from({ length: 12 }).map((_, k) => <rect key={r + '-' + k} x={-396 + k * 156} y={-40 + r * 124} width={146} height={114} rx={12} fill={(r + k) % 2 ? '#4a9cac' : '#54aabb'} />))}<rect x={-400} y={1450} width={1880} height={900} fill="#d8c8a8" {...P} strokeWidth={9} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-400 + i * 180},1450 L${-700 + i * 240},2300`} stroke="#b8a480" strokeWidth={7} />)}<rect x={-60} y={590} width={300} height={26} rx={8} fill="#8a5a3a" {...P} />{['#ff8ac0', '#ffd23f', '#7ed957'].map((c, i) => <rect key={c} x={-20 + i * 84} y={480} width={62} height={110} rx={14} fill={c} {...P} />)}
    <Lavadora x={540} y={1130} s={1.12} aureola ojos={f > 24 ? 'feliz' : 'normal'} boca={f > 24 ? 'sonrisa' : 'triste'} gira={0.8} />{Array.from({ length: 8 }).map((_, i) => { const p = ((f + i * 9) % 60) / 60; return <circle key={i} cx={120 + i * 120 + Math.sin(f / 8 + i) * 20} cy={1440 - p * 820} r={18 + rnd(i) * 22} fill="#dff6ff" fillOpacity={0.5} stroke="#fff" strokeWidth={5} opacity={1 - p} />; })}</Cam><Palomita x={860} y={1420} s={2.8 * pop(f, 24)} /></Stage>;
};
const P6: React.FC = () => { // Fue tu flujo…
  const f = useCurrentFrame();
  return <Stage colores={['#c0406a', '#2a0618']}><DefsM /><Foco /><Cam cx={540} cy={1080} s={ip(f, [0, 10, 36], [1.5, 1, 1.12])}><Flujin x={540} y={1160} s={1.75 * (0.6 + 0.4 * pop(f, 0))} ojos="susto" boca="sonrisa" mira={[0, -0.4]} /></Cam><Impacto x={540} y={1130} t={(f - 2) / 14} r={430} c="#fff0c8" /></Stage>;
};
const P7: React.FC = () => { // y suele ser buena señal.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 50], [1.02, 1.12])}><Parque camino={1440}><Persona r={MARI} x={330} y={1120} s={0.94} mov={rebote(f, 1, 0.6)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.7, 0] }} brazoI={{ e: [-230, 200], m: [-170, 370], mano: 'puño' }} brazoD={{ e: [250, 190], m: [230, 10], mano: 'pulgar' }} /><Flujin x={820} y={1120 - Math.abs(Math.sin(f / 5)) * 50} s={0.95} medalla ojos="feliz" boca="grande" /><g>{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-160 + i * 175} cy={1520} r={130} fill={i % 2 ? '#3f9a4a' : '#4ab058'} {...P} strokeWidth={8} />)}<rect x={-400} y={1530} width={1880} height={900} fill="#3f9a4a" /></g></Parque></Cam></Stage>;
};
const P8: React.FC = () => { // Ahí adentro viven millones
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam {...camViaje(f, [[0, 540, 1040, 1], [20, 540, 1060, 1.08], [55, 540, 1200, 3.6]])}><FondoTejido /><DefsM /><UteroReal x={540} y={960} s={1.35} ojos="feliz" boca="sonrisa" />{Array.from({ length: 16 }).map((_, i) => <Bacilo key={i} x={540 + (rnd(i) - 0.5) * 90} y={1235 + rnd(i + 4) * 130} s={0.12} rot={rnd(i + 2) * 180} c={LACT[i % 4]} />)}</Cam><Callout x={548} y={1185} tx={600} ty={1500} t="Cuello del útero" s={1.15} o={lin(f, [4, 10, 28, 34], [0, 1, 1, 0])} /></Stage>;
};
const P9: React.FC = () => { // de bacterias buenas:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 36], [1.25, 1.04])}><Mucosa y0={1390}>{Array.from({ length: 27 }).map((_, i) => <Bacilo key={i} x={90 + (i % 7) * 152 + (Math.floor(i / 7) % 2) * 70} y={620 + Math.floor(i / 7) * 215 + Math.sin(f / 7 + i) * 16} s={0.72 * pop(f, i % 9)} rot={(rnd(i) - 0.5) * 50} c={LACT[i % 4]} ojos="feliz" boca={i % 2 ? 'grande' : 'sonrisa'} seed={i} baila={1} />)}</Mucosa></Cam></Stage>;
};
const P10: React.FC = () => { // los lactobacilos.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Mucosa y0={1500} /><Cam cx={540} cy={1040} s={ip(f, [0, 40], [0.96, 1.05])}><circle cx={540} cy={990} r={420} fill="#d0ffb0" opacity={0.35} filter="url(#mc-bl)" /><g transform={`translate(520,980) rotate(${62 + Math.sin(f / 9) * 4})`}><rect x={-190} y={-390} width={380} height={780} rx={190} fill="#2f8a50" {...P} strokeWidth={12} /><rect x={-164} y={-364} width={328} height={728} rx={164} fill="#7ed957" stroke="#c8ffa0" strokeWidth={8} /><path d="M-110,-250 Q-40,-330 50,-320" fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" opacity={0.7} />{Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 250} cy={(rnd(i + 8) - 0.5) * 600} r={9} fill="#3f9a4a" />)}<path d={Array.from({ length: 60 }).map((_, i) => `${i ? 'L' : 'M'}${Math.sin(i * 0.9 + f / 14) * 44 + 74},${170 + (i - 30) * 4.6}`).join(' ')} fill="none" stroke="#6a3ac0" strokeWidth={9} strokeLinejoin="round" /></g><g transform="translate(400,930) scale(3.1)"><circle cx={-34} cy={16} r={10} fill="#ff8a9a" opacity={0.7} /><circle cx={34} cy={16} r={10} fill="#ff8a9a" opacity={0.7} /><path d="M-32,-4 q9,-13 18,0 M14,-4 q9,-13 18,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" /><path d="M-13,8 Q0,28 13,8 Z" fill="#7a2030" stroke={INK} strokeWidth={3} /></g></Cam><Callout x={640} y={1130} tx={650} ty={1430} t="Lactobacilo" s={1.25} o={lin(f, [6, 12], [0, 1])} /><Callout x={400} y={1070} tx={330} ty={1430} t="ADN" s={1.25} o={lin(f, [12, 18], [0, 1])} /></Stage>;
};
const P11: React.FC = () => { // Son como guardias de antro:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 50], [1.18, 1.02])}><Antro><Persona r={{ ...REPARTO.tono, ropa: 'saco', color: '#1e1a2a', colorS: '#12101a', color2: '#e8323c', accesorio: '#e8323c', manga: 'larga', lentes: true, lentesForma: 'sol' }} x={540} y={1060} s={0.74} cabeza={{ boca: 'plana', cejas: 'enojo' }} {...pose('cruzados', f)} /><Guardia x={225} y={1290} s={1.75} /><Guardia x={855} y={1290} s={1.75} seed={2} c="#7ed957" /></Antro></Cam></Stage>;
};
const P12: React.FC = () => { // fabrican ácido láctico,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsM />{[0, 1, 2].map((k) => { const p = ((f * 1.4 + k * 20) % 60) / 60; return <g key={k}><path transform={`translate(${-40 + p * 340},${900 + Math.sin(p * 9) * 22}) scale(${1.1 - p * 0.35}) rotate(${p * 180})`} d="M-46,0 L-23,-40 L23,-40 L46,0 L23,40 L-23,40 Z" fill="#fff" {...P} strokeWidth={8} /><Acido x={700 + p * 330} y={960 - Math.sin(p * Math.PI) * 200 + p * 260} s={0.5 + p * 0.55} r={p * 160 - 80} cara={p > 0.35} /></g>; })}
    <Guardia x={510} y={960} s={2.7} boca="grande" brazos="alto" /><Callout x={130} y={920} tx={190} ty={1370} t="Azúcares" s={1.25} o={lin(f, [2, 8], [0, 1])} /><Callout x={880} y={1090} tx={720} ty={1520} t="Ácido láctico" s={1.05} o={0} /><text x={760} y={1480} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54} fill="#ffe88a" stroke={INK} strokeWidth={12} paintOrder="stroke" opacity={lin(f, [10, 16], [0, 1])}>Ácido láctico</text></LaminaDoc>;
};
const P13: React.FC = () => { // y los microbios malos no pasan.
  const f = useCurrentFrame();
  const g = (k: number) => ((f + k * 14) % 42) / 42;
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 70], [1.1, 1.02])}><Mucosa y0={1400}>{[0, 1, 2, 3].map((k) => { const p = g(k), q = p < 0.5 ? p * 2 : 1 - (p - 0.5) * 1.6; return <g key={k}><Gardnerella x={150 + k * 260 + (p > 0.5 ? (p - 0.5) * 120 : 0)} y={450 + q * 300} s={1.05} c={['#9a4ac8', '#7a3aa8', '#b04a9a', '#6a4ad0'][k]} enojo={p < 0.5} ojos={p < 0.5 ? 'normal' : 'susto'} boca={p < 0.5 ? 'plana' : 'o'} seed={k} />{p > 0.46 && p < 0.72 && <Impacto x={150 + k * 260} y={850} t={(p - 0.46) * 4} r={150} c="#fff27a" />}</g>; })}
    <path d="M-300,980 Q540,780 1380,980" fill="none" stroke="#ffe45a" strokeWidth={80} opacity={0.35 + 0.15 * Math.sin(f / 3)} filter="url(#mc-bl)" /><path d="M-300,980 Q540,780 1380,980" fill="none" stroke="#fff6a0" strokeWidth={10} strokeDasharray="40 18" strokeDashoffset={-f * 4} />{[0, 1, 2, 3, 4].map((k) => <Acido key={k} x={70 + k * 235} y={960 - Math.sin((k + 0.5) / 5 * Math.PI) * 66} s={0.66} ojos="enojo" boca="plana" />)}{[0, 1, 2, 3].map((k) => <Guardia key={k} x={150 + k * 260} y={1230} s={1.45} seed={k} c={LACT[k]} />)}</Mucosa></Cam></Stage>;
};
const P14: React.FC = () => { // Por eso tu zona íntima es ácida:
  const f = useCurrentFrame();
  return <Stage colores={['#3a5ac8', '#0a0e34']}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 64], [1, 1.05])}><EscalaPH y={1130} v={ip(f, [4, 34], [7, 4.15])} t={lin(f, [30, 38], [0, 1])} /><Guardia x={ip(f, [4, 34], [540, 365])} y={820} s={1.45} boca="grande" brazos="alto" /></Cam><g opacity={lin(f, [34, 42], [0, 1])}><text x={540} y={1470} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={86} fill="#ffe45a" stroke={INK} strokeWidth={18} paintOrder="stroke">pH 3.8 a 4.5</text></g></Stage>;
};
const P15: React.FC = () => { // cientos de veces más ácida que el agua.
  const f = useCurrentFrame();
  return <Stage colores={['#2a6ab0', '#081a34']} bokeh={false}><DefsM /><path d="M540,-50 L1200,-50 L1200,2000 L540,2000 Z" fill="#8a2a5a" /><path d="M540,-50 L540,2000" stroke={INK} strokeWidth={14} /><Cam cx={540} cy={1040} s={ip(f, [0, 76], [1, 1.04])}>
    <path d="M100,740 L450,740 L415,1330 Q412,1360 380,1360 L170,1360 Q138,1360 135,1330 Z" fill="#eafaff" fillOpacity={0.35} {...P} strokeWidth={10} /><path d={`M112,${840 + Math.sin(f / 6) * 6} Q275,${820 - Math.sin(f / 6) * 10} 438,840 L410,1322 Q408,1346 380,1346 L170,1346 Q142,1346 140,1322 Z`} fill="url(#mc-agu)" opacity={0.85} /><path d="M160,880 L176,1260" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} /><Iones x={280} y={1120} w={120} h={60} n={1} seed={3} />
    <path d="M805,560 C850,700 1020,860 1020,1090 A215,270 0 0 1 590,1090 C590,860 760,700 805,560 Z" fill="url(#mc-flu)" {...P} strokeWidth={10} /><Iones x={805} y={1110} w={330} h={400} n={64} seed={9} t={lin(f, [4, 50], [0.05, 1])} /></Cam>
    {[[275, 'Agua'], [805, 'Flujo']].map(([x, t]) => <text key={t} x={x} y={1500} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={74} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{t}</text>)}{[[275, 'pH 7'], [805, 'pH 4']].map(([x, t]) => <text key={t} x={x} y={1590} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={60} fill="#ffe45a" stroke={INK} strokeWidth={14} paintOrder="stroke">{t}</text>)}</Stage>;
};
const P16: React.FC = () => { // El flujo se queda horas sobre la tela
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 66], [1, 1.14])}><TelaMacro robo={0.12} /><ellipse cx={440} cy={1390} rx={330} ry={90} fill="#fff0d8" opacity={0.6} {...P} strokeWidth={7} /><Flujin x={440} y={1180} s={1.35} ojos="sueño" boca="sonrisa" r={Math.sin(f / 9) * 5} /><Reloj x={830} y={830} r={165} hora={9 + f / 9} ojos="normal" /></Cam></Stage>;
};
const P17: React.FC = () => { // y, poco a poco,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1080} s={ip(f, [0, 34], [1.1, 2])}><TelaMacro robo={lin(f, [0, 40], [0.12, 0.5])} />{Array.from({ length: 12 }).map((_, i) => <Acido key={i} x={540 + Math.cos(i * 2.4) * (60 + i * 26)} y={1080 + Math.sin(i * 2.4) * (60 + i * 26)} s={0.3} r={f * 3 + i * 40} ojos="enojo" boca="sonrisa" />)}</Cam></Stage>;
};
const P18: React.FC = () => { // le va robando el color.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1060} s={ip(f, [0, 44], [1.16, 1])}><TelaMacro robo={lin(f, [0, 34], [0.45, 1])} />{[0, 1, 2].map((k) => { const x = 230 + k * 300 + f * 3.2, y = 900 + (k % 2) * 330 - Math.abs(Math.sin(f / 4 + k)) * 40; return <g key={k}><Flujin x={x} y={y} s={0.72} antifaz ojos="normal" mira={[0.8, 0]} boca="sonrisa" r={8} /><Tinte x={x - 20} y={y - 190} s={1.25} /></g>; })}</Cam></Stage>;
};
const P19: React.FC = () => { // En la ropa negra se nota más.
  const f = useCurrentFrame();
  const z = ip(f, [16, 40], [0, 1]);
  return <Stage bokeh={false}><DefsM /><Cam cx={540 + z * 10} cy={ip(f, [16, 40], [1000, 1090])} s={1 + z * 0.35}><Azotea cuerda={620}>{[[210, 760, '#f8f4f4', 0.72, 3], [870, 760, '#ffb8cc', 0.72, -3]].map(([x, y, c, s, r], i) => <g key={i}><Pinza x={(x as number) - 120} y={650} /><Pinza x={(x as number) + 120} y={650} c="#6ec8ff" /><Calzon x={x as number} y={(y as number)} s={s as number} r={(r as number) * Math.sin(f / 9)} c={c as string} mancha={0.7} ojos="feliz" /></g>)}<path d="M-500,960 Q540,1010 1580,960" fill="none" stroke={INK} strokeWidth={11} /><path d="M-500,960 Q540,1010 1580,960" fill="none" stroke="#fff" strokeWidth={5} /><Pinza x={360} y={990} c="#ff8ab0" /><Pinza x={720} y={990} c="#7ed957" /><Calzon x={540} y={1170} s={1.4} c="#17141f" ojos="normal" mira={[0, 1]} boca="triste" mancha={1.12} /></Azotea></Cam></Stage>;
};
const Regadera: React.FC<{ x: number; y: number; r?: number; s?: number; agua?: boolean; ojos?: boolean }> = ({ x, y, r = 0, s = 1, agua = true }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{agua && Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-60 + i * 20},70 L${-150 + i * 50},900`} stroke="#8ae0ff" strokeWidth={16} strokeDasharray="60 34" strokeDashoffset={-f * 26 + i * 20} strokeLinecap="round" />)}<path d="M0,-40 Q10,-200 160,-240 T420,-420" fill="none" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M0,-40 Q10,-200 160,-240 T420,-420" fill="none" stroke="#c8d4e4" strokeWidth={38} strokeLinecap="round" /><path d="M-40,-40 L40,-40 L90,40 L-90,40 Z" fill="url(#mc-met)" {...P} strokeWidth={9} /><ellipse cy={42} rx={92} ry={24} fill="#8a98b0" {...P} strokeWidth={8} />{[-54, -18, 18, 54].map((k) => <circle key={k} cx={k} cy={42} r={7} fill={INK} />)}</g>; };
const P20: React.FC = () => { // ¿Hay que lavarse por dentro?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1030} s={ip(f, [0, 46], [1.04, 1.16])}><Bano lavaboY={1430}><Persona r={{ ...MARI, ropa: 'albornoz', color: '#ffd0e0', colorS: '#e8a8c0', extras: ['aros'] }} x={500} y={1120} s={1} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [0.9, -0.2] }} brazoI={{ e: [-290, 150], m: [-330, 20], mano: 'abierta', rot: -40 }} brazoD={{ e: [270, 180], m: [330, -10], mano: 'puño' }} /><Regadera x={830} y={1010} r={20 + Math.sin(f / 5) * 6} s={0.8} agua={false} /></Bano></Cam></Stage>;
};
const P21: React.FC = () => { // ¡No!
  const f = useCurrentFrame();
  const [dx, dy] = shake(f, 12 * lin(f, [0, 14], [1, 0]));
  return <Stage colores={['#ff5a4a', '#5a0a14']} bokeh={false}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M0,-200 L50,-1500 L-50,-1500 Z" fill="#ffd23f" opacity={0.35} transform={`translate(540,1100) rotate(${i * 22.5 + f})`} />)}<Cam cx={540 + dx} cy={1010 + dy} s={ip(f, [0, 8, 25], [1.5, 1.12, 1.2])}><Persona r={REPARTO.doctora} x={540} y={1150} s={1.15} cabeza={{ boca: 'abierta', cejas: 'enojo', parpadea: false }} brazoI={{ e: [-250, 230], m: [130, 60], mano: 'puño' }} brazoD={{ e: [250, 230], m: [-130, 60], mano: 'puño' }} /></Cam><Tache x={540} y={1420} s={3.6 * pop(f, 3)} /></Stage>;
};
const P22: React.FC = () => { // Las duchas íntimas corren a tus guardias.
  const f = useCurrentFrame();
  const q = ip(f, [14, 60], [0, 1]);
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 74], [1.06, 1])}><Mucosa y0={1390}>{[0, 1, 2, 3, 4, 5].map((k) => <g key={k} transform={`translate(${300 + (k % 3) * 220 + q * (700 + k * 60)},${1000 + Math.floor(k / 3) * 230 - Math.sin(q * Math.PI) * 180}) rotate(${q * (360 + k * 40)})`}><Guardia x={0} y={0} s={1.2} c={LACT[k % 4]} boca={q > 0.02 ? 'o' : 'plana'} brazos={q > 0.02 ? 'alto' : 'cruzados'} /></g>)}
    <g opacity={lin(f, [8, 14], [0, 1])}>{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M110,${690 + i * 5} Q500,${780 + i * 52} 1300,${860 + i * 58}`} fill="none" stroke={i % 2 ? '#8ae0ff' : '#dff8ff'} strokeWidth={22} strokeDasharray="120 46" strokeDashoffset={-f * 30 + i * 37} strokeLinecap="round" opacity={0.75} />)}</g><g transform="scale(-1,1)"><Regadera x={-60} y={690} r={62} s={1.25} agua={false} /></g>
    {f > 40 && [0, 1, 2].map((k) => <Gardnerella key={k} x={ip(f, [40 + k * 5, 62 + k * 5], [-200, 760 - k * 270])} y={1270} s={1.05} c={['#9a4ac8', '#b04a9a', '#6a4ad0'][k]} ojos="feliz" boca="grande" baila={1} seed={k} />)}</Mucosa></Cam></Stage>;
};
const P23: React.FC = () => { // Eso sí: si el flujo cambia de color,
  const f = useCurrentFrame();
  const C = ['#fff0d8', '#d8c83a', '#8ac04a', '#a8a8b0'];
  const k = Math.min(3, Math.floor(lin(f, [22, 62], [0, 3.99])));
  return <Stage colores={[mix('#5a3aa8', C[k], 0.35), '#12062a']}><DefsM /><Cam cx={540} cy={1060} s={ip(f, [0, 70], [1, 1.1])}><Flujin x={540} y={1060} s={1.75} c={k ? C[k] : undefined} ojos={k ? 'susto' : 'feliz'} boca={k ? 'o' : 'sonrisa'} /></Cam>{C.map((c, i) => <g key={i} transform={`translate(${210 + i * 220},1560) scale(${pop(f, 6 + i * 4) * (i === k ? 1.25 : 1)})`}><circle r={62} fill={c} {...P} strokeWidth={i === k ? 12 : 7} />{i === 0 ? <path d="M-26,0 l18,22 l34,-42" fill="none" stroke="#2f9a4a" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /> : <g><path d="M0,-32 L0,8" stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle cy={30} r={8} fill={INK} /></g>}</g>)}{k > 0 && <Impacto x={540} y={1060} t={(f - 32) / 14} r={400} c={C[k]} />}</Stage>;
};
const P24: React.FC = () => { // huele fuerte
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={985} s={1.22}><Recamara hora={9}><Persona r={MCASA} x={520} y={1120} s={0.98} inclina={-6} cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.4, sudor: 1 }} brazoI={{ e: [-280, 130], m: [-300, -60], mano: 'abierta', rot: Math.sin(f / 2) * 24 }} brazoD={{ e: [220, 160], m: [46, -96], mano: 'puño' }} /><Gas x={210} y={1230 - f * 2} s={1.5} /><Gas x={860} y={1060 - f * 2} s={1.25} /><Barra y={1430} c="#6a4aa0" c2="#ff9ac0" /></Recamara></Cam></Stage>;
};
const P25: React.FC = () => { // o trae comezón,
  const f = useCurrentFrame();
  const v = Math.sin(f * 1.6) * 12;
  return <Stage bokeh={false}><Cam cx={540 + v * 0.4} cy={1050} s={1.08}><Sala><Sillon x={540} y={1190} w={940} c="#3f8a8a" /><Persona r={MCASA} x={540 + v} y={1110} s={0.98} inclina={v * 0.5} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, rubor: 1, parpadea: false }} brazoI={{ e: [-300, 130], m: [-90, 170 + v], mano: 'abierta' }} brazoD={{ e: [270, 220], m: [-60, 90 - v * 2], mano: 'abierta' }} /><g>{[[200, 960], [880, 960], [170, 1230], [910, 1230]].map(([x, y], i) => <path key={i} d="M-40,-20 l20,30 l20,-30 l20,30 l20,-30" transform={`translate(${x},${y}) rotate(${i % 2 ? -30 : 30}) scale(${1.4 + Math.sin(f / 2 + i) * 0.2})`} fill="none" stroke="#ff5a4a" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />)}</g><rect x={190} y={1400} width={700} height={240} rx={100} fill="#ffd23f" {...P} strokeWidth={9} /></Sala></Cam></Stage>;
};
const P26: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 36], [1.02, 1.1])}><Consultorio><Persona r={MARI} x={290} y={1150} s={0.86} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} brazoD={{ e: [230, 200], m: [170, 330], mano: 'abierta' }} /><Persona r={REPARTO.doctora} x={790} y={1130} s={0.92} cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} {...pose('pulgar', f)} /><Barra y={1440} /><rect x={440} y={1400} width={200} height={30} rx={8} fill="#fff" {...P} /></Consultorio></Cam></Stage>;
};
const P27: React.FC = () => { // Así que no tires tu calzón favorito.
  const f = useCurrentFrame();
  const cae = ip(f, [4, 26], [640, 900]), alto = f > 30;
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={985} s={ip(f, [0, 28, 36, 70], [1.17, 1.18, 1.21, 1.23])}><Recamara hora={10}><Persona r={MCASA} x={800} y={1130} s={0.9} mov={alto ? salto(f, 30, 40) : undefined} cabeza={{ boca: alto ? 'grande' : 'triste', cejas: alto ? 'arriba' : 'preocupado', mira: [-0.9, 0.2] }} brazoI={{ e: [-250, 90], m: [-330, -60], mano: 'abierta' }} brazoD={{ e: [230, 200], m: [180, 360], mano: 'puño' }} /><rect x={-400} y={1500} width={1880} height={900} fill="#5a3424" {...P} strokeWidth={9} /><Bote x={330} y={1330} s={1.05} /><Calzon x={350} y={alto ? ip(f, [30, 40], [900, 800]) : cae} s={0.98} r={Math.sin(f / 4) * 8} ojos={alto ? 'feliz' : 'susto'} boca={alto ? 'grande' : 'o'} /></Recamara></Cam></Stage>;
};
const Museo: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-400} y={-300} width={1880} height={2600} fill="#8a2438" />{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-400 + i * 140} y={-300} width={70} height={1800} fill="#9a2c42" />)}<rect x={-400} y={1470} width={1880} height={900} fill="#c89a5a" {...P} strokeWidth={9} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-400,${1540 + i * 70} L1480,${1540 + i * 70}`} stroke="#a87a40" strokeWidth={6} />)}<path d="M430,300 L650,300 L1000,1470 L80,1470 Z" fill="#fff6c0" opacity={0.2} />{children}</g>;
const Marco: React.FC<{ y: number; s?: number; ojos?: 'feliz' | 'normal' }> = ({ y, s = 1, ojos = 'feliz' }) => { const f = useCurrentFrame(); return <g transform={`translate(540,${y}) scale(${s})`}><rect x={-330} y={-262} width={680} height={544} rx={20} fill="#000" opacity={0.35} /><rect x={-340} y={-280} width={680} height={544} rx={20} fill="#ffc83a" {...P} strokeWidth={11} /><rect x={-300} y={-240} width={600} height={464} rx={10} fill="#d8941a" {...P} /><rect x={-276} y={-216} width={552} height={416} fill="#fff4dc" {...P} />{[[-316, -256], [316, -256], [-316, 240], [316, 240]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={32} fill="#ffe07a" {...P} />)}<Calzon x={0} y={-6} s={1.05} ojos={ojos} boca="grande" />{[0, 1, 2, 3].map((k) => { const v = Math.max(0, Math.sin(f / 6 + k * 1.7)); return <path key={k} transform={`translate(${[-230, 230, -210, 240][k]},${[-160, -170, 140, 130][k]}) scale(${v})`} d="M0,-40 L9,-9 L40,0 L9,9 L0,40 L-9,9 L-40,0 L-9,-9 Z" fill="#ffd23f" {...P} strokeWidth={4} />; })}</g>; };
const P28: React.FC = () => { // No está manchado…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={ip(f, [0, 36], [980, 960])} s={ip(f, [0, 36], [1.45, 1.3])}><Museo><Marco y={960} ojos="normal" /></Museo></Cam></Stage>;
};
const P29: React.FC = () => { // es edición limitada.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsM /><Cam cx={540} cy={1040} s={ip(f, [0, 14, 102], [1.25, 1, 1.07])}><Museo><Marco y={835} s={0.9} /><g transform={`translate(540,1135) scale(${pop(f, 6)})`}><rect x={-120} y={-44} width={240} height={92} rx={12} fill="#ffe07a" {...P} strokeWidth={8} /><text y={26} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={66} fill={INK}>1/1</text></g>
    <Persona r={MFIESTA} x={215} y={1290} s={0.74} mov={rebote(f, 1, 0.5)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.5, -0.8] }} {...pose('celebra', f)} /><Persona r={REPARTO.ana} x={860} y={1290} s={0.74} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.5, -0.8] }} brazoI={{ e: [-250, 90], m: [-330, -90], mano: 'señala' }} brazoD={{ e: [230, 200], m: [190, 330] }} />
    {[70, 540, 1010].map((x) => <g key={x}><rect x={x - 11} y={1380} width={22} height={240} rx={9} fill="#ffd23f" {...P} /><circle cx={x} cy={1372} r={24} fill="#ffe88a" {...P} /></g>)}{[0, 1].map((k) => <g key={k} fill="none"><path d={`M${70 + k * 470},1410 q235,130 470,0`} stroke={INK} strokeWidth={36} /><path d={`M${70 + k * 470},1410 q235,130 470,0`} stroke="#6a3ac0" strokeWidth={22} /></g>)}</Museo></Cam>{Array.from({ length: 26 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={(rnd(i + 5) * 1900 + f * (6 + rnd(i) * 6)) % 1900} width={18} height={30} rx={4} fill={['#ffd23f', '#ff8ab0', '#6ec8ff', '#7ed957'][i % 4]} transform={`rotate(${f * 5 + i * 30},${rnd(i) * 1080},${(rnd(i + 5) * 1900 + f * (6 + rnd(i) * 6)) % 1900})`} />)}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'zoom'], [97, P3, 'barrido'], [137, P4, 'fundido'], [166, P5, 'barrido'], [214, P6, 'iris'], [250, P7, 'fundido'], [300, P8, 'zoom'], [355, P9, 'zoom'], [391, P10, 'iris'],
  [432, P11, 'barrido'], [483, P12, 'empuje'], [527, P13, 'zoom'], [598, P14, 'barrido'], [662, P15, 'fundido'], [739, P16, 'zoom'], [806, P17, 'fundido'], [840, P18, 'destello'], [885, P19, 'barrido'],
  [943, P20, 'fundido'], [990, P21, 'destello'], [1015, P22, 'zoom'], [1089, P23, 'iris'], [1161, P24, 'barrido'], [1186, P25, 'barrido'], [1220, P26, 'fundido'], [1254, P27, 'empuje'], [1325, P28, 'iris'], [1362, P29, 'fundido'],
];
const CLAVES = ['mancha', 'cloro?', 'Tranquila:', 'lavadora.', 'flujo…', 'buena', 'millones', 'lactobacilos.', 'guardias', 'láctico,', 'malos', 'ácida:', 'cientos', 'horas', 'robando', 'negra', 'dentro?', '¡No!', 'duchas', 'color,', 'fuerte', 'comezón,', 'médico.', 'favorito.', 'limitada.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
