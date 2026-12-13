/**
 * ¿Tronarte los dedos te va a dar artritis? (2026-12-13, guion del usuario; tema de la lista negra permitido por pedido) — 54,7 s + remate
 * v2 (pedido del usuario: «más ilustrativo en todos los sentidos»): 25 planos de 2-3 s, cada trozo de frase ilustrado,
 * escenarios propios (oficina del Godín, consultorio de los 60, puerta con bisagra, sala de rayos X, reumatología)
 * e infografías a color (mano con lupa al nudillo, corte de la articulación, mito vs realidad, pasos 1-2-3, recarga, cuadrícula de placas).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: El Godín. Don Chema = el médico que se tronó una mano 50 años (Unger, 1998).
 * Dra. Lupe explica: líquido sinovial, presión que baja y burbuja de gas (Kawchuk 2015); 215 radiografías (deWeber 2011).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1694;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora, LEO = REPARTO.leo;
const CHEMA_DOC: Rasgos = { ...REPARTO.abuelo, ropa: 'bata', color: '#f4f6f8', colorS: '#d4dae2', color2: '#7a9ac8', extras: ['gafete'] };
const CHEMA_JOVEN: Rasgos = { ...CHEMA_DOC, peinado: 'raya', pelo: '#2a1e18', peloBrillo: '#4a3a30', bigote: '#2a1e18', arrugas: false, lentes: false };
const CHEMA_MEDIO: Rasgos = { ...CHEMA_DOC, peinado: 'raya', pelo: '#8a8a92', peloBrillo: '#b8b8c0', bigote: '#8a8a92', arrugas: false };
const GODIN_VIEJO: Rasgos = { ...GODIN, pelo: '#c8c8d0', peloBrillo: '#e8e8f0', arrugas: true, lentes: true };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const truena = { I: { e: [-160, 150] as [number, number], m: [-30, 120] as [number, number], mano: 'puño' as const }, D: { e: [160, 150] as [number, number], m: [30, 120] as [number, number], mano: 'puño' as const } };
const PIEL = '#f1b38a', PIELS = '#dc9670';

// ======================= utilería =======================
/** Estrella de impacto del «crac» (sin letras) */
const Crac: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  if (t <= 0 || t >= 1) return null;
  const k = Math.sin(t * Math.PI);
  return (
    <g transform={`translate(${x},${y}) scale(${s * (0.6 + k * 0.6)}) rotate(${t * 20})`} opacity={k}>
      <path d="M0,-90 L20,-28 L86,-40 L36,8 L70,70 L4,34 L-40,84 L-30,20 L-92,-6 L-28,-30 Z" fill="#ffe08a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <Impacto x={0} y={0} t={t} r={90} c="#fff" />
    </g>
  );
};

/** Fondo de infografía a color: viñeta + puntos + tarjeta blanca */
const Info: React.FC<{ c: [string, string]; cx?: number; cy?: number; s?: number; tarjeta?: boolean; children: React.ReactNode; r?: number }> = ({ c, cx = 540, cy = 1080, s = 1, tarjeta = true, children, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <Stage colores={c} bokeh={false}>
      {Array.from({ length: 12 }).map((_, i) => Array.from({ length: 22 }).map((_, j) => <circle key={i + '-' + j} cx={45 + i * 90 + (j % 2) * 45} cy={45 + j * 90} r={5} fill="#fff" opacity={0.07} />))}
      {Array.from({ length: 8 }).map((_, i) => <circle key={'b' + i} cx={rnd(i) * 1080} cy={1920 - ((f * (1 + rnd(i + 3)) + rnd(i + 7) * 1920) % 1920)} r={6 + rnd(i + 1) * 10} fill="#fff" opacity={0.08} />)}
      <Cam cx={cx} cy={cy} s={s} r={r}>
        {tarjeta && <g><rect x={50} y={500} width={980} height={1180} rx={60} fill="#000" opacity={0.18} transform="translate(12,16)" /><rect x={50} y={500} width={980} height={1180} rx={60} fill="#fffaf0" {...P} /></g>}
        {children}
      </Cam>
    </Stage>
  );
};

/** Número de paso en círculo */
const Paso: React.FC<{ x: number; y: number; n: number; s?: number; c?: string }> = ({ x, y, n, s = 1, c = '#ff7a3c' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={58} fill={c} {...P} />
    <text y={24} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={70} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{n}</text>
  </g>
);

const Palomita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={46} fill="#3fb85a" stroke={INK} strokeWidth={6} /><path d="M-20,0 L-5,17 L22,-16" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Tache: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={46} fill="#ff3a4a" stroke={INK} strokeWidth={6} /><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>
);

/** Mano grande caricatura (palma hacia la cámara). dobla[i] 0..1 dobla el dedo i; tira: el dedo medio se estira hacia arriba; hinchado: dedo anular rojo e hinchado */
const ManoGrande: React.FC<{ x: number; y: number; s?: number; r?: number; dobla?: number[]; tira?: number; hinchado?: number; brillo?: number }> =
  ({ x, y, s = 1, r = 0, dobla = [0, 0, 0, 0], tira = 0, hinchado = 0, brillo = 0 }) => {
    const f = useCurrentFrame();
    const dedos: [number, number][] = [[-120, 250], [-40, 290], [40, 280], [120, 230]];
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        {/* muñeca y manga */}
        <rect x={-120} y={150} width={240} height={260} rx={30} fill={PIEL} {...P} />
        <rect x={-150} y={330} width={300} height={140} rx={24} fill="#cfe4f8" {...P} />
        <path d="M-150,360 L150,360" stroke="#a8c4e0" strokeWidth={10} />
        {dedos.map(([dx, L], i) => {
          const d = dobla[i] ?? 0;
          const h = i === 2 ? hinchado : 0;
          const extra = i === 1 ? tira * 40 : 0;
          const w = 72 + h * 30;
          return (
            <g key={i} transform={`translate(${dx},-70)`}>
              {/* falange proximal */}
              <rect x={-w / 2} y={-L * 0.5 - extra} width={w} height={L * 0.5 + 40 + extra} rx={w / 2} fill={h > 0.3 ? '#f08a70' : PIEL} {...P} />
              {/* nudillo */}
              <ellipse cx={0} cy={-L * 0.5 - extra + 6} rx={w * 0.38} ry={10} fill={PIELS} opacity={0.8} />
              {brillo > 0 && i === 1 && <circle cx={0} cy={-L * 0.5 - extra} r={50} fill="#ffe08a" opacity={0.35 * brillo * (0.6 + 0.4 * Math.sin(f / 4))} />}
              {/* falange distal que se dobla */}
              <g transform={`translate(0,${-L * 0.5 - extra}) scale(1,${1 - d * 0.75})`}>
                <rect x={-w / 2} y={-L * 0.55} width={w} height={L * 0.55 + 20} rx={w / 2} fill={h > 0.3 ? '#f08a70' : PIEL} {...P} />
                <rect x={-w * 0.3} y={-L * 0.55 + 10} width={w * 0.6} height={46} rx={16} fill="#f8dccc" stroke={INK} strokeWidth={4} />
              </g>
            </g>
          );
        })}
        {/* palma */}
        <path d="M-170,-60 Q-180,180 -100,230 L100,230 Q180,180 170,-60 Z" fill={PIEL} {...P} />
        <path d="M-120,40 Q0,90 110,20 M-90,120 Q0,150 80,110" fill="none" stroke={PIELS} strokeWidth={7} strokeLinecap="round" />
        {/* pulgar */}
        <path d="M-160,90 Q-280,30 -280,-90 Q-240,-130 -200,-70 Q-190,0 -150,20" fill={PIEL} {...P} />
        <ellipse cx={-60} cy={-10} rx={50} ry={22} fill="#fff" opacity={0.35} transform="rotate(-20,-60,-10)" />
        {hinchado > 0.5 && [0, 1, 2].map((k) => <path key={k} d={`M${40 + (k - 1) * 60},-420 l12,-34 l12,34`} fill="none" stroke="#ff3a4a" strokeWidth={9} strokeLinecap="round" transform={`translate(0,${-Math.abs(Math.sin(f / 4 + k)) * 14})`} />)}
      </g>
    );
  };

/** Articulación en corte (infografía): falanges cortas con hueso esponjoso, cartílago azul, cápsula, líquido sinovial con brillo y burbuja */
const Articulacion: React.FC<{ x: number; y: number; s?: number; sep?: number; burbuja?: number; liquido?: number; brillo?: number }> = ({ x, y, s = 1, sep = 0, burbuja = 0, liquido = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  const g = sep * 46;
  const hueso = (dir: number) => (
    <g transform={`translate(0,${dir * (g / 2)})`}>
      <path d={dir < 0 ? 'M-115,-330 Q-90,-350 -60,-334 Q-20,-350 20,-334 Q60,-350 115,-330 L115,-150 Q140,-60 80,-30 Q0,-10 -80,-30 Q-140,-60 -115,-150 Z'
        : 'M-115,330 Q-90,350 -60,334 Q-20,350 20,334 Q60,350 115,330 L115,150 Q150,60 90,32 Q0,10 -90,32 Q-150,60 -115,150 Z'}
        fill="#f4ead8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-75 + rnd(i + (dir > 0 ? 30 : 0)) * 150} cy={dir * (130 + rnd(i + 7 + (dir > 0 ? 30 : 0)) * 180)} r={9 + rnd(i) * 10} fill="#e2cfae" stroke="#cdb48c" strokeWidth={2} />)}
      <path d={dir < 0 ? 'M-114,-92 Q-132,-50 -80,-30 Q0,-10 80,-30 Q132,-50 114,-92 Q0,-62 -114,-92 Z' : 'M-114,92 Q-132,50 -80,30 Q0,10 80,30 Q132,50 114,92 Q0,62 -114,92 Z'}
        fill="#7ec8f0" stroke={INK} strokeWidth={5} />
      <path d={dir < 0 ? 'M-80,-80 Q0,-60 70,-76' : 'M-80,80 Q0,60 70,76'} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      <path d={`M-88,${dir * 300} L-88,${dir * 170}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M-165,${-205 - g / 2} Q-245,0 -165,${205 + g / 2} L165,${205 + g / 2} Q245,0 165,${-205 - g / 2} Z`} fill="#ffe680" fillOpacity={0.35 + 0.45 * liquido} stroke="#c88a3a" strokeWidth={10} />
      <path d={`M-165,${-205 - g / 2} Q-245,0 -165,${205 + g / 2} L165,${205 + g / 2} Q245,0 165,${-205 - g / 2} Z`} fill="none" stroke={INK} strokeWidth={5} />
      {brillo > 0 && [-1, 1].map((sg) => <path key={sg} d={`M${sg * 178},-110 Q${sg * 215},0 ${sg * 178},110`} fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6 * brillo * (0.6 + 0.4 * Math.sin(f / 4 + sg))} />)}
      {hueso(-1)}
      {hueso(1)}
      {burbuja > 0 && (
        <g transform={`scale(${burbuja})`}>
          <ellipse cx={0} cy={0} rx={80} ry={Math.max(10, 18 + g / 2)} fill="#e8f6ff" stroke={INK} strokeWidth={5} />
          <ellipse cx={-28} cy={-5} rx={18} ry={6} fill="#fff" />
          <circle cx={40} cy={4} r={7} fill="#fff" opacity={0.8} />
        </g>
      )}
    </g>
  );
};

/** Manómetro */
const Presion: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={80} width={28} height={70} fill="#8a8aa0" {...P} strokeWidth={5} />
    <circle r={100} fill="#f4f6f8" {...P} />
    <path d="M-68,44 A82,82 0 1 1 68,44" fill="none" stroke="#c8ccd8" strokeWidth={16} />
    <path d="M-68,44 A82,82 0 0 1 -80,-14" fill="none" stroke="#3fb85a" strokeWidth={16} />
    <path d="M68,44 A82,82 0 0 0 80,-14" fill="none" stroke="#ff3a4a" strokeWidth={16} />
    <g transform={`rotate(${-120 + v * 240})`}><path d="M-7,0 L0,-74 L7,0 Z" fill={INK} /></g>
    <circle r={12} fill={INK} />
    <ellipse cx={-40} cy={-50} rx={24} ry={10} fill="#fff" opacity={0.8} transform="rotate(-30,-40,-50)" />
  </g>
);

/** Radiografía de una mano */
const RadioMano: React.FC<{ x: number; y: number; s?: number; ok?: number }> = ({ x, y, s = 1, ok = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={16} fill="#162238" {...P} />
    <ellipse cx={0} cy={110} rx={80} ry={60} fill="#dfe8f4" opacity={0.6} />
    {[-66, -24, 18, 58].map((dx, i) => (
      <g key={i}>{[0, 1, 2].map((k) => <rect key={k} x={dx - 11} y={40 - (k + 1) * 62 + (i === 0 || i === 3 ? 22 : 0)} width={22} height={52} rx={10} fill="#eaf2fc" opacity={0.85} />)}</g>
    ))}
    <rect x={-112} y={40} width={22} height={70} rx={10} fill="#eaf2fc" opacity={0.85} transform="rotate(-35,-100,80)" />
    {ok > 0 && <g transform={`translate(100,-150) scale(${ok})`}><Palomita x={0} y={0} s={0.9} /></g>}
  </g>
);

/** Consultorio de los 60-70: lambrín de madera, papel tapiz, diplomas, librero, lámpara, calendario y escritorio */
const ConsultorioRetro: React.FC<{ hojas?: number; children?: React.ReactNode; anio?: number }> = ({ hojas = 0, children, anio = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#6a7a4a" />
      {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${-400 + i * 100},400 q25,40 0,80 q-25,40 0,80 q25,40 0,80 q-25,40 0,80 q25,40 0,80 q-25,40 0,80`} fill="none" stroke="#7a8a58" strokeWidth={14} />)}
      <rect x={-400} y={1060} width={1880} height={600} fill="#7a4a2a" {...P} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={'l' + i} x={-380 + i * 160} y={1090} width={130} height={260} rx={8} fill="#8a5a34" stroke={INK} strokeWidth={4} />)}
      {/* diplomas */}
      {[[130, 620], [330, 600]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          <rect x={-80} y={-60} width={160} height={120} fill="#c8a060" {...P} strokeWidth={5} />
          <rect x={-64} y={-46} width={128} height={92} fill="#f4ecd8" />
          <path d="M-40,-20 h80 M-46,0 h92 M-30,20 h60" stroke="#8a7a6a" strokeWidth={5} />
          <circle cx={40} cy={28} r={12} fill="#e8453a" />
        </g>
      ))}
      {/* librero */}
      <g transform="translate(880,560)">
        <rect x={-150} y={0} width={300} height={500} fill="#6a3a1e" {...P} />
        {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-136} y={20 + r * 120} width={272} height={100} fill="#4a2a14" />
          {Array.from({ length: 7 }).map((_, k) => <rect key={k} x={-128 + k * 38} y={34 + r * 120 + (k % 3) * 6} width={32} height={86 - (k % 3) * 6} fill={['#c0402a', '#2a6a9a', '#d8a030', '#3a8a4a', '#8a3a7a'][(k + r) % 5]} stroke={INK} strokeWidth={2.5} />)}</g>)}
      </g>
      {/* calendario de pared con hojas que vuelan */}
      <g transform="translate(560,640)">
        <rect x={-90} y={-90} width={180} height={190} rx={8} fill="#fff" {...P} strokeWidth={5} />
        <rect x={-90} y={-90} width={180} height={50} rx={8} fill="#e8453a" stroke={INK} strokeWidth={5} />
        {anio > 0 && <text y={60} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={56} fill={INK}>{anio}</text>}
        {Array.from({ length: 5 }).map((_, i) => { const t = ((f / 18 + i / 5) % 1) * hojas; return t > 0 ? <rect key={i} x={-80 + t * 260} y={-30 - t * 260} width={160} height={130} rx={6} fill="#fff" stroke={INK} strokeWidth={4} transform={`rotate(${t * 220},${t * 260},${30 - t * 260})`} opacity={1 - t} /> : null; })}
      </g>
      {children}
      {/* escritorio */}
      <rect x={-200} y={1400} width={1480} height={40} fill="#5a3418" {...P} />
      <rect x={-200} y={1440} width={1480} height={300} fill="#6a3e1e" {...P} />
      <g transform="translate(170,1400)">
        <path d="M-10,0 L-10,-160 L80,-230" fill="none" stroke={INK} strokeWidth={14} />
        <path d="M60,-250 L150,-200 L120,-160 L30,-210 Z" fill="#3a8a5a" {...P} strokeWidth={5} />
        <ellipse cx={0} cy={-4} rx={60} ry={14} fill="#2a2a2a" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Sala de rayos X con máquina y negatoscopio */
const SalaRayos: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3a4a6a" />
      <rect x={-400} y={1500} width={1880} height={800} fill="#2a3048" {...P} />
      {/* señal de radiación (sin texto) */}
      <g transform="translate(120,640)"><circle r={60} fill="#ffd23f" {...P} />{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0,-8 L-22,-46 A46,46 0 0 1 22,-46 Z" fill={INK} />)}<circle r={10} fill={INK} /></g>
      {/* máquina */}
      <g transform="translate(900,700)">
        <rect x={-30} y={0} width={60} height={820} fill="#c8ccd8" {...P} />
        <rect x={-260} y={80} width={240} height={40} rx={12} fill="#c8ccd8" {...P} strokeWidth={5} />
        <rect x={-330} y={60} width={120} height={120} rx={18} fill="#e8ecf4" {...P} />
        <circle cx={-270} cy={190} r={26} fill="#ffe680" opacity={0.4 + 0.3 * Math.sin(f / 5)} />
      </g>
      {/* delantal de plomo colgado */}
      <g transform="translate(-60,820)"><path d="M0,0 L120,0 L140,260 L-20,260 Z" fill="#3a6a9a" {...P} strokeWidth={5} /><circle cx={60} cy={-10} r={10} fill="#c8ccd8" stroke={INK} strokeWidth={4} /></g>
      {children}
    </g>
  );
};

/** Negatoscopio con cuadrícula de placas */
const Negatoscopio: React.FC<{ x: number; y: number; n: number; s?: number; ok?: number; f0?: number }> = ({ x, y, n, s = 1, ok = 0, f0 = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-470} y={-330} width={940} height={660} rx={20} fill="#2a2a38" {...P} />
      <rect x={-445} y={-305} width={890} height={610} rx={10} fill="#e8f4ff" opacity={0.9} />
      {Array.from({ length: n }).map((_, i) => {
        const c = i % 5, r = Math.floor(i / 5);
        const a = pop(f, f0 + i * 3);
        return (
          <g key={i} transform={`translate(${-356 + c * 178},${-220 + r * 222}) scale(${0.5 * a})`}>
            <RadioMano x={0} y={0} s={0.95} ok={ok > i / n ? 1 : 0} />
          </g>
        );
      })}
    </g>
  );
};

/** Puerta de madera con bisagra que rechina y aceitera */
const PuertaBisagra: React.FC<{ aceite: number }> = ({ aceite }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 7) * (1 - aceite) * 6;
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#e8c890" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-400 + i * 140} y={-300} width={70} height={2600} fill="#e0bc80" />)}
      <rect x={-400} y={1620} width={1880} height={700} fill="#8a5a34" {...P} />
      {/* marco y puerta */}
      <rect x={200} y={480} width={60} height={1160} fill="#6a3e1e" {...P} />
      <g transform={`translate(260,480) skewY(${a})`}>
        <rect x={0} y={0} width={560} height={1140} fill="#a8703a" {...P} />
        <rect x={60} y={70} width={440} height={420} rx={10} fill="none" stroke="#7a4a20" strokeWidth={12} />
        <rect x={60} y={600} width={440} height={460} rx={10} fill="none" stroke="#7a4a20" strokeWidth={12} />
        <circle cx={490} cy={580} r={26} fill="#ffd23f" {...P} strokeWidth={5} />
      </g>
      {/* bisagra grande */}
      <g transform="translate(260,760)">
        <rect x={-70} y={-90} width={70} height={180} rx={8} fill="#b0b4c0" {...P} strokeWidth={5} />
        <rect x={0} y={-90} width={70} height={180} rx={8} fill="#c8ccd8" {...P} strokeWidth={5} />
        <rect x={-16} y={-110} width={32} height={220} rx={14} fill="#8a8aa0" {...P} strokeWidth={5} />
        {[-50, 0, 50].map((dy) => <circle key={dy} cx={-36} cy={dy} r={7} fill={INK} />)}
        {aceite > 0.3 && <ellipse cx={0} cy={110} rx={26} ry={8} fill="#ffd23f" opacity={0.8} />}
      </g>
      {/* rechinido (zigzags que desaparecen con el aceite) */}
      {aceite < 0.9 && [0, 1, 2].map((k) => <path key={k} d={`M${330 + k * 30},${620 - k * 40} l20,-14 l-10,-14 l20,-14`} fill="none" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" opacity={(1 - aceite) * (0.5 + 0.5 * Math.sin(f / 3 + k))} />)}
      {/* aceitera */}
      <g transform={`translate(${430 - aceite * 40},${560 + aceite * 20}) rotate(${-20 - aceite * 25})`}>
        <path d="M-60,0 L60,0 L50,110 L-50,110 Z" fill="#e8453a" {...P} strokeWidth={6} />
        <ellipse cx={0} cy={0} rx={60} ry={16} fill="#c8303a" stroke={INK} strokeWidth={5} />
        <path d="M-40,20 L-190,90" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d="M60,30 Q110,60 60,90" fill="none" stroke={INK} strokeWidth={10} />
      </g>
      {aceite > 0 && aceite < 1 && <path d={`M${240},${640 + ((f * 5) % 100)} q10,14 0,24 q-10,-10 0,-24 Z`} fill="#ffd23f" stroke={INK} strokeWidth={3} />}
    </g>
  );
};

/** Teléfono con pantalla de compartir */
const Telefono: React.FC<{ x: number; y: number; s?: number; r?: number; env?: number }> = ({ x, y, s = 1, r = 0, env = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={300} rx={24} fill="#2a2a38" {...P} />
    <rect x={-66} y={-130} width={132} height={250} rx={10} fill="#bfe3f5" />
    <circle cx={0} cy={-10} r={42} fill="#3fb85a" stroke={INK} strokeWidth={4} />
    <circle cx={-16} cy={-10} r={8} fill="#fff" /><circle cx={16} cy={-28} r={8} fill="#fff" /><circle cx={16} cy={8} r={8} fill="#fff" />
    <path d="M-16,-10 L16,-28 M-16,-10 L16,8" stroke="#fff" strokeWidth={5} />
    {env > 0 && <rect x={-50} y={60} width={100 * env} height={14} rx={7} fill="#3fb85a" />}
  </g>
);

const Sobre: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#fff" {...P} strokeWidth={5} />
    <path d="M-60,-40 L0,10 L60,-40" fill="none" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={18} r={12} fill="#ff5a7a" stroke={INK} strokeWidth={3} />
  </g>
);

/** Lupa grande con contenido recortado */
const LupaZoom: React.FC<{ x: number; y: number; r: number; o?: number; children: React.ReactNode; id: string }> = ({ x, y, r, o = 1, children, id }) => (
  <g opacity={o}>
    <line x1={x + r * 0.7} y1={y + r * 0.7} x2={x + r * 1.35} y2={y + r * 1.35} stroke={INK} strokeWidth={46} strokeLinecap="round" />
    <line x1={x + r * 0.7} y1={y + r * 0.7} x2={x + r * 1.35} y2={y + r * 1.35} stroke="#8a5a34" strokeWidth={30} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r} fill="#fffaf0" />
    <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={22} />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#c8ccd8" strokeWidth={10} />
    <path d={`M${x - r * 0.6},${y - r * 0.3} A${r * 0.7},${r * 0.7} 0 0 1 ${x - r * 0.2},${y - r * 0.65}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // ¿Tronarte los dedos te va…
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 18, 41], [1200, 1080, 1060])} s={ip(f, [0, 18, 41], [1.9, 1.2, 1.25])}>
        <Oficina>
          {/* papeles regados */}
          {[0, 1, 2].map((i) => <rect key={i} x={-40 + i * 60} y={1330 - i * 8} width={150} height={40} fill="#fff" stroke={INK} strokeWidth={4} transform={`rotate(${-8 + i * 7},${i * 60},1340)`} />)}
          <Persona r={GODIN} x={540} y={1260} s={0.88} cabeza={{ boca: f > 22 ? 'sonrisa' : 'dientes', cejas: 'picaro', parpado: f < 22 ? 0.5 : 0 }} brazoI={truena.I} brazoD={truena.D} />
          <Crac x={540} y={1360} t={(f - 10) / 20} s={1.2} />
          <Crac x={400} y={1260} t={(f - 24) / 18} s={0.7} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // …dar artritis?
  const f = useCurrentFrame();
  const miedo = ip(f, [6, 24], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 39], [1.15, 1.25])}>
        <Oficina>
          <Persona r={GODIN} x={430} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, -0.8], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [150, -60], mano: 'abierta' }} />
          <BurbujaSueno x={790} y={800} s={0.9 * miedo} desdeX={560} desdeY={1020} o={miedo}>
            <g transform="scale(0.42)"><ManoGrande x={0} y={40} hinchado={1} dobla={[0.5, 0.2, 0.6, 0.4]} /></g>
          </BurbujaSueno>
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un médico se tronó solo una mano durante…
  const f = useCurrentFrame();
  const tr = f % 24 < 8;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 95], [480, 560])} cy={1080} s={ip(f, [0, 95], [1.05, 1.15])}>
        <ConsultorioRetro anio={1950}>
          <Persona r={CHEMA_JOVEN} x={540} y={1260} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-0.8, 0.4] }}
            brazoI={{ e: [-230, 80], m: [-150, -40 + (tr ? 10 : 0)], mano: 'puño' }} brazoD={{ e: [230, 130], m: [190, 150], mano: 'abierta' }} />
          {tr && <Crac x={360} y={1180} t={(f % 24) / 8} s={0.55} />}
          {/* mano derecha quieta: aura tranquila */}
          <g transform={`translate(${540 + 0.88 * 190},${1260 + 0.88 * 150})`} opacity={pop(f, 30)}><circle r={70} fill="none" stroke="#3fb85a" strokeWidth={8} strokeDasharray="14 10" /></g>
        </ConsultorioRetro>
          <Callout x={540 - 0.88 * 150} y={1260 - 0.88 * 40} tx={300} ty={1500} t="Izquierda" o={pop(f, 15)} s={0.9} />
          <Callout x={540 + 0.88 * 190} y={1260 + 0.88 * 150} tx={760} ty={1560} t="Derecha" o={pop(f, 35)} s={0.9} />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // 50 años para
  const f = useCurrentFrame();
  const anio = Math.round(lin(f, [0, 55], [1950, 2000]));
  const r = f < 22 ? CHEMA_JOVEN : f < 42 ? CHEMA_MEDIO : CHEMA_DOC;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={560} cy={1000} s={ip(f, [0, 60], [1.25, 1.35])}>
        <ConsultorioRetro hojas={1} anio={anio}>
          <Persona r={r} x={560} y={1260} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0.4] }}
            brazoI={{ e: [-230, 80], m: [-150, -40], mano: 'puño' }} brazoD={{ e: [230, 130], m: [190, 150], mano: 'abierta' }} />
          <Impacto x={560} y={1060} t={(f - 20) / 12} r={150} c="#fff" />
          <Impacto x={560} y={1060} t={(f - 40) / 12} r={150} c="#fff" />
        </ConsultorioRetro>
      </Cam>
      <Cifra x={540} y={760} texto="50 años" s={0.6 * pop(f, 4)} />
    </Stage>
  );
};

const P5: React.FC = () => { // comprobarlo… y ninguna de las dos tuvo artritis.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 99], [1.0, 1.08])}>
        <SalaRayos>
          <rect x={90} y={720} width={900} height={500} rx={20} fill="#2a2a38" {...P} />
          <rect x={115} y={745} width={850} height={450} rx={10} fill="#e8f4ff" opacity={0.9} />
          <RadioMano x={330} y={970} s={0.95 * pop(f, 4)} ok={pop(f, 50)} />
          <RadioMano x={750} y={970} s={0.95 * pop(f, 12)} ok={pop(f, 62)} />
          <Callout x={330} y={1180} tx={260} ty={1290} t="Izquierda" o={pop(f, 20)} s={0.85} />
          <Callout x={750} y={1180} tx={820} ty={1290} t="Derecha" o={pop(f, 28)} s={0.85} />
          <Persona r={CHEMA_DOC} x={540} y={1500} s={0.62} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.8] }}
            brazoI={{ e: [-230, 40], m: [-200, -150], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [200, -150], mano: 'abierta' }} />
        </SalaRayos>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Ese «crac» no es un hueso rompiéndose
  const f = useCurrentFrame();
  const z = ip(f, [10, 30], [0, 1]);
  return (
    <Info c={['#4a8ad0', '#13284a']} tarjeta={false} cx={540} cy={1100} s={ip(f, [0, 53], [1.0, 1.08])}>
      <ManoGrande x={460} y={1300} s={1.15} tira={0} brillo={1} />
      <LupaZoom x={720} y={860} r={230 * z} o={z} id="lz6">
        <Articulacion x={720} y={860} s={0.62} />
      </LupaZoom>
      {f > 34 && <g transform={`translate(260,780) scale(${pop(f, 34)})`}>
        <rect x={-110} y={-80} width={220} height={160} rx={24} fill="#fffaf0" {...P} />
        <path d="M-70,-10 L-20,-10 L-8,-34 L6,4 L70,-10 L70,26 L-70,26 Z" fill="#f4ead8" stroke={INK} strokeWidth={5} />
        <Tache x={84} y={-66} s={0.7} />
      </g>}
    </Info>
  );
};

const P7: React.FC = () => { // ni rozando contra otro.
  const f = useCurrentFrame();
  return (
    <Info c={['#d05a6a', '#3a0e1a']} cy={1090}>
      {/* mito 1: roto · mito 2: rozando · realidad: burbuja */}
      {[0, 1, 2].map((i) => {
        const x = 220 + i * 320;
        return (
          <g key={i} transform={`translate(${x},1000) scale(${pop(f, i * 8)})`}>
            <rect x={-140} y={-260} width={280} height={520} rx={30} fill={i < 2 ? '#ffe8e8' : '#e8ffe8'} {...P} strokeWidth={5} />
            {i === 0 && <g><rect x={-30} y={-200} width={60} height={160} rx={24} fill="#f4ead8" stroke={INK} strokeWidth={5} />
              <rect x={-30} y={20} width={60} height={160} rx={24} fill="#f4ead8" stroke={INK} strokeWidth={5} transform="rotate(14,0,20)" />
              <path d="M-40,-20 L-10,0 L-30,14 L10,30" fill="none" stroke="#ff3a4a" strokeWidth={8} /></g>}
            {i === 1 && <g><rect x={-30} y={-200} width={60} height={180} rx={24} fill="#f4ead8" stroke={INK} strokeWidth={5} transform={`translate(${Math.sin(f / 2) * 8},0)`} />
              <rect x={-30} y={0} width={60} height={180} rx={24} fill="#f4ead8" stroke={INK} strokeWidth={5} />
              {[0, 1, 2].map((k) => <path key={k} d={`M${40 + k * 4},${-20 + k * 14} l24,-6`} stroke="#ff7a3c" strokeWidth={6} strokeLinecap="round" />)}</g>}
            {i === 2 && <g transform="scale(0.5)"><Articulacion x={0} y={0} sep={0.6} burbuja={1} /></g>}
            {i < 2 ? (f > 25 + i * 8 && <Tache x={0} y={200} s={0.9} />) : (f > 45 && <Palomita x={0} y={200} s={0.9} />)}
          </g>
        );
      })}
    </Info>
  );
};

const P8: React.FC = () => { // Dentro de la articulación
  const f = useCurrentFrame();
  return (
    <Info c={['#f0b040', '#5a3008']} cy={ip(f, [0, 51], [1060, 1090])} s={ip(f, [0, 51], [1.0, 1.06])}>
      <Articulacion x={520} y={1090} s={pop(f, 0) * 1.05} />
      <Callout x={520 + 90} y={1090 - 70} tx={760} ty={700} t="Cartílago" o={pop(f, 12)} />
      <Callout x={520 - 200} y={1090 + 120} tx={360} ty={1560} t="Cápsula" o={pop(f, 24)} />
      <Callout x={520} y={1090 - 260} tx={250} ty={640} t="Hueso" o={pop(f, 36)} />
    </Info>
  );
};

const P9: React.FC = () => { // hay un líquido que lubrica,
  const f = useCurrentFrame();
  return (
    <Info c={['#f0b040', '#5a3008']} cy={1090} s={ip(f, [0, 41], [1.06, 1.15])}>
      <Articulacion x={520} y={1090} s={1.05} liquido={ip(f, [0, 25], [0, 1])} brillo={1} />
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={350 + (i % 2) * 340} cy={950 + ((f * 3 + i * 50) % 280)} r={8} fill="#fff" opacity={0.7} />)}
      <Callout x={520 - 200} y={1090} tx={360} ty={1560} t="Líquido sinovial" o={pop(f, 8)} />
    </Info>
  );
};

const P10: React.FC = () => { // como el aceite de una bisagra.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#f8dca8', '#8a5a2a']} bokeh={false}>
      <Cam cx={ip(f, [0, 90], [480, 420])} cy={ip(f, [0, 90], [1100, 900])} s={ip(f, [0, 90], [1.0, 1.4])}>
        <PuertaBisagra aceite={ip(f, [30, 70], [0, 1])} />
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Al estirar el dedo,
  const f = useCurrentFrame();
  const t = ip(f, [4, 26], [0, 1]);
  return (
    <Info c={['#5ac8a0', '#0e3a2a']} cy={1080}>
      <Paso x={170} y={600} n={1} s={pop(f, 0)} />
      <ManoGrande x={380} y={1280} s={0.85} tira={t} />
      {/* la otra mano tirando del dedo */}
      <g transform={`translate(${345},${900 - t * 40})`}><ellipse rx={70} ry={50} fill={PIEL} {...P} /><path d="M-40,-30 q20,-20 40,0 q20,-20 40,0" fill="none" stroke={PIELS} strokeWidth={5} /></g>
      <path d={`M345,${830 - t * 40} l0,-80 m-24,24 l24,-24 l24,24`} fill="none" stroke="#ff7a3c" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={t} />
      <g transform="translate(810,1060) scale(0.55)"><Articulacion x={0} y={0} sep={t} /></g>
      <path d="M560,1000 L660,1000" stroke={INK} strokeWidth={8} strokeDasharray="14 10" />
    </Info>
  );
};

const P12: React.FC = () => { // la presión baja
  const f = useCurrentFrame();
  return (
    <Info c={['#5ac8a0', '#0e3a2a']} cy={1080}>
      <Paso x={170} y={600} n={2} s={pop(f, 0)} />
      <Presion x={330} y={1000} v={ip(f, [4, 40], [0.85, 0.1])} s={1.25 * pop(f, 0)} />
      <path d={`M330,${1200} l0,${ip(f, [4, 40], [0, 120])}`} stroke="#3f7fe0" strokeWidth={16} strokeLinecap="round" />
      <path d={`M300,${1290 + ip(f, [4, 40], [0, 40])} l30,30 l30,-30`} fill="none" stroke="#3f7fe0" strokeWidth={14} strokeLinecap="round" opacity={ip(f, [10, 20], [0, 1])} />
      <g transform="translate(780,1080) scale(0.62)"><Articulacion x={0} y={0} sep={1} /></g>
      <Callout x={330} y={1000} tx={420} ty={760} t="Presión" o={pop(f, 8)} />
    </Info>
  );
};

const P13: React.FC = () => { // y se forma de golpe una burbuja de gas.
  const f = useCurrentFrame();
  const b = pop(f, 6, 7, 220);
  const [sx, sy] = shake(f, f > 6 && f < 20 ? 10 : 0);
  return (
    <Info c={['#5ac8a0', '#0e3a2a']} cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 34], [1.05, 1.15])}>
      <Paso x={170} y={600} n={3} s={1} />
      <Articulacion x={560} y={1090} s={0.95} sep={1} burbuja={b} />
      <Impacto x={560} y={1090} t={(f - 6) / 16} r={240} c="#ff7a3c" />
      <Crac x={830} y={800} t={(f - 6) / 26} s={1.1} />
      <Callout x={560} y={1090} tx={500} ty={1520} t="Burbuja de gas" o={pop(f, 14)} />
    </Info>
  );
};

const P14: React.FC = () => { // Ese es el sonido.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 49], [1180, 1150])} s={ip(f, [0, 49], [1.5, 1.6])}>
        <Oficina>
          <Persona r={GODIN} x={540} y={1260} s={0.88} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoI={truena.I} brazoD={truena.D} />
          <Crac x={540} y={1360} t={(f - 2) / 24} s={1.3} />
          {[0, 1, 2].map((k) => { const p = ((f / 14 + k / 3) % 1); return <path key={k} d={`M${640 + p * 140},${1260 - p * 40} q${40 + p * 30},${70} 0,${140 + p * 60}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - p} />; })}
          {[0, 1, 2].map((k) => { const p = ((f / 14 + k / 3) % 1); return <path key={'i' + k} d={`M${440 - p * 140},${1260 - p * 40} q${-40 - p * 30},${70} 0,${140 + p * 60}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - p} />; })}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Por eso no puedes tronarlo dos veces seguidas:
  const f = useCurrentFrame();
  const fuerza = Math.abs(Math.sin(f / 5));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 87], [1.15, 1.25])}>
        <Oficina>
          <Persona r={GODIN} x={500} y={1260} s={0.88} cabeza={{ boca: 'dientes', cejas: 'enojo', sudor: 1, parpado: 0.3 }}
            brazoI={{ e: [-160, 150 - fuerza * 20], m: [-30, 120 - fuerza * 10], mano: 'puño' }} brazoD={{ e: [160, 150 - fuerza * 20], m: [30, 120 - fuerza * 10], mano: 'puño' }} inclina={Math.sin(f / 4) * 3} />
          {/* intento sin sonido */}
          {f > 30 && <g transform={`translate(820,860) scale(${pop(f, 30)})`}>
            <circle r={80} fill="#fffaf0" {...P} />
            <path d="M-34,-20 l20,0 l30,-30 l0,100 l-30,-30 l-20,0 Z" fill="#8a8aa0" stroke={INK} strokeWidth={5} />
            <path d="M-60,-60 L60,60" stroke="#ff3a4a" strokeWidth={14} strokeLinecap="round" />
          </g>}
          {f > 55 && <Cifra x={830} y={1080} texto="2" s={0.5 * pop(f, 55)} />}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // la burbuja tarda unos minutos en volver a formarse,
  const f = useCurrentFrame();
  const b = ip(f, [0, 25, 85], [1, 0.05, 0.45]);
  return (
    <Info c={['#7a6ad8', '#1a1040']} cy={1080}>
      <Articulacion x={350} y={1090} s={0.75} sep={0.5} burbuja={b} />
      <Reloj x={790} y={860} r={150} hora={2 + f / 12} cara={false} />
      <Callout x={350} y={1090} tx={400} ty={1520} t="Burbuja" o={pop(f, 8)} />
      <Callout x={790} y={1010} tx={700} ty={1300} t="Minutos" o={pop(f, 20)} />
    </Info>
  );
};

const P17: React.FC = () => { // y hasta entonces no hay crac que valga.
  const f = useCurrentFrame();
  const carga = lin(f, [0, 83], [0.1, 0.75]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 83], [1.1, 1.2])}>
        <Oficina>
          <Persona r={GODIN} x={430} y={1260} s={0.85} cabeza={{ boca: 'plana', cejas: 'cansado', mira: [1, -0.6], parpado: 0.4 }}
            brazoI={abajoI} brazoD={{ e: [220, 160], m: [160, 330 + Math.abs(Math.sin(f / 3)) * -16], mano: 'abierta' }} />
          {/* batería de recarga del crac */}
          <g transform="translate(810,900)">
            <rect x={-80} y={-170} width={160} height={340} rx={24} fill="#2a2a38" {...P} />
            <rect x={-30} y={-196} width={60} height={30} rx={8} fill="#2a2a38" {...P} strokeWidth={5} />
            <rect x={-60} y={150 - 300 * carga} width={120} height={300 * carga} rx={12} fill={carga < 0.5 ? '#ff7a3c' : '#ffd23f'} />
            <path d="M14,-80 L-26,10 L6,10 L-14,90 L34,-10 L2,-10 Z" fill="#fff" stroke={INK} strokeWidth={4} opacity={0.85} />
          </g>
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // Y no es solo la anécdota del médico:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={560} cy={1040} s={ip(f, [0, 65], [1.2, 1.3])}>
        <ConsultorioRetro anio={2000}>
          <Persona r={CHEMA_DOC} x={560} y={1260} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.5, 0] }}
            brazoI={{ e: [-230, 60], m: [-300, -40], mano: 'abierta' }} brazoD={{ e: [230, 60], m: [300, -40], mano: 'abierta' }} />
        </ConsultorioRetro>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // estudios con radiografías de más de 200 personas
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [6, 80], [0, 200]));
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 100], [1.0, 1.06])}>
        <SalaRayos>
          <Negatoscopio x={540} y={1060} n={15} s={1.0} f0={4} />
          <Persona r={LUPE} x={540} y={1600} s={0.55} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, -0.8] }}
            brazoI={{ e: [-220, 40], m: [-200, -150], mano: 'señala', rot: -10 }} brazoD={abajoD} />
        </SalaRayos>
      </Cam>
      {f > 4 && <Cifra x={540} y={620} texto={`+${n}`} s={0.6 * pop(f, 4)} />}
    </Stage>
  );
};

const P20: React.FC = () => { // no encontraron más artrosis en quienes se truenan los dedos,
  const f = useCurrentFrame();
  const h = lin(f, [20, 70], [0, 1]);
  return (
    <Info c={['#4ab070', '#0a2a18']} cy={1090}>
      {[0, 1].map((i) => {
        const x = 320 + i * 440;
        return (
          <g key={i} transform={`translate(${x},0)`}>
            <g transform={`translate(0,780) scale(${0.32 * pop(f, i * 8)})`}><ManoGrande x={0} y={0} dobla={i === 0 ? [0.6, 0.6, 0.6, 0.6] : [0, 0, 0, 0]} /></g>
            {i === 0 && <Crac x={60} y={700} t={((f % 30) / 30)} s={0.5} />}
            {/* barra de salud igual */}
            <rect x={-90} y={1500 - 420 * h} width={180} height={420 * h} rx={16} fill="#3fb85a" {...P} strokeWidth={5} />
            <rect x={-130} y={1500} width={260} height={16} rx={8} fill={INK} />
            {h > 0.95 && <Palomita x={0} y={1500 - 420 - 70} s={0.9} />}
          </g>
        );
      })}
      <text x={320} y={1600} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill={INK} opacity={pop(f, 10)}>Se truena</text>
      <text x={760} y={1600} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill={INK} opacity={pop(f, 16)}>No se truena</text>
    </Info>
  );
};

const P21: React.FC = () => { // ni siquiera tras años de hábito.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 64], [1.1, 1.2])}>
        <Oficina>
          <Persona r={GODIN_VIEJO} x={420} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={truena.I} brazoD={truena.D} />
          <Crac x={420} y={1360} t={(f - 6) / 20} s={0.9} />
          <RadioMano x={840} y={900} s={0.65 * pop(f, 10)} ok={pop(f, 30)} />
        </Oficina>
      </Cam>
      <Cifra x={540} y={640} texto="+30 años" s={0.5 * pop(f, 2)} />
    </Stage>
  );
};

const P22: React.FC = () => { // Eso sí, si duele o se hincha,
  const f = useCurrentFrame();
  return (
    <Info c={['#e85a4a', '#4a0a08']} tarjeta={false} cy={1080} s={ip(f, [0, 74], [1.0, 1.1])}>
      <ManoGrande x={540} y={1300} s={1.1} hinchado={ip(f, [8, 40], [0, 1])} />
      {f > 30 && [0, 1].map((k) => <path key={k} transform={`translate(${760 + k * 60},${760 - k * 80}) scale(${pop(f, 30 + k * 6)})`} d="M0,-60 L30,-10 L5,-10 L25,50 L-25,-5 L0,-5 L-15,-60 Z" fill="#ffd23f" stroke={INK} strokeWidth={5} />)}
      <Callout x={580} y={860} tx={640} ty={640} t="Hinchado" o={pop(f, 30)} />
    </Info>
  );
};

const P23: React.FC = () => { // eso ya es otra historia y toca revisión.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 95], [1.0, 1.08])}>
        <Consultorio piso={1640}>
          <Persona r={GODIN} x={330} y={1360} s={0.75} cabeza={{ boca: 'triste', cejas: 'preocupado' }} brazoI={abajoI} brazoD={{ e: [220, 100], m: [300, 0], mano: 'abierta' }} />
          <Persona r={LUPE} x={790} y={1360} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-280, -20], mano: 'abierta' }} brazoD={abajoD} />
          {/* lupa de la doctora sobre la mano */}
          <g transform={`translate(${560 + Math.sin(f / 8) * 20},1190)`} opacity={pop(f, 20)}>
            <circle r={60} fill="#bfe3f5" fillOpacity={0.4} stroke={INK} strokeWidth={10} />
            <line x1={42} y1={42} x2={100} y2={100} stroke={INK} strokeWidth={18} strokeLinecap="round" />
          </g>
          <RadioMano x={540} y={720} s={0.45 * pop(f, 40)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // Compártelo con ese amigo que
  const f = useCurrentFrame();
  const t = lin(f, [16, 40], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.15}>
        <Oficina silla={false}>
          <Persona r={LEO} x={300} y={1280} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.4] }} brazoI={abajoI} brazoD={{ e: [220, 100], m: [190, -20], mano: 'abierta' }} />
          <Telefono x={300 + 0.75 * 190} y={1280 - 0.75 * 70} s={0.6} env={t} />
          <Sobre x={420 + t * 380} y={1150 - Math.sin(t * Math.PI) * 220} s={0.8 * (t > 0 && t < 1 ? 1 : 0)} r={t * 30} />
          <Persona r={GODIN} x={820} y={1290} s={0.72} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} brazoI={truena.I} brazoD={truena.D} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // se truena hasta el cuello.
  const f = useCurrentFrame();
  const gira = f > 18 && f < 44 ? Math.sin((f - 18) / 3) * 20 : 0;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 97], [1100, 1020, 1000])} s={ip(f, [0, 30, 97], [1.05, 1.3, 1.35])}>
        <Oficina>
          <Persona r={GODIN} x={540} y={1290} s={0.88} inclina={gira} cabeza={{ boca: f > 44 ? 'sonrisa' : 'dientes', cejas: f > 44 ? 'picaro' : 'normal', parpado: f > 18 && f < 44 ? 0.6 : 0, ojoGuino: f > 55 }}
            brazoI={{ e: [-200, 40], m: [-120, -150], mano: 'abierta' }} brazoD={{ e: [200, 40], m: [120, -150], mano: 'abierta' }} />
          <Crac x={540} y={1080} t={(f - 22) / 20} s={0.9} />
          <Crac x={660} y={1110} t={(f - 34) / 18} s={0.6} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos.json × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [41, P2, 'destello'], [80, P3, 'barrido'], [175, P4, 'fundido'], [236, P5, 'barrido'], [335, P6, 'zoom'], [388, P7, 'barrido'],
  [440, P8, 'iris'], [491, P9, 'zoom'], [532, P10, 'barrido'], [622, P11, 'empuje'], [656, P12, 'barrido'], [706, P13, 'destello'],
  [741, P14, 'barrido'], [790, P15, 'zoom'], [877, P16, 'iris'], [962, P17, 'barrido'], [1045, P18, 'fundido'], [1110, P19, 'barrido'],
  [1210, P20, 'empuje'], [1318, P21, 'barrido'], [1382, P22, 'destello'], [1456, P23, 'barrido'], [1551, P24, 'zoom'], [1597, P25, 'destello'],
];
const CLAVES = ['artritis', 'médico', 'ninguna', 'crac', 'líquido', 'burbuja', 'seguidas', 'radiografías', 'hincha', 'cuello'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
