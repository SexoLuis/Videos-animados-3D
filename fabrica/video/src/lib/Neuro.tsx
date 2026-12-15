/**
 * Neuro: piezas «superrealistas pero cartoon» para explicar el cerebro (pedido del usuario, 15-dic-2026):
 * volumen con degradados, circunvoluciones procedurales con relieve, brillos especulares, sombra proyectada,
 * chispas neuronales y ondas lentas; contorno de tinta y caritas pequeñas para que siga siendo caricatura.
 * - CerebroReal: cerebro visto desde arriba, cada hemisferio en estado 'alerta' | 'dormido' | 'guardia' | 'normal' | 'relajado'.
 * - CabezaCorte: cabeza de perfil con corte del cráneo (piel → hueso → cerebro) para zooms «entrar a la cabeza».
 * - CabezaFrente: cabeza de frente translúcida con los dos hemisferios y la ruta oído derecho → hemisferio izquierdo.
 * - DelfinCerebro: delfín con el cerebro visible; los hemisferios se turnan y el ojo contrario al despierto se abre.
 * - MonitorReal: monitor de EEG con bisel, reflejo y dos trazos (izquierdo / derecho) con pico de respuesta.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const FONT = 'Poppins, sans-serif';

export type Hemi = 'alerta' | 'dormido' | 'guardia' | 'normal' | 'relajado';
const PAL: Record<string, [string, string, string]> = {
  // [centro, borde, surco]
  alerta: ['#ffe7a0', '#e89a2a', '#b8701a'],
  dormido: ['#c0d0ff', '#5a6ac8', '#3a4a9a'],
  normal: ['#ffd0de', '#e07aa0', '#b04a78'],
};
const pal = (m: Hemi) => (m === 'alerta' || m === 'guardia' ? PAL.alerta : m === 'dormido' ? PAL.dormido : PAL.normal);

/** Definiciones compartidas (degradados y filtros). Se pintan una vez por pieza; los id son estables. */
const Defs: React.FC = () => (
  <defs>
    {Object.entries(PAL).map(([k, [c0, c1]]) => (
      <radialGradient key={k} id={`nr-${k}`} cx="40%" cy="35%" r="75%">
        <stop offset="0%" stopColor={c0} /><stop offset="70%" stopColor={c1} /><stop offset="100%" stopColor={c1} stopOpacity={1} />
      </radialGradient>
    ))}
    <radialGradient id="nr-piel" cx="40%" cy="35%" r="80%"><stop offset="0%" stopColor="#ffd8bc" /><stop offset="100%" stopColor="#d89a74" /></radialGradient>
    <radialGradient id="nr-hueso" cx="40%" cy="30%" r="80%"><stop offset="0%" stopColor="#fffaf0" /><stop offset="100%" stopColor="#d8c8a0" /></radialGradient>
    <radialGradient id="nr-delfin" cx="45%" cy="30%" r="80%"><stop offset="0%" stopColor="#a8d4ff" /><stop offset="100%" stopColor="#3a7ac0" /></radialGradient>
    <linearGradient id="nr-bisel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4a4a5c" /><stop offset="100%" stopColor="#1a1a24" /></linearGradient>
    <filter id="nr-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
    <filter id="nr-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);

const HEMI = 'M14,-300 Q200,-310 270,-160 Q320,-20 280,140 Q240,290 120,320 Q40,330 14,300 Z';

/** Circunvoluciones procedurales con relieve (surco oscuro + brillo desplazado) */
const Surcos: React.FC<{ c: string; seed: number }> = ({ c, seed }) => {
  const lineas: string[] = [];
  for (let r = 0; r < 15; r++) {
    const y0 = -270 + r * 40;
    let d = `M${24 + rnd(seed + r) * 20},${y0}`;
    for (let k = 1; k <= 7; k++) {
      const x = 24 + k * 40, y = y0 + Math.sin(k * 1.7 + r + seed) * 16 + (rnd(seed * 3 + r * 7 + k) - 0.5) * 18;
      d += ` Q${x - 20},${y + (k % 2 ? 22 : -22)} ${x},${y}`;
    }
    lineas.push(d);
  }
  return (
    <g>
      {lineas.map((d, i) => <path key={'s' + i} d={d} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" opacity={0.85} />)}
      {lineas.map((d, i) => <path key={'h' + i} d={d} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.35} transform="translate(-3,-6)" />)}
    </g>
  );
};

export const CerebroReal: React.FC<{ x: number; y: number; s?: number; izq: Hemi; der: Hemi; caras?: boolean; ondas?: boolean; sombra?: boolean }> = ({ x, y, s = 1, izq, der, caras = true, ondas = true, sombra = true }) => {
  const f = useCurrentFrame();
  const mitad = (lado: -1 | 1, m: Hemi, seed: number) => {
    const despierto = m === 'alerta' || m === 'guardia';
    const key = despierto ? 'alerta' : m === 'dormido' ? 'dormido' : 'normal';
    const [, , surco] = pal(m);
    const cid = `nr-clip-${lado < 0 ? 'i' : 'd'}`;
    return (
      <g transform={`scale(${lado},1)`}>
        {despierto && <ellipse cx={150} cy={0} rx={250 + Math.sin(f / 4) * 12} ry={350} fill="#ffd23f" opacity={0.28} filter="url(#nr-blur)" />}
        {m === 'dormido' && ondas && [0, 1, 2].map((k) => { const p = ((f / 60 + k / 3) % 1); return <ellipse key={k} cx={150} cy={0} rx={180 + p * 160} ry={260 + p * 160} fill="none" stroke="#9ab0ff" strokeWidth={8} opacity={0.5 * (1 - p)} />; })}
        <clipPath id={cid}><path d={HEMI} /></clipPath>
        <path d={HEMI} fill={`url(#nr-${key})`} {...P} strokeWidth={9} />
        <g clipPath={`url(#${cid})`}>
          <Surcos c={surco} seed={seed} />
          {/* sombra lateral y brillo especular */}
          <path d="M200,-300 Q330,-20 200,330 L340,330 L340,-300 Z" fill="#000" opacity={0.18} filter="url(#nr-blur-s)" />
          <ellipse cx={110} cy={-180} rx={70} ry={40} fill="#fff" opacity={0.45} filter="url(#nr-blur-s)" />
          {/* chispas neuronales */}
          {despierto && Array.from({ length: 9 }).map((_, i) => {
            const on = (f + i * 7) % 24 < 8;
            const cx = 50 + rnd(i + seed) * 220, cy = -250 + rnd(i * 3 + seed) * 520;
            return on ? <g key={i}><circle cx={cx} cy={cy} r={22} fill="#fff6a0" opacity={0.6} filter="url(#nr-blur-s)" /><circle cx={cx} cy={cy} r={7} fill="#fff" /><path d={`M${cx},${cy} l${30 - rnd(i) * 60},${-30 + rnd(i + 1) * 60}`} stroke="#fff6a0" strokeWidth={4} /></g> : null;
          })}
        </g>
        <path d={HEMI} fill="none" stroke={INK} strokeWidth={9} />
        {caras && (
          <g transform={`translate(150,40) scale(${lado},1)`}>
            {despierto ? (
              <g><ellipse cx={0} cy={0} rx={44} ry={50} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={Math.sin(f / 10) * 16} cy={4} r={21} fill={INK} /><circle cx={Math.sin(f / 10) * 16 + 7} cy={-5} r={7} fill="#fff" />
                <path d="M-46,-64 L38,-54" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>
            ) : m === 'relajado' ? <path d="M-36,0 q36,-28 72,0" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
              : m === 'dormido' ? <path d="M-36,0 q36,28 72,0" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
                : <circle cx={0} cy={0} r={20} fill={INK} />}
          </g>
        )}
        {m === 'dormido' && caras && <g transform="translate(150,-240) rotate(10)"><path d="M-110,40 Q-40,-80 70,-40 Q120,-10 130,60 L110,66 Q100,10 60,-4 Q-20,-30 -100,56 Z" fill="#2a3a8a" {...P} strokeWidth={6} /><circle cx={124} cy={74} r={18} fill="#fff" stroke={INK} strokeWidth={5} /></g>}
        {m === 'guardia' && <g transform="translate(150,-232)"><path d="M-110,30 Q-110,-60 0,-70 Q110,-60 110,30 Z" fill="#1e2e6e" {...P} strokeWidth={6} /><rect x={-132} y={20} width={264} height={34} rx={12} fill={INK} /><circle cx={0} cy={-20} r={18} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>}
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Defs />
      {sombra && <ellipse cx={20} cy={360} rx={300} ry={40} fill="#000" opacity={0.35} filter="url(#nr-blur-s)" />}
      {mitad(-1, izq, 1)}{mitad(1, der, 5)}
      <path d="M0,-300 Q8,0 0,310" stroke={INK} strokeWidth={10} fill="none" />
      {izq === 'guardia' && <g transform={`translate(-330,140) rotate(${-20 + Math.sin(f / 6) * 15})`}><path d="M60,-30 L460,-180 L460,180 L60,30 Z" fill="#fff6a0" opacity={0.3} /><rect x={-30} y={-22} width={90} height={44} rx={10} fill="#5a5a6a" {...P} strokeWidth={5} /><rect x={50} y={-26} width={20} height={52} rx={6} fill="#c8ccd8" stroke={INK} strokeWidth={4} /></g>}
    </g>
  );
};

/** Cabeza de perfil con corte del cráneo: piel → hueso → cerebro (con circunvoluciones). abre 0-1 recorta la tapa */
export const CabezaCorte: React.FC<{ x: number; y: number; s?: number; abre?: number; brillo?: number }> = ({ x, y, s = 1, abre = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  const head = 'M-150,170 Q-210,40 -170,-90 Q-120,-230 30,-230 Q170,-220 200,-90 Q210,-30 240,20 Q250,40 225,48 L215,80 Q225,110 200,120 Q210,150 170,160 Q140,170 120,170 L110,250 L-110,250 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Defs />
      <clipPath id="nr-head"><path d={head} /></clipPath>
      <path d={head} fill="url(#nr-piel)" {...P} />
      <g clipPath="url(#nr-head)" opacity={abre}>
        <ellipse cx={10} cy={-80} rx={185} ry={150} fill="url(#nr-hueso)" stroke={INK} strokeWidth={6} />
        <ellipse cx={10} cy={-76} rx={160} ry={126} fill="#c8506a" opacity={0.5} />
        <ellipse cx={10} cy={-74} rx={152} ry={118} fill="url(#nr-normal)" stroke={INK} strokeWidth={6} />
        {[-80, -40, 0, 40].map((yy, i) => <path key={i} d={`M-130,${yy} q40,-30 80,0 q40,30 80,0 q40,-30 80,0`} fill="none" stroke="#b04a78" strokeWidth={8} strokeLinecap="round" />)}
        <path d="M-60,40 Q-30,100 -50,170" fill="none" stroke="#d07090" strokeWidth={26} strokeLinecap="round" />
        <ellipse cx={-40} cy={-150} rx={50} ry={22} fill="#fff" opacity={0.45} filter="url(#nr-blur-s)" />
        {brillo > 0 && <ellipse cx={10} cy={-74} rx={152} ry={118} fill="#ffd23f" opacity={0.25 * brillo * (0.7 + 0.3 * Math.sin(f / 3))} />}
      </g>
      <path d={head} fill="none" stroke={INK} strokeWidth={SW} />
      <circle cx={170} cy={-40} r={11} fill={INK} /><circle cx={174} cy={-44} r={4} fill="#fff" />
      <path d="M-20,-10 q-40,10 -30,60 q30,20 40,-10" fill="#e8a888" {...P} strokeWidth={5} />
    </g>
  );
};

/** Cabeza de frente translúcida con hemisferios y ruta auditiva cruzada. t 0-1 = avance del pulso; lado = oído que oye ('der' = derecho de la persona, a la izquierda de la pantalla) */
export const CabezaFrente: React.FC<{ x: number; y: number; s?: number; t: number; izq?: Hemi; der?: Hemi }> = ({ x, y, s = 1, t, izq = 'alerta', der = 'dormido' }) => {
  const f = useCurrentFrame();
  // ruta: oído derecho (pantalla izq, -300,40) → tallo (0,170) → hemisferio izquierdo (pantalla der, 150,-120)
  const pts: [number, number][] = [[-300, 40], [-200, 90], [-60, 170], [0, 170], [60, 120], [120, 10], [150, -120]];
  const k = Math.min(pts.length - 1, t * (pts.length - 1)), i = Math.floor(k), u = k - i;
  const [ax, ay] = pts[i], [bx, by] = pts[Math.min(pts.length - 1, i + 1)];
  const px = ax + (bx - ax) * u, py = ay + (by - ay) * u;
  const d = 'M' + pts.map(([a, b]) => `${a},${b}`).join(' L');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Defs />
      <ellipse cx={0} cy={420} rx={260} ry={40} fill="#000" opacity={0.3} filter="url(#nr-blur-s)" />
      {/* orejas */}
      {[-1, 1].map((k2) => <g key={k2}><ellipse cx={k2 * 300} cy={40} rx={50} ry={80} fill="url(#nr-piel)" {...P} /><path d={`M${k2 * 290},0 q${k2 * 20},40 0,80`} fill="none" stroke="#b8785a" strokeWidth={8} strokeLinecap="round" /></g>)}
      <path d="M-280,-60 Q-280,-360 0,-360 Q280,-360 280,-60 Q280,200 150,330 Q0,420 -150,330 Q-280,200 -280,-60 Z" fill="url(#nr-piel)" opacity={0.55} {...P} />
      {/* cerebro (corte coronal simplificado) */}
      <g transform="translate(0,-110) scale(0.62,0.5)">
        <CerebroReal x={0} y={0} s={1} izq={der} der={izq} caras={false} sombra={false} ondas={false} />
      </g>
      <path d="M-30,60 Q0,140 -10,210 M30,60 Q0,140 10,210" fill="none" stroke="#d07090" strokeWidth={22} strokeLinecap="round" />
      {/* ruta */}
      <path d={d} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
      <path d={d} fill="none" stroke="#ffd23f" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 14" strokeDashoffset={-f * 3} />
      <circle cx={px} cy={py} r={34} fill="#fff6a0" opacity={0.7} filter="url(#nr-blur-s)" />
      <circle cx={px} cy={py} r={16} fill="#fff" stroke={INK} strokeWidth={5} />
      {/* ojos cerrados y boca */}
      <path d="M-120,90 q30,18 60,0 M60,90 q30,18 60,0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M-30,240 q30,16 60,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/** Delfín con el cerebro visible: turno 0 = hemisferio izquierdo despierto (abre ojo derecho), 1 al revés */
export const DelfinCerebro: React.FC<{ x: number; y: number; s?: number; turno: number }> = ({ x, y, s = 1, turno }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 10) * 12}) scale(${s})`}>
      <Defs />
      <ellipse cx={0} cy={170} rx={300} ry={30} fill="#000" opacity={0.25} filter="url(#nr-blur-s)" />
      <path d="M-260,40 Q-200,-120 40,-120 Q220,-120 300,0 Q240,90 60,100 Q-120,110 -260,40 Z" fill="url(#nr-delfin)" {...P} />
      <path d="M-240,50 Q-60,110 200,60 Q120,100 0,104 Q-160,100 -240,50 Z" fill="#e0f0ff" />
      <path d="M260,-10 L360,-40 L340,20 Z" fill="#5a9ad8" {...P} strokeWidth={6} />
      <path d="M-40,-118 L20,-210 L60,-118 Z" fill="#3a7ac0" {...P} strokeWidth={6} />
      <path d="M-250,40 L-370,-30 L-340,40 L-380,110 Z" fill="#3a7ac0" {...P} strokeWidth={6} />
      <path d="M-120,-70 q60,-40 140,-36" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
      {/* ventana al cerebro */}
      <circle cx={110} cy={-40} r={84} fill="#0e2a4a" opacity={0.55} stroke="#fff" strokeWidth={5} strokeDasharray="12 8" />
      <g transform="translate(110,-40) scale(0.22)"><CerebroReal x={0} y={0} izq={turno ? 'dormido' : 'alerta'} der={turno ? 'alerta' : 'dormido'} caras={false} sombra={false} /></g>
      {/* ojo (el visible es el derecho): abierto cuando el izquierdo está despierto */}
      {turno === 0 ? <g><circle cx={210} cy={-20} r={20} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={215} cy={-18} r={9} fill={INK} /></g>
        : <path d="M192,-20 q18,12 36,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
      <path d="M270,20 q-30,16 -60,6" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Monitor de EEG realista: bisel con degradado, cuadrícula, reflejo, trazos izquierdo/derecho y marca del tono raro */
export const MonitorReal: React.FC<{ x: number; y: number; s?: number; pico?: number; marca?: boolean }> = ({ x, y, s = 1, pico = 0, marca = true }) => {
  const f = useCurrentFrame();
  const traza = (yy: number, k: number, c: string) => {
    const d = 'M' + Array.from({ length: 140 }).map((_, i) => {
      const u = i / 139, px = -330 + u * 660;
      const base = Math.sin(u * 16 - f / 4 + k) * 12 + Math.sin(u * 41 + k * 3 - f / 2) * 5;
      const sp = Math.exp(-((u - 0.62) ** 2) / 0.0018) * pico * (k === 0 ? 120 : 34);
      return `${px.toFixed(1)},${(yy + base - sp).toFixed(1)}`;
    }).join(' L');
    return <g><path d={d} fill="none" stroke={c} strokeWidth={16} opacity={0.25} filter="url(#nr-blur-s)" /><path d={d} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Defs />
      <ellipse cx={0} cy={300} rx={340} ry={30} fill="#000" opacity={0.35} filter="url(#nr-blur-s)" />
      <rect x={-380} y={-270} width={760} height={540} rx={34} fill="url(#nr-bisel)" {...P} />
      <rect x={-348} y={-238} width={696} height={476} rx={14} fill="#07131f" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-348 + i * 87} x2={-348 + i * 87} y1={-238} y2={238} stroke="#14324a" strokeWidth={3} />)}
      {Array.from({ length: 6 }).map((_, i) => <line key={'h' + i} x1={-348} x2={348} y1={-238 + i * 95} y2={-238 + i * 95} stroke="#14324a" strokeWidth={3} />)}
      {marca && pico > 0 && <g><line x1={-330 + 0.6 * 660} x2={-330 + 0.6 * 660} y1={-230} y2={230} stroke="#ff5aa8" strokeWidth={4} strokeDasharray="10 8" /><path d={`M${-330 + 0.6 * 660 - 16},-232 l16,22 l16,-22 Z`} fill="#ff5aa8" /></g>}
      {traza(-90, 0, '#ffd23f')}{traza(120, 1, '#7ab0ff')}
      <text x={-325} y={-170} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ffd23f">Izquierdo</text>
      <text x={-325} y={40} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#7ab0ff">Derecho</text>
      <path d="M-340,-230 L-120,-230 L-340,0 Z" fill="#fff" opacity={0.07} />
      <circle cx={340} cy={250} r={8} fill="#3fd06a" />
    </g>
  );
};
