/**
 * ¿Por qué se te duerme el pie… y luego pica como mil agujas? (2026-12-18, tarea diaria: pregunta de la gente) — 45,8 s + remate
 * Receta «ilustrativa» + explicación «superrealista pero cartoon»: pierna translúcida con fémur, tibia, nervio ciático y
 * peroneo; nervio en corte (epineuro, fascículos, axones) con sus vasos (vasa nervorum) que se aplastan; glóbulos que se
 * detienen, O₂ que se acaba, mitocondrias que se apagan, gráfica de impulsos que se aplana y luego se dispara en desorden.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Tito (con Doña Rosa y la Dra. Lupe).
 * Fuentes: Cleveland Clinic (alfileres y agujas, nervio pinzado, parestesia), Mayo Clinic, NHS.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Sala, Sillon, Consultorio } from '../../lib/Invierno';
import { CalendarioPared } from '../../lib/Lugares';
import { Reloj } from '../../lib/Escenarios';
import { RayoDolor } from '../../lib/Escenas2';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita } from '../../lib/Cancer';
import { Ejes } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1430;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const TITO = REPARTO.nino, ROSA = REPARTO.abuela, LUPE = REPARTO.doctora;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const NERV = '#ffd23f', NERV_OFF = '#a8a49a';
const PIEL = TITO.piel, PIELS = TITO.pielS;

// ======================= degradados =======================
const Defs: React.FC = () => (
  <defs>
    <radialGradient id="pd-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <linearGradient id="pd-nerv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6c0" /><stop offset="0.45" stopColor="#ffd23f" /><stop offset="1" stopColor="#b88010" /></linearGradient>
    <linearGradient id="pd-nervoff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8e4da" /><stop offset="0.45" stopColor="#b8b4aa" /><stop offset="1" stopColor="#6a665e" /></linearGradient>
    <radialGradient id="pd-fasc" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff8d8" /><stop offset="1" stopColor="#f0c040" /></radialGradient>
    <linearGradient id="pd-piel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe8d8" stopOpacity={0.9} /><stop offset="1" stopColor="#f0b890" stopOpacity={0.9} /></linearGradient>
    <filter id="pd-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="pd-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);
const Bola: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 4 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#pd-bola)" /></g>
);
const O2: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><Bola x={-15} y={0} r={18} c="#ff4a5a" /><Bola x={15} y={0} r={18} c="#ff4a5a" /></g>
);
const Globulo: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#e8303a' }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse rx={42} ry={27} fill={c} stroke={INK} strokeWidth={4} />
    <ellipse rx={22} ry={12} fill="#000" opacity={0.25} />
    <ellipse cx={-14} cy={-14} rx={14} ry={5} fill="#fff" opacity={0.5} />
  </g>
);

/** Pie de perfil con cara. dir 1 = dedos a la derecha. trapo = flácido con costuras */
const Pie: React.FC<{ x: number; y: number; s?: number; r?: number; dir?: 1 | -1; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados' | 'sueño'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste' | 'bostezo'; dormido?: boolean; trapo?: number; color?: string }> = ({ x, y, s = 1, r = 0, dir = 1, ojos = 'normal', boca = 'sonrisa', dormido = false, trapo = 0, color = PIEL }) => {
  const f = useCurrentFrame();
  const fl = trapo * Math.sin(f / 4) * 12;
  return (
    <g transform={`translate(${x},${y}) rotate(${r + fl})`}>
      <g transform={`scale(${dir * s},${s})`}>
        <ellipse cx={60} cy={82} rx={120} ry={14} fill="#000" opacity={0.2} />
        <path d="M-44,-70 Q-36,0 -52,30 Q-64,74 -10,76 L130,76 Q178,74 178,46 Q172,20 132,14 L44,-8 Q32,-40 34,-70 Z" fill={trapo > 0 ? '#d8b8a0' : color} {...P} />
        <path d="M-40,40 Q40,62 140,60" fill="none" stroke={PIELS} strokeWidth={8} opacity={0.6} strokeLinecap="round" />
        {[[118, 20, 18], [140, 26, 17], [158, 36, 16], [170, 50, 14]].map(([a, b, rr], i) => <g key={i}><circle cx={a} cy={b} r={rr} fill={trapo > 0 ? '#d8b8a0' : color} {...P} strokeWidth={4} /><ellipse cx={a + 6} cy={b - 6} rx={6} ry={4} fill="#fff" opacity={0.7} /></g>)}
        {trapo > 0 && <path d="M-30,-40 l12,8 M-28,-10 l12,8 M-26,20 l12,8 M20,60 l0,14 M60,60 l0,14 M100,60 l0,14" stroke={INK} strokeWidth={4} opacity={trapo} />}
        <ellipse cx={-6} cy={-30} rx={10} ry={20} fill="#fff" opacity={0.4} />
      </g>
      <g transform={`translate(${dir * 50 * s},${20 * s}) scale(${s})`}>
        <Ojitos y={-6} sep={22} r={13} tipo={ojos} piel={color} />
        <Boquita y={22} tipo={boca} w={14} />
      </g>
      {dormido && <Zzz x={dir * 40 * s} y={-90 * s} s={s} />}
    </g>
  );
};

/** Pierna (tubo con pantalón corto + pierna) y su pie */
const Pierna: React.FC<{ pts: [number, number][]; s?: number; pie?: React.ComponentProps<typeof Pie>; short?: string }> = ({ pts, s = 1, pie, short = '#3f6fae' }) => {
  const d = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a},${b}`).join(' ');
  const [hx, hy] = pts[0], [kx, ky] = pts[1];
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={96 * s} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={PIEL} strokeWidth={84 * s} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${hx},${hy} L${hx + (kx - hx) * 0.55},${hy + (ky - hy) * 0.55}`} fill="none" stroke={INK} strokeWidth={112 * s} strokeLinecap="round" />
      <path d={`M${hx},${hy} L${hx + (kx - hx) * 0.55},${hy + (ky - hy) * 0.55}`} fill="none" stroke={short} strokeWidth={100 * s} strokeLinecap="round" />
      {pie && <Pie {...pie} />}
    </g>
  );
};

/** Pierna translúcida de rayos X: fémur, tibia, nervio ciático → peroneo; arteria; apriete en (cy) */
const PIERNA_D = 'M470,520 L560,520 Q640,900 600,1180 Q640,1400 600,1580 L520,1600 Q480,1400 500,1180 Q430,900 470,520 Z';
const NERV_PTS: [number, number][] = [[510, 520], [500, 800], [520, 1080], [550, 1200], [560, 1400], [560, 1590], [620, 1660], [720, 1680]];
const along = (pts: [number, number][], t: number): [number, number] => {
  const n = pts.length - 1, u = Math.max(0, Math.min(0.9999, t)) * n, i = Math.floor(u), k = u - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
};
const pathOf = (pts: [number, number][]) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a},${b}`).join(' ');
const PiernaX: React.FC<{ on?: number; pulso?: number; aprieta?: number; caos?: number }> = ({ on = 1, pulso = 0, aprieta = 0, caos = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Defs />
      <ellipse cx={600} cy={1760} rx={260} ry={30} fill="#000" opacity={0.3} filter="url(#pd-blur-s)" />
      <path d={PIERNA_D} fill="url(#pd-piel)" {...P} />
      {/* pie */}
      <path d="M520,1600 L600,1580 Q640,1640 760,1660 Q820,1680 810,1720 L520,1730 Q500,1680 520,1600 Z" fill="url(#pd-piel)" {...P} />
      {/* músculo */}
      <path d="M490,600 Q600,800 560,1100 Q480,900 490,600 Z" fill="#ff8a8a" opacity={0.45} />
      <path d="M520,1220 Q600,1320 580,1500 Q510,1380 520,1220 Z" fill="#ff8a8a" opacity={0.45} />
      {/* huesos */}
      <path d="M535,560 L548,1130" stroke={INK} strokeWidth={52} strokeLinecap="round" />
      <path d="M535,560 L548,1130" stroke="#fff8ec" strokeWidth={40} strokeLinecap="round" />
      <circle cx={550} cy={1160} r={40} fill="#fff8ec" {...P} />
      <path d="M556,1210 L566,1560" stroke={INK} strokeWidth={46} strokeLinecap="round" />
      <path d="M556,1210 L566,1560" stroke="#fff8ec" strokeWidth={34} strokeLinecap="round" />
      {/* arteria */}
      <path d="M545,520 Q580,900 580,1180 Q600,1400 585,1590" fill="none" stroke={INK} strokeWidth={20} />
      <path d="M545,520 Q580,900 580,1180 Q600,1400 585,1590" fill="none" stroke={aprieta > 0.5 ? '#7a3a6a' : '#e8303a'} strokeWidth={12} />
      {/* nervio */}
      {on > 0 && <path d={pathOf(NERV_PTS)} fill="none" stroke={NERV} strokeWidth={50} opacity={0.5 * on} filter="url(#pd-blur)" />}
      <path d={pathOf(NERV_PTS)} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathOf(NERV_PTS)} fill="none" stroke={on > 0.5 ? NERV : NERV_OFF} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathOf(NERV_PTS)} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} transform="translate(-3,-2)" />
      {pulso > 0 && [0, 1, 2].map((k) => { const [px, py] = along(NERV_PTS, 1 - ((f / 35 + k / 3) % 1)); return <g key={k} opacity={pulso}><circle cx={px} cy={py} r={26} fill="#fff6a0" opacity={0.8} filter="url(#pd-blur-s)" /><circle cx={px} cy={py} r={9} fill="#fff" /></g>; })}
      {caos > 0 && Array.from({ length: 12 }).map((_, k) => { const [px, py] = along(NERV_PTS, (rnd(k) + f / (10 + rnd(k + 5) * 20)) % 1); return <g key={'c' + k} opacity={caos}><circle cx={px + rnd(k + f) * 20 - 10} cy={py} r={20} fill="#fff6a0" filter="url(#pd-blur-s)" /><circle cx={px} cy={py} r={7} fill="#fff" /></g>; })}
      {aprieta > 0 && <g>
        <rect x={380} y={820 - 60 + (1 - aprieta) * -120} width={340} height={60} rx={14} fill="#5a6a8a" {...P} />
        <rect x={530} y={520} width={40} height={240 + (1 - aprieta) * -120} fill="#3a4a68" {...P} />
      </g>}
    </g>
  );
};

/** Nervio en primer plano: tubo con vaina (epineuro), corte a la izquierda con fascículos y axones, vasos del nervio arriba.
 *  aplasta 0-1 (estrangulamiento al centro), sangre 0-1 (flujo), pulso 0-1, caos 0-1, cara */
const NX0 = 220, NY = 1120, NR = 200;
const Nervio: React.FC<{ aplasta?: number; sangre?: number; pulso?: number; caos?: number; prensa?: boolean; cara?: 'normal' | 'feliz' | 'susto' | 'cerrados' | 'sueño' | 'enojo'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste'; apagado?: number; mareo?: number }> = ({ aplasta = 0, sangre = 1, pulso = 0, caos = 0, prensa = false, cara, boca = 'sonrisa', apagado = 0, mareo = 0 }) => {
  const f = useCurrentFrame();
  const g = (x: number) => Math.exp(-((x - 640) ** 2) / (2 * 90 * 90));
  const rad = (x: number) => NR * (1 - 0.72 * aplasta * g(x));
  const xs = Array.from({ length: 61 }).map((_, i) => NX0 + i * 22);
  const borde = (k: number) => xs.map((x, i) => `${i ? 'L' : 'M'}${x},${NY - rad(x) + k}`).join(' ') + ' ' + xs.slice().reverse().map((x) => `L${x},${NY + rad(x) - k}`).join(' ') + ' Z';
  const fasc: [number, number, number][] = [[0, -90, 52], [0, 10, 60], [0, 110, 50], [-30, -40, 40], [30, 60, 40], [-28, 150, 30], [26, -140, 30]];
  const vasoY = (x: number) => NY - rad(x) + 26;
  const vaso = xs.map((x, i) => `${i ? 'L' : 'M'}${x},${vasoY(x)}`).join(' ');
  const corteX = 640;
  return (
    <g>
      <Defs />
      <ellipse cx={760} cy={NY + NR + 90} rx={640} ry={36} fill="#000" opacity={0.25} filter="url(#pd-blur-s)" />
      {apagado < 1 && <path d={borde(0)} fill={NERV} opacity={0.35 * (1 - apagado)} filter="url(#pd-blur)" />}
      <path d={borde(0)} fill={apagado > 0.5 ? 'url(#pd-nervoff)' : 'url(#pd-nerv)'} {...P} />
      {/* fibras longitudinales */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((k, i) => <path key={i} d={xs.map((x, j) => `${j ? 'L' : 'M'}${x},${NY + rad(x) * k}`).join(' ')} fill="none" stroke="#b88010" strokeWidth={5} opacity={0.5} />)}
      <path d={xs.map((x, j) => `${j ? 'L' : 'M'}${x},${NY - rad(x) * 0.75}`).join(' ')} fill="none" stroke="#fff" strokeWidth={14} opacity={0.45} strokeLinecap="round" />
      {/* vaso del nervio */}
      <path d={vaso} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={vaso} fill="none" stroke="#7a3a6a" strokeWidth={18} strokeLinecap="round" />
      <path d={xs.filter((x) => sangre >= 1 || x < corteX - 60).map((x, i) => `${i ? 'L' : 'M'}${x},${vasoY(x)}`).join(' ')} fill="none" stroke="#e8303a" strokeWidth={18} strokeLinecap="round" />
      <path d={vaso} fill="none" stroke="#ff9aa0" strokeWidth={5} strokeDasharray="22 40" strokeDashoffset={-f * 6 * sangre} opacity={sangre > 0 ? 0.9 : 0} />
      {/* corte: cara izquierda con fascículos */}
      <ellipse cx={NX0} cy={NY} rx={70} ry={NR} fill="#f8e0a0" {...P} />
      {fasc.map(([dx, dy, r], i) => <g key={i}>
        <ellipse cx={NX0 + dx * 0.5} cy={NY + dy} rx={r * 0.4} ry={r * 0.7} fill="url(#pd-fasc)" stroke={INK} strokeWidth={4} />
      </g>)}
      {fasc.map(([dx, dy, r], i) => Array.from({ length: 5 }).map((_, k) => <circle key={i + '-' + k} cx={NX0 + dx * 0.5 + (rnd(i * 7 + k) - 0.5) * r * 0.4} cy={NY + dy + (rnd(i * 5 + k + 3) - 0.5) * r * 0.9} r={5} fill="#fff" stroke="#b88010" strokeWidth={2} />))}
      <circle cx={NX0 + 30} cy={NY - NR + 40} r={13} fill="#e8303a" stroke={INK} strokeWidth={3} />
      {/* impulsos */}
      {pulso > 0 && [0, 1, 2, 3].map((k) => {
        const x = NX0 + 1320 - (((f * 14 + k * 330) % 1320));
        const vivo = aplasta < 0.5 || x > corteX + 120 ? 1 : 0;
        return <g key={k} opacity={pulso * vivo}><circle cx={x} cy={NY} r={60} fill="#fff6a0" opacity={0.8} filter="url(#pd-blur)" /><circle cx={x} cy={NY} r={18} fill="#fff" /></g>;
      })}
      {caos > 0 && Array.from({ length: 16 }).map((_, k) => {
        const x = NX0 + 60 + ((rnd(k) * 1260 + f * (8 + rnd(k + 2) * 30) * (k % 2 ? 1 : -1)) % 1260 + 1260) % 1260;
        const y = NY + (rnd(k + 9) - 0.5) * NR * 1.2;
        return <g key={'c' + k} opacity={caos}><circle cx={x} cy={y} r={34} fill="#fff6a0" filter="url(#pd-blur-s)" /><circle cx={x} cy={y} r={10} fill="#fff" />
          <path d={`M${x - 26},${y} L${x + 26},${y} M${x},${y - 26} L${x},${y + 26}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>;
      })}
      {cara && <g transform={`translate(${940},${NY})`}>
        <Ojitos y={-20} sep={44} r={28} tipo={cara} piel={apagado > 0.5 ? '#b8b4aa' : NERV} />
        <Boquita y={44} tipo={boca} w={26} />
        {mareo > 0 && [0, 1, 2].map((k) => { const a = f / 6 + (k * Math.PI * 2) / 3; return <path key={k} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#fff" stroke={INK} strokeWidth={3} transform={`translate(${Math.cos(a) * 90},${-110 + Math.sin(a) * 26})`} opacity={mareo} />; })}
      </g>}
      {/* prensa */}
      {prensa && <g transform={`translate(640,${NY - rad(640) - 10})`}>
        <rect x={-150} y={-70} width={300} height={70} rx={16} fill="#5a6a8a" {...P} />
        <rect x={-40} y={-700} width={80} height={630} fill="#3a4a68" {...P} />
        <path d="M-150,-18 L150,-18" stroke="#fff" strokeWidth={6} opacity={0.4} />
      </g>}
      {prensa && <g transform={`translate(640,${NY + rad(640) + 10})`}>
        <rect x={-150} y={0} width={300} height={70} rx={16} fill="#5a6a8a" {...P} />
      </g>}
    </g>
  );
};

/** Silueta de frente con el sistema nervioso */
const CUERPO = 'M430,700 Q540,676 650,700 L720,720 Q760,740 770,800 L800,1180 Q805,1214 780,1216 L760,1212 L730,870 L705,890 L700,1240 L690,1760 Q690,1790 650,1790 L590,1790 L560,1310 L520,1310 L490,1790 L430,1790 Q390,1790 390,1760 L380,1240 L375,890 L350,870 L320,1212 L300,1216 Q275,1214 280,1180 L310,800 Q320,740 360,720 Z';
const NERVIOS: [number, number][][] = [
  [[540, 600], [540, 1250]],
  [[540, 1230], [500, 1320], [470, 1560], [455, 1770]],
  [[540, 1230], [580, 1320], [610, 1560], [625, 1770]],
  [[540, 760], [400, 790], [340, 1000], [305, 1190]],
  [[540, 760], [680, 790], [740, 1000], [780, 1190]],
];
const CAMINO: [number, number][] = [[625, 1770], [610, 1560], [580, 1320], [540, 1230], [540, 600]];
const CuerpoNervios: React.FC<{ on?: number; pulso?: number; mensajes?: number }> = ({ on = 1, pulso = 0, mensajes = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Defs />
      <ellipse cx={540} cy={1810} rx={260} ry={34} fill="#000" opacity={0.3} filter="url(#pd-blur-s)" />
      <path d={CUERPO} fill="url(#pd-piel)" {...P} />
      <rect x={510} y={640} width={60} height={70} fill="url(#pd-piel)" {...P} />
      <circle cx={540} cy={560} r={120} fill="url(#pd-piel)" {...P} />
      <path d="M380,1190 L700,1190 L705,1330 L580,1340 L540,1300 L500,1340 L375,1330 Z" fill="#3f6fae" opacity={0.5} {...P} />
      {/* cerebro */}
      <ellipse cx={540} cy={545} rx={88} ry={70} fill="#f59ac0" {...P} />
      <path d="M480,520 q20,-20 40,0 t40,0 M490,565 q25,-18 50,0 t40,0" fill="none" stroke="#c2557f" strokeWidth={6} strokeLinecap="round" />
      {NERVIOS.map((pts, i) => <g key={i}>
        {on > 0 && <path d={pathOf(pts)} fill="none" stroke={NERV} strokeWidth={36} opacity={0.4 * on} filter="url(#pd-blur-s)" />}
        <path d={pathOf(pts)} fill="none" stroke={INK} strokeWidth={i ? 18 : 28} strokeLinecap="round" strokeLinejoin="round" />
        <path d={pathOf(pts)} fill="none" stroke={NERV} strokeWidth={i ? 9 : 18} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - on)} />
      </g>)}
      {pulso > 0 && [0, 1, 2].map((k) => { const [px, py] = along(CAMINO, (f / 45 + k / 3) % 1); return <g key={k} opacity={pulso}><circle cx={px} cy={py} r={30} fill="#fff6a0" filter="url(#pd-blur-s)" /><circle cx={px} cy={py} r={10} fill="#fff" /></g>; })}
      {mensajes > 0 && [0, 1].map((k) => { const [px, py] = along(CAMINO, (f / 60 + k / 2) % 1); return <g key={'m' + k} transform={`translate(${px + 60},${py}) scale(${0.7 * mensajes})`}>
        <rect x={-34} y={-24} width={68} height={48} rx={5} fill="#fff6e0" {...P} strokeWidth={5} />
        <path d="M-34,-24 L0,4 L34,-24" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={0} cy={6} r={8} fill="#e8505b" stroke={INK} strokeWidth={3} />
      </g>; })}
    </g>
  );
};

/** Monitor con el ícono del pie (señal o estática) */
const Monitor: React.FC<{ x: number; y: number; s?: number; senal: number }> = ({ x, y, s = 1, senal }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-150} width={400} height={300} rx={26} fill="#2a2a36" {...P} />
      <rect x={-176} y={-128} width={352} height={226} rx={10} fill={senal > 0.5 ? '#2f6f9e' : '#555'} />
      {senal > 0.5 ? <Pie x={-60} y={-10} s={0.9} ojos="feliz" /> : Array.from({ length: 40 }).map((_, i) => <rect key={i} x={-170 + rnd(i + f) * 330} y={-120 + rnd(i * 3 + f) * 210} width={30 + rnd(i) * 40} height={6} fill="#ddd" opacity={0.7} />)}
      <rect x={-30} y={150} width={60} height={50} fill="#3a3a4a" {...P} />
    </g>
  );
};

/** Agujas que pican */
const Agujas: React.FC<{ x: number; y: number; n?: number; o?: number; s?: number }> = ({ x, y, n = 10, o = 1, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, k) => {
        const a = -Math.PI / 2 + (rnd(k) - 0.5) * 2.4, d = 140 + Math.abs(Math.sin(f / 2 + k)) * 40;
        const px = x + Math.cos(a) * d * s, py = y + Math.sin(a) * d * s;
        return <g key={k} transform={`translate(${px},${py}) rotate(${(a * 180) / Math.PI + 90}) scale(${s})`}>
          <path d="M0,40 L-5,-60 L5,-60 Z" fill="#d8dce8" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-66} r={12} fill={['#ff4a5a', '#3f9fe0', '#7ed957', '#ffd23f'][k % 4]} stroke={INK} strokeWidth={3} />
        </g>;
      })}
    </g>
  );
};

/** Gráfica de impulsos: modo 0 normal, 1 plana, 2 desorden */
const Grafica: React.FC<{ x: number; y: number; w: number; h: number; t: number; modo: (u: number) => number }> = ({ x, y, w, h, t, modo }) => {
  const n = 140;
  const pts = Array.from({ length: Math.max(2, Math.floor(n * t)) }).map((_, i) => {
    const u = i / n, m = modo(u);
    const sp = (k: number) => ((i + k) % 14 === 0 ? 1 : 0);
    const v = m < 0.5 ? sp(0) * 0.8 : m < 1.5 ? 0 : Math.max(sp(0), (i % 3 === 0 ? 0.4 + rnd(i) * 0.6 : 0));
    return `${i ? 'L' : 'M'}${(x + u * w).toFixed(1)},${(y - 30 - v * h * 0.8).toFixed(1)}`;
  });
  return (
    <g>
      <rect x={x - 60} y={y - h - 60} width={w + 120} height={h + 160} rx={30} fill="#fffaf0" {...P} />
      <Ejes x={x} y={y} w={w} h={h} />
      <path d={pts.join(' ')} fill="none" stroke="#e8303a" strokeWidth={7} strokeLinejoin="round" />
    </g>
  );
};

/** Ruedita de carga (sin texto) */
const Carga: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={80} fill="#fffaf0" {...P} />
      <circle r={52} fill="none" stroke="#e0e0e8" strokeWidth={18} />
      <circle r={52} fill="none" stroke="#3f9fe0" strokeWidth={18} strokeDasharray={`${327 * p} 400`} strokeLinecap="round" transform={`rotate(${-90 + f * 4})`} />
    </g>
  );
};

// ======================= planos =======================
const SOFA_Y = 1100;
const TitoSofa: React.FC<{ cab?: any; pieO?: any; bI?: Br; bD?: Br; pieY?: number; trapo?: number }> = ({ cab, pieO = {}, bI, bD, trapo = 0 }) => (
  <g>
    <Sillon x={540} y={SOFA_Y} w={840} c="#6a8ac8" />
    <Pierna pts={[[620, 1430], [620, 1500], [640, 1640]]} s={0.85} pie={{ x: 640, y: 1640, s: 0.75, ojos: 'cerrados', boca: 'sonrisa', dormido: true, trapo, ...pieO }} />
    <Persona r={TITO} x={540} y={1000} s={0.85} cabeza={cab} brazoI={bI ?? { e: [-200, 160], m: [-60, 240], mano: 'puño' }} brazoD={bD ?? { e: [200, 160], m: [60, 240], mano: 'puño' }} />
    {/* pierna doblada bajo el cuerpo: rodilla */}
    <ellipse cx={420} cy={1380} rx={80} ry={46} fill="#3f6fae" {...P} />
    {/* control de videojuego */}
    <g transform="translate(540,1220)"><rect x={-80} y={-30} width={160} height={60} rx={30} fill="#3a3a4a" {...P} strokeWidth={5} /><circle cx={40} cy={0} r={10} fill="#ff4a5a" /><circle cx={-40} cy={0} r={10} fill="#7ed957" /></g>
  </g>
);

const P1: React.FC = () => { // Cuando se te duerme el pie,
  const f = useCurrentFrame();
  const dentro = f >= 32;
  if (!dentro) return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={ip(f, [8, 30], [540, 680])} cy={ip(f, [8, 30], [1200, 1640])} s={ip(f, [8, 30], [1.0, 3.2])}>
        <Sala><TitoSofa cab={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 0.5] }} /></Sala>
      </Cam>
    </Stage>
  );
  return (
    <Info c={['#9a7ad8', '#1a1030']} tarjeta={false} s={ip(f, [32, 46], [2.4, 1.15])} cx={560} cy={1260}>
      <PiernaX on={lin(f, [34, 44], [1, 0])} />
      <Impacto x={560} y={1300} t={(f - 32) / 14} r={380} c="#fff" />
    </Info>
  );
};

const P2: React.FC = () => { // lo que se apaga es un nervio.
  const f = useCurrentFrame();
  const ap = lin(f, [10, 40], [0, 1]);
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 65], [1.15, 1.0])} cx={700} cy={1120}>
      <Nervio pulso={1 - ap} apagado={ap} cara={ap > 0.5 ? 'sueño' : 'feliz'} boca={ap > 0.5 ? 'plana' : 'sonrisa'} />
      <Callout x={NX0} y={NY + 10} tx={300} ty={1500} t="Fascículos" o={pop(f, 8)} s={1.2} />
      <Callout x={900} y={NY - NR + 10} tx={940} ty={820} t="Nervio" o={pop(f, 16)} s={1.3} />
    </Info>
  );
};

const P3: React.FC = () => { // Pero lo raro es por qué, al despertar,
  const f = useCurrentFrame();
  const despierta = f > 50;
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={ip(f, [40, 80], [540, 640])} cy={ip(f, [40, 80], [1200, 1560])} s={ip(f, [40, 80], [1.0, 2.0])}>
        <Sala><TitoSofa cab={{ boca: despierta ? 'o' : 'sonrisa', cejas: despierta ? 'arriba' : 'normal', mira: [0.4, 0.8] }} pieO={{ ojos: despierta ? 'susto' : 'cerrados', boca: despierta ? 'o' : 'sonrisa', dormido: !despierta }} /></Sala>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // pica como mil agujas.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6);
  return (
    <Info c={['#ff6a6a', '#3a0a10']} tarjeta={false} s={1.0} cx={540 + sx} cy={1100 + sy}>
      <Pie x={420} y={1200} s={2.2} ojos="susto" boca="grande" />
      <Agujas x={640} y={1180} n={14} s={1.4} o={pop(f, 4)} />
      <RayoDolor x={300} y={900} s={1} />
      <RayoDolor x={860} y={1420} s={0.9} r={20} />
    </Info>
  );
};

const P5: React.FC = () => { // Tus nervios son cables
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={0.8} cy={1050}>
      <CuerpoNervios on={lin(f, [0, 36], [0, 1])} />
      <Callout x={540} y={950} tx={390} ty={900} t="Médula espinal" o={pop(f, 10)} s={1.4} />
      <Callout x={610} y={1560} tx={780} ty={1500} t="Nervio ciático" o={pop(f, 24)} s={1.3} />
    </Info>
  );
};

const P6: React.FC = () => { // que llevan mensajes del pie al cerebro.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 83], [0.8, 0.86])} cy={1080}>
      <CuerpoNervios on={1} pulso={1} mensajes={pop(f, 4)} />
      <Callout x={625} y={1770} tx={780} ty={1700} t="Pie" o={pop(f, 30)} s={1.3} />
      <Callout x={590} y={540} tx={760} ty={620} t="Cerebro" o={pop(f, 50)} s={1.3} />
    </Info>
  );
};

const P7: React.FC = () => { // Cuando te sientas encima
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={ip(f, [10, 40], [540, 430])} cy={ip(f, [10, 40], [1200, 1380])} s={ip(f, [10, 40], [1.0, 2.0])}>
        <Sala>
          <TitoSofa cab={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 0.5] }} />
          <Pie x={330} y={1395} s={0.7 * (1 - 0.15 * Math.abs(Math.sin(f / 6)))} dir={-1} ojos="susto" boca="o" />
          <path d="M260,1330 L300,1360 M380,1320 L360,1360" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // o cruzas las piernas mucho rato,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ed9a0', '#0a2a18']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 68], [1.0, 1.12])}>
        <Sala>
          <Reloj x={850} y={700} r={100} hora={3 + f / 12} cara ojos="sueño" />
          <Sillon x={480} y={1100} w={700} c="#c86a8a" />
          <Pierna pts={[[420, 1420], [560, 1450], [600, 1640]]} s={0.85} pie={{ x: 600, y: 1640, s: 0.7, ojos: 'cerrados', boca: 'plana', dormido: true }} />
          <Persona r={ROSA} x={480} y={990} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.6, -0.2] }} brazoI={{ e: [-200, 160], m: [-40, 260], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [80, 250], mano: 'abierta' }} />
          <Pierna pts={[[520, 1420], [400, 1440], [380, 1560]]} s={0.85} pie={{ x: 380, y: 1560, s: 0.7, dir: -1, ojos: 'normal', boca: 'sonrisa' }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // la presión aplasta el cable
  const f = useCurrentFrame();
  const a = lin(f, [6, 40], [0, 1]);
  return (
    <Info c={['#8a9ad8', '#141a30']} tarjeta={false} s={0.92} cx={700} cy={1120}>
      <Nervio aplasta={a} prensa pulso={1} cara={a > 0.5 ? 'susto' : 'normal'} boca={a > 0.5 ? 'o' : 'sonrisa'} />
      <Callout x={NX0 + 50} y={NY - 150} tx={170} ty={760} t="Epineuro" o={pop(f, 10)} s={1.2} />
      <Callout x={NX0} y={NY + 10} tx={300} ty={1480} t="Fascículos" o={pop(f, 18)} s={1.2} />
      <Callout x={640} y={NY - 40} tx={820} ty={1500} t="Presión" o={pop(f, 30)} s={1.2} />
    </Info>
  );
};

const P10: React.FC = () => { // y le corta la sangre que lo alimenta.
  const f = useCurrentFrame();
  const gl = Array.from({ length: 7 });
  return (
    <Info c={['#ff7a8a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 70], [1.5, 1.6])} cx={600} cy={ip(f, [0, 70], [940, 960])}>
      <Nervio aplasta={1} prensa sangre={0} pulso={0.6} cara="susto" boca="triste" />
      {gl.map((_, k) => { const x0 = 260 + k * 60; const x = Math.min(x0 + f * 3, 520 - (6 - k) * 46); return <Globulo key={k} x={x} y={NY - NR + 30} s={0.5} r={(k % 2) * 30} />; })}
      <Callout x={420} y={NY - NR + 30} tx={540} ty={770} t="Vasos del nervio" o={pop(f, 12)} s={0.65} />
    </Info>
  );
};

const P11: React.FC = () => { // Sin oxígeno,
  const f = useCurrentFrame();
  const o = lin(f, [0, 26], [1, 0]);
  return (
    <Info c={['#5a6a9a', '#0b0e1e']} tarjeta={false} s={1} cy={1080}>
      {/* axón con mitocondrias */}
      <Defs />
      <rect x={-100} y={960} width={1280} height={260} rx={130} fill={o > 0.4 ? 'url(#pd-nerv)' : 'url(#pd-nervoff)'} {...P} />
      {[200, 500, 800].map((x, i) => <g key={i} transform={`translate(${x},1090)`}>
        <ellipse rx={110} ry={56} fill={o > 0.4 ? '#ff8a5a' : '#8a7a7a'} {...P} />
        <path d="M-80,0 q20,-30 40,0 t40,0 t40,0 t40,0" fill="none" stroke={INK} strokeWidth={5} />
        <Ojitos y={-10} sep={30} r={14} tipo={o > 0.4 ? 'normal' : 'sueño'} piel={o > 0.4 ? '#ff8a5a' : '#8a7a7a'} />
      </g>)}
      {Array.from({ length: 8 }).map((_, k) => <O2 key={k} x={120 + k * 120} y={800 + Math.sin(f / 6 + k) * 20 + (1 - o) * 120} s={1.1} o={o} />)}
      <rect x={160} y={1360} width={760} height={70} rx={35} fill="#fffaf0" {...P} />
      <rect x={176} y={1374} width={728 * o} height={42} rx={21} fill={o > 0.4 ? '#7ed957' : '#ff4a4a'} />
      <Callout x={500} y={1060} tx={620} ty={1560} t="Mitocondria" o={pop(f, 6)} s={1.1} />
      <Callout x={240} y={800} tx={330} ty={660} t="Oxígeno" o={pop(f, 2) * Math.max(o, 0.6)} s={1.1} />
    </Info>
  );
};

const P12: React.FC = () => { // el nervio deja de mandar señales,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1} cy={1080}>
      <Grafica x={200} y={1400} w={700} h={460} t={lin(f, [0, 55], [0.1, 1])} modo={(u) => (u < 0.4 ? 0 : 1)} />
      <path d="M480,1440 L480,860" stroke="#ff4a4a" strokeWidth={6} strokeDasharray="14 12" />
      <Callout x={330} y={1320} tx={260} ty={700} t="Impulsos" o={pop(f, 8)} s={1.1} />
      <Callout x={720} y={1370} tx={740} ty={700} t="Sin señal" o={pop(f, 36)} s={1.1} />
    </Info>
  );
};

const P13: React.FC = () => { // y tu cerebro deja de sentir el pie.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 70], [1.0, 1.1])}>
        <g transform="translate(340,1050) scale(1.3)"><Cerebro ojos={f > 20 ? 'susto' : 'normal'} boca={f > 20 ? 'o' : 'sonrisa'} audifonos mira={[1, 0]} /></g>
        <Monitor x={790} y={1080} s={1.05} senal={f < 20 ? 1 : 0} />
        <path d="M200,1500 L880,1500" stroke="#fff" strokeOpacity={0.2} strokeWidth={8} />
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Por eso parece de trapo.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={560} cy={1300} s={ip(f, [0, 57], [1.25, 1.4])}>
        <Sala>
          <Pierna pts={[[470, 1380], [470, 1500], [470, 1640]]} s={0.9} pie={{ x: 460, y: 1650, s: 0.8, dir: -1, ojos: 'normal', boca: 'sonrisa' }} />
          <Pierna pts={[[610, 1380], [620, 1500], [630, 1620]]} s={0.9} pie={{ x: 640, y: 1640, s: 0.8, ojos: 'cerrados', boca: 'plana', trapo: 1, r: 40 + Math.sin(f / 4) * 20 }} />
          <Persona r={TITO} x={540} y={1010} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.4, 1] }} brazoI={{ e: [-230, 120], m: [-300, 0], mano: 'abierta' }} brazoD={{ e: [230, 120], m: [300, 0], mano: 'abierta' }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Al moverte,
  const f = useCurrentFrame();
  const m = Math.sin(f / 2.5) * 30;
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={560} cy={1250} s={1.2}>
        <Sala>
          <Pierna pts={[[470, 1380], [470, 1500], [470, 1640]]} s={0.9} pie={{ x: 460, y: 1650, s: 0.8, dir: -1, ojos: 'normal' }} />
          <Pierna pts={[[610, 1380], [640 + m, 1490], [650 + m, 1610]]} s={0.9} pie={{ x: 670 + m, y: 1630, s: 0.8, ojos: 'susto', boca: 'o', r: m }} />
          <Persona r={TITO} x={540} y={1010} s={0.85} cabeza={{ boca: 'dientes', cejas: 'arriba', mira: [0.4, 1] }} brazoI={{ e: [-230, 60], m: [-300, -120], mano: 'abierta' }} brazoD={{ e: [230, 60], m: [300, -120], mano: 'abierta' }} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${760 + k * 20},${1560 + k * 30} l50,0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // la sangre regresa de golpe,
  const f = useCurrentFrame();
  const a = lin(f, [0, 14], [1, 0.1]);
  return (
    <Info c={['#ff7a8a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 52], [1.5, 1.2])} cx={640} cy={980}>
      <Nervio aplasta={a} sangre={1} cara="susto" boca="o" />
      {Array.from({ length: 12 }).map((_, k) => <Globulo key={k} x={((f * 26 + k * 140) % 1500) - 100} y={NY - NR + 30 + (rnd(k) - 0.5) * 30} s={0.5} r={k * 20} />)}
      <Impacto x={640} y={NY - NR} t={(f - 12) / 14} r={300} c="#fff" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${200 + k * 50},${NY - NR - 60 - k * 30} l-90,0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
    </Info>
  );
};

const P17: React.FC = () => { // y el nervio, confundido,
  const f = useCurrentFrame();
  return (
    <Info c={['#b07aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 48], [1.3, 1.45])} cx={900} cy={1080}>
      <Nervio cara="susto" boca="o" mareo={1} pulso={0.3} />
    </Info>
  );
};

const P18: React.FC = () => { // dispara un montón de señales a la vez.
  const f = useCurrentFrame();
  const dentro = f < 36;
  return dentro ? (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={0.95} cx={760} cy={1120}>
      <Nervio caos={1} cara="enojo" boca="grande" />
      <Callout x={NX0} y={NY + 10} tx={300} ty={1500} t="Axones" o={pop(f, 6)} s={1.2} />
    </Info>
  ) : (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1} cy={1080}>
      <Grafica x={200} y={1400} w={700} h={460} t={lin(f, [36, 70], [0.2, 1])} modo={(u) => (u < 0.2 ? 1 : 2)} />
      <Callout x={720} y={1100} tx={780} ty={700} t="Descargas" o={pop(f, 44)} s={1.1} />
    </Info>
  );
};

const P19: React.FC = () => { // Esos son los piquetes.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 7);
  return (
    <Stage colores={['#ff6a6a', '#3a0a10']} bokeh={false}>
      <Cam cx={540 + sx} cy={1250 + sy} s={1.1}>
        <Sala>
          <Pierna pts={[[470, 1300 - Math.abs(Math.sin(f / 3)) * 60], [470, 1450], [470, 1600]]} s={0.9} pie={{ x: 460, y: 1610, s: 0.8, dir: -1, ojos: 'normal', boca: 'o' }} />
          <Pierna pts={[[610, 1300], [700, 1380], [760, 1300]]} s={0.9} pie={{ x: 780, y: 1290, s: 0.8, ojos: 'susto', boca: 'grande', r: -30 }} />
          <Persona r={TITO} x={540} y={930 - Math.abs(Math.sin(f / 3)) * 60} s={0.85} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [0.6, 0.6], sudor: 1 }} brazoI={{ e: [-230, -40], m: [-280, -220], mano: 'abierta' }} brazoD={{ e: [230, -40], m: [280, -220], mano: 'abierta' }} />
          <Agujas x={800} y={1300} n={10} s={0.8} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // Es normal y se quita en minutos.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ed9a0', '#0a2a18']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 69], [1.0, 1.08])}>
        <Sala>
          <Reloj x={820} y={720} r={110} hora={4 + f / 25} cara ojos="feliz" />
          <TitoSofa cab={{ boca: 'sonrisa', cejas: 'normal', mira: [0.6, -0.4] }} pieO={{ ojos: 'feliz', boca: 'sonrisa', dormido: false }} bD={{ e: [220, 60], m: [260, -120], mano: 'abierta' }} />
          <Palomita x={240} y={760} s={1.3 * pop(f, 16)} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // Si te pasa seguido o sin razón,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 68], [1.0, 1.1])}>
        <Sala>
          <CalendarioPared x={780} y={740} s={0.9} cara mira={-1} />
          <Persona r={TITO} x={380} y={1150} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.4] }} brazoI={abajoI} brazoD={{ e: [220, 100], m: [120, -40], mano: 'abierta' }} />
          {[0, 1, 2].map((k) => <Zzz key={k} x={620 + k * 70} y={1350 - ((f * 2 + k * 40) % 120)} s={0.8} />)}
          <Pie x={660} y={1580} s={0.8} ojos="cerrados" boca="plana" dormido />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  const golpe = Math.max(0, Math.sin(f / 4));
  return (
    <Stage colores={['#6ec8c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 36], [1.0, 1.08])}>
        <Consultorio>
          <Persona r={LUPE} x={760} y={1080} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0.6] }} brazoI={{ e: [-200, 200], m: [-330, 280 - golpe * 60], mano: 'puño' }} brazoD={abajoD} />
          <g transform={`translate(${760 - 0.82 * 330},${1080 + 0.82 * (280 - golpe * 60)}) rotate(${-30 + golpe * 30})`}>
            <rect x={-8} y={0} width={16} height={120} fill="#c8ccd8" {...P} strokeWidth={4} /><path d="M-50,0 L50,0 L40,-30 L-40,-30 Z" fill="#ff5a6a" {...P} strokeWidth={4} />
          </g>
          <Persona r={TITO} x={330} y={1080} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.6] }} brazoI={abajoI} brazoD={abajoD} />
          <Pie x={470} y={1500} s={0.8} ojos="feliz" boca="sonrisa" />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // Y no camines todavía:
  const f = useCurrentFrame();
  const tam = Math.sin(f / 4) * 10;
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1200} s={1.1} r={tam * 0.3}>
        <Sala>
          <Pierna pts={[[470, 1380], [450, 1500], [430, 1640]]} s={0.9} pie={{ x: 420, y: 1650, s: 0.8, dir: -1, ojos: 'normal' }} />
          <Pierna pts={[[610, 1380], [660, 1480], [680, 1600]]} s={0.9} pie={{ x: 690, y: 1640, s: 0.8, ojos: 'cerrados', boca: 'plana', trapo: 1, r: 60 }} />
          <Persona r={TITO} x={540} y={1010} s={0.85} inclina={tam} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.4, 1], sudor: 1 }} brazoI={{ e: [-260, 40], m: [-380, -40], mano: 'abierta' }} brazoD={{ e: [260, 40], m: [380, -40], mano: 'abierta' }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // tu pie sigue reiniciando.
  const f = useCurrentFrame();
  const cara = f >= 60;
  return (
    <Stage colores={['#6ec8ff', '#0a2040']} bokeh={false}>
      <Cam cx={cara ? 540 : 680} cy={cara ? 1000 : 1500} s={cara ? ip(f, [60, 110], [1.3, 1.45]) : ip(f, [0, 20], [1.6, 2.0])}>
        <Sala>
          <Pierna pts={[[470, 1380], [470, 1500], [470, 1640]]} s={0.9} pie={{ x: 460, y: 1650, s: 0.8, dir: -1, ojos: 'normal' }} />
          <Pierna pts={[[610, 1380], [620, 1500], [630, 1620]]} s={0.9} pie={{ x: 640, y: 1640, s: 0.8, ojos: 'cerrados', boca: 'plana' }} />
          <Carga x={cara ? 790 : 720} y={cara ? 790 : 1460} s={0.75} p={lin(f, [0, 110], [0.1, 0.8])} />
          <Persona r={TITO} x={540} y={1010} s={0.85} cabeza={{ boca: cara ? 'culpable' : 'ondulada', cejas: cara ? 'arriba' : 'preocupado', mira: cara ? [0, 0] : [0.4, 1], rubor: cara ? 1 : 0 }} brazoI={abajoI} brazoD={cara ? { e: [230, 60], m: [150, -120], mano: 'abierta' } : abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [46, P2, 'zoom'], [111, P3, 'barrido'], [194, P4, 'destello'], [262, P5, 'iris'], [304, P6, 'empuje'],
  [387, P7, 'barrido'], [430, P8, 'barrido'], [498, P9, 'zoom'], [550, P10, 'zoom'], [622, P11, 'destello'], [650, P12, 'barrido'],
  [712, P13, 'iris'], [783, P14, 'barrido'], [840, P15, 'destello'], [866, P16, 'zoom'], [919, P17, 'empuje'], [968, P18, 'destello'],
  [1042, P19, 'barrido'], [1095, P20, 'fundido'], [1164, P21, 'barrido'], [1232, P22, 'barrido'], [1268, P23, 'destello'], [1320, P24, 'zoom'],
];
const CLAVES = ['nervio.', 'agujas.', 'cables', 'cerebro.', 'aplasta', 'sangre', 'oxígeno,', 'señales,', 'trapo.', 'golpe,', 'confundido,', 'piquetes.', 'minutos.', 'médico.', 'reiniciando.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
