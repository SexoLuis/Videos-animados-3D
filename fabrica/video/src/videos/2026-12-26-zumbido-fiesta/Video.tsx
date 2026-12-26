/**
 * ¿Por qué te zumban los oídos después de la fiesta? (2026-12-26, tarea diaria). Protagonista: Mariana. Con Don Beto (el tío), el Dr. Ramiro, Toño y Sofi.
 * Ciencia: las células ciliadas se doblan como pasto y no se regeneran (NIDCD, Health Canada); ganancia central = hipótesis (PMC4208401); >1 semana → médico (Cleveland Clinic). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, rebote, susto } from '../../lib/Reparto';
import { Consultorio, NocheNevada, Posada, Sala } from '../../lib/Invierno';
import { Aula, Parque } from '../../lib/Escenas2';
import { Recamara, SalaControl } from '../../lib/Escenarios';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, HojaCal, Flechota } from '../../lib/Piezas';
import { OidoCorte, TimpanoFrente } from '../../lib/Oido';
import { Disco } from '../../lib/Sidra';
import { DefsVz, Micro, NotaM } from '../../lib/Voz';
import { DefsP, Fantasma } from '../../lib/Calambre';
import { Tache } from '../../lib/Cancer';
import { DefsCc, CaracolReal, CelPelo, Membrana, Bocina, Bota, TaponP, Perilla, Onditas, OrejaG, Barras, Sonometro, Regadera } from '../../lib/Caracol';
import tiempos from './tiempos.json';

export const TOTAL = 1400;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const MAR: Rasgos = { ...REPARTO.mariana, ropa: 'vestido', color: '#e8308a', colorS: '#b81a68', color2: '#ffd23f', manga: 'ninguna' };
const MARP: Rasgos = { ...REPARTO.mariana, ropa: 'playera', color: '#6a8ae0', colorS: '#4a68c0', manga: 'corta', extras: [] };
const MARA = REPARTO.mariana;
const TIO: Rasgos = { ...REPARTO.beto, ropa: 'navideno', color: '#c8283a', colorS: '#981a2a', color2: '#ffd23f', manga: 'larga' };
const RAM = REPARTO.ramiro, TON = REPARTO.tono, SOF = REPARTO.pareja;
const T: React.FC<{ x: number; y: number; t: string; k?: number; o?: number; c?: string }> = ({ x, y, t, k = 64, o = 1, c = '#fff' }) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={k / 4.4} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const Defs: React.FC = () => <><DefsCc /><DefsVz /><DefsP /></>;
const Notas: React.FC<{ n?: number; y0?: number }> = ({ n = 7, y0 = 1000 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const p = ((f * 1.2 + i * 13) % 70) / 70; return <g key={i} opacity={Math.sin(p * Math.PI)}><NotaM x={-60 + p * 1200} y={y0 - (i % 3) * 110 + Math.sin(p * 9 + i) * 40} s={0.8} r={Math.sin(f / 5 + i) * 16} c={['#ffd23f', '#7affd9', '#ff8ae0'][i % 3]} /></g>; })}</g>; };
const taparse = { brazoI: { e: [-300, 60] as [number, number], m: [-168, -190] as [number, number], mano: 'abierta' as const, rot: 20 }, brazoD: { e: [300, 150] as [number, number], m: [330, -20] as [number, number], mano: 'abierta' as const, rot: 20 } };
/** Fila de células sobre el piso de tejido */
const Fila: React.FC<{ dobla?: (i: number) => number; aplasta?: number; ojos?: 'feliz' | 'susto' | 'cerrados' | 'normal' | 'sueño'; boca?: 'sonrisa' | 'o' | 'triste' | 'grande' | 'plana'; y?: number; s?: number; pulso?: number; brilla?: number; children?: React.ReactNode; mira?: [number, number] }> = ({ dobla = () => 0, aplasta = 0, ojos = 'feliz', boca = 'sonrisa', y = 1400, s = 1, pulso = 0, brilla = 0, children, mira }) => <g>{[-130, 90, 320, 540, 760, 990, 1210].map((x, i) => <CelPelo key={i} x={540 + (x - 540) * s} y={y + 26} s={0.84 * s} dobla={dobla(i)} aplasta={aplasta} ojos={ojos} boca={boca} brilla={brilla} mira={mira} />)}<Membrana y={y} pulso={pulso} />{children}</g>;
const Pasto: React.FC<{ y: number; aplasta?: (x: number) => number }> = ({ y, aplasta = () => 0 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: 62 }).map((_, i) => { const x = -200 + i * 24, k = aplasta(x), h = 150 + rnd(i) * 90, a = k * 82 * (x < 480 ? -1 : 1) + Math.sin(f / 6 + i * 0.4) * 7 * (1 - k); return <path key={i} d={`M-17,10 Q-10,${-h * 0.6} 0,${-h} Q12,${-h * 0.6} 17,10 Z`} fill={['#4ac85a', '#7ee06a', '#2fa04a'][i % 3]} {...P} strokeWidth={6} transform={`translate(${x},${y}) rotate(${a})`} />; })}</g>; };

const P1: React.FC = () => { // ¿Por qué te zumban los oídos
  const f = useCurrentFrame(), [dx, dy] = shake(f, 3);
  if (f < 30) return <Stage bokeh={false}><Defs /><Cam {...camViaje(f, [[0, 540 + dx, 1010 + dy, 1.35], [14, 540 + dx, 1010 + dy, 1.4], [30, 735, 985, 6]])}><Recamara hora={3} camaY={1500}><Persona r={MAR} x={540} y={1210} s={1.2} mov={susto(f, 1)} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [Math.sin(f / 2) * 0.6, 0], parpadea: false, sudor: 1 }} {...taparse} /><Onditas x={540} y={960} sep={275} s={1.1} /></Recamara></Cam><rect width={1080} height={1920} fill="#5e3620" opacity={lin(f, [24, 30], [0, 1])} /></Stage>;
  return <LaminaDoc tono="vino"><Cam cx={540} cy={1080} s={ip(f, [30, 40], [1.8, 1.1])}><TimpanoFrente x={540} y={1120} s={1.12} vibra={3} ojos="susto" boca="o" /></Cam></LaminaDoc>;
};
const P2: React.FC = () => { // después de la fiesta?
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 3));
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 44], [1, 1.1])}><Disco><Bocina x={90} y={900} s={0.72} pega={b} ondas={1} /><Bocina x={990} y={900} s={0.72} pega={b} ondas={-1} /><Pers pantalon="#2a2a4a" r={TON} x={190} y={1130 - b * 20} s={0.68} mov={rebote(f, 1.4, 1)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f + 5)} /><Pers pantalon="#4a2a6a" r={SOF} x={900} y={1130} s={0.68} mov={rebote(f + 4, 1.4, 1)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} /><Pers pantalon="#b81a68" r={MAR} x={550} y={1120} s={0.92} mov={rebote(f, 1.4, 1.2)} cabeza={{ boca: 'grande', cejas: 'arriba', dormido: true }} {...pose('celebra', f)} /></Disco></Cam></Stage>;
};
const P3: React.FC = () => { // Porque el ruido te pisó el pasto…
  const f = useCurrentFrame(), y = ip(f, [22, 32], [200, 1420], (t) => t * t), k = lin(f, [30, 34], [0, 1]), [dx, dy] = shake(f, f > 31 && f < 46 ? 20 : 0);
  return <Stage bokeh={false}><Defs /><Cam cx={540 + dx} cy={1060 + dy} s={ip(f, [0, 30, 72], [1.1, 1, 1.08])}><Parque camino={2200}><rect x={-400} y={1400} width={1880} height={900} fill="#5a3a22" {...P} strokeWidth={12} /><Pasto y={1420} aplasta={(x) => (x > 260 && x < 960 ? k : 0)} /><Bota x={500} y={y} s={1.0} r={ip(f, [20, 32], [-10, 0])} />{f > 31 && [-1, 1].map((g) => [0, 1, 2].map((i) => <circle key={g + '' + i} cx={580 + g * (400 + (f - 31) * 5 + i * 40)} cy={1400 - i * 50} r={Math.max(0, 50 - (f - 31) * 1.3)} fill="#e8d8b0" {...P} />))}</Parque></Cam>{f > 31 && <Impacto x={580} y={1400} t={(f - 31) / 14} r={430} c="#ffd23f" />}</Stage>;
};
const P4: React.FC = () => { // del oído.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><Defs /><Cam cx={540} cy={1230} s={ip(f, [0, 14, 38], [2.8, 1.55, 1.65])}><Fila aplasta={0.92} ojos="susto" boca="triste" y={1420} s={1.15} /></Cam></LaminaDoc>;
};
const P5: React.FC = () => { // Adentro tienes un caracol
  const f = useCurrentFrame();
  if (f < 30) return <Stage colores={['#7a3a4a', '#1a0810']} bokeh={false}><Defs /><Cam {...camViaje(f, [[0, 480, 1080, 0.92], [8, 500, 1060, 0.95], [30, 900, 950, 4.2]])}><OidoCorte cara="feliz" /></Cam></Stage>;
  return <LaminaDoc tono="petroleo"><Defs /><Cam cx={540} cy={1080} s={ip(f, [30, 47], [1.7, 1.12])}><CaracolReal x={480} y={1100} s={0.98} /></Cam></LaminaDoc>;
};
const P6: React.FC = () => { // con miles de células con pelitos.
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><Defs /><Cam {...camViaje(f, [[0, 540, 1080, 0.95], [22, 540, 1080, 1], [44, 540, 1110, 1.9], [70, 540, 1110, 2]])}><Fila y={1400} dobla={(i) => Math.sin(f / 7 + i * 0.5) * 8} /></Cam><Callout x={600} y={800} tx={640} ty={600} t="Pelitos" s={1.7} o={lin(f, [44, 50], [0, 1])} /></LaminaDoc>;
};
const P7: React.FC = () => { // La música los mece,
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 41], [1.08, 1.02])}><Notas n={7} y0={880} /><Fila y={1430} dobla={(i) => Math.sin(f / 4.5 - i * 0.7) * 30} ojos="cerrados" boca="sonrisa" /></Cam></LaminaDoc>;
};
const P8: React.FC = () => { // y ellos le avisan al cerebro.
  const f = useCurrentFrame(), d = 'M330,1330 Q280,1130 520,1140 Q700,1140 700,1040';
  return <LaminaDoc tono="petroleo"><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 57], [1, 1.07])}><path d={d} fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d={d} fill="none" stroke="#ffd23f" strokeWidth={42} strokeLinecap="round" /><path d={d} fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" strokeDasharray="50 90" strokeDashoffset={-f * 14} /><CaracolReal x={330} y={1360} s={0.66} ojos="feliz" boca="grande" /><g transform={`translate(700,850) scale(${1.3 + Math.sin(f / 3) * 0.03})`}><Cerebro ojos="feliz" boca="grande" audifonos /></g></Cam><Callout x={470} y={1140} tx={330} ty={1000} t="Nervio" s={1.5} o={lin(f, [8, 14], [0, 1])} /></LaminaDoc>;
};
const P9: React.FC = () => { // Pero junto a la bocina
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 2)), [dx, dy] = shake(f, 6);
  return <Stage bokeh={false}><Defs /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 37], [1, 1.1])}><Disco><Bocina x={760} y={1110} s={1.22} pega={b} ondas={-1} /><g transform="rotate(-9,280,1500)"><Pers pantalon="#b81a68" r={MAR} x={250} y={1120} s={0.9} mov={{ dy: 0, estira: 0.2, pelo: -30 + Math.sin(f) * 8 }} cabeza={{ boca: 'grande', cejas: 'arriba', dormido: true }} {...pose('celebra', f)} /></g></Disco></Cam></Stage>;
};
const P10: React.FC = () => { // no los mece:
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><Defs /><Cam cx={540} cy={1110} s={ip(f, [0, 31], [1.5, 1.75])}><Fila y={1420} dobla={() => Math.sin(f * 1.8) * 5} ojos="susto" boca="o" mira={[0, -0.9]} /></Cam><rect width={1080} height={1920} fill="#1a0828" opacity={lin(f, [4, 30], [0, 0.45])} /></LaminaDoc>;
};
const P11: React.FC = () => { // ¡los aplasta!
  const f = useCurrentFrame(), k = lin(f, [3, 7], [0, 1]), [dx, dy] = shake(f, f > 4 && f < 22 ? 20 : 2);
  return <Stage colores={['#c83a4a', '#2a0616']} bokeh={false}><Defs /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 45], [1, 1.06])}><Fila y={1460} aplasta={k} ojos={k > 0.5 ? 'cerrados' : 'susto'} boca="triste" /><Bota x={450} y={ip(f, [0, 6], [500, 1250], (t) => t)} s={1.02} /></Cam><Impacto x={540} y={1120} t={(f - 4) / 15} r={420} c="#ffd23f" /></Stage>;
};
const P12: React.FC = () => { // Entonces, al cerebro
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 40], [1, 1.12])}><SalaControl modo={0.4}><g transform="translate(540,1080) scale(1.85)"><Cerebro ojos="normal" boca="plana" audifonos mira={[Math.sin(f / 6), 0]} /></g></SalaControl></Cam></Stage>;
};
const P13: React.FC = () => { // le llega menos señal.
  const f = useCurrentFrame(), n = f < 8 ? 5 : f < 14 ? 4 : f < 20 ? 2 : 1;
  return <Stage colores={['#3a4a8a', '#0a0e26']} bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 44], [1, 1.08])}><rect x={130} y={640} width={820} height={920} rx={70} fill="#1c1a30" {...P} strokeWidth={16} /><rect x={170} y={680} width={740} height={840} rx={46} fill="#2c2a4a" {...P} /><Barras x={568} y={1130} s={1.2} n={n} /><Ojitos x={540} y={1270} sep={100} r={56} tipo={n < 3 ? 'susto' : 'normal'} piel="#2c2a4a" /><Boquita x={540} y={1400} tipo={n < 3 ? 'triste' : 'plana'} w={62} /></Cam></Stage>;
};
const P14: React.FC = () => { // Se cree que él
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 32], [1.02, 1.1])}><Aula piso={1500}><rect x={90} y={520} width={900} height={640} rx={20} fill="#1e5a4a" stroke="#a8703a" strokeWidth={26} /><g transform="translate(730,800) scale(1.0)"><Cerebro ojos="normal" boca="plana" /></g><T x={920} y={700} t="?" k={190} c="#ffd23f" /><Pers pantalon="#4a5a7a" r={RAM} x={310} y={1080} s={0.94} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0.7, -0.6] }} {...pose('piensa', f)} /></Aula></Cam></Stage>;
};
const P15: React.FC = () => { // solito le sube al volumen…
  const f = useCurrentFrame(), v = ip(f, [8, 40], [0.25, 1]), [dx, dy] = shake(f, v > 0.8 ? 7 : 0);
  return <Stage colores={['#5a3a9a', '#10082a']} bokeh={false}><Defs /><Cam cx={540 + dx} cy={1080 + dy} s={ip(f, [0, 48], [1, 1.06])}><g transform="translate(540,820) scale(1.12)"><Cerebro ojos={v > 0.8 ? 'susto' : 'feliz'} boca={v > 0.8 ? 'o' : 'sonrisa'} mira={[0, 0.8]} /></g><Perilla x={540} y={1360} s={0.92} v={v} />{[-1, 1].map((g) => <g key={g}><path d={`M${540 + g * 170},830 Q${540 + g * 420},980 ${540 + g * 225},1270`} fill="none" stroke={INK} strokeWidth={54} strokeLinecap="round" /><path d={`M${540 + g * 170},830 Q${540 + g * 420},980 ${540 + g * 225},1270`} fill="none" stroke="#7ed957" strokeWidth={36} strokeLinecap="round" /><circle cx={540 + g * 215} cy={1280} r={44} fill="#7ed957" {...P} strokeWidth={10} /></g>)}</Cam></Stage>;
};
const P16: React.FC = () => { // y oyes un pitido
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 30], [1.05, 1.2])}><NocheNevada suelo={1450} muneco={false}><Persona r={MARA} x={540} y={1200} s={1.12} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 3), -0.2], parpadea: false }} brazoI={{ e: [-300, 60], m: [-168, -190], mano: 'abierta', rot: 20 }} brazoD={{ e: [230, 200], m: [200, 380] }} /><Onditas x={540} y={970} sep={250} s={1.25} c="#7affd9" /></NocheNevada></Cam></Stage>;
};
const P17: React.FC = () => { // que no existe.
  const f = useCurrentFrame(), k = ip(f, [14, 36], [0, 1]);
  return <Stage colores={['#2a3a7a', '#080a20']} bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 40], [1.02, 1.1])}><g opacity={1 - k * 0.82}><Fantasma x={540} y={1080} s={1.12} boca="grande" ojos="feliz" /><g transform="translate(800,800)"><NotaM x={0} y={0} s={1.3} c="#7affd9" /></g></g>{k > 0.1 && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={540 + Math.cos(i * 0.9) * (260 + k * 180)} cy={1080 + Math.sin(i * 0.9) * (320 + k * 200)} r={(1 - k) * 34 + 6} fill="#eef3ff" {...P} opacity={1 - k * 0.5} />)}</Cam></Stage>;
};
const P18: React.FC = () => { // Casi siempre se quita
  const f = useCurrentFrame(), k = ip(f, [4, 26], [1, 0]);
  return <LaminaDoc tono="petroleo"><Defs /><Cam cx={540} cy={1100} s={ip(f, [0, 30], [1.2, 1.1])}><Fila y={1420} aplasta={k * 0.95} ojos={k < 0.3 ? 'feliz' : 'sueño'} boca={k < 0.3 ? 'grande' : 'plana'} brilla={1 - k} /></Cam></LaminaDoc>;
};
const P19: React.FC = () => { // en un par de días.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 35], [1.02, 1.1])}><Sala piso={1540}><Pers pantalon="#4a4a7a" r={MARP} x={540} y={1210} s={0.8} mov={rebote(f, 0.7, 0.6)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.4] }} {...pose('celebra', f)} />{[1, 2].map((n, i) => <HojaCal key={n} x={250 + i * 580} y={810} s={1.3 * pop(f, 2 + i * 9)} r={i ? 6 : -6} c={i ? '#3f7fe0' : '#e8453a'}><T x={4} y={56} t={String(n)} k={170} c="#ffd23f" /></HojaCal>)}</Sala></Cam></Stage>;
};
const P20: React.FC = () => { // Pero si esas células se mueren,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino" particulas={false}><Defs /><Cam cx={540} cy={1110} s={ip(f, [0, 56], [1.05, 1.18])}>{[[90, 0], [540, 1], [990, 0]].map(([x, d], i) => <CelPelo key={i} x={x} y={1430} s={1.12} aplasta={d ? 0.4 : 0.1} muerta={d ? lin(f, [10, 30], [0, 1]) : 0} ojos="susto" boca="o" mira={[i === 0 ? 0.9 : -0.9, 0]} />)}<Membrana y={1410} />{f > 28 && <g transform={`translate(540,${1010 - (f - 28) * 3})`} opacity={lin(f, [28, 34, 56], [0, 0.95, 0.8])}><ellipse cy={-150} rx={62} ry={18} fill="none" stroke="#ffd23f" strokeWidth={15} /><path d="M-90,90 Q-100,-100 0,-108 Q100,-100 90,90 Q60,60 30,90 Q0,60 -30,90 Q-60,60 -90,90 Z" fill="#eef3ff" {...P} strokeWidth={10} /><Ojitos y={-30} sep={32} r={24} tipo="cerrados" piel="#eef3ff" /><Boquita y={22} tipo="o" w={22} /></g>}</Cam></LaminaDoc>;
};
const P21: React.FC = () => { // no vuelven a crecer.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><Defs /><Cam cx={540} cy={1100} s={ip(f, [0, 51], [1, 1.07])}><CelPelo x={70} y={1470} s={0.95} ojos="normal" boca="triste" mira={[0.9, 0.3]} /><CelPelo x={1010} y={1470} s={0.95} ojos="normal" boca="triste" mira={[-0.9, 0.3]} /><Membrana y={1450} nervio={false} /><ellipse cx={500} cy={1462} rx={190} ry={36} fill="#5a1a3a" {...P} strokeWidth={9} /><Regadera x={840} y={930} s={0.95} r={-14} />{f > 22 && <Tache x={500} y={1310} s={2.6 * pop(f, 22)} />}</Cam></LaminaDoc>;
};
const P22: React.FC = () => { // ¿Qué hago?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1030} s={ip(f, [0, 8, 31], [1.6, 1.2, 1.3])}><Posada><Persona r={MAR} x={540} y={1210} s={1.12} mov={susto(f, 1)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0] }} {...pose('encoge', f)} /></Posada></Cam></Stage>;
};
const P23: React.FC = () => { // Aléjate de la bocina,
  const f = useCurrentFrame(), k = ip(f, [4, 42], [0, 1], (t) => t);
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1080} s={1.03}><Disco><Bocina x={190} y={1130} s={0.86} pega={Math.abs(Math.sin(f / 3))} ondas={1} /><Pers pantalon="#b81a68" r={MAR} x={440 + k * 400} y={1120} s={0.82} mov={rebote(f, 1.7, 1)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, 0] }} brazoI={{ e: [-240, 170], m: [-190 + Math.sin(f / 3) * 90, 300], mano: 'puño' }} brazoD={{ e: [240, 170], m: [190 + Math.sin(f / 3) * 90, 300], mano: 'puño' }} /><Flechota x={470} y={690} s={1.05} r={-90} c="#7ed957" /><Sonometro x={820} y={700} s={0.95} v={1 - k * 0.8} /></Disco></Cam></Stage>;
};
const P24: React.FC = () => { // dale descansos a tu oído
  const f = useCurrentFrame(), w = Math.sin(f / 9) * 4;
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 40], [1, 1.08])}><Parque><g transform={`rotate(${w},540,700)`}><path d="M-60,820 Q540,1720 1140,820" fill="none" stroke={INK} strokeWidth={30} /><path d="M90,1010 Q540,1720 990,1010 Q540,1420 90,1010 Z" fill="#ff8a5a" {...P} strokeWidth={13} /><OrejaG x={540} y={1080} s={0.82} r={-64} cara="cerrados" /><path d="M130,1070 Q540,1690 950,1070 Q900,1250 760,1370 Q540,1510 320,1370 Q180,1250 130,1070 Z" fill="#ffd23f" {...P} strokeWidth={13} /></g></Parque></Cam></Stage>;
};
const P25: React.FC = () => { // y usa tapones.
  const f = useCurrentFrame(), k = ip(f, [6, 20], [0, 1]);
  return <Stage colores={['#2f9aa8', '#082a38']} bokeh={false}><Defs /><Cam cx={540} cy={1080} s={ip(f, [0, 20, 43], [1, 1.05, 1.13])}><OrejaG x={500} y={1110} s={1.3} /><TaponP x={474 + (1 - k) * 420} y={1149 - (1 - k) * 260} s={0.88 - k * 0.2} r={-90 + (1 - k) * 60} cara={k < 0.5} />{k > 0.95 && <g><Ojitos x={600} y={1120} sep={1} r={1} tipo="cerrados" /></g>}</Cam>{f > 18 && <Impacto x={480} y={1120} t={(f - 18) / 14} r={240} c="#ffd23f" />}</Stage>;
};
const P26: React.FC = () => { // Si el zumbido dura más de una semana,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1070} s={ip(f, [0, 61], [1, 1.06])}><Recamara hora={1} camaY={1560}>{Array.from({ length: 7 }).map((_, i) => <HojaCal key={i} x={[165, 415, 665, 915, 165, 540, 915][i]} y={i < 4 ? 680 : 960} s={0.84 * pop(f, i * 5)} r={i % 2 ? 3 : -3} c={i === 6 ? '#e8303a' : '#3f7fe0'}><T x={4} y={56} t={String(i + 1)} k={160} c={i === 6 ? '#ff6a5a' : '#ffd23f'} /></HojaCal>)}<Persona r={MARP} x={540} y={1450} s={0.86} cabeza={{ boca: 'ondulada', cejas: 'cansado', parpado: 0.45, ojeras: 1, mira: [0, -0.5] }} brazoI={{ e: [-300, 60], m: [-168, -190], mano: 'abierta', rot: 20 }} brazoD={{ e: [300, 60], m: [168, -190], mano: 'abierta', rot: -20 }} /><Onditas x={540} y={1280} sep={240} s={0.85} /></Recamara></Cam></Stage>;
};
const P27: React.FC = () => { // o de pronto oyes menos,
  const f = useCurrentFrame(), k = lin(f, [10, 26], [1, 0.15]);
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 47], [1.02, 1.12])}><Posada><Persona r={MARA} x={330} y={1190} s={1.05} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.9, 0] }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [300, 80], m: [185, -180], mano: 'abierta', rot: 24 }} /><g transform={`translate(810,1010) scale(1.6)`} ><Micro x={0} y={-60} s={0.9} cara ojos="feliz" boca="grande" /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${690 - i * 52},${880 - i * 16} q${-40},70 0,${140 + i * 32}`} fill="none" stroke="#ffd23f" strokeWidth={24} strokeLinecap="round" opacity={i === 0 ? 0.3 + k * 0.7 : k > 0.3 + i * 0.25 ? 1 : 0.08} />)}</Posada></Cam></Stage>;
};
const P28: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1060} s={ip(f, [0, 36], [1.02, 1.12])}><Consultorio><Pers pantalon="#4a4a7a" r={MARA} x={290} y={1100} s={0.9} cabeza={{ boca: 'sonrisa', mira: [0.5, 0] }} /><Pers pantalon="#3a5a7a" r={RAM} x={800} y={1040} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0.2] }} brazoI={{ e: [-260, 60], m: [-300, -90], mano: 'puño' }} brazoD={{ e: [230, 200], m: [200, 370] }} /><g transform="translate(535,915) rotate(-8)"><path d="M-70,-24 L20,-44 L20,44 L-70,24 Z" fill="#2a2a3a" {...P} strokeWidth={9} /><rect x={16} y={-54} width={62} height={104} rx={16} fill="#c8d0e0" {...P} strokeWidth={9} /><path d="M-72,-20 L-100,-32 L-100,32 L-72,20 Z" fill="#fff6a0" opacity={0.7} /></g></Consultorio></Cam></Stage>;
};
const P29: React.FC = () => { // Y si tu tío agarra el micrófono…
  const f = useCurrentFrame(), [dx, dy] = shake(f, f > 24 ? 5 : 0);
  return <Stage bokeh={false}><Defs /><Cam cx={540 + dx} cy={1060 + dy} s={ip(f, [0, 20, 62], [1.05, 1.1, 1.3])}><Posada><Persona r={TIO} x={540} y={1210} s={1.15} mov={rebote(f, 1, 0.6)} cabeza={{ boca: 'abierta', cejas: 'arriba', dormido: true, sudor: 1 }} brazoI={{ e: [-280, 60], m: [-330 + Math.sin(f / 4) * 24, -150], mano: 'abierta', rot: -20 }} brazoD={{ e: [270, 150], m: [120, 30], mano: 'puño' }} /><Micro x={650} y={1180} s={0.85} r={18} />{[0, 1, 2, 3, 4].map((i) => { const p = ((f + i * 10) % 50) / 50; return <g key={i} opacity={Math.sin(p * Math.PI)}><NotaM x={540 + (i % 2 ? 1 : -1) * (290 + p * 150)} y={1080 - p * 240 + (i % 3) * 60} s={0.9} r={Math.sin(f / 4 + i) * 20} c={['#ffd23f', '#7affd9', '#ff8ae0'][i % 3]} rota /></g>; })}</Posada></Cam></Stage>;
};
const P30: React.FC = () => { // los tapones sirven doble.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Defs /><Cam cx={540} cy={1070} s={ip(f, [0, 108], [1.02, 1.12])}><Sala piso={1540}><Persona r={MAR} x={540} y={1190} s={1.1} mov={rebote(f, 0.5, 0.4)} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: f > 40 ? [0, 0] : [0.8, 0], ojoGuino: f > 60 }} {...pose('pulgar', f)} />{[-1, 1].map((g) => <TaponP key={g} x={540 + g * 192} y={968} s={0.24} r={g * 90} cara={false} />)}<TaponP x={165} y={1330 - Math.abs(Math.sin(f / 5)) * 50} s={0.95 * pop(f, 6)} brazos /><TaponP x={920} y={1330 - Math.abs(Math.sin(f / 5 + 1)) * 50} s={0.95 * pop(f, 12)} brazos boca="sonrisa" /></Sala></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [40, P2, 'destello'], [84, P3, 'barrido'], [155, P4, 'zoom'], [192, P5, 'fundido'], [239, P6, 'zoom'], [309, P7, 'barrido'], [350, P8, 'empuje'], [407, P9, 'destello'], [444, P10, 'zoom'], [475, P11, 'destello'],
  [520, P12, 'fundido'], [560, P13, 'barrido'], [604, P14, 'iris'], [635, P15, 'zoom'], [681, P16, 'fundido'], [710, P17, 'iris'], [751, P18, 'zoom'], [781, P19, 'barrido'], [815, P20, 'fundido'], [871, P21, 'barrido'],
  [922, P22, 'destello'], [953, P23, 'barrido'], [1002, P24, 'fundido'], [1042, P25, 'zoom'], [1085, P26, 'empuje'], [1146, P27, 'barrido'], [1193, P28, 'fundido'], [1229, P29, 'destello'], [1291, P30, 'barrido'],
];
const CLAVES = ['zumban', 'fiesta?', 'pisó', 'oído.', 'caracol', 'pelitos.', 'mece,', 'cerebro.', 'bocina', 'aplasta!', 'menos', 'volumen…', 'pitido', 'existe.', 'días.', 'mueren,', 'crecer.', 'hago?', 'Aléjate', 'descansos', 'tapones.', 'semana,', 'médico.', 'tío', 'doble.'];
export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
