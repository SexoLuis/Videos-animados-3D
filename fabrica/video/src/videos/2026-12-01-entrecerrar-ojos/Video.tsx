/**
 * ¿Por qué entrecerrar los ojos te hace ver mejor? (2026-12-01) — 34 s
 * Protagonista: Leo, el chico de lentes (nuevo en el reparto). Secundaria: Dra. Lupe.
 * El ojo se muestra en corte simple: rayos de luz, cristalino y retina; los párpados son dos cortinas.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Laboratorio } from '../../lib/Lugares';
import { Tapiz, Piso } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1075;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora;
const LEO_SIN = { ...LEO, lentes: false };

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
      <rect x={200} y={cy - 420} width={60} height={420 - a * 140} rx={24} fill="#d9a273" {...P} />
      <rect x={200} y={cy + a * 140} width={60} height={420 - a * 140} rx={24} fill="#d9a273" {...P} />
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
  const entre = f < 95 ? ip(f, [30, 60], [0, 0.62]) : ip(f, [95, 105], [0.62, 0]);
  const blur = f < 95 ? ip(f, [30, 62], [9, 0]) : ip(f, [95, 108], [0, 9]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 60, 140], [540, 600, 560])} cy={ip(f, [0, 60, 140], [1000, 900, 960])} s={ip(f, [0, 60, 140], [1.0, 1.25, 1.1])}>
        <Calle blur={blur}>
          <Persona r={LEO_SIN} x={330} y={1260} s={0.95} inclina={f < 95 ? 6 : 0}
            cabeza={f < 95 ? { boca: f > 62 ? 'sonrisa' : 'plana', cejas: 'enojo', parpado: entre, mira: [1, -0.3] } : { boca: 'o', cejas: 'arriba', mira: [1, -0.3] }}
            brazoD={f > 62 && f < 95 ? { e: [230, 80], m: [260, -80], mano: 'puño' } : undefined} />
          {f > 62 && f < 95 && <path d="M760,700 l20,-40 l20,40 l40,10 l-40,10 l-20,40 l-20,-40 l-40,-10 Z" fill="#fff" opacity={0.9} transform={`rotate(${f * 4},780,710)`} />}
        </Calle>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Lo curioso es que funciona igual que una cámara antigua.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={ip(f, [0, 110], [520, 560])} cy={ip(f, [0, 110], [1100, 1060])} s={ip(f, [0, 110], [1.05, 1.18])}>
        <CamaraCaja t={ip(f, [20, 60], [0, 1])} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Si tienes miopía, la luz se enfoca antes de llegar a la retina, y todo se ve borroso.
  const f = useCurrentFrame();
  // 0-120 corte del ojo · 120+ vista borrosa de Leo
  if (f < 120) {
    return (
      <Stage fondo="ciruela">
        <Cam cx={ip(f, [0, 50, 120], [540, 560, 700])} cy={1050} s={ip(f, [0, 50, 120], [1.0, 1.05, 1.25])}>
          <OjoCorte a={1} rayos={ip(f, [0, 30], [0, 1])} />
          {f > 50 && <circle cx={640} cy={1050} r={40 + Math.sin(f / 4) * 6} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="12 10" opacity={pop(f, 50)} />}
        </Cam>
      </Stage>
    );
  }
  const g = f - 120;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={960} s={ip(g, [0, 50], [1.3, 1.1])}>
        <Calle blur={10}>
          <Persona r={LEO_SIN} x={540} y={1300} s={0.95} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, -0.4] }}
            brazoI={{ e: [-230, 100], m: [-150, -60], mano: 'abierta' }} />
        </Calle>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Al entrecerrar los ojos, haces la abertura más pequeña.
  const f = useCurrentFrame();
  const entre = ip(f, [10, 50], [0, 0.7]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 108], [900, 820])} s={ip(f, [0, 108], [1.6, 2.1])}>
        <Persona r={LEO_SIN} x={540} y={1150} s={1} cabeza={{ boca: 'plana', cejas: 'enojo', parpado: entre }} />
        {f > 55 && [-1, 1].map((sg) => (
          <g key={sg} opacity={pop(f, 55)}>
            <path d={`M${540 + sg * 160},${910 - 30} l${-sg * 40},0`} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />
            <path d={`M${540 + sg * 128},${910 - 46} l${-sg * 12},16 l${sg * 12},16`} fill="none" stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Solo entra la luz del centro, la que viene más derechita, y la mancha borrosa se encoge.
  const f = useCurrentFrame();
  const a = ip(f, [10, 70], [1, 0.36]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 90, 168], [520, 500, 760])} cy={1050} s={ip(f, [0, 90, 168], [1.0, 1.0, 1.45])}>
        <OjoCorte a={a} />
        {f > 120 && <Cifra x={830} y={760} texto="✓" s={0.7 * pop(f, 120)} />}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Se llama efecto estenopeico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 68], [1.0, 1.12])}>
        <Laboratorio mesa={false}>
          <Persona r={LUPE} x={300} y={1200} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }}
            brazoD={{ e: [230, 60], m: [330, -40], mano: 'señala', rot: 30 }} />
          {/* cartulina con agujerito */}
          <g transform={`translate(770,${980 - Math.sin(f / 6) * 8}) rotate(${Math.sin(f / 9) * 4})`} opacity={pop(f, 6)}>
            <rect x={-150} y={-150} width={300} height={300} rx={14} fill="#2a2a3a" {...P} />
            <circle r={18} fill="#ffe27a" stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={Math.cos(k) * 30} y1={Math.sin(k) * 30} x2={Math.cos(k) * (54 + Math.sin(f / 4 + k) * 8)} y2={Math.sin(k) * (54 + Math.sin(f / 4 + k) * 8)} stroke="#ffe27a" strokeWidth={6} strokeLinecap="round" />)}
          </g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Eso sí: es un parche, no una cura.
  const f = useCurrentFrame();
  const curita = pop(f, 25);
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={ip(f, [0, 93], [960, 920])} s={ip(f, [0, 93], [1.25, 1.4])}>
        <Persona r={LEO_SIN} x={540} y={1200} s={1} cabeza={{ boca: f > 50 ? 'culpable' : 'plana', cejas: 'preocupado', parpado: 0.6 }}
          brazoI={{ e: [-250, 120], m: [-280, -20], mano: 'abierta' }} brazoD={{ e: [250, 120], m: [280, -20], mano: 'abierta' }} />
        <g transform={`translate(686,${938}) rotate(-25) scale(${curita})`}>
          <rect x={-70} y={-24} width={140} height={48} rx={22} fill="#f8d0a8" stroke={INK} strokeWidth={6} />
          <rect x={-24} y={-16} width={48} height={32} rx={6} fill="#e8b088" />
          {[-48, 48].map((dx) => <circle key={dx} cx={dx} cy={0} r={4} fill="#c89070" />)}
        </g>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Si vives entrecerrando los ojos, tu cuerpo te está pidiendo lentes... o unos nuevos.
  const f = useCurrentFrame();
  // 0-125 Leo CON lentes frente a la computadora, entrecerrando · 125+ Lupe le pone unos lentes nuevos enormes
  const nuevos = f > 125;
  const LEO_NUEVOS = { ...LEO, lentesPasta: '#e8453a' };
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 125, 140, 217], [540, 560, 560, 600])} cy={ip(f, [0, 125, 217], [1050, 980, 900])} s={ip(f, [0, 60, 125, 140, 217], [1.0, 1.35, 1.35, 1.2, 1.45])}>
        <rect x={-300} y={-200} width={1680} height={1700} fill="#2a3a5a" />
        <Tapiz y0={-200} y1={1450} color="#34466a" />
        <Piso y={1500} color="#1a2238" />
        {/* monitor */}
        <g transform="translate(870,1040)">
          <rect x={-170} y={-130} width={340} height={230} rx={14} fill="#1d191a" {...P} />
          <rect x={-150} y={-112} width={300} height={194} rx={8} fill="#6ec8ff" />
          {[-80, -40, 0, 40].map((y, k) => <rect key={k} x={-120} y={y - 10} width={180 - k * 30} height={12} rx={6} fill="#fff" opacity={0.85} />)}
          <rect x={-20} y={100} width={40} height={60} fill="#3a3a44" {...P} strokeWidth={4} />
        </g>
        <rect x={-200} y={1200} width={1480} height={60} fill="#8a5a3a" {...P} />
        <Persona r={nuevos ? LEO_NUEVOS : LEO} x={430} y={1180} s={0.95} inclina={nuevos ? 0 : 8}
          cabeza={nuevos ? { boca: 'grande', cejas: 'arriba', mira: [0.6, 0] } : { boca: 'plana', cejas: 'enojo', parpado: ip(f, [10, 40], [0, 0.6]), mira: [1, 0] }}
          brazoD={nuevos ? { e: [230, 40], m: [260, -110], mano: 'puño' } : undefined} />
        {f > 110 && f < 140 && <Persona r={LUPE} x={ip(f, [110, 125], [-200, 60])} y={1180} s={0.85} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} brazoD={{ e: [230, 60], m: [300, -40], mano: 'abierta' }} />}
        {nuevos && [0, 1, 2, 3, 4].map((k) => {
          const a = (k / 5) * Math.PI * 2 + f / 20;
          return <path key={k} transform={`translate(${430 + Math.cos(a) * 260},${960 + Math.sin(a) * 200}) scale(${pop(f, 128 + k * 3) * 0.6})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#ffe27a" />;
        })}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [140, P2, 'barrido'], [250, P3, 'zoom'], [418, P4, 'empuje'], [526, P5, 'iris'], [695, P6, 'destello'], [764, P7, 'barrido'], [858, P8, 'fundido'],
];
const CLAVES = ['mejor', 'cámara', 'miopía', 'borroso', 'abertura', 'centro', 'encoge', 'estenopeico', 'parche', 'lentes', 'nuevos'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
