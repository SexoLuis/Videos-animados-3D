/**
 * ¿Por qué te salen manchas en la piel, y cuál es la peligrosa? (2026-12-20, guion del usuario; se narra completo).
 * Protagonista: Leo. Secundarios: Ana (embarazada, melasma), Kevin (espinilla), Doña Chela (manchas de la edad), la Dra. Lupe (dermatóloga).
 * Ciencia: melanina de los melanocitos (sombrilla sobre el núcleo); melasma (sol + hormonas), lentigos solares, hiperpigmentación
 * postinflamatoria (AAD, MSD Manual); la mancha que cambia (crece, bordes, colores, pica o sangra) se revisa con dermatólogo.
 * Escenarios variados: playa, laboratorio, baño, recámara, parque, calle, consultorio, banco.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Playa, CalleNavidad } from '../../lib/Invierno';
import { Bano, Parque } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { Oficina, Laboratorio } from '../../lib/Lugares';
import { Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala, PielReal } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 1820;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO: Rasgos = REPARTO.leo;
const LEO_PLAYA: Rasgos = { ...REPARTO.leo, ropa: 'playera', color: '#ffd23f', colorS: '#e0b020', manga: 'corta' };
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'playera', color: '#ff9ab0', colorS: '#e07a90', manga: 'corta' };
const KEVIN: Rasgos = REPARTO.kevin;
const CHELA: Rasgos = REPARTO.chela;
const LUPE: Rasgos = REPARTO.doctora;
const MEL = '#5a3018';

// =============== utilería ===============
/** Sol con cara y rayos UV */
const Sol: React.FC<{ x: number; y: number; s?: number; rayos?: number; ojos?: 'feliz' | 'enojo' | 'normal' }> = ({ x, y, s = 1, rayos = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={150} fill="#ffe26a" opacity={0.3} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.52 + f / 40) * 110} y1={Math.sin(i * 0.52 + f / 40) * 110} x2={Math.cos(i * 0.52 + f / 40) * 150} y2={Math.sin(i * 0.52 + f / 40) * 150} stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" />)}
      <circle r={95} fill="#ffd23f" {...P} />
      <ellipse cx={-30} cy={-40} rx={30} ry={16} fill="#fff" opacity={0.5} />
      <Ojitos sep={34} r={16} tipo={ojos} piel="#ffd23f" /><Boquita y={40} tipo={ojos === 'enojo' ? 'plana' : 'sonrisa'} w={16} />
      {rayos > 0 && Array.from({ length: 4 }).map((_, i) => {
        const p = ((f / 20 + i / 4) % 1);
        return <path key={'r' + i} d={`M${-60 + i * 40},${120 + p * 500} l20,30 l-24,10 l20,34`} fill="none" stroke="#b05aff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={rayos * (1 - p)} />;
      })}
    </g>
  );
};

/** Lunar / mancha sobre un parche de piel: crece, bordes 0-1 irregular, colores 0-1, sangra 0-1, comezon */
const Lunar: React.FC<{ x: number; y: number; s?: number; crece?: number; bordes?: number; colores?: number; sangra?: number; comezon?: number; benigna?: boolean }> =
  ({ x, y, s = 1, crece = 0, bordes = 0, colores = 0, sangra = 0, comezon = 0, benigna = false }) => {
  const f = useCurrentFrame();
  const R = 80 * (1 + crece * 0.8);
  const forma = Array.from({ length: 36 }).map((_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const r = R * (1 + bordes * (0.28 * Math.sin(a * 3 + 1) + 0.18 * Math.sin(a * 7) + 0.1 * (rnd(i) - 0.5)));
    return `${i ? 'L' : 'M'}${Math.cos(a) * r},${Math.sin(a) * r * 0.9}`;
  }).join(' ') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={260} fill="#f1b38a" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-200 + rnd(i) * 400},${-200 + rnd(i + 5) * 400} q10,-6 20,0`} fill="none" stroke="#d8946a" strokeWidth={4} />)}
      <ellipse cx={-90} cy={-150} rx={60} ry={24} fill="#fff" opacity={0.3} />
      <path d={forma} fill={benigna ? '#8a5a3a' : MEL} stroke="#3a1a08" strokeWidth={4} />
      {colores > 0 && <g opacity={colores}>
        <ellipse cx={-R * 0.3} cy={-R * 0.2} rx={R * 0.35} ry={R * 0.28} fill="#1a1018" />
        <ellipse cx={R * 0.35} cy={R * 0.2} rx={R * 0.3} ry={R * 0.22} fill="#c0404a" />
        <ellipse cx={R * 0.05} cy={R * 0.4} rx={R * 0.22} ry={R * 0.16} fill="#6a6a9a" />
      </g>}
      {sangra > 0 && <path d={`M${R * 0.3},${R * 0.6} q14,${40 * sangra} 0,${70 * sangra} q-14,-${30 * sangra} 0,-${70 * sangra} Z`} fill="#e8303a" stroke={INK} strokeWidth={4} />}
      {comezon > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${-R - 40 - k * 10},${-30 + k * 30} l-30,${Math.sin(f / 2 + k) * 10}`} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" opacity={comezon} />)}
    </g>
  );
};

/** Corte de piel con melanina: sombrilla 0-1 (gorritos de melanina sobre núcleos), mancha 0-1 (exceso en una zona), uv 0-1 */
const PielMelanina: React.FC<{ sombrilla?: number; mancha?: number; uv?: number; zona?: number; resalta?: boolean }> = ({ sombrilla = 0, mancha = 0, uv = 0, zona = 520, resalta = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <PielReal S={600} resalta={resalta ? 'melanocito' : null} />
      {/* rayos UV */}
      {uv > 0 && Array.from({ length: 6 }).map((_, i) => {
        const p = ((f / 22 + i / 6) % 1);
        return <path key={i} d={`M${-100 + i * 220},${200 + p * 380} l24,36 l-28,12 l24,40`} fill="none" stroke="#b05aff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={uv * (1 - p * 0.5)} />;
      })}
      {/* sombrillas de melanina sobre núcleos */}
      {sombrilla > 0 && Array.from({ length: 9 }).map((_, i) => {
        const x = -40 + i * 140, y = 700 + (i % 2) * 40;
        return <g key={'s' + i} transform={`translate(${x},${y}) scale(${sombrilla})`}>
          <path d="M-30,0 Q0,-34 30,0 Z" fill={MEL} stroke={INK} strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={20} stroke={INK} strokeWidth={3} />
        </g>;
      })}
      {/* exceso de melanina en una zona (la mancha) */}
      {mancha > 0 && <g>
        <ellipse cx={zona} cy={720} rx={240 * Math.min(1, mancha * 1.3)} ry={110} fill={MEL} opacity={0.35 * mancha} />
        {Array.from({ length: Math.round(60 * mancha) }).map((_, i) => {
          const a = rnd(i) * Math.PI * 2, r = rnd(i + 3) * 220;
          return <circle key={i} cx={zona + Math.cos(a) * r} cy={720 + Math.sin(a) * r * 0.45} r={5 + rnd(i + 7) * 5} fill={i % 3 ? '#3a1a08' : MEL} />;
        })}
        {/* mancha vista en la superficie */}
        <ellipse cx={zona} cy={600} rx={200 * mancha} ry={14} fill={MEL} opacity={0.8} />
      </g>}
    </g>
  );
};

/** Mano con manchas de la edad (manchas 0-1) */
const Mano: React.FC<{ x: number; y: number; s?: number; manchas?: number; piel?: string }> = ({ x, y, s = 1, manchas = 1, piel = '#8a5a3a' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-120} y={80} width={240} height={360} rx={40} fill="#2fb5a6" {...P} />
    <path d="M-140,100 Q-160,-60 -120,-140 L-110,-320 Q-90,-350 -70,-320 L-60,-160 L-40,-360 Q-20,-390 0,-360 L10,-170 L30,-370 Q50,-400 70,-370 L80,-160 L100,-310 Q120,-340 140,-310 L140,-60 Q200,-140 240,-110 Q260,-90 230,-50 L150,100 Z" fill={piel} {...P} />
    {[[-40, -40, 22], [40, 10, 16], [80, -80, 14], [-80, 30, 12], [0, -120, 18], [60, 60, 12]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r * manchas} ry={r * 0.8 * manchas} fill="#3a2010" opacity={0.75} />)}
    <path d="M-70,-180 L-70,-220 M10,-200 L10,-240" stroke={INK} strokeWidth={4} opacity={0.4} />
  </g>
);

/** Frasco de protector solar con cara */
const Protector: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-160} width={140} height={300} rx={40} fill="#ffb03a" {...P} />
    <rect x={-40} y={-210} width={80} height={60} rx={14} fill="#3f7fe0" {...P} strokeWidth={5} />
    <circle cx={0} cy={-60} r={44} fill="#ffe26a" {...P} strokeWidth={5} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 52} y1={-60 + Math.sin(i * 0.785) * 52} x2={Math.cos(i * 0.785) * 66} y2={-60 + Math.sin(i * 0.785) * 66} stroke={INK} strokeWidth={5} />)}
    <rect x={-56} y={-140} width={20} height={240} rx={10} fill="#fff" opacity={0.4} />
    <g transform="translate(0,60)"><Ojitos sep={26} r={14} tipo="feliz" piel="#ffb03a" /></g>
  </g>
);

/** Fábrica (melanocito) con chimenea que suelta tinta; descontrol 0-1 */
const Fabrica: React.FC<{ x: number; y: number; s?: number; descontrol?: number }> = ({ x, y, s = 1, descontrol = 0 }) => {
  const f = useCurrentFrame();
  const t = descontrol * Math.sin(f / 2) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${t * 0.5})`}>
      <ellipse cx={0} cy={180} rx={280} ry={30} fill="#000" opacity={0.3} />
      <rect x={-240} y={-60} width={480} height={240} rx={20} fill="#8a4a20" {...P} />
      <path d="M-240,-60 L-160,-140 L-80,-60 L0,-140 L80,-60 L160,-140 L240,-60 Z" fill="#6a3418" {...P} />
      <rect x={120} y={-300} width={70} height={240} fill="#6a3418" {...P} />
      {Array.from({ length: 4 + Math.round(descontrol * 6) }).map((_, i) => {
        const p = ((f / (30 - descontrol * 15) + i / 6) % 1);
        return <circle key={i} cx={155 + Math.sin(p * 6 + i) * 30 * (1 + descontrol)} cy={-320 - p * 300} r={20 + p * 40 * (1 + descontrol)} fill={MEL} opacity={0.8 * (1 - p)} />;
      })}
      <g transform="translate(-60,60)"><Ojitos sep={44} r={22} tipo={descontrol > 0.5 ? 'susto' : 'feliz'} piel="#8a4a20" /><Boquita y={50} tipo={descontrol > 0.5 ? 'o' : 'sonrisa'} w={16} /></g>
      {descontrol > 0.5 && <g transform="translate(-180,-100)"><circle r={30} fill={(f % 10) < 5 ? '#ff3a4a' : '#a8202a'} {...P} strokeWidth={5} /></g>}
    </g>
  );
};

/** Frasco/tintero de melanina con cara */
const Tintero: React.FC<{ x: number; y: number; s?: number; derrama?: number }> = ({ x, y, s = 1, derrama = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {derrama > 0 && <ellipse cx={120} cy={130} rx={220 * derrama} ry={40 * derrama} fill={MEL} {...P} strokeWidth={5} />}
    <path d="M-110,-60 L110,-60 L130,130 L-130,130 Z" fill="#c8e0f0" fillOpacity={0.7} {...P} />
    <path d="M-118,10 L118,10 L130,130 L-130,130 Z" fill={MEL} />
    <rect x={-60} y={-120} width={120} height={60} rx={10} fill="#3a2a24" {...P} strokeWidth={5} />
    <path d="M-80,-40 L-90,100" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
    <g transform="translate(0,70)"><Ojitos sep={30} r={14} tipo="feliz" piel={MEL} /></g>
  </g>
);

/** Tarjeta */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

/** Cara con melasma (parches cafés en mejillas y frente) */
const CaraMelasma: React.FC<{ r: Rasgos; x: number; y: number; s?: number; mancha: number; boca?: any; cejas?: any }> = ({ r, x, y, s = 1, mancha, boca = 'o', cejas = 'arriba' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <CabezaPersona r={r} boca={boca} cejas={cejas} />
    <g opacity={0.45 * mancha}>
      {[-1, 1].map((sg) => <ellipse key={sg} cx={sg * 95} cy={55} rx={52} ry={34} fill="#8a4a20" />)}
      <ellipse cx={0} cy={-115} rx={70} ry={26} fill="#8a4a20" />
    </g>
  </g>
);

// =============== planos ===============
const PlayaLeo: React.FC<{ children?: React.ReactNode }> = ({ children }) => <Playa horizonte={1180}>{children}</Playa>;

const P1: React.FC = () => { // ¿Por qué te salen manchas en la piel,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 58], [1.0, 1.08])}>
        <PlayaLeo>
          <Persona r={LEO_PLAYA} x={540} y={1060} s={0.95} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.4, 0.8] }} brazoI={{ e: [-200, 160], m: [-40, 220], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [60, 200] }} />
        </PlayaLeo>
        <Sol x={880} y={560} s={0.8} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // y cuál es la peligrosa? (zoom extremo a la piel)
  const f = useCurrentFrame();
  if (f < 20) {
    return (
      <Stage fondo="ambar" bokeh={false}>
        <Cam cx={ip(f, [0, 20], [540, 500])} cy={ip(f, [0, 20], [1000, 1270])} s={ip(f, [0, 20], [1.08, 4.0])}>
          <PlayaLeo><Persona r={LEO_PLAYA} x={540} y={1060} s={0.95} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.4, 0.8] }} brazoI={{ e: [-200, 160], m: [-40, 220], mano: 'abierta' }} brazoD={{ e: [200, 160], m: [60, 200] }} /></PlayaLeo>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [14, 20], [0, 0.8])} />
      </Stage>
    );
  }
  const g = f - 20;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1040} s={ip(g, [0, 20], [1.5, 1.0])}>
        <Lunar x={320} y={900} s={0.85} benigna />
        <Lunar x={760} y={1300} s={0.85} crece={0.5} bordes={1} colores={1} />
      </Cam>
      <Impacto x={760} y={1290} t={g / 14} r={260} />
      {g > 20 && <text x={760} y={940} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={180} fill="#ffd23f" stroke={INK} strokeWidth={14} paintOrder="stroke">?</text>}
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // Casi todas son la misma culpable:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      {/* foco de interrogatorio sobre el tintero */}
      <path d="M540,440 L240,1500 L840,1500 Z" fill="#fff6a0" opacity={0.15 + 0.05 * Math.sin(f / 4)} />
      <Tintero x={540} y={1200} s={1.6 * pop(f, 6)} />
      <g transform="translate(540,500)"><path d="M-60,0 L60,0 L40,-60 L-40,-60 Z" fill="#5a5a6a" {...P} /><circle cy={6} r={20} fill="#fff6a0" /></g>
    </LaminaDoc>
  );
};

const P4: React.FC = () => { // la melanina, tu pigmento natural,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1060} s={ip(f, [0, 70], [1.0, 1.12])}>
        <Tintero x={540} y={1100} s={1.6} />
        {Array.from({ length: 16 }).map((_, i) => { const a = i * 0.4 + f / 30; const r = 280 + (i % 3) * 40; return <circle key={i} cx={540 + Math.cos(a) * r} cy={1060 + Math.sin(a) * r * 0.7} r={10 + (i % 3) * 4} fill={MEL} stroke={INK} strokeWidth={3} />; })}
      </Cam>
      <Callout x={540} y={1160} tx={640} ty={1560} t="Melanina" o={lin(f, [4, 12], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // acumulada donde no debería.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Tintero x={360} y={1000} s={1.2} derrama={ip(f, [6, 50], [0, 1])} />
      <Lunar x={760} y={1350} s={0.7 * pop(f, 20)} crece={0.2} benigna />
    </LaminaDoc>
  );
};

const P6: React.FC = () => { // Piensa en ella como tinta:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      {/* pluma escribiendo con tinta café */}
      <rect x={200} y={800} width={680} height={600} rx={20} fill="#fffaf0" {...P} />
      <path d={`M280,1100 ${Array.from({ length: 12 }).map((_, i) => `Q${300 + i * 45},${1040 + (i % 2) * 120} ${320 + i * 45},1100`).join(' ')}`} fill="none" stroke={MEL} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${lin(f, [4, 50], [0, 1])} 2`} />
      <g transform={`translate(${280 + lin(f, [4, 50], [0, 1]) * 540},${1080}) rotate(30)`}>
        <path d="M0,0 L-20,-60 L-10,-260 L30,-260 L40,-60 Z" fill="#3f7fe0" {...P} /><path d="M0,0 L-14,-50 L26,-50 Z" fill="#c8ccd8" {...P} strokeWidth={4} />
      </g>
      <Tintero x={760} y={1500} s={0.6} />
    </LaminaDoc>
  );
};

const P7: React.FC = () => { // unas células llamadas melanocitos la fabrican
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={ip(f, [0, 76], [540, 520])} cy={ip(f, [0, 76], [960, 860])} s={ip(f, [0, 76], [1.0, 1.6])}>
        <PielMelanina resalta />
      </Cam>
      <Callout x={540 + (520 - ip(f, [0, 76], [540, 520])) * ip(f, [0, 76], [1.0, 1.6])} y={960 + (838 - ip(f, [0, 76], [960, 860])) * ip(f, [0, 76], [1.0, 1.6])} tx={700} ty={1560} t="Melanocito" o={lin(f, [16, 24], [0, 1])} s={1.2} />
      <Escala texto="100 µm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P8: React.FC = () => { // para protegerte del sol, como una sombrilla microscópica.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={760} s={1.3}>
        <PielMelanina sombrilla={lin(f, [20, 50], [0, 1])} uv={1} resalta={false} />
      </Cam>
      {/* sombrilla de playa grande que cubre un núcleo */}
      <g transform={`translate(900,620) scale(${pop(f, 50) * 0.8})`}>
        <path d="M-120,0 Q0,-120 120,0 Z" fill="#e8323c" {...P} /><path d="M-40,0 Q0,-120 40,0" fill="#fff" stroke={INK} strokeWidth={4} />
        <line x1={0} y1={0} x2={0} y2={120} stroke={INK} strokeWidth={8} />
      </g>
      <Callout x={540 + (-40 + 2 * 140 - 540) * 1.3} y={960 + (700 - 760) * 1.3} tx={250} ty={1560} t="Melanina protectora" o={lin(f, [40, 50], [0, 1])} s={1.0} />
      <Callout x={500} y={600} tx={640} ty={1660} t="Rayos UV" o={lin(f, [10, 18], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P9: React.FC = () => { // El problema viene cuando esa fábrica se descontrola por zonas.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Fabrica x={540} y={1200} s={1.2} descontrol={ip(f, [30, 70], [0, 1])} />
      <rect width={1080} height={1920} fill="#ff2a3a" opacity={f > 70 ? 0.05 + 0.05 * Math.sin(f / 2) : 0} />
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // El sol de años,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <PlayaLeo>
          <Persona r={{ ...LEO_PLAYA, piel: mix(LEO_PLAYA.piel, '#c8603a', 0.35) }} x={540} y={1060} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', parpado: 0.5 }} {...pose('jarras', f)} />
        </PlayaLeo>
        <Sol x={860} y={560} s={0.8} rayos={1} />
      </Cam>
      {/* calendarios de veranos que pasan */}
      {[0, 1, 2].map((k) => { const p = ((f / 18 + k / 3) % 1); return <g key={k} transform={`translate(${180 + p * 120},${700 + p * 300}) rotate(${p * 60})`} opacity={1 - p}><rect x={-60} y={-60} width={120} height={120} rx={12} fill="#fff" {...P} strokeWidth={5} /><rect x={-60} y={-60} width={120} height={34} rx={10} fill="#e8453a" {...P} strokeWidth={4} /></g>; })}
    </Stage>
  );
};

const P11: React.FC = () => { // las hormonas del embarazo
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Recamara hora={0.3}>
          <Persona r={ANA} x={540} y={1020} s={0.9} panza={1.3} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-200, 240], m: [-30, 330] }} brazoD={{ e: [200, 240], m: [40, 330] }} />
        </Recamara>
      </Cam>
      {[0, 1].map((i) => <g key={i} transform={`translate(${260 + i * 560},${640 + Math.sin(f / 5 + i) * 20}) scale(0.5)`}>
        <circle r={70} fill={i ? '#8a7ae0' : '#ff8ac0'} {...P} /><Ojitos sep={30} r={16} tipo="feliz" piel={i ? '#8a7ae0' : '#ff8ac0'} /></g>)}
    </Stage>
  );
};

const P12: React.FC = () => { // o hasta una espinilla que te exprimiste
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 62], [1000, 880])} s={ip(f, [0, 62], [1.0, 1.4])}>
        <Bano lavaboY={1380} vapor={false}>
          <Persona r={KEVIN} x={540} y={1060} s={0.9} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0, -0.2] }} brazoI={{ e: [-200, 240], m: [-30, 330] }} brazoD={{ e: [220, 40], m: [110, -150], mano: 'señala' }} />
        </Bano>
      </Cam>
      {f > 30 && <g transform={`translate(540,${ip(f, [0, 62], [1000, 880]) + (1060 - 200 * 0.9 + 20 - ip(f, [0, 62], [1000, 880])) * ip(f, [0, 62], [1.0, 1.4]) - 40})`}><circle r={14 * pop(f, 30)} fill="#e8505b" stroke={INK} strokeWidth={4} /></g>}
      {f > 40 && <Impacto x={540} y={850} t={(f - 40) / 12} r={120} c="#ffd23f" />}
    </Stage>
  );
};

const P13: React.FC = () => { // pueden dejar la marca:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1060} s={1.0}>
        <g transform="translate(540,1060) scale(1.6)"><CabezaPersona r={KEVIN} boca="ondulada" cejas="preocupado" /></g>
        <ellipse cx={540 + 95 * 1.6} cy={1060 + 60 * 1.6} rx={30 * ip(f, [0, 30], [0.5, 1])} ry={24 * ip(f, [0, 30], [0.5, 1])} fill={mix('#e8505b', '#6a3a1a', lin(f, [0, 40], [0, 1]))} stroke={INK} strokeWidth={3} />
      </Cam>
      <Callout x={540 + 95 * 1.6} y={1060 + 60 * 1.6} tx={760} ty={1560} t="Marca oscura" o={lin(f, [20, 28], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // la mancha oscura que ves es tinta de más, guardada como recuerdo.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={ip(f, [0, 127], [820, 780])} s={ip(f, [0, 127], [1.1, 1.3])}>
        <PielMelanina mancha={ip(f, [10, 80], [0, 1])} zona={520} />
      </Cam>
      <Callout x={540} y={960 + (720 - ip(f, [0, 127], [820, 780])) * ip(f, [0, 127], [1.1, 1.3])} tx={640} ty={1620} t="Tinta de más" o={lin(f, [40, 50], [0, 1])} s={1.1} />
      {/* álbum de recuerdo */}
      {f > 90 && <g transform={`translate(860,620) scale(${pop(f, 90) * 0.8}) rotate(8)`}><rect x={-110} y={-90} width={220} height={180} rx={10} fill="#fff" {...P} /><rect x={-90} y={-70} width={180} height={120} fill="#f1b38a" /><ellipse cx={0} cy={-10} rx={40} ry={28} fill={MEL} /></g>}
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // Por eso el melasma aparece en la cara
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1000} s={1.0}>
        <Parque camino={1600}>
          <CaraMelasma r={ANA} x={540} y={1000} s={1.9} mancha={lin(f, [6, 30], [0, 1])} />
        </Parque>
      </Cam>
      <Callout x={540 + 95 * 1.9} y={1000 + 55 * 1.9} tx={760} ty={1560} t="Melasma" o={lin(f, [16, 24], [0, 1])} s={1.2} />
    </Stage>
  );
};

const P16: React.FC = () => { // y las manchas de la edad en las manos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <CalleNavidad suelo={1500}>
          <Persona r={CHELA} x={300} y={1040} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.4] }} {...pose('reposo', f)} />
        </CalleNavidad>
      </Cam>
      <Mano x={700} y={1100} s={1.0 * pop(f, 0)} manchas={lin(f, [10, 30], [0, 1])} piel={CHELA.piel} />
      <Callout x={700 - 40} y={1060} tx={640} ty={1540} t="Manchas solares" o={lin(f, [20, 30], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P17: React.FC = () => { // justo donde más te pega el sol.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      {/* silueta con zonas de sol */}
      <g transform="translate(540,1100)">
        <circle cx={0} cy={-340} r={110} fill="#f1b38a" {...P} />
        <path d="M-170,-210 L170,-210 L200,260 L-200,260 Z" fill="#3f7fe0" {...P} />
        {[-1, 1].map((sg) => <g key={sg}><path d={`M${sg * 170},-200 L${sg * 260},150`} stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d={`M${sg * 170},-200 L${sg * 260},150`} stroke="#3f7fe0" strokeWidth={56} strokeLinecap="round" />
          <circle cx={sg * 270} cy={190} r={50} fill="#f1b38a" {...P} /></g>)}
        {[[0, -340, 120], [-270, 190, 70], [270, 190, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r + Math.sin(f / 4) * 8} fill="#ffd23f" opacity={0.35} />)}
      </g>
      <Sol x={860} y={560} s={0.6} rayos={1} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // ¿Y la peligrosa? La que cambia:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Lunar x={540} y={1060} s={1.4} crece={ip(f, [20, 70], [0, 0.3])} bordes={ip(f, [20, 70], [0, 0.4])} />
      <rect width={1080} height={1920} fill="#ff2a3a" opacity={0.05 + 0.05 * Math.sin(f / 3)} />
      <g transform="translate(860,620)"><circle r={70} fill="#ff3a4a" {...P} /><rect x={-8} y={-40} width={16} height={50} rx={6} fill="#fff" /><circle cy={30} r={9} fill="#fff" /></g>
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // crece,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Lunar x={540} y={1060} s={1.4} crece={ip(f, [0, 16], [0.3, 1])} bordes={0.4} />
      {[-1, 1].map((sg) => <path key={sg} d={`M${540 + sg * 280},1060 l${sg * 80},0 m${-sg * 30},-30 l${sg * 30},30 l${-sg * 30},30`} fill="none" stroke="#ffd23f" strokeWidth={12} strokeLinecap="round" />)}
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // tiene bordes irregulares,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Lunar x={540} y={1060} s={1.4} crece={1} bordes={ip(f, [0, 30], [0.4, 1])} />
      <Callout x={540 + 160 * 1.4} y={1060} tx={760} ty={1560} t="Bordes irregulares" o={lin(f, [8, 16], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // varios colores
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Lunar x={540} y={1060} s={1.4} crece={1} bordes={1} colores={lin(f, [0, 16], [0, 1])} />
      <Callout x={540} y={1060} tx={300} ty={1560} t="Varios colores" o={lin(f, [6, 14], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // o pica y sangra.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Lunar x={540} y={1060} s={1.4} crece={1} bordes={1} colores={1} comezon={lin(f, [0, 10], [0, 1])} sangra={lin(f, [24, 44], [0, 1])} />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // Esa no es tinta inocente, puede ser tu piel pidiendo ayuda,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Tintero x={300} y={900} s={0.9} />
      <Tache x={420} y={760} s={pop(f, 10)} />
      <Lunar x={680} y={1300} s={0.9} crece={1} bordes={1} colores={1} />
      {/* bandera de auxilio */}
      <g transform={`translate(900,1050) rotate(${Math.sin(f / 4) * 10})`}><line x1={0} y1={0} x2={0} y2={-260} stroke={INK} strokeWidth={10} /><path d="M0,-260 L120,-220 L0,-180 Z" fill="#ff3a4a" {...P} strokeWidth={5} /></g>
    </LaminaDoc>
  );
};

const P24: React.FC = () => { // y se revisa con un dermatólogo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LEO} x={320} y={1020} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} {...pose('reposo', f)} />
          <Persona r={LUPE} x={740} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} brazoI={{ e: [-200, 60], m: [-300, -20], mano: 'puño' }} brazoD={{ e: [200, 240], m: [40, 330] }} />
        </Consultorio>
      </Cam>
      {/* dermatoscopio */}
      <g transform={`translate(${740 - 300 * 0.85},${1000 - 20 * 0.85})`}><rect x={-60} y={-24} width={120} height={48} rx={14} fill="#3a3a4a" {...P} strokeWidth={5} /><circle cx={-70} cy={0} r={34} fill="#bfe6ff" {...P} strokeWidth={5} /></g>
    </Stage>
  );
};

const P25: React.FC = () => { // Tu piel lleva la cuenta de cada verano;
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      {/* libreta de cuentas con soles */}
      <g transform="translate(540,1060)">
        <rect x={-300} y={-360} width={600} height={720} rx={20} fill="#fffaf0" {...P} />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-260} x2={260} y1={-260 + i * 80} y2={-260 + i * 80} stroke="#c8d8e8" strokeWidth={4} />)}
        {Array.from({ length: Math.min(8, Math.floor(f / 8)) }).map((_, i) => <g key={i} transform={`translate(-200,${-290 + i * 80})`}><circle r={22} fill="#ffd23f" stroke={INK} strokeWidth={4} /><line x1={60} x2={60 + 180 + rnd(i) * 160} y1={0} y2={0} stroke={MEL} strokeWidth={10} strokeLinecap="round" /></g>)}
      </g>
    </LaminaDoc>
  );
};

const P26: React.FC = () => { // el protector solar es como pagar la deuda
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Oficina mesaY={1340} vapor={false} silla={false}>
          <Persona r={LEO} x={360} y={1040} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [220, 100], m: [330, 120], mano: 'puño' }} brazoI={{ e: [-200, 240], m: [-30, 330] }} />
          <Persona r={REPARTO.oficinista} x={800} y={1040} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} {...pose('ok', f)} />
        </Oficina>
        <Protector x={ip(f, [0, 40], [360 + 330 * 0.85, 600])} y={1040 + 120 * 0.85 - 60} s={0.5} r={-10} />
      </Cam>
      {f > 40 && <Palomita x={540} y={640} s={pop(f, 40)} />}
    </Stage>
  );
};

const P27: React.FC = () => { // antes de que te cobre intereses. (remate)
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 107], [1000, 920])} s={ip(f, [0, 107], [1.0, 1.2])}>
        <PlayaLeo>
          <Persona r={LEO_PLAYA} x={540} y={1060} s={0.95} cabeza={f > 50 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'sonrisa', cejas: 'arriba' }} {...pose(f > 50 ? 'pulgar' : 'celebra', f)} />
          <Protector x={760} y={1300} s={0.6} r={10} />
        </PlayaLeo>
        <Sol x={860} y={560} s={0.7} ojos={f > 50 ? 'enojo' : 'feliz'} />
      </Cam>
      {f > 30 && <g transform={`translate(240,640) scale(${pop(f, 30) * 0.7})`}><rect x={-120} y={-80} width={240} height={160} rx={16} fill="#fff" {...P} /><text x={0} y={40} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110} fill="#e8323c">%</text><Tache x={110} y={-70} s={0.8} /></g>}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [58, P2, 'zoom'], [116, P3, 'destello'], [190, P4, 'zoom'], [260, P5, 'barrido'], [324, P6, 'iris'], [383, P7, 'zoom'], [459, P8, 'empuje'],
  [567, P9, 'destello'], [684, P10, 'barrido'], [720, P11, 'barrido'], [759, P12, 'barrido'], [821, P13, 'zoom'], [868, P14, 'zoom'], [995, P15, 'destello'],
  [1050, P16, 'barrido'], [1116, P17, 'iris'], [1184, P18, 'destello'], [1254, P19, 'zoom'], [1271, P20, 'empuje'], [1318, P21, 'fundido'], [1343, P22, 'zoom'],
  [1391, P23, 'barrido'], [1506, P24, 'destello'], [1566, P25, 'barrido'], [1643, P26, 'barrido'], [1713, P27, 'iris'],
];
const CLAVES = ['manchas', 'peligrosa?', 'culpable:', 'melanina,', 'debería.', 'tinta:', 'melanocitos', 'sombrilla', 'descontrola', 'sol', 'embarazo', 'espinilla',
  'marca:', 'recuerdo.', 'melasma', 'manos,', 'pega', 'cambia:', 'crece,', 'irregulares,', 'colores', 'sangra.', 'ayuda,', 'dermatólogo.', 'verano;', 'protector', 'intereses.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
