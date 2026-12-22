/**
 * ¿Por qué se te tapan los oídos en el avión? (2026-12-22, tarea diaria; tema de temporada: vacaciones de diciembre).
 * Protagonista: Diego. Secundarios: Doña Chela (la vecina que bosteza), Mariana con bebé y el Dr. Ramiro.
 * Ciencia: al descender sube la presión de la cabina y el tímpano se estira hacia adentro (PMC4298289); la trompa de Eustaquio está
 * cerrada en reposo y se abre un instante al tragar o bostezar, sobre todo por el tensor del velo del paladar (StatPearls NBK482338/NBK532284);
 * chicle, dulce, tragar, no dormirse en el descenso, congestión = más bloqueo (Mayo Clinic, ENT Health).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Playa, CalleNavidad } from '../../lib/Invierno';
import { Aula, Balanza, RayoDolor } from '../../lib/Escenas2';
import { Corazones } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala } from '../../lib/Anatomia';
import { Ejes, Etiq } from '../../lib/Ciencia';
import { CalendarioPared } from '../../lib/Lugares';
import { OidoCorte, Airito, rutaTrompa, TimpanoFrente, TrompaCerca, CabezaOidoNariz, Cielo, Avion, Nube, Cabina, Aeropuerto } from '../../lib/Oido';
import tiempos from './tiempos.json';

export const TOTAL = 2018;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const DIEGO: Rasgos = REPARTO.diego, CHELA: Rasgos = REPARTO.chela, RAMIRO: Rasgos = REPARTO.ramiro, MARIANA: Rasgos = REPARTO.mariana;
const DIEGO_PLAYA: Rasgos = { ...DIEGO, ropa: 'playera', color: '#ff7a4a', colorS: '#e05a2a', color2: '#ffd23f', manga: 'corta', lentes: true, lentesForma: 'sol', extras: ['collar'] };
const DIEGO_FRIO: Rasgos = { ...DIEGO, ropa: 'navideno', color: '#c8303a', colorS: '#a01e28', color2: '#fff', manga: 'larga', cachete: '#ff6a6a' };
const BEBE: Rasgos = { nombre: 'Bebe', piel: '#8a5636', pielS: '#6a3e24', cachete: '#d05a62', peinado: 'rizos', pelo: '#1d1416', peloBrillo: '#4a3236', ropa: 'playera', color: '#ffd23f', colorS: '#e0a820', manga: 'corta', cara: [128, 124], iris: '#3a2214' };
const AMARILLO = '#ffd23f';
type Br = { e: [number, number]; m: [number, number]; mano?: any; rot?: number };
const manosOidos: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-290, 60], m: [-190, -190], mano: 'abierta', rot: 30 }, brazoD: { e: [290, 60], m: [190, -190], mano: 'abierta', rot: -30 } };
const reposo: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-220, 210], m: [-70, 300], mano: 'puño' }, brazoD: { e: [220, 210], m: [70, 300], mano: 'puño' } };

// =============== utilería ===============
const Flecha: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = AMARILLO }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-70,-18 L20,-18 L20,-48 L80,0 L20,48 L20,18 L-70,18 Z" fill={c} {...P} /></g>
);
const Tarj: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={-190} width={380} height={380} rx={48} fill="#000" opacity={0.25} transform="translate(10,14)" />
    <rect x={-190} y={-190} width={380} height={380} rx={48} fill={c} {...P} strokeWidth={8} /><rect x={-166} y={-172} width={332} height={24} rx={12} fill="#fff" opacity={0.6} />{children}
  </g>
);
const Chicle: React.FC = () => (
  <g>
    <g transform="rotate(-14)"><rect x={-110} y={-20} width={220} height={70} rx={10} fill="#ff7ab8" {...P} /><rect x={-110} y={-20} width={90} height={70} rx={10} fill="#dfe6ee" {...P} strokeWidth={4} /><path d="M-90,-10 L-90,40 M-66,-10 L-66,40 M-42,-10 L-42,40" stroke="#b0bcc8" strokeWidth={5} /></g>
    <circle cx={50} cy={-60} r={58} fill="#ff9acc" {...P} /><ellipse cx={30} cy={-82} rx={16} ry={9} fill="#fff" opacity={0.8} /><g transform="translate(50,-54)"><Ojitos sep={18} r={11} tipo="feliz" piel="#ff9acc" /><Boquita y={22} w={11} /></g>
  </g>
);
const Dulce: React.FC = () => (
  <g>
    {[-1, 1].map((k) => <path key={k} d={`M${k * 70},0 L${k * 150},-60 L${k * 130},0 L${k * 150},60 Z`} fill="#ffd23f" {...P} />)}
    <circle r={84} fill="#ff4a5a" {...P} /><path d="M-60,-58 Q0,0 -40,74 M0,-84 Q50,0 14,82 M58,-60 Q90,0 60,58" fill="none" stroke="#fff" strokeWidth={14} opacity={0.75} />
    <ellipse cx={-34} cy={-46} rx={18} ry={10} fill="#fff" opacity={0.8} /><Ojitos y={0} sep={26} r={16} tipo="feliz" piel="#ff4a5a" /><Boquita y={34} w={14} />
  </g>
);
const VasoAgua: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M-76,-110 L76,-110 L58,120 L-58,120 Z" fill="#e8f8ff" {...P} /><path d={`M-70,-44 Q-30,${-60 + Math.sin(f / 5) * 8} 0,-44 T70,-44 L58,116 L-58,116 Z`} fill="#4ab4f4" />
      <path d="M-58,-90 L-46,90" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} /><path d="M-76,-110 L76,-110 L58,120 L-58,120 Z" fill="none" {...P} />
      <line x1={20} y1={60} x2={60} y2={-170} stroke="#ff5a7a" strokeWidth={14} strokeLinecap="round" /><Ojitos y={14} sep={24} r={15} tipo="feliz" piel="#4ab4f4" /><Boquita y={48} w={13} />
    </g>
  );
};
/** Paracaídas con carga */
const Paracaidas: React.FC<{ x: number; y: number; s: number; c: string; seed?: number; children: React.ReactNode }> = ({ x, y, s, c, seed = 0, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${Math.sin(f / 9 + seed) * 7},0,-300) scale(${s})`}>
      {[-190, -70, 70, 190].map((dx) => <line key={dx} x1={dx} y1={-300} x2={dx * 0.3} y2={-110} stroke={INK} strokeWidth={5} />)}
      <path d="M-200,-290 Q-190,-480 0,-484 Q190,-480 200,-290 Q160,-322 130,-290 Q70,-326 0,-290 Q-70,-326 -130,-290 Q-160,-322 -200,-290 Z" fill={c} {...P} />
      <path d="M-70,-306 Q-60,-440 0,-484 Q60,-440 70,-306 Q34,-312 0,-290 Q-34,-312 -70,-306 Z" fill="#fff" opacity={0.75} />
      {children}
    </g>
  );
};
const Bebe: React.FC<{ x: number; y: number; s?: number; boca?: any; llora?: boolean; bibe?: boolean }> = ({ x, y, s = 1, boca = 'sonrisa', llora = false, bibe = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${Math.sin(f / (llora ? 3 : 14)) * (llora ? 5 : 3)}) scale(${s})`}>
      <ellipse cx={0} cy={110} rx={96} ry={114} fill="#7ed957" {...P} /><path d="M-80,60 Q0,140 80,60" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />
      <path d="M-92,30 Q-100,-60 0,-70 Q100,-60 92,30 Q60,0 0,-4 Q-60,0 -92,30 Z" fill="#c8f4b0" {...P} strokeWidth={5} />
      <g transform="translate(0,-4) scale(0.56)"><CabezaPersona r={BEBE} boca={boca} cejas={llora ? 'preocupado' : 'arriba'} dormido={bibe} /></g>
      {llora && [-1, 1].map((k) => <Gota key={k} x={k * 70} y={-20 + ((f * 4 + k * 10) % 60)} s={0.9} />)}
      {bibe && <g transform="translate(46,60) rotate(-46)"><rect x={-14} y={-24} width={28} height={30} rx={8} fill="#ffb0a0" {...P} strokeWidth={4} /><rect x={-32} y={2} width={64} height={22} rx={8} fill="#ff7ab8" {...P} strokeWidth={4} /><rect x={-36} y={22} width={72} height={120} rx={16} fill="#eef8ff" {...P} strokeWidth={5} /><rect x={-30} y={60 + Math.min(40, f)} width={60} height={76 - Math.min(40, f)} rx={10} fill="#fff" stroke="#c8d8e8" strokeWidth={3} /></g>}
    </g>
  );
};
/** Ondas sonoras hacia la derecha */
const Onda: React.FC<{ x: number; y: number; n?: number; h?: number; o?: number; c?: string }> = ({ x, y, n = 3, h = 80, o = 1, c = AMARILLO }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: n }).map((_, k) => { const u = (f * 0.04 + k / n) % 1; const X = x + u * 190; return <g key={k} opacity={1 - u * 0.7}>
    <path d={`M${X},${y - h} q46,${h} 0,${2 * h}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${X},${y - h} q46,${h} 0,${2 * h}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" /></g>; })}</g>;
};
/** Grupo de airitos fuera (canal) y dentro (oído medio) empujando el tímpano */
const Fuera: React.FC<{ n: number; h?: number; f0?: number; ojos?: any }> = ({ n, h = 0, ojos = 'enojo' }) => (
  <g>{[[368, 1000], [356, 916], [362, 1088], [262, 960], [262, 1050], [166, 920], [166, 1010], [160, 1086]].slice(0, n).map(([x, y], i) => <Airito key={i} x={x + h} y={y} s={0.8} empuja={1} ojos={ojos} boca={i % 2 ? 'grande' : 'plana'} seed={i} />)}</g>
);
const Dentro: React.FC<{ n: number; h?: number; ojos?: any; boca?: any; empuja?: any }> = ({ n, h = 0, ojos = 'feliz', boca = 'sonrisa', empuja = -1 }) => (
  <g>{[[590, 1050], [560, 1120], [700, 1070], [640, 1120], [720, 900]].slice(0, n).map(([x, y], i) => <Airito key={i} x={x + h * 0.6} y={y} s={0.66} c="#9af0b0" empuja={empuja} ojos={ojos} boca={boca} seed={i + 4} />)}</g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué se te tapan los oídos en el avión?  (zoom extremo al oído)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [50, 77], [540, 712])} cy={ip(f, [0, 50, 77], [960, 900, 815])} s={f < 50 ? ip(f, [0, 50], [1.05, 1.3]) : ip(f, [50, 77], [1.3, 8], (t) => t * t)}>
        <Cabina asientos={[540, 60, 1020]} baja={1}>
          <Persona r={DIEGO} x={540 + Math.sin(f * 1.4) * 3} y={1010} s={0.95} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [Math.sin(f / 9), -0.3], sudor: 1 }} {...manosOidos} />
        </Cabina>
      </Cam>
      <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [70, 77], [0, 0.9])} />
    </Stage>
  );
};
const P2: React.FC = () => { // Porque el aire está empujando tu tímpano
  const f = useCurrentFrame();
  const h = ip(f, [0, 60], [0, 0.45]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={ip(f, [0, 60], [440, 470])} cy={1000} s={ip(f, [0, 14, 60], [2.2, 1.12, 1.25])}>
        <OidoCorte hunde={h} cara="susto" caraBoca="o" resalta="timpano"><Fuera n={8} h={h * 60} /></OidoCorte>
      </Cam>
      {f > 0 && <Impacto x={510} y={960} t={f / 13} r={320} c="#fff6a0" />}
      <Callout x={530} y={960} tx={640} ty={560} t="Tímpano" o={lin(f, [20, 28], [0, 1])} s={1.15} />
    </LaminaDoc>
  );
};
const P3: React.FC = () => { // hacia adentro.
  const f = useCurrentFrame();
  const h = ip(f, [0, 10], [0.45, 1]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={500} cy={1000} s={ip(f, [0, 30], [1.8, 2.1])}>
        <OidoCorte hunde={h} cara="susto" caraBoca="o" dolor={0.5}><Fuera n={5} h={h * 60} /></OidoCorte>
      </Cam>
      <Flecha x={250} y={1420} s={1.4 + 0.1 * Math.sin(f / 2)} />
    </LaminaDoc>
  );
};
const P4: React.FC = () => { // Vas feliz de vacaciones,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 50], [1.0, 1.1])}>
        <Playa horizonte={1100}>
          <Persona r={DIEGO_PLAYA} x={540} y={1010} s={0.95} mov={salto(f, 9, 45)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} />
          <ellipse cx={540} cy={1560} rx={260} ry={60} fill="#e8c070" {...P} />
          <path d="M200,1560 Q260,1360 400,1352 Q540,1310 690,1352 Q830,1370 880,1560 Z" fill="#f4d48a" {...P} />
        </Playa>
      </Cam>
    </Stage>
  );
};
const P5: React.FC = () => { // el avión empieza a bajar…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cielo vel={9} sube={5}>
        <path d={Array.from({ length: 18 }).map((_, i) => `${i ? 'L' : 'M'}${-100 + i * 40},${640 + i * i * 1.4}`).join(' ')} fill="none" stroke="#fff" strokeWidth={12} strokeDasharray="30 26" opacity={0.7} transform={`translate(${ip(f, [0, 56], [-200, 0])},0)`} />
        <Avion x={ip(f, [0, 56], [330, 620])} y={ip(f, [0, 56], [820, 1180])} s={1.05} r={ip(f, [0, 20], [0, 18])} ojos="susto" boca="o" />
      </Cielo>
      <Flecha x={900} y={760 + Math.sin(f / 4) * 20} r={90} s={1.3 * pop(f, 6)} />
    </Stage>
  );
};
const P6: React.FC = () => { // y de pronto escuchas
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={880} s={ip(f, [0, 33], [1.2, 1.5])}>
        <Cabina asientos={[540, 60, 1020]} baja={1}>
          <Persona r={DIEGO} x={540} y={1010} s={0.95} mov={susto(f, 3)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={reposo.brazoI} brazoD={{ e: [290, 60], m: [205, -160], mano: 'señala', rot: -40 }} />
        </Cabina>
      </Cam>
    </Stage>
  );
};
const Pez: React.FC<{ x: number; y: number; s?: number; c: string; flip?: boolean }> = ({ x, y, s = 1, c, flip }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y + Math.sin(f / 7 + x) * 10}) scale(${flip ? -s : s},${s})`}><path d={`M-60,0 L-120,${-40 + Math.sin(f / 3) * 10} L-120,${40 + Math.sin(f / 3) * 10} Z`} fill={c} {...P} /><ellipse rx={80} ry={50} fill={c} {...P} /><path d="M-10,-40 Q-30,0 -10,40 M20,-46 Q0,0 20,46" fill="none" stroke="#fff" strokeWidth={10} opacity={0.7} /><circle cx={46} cy={-10} r={15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={50} cy={-10} r={7} fill={INK} /></g>;
};
const P7: React.FC = () => { // como debajo del agua.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#1a9ac8', '#04304a']} bokeh={false}>
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${100 + k * 280},-20 L${240 + k * 280 + Math.sin(f / 20 + k) * 30},1900 L${20 + k * 280},1900 Z`} fill="#fff" opacity={0.07} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={'a' + k} d={`M${60 + k * 165},1920 q${Math.sin(f / 12 + k) * 40},-160 0,-${240 + (k % 3) * 90}`} fill="none" stroke={k % 2 ? '#2fa85a' : '#e0509a'} strokeWidth={34} strokeLinecap="round" />)}
      <path d="M-20,1920 L-20,1690 Q280,1620 560,1680 Q840,1730 1100,1660 L1100,1920 Z" fill="#e8c884" {...P} />
      <Pez x={ip(f, [0, 60], [-60, 300], (t) => t)} y={680} c="#ff9a3c" /><Pez x={ip(f, [0, 60], [1150, 830], (t) => t)} y={1420} c="#ffd23f" flip s={0.9} />
      <Cam cx={540} cy={1000} s={ip(f, [0, 50], [1.0, 1.1])}>
        <Persona r={DIEGO} x={540} y={1150 + Math.sin(f / 10) * 16} s={1.0} inclina={Math.sin(f / 12) * 6} cabeza={{ boca: 'mastica', mejillasLlenas: 1, cejas: 'arriba', mira: [Math.sin(f / 10), 0.2] }} brazoI={{ e: [-280, 90], m: [-360, -40 + Math.sin(f / 6) * 40], mano: 'abierta', rot: -30 }} brazoD={{ e: [280, 90], m: [360, -40 - Math.sin(f / 6) * 40], mano: 'abierta', rot: 30 }} />
      </Cam>
      <path d="M-20,1920 L-20,1660 Q200,1560 420,1530 Q620,1510 760,1550 Q940,1610 1100,1600 L1100,1920 Z" fill="#e8c884" {...P} />
      {[180, 860, 960].map((x, k) => <path key={'d' + x} d={`M${x},1640 q${Math.sin(f / 12 + k) * 40},-140 0,-${220 + k * 50}`} fill="none" stroke={k % 2 ? '#2fa85a' : '#ff7ab8'} strokeWidth={34} strokeLinecap="round" />)}
      {Array.from({ length: 14 }).map((_, i) => <g key={i} transform={`translate(${(i % 2 ? 770 : 200) + rnd(i) * 120 + Math.sin(f / 8 + i) * 14},${1000 - ((f * (5 + rnd(i + 2) * 4) + rnd(i + 5) * 600) % 560)})`}><circle r={8 + rnd(i + 1) * 20} fill="#cff4ff" opacity={0.6} stroke="#fff" strokeWidth={4} /></g>)}
    </Stage>
  );
};
const P8: React.FC = () => { // Detrás de tu tímpano hay un cuartito
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={ip(f, [0, 50], [300, 600])} cy={1000} s={ip(f, [0, 50], [1.05, 1.5])}>
        <OidoCorte resalta={f > 24 ? 'medio' : 'timpano'} cara="feliz" />
      </Cam>
      <Callout x={600} y={1090} tx={640} ty={1560} t="Oído medio" o={lin(f, [30, 38], [0, 1])} s={1.15} />
      <Callout x={490} y={790} tx={450} ty={560} t="Huesecillos" o={lin(f, [40, 48], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};
const P9: React.FC = () => { // lleno de aire. (el cuartito, literal)
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c84a6a', '#3a0a1e']} bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 34], [0.98, 1.06])}>
        <path d="M100,560 L980,560 L980,1480 L100,1480 Z" fill="#ff9ab0" {...P} strokeWidth={10} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={150 + i * 110} y={565} width={50} height={910} fill="#ff8aa4" />)}
        <path d="M100,1480 L980,1480 L1080,1640 L0,1640 Z" fill="#a83a58" {...P} />
        {/* tímpano = pared redonda */}
        <ellipse cx={150} cy={1030} rx={80} ry={270} fill="#ffe4ea" {...P} strokeWidth={9} /><ellipse cx={138} cy={1030} rx={52} ry={226} fill="#fff4f6" stroke="#e09aac" strokeWidth={5} />
        <g transform="translate(142,1030) scale(0.7,1)"><Ojitos y={-20} sep={34} r={22} tipo="feliz" piel="#fff" /><Boquita y={34} w={18} /></g>
        {/* lámpara, cuadro con caracol, puertita (trompa) */}
        <line x1={540} y1={560} x2={540} y2={660} stroke={INK} strokeWidth={8} /><path d="M470,730 L610,730 L580,656 L500,656 Z" fill={AMARILLO} {...P} /><circle cx={540} cy={750} r={150} fill="#fff6a0" opacity={0.2} />
        <rect x={650} y={760} width={190} height={170} rx={10} fill="#fff7ea" {...P} strokeWidth={10} /><path d="M745,900 a52,52 0 1 1 50,-52 a36,36 0 1 1 -36,-36 a20,20 0 1 1 -16,26" fill="none" stroke="#b070d8" strokeWidth={13} strokeLinecap="round" />
        <path d="M800,1480 L800,1190 Q800,1110 870,1110 Q940,1110 940,1190 L940,1480 Z" fill="#8a5a3a" {...P} strokeWidth={8} /><circle cx={824} cy={1320} r={11} fill={AMARILLO} {...P} strokeWidth={4} />
        {[[330, 1240, 1.5], [540, 1010, 1.25], [650, 1330, 1.6], [420, 900, 1.05], [470, 1410, 1.1], [720, 1090, 1.0]].map(([x, y, s], i) => <Airito key={i} x={x + Math.sin(f / 9 + i) * 22} y={y + Math.cos(f / 8 + i) * 18} s={s * pop(f, i * 2)} c="#9af0b0" seed={i} boca={i % 2 ? 'grande' : 'sonrisa'} />)}
      </Cam>
    </Stage>
  );
};
const P10: React.FC = () => { // Para que vibre bien,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1040} s={ip(f, [0, 32], [0.95, 1.08])}>
        <TimpanoFrente x={540} y={1060} s={1.15} vibra={1.6} />
        {[0, 1, 2].map((k) => { const u = (f * 0.05 + k / 3) % 1; return <circle key={k} cx={540} cy={1060} r={420 + u * 240} fill="none" stroke={AMARILLO} strokeWidth={12} opacity={0.8 * (1 - u)} />; })}
      </Cam>
      <Callout x={480} y={900} tx={330} ty={590} t="Martillo" o={lin(f, [4, 10], [0, 1])} s={1.05} />
      <Escala texto="≈ 1 cm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};
const P11: React.FC = () => { // el aire de adentro y el de afuera
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={470} cy={1000} s={ip(f, [0, 52], [1.55, 1.7])}>
        <OidoCorte hunde={0} cara="feliz" resalta="timpano"><Fuera n={4} ojos="feliz" /><Dentro n={4} /></OidoCorte>
      </Cam>
      <Callout x={640} y={1090} tx={680} ty={1540} t="Adentro" o={lin(f, [2, 8], [0, 1])} s={1.2} />
      <Callout x={280} y={1080} tx={310} ty={600} t="Afuera" o={lin(f, [30, 36], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};
const P12: React.FC = () => { // deben empujar igual.
  const f = useCurrentFrame();
  const inc = Math.exp(-f / 9) * Math.cos(f / 3) * 0.9;
  return (
    <LaminaDoc tono="ambar">
      <Balanza x={540} y={1020} s={1.25} inclina={inc} izq={<g transform="translate(0,0)"><Airito x={-52} y={-32} s={0.95} seed={1} /><Airito x={52} y={-32} s={0.95} seed={2} /><Airito x={0} y={-112} s={0.95} seed={3} /></g>}
        der={<g transform="translate(0,0)"><Airito x={-52} y={-32} s={0.95} c="#9af0b0" seed={4} /><Airito x={52} y={-32} s={0.95} c="#9af0b0" seed={5} /><Airito x={0} y={-112} s={0.95} c="#9af0b0" seed={6} /></g>} />
      <Palomita x={540} y={720} s={1.9 * pop(f, 14)} />
    </LaminaDoc>
  );
};
const P13: React.FC = () => { // Pero al bajar,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cielo vel={6} sube={16} tarde>
        <Avion x={540} y={ip(f, [0, 27], [840, 1120])} s={1.2} r={26} ojos="susto" boca="grande" />
        {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={160 + k * 190} x2={160 + k * 190} y1={560 + ((f * 34 + k * 170) % 900)} y2={680 + ((f * 34 + k * 170) % 900)} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}
      </Cielo>
    </Stage>
  );
};
const P14: React.FC = () => { // la presión de la cabina sube rápido. (gráfica)
  const f = useCurrentFrame();
  const x0 = 190, y0 = 1420, w = 720, h = 640;
  const t = ip(f, [4, 60], [0, 1], (u) => u);
  const cab = (u: number) => 0.3 + 0.62 * (u < 0.3 ? 0 : Math.min(1, (u - 0.3) / 0.6));
  const oid = (u: number) => 0.3 + 0.12 * (u < 0.42 ? 0 : (u - 0.42) / 0.58);
  const cam = (fn: (u: number) => number) => Array.from({ length: Math.max(2, Math.round(t * 60)) }).map((_, i) => `${i ? 'L' : 'M'}${x0 + (i / 60) * w},${y0 - fn(i / 60) * h}`).join(' ');
  return (
    <LaminaDoc tono="noche">
      <rect x={60} y={560} width={960} height={1020} rx={44} fill="#000" opacity={0.3} transform="translate(12,18)" /><rect x={60} y={560} width={960} height={1020} rx={44} fill="#fffaf0" {...P} strokeWidth={8} />
      <Ejes x={x0} y={y0} w={w} h={h} xl="descenso" yl="presión" />
      {t > 0.5 && <path d={`${cam(cab)} L${x0 + t * w},${y0 - oid(t) * h} L${x0 + 0.3 * w},${y0 - 0.3 * h} Z`} fill="#ff5a5a" opacity={0.18} />}
      <path d={cam(oid)} fill="none" stroke="#2fb85a" strokeWidth={13} strokeLinecap="round" /><path d={cam(cab)} fill="none" stroke="#2f8ae0" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
      <Airito x={x0 + t * w} y={y0 - cab(t) * h} s={0.9} ojos="susto" boca="grande" /><Airito x={x0 + t * w} y={y0 - oid(t) * h} s={0.7} c="#9af0b0" ojos="normal" boca="o" />
      <Etiq x={330} y={1170} t="Cabina" c="#2f8ae0" s={1.3} o={lin(f, [6, 12], [0, 1])} /><Etiq x={700} y={1330} t="Tu oído" c="#2fa050" s={1.3} o={lin(f, [16, 22], [0, 1])} />
      <g transform={`translate(${x0 + t * w - 60},640)`}><Avion x={0} y={0} s={0.24} r={20} /></g>
    </LaminaDoc>
  );
};
const P15: React.FC = () => { // Afuera empujan más que adentro,
  const f = useCurrentFrame();
  const h = ip(f, [6, 54], [0.1, 0.7]);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={440} cy={1000} s={1.45}>
        <OidoCorte hunde={h} cara="susto" caraBoca="triste" resalta="timpano"><Fuera n={Math.min(8, 3 + Math.floor(f / 7))} h={h * 60} /><Dentro n={2} h={h * 60} ojos="susto" boca="triste" /></OidoCorte>
      </Cam>
      <g transform={`translate(230,640) scale(${pop(f, 4)})`}><Flecha x={0} y={0} s={1.7} c="#3f9fff" /></g>
      <g transform={`translate(780,640) scale(${pop(f, 28)})`}><Flecha x={0} y={0} s={0.8} r={180} c="#7ed957" /></g>
    </LaminaDoc>
  );
};
const P16: React.FC = () => { // y el tímpano se hunde.
  const f = useCurrentFrame();
  const h = ip(f, [14, 26], [0.6, 1.15]);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={510} cy={1000} s={ip(f, [0, 26], [1.45, 2.5])} r={ip(f, [0, 26], [0, -4])}>
        <OidoCorte hunde={h} cara="susto" caraBoca="o" dolor={lin(f, [14, 26], [0, 0.8])}><Fuera n={5} h={h * 60} /></OidoCorte>
      </Cam>
      {f > 22 && <Impacto x={620} y={970} t={(f - 22) / 16} r={280} c="#ff9a9a" />}
    </LaminaDoc>
  );
};
const P17: React.FC = () => { // Por eso duele
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={860} s={ip(f, [0, 24], [1.5, 1.8])}>
        <Cabina asientos={[540]}>
          <Persona r={DIEGO} x={540 + Math.sin(f * 0.8) * 3} y={1010} s={0.95} cabeza={{ boca: 'dientes', cejas: 'enojo', parpado: 0.5, sudor: 1, rubor: 1 }} {...manosOidos} />
        </Cabina>
        <RayoDolor x={300} y={740} s={1} r={-20} /><RayoDolor x={780} y={740} s={1} r={20} />
      </Cam>
    </Stage>
  );
};
const P18: React.FC = () => { // y oyes apagado. (onda grande afuera, chiquita adentro)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={500} cy={1000} s={ip(f, [0, 40], [1.15, 1.25])}>
        <OidoCorte hunde={1} cara="sueño" caraBoca="plana">
          <Onda x={60} y={1000} n={3} h={90} />
          <Onda x={600} y={1090} n={2} h={16} o={0.5} c="#c8ccd8" />
        </OidoCorte>
      </Cam>
      {/* bocina con almohada */}
      <g transform={`translate(790,1440) scale(${pop(f, 3)})`}>
        <path d="M-70,-50 L-10,-50 L70,-120 L70,120 L-10,50 L-70,50 Z" fill="#c8ccd8" {...P} strokeWidth={8} /><path d="M-90,-120 L110,120" stroke={INK} strokeWidth={38} strokeLinecap="round" /><path d="M-90,-120 L110,120" stroke="#ff3a4a" strokeWidth={24} strokeLinecap="round" />
      </g>
    </LaminaDoc>
  );
};
const P19: React.FC = () => { // La salida es un tubito
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={ip(f, [0, 34], [520, 760])} cy={ip(f, [0, 34], [980, 1240])} s={ip(f, [0, 34], [1.1, 1.4])}>
        <OidoCorte hunde={0.9} cara="normal" caraBoca="o" resalta="trompa" />
      </Cam>
      <Flecha x={320} y={1300} r={ip(f, [8, 20], [-60, 0])} s={1.3 * pop(f, 8)} />
    </LaminaDoc>
  );
};
const P20: React.FC = () => { // que conecta el oído con el fondo de la nariz:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1040} s={ip(f, [0, 20, 76], [1.8, 1.0, 1.1])}>
        <CabezaOidoNariz x={500} y={1090} s={2.05} t={ip(f, [18, 70], [1, 0], (u) => u)} />
      </Cam>
      <Callout x={421} y={1034} tx={230} ty={1520} t="Oído" o={lin(f, [16, 22], [0, 1])} s={1.25} />
      <Callout x={790} y={1040} tx={740} ty={1540} t="Nariz" o={lin(f, [50, 56], [0, 1])} s={1.25} />
    </LaminaDoc>
  );
};
const P21: React.FC = () => { // la trompa de Eustaquio. (pizarrón: una trompeta y el tubito)
  const f = useCurrentFrame();
  const tr = (
    <g transform="translate(400,760)">
      <g transform={`rotate(${Math.sin(f / 5) * 5})`}><path d="M-190,-10 L60,-10 Q120,-20 170,-90 L190,90 Q120,30 60,20 L-190,20 Z" fill={AMARILLO} {...P} strokeWidth={7} /><path d="M-120,20 L-120,80 Q-60,110 0,80 L0,20" fill="none" stroke={INK} strokeWidth={26} /><path d="M-120,20 L-120,80 Q-60,110 0,80 L0,20" fill="none" stroke="#e8a820" strokeWidth={14} />
        {[-90, -60, -30].map((x) => <rect key={x} x={x - 9} y={-44} width={18} height={36} rx={6} fill="#fff" {...P} strokeWidth={4} />)}<ellipse cx={184} cy={0} rx={20} ry={92} fill="#8a5a10" {...P} strokeWidth={6} /></g>
      <path d="M-190,240 Q-60,180 40,230 Q120,270 190,210" fill="none" stroke="#fff" strokeWidth={46} strokeLinecap="round" /><path d="M-190,240 Q-60,180 40,230 Q120,270 190,210" fill="none" stroke="#ff9ab0" strokeWidth={34} strokeLinecap="round" /><path d="M-190,240 Q-60,180 40,230 Q120,270 190,210" fill="none" stroke="#7a1a34" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 49], [1.0, 1.08])}>
        <Aula pizarron={tr}>
          <Persona r={RAMIRO} x={790} y={1130} s={0.85} mov={rebote(f, 0.6, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, -0.4] }} brazoI={{ e: [-290, 40], m: [-330, -110], mano: 'señala', rot: -40 }} brazoD={{ e: [250, 190], m: [170, 320], mano: 'puño' }} />
          <rect x={-200} y={1470} width={1500} height={60} fill="#a8774e" {...P} /><rect x={-200} y={1530} width={1500} height={600} fill="#7a5232" {...P} />
        </Aula>
      </Cam>
    </Stage>
  );
};
const P22: React.FC = () => { // El problema: casi siempre está cerrada.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 79], [1.25, 1.0])}>
        <TrompaCerca abre={0} cara={f > 30 ? 'enojo' : 'sueño'} caraBoca="plana">
          {[0, 1, 2].map((k) => <Airito key={k} x={110 + k * 6 + (k % 2) * 50} y={960 + k * 90} s={1} empuja={1} ojos="susto" boca="triste" seed={k} />)}
        </TrompaCerca>
        <g transform={`translate(540,1130) scale(${1.4 * pop(f, 30)})`}><path d="M-50,-20 L-50,-70 Q0,-140 50,-70 L50,-20" fill="none" stroke={INK} strokeWidth={34} /><path d="M-50,-20 L-50,-70 Q0,-140 50,-70 L50,-20" fill="none" stroke="#c8ccd8" strokeWidth={20} /><rect x={-86} y={-30} width={172} height={136} rx={24} fill={AMARILLO} {...P} strokeWidth={8} /><circle cy={24} r={17} fill={INK} /><path d="M-9,26 L9,26 L14,70 L-14,70 Z" fill={INK} /><rect x={-70} y={-18} width={50} height={14} rx={7} fill="#fff" opacity={0.7} /></g>
      </Cam>
      <Callout x={760} y={1180} tx={640} ty={1600} t="Mucosa" o={lin(f, [44, 52], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};
const P23: React.FC = () => { // Se abre un instante
  const f = useCurrentFrame();
  const a = ip(f, [3, 14, 28, 36], [0, 1, 1, 0.3]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={ip(f, [0, 34], [1.0, 1.1])}>
        <TrompaCerca abre={a} musculo={a} cara="feliz" caraBoca="grande">
          {[0, 1, 2, 3, 4].map((k) => <Airito key={k} x={-120 - k * 150 + f * 34} y={1060 + ((k % 3) - 1) * 80 * a} s={1.05} ojos="feliz" boca="grande" seed={k} />)}
        </TrompaCerca>
      </Cam>
      <Callout x={250} y={470} tx={330} ty={640} t="Músculo que la jala" o={lin(f, [6, 12], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};
const Inset: React.FC<{ x: number; y: number; r?: number; s: number; children: React.ReactNode }> = ({ x, y, r = 190, s, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><clipPath id="insetc"><circle r={r} /></clipPath><circle r={r + 14} fill={AMARILLO} {...P} strokeWidth={8} /><g clipPath="url(#insetc)">{children}</g><circle r={r} fill="none" stroke={INK} strokeWidth={8} /></g>
);
const P24: React.FC = () => { // cuando tragas
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Aeropuerto>
          <Persona r={DIEGO} x={400} y={1080} s={0.95} cabeza={{ boca: 'plana', cejas: 'arriba', parpado: 0.6, mira: [0, 0.6] }} brazoI={reposo.brazoI} brazoD={{ e: [250, 190], m: [150, 40], mano: 'puño' }} />
          <g transform="translate(560,1090) scale(0.62)"><VasoAgua /></g>
          <circle cx={400} cy={ip(f, [4, 20], [1040, 1180])} r={26} fill="#4ab4f4" {...P} strokeWidth={5} opacity={0.95} />
        </Aeropuerto>
      </Cam>
      <Inset x={830} y={760} s={pop(f, 0)}><g transform="translate(-216,-424) scale(0.4)"><TrompaCerca abre={ip(f, [4, 14], [0, 1])} cara="feliz" caraBoca="sonrisa" /></g></Inset>
    </Stage>
  );
};
const P25: React.FC = () => { // o bostezas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 31], [960, 900])} s={ip(f, [0, 31], [1.1, 1.4])}>
        <Aeropuerto>
          <Persona r={DIEGO} x={540} y={1080} s={0.95} mov={{ dy: 0, estira: 0.3, pelo: 0 }} cabeza={{ boca: 'bostezo', cejas: 'arriba', dormido: true }} brazoI={{ e: [-290, -40], m: [-250, -270], mano: 'puño' }} brazoD={{ e: [290, -40], m: [250, -270], mano: 'puño' }} />
        </Aeropuerto>
      </Cam>
    </Stage>
  );
};
const P26: React.FC = () => { // Entra aire y…
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={690} cy={1220} s={ip(f, [0, 36], [1.4, 1.3])}>
        <OidoCorte hunde={0.9} abre={1} cara="susto" caraBoca="o" resalta="trompa">
          {Array.from({ length: 7 }).map((_, k) => { const t = f * 0.045 - k * 0.17; if (t < 0 || t > 1) return null; const [x, y] = rutaTrompa(t); return <Airito key={k} x={x} y={y} s={0.74} boca="grande" seed={k} />; })}
          <Dentro n={Math.min(4, Math.floor(f / 8))} h={50} empuja={-1} />
        </OidoCorte>
      </Cam>
      <Flecha x={860} y={1290} r={-125} s={1.2 + 0.1 * Math.sin(f / 2)} />
    </LaminaDoc>
  );
};
const P27: React.FC = () => { // ¡pop! Todo se empareja.
  const f = useCurrentFrame();
  const h = f < 3 ? 1 : Math.exp(-(f - 3) / 5) * Math.cos((f - 3) * 0.9) * 0.9;
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={500} cy={1000} s={ip(f, [0, 8, 50], [2.2, 1.6, 1.3])}>
        <OidoCorte hunde={h} abre={0.5} vibra={f > 26 ? 0.5 : 0} cara="feliz" caraBoca="grande" resalta="timpano"><Fuera n={3} ojos="feliz" /><Dentro n={3} /></OidoCorte>
      </Cam>
      {f > 2 && <Impacto x={520} y={960} t={(f - 2) / 16} r={380} c="#fff" />}{f > 6 && <Impacto x={520} y={960} t={(f - 6) / 18} r={240} c={AMARILLO} />}
      <Palomita x={830} y={640} s={2 * pop(f, 18)} />
    </LaminaDoc>
  );
};
const P28: React.FC = () => { // Así que, al bajar:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cielo vel={7} sube={2} tarde>
        <path d="M-100,1920 L-100,1500 Q300,1430 700,1490 T1200,1470 L1200,1920 Z" fill="#2f9a6a" {...P} /><path d="M-100,1920 L-100,1610 L1200,1560 L1200,1920 Z" fill="#6a7484" {...P} />
        <path d={`M${-200 - (f * 24) % 200},1700 L1300,1650`} stroke="#fff" strokeWidth={18} strokeDasharray="120 80" />
        {[120, 420, 780, 1010].map((x, i) => <g key={x} transform={`translate(${((x - f * 6) % 1200 + 1200) % 1200},${1490 - (i % 2) * 20})`}><path d="M0,0 Q14,-80 4,-150" stroke={INK} strokeWidth={24} fill="none" /><path d="M0,0 Q14,-80 4,-150" stroke="#a8743a" strokeWidth={14} fill="none" />{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`translate(4,-150) rotate(${a})`} d="M0,0 Q44,-26 84,14 Q40,0 0,0 Z" fill="#3fb85a" {...P} strokeWidth={4} />)}</g>)}
        <Avion x={ip(f, [0, 40], [360, 510])} y={ip(f, [0, 40], [900, 1160])} s={1.08} r={9} ruedas={pop(f, 4)} ojos="feliz" boca="grande" />
      </Cielo>
    </Stage>
  );
};
const P29: React.FC = () => { // chicle, un dulce o traguitos de agua. (caen en paracaídas)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cielo vel={2} sube={4}>
        <Paracaidas x={270} y={ip(f, [0, 14], [300, 1010])} s={0.92} c="#ff7ab8" seed={0}><Chicle /></Paracaidas>
        <Paracaidas x={810} y={ip(f, [17, 31], [200, 1090])} s={0.92} c="#ffd23f" seed={2}><Dulce /></Paracaidas>
        <Paracaidas x={540} y={ip(f, [38, 54], [200, 1500])} s={1.0} c="#4ab4f4" seed={4}><VasoAgua /></Paracaidas>
      </Cielo>
    </Stage>
  );
};
const P30: React.FC = () => { // Y mejor despierto,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={870} s={ip(f, [0, 32], [1.08, 1.18])}>
        <Cabina asientos={[540, 60, 1020]}>
          <Persona r={DIEGO} x={540} y={1010} s={0.95} mov={salto(f, 6, 60)} cabeza={{ boca: 'mastica', cejas: 'arriba', mira: [0, 0] }} {...pose('pulgar', f)} />
        </Cabina>
      </Cam>
    </Stage>
  );
};
const P31: React.FC = () => { // porque dormido tragas menos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={470} cy={980} s={ip(f, [0, 56], [1.05, 1.15])}>
        <Cabina asientos={[400, 860]} noche>
          <Persona r={DIEGO} x={400} y={1010} s={0.9} inclina={14 + Math.sin(f / 14) * 3} cabeza={{ boca: 'o', dormido: true }} {...reposo} />
        </Cabina>
        <Zzz x={540} y={700} s={1.3} />
      </Cam>
      <Inset x={830} y={1150} s={pop(f, 10)}><g transform="translate(-216,-424) scale(0.4)"><TrompaCerca abre={0} cara="cerrados" caraBoca="plana" /></g></Inset>
    </Stage>
  );
};
const P32: React.FC = () => { // ¿Llevas bebé?
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Cabina asientos={[540, 60, 1020]}>
          <Persona r={MARIANA} x={540} y={960} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.2, 1], sudor: 1 }} brazoI={{ e: [-240, 220], m: [-110, 330], mano: 'abierta' }} brazoD={{ e: [240, 220], m: [120, 330], mano: 'abierta' }} />
          <Bebe x={550} y={1200} s={1.05} boca="abierta" llora />
        </Cabina>
      </Cam>
    </Stage>
  );
};
const P33: React.FC = () => { // Dale pecho o biberón.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 48], [960, 990])} s={ip(f, [0, 48], [1.12, 1.2])}>
        <Cabina asientos={[540, 60, 1020]}>
          <Persona r={MARIANA} x={540} y={960} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.2, mira: [0.2, 1] }} brazoI={{ e: [-240, 220], m: [-110, 330], mano: 'abierta' }} brazoD={{ e: [250, 220], m: [170, 300], mano: 'puño' }} />
          <Bebe x={550} y={1200} s={1.05} boca="o" bibe />
        </Cabina>
        <Corazones x={720} y={1080} n={4} />
      </Cam>
    </Stage>
  );
};
const P34: React.FC = () => { // ¿Vas con gripa?
  const f = useCurrentFrame();
  const e = f > 14 ? 1 : 0;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={980} s={ip(f, [0, 28], [1.05, 1.2])}>
        <CalleNavidad suelo={1420}>
          <Persona r={DIEGO_FRIO} x={540} y={1060} s={0.98} mov={susto(f, 14)} cabeza={{ boca: e ? 'abierta' : 'ondulada', cejas: 'preocupado', dormido: !!e, rubor: 1 }} brazoI={{ e: [-250, 190], m: [-60, 30], mano: 'puño' }} brazoD={reposo.brazoD} />
          <circle cx={540} cy={886} r={24} fill="#ff4a4a" opacity={0.75} />
          <path d="M440,1090 l70,-34 l50,40 l-30,60 l-80,-10 Z" fill="#fff" {...P} strokeWidth={5} />
          {e > 0 && Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={540 + (rnd(i) - 0.5) * 60 * (f - 12)} cy={940 + rnd(i + 3) * 18 * (f - 12)} r={7 + rnd(i + 5) * 8} fill="#bfefff" stroke={INK} strokeWidth={3} opacity={lin(f, [14, 28], [1, 0.2])} />)}
          <path d="M-300,2000 L-300,1520 Q100,1420 540,1425 Q960,1430 1400,1530 L1400,2000 Z" fill="#fff" {...P} /><path d="M120,1540 Q540,1480 940,1550" fill="none" stroke="#b8cce8" strokeWidth={12} strokeLinecap="round" />
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};
const P35: React.FC = () => { // El tubito se hincha y se atora más.
  const f = useCurrentFrame();
  const hi = ip(f, [2, 30], [0, 1]);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 74], [1.0, 1.15])}>
        <TrompaCerca abre={0.45 - 0.35 * hi} hincha={hi} cara="susto" caraBoca="triste">
          {[0, 1, 2, 3].map((k) => <Airito key={k} x={Math.min(250 - k * 104, -200 - k * 104 + f * 14)} y={1060} s={0.95 - 0.35 * hi} empuja={1} ojos="enojo" boca="triste" seed={k} />)}
          {/* tapón de moco */}
          <g transform={`translate(760,1060) scale(${1 + 0.05 * Math.sin(f / 4)})`} opacity={lin(f, [8, 20], [0, 1])}><path d="M-250,-10 Q-230,-60 -140,-46 Q-60,-70 20,-46 Q130,-64 230,-20 Q250,30 160,44 Q40,64 -60,46 Q-190,64 -250,-10 Z" fill="#b8e04a" {...P} strokeWidth={7} /><ellipse cx={-120} cy={-22} rx={40} ry={9} fill="#fff" opacity={0.6} /><Ojitos x={0} y={-6} sep={26} r={16} tipo="feliz" piel="#b8e04a" /><Boquita y={24} w={14} /></g>
        </TrompaCerca>
      </Cam>
      <Callout x={840} y={1080} tx={700} ty={1610} t="Moco" o={lin(f, [26, 34], [0, 1])} s={1.2} />
      <Callout x={250} y={960} tx={330} ty={560} t="Inflamación" o={lin(f, [18, 26], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};
const Oreja: React.FC<{ c?: string }> = ({ c = '#e0a878' }) => (
  <g><path d="M30,-130 Q-90,-150 -100,-30 Q-100,50 -40,90 Q-10,150 40,120 Q80,90 50,40 Q100,-20 90,-70 Q80,-126 30,-130 Z" fill={c} {...P} /><path d="M30,-90 Q-50,-100 -56,-20 Q-54,30 -10,50 M20,-50 Q-16,-46 -8,0 Q10,20 30,0" fill="none" stroke="#9a5a34" strokeWidth={12} strokeLinecap="round" /></g>
);
const P36: React.FC = () => { // Si duele mucho, sale líquido o sigues tapado por días,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8a2a3a', '#1e0810']}>
      <Tarj x={290} y={790} s={pop(f, 2)}><g transform="translate(-20,10)"><Oreja c="#ff8a7a" /></g><RayoDolor x={110} y={-70} s={0.95} /></Tarj>
      <Tarj x={790} y={790} s={pop(f, 32)} c="#e0f4ff"><g transform="translate(-10,-10)"><Oreja /></g>{[0, 1, 2].map((k) => <Gota key={k} x={-10 + (k % 2) * 16} y={20 + ((f * 3 + k * 44) % 132)} s={1.3} />)}</Tarj>
      <Tarj x={540} y={1330} s={pop(f, 57)} c="#fff0dc"><CalendarioPared x={0} y={10} s={0.68} cara mira={Math.sin(f / 6)} /></Tarj>
    </Stage>
  );
};
const P37: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={DIEGO} x={ip(f, [0, 12], [140, 310])} y={1050} s={0.88} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} {...reposo} />
          <Persona r={RAMIRO} x={780} y={1010} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-280, 60], m: [-330, -120], mano: 'puño' }} brazoD={{ e: [250, 200], m: [170, 330], mano: 'puño' }} />
          <g transform="translate(488,900) rotate(-8)"><rect x={-14} y={-10} width={36} height={110} rx={12} fill="#2a2a36" {...P} /><path d="M20,-40 L-50,-22 L-50,-8 L20,10 Z" fill="#c8ccd8" {...P} strokeWidth={5} /><path d="M-54,-15 L-130,-40 L-130,10 Z" fill="#fff6a0" opacity={0.6} /></g>
          <rect x={-200} y={1440} width={1500} height={600} fill="#2a6a60" {...P} /><rect x={-200} y={1420} width={1500} height={40} fill="#f4f6f8" {...P} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};
const P38: React.FC = () => { // Y si tu vecino bosteza en el aterrizaje…
  const f = useCurrentFrame();
  const b = f > 18;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 40], [540, 570])} cy={940} s={ip(f, [0, 40], [1.0, 1.08])}>
        <Cabina asientos={[300, 780]} baja={1}>
          <Persona r={DIEGO} x={300} y={1040} s={0.86} cabeza={{ boca: 'plana', cejas: 'normal', mira: [1, 0] }} {...reposo} />
          <Persona r={CHELA} x={780} y={1040} s={0.86} mov={{ dy: 0, estira: b ? 0.25 : 0, pelo: 0 }} cabeza={b ? { boca: 'bostezo', cejas: 'arriba', dormido: true } : { boca: 'plana', cejas: 'cansado', parpado: 0.4 }} brazoI={reposo.brazoI} brazoD={b ? { e: [260, 60], m: [110, -60], mano: 'abierta' } : reposo.brazoD} />
        </Cabina>
      </Cam>
    </Stage>
  );
};
const P39: React.FC = () => { // no está aburrido:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={360} cy={870} s={ip(f, [0, 33], [1.5, 1.7])}>
        <Cabina asientos={[300, 780]} baja={1}>
          <Persona r={DIEGO} x={330} y={1040} s={0.86} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [1, 0], parpado: 0.2 }} {...pose('piensa', f)} />
        </Cabina>
      </Cam>
      <Tache x={850} y={760} s={2 * pop(f, 14)} />
    </Stage>
  );
};
const P40: React.FC = () => { // se está destapando. (¡pop! en los oídos de Chela y remate)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 100], [960, 930])} s={ip(f, [0, 100], [1.0, 1.1])}>
        <Cabina asientos={[300, 780]} baja={1}>
          <Persona r={DIEGO} x={300} y={1040} s={0.86} mov={susto(f, 16)} cabeza={f > 50 ? { boca: 'grande', cejas: 'picaro', ojoGuino: true } : { boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={reposo.brazoI} brazoD={f > 50 ? pose('pulgar', f).brazoD : reposo.brazoD} />
          <Persona r={CHELA} x={780} y={1040} s={0.86} mov={salto(f, 16, 90)} cabeza={f < 14 ? { boca: 'bostezo', dormido: true, cejas: 'arriba' } : { boca: 'grande', cejas: 'arriba', mira: [-0.4, 0] }} {...(f < 14 ? reposo : pose('celebra', f))} />
        </Cabina>
        {f > 14 && [-1, 1].map((k) => <g key={k}>
          <Impacto x={780 + k * 170} y={840} t={(f - 14) / 20} r={90} c={AMARILLO} />
          <g transform={`translate(${780 + k * Math.min(330, 150 + (f - 14) * 14)},${840 - Math.sin(Math.min(1, (f - 14) / 40) * Math.PI) * 180 + Math.max(0, f - 34) * 14}) rotate(${(f - 14) * 14 * k})`}><path d="M-22,-30 L22,-30 L16,30 L-16,30 Z" fill="#c8884a" {...P} strokeWidth={5} /></g>
        </g>)}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [77, P2, 'destello'], [137, P3, 'zoom'], [168, P4, 'barrido'], [219, P5, 'empuje'], [275, P6, 'zoom'], [308, P7, 'fundido'], [358, P8, 'zoom'], [418, P9, 'iris'],
  [452, P10, 'destello'], [484, P11, 'zoom'], [536, P12, 'barrido'], [578, P13, 'empuje'], [605, P14, 'iris'], [673, P15, 'barrido'], [732, P16, 'zoom'], [786, P17, 'destello'], [810, P18, 'barrido'],
  [850, P19, 'zoom'], [891, P20, 'iris'], [968, P21, 'barrido'], [1017, P22, 'zoom'], [1096, P23, 'destello'], [1130, P24, 'barrido'], [1157, P25, 'empuje'], [1186, P26, 'zoom'], [1222, P27, 'destello'],
  [1275, P28, 'barrido'], [1314, P29, 'empuje'], [1391, P30, 'iris'], [1424, P31, 'fundido'], [1481, P32, 'barrido'], [1510, P33, 'zoom'], [1558, P34, 'barrido'], [1587, P35, 'zoom'], [1661, P36, 'iris'],
  [1767, P37, 'barrido'], [1798, P38, 'empuje'], [1877, P39, 'zoom'], [1910, P40, 'destello'],
];
const CLAVES = ['avión?', 'tímpano', 'vacaciones,', 'bajar…', 'agua.', 'cuartito', 'aire.', 'igual.', 'presión', 'hunde.', 'duele', 'tubito', 'nariz:', 'Eustaquio.', 'cerrada.', 'tragas', '¡pop!',
  'chicle,', 'despierto,', 'bebé?', 'gripa?', 'hincha', 'líquido', 'médico.', 'bosteza', 'destapando.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
