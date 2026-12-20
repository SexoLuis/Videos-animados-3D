/**
 * ¿Por qué te truenan las rodillas al subir escaleras? (2026-12-20, tanda extra pedida por el usuario).
 * Protagonista: Don Beto. Secundario: el Dr. Ramiro.
 * Ciencia: crepitación (Physiopedia, Mayo Clinic News Network): burbujas de gas del líquido sinovial, tendones/ligamentos que se
 * deslizan y roce rotuliano sobre cartílago; sin dolor no preocupa. Lo et al. 2018 (OAI, 3 495 participantes): crepitación
 * frecuente → más riesgo de artrosis sintomática. Señales de alarma; fortalecer cuádriceps y glúteos.
 * Escenarios variados: sala con escalera, calle con escalinata, cocina, oficina, consultorio, gimnasio, parque.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Sala, Sillon, Consultorio, CalleNavidad } from '../../lib/Invierno';
import { Parque, Robot } from '../../lib/Escenas2';
import { Cocina, Gimnasio, Oficina, Mancuerna } from '../../lib/Lugares';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala } from '../../lib/Anatomia';
import { Hueso } from '../../lib/Mujeres';
import { Ejes } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 2269;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const BETO: Rasgos = REPARTO.beto;
const BETO_GYM: Rasgos = { ...REPARTO.beto, ropa: 'playera', color: '#3f7fe0', colorS: '#2f60c0' };
const RAM: Rasgos = REPARTO.ramiro;
const PANT = '#5a4a6a';
const S = 0.7; // escala de Beto en escaleras

// =============== utilería ===============
/** Escalones que suben hacia la derecha: paso i en x0+i*w, cima en y0-i*h */
const Escalones: React.FC<{ x0: number; y0: number; n?: number; w?: number; h?: number; c?: string; barandal?: boolean }> = ({ x0, y0, n = 8, w = 160, h = 70, c = '#c88a5a', barandal = true }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => (
      <g key={i}>
        <rect x={x0 + i * w} y={y0 - i * h} width={w * (n - i) + 400} height={2400} fill={mix(c, '#000', i % 2 ? 0.08 : 0)} {...P} />
        <rect x={x0 + i * w} y={y0 - i * h} width={w * (n - i) + 400} height={16} fill={mix(c, '#fff', 0.3)} {...P} strokeWidth={4} />
      </g>
    ))}
    {barandal && <g>
      <path d={`M${x0},${y0 - 300} L${x0 + n * w},${y0 - 300 - n * h}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${x0},${y0 - 300} L${x0 + n * w},${y0 - 300 - n * h}`} stroke="#e8c070" strokeWidth={10} strokeLinecap="round" />
      {Array.from({ length: n }).map((_, i) => <line key={i} x1={x0 + i * w + w / 2} y1={y0 - i * h} x2={x0 + i * w + w / 2} y2={y0 - i * h - 300 - h / 2} stroke={INK} strokeWidth={8} />)}
    </g>}
  </g>
);

/** Piernas con pantalón: (x,y) = cadera; fase avanza la caminata; sube = dobla más (escaleras) */
const Piernas: React.FC<{ x: number; y: number; s?: number; fase: number; sube?: number; c?: string }> = ({ x, y, s = 1, fase, sube = 1, c = PANT }) => {
  const leg = (k: number) => {
    const lift = Math.max(0, Math.sin(fase + k * Math.PI));
    const a1 = (lift * (40 + sube * 30) - 8) * Math.PI / 180;
    const b = lift * (60 + sube * 40) * Math.PI / 180;
    const hx = (k ? 40 : -40), hy = 0;
    const kx = hx + 170 * Math.sin(a1), ky = hy + 170 * Math.cos(a1);
    const ax = kx + 170 * Math.sin(a1 - b), ay = ky + 170 * Math.cos(a1 - b);
    return (
      <g key={k}>
        <path d={`M${hx},${hy} L${kx},${ky} L${ax},${ay}`} fill="none" stroke={INK} strokeWidth={84} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${hx},${hy} L${kx},${ky} L${ax},${ay}`} fill="none" stroke={k ? c : mix(c, '#000', 0.15)} strokeWidth={70} strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(${ax},${ay})`}><path d="M-30,10 L80,10 Q100,10 100,30 L100,46 L-34,46 Z" fill="#3a2a24" {...P} strokeWidth={5} /></g>
      </g>
    );
  };
  return <g transform={`translate(${x},${y}) scale(${s})`}>{leg(1)}{leg(0)}</g>;
};

/** Beto completo (piernas + torso) con la cadera en (x,y) */
const BetoCompleto: React.FC<{ x: number; y: number; fase: number; cabeza: any; brazos?: any; r?: Rasgos; mov?: any }> = ({ x, y, fase, cabeza, brazos, r = BETO, mov }) => (
  <g>
    <Piernas x={x} y={y} s={S} fase={fase} />
    <Persona r={r} x={x} y={y - 400 * S} s={S} cabeza={cabeza} mov={mov} {...(brazos ?? pose('reposo', fase))} />
  </g>
);

/** Beto subiendo escalones: p = progreso 0..1 sobre n escalones */
const BetoSube: React.FC<{ x0: number; y0: number; p: number; n?: number; w?: number; h?: number; cabeza: any; brazos?: any; r?: Rasgos }> = ({ x0, y0, p, n = 4, w = 160, h = 70, cabeza, brazos, r }) => {
  const i = p * n;
  const x = x0 + i * w + 60, yPie = y0 - i * h;
  return <BetoCompleto x={x} y={yPie - 330 * S} fase={i * Math.PI} cabeza={cabeza} brazos={brazos} r={r} />;
};

/** Ondas de sonido */
const Ondas: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = '#ffd23f' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[0, 1, 2].map((k) => { const p = ((f / 18 + k / 3) % 1); return <path key={k} d={`M${30 + p * 120},-${40 + p * 80} Q${60 + p * 160},0 ${30 + p * 120},${40 + p * 80}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" opacity={1 - p} />; })}
      {[0, 1, 2].map((k) => { const p = ((f / 18 + k / 3) % 1); return <path key={'i' + k} d={`M${-30 - p * 120},-${40 + p * 80} Q${-60 - p * 160},0 ${-30 - p * 120},${40 + p * 80}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" opacity={1 - p} />; })}
    </g>
  );
};

/** Corte lateral de la rodilla: flex en grados (0 recta … 100), burbujas 0-1, roce 0-1 (cartílago rugoso), tendon 0-1 (resalta), caras */
const RodillaCorte: React.FC<{ flex: number; burbujas?: number; roce?: number; tendon?: number; pops?: boolean; caras?: boolean; resalta?: 'rotula' | 'cartilago' | null }> =
  ({ flex, burbujas = 0, roce = 0, tendon = 0, pops = true, caras = true, resalta = null }) => {
  const f = useCurrentFrame();
  const J = [540, 1000];
  const ang = (-60 + flex * 0.7) * Math.PI / 180;
  const pat = [J[0] + 175 * Math.cos(ang), J[1] + 175 * Math.sin(ang)];
  const rot = (px: number, py: number) => { const a = flex * Math.PI / 180; return [J[0] + px * Math.cos(a) - py * Math.sin(a), J[1] + px * Math.sin(a) + py * Math.cos(a)]; };
  const tub = rot(80, 170);
  const rugoso = (r: number, a0: number, a1: number) => Array.from({ length: 40 }).map((_, i) => {
    const a = a0 + (a1 - a0) * i / 39; const rr = r + (roce > 0 ? (rnd(i) - 0.5) * 18 * roce : 0);
    return `${i ? 'L' : 'M'}${J[0] + rr * Math.cos(a)},${J[1] - 20 + rr * Math.sin(a)}`;
  }).join(' ');
  return (
    <g>
      <defs>
        <linearGradient id="rkHueso" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8dcc0" /><stop offset="0.5" stopColor="#fff8e8" /><stop offset="1" stopColor="#d8c8a0" /></linearGradient>
        <radialGradient id="rkPat" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#fff8e8" /><stop offset="1" stopColor="#d8c8a0" /></radialGradient>
      </defs>
      {/* músculo del muslo (cuádriceps) */}
      <path d={`M600,420 Q700,640 ${pat[0] + 10},${pat[1] - 110}`} fill="none" stroke={INK} strokeWidth={96} strokeLinecap="round" />
      <path d={`M600,420 Q700,640 ${pat[0] + 10},${pat[1] - 110}`} fill="none" stroke="#e8505b" strokeWidth={82} strokeLinecap="round" />
      <path d={`M610,440 Q690,620 ${pat[0]},${pat[1] - 130}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="24 18" opacity={0.6} />
      {/* cápsula con líquido sinovial */}
      <ellipse cx={J[0] + 30} cy={J[1]} rx={250} ry={190} fill="#ffe36a" opacity={0.35} stroke="#e8c040" strokeWidth={5} />
      {/* tibia (gira) */}
      <g transform={`rotate(${flex},${J[0]},${J[1]})`}>
        <path d={`M${J[0] - 120},${J[1] + 40} Q${J[0]},${J[1] + 10} ${J[0] + 120},${J[1] + 40} L${J[0] + 90},${J[1] + 160} L${J[0] + 60},${J[1] + 620} L${J[0] - 60},${J[1] + 620} L${J[0] - 80},${J[1] + 160} Z`} fill="url(#rkHueso)" {...P} />
        <path d={`M${J[0] - 110},${J[1] + 36} Q${J[0]},${J[1] + 8} ${J[0] + 110},${J[1] + 36}`} fill="none" stroke="#6ec8ff" strokeWidth={18} strokeLinecap="round" />
        {caras && <g transform={`translate(${J[0]},${J[1] + 320})`}><Ojitos sep={30} r={16} tipo={roce > 0.5 ? 'susto' : 'feliz'} piel="#f4ecd8" /></g>}
      </g>
      {/* fémur */}
      <path d={`M${J[0] - 60},380 L${J[0] + 60},380 L${J[0] + 80},${J[1] - 150} Q${J[0] + 150},${J[1] - 60} ${J[0] + 110},${J[1] + 10} Q${J[0]},${J[1] + 70} ${J[0] - 110},${J[1] + 10} Q${J[0] - 150},${J[1] - 60} ${J[0] - 80},${J[1] - 150} Z`} fill="url(#rkHueso)" {...P} />
      {caras && <g transform={`translate(${J[0]},${J[1] - 330})`}><Ojitos sep={30} r={16} tipo="normal" piel="#f4ecd8" /></g>}
      {/* cartílago del fémur */}
      <path d={rugoso(150, -0.6, Math.PI + 0.3)} fill="none" stroke={resalta === 'cartilago' ? '#3fa0ff' : '#6ec8ff'} strokeWidth={resalta === 'cartilago' ? 22 : 16} strokeLinecap="round" />
      {/* tendón rotuliano (rótula → tibia) */}
      <path d={`M${pat[0]},${pat[1] + 40} L${tub[0]},${tub[1]}`} stroke={INK} strokeWidth={40 + tendon * 6} strokeLinecap="round" />
      <path d={`M${pat[0]},${pat[1] + 40} L${tub[0]},${tub[1]}`} stroke={mix('#f4f1ea', '#ffd23f', tendon)} strokeWidth={28 + tendon * 6} strokeLinecap="round" />
      {/* rótula */}
      <g transform={`translate(${pat[0]},${pat[1]}) rotate(${flex * 0.6 - 20})`}>
        {resalta === 'rotula' && <circle r={110 + Math.sin(f / 3) * 8} fill="#fff6a0" opacity={0.4} />}
        <ellipse rx={56} ry={78} fill="url(#rkPat)" {...P} />
        <path d="M-56,0 Q-66,40 -40,70" fill="none" stroke="#6ec8ff" strokeWidth={12} strokeLinecap="round" />
        {caras && <g transform="scale(0.6)"><Ojitos sep={30} r={16} tipo={roce > 0.5 ? 'enojo' : 'feliz'} piel="#f4ecd8" /></g>}
      </g>
      {/* chispas de roce */}
      {roce > 0.3 && Array.from({ length: 6 }).map((_, i) => {
        const p = ((f / 8 + i / 6) % 1);
        return <path key={i} transform={`translate(${pat[0] - 50 + p * 30},${pat[1] + (rnd(i) - 0.5) * 80}) rotate(${rnd(i + 2) * 360})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#ffd23f" stroke={INK} strokeWidth={2} opacity={roce * (1 - p)} />;
      })}
      {/* burbujas de gas en el líquido */}
      {burbujas > 0 && Array.from({ length: 9 }).map((_, i) => {
        const ciclo = 40;
        const p = (((f + i * 7) % ciclo) / ciclo);
        const r = (6 + p * 26) * burbujas;
        const x = J[0] - 160 + (i % 3) * 140 + rnd(i) * 40, y = J[1] - 100 + Math.floor(i / 3) * 90;
        const revienta = pops && p > 0.85;
        return revienta
          ? <g key={i} transform={`translate(${x},${y})`}>{Array.from({ length: 6 }).map((_, k) => <line key={k} x1={Math.cos(k) * 16} y1={Math.sin(k) * 16} x2={Math.cos(k) * 34} y2={Math.sin(k) * 34} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}</g>
          : <g key={i}><circle cx={x} cy={y} r={r} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={4} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.25} fill="#fff" /></g>;
      })}
    </g>
  );
};

/** Tarjeta */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

const Rayo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s * (1 + Math.sin(f / 2) * 0.1)})`}><circle r={70} fill="#ff3a3a" opacity={0.2} />
    <path d="M-10,-70 L30,-70 L10,-14 L40,-14 L-24,80 L-6,10 L-34,10 Z" fill="#ffd23f" stroke="#e8303a" strokeWidth={8} strokeLinejoin="round" /></g>;
};

/** Estallido de "crac" (estrella) */
const Crac: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => t < 0 || t > 1 ? null : (
  <g transform={`translate(${x},${y}) scale(${s * (0.6 + t * 0.6)})`} opacity={1 - t}>
    <path d="M0,-90 L20,-30 L80,-50 L40,0 L90,40 L25,30 L10,90 L-15,35 L-80,60 L-40,5 L-90,-40 L-25,-25 Z" fill="#ffd23f" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

// =============== planos ===============
const SalaEscalera: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Sala piso={1500}><Sillon x={200} y={1100} w={420} c="#3f7f8a" /><Escalones x0={420} y0={1500} n={6} />{children}</Sala>
);

const P1: React.FC = () => { // ¿Por qué te truenan las rodillas…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={600} cy={1000} s={1.0}>
        <SalaEscalera>
          <BetoSube x0={420} y0={1500} p={ip(f, [0, 29], [0, 0.25])} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, -0.4] }} />
        </SalaEscalera>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // …al subir escaleras? (zoom extremo a la rodilla)
  const f = useCurrentFrame();
  if (f < 26) {
    const x = 420 + 0.25 * 4 * 160 + 60, y = 1500 - 0.25 * 4 * 70 - 330 * S;
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={ip(f, [8, 26], [600, x + 60])} cy={ip(f, [8, 26], [1000, y + 140])} s={ip(f, [8, 26], [1.0, 4.0])}>
          <SalaEscalera>
            <BetoSube x0={420} y0={1500} p={0.25 + lin(f, [0, 10], [0, 0.05])} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.4, 1] }} />
          </SalaEscalera>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [20, 26], [0, 0.8])} />
      </Stage>
    );
  }
  const g = f - 26;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={560} cy={1000} s={ip(g, [0, 20], [1.6, 1.0])}>
        <RodillaCorte flex={ip(g, [0, 30], [20, 60])} />
      </Cam>
      <Crac x={720} y={880} s={1.4} t={g / 16} />
      <Impacto x={600} y={960} t={g / 14} r={300} />
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // Casi siempre es solo ruido,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <RodillaCorte flex={30 + Math.sin(f / 6) * 20} burbujas={0.6} />
      <Ondas x={720} y={900} s={1.0} />
      {f > 20 && <Palomita x={860} y={620} s={pop(f, 20)} />}
    </LaminaDoc>
  );
};

const P4: React.FC = () => { // no tus huesos rompiéndose.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Hueso x={540} y={860} s={1.4 * pop(f, 0)} ojos="feliz" />
      <g transform={`translate(540,1360) scale(${1.0 * pop(f, 14)})`}>
        <g transform="translate(-30,0) rotate(-12)"><Hueso x={-130} y={0} s={0.8} ojos="susto" boca="o" /></g>
        <path d="M-40,-80 L-10,-30 L-40,10 L-10,60" fill="none" stroke={INK} strokeWidth={8} />
        <Tache x={200} y={-100} s={pop(f, 24)} />
      </g>
      {f > 8 && <Palomita x={860} y={700} s={pop(f, 8)} />}
    </LaminaDoc>
  );
};

const CalleEscalinata: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <CalleNavidad suelo={1500}><Escalones x0={300} y0={1500} n={7} c="#9a9aaa" />{children}</CalleNavidad>
);

const P5: React.FC = () => { // Subes el primer escalón
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={600} cy={1050} s={1.0}>
        <CalleEscalinata>
          <BetoSube x0={300} y0={1500} p={ip(f, [0, 37], [0, 0.15])} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, -0.4] }} />
        </CalleEscalinata>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y suena como bolsa de papitas.
  const f = useCurrentFrame();
  const aprieta = Math.abs(Math.sin(f / 3));
  return (
    <LaminaDoc tono="ambar">
      <g transform={`translate(540,1060) scale(${1.0 + aprieta * 0.05},${1.0 - aprieta * 0.08})`}>
        <path d="M-200,-280 L200,-280 L230,280 L-230,280 Z" fill="#ffd23f" {...P} strokeWidth={8} />
        {[-1, 1].map((sg) => <path key={sg} d={`M-200,${sg * 280} ${Array.from({ length: 9 }).map((_, i) => `L${-200 + i * 50},${sg * (280 + (i % 2 ? 24 : 0))}`).join(' ')} L200,${sg * 280}`} fill="#e8b020" stroke={INK} strokeWidth={6} />)}
        <circle cx={0} cy={0} r={110} fill="#ff5a3a" {...P} />
        <g transform="translate(0,10)"><Ojitos sep={44} r={20} tipo="susto" piel="#ff5a3a" /><Boquita y={46} tipo="o" w={16} /></g>
      </g>
      {Array.from({ length: 10 }).map((_, i) => { const p = ((f / 14 + i / 10) % 1); return <path key={i} transform={`translate(${300 + rnd(i) * 480},${800 + p * 600}) rotate(${f * 8 + i * 40})`} d="M-16,-10 L18,-6 L10,14 Z" fill="#f2c040" stroke={INK} strokeWidth={3} opacity={1 - p} />; })}
      <Ondas x={540} y={700} s={1.2} />
    </LaminaDoc>
  );
};

const P7: React.FC = () => { // Crac, crac, crac.
  const f = useCurrentFrame();
  const x = 300 + 0.15 * 7 * 160 + 60;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={x + 40} cy={1430 - 330 * S + 150} s={2.0}>
        <CalleEscalinata>
          <BetoSube x0={300} y0={1500} p={0.15 + lin(f, [0, 41], [0, 0.1])} cabeza={{ boca: 'dientes', cejas: 'arriba' }} />
        </CalleEscalinata>
      </Cam>
      {[0, 12, 24].map((t0, i) => <Crac key={i} x={420 + i * 120} y={900 + (i % 2) * 120} s={1.0} t={(f - t0) / 12} />)}
    </Stage>
  );
};

const P8: React.FC = () => { // Y piensas: ya me oxidé.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Cocina barraY={1400}>
          <Persona r={BETO} x={380} y={1040} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.6] }} {...pose('piensa', f)} />
        </Cocina>
      </Cam>
      <BurbujaSueno x={790} y={680} s={0.9 * pop(f, 4)} desdeX={560} desdeY={830}>
        <g transform="translate(0,20) scale(0.55)"><Robot x={0} y={0} s={1} ojos="susto" /></g>
        {[[-60, -40], [40, 50], [80, -30]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={12} fill="#b8642a" opacity={0.85} />)}
        <g transform="translate(110,-60) rotate(30)"><path d="M-20,-30 L20,-30 L26,30 L-26,30 Z" fill="#c8a040" stroke={INK} strokeWidth={4} /><path d="M0,-30 L30,-70" stroke={INK} strokeWidth={6} /></g>
      </BurbujaSueno>
    </Stage>
  );
};

const P9: React.FC = () => { // Ese ruido tiene nombre: crepitación.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={560} cy={1000} s={ip(f, [0, 91], [1.0, 1.12])}>
        <RodillaCorte flex={40 + Math.sin(f / 7) * 25} burbujas={0.7} roce={0.4} />
      </Cam>
      <Ondas x={780} y={920} />
      <Callout x={660} y={940} tx={720} ty={620} t="Crepitación" o={lin(f, [40, 50], [0, 1])} s={1.2} />
      <Escala texto="5 cm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // Y tiene varios culpables.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      {/* pared de rueda de reconocimiento */}
      <rect x={0} y={560} width={1080} height={900} fill="#5a5a6a" />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><line x1={0} x2={1080} y1={620 + i * 140} y2={620 + i * 140} stroke="#8a8a9a" strokeWidth={6} /></g>)}
      <rect x={0} y={1440} width={1080} height={500} fill="#3a3a4a" {...P} />
      {/* sospechosos: burbuja, tendón (liga) y rótula */}
      <g transform={`translate(220,1130) scale(${pop(f, 0)})`}><circle r={110} fill="#fff" fillOpacity={0.45} stroke="#fff" strokeWidth={8} /><circle cx={-36} cy={-36} r={22} fill="#fff" /><Ojitos sep={34} r={18} tipo="enojo" piel="#cfe8ff" /></g>
      <g transform={`translate(540,1130) scale(${pop(f, 12)})`}><path d="M-120,-60 Q0,60 120,-60" fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d="M-120,-60 Q0,60 120,-60" fill="none" stroke="#f4f1ea" strokeWidth={36} strokeLinecap="round" /><g transform="translate(0,-20)"><Ojitos sep={34} r={18} tipo="enojo" piel="#f4f1ea" /></g></g>
      <g transform={`translate(860,1130) scale(${pop(f, 24)})`}><ellipse rx={80} ry={110} fill="#f4ecd8" {...P} /><Ojitos sep={34} r={18} tipo="enojo" piel="#f4ecd8" /></g>
      {[220, 540, 860].map((x, i) => <g key={i} transform={`translate(${x},1330)`}><rect x={-70} y={-40} width={140} height={80} rx={10} fill="#1a1a24" {...P} strokeWidth={5} /><text x={0} y={22} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={60} fill="#fff">{i + 1}</text></g>)}
    </Stage>
  );
};

const P11: React.FC = () => { // Uno: el líquido que lubrica tu rodilla tiene gases disueltos.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={ip(f, [0, 123], [560, 520])} cy={ip(f, [0, 123], [1000, 1000])} s={ip(f, [0, 123], [1.0, 1.5])}>
        <RodillaCorte flex={10} burbujas={0.25} pops={false} />
      </Cam>
      <Cifra x={160} y={760} texto="1" s={0.6 * pop(f, 0)} />
      <Callout x={540 + (420 - ip(f, [0, 123], [560, 520])) * ip(f, [0, 123], [1.0, 1.5])} y={960 + (1100 - 1000) * ip(f, [0, 123], [1.0, 1.5])} tx={460} ty={1560} t="Líquido sinovial" o={lin(f, [20, 30], [0, 1])} s={1.05} />
      <Callout x={540 + (520 - ip(f, [0, 123], [560, 520])) * ip(f, [0, 123], [1.0, 1.5])} y={960 + (900 - 1000) * ip(f, [0, 123], [1.0, 1.5])} tx={760} ty={600} t="Gases disueltos" o={lin(f, [70, 80], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P12: React.FC = () => { // Al doblarla, la presión cambia, se forman burbujitas y revientan.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1000} s={1.3}>
        <RodillaCorte flex={ip(f, [0, 60], [10, 90])} burbujas={ip(f, [30, 80], [0.2, 1])} pops={f > 90} />
      </Cam>
      {/* manómetro de presión */}
      <g transform="translate(860,1520) scale(0.6)">
        <path d="M-150,0 A150,150 0 0 1 150,0 Z" fill="#fff6e6" {...P} strokeWidth={8} />
        <g transform={`rotate(${ip(f, [0, 60], [-60, 50])})`}><path d="M-9,0 L0,-120 L9,0 Z" fill={INK} /></g><circle r={16} fill={INK} />
      </g>
      <Callout x={720} y={1480} tx={560} ty={1640} t="Presión" o={lin(f, [10, 20], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // Pop.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      {f < 8 ? <g transform={`translate(540,1060) scale(${1 + f * 0.06})`}><circle r={220} fill="#fff" fillOpacity={0.4} stroke="#fff" strokeWidth={12} /><circle cx={-70} cy={-70} r={40} fill="#fff" /><Ojitos sep={60} r={26} tipo="susto" piel="#e8f6ff" /></g>
        : <Impacto x={540} y={1060} t={(f - 8) / 12} r={360} c="#fff" />}
      {f >= 8 && Array.from({ length: 12 }).map((_, k) => <circle key={k} cx={540 + Math.cos(k * 0.52) * (f - 8) * 22} cy={1060 + Math.sin(k * 0.52) * (f - 8) * 22} r={12} fill="#fff" opacity={Math.max(0, 1 - (f - 8) / 18)} />)}
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // Dos: tendones y ligamentos que se deslizan sobre el hueso,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={600} cy={1000} s={1.25}>
        <RodillaCorte flex={30 + Math.sin(f / 8) * 30} tendon={1} />
      </Cam>
      <Cifra x={160} y={760} texto="2" s={0.6 * pop(f, 0)} />
      <Callout x={540 + 80 * 1.25} y={960 + 140 * 1.25} tx={760} ty={1560} t="Tendón" o={lin(f, [20, 30], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // como una liga que rebota.
  const f = useCurrentFrame();
  const tira = f < 30 ? ip(f, [0, 30], [0, 1]) : 0;
  const vib = f >= 30 ? Math.sin(f * 1.5) * 60 * Math.exp(-(f - 30) / 12) : 0;
  return (
    <LaminaDoc tono="petroleo">
      {[-1, 1].map((sg) => <g key={sg} transform={`translate(${540 + sg * 300},1060)`}><rect x={-34} y={-150} width={68} height={300} rx={34} fill="#f4c0a0" {...P} /><ellipse cx={0} cy={-150} rx={30} ry={20} fill="#fff" opacity={0.5} /></g>)}
      <path d={`M240,940 Q540,${940 + tira * 240 + vib} 840,940`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={`M240,940 Q540,${940 + tira * 240 + vib} 840,940`} fill="none" stroke="#ff8a5a" strokeWidth={18} strokeLinecap="round" />
      {f >= 30 && f < 44 && <Crac x={540} y={1000} s={1.2} t={(f - 30) / 14} />}
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // Tres: la rótula.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={ip(f, [0, 55], [540, 640])} cy={ip(f, [0, 55], [1000, 900])} s={ip(f, [0, 55], [1.0, 1.8])}>
        <RodillaCorte flex={20} resalta="rotula" />
      </Cam>
      <Cifra x={160} y={760} texto="3" s={0.6 * pop(f, 0)} />
      <Callout x={540 + (540 + 175 * Math.cos(-46 * Math.PI / 180) - ip(f, [0, 55], [540, 640])) * ip(f, [0, 55], [1.0, 1.8])} y={960 + (1000 + 175 * Math.sin(-46 * Math.PI / 180) - ip(f, [0, 55], [1000, 900])) * ip(f, [0, 55], [1.0, 1.8])}
        tx={600} ty={1560} t="Rótula" o={lin(f, [14, 22], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const OficinaEscalera: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Oficina mesaY={2400} silla={false} vapor={false}><Escalones x0={260} y0={1500} n={7} c="#8a9aa8" />{children}</Oficina>
);

const P17: React.FC = () => { // Al subir escaleras, la rodilla se dobla mucho
  const f = useCurrentFrame();
  const p = ip(f, [0, 81], [0.1, 0.45]);
  const x = 260 + p * 4 * 160 + 60, y = 1500 - p * 4 * 70 - 330 * S;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={x} cy={y - 120} s={1.5}>
        <OficinaEscalera>
          <BetoSube x0={260} y0={1500} p={p} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, -0.3], sudor: 0.5 }} />
        </OficinaEscalera>
      </Cam>
      {/* arco de flexión */}
      <g transform="translate(600,1320)"><path d="M0,0 L120,0 A120,120 0 0 1 0,120 Z" fill="#ffd23f" opacity={0.4} /><path d="M120,0 A120,120 0 0 1 0,120" fill="none" stroke="#ffd23f" strokeWidth={10} /></g>
    </Stage>
  );
};

/** Vista de frente: tróclea (canal) con la rótula deslizándose como trineo; roce 0-1 */
const Troclea: React.FC<{ baja: number; roce?: number }> = ({ baja, roce = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="rkCanal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d8c8a0" /><stop offset="0.5" stopColor="#fff8e8" /><stop offset="1" stopColor="#d8c8a0" /></linearGradient></defs>
      <path d="M260,560 L820,560 L860,1480 Q540,1560 220,1480 Z" fill="url(#rkCanal)" {...P} />
      <path d="M420,600 Q540,640 660,600 L700,1460 Q540,1500 380,1460 Z" fill="#6ec8ff" opacity={0.5} stroke={INK} strokeWidth={5} />
      {roce > 0 && Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${420 + rnd(i) * 260},${700 + i * 50} l20,-12 l14,14 l20,-10`} fill="none" stroke="#3a6a9a" strokeWidth={5} opacity={roce} />)}
      <g transform={`translate(540,${700 + baja * 600})`}>
        <ellipse rx={110} ry={130} fill="#f4ecd8" {...P} />
        <g transform="translate(0,-10)"><Ojitos sep={40} r={20} tipo={roce > 0.5 ? 'enojo' : 'feliz'} piel="#f4ecd8" /><Boquita y={46} tipo={roce > 0.5 ? 'plana' : 'sonrisa'} w={16} /></g>
        {[0, 1, 2].map((k) => <line key={k} x1={-60 + k * 60} y1={-150 - ((f * 6 + k * 10) % 40)} x2={-60 + k * 60} y2={-190 - ((f * 6 + k * 10) % 40)} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
      </g>
      {roce > 0.3 && Array.from({ length: 6 }).map((_, i) => {
        const p = ((f / 8 + i / 6) % 1);
        return <path key={i} transform={`translate(${430 + (i % 2) * 220},${700 + baja * 600 + (p - 0.5) * 120}) rotate(${rnd(i) * 360})`} d="M0,-16 L5,-5 L16,0 L5,5 L0,16 L-5,5 L-16,0 L-5,-5 Z" fill="#ffd23f" stroke={INK} strokeWidth={2} opacity={roce * (1 - p)} />;
      })}
    </g>
  );
};

const P18: React.FC = () => { // y la rótula se desliza con fuerza por su canal.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Troclea baja={ip(f, [0, 80], [0, 0.85])} />
      <Callout x={420} y={1300} tx={440} ty={1600} t="Canal (tróclea)" o={lin(f, [20, 30], [0, 1])} s={1.0} />
      <Callout x={540} y={700 + ip(f, [0, 80], [0, 0.85]) * 600} tx={820} ty={620} t="Rótula" o={lin(f, [6, 14], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // Si el cartílago no está perfectamente liso, roza y cruje.
  const f = useCurrentFrame();
  const liso = f < 60;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={600} cy={960} s={1.5}>
        <RodillaCorte flex={40 + Math.sin(f / 6) * 25} roce={liso ? 0 : lin(f, [60, 80], [0, 1])} resalta="cartilago" />
      </Cam>
      <Callout x={540 + (540 - 150 * 0.7 - 600) * 1.5} y={960 + (1000 - 20 - 150 * 0.7 - 960) * 1.5} tx={260} ty={1560} t="Cartílago" o={lin(f, [6, 14], [0, 1])} s={1.1} />
      {!liso && <Ondas x={820} y={860} />}
      {liso ? <Palomita x={880} y={640} s={pop(f, 10)} /> : <Tache x={880} y={640} s={pop(f, 60)} />}
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // La Clínica Mayo dice que, si no duele, el crujido por sí solo no es motivo de preocupación.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 169], [1.0, 1.1])}>
        <Consultorio piso={1420}>
          <Persona r={RAM} x={720} y={1000} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('ok', f)} />
          <Persona r={BETO} x={330} y={1020} s={0.85} cabeza={f > 80 ? { boca: 'grande', cejas: 'arriba', mira: [1, 0] } : { boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} {...pose(f > 80 ? 'celebra' : 'encoge', f)} />
        </Consultorio>
      </Cam>
      {f > 90 && <Palomita x={540} y={620} s={pop(f, 90) * 1.2} />}
    </Stage>
  );
};

const P21: React.FC = () => { // Pero un estudio con casi tres mil quinientas personas
  const f = useCurrentFrame();
  const n = Math.min(60, Math.floor(f * 1.2));
  return (
    <LaminaDoc tono="noche">
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} transform={`translate(${130 + (i % 10) * 92},${640 + Math.floor(i / 10) * 140})`}>
          <circle cy={-30} r={20} fill={['#ffb0d0', '#6ec8ff', '#ffd23f', '#7ed957'][i % 4]} stroke={INK} strokeWidth={4} />
          <path d="M-26,40 L-18,-6 Q0,-14 18,-6 L26,40 Z" fill={['#ffb0d0', '#6ec8ff', '#ffd23f', '#7ed957'][i % 4]} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <Cifra x={540} y={1600} texto={`${Math.round(ip(f, [0, 90], [0, 3495])).toLocaleString('es-MX')}`} s={0.6} />
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // encontró que quienes oían crujidos muy seguido tenían más riesgo de desarrollar artrosis con síntomas.
  const f = useCurrentFrame();
  const alturas = [0.2, 0.32, 0.45, 0.62, 0.85];
  return (
    <LaminaDoc tono="ambar">
      <rect x={90} y={700} width={900} height={860} rx={40} fill="#fffaf0" {...P} />
      <Ejes x={180} y={1440} w={720} h={600} />
      {alturas.map((h, i) => {
        const hh = 560 * h * ip(f, [i * 12, i * 12 + 40], [0, 1]);
        return <g key={i}>
          <rect x={210 + i * 140} y={1440 - hh} width={100} height={hh} rx={10} fill={mix('#7ed957', '#e8323c', i / 4)} {...P} strokeWidth={5} />
          <g transform={`translate(${260 + i * 140},1500)`}>{Array.from({ length: i + 1 }).map((_, k) => <line key={k} x1={-24 + k * 12} y1={-16} x2={-24 + k * 12} y2={16} stroke={INK} strokeWidth={6} />)}</g>
        </g>;
      })}
      <Callout x={260} y={1300} tx={260} ty={620} t="Nunca truena" o={lin(f, [20, 30], [0, 1])} s={0.95} />
      <Callout x={820} y={1440 - 560 * 0.85} tx={700} ty={560} t="Truena siempre" o={lin(f, [60, 70], [0, 1])} s={0.95} />
      <Callout x={540} y={1100} tx={420} ty={1650} t="Riesgo de artrosis" o={lin(f, [90, 100], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // Así que si truena y además duele, se hincha o se traba,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarjeta x={290} y={780} s={pop(f, 20)}><Rayo x={0} y={0} s={1.3} /></Tarjeta>
      <Tarjeta x={790} y={780} s={pop(f, 46)}>
        <ellipse rx={110} ry={90} fill="#f4c0a0" {...P} /><ellipse rx={130} ry={110} fill="none" stroke="#e8323c" strokeWidth={8} strokeDasharray="16 12" />
        <g transform="scale(0.6)"><Ojitos sep={40} r={18} tipo="susto" piel="#f4c0a0" /></g>
      </Tarjeta>
      <Tarjeta x={540} y={1280} s={pop(f, 70)}>
        <rect x={-80} y={-20} width={160} height={130} rx={20} fill="#ffd23f" {...P} />
        <path d="M-50,-20 L-50,-70 A50,50 0 0 1 50,-70 L50,-20" fill="none" stroke={INK} strokeWidth={20} />
        <circle cx={0} cy={40} r={16} fill={INK} />
      </Tarjeta>
    </Stage>
  );
};

const P24: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Consultorio piso={1420}>
          <Persona r={RAM} x={720} y={1000} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={BETO} x={ip(f, [0, 20], [-100, 320])} y={1020} s={0.85} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} {...pose('encoge', f)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // Y para cuidarla: fortalece los muslos y los glúteos,
  const f = useCurrentFrame();
  const baja = (Math.sin(f / 9) + 1) / 2;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Gimnasio piso={1480}>
          <g transform={`translate(0,${baja * 90})`}>
            <Piernas x={540} y={1180} s={0.85} fase={Math.PI / 2} sube={baja * 1.2} c="#2a2a3a" />
            <Persona r={BETO_GYM} x={540} y={1180 - 400 * 0.85} s={0.85} cabeza={{ boca: 'dientes', cejas: 'enojo', sudor: 1 }}
              brazoI={{ e: [-230, 140], m: [-200, 20], mano: 'puño' }} brazoD={{ e: [230, 140], m: [200, 20], mano: 'puño' }} />
            <Mancuerna x={540 - 200 * 0.85} y={1180 - 380 * 0.85} s={0.8} r={90} />
            <Mancuerna x={540 + 200 * 0.85} y={1180 - 380 * 0.85} s={0.8} r={90} />
          </g>
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // que son los amortiguadores de tu rodilla.
  const f = useCurrentFrame();
  const c = (Math.sin(f / 5) + 1) / 2;
  return (
    <LaminaDoc tono="petroleo">
      {/* resorte-amortiguador musculoso */}
      <g transform="translate(540,1060)">
        <rect x={-150} y={-400} width={300} height={60} rx={20} fill="#c8ccd8" {...P} />
        <path d={Array.from({ length: 9 }).map((_, i) => `${i ? 'L' : 'M'}${i % 2 ? 110 : -110},${-330 + i * (70 - c * 25)}`).join(' ')} fill="none" stroke={INK} strokeWidth={40} strokeLinejoin="round" />
        <path d={Array.from({ length: 9 }).map((_, i) => `${i ? 'L' : 'M'}${i % 2 ? 110 : -110},${-330 + i * (70 - c * 25)}`).join(' ')} fill="none" stroke="#e8505b" strokeWidth={26} strokeLinejoin="round" />
        <rect x={-150} y={-330 + 8 * (70 - c * 25)} width={300} height={60} rx={20} fill="#c8ccd8" {...P} />
        <g transform="translate(0,-120)"><circle r={70} fill="#e8505b" {...P} /><Ojitos sep={30} r={16} tipo="feliz" piel="#e8505b" /><Boquita y={36} tipo="grande" w={14} /></g>
        {[-1, 1].map((sg) => <g key={sg} transform={`translate(${sg * 100},-140) scale(${sg},1)`}><path d="M0,0 Q50,-60 90,-20" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M0,0 Q50,-60 90,-20" fill="none" stroke="#e8505b" strokeWidth={18} strokeLinecap="round" /><circle cx={90} cy={-20} r={22} fill="#e8505b" {...P} strokeWidth={5} /></g>)}
      </g>
      <Callout x={540 + 110} y={1060 - 200} tx={760} ty={600} t="Cuádriceps" o={lin(f, [10, 20], [0, 1])} s={1.1} />
      <Callout x={540 - 110} y={1060 + 100} tx={470} ty={1600} t="Amortiguador" o={lin(f, [30, 40], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const ParqueEscalinata: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Parque camino={1600}><Escalones x0={200} y0={1560} n={7} c="#b8a888" />{children}</Parque>
);

const P27: React.FC = () => { // Tu rodilla no está rota… solo tiene banda sonora. (remate)
  const f = useCurrentFrame();
  const p = ip(f, [0, 120], [0.1, 0.6]);
  return (
    <Stage fondo="ambar">
      <Cam cx={600} cy={ip(f, [0, 167], [1050, 950])} s={ip(f, [0, 167], [1.0, 1.25])}>
        <ParqueEscalinata>
          <BetoSube x0={200} y0={1560} p={p} cabeza={f > 120 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'grande', cejas: 'arriba', mira: [1, -0.3] }}
            brazos={f > 120 ? pose('pulgar', f) : pose('celebra', f)} />
        </ParqueEscalinata>
      </Cam>
      {/* notas musicales */}
      {Array.from({ length: 5 }).map((_, i) => { const q = ((f / 40 + i / 5) % 1); return <g key={i} transform={`translate(${380 + i * 90 + Math.sin(f / 8 + i) * 20},${1100 - q * 500})`} opacity={1 - q}>
        <ellipse cx={0} cy={0} rx={22} ry={16} fill="#ffd23f" stroke={INK} strokeWidth={4} transform="rotate(-20)" /><line x1={18} y1={-6} x2={18} y2={-70} stroke={INK} strokeWidth={6} /><path d="M18,-70 q24,10 20,34" fill="none" stroke={INK} strokeWidth={6} /></g>; })}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [29, P2, 'zoom'], [84, P3, 'destello'], [135, P4, 'barrido'], [195, P5, 'barrido'], [232, P6, 'zoom'], [291, P7, 'empuje'], [332, P8, 'fundido'],
  [401, P9, 'zoom'], [492, P10, 'barrido'], [552, P11, 'iris'], [675, P12, 'zoom'], [800, P13, 'destello'], [826, P14, 'barrido'], [936, P15, 'iris'],
  [992, P16, 'zoom'], [1047, P17, 'barrido'], [1128, P18, 'empuje'], [1217, P19, 'zoom'], [1347, P20, 'destello'], [1516, P21, 'barrido'], [1632, P22, 'iris'],
  [1791, P23, 'barrido'], [1906, P24, 'destello'], [1940, P25, 'barrido'], [2034, P26, 'zoom'], [2102, P27, 'iris'],
];
const CLAVES = ['truenan', 'ruido,', 'huesos', 'escalón', 'papitas.', 'Crac,', 'oxidé.', 'crepitación.', 'culpables.', 'gases', 'burbujitas', 'Pop.', 'tendones',
  'liga', 'rótula.', 'dobla', 'canal.', 'cartílago', 'preocupación.', 'quinientas', 'artrosis', 'duele,', 'médico.', 'muslos', 'amortiguadores', 'sonora.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
