/**
 * ¿Por qué te salen granitos después de rasurarte? Vellos encarnados (2026-12-21, tarea diaria).
 * Protagonista: Mariana (rizos). Secundarios: Memo (se rasura la barba) y el Dr. Ramiro (dermatólogo).
 * Ciencia: el rastrillo deja la punta en bisel; el pelo rizado sale de un folículo curvo, se curva y vuelve a entrar
 * (reentrada extrafolicular); el cuerpo lo trata como cuerpo extraño (inflamación, no infección) → pápula.
 * Al ras / estirando la piel / a contrapelo la punta queda bajo la superficie. AAD: rastrillo con filo, espuma,
 * a favor del pelo, sin estirar la piel, no sacarlo con las uñas (Mayo Clinic: infección, manchas oscuras).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto, mezclaMov } from '../../lib/Reparto';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Bano, Parque, Lupa, RayoDolor } from '../../lib/Escenas2';
import { Gimnasio, Oficina, CalendarioPared } from '../../lib/Lugares';
import { Recamara, Reloj, Planta } from '../../lib/Escenarios';
import { Bacteria } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout, MacrofagoR } from '../../lib/Histologia';
import { Palomita, Tache, Alto } from '../../lib/Cancer';
import { LaminaDoc, Escala, GloboRojo, Carita } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 1792;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const MARI_BANO: Rasgos = { ...REPARTO.mariana, ropa: 'albornoz', color: '#ff8ac0', colorS: '#e06aa0', color2: '#fff4fa', manga: 'corta' };
const MARI_GYM: Rasgos = { ...REPARTO.mariana, ropa: 'tirantes', color: '#7a5ae0', colorS: '#5a3ac0', manga: 'ninguna', accesorio: '#ffd23f' };
const MARI_PIJ: Rasgos = { ...REPARTO.mariana, ropa: 'playera', color: '#3fb8a8', colorS: '#2a9888', manga: 'corta' };
const MARI: Rasgos = REPARTO.mariana;
const MEMO: Rasgos = { ...REPARTO.memo, ropa: 'playera', color: '#f4f6f8', colorS: '#d4dae2', manga: 'corta' };
const RAMIRO: Rasgos = REPARTO.ramiro;
const PIEL_M = REPARTO.mariana.piel, PIEL_MS = REPARTO.mariana.pielS;
const PELO = '#2a1610';

/** posición en pantalla de un punto del mundo para una cámara (cx,cy,s) */
const sp = (c: { cx: number; cy: number; s: number }, x: number, y: number): [number, number] => [540 + (x - c.cx) * c.s, 960 + (y - c.cy) * c.s];

// =============== utilería ===============
const Rastrillo: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; brillo?: number }> = ({ x, y, s = 1, r = 0, c = '#3f9fe0', brillo = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {brillo > 0 && <circle r={170} fill="#fff6a0" opacity={0.3 * brillo} />}
    <rect x={-16} y={0} width={32} height={240} rx={16} fill={c} {...P} strokeWidth={5} />
    {[50, 90, 130, 170].map((yy) => <line key={yy} x1={-10} x2={10} y1={yy} y2={yy} stroke="#fff" strokeOpacity={0.5} strokeWidth={4} />)}
    <rect x={-8} y={10} width={6} height={210} rx={3} fill="#fff" opacity={0.4} />
    <rect x={-84} y={-40} width={168} height={44} rx={12} fill="#e8eef4" {...P} strokeWidth={5} />
    <rect x={-78} y={-46} width={156} height={12} fill="#9aa8b8" stroke={INK} strokeWidth={3} />
    <rect x={-72} y={-26} width={144} height={7} rx={3} fill="#fff" opacity={0.85} />
    {brillo > 0 && [0, 1, 2].map((k) => <path key={k} transform={`translate(${-60 + k * 60},${-80 - (k % 2) * 20}) scale(${0.6 + 0.4 * Math.abs(Math.sin(brillo * 6 + k))})`} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill="#fff6a0" stroke={INK} strokeWidth={3} />)}
  </g>
);

/** Montoncito de espuma (contorno por fuera, sin líneas interiores) */
const Espuma: React.FC<{ x: number; y: number; s?: number; n?: number; seed?: number; w?: number }> = ({ x, y, s = 1, n = 7, seed = 0, w = 140 }) => {
  const c = Array.from({ length: n }).map((_, i) => [(rnd(i + seed) - 0.5) * w, (rnd(i + seed + 9) - 0.5) * w * 0.35, 20 + rnd(i + seed + 3) * 18]);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {c.map(([cx, cy, r], i) => <circle key={'o' + i} cx={cx} cy={cy} r={r + 4} fill={INK} />)}
      {c.map(([cx, cy, r], i) => <circle key={'f' + i} cx={cx} cy={cy} r={r} fill={i % 3 ? '#ffffff' : '#eef4fa'} />)}
      {c.slice(0, 3).map(([cx, cy, r], i) => <circle key={'b' + i} cx={cx - r * 0.35} cy={cy - r * 0.35} r={r * 0.22} fill="#dff0ff" />)}
    </g>
  );
};

/** Bote de espuma de afeitar con carita */
const BoteEspuma: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={160} rx={90} ry={14} fill="#000" opacity={0.25} />
    <rect x={-70} y={-110} width={140} height={270} rx={30} fill="#3fb8a8" {...P} />
    <rect x={-70} y={-20} width={140} height={70} fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x={-56} y={-100} width={20} height={240} rx={10} fill="#fff" opacity={0.3} />
    <rect x={-30} y={-150} width={60} height={44} rx={10} fill="#e8eef4" {...P} strokeWidth={5} />
    <Espuma x={20} y={-170} s={0.6} n={5} seed={3} w={100} />
    <g transform="translate(0,90)"><Ojitos sep={30} r={14} tipo="feliz" piel="#3fb8a8" /></g>
  </g>
);

/** Piel vista de frente (macro): poros, pelitos cortados y granitos rojos que aparecen (n 0-1) */
const PielSuperficie: React.FC<{ n?: number; tono?: string; caras?: boolean }> = ({ n = 1, tono = PIEL_M, caras = true }) => {
  const f = useCurrentFrame();
  const granos = [[300, 820], [720, 760], [520, 1080], [860, 1160], [250, 1300], [640, 1440], [420, 650]];
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill={tono} />
      <rect x={-400} y={-300} width={1880} height={2600} fill="#fff" opacity={0.06} />
      {Array.from({ length: 26 }).map((_, i) => <path key={'l' + i} d={`M${-300 + i * 70},${300} q60,${200 + rnd(i) * 80} 0,${500} t0,${500} t0,${500}`} fill="none" stroke="#000" strokeOpacity={0.08} strokeWidth={3} />)}
      {Array.from({ length: 90 }).map((_, i) => { const x = -100 + rnd(i) * 1280, y = 300 + rnd(i + 50) * 1500; return <g key={'p' + i}>
        <ellipse cx={x} cy={y} rx={9} ry={6} fill="#000" opacity={0.25} />
        <path d={`M${x},${y} l${10 + rnd(i + 3) * 8},-${4 + rnd(i + 7) * 6}`} stroke={PELO} strokeWidth={6} strokeLinecap="round" />
      </g>; })}
      {granos.map(([x, y], i) => { const k = pop(f, i * 4) * lin(n, [i / granos.length, i / granos.length + 0.15], [0, 1]); if (k <= 0.01) return null; return (
        <g key={'g' + i} transform={`translate(${x},${y}) scale(${k})`}>
          <circle r={110} fill="#ff3a4a" opacity={0.25} />
          <circle r={70} fill="#e8404a" stroke={INK} strokeWidth={5} />
          <circle r={50} fill="#ff6a6a" />
          <path d="M-30,10 C-30,-40 30,-40 26,6" fill="none" stroke={PELO} strokeWidth={9} strokeLinecap="round" opacity={0.75} />
          <ellipse cx={-22} cy={-30} rx={18} ry={10} fill="#fff" opacity={0.6} transform="rotate(-30,-22,-30)" />
          {caras && i % 2 === 0 && <Carita x={0} y={28} k={0.9} ojos="enojo" boca="plana" piel="#ff6a6a" />}
        </g>); })}
    </g>
  );
};

/**
 * Corte de piel con un folículo (lámina). S = superficie. modo: lacio (folículo recto) o rizado (curvo).
 * crece 0-1: largo del pelo fuera; en rizado al final se curva y se vuelve a clavar.
 * corte: si se da, el pelo termina a esa altura sobre la superficie (negativo = debajo), con punta en bisel.
 */
const CorteFol: React.FC<{ S?: number; fx?: number; modo?: 'lacio' | 'rizado'; crece?: number; corte?: number; inflama?: number; defensas?: number; granito?: number;
  estira?: number; caraPelo?: 'normal' | 'susto' | 'feliz' | 'enojo' | null; ancho?: number }> =
  ({ S = 900, fx = 520, modo = 'rizado', crece = 1, corte, inflama = 0, defensas = 0, granito = 0, estira = 0, caraPelo = null, ancho = 30 }) => {
    const f = useCurrentFrame();
    const R: [number, number] = [fx + 310, S + 130]; // punto de reentrada
    const bump = (x: number) => -granito * 110 * Math.exp(-((x - (R[0] - 40)) ** 2) / (2 * 120 ** 2)) - inflama * 20 * Math.exp(-((x - (R[0] - 40)) ** 2) / (2 * 220 ** 2));
    const sx = (x: number) => x + estira * (x - fx) * 0.25;
    const sup = (x: number) => S + bump(x);
    const xs = Array.from({ length: 60 }).map((_, i) => -400 + i * 32);
    const top = xs.map((x, i) => `${i ? 'L' : 'M'}${x},${sup(x).toFixed(1)}`).join(' ');
    const bajo = [...xs].reverse().map((x) => `L${x},${(sup(x) + 130 + Math.sin(x / 60) * 16).toFixed(1)}`).join(' ');
    const B: [number, number] = modo === 'rizado' ? [fx - 70, S + 600] : [fx - 150, S + 600];
    const fol = modo === 'rizado' ? `M${B[0]},${B[1]} C${fx - 260},${S + 380} ${fx - 40},${S + 220} ${fx},${S}` : `M${B[0]},${B[1]} L${fx},${S}`;
    const fuera = modo === 'rizado'
      ? `M${fx},${S} C${fx + 30},${S - 300} ${fx + 300},${S - 320} ${R[0]},${R[1]}`
      : `M${fx},${S} L${fx + 150 * 0.55},${S - 420}`;
    const vx = fx + 520; // capilar
    const g = [0, 1, 2, 3, 4].map((k) => ((f * 3 + k * 90) % 520));
    const inf = inflama + defensas * 0.3;
    // pelo cortado: dirección del folículo en la salida
    const dir = modo === 'rizado' ? [0.1, -1] : [0.34, -0.94];
    const corteP = corte !== undefined ? [fx + dir[0] * corte, S + dir[1] * corte] : null;
    return (
      <g>
        <defs>
          <linearGradient id="vdermis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc0c8" /><stop offset="1" stopColor="#f49aaa" /></linearGradient>
          <linearGradient id="vepi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a62" /><stop offset="1" stopColor="#a8683e" /></linearGradient>
          <radialGradient id="vinf" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ff2a3a" stopOpacity={0.75} /><stop offset="1" stopColor="#ff2a3a" stopOpacity={0} /></radialGradient>
          <radialGradient id="vadi" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.7" stopColor="#ffe860" /><stop offset="1" stopColor="#ffc020" /></radialGradient>
          <linearGradient id="vpelo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3420" /><stop offset="0.5" stopColor="#2a1610" /><stop offset="1" stopColor="#140a06" /></linearGradient>
        </defs>
        <g transform={`translate(${fx},0) scale(${1 + estira * 0.25},1) translate(${-fx},0)`}>
          {/* dermis */}
          <rect x={-400} y={S} width={1880} height={1400} fill="url(#vdermis)" />
          {Array.from({ length: 12 }).map((_, i) => <path key={'c' + i} d={`M-400,${S + 220 + i * 50} ${Array.from({ length: 20 }).map((_, k) => `q50,${(k % 2 ? 1 : -1) * (14 + rnd(i) * 10)} 100,0`).join(' ')}`} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={8} />)}
          {/* grasa */}
          {Array.from({ length: 18 }).map((_, i) => <circle key={'a' + i} cx={-300 + (i % 9) * 190 + (Math.floor(i / 9) % 2) * 95} cy={S + 820 + Math.floor(i / 9) * 160} r={86} fill="url(#vadi)" stroke="#c89020" strokeWidth={4} />)}
          {/* capilar */}
          <path d={`M${vx - 40},${S + 1200} L${vx - 40},${S + 230} Q${vx},${S + 170} ${vx + 40},${S + 230} L${vx + 40},${S + 1200}`} fill="none" stroke={INK} strokeWidth={64 + inf * 30} strokeLinecap="round" />
          <path d={`M${vx - 40},${S + 1200} L${vx - 40},${S + 230} Q${vx},${S + 170} ${vx + 40},${S + 230} L${vx + 40},${S + 1200}`} fill="none" stroke={mix('#ff6a7a', '#ff2a3a', inf)} strokeWidth={52 + inf * 30} strokeLinecap="round" />
          {g.map((yy, k) => <GloboRojo key={k} x={vx - 40} y={S + 1100 - yy * 1.6} s={0.45 + inf * 0.15} perfil={0.5} />)}
          {/* glándula sebácea */}
          <g transform={`translate(${modo === 'rizado' ? fx - 210 : fx - 10},${S + 300})`}>
            <circle r={58} fill="#fff6a0" stroke={INK} strokeWidth={4} /><circle cx={40} cy={40} r={42} fill="#fff6a0" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 6 }).map((_, k) => <circle key={k} cx={Math.cos(k) * 26} cy={Math.sin(k * 1.3) * 26} r={11} fill="#ffe040" stroke="#e8b000" strokeWidth={2} />)}
          </g>
          {/* folículo */}
          <path d={fol} fill="none" stroke={INK} strokeWidth={ancho * 3 + 10} strokeLinecap="round" />
          <path d={fol} fill="none" stroke="#ffd0b8" strokeWidth={ancho * 3} strokeLinecap="round" />
          <ellipse cx={B[0]} cy={B[1]} rx={ancho * 2.4} ry={ancho * 2} fill="#ff8a7a" stroke={INK} strokeWidth={5} />
          <ellipse cx={B[0]} cy={B[1] + 14} rx={ancho} ry={ancho * 0.9} fill="#f0b0b8" stroke={INK} strokeWidth={3} />
          {/* epidermis (sigue al granito) */}
          <path d={`${top} ${bajo} Z`} fill="url(#vepi)" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 40 }).map((_, i) => { const x = -380 + i * 48; return <ellipse key={'k' + i} cx={x} cy={sup(x) + 70 + (i % 2) * 22} rx={20} ry={13} fill="#d89a70" stroke="#8a5030" strokeWidth={2} />; })}
          {Array.from({ length: 40 }).map((_, i) => { const x = -380 + i * 48; return <ellipse key={'e' + i} cx={x + 20} cy={sup(x) + 12} rx={26} ry={6} fill="#e8b890" stroke="#8a5030" strokeWidth={2} />; })}
          <path d={top} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={4} transform="translate(0,6)" />
          {/* inflamación */}
          {inflama > 0 && <circle cx={R[0] - 40} cy={R[1] + 40} r={260 + Math.sin(f / 4) * 14} fill="url(#vinf)" opacity={inflama} />}
          {/* defensas */}
          {defensas > 0 && [0, 1, 2].map((k) => {
            const t = lin(defensas, [k * 0.15, 0.6 + k * 0.15], [0, 1]);
            const x0 = vx - 60, y0 = S + 520 + k * 140, x1 = R[0] - 120 + k * 90, y1 = R[1] + 150 + (k % 2) * 80;
            return <MacrofagoR key={k} x={x0 + (x1 - x0) * t} y={y0 + (y1 - y0) * t} s={0.55} seed={k + 2} pseudo={[200 + k * 20, t < 1 ? 0.6 : 0.2]} />;
          })}
        </g>
        {/* pelo dentro del folículo + fuera */}
        <g transform={`translate(${fx},0) scale(${1 + estira * 0.25},1) translate(${-fx},0)`}>
          <path d={fol} fill="none" stroke={INK} strokeWidth={ancho + 10} strokeLinecap="round" />
          <path d={fol} fill="none" stroke="url(#vpelo)" strokeWidth={ancho} strokeLinecap="round" />
          {corteP ? (<g>
            <path d={`M${fx},${S + 4} L${corteP[0]},${corteP[1]}`} fill="none" stroke={INK} strokeWidth={ancho + 10} />
            <path d={`M${fx},${S + 4} L${corteP[0]},${corteP[1]}`} fill="none" stroke="url(#vpelo)" strokeWidth={ancho} />
            <path d={`M${corteP[0] - ancho * 0.6},${corteP[1] + 6} L${corteP[0] + ancho * 0.7},${corteP[1] - 34} L${corteP[0] + ancho * 0.6},${corteP[1] + 8} Z`} fill="#2a1610" stroke={INK} strokeWidth={4} />
          </g>) : (<g>
            <path d={fuera} pathLength={1} strokeDasharray={`${crece} 2`} fill="none" stroke={INK} strokeWidth={ancho + 10} strokeLinecap="round" />
            <path d={fuera} pathLength={1} strokeDasharray={`${crece} 2`} fill="none" stroke="url(#vpelo)" strokeWidth={ancho} strokeLinecap="round" />
            <path d={fuera} pathLength={1} strokeDasharray={`${crece} 2`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} transform="translate(-6,-4)" />
          </g>)}
          {caraPelo && !corteP && (() => {
            const pt = modo === 'rizado' ? curvaPt(fx, S, R, crece) : [fx + 82 * crece, S - 420 * crece];
            return <g transform={`translate(${pt[0]},${pt[1]})`}><circle r={46} fill="#5a3420" stroke={INK} strokeWidth={5} /><Ojitos y={-4} sep={20} r={12} tipo={caraPelo} piel="#5a3420" /></g>;
          })()}
        </g>
      </g>
    );
  };
/** punto sobre la curva del pelo rizado (bezier cúbica) en t */
const curvaPt = (fx: number, S: number, R: [number, number], t: number): [number, number] => {
  const p0 = [fx, S], p1 = [fx + 30, S - 300], p2 = [fx + 300, S - 320], p3 = R; const u = 1 - t;
  return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]) as [number, number];
};

/** Pierna (macro) apoyada en la tina, con espuma */
const Pierna: React.FC<{ x: number; y: number; s?: number; afeitado?: number }> = ({ x, y, s = 1, afeitado = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={130} rx={700} ry={30} fill="#000" opacity={0.25} />
    <path d="M-800,-110 Q-320,-140 -20,-80 Q240,-60 430,-30 Q500,-40 560,-60 Q660,-80 700,-20 Q720,30 660,60 L430,80 Q200,100 -20,96 Q-320,110 -800,120 Z" fill={PIEL_M} {...P} />
    <path d="M-780,-80 Q-320,-110 -20,-56 Q240,-40 430,-14" fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={18} strokeLinecap="round" />
    <path d="M-800,80 Q-320,90 -20,70 Q200,74 430,60" fill="none" stroke={PIEL_MS} strokeWidth={26} strokeLinecap="round" opacity={0.7} />
    <path d="M-40,-60 q24,30 0,60" fill="none" stroke={PIEL_MS} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={690 - k * 4} cy={-14 + k * 16} rx={14} ry={7} fill="#ff5aa0" stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 30 }).map((_, i) => { const xx = -600 + i * 36; if ((xx + 600) / 1100 < afeitado) return null; return <path key={i} d={`M${xx},${-60 - rnd(i) * 30 + (xx > 0 ? xx * 0.06 : 0)} l8,-12`} stroke={PELO} strokeWidth={5} strokeLinecap="round" />; })}
    {[-480, -240, 60, 300].map((xx, i) => ((xx + 600) / 1100 >= afeitado ? <Espuma key={i} x={xx} y={-50 + (xx > 0 ? xx * 0.05 : 0)} s={1.0} seed={i * 5} /> : null))}
  </g>
);

/** Tina con azulejos (fondo de la pierna) */
const Tina: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#4a7a8a" />
      {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 20 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 100 + 4} y={-300 + r * 100 + 4} width={92} height={92} rx={8} fill={(r + c) % 2 ? '#5a8a9a' : '#6a9aaa'} />))}
      <g transform="translate(860,640)"><rect x={-90} y={0} width={180} height={18} rx={6} fill="#c8a060" {...P} strokeWidth={4} />
        <rect x={-70} y={-70} width={40} height={70} rx={10} fill="#ff8ac0" {...P} strokeWidth={4} /><rect x={-10} y={-90} width={44} height={90} rx={10} fill="#ffd23f" {...P} strokeWidth={4} /><circle cx={62} cy={-26} r={26} fill="#7ed957" {...P} strokeWidth={4} /></g>
      <g transform="translate(200,600)"><circle r={56} fill="#c8ccd8" {...P} /><circle r={36} fill="#9aa8b8" />
        {[0, 1, 2, 3].map((k) => <line key={k} x1={-24 + k * 16} y1={60} x2={-34 + k * 20} y2={200 + ((f * 6 + k * 30) % 80)} stroke="#bfe6ff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}</g>
      {children}
      <rect x={-400} y={1460} width={1880} height={800} fill="#f4f6f8" {...P} />
      <rect x={-400} y={1460} width={1880} height={40} fill="#fff" stroke={INK} strokeWidth={5} />
      <path d="M-400,1540 L1480,1540" stroke="#c8d4e4" strokeWidth={10} />
      <path d="M760,1470 L940,1470 L930,1760 Q850,1790 770,1760 Z" fill="#ff8ac0" {...P} strokeWidth={5} />
      {[0, 1].map((k) => <line key={k} x1={780} x2={920} y1={1700 - k * 30} y2={1700 - k * 30} stroke="#fff" strokeOpacity={0.6} strokeWidth={8} />)}
      <g transform={`translate(200,${1440 + Math.sin(f / 8) * 6})`}><ellipse cx={0} cy={0} rx={70} ry={44} fill="#ffd23f" {...P} /><circle cx={40} cy={-50} r={36} fill="#ffd23f" {...P} /><path d="M70,-50 L104,-42 L70,-34 Z" fill="#ff8a3a" stroke={INK} strokeWidth={4} /><circle cx={48} cy={-58} r={6} fill={INK} /></g>
      {[0, 1, 2, 3, 4, 5].map((k) => { const p = ((f / 70 + k / 6) % 1); return <circle key={k} cx={100 + k * 160 + Math.sin(f / 10 + k) * 20} cy={1450 - p * 300} r={18 + k % 3 * 8} fill="#dff4ff" stroke={INK} strokeWidth={3} opacity={1 - p} />; })}
    </g>
  );
};

/** Peluquería: pared a rayas, espejo grande, poste giratorio, repisa */
const Peluqueria: React.FC<{ children?: React.ReactNode; piso?: number }> = ({ children, piso = 1480 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#5a3a2a" />
      {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={-400 + i * 90} y={-300} width={44} height={piso + 300} fill="#6a4632" />)}
      <rect x={140} y={430} width={800} height={720} rx={40} fill="#c8a060" {...P} />
      <rect x={170} y={460} width={740} height={660} rx={26} fill="#bfe3f5" />
      <path d="M220,500 L400,500 L200,860 Z" fill="#fff" opacity={0.35} />
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={200 + k * 170} cy={445} r={16} fill="#fff6a0" stroke={INK} strokeWidth={4} />)}
      <g transform="translate(1000,700)">
        <rect x={-34} y={-200} width={68} height={400} rx={30} fill="#fff" {...P} />
        <clipPath id="poste"><rect x={-30} y={-196} width={60} height={392} rx={26} /></clipPath>
        <g clipPath="url(#poste)">{Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M-60,${-260 + k * 70 + ((f * 3) % 70)} L60,${-200 + k * 70 + ((f * 3) % 70)} L60,${-176 + k * 70 + ((f * 3) % 70)} L-60,${-236 + k * 70 + ((f * 3) % 70)} Z`} fill={k % 2 ? '#e8323c' : '#3f7fe0'} />)}</g>
        <circle cx={0} cy={-214} r={30} fill="#c8ccd8" {...P} strokeWidth={5} /><circle cx={0} cy={214} r={30} fill="#c8ccd8" {...P} strokeWidth={5} />
      </g>
      <g transform="translate(40,1000)"><rect x={-110} y={0} width={220} height={18} rx={6} fill="#c8a060" {...P} strokeWidth={4} />
        <rect x={-90} y={-80} width={40} height={80} rx={10} fill="#7ed957" {...P} strokeWidth={4} /><rect x={-30} y={-100} width={46} height={100} rx={10} fill="#3fb8a8" {...P} strokeWidth={4} /><rect x={36} y={-60} width={50} height={60} rx={10} fill="#ffd23f" {...P} strokeWidth={4} /></g>
      {children}
      <rect x={-400} y={piso} width={1880} height={700} fill="#e8e0d0" />
      {Array.from({ length: 16 }).map((_, i) => <rect key={'t' + i} x={-400 + i * 120} y={piso} width={60} height={700} fill="#2a2a32" opacity={0.8} />)}
      <line x1={-400} y1={piso} x2={1480} y2={piso} stroke={INK} strokeWidth={6} />
    </g>
  );
};

/** Pelito con cara (personaje del remate) */
const Pelito: React.FC<{ x: number; y: number; s?: number; r?: number; lentes?: boolean; mapa?: boolean; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' }> = ({ x, y, s = 1, r = 0, lentes = false, mapa = false, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 6) * 10;
  const d = `M0,260 C-60,180 60,120 0,40 C-50,-20 ${40 + w},-80 0,-140`;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={0} cy={270} rx={60} ry={12} fill="#000" opacity={0.3} />
      <path d={d} fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#4a2a18" strokeWidth={44} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#8a5a3a" strokeWidth={10} strokeLinecap="round" transform="translate(-8,0)" opacity={0.7} />
      <circle cx={0} cy={-150} r={70} fill="#4a2a18" stroke={INK} strokeWidth={6} />
      <Ojitos y={-160} sep={30} r={20} tipo={ojos} piel="#4a2a18" />
      <Boquita y={-112} tipo={mapa ? 'o' : 'sonrisa'} w={18} />
      {lentes && <g><rect x={-64} y={-190} width={56} height={36} rx={10} fill={INK} /><rect x={8} y={-190} width={56} height={36} rx={10} fill={INK} /><line x1={-8} y1={-178} x2={8} y2={-178} stroke={INK} strokeWidth={6} />
        <rect x={-56} y={-186} width={16} height={8} fill="#fff" opacity={0.5} /></g>}
      {mapa && <g transform={`translate(120,0) rotate(${Math.sin(f / 8) * 6})`}>
        <path d="M-90,-80 L-30,-100 L30,-80 L90,-100 L90,80 L30,100 L-30,80 L-90,100 Z" fill="#f4ecd8" {...P} strokeWidth={5} />
        <path d="M-30,-100 L-30,80 M30,-80 L30,100" stroke="#c8b890" strokeWidth={4} />
        <path d="M-60,40 q30,-60 60,-10 t50,-50" fill="none" stroke="#e8323c" strokeWidth={6} strokeDasharray="10 8" />
        <path d="M50,-30 l16,-16 m0,16 l-16,-16" stroke="#e8323c" strokeWidth={6} />
      </g>}
    </g>
  );
};

/** Tarjeta */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={-190} width={380} height={380} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-170} y={-172} width={340} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

const Flecha: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = '#7ed957' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-110,-24 L30,-24 L30,-60 L110,0 L30,60 L30,24 L-110,24 Z" fill={c} {...P} strokeWidth={6} /></g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué te salen esos granitos…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1010} s={ip(f, [0, 43], [1.0, 1.1])}>
        <Bano lavaboY={1400} vapor>
          <Persona r={MARI_BANO} x={540} y={1060} s={1.0} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.7, 0.8] }}
            brazoI={{ e: [-230, 120], m: [-40, 160], mano: 'abierta' }} brazoD={{ e: [160, 240], m: [-60, 220], mano: 'señala', rot: -100 }} />
          {[0, 1, 2].map((k) => <circle key={k} cx={480 - k * 50} cy={1220 + k * 10} r={10 * pop(f, 10 + k * 5)} fill="#e8404a" stroke={INK} strokeWidth={3} />)}
        </Bano>
      </Cam>
      {[0, 1, 2].map((k) => <text key={k} x={760 + k * 60} y={620 - k * 50} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90 + k * 20} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [k * 8, k * 8 + 6], [0, 1])}>?</text>)}
    </Stage>
  );
};

const P2: React.FC = () => { // …después de rasurarte? (zoom extremo a la piel)
  const f = useCurrentFrame();
  if (f < 13) {
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={ip(f, [0, 13], [540, 470])} cy={ip(f, [0, 13], [1010, 1230])} s={ip(f, [0, 13], [1.1, 5])}>
          <Bano lavaboY={1400} vapor>
            <Persona r={MARI_BANO} x={540} y={1060} s={1.0} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.7, 0.8] }}
              brazoI={{ e: [-230, 120], m: [-40, 160], mano: 'abierta' }} brazoD={{ e: [160, 240], m: [-60, 220], mano: 'señala', rot: -100 }} />
            {[0, 1, 2].map((k) => <circle key={k} cx={480 - k * 50} cy={1220 + k * 10} r={10} fill="#e8404a" stroke={INK} strokeWidth={3} />)}
          </Bano>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [8, 13], [0, 0.85])} />
      </Stage>
    );
  }
  const g = f - 13;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(g, [0, 30], [1.5, 1.0])}>
        <PielSuperficie n={ip(g, [0, 26], [0.3, 1])} />
        <Rastrillo x={ip(g, [0, 34], [1300, 700])} y={1300} s={1.1} r={-60} />
      </Cam>
      <Impacto x={540} y={1040} t={g / 14} r={300} />
      <Escala texto="1 cm" o={lin(g, [4, 12], [0, 1])} />
    </Stage>
  );
};

const P3: React.FC = () => { // Son pelitos que se regresan a tu piel.
  const f = useCurrentFrame();
  const c = { cx: ip(f, [0, 72], [700, 760]), cy: ip(f, [0, 72], [980, 1000]), s: ip(f, [0, 72], [0.78, 0.86]) };
  const [ax, ay] = sp(c, 830, 900 + 130);
  return (
    <LaminaDoc tono="vino">
      <Cam {...c}><CorteFol S={900} fx={520} modo="rizado" crece={ip(f, [0, 50], [0.4, 1])} caraPelo={f > 40 ? 'susto' : 'normal'} /></Cam>
      {f > 48 && <Impacto x={ax} y={ay} t={(f - 48) / 12} r={120} />}
      <Callout x={ax} y={ay} tx={600} ty={1540} t="Vello encarnado" o={lin(f, [30, 40], [0, 1])} s={1.15} />
      <Escala texto="1 mm" />
    </LaminaDoc>
  );
};

const P4: React.FC = () => { // Te rasuras las piernas,
  const f = useCurrentFrame();
  const a = ip(f, [4, 44], [0, 0.75]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560} cy={1120} s={ip(f, [0, 45], [1.0, 1.08])}>
        <Tina>
          <Pierna x={480} y={1330} s={0.95} afeitado={a} />
          <Rastrillo x={480 + (-600 + a * 1100) * 0.95} y={1330 - 60} s={0.9} r={-100} c="#ff5aa0" />
        </Tina>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // las axilas
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 24], [1000, 960])} s={ip(f, [0, 24], [1.05, 1.2])}>
        <Gimnasio piso={1480}>
          <Persona r={MARI_GYM} x={540} y={1080} s={1.0} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [0.8, 0.3] }}
            brazoD={{ e: [260, -80], m: [60, -300], mano: 'abierta' }} brazoI={{ e: [-150, 230], m: [80, 90 + Math.sin(f / 2) * 14], mano: 'puño' }} />
          <Rastrillo x={540 + 110 + Math.sin(f / 2) * 6} y={1080 + 60 + Math.sin(f / 2) * 14} s={0.6} r={-20} c="#ffd23f" />
          <Espuma x={540 + 175} y={1080 + 40} s={0.45} n={5} seed={2} />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // o la barba,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 23], [960, 900])} s={ip(f, [0, 23], [1.2, 1.35])}>
        <Bano lavaboY={1420} vapor={false}>
          <Persona r={MEMO} x={540} y={1120} s={1.0} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0.6, 0] }}
            brazoD={{ e: [250, 160], m: [140, -40 + Math.sin(f / 2.5) * 30], mano: 'puño' }} />
          <Espuma x={540} y={1120 - 70} s={1.25} n={9} seed={7} w={180} />
          <Rastrillo x={540 + 140} y={1120 - 70 + Math.sin(f / 2.5) * 30} s={0.6} r={-160} c="#3fb8a8" />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // y al día siguiente:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Recamara hora={0.3} camaY={1280}>
          <Persona r={MARI_PIJ} x={420} y={1080} s={0.9} mov={salto(f, 6, 60)} cabeza={{ boca: f > 10 ? 'grande' : 'bostezo', cejas: 'arriba', parpado: f > 10 ? 0 : 0.5 }} {...pose('celebra', f)} />
          <Reloj x={860} y={700} r={110} hora={7 + f / 60} ojos="feliz" />
        </Recamara>
      </Cam>
      <g transform={`translate(860,560) scale(${pop(f, 2)})`}>{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 150} y1={Math.sin(i * 0.785) * 150 + 140} x2={Math.cos(i * 0.785) * 180} y2={Math.sin(i * 0.785) * 180 + 140} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" opacity={Math.abs(Math.sin(f / 3))} />)}</g>
    </Stage>
  );
};

const P8: React.FC = () => { // puntitos rojos
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 34], [1.0, 1.12])}>
        <PielSuperficie n={ip(f, [0, 24], [0, 1])} />
      </Cam>
      <Escala texto="1 cm" />
    </Stage>
  );
};

const P9: React.FC = () => { // que pican y arden.
  const f = useCurrentFrame();
  const r = Math.sin(f * 1.4) * 30;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={980} s={ip(f, [0, 49], [1.05, 1.2])}>
        <Oficina mesaY={1400}>
          <Persona r={MARI} x={520} y={1080} s={0.95} mov={rebote(f, 2, 0.4)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [-0.6, 0.6] }}
            brazoD={{ e: [140, 240], m: [-120 + r, 180], mano: 'abierta' }} brazoI={{ e: [-260, 160], m: [-200, 300], mano: 'abierta' }} />
        </Oficina>
      </Cam>
      {[[300, 1100], [760, 1000], [260, 820]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${pop(f, i * 6) * (1 + Math.sin(f / 2 + i) * 0.12)})`}>
        <path d="M0,-60 C30,-30 40,0 20,40 C40,20 46,-6 40,-20 C70,10 60,60 0,70 C-60,60 -60,10 -30,-20 C-30,0 -20,20 -10,30 C-30,0 -20,-40 0,-60 Z" fill="#ff8a3a" stroke={INK} strokeWidth={5} />
        <path d="M0,-10 C14,10 14,40 0,50 C-14,40 -14,10 0,-10 Z" fill="#ffd23f" /></g>)}
      {[[820, 1260], [220, 1320]].map(([x, y], i) => <path key={'z' + i} d={`M${x - 60},${y} l20,-24 l20,24 l20,-24 l20,24 l20,-24`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + 0.5 * Math.sin(f / 2 + i)} />)}
    </Stage>
  );
};

const P10: React.FC = () => { // No es suciedad.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <g transform={`translate(330,900) scale(${pop(f, 0)}) rotate(${Math.sin(f / 6) * 6})`}>
        <path d="M-130,-60 C-150,-130 -40,-150 10,-110 C80,-160 160,-90 130,-20 C180,30 120,110 40,90 C-20,140 -130,110 -120,40 C-180,20 -170,-50 -130,-60 Z" fill="#6a4a2a" {...P} />
        {[[-60, -60], [60, 40], [0, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#4a3018" />)}
        <Ojitos y={-10} sep={34} r={18} tipo="enojo" piel="#6a4a2a" />
      </g>
      <Tache x={330} y={900} s={1.3 * pop(f, 12)} />
      <g transform={`translate(760,1280) scale(${pop(f, 18)})`}>
        <rect x={-150} y={-90} width={300} height={180} rx={50} fill="#ff9ac8" {...P} />
        <rect x={-130} y={-74} width={120} height={22} rx={10} fill="#fff" opacity={0.5} />
        <Ojitos y={0} sep={36} r={18} tipo="feliz" piel="#ff9ac8" />
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={-120 + k * 80} cy={-120 - ((f * 2 + k * 20) % 80)} r={20} fill="#dff4ff" stroke={INK} strokeWidth={3} opacity={0.8} />)}
      </g>
      <Callout x={760} y={1200} tx={520} ty={1560} t="El jabón no lo evita" o={lin(f, [16, 26], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P11: React.FC = () => { // El rastrillo corta el pelo
  const f = useCurrentFrame();
  const c = { cx: 560, cy: 860, s: 0.9 };
  const bx = ip(f, [6, 30], [-300, 1200]);
  const cortado = bx > 600;
  const t = lin(f, [22, 45], [0, 1]);
  const [hx, hy] = sp(c, 600, 700);
  return (
    <LaminaDoc tono="noche">
      <Cam {...c}>
        <CorteFol S={900} fx={520} modo="lacio" crece={1} corte={cortado ? 18 : undefined} />
        {cortado && <g transform={`translate(${560 + t * 300},${640 + t * 500}) rotate(${t * 140})`}>
          <path d="M-20,180 L60,-200" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M-20,180 L60,-200" stroke="#2a1610" strokeWidth={30} strokeLinecap="round" /></g>}
        <g transform={`translate(${bx},860)`}>
          <rect x={-200} y={-30} width={400} height={56} rx={10} fill="#e8eef4" {...P} />
          <path d="M200,-20 L270,0 L200,20 Z" fill="#c8d4e4" {...P} strokeWidth={4} />
          <rect x={-180} y={-16} width={360} height={10} fill="#fff" />
          <rect x={-100} y={-200} width={60} height={170} rx={20} fill="#3f9fe0" {...P} strokeWidth={5} />
        </g>
      </Cam>
      <Callout x={hx} y={hy} tx={680} ty={560} t="Tallo del pelo" o={lin(f, [4, 12], [0, 1])} s={1.0} />
      <Callout x={sp(c, 420, 1300)[0]} y={sp(c, 420, 1300)[1]} tx={300} ty={1560} t="Folículo" o={lin(f, [10, 18], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P12: React.FC = () => { // en punta, como una lanza.
  const f = useCurrentFrame();
  const lz = ip(f, [20, 40], [-700, 0]);
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1000} s={ip(f, [0, 55], [1.3, 1.0])}>
        {/* tallo gigante con cutícula y corte en bisel */}
        <g transform="translate(540,1000) rotate(-30)">
          <path d="M-90,600 L-90,-120 L90,-260 L90,600 Z" fill="#3a2014" {...P} strokeWidth={8} />
          {Array.from({ length: 10 }).map((_, k) => <path key={k} d={`M-90,${560 - k * 66} q90,-34 180,0`} fill="none" stroke="#6a4028" strokeWidth={6} />)}
          <path d="M-60,560 L-60,-110" stroke="#8a5a3a" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
          <path d="M-90,-120 L90,-260" stroke="#fff" strokeWidth={6} opacity={0.5} />
          <path d="M-90,-120 L90,-260 L60,-150 Z" fill="#5a3420" opacity={0.7} />
        </g>
        {/* lanza */}
        <g transform={`translate(${780 + lz},1120) rotate(-30)`} opacity={lin(f, [18, 24], [0, 1])}>
          <rect x={-18} y={-60} width={36} height={680} rx={14} fill="#a8703a" {...P} />
          <path d="M0,-260 L60,-60 L-60,-60 Z" fill="#c8d4e4" {...P} />
          <path d="M0,-240 L20,-80" stroke="#fff" strokeWidth={8} opacity={0.7} />
          <path d="M-18,0 L-50,40 M18,0 L50,40" stroke="#e8323c" strokeWidth={14} strokeLinecap="round" />
        </g>
      </Cam>
      <Callout x={600} y={760} tx={360} ty={560} t="Punta en bisel" o={lin(f, [4, 12], [0, 1])} s={1.1} />
      <Escala texto="50 µm" />
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // Si el pelo es rizado,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <defs><clipPath id="panI"><rect x={30} y={560} width={480} height={1100} rx={30} /></clipPath><clipPath id="panD"><rect x={570} y={560} width={480} height={1100} rx={30} /></clipPath></defs>
      <g clipPath="url(#panI)"><g transform={`translate(270,1000) scale(${0.62 * pop(f, 0)}) translate(-560,-900)`}><CorteFol S={900} fx={520} modo="lacio" crece={1} ancho={26} /></g></g>
      <g clipPath="url(#panD)"><g transform={`translate(760,1000) scale(${0.62 * pop(f, 10)}) translate(-620,-900)`}><CorteFol S={900} fx={520} modo="rizado" crece={0.55} ancho={26} /></g></g>
      <rect x={30} y={560} width={480} height={1100} rx={30} fill="none" stroke={INK} strokeWidth={10} />
      <rect x={570} y={560} width={480} height={1100} rx={30} fill="none" stroke={INK} strokeWidth={10} />
      
      <Callout x={240} y={1300} tx={260} ty={1600} t="Folículo recto" o={lin(f, [8, 16], [0, 1])} s={0.85} />
      <Callout x={700} y={1300} tx={760} ty={1600} t="Folículo curvo" o={lin(f, [16, 24], [0, 1])} s={0.85} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // al crecer se curva… y en vez de salir,
  const f = useCurrentFrame();
  const cr = ip(f, [0, 64], [0.1, 0.78]);
  const c = { cx: ip(f, [0, 74], [600, 700]), cy: 860, s: ip(f, [0, 74], [0.95, 1.1]) };
  const pt = curvaPt(520, 900, [830, 1030], cr);
  const [px, py] = sp(c, pt[0], pt[1]);
  return (
    <LaminaDoc tono="vino">
      <Cam {...c}><CorteFol S={900} fx={520} modo="rizado" crece={cr} caraPelo={f > 44 ? 'susto' : 'feliz'} /></Cam>
      {f > 44 && <path d={`M${px + 70},${py - 40} q30,60 0,120`} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="14 10" opacity={0.8} />}
      <Callout x={sp(c, 520, 1250)[0]} y={sp(c, 520, 1250)[1]} tx={700} ty={1560} t="Pelo rizado" o={lin(f, [4, 14], [0, 1])} s={1.0} />
      <Escala texto="0,5 mm" />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // se clava otra vez en la piel.
  const f = useCurrentFrame();
  const cr = ip(f, [0, 18], [0.78, 1]);
  const [sx, sy] = shake(f, f > 14 && f < 30 ? 6 * (1 - (f - 14) / 16) : 0);
  const c = { cx: 760 + sx, cy: 960 + sy, s: ip(f, [0, 68], [1.2, 1.4]) };
  const [rx, ry] = sp(c, 830, 1030);
  return (
    <LaminaDoc tono="vino">
      <Cam {...c}><CorteFol S={900} fx={520} modo="rizado" crece={cr} caraPelo={f > 16 ? 'enojo' : 'susto'} /></Cam>
      {f > 14 && <Impacto x={rx} y={ry} t={(f - 14) / 14} r={140} c="#ffd23f" />}
      <Callout x={rx} y={ry} tx={560} ty={1560} t="Vuelve a entrar" o={lin(f, [18, 28], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // Tu cuerpo lo trata como una astilla:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Tarjeta x={300} y={1000} s={pop(f, 0)} c="#fff0e0">
        <path d="M-160,120 Q-150,-110 0,-140 Q150,-110 160,120 Z" fill={PIEL_M} {...P} />
        <ellipse cx={0} cy={-80} rx={60} ry={40} fill="#c88a70" stroke={INK} strokeWidth={4} />
        <path d="M-90,-10 L60,60" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M-90,-10 L60,60" stroke="#c8a060" strokeWidth={16} strokeLinecap="round" />
        <circle cx={40} cy={50} r={50} fill="#ff3a4a" opacity={0.35} />
      </Tarjeta>
      <text x={540} y={1040} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke" opacity={lin(f, [14, 20], [0, 1])}>=</text>
      <Tarjeta x={780} y={1000} s={pop(f, 20)} c="#ffe6ee">
        <rect x={-170} y={-20} width={340} height={190} fill={PIEL_M} />
        <path d="M-170,-20 L170,-20" stroke={INK} strokeWidth={6} />
        <path d="M-90,150 C-90,-140 90,-140 80,60" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M-90,150 C-90,-140 90,-140 80,60" fill="none" stroke="#2a1610" strokeWidth={16} strokeLinecap="round" />
        <circle cx={80} cy={60} r={50} fill="#ff3a4a" opacity={0.35} />
      </Tarjeta>
      <Callout x={300} y={1000} tx={180} ty={1400} t="Astilla" o={lin(f, [8, 16], [0, 1])} s={1.0} />
      <Callout x={800} y={1040} tx={700} ty={1400} t="Pelo" o={lin(f, [26, 34], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P17: React.FC = () => { // manda defensas,
  const f = useCurrentFrame();
  const c = { cx: 880, cy: 1120, s: 0.95 };
  const [mx, my] = sp(c, 900, 1380);
  return (
    <LaminaDoc tono="noche">
      <Cam {...c}><CorteFol S={900} fx={520} modo="rizado" crece={1} defensas={ip(f, [0, 28], [0.05, 0.9])} /></Cam>
      <Callout x={mx} y={my} tx={360} ty={1580} t="Macrófagos" o={lin(f, [6, 14], [0, 1])} s={1.0} />
      <Callout x={sp(c, 1000, 1300)[0]} y={sp(c, 1000, 1300)[1]} tx={820} ty={560} t="Capilar" o={lin(f, [10, 18], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // se inflama
  const f = useCurrentFrame();
  const c = { cx: 820, cy: 1060, s: ip(f, [0, 25], [0.95, 1.05]) };
  const [ix, iy] = sp(c, 790, 1070);
  return (
    <LaminaDoc tono="vino">
      <Cam {...c}><CorteFol S={900} fx={520} modo="rizado" crece={1} defensas={1} inflama={ip(f, [0, 20], [0, 1])} /></Cam>
      <Callout x={ix} y={iy} tx={300} ty={1560} t="Inflamación" o={lin(f, [6, 14], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // y se forma el granito.
  const f = useCurrentFrame();
  const c = { cx: ip(f, [0, 50], [820, 760]), cy: ip(f, [0, 50], [1000, 940]), s: ip(f, [0, 50], [1.05, 0.85]) };
  const [gx, gy] = sp(c, 790, 790);
  return (
    <LaminaDoc tono="vino">
      <Cam {...c}><CorteFol S={900} fx={520} modo="rizado" crece={1} defensas={1} inflama={1} granito={ip(f, [0, 26], [0, 1])} /></Cam>
      {f > 20 && <Impacto x={gx} y={gy} t={(f - 20) / 14} r={120} />}
      <Callout x={gx} y={gy} tx={600} ty={560} t="Pápula (granito)" o={lin(f, [18, 28], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // Por eso les pasa más
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1440}>
          {/* pizarrón: lacio con 1 granito, rizado con muchos */}
          <g transform={`translate(700,760) scale(${pop(f, 0)})`}>
            <rect x={-260} y={-190} width={520} height={360} rx={20} fill="#2a4a3a" stroke="#c8a060" strokeWidth={14} />
            <path d="M-160,120 L-160,-120" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
            <path d="M120,120 C60,40 180,0 120,-60 C70,-110 170,-140 130,-170" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
            <circle cx={-110} cy={60} r={18} fill="#ff6a6a" />
            {[[40, 40], [200, 80], [60, 130], [210, -30], [20, -70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={18 * pop(f, 10 + i * 3)} fill="#ff6a6a" />)}
          </g>
          <Persona r={RAMIRO} x={300} y={1060} s={0.9} mov={rebote(f, 0.5, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} {...pose('señala', f)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // a quienes tienen el pelo rizado y grueso.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 69], [960, 900])} s={ip(f, [0, 69], [1.1, 1.3])}>
        <Sala piso={1500}>
          <Persona r={MARI} x={480} y={1100} s={1.0} mov={rebote(f, 0.6, 0.4)} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.6, -0.6] }}
            brazoD={{ e: [250, 30], m: [150, -260], mano: 'abierta' }} />
        </Sala>
      </Cam>
      <Lupa x={790} y={760} s={1.5 * pop(f, 10)} r={40}>
        <rect x={-100} y={-100} width={200} height={200} fill="#f4e0d0" />
        <path d="M-80,80 C-120,20 -20,0 -40,-40 C-60,-80 40,-80 20,-120" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M-80,80 C-120,20 -20,0 -40,-40 C-60,-80 40,-80 20,-120" fill="none" stroke="#2a1610" strokeWidth={24} strokeLinecap="round" />
        <path d="M30,110 C70,40 -20,20 30,-20 C70,-60 10,-80 60,-120" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M30,110 C70,40 -20,20 30,-20 C70,-60 10,-80 60,-120" fill="none" stroke="#2a1610" strokeWidth={24} strokeLinecap="round" />
      </Lupa>
      <Callout x={760} y={800} tx={700} ty={1440} t="Rizado y grueso" o={lin(f, [16, 26], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P22: React.FC = () => { // Y empeora si te rasuras muy al ras:
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 30 ? 6 : 0);
  const ry = Math.sin(f / 2) * 26;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540 + sx} cy={960 + sy} s={ip(f, [0, 79], [1.1, 1.35])}>
        <Peluqueria piso={1520}>
          <Persona r={{ ...MEMO, piel: mix(MEMO.piel, '#ff6a6a', lin(f, [20, 70], [0, 0.25])) }} x={540} y={1160} s={1.0} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0.3, 0], sudor: f > 40 ? 1 : 0 }}
            brazoD={{ e: [250, 140], m: [130, -50 + ry], mano: 'puño' }} />
          <Espuma x={500} y={1160 - 70} s={1.1} n={7} seed={11} w={150} />
          <Rastrillo x={540 + 130} y={1160 - 80 + ry} s={0.65} r={-150} c="#3fb8a8" />
        </Peluqueria>
      </Cam>
      {f > 30 && [0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${720 + k * 30},${880 + (k % 2) * 40}) rotate(${k * 40 + f * 6}) scale(${0.6 + 0.4 * Math.abs(Math.sin(f / 3 + k))})`} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill="#fff6a0" stroke={INK} strokeWidth={3} />)}
    </Stage>
  );
};

const P23: React.FC = () => { // estirar la piel o ir a contrapelo
  const f = useCurrentFrame();
  if (f < 34) {
    const est = f < 18 ? ip(f, [0, 12], [0, 1]) : ip(f, [18, 30], [1, 0]);
    const c = { cx: 560, cy: 900, s: 0.95 };
    const cut = f >= 14;
    return (
      <LaminaDoc tono="noche">
        <Cam {...c}>
          <CorteFol S={900} fx={520} modo="lacio" crece={1} corte={cut ? (f < 18 ? 0 : ip(f, [18, 30], [0, -60])) : undefined} estira={est} />
          {/* dedos que estiran */}
          {[-1, 1].map((d) => <g key={d} transform={`translate(${520 + d * (260 + est * 90)},820)`}>
            <rect x={-60} y={-260} width={120} height={300} rx={60} fill={PIEL_M} {...P} />
            <ellipse cx={0} cy={-200} rx={38} ry={30} fill="#f4c8b0" stroke={INK} strokeWidth={4} />
          </g>)}
          {f > 8 && f < 18 && <g transform={`translate(${ip(f, [8, 16], [100, 900])},896)`}><rect x={-200} y={-24} width={400} height={44} rx={10} fill="#e8eef4" {...P} /></g>}
        </Cam>
        {[-1, 1].map((d) => <Flecha key={d} x={540 + d * 380} y={600} r={d > 0 ? 0 : 180} s={0.6 * est} c="#ffd23f" />)}
      </LaminaDoc>
    );
  }
  const g = f - 34;
  return (
    <LaminaDoc tono="petroleo">
      {/* pelos inclinados a la derecha y rastrillo que va al revés */}
      <rect x={-20} y={1100} width={1120} height={500} fill={PIEL_M} {...P} />
      {Array.from({ length: 7 }).map((_, i) => <g key={i}><path d={`M${150 + i * 130},1100 l70,-160`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M${150 + i * 130},1100 l70,-160`} stroke="#2a1610" strokeWidth={16} strokeLinecap="round" /></g>)}
      <Flecha x={540} y={780} s={1.1 * pop(g, 0)} c="#7ed957" />
      <Flecha x={540} y={1340} r={180} s={1.1 * pop(g, 8)} c="#ff4a4a" />
      <Rastrillo x={ip(g, [0, 30], [960, 120])} y={1000} s={0.7} r={-90} />
      <Tache x={860} y={1340} s={0.8 * pop(g, 14)} />
      <Callout x={430} y={1000} tx={480} ty={560} t="Dirección del pelo" o={lin(g, [2, 10], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P24: React.FC = () => { // deja la punta escondida debajo de la superficie.
  const f = useCurrentFrame();
  const c = { cx: ip(f, [0, 92], [560, 540]), cy: ip(f, [0, 92], [960, 900]), s: ip(f, [0, 92], [0.9, 1.5]) };
  const [tx, ty] = sp(c, 516, 940);
  return (
    <LaminaDoc tono="vino">
      <Cam {...c}><CorteFol S={900} fx={520} modo="rizado" crece={1} corte={-40} /></Cam>
      <path d={`M${tx - 220},${ty - 90 - Math.abs(Math.sin(f / 5)) * 20} L${tx - 60},${ty - 10}`} stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" opacity={lin(f, [20, 28], [0, 1])} />
      <path d={`M${tx - 60},${ty - 10} l-50,-8 m50,8 l-18,-46`} stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" opacity={lin(f, [20, 28], [0, 1])} />
      <Callout x={tx} y={ty} tx={700} ty={1560} t="Punta bajo la piel" o={lin(f, [14, 24], [0, 1])} s={1.05} />
      <Callout x={sp(c, 300, 900)[0]} y={sp(c, 300, 900)[1]} tx={200} ty={560} t="Superficie" o={lin(f, [30, 40], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P25: React.FC = () => { // El truco:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Peluqueria piso={1520}>
          <Persona r={MEMO} x={760} y={1140} s={0.85} mov={susto(f, 8)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} {...pose('encoge', f)} />
          <Espuma x={740} y={1140 - 60} s={0.9} n={6} seed={11} w={130} />
          <Persona r={RAMIRO} x={ip(f, [0, 12], [-200, 300])} y={1120} s={0.9} mov={salto(f, 0, 110)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} {...pose('señala', f)} />
        </Peluqueria>
      </Cam>
      {f > 12 && <g transform={`translate(300,600) scale(${pop(f, 12)})`}>{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 70} y1={Math.sin(i * 0.785) * 70} x2={Math.cos(i * 0.785) * 100} y2={Math.sin(i * 0.785) * 100} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
        <circle r={54} fill="#ffe66a" {...P} /><rect x={-22} y={46} width={44} height={34} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /></g>}
    </Stage>
  );
};

const P26: React.FC = () => { // rastrillo con filo, espuma,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Tarjeta x={300} y={1000} s={pop(f, 0)} c="#e6f6ff"><Rastrillo x={0} y={-40} s={0.85} r={-20} brillo={f / 10} /></Tarjeta>
      <Tarjeta x={780} y={1000} s={pop(f, 46)} c="#e8fff4"><BoteEspuma x={0} y={0} s={0.85} /></Tarjeta>
      <Palomita x={300} y={720} s={0.6 * pop(f, 14)} />
      <Palomita x={780} y={720} s={0.6 * pop(f, 56)} />
      <Callout x={300} y={940} tx={340} ty={1440} t="Con filo" o={lin(f, [10, 18], [0, 1])} s={1.0} />
      <Callout x={780} y={1060} tx={700} ty={1440} t="Espuma" o={lin(f, [50, 58], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P27: React.FC = () => { // a favor del pelo y sin estirar la piel.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Tarjeta x={540} y={780} s={pop(f, 0) * 1.05} c="#f0fff0">
        <rect x={-170} y={40} width={340} height={130} fill={PIEL_M} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-140 + i * 66},40 l40,-90`} stroke="#2a1610" strokeWidth={12} strokeLinecap="round" />)}
        <Flecha x={0} y={-110} s={0.8} />
        <Rastrillo x={ip(f, [6, 40], [-120, 120])} y={-10} s={0.45} r={-90} />
      </Tarjeta>
      <Tarjeta x={540} y={1300} s={pop(f, 34) * 1.05} c="#fff6e6">
        <rect x={-170} y={30} width={340} height={140} fill={PIEL_M} />
        <g transform="translate(-60,-20)"><rect x={-40} y={-140} width={80} height={180} rx={40} fill={PIEL_M} {...P} /><ellipse cx={0} cy={-100} rx={26} ry={20} fill="#f4c8b0" stroke={INK} strokeWidth={3} /></g>
        <g transform="translate(70,-20)"><rect x={-40} y={-140} width={80} height={180} rx={40} fill={PIEL_M} {...P} /><ellipse cx={0} cy={-100} rx={26} ry={20} fill="#f4c8b0" stroke={INK} strokeWidth={3} /></g>
        <Tache x={0} y={-20} s={0.7 * pop(f, 50)} />
      </Tarjeta>
      <Palomita x={860} y={620} s={0.55 * pop(f, 20)} />
    </Stage>
  );
};

const P28: React.FC = () => { // Y no lo saques con las uñas:
  const f = useCurrentFrame();
  const para = f > 26;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 54], [980, 940])} s={ip(f, [0, 54], [1.05, 1.25])}>
        <Recamara hora={1} camaY={1300}>
          <Persona r={MARI_PIJ} x={540} y={1080} s={1.0} mov={para ? susto(f, 27) : undefined} cabeza={para ? { boca: 'o', cejas: 'arriba', mira: [0.8, -0.5] } : { boca: 'plana', cejas: 'enojo', mira: [-0.6, 0.8] }}
            brazoD={{ e: [140, 230], m: [para ? 40 : -40, para ? 100 : 170], mano: 'abierta' }} brazoI={{ e: [-230, 150], m: [-160, 200], mano: 'abierta' }} />
          <circle cx={420} cy={1260} r={14} fill="#e8404a" stroke={INK} strokeWidth={3} />
        </Recamara>
      </Cam>
      {para && <Alto x={840} y={720} s={pop(f, 27)} />}
    </Stage>
  );
};

const P29: React.FC = () => { // se puede infectar y dejar mancha.
  const f = useCurrentFrame();
  const c = { cx: 760, cy: 940, s: 0.95 };
  const mancha = lin(f, [36, 60], [0, 1]);
  const [gx, gy] = sp(c, 790, 790);
  return (
    <LaminaDoc tono="ambar">
      <Cam {...c}>
        <CorteFol S={900} fx={520} modo="rizado" crece={1} inflama={1 - mancha * 0.7} granito={1 - mancha * 0.8} />
        {mancha > 0 && <ellipse cx={780} cy={900} rx={260} ry={34} fill="#3a1a0a" opacity={0.75 * mancha} />}
        {[0, 1, 2].map((k) => { const t = lin(f, [k * 6, 30 + k * 6], [0, 1]); return <Bacteria key={k} x={500 + k * 260 - t * (k - 1) * 120} y={500 + t * 280} s={0.5} c={['#9ad050', '#e8a040', '#c86ad0'][k]} ojos="enojo" seed={k} />; })}
      </Cam>
      <Callout x={gx} y={gy - 120} tx={300} ty={560} t="Bacterias" o={lin(f, [4, 12], [0, 1])} s={1.0} />
      <Callout x={sp(c, 780, 900)[0]} y={sp(c, 780, 900)[1]} tx={600} ty={1560} t="Mancha oscura" o={lin(f, [44, 52], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P30: React.FC = () => { // Si se llena de pus, duele mucho o no se quita,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarjeta x={300} y={820} s={pop(f, 0)} c="#fff6e0">
        <rect x={-170} y={40} width={340} height={130} fill={PIEL_M} />
        <ellipse cx={0} cy={30} rx={100} ry={80} fill="#e8404a" {...P} />
        <ellipse cx={0} cy={0} rx={46} ry={40} fill="#fff0a0" stroke={INK} strokeWidth={4} />
        <ellipse cx={-14} cy={-12} rx={14} ry={8} fill="#fff" />
      </Tarjeta>
      <Tarjeta x={780} y={820} s={pop(f, 36)} c="#ffe8e8">
        <rect x={-170} y={40} width={340} height={130} fill={PIEL_M} />
        <ellipse cx={0} cy={40} rx={80} ry={60} fill="#e8404a" {...P} />
        <RayoDolor x={-90} y={-60} s={0.8} r={-20} /><RayoDolor x={90} y={-70} s={0.8} r={20} />
      </Tarjeta>
      <Tarjeta x={540} y={1300} s={pop(f, 50)} c="#eef4ff">
        <CalendarioPared x={0} y={0} s={0.7} hojas={Math.floor(lin(f, [60, 95], [0, 4]))} />
      </Tarjeta>
      <Callout x={300} y={820} tx={140} ty={560} t="Pus" o={lin(f, [8, 16], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P31: React.FC = () => { // ve al dermatólogo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1440}>
          <Persona r={RAMIRO} x={760} y={1020} s={0.88} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={MARI} x={ip(f, [0, 18], [-100, 320])} y={1040} s={0.88} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} {...pose('pulgar', f)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P32: React.FC = () => { // Tu pelo no es rebelde… nomás anda perdido. (remate)
  const f = useCurrentFrame();
  const perdido = f > 50;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 154], [1000, 960])} s={ip(f, [0, 154], [1.0, 1.12])}>
        <Parque camino={1480}>
          <Persona r={MARI} x={300} y={1080} s={0.88} mov={f > 100 ? rebote(f, 1, 0.5) : undefined}
            cabeza={f > 100 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'grande', cejas: 'arriba', mira: [1, 0.3] }}
            {...(f > 100 ? pose('pulgar', f) : pose('encoge', f))} />
          <Pelito x={760} y={1150} s={perdido ? 1.0 : 1.0 * pop(f, 0)} r={perdido ? Math.sin(f / 10) * 8 : 0} lentes={!perdido} mapa={perdido} ojos={perdido ? 'susto' : 'feliz'} />
        </Parque>
      </Cam>
      {!perdido && <g transform={`translate(760,${600})`}>{[0, 1, 2].map((k) => <path key={k} transform={`translate(${-80 + k * 80},${-(k % 2) * 30}) scale(${0.6 + 0.4 * Math.abs(Math.sin(f / 4 + k))})`} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill="#fff6a0" stroke={INK} strokeWidth={3} />)}</g>}
      {perdido && [0, 1, 2].map((k) => <text key={k} x={820 + k * 60} y={640 - k * 40} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={80 + k * 16} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [50 + k * 6, 56 + k * 6], [0, 1])}>?</text>)}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [43, P2, 'zoom'], [90, P3, 'destello'], [162, P4, 'barrido'], [207, P5, 'barrido'], [231, P6, 'empuje'], [254, P7, 'fundido'], [292, P8, 'zoom'],
  [326, P9, 'barrido'], [375, P10, 'iris'], [414, P11, 'barrido'], [459, P12, 'zoom'], [514, P13, 'destello'], [552, P14, 'barrido'], [626, P15, 'zoom'],
  [690, P16, 'iris'], [758, P17, 'zoom'], [787, P18, 'destello'], [812, P19, 'empuje'], [862, P20, 'barrido'], [898, P21, 'iris'], [967, P22, 'barrido'],
  [1046, P23, 'zoom'], [1110, P24, 'empuje'], [1202, P25, 'destello'], [1232, P26, 'barrido'], [1296, P27, 'iris'], [1380, P28, 'barrido'],
  [1434, P29, 'zoom'], [1502, P30, 'barrido'], [1597, P31, 'destello'], [1638, P32, 'iris'],
];
const CLAVES = ['granitos', 'regresan', 'piernas,', 'axilas', 'barba,', 'siguiente:', 'rojos', 'suciedad.', 'punta,', 'lanza.', 'rizado,', 'clava',
  'astilla:', 'defensas,', 'inflama', 'granito.', 'grueso.', 'ras:', 'contrapelo', 'escondida', 'truco:', 'filo,', 'favor', 'uñas:', 'mancha.', 'pus,', 'dermatólogo.', 'rebelde…', 'perdido.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
