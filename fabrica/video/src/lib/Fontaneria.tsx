/**
 * Fontaneria (26-dic-2026): PelvisReal (corte de lado: vejiga, próstata, hueso púbico, uretra con su curva en U y el músculo que la abraza; sin genitales: el tubo sale del cuadro),
 * puntoU (posición de una gota dentro del tubo, 0 = vejiga, 1 = salida), Ultima (la última gota, con accesorios), Calzon (bóxer con cara), VejigaP, MusculoP (músculo que exprime: flojo o fuerte),
 * Sifon (lavabo con tubo en U transparente), Cierre (cremallera gigante), ZapatoP, Manguera y Elevador.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Tubo } from './Piezas';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const uidF = () => 'ft' + React.useId().replace(/[^a-zA-Z0-9]/g, '');

export const DefsF: React.FC = () => (
  <defs>
    <radialGradient id="ft-go" cx="36%" cy="38%" r="75%"><stop offset="0" stopColor="#fffbd0" /><stop offset="0.5" stopColor="#ffdc3a" /><stop offset="1" stopColor="#e09a10" /></radialGradient>
    <radialGradient id="ft-ve" cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#ffc4d0" /><stop offset="0.55" stopColor="#f0708e" /><stop offset="1" stopColor="#a8325a" /></radialGradient>
    <radialGradient id="ft-mu" cx="40%" cy="24%" r="90%"><stop offset="0" stopColor="#ff9a8a" /><stop offset="0.5" stopColor="#e2404a" /><stop offset="1" stopColor="#8a1430" /></radialGradient>
    <radialGradient id="ft-hu" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#fffdf0" /><stop offset="1" stopColor="#d8c090" /></radialGradient>
    <radialGradient id="ft-pr" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#ffd8a0" /><stop offset="1" stopColor="#c87838" /></radialGradient>
    <linearGradient id="ft-fo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8506a" /><stop offset="1" stopColor="#5a1434" /></linearGradient>
    <linearGradient id="ft-me" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c0cade" /><stop offset="1" stopColor="#76849e" /></linearGradient>
    <linearGradient id="ft-or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff08a" /><stop offset="1" stopColor="#f0b020" /></linearGradient>
    <filter id="ft-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);

/** Recorrido de la uretra en PelvisReal */
export const U_D = 'M700,880 L700,1150 C700,1430 440,1440 380,1270 C350,1180 260,1160 120,1160 L-460,1160';
const bz = (a: number[], t: number) => { const u = 1 - t; return u * u * u * a[0] + 3 * u * u * t * a[1] + 3 * u * t * t * a[2] + t * t * t * a[3]; };
/** Punto del tubo: 0-0.25 baja, 0.25-0.6 curva, 0.6-0.75 sube, 0.75-1 sale hacia la izquierda */
export const puntoU = (t: number): [number, number] => {
  const c = Math.max(0, Math.min(1, t));
  if (c < 0.25) return [700, 880 + (c / 0.25) * 270];
  if (c < 0.6) { const q = (c - 0.25) / 0.35; return [bz([700, 700, 440, 380], q), bz([1150, 1430, 1440, 1270], q)]; }
  if (c < 0.75) { const q = (c - 0.6) / 0.15; return [bz([380, 350, 260, 120], q), bz([1270, 1180, 1160, 1160], q)]; }
  return [120 - ((c - 0.75) / 0.25) * 580, 1160];
};

type AccU = 'antifaz' | 'flota' | 'sombrero' | 'maleta' | 'paracaidas' | 'aureola' | 'ninguno';
/** La última gota. brazo: 'saluda' agita la mano */
export const Ultima: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; acc?: AccU; brazo?: 'saluda' | 'no' | 'jarras'; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], acc = 'ninguno', brazo = 'no', seed = 0 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 4 + seed) * 0.04, a = Math.sin(f / 3) * 24;
  const br = (d: string) => <g key={d}><path d={d} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={d} stroke="#ffcf2a" strokeWidth={19} fill="none" strokeLinecap="round" /></g>;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * (1 - w)},${s * (1 + w)})`}>
      {acc === 'paracaidas' && <g><path d="M-190,-330 L-40,-70 M190,-330 L40,-70 M-70,-300 L-14,-90 M70,-300 L14,-90" stroke={INK} strokeWidth={7} /><path d="M-210,-320 Q-200,-520 0,-530 Q200,-520 210,-320 Q160,-356 106,-320 Q54,-356 0,-320 Q-54,-356 -106,-320 Q-160,-356 -210,-320 Z" fill="#e8303a" {...P} strokeWidth={10} /><path d="M-106,-320 Q-96,-500 0,-530 Q96,-500 106,-320 Q54,-356 0,-320 Q-54,-356 -106,-320 Z" fill="#fff" {...P} strokeWidth={7} /></g>}
      {brazo === 'saluda' && <>{br('M-70,40 Q-120,70 -116,104')}<g transform={`rotate(${a * 0.5},70,30)`}>{br('M70,30 Q130,10 146,-76')}<circle cx={148} cy={-88} r={24} fill="#ffe25a" {...P} strokeWidth={7} /></g></>}
      {brazo === 'jarras' && <>{br('M-72,20 Q-140,30 -78,76')}{br('M72,20 Q140,30 78,76')}</>}
      <path d="M0,-130 C24,-74 84,-20 84,36 A84,84 0 0 1 -84,36 C-84,-20 -24,-74 0,-130 Z" fill="url(#ft-go)" {...P} strokeWidth={9} /><path d="M-52,20 Q-46,-20 -18,-56" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />
      {acc === 'antifaz' && <path d="M-78,-4 Q-40,-20 0,-2 Q40,-20 78,-4 Q84,34 44,46 Q14,46 0,28 Q-14,46 -44,46 Q-84,34 -78,-4 Z" fill={INK} />}
      <Ojitos y={18} sep={33} r={24} tipo={ojos} mira={mira} piel="#ffdc3a" /><Boquita y={66} tipo={boca} w={22} />
      {acc === 'flota' && <g><path d="M-122,70 A122,42 0 0 0 122,70 L110,110 A112,42 0 0 1 -110,110 Z" fill="#fff" {...P} strokeWidth={8} />{[-84, 0, 84].map((k) => <path key={k} d={`M${k - 17},${98 - Math.abs(k) * 0.1} l34,0 l0,34 l-34,0 Z`} fill="#e8303a" transform={`translate(0,${k ? -8 : 2})`} />)}</g>}
      {acc === 'sombrero' && <g transform={`rotate(${-10 + a * 0.2})`}><ellipse cy={-64} rx={92} ry={20} fill="#2a2036" {...P} strokeWidth={8} /><path d="M-50,-66 L-44,-156 L44,-156 L50,-66 Z" fill="#2a2036" {...P} strokeWidth={8} /><path d="M-49,-88 L49,-88 L50,-70 L-50,-70 Z" fill="#e8303a" /></g>}
      {acc === 'maleta' && <g transform="translate(112,84)"><path d="M-20,-38 q0,-24 20,-24 q20,0 20,24" stroke={INK} strokeWidth={10} fill="none" /><rect x={-48} y={-40} width={96} height={72} rx={11} fill="#a86a3a" {...P} strokeWidth={8} /><path d="M-22,-38 v68 M22,-38 v68" stroke="#e8c080" strokeWidth={8} /></g>}
      {acc === 'aureola' && <ellipse cy={-170 + Math.sin(f / 6) * 6} rx={62} ry={18} fill="none" stroke="#fff0a0" strokeWidth={15} />}
    </g>
  );
};

/** Corte de lado de la pelvis. nivel = orina en la vejiga; aprieta 0-1 = el músculo exprime; flojo 0-1; charco 0-1 = orina en la curva */
export const PelvisReal: React.FC<{ nivel?: number; aprieta?: number; flojo?: number; charco?: number; brilla?: number; caras?: boolean; ojosM?: Ojos; bocaM?: BocaP; ojosV?: Ojos; children?: React.ReactNode }> = ({ nivel = 0, aprieta = 0, flojo = 0, charco = 0, brilla = 0, caras = true, ojosM = 'normal', bocaM = 'sonrisa', ojosV = 'feliz', children }) => {
  const f = useCurrentFrame(), id = uidF(), q = 0.8 + nivel * 0.32, pal = mix('#e2404a', '#c88a90', flojo), my = -26 * aprieta + 46 * flojo, sup = 1410 - charco * 130;
  const M = 'M826,1110 C840,1590 316,1610 262,1290';
  return (
    <g>
      <DefsF /><rect x={-900} y={-700} width={2900} height={3500} fill="url(#ft-fo)" />
      {Array.from({ length: 46 }).map((_, i) => <path key={i} d={`M${-860 + (i % 8) * 360 + (i % 3) * 60},${-300 + Math.floor(i / 8) * 440 + (i % 5) * 60} q70,-30 140,0 q70,30 140,0`} stroke="#ff9ab0" strokeWidth={9} opacity={0.2} fill="none" strokeLinecap="round" />)}
      <Tubo d="M1080,420 C1130,800 1010,1000 1030,1220 C1040,1420 940,1500 930,1700" w={150} c="#a8486a" /><path d="M1072,440 C1120,800 1000,1000 1020,1220 C1030,1410 930,1490 920,1690" stroke="#7a2a4a" strokeWidth={30} fill="none" strokeDasharray="70 40" strokeLinecap="round" />
      <g>{Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-60 + (i % 6) * 84 + (Math.floor(i / 6) % 2) * 42} cy={560 + Math.floor(i / 6) * 78} r={50} fill="#ffdc7a" stroke="#c8883a" strokeWidth={6} opacity={0.85} />)}</g>
      <g transform="translate(350,985) rotate(-32)"><ellipse rx={150} ry={88} fill="#000" opacity={0.25} cy={16} /><ellipse rx={150} ry={88} fill="url(#ft-hu)" {...P} strokeWidth={13} />{[[-80, -10], [-40, 30], [-30, -34], [10, 6], [50, -30], [60, 34], [98, 4]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={13 - (i % 3) * 3} fill="#e0b878" stroke="#a87838" strokeWidth={4} />)}<path d="M-100,-46 Q-40,-72 30,-68" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
      {/* vejiga */}
      <g transform={`translate(700,900) scale(${q}) translate(-700,-900)`}>
        <path d="M660,920 Q640,860 520,830 Q400,760 430,620 Q480,470 710,470 Q950,480 976,640 Q990,780 870,836 Q760,866 740,920 Z" fill="url(#ft-ve)" {...P} strokeWidth={15} />
        <clipPath id={id + 'v'}><path d="M684,900 Q670,822 556,786 Q468,730 490,636 Q540,532 710,530 Q890,536 914,650 Q924,744 840,784 Q730,820 716,900 Z" /></clipPath>
        <path d="M684,900 Q670,822 556,786 Q468,730 490,636 Q540,532 710,530 Q890,536 914,650 Q924,744 840,784 Q730,820 716,900 Z" fill="#7a1c40" stroke={INK} strokeWidth={9} />
        <g clipPath={`url(#${id}v)`}>{nivel > 0 && <path d={`M440,${860 - nivel * 310} Q600,${845 - nivel * 310 + Math.sin(f / 5) * 9} 720,${860 - nivel * 310} T980,${860 - nivel * 310} L980,960 L440,960 Z`} fill="#ffdc3a" stroke="#fff" strokeWidth={7} />}{nivel < 0.2 && ['M520,640 q50,40 30,90', 'M880,640 q-50,40 -30,100', 'M620,560 q20,40 90,30 q60,-10 90,20'].map((d) => <path key={d} d={d} stroke="#c04a70" strokeWidth={13} fill="none" strokeLinecap="round" />)}</g>
        <path d="M480,610 Q530,520 660,500" stroke="#fff" strokeOpacity={0.8} strokeWidth={20} fill="none" strokeLinecap="round" />
        {caras && <><Ojitos x={704} y={664} sep={62} r={42} tipo={ojosV} piel="#7a1c40" /><Boquita x={704} y={732} tipo="sonrisa" w={36} /></>}
      </g>
      {/* próstata */}
      <path d="M574,960 Q580,900 700,900 Q820,900 826,960 Q826,1060 700,1070 Q574,1060 574,960 Z" fill="url(#ft-pr)" {...P} strokeWidth={12} />
      {/* músculo */}
      <g transform={`translate(0,${my})`} fill="none" strokeLinecap="round">{aprieta > 0.3 && <path d={M} stroke="#fff27a" strokeWidth={190} opacity={0.45 * aprieta} filter="url(#ft-bl)" />}<path d={M} stroke={INK} strokeWidth={136 - flojo * 26 + aprieta * 16} /><path d={M} stroke={pal} strokeWidth={112 - flojo * 26 + aprieta * 16} /><path d={M} stroke="#fff" strokeOpacity={0.3} strokeWidth={90 - flojo * 20} strokeDasharray="7 23" strokeLinecap="butt" strokeDashoffset={aprieta * Math.sin(f / 2) * 8} /><path d={M} stroke={mix(pal, '#fff', 0.5)} strokeWidth={13} transform="translate(-6,-34)" opacity={0.6} /></g>
      {/* uretra */}
      <g fill="none" strokeLinejoin="round"><path d={U_D} stroke={INK} strokeWidth={142} />{brilla > 0 && <path d={U_D} stroke="#fff27a" strokeWidth={190} opacity={brilla * 0.5} filter="url(#ft-bl)" />}<path d={U_D} stroke="#ffb8c8" strokeWidth={120} /><path d={U_D} stroke="#f08aa4" strokeWidth={100} /><path d={U_D} stroke={INK} strokeWidth={92} /><path d={U_D} stroke="#6a1c3c" strokeWidth={80} />
        <path d={U_D} stroke="#ffe4ec" strokeWidth={9} transform="translate(-54,-20)" opacity={0.6} strokeDasharray="120 60" /></g>
      {charco > 0 && <g><clipPath id={id + 'c'}><path d={`M300,${sup + Math.sin(f / 6) * 6} Q540,${sup - 12} 800,${sup - Math.sin(f / 6) * 6} L800,1500 L300,1500 Z`} /></clipPath><g clipPath={`url(#${id}c)`} fill="none"><path d={U_D} stroke="#ffcf2a" strokeWidth={80} /><path d={U_D} stroke="#fff6b0" strokeWidth={18} transform="translate(0,-22)" /></g></g>}
      {children}
      {caras && <g transform={`translate(566,${1490 + my})`}><Ojitos y={-16} sep={48} r={33} tipo={ojosM} piel={pal} /><Boquita y={32} tipo={bocaM} w={28} /></g>}
    </g>
  );
};

/** Bóxer con cara. mancha 0-1 */
export const Calzon: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; mancha?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number] }> = ({ x, y, s = 1, r = 0, c = '#8ab8ff', mancha = 0, ojos = 'normal', boca = 'plana', mira = [0, 0] }) => {
  const id = uidF(), d = 'M-300,-190 L300,-190 Q330,20 350,230 L60,250 Q30,120 0,90 Q-30,120 -60,250 L-350,230 Q-330,20 -300,-190 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d={d} fill="#000" opacity={0.28} transform="translate(16,24)" /><path d={d} fill={c} {...P} strokeWidth={13} /><clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>{[[-230, -70], [230, -60], [-270, 110], [272, 120], [-160, 190], [166, 190]].map(([a, b], i) => <path key={i} transform={`translate(${a},${b}) scale(1.3) rotate(${i * 9 - 20})`} d="M0,18 C-30,-4 -18,-28 0,-12 C18,-28 30,-4 0,18 Z" fill="#fff" opacity={0.85} />)}<path d="M-350,230 L-60,250 M60,250 L350,230" stroke={mix(c, '#000', 0.25)} strokeWidth={42} /><path d="M-260,-120 Q-284,40 -300,190" stroke="#fff" strokeOpacity={0.55} strokeWidth={22} fill="none" strokeLinecap="round" />
        {mancha > 0 && <path d="M0,-62 Q58,-66 70,-10 Q84,44 26,56 Q-8,72 -44,50 Q-82,30 -66,-16 Q-50,-60 0,-62 Z" transform={`translate(0,30) scale(${mancha * 1.25})`} fill={mix(c, '#1a3a8a', 0.45)} stroke="#e8c020" strokeWidth={9} />}</g>
      <rect x={-318} y={-236} width={636} height={84} rx={20} fill="#fff" {...P} strokeWidth={12} /><path d="M-300,-194 L300,-194" stroke="#e8303a" strokeWidth={18} strokeDasharray="44 22" />
      <g transform="translate(0,-86)"><Ojitos sep={64} r={44} tipo={ojos} mira={mira} piel={c} /></g>{mancha < 0.2 && <Boquita y={0} tipo={boca} w={36} />}
    </g>
  );
};

/** Vejiga con brazos. */
export const VejigaP: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; brazos?: 'arriba' | 'sacude' }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'grande', brazos = 'sacude' }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 2.4) * 34, k = 1 + Math.sin(f / 6) * 0.02;
  const B = brazos === 'arriba' ? ['M-250,20 Q-370,-10 -380,-190', 'M250,20 Q370,-10 380,-190'] : [`M-240,60 Q-330,170 ${-90 + w},${190 - w * 0.4}`, `M240,60 Q330,170 ${90 + w},${196 + w * 0.4}`];
  return (
    <g transform={`translate(${x},${y}) scale(${s * k},${s / k})`}>
      <ellipse cy={410} rx={260} ry={34} fill="#000" opacity={0.3} />{[-1, 1].map((g) => <Tubo key={g} d={`M${g * 80},260 L${g * 92},380`} w={42} c="#d85a80" />)}
      <path d="M-50,300 Q-60,230 -180,200 Q-310,130 -290,-20 Q-240,-240 0,-244 Q240,-240 290,-20 Q310,130 180,200 Q60,230 50,300 Z" fill="url(#ft-ve)" {...P} strokeWidth={13} /><path d="M-230,-50 Q-190,-170 -60,-200" stroke="#fff" strokeOpacity={0.85} strokeWidth={26} fill="none" strokeLinecap="round" />
      {['M-60,-214 q40,60 -10,110', 'M120,-196 q30,50 80,60', 'M-250,70 q70,-10 90,40', 'M246,70 q-70,-10 -90,40'].map((d) => <path key={d} d={d} stroke="#a8325a" strokeWidth={11} fill="none" strokeLinecap="round" />)}
      <Ojitos y={-40} sep={84} r={58} tipo={ojos} piel="#f0708e" /><Boquita y={50} tipo={boca} w={56} />
      {B.map((d) => <g key={d}><Tubo d={d} w={44} c="#f0708e" /></g>)}
    </g>
  );
};

/** Músculo exprimidor (cincho en U con cara). pose flojo = tirado con papitas; fuerte = bíceps */
export const MusculoP: React.FC<{ x: number; y: number; s?: number; r?: number; pose?: 'flojo' | 'fuerte' | 'normal'; ojos?: Ojos; boca?: BocaP; banda?: boolean; patas?: boolean; manos?: [number, number][] }> = ({ x, y, s = 1, r = 0, pose = 'normal', ojos = 'normal', boca = 'sonrisa', banda = false, patas = true, manos }) => {
  const f = useCurrentFrame(), k = pose === 'fuerte' ? Math.abs(Math.sin(f / 7)) : 0, c = pose === 'flojo' ? '#d08088' : '#e2404a';
  const B = manos ? manos.map(([a, b], i) => `M${i ? 200 : -200},0 Q${i ? 290 : -290},20 ${a},${b}`) : pose === 'fuerte' ? [`M-200,0 Q-370,40 -320,${-130 - k * 40}`, `M200,0 Q370,40 320,${-130 - k * 40}`] : ['M-200,20 Q-300,80 -250,180', 'M200,20 Q300,80 250,180'];
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * (1 + k * 0.05)},${s * (1 - k * 0.04)})`}>
      {patas && [-1, 1].map((g) => <g key={g}><Tubo d={`M${g * 90},170 L${g * 104},330`} w={56} c={c} /><path d={`M${g * 104 - 60},368 q0,-52 60,-52 q60,0 60,52 Z`} fill="#fff" {...P} strokeWidth={10} /></g>)}
      <path d="M-230,-150 Q-250,-190 -190,-190 Q-120,-186 -110,-130 Q0,-90 110,-130 Q120,-186 190,-190 Q250,-190 230,-150 Q270,60 170,170 Q0,240 -170,170 Q-270,60 -230,-150 Z" fill={pose === 'flojo' ? c : 'url(#ft-mu)'} {...P} strokeWidth={14} />
      {[-160, -100, -40, 40, 100, 160].map((a) => <path key={a} d={`M${a},${-126 + Math.abs(a) * 0.05} Q${a * 1.18},20 ${a * 0.8},${184 - Math.abs(a) * 0.2}`} stroke="#fff" strokeOpacity={0.28} strokeWidth={12} fill="none" strokeLinecap="round" />)}
      <path d="M-204,-140 Q-222,-20 -186,70" stroke="#fff" strokeOpacity={0.7} strokeWidth={18} fill="none" strokeLinecap="round" />
      {banda && <path d="M-242,-92 Q0,-40 242,-92 L246,-44 Q0,10 -246,-44 Z" fill="#ffd23f" {...P} strokeWidth={9} />}
      <Ojitos y={banda ? 34 : 0} sep={70} r={44} tipo={ojos} piel={c} /><Boquita y={banda ? 104 : 84} tipo={boca} w={44} />
      {B.map((d) => <Tubo key={d} d={d} w={pose === 'fuerte' ? 66 + k * 20 : 46} c={c} />)}
    </g>
  );
};

/** Lavabo con sifón transparente: el agua se queda en la U. */
export const Sifon: React.FC<{ x: number; y: number; s?: number; brilla?: number; children?: React.ReactNode }> = ({ x, y, s = 1, brilla = 1, children }) => {
  const f = useCurrentFrame(), id = uidF(), d = 'M0,-90 L0,190 C0,430 250,430 250,190 C250,110 300,90 380,90 L900,90', up = 210 + Math.sin(f / 6) * 7;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}><DefsF />
      <g fill="none"><path d={d} stroke={INK} strokeWidth={148} /><path d={d} stroke="#e4f4ff" strokeWidth={124} /><path d={d} stroke="#9ab8d0" strokeWidth={92} /><clipPath id={id}><path d={`M-100,${up} Q120,${up - 14} 400,${up} L400,520 L-100,520 Z`} /></clipPath>{brilla > 0 && <path d="M0,220 C0,430 250,430 250,220" stroke="#8ae8ff" strokeWidth={190} opacity={0.5 * brilla} filter="url(#ft-bl)" />}<g clipPath={`url(#${id})`}><path d={d} stroke="#3ab0f0" strokeWidth={104} /><path d={d} stroke="#c0f0ff" strokeWidth={16} transform="translate(-26,-10)" /></g><path d={d} stroke="#fff" strokeWidth={14} transform="translate(-42,-14)" opacity={0.75} strokeDasharray="130 50" /></g>
      {[[0, 60, 0], [250, 150, 0], [420, 90, 90]].map(([a, b, r], i) => <g key={i} transform={`translate(${a},${b}) rotate(${r})`}><rect x={-92} y={-28} width={184} height={56} rx={16} fill="url(#ft-me)" {...P} strokeWidth={11} />{[-50, 0, 50].map((k) => <path key={k} d={`M${k},-18 v36`} stroke="#5a6880" strokeWidth={7} />)}</g>)}
      <path d="M-420,-330 L420,-330 Q400,-110 130,-80 L-130,-80 Q-400,-110 -420,-330 Z" fill="#fff" {...P} strokeWidth={14} /><path d="M-370,-290 Q-340,-160 -190,-130" stroke="#c0d4e8" strokeWidth={24} fill="none" strokeLinecap="round" /><ellipse cy={-330} rx={424} ry={58} fill="#e4eef8" {...P} strokeWidth={13} /><ellipse cy={-322} rx={340} ry={36} fill="#a8c0d8" stroke={INK} strokeWidth={6} />
      <path d="M-20,-370 L-20,-520 Q-20,-590 50,-590 L130,-590 L130,-520" stroke={INK} strokeWidth={76} fill="none" /><path d="M-20,-370 L-20,-520 Q-20,-590 50,-590 L130,-590 L130,-526" stroke="#c0cade" strokeWidth={52} fill="none" />
      {children}
    </g>
  );
};

/** Cremallera gigante sobre tela de pantalón. k 0-1 = cerrada */
export const Cierre: React.FC<{ k: number; c?: string; ojos?: Ojos }> = ({ k, c = '#8a93a4', ojos = 'normal' }) => {
  const y = 1640 - k * 900;
  return (
    <g><DefsF /><rect x={-500} y={-400} width={2100} height={2800} fill={c} />{Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${-500 + i * 54},-400 L${-900 + i * 54},2400`} stroke={mix(c, '#fff', 0.16)} strokeWidth={9} />)}
      <path d={`M540,${y + 20} L190,-300 L890,-300 Z`} fill="#8ab8ff" {...P} strokeWidth={12} />{[[540, 480], [450, 260], [640, 300], [540, 700], [470, 560]].map(([a, b], i) => b < y - 260 && <path key={i} transform={`translate(${a},${b}) scale(2)`} d="M0,18 C-30,-4 -18,-28 0,-12 C18,-28 30,-4 0,18 Z" fill="#fff" />)}
      {[-1, 1].map((g) => <g key={g}><path d={`M${540 + g * 40},2200 L${540 + g * 40},${y} L${540 + g * 390},-300 L${540 + g * 900},-300 L${540 + g * 900},2200 Z`} fill="none" stroke={mix(c, '#000', 0.35)} strokeWidth={26} strokeDasharray="44 26" />
        {Array.from({ length: 46 }).map((_, i) => { const yy = 1960 - i * 46, ab = Math.max(0, y - yy), xx = 540 + g * (10 + ab * 0.375); return <rect key={i} x={xx - 28 + g * 8} y={yy + (g > 0 ? 22 : 0)} width={56} height={24} rx={8} fill="url(#ft-or)" {...P} strokeWidth={6} />; })}</g>)}
      <g transform={`translate(540,${y})`}><path d="M-86,-70 L86,-70 L64,80 L-64,80 Z" fill="url(#ft-or)" {...P} strokeWidth={13} /><Ojitos y={-6} sep={34} r={25} tipo={ojos} piel="#ffd23f" /><path d="M-44,60 L44,60 L56,250 Q0,300 -56,250 Z" fill="url(#ft-or)" {...P} strokeWidth={12} /><rect x={-22} y={180} width={44} height={54} rx={18} fill={INK} /></g>
    </g>
  );
};

/** Zapato de lado con pierna de pantalón gris */
export const ZapatoP: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string; pantalon?: string }> = ({ x, y, r = 0, s = 1, c = '#7a3a1e', pantalon = '#a4abb8' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-130,-150 L-150,-1700 L130,-1700 L110,-150 Z" fill={pantalon} {...P} strokeWidth={14} /><path d="M-10,-1660 L0,-190" stroke="#fff" strokeOpacity={0.4} strokeWidth={20} /><path d="M-134,-150 L-134,0 L330,0 Q340,-120 200,-140 Q130,-150 100,-190 L-120,-190 Z" fill={c} {...P} strokeWidth={14} /><rect x={-144} y={-10} width={484} height={44} rx={16} fill="#2a1a1a" {...P} strokeWidth={10} /><path d="M110,-150 l40,-30 M150,-134 l40,-30 M190,-122 l34,-30" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d="M-100,-150 L-100,-50" stroke="#fff" strokeOpacity={0.4} strokeWidth={14} strokeLinecap="round" /></g>
);

/** Manguera de jardín (d) con boquilla en (x,y) */
export const Manguera: React.FC<{ d: string; w?: number; c?: string; corte?: boolean }> = ({ d, w = 74, c = '#3fae5a', corte = false }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#000" strokeOpacity={0.25} strokeWidth={w + 14} transform="translate(12,20)" /><path d={d} stroke={INK} strokeWidth={w + 24} /><path d={d} stroke={c} strokeWidth={w} />{corte ? <path d={d} stroke="#0f4a2a" strokeWidth={w * 0.62} /> : <path d={d} stroke="#ffd23f" strokeWidth={w * 0.14} />}<path d={d} stroke="#fff" strokeOpacity={0.5} strokeWidth={w * 0.12} transform={`translate(${-w * 0.2},${-w * 0.26})`} /></g>
);

/** Interior de elevador con botones */
export const Elevador: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g><rect x={-400} y={-300} width={1880} height={2600} fill="#5a6684" />{Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={-380 + i * 240} y={-300} width={216} height={1860} fill="#74829e" {...P} strokeWidth={5} /><path d={`M${-350 + i * 240},-260 L${-350 + i * 240},1500`} stroke="#c0cce0" strokeWidth={16} opacity={0.7} /></g>)}<rect x={-400} y={1100} width={1880} height={44} rx={20} fill="#d8c080" {...P} strokeWidth={9} /><rect x={-400} y={1560} width={1880} height={800} fill="#3a2c48" {...P} strokeWidth={12} /><path d="M-300,1700 L1400,1700 M-300,1860 L1400,1860" stroke="#5a4a6a" strokeWidth={12} />
    <rect x={940} y={800} width={110} height={270} rx={20} fill="#c0cade" {...P} strokeWidth={9} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={970 + (i % 2) * 50} cy={845 + Math.floor(i / 2) * 82} r={19} fill={i === 3 ? '#ffd23f' : '#fff'} {...P} strokeWidth={5} />)}{children}</g>
);
