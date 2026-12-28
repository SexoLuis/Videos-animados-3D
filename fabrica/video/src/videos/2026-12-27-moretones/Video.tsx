/**
 * ¿Por qué te salen moretones si no recuerdas haberte pegado? (2026-12-27, segunda tanda). Protagonista: el barbudo. Con el moretón, la mesita vengativa, Don Chema, la Dra. Lupe y los macrófagos de limpieza.
 * Ciencia: capilares rotos, sangre atrapada, hemoglobina → biliverdina → bilirrubina, piel fina y menos grasa con la edad, aspirina/ibuprofeno (Mayo Clinic, The Scientist). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, mix } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, pose } from '../../lib/Reparto';
import { Barbudo } from '../../lib/Barbudo';
import { Consultorio, Sala, TejidoCuerpo } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Bano, Parque, Aula, Grasita } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal, Piernas, Gotita } from '../../lib/Piezas';
import { DefsPg, Globito, Macro, Moleculin } from '../../lib/Pigmento';
import { Pastilla } from '../../lib/Intimo';
import { DefsMo, MoretonP, BrazoM, PielP, MesitaM, EsquinaCama, PuertaM, PiernaL, EstrellaD, CorteM, CapRoto, PlaquetaP, Escoba, CascoO, MORADO, VERDE, AMARILLO } from '../../lib/Moreton';
import tiempos from './tiempos.json';

export const TOTAL = 1472;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUP = REPARTO.doctora, CHE = REPARTO.abuelo;
const CHC: Rasgos = { ...CHE, ropa: 'playera', manga: 'corta', color: '#3fa8a0', colorS: '#2a847e', extras: [] };
const D: React.FC = () => <><DefsMo /><DefsPg /></>;
const Rayos: React.FC<{ c?: string; o?: number }> = ({ c = '#ffd23f', o = 0.28 }) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M-40,-300 L0,-1500 L40,-300 Z" fill={c} transform={`translate(540,1080) rotate(${i * 22.5 + f * 0.7})`} />)}</g>; };
/** Barbudo de cuerpo entero */
const BP: React.FC<React.ComponentProps<typeof Barbudo>> = (p) => { const s = p.s ?? 1; return <g><Piernas x={p.x} y={p.y + 415 * s} s={s * 1.16} c="#3f5aa8" /><Barbudo {...p} /></g>; };

const P1: React.FC = () => { // ¿Por qué te salen moretones si no recuerdas haberte pegado?
  const f = useCurrentFrame(), z = f > 32, [dx, dy] = shake(f, z && f < 50 ? 12 : 0);
  if (!z) return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 960, 1.2], [16, 540, 970, 1.26], [32, 790, 1130, 3.6]])}><Bano lavaboY={1700}><Barbudo x={540} y={1160} s={1.25} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.9, 0.6] }} brazoI={{ e: [-240, 180], m: [90, 150], mano: 'señala', rot: 90 }} brazoD={{ e: [230, 180], m: [220, -60], mano: 'puño' }} /><MoretonP x={816} y={1230} s={0.27} ojos="feliz" /></Bano></Cam></Stage>;
  return <Stage colores={['#4a8ab0', '#0e2438']} bokeh={false}><D /><Cam cx={540 - dx} cy={1100 - dy} s={ip(f, [32, 42, 106], [1.7, 1, 1.1])}><BrazoM><MoretonP x={520} y={1130} s={1.35} ojos="feliz" boca="grande" brazo="saluda" /></BrazoM></Cam><Impacto x={530} y={1110} t={(f - 32) / 14} r={430} c="#d8b0ff" /></Stage>;
};
const P2: React.FC = () => { // Porque tu piel recuerda golpes
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 48], [1.02, 1.12])}><Aula pizarron={<g />}><PielP x={540} y={1130} s={1.28} n={Math.min(17, 5 + Math.floor(f / 4))} /></Aula></Cam></Stage>;
};
const P3: React.FC = () => { // que tú ya olvidaste.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 52], [1.05, 1.16])}><Parque camino={1540}><BP x={540} y={1110} s={1.12} inclina={Math.sin(f / 8) * 5} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [Math.sin(f / 9), -0.7] }} {...(pose('encoge', f) as object)} />{[[170, 840, -14], [900, 800, 12]].map(([a, b, r], i) => <text key={i} x={a} y={b + Math.sin(f / 6 + i) * 16} transform={`rotate(${r},${a},${b})`} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={250 * pop(f, 4 + i * 6)} fill="#ffd23f" stroke={INK} strokeWidth={26} paintOrder="stroke">?</text>)}</Parque></Cam></Stage>;
};
const Golpe: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => { const f = useCurrentFrame(); return f >= t ? <EstrellaD x={x} y={y} s={s * pop(f, t)} /> : null; };
const P4: React.FC = () => { // La esquina de la cama,
  const f = useCurrentFrame(), k = ip(f, [2, 13], [0, 1]), [dx] = shake(f, f > 13 && f < 26 ? 16 : 0);
  return <Stage bokeh={false}><D /><Cam cx={540 + dx} cy={1070} s={ip(f, [0, 40], [1, 1.1])}><Recamara hora={2} camaY={2400}><EsquinaCama x={520} y={1200} s={1.05} /><PiernaL x={1050 - k * 355} y={1660} s={1.12} r={f > 13 ? 8 : -4} /><Golpe x={612} y={1190} t={13} s={0.8} /></Recamara></Cam></Stage>;
};
const P5: React.FC = () => { // la puerta,
  const f = useCurrentFrame(), k = ip(f, [0, 9], [0, 1]), [dx] = shake(f, f > 9 ? 12 : 0);
  return <Stage bokeh={false}><D /><Cam cx={540 + dx} cy={1070} s={ip(f, [0, 26], [1, 1.09])}><Sala piso={1600}><PuertaM x={380} y={1620} s={1.12} abre={0.5} /><BP x={960 - k * 110} y={1130} s={1} cabeza={{ boca: k > 0.8 ? 'dientes' : 'sonrisa', cejas: k > 0.8 ? 'preocupado' : 'normal', mira: [-0.8, 0.3] }} brazoI={{ e: [-250, 90], m: [-140, 250], mano: 'puño' }} /><Golpe x={640} y={1310} t={9} s={0.7} /></Sala></Cam></Stage>;
};
const P6: React.FC = () => { // la mesita.
  const f = useCurrentFrame(), k = ip(f, [2, 11], [0, 1]), [dx, dy] = shake(f, f > 11 && f < 28 ? 18 : 0);
  return <Stage bokeh={false}><D /><Cam cx={540 + dx} cy={1100 + dy} s={ip(f, [0, 11, 38], [1, 1.12, 1.2])}><Recamara hora={2} camaY={2400}><MesitaM x={330} y={1560} s={1.12} mira={[0.9, 0.7]} /><PiernaL x={1240 - k * 380} y={1570} s={1.1} roja={k} /><Golpe x={575} y={1490} t={11} s={0.62} /></Recamara></Cam></Stage>;
};
const P7: React.FC = () => { // Un golpe pequeño
  const f = useCurrentFrame(), k = ip(f, [4, 13], [0, 1]);
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 28], [1.05, 1.12])}><CorteM S={900} hunde={k} /><g transform={`translate(540,${640 + k * 385})`}><rect x={-130} y={-560} width={260} height={560} rx={36} fill="url(#mo-ma)" {...P} strokeWidth={17} /><Ojitos2 y={-150} /></g>{f > 12 && <Impacto x={540} y={970} t={(f - 12) / 14} r={300} c="#fff27a" />}</Cam></LaminaDoc>;
};
const Ojitos2: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(0,${y})`}>{[-1, 1].map((g) => <g key={g}><circle cx={g * 50} r={40} fill="#fff" {...P} strokeWidth={10} /><circle cx={g * 46} cy={12} r={17} fill={INK} /><path d={`M${g * 96},-66 L${g * 14},-36`} stroke={INK} strokeWidth={18} strokeLinecap="round" /></g>)}</g>;
const P8: React.FC = () => { // puede romper capilares:
  const f = useCurrentFrame(), k = ip(f, [16, 28], [0, 1]), [dx] = shake(f, f > 14 && f < 32 ? 14 : 0);
  return <TeloC><D /><Cam {...camViaje(f, [[0, 540, 1080, 1.4], [16, 540, 1080, 1], [54, 540, 1080, 1.05]])}><g transform={`translate(${dx},0)`}><CapRoto y={1140} rompe={k} />{[0, 1, 2, 3, 4].map((i) => <Globito key={i} x={((i * 290 + f * 7) % 1450) - 180} y={1140 + Math.sin(i * 2 + f / 8) * 60} s={0.72} seed={i} ojos={k > 0.3 ? 'susto' : 'feliz'} boca={k > 0.3 ? 'o' : 'sonrisa'} />)}</g></Cam>{f > 16 && <Impacto x={540} y={900} t={(f - 16) / 14} r={300} c="#fff27a" />}<Callout x={820} y={1240} tx={560} ty={1600} t="Capilar" s={1.8} o={lin(f, [24, 29], [0, 1])} /></TeloC>;
};
const TeloC: React.FC<{ children?: React.ReactNode }> = ({ children }) => <Stage bokeh={false}><TejidoCuerpo tono={0} />{children}</Stage>;
const P9: React.FC = () => { // vasos más delgados que un cabello.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam {...camViaje(f, [[0, 540, 1080, 2.2], [14, 540, 1080, 1], [66, 540, 1080, 1.06]])}><g><path d="M330,-200 L330,2300" stroke={INK} strokeWidth={410} /><path d="M330,-200 L330,2300" stroke="#8a5430" strokeWidth={376} /><path d="M230,-200 L230,2300" stroke="#c88a5a" strokeWidth={70} /><path d="M450,-200 L450,2300" stroke="#5a3218" strokeWidth={90} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M144,${-100 + i * 150} q90,60 180,10 t192,20`} stroke="#4a2a14" strokeWidth={12} fill="none" />)}</g><g><path d="M800,-200 Q830,600 800,1080 T800,2300" stroke={INK} strokeWidth={66} fill="none" /><path d="M800,-200 Q830,600 800,1080 T800,2300" stroke="#ff6a7a" strokeWidth={42} fill="none" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <ellipse key={i} cx={808} cy={((i * 260 + f * 8) % 2100)} rx={14} ry={24} fill="#a81028" />)}</g><Ojos3 x={330} y={1130} /></Cam><Callout x={330} y={820} tx={330} ty={640} t="Cabello" s={1.7} o={lin(f, [12, 17], [0, 1])} /><Callout x={802} y={1330} tx={700} ty={1580} t="Capilar" s={1.7} o={lin(f, [20, 25], [0, 1])} /></LaminaDoc>;
};
const Ojos3: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>{[-1, 1].map((g) => <g key={g}><circle cx={g * 62} r={48} fill="#fff" {...P} strokeWidth={11} /><circle cx={g * 62 + 18} cy={4} r={20} fill={INK} /></g>)}<ellipse cy={92} rx={20} ry={26} fill="#5a1424" {...P} strokeWidth={9} /></g>;
const P10: React.FC = () => { // La sangre se escapa
  const f = useCurrentFrame();
  return <TeloC><D /><Cam cx={540} cy={1060} s={ip(f, [0, 31], [1.05, 1.12])}><CapRoto y={1380} rompe={1} />{[0, 1, 2, 3, 4, 5, 6].map((i) => { const p = Math.max(0, Math.min(1.1, (f + 14 - i * 5) / 26)); return <Globito key={i} x={540 + Math.sin(i * 2.4) * (40 + p * 320)} y={1400 - p * 740} s={0.72} r={p * 90 * (i % 2 ? 1 : -1)} seed={i} ojos="feliz" boca="grande" />; })}<Globito x={180} y={1390} s={0.72} ojos="susto" boca="o" /><Globito x={900} y={1390} s={0.72} ojos="susto" boca="o" seed={4} /></Cam></TeloC>;
};
const P11: React.FC = () => { // y queda atrapada bajo la piel.
  const f = useCurrentFrame(), k = ip(f, [0, 24], [0.2, 1]);
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1100} s={ip(f, [0, 60], [1.02, 1.1])}><CorteM S={720} epi={140} derm={560} sangre={k} />{[0, 1, 2, 3, 4].map((i) => <Globito key={i} x={220 + i * 160} y={ip(f, [0, 18], [1290, 1030 + (i % 2) * 130]) + Math.abs(Math.sin(f / 5 + i)) * -18} s={0.6} seed={i} ojos={i % 2 ? 'susto' : 'normal'} boca={i % 2 ? 'o' : 'triste'} mira={[0, -0.9]} />)}</Cam><Callout x={860} y={625} tx={760} ty={530} t="Piel" s={1.7} o={lin(f, [10, 15], [0, 1])} /></LaminaDoc>;
};
const P12: React.FC = () => { // Eso es el moretón.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 53], [1, 1.09])}><Consultorio piso={1500}><Pers pantalon="#3a5a6a" r={LUP} x={270} y={1060} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.9, 0.2] }} {...pose('señala', f)} /><g transform={`translate(800,1120) scale(${pop(f, 6)})`}><circle r={250} fill="#f1b38a" {...P} strokeWidth={17} /><MoretonP x={0} y={0} s={0.98} ojos="feliz" boca="sonrisa" brazo="jarras" /></g></Consultorio></Cam></Stage>;
};
const P13: React.FC = () => { // Luego llega la cuadrilla de limpieza:
  const f = useCurrentFrame(), k = ip(f, [0, 34], [0, 1], (u) => 1 - (1 - u) * (1 - u));
  return <Stage bokeh={false}><TejidoCuerpo tono={1} /><D /><Cam cx={540} cy={1080} s={ip(f, [0, 66], [1, 1.08])}>{[[250, 900, 0.72], [800, 960, 0.8], [480, 1330, 1.05]].map(([x, y, s], i) => { const xx = x - (1 - k) * 1000, yy = y - Math.abs(Math.sin(f / 4 + i)) * 24; return <g key={i}><Escoba x={xx + 270 * s} y={yy + 40 * s} s={s * 1.05} r={12 + Math.sin(f / 3 + i) * 12} /><Macro x={xx} y={yy} s={s} boca="grande" ojos={i === 2 ? 'normal' : 'feliz'} mira={[0.8, 0]} gira={f * 3} /><CascoO x={xx} y={yy - 160 * s} s={s * 1.15} /></g>; })}{[[960, 1420], [900, 1240], [980, 700]].map(([a, b], i) => <Globito key={i} x={a} y={b} s={0.55} gasta={0.8} ojos="sueño" boca="triste" seed={i} />)}</Cam></Stage>;
};
const P14: React.FC = () => { // tus defensas desarman esa sangre,
  const f = useCurrentFrame(), k = ip(f, [14, 40], [0, 1]);
  return <Stage bokeh={false}><TejidoCuerpo tono={2} /><D /><Cam cx={540} cy={1080} s={ip(f, [0, 62], [1.02, 1.1])}><Macro x={360} y={1150} s={1.25} ojos="enojo" boca="grande" mira={[0.9, 0]} gira={f * 9} /><CascoO x={360} y={945} s={1.35} /><g opacity={1 - k}><Globito x={810 + Math.sin(f * 2) * 8} y={1130} s={1.1} gasta={lin(f, [0, 20], [0, 1])} ojos="susto" boca="o" /></g>{k > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.047; return <path key={i} d="M0,0 L120,-34 A126,126 0 0 1 100,80 Z" fill={i % 2 ? '#e8303e' : '#c81a30'} {...P} strokeWidth={11} transform={`translate(${810 + Math.cos(a) * k * 150},${1130 + Math.sin(a) * k * 230}) rotate(${i * 60 + k * 60}) scale(${1 - k * 0.35})`} />; })}{f > 14 && <Impacto x={800} y={1130} t={((f - 14) % 16) / 16} r={220} c="#fff27a" />}</Cam></Stage>;
};
const P15: React.FC = () => { // y por eso cambia de color.
  const f = useCurrentFrame(), ks = [2, 16, 30];
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 54], [1, 1.05])}>{[['#c8203a', 780], [VERDE, 1110], [AMARILLO, 1440]].map(([c, y], i) => <Moleculin key={i} x={325} y={y as number} s={0.62 * pop(f, ks[i])} c={c as string} ojos="feliz" boca="grande" seed={i} />)}{[945, 1275].map((y, i) => <path key={y} d={`M325,${y - 20} L325,${y + 40} M291,${y + 10} L325,${y + 46} L359,${y + 10}`} stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={lin(f, [ks[i + 1] - 4, ks[i + 1]], [0, 1])} />)}</Cam>{[['Hemoglobina', 780], ['Biliverdina', 1110], ['Bilirrubina', 1440]].map(([t, y], i) => <Callout key={i} x={520} y={(y as number) - 125} tx={560} ty={(y as number) - 125} t={t as string} s={1.55} o={lin(f, [ks[i] + 2, ks[i] + 6], [0, 1])} />)}</LaminaDoc>;
};
const P16: React.FC = () => { // Morado, verde, amarillo…
  const f = useCurrentFrame(), fs = [2, 25, 42];
  return <Stage colores={['#4a5a8a', '#10142c']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 68], [1, 1.05])}><Rayos o={0.12} c="#fff" />{[[300, 800, MORADO], [760, 1090, VERDE], [320, 1390, AMARILLO]].map(([x, y, c], i) => <g key={i} transform={`translate(${x},${y}) scale(${pop(f, fs[i])})`}><circle r={235} fill="#f1b38a" {...P} strokeWidth={17} /><path d="M-180,-90 Q-140,-170 -60,-196" stroke="#fff" strokeOpacity={0.6} strokeWidth={20} fill="none" strokeLinecap="round" /><MoretonP x={0} y={0} s={0.95 - i * 0.12} c={c as string} seed={3 + i} ojos={(['enojo', 'normal', 'sueño'] as const)[i]} boca={(['grande', 'sonrisa', 'plana'] as const)[i]} /></g>)}</Cam></Stage>;
};
const P17: React.FC = () => { // y adiós,
  const f = useCurrentFrame();
  return <Stage colores={['#4a8ab0', '#0e2438']} bokeh={false}><D /><Cam cx={540} cy={1100} s={1.04}><BrazoM><MoretonP x={480 + f * 7} y={1090 - f * 1.6} s={0.95 - f * 0.012} c={AMARILLO} ojos="feliz" boca="grande" brazo="saluda" maleta o={lin(f, [12, 32], [1, 0.35])} /></BrazoM></Cam></Stage>;
};
const P18: React.FC = () => { // en unas dos semanas.
  const f = useCurrentFrame();
  return <Stage colores={['#5a6ad0', '#141438']} bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 49], [1, 1.06])}>{Array.from({ length: 14 }).map((_, i) => { const on = f > 2 + i * 2, c = i < 5 ? mix(MORADO, VERDE, i / 5) : mix(VERDE, '#f4d8a0', (i - 5) / 8); return <g key={i} transform={`translate(${126 + (i % 7) * 138},${860 + Math.floor(i / 7) * 200}) scale(${on ? 0.53 * pop(f, 2 + i * 2) : 0})`}><HojaCal x={0} y={0} c="#3f8fe0"><ellipse cy={18} rx={62 - i * 3.6} ry={50 - i * 3} fill={c} {...P} strokeWidth={9} /></HojaCal></g>; })}<text x={540} y={1420} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={170 * pop(f, 18)} fill="#ffd23f" stroke={INK} strokeWidth={28} paintOrder="stroke">≈14 días</text></Cam></Stage>;
};
const P19: React.FC = () => { // Con la edad salen más fácil,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1.02, 1.12])}><Cocina barraY={1640}><Persona r={CHC} x={540} y={1180} s={1.28} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.8, 0.4] }} brazoI={{ e: [-270, 150], m: [-250, -80], mano: 'abierta' }} brazoD={{ e: [270, 150], m: [250, -80], mano: 'abierta' }} />{([[848, 1230, 0.26, 10], [872, 1370, 0.24, 18], [228, 1250, 0.26, 26]] as number[][]).map(([a, b, s, t], i) => <MoretonP key={i} x={a} y={b} s={s * pop(f, t)} c={[MORADO, VERDE, MORADO][i]} ojos="feliz" seed={i + 2} />)}</Cocina></Cam></Stage>;
};
const Comp: React.FC<{ kE: number; kG: number }> = ({ kE, kG }) => <g><g><clipPath id="mo-izq"><rect x={-60} y={300} width={585} height={1700} /></clipPath><clipPath id="mo-der"><rect x={555} y={300} width={600} height={1700} /></clipPath></g><g clipPath="url(#mo-izq)"><CorteM S={860} epi={150} derm={300} grasa={310} x0={-60} w={600} /></g><g clipPath="url(#mo-der)"><CorteM S={860 + (1 - kE) * 100 + (1 - kG) * 120} epi={40 + 110 * kE} derm={300} grasa={100 + 210 * kG} x0={550} w={620} /></g><rect x={526} y={640} width={28} height={1500} fill={INK} /></g>;
const P20: React.FC = () => { // porque la piel se adelgaza
  const f = useCurrentFrame(), k = ip(f, [6, 26], [1, 0]);
  return <LaminaDoc tono="ambar"><D /><Cam cx={540} cy={1080} s={1}><Comp kE={k} kG={1} /></Cam><g><text x={265} y={780} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={84} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">20 años</text><text x={815} y={780} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={84} fill="#ffd23f" stroke={INK} strokeWidth={18} paintOrder="stroke">70 años</text></g></LaminaDoc>;
};
const P21: React.FC = () => { // y pierde la grasa que amortigua.
  const f = useCurrentFrame(), k = ip(f, [4, 30], [1, 0]);
  return <LaminaDoc tono="ambar"><D /><Cam cx={540} cy={1080} s={ip(f, [0, 57], [1, 1.04])}><Comp kE={0} kG={k} />{[0, 1, 2].map((i) => { const p = lin(f, [8 + i * 7, 44 + i * 7], [0, 1]); return <Grasita key={i} x={690 + i * 130 + p * 90} y={1420 - p * 760} s={0.95} ojos="feliz" boca="grande" seed={i} />; })}</Cam><Callout x={230} y={1500} tx={280} ty={1660} t="Grasa" s={1.6} o={lin(f, [6, 11], [0, 1])} /></LaminaDoc>;
};
const P22: React.FC = () => { // Y también si tomas aspirina o ibuprofeno.
  const f = useCurrentFrame(), fl = f > 30;
  return <Stage bokeh={false}><TejidoCuerpo tono={1} /><D /><Cam cx={540} cy={1080} s={ip(f, [0, 84], [1, 1.08])}><Pastilla x={340} y={740 + Math.sin(f / 6) * 14} s={1.7 * pop(f, 24)} r={-20} ojos="feliz" /><Pastilla x={760} y={740 - Math.sin(f / 6) * 14} s={1.7 * pop(f, 46)} r={18} ojos="feliz" />{([[230, 1130], [540, 1080], [850, 1130], [380, 1400], [700, 1400]] as number[][]).map(([a, b], i) => <PlaquetaP key={i} x={a} y={b} s={0.98} floja={f > 34 + i * 7} seed={i} />)}</Cam>{fl && <Callout x={700} y={1450} tx={560} ty={1630} t="Plaquetas" s={1.6} o={lin(f, [4, 9], [0, 1])} />}</Stage>;
};
const P23: React.FC = () => { // Pero si aparecen de repente,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 50], [1.02, 1.15])}><Bano lavaboY={1760}><Barbudo x={540} y={1180} s={1.28} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [Math.sin(f / 5), 0.6], parpadea: false }} brazoI={{ e: [-270, 150], m: [-250, -70], mano: 'abierta' }} brazoD={{ e: [270, 150], m: [250, -70], mano: 'abierta' }} />{([[862, 1290, 0.25, 8], [860, 1170, 0.2, 14], [218, 1290, 0.25, 20], [220, 1165, 0.2, 26]] as number[][]).map(([a, b, s, t], i) => <g key={i}>{f >= t && <MoretonP x={a} y={b} s={s * pop(f, t)} ojos="feliz" boca="grande" seed={i + 2} />}</g>)}</Bano></Cam></Stage>;
};
const P24: React.FC = () => { // son muy grandes,
  const f = useCurrentFrame();
  return <Stage colores={['#4a8ab0', '#0e2438']} bokeh={false}><D /><Cam cx={540} cy={1100} s={1.02}><BrazoM><MoretonP x={540} y={1110} s={ip(f, [2, 24], [0.6, 2])} ojos="enojo" boca="grande" /></BrazoM><g transform="translate(540,1610) rotate(-4)"><rect x={-430} y={-60} width={860} height={120} rx={16} fill="#ffd86a" {...P} strokeWidth={14} />{Array.from({ length: 27 }).map((_, i) => <path key={i} d={`M${-400 + i * 31},-60 l0,${i % 5 ? 34 : 62}`} stroke={INK} strokeWidth={i % 5 ? 6 : 10} />)}</g></Cam></Stage>;
};
const P25: React.FC = () => { // o además sangras fácil,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1080} s={ip(f, [0, 50], [1.02, 1.12])}><Cocina barraY={1620}><g><path d="M380,1900 L380,960 Q380,780 540,780 Q700,780 700,960 L700,1900 Z" fill="#f1b38a" {...P} strokeWidth={18} /><path d="M440,980 Q440,850 540,850 Q640,850 640,980 Q540,1040 440,980 Z" fill="#ffe0d0" {...P} strokeWidth={12} /><path d="M400,1240 q140,40 280,0 M400,1290 q140,40 280,0" stroke="#dc9670" strokeWidth={13} fill="none" /><path d="M470,1130 L620,1090" stroke="#a81028" strokeWidth={26} strokeLinecap="round" />{[0, 1, 2, 3].map((i) => { const p = ((f * 0.028 + i / 4) % 1); return <Gotita key={i} x={580 + (i % 2 ? 230 : -260) * Math.min(1, p * 1.6)} y={1110 - Math.sin(p * 3.14) * 170 + p * 420} s={0.95} c="#e8303a" ojos={i % 2 ? 'feliz' : 'normal'} boca="grande" />; })}</g><PlaquetaP x={210} y={1460} s={0.85} floja /><PlaquetaP x={880} y={1460} s={0.85} floja /></Cocina></Cam></Stage>;
};
const P26: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1060} s={ip(f, [0, 42], [1, 1.09])}><Consultorio piso={1500}><Pers pantalon="#3a5a6a" r={LUP} x={280} y={1060} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} {...pose('pulgar', f)} /><BP x={810} y={1100} s={0.92} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.7, 0] }} brazoI={{ e: [-210, 190], m: [-120, 330] }} brazoD={{ e: [220, 180], m: [210, -20], mano: 'puño' }} /><MoretonP x={1012} y={1150} s={0.2} ojos="feliz" /></Consultorio></Cam></Stage>;
};
const P27: React.FC = () => { // ¿Y la mesita?
  const f = useCurrentFrame();
  return <Stage colores={['#2a2a5a', '#06060f']} bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1080, 0.85], [34, 540, 1130, 1.25]])}><Recamara hora={2} camaY={2400} /><rect x={-600} y={-400} width={2280} height={2900} fill="#06061a" opacity={0.6} /><path d="M400,200 L680,200 L1000,1690 L80,1690 Z" fill="#fff2b0" opacity={0.28} /><MesitaM x={540} y={1640} s={1.3} ojos="normal" boca="plana" cejas={false} lampara={false} mira={[Math.sin(f / 5), 0]} /></Cam></Stage>;
};
const P28: React.FC = () => { // Ella sí se acuerda de ti.
  const f = useCurrentFrame(), k = ip(f, [6, 44], [0, 1], (u) => u), hit = f > 52, [dx] = shake(f, hit && f < 70 ? 12 : 0);
  return <Stage bokeh={false}><D /><Cam {...camViaje(f, [[0, 540, 1060, 1], [48, 540, 1070, 1.03], [58, 480, 1090, 1.12], [108, 470, 1110, 1.2]])}><g transform={`translate(${dx},0)`}><Recamara hora={2} camaY={2400}><BP x={1080 - k * 300} y={1080 - (hit ? Math.abs(Math.sin((f - 52) / 5)) * 60 * Math.max(0, 1 - (f - 52) / 50) : Math.abs(Math.sin(f / 4)) * 14)} s={0.98} cabeza={{ boca: hit ? 'dientes' : 'sonrisa', cejas: hit ? 'preocupado' : 'normal', mira: hit ? [-0.5, 0.9] : [-0.8, 0], sudor: hit ? 1 : 0, parpadea: !hit }} /><MesitaM x={310 + (f > 46 ? ip(f, [46, 52], [0, 70]) : 0)} y={1620} s={0.98} mira={[0.9, -0.5]} ojos="enojo" boca="grande" />{hit && <EstrellaD x={690} y={1560} s={0.75 * pop(f, 52)} />}</Recamara></g></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [104, P2, 'barrido'], [152, P3, 'fundido'], [204, P4, 'barrido'], [244, P5, 'barrido'], [270, P6, 'zoom'], [308, P7, 'empuje'], [336, P8, 'zoom'], [390, P9, 'fundido'],
  [456, P10, 'zoom'], [487, P11, 'empuje'], [547, P12, 'iris'], [600, P13, 'barrido'], [666, P14, 'zoom'], [729, P15, 'fundido'], [783, P16, 'destello'], [851, P17, 'zoom'], [873, P18, 'barrido'],
  [922, P19, 'iris'], [972, P20, 'zoom'], [1011, P21, 'fundido'], [1068, P22, 'empuje'], [1152, P23, 'destello'], [1202, P24, 'zoom'], [1236, P25, 'barrido'], [1287, P26, 'iris'], [1330, P27, 'fundido'], [1364, P28, 'destello'],
];
const CLAVES = ['moretones', 'golpes', 'olvidaste', 'cama', 'puerta', 'mesita', 'capilares', 'cabello', 'escapa', 'atrapada', 'moretón', 'limpieza', 'desarman', 'color', 'morado', 'verde', 'amarillo', 'semanas', 'edad', 'adelgaza', 'grasa', 'aspirina', 'ibuprofeno', 'repente', 'grandes', 'sangras', 'médico', 'acuerda'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
