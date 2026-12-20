/**
 * ¿Por qué cuando estás acostado y te levantas de golpe te mareas? (2026-12-20, guion del usuario).
 * Protagonista: Kevin (en el sillón con el celular; suena el timbre de la pizza). Secundarios: Doña Rosa (el truco de la abuela).
 * Ciencia: hipotensión ortostática inicial: 0,5-1 L de sangre baja a las piernas; barorreceptores del seno carotídeo y del
 * arco aórtico; reflejo: más frecuencia cardiaca y vasoconstricción; la presión se recupera en ~15-30 s.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Sala, Sillon } from '../../lib/Invierno';
import { Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita, Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita } from '../../lib/Cancer';
import { CorazonX } from '../../lib/Mujeres';
import { LaminaDoc, Escala, GloboRojo } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 1796;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const KEVIN: Rasgos = REPARTO.kevin;
const ROSA: Rasgos = REPARTO.abuela;
const S = 0.9; // escala de Kevin

// =============== utilería ===============
/** Mesa de centro (tapa la parte baja del torso) con pizza opcional */
const Mesa: React.FC<{ pizza?: number; caja?: boolean }> = ({ pizza = 0, caja = false }) => (
  <g>
    <rect x={150} y={1430} width={780} height={60} rx={14} fill="#8a5a3a" {...P} />
    <rect x={190} y={1490} width={40} height={140} fill="#6a4228" {...P} strokeWidth={5} />
    <rect x={850} y={1490} width={40} height={140} fill="#6a4228" {...P} strokeWidth={5} />
    <rect x={170} y={1440} width={740} height={10} rx={5} fill="#fff" opacity={0.2} />
    {/* vaso y control */}
    <rect x={220} y={1360} width={60} height={76} rx={10} fill="#bfe6ff" fillOpacity={0.6} {...P} strokeWidth={5} />
    <rect x={760} y={1400} width={110} height={36} rx={16} fill="#3a3a4a" {...P} strokeWidth={5} />
    <circle cx={790} cy={1418} r={7} fill="#ff5a5a" /><circle cx={840} cy={1418} r={7} fill="#7ed957" />
    {caja && (
      <g transform={`translate(540,${1400 - pizza * 10})`}>
        <rect x={-150} y={-36} width={300} height={44} rx={6} fill="#e8c890" {...P} />
        {pizza > 0 && (
          <g transform={`translate(0,-40) scale(${pizza})`}>
            <ellipse rx={130} ry={44} fill="#e8a040" {...P} />
            <ellipse rx={110} ry={34} fill="#e8453a" />
            {[[-60, -6], [20, -14], [60, 10], [-20, 14], [-90, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="#a8302a" />)}
            {[[-40, -14], [40, 0], [0, 18]].map(([x, y], i) => <ellipse key={'q' + i} cx={x} cy={y} rx={16} ry={8} fill="#ffd86a" />)}
          </g>
        )}
      </g>
    )}
  </g>
);

/** Kevin en la sala: rot (-80 acostado … 0 de pie), (px,py) = cadera */
const KevinSala: React.FC<{ rot: number; px: number; py: number; cabeza: any; mov?: any; brazos?: any; cel?: boolean; pizza?: number; caja?: boolean; extra?: React.ReactNode }> =
  ({ rot, px, py, cabeza, mov, brazos, cel = false, pizza = 0, caja = false, extra }) => (
  <Sala piso={1500}>
    <Sillon x={540} y={1060} w={860} c="#3f7f8a" />
    <g transform={`translate(${px},${py}) rotate(${rot})`}>
      <Persona r={KEVIN} x={0} y={-430 * S} s={S} cabeza={cabeza} mov={mov} {...(brazos ?? {})} />
      {cel && <g transform={`translate(${150 * S},${-560 * S}) rotate(-20)`}>
        <rect x={-34} y={-60} width={68} height={120} rx={12} fill="#2a2a3a" {...P} strokeWidth={5} />
        <rect x={-26} y={-50} width={52} height={96} rx={6} fill="#6ec8ff" />
      </g>}
    </g>
    {extra}
    <Mesa pizza={pizza} caja={caja} />
  </Sala>
);

/** Batería (nivel 0-1) */
const Bateria: React.FC<{ x: number; y: number; s?: number; nivel: number }> = ({ x, y, s = 1, nivel }) => {
  const c = nivel > 0.5 ? '#7ed957' : nivel > 0.25 ? '#ffd23f' : '#ff4a4a';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-100} width={380} height={200} rx={30} fill="#2a2a3a" {...P} strokeWidth={10} />
      <rect x={180} y={-40} width={40} height={80} rx={10} fill="#2a2a3a" {...P} strokeWidth={8} />
      <rect x={-180} y={-80} width={340 * nivel} height={160} rx={18} fill={c} />
      <rect x={-170} y={-72} width={330 * nivel} height={30} rx={12} fill="#fff" opacity={0.3} />
      <path d="M-10,-60 L-50,10 L0,10 L-20,70 L50,-10 L0,-10 L20,-60 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** Medidor semicircular (v 0-1: rojo→verde) */
const Medidor: React.FC<{ x: number; y: number; s?: number; v: number; cara?: boolean }> = ({ x, y, s = 1, v, cara = true }) => {
  const f = useCurrentFrame();
  const a = -90 + v * 180 + Math.sin(f / 2) * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-170,0 A170,170 0 0 1 170,0 Z" fill="#fff6e6" {...P} strokeWidth={8} />
      <path d="M-140,0 A140,140 0 0 1 -99,-99" fill="none" stroke="#ff4a4a" strokeWidth={26} />
      <path d="M-99,-99 A140,140 0 0 1 0,-140" fill="none" stroke="#ffd23f" strokeWidth={26} />
      <path d="M0,-140 A140,140 0 0 1 140,0" fill="none" stroke="#7ed957" strokeWidth={26} />
      <g transform={`rotate(${a})`}><path d="M-10,0 L0,-130 L10,0 Z" fill={INK} /></g>
      <circle r={18} fill={INK} />
      <rect x={-180} y={0} width={360} height={36} rx={10} fill="#c8ccd8" {...P} strokeWidth={6} />
      {cara && <g transform="translate(0,-60) scale(0.7)"><Ojitos sep={40} r={18} tipo={v < 0.35 ? 'susto' : 'feliz'} piel="#fff6e6" /></g>}
    </g>
  );
};

/** Cuerpo translúcido de pie con la sangre: baja = 0-1 (cuánto bajó a las piernas) */
const CuerpoSangre: React.FC<{ baja: number; caras?: boolean }> = ({ baja, caras = true }) => {
  const f = useCurrentFrame();
  const cuerpo = 'M540,520 C620,520 640,600 630,660 C625,700 600,720 590,740 L700,770 Q760,790 770,860 L800,1150 Q805,1180 780,1185 L740,1180 L720,980 L700,1180 L690,1700 L590,1700 L560,1260 L520,1260 L490,1700 L390,1700 L380,1180 L360,980 L340,1180 L300,1185 Q275,1180 280,1150 L310,860 Q320,790 380,770 L490,740 C480,720 455,700 450,660 C440,600 460,520 540,520 Z';
  const nivelPiernas = 1700 - 120 - baja * 300;
  return (
    <g>
      <defs>
        <clipPath id="mrCuerpo"><path d={cuerpo} /></clipPath>
        <linearGradient id="mrPiel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#bfe3f5" stopOpacity={0.55} /><stop offset="0.5" stopColor="#e8f6ff" stopOpacity={0.75} /><stop offset="1" stopColor="#9fcbe4" stopOpacity={0.55} /></linearGradient>
      </defs>
      <ellipse cx={540} cy={1712} rx={220} ry={26} fill="#000" opacity={0.3} />
      <path d={cuerpo} fill="url(#mrPiel)" {...P} />
      <g clipPath="url(#mrCuerpo)">
        {/* sangre acumulada en las piernas (sube con baja) */}
        <rect x={360} y={nivelPiernas} width={360} height={600} fill="#d8303a" opacity={0.85} />
        <path d={`M360,${nivelPiernas} q45,-14 90,0 q45,14 90,0 q45,-14 90,0 q45,14 90,0`} fill="#ff6a70" opacity={0.9} transform={`translate(${Math.sin(f / 6) * 10},0)`} />
        {/* cabeza: se vacía */}
        <ellipse cx={540} cy={615} rx={85} ry={90} fill="#d8303a" opacity={0.75 * (1 - baja * 0.8)} />
        {/* vasos */}
        <path d="M540,700 L540,1220 M540,1220 L440,1690 M540,1220 L640,1690 M540,780 L360,1120 M540,780 L720,1120" fill="none" stroke="#a8202a" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
      </g>
      {/* corazón */}
      <g transform="translate(560,860) scale(0.28)"><path d="M0,170 C-60,110 -200,40 -200,-60 C-200,-140 -120,-180 -60,-160 C-30,-150 -10,-130 0,-110 C10,-130 30,-150 60,-160 C120,-180 200,-140 200,-60 C200,40 60,110 0,170 Z" fill="#e8505b" {...P} strokeWidth={16} /></g>
      {/* glóbulos que bajan */}
      {Array.from({ length: 8 }).map((_, i) => {
        const p = ((f * 0.02 + i / 8) % 1);
        const k = Math.min(1, baja * 1.4);
        const y = 760 + p * 900 * k;
        const x = 540 + (p > 0.5 ? (i % 2 ? 1 : -1) * (p - 0.5) * 180 : 0);
        return k > 0.05 ? <GloboRojo key={i} x={x} y={y} s={0.75} r={p * 200} cara={caras && i % 2 === 0} ojos="susto" /> : null;
      })}
    </g>
  );
};

/** Corte del cuello y el pecho: carótidas, arco aórtico, corazón y cerebro; sensores vigilantes */
const CuelloPecho: React.FC<{ caida?: number; alarma?: number; pulso?: number; sensores?: number }> = ({ caida = 0, alarma = 0, pulso = -1, sensores = 1 }) => {
  const f = useCurrentFrame();
  const nervio = 'M430,880 C360,800 360,700 420,640'; // seno carotídeo → cerebro
  const bajada = 'M470,640 C520,760 600,900 560,1120'; // cerebro → corazón
  const ptOn = (t: number, a: number[], b: number[], c: number[], d: number[]) => {
    const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];
  };
  const p1 = pulso >= 0 && pulso <= 0.5 ? ptOn(pulso * 2, [430, 880], [360, 800], [360, 700], [420, 640]) : null;
  const p2 = pulso > 0.5 && pulso <= 1 ? ptOn((pulso - 0.5) * 2, [470, 640], [520, 760], [600, 900], [560, 1120]) : null;
  return (
    <g>
      <defs>
        <linearGradient id="mrArt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a8202a" /><stop offset="0.45" stopColor="#ff5a60" /><stop offset="1" stopColor="#a8202a" /></linearGradient>
        <radialGradient id="mrTorso" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#ffd8c8" stopOpacity={0.5} /><stop offset="1" stopColor="#e8a898" stopOpacity={0.35} /></radialGradient>
      </defs>
      {/* silueta de cabeza, cuello y torso */}
      <path d="M540,470 C660,470 700,560 690,640 C685,700 650,740 620,760 L630,860 Q800,880 900,960 L960,1640 L120,1640 L180,960 Q280,880 450,860 L460,760 C430,740 395,700 390,640 C380,560 420,470 540,470 Z" fill="url(#mrTorso)" {...P} />
      {/* cerebro */}
      <g transform="translate(540,600) scale(0.42)"><Cerebro ojos={alarma > 0.5 ? 'susto' : 'normal'} boca={alarma > 0.5 ? 'o' : 'sonrisa'} /></g>
      {/* carótidas */}
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <path d={`M${540 + sg * 50},1080 C${540 + sg * 70},980 ${540 + sg * 100},900 ${540 + sg * 110},800 L${540 + sg * 90},700`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
          <path d={`M${540 + sg * 50},1080 C${540 + sg * 70},980 ${540 + sg * 100},900 ${540 + sg * 110},800 L${540 + sg * 90},700`} fill="none" stroke="url(#mrArt)" strokeWidth={34} strokeLinecap="round" />
          <circle cx={540 + sg * 108} cy={830} r={30} fill="#ff6a70" {...P} strokeWidth={5} />
        </g>
      ))}
      {/* arco aórtico */}
      <path d="M560,1210 C560,1060 720,1040 720,1160 L720,1400" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
      <path d="M560,1210 C560,1060 720,1040 720,1160 L720,1400" fill="none" stroke="url(#mrArt)" strokeWidth={56} strokeLinecap="round" />
      {/* corazón */}
      <g transform="translate(560,1290) scale(0.6)"><path d="M0,170 C-60,110 -200,40 -200,-60 C-200,-140 -120,-180 -60,-160 C-30,-150 -10,-130 0,-110 C10,-130 30,-150 60,-160 C120,-180 200,-140 200,-60 C200,40 60,110 0,170 Z" fill="#e8505b" {...P} strokeWidth={10} />
        <Ojitos y={-20} sep={52} r={26} tipo={alarma > 0.5 ? 'susto' : 'normal'} piel="#e8505b" /></g>
      {/* nervios */}
      <path d={nervio} fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" strokeDasharray="18 12" opacity={0.85} />
      <path d={bajada} fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" strokeDasharray="18 12" opacity={0.85} />
      {[p1, p2].map((p, i) => p && <g key={i}><circle cx={p[0]} cy={p[1]} r={34} fill="#fff6a0" opacity={0.5} /><circle cx={p[0]} cy={p[1]} r={16} fill="#fff" stroke={INK} strokeWidth={4} /></g>)}
      {/* sensores vigilantes (barorreceptores) */}
      {[[432, 830], [648, 830], [640, 1070]].map(([x, y], i) => (
        <g key={'s' + i} transform={`translate(${x},${y}) scale(${0.62 * sensores})`}>
          {alarma > 0.3 && <circle r={70} fill="#ff3a4a" opacity={0.25 + 0.2 * Math.sin(f / 2)} />}
          <circle r={40} fill="#7ed957" {...P} strokeWidth={5} />
          <path d="M-42,-8 Q-42,-52 0,-52 Q42,-52 42,-8 Z" fill="#3f7fe0" {...P} strokeWidth={5} />
          <circle cx={0} cy={-56} r={9} fill={alarma > 0.3 && f % 8 < 4 ? '#ff3a4a' : '#ffd23f'} {...P} strokeWidth={3} />
          <g transform="translate(0,12) scale(0.8)"><Ojitos sep={20} r={11} tipo={caida > 0.5 ? 'susto' : 'normal'} piel="#7ed957" /></g>
        </g>
      ))}
    </g>
  );
};

/** Arteria en corte (sección transversal): aprieta 0-1 = vasoconstricción */
const CorteArteria: React.FC<{ x: number; y: number; s?: number; aprieta: number }> = ({ x, y, s = 1, aprieta }) => {
  const f = useCurrentFrame();
  const R = 250, musc = 70 + aprieta * 40, luz = R - 40 - musc;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={20} cy={30} rx={R + 10} ry={R} fill="#000" opacity={0.3} />
      <circle r={R} fill="#f0c8a8" {...P} />
      <circle r={R - 40} fill="#c8404a" {...P} strokeWidth={5} />
      {Array.from({ length: 28 }).map((_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const r0 = luz + 4, r1 = R - 44;
        return <path key={i} d={`M${Math.cos(a) * r0},${Math.sin(a) * r0} Q${Math.cos(a + 0.12) * (r0 + r1) / 2},${Math.sin(a + 0.12) * (r0 + r1) / 2} ${Math.cos(a) * r1},${Math.sin(a) * r1}`} fill="none" stroke="#a8303a" strokeWidth={5} opacity={0.7} />;
      })}
      <circle r={luz} fill="#5a0e1a" {...P} strokeWidth={5} />
      <circle r={luz} fill="none" stroke="#ffb0b4" strokeWidth={6} />
      {Array.from({ length: 5 }).map((_, i) => {
        const a = f / 20 + i * 1.3, rr = luz * 0.5;
        return <GloboRojo key={i} x={Math.cos(a) * rr} y={Math.sin(a) * rr} s={0.6 * Math.min(1, luz / 120)} r={i * 40} />;
      })}
      {/* bracitos del músculo apretando */}
      {[0, 1, 2, 3].map((i) => {
        const a = i * Math.PI / 2 + Math.PI / 4, rr = R - 20;
        return <g key={i} transform={`translate(${Math.cos(a) * rr},${Math.sin(a) * rr}) rotate(${a * 180 / Math.PI + 90}) scale(${1 + aprieta * 0.2})`}>
          <ellipse rx={34} ry={22} fill="#e8505b" {...P} strokeWidth={4} />
          <g transform="scale(0.55)"><Ojitos sep={22} r={12} tipo={aprieta > 0.5 ? 'enojo' : 'normal'} piel="#e8505b" /></g>
        </g>;
      })}
      <ellipse cx={-90} cy={-170} rx={70} ry={26} fill="#fff" opacity={0.3} transform="rotate(-30,-90,-170)" />
    </g>
  );
};

/** Tele vieja: senal 0-1 (0 = estática, 1 = imagen clara de la sala de Kevin) */
const Tele: React.FC<{ x: number; y: number; s?: number; senal: number }> = ({ x, y, s = 1, senal }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><clipPath id="mrPant"><rect x={-300} y={-220} width={480} height={400} rx={50} /></clipPath></defs>
      <line x1={-80} y1={-300} x2={-180} y2={-440} stroke={INK} strokeWidth={10} /><line x1={-40} y1={-300} x2={60} y2={-450} stroke={INK} strokeWidth={10} />
      <circle cx={-180} cy={-440} r={14} fill="#c8ccd8" {...P} strokeWidth={4} /><circle cx={60} cy={-450} r={14} fill="#c8ccd8" {...P} strokeWidth={4} />
      <rect x={-360} y={-300} width={720} height={540} rx={60} fill="#a8744a" {...P} strokeWidth={10} />
      <rect x={-340} y={-280} width={680} height={20} rx={10} fill="#fff" opacity={0.2} />
      <g clipPath="url(#mrPant)">
        <rect x={-300} y={-220} width={480} height={400} fill="#3a4a6a" />
        {/* imagen: sala con Kevin */}
        <g opacity={senal}>
          <rect x={-300} y={-220} width={480} height={400} fill="#4a3a5a" />
          <rect x={-300} y={110} width={480} height={80} fill="#5a3424" />
          <rect x={-280} y={30} width={440} height={110} rx={20} fill="#3f7f8a" {...P} strokeWidth={4} />
          <g transform="translate(-60,20) scale(0.42)"><CabezaPersona r={KEVIN} boca="sonrisa" cejas="arriba" /></g>
        </g>
        {/* estática */}
        {senal < 0.98 && Array.from({ length: 90 }).map((_, i) => (
          <rect key={i} x={-300 + rnd(i + f * 7) * 480} y={-220 + rnd(i * 3 + f * 5) * 400} width={20 + rnd(i + f) * 50} height={6} fill={rnd(i + f * 3) > 0.5 ? '#fff' : '#8a8a9a'} opacity={(1 - senal) * 0.9} />
        ))}
        {senal < 0.98 && <rect x={-300} y={-220 + ((f * 13) % 400)} width={480} height={30} fill="#fff" opacity={(1 - senal) * 0.25} />}
      </g>
      <rect x={-300} y={-220} width={480} height={400} rx={50} fill="none" stroke={INK} strokeWidth={8} />
      <path d="M-270,-190 L-150,-190 L-250,-60 Z" fill="#fff" opacity={0.12} />
      {[0, 1].map((i) => <g key={i} transform={`translate(270,${-150 + i * 130}) rotate(${i ? senal * 200 : f * 3})`}><circle r={40} fill="#e8c890" {...P} strokeWidth={6} /><rect x={-4} y={-36} width={8} height={30} fill={INK} /></g>)}
      <rect x={-300} y={240} width={40} height={50} fill="#6a4228" {...P} strokeWidth={5} /><rect x={260} y={240} width={40} height={50} fill="#6a4228" {...P} strokeWidth={5} />
    </g>
  );
};

/** Tarjeta de factor */
const Tarjeta: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill="#fff7ea" {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

/** Gotita de sangre con patitas y reloj, corriendo */
const GotaCorre: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const pz = Math.sin(f / 1.6 + seed) * 20;
  return (
    <g transform={`translate(${x},${y + Math.abs(Math.sin(f / 3.2 + seed)) * -14}) scale(${s})`}>
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 20},70 L${sg * 20 + sg * pz},120`} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
      <path d="M0,-90 C40,-40 70,0 70,40 A70,70 0 0 1 -70,40 C-70,0 -40,-40 0,-90 Z" fill="#e8303a" {...P} />
      <ellipse cx={-26} cy={0} rx={14} ry={9} fill="#fff" opacity={0.5} />
      <g transform="translate(0,30)"><Ojitos sep={22} r={13} tipo="susto" piel="#e8303a" /><Boquita y={26} tipo="o" w={12} /></g>
      <g transform="translate(78,30)"><circle r={22} fill="#fff" {...P} strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-14} stroke={INK} strokeWidth={4} transform={`rotate(${f * 20})`} /></g>
      {[0, 1, 2].map((k) => <line key={k} x1={-90 - k * 20} y1={-10 + k * 26} x2={-130 - k * 20} y2={-10 + k * 26} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
    </g>
  );
};

/** Estrellitas girando alrededor de un punto */
const Estrellitas: React.FC<{ x: number; y: number; r?: number; s?: number; o?: number }> = ({ x, y, r = 160, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = f / 8 + (i / 5) * Math.PI * 2;
        return <path key={i} transform={`translate(${x + Math.cos(a) * r},${y + Math.sin(a) * r * 0.35}) scale(${s * (0.8 + 0.3 * Math.sin(f / 4 + i))})`} d="M0,-30 L9,-9 L30,-6 L14,8 L19,30 L0,18 L-19,30 L-14,8 L-30,-6 L-9,-9 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      })}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué cuando estás acostado y…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={600} cy={ip(f, [0, 53], [1150, 1120])} s={ip(f, [0, 53], [1.0, 1.08])}>
        <KevinSala rot={-80} px={860} py={1320} cel cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.8, -0.6], parpado: 0.3 }}
          brazos={{ brazoD: { e: [200, 120], m: [150, -120], mano: 'puño' }, brazoI: { e: [-230, 200], m: [-160, 330] } }} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // …te levantas de golpe te mareas? (zoom extremo a los ojos)
  const f = useCurrentFrame();
  const sube = ip(f, [4, 14], [0, 1]);
  const rot = -80 * (1 - sube) + (f > 16 ? Math.sin(f / 4) * 5 : 0);
  const z = ip(f, [24, 50], [1.0, 2.6]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 14], [600, 540])} cy={ip(f, [24, 50], [1120, 860])} s={z}>
        <KevinSala rot={rot} px={860 - 320 * sube} py={1320 + 117 * sube} mov={susto(f, 6)}
          cabeza={f < 6 ? { boca: 'o', cejas: 'arriba', mira: [1, -0.4] } : { boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 3) * 0.8, 0], sudor: 1 }}
          brazos={pose('encoge', f)} />
      </Cam>
      {f > 4 && f < 14 && <g transform="translate(900,560)"><circle r={50} fill="#ffd23f" {...P} /><path d="M-20,-10 Q0,-40 20,-10 L26,16 L-26,16 Z" fill="#fff" {...P} strokeWidth={4} /></g>}
      {f > 50 && <Impacto x={540} y={860} t={(f - 50) / 14} r={200} />}
      {f > 40 && <Estrellitas x={540} y={700} r={260} s={1.4} o={lin(f, [40, 48], [0, 1])} />}
    </Stage>
  );
};

const P3: React.FC = () => { // No te estás apagando.
  const f = useCurrentFrame();
  const parp = f > 18 && f < 30 ? 0.6 + 0.4 * Math.sin(f) : 1;
  return (
    <LaminaDoc tono="noche">
      <Bateria x={540} y={1000} s={pop(f, 2) * 1.3} nivel={parp} />
      {f > 30 && <Palomita x={800} y={760} s={pop(f, 30) * 0.9} />}
      <g transform="translate(540,1350)"><circle r={70 * pop(f, 10)} fill="#7ed957" {...P} /><path d="M0,-40 L0,0 M-28,-26 A40,40 0 1 0 28,-26" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" transform={`scale(${pop(f, 10)})`} /></g>
    </LaminaDoc>
  );
};

const P4: React.FC = () => { // Es la gravedad ganándole a tu corazón por unos segundos.
  const f = useCurrentFrame();
  const jala = Math.sin(f / 5) * 20 + ip(f, [0, 100], [0, 90]);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={ip(f, [0, 100], [1.0, 1.08])}>
        {/* cuerda */}
        <path d={`M${300 - jala},1000 L${780 - jala},1000`} stroke="#c89060" strokeWidth={22} strokeLinecap="round" />
        <path d={`M${300 - jala},1000 L${780 - jala},1000`} stroke="#8a5a30" strokeWidth={22} strokeDasharray="10 14" strokeLinecap="round" />
        <line x1={540} y1={820} x2={540} y2={1180} stroke="#fff" strokeWidth={8} strokeDasharray="20 14" opacity={0.6} />
        {/* corazón jalando */}
        <g transform={`translate(${820 - jala},1000) rotate(-12)`}><CorazonX x={0} y={0} s={0.75} bpm={110} ojos="enojo" boca="o" /></g>
        {/* gravedad: pesa con flecha hacia abajo */}
        <g transform={`translate(${220 - jala},1020)`}>
          <path d="M-150,-120 L150,-120 L190,140 L-190,140 Z" fill="#4a4a5a" {...P} />
          <rect x={-60} y={-170} width={120} height={60} rx={30} fill="none" stroke={INK} strokeWidth={22} />
          <path d="M0,-40 L0,60 M-40,20 L0,70 L40,20" fill="none" stroke="#ffd23f" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(0,100) scale(0.7)"><Ojitos sep={40} r={16} tipo="feliz" piel="#4a4a5a" /></g>
        </g>
        {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${130 - jala + i * 60},1200 l0,60`} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" opacity={0.6} transform={`translate(0,${(f * 3 + i * 15) % 40})`} />)}
      </Cam>
      <Callout x={220} y={900} tx={300} ty={700} t="Gravedad" o={lin(f, [10, 20], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // Te paras de golpe,
  const f = useCurrentFrame();
  const sube = ip(f, [0, 10], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1050} s={1.0}>
        <KevinSala rot={-80 * (1 - sube)} px={860 - 320 * sube} py={1320 + 117 * sube} mov={susto(f, 2)}
          cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -0.5] }} brazos={pose('celebra', f)} />
      </Cam>
      {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 240},${1300 - ((f * 14 + k * 30) % 200)} l0,-80`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}
    </Stage>
  );
};

const P6: React.FC = () => { // y entre medio litro y un litro
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={ip(f, [0, 58], [1050, 1120])} s={ip(f, [0, 58], [0.85, 0.92])}>
        <CuerpoSangre baja={ip(f, [6, 58], [0, 0.5])} />
      </Cam>
      <Cifra x={830} y={1250} texto="0,5–1 L" s={0.42 * pop(f, 14)} />
      <Callout x={540} y={880} tx={720} ty={640} t="Corazón" o={lin(f, [6, 14], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P7: React.FC = () => { // de sangre se baja a tus piernas.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={ip(f, [0, 65], [1120, 1330])} s={ip(f, [0, 65], [0.92, 1.25])}>
        <CuerpoSangre baja={ip(f, [0, 50], [0.5, 1])} />
      </Cam>
      <Callout x={430} y={1460} tx={600} ty={1250} t="Venas de las piernas" o={lin(f, [16, 26], [0, 1])} s={0.9} />
      <Escala texto="10 cm" o={lin(f, [0, 10], [0, 1])} />
    </LaminaDoc>
  );
};

const P8: React.FC = () => { // A tu cabeza le llega menos sangre,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={ip(f, [0, 58], [860, 760])} s={ip(f, [0, 58], [1.3, 1.6])}>
        <CuerpoSangre baja={1} caras={false} />
      </Cam>
      <Medidor x={540} y={1470} s={1.0 * pop(f, 4)} v={ip(f, [6, 50], [0.85, 0.2])} />
      <Callout x={540} y={760} tx={760} ty={560} t="Cerebro" o={lin(f, [10, 20], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P9: React.FC = () => { // y lo primero que lo nota son tus ojos:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 74], [900, 845])} s={ip(f, [0, 74], [1.6, 3.4])}>
        <KevinSala rot={Math.sin(f / 4) * 4} px={540} py={1437} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 4) * 0.7, Math.cos(f / 4) * 0.5], sudor: 1 }} brazos={pose('encoge', f)} />
      </Cam>
      {f > 60 && <Impacto x={540} y={960} t={(f - 60) / 14} r={240} />}
    </Stage>
  );
};

/** Vista en primera persona de la sala; cierre 0-1 = viñeta negra que se cierra; gira = grados del cuarto */
const VistaKevin: React.FC<{ cierre: number; gira: number; estrellas?: number; luz?: number }> = ({ cierre, gira, estrellas = 0, luz = 1 }) => {
  const r = 1300 - cierre * 820;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.15} r={gira}>
        <Sala piso={1500}><Sillon x={540} y={1060} w={860} c="#3f7f8a" /><Mesa caja pizza={0} /></Sala>
      </Cam>
      <rect width={1080} height={1920} fill="#000" opacity={1 - luz} />
      <circle cx={540} cy={1000} r={r + 800} fill="none" stroke="#000" strokeWidth={1600} opacity={0.96} />
      <circle cx={540} cy={1000} r={r + 40} fill="none" stroke="#000" strokeWidth={120} opacity={0.5} />
      <circle cx={540} cy={1000} r={r + 110} fill="none" stroke="#000" strokeWidth={120} opacity={0.6} />
      {estrellas > 0 && <Estrellitas x={540} y={980} r={240} s={1.3} o={estrellas} />}
      {estrellas > 0 && <Estrellitas x={540} y={1120} r={150} s={0.9} o={estrellas} />}
    </Stage>
  );
};

const P10: React.FC = () => { // se oscurece por los bordes,
  const f = useCurrentFrame();
  return <VistaKevin cierre={ip(f, [0, 50], [0, 0.55])} gira={Math.sin(f / 12) * 3} />;
};

const P11: React.FC = () => { // ves estrellitas y sientes que el cuarto se mueve.
  const f = useCurrentFrame();
  return <VistaKevin cierre={0.55 + Math.sin(f / 10) * 0.05} gira={Math.sin(f / 9) * ip(f, [40, 70], [3, 12])} estrellas={lin(f, [4, 14], [0, 1])} />;
};

const P12: React.FC = () => { // Como si alguien bajara el interruptor de la luz.
  const f = useCurrentFrame();
  const baja = ip(f, [30, 40], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 79], [1.0, 1.15])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#5a4a6a" />
        {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={-400 + i * 80} y={-300} width={34} height={2600} fill="#64527a" />)}
        <rect x={340} y={640} width={400} height={640} rx={40} fill="#f4f1ea" {...P} strokeWidth={10} />
        <rect x={420} y={720} width={240} height={480} rx={24} fill="#d8d4cc" {...P} strokeWidth={6} />
        <g transform={`translate(540,${960}) rotate(${baja * 180})`}>
          <rect x={-60} y={-180} width={120} height={200} rx={30} fill="#fff" {...P} strokeWidth={8} />
        </g>
        <g transform={`translate(${ip(f, [0, 30], [1100, 700])},${ip(f, [0, 30], [760, 760]) + baja * 300})`}>
          <rect x={0} y={-40} width={500} height={90} rx={40} fill={KEVIN.piel} {...P} />
          <ellipse cx={0} cy={0} rx={70} ry={60} fill={KEVIN.piel} {...P} />
          <path d="M-40,-50 q-20,30 0,60" fill="none" stroke={INK} strokeWidth={6} />
        </g>
      </Cam>
      <rect width={1080} height={1920} fill="#000" opacity={ip(f, [38, 50], [0, 0.85])} />
      {f > 40 && <Impacto x={540} y={960} t={(f - 40) / 12} r={180} c="#ffd23f" />}
    </Stage>
  );
};

const P13: React.FC = () => { // Pero tu cuerpo tiene sensores de presión
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={ip(f, [0, 61], [1000, 980])} s={ip(f, [0, 61], [0.82, 0.95])}>
        <CuelloPecho sensores={pop(f, 14)} />
      </Cam>
      <Callout x={540 + (432 - 540) * 0.9} y={980 + (830 - 980) * 0.9} tx={520} ty={600} t="Barorreceptores" o={lin(f, [22, 32], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // en el cuello y cerca del corazón.
  const f = useCurrentFrame();
  const s = 1.0;
  const sc = (x: number, y: number): [number, number] => [540 + (x - 540) * s, 960 + (y - 1000) * s];
  const [a1, b1] = sc(648, 830), [a2, b2] = sc(640, 1070);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1000} s={s}>
        <CuelloPecho />
      </Cam>
      <Callout x={a1} y={b1} tx={660} ty={660} t="Seno carotídeo" o={lin(f, [4, 14], [0, 1])} s={1.0} />
      <Callout x={a2} y={b2} tx={660} ty={1220} t="Arco aórtico" o={lin(f, [36, 46], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // Detectan la caída al instante
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={500} cy={880} s={1.5}>
        <CuelloPecho caida={lin(f, [10, 20], [0, 1])} />
      </Cam>
      <Medidor x={540} y={1450} s={0.9} v={ip(f, [0, 30], [0.75, 0.15])} />
      <Callout x={540 + (432 - 500) * 1.5} y={960 + (830 - 880) * 1.5} tx={480} ty={1240} t="Sensor de presión" o={lin(f, [6, 16], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // y dan la orden de emergencia:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={ip(f, [0, 53], [880, 960])} s={ip(f, [0, 53], [1.2, 0.95])}>
        <CuelloPecho caida={1} alarma={1} pulso={lin(f, [4, 50], [0, 1])} />
      </Cam>
      <rect width={1080} height={1920} fill="#ff2a3a" opacity={0.08 + 0.08 * Math.sin(f / 2)} />
      <Callout x={540 + (370 - 540) * 1.1} y={960 + (760 - 920) * 1.1} tx={250} ty={1250} t="Nervio" o={lin(f, [10, 20], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // corazón, late más rápido;
  const f = useCurrentFrame();
  const bpm = Math.round(ip(f, [0, 50], [70, 105]));
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={ip(f, [0, 56], [1.0, 1.1])}>
        <CorazonX x={540} y={940} s={1.25} bpm={bpm} ojos="enojo" boca="grande" sirena />
        {/* electrocardiograma */}
        <path d={Array.from({ length: 60 }).map((_, i) => {
          const x = 120 + i * 14, per = Math.max(4, Math.round(10 - (bpm - 70) / 7)), k = (i + Math.floor(f / 2)) % per;
          const y = 1330 + (k === 0 ? -90 : k === 1 ? 40 : 0);
          return `${i ? 'L' : 'M'}${x},${y}`;
        }).join(' ')} fill="none" stroke="#7ed957" strokeWidth={8} strokeLinejoin="round" />
      </Cam>
      <Cifra x={540} y={1560} texto={`${bpm}`} s={0.6} />
      <Callout x={640} y={820} tx={560} ty={620} t="Latidos por minuto" o={lin(f, [8, 18], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // vasos, apriétense.
  const f = useCurrentFrame();
  const ap = ip(f, [6, 36], [0, 1]);
  return (
    <LaminaDoc tono="noche">
      <CorteArteria x={540} y={1000} s={1.15 * pop(f, 0)} aprieta={ap} />
      <Callout x={540 + 230 * 0.7} y={1000 - 230 * 0.7} tx={720} ty={620} t="Músculo liso" o={lin(f, [8, 18], [0, 1])} s={1.0} />
      <Callout x={540} y={1000} tx={320} ty={1420} t="Luz del vaso" o={lin(f, [24, 34], [0, 1])} s={1.05} />
      <Escala texto="2 mm" o={lin(f, [0, 10], [0, 1])} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // En quince a treinta segundos,
  const f = useCurrentFrame();
  const seg = Math.round(ip(f, [0, 45], [15, 30]));
  return (
    <LaminaDoc tono="ambar">
      <g transform={`translate(540,960) scale(${pop(f, 0)})`}>
        <rect x={-30} y={-300} width={60} height={50} rx={10} fill="#c8ccd8" {...P} strokeWidth={6} />
        <circle r={260} fill="#fff6e6" {...P} strokeWidth={12} />
        <path d={`M0,0 L0,-230 A230,230 0 ${seg > 30 ? 1 : 0} 1 ${Math.sin((seg / 60) * Math.PI * 2) * 230},${-Math.cos((seg / 60) * Math.PI * 2) * 230} Z`} fill="#7ed957" opacity={0.45} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-230} x2={0} y2={-200} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
        <line x1={0} y1={0} x2={0} y2={-210} stroke="#e8323c" strokeWidth={12} strokeLinecap="round" transform={`rotate(${(seg / 60) * 360})`} />
        <circle r={20} fill={INK} />
      </g>
      <Cifra x={540} y={1460} texto={`0:${seg}`} s={0.7} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // la presión se normaliza
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Medidor x={540} y={1100} s={2.0 * pop(f, 0)} v={ip(f, [4, 34], [0.15, 0.85])} />
      {f > 34 && <Palomita x={860} y={700} s={pop(f, 34) * 0.9} />}
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // y la imagen vuelve, como televisión que por fin agarra señal.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1020} s={ip(f, [0, 122], [0.95, 1.12])}>
        <rect x={-400} y={1300} width={1880} height={900} fill="#5a3424" />
        <rect x={160} y={1240} width={760} height={70} rx={14} fill="#8a5a3a" {...P} />
        <Tele x={560} y={980} s={1.05} senal={ip(f, [40, 100], [0, 1])} />
      </Cam>
      {f > 100 && <Impacto x={540} y={960} t={(f - 100) / 14} r={300} c="#7ed957" />}
    </Stage>
  );
};

const P22: React.FC = () => { // Pasa más si estás deshidratado, dormiste mal o llevas horas sentado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Tarjeta x={290} y={760} s={pop(f, 2) * 1.0}>
        <path d="M-80,-110 L80,-110 L64,110 L-64,110 Z" fill="#dff4ff" fillOpacity={0.6} {...P} strokeWidth={7} />
        <path d="M-66,80 L66,80 L64,110 L-64,110 Z" fill="#6ec8ff" />
        <g transform="translate(0,-10)"><Ojitos sep={24} r={14} tipo="susto" piel="#dff4ff" /><Boquita y={30} tipo="triste" w={14} /></g>
      </Tarjeta>
      <Tarjeta x={790} y={760} s={pop(f, 57) * 1.0}>
        <rect x={-120} y={20} width={240} height={90} rx={40} fill="#f4f1ea" {...P} strokeWidth={6} />
        <g transform="translate(0,-30) scale(0.42)"><CabezaPersona r={KEVIN} boca="bostezo" cejas="cansado" parpado={0.6} ojeras={1} /></g>
      </Tarjeta>
      <Tarjeta x={540} y={1260} s={pop(f, 82) * 1.0}>
        <rect x={-90} y={-40} width={140} height={20} rx={8} fill="#6a4a3a" {...P} strokeWidth={5} />
        <rect x={-90} y={-150} width={24} height={240} rx={8} fill="#6a4a3a" {...P} strokeWidth={5} />
        <rect x={30} y={-30} width={20} height={120} rx={8} fill="#6a4a3a" {...P} strokeWidth={5} />
        <rect x={-80} y={-30} width={20} height={120} rx={8} fill="#6a4a3a" {...P} strokeWidth={5} />
        <g transform="translate(90,-80)"><circle r={46} fill="#fff" {...P} strokeWidth={5} /><line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={5} transform={`rotate(${f * 12})`} /><line x1={0} y1={0} x2={20} y2={0} stroke={INK} strokeWidth={6} /></g>
      </Tarjeta>
    </Stage>
  );
};

const P23: React.FC = () => { // Por eso funciona el truco de la abuela:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 63], [1.0, 1.08])}>
        <Sala piso={1500}>
          <Sillon x={700} y={1060} w={620} c="#3f7f8a" />
          <Persona r={KEVIN} x={760} y={1060} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} {...pose('reposo', f)} />
          <Persona r={ROSA} x={300} y={1020} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] }} {...pose('señala', f)} />
          <rect x={-400} y={1420} width={1880} height={600} fill="#5a3424" />
        </Sala>
      </Cam>
      {f > 20 && <g transform={`translate(330,560) scale(${pop(f, 20)})`}>
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 70} y1={Math.sin(i * 0.785) * 70} x2={Math.cos(i * 0.785) * 100} y2={Math.sin(i * 0.785) * 100} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
        <circle r={54} fill="#ffe66a" {...P} /><rect x={-22} y={46} width={44} height={34} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
      </g>}
    </Stage>
  );
};

const P24: React.FC = () => { // levántate despacio, en dos tiempos.
  const f = useCurrentFrame();
  const sienta = ip(f, [6, 26], [0, 1]);
  const para = ip(f, [46, 66], [0, 1]);
  const rot = -80 * (1 - sienta);
  const py = 1320 + 40 * sienta + 77 * para;
  const px = 860 - 320 * sienta;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1050} s={1.0}>
        <KevinSala rot={rot} px={px} py={py} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.6, 0] }} brazos={para > 0.9 ? pose('pulgar', f) : pose('reposo', f)}
          extra={<Persona r={ROSA} x={170} y={1020} s={0.7} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} {...pose('ok', f)} />} />
      </Cam>
      <Cifra x={300} y={640} texto="1" s={0.6 * pop(f, 8)} o={f < 48 ? 1 : 0.4} />
      <Cifra x={780} y={640} texto="2" s={0.6 * pop(f, 48)} o={f > 46 ? 1 : 0} />
    </Stage>
  );
};

const P25: React.FC = () => { // No es que te falte algo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.15}>
        <KevinSala rot={0} px={540} py={1437} caja pizza={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} brazos={pose('encoge', f)} />
      </Cam>
      {f > 8 && <g transform={`translate(800,620) scale(${pop(f, 8) * 0.9})`}><Bateria x={0} y={0} s={0.5} nivel={1} /></g>}
    </Stage>
  );
};

const P26: React.FC = () => { // es tu sangre llegando tarde
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      {/* camino-vaso */}
      <path d="M-100,1300 Q540,1150 1180,1300 L1180,1480 Q540,1330 -100,1480 Z" fill="#a8202a" {...P} />
      <path d="M-100,1300 Q540,1150 1180,1300" fill="none" stroke="#ff8a90" strokeWidth={10} opacity={0.6} />
      {[0, 1, 2].map((i) => <GotaCorre key={i} x={ip(f, [0, 46], [-150 - i * 170, 700 - i * 170])} y={1270 - i * 4} s={0.95} seed={i} />)}
      <g transform="translate(540,720)"><circle r={130 * pop(f, 0)} fill="#fff6e6" {...P} strokeWidth={10} />
        <line x1={0} y1={0} x2={0} y2={-90} stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 8})`} />
        <line x1={0} y1={0} x2={60} y2={0} stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle r={14} fill={INK} /></g>
    </LaminaDoc>
  );
};

const P27: React.FC = () => { // a la cita con tu cerebro. (+ remate)
  const f = useCurrentFrame();
  if (f < 46) {
    return (
      <LaminaDoc tono="noche">
        <rect x={640} y={760} width={300} height={600} rx={20} fill="#8a5a3a" {...P} />
        <circle cx={900} cy={1080} r={16} fill="#ffd23f" {...P} strokeWidth={4} />
        <g transform="translate(500,1060) scale(0.95)"><Cerebro ojos="enojo" boca="plana" patas={0.6} /></g>
        {[0, 1, 2].map((i) => <GotaCorre key={i} x={ip(f, [0, 36], [-120 - i * 150, 220 - i * 150])} y={1440} s={0.8} seed={i} />)}
        <g transform="translate(320,720)"><circle r={70} fill="#fff6e6" {...P} /><line x1={0} y1={0} x2={0} y2={-50} stroke={INK} strokeWidth={8} transform={`rotate(${f * 10})`} /><circle r={8} fill={INK} /></g>
      </LaminaDoc>
    );
  }
  const g = f - 46;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(g, [0, 52], [1000, 920])} s={ip(g, [0, 52], [1.1, 1.5])}>
        <KevinSala rot={0} px={540} py={1437} caja pizza={1} cabeza={g > 30 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'mastica', cejas: 'arriba' }}
          brazos={pose('pulgar', g)} />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [53, P2, 'fundido'], [111, P3, 'destello'], [156, P4, 'barrido'], [257, P5, 'barrido'], [293, P6, 'zoom'], [351, P7, 'empuje'],
  [416, P8, 'empuje'], [474, P9, 'barrido'], [548, P10, 'zoom'], [598, P11, 'fundido'], [694, P12, 'destello'], [773, P13, 'zoom'],
  [834, P14, 'iris'], [900, P15, 'zoom'], [953, P16, 'destello'], [1006, P17, 'barrido'], [1062, P18, 'zoom'], [1114, P19, 'iris'],
  [1163, P20, 'fundido'], [1203, P21, 'barrido'], [1325, P22, 'destello'], [1460, P23, 'barrido'], [1523, P24, 'fundido'], [1607, P25, 'destello'],
  [1652, P26, 'barrido'], [1698, P27, 'iris'],
];
const CLAVES = ['mareas?', 'apagando.', 'gravedad', 'golpe,', 'litro', 'piernas.', 'cabeza', 'ojos:', 'oscurece', 'estrellitas', 'interruptor', 'sensores', 'cuello',
  'instante', 'emergencia:', 'rápido;', 'apriétense.', 'treinta', 'normaliza', 'señal.', 'deshidratado,', 'abuela:', 'despacio,', 'falte', 'tarde', 'cerebro.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
