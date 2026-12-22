/**
 * ¿Es mejor dormir sin calzones? (2026-12-22, tarea diaria, tema íntimo).
 * Protagonista: Memo (en pijama). Secundarias: Mariana y la Dra. Lupe. El calzón es un personaje. Nada explícito: todo con metáforas.
 * Ciencia: calor y humedad favorecen hongos (Mayo Clinic, MedlinePlus); la vagina no necesita lavarse por dentro (Mayo Clinic);
 * bóxer flojo = 25 % más concentración en 656 hombres de una clínica de fertilidad, observacional (Mínguez-Alarcón 2018); ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Playa } from '../../lib/Invierno';
import { Laboratorio, Gimnasio, SalaJuntas } from '../../lib/Lugares';
import { Bano, Bacilo, RayoDolor, Lupa } from '../../lib/Escenas2';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Cifra, Cobija } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Nadador } from '../../lib/Nadador';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, Carita } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 1900;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const MEMO_P: Rasgos = { ...REPARTO.memo, lentes: false, extras: [], ropa: 'camisa', color: '#6ec8ff', colorS: '#4aa4e0', color2: '#3a6ac0', manga: 'larga' };
const MEMO: Rasgos = { ...REPARTO.memo, lentes: false, extras: [] };
const MEMO_G: Rasgos = { ...REPARTO.memo, lentes: false, extras: [], ropa: 'tirantes', color: '#ff8a3a', colorS: '#d86a1e', manga: 'ninguna' };
const MARI: Rasgos = { ...REPARTO.mariana, ropa: 'albornoz', color: '#f59ac0', colorS: '#d87aa0', color2: '#fff0f6', manga: 'larga' };
const LUPE: Rasgos = REPARTO.doctora;
const TELA = '#e8453a';

// =============== personajes y utilería ===============
/** Calzón bóxer con carita. flojo 0-1 = más ancho y ondulante */
const Boxer: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; flojo?: number; ojos?: any; boca?: any; suda?: boolean; lunares?: boolean; lentes?: boolean }> =
  ({ x, y, s = 1, r = 0, c = TELA, flojo = 0.4, ojos = 'feliz', boca = 'sonrisa', suda = false, lunares = true, lentes = false }) => {
    const f = useCurrentFrame();
    const o = flojo * 44, w = Math.sin(f / 7) * 10 * flojo;
    const id = 'bx' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const d = `M-140,-110 L140,-110 L${170 + o + w},120 L${34 + o * 0.3},${128 + w} L0,24 L${-34 - o * 0.3},${128 - w} L${-170 - o + w},120 Z`;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <defs><clipPath id={id}><path d={d} /></clipPath><linearGradient id={id + 'g'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={mix(c, '#fff', 0.28)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={mix(c, '#000', 0.28)} /></linearGradient></defs>
        <path d={d} fill={`url(#${id}g)`} {...P} strokeWidth={8} />
        <g clipPath={`url(#${id})`}>{lunares && Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={-190 + (i % 6) * 76 + (Math.floor(i / 6) % 2) * 38} cy={-40 + Math.floor(i / 6) * 70} r={13} fill="#fff" opacity={0.55} />)}
          <path d="M-120,-60 Q-140,30 -150,110" stroke="#fff" strokeWidth={16} fill="none" opacity={0.35} /></g>
        <rect x={-148} y={-140} width={296} height={48} rx={14} fill="#fff4e0" {...P} strokeWidth={7} />
        {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={-126 + i * 21} x2={-126 + i * 21} y1={-132} y2={-102} stroke="#d8c0a0" strokeWidth={5} />)}
        <g transform="translate(0,-40)"><Ojitos sep={40} r={24} tipo={ojos} piel={c} />{lentes && <g><rect x={-76} y={-24} width={68} height={44} rx={14} fill={INK} /><rect x={8} y={-24} width={68} height={44} rx={14} fill={INK} /><path d="M-10,-8 L10,-8" stroke={INK} strokeWidth={8} /><path d="M-64,-12 L-46,-12 M20,-12 L38,-12" stroke="#fff" strokeWidth={6} /></g>}<Boquita y={40} tipo={boca} w={20} /></g>
        {suda && [0, 1, 2].map((k) => <Gota key={k} x={-150 + k * 150} y={-70 + ((f * 4 + k * 40) % 180)} s={1.3} />)}
      </g>
    );
  };

/** Trusa apretada con carita */
const Trusa: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: any; boca?: any }> = ({ x, y, s = 1, c = '#7a5ad0', ojos = 'enojo', boca = 'plana' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,-100 L120,-100 L116,-20 Q50,10 34,90 L-34,90 Q-50,10 -116,-20 Z" fill={c} {...P} strokeWidth={8} /><path d="M-100,-60 Q-96,-20 -50,10" stroke="#fff" strokeWidth={10} fill="none" opacity={0.4} />
    <rect x={-126} y={-124} width={252} height={36} rx={12} fill="#fff4e0" {...P} /><Ojitos y={-46} sep={32} r={18} tipo={ojos} piel={c} /><Boquita y={-10} tipo={boca} w={16} />
  </g>
);

/** Hongo tipo levadura: cuerpo ovalado con yemas, brillo y brazos de hifa */
const Hongo: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: any; boca?: any; flota?: boolean; seed?: number; lentes?: boolean }> = ({ x, y, s = 1, c = '#f0e078', ojos = 'feliz', boca = 'grande', flota = false, seed = 0, lentes = false }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 5 + seed);
  const id = 'hg' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g transform={`translate(${x},${y - Math.abs(b) * 16}) rotate(${b * 5}) scale(${s})`}>
      <defs><radialGradient id={id} cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#fffbd0" /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={mix(c, '#7a5a10', 0.5)} /></radialGradient></defs>
      {[-1, 1].map((sg) => <g key={sg}><path d={`M${sg * 70},20 q${sg * 60},${-30 - b * 20} ${sg * 90},${-90 - b * 20 * sg}`} stroke={INK} strokeWidth={32} fill="none" strokeLinecap="round" /><path d={`M${sg * 70},20 q${sg * 60},${-30 - b * 20} ${sg * 90},${-90 - b * 20 * sg}`} stroke={c} strokeWidth={19} fill="none" strokeLinecap="round" /></g>)}
      <circle cx={66} cy={-84} r={36} fill={`url(#${id})`} {...P} /><circle cx={-58} cy={-96} r={25} fill={`url(#${id})`} {...P} />
      <ellipse rx={92} ry={104} fill={`url(#${id})`} {...P} strokeWidth={7} /><ellipse cx={-34} cy={-56} rx={24} ry={14} fill="#fff" opacity={0.8} transform="rotate(-30,-34,-56)" />
      {[[40, 50], [-46, 44], [10, 76]].map(([a, d], i) => <circle key={i} cx={a} cy={d} r={9} fill={mix(c, '#7a5a10', 0.35)} />)}
      <Ojitos y={-14} sep={32} r={21} tipo={ojos} piel={c} />{lentes && <g><rect x={-62} y={-34} width={54} height={36} rx={12} fill={INK} /><rect x={8} y={-34} width={54} height={36} rx={12} fill={INK} /><path d="M-10,-20 L10,-20" stroke={INK} strokeWidth={8} /></g>}<Boquita y={32} tipo={boca} w={20} />
      {flota && <g><ellipse cy={64} rx={128} ry={40} fill="none" stroke={INK} strokeWidth={50} /><ellipse cy={64} rx={128} ry={40} fill="none" stroke="#ff7ab0" strokeWidth={38} /><ellipse cy={64} rx={128} ry={40} fill="none" stroke="#fff" strokeWidth={38} strokeDasharray="60 74" /></g>}
    </g>
  );
};

/** Corte de piel cubierta por tela. humedad 0-1, aire 0-1 (tela floja), hongos = cuántos */
const PielTela: React.FC<{ humedad: number; aire: number; hongos?: number; tela?: string }> = ({ humedad, aire, hongos = 0, tela = TELA }) => {
  const f = useCurrentFrame();
  const y0 = 1120, yt = 1000 - aire * 210;
  const onda = (y: number, a: number, ph = 0) => Array.from({ length: 40 }).map((_, i) => `${i ? 'L' : 'M'}${-500 + i * 54},${y + Math.sin(i * 0.8 + ph) * a}`).join(' ');
  return (
    <g>
      <defs>
        <linearGradient id="ds-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd8b8" /><stop offset="1" stopColor="#e89a78" /></linearGradient>
        <linearGradient id="ds-der" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a98" /><stop offset="1" stopColor="#c0506a" /></linearGradient>
        <linearGradient id="ds-amb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#c8404a', '#2a7ab8', aire)} /><stop offset="1" stopColor={mix('#ff9a4a', '#a8e8ff', aire)} /></linearGradient>
        <filter id="ds-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <rect x={-600} y={-400} width={2280} height={2900} fill="url(#ds-amb)" />
      {/* calor / aire */}
      {aire < 0.5 && Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-40 + i * 190},${y0 - 30 - ((f * 1.5 + i * 23) % 60)} q26,-26 0,-52 q-26,-26 0,-52`} stroke="#fff0a0" strokeWidth={11} fill="none" opacity={0.75} strokeLinecap="round" />)}
      {aire >= 0.5 && Array.from({ length: 5 }).map((_, i) => { const x = ((f * 12 + i * 330) % 1700) - 300; return <g key={i} transform={`translate(${x},${880 + (i % 3) * 66})`}><path d="M-120,0 Q-60,-34 0,0 T110,0 M84,-28 L118,0 L84,28" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /><path d="M-120,0 Q-60,-34 0,0 T110,0 M84,-28 L118,0 L84,28" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      {/* tela tejida */}
      <path d={onda(yt - 90, 14 + aire * 22, f / 14) + ` L1700,${yt} ` + Array.from({ length: 40 }).map((_, i) => `L${1606 - i * 54},${yt + Math.sin((39 - i) * 0.8 + f / 14) * (14 + aire * 22)}`).join(' ') + ' Z'} fill={tela} {...P} strokeWidth={8} />
      {Array.from({ length: 40 }).map((_, i) => { const a = 14 + aire * 22, yy = yt + Math.sin(i * 0.8 + f / 14) * a; return <g key={i}><path d={`M${-494 + i * 54},${yy - 78} q24,34 0,66`} stroke={mix(tela, '#000', 0.35)} strokeWidth={8} fill="none" /><path d={`M${-476 + i * 54},${yy - 72} q-20,28 0,54`} stroke={mix(tela, '#fff', 0.4)} strokeWidth={6} fill="none" /></g>; })}
      {/* piel */}
      <rect x={-600} y={y0} width={2280} height={1300} fill="url(#ds-der)" />
      <path d={onda(y0, 8) + ` L1700,${y0 + 130} ` + Array.from({ length: 40 }).map((_, i) => `L${1606 - i * 54},${y0 + 130 + Math.sin(i * 1.3) * 22}`).join(' ') + ' Z'} fill="url(#ds-epi)" {...P} strokeWidth={8} />
      {Array.from({ length: 60 }).map((_, i) => <ellipse key={'c' + i} cx={-480 + (i % 30) * 70 + (i >= 30 ? 35 : 0)} cy={y0 + 42 + (i >= 30 ? 44 : 0)} rx={28} ry={16} fill="#ffc8a0" stroke="#c87858" strokeWidth={3} />)}
      {/* glándulas sudoríparas y vasos */}
      <path d={`M-600,${y0 + 480} Q200,${y0 + 400} 640,${y0 + 480} T1700,${y0 + 450}`} stroke={INK} strokeWidth={48} fill="none" /><path d={`M-600,${y0 + 480} Q200,${y0 + 400} 640,${y0 + 480} T1700,${y0 + 450}`} stroke="#e8303a" strokeWidth={34} fill="none" />
      {[190, 540, 890].map((x, k) => <g key={x}>
        <path d={`M${x},${y0} q18,50 0,100 t0,100`} stroke={INK} strokeWidth={26} fill="none" /><path d={`M${x},${y0} q18,50 0,100 t0,100`} stroke="#8ad8ff" strokeWidth={14} fill="none" />
        <path d={`M${x},${y0 + 200} c-90,10 -80,80 0,70 c90,-10 90,70 0,70 c-80,0 -80,60 0,56`} stroke={INK} strokeWidth={44} fill="none" strokeLinecap="round" /><path d={`M${x},${y0 + 200} c-90,10 -80,80 0,70 c90,-10 90,70 0,70 c-80,0 -80,60 0,56`} stroke="#6ec0f0" strokeWidth={30} fill="none" strokeLinecap="round" />
        <Carita x={x} y={y0 + 290} k={1.1} ojos={humedad > 0.5 ? 'susto' : 'feliz'} boca={humedad > 0.5 ? 'o' : 'sonrisa'} piel="#6ec0f0" />
        {humedad > 0.3 && <Gota x={x} y={y0 - 14 - ((f * 1.6 + k * 20) % 50)} s={1.6} />}
      </g>)}
      {/* sudor en la superficie */}
      {Array.from({ length: Math.round(humedad * 14) }).map((_, i) => <g key={'s' + i}><ellipse cx={40 + i * 78} cy={y0 - 6} rx={34 + rnd(i) * 14} ry={(16 + rnd(i + 3) * 10) * (0.5 + humedad / 2)} fill="#8ad8ff" stroke={INK} strokeWidth={5} /><ellipse cx={30 + i * 78} cy={y0 - 14} rx={10} ry={5} fill="#fff" /></g>)}
      {/* vapor que escapa */}
      {aire > 0.5 && Array.from({ length: 6 }).map((_, i) => { const p = ((f / 34 + i / 6) % 1); return <circle key={'v' + i} cx={120 + i * 170 + p * 60} cy={y0 - 40 - p * 520} r={16 + p * 30} fill="#fff" opacity={0.55 * (1 - p)} />; })}
      {Array.from({ length: hongos }).map((_, i) => <Hongo key={'h' + i} x={200 + i * 230} y={y0 - 50} s={0.62} seed={i * 1.7} />)}
    </g>
  );
};

const Tarj: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={-176} width={400} height={390} rx={50} fill="#000" opacity={0.25} /><rect x={-200} y={-190} width={400} height={390} rx={50} fill={c} {...P} strokeWidth={8} /><rect x={-176} y={-170} width={352} height={24} rx={12} fill="#fff" opacity={0.6} />{children}
  </g>
);

/** Fábrica de nadadores con chimenea, banda y focos. calor 0-1 */
const Fabrica: React.FC<{ calor: number; ritmo?: number }> = ({ calor, ritmo = 1 }) => {
  const f = useCurrentFrame();
  const c = mix('#3f8ad0', '#d84a3a', calor);
  return (
    <g>
      <ellipse cx={540} cy={1500} rx={620} ry={50} fill="#000" opacity={0.3} />
      {[250, 420].map((x, i) => <g key={x}><rect x={x} y={620 + i * 50} width={90} height={300} fill={mix(c, '#000', 0.25)} {...P} /><rect x={x - 12} y={600 + i * 50} width={114} height={36} rx={10} fill="#fff4e0" {...P} />{[0, 1, 2].map((k) => { const p = ((f / 40 + k / 3 + i * 0.2) % 1); return <circle key={k} cx={x + 45 + p * 50} cy={590 + i * 50 - p * 120} r={18 + p * 34} fill={calor > 0.5 ? '#ffb090' : '#e0f6ff'} opacity={0.7 * (1 - p)} />; })}</g>)}
      <path d="M120,900 L120,1420 L960,1420 L960,900 L820,790 L820,900 L680,790 L680,900 L540,790 L540,900 Z" fill={c} {...P} strokeWidth={8} />
      <path d="M140,920 L170,920 L170,1400 L140,1400 Z" fill="#fff" opacity={0.3} />
      {[610, 760, 890].map((x) => <rect key={x} x={x - 46} y={960} width={92} height={92} rx={14} fill={Math.floor(f / 8 + x) % 2 ? '#fff6a0' : '#ffe060'} {...P} />)}
      <g transform="translate(330,1040)"><Ojitos sep={74} r={48} tipo={calor > 0.5 ? 'susto' : 'feliz'} piel={c} /><Boquita y={82} tipo={calor > 0.5 ? 'triste' : 'grande'} w={40} /></g>
      {calor > 0.5 && [0, 1, 2].map((k) => <Gota key={k} x={170 + k * 160} y={930 + ((f * 5 + k * 50) % 220)} s={2} />)}
      {/* banda */}
      <rect x={-200} y={1330} width={1500} height={70} rx={34} fill="#3a3a4c" {...P} strokeWidth={8} />
      {Array.from({ length: 13 }).map((_, i) => <circle key={i} cx={-150 + i * 116} cy={1365} r={22} fill="#8a98ac" stroke={INK} strokeWidth={5} />)}
      {Array.from({ length: Math.round(3 + ritmo * 3) }).map((_, i, a) => { const paso = 1500 / a.length; return <Nadador key={i} x={-200 + ((f * (3 + ritmo * 5) + i * paso) % 1500)} y={1262} s={0.72} seed={i} ojos={calor > 0.5 ? 'sueño' : 'feliz'} boca={calor > 0.5 ? 'plana' : 'grande'} gorro={['#ff5aa0', '#ffd23f', '#7ed957'][i % 3]} />; })}
    </g>
  );
};

const Termo: React.FC<{ x: number; y: number; s?: number; v: number; frio?: boolean }> = ({ x, y, s = 1, v, frio = false }) => {
  const c = frio ? '#3f9ae8' : '#e8303a';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-40} y={-240} width={80} height={330} rx={40} fill="#f8fcff" {...P} strokeWidth={8} /><rect x={-17} y={80 - v * 290} width={34} height={v * 290 + 40} rx={16} fill={c} /><circle cy={130} r={74} fill={c} {...P} strokeWidth={8} /><ellipse cx={-26} cy={100} rx={16} ry={11} fill="#fff" opacity={0.7} />
      {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={40} x2={66} y1={-190 + k * 52} y2={-190 + k * 52} stroke={INK} strokeWidth={6} />)}<Ojitos y={126} sep={26} r={16} tipo={frio ? 'feliz' : 'susto'} piel={c} /><Boquita y={158} w={14} tipo={frio ? 'sonrisa' : 'o'} />
    </g>
  );
};

const Ventilador: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-20,120 L-20,300 M20,120 L20,300" stroke={INK} strokeWidth={14} /><rect x={-20} y={120} width={40} height={190} fill="#8a98ac" {...P} /><ellipse cy={320} rx={130} ry={34} fill="#5a6880" {...P} />
      <circle r={160} fill="#dff4ff" fillOpacity={0.45} {...P} strokeWidth={10} /><g transform={`rotate(${f * 31})`}>{[0, 120, 240].map((r) => <path key={r} d="M0,0 Q70,-40 60,-126 Q0,-150 -20,-90 Z" fill="#3fb8a8" {...P} transform={`rotate(${r})`} />)}</g>
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 46} y1={Math.sin(i * 0.785) * 46} x2={Math.cos(i * 0.785) * 156} y2={Math.sin(i * 0.785) * 156} stroke={INK} strokeWidth={4} opacity={0.6} />)}<circle r={42} fill="#ffd23f" {...P} /><Ojitos y={-4} sep={14} r={10} tipo="feliz" piel="#ffd23f" />
    </g>
  );
};

/** Bota en corte con un pie sudado adentro */
const BotaPie: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <ellipse cx={560} cy={1500} rx={460} ry={46} fill="#000" opacity={0.35} />
      <path d="M260,560 L620,560 L620,1070 Q820,1090 940,1220 Q990,1300 970,1400 L250,1400 Q230,980 260,560 Z" fill="#8a5a30" {...P} strokeWidth={10} />
      <path d="M306,600 L574,600 L574,1110 Q780,1130 890,1240 Q930,1300 920,1350 L298,1350 Q282,980 306,600 Z" fill="#4a2a18" {...P} />
      <rect x={236} y={1392} width={750} height={74} rx={24} fill="#2a1c18" {...P} strokeWidth={8} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={260 + i * 80} y={1452} width={46} height={30} rx={8} fill="#2a1c18" {...P} strokeWidth={5} />)}
      <rect x={236} y={530} width={410} height={66} rx={30} fill="#d8b080" {...P} strokeWidth={8} />
      {/* pie */}
      <path d="M356,600 L524,600 L530,1130 Q540,1180 700,1200 Q840,1220 860,1290 Q866,1336 820,1338 L400,1338 Q330,1330 340,1240 Q366,980 356,600 Z" fill={MEMO.piel} {...P} strokeWidth={8} />
      <path d="M384,640 Q390,980 372,1230" stroke="#fff" strokeWidth={16} fill="none" opacity={0.4} strokeLinecap="round" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${836 - k * 34},${1238 - k * 10} q-22,22 -10,46`} stroke={MEMO.pielS} strokeWidth={8} fill="none" />)}
      <g transform="translate(500,1240)"><Ojitos sep={40} r={27} tipo="susto" piel={MEMO.piel} /><Boquita y={52} tipo="triste" w={24} /></g>
      {[0, 1, 2, 3, 4].map((k) => <Gota key={k} x={350 + (k % 2) * 180 + k * 10} y={680 + ((f * 6 + k * 120) % 480)} s={1.9} />)}
      {[0, 1, 2].map((k) => <path key={'v' + k} d={`M${350 + k * 90},${520 - ((f * 2 + k * 20) % 40)} q26,-26 0,-46 q-26,-20 0,-40`} stroke="#d8f07a" strokeWidth={14} fill="none" opacity={0.85} strokeLinecap="round" />)}
    </g>
  );
};

const Puerta: React.FC<{ cierra: number }> = ({ cierra }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#34467c" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-300} width={70} height={2000} fill="#3c508c" />)}
      <rect x={-400} y={1560} width={1880} height={900} fill="#6a4030" {...P} />
      <rect x={170} y={470} width={740} height={1110} rx={12} fill="#f0dcc0" {...P} strokeWidth={9} /><rect x={220} y={520} width={640} height={1050} fill="#b0683a" {...P} strokeWidth={8} />
      <rect x={236} y={536} width={22} height={1016} fill="#fff" opacity={0.2} />
      {[[290, 590], [570, 590]].map(([x, y]) => <rect key={x} x={x} y={y} width={220} height={340} rx={16} fill="#9a5628" {...P} />)}{[[290, 1160], [570, 1160]].map(([x, y]) => <rect key={x} x={x} y={y} width={220} height={350} rx={16} fill="#9a5628" {...P} />)}
      <circle cx={790} cy={1060} r={44} fill="#ffd23f" {...P} strokeWidth={7} /><ellipse cx={776} cy={1044} rx={14} ry={9} fill="#fff" />
      {/* pasador con carita */}
      <g transform="translate(700,990)"><rect x={-130} y={-48} width={210} height={96} rx={20} fill="#c8d0e0" {...P} strokeWidth={8} /><rect x={-90 + cierra * 130} y={-20} width={220} height={40} rx={18} fill="#8a98ac" {...P} strokeWidth={7} /><circle cx={-50 + cierra * 130} cy={-32} r={18} fill="#e8453a" {...P} strokeWidth={5} /><rect x={150} y={-48} width={60} height={96} rx={14} fill="#c8d0e0" {...P} strokeWidth={8} /></g>
      <g transform={`translate(400,${1040 + Math.sin(f / 4) * 4})`}><path d="M-110,-70 L110,-70 L110,70 L-110,70 Z" fill="#fff7ea" {...P} /><path d="M-80,-70 L0,-150 L80,-70" stroke={INK} strokeWidth={6} fill="none" /><Ojitos y={-10} sep={30} r={18} tipo="cerrados" piel="#fff7ea" /><Boquita y={28} w={16} tipo="plana" /></g>
    </g>
  );
};

const Cama: React.FC<{ children?: React.ReactNode; c?: string; hora?: number; cy?: number }> = ({ children, c = '#7a5ad0', hora = 2, cy = 1260 }) => <Recamara hora={hora} camaY={1300}>{children}<Cobija y={cy} c={c} /></Recamara>;

// =============== planos ===============
const P1: React.FC = () => { // ¿Es mejor dormir sin calzones? (el calzón sale volando hacia la cámara)
  const f = useCurrentFrame();
  const k = ip(f, [14, 54], [0, 1]);
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60], [1000, 960])} s={ip(f, [0, 60], [1.05, 1.18])}>
        <Cama><Persona r={MEMO_P} x={540} y={1060} s={0.92} mov={salto(f, 8, 70)} cabeza={{ boca: f < 14 ? 'sonrisa' : 'grande', cejas: 'picaro', mira: [0.6, -0.5] }} brazoI={{ e: [-230, 200], m: [-200, 330] }} brazoD={{ e: [270, -20], m: [250, -200 - 20 * Math.sin(f / 3)], mano: 'abierta' }} /></Cama>
      </Cam>
      <Boxer x={ip(f, [8, 54], [800, 560])} y={1000 - Math.sin(k * Math.PI) * 330 + k * 130} s={0.6 + k * k * 1.9} r={k * 372} flojo={0.8} ojos={k > 0.5 ? 'susto' : 'feliz'} boca={k > 0.5 ? 'o' : 'grande'} />
    </Stage>
  );
};
const P2: React.FC = () => { // Para tu zona íntima puede ser un descanso…
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 85], [1.0, 1.1])}><Playa horizonte={1060}>
        <path d="M-90,980 Q540,1500 1170,980" stroke={INK} strokeWidth={26} fill="none" /><path d="M120,1130 Q540,1480 960,1130 Q900,1360 540,1390 Q180,1360 120,1130 Z" fill="#ffd23f" {...P} strokeWidth={8} />{[260, 400, 540, 680, 820].map((x) => <path key={x} d={`M${x},1200 L${x + (540 - x) * 0.1},1376`} stroke="#e8703a" strokeWidth={18} />)}
        <Boxer x={540} y={1120} s={1.25} r={-6 + Math.sin(f / 12) * 5} lentes boca="grande" />
        <g transform="translate(850,1010) rotate(12)"><path d="M-50,-60 L50,-60 L30,60 L-30,60 Z" fill="#7ed957" {...P} /><path d="M10,-60 L40,-140" stroke="#e8453a" strokeWidth={12} /><circle cx={-40} cy={-66} r={26} fill="#ff9a3a" {...P} strokeWidth={5} /></g>
      </Playa></Cam>
    </Stage>
  );
};
const P3: React.FC = () => { // pero no es magia.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <path d="M300,1260 L780,1260 L720,1560 L360,1560 Z" fill="#2a2a3c" {...P} strokeWidth={8} /><ellipse cx={540} cy={1260} rx={300} ry={50} fill="#1a1a28" {...P} strokeWidth={8} /><rect x={350} y={1330} width={380} height={50} fill="#e8453a" {...P} />
      <Boxer x={540} y={1010 - 20 * pop(f, 2)} s={1.35} ojos="normal" boca="plana" /><g transform={`translate(880,900) rotate(${30 + Math.sin(f / 3) * 14})`}><rect x={-12} y={-150} width={24} height={300} rx={10} fill={INK} /><rect x={-12} y={-150} width={24} height={54} rx={10} fill="#fff" stroke={INK} strokeWidth={5} /></g>
      {Array.from({ length: 9 }).map((_, i) => <path key={i} transform={`translate(${160 + rnd(i) * 760},${620 + rnd(i + 5) * 500}) scale(${0.6 + 0.4 * Math.sin(f / 4 + i)})`} d="M0,-34 L9,-9 L34,0 L9,9 L0,34 L-9,9 L-34,0 L-9,-9 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />)}
      <Tache x={540} y={1010} s={3.2 * pop(f, 14)} />
    </LaminaDoc>
  );
};
const P4: React.FC = () => { // Piénsalo:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={990} s={1.25}><Cama><Persona r={MEMO_P} x={540} y={1090} s={1} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.7, -0.7] }} {...pose('piensa', f)} /></Cama></Cam><g transform={`translate(860,690) scale(${pop(f, 3)})`}><circle r={86} fill="#ffe66a" {...P} /><rect x={-32} y={72} width={64} height={48} rx={10} fill="#c8ccd8" {...P} /><Ojitos sep={26} r={16} tipo="feliz" piel="#ffe66a" /></g></Stage>;
};
const P5: React.FC = () => { // todo el día va encerrada,
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <rect width={1080} height={1920} fill="#5a6478" />{Array.from({ length: 12 }).map((_, r) => Array.from({ length: 7 }).map((_, c) => <rect key={r + '-' + c} x={-80 + c * 200 + (r % 2) * 100} y={r * 130} width={190} height={120} rx={8} fill="#667288" stroke="#4a5468" strokeWidth={5} />))}<rect y={1480} width={1080} height={460} fill="#3a4254" {...P} />
      <Boxer x={540} y={1190} s={1.5} ojos="susto" boca="triste" suda flojo={0} />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={90 + i * 172} y={480} width={40} height={1090} rx={16} fill="#8a98ac" {...P} strokeWidth={8} /><rect x={98 + i * 172} y={490} width={10} height={1070} fill="#fff" opacity={0.5} /></g>)}<rect x={40} y={850} width={1000} height={36} rx={14} fill="#8a98ac" {...P} />
      <Reloj x={800} y={680} r={130} hora={(f * 0.45) % 12} ojos="sueño" />
    </Stage>
  );
};
const P6: React.FC = () => { // como un pie dentro de una bota.
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><Cam cx={ip(f, [0, 55], [560, 560])} cy={1000} s={ip(f, [0, 55], [0.95, 1.05])}><BotaPie /></Cam></LaminaDoc>;
};
const P7: React.FC = () => { // Calor,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={1.0}><PielTela humedad={0.2} aire={0} /></Cam><Termo x={870} y={1330} s={1.05 * pop(f, 0)} v={ip(f, [2, 20], [0.3, 1])} /></Stage>;
};
const P8: React.FC = () => { // sudor y cero ventilación.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.0, 1.15])}><PielTela humedad={ip(f, [0, 30], [0.2, 1])} aire={0} /></Cam>
      <Callout x={540} y={1090} tx={620} ty={620} t="Sudor atrapado" o={lin(f, [4, 10], [0, 1])} s={1.15} />
      <Callout x={540} y={1430} tx={440} ty={1610} t="Glándula" o={lin(f, [14, 22], [0, 1])} s={1.05} />
      <g transform={`translate(240,700) scale(${0.7 * pop(f, 24)})`}><Ventilador x={0} y={0} s={0.8} /><Tache x={0} y={0} s={2.4} /></g>
    </Stage>
  );
};
const P9: React.FC = () => { // Y a los hongos eso les encanta:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 66], [540, 560])} cy={1060} s={ip(f, [0, 66], [1.35, 1.1])}><PielTela humedad={1} aire={0} hongos={4} /></Cam><Callout x={330} y={1060} tx={420} ty={620} t="Hongos" o={lin(f, [6, 14], [0, 1])} s={1.25} /></Stage>;
};
const P10: React.FC = () => { // lo calientito y húmedo es su balneario.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 84], [1.0, 1.1])}><Playa horizonte={900}>
        <ellipse cx={540} cy={1420} rx={600} ry={280} fill="#fff4e0" {...P} strokeWidth={10} /><ellipse cx={540} cy={1410} rx={550} ry={242} fill="#3fc8d8" {...P} strokeWidth={8} />
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${120 + i * 120},${1330 + (i % 3) * 90 + Math.sin(f / 7 + i) * 6} q30,-22 60,0 t60,0`} stroke="#d0fbff" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        <Hongo x={280} y={1310} s={1.15} flota lentes /><Hongo x={790} y={1330} s={1.05} flota c="#c8f078" seed={2} /><Hongo x={540} y={1470} s={1.2} flota c="#ffb878" seed={4} lentes />
        {[0, 1, 2, 3, 4].map((k) => { const p = ((f / 44 + k / 5) % 1); return <circle key={k} cx={160 + k * 190} cy={1200 - p * 420} r={30 + p * 50} fill="#fff" opacity={0.35 * (1 - p)} />; })}
        <g transform="translate(900,1000)"><path d="M0,0 L0,260" stroke={INK} strokeWidth={18} /><path d="M-210,20 Q0,-240 210,20 Q105,-20 0,20 Q-105,-20 -210,20 Z" fill="#e8453a" {...P} strokeWidth={8} /><path d="M-70,2 Q-50,-140 0,-110 Q50,-140 70,2 Q30,0 0,20 Q-30,0 -70,2 Z" fill="#fff" {...P} /></g>
      </Playa></Cam>
      <Termo x={150} y={820} s={0.8} v={0.9} />
    </Stage>
  );
};
const P11: React.FC = () => { // Por eso, de noche,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 42], [1.0, 1.15])}><Cama><Persona r={MEMO_P} x={540} y={1090} s={0.92} cabeza={{ dormido: true, boca: 'sonrisa' }} /></Cama></Cam><Zzz x={760} y={740} s={1.3} /></Stage>;
};
const P12: React.FC = () => { // la ropa floja deja pasar el aire
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 58], [1.0, 1.08])}><PielTela humedad={ip(f, [0, 58], [0.9, 0.5], L)} aire={ip(f, [0, 22], [0, 1])} tela="#5a9ae0" /></Cam>
      <Callout x={740} y={740} tx={600} ty={560} t="Tela floja" o={lin(f, [8, 16], [0, 1])} s={1.15} /></Stage>
  );
};
const P13: React.FC = () => { // y la piel se seca.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}><Cam cx={540} cy={1100} s={ip(f, [0, 40], [1.15, 1.3])}><PielTela humedad={ip(f, [0, 26], [0.5, 0], L)} aire={1} tela="#5a9ae0" />
      <Hongo x={300 - f * 9} y={1060} s={0.6} ojos="susto" boca="o" /></Cam><Palomita x={860} y={700} s={1.3 * pop(f, 18)} /></Stage>
  );
};
const P14: React.FC = () => { // En ellas, puede ayudar
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 36], [1.05, 1.15])}><Bano lavaboY={1460}><Persona r={MARI} x={500} y={1090} s={1.0} mov={rebote(f, 0.5, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('pulgar', f)} /></Bano></Cam></Stage>;
};
const P15: React.FC = () => { // si los hongos vuelven seguido.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={1060} s={1.0}><PielTela humedad={0.6} aire={0} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${ip(f, [i * 5, 26 + i * 5], [1300 + i * 200, 240 + i * 300])},0)`}><Hongo x={0} y={1040} s={0.85} seed={i} c={['#f0e078', '#c8f078', '#ffb878'][i]} /><g transform="translate(110,1060)"><rect x={-44} y={-50} width={88} height={96} rx={12} fill="#3fb8a8" {...P} /><path d="M-18,-50 L-18,-74 L18,-74 L18,-50" stroke={INK} strokeWidth={9} fill="none" /></g></g>)}</Cam>
      <g transform={`translate(540,700) rotate(${f * 6})`}><path d="M-90,0 A90,90 0 1,1 0,90" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M-90,0 A90,90 0 1,1 0,90" fill="none" stroke="#ffd23f" strokeWidth={28} strokeLinecap="round" /><path d="M-20,50 L-20,130 L-84,90 Z" fill="#ffd23f" {...P} /></g>
    </Stage>
  );
};
const P16: React.FC = () => { // Ojo:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={960} s={ip(f, [0, 18], [1.2, 1.5])}><Consultorio><Persona r={LUPE} x={540} y={1130} s={1.05} cabeza={{ boca: 'plana', cejas: 'arriba' }} brazoD={{ e: [250, 100], m: [220, -110], mano: 'señala' }} /></Consultorio></Cam></Stage>;
};
const Casa: React.FC<{ dentro: number }> = ({ dentro }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="ds-cz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a8ad8" /><stop offset="1" stopColor="#c8f0ff" /></linearGradient></defs>
      <rect x={-500} y={-400} width={2080} height={2800} fill="url(#ds-cz)" /><path d="M-500,1420 Q540,1340 1580,1420 L1580,2400 L-500,2400 Z" fill="#5ab868" {...P} />
      <path d="M170,860 L170,1460 L910,1460 L910,860 Z" fill={dentro ? '#ffe0ea' : '#ffd0a8'} {...P} strokeWidth={10} /><path d="M100,880 L540,540 L980,880 Z" fill="#e8453a" {...P} strokeWidth={10} />{[0, 1, 2].map((k) => <path key={k} d={`M${240 + k * 40},${830 - k * 70} L${840 - k * 40},${830 - k * 70}`} stroke="#b82a28" strokeWidth={10} />)}
      {!dentro && <g><rect x={450} y={1160} width={180} height={300} rx={90} fill="#8a4a2a" {...P} strokeWidth={8} /><circle cx={600} cy={1320} r={12} fill="#ffd23f" />{[290, 790].map((x) => <rect key={x} x={x - 74} y={960} width={148} height={150} rx={16} fill="#8ad8ff" {...P} strokeWidth={8} />)}<g transform="translate(540,1000)"><Ojitos sep={44} r={26} tipo="feliz" piel="#ffd0a8" /><Boquita y={50} tipo="grande" w={26} /></g></g>}
      {dentro > 0 && <g>{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M180,${960 + i * 110} L900,${960 + i * 110}`} stroke="#ffb8cc" strokeWidth={10} />)}
        {[300, 540, 780].map((x, i) => <g key={x}><Bacilo x={x} y={1230} s={1.15} c={['#7ed957', '#5ac8e8', '#ff9ac0'][i]} baila={1} seed={i} boca="grande" /><g transform={`translate(${x + 86},1230) rotate(${Math.sin(f / 3 + i) * 24})`}><rect x={-8} y={-130} width={16} height={220} rx={7} fill="#c88a50" {...P} strokeWidth={5} /><path d="M-40,86 L40,86 L54,170 L-54,170 Z" fill="#ffd23f" {...P} /></g></g>)}
        {Array.from({ length: 8 }).map((_, i) => <path key={'e' + i} transform={`translate(${230 + rnd(i) * 620},${920 + rnd(i + 3) * 460}) scale(${0.3 + 0.7 * Math.abs(Math.sin(f / 6 + i))})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff" stroke={INK} strokeWidth={3} />)}</g>}
    </g>
  );
};
const P17: React.FC = () => { // lo que se ventila es la piel de afuera.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 70], [0.95, 1.03])}><Casa dentro={0} /></Cam><Ventilador x={180} y={1290} s={0.85} />{[0, 1, 2].map((k) => <path key={k} d={`M${330 + ((f * 9 + k * 60) % 180)},${1180 + k * 80} q50,-30 100,0 t100,0`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />)}<Callout x={760} y={1160} tx={660} ty={1610} t="Afuera: la piel" o={lin(f, [10, 18], [0, 1])} s={1.15} /></Stage>;
};
const P18: React.FC = () => { // Lo de adentro se limpia solito.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 60], [1000, 1010])} s={ip(f, [0, 60], [0.95, 1.04])}><Casa dentro={1} /></Cam><Callout x={540} y={1180} tx={440} ty={1610} t="Flora protectora" o={lin(f, [10, 18], [0, 1])} s={1.15} /></Stage>;
};
const P19: React.FC = () => { // En ellos, los testículos son una fábrica
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><Cam cx={540} cy={1050} s={ip(f, [0, 68], [0.95, 1.05])}><Fabrica calor={1} ritmo={0.1} /></Cam></LaminaDoc>;
};
const P20: React.FC = () => { // que trabaja mejor en fresco.
  const f = useCurrentFrame();
  const k = ip(f, [4, 26], [1, 0]);
  return <LaminaDoc tono="petroleo"><Cam cx={540} cy={1050} s={1.0}><Fabrica calor={k} ritmo={1 - k} /></Cam><Termo x={870} y={740} s={0.75} v={0.3 + k * 0.6} frio={k < 0.5} /><Cifra x={540} y={1600} texto="−2 a −4 °C" s={0.55 * pop(f, 18)} /></LaminaDoc>;
};
const P21: React.FC = () => { // En un estudio con más de seiscientos hombres,
  const f = useCurrentFrame();
  const rs = [REPARTO.memo, REPARTO.tono, REPARTO.beto, REPARTO.kevin, REPARTO.leo, REPARTO.oficinista, REPARTO.diego];
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={1060} s={1.0}><Laboratorio mesa={false}>
        {[0, 1, 2].map((fila) => Array.from({ length: 4 }).map((_, i) => <g key={fila + '-' + i} transform={`translate(${130 + i * 270 + (fila % 2) * 60},${1130 + fila * 210}) scale(${pop(f, fila * 6 + i * 3) * 0.52})`}><Persona r={rs[(fila * 4 + i) % 7]} x={0} y={0} s={1} cabeza={{ boca: 'sonrisa' }} /></g>))}
      </Laboratorio></Cam>
      <Cifra x={540} y={790} texto={`${Math.round(ip(f, [6, 50], [0, 656], L))}`} s={1.1} />
    </Stage>
  );
};
const P22: React.FC = () => { // los de bóxer flojo tenían
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cielito />
      <path d="M-60,720 Q540,820 1140,720" stroke={INK} strokeWidth={14} fill="none" />
      {[[300, 1], [790, 0]].map(([x, a]) => <g key={x} transform={`rotate(${Math.sin(f / 9 + x) * 4},${x},770)`}>{a ? <Boxer x={x} y={960} s={1.35} flojo={1} c="#3f8ae0" boca="grande" /> : <Trusa x={x} y={940} s={1.35} />}{[-110, 110].map((d) => <rect key={d} x={(x as number) + d - 12} y={740} width={24} height={80} rx={8} fill="#e8b078" {...P} strokeWidth={5} />)}</g>)}
      <Callout x={300} y={1080} tx={200} ty={1330} t="Flojo" o={lin(f, [4, 10], [0, 1])} s={1.3} /><Callout x={790} y={1040} tx={740} ty={1330} t="Ajustado" o={lin(f, [12, 18], [0, 1])} s={1.3} />
      <Palomita x={440} y={1190} s={1.1 * pop(f, 14)} />
    </Stage>
  );
};
const Cielito: React.FC = () => {
  const f = useCurrentFrame();
  return <g><rect width={1080} height={1920} fill="#5ab8f0" /><rect y={900} width={1080} height={700} fill="#a8e0ff" opacity={0.6} /><circle cx={900} cy={560} r={90} fill="#ffe060" {...P} />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${((f * 1.5 + k * 460) % 1500) - 200},${620 + k * 130})`}><path d="M-110,24 Q-120,-40 -60,-36 Q-30,-80 30,-54 Q100,-60 110,24 Z" fill="#fff" stroke={INK} strokeWidth={5} /></g>)}<path d="M0,1440 Q540,1360 1080,1440 L1080,1920 L0,1920 Z" fill="#5ab868" {...P} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${40 + i * 92},${1560 + (i % 3) * 60} l-12,-34 M${40 + i * 92},${1560 + (i % 3) * 60} l12,-34`} stroke="#3a9048" strokeWidth={8} strokeLinecap="round" />)}</g>;
};
const P23: React.FC = () => { // veinticinco por ciento más concentración de espermatozoides.
  const f = useCurrentFrame();
  const h1 = ip(f, [0, 18], [0, 480]), h2 = ip(f, [6, 44], [0, 600]);
  return (
    <LaminaDoc tono="petroleo">
      <path d="M120,640 L120,1440 L980,1440" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />{[1, 2, 3, 4].map((k) => <line key={k} x1={120} x2={980} y1={1440 - k * 160} y2={1440 - k * 160} stroke="#fff" strokeWidth={4} opacity={0.25} />)}
      {[[310, h1, '#7a5ad0'], [700, h2, '#3f8ae0']].map(([x, h, c], i) => <g key={i}><rect x={(x as number) - 130} y={1440 - (h as number)} width={260} height={h as number} rx={20} fill={c as string} {...P} strokeWidth={8} /><rect x={(x as number) - 110} y={1450 - (h as number)} width={24} height={Math.max(0, (h as number) - 30)} rx={10} fill="#fff" opacity={0.35} />
        {Array.from({ length: i ? 10 : 8 }).map((_, k) => { const yy = 1390 - Math.floor(k / 2) * 112; return yy > 1470 - (h as number) ? <Nadador key={k} x={(x as number) - 30 + (k % 2) * 112} y={yy} s={0.36} seed={k} ojos="feliz" /> : null; })}</g>)}
      <Trusa x={310} y={1540} s={0.55} /><Boxer x={700} y={1540} s={0.5} c="#3f8ae0" flojo={1} />
      <Cifra x={700} y={770} texto="+25 %" s={0.62 * pop(f, 20)} />
      <Callout x={740} y={1050} tx={440} ty={690} t="Concentración" o={lin(f, [36, 46], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};
const P24: React.FC = () => { // Pero ojo:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={980} s={ip(f, [0, 20], [1.15, 1.3])}><SalaJuntas><Persona r={LUPE} x={540} y={1100} s={1.05} mov={salto(f, 4, 50)} cabeza={{ boca: 'plana', cejas: 'picaro' }} {...pose('señala', f)} brazoD={{ e: [250, 100], m: [210, -120], mano: 'señala' }} /></SalaJuntas></Cam></Stage>;
};
const P25: React.FC = () => { // eso no prueba que dormir sin nada
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <g transform={`rotate(${Math.sin(f / 9) * 4},540,760)`}><rect x={150} y={746} width={780} height={30} rx={14} fill="#c8a050" {...P} />{[190, 890].map((x) => <g key={x}><path d={`M${x},770 L${x - 120},1010 M${x},770 L${x + 120},1010`} stroke={INK} strokeWidth={7} /><path d={`M${x - 150},1010 L${x + 150},1010 Q${x + 110},1090 ${x},1090 Q${x - 110},1090 ${x - 150},1010 Z`} fill="#ffd23f" {...P} strokeWidth={7} /></g>)}<Boxer x={250} y={930} s={0.55} c="#3f8ae0" flojo={1} /><Nadador x={870} y={950} s={0.85} ojos="normal" /></g>
      <path d="M520,770 L560,770 L590,1480 L490,1480 Z" fill="#c8a050" {...P} strokeWidth={7} /><rect x={330} y={1470} width={420} height={60} rx={24} fill="#a88030" {...P} strokeWidth={7} />
      <text x={540} y={1290} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={360} fill="#ffd23f" stroke={INK} strokeWidth={30} paintOrder="stroke" transform={`translate(540,1200) scale(${pop(f, 10)}) translate(-540,-1200)`}>?</text>
    </LaminaDoc>
  );
};
const P26: React.FC = () => { // te haga más fértil.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}><Cielito />
      <path d={`M400,1080 Q${180 + Math.sin(f / 4) * 40},1300 ${220 + Math.sin(f / 5) * 40},1620 L${860 + Math.sin(f / 5) * 40},1620 Q${900 + Math.sin(f / 4) * 40},1300 680,1080 Z`} fill="#e8303a" {...P} strokeWidth={8} />
      <Persona r={MEMO_P} x={540} y={1130} s={1.05} cabeza={{ boca: f < 24 ? 'grande' : 'ondulada', cejas: f < 24 ? 'arriba' : 'preocupado' }} {...pose('jarras', f)} />
      <path d="M540,1210 l70,50 l-24,86 h-92 l-24,-86 Z" fill="#ffd23f" {...P} /><Nadador x={556} y={1290} s={0.42} ojos="feliz" /><Tache x={540} y={1320} s={2.6 * pop(f, 24)} /></Stage>
  );
};
const P27: React.FC = () => { // ¿No te acomoda?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.15}><Cama><Persona r={MEMO_P} x={540} y={1080} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'preocupado' }} {...pose('encoge', f)} /></Cama></Cam></Stage>;
};
const P28: React.FC = () => { // Usa algodón, flojito y limpio.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Tarj x={290} y={820} s={1.05 * pop(f, 8)} c="#d8f0d0"><path d="M0,40 Q-10,120 20,190 M-60,80 L0,60 L60,90" stroke="#7a5a30" strokeWidth={16} fill="none" strokeLinecap="round" />{[[-60, 0], [60, 0], [0, -60], [0, 20]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={64} fill="#fff" {...P} />)}<circle r={62} fill="#fff" /><Ojitos y={-20} sep={28} r={18} tipo="feliz" piel="#fff" /><Boquita y={16} w={18} /></Tarj>
      <Tarj x={790} y={820} s={1.05 * pop(f, 31)} c="#ffe8c8"><Boxer x={0} y={10} s={0.82} flojo={1.2} c="#3f8ae0" boca="grande" /></Tarj>
      <Tarj x={540} y={1330} s={1.15 * pop(f, 53)} c="#d8f2ff"><rect x={-130} y={-130} width={260} height={290} rx={24} fill="#f4f6fa" {...P} /><circle cy={30} r={96} fill="#8a98ac" {...P} /><circle cy={30} r={74} fill="#5ac8f0" {...P} /><g transform={`rotate(${f * 14},0,30)`}><Boxer x={0} y={30} s={0.32} /></g>{[0, 1, 2, 3].map((k) => <circle key={k} cx={-110 + k * 76} cy={-150 - ((f * 2 + k * 14) % 40)} r={18 + k * 3} fill="#fff" fillOpacity={0.8} stroke={INK} strokeWidth={4} />)}<circle cx={-90} cy={-100} r={12} fill="#e8453a" stroke={INK} strokeWidth={4} /><circle cx={-54} cy={-100} r={12} fill="#7ed957" stroke={INK} strokeWidth={4} /></Tarj>
    </LaminaDoc>
  );
};
const P29: React.FC = () => { // Y nunca te duermas
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.1}><Gimnasio><Persona r={MEMO_G} x={540} y={1100} s={1.05} cabeza={{ boca: 'abierta', cejas: 'cansado', parpado: 0.5, sudor: 1 }} mov={rebote(f, 1, 0.6)} {...pose('jarras', f)} />{[0, 1, 2, 3].map((k) => <Gota key={k} x={420 + k * 80} y={1200 + ((f * 6 + k * 50) % 200)} s={1.6} />)}</Gimnasio><rect x={-200} y={1500} width={1500} height={600} fill="#2a2a3c" {...P} /><rect x={-200} y={1500} width={1500} height={26} fill="#4a4a60" /></Cam></Stage>;
};
const P30: React.FC = () => { // con ropa sudada o mojada.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={1.1}><Cama c="#3f6fae"><Persona r={MEMO_G} x={540} y={1080} s={0.95} cabeza={{ dormido: true, boca: 'abierta', sudor: 1 }} />{[0, 1, 2, 3, 4].map((k) => <Gota key={k} x={400 + k * 70} y={1110 + ((f * 4 + k * 30) % 130)} s={1.5} />)}</Cama><Hongo x={230} y={1240} s={0.62} /><Hongo x={860} y={1240} s={0.62} c="#c8f078" seed={2} /></Cam><Tache x={540} y={1440} s={2.6 * pop(f, 28)} /></Stage>;
};
const P31: React.FC = () => { // Si hay comezón, ardor o mal olor,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Tarj x={290} y={820} s={1.05 * pop(f, 6)} c="#ffe0d8"><circle r={110} fill={MEMO.piel} {...P} /><circle r={66} fill="#ff6a6a" opacity={0.6} />{[-36, 0, 36].map((d) => <path key={d} d={`M${d - 14 + Math.sin(f / 1.5) * 14},-60 q16,60 0,120`} stroke="#c82a3a" strokeWidth={12} fill="none" strokeLinecap="round" />)}</Tarj>
      <Tarj x={790} y={820} s={1.05 * pop(f, 28)} c="#fff0c0"><path d={`M0,-140 Q${90 + Math.sin(f / 3) * 12},-30 80,50 Q70,140 0,140 Q-70,140 -80,50 Q-84,0 -40,-40 Q-24,-70 0,-140 Z`} fill="#ff6a2a" {...P} /><path d="M0,-30 Q50,30 40,80 Q30,130 0,130 Q-36,130 -40,80 Q-40,40 0,-30 Z" fill="#ffd23f" /><Ojitos y={50} sep={28} r={18} tipo="enojo" piel="#ff6a2a" /></Tarj>
      <Tarj x={540} y={1330} s={1.15 * pop(f, 47)} c="#e4f4c0">{[-70, 0, 70].map((d, i) => <path key={d} d={`M${d},120 q${40},-50 0,-100 q${-40},-50 0,-100`} stroke="#6a9a2a" strokeWidth={24} fill="none" strokeLinecap="round" transform={`translate(${Math.sin(f / 4 + i) * 12},0)`} />)}<g transform="translate(0,20)"><circle r={62} fill="#aee04e" {...P} /><Ojitos y={-8} sep={24} r={15} tipo="enojo" piel="#aee04e" /><Boquita y={24} tipo="triste" w={16} /></g></Tarj>
    </LaminaDoc>
  );
};
const P32: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={960} s={1.2}><Consultorio piso={1420}><Persona r={MARI_C} x={310} y={1100} s={0.88} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} /><Persona r={LUPE} x={760} y={1080} s={0.92} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} /></Consultorio><rect x={-200} y={1420} width={1500} height={500} fill="#c8905a" {...P} /><rect x={-200} y={1420} width={1500} height={30} fill="#e8b078" /></Cam></Stage>;
};
const MARI_C: Rasgos = REPARTO.mariana;
const P33: React.FC = () => { // Y si vas a dormir al natural…
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 60], [1010, 980])} s={ip(f, [0, 60], [1.05, 1.25])}><Cama cy={1130}><g transform="translate(540,980)"><CabezaPersona r={MEMO} boca="sonrisa" cejas="picaro" mira={[Math.sin(f / 10), 0]} /></g></Cama>
      {[400, 680].map((x) => <g key={x}><rect x={x - 46} y={1100} width={92} height={74} rx={34} fill={MEMO.piel} {...P} />{[-22, 0, 22].map((d) => <line key={d} x1={x + d} x2={x + d} y1={1136} y2={1170} stroke={MEMO.pielS} strokeWidth={6} />)}</g>)}
      <Boxer x={850} y={1010} s={0.36} r={-8 + Math.sin(f / 8) * 6} lentes /></Cam></Stage>
  );
};
const P34: React.FC = () => { // ponle seguro a la puerta.
  const f = useCurrentFrame();
  if (f < 46) return <Stage bokeh={false}><Cam cx={ip(f, [0, 30], [540, 690])} cy={1020} s={ip(f, [0, 30], [1.0, 1.4])}><Puerta cierra={ip(f, [12, 26], [0, 1])} /></Cam>{f > 24 && <Impacto x={700} y={920} t={(f - 24) / 14} r={280} c="#fff6a0" />}</Stage>;
  const g = f - 46;
  return (
    <Stage bokeh={false}><Cam cx={540} cy={990} s={ip(g, [0, 60], [1.25, 1.12])}><Cama cy={1130}><g transform="translate(540,980)"><CabezaPersona r={MEMO} boca="grande" cejas="picaro" ojoGuino={g > 14} parpadea={false} /></g></Cama>
      {[400, 680].map((x) => <g key={x}><rect x={x - 46} y={1100} width={92} height={74} rx={34} fill={MEMO.piel} {...P} />{[-22, 0, 22].map((d) => <line key={d} x1={x + d} x2={x + d} y1={1136} y2={1170} stroke={MEMO.pielS} strokeWidth={6} />)}</g>)}<Boxer x={260} y={1010} s={0.5} r={8 + Math.sin(g / 8) * 6} lentes boca="grande" /></Cam></Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'iris'], [147, P3, 'destello'], [195, P4, 'barrido'], [221, P5, 'zoom'], [269, P6, 'barrido'], [324, P7, 'zoom'], [346, P8, 'fundido'], [408, P9, 'empuje'], [478, P10, 'iris'],
  [564, P11, 'fundido'], [604, P12, 'zoom'], [660, P13, 'fundido'], [706, P14, 'barrido'], [742, P15, 'empuje'], [797, P16, 'destello'], [815, P17, 'barrido'], [890, P18, 'zoom'], [956, P19, 'barrido'],
  [1024, P20, 'fundido'], [1080, P21, 'empuje'], [1157, P22, 'barrido'], [1198, P23, 'zoom'], [1305, P24, 'destello'], [1334, P25, 'iris'], [1390, P26, 'barrido'], [1432, P27, 'fundido'], [1462, P28, 'empuje'],
  [1541, P29, 'barrido'], [1575, P30, 'fundido'], [1631, P31, 'empuje'], [1702, P32, 'barrido'], [1734, P33, 'iris'], [1798, P34, 'zoom'],
];
const CLAVES = ['calzones?', 'descanso…', 'magia.', 'bota.', 'ventilación.', 'hongos', 'balneario.', 'aire', 'seca.', 'afuera.', 'solito.', 'fábrica', 'fresco.', 'seiscientos', 'veinticinco', 'prueba', 'algodón,', 'mojada.', 'médico.', 'natural…', 'seguro'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
