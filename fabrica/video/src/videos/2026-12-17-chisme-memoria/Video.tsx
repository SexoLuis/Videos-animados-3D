/**
 * ¿Por qué te acuerdas perfecto de un chisme… y no de dónde dejaste las llaves? (2026-12-17, guion del usuario) — 66,3 s + remate
 * Receta «ilustrativa» + explicación detallada «superrealista pero cartoon» (regla del 17-dic): 36 planos de 1-3 s.
 * Gancho: Sofi le cuenta un chisme al barbudo → zoom extremo a su cabeza → cerebro de perfil con hipocampo y amígdala
 * encendidos (Impacto). Llaves perdidas, archivo del cerebro (cajón dorado vs. relleno), cueva de antepasados (confiable,
 * mentía, andaba con quién), red social del grupo, león; antropólogo con libreta, pastel de 2/3, burbujas con personas,
 * teléfono descompuesto (cadena de 5 con tarjetas que pierden piezas), barras de errores, hipocampo con sinapsis fuertes,
 * tarjeta de recuerdo (quién, con quién, dónde, qué cara), llaves al cajón de relleno, cerebro con binoculares y remate.
 * v2 (pedido del usuario): en «antepasados» (12-25 s) el reparto va de cavernícola: ropa de piel con manchas, greñas, barba y hueso en el pelo.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: el barbudo (con Sofi, Doña Rosa, Don Chema de antropólogo y la Dra. Lupe).
 * Fuentes: Dunbar et al. 1997 (Human Nature), revisión 2025 (Language and Cognition), Mesoudi, Whiten y Dunbar 2006 (BJP).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Sala, Sillon, Consultorio } from '../../lib/Invierno';
import { Reloj, Comedor, Vela } from '../../lib/Escenarios';
import { Laboratorio, Cocina, CalendarioPared } from '../../lib/Lugares';
import { Cerebro } from '../../lib/Cuerpo';
import { CabezaCorte } from '../../lib/Neuro';
import { Sinapsis, Ejes } from '../../lib/Ciencia';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 2044;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, ROSA = REPARTO.abuela, CHEMA = REPARTO.abuelo, LUPE = REPARTO.doctora, LEO = REPARTO.leo, VALE = REPARTO.deportista, GODIN = REPARTO.oficinista;
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const ORO = '#ffd23f';

// Antepasados (pedido del usuario): mismo reparto con ropa de piel, greñas y hueso en el pelo
const cav = (r: Rasgos, o: Partial<Rasgos> = {}): Rasgos => ({ ...r, ropa: 'piel', manga: 'ninguna', color: '#d8a050', colorS: '#8a5a2a', peinado: r.peinado === 'calvo' ? 'calvo' : 'greñas', lentes: false, lentesPasta: undefined, extras: ['hueso'], ...o });
const BARB_C: Rasgos = cav({ nombre: 'Barbudo', piel: '#f1b38a', pielS: '#dc9670', cachete: '#f0857f', peinado: 'greñas', pelo: '#1d191a', peloBrillo: '#4a3a3a', ropa: 'piel', color: '#d8a050', colorS: '#8a5a2a', manga: 'ninguna', iris: '#6b3a20' } as Rasgos, { barba: '#1d191a' });
const SOFI_C = cav(SOFI, { color: '#c8884a', colorS: '#6a3a1a' }), ROSA_C = cav(ROSA, { color: '#b89a6a', colorS: '#5a4a2a' }), CHEMA_C = cav(CHEMA, { barba: '#f4f4f4', bigote: undefined });
const LEO_C = cav(LEO, { barba: '#241a16' }), VALE_C = cav(VALE, { color: '#e0b060', colorS: '#7a4a1a' }), GODIN_C = cav(GODIN, { barba: '#3a2a1e', color: '#a8784a', colorS: '#4a2a14' });

// ======================= piezas comunes (copiadas de 2026-12-17-nervios-bano) =======================
/** León caricatura de perfil (mira a la derecha); ruge = abre la boca */
const Leon: React.FC<{ x: number; y: number; s?: number; ruge?: number; corre?: number }> = ({ x, y, s = 1, ruge = 0, corre = 0 }) => {
  const f = useCurrentFrame();
  const pz = Math.sin(f / 2.2) * 30 * corre;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={250} rx={320} ry={30} fill="#000" opacity={0.2} />
      {/* cola */}
      <path d={`M-250,-20 Q-360,${-80 + pz} -330,-170`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d={`M-250,-20 Q-360,${-80 + pz} -330,-170`} fill="none" stroke="#e8a840" strokeWidth={14} strokeLinecap="round" />
      <circle cx={-330} cy={-180} r={30} fill="#a8582a" {...P} strokeWidth={5} />
      {/* patas */}
      {[-170, -90, 100, 180].map((px, i) => <rect key={i} x={px - 30} y={60} width={60} height={180} rx={28} fill="#e8a840" {...P} transform={`rotate(${(i % 2 ? 1 : -1) * pz * 0.6},${px},60)`} />)}
      {/* cuerpo */}
      <ellipse cx={0} cy={0} rx={270} ry={150} fill="#f0b84a" {...P} />
      <ellipse cx={-40} cy={-60} rx={160} ry={50} fill="#fff" opacity={0.25} />
      {/* melena */}
      <g transform="translate(240,-110)">
        {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 140} cy={Math.sin(a) * 140} r={70} fill="#b8602a" {...P} strokeWidth={5} />; })}
        <circle r={150} fill="#b8602a" />
        <circle cx={20} cy={0} r={115} fill="#f0b84a" {...P} />
        <circle cx={-90} cy={-90} r={30} fill="#f0b84a" {...P} strokeWidth={5} />
        {/* ojos enojados */}
        <ellipse cx={-10} cy={-30} rx={22} ry={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-4} cy={-26} r={11} fill={INK} />
        <ellipse cx={60} cy={-30} rx={22} ry={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={66} cy={-26} r={11} fill={INK} />
        <path d="M-40,-66 L20,-46 M90,-66 L40,-46" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <ellipse cx={90} cy={20} rx={30} ry={20} fill="#6a3020" {...P} strokeWidth={5} />
        {/* boca */}
        <path d={`M20,50 Q80,${50 + 70 * ruge} 120,40 Q80,${60 + 20 * ruge} 20,50 Z`} fill="#7a1a2a" {...P} strokeWidth={5} />
        {ruge > 0.3 && <path d="M40,52 l10,16 l10,-14 M80,50 l10,16 l10,-14" fill="#fff" stroke={INK} strokeWidth={3} />}
      </g>
    </g>
  );
};

/** Degradados y filtros de las láminas «superrealistas pero cartoon» */
const DefsX: React.FC = () => (
  <defs>
    <radialGradient id="nx-piel" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#eef9ff" stopOpacity={0.95} /><stop offset="1" stopColor="#8ec8e8" stopOpacity={0.95} /></radialGradient>
    <linearGradient id="nx-tripa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb8c8" /><stop offset="0.5" stopColor="#f07890" /><stop offset="1" stopColor="#b84860" /></linearGradient>
    <linearGradient id="nx-colon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa880" /><stop offset="0.5" stopColor="#e86a5a" /><stop offset="1" stopColor="#a8403a" /></linearGradient>
    <linearGradient id="nx-mucosa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd0dc" /><stop offset="0.5" stopColor="#ffeef2" /><stop offset="1" stopColor="#ffc0cc" /></linearGradient>
    <linearGradient id="nx-nervioV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6c0" /><stop offset="0.45" stopColor="#ffd23f" /><stop offset="1" stopColor="#b88010" /></linearGradient>
    <linearGradient id="nx-sangre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8304a" /><stop offset="0.5" stopColor="#6a0a1a" /><stop offset="1" stopColor="#a8203a" /></linearGradient>
    <linearGradient id="nx-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9aa8" /><stop offset="1" stopColor="#d85a70" /></linearGradient>
    <linearGradient id="nx-musc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a7a" /><stop offset="1" stopColor="#b8303a" /></linearGradient>
    <radialGradient id="nx-cer" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ffd8e8" /><stop offset="0.6" stopColor="#f59ac0" /><stop offset="1" stopColor="#c2557f" /></radialGradient>
    <radialGradient id="nx-bolo" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#d8a070" /><stop offset="1" stopColor="#7a4a20" /></radialGradient>
    <radialGradient id="nx-bola" cx="32%" cy="28%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity={0.95} /><stop offset="0.4" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <filter id="nx-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="nx-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
);

/** Esfera con contorno y brillo especular */
const Bola: React.FC<{ x: number; y: number; r: number; c: string; w?: number }> = ({ x, y, r, c, w = 4 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={w} /><circle cx={x} cy={y} r={r} fill="url(#nx-bola)" /></g>
);

/** Cueva prehistórica con fogata */
const Cueva: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#ff9a4a" />
      <circle cx={820} cy={760} r={120} fill="#ffe27a" opacity={0.8} />
      <path d="M-400,1500 Q200,1380 700,1460 Q1100,1520 1480,1440 L1480,2300 L-400,2300 Z" fill="#c8843a" {...P} />
      {/* palmeras / helechos */}
      {[140, 980].map((px, i) => <g key={i} transform={`translate(${px},1460)`}>
        <path d="M0,0 Q-10,-200 20,-380" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M0,0 Q-10,-200 20,-380" fill="none" stroke="#8a5a2a" strokeWidth={20} strokeLinecap="round" />
        {[-1, 1].map((sg) => [0, 1].map((k) => <path key={sg + '-' + k} d={`M20,-380 q${sg * 120},${-40 + k * 60} ${sg * 220},${40 + k * 60}`} fill="none" stroke="#3a8a3a" strokeWidth={30 - k * 6} strokeLinecap="round" />))}
      </g>)}
      {/* boca de la cueva */}
      <path d="M-400,-300 L1480,-300 L1480,900 Q1300,700 1200,1000 Q1150,1400 1480,1500 L1480,2300 L-400,2300 L-400,1500 Q-150,1420 -120,1000 Q-160,600 -400,700 Z" fill="#6a4a3a" {...P} />
      {[[0, 200], [700, 140], [300, 600], [1000, 380]].map(([rx, ry], i) => <ellipse key={i} cx={rx} cy={ry} rx={90} ry={40} fill="#5a3a2a" />)}
      {/* pinturas rupestres: manos */}
      {[[60, 980], [1040, 1180]].map(([hx, hy], i) => <g key={i} transform={`translate(${hx},${hy}) rotate(${i ? 20 : -20})`} opacity={0.6}>
        <ellipse rx={36} ry={44} fill="#c83a2a" />{[-30, -12, 6, 24].map((dx) => <rect key={dx} x={dx - 6} y={-90} width={14} height={60} rx={7} fill="#c83a2a" />)}
      </g>)}
      {/* fogata */}
      <g transform="translate(540,1660)">
        <circle r={240 + Math.sin(f / 3) * 14} fill="#ffb04a" opacity={0.25} />
        <rect x={-110} y={10} width={220} height={36} rx={16} fill="#7a4a2a" {...P} transform="rotate(12)" />
        <rect x={-110} y={10} width={220} height={36} rx={16} fill="#8a5a3a" {...P} transform="rotate(-12)" />
        <path d={`M-70,20 Q-90,-60 -20,${-140 + Math.sin(f / 2) * 14} Q0,-80 20,${-170 + Math.cos(f / 2) * 16} Q90,-60 70,20 Z`} fill="#ff7a2a" {...P} />
        <path d={`M-34,20 Q-40,-40 0,${-90 + Math.sin(f / 2) * 10} Q40,-40 34,20 Z`} fill="#ffe27a" />
      </g>
      {children}
    </g>
  );
};

/** Cerebro de perfil (mira a la derecha) con cerebelo, tronco, hipotálamo e hipófisis */
const CerebroLado: React.FC<{ x: number; y: number; s?: number; h?: number }> = ({ x, y, s = 1, h = 0 }) => {
  const f = useCurrentFrame();
  const forma = 'M-300,40 Q-330,-200 -120,-280 Q80,-330 250,-220 Q340,-140 320,20 Q300,110 200,130 Q120,140 60,100 Q0,140 -80,130 Q-260,150 -300,40 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <DefsX />
      <ellipse cx={0} cy={420} rx={300} ry={36} fill="#000" opacity={0.3} filter="url(#nx-blur-s)" />
      {/* tronco cerebral */}
      <path d="M20,90 Q50,250 30,400" fill="none" stroke={INK} strokeWidth={84} strokeLinecap="round" />
      <path d="M20,90 Q50,250 30,400" fill="none" stroke="#f0a0b8" strokeWidth={68} strokeLinecap="round" />
      <path d="M0,120 Q30,250 14,380" fill="none" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
      {/* cerebelo */}
      <g transform="translate(-190,150)">
        <ellipse rx={120} ry={80} fill="#e88ab0" {...P} />
        {[-40, -14, 12, 38].map((yy) => <path key={yy} d={`M-100,${yy} Q0,${yy - 18} 100,${yy}`} fill="none" stroke="#b04a78" strokeWidth={6} />)}
      </g>
      <path d={forma} fill="url(#nx-cer)" {...P} strokeWidth={9} />
      {['M-250,-80 q40,-60 90,-20 q40,40 90,-10 q50,-50 100,0', 'M-230,10 q50,-40 100,0 q50,40 100,0 q40,-30 90,10', 'M-120,-200 q40,-40 80,0 q40,40 90,-10', 'M120,-160 q40,30 80,-10', 'M160,-40 q40,-40 90,0', 'M-280,-20 q20,-60 60,-90']
        .map((d, i) => <path key={i} d={d} fill="none" stroke="#b04a78" strokeWidth={9} strokeLinecap="round" />)}
      <ellipse cx={-120} cy={-210} rx={90} ry={30} fill="#fff" opacity={0.5} filter="url(#nx-blur-s)" />
      <path d="M220,-180 Q320,-60 280,80" fill="none" stroke="#000" strokeWidth={30} opacity={0.12} filter="url(#nx-blur-s)" />
      {/* hipotálamo e hipófisis */}
      <circle cx={100} cy={110} r={70 + Math.sin(f / 4) * 6} fill="#ffb04a" opacity={0.55 * h} filter="url(#nx-blur)" />
      <path d="M100,120 L96,170" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M100,120 L96,170" stroke="#f0a0b8" strokeWidth={6} />
      <ellipse cx={100} cy={110} rx={40} ry={26} fill="#ff9a3c" {...P} strokeWidth={5} />
      <ellipse cx={88} cy={102} rx={12} ry={6} fill="#fff" opacity={0.6} />
      <Bola x={94} y={186} r={18} c="#ffb0c8" />
    </g>
  );
};



// ======================= utilería =======================
/** Llavero con dos llaves (gradiente metálico) */
const Llaves: React.FC<{ x: number; y: number; s?: number; r?: number; gris?: number }> = ({ x, y, s = 1, r = 0, gris = 0 }) => {
  const f = useCurrentFrame();
  const c1 = mix('#ffd060', '#9a9aa8', gris), c2 = mix('#d8dce8', '#8a8a98', gris);
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r + Math.sin(f / 9) * 4})`}>
      <ellipse cx={0} cy={150} rx={120} ry={16} fill="#000" opacity={0.2} />
      <circle cx={0} cy={0} r={46} fill="none" stroke={INK} strokeWidth={18} /><circle cx={0} cy={0} r={46} fill="none" stroke="#c8ccd8" strokeWidth={8} />
      {[[c1, -30], [c2, 26]].map(([c, a], i) => <g key={i} transform={`rotate(${a}) translate(0,40)`}>
        <circle cx={0} cy={30} r={36} fill={c as string} {...P} strokeWidth={6} /><circle cx={0} cy={30} r={12} fill="#2a2030" />
        <path d={`M-12,62 L-12,190 L6,190 L6,174 L22,174 L22,154 L6,154 L6,140 L18,140 L18,120 L6,120 L6,62 Z`} fill={c as string} {...P} strokeWidth={5} />
        <path d="M-16,20 a20,20 0 0 1 20,-18" fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
      </g>)}
    </g>
  );
};

/** Carita del reparto en miniatura */
const Carita: React.FC<{ r: Rasgos; x: number; y: number; s?: number; boca?: 'sonrisa' | 'o' | 'grande' | 'dientes' | 'culpable' | 'ondulada'; cejas?: 'normal' | 'arriba' | 'picaro' | 'enojo' | 'preocupado'; mira?: [number, number] }> = ({ r, x, y, s = 0.3, boca = 'sonrisa', cejas = 'normal', mira = [0, 0] }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><CabezaPersona r={r} boca={boca} cejas={cejas} mira={mira} /></g>
);

/** Tarjeta de recuerdo (marco dorado si es importante, gris si es relleno) */
const Recuerdo: React.FC<{ x: number; y: number; s?: number; r?: number; oro?: boolean; o?: number; children?: React.ReactNode; piezas?: number }> = ({ x, y, s = 1, r = 0, oro = true, o = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`} opacity={o}>
      {oro && <rect x={-200} y={-150} width={400} height={300} rx={36} fill={ORO} opacity={0.35 + 0.15 * Math.sin(f / 4)} filter="url(#nx-blur)" />}
      <rect x={-180} y={-130} width={360} height={260} rx={28} fill="#000" opacity={0.25} transform="translate(10,14)" />
      <rect x={-180} y={-130} width={360} height={260} rx={28} fill={oro ? '#fff6dc' : '#e4e4ea'} stroke={oro ? '#c89a20' : '#8a8a98'} strokeWidth={14} />
      <rect x={-180} y={-130} width={360} height={260} rx={28} fill="none" stroke={INK} strokeWidth={5} />
      <path d="M-150,-100 L60,-100" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      {children}
    </g>
  );
};

/** Iconos para las tarjetas de historias */
const Icono: React.FC<{ t: 'casa' | 'arbol' | 'sol' | 'carro' | 'pin' | 'corazon' | 'cafe'; x: number; y: number; s?: number }> = ({ t, x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {t === 'casa' && <><path d="M-34,-4 L0,-34 L34,-4 L34,30 L-34,30 Z" fill="#ff9a6a" {...P} strokeWidth={4} /><rect x={-10} y={8} width={20} height={22} fill="#7a4a2a" /></>}
    {t === 'arbol' && <><rect x={-6} y={0} width={12} height={32} fill="#8a5a3a" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-12} r={26} fill="#4ccf6a" stroke={INK} strokeWidth={4} /></>}
    {t === 'sol' && <><circle r={22} fill={ORO} stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <line key={k} x1={Math.cos(k * 0.785) * 28} y1={Math.sin(k * 0.785) * 28} x2={Math.cos(k * 0.785) * 38} y2={Math.sin(k * 0.785) * 38} stroke={INK} strokeWidth={4} />)}</>}
    {t === 'carro' && <><rect x={-36} y={-12} width={72} height={26} rx={8} fill="#3f9fe0" {...P} strokeWidth={4} /><path d="M-20,-12 L-12,-28 L14,-28 L22,-12" fill="#bde3ff" stroke={INK} strokeWidth={4} /><circle cx={-20} cy={16} r={9} fill={INK} /><circle cx={20} cy={16} r={9} fill={INK} /></>}
    {t === 'pin' && <><path d="M0,34 C-30,0 -28,-34 0,-34 C28,-34 30,0 0,34 Z" fill="#ff3a4a" {...P} strokeWidth={4} /><circle cx={0} cy={-10} r={10} fill="#fff" stroke={INK} strokeWidth={3} /></>}
    {t === 'corazon' && <path d="M0,24 C-40,-4 -30,-40 0,-20 C30,-40 40,-4 0,24 Z" fill="#ff5a7a" stroke={INK} strokeWidth={4} />}
    {t === 'cafe' && <><rect x={-26} y={-20} width={44} height={46} rx={8} fill="#f4f1ea" {...P} strokeWidth={4} /><path d="M18,-8 q18,0 18,14 q0,14 -18,14" fill="none" stroke={INK} strokeWidth={5} /><rect x={-22} y={-16} width={36} height={10} fill="#8a5a3a" /></>}
  </g>
);

/** Archivo del cerebro: pasillo con estantes de cajones, un cajón dorado y un bote gris de relleno */
const Archivo: React.FC<{ children?: React.ReactNode; dorado?: number }> = ({ children, dorado = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#4a2a5a" />
      {/* pared con pliegues de cerebro */}
      {Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M-400,${300 + k * 140} q120,-60 240,0 t240,0 t240,0 t240,0 t240,0 t240,0 t240,0 t240,0`} fill="none" stroke="#6a3a7a" strokeWidth={18} />)}
      <rect x={-400} y={1560} width={1880} height={800} fill="#3a1a44" {...P} />
      {/* estantes */}
      {[[-60, 'gris'], [330, 'oro'], [720, 'gris']].map(([sx, tipo], i) => <g key={i} transform={`translate(${sx},560)`}>
        <rect x={0} y={0} width={300} height={1000} rx={14} fill="#7a4a3a" {...P} />
        {Array.from({ length: 5 }).map((_, j) => {
          const esOro = tipo === 'oro' && j === 2;
          return <g key={j} transform={`translate(20,${30 + j * 190})`}>
            {esOro && <rect x={-20} y={-20} width={300} height={200} rx={20} fill={ORO} opacity={0.5 * dorado * (0.7 + 0.3 * Math.sin(f / 4))} filter="url(#nx-blur)" />}
            <rect x={0} y={0} width={260} height={160} rx={12} fill={esOro ? '#ffcf4a' : '#b0907a'} {...P} strokeWidth={5} />
            <rect x={90} y={60} width={80} height={24} rx={10} fill={esOro ? '#c89a20' : '#7a5a4a'} stroke={INK} strokeWidth={4} />
            <rect x={14} y={12} width={140} height={14} rx={7} fill="#fff" opacity={0.35} />
          </g>;
        })}
      </g>)}
      {children}
    </g>
  );
};

/** Bote de basura gris de «relleno» */
const Bote: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={170} rx={140} ry={20} fill="#000" opacity={0.3} />
    <path d="M-120,-120 L120,-120 L100,170 L-100,170 Z" fill="#9a9aa8" {...P} />
    {[-60, 0, 60].map((dx) => <line key={dx} x1={dx} y1={-90} x2={dx * 0.85} y2={140} stroke="#7a7a88" strokeWidth={10} />)}
    <rect x={-140} y={-150} width={280} height={40} rx={14} fill="#b0b0bc" {...P} />
    <path d="M-100,-100 L-90,120" stroke="#fff" strokeWidth={12} opacity={0.35} strokeLinecap="round" />
  </g>
);

/** Burbuja de diálogo (sin texto) con contenido */
const Burbuja: React.FC<{ x: number; y: number; w?: number; h?: number; colaX?: number; colaY?: number; children?: React.ReactNode; s?: number }> = ({ x, y, w = 360, h = 220, colaX = -80, colaY = 160, children, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M${-40},${h / 2 - 10} L${colaX},${colaY} L${30},${h / 2 - 10} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.4} fill="#fff" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 6} y={h / 2 - 24} width={w - 12} height={18} fill="#fff" />
    {children}
  </g>
);

/** Pastel de 2/3 (social) vs 1/3 (otros temas) */
const Pastel: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 300, t }) => {
  const a = -Math.PI / 2 + t * (Math.PI * 4 / 3);
  const large = t * 240 > 180 ? 1 : 0;
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx={0} cy={r + 40} rx={r} ry={30} fill="#000" opacity={0.3} filter="url(#nx-blur-s)" />
      <circle r={r} fill="#9aa8c8" {...P} />
      {t > 0 && <path d={`M0,0 L0,${-r} A${r},${r} 0 ${large} 1 ${r * Math.cos(a)},${r * Math.sin(a)} Z`} fill="#ff7aa8" {...P} />}
      <circle r={r} fill="url(#nx-bola)" opacity={0.6} />
      <circle r={r} fill="none" stroke={INK} strokeWidth={SW} />
    </g>
  );
};

/** Binoculares */
const Binoculares: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    {[-46, 46].map((dx) => <g key={dx}><rect x={dx - 34} y={-60} width={68} height={120} rx={20} fill="#3a3a4a" {...P} /><circle cx={dx} cy={-60} r={34} fill="#6ec8ff" {...P} strokeWidth={5} /><circle cx={dx - 10} cy={-70} r={10} fill="#fff" opacity={0.8} /></g>)}
    <rect x={-14} y={-20} width={28} height={40} fill="#5a5a6a" stroke={INK} strokeWidth={4} />
  </g>
);

/** Pierna de carne asada */
const Carne: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <path d="M-80,-40 Q-120,40 -40,70 Q40,90 60,20 Q70,-40 0,-60 Q-50,-70 -80,-40 Z" fill="#a8502a" {...P} />
    <path d="M-60,-30 Q-80,20 -40,40" fill="none" stroke="#fff" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
    <path d="M50,10 L120,-20" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M50,10 L120,-20" stroke="#f4f1ea" strokeWidth={18} strokeLinecap="round" />
    <circle cx={128} cy={-34} r={16} fill="#f4f1ea" stroke={INK} strokeWidth={5} /><circle cx={136} cy={-14} r={16} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
  </g>
);

/** Televisión con antena */
const TV: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-40,-190 L-90,-270 M40,-190 L90,-270" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <rect x={-220} y={-190} width={440} height={320} rx={40} fill="#8a5a3a" {...P} />
      <rect x={-180} y={-160} width={300} height={250} rx={30} fill="#6ec8ff" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, k) => <line key={k} x1={-176} y1={-150 + ((k * 44 + f * 6) % 240)} x2={116} y2={-150 + ((k * 44 + f * 6) % 240)} stroke="#fff" strokeWidth={6} opacity={0.4} />)}
      <circle cx={170} cy={-90} r={20} fill="#ffd23f" stroke={INK} strokeWidth={4} /><circle cx={170} cy={-20} r={20} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      <rect x={-160} y={130} width={40} height={50} fill="#5a3a2a" stroke={INK} strokeWidth={4} /><rect x={120} y={130} width={40} height={50} fill="#5a3a2a" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Hipocampo y amígdala superpuestos al CerebroLado (mismas coordenadas: x, y, s) */
const Memoria: React.FC<{ x: number; y: number; s?: number; hip?: number; amig?: number; tinte?: string }> = ({ x, y, s = 1, hip = 0, amig = 0, tinte = ORO }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {hip > 0 && <path d="M-80,40 Q-110,0 -60,-10 Q0,-20 40,20 Q70,50 110,40" fill="none" stroke={tinte} strokeWidth={70} strokeLinecap="round" opacity={0.45 * hip * (0.7 + 0.3 * Math.sin(f / 4))} filter="url(#nx-blur)" />}
      <path d="M-80,40 Q-110,0 -60,-10 Q0,-20 40,20 Q70,50 110,40" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
      <path d="M-80,40 Q-110,0 -60,-10 Q0,-20 40,20 Q70,50 110,40" fill="none" stroke={hip > 0 ? '#ffb070' : '#e88ab0'} strokeWidth={28} strokeLinecap="round" />
      {[-60, -30, 0, 30, 60].map((dx, i) => <line key={i} x1={dx} y1={-4 + Math.abs(dx) * 0.2} x2={dx + 6} y2={18 + Math.abs(dx) * 0.2} stroke="#c86a50" strokeWidth={4} />)}
      {amig > 0 && <circle cx={135} cy={40} r={60} fill="#ff3a4a" opacity={0.5 * amig * (0.7 + 0.3 * Math.sin(f / 3))} filter="url(#nx-blur)" />}
      <ellipse cx={135} cy={40} rx={26} ry={22} fill={amig > 0 ? '#ff5a5a' : '#e88ab0'} stroke={INK} strokeWidth={5} />
      <ellipse cx={128} cy={33} rx={8} ry={5} fill="#fff" opacity={0.6} />
    </g>
  );
};

/** Cadena de teléfono descompuesto: 5 caritas en fila con tarjetas; piezas = cuántos iconos sobreviven en cada eslabón */
const Cadena: React.FC<{ y: number; t: number; chisme: boolean; o?: number }> = ({ y, t, chisme, o = 1 }) => {
  const f = useCurrentFrame();
  const caras = [SOFI, LEO, ROSA, VALE, GODIN];
  const iconos: ('casa' | 'arbol' | 'sol' | 'carro' | 'corazon' | 'pin' | 'cafe')[] = chisme ? ['corazon', 'cafe', 'pin', 'corazon'] : ['casa', 'arbol', 'sol', 'carro'];
  return (
    <g opacity={o}>
      {caras.map((r, i) => {
        const x = 130 + i * 205;
        const activo = t * 5 > i;
        const quedan = chisme ? 4 - (i >= 4 ? 1 : 0) : Math.max(1, 4 - i);
        return <g key={i}>
          {i < 4 && <path d={`M${x + 60},${y + 20} L${x + 150},${y + 20}`} stroke={activo ? '#fff' : '#ffffff55'} strokeWidth={10} strokeLinecap="round" markerEnd="" />}
          {i < 4 && activo && <path d={`M${x + 140},${y + 6} L${x + 160},${y + 20} L${x + 140},${y + 34}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
          <Carita r={r} x={x} y={y + 70} s={0.46} boca={activo ? (chisme ? 'grande' : 'ondulada') : 'sonrisa'} cejas={activo ? 'arriba' : 'normal'} mira={[1, 0]} />
          {activo && <g transform={`translate(${x},${y - 200}) scale(0.5)`}>
            <Recuerdo x={0} y={0} s={1} oro={chisme}>
              {iconos.slice(0, quedan).map((ic, j) => <Icono key={j} t={ic} x={-110 + j * 74} y={10} s={1.1} />)}
              {!chisme && iconos.slice(quedan).map((_, j) => <circle key={'x' + j} cx={-110 + (quedan + j) * 74} cy={10} r={26} fill="none" stroke="#8a8a98" strokeWidth={5} strokeDasharray="8 8" />)}
            </Recuerdo>
          </g>}
        </g>;
      })}
    </g>
  );
};

/** Red social del grupo: líneas entre caritas */
const Red: React.FC<{ cx: number; cy: number; R?: number; t: number; rojo?: number; cueva?: boolean }> = ({ cx, cy, R = 300, t, rojo = -1, cueva = false }) => {
  const f = useCurrentFrame();
  const caras = cueva ? [SOFI_C, LEO_C, ROSA_C, VALE_C, GODIN_C, CHEMA_C] : [SOFI, LEO, ROSA, VALE, GODIN, CHEMA];
  const pts = caras.map((_, i) => [cx + Math.cos(i / 6 * Math.PI * 2 - 1.57) * R, cy + Math.sin(i / 6 * Math.PI * 2 - 1.57) * R]);
  const pares: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [0, 3], [1, 4], [2, 5]];
  return (
    <g>
      {pares.map(([a, b], k) => { const on = t * pares.length > k; return on && <g key={k}>
        <line x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={k === rojo ? '#ff3a4a' : '#fff'} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
        <circle cx={pts[a][0] + (pts[b][0] - pts[a][0]) * ((f / 30 + k * 0.2) % 1)} cy={pts[a][1] + (pts[b][1] - pts[a][1]) * ((f / 30 + k * 0.2) % 1)} r={9} fill={ORO} stroke={INK} strokeWidth={3} />
      </g>; })}
      {caras.map((r, i) => <g key={i}><circle cx={pts[i][0]} cy={pts[i][1]} r={78} fill={cueva ? '#f0d0a0' : '#fff'} stroke={INK} strokeWidth={6} /><Carita r={r} x={pts[i][0]} y={pts[i][1] + 28} s={cueva ? 0.27 : 0.3} /></g>)}
    </g>
  );
};

/** Barras: errores al final de la cadena (chisme vs. sin personas) */
const BarrasError: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Ejes x={220} y={1560} w={660} h={700} grid={4} />
    <rect x={300} y={1560 - 620 * 0.3 * t} width={200} height={620 * 0.3 * t} rx={16} fill="#ff7aa8" {...P} />
    <rect x={620} y={1560 - 620 * 0.85 * t} width={200} height={620 * 0.85 * t} rx={16} fill="#9aa8c8" {...P} />
    <rect x={320} y={1560 - 620 * 0.3 * t + 14} width={30} height={Math.max(0, 620 * 0.3 * t - 28)} rx={10} fill="#fff" opacity={0.4} />
    <rect x={640} y={1560 - 620 * 0.85 * t + 14} width={30} height={Math.max(0, 620 * 0.85 * t - 28)} rx={10} fill="#fff" opacity={0.4} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // ¿Por qué te acuerdas perfecto de un chisme de hace cinco años,
  const f = useCurrentFrame();
  if (f < 34) return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={ip(f, [16, 34], [540, 380])} cy={ip(f, [16, 34], [1120, 930])} s={ip(f, [16, 34], [1.0, 3.6])}>
        <Comedor mesaY={1450} hora={0.3}>
          <Barbudo x={360} y={1240} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 160], m: [330, 280], mano: 'abierta' }} />
          <Persona r={SOFI} x={760} y={1250} s={0.78} inclina={-12} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-200, 0], m: [-150, -150], mano: 'abierta' }} brazoD={abajoD} />
          <Vela x={560} y={1450} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${600 - k * 30},${1000 + k * 26} q-30,-14 -60,0`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7 * ((f + k * 6) % 18 < 10 ? 1 : 0.3)} />)}
        </Comedor>
      </Cam>
    </Stage>
  );
  return (
    <Info c={['#c89aff', '#1a0a30']} tarjeta={false} s={ip(f, [34, 60], [1.6, 1.0])} cy={1080}>
      <CerebroLado x={540} y={1050} s={1.25} />
      <Memoria x={540} y={1050} s={1.25} hip={1} amig={1} />
      <Recuerdo x={540} y={720} s={0.75 * pop(f, 40)} oro><Carita r={SOFI} x={-80} y={40} s={0.3} boca="culpable" cejas="picaro" /><Carita r={LEO} x={80} y={40} s={0.3} boca="o" /><Icono t="corazon" x={0} y={-60} s={1} /></Recuerdo>
      <Cifra x={880} y={1600} texto="5" s={0.7 * pop(f, 50)} />
      <Impacto x={540} y={1100} t={(f - 34) / 14} r={460} c={ORO} />
    </Info>
  );
};

const P2: React.FC = () => { // pero no de dónde dejaste las llaves
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 2);
  return (
    <Stage colores={['#6ec8ff', '#0a2040']} bokeh={false}>
      <Cam cx={540 + sx} cy={1120 + sy} s={ip(f, [0, 45], [1.0, 1.12])}>
        <Sala>
          <Sillon x={600} y={1250} w={700} />
          <Barbudo x={460} y={1230} s={0.82} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 5), 0.6], sudor: 1 }} brazoI={{ e: [-200, 200], m: [-100, 300 + Math.sin(f / 2) * 30], mano: 'abierta' }} brazoD={{ e: [200, 200], m: [100, 300 - Math.sin(f / 2) * 30], mano: 'abierta' }} />
          <Llaves x={860} y={1370} s={0.5} r={-30} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // hace cinco minutos?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 53], [1.05, 1.0])}>
        <Sala>
          <Reloj x={540} y={780} r={150} hora={ip(f, [0, 53], [3.0, 3.083])} cara ojos="normal" />
          <Barbudo x={540} y={1300} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [-1, -0.5], sudor: 1 }} brazoI={{ e: [-220, 0], m: [-120, -140], mano: 'abierta' }} brazoD={{ e: [220, 0], m: [120, -140], mano: 'abierta' }} />
          <Cifra x={830} y={1020} texto="5 min" s={0.55 * pop(f, 6)} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Porque tu cerebro no guarda todo igual:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a6ab8', '#1a0a24']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 78], [1150, 1100])} s={ip(f, [0, 78], [1.3, 1.0])}>
        <DefsX />
        <Archivo>
          <g transform={`translate(540,1700) scale(0.9)`}><Cerebro ojos="normal" boca="sonrisa" mira={[Math.sin(f / 8), 0]} /></g>
          <Recuerdo x={ip(f, [10, 50], [540, 480])} y={ip(f, [10, 50], [1250, 880])} s={0.4} oro><Carita r={SOFI} x={0} y={40} s={0.3} /></Recuerdo>
          <Bote x={880} y={1700} s={0.6} />
          <Recuerdo x={ip(f, [20, 60], [540, 880])} y={ip(f, [20, 60], [1300, 1560])} s={0.3} oro={false} r={ip(f, [20, 60], [0, 40])}><Llaves x={0} y={-60} s={0.5} gris={1} /></Recuerdo>
        </Archivo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // guarda mejor lo que habla de personas.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab8', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 76], [1.05, 1.0])}>
      <DefsX />
      <CerebroLado x={540} y={1150} s={1.15} />
      <Memoria x={540} y={1150} s={1.15} hip={lin(f, [10, 40], [0, 1])} />
      {[SOFI, ROSA, LEO, CHEMA].map((r, i) => {
        const u = Math.min(1, Math.max(0, (f - i * 10) / 40));
        return <g key={i} transform={`translate(${ip(u, [0, 1], [160 + i * 250, 520])},${ip(u, [0, 1], [700, 1170])}) scale(${1 - u * 0.6})`} opacity={1 - Math.max(0, u - 0.9) * 10}>
          <circle r={80} fill="#fff" stroke={INK} strokeWidth={6} /><Carita r={r} x={0} y={28} s={0.3} />
        </g>;
      })}
      <Callout x={480} y={1150} tx={300} ty={1620} t="Hipocampo" o={pop(f, 30)} s={1.25} />
    </Info>
  );
};

const P6: React.FC = () => { // Para nuestros antepasados,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a4a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 42], [1.2, 1.0])}>
        <Cueva>
          <Persona r={CHEMA_C} x={250} y={1300} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.3] }} brazoI={abajoI} brazoD={{ e: [200, 140], m: [300, 260], mano: 'abierta' }} />
          <Persona r={ROSA_C} x={830} y={1300} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0.3] }} brazoI={{ e: [-200, 140], m: [-300, 260], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={BARB_C} x={540} y={1240} s={0.6} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0.5] }} brazoI={abajoI} brazoD={abajoD} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // saber quién era confiable,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8ad87a', '#0a3010']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 51], [1.0, 1.1])}>
        <Cueva>
          <Persona r={LEO_C} x={330} y={1280} s={0.7} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [340, 100], mano: 'abierta' }} />
          <Carne x={ip(f, [4, 30], [440, 620])} y={1160} s={0.8} r={-10} />
          <Persona r={VALE_C} x={790} y={1280} s={0.7} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-330, 100], mano: 'abierta' }} brazoD={abajoD} />
          <Palomita x={330} y={830} s={1.3 * pop(f, 26)} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // quién mentía
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff6a5a', '#3a0808']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 25], [1.15, 1.25])}>
        <Cueva>
          <Persona r={GODIN_C} x={540} y={1280} s={0.8} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-220, 100], m: [-300, 0], mano: 'abierta' }} brazoD={{ e: [160, 260], m: [260, 330], mano: 'puño' }} />
          <Carne x={830} y={1620} s={0.7} r={20} />
          {/* nariz que crece (sin texto) */}
          <Tache x={830} y={860} s={1.2 * pop(f, 6)} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // y quién andaba con quién
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff7aa8', '#3a0a1a']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 40], [1.0, 1.08])}>
        <Cueva>
          <Persona r={LEO_C} x={420} y={1300} s={0.68} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0], rubor: 1 }} brazoI={abajoI} brazoD={{ e: [180, 220], m: [260, 330], mano: 'abierta' }} />
          <Persona r={VALE_C} x={680} y={1300} s={0.68} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0], rubor: 1 }} brazoI={{ e: [-180, 220], m: [-260, 330], mano: 'abierta' }} brazoD={abajoD} />
          {[0, 1, 2].map((k) => <Icono key={k} t="corazon" x={500 + k * 60} y={880 - ((f * 2 + k * 20) % 60)} s={1.1} />)}
          {/* fisgones */}
          <g transform="translate(110,1180)"><Carita r={ROSA_C} x={0} y={0} s={0.45} boca="o" cejas="arriba" mira={[1, 0]} /></g>
          <g transform="translate(990,1180)"><Carita r={CHEMA_C} x={0} y={0} s={0.45} boca="o" cejas="arriba" mira={[-1, 0]} /></g>
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // no era entretenimiento:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a7ae0', '#0a1030']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 48], [1.0, 1.06])}>
        <Sala>
          <TV x={540} y={1180} s={1.0} />
          <Tache x={540} y={1150} s={2.2 * pop(f, 10)} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // era sobrevivir en grupo.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb04a', '#4a1a08']} tarjeta={false} s={ip(f, [0, 56], [1.1, 1.0])} cy={1080}>
      <DefsX />
      <Red cx={540} cy={1150} R={330} t={lin(f, [0, 40], [0, 1])} cueva />
      <g transform="translate(540,1150)"><circle r={90 + Math.sin(f / 3) * 8} fill="#ffb04a" opacity={0.4} filter="url(#nx-blur)" /><path d={`M-50,20 Q-60,-40 -10,${-90 + Math.sin(f / 2) * 8} Q0,-40 10,${-110 + Math.cos(f / 2) * 8} Q60,-40 50,20 Z`} fill="#ff7a2a" {...P} /><path d="M-24,20 Q-28,-20 0,-50 Q28,-20 24,20 Z" fill="#ffe27a" /></g>
    </Info>
  );
};

const P12: React.FC = () => { // Equivocarte de persona
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a5a', '#3a0a08']} tarjeta={false} s={1.0}>
      <DefsX />
      <Red cx={540} cy={1150} R={330} t={1} rojo={6} cueva />
      <Persona r={BARB_C} x={540} y={1250} s={0.45} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 6), -0.5] }} brazoI={abajoI} brazoD={abajoD} />
      <Tache x={850} y={760} s={1.3 * pop(f, 20)} />
    </Info>
  );
};

const P13: React.FC = () => { // podía costarte comida,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a4a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.05}>
        <Cueva>
          <Persona r={BARB_C} x={330} y={1280} s={0.68} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [330, 20], mano: 'abierta' }} />
          <Carne x={ip(f, [0, 30], [560, 900])} y={1180} s={0.75} r={f * 2} />
          <Persona r={GODIN_C} x={ip(f, [0, 30], [720, 960])} y={1300} s={0.66} inclina={10} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // aliados
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={1150} s={1.05}>
        <Cueva>
          <Persona r={BARB_C} x={330} y={1280} s={0.68} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LEO_C} x={ip(f, [0, 20], [640, 900])} y={1300} s={0.62} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={VALE_C} x={ip(f, [0, 20], [800, 1060])} y={1300} s={0.62} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // o hasta la vida.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff6a3a', '#2a0808']} bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 38], [1.0, 1.12])}>
        <Cueva>
          <Leon x={ip(f, [0, 38], [-80, 220])} y={1500} s={0.8} ruge={0.6 + 0.4 * Math.sin(f / 3)} corre={1} />
          <Persona r={BARB_C} x={800} y={1250} s={0.62} inclina={10} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [-1, 0], sudor: 1 }} brazoI={{ e: [-200, 0], m: [-120, -140], mano: 'abierta' }} brazoD={{ e: [200, 0], m: [120, -140], mano: 'abierta' }} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // Por eso, según el antropólogo Robin Dunbar,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0a0', '#0a2a18']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 85], [1.0, 1.1])}>
        <Comedor mesaY={1480} hora={0.5}>
          <Persona r={SOFI} x={250} y={1300} s={0.6} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 100], m: [300, 0], mano: 'abierta' }} />
          <Persona r={ROSA} x={520} y={1300} s={0.6} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={CHEMA} x={850} y={1260} s={0.66} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0.3] }} brazoI={{ e: [-200, 120], m: [-260, 20], mano: 'abierta' }} brazoD={{ e: [180, 160], m: [60, 220], mano: 'abierta' }} />
          {/* libreta del antropólogo */}
          <g transform="translate(720,1300) rotate(-12)"><rect x={-70} y={-90} width={140} height={180} rx={10} fill="#fffaf0" {...P} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <line key={k} x1={-50} y1={-50 + k * 34} x2={40} y2={-50 + k * 34} stroke="#9ab0d0" strokeWidth={6} />)}{[0, 1, 2].map((k) => <line key={'t' + k} x1={-50} y1={-50 + k * 34} x2={-50 + Math.min(90, Math.max(0, f * 3 - k * 60))} y2={-50 + k * 34} stroke={INK} strokeWidth={6} />)}</g>
          <Burbuja x={390} y={850} w={300} h={170} s={pop(f, 8)} colaX={-60} colaY={160}><Carita r={LEO} x={-60} y={30} s={0.25} /><Carita r={VALE} x={60} y={30} s={0.25} /></Burbuja>
        </Comedor>
      </Cam>
      <Callout x={850} y={980} tx={720} ty={700} t="Antropólogo" o={pop(f, 20)} s={1.2} />
    </Stage>
  );
};

const P17: React.FC = () => { // dos terceras partes de lo que platicamos
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab8', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 62], [1.1, 1.0])}>
      <DefsX />
      <Pastel x={540} y={1180} r={320} t={lin(f, [4, 40], [0, 1])} />
      <Cifra x={540} y={1100} texto="2/3" s={0.9 * pop(f, 36)} />
      <Callout x={700} y={1050} tx={600} ty={690} t="Temas sociales" o={pop(f, 44)} s={1.15} />
    </Info>
  );
};

const P18: React.FC = () => { // son temas sociales:
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 48], [1.05, 1.0])}>
      <DefsX />
      {[[300, 780, SOFI, LEO], [780, 980, ROSA, CHEMA], [330, 1250, VALE, GODIN], [770, 1480, LEO, SOFI]].map(([bx, by, a, b], i) => (
        <Burbuja key={i} x={bx as number} y={by as number} w={340} h={190} s={pop(f, i * 6)} colaX={i % 2 ? 80 : -80} colaY={150}>
          <Carita r={a as typeof SOFI} x={-70} y={36} s={0.26} boca="grande" /><Carita r={b as typeof SOFI} x={70} y={36} s={0.26} boca="o" cejas="arriba" />
        </Burbuja>
      ))}
    </Info>
  );
};

const P19: React.FC = () => { // hablar de otra gente.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 50], [1.0, 1.12])}>
        <Cocina barraY={1500}>
          <Persona r={ROSA} x={330} y={1260} s={0.75} inclina={8} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 0], m: [120, -140], mano: 'abierta' }} />
          <Persona r={SOFI} x={760} y={1260} s={0.75} inclina={-8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-200, 100], m: [-300, 0], mano: 'abierta' }} brazoD={abajoD} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${470 + k * 24},${970 - k * 20} q20,-10 40,0`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={(f + k * 6) % 18 < 10 ? 0.9 : 0.3} />)}
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // Y en un experimento de teléfono descompuesto,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5ad0c0', '#0a2a28']} bokeh={false}>
      <Cam cx={540} cy={1120} s={1.0}>
        <Laboratorio>
          <DefsX />
          <Cadena y={1180} t={lin(f, [6, 66], [0, 1])} chisme={false} o={1} />
          {[0, 1, 2, 3, 4].map((i) => { const x = 130 + i * 205; const on = Math.floor(f / 14) % 5 === i; return on && <g key={i}>{[0, 1, 2].map((k) => <path key={k} d={`M${x + 70 + k * 14},${1160 - k * 14} q16,-8 32,0`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}</g>; })}
        </Laboratorio>
      </Cam>
      <Callout x={540} y={1080} tx={600} ty={700} t="Cadena de 5" o={pop(f, 20)} s={1.2} />
    </Stage>
  );
};

const P21: React.FC = () => { // las historias de chisme llegaron al final más completas
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab8', '#3a0a1a']} tarjeta={false} s={1.0} cy={1080}>
      <DefsX />
      <Cadena y={1300} t={lin(f, [0, 70], [0.1, 1])} chisme />
      <Palomita x={970} y={900} s={1.2 * pop(f, 70)} />
    </Info>
  );
};

const P22: React.FC = () => { // y con menos errores
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad8d0', '#0a2a28']} tarjeta={false} s={ip(f, [0, 39], [1.05, 1.0])}>
      <DefsX />
      <BarrasError t={lin(f, [0, 30], [0, 1])} />
      <Callout x={400} y={1430} tx={340} ty={1720} t="Chisme" o={pop(f, 6)} s={1.2} />
      <Callout x={720} y={1100} tx={760} ty={800} t="Errores" o={pop(f, 14)} s={1.2} />
    </Info>
  );
};

const P23: React.FC = () => { // que las historias sin personas.
  const f = useCurrentFrame();
  return (
    <Info c={['#9aa8c8', '#1a2030']} tarjeta={false} s={1.0}>
      <DefsX />
      <Cadena y={1300} t={lin(f, [0, 50], [0.2, 1])} chisme={false} />
      <Tache x={970} y={900} s={1.2 * pop(f, 46)} />
    </Info>
  );
};

const P24: React.FC = () => { // Tu cerebro marca el chisme como información importante
  const f = useCurrentFrame();
  const sello = lin(f, [30, 46], [0, 1]);
  return (
    <Info c={['#c89aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 96], [1.0, 1.12])} cy={1100}>
      <DefsX />
      <CerebroLado x={540} y={1200} s={1.2} />
      <Memoria x={540} y={1200} s={1.2} hip={lin(f, [40, 70], [0, 1])} amig={lin(f, [10, 30], [0, 1])} />
      <Recuerdo x={ip(f, [0, 30], [200, 400])} y={ip(f, [0, 30], [700, 780])} s={0.6} oro={f > 40}>
        <Carita r={SOFI} x={-80} y={40} s={0.28} boca="culpable" cejas="picaro" /><Carita r={LEO} x={80} y={40} s={0.28} boca="o" />
        {/* sello dorado de «importante» */}
        <g transform={`translate(120,-80) scale(${sello > 0 ? 1.6 - 0.6 * sello : 0}) rotate(-18)`} opacity={sello}><circle r={44} fill="#ff3a4a" stroke={INK} strokeWidth={5} /><path d="M-6,-30 L6,-30 L4,10 L-4,10 Z M-6,20 h12 v12 h-12 Z" fill="#fff" /></g>
      </Recuerdo>
      <Callout x={702} y={1248} tx={650} ty={1660} t="Amígdala" o={pop(f, 14)} s={1.2} />
      <Callout x={480} y={1200} tx={420} ty={1560} t="Hipocampo" o={pop(f, 46)} s={1.2} />
    </Info>
  );
};

const P25: React.FC = () => { // y lo guarda con lujo de detalle:
  const f = useCurrentFrame();
  if (f < 12) return (
    <Info c={['#c89aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 12], [1.12, 4.5])} cx={ip(f, [0, 12], [540, 500])} cy={ip(f, [0, 12], [1100, 1220])}>
      <DefsX /><CerebroLado x={540} y={1200} s={1.2} /><Memoria x={540} y={1200} s={1.2} hip={1} amig={1} />
    </Info>
  );
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [12, 65], [1.3, 1.0])} cy={1080}>
      <DefsX />
      <Sinapsis x={540} y={900} s={1.1} fuerza={lin(f, [14, 50], [0.2, 1])} />
      <Sinapsis x={540} y={1400} s={0.9} fuerza={lin(f, [20, 55], [0.1, 0.8])} />
      <Callout x={540} y={880} tx={500} ty={680} t="Conexión fuerte" o={pop(f, 30)} s={1.15} />
      <Impacto x={540} y={1100} t={(f - 12) / 12} r={440} c="#fff" />
    </Info>
  );
};

/** Tarjeta grande del recuerdo con 4 casillas: quién, con quién, dónde, qué cara (n = cuántas llenas) */
const Ficha: React.FC<{ n: number; f0?: number }> = ({ n }) => {
  const f = useCurrentFrame();
  return (
    <Recuerdo x={540} y={1150} s={2.2} oro>
      {n >= 1 && <g transform={`scale(${pop(f, 0)})`}><circle cx={-110} cy={-30} r={46} fill="#fff" stroke={INK} strokeWidth={3} /><Carita r={SOFI} x={-110} y={-16} s={0.17} boca="culpable" cejas="picaro" /></g>}
      {n >= 2 && <><Icono t="corazon" x={-35} y={-30} s={0.7} /><circle cx={40} cy={-30} r={46} fill="#fff" stroke={INK} strokeWidth={3} /><Carita r={LEO} x={40} y={-16} s={0.17} boca="o" /></>}
      {n >= 3 && <g><Icono t="pin" x={120} y={-40} s={0.8} /><Icono t="cafe" x={120} y={30} s={0.7} /></g>}
      {n >= 4 && <g><circle cx={-60} cy={70} r={46} fill="#fff" stroke={INK} strokeWidth={3} /><Carita r={ROSA} x={-60} y={84} s={0.17} boca="o" cejas="arriba" /></g>}
    </Recuerdo>
  );
};
const P26: React.FC = () => <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={1.0}><DefsX /><Ficha n={1} /></Info>; // quién,
const P27: React.FC = () => <Info c={['#ff7aa8', '#3a0a1a']} tarjeta={false} s={1.02}><DefsX /><Ficha n={2} /></Info>; // con quién,
const P28: React.FC = () => <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={1.04}><DefsX /><Ficha n={3} /></Info>; // dónde
const P29: React.FC = () => { // y qué cara puso.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 46], [1.0, 1.15])}>
        <g transform="translate(540,1380) scale(2.2)"><CabezaPersona r={ROSA} boca="o" cejas="arriba" mira={[0, 0]} /></g>
      </Cam>
      <Impacto x={540} y={1150} t={f / 12} r={420} c="#fff" />
    </Stage>
  );
};

const P30: React.FC = () => { // En cambio, las llaves no tenían personas ni peligro,
  const f = useCurrentFrame();
  return (
    <Info c={['#9aa8c8', '#1a2030']} tarjeta={false} s={ip(f, [0, 94], [1.0, 1.08])} cy={1100}>
      <DefsX />
      <CerebroLado x={540} y={1250} s={1.1} />
      <Memoria x={540} y={1250} s={1.1} hip={0} amig={0} />
      <Recuerdo x={540} y={760} s={0.6} oro={false}><Llaves x={0} y={-70} s={0.55} gris={0.7} /></Recuerdo>
      <g transform="translate(220,780)"><circle r={56} fill="#e4e4ea" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-12} r={20} fill="#9a9aa8" /><path d="M-30,30 Q0,0 30,30" fill="#9a9aa8" /><Tache x={34} y={34} s={0.5 * pop(f, 30)} /></g>
      <g transform="translate(860,780)"><path d="M0,-50 L50,40 L-50,40 Z" fill={ORO} stroke={INK} strokeWidth={5} /><rect x={-5} y={-20} width={10} height={34} fill={INK} /><Tache x={34} y={34} s={0.5 * pop(f, 70)} /></g>
      <Sinapsis x={540} y={1580} s={0.6} fuerza={0} />
      <Callout x={600} y={1580} tx={500} ty={1740} t="Conexión débil" o={pop(f, 50)} s={1.05} />
    </Info>
  );
};

const P31: React.FC = () => { // así que lo archivó como relleno.
  const f = useCurrentFrame();
  const cae = lin(f, [6, 40], [0, 1]);
  return (
    <Stage colores={['#9a6ab8', '#1a0a24']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 67], [1.0, 1.1])}>
        <DefsX />
        <Archivo dorado={0.6}>
          <Bote x={540} y={1640} s={1.1} />
          <Recuerdo x={540 + Math.sin(cae * 6) * 40} y={ip(cae, [0, 1], [900, 1500])} s={0.45 * (1 - cae * 0.4)} r={cae * 200} oro={false} o={1 - Math.max(0, cae - 0.9) * 10}><Llaves x={0} y={-70} s={0.55} gris={1} /></Recuerdo>
        </Archivo>
      </Cam>
      <Callout x={540} y={1420} tx={760} ty={1400} t="Relleno" o={pop(f, 40)} s={1.2} />
    </Stage>
  );
};

const P32: React.FC = () => { // Tu memoria no está fallando.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 58], [1.0, 1.08])}>
        <Consultorio>
          <Persona r={LUPE} x={760} y={1230} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-200, 40], m: [-260, -120], mano: 'abierta' }} brazoD={abajoD} />
          <Barbudo x={290} y={1250} s={0.76} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} brazoI={abajoI} brazoD={abajoD} />
          <Palomita x={540} y={800} s={1.4 * pop(f, 10)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P33: React.FC = () => { // Está haciendo lo que evolucionó para hacer:
  const f = useCurrentFrame();
  const t = lin(f, [0, 70], [0, 1]);
  return (
    <Info c={['#ffb04a', '#4a1a08']} tarjeta={false} s={1.0}>
      <DefsX />
      <path d="M140,1500 L940,1500" stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d="M140,1500 L940,1500" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      <path d={`M140,1500 L${140 + 800 * t},1500`} stroke={ORO} strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(260,1300) scale(${pop(f, 2)})`}><circle r={140} fill="#c8843a" {...P} /><Carita r={CHEMA} x={0} y={50} s={0.42} /></g>
      <g transform={`translate(820,1300) scale(${pop(f, 40)})`}><circle r={140} fill="#6ec8ff" {...P} /><Carita r={SOFI} x={0} y={50} s={0.42} /></g>
      <g transform={`translate(540,880) scale(${0.9 + 0.05 * Math.sin(f / 5)})`}><CerebroLado x={0} y={0} s={0.55} /><Memoria x={0} y={0} s={0.55} hip={1} amig={0.6} /></g>
    </Info>
  );
};

const P34: React.FC = () => { // vigilar al grupo.
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad0ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 43], [1.0, 1.06])}>
      <DefsX />
      <Red cx={540} cy={1380} R={260} t={1} />
      <g transform="translate(540,860) scale(0.9)"><Cerebro ojos="normal" boca="sonrisa" mira={[Math.sin(f / 6), 1]} /></g>
      <Binoculares x={540 + Math.sin(f / 6) * 20} y={900} s={0.9} r={Math.sin(f / 6) * 6} />
    </Info>
  );
};

const P35: React.FC = () => { // Las llaves eran opcionales;
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8ff', '#0a2040']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 52], [1.05, 1.0])}>
        <Sala>
          <Sillon x={600} y={1250} w={700} />
          <Barbudo x={460} y={1230} s={0.82} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [1, 0.5] }} brazoI={{ e: [-220, 0], m: [-300, -120], mano: 'abierta' }} brazoD={{ e: [220, 100], m: [340, 40], mano: 'abierta' }} />
          <Llaves x={ip(f, [0, 20], [860, 800])} y={ip(f, [0, 20], [1370, 1100])} s={0.5} r={-10} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P36: React.FC = () => { // el chisme era supervivencia.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a4a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 124], [1.15, 1.0])}>
        <Cueva>
          <Barbudo x={360} y={1260} s={0.72} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [0, 0], ojoGuino: f > 50 }} brazoI={abajoI} brazoD={{ e: [220, 0], m: [200, -150], mano: 'abierta' }} />
          <Persona r={SOFI} x={730} y={1270} s={0.7} inclina={-10} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-200, 0], m: [-150, -150], mano: 'abierta' }} brazoD={abajoD} />
          <Llaves x={360} y={1460} s={0.4} r={20} />
          <Recuerdo x={560} y={830} s={0.5 * pop(f, 20)} oro><Carita r={ROSA} x={-70} y={40} s={0.26} boca="o" cejas="arriba" /><Icono t="corazon" x={70} y={10} s={1} /></Recuerdo>
        </Cueva>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [104, P2, 'barrido'], [149, P3, 'zoom'], [202, P4, 'iris'], [282, P5, 'zoom'], [358, P6, 'fundido'],
  [400, P7, 'barrido'], [451, P8, 'destello'], [476, P9, 'barrido'], [516, P10, 'barrido'], [564, P11, 'zoom'], [620, P12, 'destello'],
  [665, P13, 'barrido'], [702, P14, 'barrido'], [723, P15, 'destello'], [761, P16, 'fundido'], [846, P17, 'iris'], [908, P18, 'barrido'],
  [956, P19, 'barrido'], [1006, P20, 'empuje'], [1078, P21, 'barrido'], [1164, P22, 'iris'], [1203, P23, 'barrido'], [1260, P24, 'zoom'],
  [1356, P25, 'zoom'], [1421, P26, 'destello'], [1440, P27, 'barrido'], [1466, P28, 'barrido'], [1481, P29, 'destello'], [1527, P30, 'fundido'],
  [1621, P31, 'empuje'], [1688, P32, 'barrido'], [1746, P33, 'fundido'], [1823, P34, 'zoom'], [1868, P35, 'barrido'], [1920, P36, 'destello'],
];
const CLAVES = ['chisme', 'llaves', 'igual:', 'personas.', 'antepasados,', 'sobrevivir', 'vida.', 'Dunbar,', 'sociales:', 'descompuesto,', 'errores', 'importante', 'detalle:', 'relleno.', 'fallando.', 'grupo.', 'supervivencia.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
