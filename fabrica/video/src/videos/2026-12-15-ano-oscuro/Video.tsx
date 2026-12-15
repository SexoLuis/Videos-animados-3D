/**
 * ¿Por qué el ano es la piel más oscura? (2026-12-15, guion del usuario) — 54,3 s + remate
 * v2 «más realista» (pedido del usuario): láminas científicas realistas (cortes de piel tipo histología sin caricatura,
 * melanocitos con dendritas y melanosomas, gráfica de pigmento por edad, molécula de estradiol) y objetos realistas sin caritas
 * (durazno con pelusa, limón, caja de bicarbonato, mezclilla, huella dactilar). El elenco se mantiene (estilo predeterminado).
 * Nada explícito: la zona nunca se dibuja; el durazno es la metáfora.
 * Fuentes: Healthline (dermatóloga), hiperpigmentación perianal fisiológica (Plastic Surgery Key), MSD Manuals (hiperpigmentación).
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Consultorio, Playa, Sala } from '../../lib/Invierno';
import { Bano, Parque } from '../../lib/Escenas2';
import { Oficina } from '../../lib/Lugares';
import { Caricatura, Impacto, Callout, Rejilla, Acabado, CortePiel, ReglaCapas, FONDO_LAMINA } from '../../lib/Histologia';
import { Paso, Palomita, Tache } from '../../lib/Cancer';
import { Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1684;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');
const SOFI = REPARTO.pareja, LEO = REPARTO.leo, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const SOFI_PLAYA: Rasgos = { ...SOFI, ropa: 'tirantes', color: '#ff7a5a', colorS: '#e05a3a', manga: 'ninguna' };
const SOFI_BATA: Rasgos = { ...SOFI, ropa: 'albornoz', color: '#f4b8d0', colorS: '#d898b0', manga: 'larga' };
const SOFI_JEANS: Rasgos = { ...SOFI, color: '#3f6fc8', colorS: '#2a54a8' };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const piensa: Br = { e: [200, 160], m: [90, -10], mano: 'puño' };
/** tonos de piel reales (claro → muy oscuro) */
const TONOS = ['#f3d2bb', '#e2b08c', '#c98f68', '#a66c48', '#7c4a2e', '#4e2e1c'];
const DURAZNO = '#f2a072';
const TXT = '#e8e8ee';

// ======================= láminas realistas =======================
/** Lámina: fondo de cuadrícula + cámara + acabado, sin caricatura */
const Lamina: React.FC<{ cx?: number; cy?: number; s?: number; children: React.ReactNode }> = ({ cx = 540, cy = 1080, s = 1, children }) => (
  <Caricatura on={false}>
    <Stage colores={FONDO_LAMINA} bokeh={false}>
      <Rejilla />
      <Cam cx={cx} cy={cy} s={s}>{children}</Cam>
      <Acabado />
    </Stage>
  </Caricatura>
);
const Titulo: React.FC<{ t: string; y?: number; o?: number; c?: string; s?: number }> = ({ t, y = 560, o = 1, c = '#ffcf5a', s = 1 }) => (
  <text x={540} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54 * s} fill={c} stroke="#0b0b0d" strokeWidth={8} paintOrder="stroke" opacity={o} letterSpacing={1}>{t}</text>
);

// geometría de CortePiel: unión dermoepidérmica
const unionY = (y0: number, x: number) => { const k = (x + 200) / 60; return y0 + 190 + Math.sin(k * 0.9) * 26 + Math.sin(k * 2.3) * 8; };

/** Melanocito realista: cuerpo con degradado, núcleo, dendritas que suben entre queratinocitos con melanosomas */
const MelanocitoR: React.FC<{ x: number; y: number; s?: number; seed?: number; carga?: number; o?: number }> = ({ x, y, s = 1, seed = 0, carga = 1, o = 1 }) => {
  const f = useCurrentFrame();
  const id = 'mr' + uid(useId());
  const dend = [-150, -118, -90, -62, -30].map((a, i) => {
    const ang = (a + (rnd(seed * 7 + i) - 0.5) * 16) * Math.PI / 180, L = 120 + rnd(seed + i * 3) * 70;
    const w = Math.sin(f / 18 + i + seed) * 6;
    return { ang, L, d: `M0,0 Q${Math.cos(ang + 0.35) * L * 0.5 + w},${Math.sin(ang + 0.35) * L * 0.5} ${Math.cos(ang) * L},${Math.sin(ang) * L}` };
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><radialGradient id={id} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#c99a6e" /><stop offset="0.6" stopColor="#9a6640" /><stop offset="1" stopColor="#5e3a22" /></radialGradient></defs>
      {dend.map((d, i) => <g key={i}>
        <path d={d.d} fill="none" stroke="#4a2c18" strokeWidth={15} strokeLinecap="round" opacity={0.55} />
        <path d={d.d} fill="none" stroke="#a87048" strokeWidth={10} strokeLinecap="round" />
        {Array.from({ length: 5 }).map((_, k) => { const t = (k + 1) / 6; return <circle key={k} cx={Math.cos(d.ang) * d.L * t + Math.sin(k) * 3} cy={Math.sin(d.ang) * d.L * t} r={3.2} fill="#2e1a0c" opacity={carga} />; })}
      </g>)}
      <ellipse rx={42} ry={30} fill={`url(#${id})`} stroke="#3a2212" strokeWidth={1.5} />
      <ellipse cx={-4} cy={4} rx={16} ry={13} fill="#4a2060" opacity={0.85} />
      <ellipse cx={-8} cy={0} rx={5} ry={4} fill="#8a5aa0" opacity={0.6} />
      {Array.from({ length: 14 }).map((_, k) => <circle key={k} cx={(rnd(k + seed) - 0.5) * 66} cy={(rnd(k * 2 + seed) - 0.5) * 42} r={2.6} fill="#2e1a0c" opacity={0.8 * carga} />)}
      <ellipse cx={-14} cy={-14} rx={12} ry={6} fill="#fff" opacity={0.18} />
    </g>
  );
};

/** Melanina en la epidermis: «capuchones» de melanosomas sobre los núcleos de queratinocitos */
const MelaninaEpi: React.FC<{ y0: number; t: number; x0?: number; x1?: number }> = ({ y0, t, x0 = -200, x1 = 1300 }) => {
  if (t <= 0) return null;
  return (
    <g>
      {Array.from({ length: 6 }).map((_, row) => Array.from({ length: 22 }).map((_, c) => {
        const cx = -190 + c * 66 + (row % 2) * 33, cy = y0 + 40 + row * 34;
        if (cx < x0 || cx > x1) return null;
        const dens = t * (0.45 + row * 0.11);
        return <g key={row + '-' + c} opacity={Math.min(1, dens)}>
          <path d={`M${cx - 12},${cy - 4} Q${cx},${cy - 16} ${cx + 12},${cy - 4}`} fill="none" stroke="#3a200e" strokeWidth={6} strokeLinecap="round" />
          {[0, 1, 2].map((k) => <circle key={k} cx={cx - 14 + rnd(row * 40 + c + k) * 28} cy={cy - 10 + rnd(c * 3 + k) * 22} r={2.4} fill="#2e1a0c" />)}
        </g>;
      }))}
      <rect x={x0} y={y0} width={x1 - x0} height={200} fill="#5a3418" opacity={0.28 * t} style={{ mixBlendMode: 'multiply' }} />
    </g>
  );
};

/** Corte de piel realista con melanocitos en la capa basal */
const PielR: React.FC<{ y0: number; n: number; melanina?: number; inflama?: number; f0?: number; x0?: number; x1?: number }> = ({ y0, n, melanina = 0, inflama = 0, f0 = 0, x0 = 60, x1 = 1020 }) => {
  const f = useCurrentFrame();
  const xs = Array.from({ length: n }).map((_, i) => x0 + (i + 0.5) * ((x1 - x0) / n));
  return (
    <g>
      <CortePiel y0={y0} y1={1760} vaso={[820, y0 + 640]} inflama={inflama} dof={1.4} />
      <MelaninaEpi y0={y0} t={melanina} />
      {xs.map((x, i) => <MelanocitoR key={i} x={x} y={unionY(y0, x) - 6} s={0.8 * pop(f, f0 + i * 2)} seed={i + 1} />)}
    </g>
  );
};

/** Gráfica pigmento vs edad (estilo lámina) */
const GraficaEdad: React.FC<{ t: number; marca?: number }> = ({ t, marca = 0 }) => {
  const X0 = 160, X1 = 960, Y0 = 1460, H = 560;
  const ed = (e: number) => X0 + (e / 60) * (X1 - X0);
  const val = (e: number) => 0.18 + 0.32 / (1 + Math.exp(-(e - 13) * 1.2)) + 0.22 / (1 + Math.exp(-(e - 29) * 1.5)) + 0.04 * Math.sin(e / 2.2) * (e > 16 ? 1 : 0) + 0.002 * e;
  const N = Math.max(2, Math.floor(60 * t));
  const d = Array.from({ length: N + 1 }).map((_, i) => { const e = (i / 60) * 60; return `${i ? 'L' : 'M'}${ed(e)},${Y0 - val(e) * H}`; }).join(' ');
  return (
    <g>
      <path d={`M${X0},${Y0 - H - 40} L${X0},${Y0} L${X1 + 20},${Y0}`} fill="none" stroke={TXT} strokeWidth={4} />
      {[0, 10, 20, 30, 40, 50, 60].map((e) => <g key={e}><line x1={ed(e)} x2={ed(e)} y1={Y0} y2={Y0 + 14} stroke={TXT} strokeWidth={3} /><text x={ed(e)} y={Y0 + 50} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={28} fill={TXT}>{e}</text></g>)}
      <text x={540} y={Y0 + 100} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={32} fill={TXT}>Edad (años)</text>
      <text x={X0 - 30} y={Y0 - H / 2} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={32} fill={TXT} transform={`rotate(-90,${X0 - 30},${Y0 - H / 2})`}>Pigmento</text>
      <defs><linearGradient id="grEd" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={TONOS[1]} /><stop offset="1" stopColor={TONOS[5]} /></linearGradient></defs>
      <path d={`${d} L${ed(N)},${Y0} L${X0},${Y0} Z`} fill="url(#grEd)" opacity={0.35} />
      <path d={d} fill="none" stroke="#ffcf5a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      {marca >= 1 && <Callout x={ed(14)} y={Y0 - val(14) * H} tx={ed(8)} ty={Y0 - H + 40} t="Pubertad" o={Math.min(1, marca)} />}
      {marca >= 2 && <Callout x={ed(29)} y={Y0 - val(29) * H} tx={ed(38)} ty={Y0 - H - 10} t="Embarazo" o={Math.min(1, marca - 1)} />}
      {marca >= 3 && [20, 36, 44, 51].map((e, i) => <circle key={e} cx={ed(e)} cy={Y0 - val(e) * H} r={12} fill="none" stroke="#ff8ac0" strokeWidth={4} opacity={Math.min(1, marca - 2 - i * 0.2)} />)}
    </g>
  );
};

/** Molécula de estradiol (esqueleto de esteroide: anillos A-B-C fusionados + D pentagonal) */
const Estradiol: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 1, c = TXT }) => {
  const hx = (cx: number, cy: number) => Array.from({ length: 6 }).map((_, k) => { const a = (k * 60 + 30) * Math.PI / 180; return `${k ? 'L' : 'M'}${(cx + Math.cos(a) * 60).toFixed(1)},${(cy + Math.sin(a) * 60).toFixed(1)}`; }).join(' ') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - t)}>
      <path d={hx(0, 0)} /><path d={hx(104, 0)} /><path d={hx(156, -90)} />
      <path d="M208,-120 L262,-138 L292,-90 L262,-42 L208,-60" />
      <circle cx={0} cy={0} r={34} strokeWidth={4} />
      <path d="M-52,30 L-96,56" /><path d="M292,-90 L340,-112" />
      <text x={-190} y={76} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={44} fill={c} stroke="none" opacity={t}>HO</text>
      <text x={344} y={-104} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={44} fill={c} stroke="none" opacity={t}>OH</text>
    </g>
  );
};

// ======================= objetos realistas =======================
/** Durazno realista: degradado, rubor, pelusa, surco y hoja con nervaduras */
const DuraznoR: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; censura?: number; irrita?: number; sombra?: boolean }> =
  ({ x, y, s = 1, r = 0, c = DURAZNO, censura = 0, irrita = 0, sombra = true }) => {
    const f = useCurrentFrame();
    const id = 'dz' + uid(useId());
    const forma = 'M0,-118 Q-40,-160 -70,-150 Q-150,-130 -156,-20 Q-158,96 -40,140 Q0,152 40,140 Q158,96 156,-20 Q150,-130 70,-150 Q40,-160 0,-118 Z';
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <defs>
          <radialGradient id={id + 'a'} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor={mix(c, '#fff4e0', 0.45)} /><stop offset="0.45" stopColor={c} /><stop offset="1" stopColor={mix(c, '#3a0e08', 0.45)} /></radialGradient>
          <radialGradient id={id + 'b'} cx="70%" cy="65%" r="55%"><stop offset="0" stopColor="#c8283a" stopOpacity={0.55} /><stop offset="1" stopColor="#c8283a" stopOpacity={0} /></radialGradient>
          <linearGradient id={id + 'h'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7ac85a" /><stop offset="1" stopColor="#2e6a2a" /></linearGradient>
          <filter id={id + 'f'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={1} seed={5} /><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0.6 -0.2" /></filter>
          <clipPath id={id + 'c'}><path d={forma} /></clipPath>
        </defs>
        {sombra && <ellipse cx={0} cy={152} rx={140} ry={18} fill="#000" opacity={0.3} />}
        <path d={forma} fill={`url(#${id}a)`} />
        <g clipPath={`url(#${id}c)`}>
          <rect x={-160} y={-160} width={320} height={320} fill={`url(#${id}b)`} />
          <path d="M0,-118 Q-34,0 -6,146" fill="none" stroke={mix(c, '#2a0804', 0.6)} strokeWidth={14} opacity={0.35} />
          <path d="M6,-112 Q-22,0 4,146" fill="none" stroke="#fff" strokeWidth={5} opacity={0.18} />
          <rect x={-160} y={-160} width={320} height={320} filter={`url(#${id}f)`} opacity={0.22} />
          {irrita > 0 && <rect x={-160} y={-160} width={320} height={320} fill="#e8202a" opacity={0.4 * irrita} />}
        </g>
        <ellipse cx={-78} cy={-62} rx={30} ry={50} fill="#fff" opacity={0.22} transform="rotate(-25,-78,-62)" />
        <path d="M0,-124 L-4,-162" stroke="#5a3a1e" strokeWidth={10} strokeLinecap="round" />
        <path d="M-2,-140 Q40,-212 128,-200 Q86,-130 -2,-140 Z" fill={`url(#${id}h)`} stroke="#1e4a1a" strokeWidth={2} />
        <path d="M-2,-140 Q60,-170 128,-200" fill="none" stroke="#bfe8a0" strokeWidth={3} opacity={0.7} />
        {[0.3, 0.5, 0.7].map((t) => <path key={t} d={`M${-2 + 130 * t},${-140 - 60 * t} l${-10},${16}`} stroke="#bfe8a0" strokeWidth={2} opacity={0.5} />)}
        {censura > 0 && <g opacity={censura} transform={`rotate(${-8 + Math.sin(f / 6) * 2})`}>
          {Array.from({ length: 4 }).map((_, i) => Array.from({ length: 12 }).map((_, j) => <rect key={i + '-' + j} x={-180 + j * 30} y={30 + i * 26} width={30} height={26} fill={mix(c, '#1a0a06', 0.2 + rnd(i * 12 + j + Math.floor(f / 4)) * 0.5)} />))}
          <rect x={-180} y={30} width={360} height={104} fill="none" stroke="#000" strokeWidth={4} />
        </g>}
      </g>
    );
  };

/** Parche de piel real (muestra de tono) con poros y brillo */
const Parche: React.FC<{ x: number; y: number; c: string; w?: number; h?: number; o?: number; sel?: boolean }> = ({ x, y, c, w = 150, h = 110, o = 1, sel = false }) => {
  const id = 'pc' + uid(useId());
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs><radialGradient id={id} cx="35%" cy="30%" r="85%"><stop offset="0" stopColor={mix(c, '#fff', 0.18)} /><stop offset="1" stopColor={mix(c, '#000', 0.22)} /></radialGradient></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={`url(#${id})`} stroke={sel ? '#ffcf5a' : '#000'} strokeOpacity={sel ? 1 : 0.4} strokeWidth={sel ? 8 : 2} />
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={(rnd(i * 3 + w) - 0.5) * (w - 20)} cy={(rnd(i * 5 + h) - 0.5) * (h - 20)} r={1.6} fill="#000" opacity={0.25} />)}
      <path d={`M${-w / 2 + 14},${-h / 2 + 18} Q0,${-h / 2 + 6} ${w / 2 - 14},${-h / 2 + 18}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.25} />
    </g>
  );
};

/** Escala de tonos real con indicador */
const Escala: React.FC<{ x: number; y: number; nivel: number; s?: number }> = ({ x, y, nivel, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-100} y={-300} width={200} height={600} rx={24} fill="#1a1a1e" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    {TONOS.map((c, i) => <Parche key={c} x={0} y={-250 + i * 100} c={c} w={150} h={84} sel={i === Math.round(nivel)} />)}
    <path d={`M-118,${-250 + Math.min(5, nivel) * 100} l-36,-24 l0,48 Z`} fill="#ffcf5a" stroke="#000" strokeWidth={3} />
  </g>
);

/** Limón realista entero + mitad cortada */
const LimonR: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const id = 'lm' + uid(useId());
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <defs>
        <radialGradient id={id + 'a'} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#fff6a0" /><stop offset="0.5" stopColor="#f2d21a" /><stop offset="1" stopColor="#a88a08" /></radialGradient>
        <radialGradient id={id + 'b'} cx="50%" cy="50%" r="55%"><stop offset="0" stopColor="#fffbe0" /><stop offset="1" stopColor="#f2e070" /></radialGradient>
      </defs>
      <ellipse cx={-30} cy={150} rx={240} ry={24} fill="#000" opacity={0.3} />
      <path d="M-230,0 Q-250,-14 -210,-40 Q-120,-130 20,-110 Q130,-96 160,-30 Q190,-6 160,24 Q120,110 -20,112 Q-160,108 -230,0 Z" fill={`url(#${id}a)`} stroke="#6a5a04" strokeWidth={2} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-180 + rnd(i) * 320} cy={-80 + rnd(i + 2) * 170} r={2} fill="#8a7204" opacity={0.4} />)}
      <ellipse cx={-80} cy={-60} rx={60} ry={18} fill="#fff" opacity={0.35} transform="rotate(-12,-80,-60)" />
      {/* mitad */}
      <g transform="translate(150,90)">
        <circle r={110} fill="#e8c818" stroke="#6a5a04" strokeWidth={2} />
        <circle r={96} fill="#fff6c8" />
        <circle r={88} fill={`url(#${id}b)`} />
        {Array.from({ length: 9 }).map((_, k) => { const a = k / 9 * Math.PI * 2, b = (k + 1) / 9 * Math.PI * 2; return <path key={k} d={`M${Math.cos(a + 0.06) * 12},${Math.sin(a + 0.06) * 12} L${Math.cos(a + 0.06) * 82},${Math.sin(a + 0.06) * 82} A82,82 0 0 1 ${Math.cos(b - 0.06) * 82},${Math.sin(b - 0.06) * 82} Z`} fill="#f6dc40" opacity={0.85} stroke="#fff8d8" strokeWidth={3} />; })}
        <circle r={12} fill="#fff8d8" />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={Math.cos(k * 2.1) * 40} cy={Math.sin(k * 2.1) * 40} rx={7} ry={4} fill="#fff" opacity={0.7} />)}
      </g>
    </g>
  );
};

/** Caja de bicarbonato realista (perspectiva) con polvo */
const BicarbR: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={20} cy={210} rx={200} ry={22} fill="#000" opacity={0.3} />
    <path d="M-120,-180 L120,-180 L170,-220 L-70,-220 Z" fill="#f0f0f2" stroke="#555" strokeWidth={2} />
    <path d="M120,-180 L170,-220 L170,160 L120,200 Z" fill="#b8bcc4" stroke="#555" strokeWidth={2} />
    <rect x={-120} y={-180} width={240} height={380} fill="#e8eaee" stroke="#555" strokeWidth={2} />
    <rect x={-120} y={-150} width={240} height={110} fill="#e86a14" />
    <path d="M120,-150 L170,-190 L170,-80 L120,-40 Z" fill="#b8500c" />
    <text x={0} y={-104} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={34} fill="#fff">BICARBONATO</text>
    <text x={0} y={-62} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={26} fill="#fff">de sodio</text>
    <text x={0} y={20} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={30} fill="#3a3a44">NaHCO₃</text>
    <rect x={-80} y={70} width={160} height={70} rx={8} fill="none" stroke="#9a9aa4" strokeWidth={3} />
    <text x={0} y={115} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={26} fill="#6a6a74">500 g</text>
    <path d="M-160,200 Q-100,170 -40,196 Q-90,214 -160,200 Z" fill="#fafafa" opacity={0.95} />
    {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={-200 + rnd(i) * 180} cy={190 + rnd(i + 4) * 24} r={2 + rnd(i) * 2} fill="#fff" opacity={0.9} />)}
  </g>
);

/** Mezclilla realista (pantalón de frente, sin cuerpo) */
const JeansR: React.FC<{ x: number; y: number; s?: number; aprieta?: number }> = ({ x, y, s = 1, aprieta = 0 }) => {
  const f = useCurrentFrame();
  const id = 'jn' + uid(useId());
  const k = 1 - 0.06 * aprieta * Math.abs(Math.sin(f / 4));
  const forma = 'M-160,-260 L160,-260 L184,300 L44,300 L0,-30 L-44,300 L-184,300 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s * k},${s})`}>
      <defs>
        <linearGradient id={id + 'g'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1e3a6a" /><stop offset="0.3" stopColor="#3a64a8" /><stop offset="0.5" stopColor="#2a4c88" /><stop offset="0.7" stopColor="#3a64a8" /><stop offset="1" stopColor="#1e3a6a" /></linearGradient>
        <filter id={id + 't'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" numOctaves={2} seed={2} /><feColorMatrix values="0 0 0 0 0.8  0 0 0 0 0.85  0 0 0 0 1  0 0 0 0.7 -0.25" /></filter>
        <clipPath id={id + 'c'}><path d={forma} /></clipPath>
      </defs>
      <path d={forma} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={-200} y={-270} width={400} height={580} filter={`url(#${id}t)`} opacity={0.35} />
        {/* desgaste por roce */}
        <ellipse cx={-60} cy={60} rx={40} ry={90} fill="#9ab8e0" opacity={0.25 + 0.15 * aprieta} />
        <ellipse cx={60} cy={60} rx={40} ry={90} fill="#9ab8e0" opacity={0.25 + 0.15 * aprieta} />
        {[-1, 1].map((sg) => [0, 1, 2].map((i) => <path key={sg + '' + i} d={`M${sg * 20},${-10 + i * 26} q${sg * 40},-6 ${sg * 70},4`} fill="none" stroke="#14284a" strokeWidth={3} opacity={0.6} />))}
      </g>
      <rect x={-164} y={-292} width={328} height={44} rx={6} fill="#2a4c88" stroke="#14284a" strokeWidth={2} />
      <path d="M-160,-252 L160,-252" stroke="#e8a040" strokeWidth={3} strokeDasharray="10 6" />
      <circle cx={0} cy={-270} r={13} fill="#c8a050" stroke="#6a5020" strokeWidth={2} />
      <path d="M0,-248 L0,-60" stroke="#e8a040" strokeWidth={3} strokeDasharray="10 6" />
      <path d="M-130,-236 Q-90,-170 -34,-210 M130,-236 Q90,-170 34,-210" fill="none" stroke="#e8a040" strokeWidth={3} strokeDasharray="10 6" />
      {[[-120, -224], [120, -224]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={7} fill="#d8b060" stroke="#6a5020" strokeWidth={1.5} />)}
    </g>
  );
};

/** Huella dactilar realista (crestas con ruido) */
const HuellaR: React.FC<{ x: number; y: number; s?: number; c?: string; t?: number }> = ({ x, y, s = 1, c = '#4e2e1c', t = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={210} ry={270} fill="#f4ece2" stroke="#000" strokeOpacity={0.3} strokeWidth={2} />
    {Array.from({ length: 16 }).map((_, i) => {
      const rx = 14 + i * 12, ry = 22 + i * 15.5;
      const pts = Array.from({ length: 49 }).map((_, k) => { const a = (k / 48) * Math.PI * 2 * 0.86 + 1.9; const n = 1 + Math.sin(k * 1.3 + i) * 0.03; return `${k ? 'L' : 'M'}${Math.cos(a) * rx * n},${10 + Math.sin(a) * ry * n}`; }).join(' ');
      return <path key={i} d={pts} fill="none" stroke={c} strokeWidth={6.5} strokeLinecap="round" opacity={ip(t, [i / 18, i / 18 + 0.15], [0, 0.9])} strokeDasharray={i % 4 === 2 ? '120 14' : undefined} />;
    })}
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Hay una parte de tu cuerpo que nunca ve el sol…
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 90], [1000, 1060])} s={ip(f, [0, 90], [1.25, 1.1])}>
        <Playa horizonte={1060}>
          <Persona r={SOFI_PLAYA} x={420} y={1380} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', parpado: 0.5, rubor: 0.6, mira: [1, -0.6] }} brazoI={{ e: [-240, -40], m: [-150, -230] }} brazoD={{ e: [240, -40], m: [150, -230] }} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // y aun así es la más oscura:
  const f = useCurrentFrame();
  return (
    <Lamina>
      <Titulo t="Tonos de piel" y={600} o={pop(f, 2)} />
      {TONOS.map((c, i) => <Parche key={c} x={200 + (i % 3) * 340} y={840 + Math.floor(i / 3) * 280} c={c} w={280} h={220} o={pop(f, i * 4)} sel={i === 5 && f > 40} />)}
      {f > 40 && <Callout x={880} y={1120} tx={760} ty={1460} t="La zona perianal" o={pop(f, 40)} />}
    </Lamina>
  );
};

const P3: React.FC = () => { // el ano.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f < 10 ? 10 : 0);
  return (
    <Stage colores={['#5a2a20', '#140806']} bokeh={false}>
      <DuraznoR x={540 + sx} y={1120 + sy} s={2.2 * pop(f, 0)} censura={pop(f, 4)} />
      <Impacto x={540} y={1120} t={f / 12} r={420} c="#fff" />
    </Stage>
  );
};

const P4: React.FC = () => { // ¿Por qué?
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 33], [900, 870])} s={ip(f, [0, 33], [1.8, 2.0])}>
        <Sala>
          <Persona r={SOFI} x={540} y={1250} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={piensa} />
        </Sala>
      </Cam>
      {[0, 1, 2].map((k) => <text key={k} x={720 + k * 110} y={640 - k * 70} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130 - k * 20} fill="#ffd23f" stroke={INK} strokeWidth={6} paintOrder="stroke" transform={`rotate(${Math.sin(f / 4 + k) * 10},${720 + k * 110},${640 - k * 70})`} opacity={pop(f, k * 5)}>?</text>)}
    </Stage>
  );
};

const P5: React.FC = () => { // Tranquila, no es que no te limpies bien,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 70], [1.05, 1.15])}>
        <Bano lavaboY={1500}>
          <Persona r={SOFI_BATA} x={460} y={1330} s={0.85} cabeza={{ boca: 'culpable', cejas: 'preocupado', sudor: 1, mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [330, -40], mano: 'abierta' }} />
        </Bano>
      </Cam>
      {f > 24 && <g transform={`translate(780,560) scale(${pop(f, 24)})`}>
        <rect x={-170} y={-60} width={340} height={110} rx={20} fill="#fff" {...P} />
        <text x={0} y={22} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={64} fill={INK}>¿sucio?</text>
      </g>}
      {f > 40 && <Tache x={940} y={500} s={pop(f, 40)} />}
    </Stage>
  );
};

const P6: React.FC = () => { // aunque más de uno lo piense.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 66], [1.05, 1.15])}>
        <Sala>
          <Persona r={LEO} x={330} y={1260} s={0.8} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [1, 0], parpado: 0.4 }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [150, -60], mano: 'abierta' }} />
          <Persona r={VALE} x={760} y={1260} s={0.8} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [-1, 0], parpado: 0.4 }} brazoI={{ e: [-220, 60], m: [-150, -60], mano: 'abierta' }} brazoD={abajoD} />
        </Sala>
      </Cam>
      <g transform={`translate(540,600) scale(${pop(f, 10)})`}>
        <ellipse rx={220} ry={150} fill="#fff" {...P} />
        <circle cx={-60} cy={190} r={26} fill="#fff" {...P} /><circle cx={-90} cy={250} r={14} fill="#fff" {...P} strokeWidth={4} />
        <DuraznoR x={0} y={10} s={0.55} c={TONOS[3]} sombra={false} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${-150 + k * 20},${-60 + k * 30} q-20,-20 0,-40 q20,-20 0,-40`} fill="none" stroke="#8ab84a" strokeWidth={8} strokeLinecap="round" />)}
      </g>
      {f > 30 && <text x={540} y={820} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={80} fill="#ff5a6a" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={pop(f, 30)}>¡FALSO!</text>}
    </Stage>
  );
};

const Y0 = 720;
const P7: React.FC = () => { // Ahí la piel tiene más células que producen color
  const f = useCurrentFrame();
  return (
    <Lamina cy={ip(f, [0, 83], [1100, 1060])} s={ip(f, [0, 83], [1.0, 1.1])}>
      <PielR y0={Y0} n={Math.min(9, 3 + Math.floor(f / 8))} melanina={ip(f, [20, 70], [0.2, 0.5])} />
      <ReglaCapas x={60} capas={[[Y0, Y0 + 200, 'Epidermis'], [Y0 + 200, 1700, 'Dermis']]} o={pop(f, 6)} />
      <Callout x={330} y={unionY(Y0, 330) - 6} tx={420} ty={1240} t="Melanocitos" o={pop(f, 14)} />
      <Callout x={640} y={Y0 + 60} tx={700} ty={Y0 - 110} t="Melanina" o={pop(f, 44)} />
    </Lamina>
  );
};

const P8: React.FC = () => { // que casi cualquier otra parte de tu cuerpo:
  const f = useCurrentFrame();
  const g = ip(f, [6, 50], [0, 1]);
  const barra = (x: number, h: number, c: string, t: string) => (
    <g>
      <rect x={x} y={1400 - h * g} width={200} height={h * g} fill={c} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      <text x={x + 100} y={1460} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={34} fill={TXT}>{t}</text>
    </g>
  );
  return (
    <Lamina>
      <Titulo t="Melanocitos por mm²" y={600} o={pop(f, 2)} />
      <line x1={160} y1={1400} x2={920} y2={1400} stroke={TXT} strokeWidth={4} />
      {barra(250, 380, TONOS[2], 'Otra piel')}
      {barra(630, 570, TONOS[4], 'Zona perianal')}
      <text x={730} y={1400 - 570 * g - 30} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={70} fill="#ffcf5a" stroke="#0b0b0d" strokeWidth={8} paintOrder="stroke" opacity={pop(f, 44)}>≈ +50 %</text>
    </Lamina>
  );
};

const P9: React.FC = () => { // es como si hubiera contratado un pintor extra
  const f = useCurrentFrame();
  return (
    <Lamina s={ip(f, [0, 67], [1.0, 1.08])}>
      <MelanocitoR x={540} y={1260} s={2.6 * pop(f, 0)} seed={3} />
      <Callout x={540} y={1260} tx={640} ty={1560} t="Melanocito" o={pop(f, 12)} />
      <Callout x={540 - 150} y={1260 - 300} tx={560} ty={820} t="Melanosomas" o={pop(f, 30)} />
      <Titulo t="El «pintor» de tu piel" y={620} o={pop(f, 40)} />
    </Lamina>
  );
};

const P10: React.FC = () => { // solo para esa zona.
  const f = useCurrentFrame();
  return (
    <Lamina cx={ip(f, [0, 53], [540, 600])} cy={ip(f, [0, 53], [1060, 940])} s={ip(f, [0, 53], [1.1, 1.8])}>
      <PielR y0={Y0} n={9} melanina={ip(f, [4, 50], [0.5, 0.85])} />
      {/* melanosomas que viajan por las dendritas hacia los queratinocitos */}
      {Array.from({ length: 14 }).map((_, i) => { const ph = ((f + i * 7) / 40) % 1; const x = 200 + (i % 7) * 110; return <circle key={i} cx={x + Math.sin(i) * 20} cy={unionY(Y0, x) - 20 - ph * 140} r={4} fill="#2e1a0c" opacity={1 - ph * 0.5} />; })}
    </Lamina>
  );
};

const P11: React.FC = () => { // Y con los años el pintor se entusiasma:
  const f = useCurrentFrame();
  return (
    <Lamina>
      <Titulo t="Pigmento con la edad" y={620} o={pop(f, 2)} />
      <GraficaEdad t={ip(f, [4, 70], [0.05, 0.25])} />
    </Lamina>
  );
};

const P12: React.FC = () => { // la pubertad le da su primera mano,
  const f = useCurrentFrame();
  return (
    <Lamina>
      <Titulo t="Pigmento con la edad" y={620} />
      <GraficaEdad t={ip(f, [0, 50], [0.25, 0.42])} marca={ip(f, [10, 22], [0, 1])} />
      <Paso x={200} y={760} n={1} s={1.0 * pop(f, 4)} />
    </Lamina>
  );
};

const P13: React.FC = () => { // el embarazo la segunda,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.12}>
        <Sala>
          <Persona r={SOFI} x={430} y={1260} s={0.85} panza={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba', rubor: 1, mira: [1, 0] }} brazoI={{ e: [-200, 180], m: [-60, 260] }} brazoD={{ e: [200, 180], m: [60, 260] }} />
        </Sala>
      </Cam>
      <Paso x={200} y={560} n={2} s={1.3 * pop(f, 0)} />
      <Escala x={880} y={1080} nivel={ip(f, [10, 40], [2, 3])} s={0.7} />
    </Stage>
  );
};

const P14: React.FC = () => { // y cada cambio hormonal deja su firma.
  const f = useCurrentFrame();
  return (
    <Lamina>
      <GraficaEdad t={ip(f, [0, 60], [0.5, 1])} marca={ip(f, [0, 70], [2, 3.8])} />
      <Estradiol x={400} y={760} s={0.9} t={ip(f, [4, 40], [0, 1])} c="#ff8ac0" />
      <Etiq x={540} y={570} t="Estradiol" s={1.3} c="#ff8ac0" o={pop(f, 30)} />
    </Lamina>
  );
};

const P15: React.FC = () => { // Súmale la fricción de la ropa ajustada,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a3a5a', '#0a0e18']} bokeh={false}>
      <JeansR x={540} y={1150} s={1.4} aprieta={1} />
      {[0, 1].map((k) => { const d = Math.sin(f / 3 + k * 2) * 60; return <path key={k} transform={`translate(${540 + d},${1060 + k * 140})`} d="M-80,0 L80,0 M54,-22 L80,0 L54,22 M-54,-22 L-80,0 L-54,22" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />; })}
      <Titulo t="Fricción" y={620} o={pop(f, 6)} s={1.3} />
    </Stage>
  );
};

const P16: React.FC = () => { // de caminar
  const f = useCurrentFrame();
  const paso = Math.sin(f / 3);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540 + f * 3} cy={1060} s={1.1}>
        <Parque>
          <Persona r={SOFI_JEANS} x={400 + f * 6} y={1300 - Math.abs(paso) * 16} s={0.8} inclina={paso * 4} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} brazoI={{ e: [-220, 180], m: [-200 + paso * 80, 360] }} brazoD={{ e: [220, 180], m: [200 - paso * 80, 360] }} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // y de sentarte todos los días,
  const f = useCurrentFrame();
  const dia = Math.floor(f / 6) % 7;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.1}>
        <Oficina mesaY={1420}>
          <Persona r={SOFI_JEANS} x={540} y={1300} s={0.8} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.3, mira: [0, 0.5] }} brazoI={{ e: [-220, 120], m: [-120, 240] }} brazoD={{ e: [220, 120], m: [120, 240] }} />
        </Oficina>
      </Cam>
      <g transform="translate(850,560)">
        <rect x={-120} y={-120} width={240} height={230} rx={16} fill="#fff" {...P} />
        <rect x={-120} y={-120} width={240} height={60} fill="#ff5a6a" stroke={INK} strokeWidth={6} />
        <text x={0} y={70} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={60} fill={INK}>{['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'][dia]}</text>
      </g>
    </Stage>
  );
};

const P18: React.FC = () => { // y la piel responde oscureciéndose:
  const f = useCurrentFrame();
  return (
    <Lamina s={ip(f, [0, 76], [1.0, 1.1])}>
      <PielR y0={Y0} n={9} melanina={ip(f, [16, 70], [0.4, 1])} />
      {[0, 1].map((k) => { const d = Math.sin(f / 3 + k * 2) * 120; return <g key={'fr' + k} opacity={ip(f, [0, 8, 50, 66], [0, 1, 1, 0.3])} transform={`translate(${380 + k * 340 + d},${Y0 - 30})`}><path d="M-90,0 L90,0 M60,-24 L90,0 L60,24 M-60,-24 L-90,0 L-60,24" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      <Callout x={500} y={Y0 + 90} tx={560} ty={Y0 + 420} t="Más melanina" o={pop(f, 36)} />
    </Lamina>
  );
};

const P19: React.FC = () => { // bronceado sin playa ni vacaciones.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.05}>
        <Oficina mesaY={1420} silla={false}>
          <rect x={330} y={1000} width={420} height={440} rx={50} fill="#2a2a36" {...P} />
          <DuraznoR x={540} y={1240} s={1.15} c={TONOS[3]} />
        </Oficina>
      </Cam>
      <g transform={`translate(830,560) scale(${0.8 * pop(f, 20)})`}>
        <circle r={130} fill="#ffc06a" {...P} />
        <path d="M-90,60 Q0,20 90,60 L90,80 L-90,80 Z" fill="#2fa8c8" />
        <path d="M-20,70 Q-10,-20 20,-60" fill="none" stroke="#a8743a" strokeWidth={14} />
        <path d="M20,-60 q50,-20 80,10 M20,-60 q-40,-30 -80,0 M20,-60 q10,-40 50,-50" fill="none" stroke="#4cba4a" strokeWidth={12} strokeLinecap="round" />
      </g>
      {f > 40 && <Tache x={940} y={460} s={pop(f, 40)} />}
    </Stage>
  );
};

const P20: React.FC = () => { // Y ni se te ocurra el limón o el bicarbonato:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a1a1e', '#120406']} bokeh={false}>
      <g transform={`translate(540,640) scale(${pop(f, 0)})`}><path d="M0,-110 L110,80 L-110,80 Z" fill="#ffd23f" {...P} /><rect x={-10} y={-50} width={20} height={80} rx={8} fill={INK} /><circle cx={0} cy={56} r={11} fill={INK} /></g>
      <LimonR x={330} y={1150} s={0.95 * pop(f, 26)} r={-6} />
      <BicarbR x={790} y={1220} s={0.95 * pop(f, 40)} />
    </Stage>
  );
};

const P21: React.FC = () => { // eso no aclara,
  const f = useCurrentFrame();
  return (
    <Lamina>
      <Escala x={460} y={1120} nivel={4} s={1.1} />
      <path d="M720,1300 L720,880 M660,940 L720,880 L780,940" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
      {f > 6 && <Tache x={720} y={1080} s={1.3 * pop(f, 6)} />}
    </Lamina>
  );
};

const P22: React.FC = () => { // eso quema,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6);
  return (
    <Lamina cx={540 + sx} cy={1080 + sy}>
      <PielR y0={Y0} n={9} melanina={0.7} inflama={ip(f, [0, 10], [0, 1])} />
      <rect x={-200} y={Y0 - 6} width={1500} height={220} fill="#e8202a" opacity={ip(f, [0, 10], [0, 0.35])} style={{ mixBlendMode: 'multiply' }} />
      <Callout x={540} y={Y0 + 40} tx={600} ty={Y0 - 150} t="Irritación" o={pop(f, 4)} />
    </Lamina>
  );
};

const P23: React.FC = () => { // y terminas peor.
  const f = useCurrentFrame();
  return (
    <Lamina>
      <PielR y0={Y0} n={9} melanina={ip(f, [0, 40], [0.7, 1.4])} inflama={ip(f, [0, 40], [1, 0.4])} f0={-20} />
      <Callout x={420} y={Y0 + 90} tx={480} ty={Y0 - 150} t="Mancha posinflamatoria" o={pop(f, 8)} />
      <Tache x={860} y={1480} s={1.2 * pop(f, 20)} />
    </Lamina>
  );
};

const P24: React.FC = () => { // Tu cuerpo no está mal ni está sucio:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 88], [1.15, 1.25])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={360} y={1280} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 40], m: [330, -60], mano: 'abierta' }} />
          <Persona r={SOFI} x={760} y={1280} s={0.8} cabeza={{ boca: f > 40 ? 'grande' : 'o', cejas: 'arriba', rubor: 1, mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      {f > 20 && <Palomita x={540} y={560} s={1.4 * pop(f, 20)} />}
    </Stage>
  );
};

const P25: React.FC = () => { // cada persona tiene su propio tono ahí,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a3a24', '#140a06']} bokeh={false}>
      {TONOS.map((c, i) => <DuraznoR key={c} x={230 + (i % 3) * 310} y={900 + Math.floor(i / 3) * 480} s={0.8 * pop(f, i * 6)} c={mix(c, DURAZNO, 0.25)} />)}
    </Stage>
  );
};

const P26: React.FC = () => { // único como su huella digital.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 105], [1060, 1020])} s={ip(f, [0, 40, 105], [1.05, 1.2, 1.25])}>
        <Sala>
          <Persona r={SOFI} x={330} y={1280} s={0.8} cabeza={{ boca: 'grande', cejas: 'picaro', ojoGuino: f > 40, rubor: 0.6 }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [330, -40], mano: 'abierta' }} />
        </Sala>
      </Cam>
      <HuellaR x={760} y={820} s={0.95 * pop(f, 4)} c={TONOS[5]} t={lin(f, [4, 50], [0, 1])} />
      {f > 55 && <Palomita x={920} y={560} s={pop(f, 55)} />}
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [90, P2, 'barrido'], [172, P3, 'destello'], [203, P4, 'zoom'], [236, P5, 'barrido'], [306, P6, 'empuje'], [372, P7, 'iris'],
  [455, P8, 'zoom'], [536, P9, 'barrido'], [603, P10, 'empuje'], [656, P11, 'destello'], [730, P12, 'barrido'], [794, P13, 'zoom'],
  [839, P14, 'empuje'], [924, P15, 'barrido'], [990, P16, 'empuje'], [1007, P17, 'barrido'], [1068, P18, 'iris'], [1144, P19, 'zoom'],
  [1231, P20, 'destello'], [1304, P21, 'barrido'], [1335, P22, 'zoom'], [1356, P23, 'empuje'], [1412, P24, 'fundido'], [1500, P25, 'barrido'],
  [1579, P26, 'destello'],
];
const CLAVES = ['sol…', 'oscura:', 'ano.', 'limpies', 'células', 'color', 'pintor', 'entusiasma:', 'pubertad', 'embarazo', 'hormonal', 'fricción', 'ajustada,', 'caminar', 'sentarte', 'oscureciéndose:', 'bronceado', 'limón', 'bicarbonato:', 'quema,', 'sucio:', 'tono', 'huella'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
