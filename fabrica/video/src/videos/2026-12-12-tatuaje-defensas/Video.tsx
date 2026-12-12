/**
 * Tus defensas se comen tu tatuaje… y por eso nunca se borra (2026-12-12, idea del usuario, guion aprobado) — 44,5 s + remate
 * Protagonista: Leo (con un tatuaje en el antebrazo). Secundaria: la Dra. Lupe.
 * Estudio: Baranska y col., J Exp Med 2018 (en ratones): ciclo «capturar, soltar, recapturar» de la tinta por macrófagos.
 * La tinta también llega a los ganglios (PNAS 2025); lo de las vacunas se dejó fuera por preliminar.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Laboratorio, Microscopio } from '../../lib/Lugares';
import tiempos from './tiempos.json';

export const TOTAL = 1389;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO: Rasgos = { ...REPARTO.leo, ropa: 'playera', color: '#2fb5a6', colorS: '#21948a', manga: 'corta', extras: [] };
const LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const TINTAS = ['#2a3a8a', '#1d191a', '#c0304a', '#2a8a5a'];

// ---------- utilería propia ----------
/** Tatuaje (estrella con corazón) dibujado sobre el antebrazo de una Persona: mismas coordenadas que la Persona */
const TatuajeBrazo: React.FC<{ x: number; y: number; s: number; e: [number, number]; m: [number, number]; o?: number; brillo?: number }> = ({ x, y, s, e, m, o = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  const px = e[0] * 0.5 + m[0] * 0.5, py = e[1] * 0.5 + m[1] * 0.5;
  const ang = (Math.atan2(m[1] - e[1], m[0] - e[0]) * 180) / Math.PI;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) translate(${px},${py}) rotate(${ang + 90})`} opacity={o}>
      {brillo > 0 && <circle r={50} fill="#fff6a0" opacity={0.4 * brillo * (0.6 + 0.4 * Math.sin(f / 4))} />}
      <path d="M0,-22 L6,-7 L22,-7 L9,3 L14,19 L0,9 L-14,19 L-9,3 L-22,-7 L-6,-7 Z" fill="none" stroke={TINTAS[0]} strokeWidth={4} strokeLinejoin="round" />
      <path d="M0,4 C-6,-2 -4,-8 0,-5 C4,-8 6,-2 0,4 Z" fill={TINTAS[2]} />
    </g>
  );
};

/** Bolita de tinta */
const Tinta: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 14, c = TINTAS[0] }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={3} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#fff" opacity={0.5} /></g>
);

/** Macrófago: célula glotona con babero */
const Macrofago: React.FC<{ x: number; y: number; s?: number; estado?: 'normal' | 'come' | 'lleno' | 'desmayo' | 'feliz'; tintas?: number; corre?: number; seed?: number; carga?: React.ReactNode; flip?: boolean }> =
  ({ x, y, s = 1, estado = 'normal', tintas = 0, corre = 0, seed = 0, carga, flip }) => {
    const f = useCurrentFrame();
    const wob = (k: number) => 110 + Math.sin(f / 5 + k + seed) * 8;
    const pts = Array.from({ length: 10 }).map((_, k) => { const a = (k / 10) * Math.PI * 2; const r = wob(k) * (k % 3 === 0 ? 1.12 : 1); return [Math.cos(a) * r, Math.sin(a) * r * 0.85]; });
    const mid = (i: number) => { const [ax, ay] = pts[i % pts.length], [bx, by] = pts[(i + 1) % pts.length]; return `${((ax + bx) / 2).toFixed(0)},${((ay + by) / 2).toFixed(0)}`; };
    const d = `M${mid(pts.length - 1)} ` + pts.map(([px, py], k) => `Q${(px * 1.12).toFixed(0)},${(py * 1.12).toFixed(0)} ${mid(k)}`).join(' ') + ' Z';
    const rot = estado === 'desmayo' ? 70 : corre ? Math.sin(f / 3) * 8 : 0;
    const bob = corre ? -Math.abs(Math.sin(f / 3)) * 18 : 0;
    return (
      <g transform={`translate(${x},${y + bob}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
        {corre > 0 && [-1, 1].map((sg) => <path key={sg} d={`M${sg * 40},86 l${Math.sin(f / 3) * sg * 24},50`} stroke={INK} strokeWidth={12} strokeLinecap="round" />)}
        <path d={d} fill="#f7d6e8" {...P} />
        <path d={d} fill="#e8a8c8" opacity={0.35} transform="translate(14,10) scale(0.8)" />
        <circle cx={-10} cy={20} r={30} fill="#c890b0" stroke={INK} strokeWidth={4} />
        {Array.from({ length: tintas }).map((_, k) => <Tinta key={k} x={-50 + (k % 4) * 34} y={34 + Math.floor(k / 4) * 28} r={13} c={TINTAS[k % 4]} />)}
        {/* babero */}
        <path d="M-50,-4 Q0,30 50,-4 L36,40 Q0,58 -36,40 Z" fill="#fff" stroke={INK} strokeWidth={4} opacity={estado === 'desmayo' ? 0 : 0.95} />
        {/* cara */}
        {estado === 'desmayo'
          ? [-28, 28].map((ex) => <path key={ex} d={`M${ex - 10},-50 l20,20 M${ex + 10},-50 l-20,20`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)
          : estado === 'feliz'
            ? [-28, 28].map((ex) => <path key={ex} d={`M${ex - 12},-36 Q${ex},-50 ${ex + 12},-36`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)
            : [-28, 28].map((ex) => <g key={ex}><circle cx={ex} cy={-40} r={estado === 'lleno' ? 12 : 15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex + 3} cy={-38} r={7} fill={INK} /><circle cx={ex} cy={-42} r={2.5} fill="#fff" /></g>)}
        {estado === 'come' && <ellipse cx={0} cy={-12} rx={26} ry={22 + Math.abs(Math.sin(f / 2)) * 8} fill="#7a2030" stroke={INK} strokeWidth={4} />}
        {estado === 'lleno' && <g><path d="M-20,-12 Q-10,-20 0,-12 Q10,-4 20,-12" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /><ellipse cx={-56} cy={-30} rx={12} ry={8} fill="#ff9ab0" opacity={0.7} /><ellipse cx={56} cy={-30} rx={12} ry={8} fill="#ff9ab0" opacity={0.7} /></g>}
        {(estado === 'normal' || estado === 'feliz') && <path d="M-16,-14 Q0,0 16,-14" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
        {estado === 'desmayo' && <path d="M-14,-6 Q0,-14 14,-6" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
        {estado === 'desmayo' && Array.from({ length: 4 }).map((_, k) => { const a = f / 6 + k * 1.57; return <path key={k} transform={`translate(${Math.cos(a) * 70},${-120 + Math.sin(a) * 20}) scale(0.4)`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#ffd23f" stroke={INK} strokeWidth={6} />; })}
        {carga}
      </g>
    );
  };

/** Piel en corte (macro): epidermis arriba, dermis rosa con fibras */
const PielMacro: React.FC<{ children?: React.ReactNode; alarma?: number }> = ({ children, alarma = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#e8a0a8" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-400,${620 + i * 110} Q200,${580 + i * 110 + Math.sin(i + f / 30) * 30} 540,${620 + i * 110} T1480,${620 + i * 110}`} fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={18} />)}
      <path d={`M-400,520 ${Array.from({ length: 12 }).map((_, k) => `Q${-400 + (k + 0.5) * 160},${480 + Math.sin(k) * 20} ${-400 + (k + 1) * 160},520`).join(' ')} L1480,300 L-400,300 Z`} fill="#f1b38a" stroke={INK} strokeWidth={5} />
      <rect x={-400} y={-300} width={1880} height={600} fill="#f1b38a" />
      {Array.from({ length: 10 }).map((_, i) => <path key={'c' + i} d={`M${-300 + i * 180},440 q30,-20 60,0`} fill="none" stroke="#dc9670" strokeWidth={5} />)}
      {/* vasito */}
      <path d="M-400,1500 C100,1420 400,1620 700,1520 S1200,1440 1480,1500" fill="none" stroke={INK} strokeWidth={44} opacity={0.5} />
      <path d="M-400,1500 C100,1420 400,1620 700,1520 S1200,1440 1480,1500" fill="none" stroke="#c8404a" strokeWidth={32} />
      {alarma > 0 && <rect x={-400} y={-300} width={1880} height={2600} fill="#ff3a4a" opacity={alarma * (0.12 + 0.1 * Math.sin(f / 3))} />}
      {children}
    </g>
  );
};

/** Ratón con cola tatuada a rayas */
const Raton: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M80,20 Q200,${40 + Math.sin(f / 6) * 20} 260,${-40 + Math.sin(f / 5) * 20}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M80,20 Q200,${40 + Math.sin(f / 6) * 20} 260,${-40 + Math.sin(f / 5) * 20}`} fill="none" stroke="#f0b0b8" strokeWidth={14} strokeLinecap="round" />
      <path d={`M80,20 Q200,${40 + Math.sin(f / 6) * 20} 260,${-40 + Math.sin(f / 5) * 20}`} fill="none" stroke="#2a8a5a" strokeWidth={14} strokeDasharray="16 16" />
      <ellipse cx={0} cy={0} rx={110} ry={70} fill="#d8d8e0" {...P} />
      {[-60, -10].map((ex) => <circle key={ex} cx={ex - 20} cy={-60} r={34} fill="#d8d8e0" {...P} />)}
      {[-60, -10].map((ex) => <circle key={'i' + ex} cx={ex - 20} cy={-60} r={18} fill="#f0b0b8" />)}
      <circle cx={-80} cy={-6} r={9} fill={INK} /><circle cx={-40} cy={-6} r={9} fill={INK} />
      <circle cx={-110} cy={14} r={10} fill="#f07080" stroke={INK} strokeWidth={3} />
      {[-1, 1].map((sg) => <path key={sg} d={`M-110,14 l-40,${sg * 10}`} stroke={INK} strokeWidth={3} />)}
    </g>
  );
};

/** Ganglio: frijol con carita que se va pintando */
const Ganglio: React.FC<{ x: number; y: number; s?: number; tinta?: number }> = ({ x, y, s = 1, tinta = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-170,-40 C-170,-150 -20,-170 40,-110 C80,-70 120,-150 170,-80 C220,0 160,140 0,140 C-140,140 -170,60 -170,-40 Z" fill="#f0c0a0" {...P} />
    <clipPath id="gang"><path d="M-170,-40 C-170,-150 -20,-170 40,-110 C80,-70 120,-150 170,-80 C220,0 160,140 0,140 C-140,140 -170,60 -170,-40 Z" /></clipPath>
    <g clipPath="url(#gang)">
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-150 + rnd(i) * 320} cy={140 - rnd(i + 5) * 280 * tinta} r={22} fill={TINTAS[i % 4]} opacity={0.75} />)}
    </g>
    {[-40, 40].map((ex) => <g key={ex}><circle cx={ex} cy={-20} r={16} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex} cy={-16} r={8} fill={INK} /></g>)}
    <ellipse cx={0} cy={30} rx={14} ry={18} fill="#7a2030" stroke={INK} strokeWidth={4} />
  </g>
);

/** Carretilla */
const Carretilla: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 8 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120,-60 L80,-60 L60,20 L-100,20 Z" fill="#3f7fe0" {...P} />
      {Array.from({ length: n }).map((_, i) => <circle key={i} cx={-90 + (i % 6) * 30} cy={-70 - Math.floor(i / 6) * 16} r={8} fill={TINTAS[i % 4]} stroke={INK} strokeWidth={2} />)}
      <circle cx={-20} cy={50} r={30} fill="#3a3a48" {...P} strokeWidth={5} transform={`rotate(${f * 10},-20,50)`} />
      <path d="M80,-40 L160,-10" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/** Aguja de tatuar */
const Aguja: React.FC<{ x: number; y: number; s?: number; golpe?: number }> = ({ x, y, s = 1, golpe = 0 }) => (
  <g transform={`translate(${x},${y + golpe * 40}) rotate(-20) scale(${s})`}>
    <rect x={-40} y={-360} width={80} height={200} rx={24} fill="#3a3a48" {...P} />
    <rect x={-30} y={-170} width={60} height={110} rx={10} fill="#8a8aa0" {...P} strokeWidth={5} />
    <path d="M-6,-60 L0,0 L6,-60 Z" fill="#c8ccd8" stroke={INK} strokeWidth={4} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Tus defensas se comen tu tatuaje todos los días.
  const f = useCurrentFrame();
  const macro = f >= 38;
  const brazo = { e: [230, 60] as [number, number], m: [150, -100] as [number, number], mano: 'puño' as const };
  if (!macro) return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 38], [640, 680])} cy={ip(f, [0, 38], [1150, 1260])} s={ip(f, [0, 38], [1.3, 2.4])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0.3] }} brazoI={abajoI} brazoD={brazo} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={brazo.e} m={brazo.m} brillo={1} />
        </Sala>
      </Cam>
    </Stage>
  );
  const t = f - 38;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(t, [0, 54], [1.4, 1.15])}>
        <PielMacro>
          <Macrofago x={540} y={1140} s={2.0} estado={t % 30 < 15 ? 'come' : 'lleno'} tintas={3 + Math.floor(t / 15)} />
          {[0, 1, 2].map((i) => { const k = ((t + i * 15) % 45) / 45; return <Tinta key={i} x={300 + i * 230 - (300 + i * 230 - 540) * k} y={800 + 260 * k} r={22} c={TINTAS[i]} />; })}
        </PielMacro>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que justo por eso nunca se borra.
  const f = useCurrentFrame();
  const brazo = { e: [230, 40] as [number, number], m: [60, -60] as [number, number], mano: 'puño' as const };
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 106], [560, 600])} cy={ip(f, [0, 106], [1080, 1040])} s={ip(f, [0, 106], [1.15, 1.3])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, 0.8] }} brazoI={abajoI} brazoD={brazo} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={brazo.e} m={brazo.m} brillo={1} />
          {f > 40 && <text x={820} y={940} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130 * pop(f, 40)} fill="#ffd23f" stroke={INK} strokeWidth={6}>?</text>}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Cuando te tatúan, tu cuerpo trata la tinta como un invasor.
  const f = useCurrentFrame();
  const golpe = Math.abs(Math.sin(f / 2));
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 115], [980, 1080])} s={ip(f, [0, 115], [1.05, 1.12])}>
        <PielMacro alarma={ip(f, [60, 90], [0, 1])}>
          <Aguja x={520} y={560} s={1.1} golpe={golpe} />
          {Array.from({ length: 9 }).map((_, i) => {
            const t = lin(f, [i * 8, i * 8 + 40], [0, 1]);
            return t > 0 ? <Tinta key={i} x={520 + (rnd(i) - 0.5) * 520 * t} y={580 + t * (260 + rnd(i + 3) * 320)} r={18} c={TINTAS[i % 4]} /> : null;
          })}
          {f > 70 && <g transform={`translate(900,780) scale(${pop(f, 70)})`}><path d="M0,-60 L56,40 L-56,40 Z" fill="#ffd23f" {...P} strokeWidth={5} /><rect x={-6} y={-30} width={12} height={40} fill={INK} /><circle cx={0} cy={26} r={7} fill={INK} /></g>}
        </PielMacro>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Unas células llamadas macrófagos corren a tragársela… pero las partículas son tan grandes que no las pueden digerir.
  const f = useCurrentFrame();
  const lleno = f > 110;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 110, 140, 211], [1.0, 1.05, 1.5, 1.55])}>
        <PielMacro>
          {[0, 1].map((i) => (
            <Macrofago key={i} x={lin(f, [0, 60], [-200 + i * 1480, 330 + i * 420])} y={1160 + i * 100} s={1.4} seed={i} flip={i === 1}
              estado={f < 60 ? 'normal' : lleno ? 'lleno' : 'come'} tintas={f < 60 ? 0 : Math.min(5, Math.floor((f - 60) / 10))} corre={f < 60 ? 1 : 0} />
          ))}
          {f < 110 && Array.from({ length: 6 }).map((_, i) => <Tinta key={i} x={360 + (i % 3) * 180} y={860 + Math.floor(i / 3) * 140} r={26} c={TINTAS[i % 4]} />)}
          {lleno && [0, 1].map((i) => <path key={i} transform={`translate(${330 + i * 420},${880 + i * 80}) rotate(${f * 8})`} d="M0,-30 q20,10 0,30 q-20,10 -20,-20" fill="none" stroke="#fff" strokeWidth={5} />)}
        </PielMacro>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Un estudio en ratones descubrió que,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 62], [520, 560])} cy={1100} s={ip(f, [0, 62], [1.05, 1.15])}>
        <Laboratorio>
          <Microscopio x={200} y={1150} s={0.75} />
          <Raton x={480} y={1180} s={0.9 * pop(f, 0)} />
          <Persona r={LUPE} x={840} y={1380} s={0.76} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-220, 60], m: [-300, 0], mano: 'señala' }} brazoD={abajoD} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // cuando uno de esos macrófagos muere, suelta la tinta, y otro nuevo llega a tragársela de vuelta.
  const f = useCurrentFrame();
  const cae = f > 40;
  const suelta = lin(f, [60, 100], [0, 1]);
  const nuevo = lin(f, [110, 150], [1300, 640]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 181], [1.15, 1.05])}>
        <PielMacro>
          <g opacity={1 - lin(f, [100, 140], [0, 0.85])}><Macrofago x={360} y={1160} s={1.45} estado={cae ? 'desmayo' : 'lleno'} tintas={suelta > 0 ? 0 : 5} /></g>
          {suelta > 0 && f < 165 && Array.from({ length: 5 }).map((_, i) => <Tinta key={i} x={380 + i * 50 * suelta} y={1100 + Math.sin(i + suelta * 3) * 60 * suelta} r={16} c={TINTAS[i % 4]} />)}
          {f > 110 && <Macrofago x={nuevo} y={1140} s={1.45} estado={f < 150 ? 'normal' : f < 165 ? 'come' : 'lleno'} tintas={f < 165 ? 0 : 5} corre={f < 150 ? 1 : 0} seed={3} flip />}
        </PielMacro>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Una y otra vez, como un relevo que nunca termina.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={1.05}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a2a4a" />
        {[0, 1, 2].map((i) => <g key={i}><rect x={-400} y={1000 + i * 180} width={1880} height={180} fill={i % 2 ? '#c84a5a' : '#d85a6a'} /><line x1={-400} x2={1480} y1={1000 + i * 180} y2={1000 + i * 180} stroke="#fff" strokeWidth={6} strokeDasharray="30 30" strokeDashoffset={f * 6} /></g>)}
        {[0, 1, 2, 3].map((i) => {
          const x = ((f * 7 + i * 360) % 1440) - 200;
          return <Macrofago key={i} x={x} y={1240} s={0.85} estado="feliz" corre={1} seed={i} carga={<Tinta x={110} y={-20} r={26} c={TINTAS[i % 4]} />} />;
        })}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Algo de tinta escapa a los ganglios:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 68], [1.0, 1.1])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#2a1a30" />
        <path d="M-200,800 C200,760 400,1000 560,1100" fill="none" stroke={INK} strokeWidth={56} opacity={0.6} />
        <path d="M-200,800 C200,760 400,1000 560,1100" fill="none" stroke="#e0f0c0" strokeWidth={42} />
        {Array.from({ length: 6 }).map((_, i) => { const t = ((f / 40 + i / 6) % 1); return <Tinta key={i} x={-200 + t * 760} y={800 + Math.pow(t, 2) * 300 - Math.sin(t * Math.PI) * 60} r={14} c={TINTAS[i % 4]} />; })}
        <Ganglio x={700} y={1200} s={1.2} tinta={lin(f, [0, 68], [0.2, 0.9])} />
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // por eso los tatuajes se destiñen.
  const f = useCurrentFrame();
  const brazo = { e: [230, 60] as [number, number], m: [150, -100] as [number, number], mano: 'puño' as const };
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={680} cy={1250} s={ip(f, [0, 60], [2.2, 2.4])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [1, 0.3] }} brazoI={abajoI} brazoD={brazo} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={brazo.e} m={brazo.m} o={ip(f, [5, 50], [1, 0.35])} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Y el láser no la borra: la rompe en pedacitos que tus defensas por fin pueden llevarse.
  const f = useCurrentFrame();
  const rayo = f > 25 && f < 60;
  const rota = f > 40;
  const [sx, sy] = shake(f, rayo ? 6 : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 168], [1.05, 1.1])}>
        <PielMacro>
          {/* rayo láser */}
          {rayo && <g><line x1={540} y1={300} x2={540} y2={980} stroke="#ff3a6a" strokeWidth={40} opacity={0.4} /><line x1={540} y1={300} x2={540} y2={980} stroke="#fff" strokeWidth={10} /></g>}
          {!rota && <Tinta x={540} y={1000} r={60} c={TINTAS[0]} />}
          {rota && Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2, t = lin(f, [40, 70], [0, 1]);
            const cx = 540 + Math.cos(a) * 160 * t, cy = 1000 + Math.sin(a) * 120 * t;
            return f < 100 ? <Tinta key={i} x={cx} y={cy} r={10} c={TINTAS[i % 4]} /> : null;
          })}
          {f > 95 && <Macrofago x={lin(f, [95, 168], [420, 820])} y={1250} s={1.1} estado="feliz" corre={1} carga={<Carretilla x={-230} y={70} s={0.9} />} flip />}
        </PielMacro>
        <rect x={360} y={180} width={360} height={140} rx={30} fill="#3a3a48" {...P} />
        <circle cx={540} cy={320} r={30} fill="#ff3a6a" stroke={INK} strokeWidth={5} opacity={rayo ? 1 : 0.5} />
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // O sea: tu tatuaje no vive en tu piel… vive dentro de tu sistema inmune.
  const f = useCurrentFrame();
  const guino = f > 80;
  const brazo = { e: [230, 60] as [number, number], m: [150, -100] as [number, number], mano: 'puño' as const };
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 80, 212], [560, 600, 600])} cy={ip(f, [0, 80, 212], [1100, 1020, 1000])} s={ip(f, [0, 80, 212], [1.0, 1.25, 1.3])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: guino ? [0, 0] : [1, 0.3] }} brazoI={abajoI} brazoD={brazo} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={brazo.e} m={brazo.m} brillo={1} />
          {f > 60 && <Macrofago x={830} y={1000 - pop(f, 60) * 30} s={0.6 * pop(f, 60)} estado="feliz" carga={<Tinta x={100} y={-40} r={24} />} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [96, P2, 'barrido'], [202, P3, 'zoom'], [317, P4, 'barrido'], [528, P5, 'barrido'], [590, P6, 'zoom'],
  [771, P7, 'destello'], [881, P8, 'empuje'], [949, P9, 'zoom'], [1009, P10, 'barrido'], [1177, P11, 'destello'],
];
const CLAVES = ['tatuaje', 'borra', 'invasor', 'macrófagos', 'ratones', 'relevo', 'ganglios', 'destiñen', 'láser', 'inmune'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
