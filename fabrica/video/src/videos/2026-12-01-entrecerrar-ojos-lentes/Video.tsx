/**
 * ¿Por qué entrecerrar los ojos te hace ver mejor? (2026-12-01) — 34 s · ESTILO «CHICO LENTES»
 * Protagonista: el chico de lentes. Secundaria: Profe Inés. Fondo crema con trama de puntos y halo.
 * Bocas fijas por plano (no hablan). 15 planos; los planos sin personaje vienen de ../2026-12-01-entrecerrar-ojos/comunes.tsx.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Cam, ip, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Calle } from '../../lib/Vista';
import { crearComunes, Destellos, Lienzo } from '../2026-12-01-entrecerrar-ojos/comunes';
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

const HALOS = { calido: '#ffd59a', rosa: '#f8c6d4', azul: '#bcd5ff', lila: '#d9c8f5', verde: '#bfe8b9', calle: '#ffd9a0' } as const;
const L: Lienzo = ({ tono, children }) => <StageCL halo={HALOS[tono]}>{children}</StageCL>;
const C = crearComunes(L, PROTA.piel[0], PROTA.piel[1], '#5a3a22');

/** Lentes redondos o cuadrados sueltos */
const LentesSueltos: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; cuadrados?: boolean }> = ({ x, y, s = 1, r = 0, c = '#111', cuadrados }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {[-40, 40].map((dx) => cuadrados
      ? <rect key={dx} x={dx - 34} y={-28} width={68} height={56} rx={14} fill="#fff" fillOpacity={0.5} stroke={c} strokeWidth={8} />
      : <ellipse key={dx} cx={dx} cy={0} rx={33} ry={40} fill="#fff" fillOpacity={0.5} stroke={c} strokeWidth={7} />)}
    <path d="M-6,-4 Q0,-12 6,-4" fill="none" stroke={c} strokeWidth={6} />
    {[-40, 40].map((dx) => <path key={dx} d={`M${dx - 18},-14 l10,-8`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);
/** posición en pantalla de la cara de un muñeco puesto con Pon */
const cara = (x: number, suelo: number, esc: number) => [x + (428 - 443) * esc, suelo + (240 - 1577) * esc] as const;

/** Cuarto plano en el estilo: pared, zoclo y piso con trama */
const Cuarto: React.FC<{ pared: string; piso: string; children?: React.ReactNode }> = ({ pared, piso, children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={1950} fill={pared} />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 120} y={-300} width={60} height={1950} fill="#fff" opacity={0.06} />)}
    <rect x={-400} y={1600} width={1880} height={40} fill="#fff" opacity={0.5} stroke={INK} strokeWidth={5} />
    <rect x={-400} y={1640} width={1880} height={600} fill={piso} stroke={INK} strokeWidth={5} />
    {children}
  </g>
);

// =============== planos con personaje ===============
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <L tono="calle">
      <Cam cx={ip(f, [0, 58], [540, 580])} cy={ip(f, [0, 58], [1060, 1000])} s={ip(f, [0, 58], [1.0, 1.15])}>
        <Calle blur={ip(f, [16, 44], [10, 0])}>
          <Pon k={PROTA_SIN} x={330} suelo={1800} esc={0.72} p={pose(f, { ojo: ip(f, [16, 42], [1, 0.36]), ceja: f > 16 ? -8 : 6, boca: 0.1, mirada: 0.6, incl: ip(f, [16, 42], [0, 5]) })} />
        </Calle>
      </Cam>
    </L>
  );
};

const CaraNitida: React.FC = () => {
  const f = useCurrentFrame();
  const [hx, hy] = cara(330, 1800, 0.72);
  return (
    <L tono="calle">
      <Cam cx={hx + 60} cy={hy + 120} s={ip(f, [0, 30], [2.0, 2.2])}>
        <Calle blur={0}>
          <Pon k={PROTA_SIN} x={330} suelo={1800} esc={0.72} p={pose(f, { ojo: 0.36, ceja: -8, boca: 0.55, mirada: 0.6, incl: 5, der: PUNO_D })} />
          <Destellos x={hx} y={hy + 40} r={150} desde={4} />
        </Calle>
      </Cam>
    </L>
  );
};

const Miopia: React.FC = () => {
  const f = useCurrentFrame();
  const quita = ip(f, [2, 16], [0, 1]);
  const [hx, hy] = cara(540, 1840, 0.8);
  return (
    <L tono="azul">
      <Cam cx={540} cy={ip(f, [0, 33], [hy + 260, hy + 220])} s={ip(f, [0, 33], [1.55, 1.7])}>
        <Cuarto pared="#cfdcf5" piso="#9aaed6" />
        <Pon k={quita > 0.1 ? PROTA_SIN : PROTA} x={540} suelo={1840} esc={0.8} p={pose(f, { boca: 0.75, ceja: 8, ojo: quita > 0.5 ? 0.8 : 1, der: ESPEJO(EXPLICA) })} />
        {quita > 0.1 && <LentesSueltos x={hx + ip(f, [2, 16], [0, 210])} y={hy + ip(f, [2, 16], [0, 120])} s={0.9} r={ip(f, [2, 16], [0, -25])} />}
        {f > 14 && <Cifra x={760} y={hy - 40} texto="-2.5" s={0.9 * pop(f, 14)} />}
      </Cam>
    </L>
  );
};

const CaraEntrecierra: React.FC = () => {
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 14 && f < 22 ? 5 : 0);
  const [hx, hy] = cara(540, 1900, 0.8);
  return (
    <L tono="lila">
      <g transform={`translate(${sx},${sy})`}>
        <Cam cx={hx} cy={ip(f, [0, 42], [hy + 100, hy + 40])} s={ip(f, [0, 14, 42], [1.8, 2.5, 2.65])}>
          <Pon k={PROTA_SIN} x={540} suelo={1900} esc={0.8} p={pose(f, { ojo: ip(f, [6, 20], [1, 0.34]), ceja: -9, boca: 0.08, incl: 0 })} />
          {f > 18 && [-1, 1].map((sg) => (
            <g key={sg} opacity={pop(f, 18)}>
              <path d={`M${hx + sg * 70},${hy - 4} l${-sg * 18},0`} stroke="#e01b25" strokeWidth={5} strokeLinecap="round" />
              <path d={`M${hx + sg * 56},${hy - 12} l${-sg * 6},8 l${sg * 6},8`} fill="none" stroke="#e01b25" strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
        </Cam>
      </g>
    </L>
  );
};

const Estenopeico: React.FC = () => {
  const f = useCurrentFrame();
  const [hx, hy] = cara(780, 1840, 0.66);
  return (
    <L tono="verde">
      <Cam cx={ip(f, [0, 68], [540, 600])} cy={1180} s={ip(f, [0, 68], [1.0, 1.12])}>
        <Cuarto pared="#d4efd0" piso="#a8d4a0">
          <rect x={60} y={520} width={420} height={300} rx={14} fill="#fff" stroke={INK} strokeWidth={6} />
          <circle cx={270} cy={670} r={90} fill="none" stroke="#1fb5a5" strokeWidth={10} />
          <circle cx={270} cy={670} r={12} fill={INK} />
          {[-60, 60].map((d) => <line key={d} x1={150} y1={670 + d * 0.8} x2={262} y2={670} stroke="#f2b632" strokeWidth={8} />)}
        </Cuarto>
        <Pon k={INES} x={300} suelo={1840} esc={0.68} p={pose(f, { izq: EXPLICA, ceja: 6, boca: 0.5, mirada: 0.7 }, 2)} voltea />
        <Pon k={PROTA_SIN} x={780} suelo={1840} esc={0.66} p={pose(f, { boca: 0.85, ceja: 8, mirada: -0.4, izq: { a1: 200, a2: 290, abierta: false } })} />
        <g transform={`translate(${hx - 30},${hy}) rotate(${Math.sin(f / 8) * 3}) scale(${pop(f, 4)})`}>
          <rect x={-60} y={-60} width={120} height={120} rx={10} fill="#2a2a3a" stroke={INK} strokeWidth={5} />
          <circle r={8} fill="#ffe27a" stroke={INK} strokeWidth={3} />
        </g>
        <Destellos x={hx} y={hy} r={150} desde={20} />
      </Cam>
    </L>
  );
};

const Parche: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <L tono="calido">
      <Cam cx={540} cy={ip(f, [0, 93], [1150, 1100])} s={ip(f, [0, 93], [1.1, 1.25])}>
        <Pon k={PROTA_SIN} x={380} suelo={1820} esc={0.72} p={pose(f, { ojo: 0.5, ceja: 6, boca: 0.2, izq: EXPLICA, der: ESPEJO(EXPLICA), incl: -6 })} />
        <g transform={`translate(800,1040) scale(${pop(f, 4) * 0.9})`}>
          <circle r={130} fill="#fff" {...P} />
          <path d="M-110,40 Q0,130 110,40" fill="none" stroke="#e6eaf2" strokeWidth={16} />
          <circle cx={10} cy={6} r={58} fill="#5a3a22" stroke={INK} strokeWidth={5} />
          <circle cx={10} cy={6} r={28} fill={INK} />
          <circle cx={-6} cy={-12} r={12} fill="#fff" />
          <g transform={`rotate(-25) translate(0,${-(1 - pop(f, 26)) * 300})`}>
            <rect x={-150} y={-38} width={300} height={76} rx={36} fill="#f8d0a8" stroke={INK} strokeWidth={6} />
            <rect x={-46} y={-28} width={92} height={56} rx={8} fill="#e8b088" />
            {[-110, -84, 84, 110].map((dx) => <circle key={dx} cx={dx} cy={0} r={4} fill="#c89070" />)}
          </g>
        </g>
        {f > 50 && <Cifra x={800} y={1260} texto="≠" s={0.7 * pop(f, 50)} />}
      </Cam>
    </L>
  );
};

const Escritorio: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <Cuarto pared="#fde6c4" piso="#e8c48e">
      <g transform="translate(180,620)">
        <rect x={-110} y={-90} width={220} height={180} rx={10} fill="#bfe6ff" stroke={INK} strokeWidth={6} />
        <path d="M-110,0 H110 M0,-90 V90" stroke={INK} strokeWidth={6} />
        <circle cx={60} cy={-50} r={22} fill="#fff6c8" />
      </g>
      {children}
      <g transform="translate(860,1140)">
        <rect x={-170} y={-130} width={340} height={230} rx={14} fill="#1d191a" stroke={INK} strokeWidth={6} />
        <rect x={-150} y={-112} width={300} height={194} rx={8} fill="#6ec8ff" />
        {[-80, -50, -20, 10, 40].map((y, k) => <rect key={k} x={-120} y={y - 4} width={(200 - k * 26) * 0.5} height={6} rx={3} fill="#fff" opacity={0.85} />)}
        <rect x={-150} y={-112} width={300} height={194} rx={8} fill="#fff" opacity={0.08 + 0.05 * Math.sin(f / 5)} />
        <rect x={-20} y={100} width={40} height={50} fill="#3a3a44" stroke={INK} strokeWidth={4} />
      </g>
      <g transform="translate(680,1250)">
        <rect x={-30} y={-46} width={60} height={62} rx={10} fill="#e01b25" stroke={INK} strokeWidth={5} />
        <path d="M30,-30 q26,0 26,20 q0,20 -26,20" fill="none" stroke={INK} strokeWidth={6} />
        {[0, 1].map((k) => <path key={k} d={`M${-8 + k * 16},${-60 - ((f + k * 12) % 30)} q8,-10 0,-20`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />)}
      </g>
    </Cuarto>
  );
};

const Pide: React.FC = () => {
  const f = useCurrentFrame();
  const [hx, hy] = cara(420, 1860, 0.74);
  return (
    <L tono="calido">
      <Cam cx={ip(f, [0, 60, 124], [560, hx + 30, hx + 30])} cy={ip(f, [0, 60, 124], [1150, hy + 90, hy + 70])} s={ip(f, [0, 60, 124], [1.0, 1.9, 2.1])}>
        <Escritorio>
          <Pon k={PROTA} x={420} suelo={1860} esc={0.74} p={pose(f, { entre: ip(f, [10, 40], [0, 1]), ceja: -8, boca: 0.1, mirada: 0.8, incl: ip(f, [10, 40], [0, 6]) })} />
          <rect x={-300} y={1290} width={1700} height={70} fill="#b07a4a" stroke={INK} strokeWidth={6} />
          <rect x={-300} y={1360} width={1700} height={30} fill="#8a5a3a" stroke={INK} strokeWidth={4} />
        </Escritorio>
      </Cam>
    </L>
  );
};

const Nuevos: React.FC = () => {
  const f = useCurrentFrame();
  const puestos = f > 22;
  const salto = puestos ? Math.max(0, Math.sin(((f - 24) / 20) * Math.PI)) * (f < 44 ? 1 : 0) : 0;
  const [hx, hy] = cara(420, 1860, 0.74);
  return (
    <L tono={puestos ? 'verde' : 'calido'}>
      <Cam cx={ip(f, [0, 22, 93], [380, 460, 480])} cy={ip(f, [0, 22, 30, 93], [hy + 120, hy + 120, 1060, 1000])} s={ip(f, [0, 22, 30, 93], [1.7, 1.7, 1.1, 1.25])}>
        <Escritorio>
          <Pon k={puestos ? PROTA_NUEVOS : PROTA} x={420} suelo={1860} esc={0.74} salto={salto}
            p={puestos ? pose(f, { ceja: 10, boca: 0.9, mirada: 0.3, der: PUNO_D, izq: ARRIBA }) : pose(f, { ceja: 8, boca: 0.75, mirada: -0.8 })} />
          {f < 26 && <Pon k={INES} x={ip(f, [0, 12, 20, 26], [-300, 110, 110, -300])} suelo={1860} esc={0.72} p={pose(f, { izq: EXPLICA, boca: 0.5, ceja: 6, mirada: 0.8 }, 2)} voltea />}
          {f < 20 && <LentesSueltos x={ip(f, [0, 12, 20], [-100, hx - 20, hx])} y={ip(f, [0, 12, 20], [hy + 200, hy + 20, hy])} cuadrados c="#1fb5a5" />}
          <rect x={-300} y={1290} width={1700} height={70} fill="#b07a4a" stroke={INK} strokeWidth={6} />
          <rect x={-300} y={1360} width={1700} height={30} fill="#8a5a3a" stroke={INK} strokeWidth={4} />
          {puestos && <Destellos x={hx} y={hy + 120} r={260} n={7} desde={22} />}
        </Escritorio>
      </Cam>
    </L>
  );
};

const PLANOS: PlanoDef[] = [
  [0, Gancho], [58, CaraNitida, 'zoom'], [88, C.POVImaginacion, 'destello'], [144, C.Camara, 'barrido'],
  [252, Miopia, 'empuje'], [285, C.CorteMiopia, 'zoom'], [370, C.POVBorroso, 'fundido'], [420, CaraEntrecierra, 'barrido'],
  [462, C.Macro, 'zoom'], [528, C.CorteEntrecerrado, 'iris'], [630, C.RetinaEnfoca, 'zoom'], [697, Estenopeico, 'destello'],
  [765, Parche, 'barrido'], [858, Pide, 'fundido'], [982, Nuevos, 'destello'],
];
const CLAVES = ['mejor', 'imaginación', 'cámara', 'miopía', 'borroso', 'abertura', 'centro', 'encoge', 'estenopeico', 'parche', 'lentes', 'nuevos'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
