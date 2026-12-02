/**
 * Más escenarios detallados y utilería (2026-12-02, tanda de 3 videos).
 * Baño, Parque (de día), SalaTomografia, Aula (pizarrón), Lab3D (cámara de profundidad) + Bacilo (lactobacilo),
 * Gardnerella, PlacaPetri, Robot (IA), Esqueleto (de puntos y líneas), Balanza, Grasita, Musculito, Columna,
 * Tomografo, CorteTomografia, Lupa, Rayo de dolor, Icono (azúcar, corazón, luna, pulmón, hueso, cerebro…).
 * Coordenadas del mundo 1080×1920 (usar dentro de <Cam>). Sin texto en escena salvo cifras. Contorno INK en todo.
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd, mix, Gota } from './base';
import { Ojitos, Boquita } from './Cuerpo';
import type { Ojos } from './Cuerpo';
import { Planta, Piso } from './Escenarios';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';
const uidOf = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

// ================= escenarios =================
/** Baño: azulejos, espejo empañado con marco, lavabo con llave, cortina de regadera, toallas colgadas, plantita, repisa con frascos. children delante del espejo; luego el lavabo */
export const Bano: React.FC<{ lavaboY?: number; children?: React.ReactNode; vapor?: boolean }> = ({ lavaboY = 1380, children, vapor = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3a6a7a" />
      {Array.from({ length: 30 }).map((_, r) => Array.from({ length: 20 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 100 + 4} y={-300 + r * 100 + 4} width={92} height={92} rx={8} fill={(r + c) % 2 ? '#4a7a8a' : '#457484'} />))}
      <rect x={-400} y={980} width={1880} height={22} fill="#2a5a6a" {...P} strokeWidth={4} />
      {/* cortina de regadera */}
      <rect x={-380} y={380} width={20} height={20} fill="#c8ccd8" />
      <line x1={-400} y1={400} x2={170} y2={400} stroke={INK} strokeWidth={12} />
      <path d={`M-400,400 ${Array.from({ length: 10 }).map((_, i) => `Q${-370 + i * 56},${1500 + Math.sin(f / 20 + i) * 10} ${-344 + i * 56},400`).join(' ')} L150,400 L150,1500 L-400,1500 Z`} fill="#f59ac0" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-340 + i * 56} y1={420} x2={-340 + i * 56 + Math.sin(f / 20 + i) * 6} y2={1480} stroke="#d87aa0" strokeWidth={10} />)}
      {Array.from({ length: 10 }).map((_, i) => <circle key={'a' + i} cx={-370 + i * 56} cy={400} r={9} fill="#fff" stroke={INK} strokeWidth={3} />)}
      {/* espejo empañado */}
      <rect x={260} y={420} width={560} height={500} rx={40} fill="#c8a060" {...P} />
      <rect x={286} y={446} width={508} height={448} rx={28} fill="#bfe3f5" />
      <path d="M320,480 L460,480 L300,760 Z" fill="#fff" opacity={0.35} />
      <rect x={286} y={446} width={508} height={448} rx={28} fill="#fff" opacity={vapor ? 0.25 + 0.05 * Math.sin(f / 20) : 0} />
      <circle cx={680} cy={560} r={30} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} />
      {/* repisa con frascos */}
      <rect x={870} y={700} width={240} height={22} rx={6} fill="#c8a060" {...P} strokeWidth={5} />
      {['#ff8ac0', '#7ed957', '#ffd23f'].map((c, i) => <g key={c}><rect x={890 + i * 70} y={620} width={50} height={80} rx={12} fill={c} {...P} strokeWidth={4} /><rect x={900 + i * 70} y={600} width={30} height={22} rx={4} fill="#fff" stroke={INK} strokeWidth={3} /></g>)}
      {/* toallero con toallas */}
      <rect x={860} y={820} width={260} height={14} rx={7} fill="#c8ccd8" {...P} strokeWidth={4} />
      <path d="M880,828 L960,828 L960,1080 Q920,1100 880,1080 Z" fill="#3fb8a8" {...P} strokeWidth={5} />
      <path d="M980,828 L1080,828 L1080,1040 Q1030,1060 980,1040 Z" fill="#ffd23f" {...P} strokeWidth={5} />
      {[0, 1].map((k) => <line key={k} x1={890 + k * 100} x2={950 + k * 100} y1={1040 - k * 20} y2={1040 - k * 20} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} />)}
      <Planta x={1040} y={600} s={0.6} />
      {/* vapor */}
      {vapor && [0, 1, 2, 3].map((k) => { const p = ((f / 60 + k / 4) % 1); return <circle key={k} cx={-200 + k * 110 + p * 60} cy={1300 - p * 900} r={50 + p * 60} fill="#fff" opacity={0.12 * (1 - p)} />; })}
      {children}
      {/* lavabo */}
      <rect x={-400} y={lavaboY} width={1880} height={900} fill="#2a4a56" />
      <path d={`M160,${lavaboY - 30} L920,${lavaboY - 30} L900,${lavaboY + 60} Q540,${lavaboY + 110} 180,${lavaboY + 60} Z`} fill="#f4f6f8" {...P} />
      <ellipse cx={540} cy={lavaboY - 30} rx={300} ry={30} fill="#dfe6ee" {...P} strokeWidth={5} />
      <g transform={`translate(800,${lavaboY - 40})`}><rect x={-14} y={-90} width={28} height={90} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /><path d="M-14,-90 L-14,-110 L70,-110 L70,-80" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M-14,-90 L-14,-110 L70,-110 L70,-80" fill="none" stroke="#c8ccd8" strokeWidth={12} strokeLinecap="round" /></g>
      <g transform={`translate(300,${lavaboY - 50})`}><rect x={-26} y={-90} width={52} height={90} rx={14} fill="#ff8ac0" {...P} strokeWidth={4} /><rect x={-8} y={-118} width={16} height={30} fill="#fff" stroke={INK} strokeWidth={3} /></g>
      <g transform={`translate(640,${lavaboY - 46}) rotate(-20)`}><rect x={-60} y={-10} width={120} height={20} rx={8} fill="#6ec8ff" {...P} strokeWidth={4} /><rect x={30} y={-24} width={34} height={16} rx={4} fill="#fff" stroke={INK} strokeWidth={3} /></g>
    </g>
  );
};

/** Parque de día: cielo, nubes, sol, árboles, camino curvo, banca, farol, arbustos con flores y pajaritos */
export const Parque: React.FC<{ camino?: number; children?: React.ReactNode }> = ({ camino = 1420, children }) => {
  const f = useCurrentFrame();
  const id = 'pq' + uidOf(useId());
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5ab0e8" /><stop offset="1" stopColor="#bfe6fa" /></linearGradient></defs>
      <rect x={-400} y={-300} width={1880} height={2600} fill={`url(#${id})`} />
      <g transform="translate(880,560)"><circle r={130} fill="#ffe26a" opacity={0.2} /><circle r={70} fill="#ffe26a" {...P} /></g>
      {[0, 1, 2].map((k) => { const cx = -300 + ((f * (0.4 + k * 0.2) + k * 600) % 1900); return <g key={k} transform={`translate(${cx},${520 + k * 120})`}><ellipse rx={100} ry={40} fill="#fff" {...P} strokeWidth={4} /><ellipse cx={50} cy={-26} rx={60} ry={40} fill="#fff" /><ellipse cx={-40} cy={-20} rx={50} ry={34} fill="#fff" /></g>; })}
      {/* colinas */}
      <path d={`M-400,${camino - 300} Q100,${camino - 460} 600,${camino - 320} Q1000,${camino - 420} 1480,${camino - 300} L1480,2300 L-400,2300 Z`} fill="#6ac04a" {...P} />
      {/* árboles */}
      {[[-200, camino - 260, 1], [180, camino - 330, 0.8], [760, camino - 300, 0.9], [1180, camino - 260, 1.1]].map(([tx, ty, ts], i) => (
        <g key={i} transform={`translate(${tx},${ty}) scale(${ts})`}>
          <rect x={-26} y={-60} width={52} height={200} fill="#8a5a3a" {...P} />
          <circle cx={0} cy={-180} r={130} fill="#3a9a3a" {...P} />
          <circle cx={-80} cy={-130} r={80} fill="#4cba4a" {...P} />
          <circle cx={80} cy={-120} r={86} fill="#4cba4a" {...P} />
          <circle cx={-30} cy={-230} r={40} fill="#7ed957" opacity={0.6} />
          {[[-60, -150], [40, -200], [70, -110]].map(([ax, ay], k) => <circle key={k} cx={ax} cy={ay} r={10} fill="#ff5a5a" stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      {/* pajaritos */}
      {[0, 1].map((k) => { const bx = ((f * 3 + k * 500) % 1800) - 300; return <path key={k} d={`M${bx},${700 + k * 60} q20,${-14 + Math.sin(f / 3) * 8} 40,0 q20,${-14 + Math.sin(f / 3) * 8} 40,0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />; })}
      {/* camino */}
      <path d={`M-400,${camino} Q540,${camino - 60} 1480,${camino} L1480,${camino + 260} Q540,${camino + 200} -400,${camino + 260} Z`} fill="#e8c890" {...P} />
      {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={-350 + i * 160} cy={camino + 100 + (i % 2) * 40} rx={24} ry={10} fill="#c8a060" />)}
      <rect x={-400} y={camino + 230} width={1880} height={800} fill="#5aae3a" />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-380 + i * 64},${camino + 330 + (i % 3) * 120} l8,-24 l8,24`} fill="none" stroke="#3a8a2a" strokeWidth={5} />)}
      {/* banca y farol */}
      <g transform={`translate(880,${camino - 30})`}>
        <rect x={-150} y={-120} width={300} height={24} rx={6} fill="#c87a3a" {...P} strokeWidth={5} />
        <rect x={-150} y={-80} width={300} height={24} rx={6} fill="#c87a3a" {...P} strokeWidth={5} />
        <rect x={-160} y={-20} width={320} height={26} rx={6} fill="#c87a3a" {...P} strokeWidth={5} />
        {[-130, 130].map((lx) => <rect key={lx} x={lx - 8} y={-120} width={16} height={160} fill="#3a3a4a" {...P} strokeWidth={4} />)}
      </g>
      {/* arbustos con flores */}
      {[[-120, camino + 20], [420, camino + 10], [1160, camino + 30]].map(([bx, by], i) => (
        <g key={i} transform={`translate(${bx},${by})`}>
          <ellipse rx={130} ry={70} fill="#3a9a3a" {...P} />
          {Array.from({ length: 5 }).map((_, k) => <circle key={k} cx={-80 + k * 40} cy={-30 + (k % 2) * 24} r={12} fill={['#ff8ac0', '#ffd23f', '#fff'][k % 3]} stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      {children}
    </g>
  );
};

/** Sala de tomografía: pared clara, ventanita de control con monitores, el tomógrafo (dona) y la camilla. children = paciente acostado (se dibuja antes de la dona) */
export const SalaTomografia: React.FC<{ desliza?: number; children?: React.ReactNode }> = ({ desliza = 0, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#2e5a6a" />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-400 + i * 220} y={-300} width={110} height={1700} fill="#336474" />)}
      <rect x={-400} y={1420} width={1880} height={900} fill="#c8d4e4" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-400 + i * 200} x2={-400 + i * 200 + 120} y1={1420} y2={2300} stroke="#a8b4c8" strokeWidth={5} />)}
      {/* ventanita del cuarto de control */}
      <rect x={-60} y={440} width={420} height={280} rx={16} fill="#8a9ac8" {...P} />
      <rect x={-40} y={460} width={380} height={240} rx={10} fill="#1a2a4a" />
      {[0, 1].map((k) => <g key={k}><rect x={-10 + k * 180} y={520} width={150} height={110} rx={8} fill="#2f6f9e" stroke={INK} strokeWidth={4} /><circle cx={65 + k * 180} cy={575} r={38} fill="none" stroke="#9fd4ff" strokeWidth={5} /><circle cx={65 + k * 180} cy={575} r={14 + Math.sin(f / 10 + k) * 4} fill="#9fd4ff" opacity={0.6} /></g>)}
      {/* señal de radiación (símbolo, sin texto) */}
      <g transform="translate(860,560)"><circle r={60} fill="#ffd23f" {...P} />{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0,0 L-26,-44 A50,50 0 0 1 26,-44 Z" fill={INK} />)}<circle r={12} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>
      {/* tomógrafo */}
      <g transform="translate(700,1100)">
        <rect x={-220} y={200} width={440} height={130} rx={20} fill="#dfe6ee" {...P} />
        <circle r={300} fill="#f4f6f8" {...P} />
        <circle r={300} fill="none" stroke="#c8d4e4" strokeWidth={30} />
        <circle r={160} fill="#2a3a5a" {...P} />
        <circle r={190} fill="none" stroke="#3fb8a8" strokeWidth={10} strokeDasharray="30 20" strokeDashoffset={f * 6} />
        <circle cx={200} cy={-200} r={14} fill="#7ed957" stroke={INK} strokeWidth={3} opacity={0.5 + 0.5 * Math.sin(f / 5)} />
      </g>
      {/* camilla */}
      <rect x={-300 + desliza * 400} y={1060} width={720} height={60} rx={24} fill="#c8ccd8" {...P} />
      <rect x={-200} y={1120} width={60} height={300} fill="#8a9ac8" {...P} strokeWidth={5} />
      <g transform={`translate(${desliza * 400},0)`}>{children}</g>
      {/* frente de la dona (tapa la parte del paciente que entra) */}
      <path d="M700,800 A300,300 0 0 1 700,1400 A300,300 0 0 1 700,800 Z M700,940 A160,160 0 0 0 700,1260 A160,160 0 0 0 700,940 Z" fill="#f4f6f8" fillRule="evenodd" {...P} />
      <path d="M560,960 A170,170 0 0 1 840,960" fill="none" stroke="#3fb8a8" strokeWidth={8} />
    </g>
  );
};

/** Aula con pizarrón verde (sin texto), gis, borrador, reloj y mapa del cuerpo */
export const Aula: React.FC<{ children?: React.ReactNode; piso?: number; pizarron?: React.ReactNode }> = ({ children, piso = 1460, pizarron }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#c8a070" />
    {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={-400 + i * 100} y={-300} width={50} height={piso + 300} fill="#c09868" />)}
    <rect x={-400} y={piso - 240} width={1880} height={240} fill="#8a5a3a" {...P} />
    <rect x={-400} y={piso - 252} width={1880} height={16} fill="#a8774e" {...P} strokeWidth={4} />
    <Piso y={piso} color="#5a3424" />
    {/* pizarrón */}
    <rect x={60} y={460} width={960} height={640} rx={12} fill="#6a4a2a" {...P} />
    <rect x={84} y={484} width={912} height={592} rx={6} fill="#2f5a46" />
    <path d="M120,520 L300,540 M700,1000 L900,1020" stroke="#fff" strokeOpacity={0.08} strokeWidth={30} strokeLinecap="round" />
    {pizarron}
    <rect x={60} y={1090} width={960} height={26} rx={6} fill="#8a5a3a" {...P} strokeWidth={5} />
    <rect x={180} y={1074} width={50} height={18} rx={6} fill="#fff" stroke={INK} strokeWidth={3} />
    <rect x={780} y={1066} width={110} height={28} rx={6} fill="#3a3a4a" {...P} strokeWidth={4} /><rect x={780} y={1066} width={110} height={10} fill="#e8c070" />
    {children}
  </g>
);

/** Laboratorio de movimiento: piso con línea de caminata, cámara de profundidad en tripié, monitor y luces */
export const Lab3D: React.FC<{ children?: React.ReactNode; piso?: number }> = ({ children, piso = 1440 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#24305a" />
      {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={-400 + i * 120} x2={-400 + i * 120} y1={-300} y2={piso} stroke="#2e3c6a" strokeWidth={6} />)}
      {Array.from({ length: 16 }).map((_, i) => <line key={'h' + i} x1={-400} x2={1480} y1={-300 + i * 120} y2={-300 + i * 120} stroke="#2e3c6a" strokeWidth={6} />)}
      {/* lámparas del techo */}
      {[100, 540, 980].map((lx) => <g key={lx}><path d={`M${lx - 80},460 L${lx + 80},460 L${lx + 220},${piso} L${lx - 220},${piso} Z`} fill="#bfe8ff" opacity={0.05} /><rect x={lx - 80} y={440} width={160} height={22} rx={8} fill="#e8ecf4" {...P} strokeWidth={4} /></g>)}
      <rect x={-400} y={piso} width={1880} height={900} fill="#1a2240" {...P} />
      {Array.from({ length: 12 }).map((_, i) => <line key={'p' + i} x1={540 + (i - 6) * 60} x2={540 + (i - 6) * 300} y1={piso} y2={2300} stroke="#2a3460" strokeWidth={5} />)}
      <path d={`M-400,${piso + 120} L1480,${piso + 120}`} stroke="#3fb8a8" strokeWidth={10} strokeDasharray="60 30" strokeDashoffset={-f * 4} />
      {/* cámara de profundidad en tripié */}
      <g transform={`translate(80,${piso})`}>
        {[-1, 0, 1].map((k) => <line key={k} x1={0} y1={-330} x2={k * 90} y2={0} stroke={INK} strokeWidth={10} />)}
        <rect x={-110} y={-400} width={220} height={80} rx={20} fill="#2a2a36" {...P} />
        {[-60, 0, 60].map((cx) => <circle key={cx} cx={cx} cy={-360} r={18} fill={cx === 0 ? '#ff5a5a' : '#6ec8ff'} stroke={INK} strokeWidth={4} />)}
        <path d="M110,-360 L900,-560 L900,-60 Z" fill="#ff5a5a" opacity={0.05} />
      </g>
      {/* monitor con onda */}
      <g transform="translate(900,700)">
        <rect x={-150} y={-110} width={300} height={220} rx={16} fill="#2a2a36" {...P} />
        <rect x={-130} y={-90} width={260} height={180} rx={8} fill="#123a3a" />
        <path d={Array.from({ length: 14 }).map((_, k) => `${k ? 'L' : 'M'}${-120 + k * 18},${Math.sin(k * 0.8 + f / 6) * 50}`).join(' ')} fill="none" stroke="#7ed957" strokeWidth={6} strokeLinecap="round" />
        <rect x={-14} y={110} width={28} height={80} fill="#3a3a4a" {...P} strokeWidth={4} />
      </g>
      {children}
    </g>
  );
};

// ================= personajes y utilería =================
/** Lactobacilo: bastoncito con ojitos y cachetes */
export const Bacilo: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; ojos?: Ojos; boca?: BocaN; halo?: boolean; seed?: number; baila?: number; escudo?: boolean }> = ({ x, y, s = 1, rot = 0, c = '#7ed957', ojos = 'feliz', boca = 'sonrisa', halo = false, seed = 0, baila = 0, escudo = false }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 5 + seed)) * 18 * baila;
  return (
    <g transform={`translate(${x},${y - b}) rotate(${rot + Math.sin(f / 7 + seed) * 6 * baila}) scale(${s})`}>
      {halo && <ellipse cx={0} cy={-120} rx={50} ry={14} fill="none" stroke="#ffd23f" strokeWidth={8} />}
      <rect x={-50} y={-100} width={100} height={200} rx={50} fill={c} {...P} />
      <path d="M26,-80 Q40,0 26,80" fill="none" stroke={mix(c, '#000', 0.2)} strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={-18} cy={-70} rx={14} ry={22} fill="#fff" opacity={0.45} />
      <circle cx={-28} cy={10} r={9} fill="#ff8a9a" opacity={0.6} /><circle cx={28} cy={10} r={9} fill="#ff8a9a" opacity={0.6} />
      <Ojitos y={-20} sep={20} r={15} tipo={ojos} piel={c} />
      <Boquita y={20} tipo={boca} w={14} />
      {escudo && <g transform="translate(46,40)"><path d="M0,-40 L40,-30 Q40,20 0,44 Q-40,20 -40,-30 Z" fill="#6ec8ff" {...P} strokeWidth={5} /><path d="M0,-24 L0,30 M-24,0 L24,0" stroke="#fff" strokeWidth={8} /></g>}
    </g>
  );
};

/** Gardnerella: bacteria morada en forma de bolita alargada; villana (antifaz) o buena (aureola) */
export const Gardnerella: React.FC<{ x: number; y: number; s?: number; c?: string; antifaz?: number; halo?: boolean; ojos?: Ojos; boca?: BocaN; enojo?: boolean; seed?: number; baila?: number; llamas?: boolean }> = ({ x, y, s = 1, c = '#9a6ae0', antifaz = 0, halo = false, ojos = 'normal', boca = 'sonrisa', enojo = false, seed = 0, baila = 0, llamas = false }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 5 + seed)) * 16 * baila;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s})`}>
      {llamas && [-60, 0, 60].map((lx, i) => <path key={i} transform={`translate(${lx},${-90 - Math.sin(f / 3 + i) * 6})`} d="M0,30 C-30,30 -34,0 -14,-24 C-10,-6 0,-6 0,-16 C0,-40 14,-50 8,-66 C34,-44 40,-16 30,6 C24,22 14,30 0,30 Z" fill="#ff6a3a" stroke={INK} strokeWidth={4} />)}
      {halo && <ellipse cx={0} cy={-104} rx={56} ry={14} fill="none" stroke="#ffd23f" strokeWidth={8} />}
      <ellipse rx={92} ry={74} fill={c} {...P} />
      {[[40, 30], [-46, 34], [20, -44], [-30, -40], [60, -10]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={9} fill={mix(c, '#000', 0.25)} />)}
      <ellipse cx={-34} cy={-36} rx={24} ry={11} fill="#fff" opacity={0.4} />
      <Ojitos y={-4} sep={26} r={17} tipo={ojos} piel={c} />
      {enojo && [-1, 1].map((sg) => <line key={sg} x1={sg * 10} x2={sg * 46} y1={-30} y2={-40} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
      {antifaz > 0 && <g opacity={antifaz}><path d="M-80,-24 Q-40,-44 0,-20 Q40,-44 80,-24 L76,14 Q40,26 0,6 Q-40,26 -76,14 Z" fill={INK} /><circle cx={-26} cy={-6} r={11} fill="#fff" /><circle cx={26} cy={-6} r={11} fill="#fff" /></g>}
      <Boquita y={34} tipo={boca} w={18} />
    </g>
  );
};

/** Placa de Petri con colonia de bacteritas de colores */
export const PlacaPetri: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string; n?: number; seed?: number; brillo?: number }> = ({ x, y, s = 1, c = '#7ed957', c2 = '#ffd23f', n = 7, seed = 0, brillo = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {brillo > 0 && <circle r={130} fill={c} opacity={0.25 * brillo} />}
      <ellipse cx={0} cy={10} rx={100} ry={30} fill="#000" opacity={0.2} />
      <circle r={96} fill="#e6f4ff" {...P} />
      <circle r={80} fill="#fff4d8" stroke={INK} strokeWidth={3} />
      {Array.from({ length: n }).map((_, i) => {
        const a = rnd(i + seed * 13) * Math.PI * 2, r = rnd(i + seed * 7 + 3) * 54;
        const bx = Math.cos(a + f / 80) * r, by = Math.sin(a + f / 80) * r;
        const cc = i % 3 === 0 ? c2 : c;
        return <g key={i}><ellipse cx={bx} cy={by} rx={16} ry={11} fill={cc} stroke={INK} strokeWidth={3} transform={`rotate(${rnd(i + seed) * 180},${bx},${by})`} /><circle cx={bx - 4} cy={by - 2} r={2.5} fill={INK} /><circle cx={bx + 4} cy={by - 2} r={2.5} fill={INK} /></g>;
      })}
      <path d="M-60,-60 A84,84 0 0 1 20,-84" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** Robot de IA: cabeza-monitor con ojitos de pantalla, antena, cuerpo, brazos */
export const Robot: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'normal' | 'susto' | 'escanea'; brazo?: number; libreta?: boolean }> = ({ x, y, s = 1, ojos = 'normal', brazo = 0, libreta = false }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 8) * 6;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`}>
      <ellipse cx={0} cy={330} rx={150} ry={22} fill="#000" opacity={0.25} />
      <rect x={-110} y={60} width={220} height={220} rx={40} fill="#c8d4e4" {...P} />
      <rect x={-70} y={110} width={140} height={90} rx={14} fill="#2a3a5a" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((k) => <circle key={k} cx={-40 + k * 40} cy={155} r={10} fill={['#ff5a5a', '#ffd23f', '#7ed957'][k]} opacity={(Math.floor(f / 8) + k) % 3 === 0 ? 1 : 0.35} />)}
      {[-1, 1].map((sg) => <g key={sg}><path d={`M${sg * 110},110 Q${sg * 170},${150 - (sg > 0 ? brazo : 0) * 120} ${sg * 160},${230 - (sg > 0 ? brazo : 0) * 200}`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M${sg * 110},110 Q${sg * 170},${150 - (sg > 0 ? brazo : 0) * 120} ${sg * 160},${230 - (sg > 0 ? brazo : 0) * 200}`} fill="none" stroke="#a8b4c8" strokeWidth={22} strokeLinecap="round" /><circle cx={sg * 160} cy={230 - (sg > 0 ? brazo : 0) * 200} r={26} fill="#a8b4c8" {...P} strokeWidth={5} /></g>)}
      {libreta && <g transform="translate(-170,200) rotate(-10)"><rect x={-50} y={-70} width={100} height={130} rx={8} fill="#fff" {...P} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <line key={k} x1={-34} x2={34} y1={-40 + k * 26} y2={-40 + k * 26} stroke="#6ec8ff" strokeWidth={5} />)}</g>}
      <rect x={-20} y={30} width={40} height={40} fill="#8a9ac8" {...P} strokeWidth={4} />
      <rect x={-150} y={-160} width={300} height={200} rx={40} fill="#e8ecf4" {...P} />
      <rect x={-124} y={-136} width={248} height={150} rx={26} fill="#123a3a" stroke={INK} strokeWidth={4} />
      {ojos === 'feliz' && [-1, 1].map((sg) => <path key={sg} d={`M${sg * 50 - 26},-50 Q${sg * 50},-86 ${sg * 50 + 26},-50`} fill="none" stroke="#7affd9" strokeWidth={12} strokeLinecap="round" />)}
      {ojos === 'normal' && [-1, 1].map((sg) => <rect key={sg} x={sg * 50 - 16} y={-90 + (Math.floor(f / 6) % 30 === 0 ? 20 : 0)} width={32} height={Math.floor(f / 6) % 30 === 0 ? 6 : 48} rx={10} fill="#7affd9" />)}
      {ojos === 'susto' && [-1, 1].map((sg) => <circle key={sg} cx={sg * 50} cy={-62} r={28} fill="none" stroke="#7affd9" strokeWidth={10} />)}
      {ojos === 'escanea' && <g><rect x={-110} y={-96} width={220} height={50} rx={20} fill="#7affd9" opacity={0.25} /><rect x={-110 + ((f * 8) % 190)} y={-96} width={30} height={50} rx={12} fill="#7affd9" /></g>}
      <path d="M-30,-14 Q0,0 30,-14" fill="none" stroke="#7affd9" strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={-160} x2={0} y2={-220} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-230} r={18} fill="#ff5a5a" {...P} strokeWidth={4} />
      <circle cx={0} cy={-230} r={34} fill="#ff5a5a" opacity={0.2 + 0.2 * Math.sin(f / 4)} />
    </g>
  );
};

/** Esqueleto de puntos y líneas (captura de movimiento) que camina. resalta: 'cadera' | 'torso' | 'brazos' | 'pies' */
export const Esqueleto: React.FC<{ x: number; y: number; s?: number; fase?: number; resalta?: string[]; c?: string }> = ({ x, y, s = 1, fase = 0, resalta = [], c = '#7affd9' }) => {
  const a = Math.sin(fase), b = Math.cos(fase);
  const J: Record<string, [number, number]> = {
    cabeza: [0, -330], cuello: [0, -260], hI: [-70, -240], hD: [70, -240], cI: [-80 - a * 30, -130], cD: [80 + a * 30, -130], mI: [-70 - a * 60, -30], mD: [70 + a * 60, -30],
    pecho: [0, -180], cadera: [0, -40], caI: [-40, -30], caD: [40, -30], rI: [-40 + a * 50, 120 - Math.max(0, b) * 20], rD: [40 - a * 50, 120 - Math.max(0, -b) * 20], tI: [-40 + a * 90, 280 - Math.max(0, b) * 40], tD: [40 - a * 90, 280 - Math.max(0, -b) * 40],
  };
  const H = (parte: string) => resalta.includes(parte);
  const L: [string, string, string][] = [['cuello', 'pecho', 'torso'], ['pecho', 'cadera', 'torso'], ['hI', 'hD', 'torso'], ['hI', 'cI', 'brazos'], ['cI', 'mI', 'brazos'], ['hD', 'cD', 'brazos'], ['cD', 'mD', 'brazos'],
    ['caI', 'caD', 'cadera'], ['caI', 'rI', 'pies'], ['rI', 'tI', 'pies'], ['caD', 'rD', 'pies'], ['rD', 'tD', 'pies']];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {L.map(([p, q, g], i) => <line key={i} x1={J[p][0]} y1={J[p][1]} x2={J[q][0]} y2={J[q][1]} stroke={H(g) ? '#ffd23f' : c} strokeWidth={H(g) ? 16 : 10} strokeLinecap="round" opacity={0.9} />)}
      <circle cx={J.cabeza[0]} cy={J.cabeza[1]} r={50} fill="none" stroke={c} strokeWidth={10} />
      {Object.entries(J).filter(([k]) => k !== 'cabeza').map(([k, [jx, jy]]) => {
        const g = k.startsWith('m') || k.startsWith('c') && k.length === 2 ? 'brazos' : k.startsWith('r') || k.startsWith('t') ? 'pies' : k.startsWith('ca') || k === 'cadera' ? 'cadera' : 'torso';
        return <g key={k}>{H(g) && <circle cx={jx} cy={jy} r={30} fill="#ffd23f" opacity={0.3} />}<circle cx={jx} cy={jy} r={H(g) ? 16 : 12} fill={H(g) ? '#ffd23f' : '#fff'} stroke={INK} strokeWidth={4} /></g>;
      })}
    </g>
  );
};

/** Balanza de dos platos; inclina -1..1 (positivo baja el derecho) */
export const Balanza: React.FC<{ x: number; y: number; s?: number; inclina?: number; izq?: React.ReactNode; der?: React.ReactNode }> = ({ x, y, s = 1, inclina = 0, izq, der }) => {
  const ang = inclina * 12;
  const dy = Math.sin((ang * Math.PI) / 180) * 260;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120,420 L120,420 L80,380 L-80,380 Z" fill="#c8a060" {...P} />
      <rect x={-16} y={-20} width={32} height={400} fill="#e0b860" {...P} />
      <g transform={`rotate(${ang})`}><rect x={-280} y={-34} width={560} height={28} rx={12} fill="#e0b860" {...P} /></g>
      <circle cx={0} cy={-20} r={24} fill="#ffd23f" {...P} />
      {[[-1, -dy], [1, dy]].map(([sg, d], i) => (
        <g key={i} transform={`translate(${(sg as number) * 260},${d as number})`}>
          <line x1={0} y1={-20} x2={-90} y2={130} stroke={INK} strokeWidth={5} /><line x1={0} y1={-20} x2={90} y2={130} stroke={INK} strokeWidth={5} />
          <g transform="translate(0,120)">{i === 0 ? izq : der}</g>
          <path d="M-130,130 Q0,190 130,130 Z" fill="#e0b860" {...P} />
        </g>
      ))}
    </g>
  );
};

/** Bloquecito de grasa (amarillo, blandito) con ojitos */
export const Grasita: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; seed?: number }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', seed = 0 }) => {
  const f = useCurrentFrame();
  const w = 1 + Math.sin(f / 6 + seed) * 0.05;
  return (
    <g transform={`translate(${x},${y}) scale(${s * w},${s / w})`}>
      <path d="M-60,40 Q-74,-20 -40,-48 Q0,-70 40,-48 Q74,-20 60,40 Q0,60 -60,40 Z" fill="#ffd86a" {...P} />
      <ellipse cx={-20} cy={-34} rx={16} ry={8} fill="#fff" opacity={0.6} />
      <Ojitos y={-6} sep={20} r={12} tipo={ojos} piel="#ffd86a" />
      <Boquita y={18} tipo={boca} w={10} />
    </g>
  );
};

/** Musculito (rojo con fibras) con ojitos; pose: 'flexiona' | 'duerme' | 'normal' */
export const Musculito: React.FC<{ x: number; y: number; s?: number; pose?: 'flexiona' | 'duerme' | 'normal'; seed?: number }> = ({ x, y, s = 1, pose = 'normal', seed = 0 }) => {
  const f = useCurrentFrame();
  const fl = pose === 'flexiona' ? Math.abs(Math.sin(f / 6 + seed)) : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + fl * 0.08)},${s * (1 - fl * 0.05)})`}>
      <path d="M-60,0 Q-74,-70 0,-76 Q74,-70 60,0 Q72,64 0,70 Q-72,64 -60,0 Z" fill="#e8505b" {...P} />
      {[-30, 0, 30].map((lx) => <path key={lx} d={`M${lx},-60 Q${lx + 10},0 ${lx},60`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />)}
      <Ojitos y={-10} sep={22} r={14} tipo={pose === 'duerme' ? 'cerrados' : pose === 'flexiona' ? 'feliz' : 'normal'} piel="#e8505b" />
      <Boquita y={22} tipo={pose === 'duerme' ? 'o' : 'grande'} w={12} />
      {pose === 'flexiona' && [-1, 1].map((sg) => <g key={sg}><path d={`M${sg * 60},-10 L${sg * 110},${-40 - fl * 30}`} stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d={`M${sg * 60},-10 L${sg * 110},${-40 - fl * 30}`} stroke="#e8505b" strokeWidth={12} strokeLinecap="round" /><circle cx={sg * 116} cy={-46 - fl * 30} r={14} fill="#e8505b" stroke={INK} strokeWidth={4} /></g>)}
      {pose === 'duerme' && <g transform="translate(60,-80)">{[0, 1].map((k) => <path key={k} d={`M${k * 24},${-k * 30} h20 l-20,20 h20`} fill="none" stroke="#fff" strokeWidth={5} />)}</g>}
    </g>
  );
};

/** Columna vertebral vertical (vértebras con discos) */
export const Columna: React.FC<{ x: number; y: number; s?: number; n?: number; dolor?: number }> = ({ x, y, s = 1, n = 7, dolor = -1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} transform={`translate(0,${i * 90})`}>
          {i === dolor && <circle r={80} fill="#ff3a3a" opacity={0.3 + 0.15 * Math.sin(f / 3)} />}
          <rect x={-70} y={-30} width={140} height={60} rx={20} fill="#f4ecd8" {...P} />
          <path d="M-70,0 L-110,-10 M70,0 L110,-10" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          {i < n - 1 && <rect x={-56} y={30} width={112} height={30} rx={12} fill="#6ec8ff" stroke={INK} strokeWidth={4} />}
        </g>
      ))}
    </g>
  );
};

/** Corte de tomografía del abdomen (círculo gris con anillo de músculo y capa de grasa) */
export const CorteTomografia: React.FC<{ x: number; y: number; s?: number; grasa?: number; musculo?: number }> = ({ x, y, s = 1, grasa = 1, musculo = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-210} y={-210} width={420} height={420} rx={24} fill="#0b0e1e" {...P} />
    <ellipse rx={170 + grasa * 14} ry={130 + grasa * 12} fill="#ffd86a" stroke={INK} strokeWidth={4} />
    <ellipse rx={150} ry={112} fill="#c8c8d0" />
    {[[-90, 40], [90, 40], [-50, 80], [50, 80]].map(([mx, my], i) => <ellipse key={i} cx={mx} cy={my} rx={34 * musculo} ry={22 * musculo} fill="#e8505b" stroke={INK} strokeWidth={3} />)}
    {[-1, 1].map((sg) => <ellipse key={sg} cx={sg * 26} cy={-80} rx={22 * musculo} ry={40 * musculo} fill="#e8505b" stroke={INK} strokeWidth={3} />)}
    <circle cx={0} cy={70} r={30} fill="#f4ecd8" stroke={INK} strokeWidth={4} />
    <ellipse cx={-40} cy={-10} rx={40} ry={30} fill="#f59ac0" opacity={0.8} /><ellipse cx={50} cy={0} rx={36} ry={26} fill="#f59ac0" opacity={0.8} />
  </g>
);

/** Rayito de dolor (zigzag rojo con halo) */
export const RayoDolor: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  const k = 1 + Math.sin(f / 2) * 0.1;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * k})`}>
      <circle r={70} fill="#ff3a3a" opacity={0.2} />
      <path d="M-10,-70 L30,-70 L10,-14 L40,-14 L-24,80 L-6,10 L-34,10 Z" fill="#ffd23f" stroke="#e8303a" strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};

/** Lupa */
export const Lupa: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 30, children }) => {
  const id = 'lp' + uidOf(useId());
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><clipPath id={id}><circle r={90} /></clipPath></defs>
      <g transform={`rotate(${r})`}><rect x={80} y={-16} width={150} height={32} rx={14} fill="#6a4a3a" {...P} /></g>
      <circle r={90} fill="#dff4ff" opacity={0.5} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle r={90} fill="none" stroke={INK} strokeWidth={20} /><circle r={90} fill="none" stroke="#c8a060" strokeWidth={10} />
      <path d="M-50,-50 A70,70 0 0 1 0,-70" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Íconos redondos de sistemas del cuerpo (sin texto) */
export type IconoT = 'azucar' | 'corazon' | 'luna' | 'pulmon' | 'hueso' | 'cerebro' | 'rinon' | 'ojo' | 'musculo' | 'gota' | 'estomago' | 'termometro';
export const Icono: React.FC<{ x: number; y: number; s?: number; t: IconoT; c?: string }> = ({ x, y, s = 1, t, c = '#fff' }) => {
  const f = useCurrentFrame();
  const b = t === 'corazon' ? 1 + Math.max(0, Math.sin(f / 4)) * 0.1 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={70} fill={c} {...P} />
      <g transform={`scale(${b})`}>
        {t === 'azucar' && <g><rect x={-34} y={-34} width={68} height={68} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />{[[-14, -14], [14, 10], [-6, 16]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={4} fill="#c8d4e4" />)}</g>}
        {t === 'corazon' && <path d="M0,36 C-60,0 -52,-44 -22,-44 C-8,-44 0,-32 0,-22 C0,-32 8,-44 22,-44 C52,-44 60,0 0,36 Z" fill="#e8303a" stroke={INK} strokeWidth={5} />}
        {t === 'luna' && <path d="M14,-44 A44,44 0 1 0 40,24 A34,34 0 1 1 14,-44 Z" fill="#ffd23f" stroke={INK} strokeWidth={5} />}
        {t === 'pulmon' && [-1, 1].map((sg) => <path key={sg} transform={`scale(${sg},1)`} d="M8,-40 Q50,-50 46,10 Q44,44 14,40 Q6,20 8,-40 Z" fill="#f59ac0" stroke={INK} strokeWidth={5} />)}
        {t === 'hueso' && <path d="M-40,-8 L40,-8 A14,14 0 1 1 48,6 A14,14 0 1 1 40,10 L-40,10 A14,14 0 1 1 -48,-4 A14,14 0 1 1 -40,-8 Z" fill="#f4ecd8" stroke={INK} strokeWidth={5} />}
        {t === 'cerebro' && <g><path d="M-44,10 Q-50,-36 -10,-40 Q0,-50 14,-40 Q50,-40 46,4 Q50,36 10,36 Q-40,40 -44,10 Z" fill="#f59ac0" stroke={INK} strokeWidth={5} /><path d="M-20,-24 q10,10 0,20 M10,-20 q-10,14 4,24" fill="none" stroke="#c2557f" strokeWidth={4} /></g>}
        {t === 'rinon' && <path d="M-6,-44 C30,-46 44,-16 40,6 C36,34 16,46 -10,44 C-36,40 -38,18 -24,10 C-14,4 -14,-8 -24,-14 C-38,-26 -30,-42 -6,-44 Z" fill="#c8504a" stroke={INK} strokeWidth={5} />}
        {t === 'ojo' && <g><path d="M-48,0 Q0,-44 48,0 Q0,44 -48,0 Z" fill="#fff" stroke={INK} strokeWidth={5} /><circle r={18} fill="#3a7a4a" stroke={INK} strokeWidth={4} /><circle r={8} fill={INK} /></g>}
        {t === 'musculo' && <path d="M-44,20 Q-40,-30 -10,-40 Q10,-50 20,-30 L10,-10 Q30,-20 40,0 Q44,30 10,36 Z" fill="#e8505b" stroke={INK} strokeWidth={5} />}
        {t === 'gota' && <path d="M0,-44 C20,-10 32,6 32,20 A32,32 0 0 1 -32,20 C-32,6 -20,-10 0,-44 Z" fill="#e8303a" stroke={INK} strokeWidth={5} />}
        {t === 'estomago' && <path d="M-10,-44 Q-10,-10 -30,0 Q-50,30 -10,40 Q40,44 44,0 Q46,-30 10,-24 L10,-44 Z" fill="#f48aa0" stroke={INK} strokeWidth={5} />}
        {t === 'termometro' && <g><rect x={-10} y={-44} width={20} height={64} rx={10} fill="#fff" stroke={INK} strokeWidth={5} /><circle cy={26} r={18} fill="#ff5a5a" stroke={INK} strokeWidth={5} /><rect x={-4} y={-20} width={8} height={40} fill="#ff5a5a" /></g>}
      </g>
    </g>
  );
};

/** Gotitas que caen en serie */
export const Gotas: React.FC<{ x: number; y: number; n?: number; c?: string; o?: number }> = ({ x, y, n = 4, o = 1 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: n }).map((_, k) => { const p = ((f / 20 + k / n) % 1); return <Gota key={k} x={x + (k - n / 2) * 30} y={y + p * 120} s={0.8} o={1 - p} />; })}</g>;
};
