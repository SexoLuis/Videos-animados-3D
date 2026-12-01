/**
 * ¿Por qué entrecerrar los ojos te hace ver mejor? (2026-12-01) — 35 s · versión BARBUDO CARTOON
 * Protagonista: Leo, el chico de lentes del reparto. Secundaria: Dra. Lupe.
 * 15 planos; los planos sin personaje están en ./comunes.tsx (compartidos con la versión «chico lentes»).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, pop, shake, INK, SW, Video, PlanoDef, Fondo } from '../../lib/base';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Calle } from '../../lib/Vista';
import { Tapiz, Piso } from '../../lib/Escenarios';
import { crearComunes, Destellos, Lienzo } from './comunes';
import tiempos from './tiempos.json';

export const TOTAL = 1075;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora;
const LEO_SIN: Rasgos = { ...LEO, lentes: false };
const LEO_NUEVOS: Rasgos = { ...LEO, lentesPasta: '#e8453a' };

const TONOS: Record<string, Fondo> = { calido: 'ambar', rosa: 'ciruela', azul: 'noche', lila: 'grisMorado', verde: 'verdoso', calle: 'noche' };
const L: Lienzo = ({ tono, children }) => <Stage fondo={TONOS[tono]} bokeh={tono !== 'calle'}>{children}</Stage>;
const C = crearComunes(L, LEO.piel, LEO.pielS, LEO.iris ?? '#5a3a1a');

/** Lentes de pasta sueltos (en la mano) */
const LentesSueltos: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#1d191a' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {[-56, 56].map((dx) => <rect key={dx} x={dx - 52} y={-44} width={104} height={88} rx={22} fill="#cfeaff" fillOpacity={0.35} stroke={c} strokeWidth={14} />)}
    <path d="M-6,-10 Q0,-20 6,-10" fill="none" stroke={c} strokeWidth={12} />
    {[-56, 56].map((dx) => <path key={dx} d={`M${dx - 30},-24 l16,-10`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
  </g>
);

/** Habitación sencilla */
const Cuarto: React.FC<{ pared: string; tapiz: string; piso: string; children?: React.ReactNode }> = ({ pared, tapiz, piso, children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={1900} fill={pared} />
    <Tapiz y0={-300} y1={1450} color={tapiz} />
    <Piso y={1500} color={piso} />
    {children}
  </g>
);

// =============== planos con personaje ===============
const Gancho: React.FC = () => { // Entrecerrar los ojos...
  const f = useCurrentFrame();
  const entre = ip(f, [16, 42], [0, 0.62]);
  return (
    <L tono="calle">
      <Cam cx={ip(f, [0, 58], [540, 580])} cy={ip(f, [0, 58], [1000, 960])} s={ip(f, [0, 58], [1.0, 1.2])}>
        <Calle blur={ip(f, [16, 44], [10, 0])}>
          <Persona r={LEO_SIN} x={340} y={1290} s={0.95} inclina={ip(f, [16, 42], [0, 7])}
            cabeza={{ boca: 'plana', cejas: f > 16 ? 'enojo' : 'preocupado', parpado: entre, mira: [1, -0.3] }} />
        </Calle>
      </Cam>
    </L>
  );
};

const CaraNitida: React.FC = () => { // ...sí te hace ver mejor
  const f = useCurrentFrame();
  return (
    <L tono="calle">
      <Cam cx={ip(f, [0, 30], [420, 440])} cy={1060} s={ip(f, [0, 30], [1.8, 2.0])}>
        <Calle blur={0}>
          <Persona r={LEO_SIN} x={300} y={1290} s={0.95} inclina={7} cabeza={{ boca: 'sonrisa', cejas: 'enojo', parpado: 0.62, mira: [1, -0.3] }}
            brazoD={{ e: [230, 80], m: [250, -60], mano: 'puño' }} />
          <Destellos x={300} y={1100} r={210} desde={4} />
        </Calle>
      </Cam>
    </L>
  );
};

const Miopia: React.FC = () => { // Si tienes miopía,
  const f = useCurrentFrame();
  const quita = ip(f, [2, 16], [0, 1]);
  const hx = 540 + ip(f, [2, 16], [0, 200]), hy = 1040 + ip(f, [2, 16], [-200 * 1.1 + 2, 140]);
  return (
    <L tono="azul">
      <Cam cx={540} cy={ip(f, [0, 33], [1000, 960])} s={ip(f, [0, 33], [1.45, 1.6])}>
        <Cuarto pared="#3a4a7a" tapiz="#44568a" piso="#22284a" />
        <Persona r={quita > 0.1 ? LEO_SIN : LEO} x={540} y={1240} s={1.1} cabeza={{ boca: 'o', cejas: 'preocupado', parpado: quita > 0.5 ? 0.3 : 0 }}
          brazoD={{ e: [230, 90], m: [ip(f, [2, 16], [130, 200]), ip(f, [2, 16], [-120, 160])], mano: 'puño' }} />
        {quita > 0.1 && <LentesSueltos x={hx} y={hy} s={0.9} r={ip(f, [2, 16], [0, -20])} />}
        {f > 14 && <Cifra x={760} y={800} texto="-2.5" s={1.1 * pop(f, 14)} />}
      </Cam>
    </L>
  );
};

const CaraEntrecierra: React.FC = () => { // Al entrecerrar los ojos,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 14 && f < 22 ? 5 : 0);
  return (
    <L tono="lila">
      <g transform={`translate(${sx},${sy})`}>
        <Cam cx={540} cy={ip(f, [0, 42], [1000, 960])} s={ip(f, [0, 14, 42], [1.5, 2.2, 2.35])}>
          <Persona r={LEO_SIN} x={540} y={1230} s={1.1} cabeza={{ boca: 'plana', cejas: 'enojo', parpado: ip(f, [6, 20], [0, 0.66]) }} />
          {f > 18 && [-1, 1].map((sg) => (
            <g key={sg} opacity={pop(f, 18)}>
              <path d={`M${540 + sg * 230},${1000} l${-sg * 50},0`} stroke="#ffd23f" strokeWidth={12} strokeLinecap="round" />
              <path d={`M${540 + sg * 196},${984} l${-sg * 16},16 l${sg * 16},16`} fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />
            </g>
          ))}
        </Cam>
      </g>
    </L>
  );
};

const Estenopeico: React.FC = () => { // Se llama efecto estenopeico.
  const f = useCurrentFrame();
  return (
    <L tono="verde">
      <Cam cx={ip(f, [0, 68], [520, 600])} cy={1040} s={ip(f, [0, 68], [1.0, 1.15])}>
        <Cuarto pared="#2a5a5a" tapiz="#3a7070" piso="#1f3a3a">
          <rect x={60} y={420} width={420} height={300} rx={14} fill="#f4f1ea" {...P} />
          <circle cx={270} cy={570} r={90} fill="none" stroke="#3f7fe0" strokeWidth={10} />
          <circle cx={270} cy={570} r={12} fill={INK} />
          {[-60, 60].map((d) => <line key={d} x1={150} y1={570 + d * 0.8} x2={262} y2={570} stroke="#ffd23f" strokeWidth={8} />)}
        </Cuarto>
        <Persona r={LUPE} x={290} y={1180} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }}
          brazoD={{ e: [230, 60], m: [330, -40], mano: 'señala', rot: 30 }} />
        <Persona r={LEO_SIN} x={800} y={1230} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-0.4, 0], ojoGuino: true }}
          brazoI={{ e: [-220, 60], m: [-150, -150], mano: 'puño' }} />
        {/* cartulina con agujerito frente al ojo de Leo */}
        <g transform={`translate(${800 - 54 * 0.85 - 20},${1230 - 200 * 0.85 - 30}) rotate(${Math.sin(f / 8) * 3}) scale(${pop(f, 4)})`}>
          <rect x={-80} y={-80} width={160} height={160} rx={10} fill="#2a2a3a" {...P} strokeWidth={5} />
          <circle r={10} fill="#ffe27a" stroke={INK} strokeWidth={3} />
        </g>
        <Destellos x={700} y={980} r={170} desde={20} />
      </Cam>
    </L>
  );
};

const Parche: React.FC = () => { // Eso sí: es un parche, no una cura.
  const f = useCurrentFrame();
  return (
    <L tono="lila">
      <Cam cx={ip(f, [0, 93], [520, 600])} cy={ip(f, [0, 93], [980, 940])} s={ip(f, [0, 93], [1.2, 1.35])}>
        <Persona r={LEO_SIN} x={380} y={1200} s={0.95} cabeza={{ boca: f > 40 ? 'culpable' : 'plana', cejas: 'preocupado', parpado: 0.55 }}
          brazoI={{ e: [-250, 120], m: [-280, -20], mano: 'abierta' }} brazoD={{ e: [250, 120], m: [280, -20], mano: 'abierta' }} />
        <g transform={`translate(810,960) scale(${pop(f, 4) * 0.9})`}>
          <circle r={130} fill="#fff" {...P} />
          <path d="M-110,40 Q0,130 110,40" fill="none" stroke="#e8eef6" strokeWidth={16} />
          <circle cx={10} cy={6} r={58} fill={LEO.iris} stroke={INK} strokeWidth={5} />
          <circle cx={10} cy={6} r={28} fill={INK} />
          <circle cx={-6} cy={-12} r={12} fill="#fff" />
          {[[-128, -20], [-110, 50], [120, -40]].map(([x, y], i) => <path key={i} d={`M${x},${y} q14,6 24,2`} stroke="#e05a6a" strokeWidth={4} fill="none" />)}
          <g transform={`rotate(-25) translate(0,${-(1 - pop(f, 26)) * 300})`}>
            <rect x={-150} y={-38} width={300} height={76} rx={36} fill="#f8d0a8" stroke={INK} strokeWidth={6} />
            <rect x={-46} y={-28} width={92} height={56} rx={8} fill="#e8b088" />
            {[-110, -84, 84, 110].map((dx) => <circle key={dx} cx={dx} cy={0} r={4} fill="#c89070" />)}
          </g>
        </g>
        {f > 50 && <Cifra x={810} y={1180} texto="≠" s={0.7 * pop(f, 50)} />}
      </Cam>
    </L>
  );
};

const Escritorio: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <Cuarto pared="#2a3a5a" tapiz="#34466a" piso="#1a2238">
      <g transform="translate(150,500)">
        <rect x={-110} y={-90} width={220} height={180} rx={10} fill="#a8d8f0" {...P} />
        <path d="M-110,0 H110 M0,-90 V90" stroke={INK} strokeWidth={6} />
        <circle cx={60} cy={-50} r={22} fill="#fff6c8" />
      </g>
      {children}
      <g transform="translate(870,1040)">
        <rect x={-170} y={-130} width={340} height={230} rx={14} fill="#1d191a" {...P} />
        <rect x={-150} y={-112} width={300} height={194} rx={8} fill="#6ec8ff" />
        {[-80, -50, -20, 10, 40].map((y, k) => <rect key={k} x={-120} y={y - 5} width={(200 - k * 26) * 0.6} height={8} rx={4} fill="#fff" opacity={0.85} />)}
        <rect x={-150} y={-112} width={300} height={194} rx={8} fill="#fff" opacity={0.08 + 0.05 * Math.sin(f / 5)} />
        <rect x={-20} y={100} width={40} height={60} fill="#3a3a44" {...P} strokeWidth={4} />
      </g>
      <g transform="translate(690,1150)">
        <rect x={-34} y={-50} width={68} height={70} rx={10} fill="#e8453a" {...P} strokeWidth={5} />
        <path d="M34,-34 q30,0 30,22 q0,22 -30,22" fill="none" stroke={INK} strokeWidth={6} />
        {[0, 1].map((k) => <path key={k} d={`M${-10 + k * 20},${-64 - ((f + k * 12) % 30)} q8,-10 0,-20`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />)}
      </g>
      <rect x={-300} y={1200} width={1700} height={60} fill="#b07a4a" {...P} />
      <rect x={-300} y={1260} width={1700} height={26} fill="#8a5a3a" {...P} strokeWidth={4} />
    </Cuarto>
  );
};

const Pide: React.FC = () => { // Si vives entrecerrando los ojos, tu cuerpo te está pidiendo lentes...
  const f = useCurrentFrame();
  return (
    <L tono="azul">
      <Cam cx={ip(f, [0, 60, 124], [560, 450, 450])} cy={ip(f, [0, 60, 124], [1000, 960, 930])} s={ip(f, [0, 60, 124], [1.0, 1.7, 1.9])}>
        <Escritorio>
          <Persona r={LEO} x={440} y={1180} s={0.95} inclina={ip(f, [10, 40], [0, 9])}
            cabeza={{ boca: 'plana', cejas: 'enojo', parpado: ip(f, [10, 40], [0, 0.62]), mira: [1, 0] }}
            brazoD={{ e: [230, 80], m: [160, -40], mano: 'puño' }} />
        </Escritorio>
      </Cam>
    </L>
  );
};

const Nuevos: React.FC = () => { // ...o unos nuevos.
  const f = useCurrentFrame();
  const puestos = f > 22;
  return (
    <L tono="azul">
      <Cam cx={ip(f, [0, 22, 93], [380, 440, 460])} cy={ip(f, [0, 22, 93], [940, 960, 930])} s={ip(f, [0, 22, 30, 93], [1.5, 1.5, 1.2, 1.4])}>
        <Escritorio>
          <Persona r={puestos ? LEO_NUEVOS : LEO} x={440} y={1180 - (puestos ? Math.abs(Math.sin((f - 22) / 6)) * 30 : 0)} s={0.95}
            cabeza={puestos ? { boca: 'grande', cejas: 'arriba', mira: [0.3, 0] } : { boca: 'o', cejas: 'arriba', mira: [-1, 0] }}
            brazoD={puestos ? { e: [240, 40], m: [270, -120], mano: 'puño' } : undefined} brazoI={puestos ? { e: [-240, 40], m: [-270, -120], mano: 'puño' } : undefined} />
          {f < 26 && <Persona r={LUPE} x={ip(f, [0, 12, 20, 26], [-260, 80, 80, -260])} y={1180} s={0.9} cabeza={{ boca: 'sonrisa', mira: [1, 0] }}
            brazoD={{ e: [230, 40], m: [320, -60], mano: 'abierta' }} />}
          {f < 20 && <LentesSueltos x={ip(f, [0, 12, 20], [-200, 400, 440])} y={ip(f, [0, 12, 20], [1080, 980, 960])} s={0.95} c="#e8453a" />}
          {puestos && <Destellos x={440} y={960} r={260} n={7} desde={22} />}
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
