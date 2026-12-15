/**
 * ¿Por qué el ano es la piel más oscura? (2026-12-15, guion del usuario; estilo predeterminado v6 + láminas) — 54,3 s + remate
 * Tema íntimo tratado con metáforas: el durazno (con censura) en lugar de anatomía, el melanocito «pintor» con boina y brocha,
 * láminas de piel en corte (más melanocitos, fricción → más melanina, irritación por limón/bicarbonato), muestrario de tonos y huella.
 * Protagonista: Sofi (con Leo, Vale y la Dra. Lupe). Nada explícito: nunca se dibuja la zona.
 * Fuentes: Healthline (dermatóloga), hiperpigmentación perianal fisiológica (Plastic Surgery Key), MSD Manuals (hiperpigmentación).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Hormona } from '../../lib/Utileria';
import { Consultorio, Playa, Sala } from '../../lib/Invierno';
import { Bano, Parque } from '../../lib/Escenas2';
import { Oficina } from '../../lib/Lugares';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache } from '../../lib/Cancer';
import { Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1684;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LEO = REPARTO.leo, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const SOFI_PLAYA: Rasgos = { ...SOFI, ropa: 'tirantes', color: '#ff7a5a', colorS: '#e05a3a', manga: 'ninguna' };
const SOFI_BATA: Rasgos = { ...SOFI, ropa: 'albornoz', color: '#f4b8d0', colorS: '#d898b0', manga: 'larga' };
const SOFI_JEANS: Rasgos = { ...SOFI, color: '#3f6fc8', colorS: '#2a54a8' };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const piensa: Br = { e: [200, 160], m: [90, -10], mano: 'puño' };
const TONOS = ['#f6c7a8', '#e0a47a', '#c8845a', '#a8683e', '#7a4a2a', '#5a3420'];
const PINTURA = '#6a3e22';

/** Durazno kawaii: la metáfora de la zona (nunca se dibuja anatomía) */
const Durazno: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; ojos?: 'normal' | 'feliz' | 'sueño' | 'cerrados' | 'susto' | 'enojo';
  boca?: 'sonrisa' | 'o' | 'plana' | 'triste' | 'grande'; lentes?: boolean; censura?: number; curita?: boolean; sombra?: number; rubor?: boolean }> =
  ({ x, y, s = 1, r = 0, c = '#ffa77a', ojos = 'feliz', boca = 'sonrisa', lentes = false, censura = 0, curita = false, sombra = 0, rubor = true }) => {
    const f = useCurrentFrame();
    return (
      <g transform={`translate(${x},${y + Math.sin(f / 7) * 5}) rotate(${r}) scale(${s})`}>
        <ellipse cx={0} cy={150} rx={130} ry={18} fill="#000" opacity={0.2} />
        <path d="M0,-118 Q-40,-170 -60,-150 Q-140,-140 -150,-30 Q-156,90 -40,138 Q0,150 40,138 Q156,90 150,-30 Q140,-140 60,-150 Q40,-170 0,-118 Z" fill={c} {...P} />
        <path d="M0,-116 Q-30,0 -6,130" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
        <ellipse cx={-80} cy={-70} rx={26} ry={42} fill="#fff" opacity={0.35} transform="rotate(-25,-80,-70)" />
        <path d="M0,-130 Q30,-200 110,-196 Q80,-130 0,-130 Z" fill="#5ab84a" {...P} strokeWidth={5} />
        <path d="M0,-130 L-6,-170" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        {sombra > 0 && <path d="M0,-118 Q-40,-170 -60,-150 Q-140,-140 -150,-30 Q-156,90 -40,138 Q0,150 40,138 Q156,90 150,-30 Q140,-140 60,-150 Q40,-170 0,-118 Z" fill="#2a1a3a" opacity={0.45 * sombra} />}
        <Ojitos x={0} y={-10} sep={50} r={22} tipo={ojos} piel={c} />
        {rubor && <><ellipse cx={-86} cy={30} rx={22} ry={12} fill="#ff6a7a" opacity={0.5} /><ellipse cx={86} cy={30} rx={22} ry={12} fill="#ff6a7a" opacity={0.5} /></>}
        <Boquita x={0} y={40} tipo={boca} w={20} />
        {lentes && <g><path d="M-100,-16 L100,-16" stroke={INK} strokeWidth={8} /><rect x={-100} y={-30} width={84} height={44} rx={16} fill="#1a1218" /><rect x={16} y={-30} width={84} height={44} rx={16} fill="#1a1218" /><path d="M-88,-20 l24,0 M28,-20 l24,0" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} /></g>}
        {curita && <g transform="translate(70,80) rotate(-30)"><rect x={-50} y={-18} width={100} height={36} rx={16} fill="#f8d8b0" stroke={INK} strokeWidth={4} /><rect x={-16} y={-14} width={32} height={28} fill="#e8b888" /></g>}
        {censura > 0 && <g opacity={censura} transform={`rotate(${-8 + Math.sin(f / 6) * 2})`}>
          <rect x={-190} y={50} width={380} height={70} rx={10} fill={INK} />
          <text x={0} y={100} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={42} fill="#fff" letterSpacing={4}>CENSURADO</text>
        </g>}
      </g>
    );
  };

/** Melanocito «pintor»: boina, brocha y pintura café */
const Pintor: React.FC<{ x: number; y: number; s?: number; brocha?: number; ojos?: 'normal' | 'feliz' | 'enojo' | 'susto'; boca?: 'sonrisa' | 'grande' | 'o'; firma?: boolean }> =
  ({ x, y, s = 1, brocha = 0, ojos = 'feliz', boca = 'sonrisa', firma = false }) => {
    const f = useCurrentFrame();
    const bx = 150 + Math.sin(f / 3) * 30 * brocha, by = -60 + Math.cos(f / 3) * 40 * brocha;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {[0, 1, 2, 3, 4].map((i) => { const a = Math.PI * 0.55 + i * 0.42 + Math.sin(f / 12 + i) * 0.08; return <g key={i}><path d={`M0,0 Q${Math.cos(a + .3) * 70},${Math.sin(a + .3) * 70} ${Math.cos(a) * 150},${Math.sin(a) * 150}`} fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" /><path d={`M0,0 Q${Math.cos(a + .3) * 70},${Math.sin(a + .3) * 70} ${Math.cos(a) * 150},${Math.sin(a) * 150}`} fill="none" stroke="#a8724a" strokeWidth={18} strokeLinecap="round" /><circle cx={Math.cos(a) * 150} cy={Math.sin(a) * 150} r={13} fill="#4a2a14" /></g>; })}
        {/* brazo con brocha */}
        <path d={`M60,-20 Q120,-60 ${bx - 30},${by + 20}`} fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" />
        <path d={`M60,-20 Q120,-60 ${bx - 30},${by + 20}`} fill="none" stroke="#a8724a" strokeWidth={18} strokeLinecap="round" />
        <g transform={`translate(${bx},${by}) rotate(${firma ? 20 : -35})`}>
          <rect x={-60} y={-9} width={90} height={18} rx={8} fill="#e8b860" {...P} strokeWidth={4} />
          <rect x={30} y={-16} width={24} height={32} fill="#c8ccd8" {...P} strokeWidth={4} />
          <path d="M54,-20 Q100,-14 108,0 Q100,14 54,20 Z" fill={PINTURA} {...P} strokeWidth={4} />
        </g>
        <circle r={86} fill="#c8946a" {...P} />
        {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 56 * rnd(i)} cy={20 + Math.sin(i * 2.4) * 40 * rnd(i)} r={7} fill="#5a341a" />)}
        <Ojitos y={-6} sep={28} r={16} tipo={ojos} piel="#c8946a" /><Boquita y={36} tipo={boca} w={16} />
        {/* boina */}
        <g transform="translate(-10,-80) rotate(-14)">
          <ellipse cx={0} cy={0} rx={96} ry={34} fill="#d0303a" {...P} />
          <path d="M-6,-34 l4,-22" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        </g>
      </g>
    );
  };

/** Lámina: piel en corte (cartoon) con melanocitos en la base y melanina subiendo */
const PielCorte: React.FC<{ y0?: number; n?: number; melanina?: number; irrita?: number; quema?: number; friccion?: number; caras?: boolean }> =
  ({ y0 = 900, n = 3, melanina = 0, irrita = 0, quema = 0, friccion = 0, caras = true }) => {
    const f = useCurrentFrame();
    const sup = (x: number) => y0 + Math.sin(x / 140) * 18;
    const base = (x: number) => y0 + 230 + Math.sin(x / 90) * 40;
    const sx = Array.from({ length: 23 }).map((_, i) => -60 + i * 55);
    const top = sx.map((x) => `${x},${sup(x)}`).join(' L');
    const bot = sx.slice().reverse().map((x) => `${x},${base(x)}`).join(' L');
    const mx = Array.from({ length: n }).map((_, i) => 100 + (i + 0.5) * (880 / n));
    return (
      <g>
        {/* dermis */}
        <rect x={-100} y={y0 + 100} width={1280} height={900} fill="#f2b8b0" {...P} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-100,${y0 + 330 + i * 70} Q300,${y0 + 300 + i * 70 + Math.sin(i) * 30} 540,${y0 + 340 + i * 70} T1180,${y0 + 320 + i * 70}`} fill="none" stroke="#e898a0" strokeWidth={10} opacity={0.6} />)}
        {/* epidermis */}
        <path d={`M${top} L${bot} Z`} fill={TONOS[0]} {...P} />
        <path d={`M${top} L${bot} Z`} fill={PINTURA} opacity={0.55 * melanina} />
        {Array.from({ length: 4 }).map((_, row) => sx.slice(0, 21).map((x, c) => <ellipse key={row + '-' + c} cx={x + 28 + (row % 2) * 26} cy={sup(x) + 40 + row * 46} rx={22} ry={14} fill="none" stroke="#c8846a" strokeWidth={3} opacity={0.5} />))}
        {/* gránulos de melanina */}
        {melanina > 0 && Array.from({ length: 90 }).map((_, i) => { const x = -40 + rnd(i) * 1160; const t = rnd(i + 7); return <circle key={'g' + i} cx={x} cy={base(x) - 20 - t * 190 * melanina} r={6 + rnd(i + 3) * 4} fill="#4a2a14" opacity={Math.min(1, melanina * 1.4)} />; })}
        {/* melanocitos */}
        {mx.map((x, i) => (
          <g key={'m' + i} transform={`translate(${x},${base(x) - 10}) scale(${0.42 * pop(f, i * 3)})`}>
            {[0, 1, 2, 3, 4].map((k) => { const a = -Math.PI * 0.85 + k * 0.42 + Math.sin(f / 10 + k + i) * 0.1; return <path key={k} d={`M0,0 Q${Math.cos(a + .3) * 80},${Math.sin(a + .3) * 80} ${Math.cos(a) * 170},${Math.sin(a) * 170}`} fill="none" stroke="#7a4a2a" strokeWidth={22} strokeLinecap="round" />; })}
            <circle r={70} fill="#a8724a" {...P} strokeWidth={8} />
            {caras && <><Ojitos y={-6} sep={24} r={14} tipo="feliz" piel="#a8724a" /><Boquita y={28} tipo="sonrisa" w={14} /></>}
          </g>
        ))}
        {/* fricción: flechas que van y vienen sobre la superficie */}
        {friccion > 0 && [0, 1].map((k) => { const d = Math.sin(f / 3 + k * 2) * 120; return <g key={'fr' + k} opacity={friccion} transform={`translate(${380 + k * 340 + d},${y0 - 70 - k * 50})`}><path d="M-90,0 L90,0 M60,-24 L90,0 L60,24 M-60,-24 L-90,0 L-60,24" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
        {friccion > 0 && Array.from({ length: 6 }).map((_, i) => { const ph = (f / 10 + i / 6) % 1; return <path key={'ch' + i} transform={`translate(${200 + rnd(i) * 700},${y0 - 10 - ph * 60})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#ffd23f" opacity={friccion * (1 - ph)} />; })}
        {irrita > 0 && <path d={`M${top} L${bot} Z`} fill="#ff3a3a" opacity={0.45 * irrita} />}
        {irrita > 0 && Array.from({ length: 10 }).map((_, i) => <circle key={'ir' + i} cx={60 + i * 105} cy={sup(60 + i * 105) + 10} r={14 + Math.sin(f / 4 + i) * 4} fill="#ff2a2a" opacity={0.6 * irrita} />)}
        {quema > 0 && Array.from({ length: 7 }).map((_, i) => { const x = 120 + i * 140, h = 90 + Math.sin(f / 2 + i * 1.7) * 30; return <g key={'q' + i} opacity={quema} transform={`translate(${x},${sup(x) - 6})`}><path d={`M-34,0 Q-40,${-h * 0.6} 0,${-h} Q40,${-h * 0.6} 34,0 Z`} fill="#ff7a1a" {...P} strokeWidth={5} /><path d={`M-16,0 Q-18,${-h * 0.4} 0,${-h * 0.6} Q18,${-h * 0.4} 16,0 Z`} fill="#ffd23f" /></g>; })}
      </g>
    );
  };

/** Muestra de tono (chip de pintura) */
const Muestra: React.FC<{ x: number; y: number; nivel: number; s?: number }> = ({ x, y, nivel, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-260} width={160} height={520} rx={20} fill="#fff" {...P} />
    {TONOS.map((c, i) => <rect key={c} x={-60} y={-240 + i * 82} width={120} height={72} rx={10} fill={c} stroke={INK} strokeWidth={i === Math.round(nivel) ? 10 : 3} />)}
    <path d={`M-110,${-204 + Math.min(5, nivel) * 82} l-40,-26 l0,52 Z`} fill="#ffd23f" {...P} strokeWidth={5} />
  </g>
);

/** Sol con cara */
const Sol: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'susto' | 'sueño' }> = ({ x, y, s = 1, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${f / 3})`}>
      {Array.from({ length: 12 }).map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-18,-120 L0,-170 L18,-120 Z" fill="#ffb300" {...P} strokeWidth={5} />)}
      <circle r={110} fill="#ffd23f" {...P} />
      <g transform={`rotate(${-f / 3})`}><Ojitos y={-10} sep={34} r={16} tipo={ojos} piel="#ffd23f" /><Boquita y={34} tipo="sonrisa" w={22} /></g>
    </g>
  );
};

/** Sombrilla de playa */
const Sombrilla: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-300 L10,260" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M0,-300 L10,260" stroke="#f4ecd8" strokeWidth={10} strokeLinecap="round" />
    <path d="M-330,-170 Q0,-460 330,-170 Q275,-205 220,-170 Q165,-205 110,-170 Q55,-205 0,-170 Q-55,-205 -110,-170 Q-165,-205 -220,-170 Q-275,-205 -330,-170 Z" fill="#ff5a6a" {...P} />
    {[-220, 0, 220].map((k) => <path key={k} d={`M${k * 0.15},-310 Q${k * 0.6},-260 ${k},-174`} fill="none" stroke="#fff" strokeWidth={30} opacity={0.8} />)}
  </g>
);

/** Rollo de papel de baño con cara */
const Papel: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'susto' | 'enojo' | 'normal' }> = ({ x, y, s = 1, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6) * 6}) scale(${s})`}>
      <path d="M70,-60 L70,180 Q90,200 110,180 L110,40" fill="#fff" {...P} strokeWidth={5} />
      <rect x={-90} y={-100} width={180} height={200} rx={20} fill="#fff" {...P} />
      <ellipse cx={0} cy={-100} rx={90} ry={26} fill="#f4f4f4" {...P} strokeWidth={5} />
      <ellipse cx={0} cy={-100} rx={30} ry={10} fill="#c8a070" stroke={INK} strokeWidth={4} />
      <Ojitos y={-10} sep={30} r={16} tipo={ojos} piel="#fff" /><Boquita y={34} tipo={ojos === 'susto' ? 'o' : 'sonrisa'} w={16} />
    </g>
  );
};

/** Jabón con burbujas */
const Jabon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2, 3].map((k) => { const ph = (f / 30 + k / 4) % 1; return <circle key={k} cx={-60 + k * 40 + Math.sin(ph * 6) * 14} cy={-90 - ph * 160} r={14 + k * 4} fill="#bfefff" stroke={INK} strokeWidth={3} opacity={1 - ph} />; })}
      <rect x={-100} y={-60} width={200} height={120} rx={46} fill="#9ad8ff" {...P} />
      <Ojitos y={-4} sep={30} r={14} tipo="feliz" piel="#9ad8ff" /><Boquita y={26} tipo="sonrisa" w={14} />
    </g>
  );
};

/** Limón villano */
const Limon: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'enojo' | 'susto' | 'feliz' }> = ({ x, y, s = 1, r = 0, ojos = 'enojo' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5) * 8}) rotate(${r}) scale(${s})`}>
      <path d="M-170,0 Q-200,-20 -150,-50 Q-60,-150 80,-120 Q160,-100 170,-30 Q210,0 170,30 Q140,130 0,130 Q-150,120 -170,0 Z" fill="#ffe040" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-110 + rnd(i) * 220} cy={-70 + rnd(i + 2) * 140} r={4} fill="#d8b820" />)}
      <path d="M-40,-130 Q-10,-190 60,-180 Q30,-130 -40,-130 Z" fill="#5ab84a" {...P} strokeWidth={5} />
      <Ojitos y={-10} sep={44} r={20} tipo={ojos} piel="#ffe040" />
      {ojos === 'enojo' && <path d="M-80,-50 L-24,-32 M80,-50 L24,-32" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      <Boquita y={50} tipo={ojos === 'feliz' ? 'sonrisa' : 'grande'} w={24} />
    </g>
  );
};

/** Caja de bicarbonato villana */
const Bicarbonato: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.cos(f / 5) * 8}) rotate(${r}) scale(${s})`}>
      {[0, 1, 2].map((k) => { const ph = (f / 20 + k / 3) % 1; return <circle key={k} cx={-40 + k * 40} cy={-190 - ph * 80} r={8 + ph * 12} fill="#fff" opacity={0.8 * (1 - ph)} />; })}
      <path d="M-110,-170 L110,-170 L120,170 L-120,170 Z" fill="#f4f6f8" {...P} />
      <rect x={-110} y={-170} width={220} height={70} fill="#ff7a1a" {...P} strokeWidth={5} />
      <text x={0} y={-122} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke">BICARB.</text>
      <Ojitos y={10} sep={40} r={18} tipo="enojo" piel="#f4f6f8" />
      <path d="M-70,-26 L-22,-10 M70,-26 L22,-10" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <Boquita y={80} tipo="grande" w={26} />
    </g>
  );
};

/** Jeans ajustados (de frente, sin cuerpo) que aprietan */
const Jeans: React.FC<{ x: number; y: number; s?: number; aprieta?: number }> = ({ x, y, s = 1, aprieta = 0 }) => {
  const f = useCurrentFrame();
  const k = 1 - 0.08 * aprieta * Math.abs(Math.sin(f / 4));
  return (
    <g transform={`translate(${x},${y}) scale(${s * k},${s})`}>
      <path d="M-160,-260 L160,-260 L180,300 L40,300 L0,-40 L-40,300 L-180,300 Z" fill="#3f6fc8" {...P} />
      <rect x={-164} y={-290} width={328} height={50} rx={8} fill="#2a54a8" {...P} strokeWidth={5} />
      <circle cx={0} cy={-265} r={12} fill="#e8b860" stroke={INK} strokeWidth={4} />
      <path d="M0,-240 L0,-80" stroke="#2a54a8" strokeWidth={6} />
      <path d="M-120,-220 Q-80,-160 -30,-200 M120,-220 Q80,-160 30,-200" fill="none" stroke="#ffd23f" strokeWidth={5} strokeDasharray="10 8" />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 150},${200} l${sg * 30},0`} stroke="#2a54a8" strokeWidth={8} />)}
    </g>
  );
};

/** Hoja de contrato con firma que se escribe sola */
const Contrato: React.FC<{ x: number; y: number; s?: number; t: number; titulo?: string }> = ({ x, y, s = 1, t, titulo = 'CONTRATO' }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-6)`}>
    <rect x={-150} y={-200} width={300} height={400} rx={12} fill="#fffaf0" {...P} />
    <text x={0} y={-140} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill={INK}>{titulo}</text>
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-110} x2={110 - (i % 2) * 40} y1={-90 + i * 44} y2={-90 + i * 44} stroke="#b8b0a0" strokeWidth={8} strokeLinecap="round" />)}
    <path d="M-110,130 q20,-50 40,0 t40,0 q10,-40 30,-10 t50,-10" fill="none" stroke={PINTURA} strokeWidth={8} strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - t)} />
    <line x1={-120} x2={120} y1={150} y2={150} stroke={INK} strokeWidth={4} />
  </g>
);

/** Huella digital con el tono del dueño */
const Huella: React.FC<{ x: number; y: number; s?: number; c?: string; t?: number }> = ({ x, y, s = 1, c = '#a8683e', t = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={200} ry={260} fill="#fff4e8" {...P} />
    {Array.from({ length: 9 }).map((_, i) => {
      const rx = 30 + i * 19, ry = 44 + i * 25, l = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
      return <ellipse key={i} cx={(i % 3) * 3} cy={10 + i * 2} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round"
        strokeDasharray={`${l * 0.78} ${l}`} strokeDashoffset={l * (1 - t)} transform={`rotate(${i * 23},0,10)`} />;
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
          <Sol x={820} y={420} s={0.9} />
          <Persona r={SOFI_PLAYA} x={420} y={1380} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', parpado: 0.5, rubor: 0.6, mira: [1, -0.6] }} brazoI={{ e: [-240, -40], m: [-150, -230] }} brazoD={{ e: [240, -40], m: [150, -230] }} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // y aun así es la más oscura:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 82], [1.05, 1.15])}>
        <Playa horizonte={1060}>
          <Sol x={880} y={380} s={0.7} ojos="susto" />
          <Sombrilla x={500} y={1300} s={1.05} />
          <rect x={160} y={1120} width={700} height={460} fill="#2a1a3a" opacity={0.25} />
          <Durazno x={500} y={1430} s={1.0} c={TONOS[3]} ojos="feliz" lentes />
        </Playa>
      </Cam>
      <Muestra x={900} y={1100} nivel={ip(f, [8, 40], [0, 5])} s={0.75 * pop(f, 4)} />
    </Stage>
  );
};

const P3: React.FC = () => { // el ano.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f < 10 ? 12 : 0);
  return (
    <Info c={['#ff8a6a', '#3a0a10']} tarjeta={false}>
      <Durazno x={540 + sx} y={1120 + sy} s={2.0 * pop(f, 0)} c="#ffa77a" ojos="susto" boca="o" censura={pop(f, 4)} />
      <Impacto x={540} y={1120} t={f / 12} r={380} c="#fff" />
    </Info>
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
      {[0, 1, 2].map((k) => <text key={k} x={720 + k * 110} y={640 - k * 70} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130 - k * 20} fill="#ffd23f" stroke={INK} strokeWidth={6} paintOrder="stroke" transform={`scale(1) rotate(${Math.sin(f / 4 + k) * 10},${720 + k * 110},${640 - k * 70})`} opacity={pop(f, k * 5)}>?</text>)}
    </Stage>
  );
};

const P5: React.FC = () => { // Tranquila, no es que no te limpies bien,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 70], [1.05, 1.15])}>
        <Bano lavaboY={1500}>
          <Persona r={SOFI_BATA} x={420} y={1330} s={0.85} cabeza={{ boca: 'culpable', cejas: 'preocupado', sudor: 1, mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [330, -40], mano: 'abierta' }} />
          <Papel x={760} y={1180} s={0.9} ojos="normal" />
          <Jabon x={800} y={1440} s={0.7} />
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
      <g transform={`translate(540,560) scale(${pop(f, 10)})`}>
        <ellipse rx={220} ry={150} fill="#fff" {...P} />
        <circle cx={-60} cy={190} r={26} fill="#fff" {...P} /><circle cx={-90} cy={250} r={14} fill="#fff" {...P} strokeWidth={4} />
        <Durazno x={0} y={10} s={0.6} c={TONOS[3]} ojos="susto" boca="o" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${-150 + k * 20},${-60 + k * 30} q-20,-20 0,-40 q20,-20 0,-40`} fill="none" stroke="#8ab84a" strokeWidth={8} strokeLinecap="round" />)}
      </g>
      {f > 30 && <text x={540} y={800} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={80} fill="#ff5a6a" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={pop(f, 30)}>¡FALSO!</text>}
    </Stage>
  );
};

const P7: React.FC = () => { // Ahí la piel tiene más células que producen color
  const f = useCurrentFrame();
  return (
    <Info c={['#f0907a', '#3a1210']}>
      <PielCorte y0={900} n={Math.min(7, 2 + Math.floor(f / 10))} melanina={ip(f, [20, 70], [0, 0.4])} />
      <Callout s={1.4} x={250} y={1110} tx={300} ty={640} t="Melanocitos" o={pop(f, 18)} />
      <Callout s={1.4} x={700} y={930} tx={760} ty={720} t="Melanina" o={pop(f, 48)} />
    </Info>
  );
};

const P8: React.FC = () => { // que casi cualquier otra parte de tu cuerpo:
  const f = useCurrentFrame();
  const g = ip(f, [6, 50], [0, 1]);
  return (
    <Info c={['#7a6ad8', '#1a1040']}>
      <line x1={180} y1={1420} x2={900} y2={1420} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <rect x={250} y={1420 - 260 * g} width={200} height={260 * g} rx={16} fill={TONOS[1]} {...P} />
      <rect x={630} y={1420 - 520 * g} width={200} height={520 * g} rx={16} fill={TONOS[4]} {...P} />
      <Etiq x={350} y={1490} t="Resto" s={1.4} />
      <Etiq x={730} y={1490} t="Esa zona" s={1.4} />
      <Durazno x={730} y={1420 - 520 * g - 110} s={0.45} c={TONOS[3]} ojos="feliz" />
      <Cifra x={420} y={720} texto="+ 50 %" s={0.6 * pop(f, 40)} />
    </Info>
  );
};

const P9: React.FC = () => { // es como si hubiera contratado un pintor extra
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb06a', '#3a1a08']} tarjeta={false}>
      <Contrato x={760} y={820} s={1.0 * pop(f, 0)} t={ip(f, [10, 50], [0, 1])} />
      <Pintor x={420} y={1230} s={1.3 * pop(f, 6)} ojos="feliz" boca="grande" firma />
      <Etiq x={540} y={1660} t="Pintor extra" s={1.6} c="#ffd23f" o={pop(f, 30)} />
    </Info>
  );
};

const P10: React.FC = () => { // solo para esa zona.
  const f = useCurrentFrame();
  const pinta = ip(f, [6, 48], [0, 1]);
  return (
    <Info c={['#ff8a6a', '#3a0a10']} tarjeta={false}>
      {/* lienzo en caballete */}
      <path d="M440,1600 L540,700 L640,1600 M380,1600 L540,700 M700,1600 L540,700" fill="none" stroke="#8a5a3a" strokeWidth={26} strokeLinecap="round" />
      <rect x={300} y={760} width={480} height={560} rx={10} fill="#fffaf0" {...P} />
      <Durazno x={540} y={1060} s={1.1} c={mix0(pinta)} ojos="feliz" boca="sonrisa" />
      <Pintor x={860} y={1360} s={0.9} brocha={1} ojos="feliz" />
    </Info>
  );
};
const mix0 = (t: number) => { // durazno → tono oscuro
  const a = [0xff, 0xa7, 0x7a], b = [0xa8, 0x68, 0x3e];
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
};

const P11: React.FC = () => { // Y con los años el pintor se entusiasma:
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb06a', '#3a1a08']} tarjeta={false}>
      {[0, 1, 2, 3, 4].map((k) => { const ph = ((f + k * 15) / 75) % 1; return <g key={k} transform={`translate(${200 + k * 170},${560 + ph * 300}) rotate(${ph * 160 - 40})`} opacity={1 - ph}><rect x={-60} y={-70} width={120} height={140} rx={10} fill="#fff" {...P} strokeWidth={5} /><rect x={-60} y={-70} width={120} height={36} fill="#ff5a6a" stroke={INK} strokeWidth={5} /><text y={40} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={48} fill={INK}>{2010 + k * 4}</text></g>; })}
      <g transform={`translate(540,${1220 - Math.abs(Math.sin(f / 5)) * 70})`}><Pintor x={0} y={0} s={1.4} brocha={1} ojos="feliz" boca="grande" /></g>
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={300 + k * 160} cy={1560 + Math.sin(k) * 30} r={30 + k * 6} fill={PINTURA} opacity={0.8} />)}
    </Info>
  );
};

const P12: React.FC = () => { // la pubertad le da su primera mano,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']}>
      <Paso x={200} y={640} n={1} s={1.3 * pop(f, 0)} />
      <Etiq x={300} y={665} t="Pubertad" s={1.5} a="start" o={pop(f, 4)} />
      <Hormona x={340} y={1100} s={1.0} c="#ff7ac0" baila={1} seed={1} />
      <Hormona x={340} y={1380} s={0.8} c="#7ac0ff" baila={1} seed={3} />
      <Muestra x={760} y={1200} nivel={ip(f, [14, 50], [1, 2])} s={0.9} />
    </Info>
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
      <Muestra x={880} y={1080} nivel={ip(f, [10, 40], [2, 3])} s={0.75} />
    </Stage>
  );
};

const P14: React.FC = () => { // y cada cambio hormonal deja su firma.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff8a6a', '#3a0a10']} tarjeta={false}>
      <Contrato x={600} y={1000} s={1.3} t={ip(f, [30, 75], [0, 1])} titulo="TU PIEL" />
      <Hormona x={280} y={1400} s={1.0} c="#ff7ac0" baila={1} seed={1} />
      <Hormona x={540} y={1500} s={0.9} c="#7ac0ff" baila={1} seed={2} />
      <Hormona x={800} y={1400} s={1.0} c="#b07aff" baila={1} seed={4} />
      <Etiq x={540} y={580} t="Hormonas" s={1.8} c="#ffd23f" o={pop(f, 6)} />
    </Info>
  );
};

const P15: React.FC = () => { // Súmale la fricción de la ropa ajustada,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a5ab0', '#0a1430']} tarjeta={false}>
      <Jeans x={540} y={1150} s={1.3} aprieta={1} />
      {Array.from({ length: 8 }).map((_, i) => { const ph = (f / 8 + i / 8) % 1; return <path key={i} transform={`translate(${300 + rnd(i) * 480},${1000 + rnd(i + 2) * 400 - ph * 80}) scale(${1 - ph})`} d="M0,-24 L7,-7 L24,0 L7,7 L0,24 L-7,7 L-24,0 L-7,-7 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} />; })}
      <Etiq x={540} y={640} t="Fricción" s={2.2} c="#ffd23f" o={pop(f, 6)} />
    </Info>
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
    <Info c={['#f0907a', '#3a1210']}>
      <PielCorte y0={900} n={7} friccion={ip(f, [0, 10, 50, 66], [0, 1, 1, 0])} melanina={ip(f, [20, 70], [0.3, 1])} />
      <Callout s={1.4} x={540} y={980} tx={560} ty={680} t="Más melanina" o={pop(f, 40)} />
    </Info>
  );
};

const P19: React.FC = () => { // bronceado sin playa ni vacaciones.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.05}>
        <Oficina mesaY={1420} silla={false}>
          <rect x={330} y={1000} width={420} height={440} rx={50} fill="#2a2a36" {...P} />
          <Durazno x={540} y={1240} s={1.15} c={TONOS[3]} ojos="feliz" boca="grande" lentes />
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
    <Info c={['#c84050', '#3a0410']} tarjeta={false}>
      <g transform={`translate(540,600) scale(${pop(f, 0)})`}><path d="M0,-110 L110,80 L-110,80 Z" fill="#ffd23f" {...P} /><rect x={-10} y={-50} width={20} height={80} rx={8} fill={INK} /><circle cx={0} cy={56} r={11} fill={INK} /></g>
      <Limon x={330} y={1150} s={1.1 * pop(f, 26)} r={-10} />
      <Bicarbonato x={780} y={1180} s={1.0 * pop(f, 40)} r={8} />
    </Info>
  );
};

const P21: React.FC = () => { // eso no aclara,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false}>
      <Muestra x={540} y={1120} nivel={3} s={1.2} />
      <path d="M760,1260 L760,880 M700,940 L760,880 L820,940" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
      {f > 6 && <Tache x={760} y={1060} s={1.3 * pop(f, 6)} />}
    </Info>
  );
};

const P22: React.FC = () => { // eso quema,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 8);
  return (
    <Info c={['#ff5a3a', '#3a0804']}>
      <g transform={`translate(${sx},${sy})`}><PielCorte y0={950} n={5} melanina={0.5} irrita={ip(f, [0, 8], [0, 1])} quema={ip(f, [2, 10], [0, 1])} caras={false} /></g>
      <Etiq x={540} y={720} t="¡Arde!" s={2.4} c="#ffd23f" o={pop(f, 4)} />
    </Info>
  );
};

const P23: React.FC = () => { // y terminas peor.
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false}>
      <Durazno x={540} y={1100} s={1.8} c={mix0(ip(f, [0, 30], [0.8, 1.1]))} ojos="cerrados" boca="triste" curita rubor={false} />
      {[0, 1, 2].map((k) => <circle key={k} cx={380 + k * 160} cy={830} r={16} fill="#ff3a3a" opacity={0.7} />)}
      <Tache x={860} y={680} s={pop(f, 12)} />
    </Info>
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
    <Info c={['#ffb06a', '#3a1a08']} tarjeta={false}>
      {TONOS.map((c, i) => (
        <Durazno key={c} x={230 + (i % 3) * 310} y={880 + Math.floor(i / 3) * 520} s={0.82 * pop(f, i * 6)} c={c} ojos={i % 2 ? 'feliz' : 'normal'} boca={i % 3 ? 'sonrisa' : 'grande'} />
      ))}
    </Info>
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
      <Huella x={760} y={820} s={0.95 * pop(f, 4)} c={TONOS[4]} t={ip(f, [4, 45], [0, 1])} />
      {f > 50 && <Palomita x={900} y={560} s={pop(f, 50)} />}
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
