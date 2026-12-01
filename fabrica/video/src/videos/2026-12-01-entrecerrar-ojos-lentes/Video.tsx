/**
 * ¿Por qué entrecerrar los ojos te hace ver mejor? (2026-12-01) — 34 s · ESTILO «CHICO LENTES»
 * Protagonista: el chico de lentes. Secundaria: Profe Inés. Fondo crema con trama de puntos y halo.
 * Bocas fijas por plano (no hablan).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Cam, ip, lin, pop, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Cifra } from '../../lib/Utileria';
import { Muneco, Pose, POSE_REPOSO, Def } from '../../chicolentes/Muneco';
import { PROTAGONISTA, INES } from '../../chicolentes/Reparto';
import tiempos from './tiempos.json';

export const TOTAL = 1075;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const PROTA = PROTAGONISTA;
const PROTA_SIN: Def = { ...PROTAGONISTA, id: 'prota-sin', ojos: 'normales', iris: '#5a3a22' };
const PROTA_NUEVOS: Def = { ...PROTAGONISTA, id: 'prota-nuevos', ojos: 'gafasRect', montura: '#1fb5a5', iris: '#5a3a22' };
const CREMA = '#f3ede2';

/** Lienzo del estilo: crema, trama de puntos y halo de color */
const StageCL: React.FC<{ halo?: string; children: React.ReactNode }> = ({ halo = '#ffd9a0', children }) => {
  const f = useCurrentFrame();
  const id = 'h' + halo.replace('#', '');
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <pattern id="tramaCL" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="14" cy="14" r="3.2" fill="#e2d6c2" /></pattern>
        <radialGradient id={id} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={halo} /><stop offset="1" stopColor={halo} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={CREMA} />
      <rect width={1080} height={1920} fill="url(#tramaCL)" />
      <circle cx={540} cy={1000} r={640 + Math.sin(f / 30) * 15} fill={`url(#${id})`} />
      {children}
    </svg>
  );
};

/** Pose con respiración y parpadeo */
const pose = (f: number, o: Partial<Pose> = {}, semilla = 0): Pose => {
  const ph = (f + semilla * 37) % 100;
  const parp = ph < 6 ? Math.abs(ph - 3) / 3 : 1;
  return { ...POSE_REPOSO, resp: Math.sin((f + semilla * 10) / 14), incl: Math.sin((f + semilla * 13) / 22) * 2, ...o, ojo: Math.min(o.ojo ?? 1, parp < 1 ? parp : 1) };
};
/** Personaje de cuerpo entero con los pies en (x, suelo) */
const Pon: React.FC<{ k: Def; x: number; suelo: number; esc: number; p: Pose; salto?: number; voltea?: boolean }> = ({ k, x, suelo, esc, p, salto = 0, voltea }) => {
  const s = esc * k.escala;
  return (
    <g transform={`translate(${x} ${suelo - salto * 140 * s})`}>
      <ellipse cx={0} cy={-8 * s} rx={300 * s * k.ancho * (1 - salto * 0.4)} ry={26 * s} fill="rgba(60,40,20,.18)" />
      <g transform={`scale(${s * (voltea ? -1 : 1) * (1 + p.resp * -0.003)} ${s * (1 + p.resp * 0.006)}) translate(-443 -1577)`}>
        <Muneco k={k} pose={p} />
      </g>
    </g>
  );
};
// brazos (ángulos del muñeco; el derecho es el espejo: 180 - a)
const EXPLICA = { a1: 160, a2: 250, abierta: true };
const ESPEJO = (b: { a1: number; a2: number; abierta: boolean }) => ({ a1: 180 - b.a1, a2: 180 - b.a2, abierta: b.abierta });
const ARRIBA = { a1: 228, a2: 272, abierta: true };
const PUNO_D = { a1: -40, a2: -100, abierta: false };

/** Desenfoque "de miope": copias desplazadas y semitransparentes + bruma (feGaussianBlur no sale en el render) */
const Borroso: React.FC<{ v: number; children: React.ReactNode }> = ({ v, children }) => {
  if (v < 0.5) return <g>{children}</g>;
  const d = v * 2.2;
  const offs = [[-d, 0], [d, 0], [0, -d], [0, d], [-d * 0.7, -d * 0.7], [d * 0.7, d * 0.7]];
  return (
    <g>
      <g opacity={0.5}>{children}</g>
      {offs.map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`} opacity={0.22}>{children}</g>)}
      <rect x={-400} y={-300} width={1880} height={1400} fill="#cfe8ff" opacity={Math.min(0.35, v * 0.04)} />
    </g>
  );
};

/** Calle con parada de autobús a lo lejos */
const Calle: React.FC<{ blur: number; children?: React.ReactNode }> = ({ blur, children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={1400} fill="#8fd0ff" />
    <Borroso v={blur}>
      {[[-60, 700, 260, '#f4a261'], [180, 640, 200, '#e76f51'], [700, 600, 220, '#2a9d8f'], [900, 680, 260, '#e9c46a']].map(([x, y, w, c], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width={w as number} height={1100 - (y as number)} fill={c as string} {...P} />
          {[0, 1, 2].map((k) => <rect key={k} x={(x as number) + 30 + k * ((w as number) - 60) / 3} y={(y as number) + 50} width={40} height={60} rx={6} fill="#ffe9a8" stroke={INK} strokeWidth={4} />)}
        </g>
      ))}
      <g transform="translate(820,820)">
        <rect x={-8} y={0} width={16} height={300} fill="#6a6a7a" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-10} r={70} fill="#3f7fe0" {...P} />
        <text x={0} y={14} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={70} fill="#fff">27</text>
      </g>
    </Borroso>
    <rect x={-400} y={1100} width={1880} height={900} fill="#9a9aa8" />
    <rect x={-400} y={1100} width={1880} height={30} fill="#7a7a88" />
    {children}
  </g>
);

/** Corte del ojo: rayos que entran, cristalino, retina. a = abertura de los párpados (1 abierto, 0.25 entrecerrado). */
const OjoCorte: React.FC<{ a: number; foco?: number; rayos?: number }> = ({ a, foco = 640, rayos = 1 }) => {
  const f = useCurrentFrame();
  const cy = 1050, lx = 360, rx = 830;
  const ys = [-130, -90, -45, 0, 45, 90, 130];
  const pasa = (y: number) => Math.abs(y) <= a * 140 + 4;
  const mancha = Math.max(...ys.filter(pasa).map((y) => Math.abs(y))) * ((rx - foco) / (foco - lx)) + 6;
  return (
    <g>
      {/* globo ocular */}
      <circle cx={600} cy={cy} r={260} fill="#fff6f0" {...P} />
      <path d={`M${rx - 10},${cy - 200} A260,260 0 0 1 ${rx - 10},${cy + 200}`} fill="none" stroke="#f08aa0" strokeWidth={34} />
      <path d={`M${lx - 30},${cy - 120} Q${lx - 90},${cy} ${lx - 30},${cy + 120}`} fill="#cfeaff" fillOpacity={0.6} {...P} strokeWidth={5} />
      <ellipse cx={lx + 10} cy={cy} rx={34} ry={110} fill="#bde3ff" {...P} strokeWidth={5} />
      <ellipse cx={lx} cy={cy - 50} rx={8} ry={24} fill="#fff" opacity={0.8} />
      {/* rayos */}
      <g opacity={rayos}>
        {ys.map((y, i) => {
          const ok = pasa(y);
          const d = ok ? `M-100,${cy + y} L${lx},${cy + y} L${rx},${cy - y * ((rx - foco) / (foco - lx))}` : `M-100,${cy + y} L230,${cy + y}`;
          return <path key={i} d={d} fill="none" stroke="#ffd23f" strokeWidth={9} strokeLinecap="round" strokeDasharray="34 18" strokeDashoffset={-f * 4} opacity={ok ? 1 : 0.5} />;
        })}
        <circle cx={foco} cy={cy} r={12} fill="#fff" stroke="#ffd23f" strokeWidth={5} />
      </g>
      {/* mancha borrosa en la retina */}
      <ellipse cx={rx} cy={cy} rx={20} ry={mancha} fill="#ffd23f" opacity={0.75} stroke={INK} strokeWidth={4} />
      {/* párpados = cortinas */}
      <rect x={200} y={cy - 420} width={60} height={420 - a * 140} rx={24} fill="#fbd3a6" {...P} />
      <rect x={200} y={cy + a * 140} width={60} height={420 - a * 140} rx={24} fill="#fbd3a6" {...P} />
    </g>
  );
};

/** Cámara antigua de cajón, en corte: un árbol afuera, un agujerito y el árbol de cabeza en el fondo */
const CamaraCaja: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* árbol de afuera */}
      <g transform="translate(150,1080)">
        <rect x={-18} y={0} width={36} height={160} fill="#8a5a3a" {...P} />
        <circle cx={0} cy={-40} r={100} fill="#4ccf6a" {...P} />
        <circle cx={-30} cy={-70} r={24} fill="#7ee08e" />
      </g>
      {/* caja */}
      <rect x={440} y={850} width={520} height={460} rx={16} fill="#a8703f" {...P} />
      <rect x={470} y={880} width={460} height={400} rx={10} fill="#2a1a14" />
      <rect x={430} y={1040} width={24} height={80} fill="#a8703f" {...P} strokeWidth={4} />
      <circle cx={442} cy={1080} r={7} fill="#fff" />
      {/* tripié */}
      <path d="M560,1310 L500,1560 M700,1310 L700,1580 M840,1310 L900,1560" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d="M560,1310 L500,1560 M700,1310 L700,1580 M840,1310 L900,1560" stroke="#8a5a3a" strokeWidth={8} strokeLinecap="round" />
      {/* rayos cruzándose en el agujerito */}
      <g opacity={t}>
        {[[150, 960, 900, 1230], [150, 1200, 900, 960]].map(([x0, y0, x1, y1], i) => (
          <path key={i} d={`M${x0},${y0} L442,1080 L${x1},${y1}`} fill="none" stroke="#ffd23f" strokeWidth={7} strokeDasharray="26 14" strokeDashoffset={-f * 4} />
        ))}
        {/* árbol de cabeza */}
        <g transform="translate(900,1100) scale(0.55,-0.55)" opacity={lin(t, [0.4, 1], [0, 1])}>
          <rect x={-18} y={0} width={36} height={160} fill="#8a5a3a" />
          <circle cx={0} cy={-40} r={100} fill="#4ccf6a" />
        </g>
      </g>
      {/* carita de la cámara */}
      <g transform="translate(700,820)">
        <rect x={-90} y={-70} width={180} height={70} rx={14} fill="#c8884f" {...P} strokeWidth={5} />
        {[-36, 36].map((x) => <g key={x}><ellipse cx={x} cy={-36} rx={18} ry={20} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={x + 4} cy={-34} r={9} fill={INK} /></g>)}
      </g>
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Entrecerrar los ojos sí te hace ver mejor, y no es tu imaginación.
  const f = useCurrentFrame();
  const entre = f < 95 ? ip(f, [30, 60], [1, 0.38]) : ip(f, [95, 105], [0.38, 1]);
  const blur = f < 95 ? ip(f, [30, 62], [9, 0]) : ip(f, [95, 108], [0, 9]);
  return (
    <StageCL>
      <Cam cx={ip(f, [0, 60, 140], [540, 600, 560])} cy={ip(f, [0, 60, 140], [1050, 950, 1000])} s={ip(f, [0, 60, 140], [1.0, 1.25, 1.1])}>
        <Calle blur={blur}>
          <Pon k={PROTA_SIN} x={340} suelo={1780} esc={0.74}
            p={pose(f, f < 95 ? { ojo: entre, ceja: -8, boca: f > 62 ? 0.5 : 0.1, mirada: 0.6, incl: 4, der: f > 62 ? PUNO_D : POSE_REPOSO.der } : { ceja: 10, boca: 0.9, mirada: 0.6 })} />
          {f > 62 && f < 95 && <path d="M760,700 l20,-40 l20,40 l40,10 l-40,10 l-20,40 l-20,-40 l-40,-10 Z" fill="#fff" opacity={0.9} transform={`rotate(${f * 4},780,710)`} />}
        </Calle>
      </Cam>
    </StageCL>
  );
};

const P2: React.FC = () => { // Lo curioso es que funciona igual que una cámara antigua.
  const f = useCurrentFrame();
  return (
    <StageCL halo="#ffd59a">
      <Cam cx={ip(f, [0, 110], [520, 560])} cy={ip(f, [0, 110], [1100, 1060])} s={ip(f, [0, 110], [1.05, 1.18])}>
        <CamaraCaja t={ip(f, [20, 60], [0, 1])} />
      </Cam>
    </StageCL>
  );
};

const P3: React.FC = () => { // Si tienes miopía, la luz se enfoca antes de llegar a la retina, y todo se ve borroso.
  const f = useCurrentFrame();
  if (f < 120) {
    return (
      <StageCL halo="#f8c6d4">
        <Cam cx={ip(f, [0, 50, 120], [540, 560, 700])} cy={1050} s={ip(f, [0, 50, 120], [1.0, 1.05, 1.25])}>
          <OjoCorte a={1} rayos={ip(f, [0, 30], [0, 1])} />
          {f > 50 && <circle cx={640} cy={1050} r={40 + Math.sin(f / 4) * 6} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="12 10" opacity={pop(f, 50)} />}
        </Cam>
      </StageCL>
    );
  }
  const g = f - 120;
  return (
    <StageCL>
      <Cam cx={540} cy={1000} s={ip(g, [0, 50], [1.3, 1.1])}>
        <Calle blur={10}>
          <Pon k={PROTA_SIN} x={540} suelo={1800} esc={0.74} p={pose(f, { ceja: 6, boca: 0.15, mirada: 0, izq: { a1: 200, a2: 300, abierta: true } })} />
        </Calle>
      </Cam>
    </StageCL>
  );
};

const P4: React.FC = () => { // Al entrecerrar los ojos, haces la abertura más pequeña.
  const f = useCurrentFrame();
  const o = ip(f, [10, 50], [1, 0.36]);
  // cabeza del muñeco ≈ (428,240) local → global
  const s = 0.8, X = 540, S = 1900;
  const hx = X + (428 - 443) * s, hy = S + (240 - 1577) * s;
  return (
    <StageCL halo="#bcd5ff">
      <Cam cx={hx} cy={ip(f, [0, 108], [hy - 40, hy - 60])} s={ip(f, [0, 108], [2.0, 2.4])}>
        <Pon k={PROTA_SIN} x={X} suelo={S} esc={s} p={pose(f, { ojo: o, ceja: -8, boca: 0.1, incl: 0 })} />
        {f > 55 && [-1, 1].map((sg) => (
          <g key={sg} opacity={pop(f, 55)}>
            <path d={`M${hx + sg * 70},${hy - 6} l${-sg * 18},0`} stroke="#e01b25" strokeWidth={5} strokeLinecap="round" />
            <path d={`M${hx + sg * 56},${hy - 14} l${-sg * 6},8 l${sg * 6},8`} fill="none" stroke="#e01b25" strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
      </Cam>
    </StageCL>
  );
};

const P5: React.FC = () => { // Solo entra la luz del centro, la que viene más derechita, y la mancha borrosa se encoge.
  const f = useCurrentFrame();
  const a = ip(f, [10, 70], [1, 0.36]);
  return (
    <StageCL halo="#f8c6d4">
      <Cam cx={ip(f, [0, 90, 168], [520, 500, 760])} cy={1050} s={ip(f, [0, 90, 168], [1.0, 1.0, 1.45])}>
        <OjoCorte a={a} />
        {f > 120 && <Cifra x={830} y={760} texto="✓" s={0.7 * pop(f, 120)} />}
      </Cam>
    </StageCL>
  );
};

const P6: React.FC = () => { // Se llama efecto estenopeico.
  const f = useCurrentFrame();
  return (
    <StageCL halo="#d9c8f5">
      <Cam cx={540} cy={1080} s={ip(f, [0, 68], [1.0, 1.1])}>
        <Pon k={INES} x={340} suelo={1840} esc={0.72} p={pose(f, { izq: EXPLICA, ceja: 6, boca: 0.5, mirada: 0.7 }, 2)} voltea />
        <g transform={`translate(800,${1000 - Math.sin(f / 6) * 8}) rotate(${Math.sin(f / 9) * 4})`} opacity={pop(f, 6)}>
          <rect x={-150} y={-150} width={300} height={300} rx={14} fill="#2a2a3a" {...P} />
          <circle r={18} fill="#ffe27a" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={Math.cos(k) * 30} y1={Math.sin(k) * 30} x2={Math.cos(k) * (54 + Math.sin(f / 4 + k) * 8)} y2={Math.sin(k) * (54 + Math.sin(f / 4 + k) * 8)} stroke="#ffe27a" strokeWidth={6} strokeLinecap="round" />)}
        </g>
      </Cam>
    </StageCL>
  );
};

const P7: React.FC = () => { // Eso sí: es un parche, no una cura.
  const f = useCurrentFrame();
  return (
    <StageCL halo="#ffd9a0">
      <Cam cx={540} cy={ip(f, [0, 93], [1150, 1100])} s={ip(f, [0, 93], [1.1, 1.25])}>
        <Pon k={PROTA_SIN} x={380} suelo={1820} esc={0.72} p={pose(f, { ojo: 0.5, ceja: 6, boca: 0.2, izq: EXPLICA, der: ESPEJO(EXPLICA), incl: -6 })} />
        {/* ojito con curita */}
        <g transform={`translate(800,1050) scale(${pop(f, 6)})`}>
          <circle r={110} fill="#fff" {...P} />
          <circle cx={10} cy={6} r={48} fill="#5a3a22" stroke={INK} strokeWidth={5} />
          <circle cx={10} cy={6} r={24} fill={INK} />
          <circle cx={26} cy={-10} r={10} fill="#fff" />
          <g transform={`rotate(-25) scale(${pop(f, 28)})`}>
            <rect x={-130} y={-34} width={260} height={68} rx={32} fill="#f8d0a8" stroke={INK} strokeWidth={6} />
            <rect x={-40} y={-24} width={80} height={48} rx={8} fill="#e8b088" />
            {[-90, -70, 70, 90].map((dx) => <circle key={dx} cx={dx} cy={0} r={4} fill="#c89070" />)}
          </g>
        </g>
      </Cam>
    </StageCL>
  );
};

const P8: React.FC = () => { // Si vives entrecerrando los ojos, tu cuerpo te está pidiendo lentes... o unos nuevos.
  const f = useCurrentFrame();
  const nuevos = f > 125;
  const salto = nuevos ? Math.max(0, Math.sin(((f - 130) / 22) * Math.PI)) * (f < 152 ? 1 : 0) : 0;
  return (
    <StageCL halo={nuevos ? '#a8ece4' : '#ffd9a0'}>
      <Cam cx={ip(f, [0, 60, 125, 140, 217], [560, 430, 430, 540, 540])} cy={ip(f, [0, 60, 125, 140, 217], [1100, 880, 880, 1050, 980])} s={ip(f, [0, 60, 125, 140, 217], [1.0, 1.8, 1.8, 1.1, 1.3])}>
        {/* escritorio y monitor */}
        <g transform="translate(860,1140)">
          <rect x={-170} y={-130} width={340} height={230} rx={14} fill="#1d191a" {...P} />
          <rect x={-150} y={-112} width={300} height={194} rx={8} fill="#6ec8ff" />
          {[-80, -40, 0, 40].map((y, k) => <rect key={k} x={-120} y={y - 10} width={(180 - k * 30) * 0.5} height={6} rx={3} fill="#fff" opacity={0.85} />)}
          <rect x={-20} y={100} width={40} height={50} fill="#3a3a44" {...P} strokeWidth={4} />
        </g>
        <Pon k={nuevos ? PROTA_NUEVOS : PROTA} x={420} suelo={1860} esc={0.74} salto={salto}
          p={nuevos ? pose(f, { ceja: 10, boca: 0.9, mirada: 0.3, der: PUNO_D, izq: ARRIBA }) : pose(f, { entre: ip(f, [10, 40], [0, 1]), ceja: -8, boca: 0.1, mirada: 0.8, incl: 5 })} />
        <rect x={-300} y={1290} width={1700} height={70} fill="#b07a4a" {...P} />
        <rect x={-300} y={1360} width={1700} height={30} fill="#8a5a3a" {...P} strokeWidth={4} />
        {f > 105 && f < 140 && <Pon k={INES} x={ip(f, [105, 122, 132, 140], [-300, 80, 80, -300])} suelo={1860} esc={0.72} p={pose(f, { izq: EXPLICA, boca: 0.5, ceja: 6, mirada: 0.8 }, 2)} voltea />}
        {nuevos && [0, 1, 2, 3, 4].map((k) => {
          const a = (k / 5) * Math.PI * 2 + f / 20;
          return <path key={k} transform={`translate(${420 + Math.cos(a) * 250},${700 + Math.sin(a) * 200}) scale(${pop(f, 128 + k * 3) * 0.6})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />;
        })}
      </Cam>
    </StageCL>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [140, P2, 'barrido'], [250, P3, 'zoom'], [418, P4, 'empuje'], [526, P5, 'iris'], [695, P6, 'destello'], [764, P7, 'barrido'], [858, P8, 'fundido'],
];
const CLAVES = ['mejor', 'cámara', 'miopía', 'borroso', 'abertura', 'centro', 'encoge', 'estenopeico', 'parche', 'lentes', 'nuevos'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
