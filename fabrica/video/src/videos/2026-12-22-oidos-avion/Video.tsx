/**
 * ¿Por qué se te tapan los oídos en el avión? (2026-12-22, tarea diaria).
 * Protagonista: Diego. Secundarios: Doña Chela (vecina de asiento), Mariana con bebé, Toño y el Dr. Ramiro.
 * Ciencia: barotrauma del oído medio; al descender sube la presión de la cabina y empuja el tímpano hacia adentro; la trompa de
 * Eustaquio, normalmente cerrada, se abre al tragar o bostezar e iguala la presión (Mayo Clinic, StatPearls; ver fuentes.md).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio } from '../../lib/Invierno';
import { Recamara } from '../../lib/Escenarios';
import { RayoDolor } from '../../lib/Escenas2';
import { Cifra, Bacteria } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, Carita, camViaje } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 2015;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const DIEGO: Rasgos = { ...REPARTO.diego, extras: ['cadena'], ropa: 'sudadera', color: '#ff8a3a', colorS: '#d86a1e', color2: '#fff4e0' };
const CHELA: Rasgos = REPARTO.chela;
const TONO: Rasgos = { ...REPARTO.tono, ropa: 'saco', color: '#4a5a8a', colorS: '#34426a', color2: '#ffd23f', accesorio: '#e8323c', manga: 'larga' };
const MARIANA: Rasgos = { ...REPARTO.mariana, ropa: 'sueter', color: '#c07ae0', colorS: '#9a58b8', color2: '#ffe0f4' };
const RAMIRO: Rasgos = REPARTO.ramiro;
const BEBE: Rasgos = { nombre: 'Bebe', piel: '#9a6038', pielS: '#7c4a28', cachete: '#d86a6a', peinado: 'rizos', pelo: '#1d1416', peloBrillo: '#4a3236',
  ropa: 'playera', color: '#6ec8ff', colorS: '#4aa4e0', manga: 'corta', cara: [128, 124], iris: '#3a2214' };
const AIRE = '#7ad4ff', AIRE2 = '#ffd23f';

// =============== lugares ===============
const Cielo: React.FC<{ vel?: number }> = ({ vel = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="oa-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6ac0" /><stop offset="0.6" stopColor="#6ec0f0" /><stop offset="1" stopColor="#ffe0b0" /></linearGradient></defs>
      <rect x={-600} y={-400} width={2280} height={2800} fill="url(#oa-cielo)" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 1500 - ((f * (5 + (i % 3) * 4) * vel + rnd(i) * 2200) % 2300), y = 560 + rnd(i + 4) * 1100, s = 0.7 + rnd(i + 8) * 0.9;
        return <g key={i} transform={`translate(${x},${y}) scale(${s})`} opacity={0.9}><path d="M-150,30 Q-170,-30 -100,-36 Q-80,-100 0,-80 Q70,-120 100,-50 Q170,-50 150,30 Z" fill="#fff" stroke={INK} strokeWidth={5} /><path d="M-130,24 Q0,-4 136,24" stroke="#cfe6f8" strokeWidth={12} fill="none" /></g>;
      })}
    </g>
  );
};

const Avion: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-330,-20 L-420,-190 L-320,-190 L-200,-50 Z" fill="#e8453a" {...P} />
    <path d="M40,-40 L-60,-190 L20,-190 L150,-40 Z" fill="#c8d4e4" {...P} />
    <path d="M-380,-20 Q-340,-80 -200,-84 L230,-84 Q380,-70 400,10 Q390,70 240,80 L-160,80 Q-330,60 -380,-20 Z" fill="#f8fafc" {...P} />
    <path d="M-350,20 Q0,50 396,24 Q380,72 240,80 L-160,80 Q-300,64 -350,20 Z" fill="#c8d8ea" />
    <path d="M-366,0 Q0,20 398,-4" stroke="#e8453a" strokeWidth={16} fill="none" />
    <path d="M270,-70 Q350,-56 376,-20 L280,-20 Z" fill="#5ab8f0" {...P} strokeWidth={5} />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-230 + i * 56} y={-54} width={30} height={38} rx={14} fill="#5ab8f0" stroke={INK} strokeWidth={4} />)}
    <path d="M90,30 L-110,210 L0,210 L220,30 Z" fill="#dfe8f2" {...P} />
    <rect x={-10} y={110} width={120} height={56} rx={26} fill="#8a98ac" {...P} strokeWidth={5} />
    <Ojitos x={320} y={16} sep={22} r={14} tipo="feliz" piel="#fff" />
  </g>
);

/** Interior de la cabina: ventanillas con nubes, maleteros y respaldos. Las personas van en children; el asiento de enfrente las tapa. */
const Cabina: React.FC<{ children?: React.ReactNode; inclina?: number; noche?: boolean; mesa?: boolean }> = ({ children, inclina = 0, noche = false, mesa = true }) => {
  const f = useCurrentFrame();
  const cielo = noche ? '#1a2a5a' : '#6ec0f0';
  return (
    <g transform={`rotate(${inclina},540,1000)`}>
      <rect x={-500} y={-400} width={2080} height={2800} fill={noche ? '#5a6a9a' : '#cfdcec'} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-460 + i * 270} y={-400} width={10} height={2300} fill="#000" opacity={0.08} />)}
      {/* maleteros */}
      <rect x={-500} y={-400} width={2080} height={850} fill={noche ? '#46548a' : '#e8f0fa'} {...P} />
      {[-320, 80, 480, 880, 1280].map((x) => <g key={x}><rect x={x - 180} y={200} width={360} height={220} rx={30} fill={noche ? '#5a6aa0' : '#fff'} {...P} /><rect x={x - 40} y={370} width={80} height={20} rx={8} fill="#8a98ac" stroke={INK} strokeWidth={4} /></g>)}
      <rect x={-500} y={450} width={2080} height={22} fill="#fff6c0" opacity={0.9} />
      {/* ventanillas */}
      {[-80, 260, 600, 940].map((x, i) => {
        const id = 'oa-v' + i;
        return <g key={x} transform={`translate(${x + 40},640)`}>
          <defs><clipPath id={id}><rect x={-80} y={-110} width={160} height={220} rx={74} /></clipPath></defs>
          <rect x={-104} y={-134} width={208} height={268} rx={96} fill="#f8fafc" {...P} />
          <g clipPath={`url(#${id})`}><rect x={-90} y={-120} width={180} height={240} fill={cielo} />
            {noche ? [0, 1, 2, 3].map((k) => <circle key={k} cx={-50 + k * 32} cy={-60 + rnd(k + i) * 100} r={4} fill="#fff" />)
              : [0, 1].map((k) => <ellipse key={k} cx={140 - ((f * 6 + k * 160 + i * 60) % 320)} cy={-30 + k * 70} rx={60} ry={24} fill="#fff" />)}</g>
          <rect x={-80} y={-110} width={160} height={220} rx={74} fill="none" stroke={INK} strokeWidth={6} />
          <path d="M-50,-60 Q-40,-86 -10,-92" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>;
      })}
      {/* respaldos propios */}
      {[290, 790].map((x) => <g key={x}><path d={`M${x - 220},1700 L${x - 200},860 Q${x - 190},780 ${x},780 Q${x + 190},780 ${x + 200},860 L${x + 220},1700 Z`} fill="#2f6ab8" {...P} /><rect x={x - 130} y={800} width={260} height={130} rx={40} fill="#f4f6fa" {...P} strokeWidth={5} /></g>)}
      {children}
      {/* respaldos de enfrente con mesita */}
      {mesa && [290, 790].map((x) => <g key={'m' + x}>
        <path d={`M${x - 236},2300 L${x - 226},1500 Q${x - 216},1420 ${x},1420 Q${x + 216},1420 ${x + 226},1500 L${x + 236},2300 Z`} fill="#3f7fd0" {...P} />
        <path d={`M${x - 190},1500 Q${x},1450 ${x + 190},1500`} stroke="#8ab8f0" strokeWidth={12} fill="none" strokeLinecap="round" />
        <rect x={x - 150} y={1560} width={300} height={150} rx={18} fill="#c8d4e4" {...P} strokeWidth={5} /><circle cx={x} cy={1586} r={10} fill="#8a98ac" />
      </g>)}
    </g>
  );
};

const Terminal: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Cielo vel={0.3} />
      <Avion x={ip(f, [0, 60], [300, 640], L)} y={880} s={0.8} />
      {[-200, 200, 600, 1000, 1400].map((x) => <rect key={x} x={x - 12} y={-300} width={24} height={1600} fill="#8a98ac" {...P} strokeWidth={5} />)}
      <rect x={-400} y={420} width={1880} height={70} fill="#5a6880" {...P} />
      <rect x={-400} y={1240} width={1880} height={1200} fill="#e8dcc8" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-400 + i * 220},1240 L${-900 + i * 340},2300`} stroke="#c8b89a" strokeWidth={6} />)}
      <Planta2 x={960} y={1300} />
      {children}
    </g>
  );
};
const Planta2: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    {[-60, -30, 0, 30, 60].map((r) => <path key={r} d="M0,-60 Q-40,-160 0,-280 Q40,-160 0,-60 Z" fill="#4cba6a" {...P} strokeWidth={5} transform={`rotate(${r},0,-60)`} />)}
    <path d="M-70,-70 L70,-70 L50,70 L-50,70 Z" fill="#e8703a" {...P} />
  </g>
);

const Maleta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,-170 L-40,-300 L40,-300 L40,-170" fill="none" stroke={INK} strokeWidth={20} /><path d="M-40,-170 L-40,-300 L40,-300 L40,-170" fill="none" stroke="#c8ccd8" strokeWidth={10} />
    <rect x={-130} y={-180} width={260} height={360} rx={36} fill="#ff5aa0" {...P} />
    {[-70, 0, 70].map((dx) => <rect key={dx} x={dx - 10} y={-150} width={20} height={300} rx={10} fill="#d83a80" />)}
    <circle cx={-60} cy={-80} r={34} fill="#ffd23f" {...P} strokeWidth={5} /><path d="M20,60 l24,-44 l24,44 z" fill="#7ed957" {...P} strokeWidth={5} />
    {[-80, 80].map((dx) => <circle key={dx} cx={dx} cy={192} r={22} fill="#3a3a4c" {...P} strokeWidth={5} />)}
  </g>
);

// =============== el oído en corte ===============
/** Molécula de aire (dos bolitas) con carita opcional */
const Mol: React.FC<{ x: number; y: number; s?: number; c?: string; cara?: boolean; r?: number }> = ({ x, y, s = 1, c = AIRE, cara = true, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`rotate(${r})`}><circle cx={18} r={24} fill={mix(c, '#000', 0.12)} stroke={INK} strokeWidth={5} /><circle cx={-12} r={28} fill={c} stroke={INK} strokeWidth={5} /></g>
    <ellipse cx={-22} cy={-14} rx={9} ry={5} fill="#fff" opacity={0.8} />
    {cara && <g><circle cx={-20} cy={-2} r={4.5} fill={INK} /><circle cx={0} cy={-2} r={4.5} fill={INK} /><path d="M-18,8 q8,8 16,0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
  </g>
);

const TUBO = 'M640,1190 C650,1330 700,1430 900,1560';
/**
 * Oído en corte: canal (izquierda) → tímpano → cuartito con huesecillos → caracol; abajo, la trompa hacia la nariz.
 * hunde 0-1 (tímpano hacia adentro), fuera/dentro = moléculas, abre 0-1 (trompa), hincha 0-1 (gripa), pasa = aire subiendo por la trompa.
 */
const Oido: React.FC<{ hunde?: number; fuera?: number; dentro?: number; abre?: number; hincha?: number; pasa?: number; vibra?: number; empuja?: number; caras?: boolean; duele?: boolean }> =
  ({ hunde = 0, fuera = 5, dentro = 5, abre = 0, hincha = 0, pasa = 0, vibra = 0, empuja = 0, caras = true, duele = false }) => {
    const f = useCurrentFrame();
    const v = vibra * Math.sin(f * 1.4) * 12;
    const c = 430 + hunde * 170 + v, punta = 430 + hunde * 85 + v / 2;
    const timp = `M430,850 Q${c},980 430,1130`;
    return (
      <g>
        <defs>
          <radialGradient id="oa-tej" cx="50%" cy="45%" r="75%"><stop offset="0" stopColor="#ff9aa0" /><stop offset="1" stopColor="#8a2a4a" /></radialGradient>
          <radialGradient id="oa-cam" cx="45%" cy="35%" r="80%"><stop offset="0" stopColor="#ffe6d8" /><stop offset="0.6" stopColor="#f4a8a0" /><stop offset="1" stopColor="#b8506a" /></radialGradient>
          <linearGradient id="oa-can" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a3a3a" /><stop offset="0.5" stopColor="#d88a70" /><stop offset="1" stopColor="#7a3030" /></linearGradient>
          <radialGradient id="oa-car" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#f0e0ff" /><stop offset="0.5" stopColor="#b48af0" /><stop offset="1" stopColor="#6a3ab0" /></radialGradient>
          <linearGradient id="oa-tim" gradientUnits="userSpaceOnUse" x1="410" y1="0" x2="540" y2="0"><stop offset="0" stopColor="#fff4f0" /><stop offset="1" stopColor="#f0a0b0" /></linearGradient>
          <filter id="oa-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
        </defs>
        <rect x={-700} y={-500} width={2480} height={3000} fill="url(#oa-tej)" />
        {/* tejido: células y vasitos */}
        {Array.from({ length: 34 }).map((_, i) => <ellipse key={i} cx={-300 + rnd(i) * 1700} cy={450 + rnd(i + 11) * 1300} rx={26 + rnd(i + 2) * 20} ry={18 + rnd(i + 5) * 12} fill="#ffc0c0" opacity={0.25} transform={`rotate(${rnd(i) * 90},${-300 + rnd(i) * 1700},${450 + rnd(i + 11) * 1300})`} />)}
        <path d="M-300,640 Q200,720 460,640 T1400,700" stroke="#c02a4a" strokeWidth={14} fill="none" opacity={0.6} /><path d="M-300,1330 Q100,1260 380,1330 T560,1700" stroke="#3a5ac0" strokeWidth={12} fill="none" opacity={0.45} />
        {/* hueso temporal */}
        <path d="M-400,560 L1500,520 L1500,720 Q1000,680 780,740 Q560,690 420,800 L-400,840 Z" fill="#f4e6c8" {...P} opacity={0.95} />
        {Array.from({ length: 22 }).map((_, i) => <ellipse key={'h' + i} cx={-320 + i * 82} cy={650 + Math.sin(i * 2.3) * 44} rx={20} ry={13} fill="#d8c090" stroke="#b09860" strokeWidth={3} />)}
        {/* canal */}
        <path d="M-500,840 Q100,880 430,850 L430,1130 Q100,1140 -500,1160 Z" fill="url(#oa-can)" {...P} strokeWidth={8} />
        <path d="M-500,872 Q100,906 420,880" stroke="#ffd0b8" strokeWidth={12} fill="none" opacity={0.45} />
        {[0, 1, 2, 3].map((k) => <path key={'p' + k} d={`M${-20 + k * 60},880 q${8 + Math.sin(f / 9 + k) * 6},30 2,54`} stroke="#4a2a18" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        {/* caracol y nervio */}
        <path d="M960,930 Q1100,960 1300,900" stroke={INK} strokeWidth={62} fill="none" /><path d="M960,930 Q1100,960 1300,900" stroke="#ffd23f" strokeWidth={48} fill="none" />
        <circle cx={900} cy={940} r={126} fill="url(#oa-car)" {...P} strokeWidth={8} />
        <path d="M900,940 m-10,0 a24,24 0 1,1 34,24 a56,56 0 1,1 -78,-52 a88,88 0 1,1 96,116" fill="none" stroke="#4a2a80" strokeWidth={12} strokeLinecap="round" />
        <ellipse cx={850} cy={870} rx={30} ry={16} fill="#fff" opacity={0.7} transform="rotate(-35,850,870)" />
        {/* trompa: cartílago, pared y luz */}
        <path d={TUBO} fill="none" stroke={INK} strokeWidth={144} strokeLinecap="round" />
        <path d={TUBO} fill="none" stroke={mix('#f4b0b0', '#ff4a5a', hincha * 0.8)} strokeWidth={130} strokeLinecap="round" />
        <path d={TUBO} fill="none" stroke="#ffd8d0" strokeWidth={96} strokeLinecap="round" opacity={0.5 - hincha * 0.4} />
        <path d={TUBO} fill="none" stroke={INK} strokeWidth={10 + abre * 62} strokeLinecap="round" />
        <path d={TUBO} fill="none" stroke={mix('#5a1a2a', '#8ad8ff', abre * 0.6)} strokeWidth={Math.max(2, abre * 60)} strokeLinecap="round" />
        {/* fondo de la nariz */}
        <path d="M850,1520 Q960,1470 1500,1500 L1500,1760 L900,1740 Q800,1640 850,1520 Z" fill="#7a2a40" {...P} strokeWidth={8} />
        <path d="M900,1556 Q1000,1520 1400,1540" stroke="#ffb0b0" strokeWidth={12} fill="none" opacity={0.5} />
        {/* cuartito */}
        <path d="M430,850 Q470,760 600,760 Q770,770 782,930 Q790,1080 720,1170 Q660,1230 560,1200 Q460,1180 430,1130 Z" fill="url(#oa-cam)" {...P} strokeWidth={8} />
        <path d="M500,820 Q580,776 680,810" stroke="#fff" strokeWidth={14} fill="none" opacity={0.6} strokeLinecap="round" />
        {/* huesecillos */}
        <g>
          <path d={`M${punta + 6},1000 L${520 + hunde * 40},850`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M${punta + 6},1000 L${520 + hunde * 40},850`} stroke="#fff0d0" strokeWidth={22} strokeLinecap="round" />
          <circle cx={526 + hunde * 40} cy={842} r={32} fill="#fff0d0" {...P} strokeWidth={5} />
          <path d={`M${560 + hunde * 34},850 L${640 + hunde * 16},880 L${664 + hunde * 12},960`} stroke={INK} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d={`M${560 + hunde * 34},850 L${640 + hunde * 16},880 L${664 + hunde * 12},960`} stroke="#ffe0a8" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M${670 + hunde * 10},960 L770,926 M${670 + hunde * 10},960 L770,994`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${670 + hunde * 10},960 L770,926 M${670 + hunde * 10},960 L770,994`} stroke="#fff0d0" strokeWidth={11} strokeLinecap="round" />
          <rect x={764} y={912} width={18} height={96} rx={8} fill="#fff0d0" {...P} strokeWidth={5} />
        </g>
        {/* aire adentro */}
        {Array.from({ length: dentro }).map((_, i) => <Mol key={'d' + i} x={500 + (i % 3) * 92 + Math.sin(f / 8 + i * 2) * 14} y={1060 + Math.floor(i / 3) * 80 + Math.cos(f / 9 + i) * 10} s={0.8} c={AIRE2} r={f * 2 + i * 50} cara={caras} />)}
        {/* aire afuera, chocando contra el tímpano */}
        {Array.from({ length: fuera }).map((_, i) => {
          const lim = 360 + hunde * 60, col = i % 5, fil = Math.floor(i / 5);
          const golpe = empuja * Math.abs(Math.sin(f / 4 + i)) * 40;
          return <Mol key={'f' + i} x={lim - fil * 92 - (1 - Math.abs(Math.sin(i * 7))) * 22 + golpe - 40 * empuja} y={905 + col * 48 + Math.sin(f / 7 + i) * 6} s={0.8} r={f * 3 + i * 40} cara={caras} />;
        })}
        {/* tímpano */}
        {duele && <path d={timp} fill="none" stroke="#ff2a3a" strokeWidth={90} opacity={0.35 + 0.2 * Math.sin(f / 3)} filter="url(#oa-bl)" />}
        <path d={timp} fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d={timp} fill="none" stroke={duele ? '#ff8a90' : 'url(#oa-tim)'} strokeWidth={30} strokeLinecap="round" />
        <path d={`M424,870 Q${c - 6},980 424,1106`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} />
        {caras && <g transform={`translate(${punta - 2},${980}) scale(0.62)`}><circle r={74} fill={duele ? '#ff9aa0' : '#ffe0e0'} {...P} /><Ojitos y={-10} sep={28} r={20} tipo={duele ? 'susto' : hunde > 0.5 ? 'susto' : 'feliz'} piel="#ffe0e0" /><Boquita y={34} tipo={hunde > 0.5 ? 'triste' : 'sonrisa'} w={18} /></g>}
        {/* aire que sube por la trompa */}
        {pasa > 0 && Array.from({ length: 6 }).map((_, i) => {
          const t = ((f / 26 + i / 6) % 1), u = 1 - t;
          const bx = (a: number, b: number, cc: number, d: number) => a * u ** 3 + 3 * b * u * u * t + 3 * cc * u * t * t + d * t ** 3;
          return <Mol key={'t' + i} x={bx(960, 700, 650, 630)} y={bx(1590, 1430, 1330, 1120)} s={0.7} c={AIRE2} r={f * 5 + i * 30} cara={caras} />;
        })}
      </g>
    );
  };

const Flechas: React.FC<{ x: number; y: number; n?: number; dir?: 1 | -1; c?: string; s?: number }> = ({ x, y, n = 3, dir = 1, c = '#fff', s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x + dir * ((f * 2.4) % 24)},${y}) scale(${dir * s},${s})`}>{Array.from({ length: n }).map((_, k) => <g key={k} transform={`translate(0,${(k - (n - 1) / 2) * 84})`}><path d="M-90,0 L20,0 M-14,-32 L30,0 L-14,32" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><path d="M-90,0 L20,0 M-14,-32 L30,0 L-14,32" fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>)}</g>;
};

/** Manómetro con carita; v 0-1 */
const Manometro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={14} cy={24} rx={210} ry={206} fill="#000" opacity={0.3} />
    <circle r={206} fill="#8a98ac" {...P} strokeWidth={8} /><circle r={172} fill="#fffaf0" {...P} />
    {[['#4cba6a', 0], ['#ffd23f', 1], ['#e8453a', 2]].map(([c, i]) => { const a0 = Math.PI * (1 + (i as number) / 3), a1 = Math.PI * (1 + ((i as number) + 1) / 3); return <path key={c as string} d={`M${Math.cos(a0) * 140},${Math.sin(a0) * 140} A140,140 0 0 1 ${Math.cos(a1) * 140},${Math.sin(a1) * 140}`} stroke={c as string} strokeWidth={36} fill="none" />; })}
    {Array.from({ length: 10 }).map((_, i) => { const a = Math.PI * (1 + i / 9); return <line key={i} x1={Math.cos(a) * 116} y1={Math.sin(a) * 116} x2={Math.cos(a) * 160} y2={Math.sin(a) * 160} stroke={INK} strokeWidth={5} />; })}
    <g transform="translate(0,70)"><Ojitos sep={34} r={18} tipo={v > 0.7 ? 'susto' : 'normal'} piel="#fffaf0" /><Boquita y={38} tipo={v > 0.7 ? 'o' : 'sonrisa'} w={16} /></g>
    <g transform={`rotate(${-90 + v * 180})`}><path d="M-12,0 L0,-140 L12,0 Z" fill="#e8303a" stroke={INK} strokeWidth={5} /></g><circle r={22} fill="#3a3a4c" {...P} strokeWidth={5} />
  </g>
);

const Tarj: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={-176} width={400} height={390} rx={50} fill="#000" opacity={0.25} />
    <rect x={-200} y={-190} width={400} height={390} rx={50} fill={c} {...P} strokeWidth={8} />
    <rect x={-176} y={-170} width={352} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

const Biberon: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-22,-110 Q0,-190 22,-110 Z" fill="#f4c08a" {...P} /><rect x={-50} y={-112} width={100} height={36} rx={10} fill="#6ec8ff" {...P} />
    <rect x={-56} y={-76} width={112} height={190} rx={30} fill="#f4faff" {...P} /><path d="M-52,-10 L52,-10 L52,84 Q50,110 26,110 L-26,110 Q-50,110 -52,84 Z" fill="#fff6e0" />
    {[0, 1, 2].map((k) => <line key={k} x1={16} x2={46} y1={k * 34} y2={k * 34} stroke={INK} strokeWidth={4} />)}<rect x={-40} y={-56} width={12} height={140} rx={6} fill="#fff" />
  </g>
);

const BebeEnvuelto: React.FC<{ x: number; y: number; s?: number; bebe?: boolean }> = ({ x, y, s = 1, bebe = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${-14 + Math.sin(f / 12) * 3}) scale(${s})`}>
      <ellipse cy={110} rx={100} ry={122} fill="#6ec8ff" {...P} /><path d="M-80,60 Q0,140 80,60" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={10} />
      <path d="M-96,34 Q-106,-66 0,-76 Q106,-66 96,34 Q60,0 0,-4 Q-60,0 -96,34 Z" fill="#b8e4ff" {...P} strokeWidth={5} />
      <g transform={`translate(0,-4) scale(${0.52 + (bebe ? Math.sin(f / 2.5) * 0.008 : 0)})`}><CabezaPersona r={BEBE} boca={bebe ? 'o' : 'triste'} cejas={bebe ? 'arriba' : 'preocupado'} /></g>
    </g>
  );
};

/** Cabeza de Diego en rayos X: oídos y trompas que bajan hacia atrás de la nariz */
const CabezaRX: React.FC<{ x: number; y: number; s?: number; t: number; abre?: number }> = ({ x, y, s = 1, t, abre = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <CabezaPersona r={DIEGO} boca="o" cejas="arriba" />
      <g opacity={0.35}><ellipse cy={20} rx={138} ry={120} fill="#0a3a6a" /></g>
      {[-1, 1].map((sg) => <g key={sg}>
        <path d={`M${sg * 118},4 Q${sg * 70},20 ${sg * 14},62`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d={`M${sg * 118},4 Q${sg * 70},20 ${sg * 14},62`} fill="none" stroke="#ff9ab8" strokeWidth={17} strokeLinecap="round" strokeDasharray={160} strokeDashoffset={160 * (1 - t)} />
        {abre > 0 && <path d={`M${sg * 118},4 Q${sg * 70},20 ${sg * 14},62`} fill="none" stroke="#fff6a0" strokeWidth={7} strokeDasharray="10 12" strokeDashoffset={f * 2} />}
        <circle cx={sg * 126} cy={0} r={24} fill="#ffd23f" stroke={INK} strokeWidth={5} /><Ojitos x={sg * 126} y={-2} sep={8} r={6} tipo="feliz" piel="#ffd23f" />
      </g>)}
      <ellipse cy={66} rx={20} ry={16} fill="#7ed957" stroke={INK} strokeWidth={5} opacity={t} />
    </g>
  );
};

const Agua: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#1a7ac0" />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${-100 + k * 300},-300 L${60 + k * 300},-300 L${-200 + k * 320 + Math.sin(f / 20 + k) * 40},2000 L${-440 + k * 320},2000 Z`} fill="#fff" opacity={0.08} />)}
      <path d="M-400,1560 Q200,1480 540,1560 T1480,1540 L1480,2300 L-400,2300 Z" fill="#e8c880" {...P} />
      {[80, 180, 900, 1000].map((x, i) => <path key={x} d={`M${x},1640 q${-40 + Math.sin(f / 10 + i) * 20},-140 0,-260 q${40 + Math.sin(f / 10 + i) * 20},-120 0,-240`} stroke={INK} strokeWidth={38} fill="none" strokeLinecap="round" />)}
      {[80, 180, 900, 1000].map((x, i) => <path key={'c' + x} d={`M${x},1640 q${-40 + Math.sin(f / 10 + i) * 20},-140 0,-260 q${40 + Math.sin(f / 10 + i) * 20},-120 0,-240`} stroke={i % 2 ? '#3fb87a' : '#2a9a6a'} strokeWidth={26} fill="none" strokeLinecap="round" />)}
      {[0, 1].map((k) => { const x = ((f * (5 + k * 2) + k * 500) % 1500) - 200; return <g key={k} transform={`translate(${x},${720 + k * 620})`}><path d="M-70,0 L-130,-44 L-130,44 Z" fill="#ff8a3a" {...P} /><ellipse rx={84} ry={54} fill="#ffb03a" {...P} /><path d="M0,-50 Q14,0 0,50" stroke="#fff" strokeWidth={16} fill="none" /><Ojitos x={40} y={-10} sep={16} r={12} tipo="normal" piel="#ffb03a" /></g>; })}
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080 + Math.sin(f / 8 + i) * 12} cy={1700 - ((f * (5 + rnd(i) * 5) + rnd(i + 3) * 1300) % 1300)} r={10 + rnd(i + 4) * 22} fill="#fff" fillOpacity={0.2} stroke="#fff" strokeWidth={4} opacity={0.8} />)}
    </g>
  );
};

// =============== planos ===============
const DiegoAsiento: React.FC<{ x?: number; cab?: any; p?: any; mov?: any }> = ({ x = 290, cab, p, mov }) => <Persona r={DIEGO} x={x} y={1130} s={0.82} cabeza={cab} mov={mov} {...(p ?? {})} />;
const ChelaAsiento: React.FC<{ x?: number; cab?: any; p?: any; mov?: any }> = ({ x = 790, cab, p, mov }) => <Persona r={CHELA} x={x} y={1130} s={0.82} cabeza={cab} mov={mov} {...(p ?? {})} />;
const TAPA = { brazoI: { e: [-300, 40], m: [-190, -190], mano: 'abierta' }, brazoD: { e: [300, 40], m: [190, -190], mano: 'abierta' } } as any;

const P1: React.FC = () => { // ¿Por qué se te tapan los oídos en el avión? (cara → oído → tímpano)
  const f = useCurrentFrame();
  if (f < 44) {
    const c = camViaje(f, [[0, 540, 1000, 1.05], [22, 540, 960, 1.15], [44, 420, 945, 9]]);
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam {...c}><Cabina inclina={3} mesa><Persona r={DIEGO} x={540} y={1190} s={1.05} mov={susto(f, 6)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1 }} {...TAPA} /></Cabina></Cam>
        <g opacity={lin(f, [6, 12, 26, 32], [0, 1, 1, 0])}>{[-1, 1].map((sg) => <RayoDolor key={sg} x={540 + sg * 330} y={800} s={1.2} r={sg * 20} />)}</g>
        <rect width={1080} height={1920} fill="#ffd8d0" opacity={lin(f, [36, 44], [0, 1])} />
      </Stage>
    );
  }
  const g = f - 44;
  return (
    <Stage bokeh={false}>
      <Cam cx={ip(g, [0, 30], [430, 500])} cy={1040} s={ip(g, [0, 30], [2.2, 1.15])}><Oido hunde={ip(g, [4, 30], [0, 0.7])} fuera={8} dentro={3} empuja={1} /></Cam>
      <Impacto x={420} y={980} t={g / 14} r={360} c="#fff6a0" />
      <rect width={1080} height={1920} fill="#ffd8d0" opacity={lin(g, [0, 6], [1, 0])} />
    </Stage>
  );
};
const P2: React.FC = () => { // Porque el aire está empujando tu tímpano hacia adentro.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={ip(f, [0, 80], [470, 440])} cy={1020} s={ip(f, [0, 80], [1.15, 1.55])}><Oido hunde={ip(f, [20, 55], [0.15, 1])} fuera={12} dentro={3} empuja={1} /></Cam>
      <Flechas x={170} y={1330} dir={1} n={1} s={1.5} c="#ffd23f" />
      <Callout x={500} y={860} tx={600} ty={560} t="Tímpano" o={lin(f, [24, 32], [0, 1])} s={1.15} />
      <Callout x={210} y={1040} tx={260} ty={1520} t="Aire de la cabina" o={lin(f, [8, 16], [0, 1])} s={1.1} />
    </Stage>
  );
};
const P3: React.FC = () => { // Vas feliz de vacaciones,
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 55], [1.0, 1.08])}>
        <Terminal>
          <Persona r={{ ...DIEGO, ropa: 'camisa', color: '#2fb5a6', colorS: '#21948a', color2: '#ffd23f', manga: 'corta', lentes: true, lentesForma: 'sol' }} x={ip(f, [0, 50], [340, 460])} y={1080} s={0.95} mov={rebote(f, 1.4, 0.8)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} />
          <Maleta x={ip(f, [0, 50], [690, 810])} y={1370} s={0.95} />
        </Terminal>
        <rect x={-400} y={1560} width={1880} height={900} fill="#3a4a6a" {...P} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + ((i * 170 + f * 5) % 2000)} y={1600} width={90} height={24} rx={8} fill="#ffd23f" />)}
      </Cam>
    </Stage>
  );
};
const P4: React.FC = () => { // el avión empieza a bajar…
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cielo vel={1.6} />
      <path d="M-100,1480 Q200,1360 420,1470 T900,1430 T1300,1490 L1300,2000 L-100,2000 Z" fill="#5ab868" {...P} />
      {[140, 300, 760, 920].map((x, i) => <g key={x} transform={`translate(${x},${1560 + (i % 2) * 40})`}><rect x={-40} y={-60} width={80} height={80} fill="#fff0d8" {...P} strokeWidth={5} /><path d="M-54,-60 L0,-110 L54,-60 Z" fill="#e8453a" {...P} strokeWidth={5} /></g>)}
      <path d="M60,640 Q500,760 1000,1300" stroke="#fff" strokeWidth={12} strokeDasharray="30 24" fill="none" opacity={0.8} />
      <Avion x={ip(f, [0, 50], [360, 640], L)} y={ip(f, [0, 50], [760, 1060], L)} s={1.05} r={16} />
    </Stage>
  );
};
const P5: React.FC = () => { // y de pronto escuchas
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={ip(f, [0, 38], [540, 330])} cy={1000} s={ip(f, [0, 38], [1.05, 1.45])}>
        <Cabina inclina={5}>
          <ChelaAsiento cab={{ boca: f % 10 < 5 ? 'abierta' : 'plana', cejas: 'normal', mira: [-1, 0] }} p={pose('saluda', f)} />
          <DiegoAsiento mov={susto(f, 4)} cab={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} p={TAPA} />
        </Cabina>
      </Cam>
    </Stage>
  );
};
const P6: React.FC = () => { // como debajo del agua.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Agua />
      <g transform={`rotate(${Math.sin(f / 10) * 5},540,1000)`}><Persona r={DIEGO} x={540} y={1080 + Math.sin(f / 8) * 20} s={1.05} cabeza={{ boca: 'plana', cejas: 'preocupado', mejillasLlenas: 1 }} {...TAPA} /></g>
      <rect width={1080} height={1920} fill="#1a7ac0" opacity={0.18} />
    </Stage>
  );
};
const P7: React.FC = () => { // Detrás de tu tímpano hay un cuartito lleno de aire.
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, 300, 1000, 1.5], [40, 610, 1000, 1.7], [90, 560, 1040, 1.25]]);
  const Y = (y: number) => 960 + (y - c.cy) * c.s, X = (x: number) => 540 + (x - c.cx) * c.s;
  return (
    <Stage bokeh={false}>
      <Cam {...c}><Oido hunde={0} fuera={5} dentro={6} /></Cam>
      <Callout x={X(430)} y={Y(1110)} tx={X(430) - 60} ty={1560} t="Tímpano" o={lin(f, [4, 10], [0, 1])} s={1.15} />
      <Callout x={X(640)} y={Y(800)} tx={500} ty={530} t="Oído medio" o={lin(f, [36, 44], [0, 1])} s={1.2} />
      <Callout x={X(640)} y={Y(885)} tx={760} ty={640} t="Huesecillos" o={lin(f, [54, 62], [0, 1])} s={1.05} />
    </Stage>
  );
};
const P8: React.FC = () => { // Para que vibre bien,
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={440} cy={1000} s={1.45}><Oido vibra={1} fuera={0} dentro={0} />
        {[0, 1, 2, 3].map((k) => { const p = ((f / 24 + k / 4) % 1); return <path key={k} d={`M${60 + p * 300},${900} q50,85 0,170`} stroke="#fff6a0" strokeWidth={14} fill="none" opacity={Math.sin(p * Math.PI)} strokeLinecap="round" />; })}
      </Cam>
      <g transform={`translate(190,1420) rotate(${Math.sin(f / 4) * 8})`}><path d="M30,-20 L30,-190 L130,-216 L130,-50" stroke="#ffd23f" strokeWidth={22} fill="none" /><ellipse cx={0} cy={-14} rx={40} ry={28} fill="#ffd23f" {...P} /><ellipse cx={100} cy={-44} rx={40} ry={28} fill="#ffd23f" {...P} /></g>
    </Stage>
  );
};
const P9: React.FC = () => { // el aire de adentro y el de afuera deben empujar igual.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={440} cy={1030} s={1.25}><Oido hunde={0} fuera={6} dentro={6} empuja={0.5} /></Cam>
      <g opacity={lin(f, [8, 16], [0, 1])}><Flechas x={720} y={1420} dir={-1} n={1} s={1.5} c={AIRE2} /></g>
      <g opacity={lin(f, [26, 34], [0, 1])}><Flechas x={330} y={1420} dir={1} n={1} s={1.5} c={AIRE} /></g>
      <Cifra x={540} y={1470} texto="=" s={0.75 * pop(f, 52)} />
      <Callout x={600} y={1120} tx={640} ty={560} t="Adentro" o={lin(f, [8, 16], [0, 1])} s={1.15} />
      <Callout x={290} y={960} tx={240} ty={560} t="Afuera" o={lin(f, [26, 34], [0, 1])} s={1.15} />
    </Stage>
  );
};
const P10: React.FC = () => { // Pero al bajar, la presión de la cabina sube rápido.
  const f = useCurrentFrame();
  const v = ip(f, [24, 80], [0.15, 0.95], L);
  return (
    <Stage bokeh={false}>
      <Cielo vel={1.5} />
      <rect x={60} y={560} width={360} height={1040} rx={60} fill="#0a2a50" opacity={0.75} {...P} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={90} x2={150} y1={640 + i * 145} y2={640 + i * 145} stroke="#fff" strokeWidth={8} />)}
      <path d="M260,640 L260,1500" stroke="#fff" strokeWidth={8} strokeDasharray="20 18" />
      <Avion x={260} y={ip(f, [0, 86], [700, 1400], L)} s={0.4} r={24} />
      <g transform={`translate(${v > 0.8 ? Math.sin(f * 2.4) * 5 : 0},0)`}><Manometro x={760} y={900} s={1.15} v={v} /></g>
      {Array.from({ length: Math.round(v * 14) }).map((_, i) => <Mol key={i} x={570 + (i % 5) * 92 + Math.sin(f / 5 + i) * 8} y={1300 + Math.floor(i / 5) * 96 + Math.cos(f / 6 + i) * 8} s={0.95} r={f * 3 + i * 33} />)}
      <Callout x={260} y={ip(f, [0, 86], [700, 1400], L)} tx={300} ty={1540} t="Baja la altura" o={lin(f, [6, 14], [0, 1])} s={1.0} />
      <Callout x={760} y={760} tx={660} ty={580} t="Sube la presión" o={lin(f, [26, 34], [0, 1])} s={1.0} />
    </Stage>
  );
};
const P11: React.FC = () => { // Afuera empujan más que adentro,
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={430} cy={1010} s={ip(f, [0, 58], [1.25, 1.4])}><Oido hunde={ip(f, [10, 58], [0, 0.45])} fuera={Math.round(ip(f, [0, 40], [6, 15], L))} dentro={3} empuja={1.2} /></Cam>
      <Flechas x={270} y={1440} dir={1} n={2} s={1.4} c={AIRE} />
      <Flechas x={800} y={1440} dir={-1} n={1} s={0.8} c={AIRE2} />
      <Cifra x={560} y={1500} texto=">" s={0.8 * pop(f, 20)} />
    </Stage>
  );
};
const P12: React.FC = () => { // y el tímpano se hunde.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={450} cy={990} s={ip(f, [0, 30], [1.4, 2.0])}><Oido hunde={ip(f, [8, 34], [0.45, 1.15])} fuera={15} dentro={3} empuja={1.2} duele={f > 26} /></Cam>
      {f > 24 && <Impacto x={560} y={960} t={(f - 24) / 14} r={340} c="#ffb0b0" />}
    </Stage>
  );
};
const P13: React.FC = () => { // Por eso duele
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={960} s={ip(f, [0, 24], [1.1, 1.35])}><Cabina inclina={4}><Persona r={DIEGO} x={540} y={1160} s={1.1} mov={susto(f, 2)} cabeza={{ boca: 'dientes', cejas: 'preocupado', parpado: 0.5, sudor: 1 }} {...TAPA} /></Cabina></Cam>
      {[-1, 1].map((sg) => <RayoDolor key={sg} x={540 + sg * 390} y={760} s={1.4 * pop(f, 4)} r={sg * 25} />)}
    </Stage>
  );
};
const P14: React.FC = () => { // y oyes apagado.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      {[[300, 1, 'Normal'], [780, 0.25, 'Tapado']].map(([x, k, t], i) => (
        <g key={i} transform={`translate(${x},1020) scale(${pop(f, i * 7)})`}>
          <rect x={-210} y={-420} width={420} height={840} rx={50} fill={i ? '#5a2a5a' : '#1a6a8a'} {...P} />
          <g transform="translate(0,-170) scale(0.92)"><CabezaPersona r={DIEGO} boca={i ? 'ondulada' : 'sonrisa'} cejas={i ? 'preocupado' : 'arriba'} /></g>
          <path d={`M-170,180 ${Array.from({ length: 35 }).map((_, j) => `L${-170 + j * 10},${180 + Math.sin(j * 0.9 + f * 0.6) * 90 * (k as number) * Math.sin((j / 34) * Math.PI)}`).join(' ')}`} stroke={i ? '#ff8aa0' : '#aef04e'} strokeWidth={12} fill="none" strokeLinejoin="round" />
          <text y={360} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={48} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{t}</text>
        </g>
      ))}
    </LaminaDoc>
  );
};
const P15: React.FC = () => { // La salida es un tubito
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, 480, 1000, 1.4], [36, 720, 1200, 1.3]]);
  return <Stage bokeh={false}><Cam {...c}><Oido hunde={0.9} fuera={10} dentro={3} empuja={1} />
    <path d={TUBO} fill="none" stroke="#fff6a0" strokeWidth={160} strokeLinecap="round" opacity={0.25 + 0.2 * Math.sin(f / 4)} /></Cam></Stage>;
};
const P16: React.FC = () => { // que conecta el oído con el fondo de la nariz:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <CabezaRX x={540} y={1060} s={ip(f, [0, 70], [1.9, 2.2])} t={ip(f, [18, 52], [0, 1], L)} />
      <Callout x={ip(f, [0, 70], [301, 263])} y={1060} tx={310} ty={1580} t="Oído medio" o={lin(f, [12, 20], [0, 1])} s={1.1} />
      <Callout x={540} y={ip(f, [0, 70], [1185, 1205])} tx={620} ty={1600} t="Fondo de la nariz" o={lin(f, [44, 52], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};
const P17: React.FC = () => { // la trompa de Eustaquio.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={720} cy={1200} s={1.25}><Oido hunde={0.9} fuera={8} dentro={4} /><Carita x={700} y={1380} k={1.6} ojos="feliz" boca="sonrisa" piel="#ffd8d0" /></Cam>
      <Callout x={665} y={1335} tx={600} ty={1560} t="Trompa de Eustaquio" o={lin(f, [4, 12], [0, 1])} s={1.15} />
    </Stage>
  );
};
const P18: React.FC = () => { // El problema: casi siempre está cerrada.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={720} cy={1200} s={ip(f, [0, 80], [1.2, 1.32])}>
        <Oido hunde={0.9} fuera={8} dentro={3} />
        {[0, 1, 2].map((i) => <Mol key={i} x={960 + i * 70} y={1620 + Math.sin(f / 4 + i) * 10 - Math.abs(Math.sin(f / 6 + i)) * 20} s={0.9} c={AIRE2} r={i * 40} />)}
        <g transform={`translate(740,1430) scale(${pop(f, 28) * 0.8}) rotate(${f > 40 ? Math.sin(f) * 5 : 0})`}>
          <path d="M-50,-30 L-50,-90 Q0,-160 50,-90 L50,-30" fill="none" stroke={INK} strokeWidth={36} /><path d="M-50,-30 L-50,-90 Q0,-160 50,-90 L50,-30" fill="none" stroke="#c8ccd8" strokeWidth={22} />
          <rect x={-90} y={-40} width={180} height={150} rx={26} fill="#ffc83d" {...P} /><Ojitos y={20} sep={32} r={18} tipo="enojo" piel="#ffc83d" /><Boquita y={64} tipo="plana" w={20} />
        </g>
      </Cam>
      <Callout x={680} y={1370} tx={440} ty={1540} t="Cerrada" o={lin(f, [32, 40], [0, 1])} s={1.2} />
    </Stage>
  );
};
const P19: React.FC = () => { // Se abre un instante cuando
  const f = useCurrentFrame();
  const a = lin(f, [8, 18, 28, 38], [0, 1, 1, 0.5]);
  return (
    <Stage bokeh={false}>
      <Cam cx={720} cy={1200} s={1.27}><Oido hunde={0.9 - a * 0.3} fuera={8} dentro={3} abre={a} pasa={a > 0.5 ? 1 : 0} /></Cam>
      <Callout x={690} y={1370} tx={440} ty={1540} t="Se abre" o={lin(f, [10, 16], [0, 1])} s={1.25} />
    </Stage>
  );
};
const P20: React.FC = () => { // tragas
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Persona r={DIEGO} x={540} y={1240} s={1.35} cabeza={{ boca: 'plana', cejas: 'arriba', parpado: 0.4 }} />
      <circle cx={540} cy={ip(f, [2, 18], [1080, 1290], L)} r={34} fill="#6ec8ff" {...P} /><path d={`M470,1150 Q540,1180 610,1150`} stroke={INK} strokeWidth={6} fill="none" opacity={0.5} />
    </LaminaDoc>
  );
};
const P21: React.FC = () => { // o bostezas.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}><Cam cx={540} cy={960} s={ip(f, [0, 28], [1.1, 1.35])}><Cabina><Persona r={CHELA} x={540} y={1160} s={1.1} cabeza={{ boca: 'bostezo', cejas: 'arriba', dormido: true }} {...pose('celebra', 0)} /></Cabina></Cam></Stage>
  );
};
const P22: React.FC = () => { // Entra aire y… ¡pop!
  const f = useCurrentFrame();
  const h = f < 36 ? 0.95 : 0.95 * Math.exp(-(f - 36) / 3) * Math.cos((f - 36) * 0.9);
  return (
    <Stage bokeh={false}>
      <Cam cx={ip(f, [0, 34], [720, 480])} cy={ip(f, [0, 34], [1330, 1040])} s={1.4}><Oido hunde={h} fuera={8} dentro={Math.round(ip(f, [6, 38], [3, 8], L))} abre={1} pasa={1} /></Cam>
      {f > 34 && <Impacto x={460} y={880} t={(f - 34) / 14} r={460} c="#fff6a0" />}
      {f > 34 && <Cifra x={620} y={1480} texto="¡POP!" s={0.85 * pop(f, 34)} />}
    </Stage>
  );
};
const P23: React.FC = () => { // Todo se empareja.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={440} cy={1010} s={1.25}><Oido hunde={0} fuera={7} dentro={7} empuja={0.3} /></Cam>
      <Cifra x={540} y={1490} texto="=" s={0.8 * pop(f, 2)} /><Palomita x={860} y={620} s={1.2 * pop(f, 10)} />
    </Stage>
  );
};
const P24: React.FC = () => { // Así que, al bajar:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.05}><Cabina inclina={6}><ChelaAsiento cab={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} p={pose('encoge', f)} /><DiegoAsiento mov={salto(f, 6, 60)} cab={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] }} p={pose('señala', f)} /></Cabina></Cam></Stage>;
};
const P25: React.FC = () => { // chicle, un dulce o traguitos de agua.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Tarj x={290} y={820} s={1.05 * pop(f, 0)} c="#ffe0ee">
        <g transform="translate(0,-10) scale(0.85)"><CabezaPersona r={DIEGO} boca="o" cejas="arriba" /><circle cx={10} cy={90} r={40 + 34 * Math.abs(Math.sin(f / 9))} fill="#ff7ab8" {...P} /><ellipse cx={-6} cy={74} rx={12} ry={8} fill="#fff" opacity={0.8} /></g>
      </Tarj>
      <Tarj x={790} y={820} s={1.05 * pop(f, 20)} c="#fff4c8">
        <g transform={`rotate(${Math.sin(f / 5) * 12})`}><path d="M-80,0 L-160,-60 L-160,60 Z M80,0 L160,-60 L160,60 Z" fill="#ffd23f" {...P} /><circle r={92} fill="#e8453a" {...P} /><path d="M-60,-60 Q0,0 -60,60 M0,-90 Q50,0 0,90 M60,-66 Q90,0 60,66" stroke="#fff" strokeWidth={16} fill="none" /><Ojitos y={-6} sep={30} r={17} tipo="feliz" piel="#e8453a" /></g>
      </Tarj>
      <Tarj x={540} y={1330} s={1.15 * pop(f, 42)} c="#d8f2ff">
        <path d="M-80,-120 L80,-120 L60,140 L-60,140 Z" fill="#eaf8ff" {...P} /><path d={`M-72,${-60 + 60 * lin(f, [46, 76], [0, 1])} L72,${-60 + 60 * lin(f, [46, 76], [0, 1])} L58,134 L-58,134 Z`} fill="#4ab8f0" /><path d="M30,-10 L70,-180 L120,-190" stroke="#e8453a" strokeWidth={14} fill="none" /><Ojitos y={50} sep={26} r={15} tipo="feliz" piel="#4ab8f0" /><Boquita y={86} w={16} />
      </Tarj>
    </LaminaDoc>
  );
};
const P26: React.FC = () => { // Y mejor despierto,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={300} cy={980} s={1.3}><Cabina><ChelaAsiento cab={{ dormido: true, boca: 'plana' }} /><DiegoAsiento mov={salto(f, 4, 60)} cab={{ boca: 'mastica', cejas: 'arriba' }} p={pose('pulgar', f)} /></Cabina></Cam><Palomita x={840} y={620} s={1.1 * pop(f, 8)} /></Stage>;
};
const P27: React.FC = () => { // porque dormido tragas menos.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={790} cy={980} s={ip(f, [0, 56], [1.25, 1.45])}><Cabina noche><ChelaAsiento cab={{ dormido: true, boca: f % 40 < 20 ? 'o' : 'plana' }} /><DiegoAsiento cab={{ boca: 'mastica', mira: [1, 0] }} /></Cabina></Cam><Zzz x={760} y={680} s={1.4} />
    <g transform={`translate(200,1420) scale(${pop(f, 16)})`}><circle r={120} fill="#fff7ea" {...P} strokeWidth={8} /><path d="M0,-70 C40,-20 56,6 56,30 A56,56 0 0 1 -56,30 C-56,6 -40,-20 0,-70 Z" fill="#6ec8ff" {...P} /><path d="M80,-40 L80,50 M50,24 L80,60 L110,24" stroke="#e8303a" strokeWidth={16} fill="none" strokeLinecap="round" /></g></Stage>;
};
const P28: React.FC = () => { // ¿Llevas bebé?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.08}><Cabina><Persona r={MARIANA} x={540} y={1130} s={0.98} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1] }} brazoI={{ e: [-250, 230], m: [-60, 300], mano: 'abierta' }} brazoD={{ e: [250, 230], m: [120, 290], mano: 'abierta' }} /><BebeEnvuelto x={560} y={1230} s={1.15} /></Cabina></Cam>
    {[0, 1, 2].map((k) => <Gota key={k} x={420 + k * 130} y={1130 + ((f * 5 + k * 30) % 90)} s={1} />)}</Stage>;
};
const P29: React.FC = () => { // Dale pecho o biberón.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 46], [1.15, 1.3])}><Cabina><Persona r={MARIANA} x={540} y={1130} s={0.98} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 1], parpado: 0.2 }} brazoI={{ e: [-250, 230], m: [-60, 300], mano: 'abierta' }} brazoD={{ e: [270, 160], m: [190, 60], mano: 'puño' }} /><BebeEnvuelto x={500} y={1240} s={1.15} bebe /><Biberon x={650} y={1215} s={0.75} r={-68 + Math.sin(f / 4) * 3} /></Cabina></Cam><Palomita x={870} y={600} s={pop(f, 14)} /></Stage>;
};
const P30: React.FC = () => { // ¿Vas con gripa?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={980} s={1.15}><Cabina><Persona r={DIEGO} x={540} y={1150} s={1.05} mov={susto(f, 10)} cabeza={{ boca: 'ondulada', cejas: 'cansado', parpado: 0.5, ojeras: 0.8, rubor: 1 }} brazoD={{ e: [230, 180], m: [110, 10], mano: 'puño' }} />
    <ellipse cx={540} cy={968} rx={30} ry={24} fill="#ff4a4a" {...P} strokeWidth={5} /><path d={`M510,1010 L600,1000 L620,1100 Q560,1130 500,1090 Z`} fill="#fff" {...P} strokeWidth={5} /></Cabina></Cam>
    <Bacteria x={180} y={680} s={0.8 * pop(f, 4)} c="#aef04e" baila={1} /><Bacteria x={900} y={760} s={0.7 * pop(f, 10)} c="#c88af0" baila={1} seed={2} /></Stage>;
};
const P31: React.FC = () => { // El tubito se hincha y se atora más.
  const f = useCurrentFrame();
  const h = ip(f, [6, 44], [0, 1], L);
  return (
    <Stage bokeh={false}>
      <Cam cx={720} cy={1200} s={1.27}><Oido hunde={1} fuera={8} dentro={2} hincha={h} duele={h > 0.7} />
        {[[660, 1290], [700, 1400], [790, 1480]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${h})`}><path d="M-50,0 Q-56,-40 -10,-42 Q20,-66 44,-24 Q64,10 30,34 Q-30,52 -50,0 Z" fill="#c8e060" {...P} strokeWidth={5} /><Ojitos y={-6} sep={16} r={10} tipo="enojo" piel="#c8e060" /></g>)}
      </Cam>
      <Callout x={690} y={1370} tx={600} ty={1560} t="Inflamada por la gripa" o={lin(f, [16, 24], [0, 1])} s={1.0} />
    </Stage>
  );
};
const P32: React.FC = () => { // Si duele mucho, sale líquido o sigues tapado por días,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Tarj x={290} y={820} s={1.05 * pop(f, 0)} c="#ffd8d0"><g transform="translate(-10,0) scale(0.8)"><CabezaPersona r={DIEGO} boca="dientes" cejas="preocupado" parpado={0.5} /></g><RayoDolor x={140} y={-80} s={1} /></Tarj>
      <Tarj x={790} y={820} s={1.05 * pop(f, 32)} c="#d8f2ff">
        <path d="M-20,-130 Q100,-140 96,-20 Q92,50 40,80 Q10,140 -40,120 Q-70,100 -50,40 Z" fill={DIEGO.piel} {...P} /><path d="M0,-90 Q64,-90 58,-20 Q50,30 0,40 M-10,-40 Q30,-40 20,0" stroke={DIEGO.pielS} strokeWidth={14} fill="none" strokeLinecap="round" /><Gota x={-60} y={20 + ((f * 4) % 100)} s={1.6} /><Gota x={-90} y={-30 + ((f * 4 + 50) % 100)} s={1.2} />
      </Tarj>
      <Tarj x={540} y={1330} s={1.15 * pop(f, 56)} c="#fff7ea">
        <rect x={-130} y={-110} width={260} height={240} rx={20} fill="#fff" {...P} /><rect x={-130} y={-110} width={260} height={60} rx={16} fill="#e8453a" {...P} />
        {Array.from({ length: 6 }).map((_, k) => <g key={k} opacity={f > 62 + k * 6 ? 1 : 0.15}><path d={`M${-96 + (k % 3) * 78},${-20 + Math.floor(k / 3) * 74} l34,34 m0,-34 l-34,34`} stroke="#e8303a" strokeWidth={10} strokeLinecap="round" /></g>)}
      </Tarj>
    </LaminaDoc>
  );
};
const P33: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={960} s={1.2}><Consultorio piso={1420}>
        <Persona r={DIEGO} x={320} y={1110} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} />
        <Persona r={RAMIRO} x={760} y={1090} s={0.92} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-230, 90], m: [-250, -120], mano: 'puño' }} />
        <g transform="translate(500,960) rotate(-20)"><rect x={-14} y={-10} width={28} height={120} rx={12} fill="#3a3a4c" {...P} strokeWidth={5} /><path d="M-60,-46 L20,-30 L20,10 L-60,0 Z" fill="#8a98ac" {...P} strokeWidth={5} /><circle cx={-70} cy={-22} r={30} fill="#fff6a0" opacity={0.5 + 0.2 * Math.sin(f / 3)} /></g>
      </Consultorio>
      <rect x={-200} y={1420} width={1500} height={500} fill="#c8905a" {...P} /><rect x={-200} y={1420} width={1500} height={30} fill="#e8b078" /></Cam>
    </Stage>
  );
};
const P34: React.FC = () => { // Y si tu vecino bosteza en el aterrizaje…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 60], [540, 660])} cy={990} s={ip(f, [0, 70], [1.05, 1.25])} ><Cabina inclina={4 + Math.sin(f / 2) * 0.6}><DiegoAsiento cab={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} /><Persona r={TONO} x={790} y={1130} s={0.84} cabeza={{ boca: 'bostezo', dormido: true, cejas: 'arriba' }} {...pose('celebra', 0)} /></Cabina></Cam></Stage>;
};
const P35: React.FC = () => { // no está aburrido:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={300} cy={980} s={1.3}><Cabina><Persona r={TONO} x={790} y={1130} s={0.84} cabeza={{ boca: 'bostezo', dormido: true }} /><DiegoAsiento cab={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }} p={{ brazoD: { e: [250, 100], m: [210 + Math.sin(f / 2) * 24, -90], mano: 'señala' } }} /></Cabina></Cam><Tache x={860} y={640} s={pop(f, 8)} /></Stage>;
};
const P36: React.FC = () => { // se está destapando.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={990} s={ip(f, [0, 100], [1.02, 1.14])}><Cabina><Persona r={TONO} x={790} y={1130} s={0.84} mov={salto(f, 14, 80)} cabeza={f < 14 ? { boca: 'bostezo', dormido: true } : { boca: 'grande', cejas: 'arriba' }} {...(f < 14 ? {} : pose('pulgar', f))} /><DiegoAsiento mov={salto(f, 24, 80)} cab={{ boca: 'grande', cejas: 'arriba', ojoGuino: f > 50 }} p={pose('celebra', f)} /></Cabina></Cam>
      {f > 12 && [640, 940].map((x) => <Impacto key={x} x={x} y={960} t={(f - 12) / 18} r={200} c="#fff6a0" />)}
      {f > 12 && <Cifra x={540} y={1610} texto="¡POP!" s={0.75 * pop(f, 12)} />}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [79, P2, 'zoom'], [168, P3, 'barrido'], [219, P4, 'empuje'], [275, P5, 'zoom'], [308, P6, 'iris'], [358, P7, 'zoom'], [452, P8, 'destello'], [484, P9, 'fundido'],
  [578, P10, 'barrido'], [672, P11, 'zoom'], [731, P12, 'destello'], [785, P13, 'barrido'], [809, P14, 'empuje'], [850, P15, 'zoom'], [891, P16, 'fundido'], [968, P17, 'zoom'],
  [1017, P18, 'destello'], [1096, P19, 'fundido'], [1130, P20, 'barrido'], [1155, P21, 'barrido'], [1186, P22, 'zoom'], [1236, P23, 'destello'], [1275, P24, 'barrido'], [1314, P25, 'empuje'],
  [1391, P26, 'barrido'], [1424, P27, 'fundido'], [1481, P28, 'barrido'], [1510, P29, 'iris'], [1558, P30, 'barrido'], [1587, P31, 'zoom'], [1661, P32, 'empuje'], [1767, P33, 'barrido'],
  [1798, P34, 'fundido'], [1875, P35, 'zoom'], [1910, P36, 'destello'],
];
const CLAVES = ['avión?', 'tímpano', 'agua.', 'cuartito', 'igual.', 'presión', 'hunde.', 'apagado.', 'tubito', 'Eustaquio.', 'cerrada.', 'tragas', '¡pop!', 'empareja.', 'chicle,', 'despierto,', 'biberón.', 'gripa?', 'atora', 'médico.', 'bosteza', 'destapando.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
