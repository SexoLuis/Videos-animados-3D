/**
 * Tu semen tiene su propio ecosistema de bacterias (2026-12-03) — 47,4 s + remate
 * Protagonista: el barbudo. Secundarias: Sofi (pareja) y la Dra. Lupe.
 * Estudio danés (Behrendt-Møller et al., The Lancet Obstetrics, Gynaecology & Women's Health, 2026): 191 hombres;
 * en FIV, nacido vivo 85 % sin disbiosis seminal vs 57 % con ella. Asociación, no causa.
 * Metáfora: los espermatozoides son «nadadores» en una alberca; la flora es el agua (limpia o turbia). Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, mix } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Sala, Sillon, Consultorio } from '../../lib/Invierno';
import { Laboratorio, Microscopio, TuboSangre } from '../../lib/Lugares';
import { Bacilo, Gardnerella } from '../../lib/Escenas2';
import { Nadador } from '../../lib/Nadador';
import tiempos from './tiempos.json';

export const TOTAL = 1477;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
const SOFI = REPARTO.pareja;
const GORROS = ['#ff5a7a', '#ffd23f', '#3fb8a8', '#8a7ae0', '#ff9a3c', '#6ec8ff'];

// ---------- utilería propia ----------
/** Alberca vista bajo el agua: rayos de luz, carriles, azulejos, burbujas. turbio 0-1 enturbia el agua */
const Alberca: React.FC<{ turbio?: number; cuerda?: boolean; children?: React.ReactNode }> = ({ turbio = 0, cuerda = true, children }) => {
  const f = useCurrentFrame();
  const a = mix('#2ab0dc', '#5a7a3a', turbio), b = mix('#0a3a66', '#1e2a10', turbio);
  return (
    <g>
      <defs><linearGradient id="agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect x={-400} y={-300} width={1880} height={2600} fill="url(#agua)" />
      {/* rayos de luz */}
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${-100 + k * 300 + Math.sin(f / 20 + k) * 30},300 l120,0 l${160 + k * 20},1300 l-200,0 Z`} fill="#fff" opacity={(0.06 + 0.03 * Math.sin(f / 9 + k)) * (1 - turbio * 0.7)} />)}
      {/* superficie ondulada */}
      <path d={`M-400,560 ${Array.from({ length: 20 }).map((_, i) => `Q${-350 + i * 100},${560 + Math.sin(f / 6 + i) * 14} ${-300 + i * 100},560`).join(' ')} L1480,-300 L-400,-300 Z`} fill={mix('#9fe4ff', '#9aa86a', turbio)} opacity={0.5} />
      {/* carril (cuerda con flotadores) */}
      {cuerda && Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={-380 + i * 80} cy={640 + Math.sin(f / 8 + i) * 6} rx={34} ry={22} fill={i % 2 ? '#ff5a5a' : '#fff'} stroke={INK} strokeWidth={4} />)}
      {/* azulejos del fondo */}
      <rect x={-400} y={1620} width={1880} height={700} fill={mix('#7ad0f0', '#6a7a4a', turbio)} {...P} />
      {Array.from({ length: 24 }).map((_, i) => <line key={i} x1={-400 + i * 80} x2={-400 + i * 80} y1={1620} y2={2300} stroke={INK} strokeOpacity={0.25} strokeWidth={4} />)}
      {[0, 1, 2, 3].map((r) => <line key={'h' + r} x1={-400} x2={1480} y1={1690 + r * 70} y2={1690 + r * 70} stroke={INK} strokeOpacity={0.25} strokeWidth={4} />)}
      <rect x={-400} y={1700} width={1880} height={40} fill="#16406a" opacity={0.6} />
      {/* burbujas */}
      {Array.from({ length: 16 }).map((_, i) => <circle key={'b' + i} cx={rnd(i) * 1080 + Math.sin(f / 10 + i) * 14} cy={1600 - ((f * (2 + rnd(i + 3) * 3) + rnd(i + 5) * 1200) % 1200)} r={6 + rnd(i + 7) * 12} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />)}
      {/* partículas turbias */}
      {turbio > 0 && Array.from({ length: 40 }).map((_, i) => <circle key={'t' + i} cx={rnd(i + 30) * 1080 + Math.sin(f / 14 + i) * 20} cy={480 + rnd(i + 40) * 1150 + Math.cos(f / 12 + i) * 16} r={5 + rnd(i + 50) * 9} fill="#9ab04a" opacity={0.5 * turbio} />)}
      {children}
    </g>
  );
};

/** Flotador de dona */
const Dona: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#ff8ac0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={110} ry={46} fill={c} {...P} />
    <ellipse rx={46} ry={16} fill="#1a6a9a" stroke={INK} strokeWidth={4} />
    {[-70, 0, 70].map((dx) => <rect key={dx} x={dx - 8} y={-44} width={16} height={22} fill="#fff" opacity={0.8} />)}
  </g>
);

/** Bandera de Dinamarca ondeando (sin texto) */
const Bandera: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 5) * 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-10} y={-20} width={16} height={300} rx={6} fill="#c8a060" {...P} strokeWidth={4} />
      <path d={`M6,-10 Q90,${-10 + w} 180,-10 L180,110 Q90,${110 + w} 6,110 Z`} fill="#d8303a" {...P} />
      <path d={`M60,-10 L84,-10 L84,110 L60,110 Z M6,38 Q90,${38 + w} 180,38 L180,62 Q90,${62 + w} 6,62 Z`} fill="#fff" />
    </g>
  );
};

/** Carita de bebé (ícono de la cuadrícula) */
const Bebe: React.FC<{ x: number; y: number; s?: number; on: number; c?: string }> = ({ x, y, s = 1, on, c = '#f1b38a' }) => (
  <g transform={`translate(${x},${y}) scale(${s * (0.75 + 0.25 * on)})`}>
    <circle r={26} fill={on > 0.5 ? c : '#5a5f76'} stroke={INK} strokeWidth={4} />
    {on > 0.5 && <path d="M-6,-26 q6,-12 12,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
    {on > 0.5 ? <g><circle cx={-9} cy={-2} r={4} fill={INK} /><circle cx={9} cy={-2} r={4} fill={INK} /><path d="M-7,10 q7,6 14,0" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" /><circle cx={-16} cy={8} r={4} fill="#f0857f" opacity={0.8} /><circle cx={16} cy={8} r={4} fill="#f0857f" opacity={0.8} /></g>
      : <g opacity={0.6}><circle cx={-9} cy={-2} r={3} fill={INK} /><circle cx={9} cy={-2} r={3} fill={INK} /></g>}
  </g>
);

/** Pizarra con 100 bebés; n = cuántos encendidos */
const Cien: React.FC<{ x: number; y: number; s?: number; n: number; rojo?: boolean }> = ({ x, y, s = 1, n, rojo = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-370} y={-370} width={740} height={740} rx={24} fill="#8a5a3a" {...P} />
    <rect x={-346} y={-346} width={692} height={692} rx={14} fill={rojo ? '#3a2430' : '#24303a'} {...P} strokeWidth={4} />
    {Array.from({ length: 100 }).map((_, i) => {
      const on = Math.max(0, Math.min(1, n - i));
      return <Bebe key={i} x={-300 + (i % 10) * 66.6} y={-300 + Math.floor(i / 10) * 66.6} on={on} s={0.95} c={rojo ? '#f1b38a' : '#f1b38a'} />;
    })}
  </g>
);

/** Frasco de pastillas */
const Frasco: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-90} width={120} height={170} rx={18} fill="#ff9a3c" fillOpacity={0.9} {...P} />
    <rect x={-70} y={-130} width={140} height={46} rx={10} fill="#fff" {...P} />
    <rect x={-46} y={-40} width={92} height={80} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M-20,0 L20,0 M0,-20 L0,20" stroke="#e8453a" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={-34} cy={-60} rx={8} ry={20} fill="#fff" opacity={0.5} />
  </g>
);

/** Equis roja grande */
const Equis: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={150} fill="#ff4a4a" opacity={0.18} />
    {[45, -45].map((a) => <rect key={a} x={-130} y={-28} width={260} height={56} rx={24} fill="#ff4a4a" {...P} transform={`rotate(${a})`} />)}
  </g>
);

/** Palomita verde */
const Palomita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={70} fill="#7ed957" {...P} />
    <path d="M-30,0 l20,24 l40,-46" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Pieza de rompecabezas (dos que casi encajan = asociación, no prueba) */
const Pieza: React.FC<{ x: number; y: number; s?: number; c: string; flip?: boolean; r?: number }> = ({ x, y, s = 1, c, flip = false, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${flip ? -s : s},${s})`}>
    <path d="M-120,-120 L120,-120 L120,-30 Q170,-50 170,0 Q170,50 120,30 L120,120 L-120,120 Z" fill={c} {...P} />
    <ellipse cx={-60} cy={-70} rx={30} ry={14} fill="#fff" opacity={0.35} />
  </g>
);

/** Hoja de análisis en portapapeles con palomita */
const Analisis: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-130} y={-170} width={260} height={340} rx={16} fill="#c8925a" {...P} />
    <rect x={-108} y={-140} width={216} height={286} rx={8} fill="#fff" {...P} strokeWidth={4} />
    <rect x={-46} y={-188} width={92} height={40} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={-86} y={-110 + k * 56} width={110} height={16} rx={8} fill="#c8ccd8" /><circle cx={66} cy={-102 + k * 56} r={14} fill="#7ed957" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);

const Nadadores: React.FC<{ n?: number; y0?: number; y1?: number; vel?: number; susto?: boolean; s?: number }> = ({ n = 5, y0 = 700, y1 = 1500, vel = 1, susto = false, s = 0.6 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = -300 + ((f * (7 + rnd(i) * 5) * vel + i * 420) % 1700);
        const y = y0 + (i / Math.max(1, n - 1)) * (y1 - y0) + Math.sin(f / 9 + i) * 20;
        return <Nadador key={i} x={x} y={y} s={s} gorro={i % 3 !== 2 ? GORROS[i % GORROS.length] : undefined} googles={i % 3 === 2} seed={i} vel={1.5 * vel}
          ojos={susto ? 'susto' : 'feliz'} boca={susto ? 'o' : 'grande'} sudor={susto ? 1 : 0} />;
      })}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Tu semen tiene su propio ecosistema de bacterias.
  const f = useCurrentFrame();
  const s = f < 8 ? ip(f, [0, 8], [0.9, 1.3]) : ip(f, [8, 106], [1.3, 1.18]);
  const [sx, sy] = f < 14 ? shake(f, 10) : [0, 0];
  const lupa = pop(f, 10);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={s}>
        <Sala piso={1700}>
          <Barbudo x={430} y={1520} s={1.05} cabeza={{ boca: 'o', cejas: 'arriba', sudor: 1, mira: [0.9, -0.3] }}
            brazoD={{ e: [250, 60], m: [330, -80], mano: 'puño' }} />
          {/* lupa gigante con el ecosistema dentro */}
          <g transform={`translate(790,1110) scale(${lupa * 0.9})`}>
            <line x1={-60} y1={180} x2={-200} y2={380} stroke={INK} strokeWidth={50} strokeLinecap="round" />
            <line x1={-60} y1={180} x2={-200} y2={380} stroke="#8a5a3a" strokeWidth={34} strokeLinecap="round" />
            <clipPath id="lente1"><circle r={210} /></clipPath>
            <g clipPath="url(#lente1)">
              <rect x={-220} y={-220} width={440} height={440} fill="#2ab0dc" />
              {[0, 1, 2].map((k) => <Bacilo key={k} x={-120 + k * 120} y={60 + (k % 2) * 70} s={0.42} rot={k * 20 - 20} c={['#7ed957', '#ffd23f', '#ff8ac0'][k]} baila={0.6} seed={k} />)}
              <Gardnerella x={110} y={-90} s={0.4} c="#9a6ae0" ojos="feliz" baila={0.5} seed={3} />
              <Nadador x={-60 + Math.sin(f / 10) * 40} y={-110} s={0.45} gorro={GORROS[0]} seed={1} />
              {[0, 1, 2, 3].map((k) => <circle key={'b' + k} cx={-150 + k * 100} cy={180 - ((f * 3 + k * 60) % 380)} r={10} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />)}
            </g>
            <circle r={210} fill="none" stroke={INK} strokeWidth={34} />
            <circle r={210} fill="none" stroke="#c8ccd8" strokeWidth={20} />
            <path d="M-140,-120 Q-100,-170 -40,-180" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
          </g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y un estudio nuevo sugiere que podría influir en tener un bebé.
  const f = useCurrentFrame();
  const burb = pop(f, 30);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 122], [520, 560])} cy={1130} s={ip(f, [0, 122], [1.05, 1.15])}>
        <Sala piso={1640}>
          <Sillon x={540} y={1330} w={900} c="#8a4a6a" />
          <Persona r={SOFI} x={700} y={1300} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.6, -0.5] }}
            brazoI={{ e: [-200, 160], m: [-120, 260] }} />
          <Barbudo x={370} y={1300} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.6, -0.5] }}
            brazoD={{ e: [220, 160], m: [150, 260] }} />
          {burb > 0 && (
            <BurbujaSueno x={540} y={720} s={1.05 * burb} desdeX={540} desdeY={960}>
              <g transform={`translate(0,10) rotate(${Math.sin(f / 8) * 6})`}>
                <path d="M-110,-10 L110,-10 L95,80 L-95,80 Z" fill="#c8925a" {...P} />
                {[-80, -40, 0, 40, 80].map((bx) => <rect key={bx} x={bx - 7} y={-70} width={14} height={62} rx={6} fill="#e0b080" stroke={INK} strokeWidth={3} />)}
                <circle cx={0} cy={-34} r={40} fill="#f1b38a" {...P} strokeWidth={4} />
                <path d="M-16,-38 q6,6 12,0 M6,-38 q6,6 12,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
                <path d="M-8,-18 q8,6 16,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
                <path d="M-6,-74 q6,-14 12,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
              </g>
            </BurbujaSueno>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Investigadores en Dinamarca revisaron las bacterias del semen de casi doscientos hombres que buscaban ser papás.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [70, 160], [0, 191]));
  const tubos = Math.min(8, Math.floor(lin(f, [20, 170], [0, 8.99])));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 194], [500, 580])} cy={1080} s={ip(f, [0, 194], [1.0, 1.1])}>
        <Laboratorio>
          <Bandera x={800} y={660} s={0.95 * pop(f, 6)} />
          <Persona r={LUPE} x={300} y={1230} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.5] }}
            brazoD={{ e: [220, 120], m: [330, 100], mano: 'abierta' }} />
          <Microscopio x={640} y={1080} s={0.7} />
          {/* gradilla con muestras que se llenan */}
          <g transform="translate(870,1300)">
            <rect x={-190} y={0} width={380} height={40} rx={10} fill="#c8ccd8" {...P} />
            {Array.from({ length: 8 }).map((_, i) => i < tubos && <g key={i} transform={`translate(${-165 + i * 47},${-pop(f, 20 + i * 18) * 10 + 10})`}><TuboSangre x={0} y={-80} s={0.55} nivel={0.6} tapa={GORROS[i % GORROS.length]} /></g>)}
          </g>
        </Laboratorio>
        {f > 66 && <Cifra x={760} y={880} texto={`${n}`} s={0.62 * pop(f, 66)} />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Algunos tenían su flora en equilibrio;
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 70], [1.0, 1.1])}>
        <Alberca>
          <Dona x={300} y={700} s={0.9} />
          <Bacilo x={300} y={620} s={0.5} c="#7ed957" ojos="feliz" boca="grande" halo baila={0.3} seed={1} />
          <Dona x={820} y={700} s={0.9} c="#ffd23f" />
          <Bacilo x={820} y={620} s={0.5} c="#ffd23f" ojos="feliz" boca="sonrisa" halo baila={0.3} seed={2} />
          <Nadadores n={5} y0={900} y1={1500} vel={1.2} />
        </Alberca>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // otros, un desorden de bacterias.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 84], [1.12, 1.02])}>
        <Alberca turbio={ip(f, [0, 20], [0.3, 1])}>
          <Nadadores n={4} y0={1250} y1={1550} vel={0.5} susto />
          {Array.from({ length: 7 }).map((_, i) => {
            const x = 120 + (i % 4) * 280 + Math.sin(f / 8 + i) * 40, y = 700 + Math.floor(i / 4) * 330 + Math.cos(f / 7 + i) * 30;
            return i % 2
              ? <Gardnerella key={i} x={x} y={y} s={0.62 * pop(f, i * 4)} c={['#9a6ae0', '#7a5ac0'][i % 2]} antifaz={1} enojo ojos="enojo" boca="grande" baila={0.8} seed={i} />
              : <Bacilo key={i} x={x} y={y} s={0.55 * pop(f, i * 4)} rot={i * 25} c="#a8b04a" ojos="enojo" boca="grande" baila={0.9} seed={i} />;
          })}
        </Alberca>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // En parejas en tratamiento de fertilidad, con la flora equilibrada, ochenta y cinco de cada cien tuvieron un bebé.
  const f = useCurrentFrame();
  const n = lin(f, [100, 170], [0, 85]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 204], [560, 600])} cy={ip(f, [0, 204], [1120, 1080])} s={ip(f, [0, 204], [1.0, 1.08])}>
        <Consultorio piso={1640}>
          <Cien x={640} y={1050} s={0.78} n={n} />
          <Persona r={LUPE} x={210} y={1420} s={0.78} cabeza={{ boca: f > 170 ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [1, -0.5] }}
            brazoD={{ e: [200, 0], m: [300, -180], mano: 'señala' }} />
          {/* gotita de agua limpia con dona: «flora equilibrada» */}
          <g transform={`translate(240,760) scale(${0.9 * pop(f, 50)})`}>
            <circle r={110} fill="#2ab0dc" {...P} />
            <Bacilo x={-30} y={10} s={0.4} c="#7ed957" halo ojos="feliz" boca="grande" baila={0.4} seed={1} />
            <Bacilo x={45} y={20} s={0.35} c="#ffd23f" ojos="feliz" baila={0.4} seed={2} />
          </g>
        </Consultorio>
        {f > 165 && <Cifra x={640} y={1640} texto="85" s={0.75 * pop(f, 165)} />}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Con el desorden, solo cincuenta y siete.
  const f = useCurrentFrame();
  const n = lin(f, [16, 50], [85, 57]);
  const [sx, sy] = f > 50 && f < 66 ? shake(f * 0.5, 4 * Math.exp(-(f - 50) / 6)) : [0, 0];
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={600 + sx} cy={1080 + sy} s={ip(f, [0, 83], [1.08, 1.14])}>
        <Consultorio piso={1640}>
          <Cien x={640} y={1050} s={0.78} n={n} rojo />
          <g transform={`translate(240,760) scale(0.9)`}>
            <circle r={110} fill="#6a7a3a" {...P} />
            <Gardnerella x={-20} y={10} s={0.4} antifaz={1} enojo ojos="enojo" boca="grande" baila={0.8} seed={1} />
            <Bacilo x={55} y={-30} s={0.3} c="#a8b04a" ojos="enojo" baila={0.8} seed={3} />
          </g>
          <Barbudo x={210} y={1480} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, mira: [1, -0.6] }}
            brazoI={{ e: [-200, 120], m: [-80, 20], mano: 'abierta' }} />
        </Consultorio>
        {f > 48 && <Cifra x={640} y={1640} texto="57" s={0.75 * pop(f, 48)} />}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y lo curioso: un análisis normal de semen no lo detecta.
  const f = useCurrentFrame();
  const asoma = ip(f, [60, 80], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 124], [520, 600])} cy={1080} s={ip(f, [0, 124], [1.0, 1.12])}>
        <Laboratorio>
          <Microscopio x={760} y={1080} s={0.75} />
          <Persona r={LUPE} x={300} y={1250} s={0.85} cabeza={{ boca: f > 80 ? 'o' : 'sonrisa', cejas: f > 80 ? 'arriba' : 'normal', mira: f > 80 ? [1, 0.4] : [0.4, 0.6] }}
            brazoD={{ e: [200, 140], m: [300, 140], mano: 'abierta' }} />
          <Analisis x={430} y={1250} s={0.7 * pop(f, 8)} r={-6} />
          {/* bacteria con antifaz escondida detrás del microscopio */}
          <g transform={`translate(${ip(f, [60, 80], [930, 860])},${1150})`}>
            <Gardnerella x={0} y={0} s={0.75} antifaz={1} ojos="feliz" boca="sonrisa" baila={0.2 * asoma} seed={2} />
          </g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Ojo: es una asociación, no una prueba,
  const f = useCurrentFrame();
  const casi = ip(f, [30, 70], [180, 60]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560} cy={1100} s={ip(f, [0, 103], [1.1, 1.18])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={330} y={1360} s={0.9} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0] }}
            brazoD={{ e: [180, -40], m: [200, -230], mano: 'señala' }} />
          <Pieza x={720 - casi} y={1000} s={0.55} c="#7ed957" r={-4} />
          <Pieza x={790 + casi} y={1000} s={0.55} c="#6ec8ff" flip r={6} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // y nada de tomar antibióticos por tu cuenta.
  const f = useCurrentFrame();
  const x = pop(f, 46);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 72], [1.15, 1.25])}>
        <Sala piso={1660}>
          <Barbudo x={360} y={1400} s={0.9} cabeza={{ boca: f > 46 ? 'culpable' : 'sonrisa', cejas: f > 46 ? 'preocupado' : 'picaro', sudor: f > 46 ? 1 : 0, mira: [1, 0] }}
            brazoD={{ e: [230, 60], m: [ip(f, [0, 40], [260, 330]), -40], mano: 'abierta' }} />
          <Frasco x={ip(f, [0, 40], [740, 700])} y={1180} s={0.95} r={Math.sin(f / 6) * 4} />
          {x > 0 && <Equis x={700} y={1170} s={0.9 * x} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Si buscan bebé y no llega, que el médico revise a los dos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 110], [1140, 1100])} s={ip(f, [0, 110], [1.02, 1.1])}>
        <Consultorio piso={1640}>
          <Barbudo x={250} y={1420} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.8, -0.3] }} />
          <Persona r={SOFI} x={830} y={1420} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, -0.3] }} />
          <Persona r={LUPE} x={540} y={1300} s={0.78} cabeza={{ boca: 'grande', cejas: 'normal', mira: [0, 0] }}
            brazoI={{ e: [-220, 20], m: [-300, -140], mano: 'abierta' }} brazoD={{ e: [220, 20], m: [300, -140], mano: 'abierta' }} />
          {f > 50 && <Palomita x={250} y={980} s={pop(f, 50)} />}
          {f > 64 && <Palomita x={830} y={980} s={pop(f, 64)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que, señores: no solo cuentan los nadadores...
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 111], [1.3, 1.18])}>
        <Alberca turbio={0.15} cuerda={false}>
          <Nadadores n={4} y0={800} y1={1550} vel={1.3} s={0.55} />
          <Barbudo x={540} y={1500} s={1.0} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0] }}
            brazoD={{ e: [220, 20], m: [150, -130], mano: 'señala' }} />
        </Alberca>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // también el agua donde nadan.
  const f = useCurrentFrame();
  const guino = f > 50;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 111], [1.15, 1.0])}>
        <Alberca turbio={ip(f, [0, 30], [0.4, 0])}>
          {[0, 1, 2].map((k) => <g key={k}><Dona x={200 + k * 340} y={760} s={0.8} c={['#ff8ac0', '#ffd23f', '#7ed957'][k]} />
            <Bacilo x={200 + k * 340} y={685} s={0.42} c={['#7ed957', '#ffd23f', '#ff8ac0'][k]} halo ojos="feliz" boca="grande" baila={0.5} seed={k} /></g>)}
          <Nadadores n={4} y0={900} y1={1200} vel={1.2} s={0.5} />
          <Barbudo x={540} y={1560} s={0.85} cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'arriba', mira: [0, 0], ojoGuino: guino && f < 80 }}
            brazoD={{ e: [230, 40], m: [210, -120], mano: 'puño' }} />
          {/* destellos de agua limpia */}
          {[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${160 + k * 260},${900 + (k % 2) * 160}) scale(${0.5 + 0.4 * Math.abs(Math.sin(f / 8 + k))})`} d="M0,-40 L10,-10 L40,0 L10,10 L0,40 L-10,10 L-40,0 L-10,-10 Z" fill="#fff" opacity={0.9} />)}
        </Alberca>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [94, P2, 'barrido'], [216, P3, 'iris'], [410, P4, 'zoom'], [475, P5, 'destello'], [559, P6, 'barrido'],
  [763, P7, 'fundido'], [846, P8, 'iris'], [970, P9, 'empuje'], [1073, P10, 'destello'], [1145, P11, 'barrido'],
  [1255, P12, 'zoom'], [1366, P13, 'fundido'],
];
const CLAVES = ['ecosistema', 'bebé.', 'Dinamarca', 'equilibrio;', 'desorden', 'ochenta', 'cincuenta', 'detecta.', 'asociación,', 'antibióticos', 'dos.', 'nadadores...', 'agua'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
