/**
 * ¿Por qué te pica «ahí atrás» justo de noche? (2026-12-24, segunda tanda). Protagonista: Don Beto. Con la Dra. Lupe, el Dr. Ramiro, Tito y Doña Rosa.
 * Ciencia: prurito anal (limpieza excesiva, jabones y toallitas; círculo comezón-rascado), menos distracciones y más calor de noche, oxiuros. Ver fuentes.md.
 * Nada explícito: la zona nunca se dibuja; el durazno es la metáfora.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, NocheNevada, Playa } from '../../lib/Invierno';
import { Recamara, Reloj, SalaControl } from '../../lib/Escenarios';
import { Oficina } from '../../lib/Lugares';
import { Parque, Bano, Lupa, Aula } from '../../lib/Escenas2';
import { Cobija } from '../../lib/Utileria';
import { Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Flechota } from '../../lib/Piezas';
import { Azulejo } from '../../lib/Flota';
import { Megafono, Ondas, DefsV } from '../../lib/Vientre';
import { DefsC, Durazno, Rollo, Jabon, Toallitas, Perfume, Prohibido, Oxiuro, HuevoO, PielBarrera } from '../../lib/Comezon';
import tiempos from './tiempos.json';

export const TOTAL = 1434;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const PIJ: Rasgos = { ...REPARTO.beto, ropa: 'sueter', color: '#5a8ae0', colorS: '#3f6ac0', color2: '#ffd23f', manga: 'larga', extras: [] };
const Rayito: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => { const f = useCurrentFrame(); return <path transform={`translate(${x},${y}) rotate(${r + Math.sin(f * 1.3 + x) * 8}) scale(${s})`} d="M-14,-80 L34,-80 L10,-18 L46,-18 L-26,84 L-4,8 L-40,8 Z" fill="#ffe23a" {...P} strokeWidth={8} />; };
const Almohada: React.FC<{ y?: number }> = ({ y = 950 }) => <g><rect x={220} y={y - 150} width={640} height={320} rx={110} fill="#fff" {...P} strokeWidth={8} /><path d={`M290,${y - 80} Q350,${y - 120} 430,${y - 116}`} fill="none" stroke="#c8d4f0" strokeWidth={14} strokeLinecap="round" /></g>;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke">{t}</text>;

const P1: React.FC = () => { // ¿Por qué te pica el c*lo, (con pitido)
  const f = useCurrentFrame(), j = Math.sin(f * 1.2);
  return <Stage bokeh={false}><DefsC /><Cam cx={540 + j * 6} cy={ip(f, [0, 14, 46], [900, 960, 1010])} s={ip(f, [0, 14, 46], [1.75, 1.12, 1.2])}><Recamara camaY={1300}><Pers r={PIJ} pantalon="#5a8ae0" zapato="#ed5446" x={540 + j * 9} y={1090} s={0.94} inclina={j * 5} mov={susto(f, 0)} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.9, 0.5], sudor: 1, parpadea: false }} brazosDelante={false} brazoI={{ e: [-300, 210], m: [-150, 390 + j * 26] }} brazoD={{ e: [300, 210], m: [150, 390 - j * 26] }} />
    {[[180, 1330, -70], [900, 1330, 70], [150, 1130, -40], [930, 1130, 40]].map(([x, y, r], i) => <Rayito key={i} x={x} y={y} r={r} s={0.8 + 0.2 * Math.sin(f / 2 + i)} />)}</Recamara></Cam></Stage>;
};
const P2: React.FC = () => { // justo de noche?
  const f = useCurrentFrame(), j = Math.sin(f * 1.4) * 7;
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1020} s={ip(f, [0, 10, 45], [1.5, 1.05, 1.16])}><Recamara><Almohada /><Durazno x={540 + j} y={1040} s={1} r={j * 0.6} ojos="susto" boca="triste" gorro rojo={0.25} /><Cobija y={1270} c="#7a5ad0" /><Reloj x={860} y={680} r={100} hora={3} ojos="sueño" /><Rayito x={200} y={1130} r={-40} /><Rayito x={880} y={1130} r={40} /></Recamara></Cam></Stage>;
};
const P3: React.FC = () => { // A veces, la culpa es de limpiarte de más.
  const f = useCurrentFrame(), n = Math.floor(lin(f, [6, 62], [0, 13]));
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1030} s={ip(f, [0, 80], [1.02, 1.12])}><Bano lavaboY={1700} vapor={false}><Persona r={REPARTO.beto} x={540} y={1130} s={0.96} inclina={Math.sin(f / 3) * 5} cabeza={{ boca: 'dientes', cejas: 'enojo', sudor: 1 }} brazoI={{ e: [-280, 140], m: [-190 + Math.sin(f / 2) * 60, 60], mano: 'puño' }} brazoD={{ e: [280, 140], m: [190 + Math.sin(f / 2) * 60, 60], mano: 'puño' }} />
    <path d={`M${350 + Math.sin(f / 2) * 58},1190 Q540,${1330 + Math.sin(f / 2) * 30} ${724 + Math.sin(f / 2) * 58},1190 L${724 + Math.sin(f / 2) * 58},1250 Q540,${1400 + Math.sin(f / 2) * 30} ${350 + Math.sin(f / 2) * 58},1250 Z`} fill="#fff" {...P} strokeWidth={8} />
    {Array.from({ length: n }).map((_, i) => { const fila = i < 6 ? 0 : i < 10 ? 1 : 2, k = i - [0, 6, 10][fila]; return <g key={i} transform={`translate(${540 + (k - [2.5, 1.5, 1][fila]) * 178},${1610 - fila * 130})`}><Rollo x={0} y={0} s={0.5} tira={0} ojos={i % 2 ? 'feliz' : 'enojo'} /></g>; })}</Bano></Cam></Stage>;
};
const P4: React.FC = () => { // Esa piel es delgada
  const f = useCurrentFrame();
  if (f < 14) return <Stage colores={['#7a5ad0', '#1a0a3a']} bokeh={false}><DefsC /><Cam {...camViaje(f, [[0, 540, 1040, 1.1], [14, 440, 900, 7]])}><Durazno x={540} y={1040} s={1.3} ojos="normal" boca="o" /></Cam><rect width={1080} height={1920} fill="#ffc890" opacity={lin(f, [8, 14], [0, 1])} /></Stage>;
  const g = f - 14;
  return <LaminaDoc tono="petroleo"><DefsC /><Cam cx={540} cy={1120} s={ip(g, [0, 14, 34], [1.5, 1, 1.03])}><PielBarrera ojosN="normal" bocaN="sonrisa" /></Cam><Callout x={330} y={905} tx={430} ty={680} t="Barrera de la piel" s={1.4} o={lin(g, [8, 14], [0, 1])} /></LaminaDoc>;
};
const P5: React.FC = () => { // y muy sensible.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsC /><Cam cx={540} cy={ip(f, [0, 16], [1120, 1240])} s={ip(f, [0, 16, 40], [1.03, 1.25, 1.3])}><PielBarrera nervio={lin(f, [6, 14], [0, 1])} ojosN="susto" bocaN="o" /></Cam><Callout x={640} y={1290} tx={700} ty={1610} t="Nervio" s={1.5} o={lin(f, [12, 18], [0, 1])} /></LaminaDoc>;
};
const Talla: React.FC<{ d: [number, number]; tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; children: (dx: number, f: number) => React.ReactNode }> = ({ d, tono = 'ambar', children }) => {
  const f = useCurrentFrame(), dx = Math.sin(f / 2.6) * 170;
  return <LaminaDoc tono={tono}><DefsC /><Cam cx={540} cy={1090} s={1.04}><PielBarrera dano={lin(f, [0, 28], d)} rojo={d[1] * 0.7} nervio={d[1]} ojosN="susto" bocaN="triste" />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={540 + dx * 0.6 + (rnd(i) - 0.5) * 760} cy={930 - ((f * 6 + i * 31) % 150)} r={8 + rnd(i + 3) * 11} fill="#ffd0a8" {...P} strokeWidth={4} />)}{children(dx, f)}</Cam></LaminaDoc>;
};
const P6: React.FC = () => <Talla d={[0, 0.3]}>{(dx) => <Rollo x={540 + dx} y={790} s={1.15} r={dx / 14} tira={0} />}</Talla>;
const P7: React.FC = () => <Talla d={[0.3, 0.55]} tono="vino">{(dx) => <Jabon x={540 + dx} y={820} s={1.15} r={dx / 18} />}</Talla>;
const P8: React.FC = () => <Talla d={[0.55, 0.8]} tono="noche">{(dx) => <Toallitas x={540 + dx} y={810} s={1.05} r={dx / 18} boca="grande" />}</Talla>;
const P9: React.FC = () => { // la irritas.
  const f = useCurrentFrame(), [dx, dy] = shake(f, 4);
  return <LaminaDoc tono="vino"><DefsC /><Cam cx={540 + dx} cy={1180 + dy} s={ip(f, [0, 30], [1.12, 1.3])}><PielBarrera dano={1} rojo={1} nervio={1} ojosN="susto" bocaN="o" /></Cam><Impacto x={540} y={960} t={f / 14} r={500} c="#fff27a" /></LaminaDoc>;
};
const P10: React.FC = () => { // Entonces pica, te rascas, la lastimas…
  const f = useCurrentFrame(), C: [number, number][] = [[540, 730], [820, 1240], [260, 1240]], t0 = [6, 36, 66];
  const arco = (i: number) => { const a0 = -90 + i * 120 + 36, a1 = a0 + 50, R = 335, q = (a: number) => [540 + Math.cos(a * Math.PI / 180) * R, 1070 + Math.sin(a * Math.PI / 180) * R]; const [x0, y0] = q(a0), [x1, y1] = q(a1); return { d: `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`, x1, y1, r: a1 + 90 }; };
  return <Stage colores={['#c03a5a', '#2a0614']} bokeh={false}><DefsC />{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M540,1070 L-300,3000 L200,3000 Z" fill="#fff" opacity={0.05} transform={`rotate(${i * 51.4 + f * 0.7},540,1070)`} />)}
    <Cam cx={540} cy={1060} s={ip(f, [0, 94], [0.98, 1.06])}>{[0, 1, 2].map((i) => { const a = arco(i), on = f > t0[(i + 1) % 3] - 8 || (i === 2 && f > 84); const v = i === 2 ? f > 82 : on; return v ? <g key={i}><path d={a.d} fill="none" stroke={INK} strokeWidth={62} /><path d={a.d} fill="none" stroke="#ffd23f" strokeWidth={42} /><path d="M-62,20 L0,-70 L62,20 Z" transform={`translate(${a.x1},${a.y1}) rotate(${a.r + 0})`} fill="#ffd23f" {...P} strokeWidth={10} /></g> : null; })}
      {C.map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${pop(f, t0[i])})`}><circle r={186} fill={['#5a4ad8', '#2a9a8a', '#e87a2a'][i]} {...P} strokeWidth={12} /><circle r={164} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={8} />
        {i === 0 && <g><Durazno x={Math.sin(f * 1.4) * 5} y={6} s={0.44} ojos="susto" boca="o" rojo={0.3} /><Rayito x={-136} y={-20} s={0.6} r={-30} /><Rayito x={136} y={-20} s={0.6} r={30} /></g>}
        {i === 1 && <g><Durazno x={0} y={20} s={0.4} ojos="cerrados" boca="grande" rojo={0.5} />{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${-30 + k * 34 + Math.sin(f / 1.8) * 26},-92) rotate(8)`}><rect x={-17} y={-60} width={34} height={104} rx={17} fill={PIJ.piel} {...P} strokeWidth={6} /><path d="M-11,22 Q0,56 11,22 Z" fill="#fff" stroke={INK} strokeWidth={4} /></g>)}</g>}
        {i === 2 && <g><Durazno x={0} y={8} s={0.44} ojos="susto" boca="triste" rojo={0.95} curita /><path d="M-60,-60 l26,46 M-32,-74 l26,46 M-4,-80 l26,46" stroke="#8a0a1a" strokeWidth={11} strokeLinecap="round" /></g>}</g>)}</Cam></Stage>;
};
const P11: React.FC = () => { // y pica más.
  const f = useCurrentFrame(), k = Math.sin(f / 2.2);
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1040} s={ip(f, [0, 35], [1, 1.1])}><Parque camino={1480}><path d="M700,1560 Q740,1100 700,300 L930,300 Q900,1100 960,1560 Z" fill="#8a5a3a" {...P} strokeWidth={11} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${760 + (i % 2) * 70},${560 + i * 190} q20,50 0,110`} fill="none" stroke="#5a3418" strokeWidth={11} strokeLinecap="round" />)}<ellipse cx={815} cy={400} rx={420} ry={170} fill="#4ab058" {...P} strokeWidth={11} />
    <Pers r={PIJ} pantalon="#5a8ae0" zapato="#ed5446" x={500 + k * 12} y={1080 + k * 46} s={0.9} inclina={-8} cabeza={{ boca: 'grande', cejas: 'arriba', dormido: true, rubor: 1 }} brazoI={{ e: [-280, 60], m: [-300, -140], mano: 'abierta' }} brazoD={{ e: [270, 80], m: [300, -110], mano: 'abierta' }} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0,-20 Q30,-10 10,24 Q-24,12 0,-20 Z" transform={`translate(${620 + rnd(i) * 160},${620 + ((f * 9 + i * 120) % 800)}) rotate(${f * 8 + i * 60})`} fill="#7ed957" {...P} strokeWidth={5} />)}</Parque></Cam></Stage>;
};
const P12: React.FC = () => { // De día ni lo notas,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={510} cy={1040} s={ip(f, [0, 38], [1.02, 1.12])}><Oficina><Persona r={{ ...REPARTO.beto, extras: ['reloj'] }} x={470} y={1140} s={0.96} mov={rebote(f, 1.6, 0.6)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0.3] }} brazoI={{ e: [-260, 160], m: [-170, 20], mano: 'puño' }} brazoD={{ e: [250, 200], m: [180 + Math.sin(f / 2) * 16, 230], mano: 'abierta' }} /><g transform="translate(300,1080) rotate(-14)"><rect x={-34} y={-90} width={68} height={150} rx={16} fill="#2a2a36" {...P} strokeWidth={8} /><rect x={-24} y={-74} width={48} height={112} rx={8} fill="#6ec8ff" /></g></Oficina></Cam></Stage>;
};
const P13: React.FC = () => { // porque andas distraído.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={500} cy={1020} s={ip(f, [0, 41], [1, 1.07])}><SalaControl modo={0.7}><g transform={`translate(430,1170) rotate(${Math.sin(f / 4) * 5}) scale(1.35)`}><Cerebro ojos="feliz" boca="grande" audifonos mira={[0.5, -0.6]} /></g>
    {[['#6ec8ff', 'M-30,-20 L30,-20 L30,24 L0,24 L-14,40 L-14,24 L-30,24 Z'], ['#ff5aa0', 'M0,34 C-50,-4 -34,-44 0,-16 C34,-44 50,-4 0,34 Z'], ['#ffd23f', 'M-16,30 L-16,-30 L26,-38 L26,20 M-16,-10 L26,-18'], ['#7ed957', 'M-32,-24 L32,-24 L32,24 L-32,24 Z M-32,-24 L0,6 L32,-24']].map(([c, d], i) => { const a = f / 9 + i * Math.PI / 2; return <g key={i} transform={`translate(${430 + Math.cos(a) * 330},${1090 + Math.sin(a) * 300})`}><circle r={76} fill={c} {...P} strokeWidth={9} /><path d={d} fill={i === 2 ? 'none' : '#fff'} {...P} strokeWidth={8} /></g>; })}</SalaControl>
    <Durazno x={880} y={1290 - Math.abs(Math.sin(f / 4)) * 50} s={0.42} ojos="enojo" boca="grande" rojo={0.5} /></Cam></Stage>;
};
const P14: React.FC = () => { // Pero en la cama hay calor,
  const f = useCurrentFrame(), n = lin(f, [14, 48], [0.2, 1]);
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1030} s={ip(f, [0, 59], [1.02, 1.14])}><Recamara tono={0.9}><Almohada /><Persona r={PIJ} x={490} y={1130} s={0.94} cabeza={{ boca: 'abierta', cejas: 'cansado', parpado: 0.35, sudor: 1, rubor: 1 }} /><Cobija y={1280} c="#e8453a" />{[250, 480, 700].map((x, i) => <path key={x} d={`M${x},${1230 - (f * 2 + i * 20) % 60} q-30,-46 0,-92 t0,-92`} fill="none" stroke="#ffb04a" strokeWidth={17} strokeLinecap="round" opacity={0.4 + 0.3 * Math.sin(f / 5 + i)} />)}
    <g transform="translate(880,1050)"><rect x={-46} y={-330} width={92} height={470} rx={46} fill="#fff" {...P} strokeWidth={10} /><circle cy={150} r={82} fill="#ff3a3a" {...P} strokeWidth={10} /><rect x={-22} y={130 - 400 * n} width={44} height={400 * n} rx={20} fill="#ff3a3a" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M46,${-270 + k * 80} l-26,0`} stroke={INK} strokeWidth={8} />)}<circle cx={-28} cy={126} r={15} fill="#fff" opacity={0.8} /></g></Recamara></Cam></Stage>;
};
const P15: React.FC = () => { // silencio,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1000} s={ip(f, [0, 30], [1.12, 1.02])}><NocheNevada suelo={1400} muneco /></Cam><Zzz x={300} y={900} s={1.5} /></Stage>;
};
const P16: React.FC = () => { // y tu cerebro solo escucha esa comezón.
  const f = useCurrentFrame(), v = Math.sin(f * 1.6) * 5;
  return <Stage colores={['#4a3ac0', '#0a0628']} bokeh={false}><DefsC /><DefsV /><Cam cx={540} cy={1050} s={ip(f, [0, 12, 84], [1.25, 1, 1.12])}>{[0, 1, 2, 3].map((i) => { const p = ((f * 2.6 + i * 25) % 100) / 100; return <path key={i} d={`M${380 + p * 380},${1130 - 90 - p * 130} Q${440 + p * 460},1080 ${380 + p * 380},${1130 + 60 + p * 130}`} fill="none" stroke="#ffe23a" strokeWidth={22} strokeLinecap="round" opacity={1 - p * 0.8} />; })}
    <g transform={`translate(${690 + v},880) scale(1.25)`}><Cerebro ojos="susto" boca="o" audifonos mira={[-1, 0.4]} /></g><Durazno x={235} y={1300} s={0.72} ojos="enojo" boca="grande" rojo={0.6} r={Math.sin(f / 3) * 6} /><Megafono x={390} y={1130} s={1.15} r={-28} grita={false} /></Cam></Stage>;
};
const Fila: React.FC<{ f: number; luz: number }> = ({ f, luz }) => <g><rect x={-400} y={-300} width={1880} height={2600} fill="#3a4460" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-400,${560 + i * 130} L1480,${560 + i * 130}`} stroke="#fff" strokeWidth={8} opacity={0.22} />)}<rect x={-400} y={1480} width={1880} height={900} fill="#232a40" {...P} strokeWidth={10} />{[210, 540, 870].map((x) => <g key={x}><path d={`M${x - 60},200 L${x + 60},200 L${x + 190},1520 L${x - 190},1520 Z`} fill="#fff6c0" opacity={x === 540 ? 0.15 + luz * 0.3 : 0.12} /><ellipse cx={x} cy={1520} rx={190} ry={36} fill="#fff6c0" opacity={0.25} /></g>)}</g>;
const P17: React.FC = () => { // Hay otro sospechoso:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1050} s={ip(f, [0, 44], [1, 1.1])}><Fila f={f} luz={0} /><g transform={`translate(0,${Math.abs(Math.sin(f / 5)) * -8})`}><Rollo x={200} y={1290} s={0.86} tira={0} ojos="susto" boca="triste" /><Jabon x={880} y={1350} s={0.66} ojos="susto" boca="triste" /></g><defs><filter id="cz-neg" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix values="0 0 0 0 0.05  0 0 0 0 0.04  0 0 0 0 0.1  0 0 0 1 0" /></filter></defs><g filter="url(#cz-neg)"><Oxiuro x={640} y={1040} s={1.05} r={-48} /></g><T x={655} y={1090} t="?" k={150} c="#ffd23f" o={0.7 + 0.3 * Math.sin(f / 4)} /></Cam></Stage>;
};
const P18: React.FC = () => { // los oxiuros,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={560} cy={1080} s={ip(f, [0, 10, 38], [1.5, 1.12, 1.2])}><Fila f={f} luz={1} /><circle cx={580} cy={1080} r={420} fill="#fff6c0" opacity={0.25} /><Oxiuro x={690} y={960} s={1.25} r={-48} ojos="susto" boca="o" /></Cam><Impacto x={600} y={1000} t={f / 14} r={480} c="#fff27a" /><T x={540} y={1610} t="Oxiuro" k={84} o={lin(f, [8, 14], [0, 1])} /></Stage>;
};
const Lomas: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-400} y={-300} width={1880} height={2600} fill="#1c1a4a" />{Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-200 + rnd(i) * 1500} cy={330 + rnd(i + 5) * 700} r={4 + rnd(i + 2) * 6} fill="#fff" opacity={0.7} />)}<circle cx={850} cy={600} r={92} fill="#ffe8a0" {...P} strokeWidth={9} /><circle cx={890} cy={576} r={78} fill="#1c1a4a" /><path d="M-400,1160 Q-60,1000 280,1160 T960,1150 T1580,1160 L1580,2600 L-400,2600 Z" fill="#c8607a" {...P} strokeWidth={11} /><path d="M-400,1330 Q100,1210 540,1330 T1480,1320 L1480,2600 L-400,2600 Z" fill="#f08a9a" {...P} strokeWidth={11} />{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={-250 + i * 150} cy={1450 + (i % 3) * 130} rx={56} ry={20} fill="#d86a80" opacity={0.7} />)}{children}</g>;
const P19: React.FC = () => { // lombricitas que salen de noche
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 46], [1.02, 1.1])}><Lomas><Oxiuro x={ip(f, [0, 46], [380, 640], (t) => t)} y={1080} s={0.85} seed={2} ojos="feliz" /><Oxiuro x={ip(f, [0, 46], [430, 850], (t) => t)} y={1390} s={1.18} farol ojos="normal" boca="sonrisa" /></Lomas></Cam></Stage>;
};
const P20: React.FC = () => { // a poner sus huevos.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1120} s={ip(f, [0, 12, 41], [1.6, 1.08, 1.14])}><Lomas>{Array.from({ length: 12 }).map((_, i) => { const k = pop(f, 2 + i * 2); return <HuevoO key={i} x={170 + (i % 5) * 185 + (Math.floor(i / 5) % 2) * 80} y={1300 + Math.floor(i / 5) * 140} s={1.05 * k} r={(rnd(i) - 0.5) * 60} />; })}<Oxiuro x={800} y={1060} s={1.05} ojos="feliz" boca="grande" /></Lomas></Cam><Callout x={350} y={1310} tx={300} ty={840} t="Huevos" s={1.6} o={lin(f, [14, 20], [0, 1])} /></Stage>;
};
const P21: React.FC = () => { // Son comunes en niños
  const f = useCurrentFrame();
  const R: Rasgos[] = [{ ...REPARTO.nino, extras: [] }, { ...REPARTO.nino, nombre: 'Lili', peinado: 'trenzas', pelo: '#2a1a14', piel: '#a8673f', pielS: '#8a5030', color: '#ff8ac0', colorS: '#e06aa0', pestañas: true, accesorio: '#ffd23f', extras: [] }, { ...REPARTO.nino, nombre: 'Rafa', peinado: 'rizos', pelo: '#c8702a', color: '#7ed957', colorS: '#5ab83a', extras: [] }];
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1050} s={ip(f, [0, 34], [1.02, 1.1])}><Aula piso={1500} pizarron={<g transform="translate(540,640) scale(0.8)"><circle r={54} fill="none" stroke="#fff" strokeWidth={9} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d="M0,-74 L0,-104" stroke="#fff" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>}>{R.map((r, i) => <Persona key={i} r={r} x={200 + i * 340} y={1190 + (i % 2) * 50} s={0.72} mov={rebote(f + i * 5, 1.5, 0.7)} cabeza={{ boca: i === 1 ? 'grande' : 'sonrisa', cejas: 'arriba' }} {...pose(i === 1 ? 'celebra' : 'saluda', f + i * 6)} />)}<rect x={-400} y={1470} width={1880} height={900} fill="#c8854a" {...P} strokeWidth={10} /></Aula></Cam></Stage>;
};
const P22: React.FC = () => { // y se contagian en casa.
  const f = useCurrentFrame(), Q: [number, number, string, Rasgos][] = [[300, 900, '#5a7ad8', { ...REPARTO.nino, extras: [] }], [780, 900, '#d86a9a', REPARTO.abuela], [300, 1330, '#e8a03a', PIJ], [780, 1330, '#3aa88a', REPARTO.pareja]];
  const ruta = [[300, 960], [780, 960], [780, 1400], [300, 1400]];
  return <Stage bokeh={false} colores={['#2a3a7a', '#0a0e28']}><DefsC /><Cam cx={540} cy={1060} s={ip(f, [0, 47], [1, 1.07])}><path d="M20,690 L540,450 L1060,690 Z" fill="#c0453a" {...P} strokeWidth={12} /><rect x={50} y={680} width={980} height={890} fill="#f4e4c8" {...P} strokeWidth={12} />
    {Q.map(([x, y, c, r], i) => <g key={i}><rect x={x - 212} y={y - 195} width={424} height={400} rx={18} fill={c} {...P} strokeWidth={9} /><clipPath id={'cz-q' + i}><rect x={x - 212} y={y - 195} width={424} height={396} rx={18} /></clipPath><g clipPath={`url(#cz-q${i})`}><rect x={x - 212} y={y + 130} width={424} height={80} fill="#6a4030" /><Persona r={r} x={x} y={y + 50} s={0.55} cabeza={{ boca: f > 8 + i * 9 ? 'o' : 'sonrisa', cejas: f > 8 + i * 9 ? 'preocupado' : 'normal' }} /></g></g>)}
    {[0, 1, 2, 3, 4, 5].map((i) => { const t = Math.max(0, Math.min(2.999, (f - i * 5) / 12)), k = Math.floor(t), u = t - k, a = ruta[k], b = ruta[k + 1]; return <HuevoO key={i} x={a[0] + (b[0] - a[0]) * u + (i % 3 - 1) * 66} y={a[1] + (b[1] - a[1]) * u - Math.abs(Math.sin(u * Math.PI)) * 80 + 60} s={0.72} cara patas />; })}</Cam></Stage>;
};
const P23: React.FC = () => { // ¿Qué ayuda?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1020} s={ip(f, [0, 28], [1.06, 1.16])}><Consultorio><Persona r={REPARTO.doctora} x={540} y={1110} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('encoge', f)} /><rect x={-400} y={1470} width={1880} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /></Consultorio></Cam></Stage>;
};
const P24: React.FC = () => { // Enjuaga con agua,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1060} s={ip(f, [0, 36], [1.02, 1.1])}><Azulejo /><path d="M1100,520 L760,520 Q700,520 700,570" fill="none" stroke={INK} strokeWidth={56} /><path d="M1100,520 L760,520 Q700,520 700,570" fill="none" stroke="#c8ccd8" strokeWidth={36} /><path d="M560,650 Q580,560 700,560 Q820,560 840,650 Z" fill="#e8ecf4" {...P} strokeWidth={10} />
    {Array.from({ length: 34 }).map((_, i) => { const p = ((f * 5 + rnd(i) * 100) % 100) / 100, x = 590 + (i % 8) * 32; return <path key={i} d={`M${x + (x - 700) * p * 0.8 - p * 60},${670 + p * 620} l-4,54`} stroke="#8adcff" strokeWidth={13} strokeLinecap="round" opacity={0.9} />; })}<Durazno x={560} y={1290} s={0.98} ojos="feliz" boca="grande" rojo={0.12} />{[0, 1, 2, 3, 4].map((i) => <Gota key={i} x={300 + i * 130} y={1010 - Math.abs(Math.sin(f / 5 + i)) * 60} s={1.4} />)}<ellipse cx={540} cy={1590} rx={480} ry={52} fill="#8adcff" {...P} strokeWidth={9} /></Cam></Stage>;
};
const P25: React.FC = () => { // seca a toquecitos
  const f = useCurrentFrame(), k = Math.abs(Math.sin(f / 3.6));
  return <Stage colores={['#3fb8a8', '#083830']} bokeh={false}><DefsC />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={500 + rnd(i + 4) * 1100} r={30 + rnd(i + 2) * 60} fill="#fff" opacity={0.08} />)}<Cam cx={540} cy={1070} s={ip(f, [0, 34], [1.02, 1.1])}><Durazno x={430} y={1130} s={1.08} ojos="feliz" boca="sonrisa" rojo={0.05} />
    <g transform={`translate(${845 - k * 90},${1080}) rotate(${-14 + k * 8})`}><path d="M-190,-190 Q-100,-230 0,-190 Q90,-150 190,-190 L176,220 Q80,250 0,214 Q-90,180 -176,220 Z" fill="#fff" {...P} strokeWidth={11} />{[-110, 0, 110].map((x) => <path key={x} d={`M${x},-160 Q${x + 18},0 ${x},180`} fill="none" stroke="#b8d4e8" strokeWidth={13} strokeLinecap="round" />)}</g>{k < 0.4 && [[720, 850], [700, 1000], [740, 1330]].map(([x, y], i) => <path key={i} d="M0,-34 L8,-8 L34,0 L8,8 L0,34 L-8,8 L-34,0 L-8,-8 Z" transform={`translate(${x},${y}) scale(1.4)`} fill="#ffe23a" {...P} strokeWidth={5} />)}</Cam></Stage>;
};
const P26: React.FC = () => { // y cero perfumes.
  const f = useCurrentFrame(), [dx] = f > 14 && f < 28 ? shake(f, 12) : [0];
  return <Stage colores={['#e86ab0', '#3a0a2a']} bokeh={false}><DefsC />{[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={(i * 181 + f * 2) % 1080} cy={560 + rnd(i) * 1000} r={50 + rnd(i + 2) * 60} fill="#ffc0ea" opacity={0.25} />)}<Cam cx={540 + dx} cy={1060} s={ip(f, [0, 47], [1.05, 1.12])}><Perfume x={540} y={1090} s={1.22} />{f > 14 && <Prohibido x={540} y={1060} r={400} s={pop(f, 14)} />}</Cam></Stage>;
};
const P27: React.FC = () => { // Si no se quita,
  const f = useCurrentFrame(), n = Math.floor(lin(f, [2, 24], [0, 13]));
  return <Stage colores={['#5a6ad8', '#0e1238']} bokeh={false}><DefsC /><Cam cx={540} cy={1060} s={ip(f, [0, 27], [1, 1.06])}><rect x={150} y={600} width={780} height={860} rx={50} fill="#000" opacity={0.3} transform="translate(12,18)" /><rect x={150} y={600} width={780} height={860} rx={50} fill="#fffaf0" {...P} strokeWidth={12} /><path d="M150,770 L150,650 Q150,600 200,600 L880,600 Q930,600 930,650 L930,770 Z" fill="#e8453a" {...P} strokeWidth={12} />{[320, 760].map((x) => <rect key={x} x={x - 18} y={550} width={36} height={100} rx={18} fill="#c8ccd8" {...P} strokeWidth={8} />)}
    {Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`translate(${264 + (i % 4) * 184},${880 + Math.floor(i / 4) * 200})`}><rect x={-78} y={-82} width={156} height={164} rx={22} fill="#e4ecfa" stroke="#a8b8d8" strokeWidth={6} />{i < n && <Durazno x={0} y={6} s={0.24} ojos="susto" boca="triste" rojo={0.6} hoja={false} />}</g>)}</Cam></Stage>;
};
const P28: React.FC = () => { // sangra o ves gusanitos,
  const f = useCurrentFrame();
  return <Stage colores={['#d8485a', '#30060e']} bokeh={false}><DefsC /><path d="M-10,1100 L1090,1000 L1090,2000 L-10,2000 Z" fill="#4a5ac8" /><path d="M-10,1100 L1090,1000" stroke={INK} strokeWidth={16} /><g transform={`translate(540,775) scale(${pop(f, 0)})`}><Durazno x={0} y={0} s={0.86} ojos="susto" boca="triste" rojo={0.6} curita /><path d="M0,-46 C24,0 44,22 44,50 A44,44 0 0 1 -44,50 C-44,22 -24,0 0,-46 Z" transform={`translate(330,${-60 + Math.sin(f / 5) * 12}) scale(1.4)`} fill="#e0202e" {...P} strokeWidth={8} /></g>
    {f > 18 && <g transform={`translate(520,1360) scale(${pop(f, 18)})`}><Lupa x={0} y={0} s={2.1} r={24}><g transform="scale(0.5)"><rect x={-240} y={-240} width={480} height={480} fill="#ffb8c4" /><Oxiuro x={120} y={-20} s={0.62} ojos="susto" boca="o" /><Oxiuro x={150} y={110} s={0.5} seed={3} ojos="susto" boca="o" /></g></Lupa></g>}</Stage>;
};
const P29: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1040} s={ip(f, [0, 34], [1.03, 1.12])}><Consultorio><Persona r={REPARTO.ramiro} x={290} y={1130} s={0.86} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.8, 0] }} {...pose('pulgar', f)} /><Persona r={REPARTO.beto} x={810} y={1150} s={0.84} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [-0.8, 0.2], rubor: 1 }} brazoI={{ e: [-200, 220], m: [-40, 230], mano: 'puño' }} brazoD={{ e: [200, 220], m: [40, 240], mano: 'puño' }} /><rect x={-400} y={1470} width={1880} height={900} fill="#8a5a3a" {...P} strokeWidth={9} /></Consultorio></Cam></Stage>;
};
const P30: React.FC = () => { // Tu trasero no quiere un spa…
  const f = useCurrentFrame();
  return <Stage colores={['#8a6ad8', '#1a0a38']} bokeh={false}><DefsC /><Cam cx={540} cy={1070} s={ip(f, [0, 59], [1, 1.12])}>{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-300 + i * 160} y={-200} width={26} height={1600} rx={13} fill="#6ab04a" {...P} strokeWidth={7} />)}<rect x={-400} y={1400} width={1880} height={900} fill="#c89a6a" {...P} strokeWidth={10} />
    <ellipse cx={540} cy={1420} rx={400} ry={60} fill="#fff" {...P} strokeWidth={10} /><Durazno x={540} y={1120} s={1.18} pepinos toalla boca={f > 34 ? 'triste' : 'plana'} />{[130, 950].map((x) => <g key={x}><rect x={x - 46} y={1290} width={92} height={130} rx={16} fill="#fff4dc" {...P} strokeWidth={9} /><path d={`M${x},1220 q26,34 0,62 q-26,-28 0,-62 Z`} fill="#ff9a2a" {...P} strokeWidth={6} /></g>)}{[0, 1, 2].map((i) => <g key={i} transform={`translate(${880 - i * 6},${1500 + i * 56})`}><ellipse rx={92 + i * 16} ry={36} fill={['#5a5a6a', '#4a4a5a', '#3a3a4a'][i]} {...P} strokeWidth={8} /></g>).reverse()}{f > 34 && <Prohibido x={540} y={1090} r={400} s={pop(f, 34)} />}</Cam></Stage>;
};
const P31: React.FC = () => { // quiere que lo dejes en paz.
  const f = useCurrentFrame(), k = Math.sin(f / 14);
  return <Stage bokeh={false}><DefsC /><Cam cx={540} cy={1050} s={ip(f, [0, 20, 106], [1.18, 1, 1.12])}><Playa><g>{[60, 1020].map((x, i) => <g key={x}><path d={`M${x},1620 Q${x + (i ? 40 : -40)},1100 ${x},640`} fill="none" stroke={INK} strokeWidth={76} strokeLinecap="round" /><path d={`M${x},1620 Q${x + (i ? 40 : -40)},1100 ${x},640`} fill="none" stroke="#a8703a" strokeWidth={54} strokeLinecap="round" />{[-150, -100, -50, 0, 200].map((a) => <path key={a} d="M0,0 Q120,-70 230,30 Q110,0 0,20 Z" transform={`translate(${x},640) rotate(${a + k * 3})`} fill="#4ab058" {...P} strokeWidth={8} />)}</g>)}</g>
    <g transform={`rotate(${k * 3},540,700)`}><path d="M60,1000 Q540,1240 1020,1000" fill="none" stroke={INK} strokeWidth={16} /><Durazno x={540} y={1120} s={0.94} ojos="cerrados" boca="sonrisa" /><path d="M130,1060 Q540,1620 950,1060 Q800,1240 540,1250 Q280,1240 130,1060 Z" fill="#ff5a7a" {...P} strokeWidth={11} />{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${540 + i * 110},${1244 - Math.abs(i) * 14} Q${540 + i * 100},1320 ${540 + i * 84},${1412 - i * i * 22}`} fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.7} />)}</g></Playa><Zzz x={740} y={900} s={1.5} /></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [46, P2, 'zoom'], [90, P3, 'barrido'], [171, P4, 'fundido'], [214, P5, 'fundido'], [254, P6, 'barrido'], [293, P7, 'barrido'], [323, P8, 'fundido'], [350, P9, 'destello'], [380, P10, 'iris'],
  [474, P11, 'barrido'], [509, P12, 'fundido'], [547, P13, 'zoom'], [588, P14, 'barrido'], [647, P15, 'fundido'], [677, P16, 'zoom'], [761, P17, 'barrido'], [805, P18, 'destello'], [843, P19, 'fundido'], [889, P20, 'zoom'],
  [930, P21, 'barrido'], [964, P22, 'iris'], [1011, P23, 'barrido'], [1040, P24, 'empuje'], [1076, P25, 'fundido'], [1110, P26, 'barrido'], [1157, P27, 'fundido'], [1184, P28, 'barrido'], [1235, P29, 'fundido'], [1269, P30, 'iris'], [1328, P31, 'destello'],
];
const CLAVES = ['pica', 'noche?', 'limpiarte', 'delgada', 'sensible.', 'papel,', 'jabón', 'toallitas,', 'irritas.', 'rascas,', 'distraído.', 'calor,', 'silencio,', 'comezón.', 'sospechoso:', 'oxiuros,', 'huevos.', 'niños', 'casa.', 'ayuda?', 'agua,', 'toquecitos', 'cero', 'sangra', 'gusanitos,', 'médico.', 'spa…', 'paz.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
