/**
 * La pastilla azul podría ayudar a frenar el cáncer (2026-12-13, tarea diaria; guion de la cola del 06-dic) — 48,5 s + remate
 * Receta «ilustrativa»: 26 planos de 1-4 s, cada trozo de frase con su ilustración, escenarios propios
 * (sala de Don Chema, consultorio, farmacia, laboratorio, archivo clínico) e infografías a color.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Don Chema (con Doña Rosa y la Dra. Lupe).
 * Datos: Erez et al. 2026, Cancer Research (Instituto Weizmann): sildenafil → PDE5 bloqueada → más cGMP → frena el transporte
 * de colesterol (NPC1) → menos metástasis en ratones, mejor con estatinas; asociación en registros de Clalit (observacional).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Ojitos, Boquita, Mensajero } from '../../lib/Cuerpo';
import { Pastilla } from '../../lib/Intimo';
import { Consultorio, Sala, Sillon, TejidoCuerpo } from '../../lib/Invierno';
import { Laboratorio, Microscopio } from '../../lib/Lugares';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1508;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA = REPARTO.abuelo, ROSA = REPARTO.abuela, LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const AZUL = '#3f9fe0', COL = '#ffd23f', MALA = '#9a4ac8';

// ======================= utilería =======================
/** Fondo de infografía a color: viñeta + puntos + tarjeta clara opcional */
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

/** Pastilla azul con accesorios: lentes oscuros, gorra de guardia, brazos */
const Azulita: React.FC<{ x: number; y: number; s?: number; r?: number; lentes?: number; gorra?: number; brazos?: 'arriba' | 'alto' | 'cadera' | 'no'; ojos?: 'feliz' | 'normal' | 'enojo' | 'susto' }> =
  ({ x, y, s = 1, r = 0, lentes = 0, gorra = 0, brazos = 'no', ojos = 'feliz' }) => {
    const f = useCurrentFrame();
    const b = Math.sin(f / 5) * 6;
    const brazo = (sg: number) => {
      const fin = brazos === 'arriba' ? [sg * 190, -120 + b] : brazos === 'alto' ? (sg > 0 ? [200, -90] : [-170, 40 + b]) : [sg * 150, 70];
      return (
        <g key={sg}>
          <path d={`M${sg * 110},10 Q${sg * 170},${fin[1] / 2 + 20} ${fin[0]},${fin[1]}`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          {brazos === 'alto' && sg > 0
            ? <g transform={`translate(${fin[0]},${fin[1]})`}><rect x={-34} y={-46} width={68} height={80} rx={26} fill="#fff" stroke={INK} strokeWidth={6} />{[-20, -6, 8, 22].map((dx) => <path key={dx} d={`M${dx},-44 l0,-24`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}</g>
            : <circle cx={fin[0]} cy={fin[1]} r={24} fill="#fff" stroke={INK} strokeWidth={6} />}
        </g>
      );
    };
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <ellipse cx={0} cy={86} rx={110} ry={16} fill="#000" opacity={0.2} />
        {brazos !== 'no' && [-1, 1].map(brazo)}
        <Pastilla x={0} y={0} s={1} ojos={ojos === 'susto' ? 'susto' : ojos === 'enojo' ? 'enojo' : ojos === 'normal' ? 'normal' : 'feliz'} />
        {lentes > 0 && <g opacity={lentes}>
          <path d="M-62,-16 L62,-16" stroke={INK} strokeWidth={8} />
          <rect x={-66} y={-22} width={56} height={36} rx={14} fill="#1a1218" />
          <rect x={10} y={-22} width={56} height={36} rx={14} fill="#1a1218" />
          <path d="M-56,-14 l18,0 M20,-14 l18,0" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        </g>}
        {gorra > 0 && <g transform={`translate(0,${-58 - (1 - gorra) * 120})`} opacity={gorra}>
          <path d="M-80,0 Q-80,-70 0,-74 Q80,-70 80,0 Z" fill="#2a3a66" {...P} />
          <path d="M-90,0 L100,0 Q120,0 120,14 L-90,14 Z" fill="#1a2240" {...P} strokeWidth={5} />
          <path d="M0,-58 l12,22 l-12,10 l-12,-10 Z" fill={COL} stroke={INK} strokeWidth={4} />
        </g>}
      </g>
    );
  };

/** Célula de cáncer: mancha morada con picos y cara de malvada */
const CelulaMala: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'enojo' | 'susto' | 'normal' | 'sueño'; boca?: 'plana' | 'triste' | 'o' | 'grande' | 'sonrisa'; flaca?: number; estira?: number }> =
  ({ x, y, s = 1, seed = 0, ojos = 'enojo', boca = 'grande', flaca = 0, estira = 0 }) => {
    const f = useCurrentFrame();
    const n = 14;
    const pts = Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2;
      const R = (i % 2 ? 92 : 120) * (1 - flaca * 0.25) + Math.sin(f / 6 + i + seed) * 6;
      return [Math.cos(a) * R * (1 + estira * 0.5), Math.sin(a) * R * (1 - estira * 0.25)];
    });
    const d = 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' L') + ' Z';
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <path d={d} fill={flaca > 0.5 ? '#b08ac8' : MALA} {...P} />
        <circle cx={-30} cy={-40} r={24} fill="#c88ae8" opacity={0.6} />
        <circle cx={34} cy={36} r={30} fill="#6a2a90" opacity={0.5} />
        <Ojitos y={-8} sep={32} r={20} tipo={ojos} piel={MALA} />
        {ojos === 'enojo' && <path d="M-60,-44 L-14,-28 M60,-44 L14,-28" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
        <Boquita y={40} tipo={boca} w={40} />
      </g>
    );
  };

/** Bolita de colesterol amarilla con ojitos */
const Colesterol: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, seed = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 5}) scale(${s})`}>
      <circle r={40} fill={COL} stroke={INK} strokeWidth={6} />
      <ellipse cx={-14} cy={-18} rx={12} ry={6} fill="#fff" opacity={0.8} />
      <Ojitos y={2} sep={14} r={8} tipo={ojos} piel={COL} />
    </g>
  );
};

/** Camioncito que reparte colesterol (con carga) */
const Camion: React.FC<{ x: number; y: number; s?: number; carga?: number; frena?: number }> = ({ x, y, s = 1, carga = 3, frena = 0 }) => {
  const f = useCurrentFrame();
  const giro = frena > 0.5 ? 0 : f * 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${frena * -6})`}>
      <rect x={-200} y={-150} width={260} height={150} rx={14} fill="#ff7a3c" {...P} />
      {Array.from({ length: carga }).map((_, i) => <Colesterol key={i} x={-160 + i * 80} y={-180} s={0.8} seed={i} ojos={frena > 0.5 ? 'susto' : 'feliz'} />)}
      <path d="M60,-110 L140,-110 L190,-50 L190,0 L60,0 Z" fill="#3fb8a8" {...P} />
      <path d="M80,-94 L132,-94 L168,-54 L80,-54 Z" fill="#bfe3f5" stroke={INK} strokeWidth={5} />
      <Ojitos x={124} y={-74} sep={14} r={9} tipo={frena > 0.5 ? 'susto' : 'feliz'} piel="#bfe3f5" />
      {[-130, 120].map((cx) => <g key={cx} transform={`translate(${cx},10) rotate(${giro})`}><circle r={40} fill="#2a2a38" {...P} /><circle r={16} fill="#c8ccd8" stroke={INK} strokeWidth={4} /><path d="M0,-16 L0,16" stroke={INK} strokeWidth={4} /></g>)}
      {frena > 0.3 && [0, 1, 2].map((k) => <path key={k} d={`M-260,${-100 + k * 40} l-60,0`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6 * frena} />)}
    </g>
  );
};

/** Señal de alto con mano (sin letras) */
const Alto: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-10} y={60} width={20} height={200} fill="#8a8aa0" stroke={INK} strokeWidth={5} />
    <path d="M-40,-96 L40,-96 L96,-40 L96,40 L40,96 L-40,96 L-96,40 L-96,-40 Z" fill="#ff3a4a" {...P} />
    <path d="M-34,-84 L34,-84 L84,-34 L84,34 L34,84 L-34,84 L-84,34 L-84,-34 Z" fill="none" stroke="#fff" strokeWidth={6} />
    <rect x={-30} y={-20} width={60} height={70} rx={20} fill="#fff" />
    {[-22, -7, 8, 23].map((dx) => <rect key={dx} x={dx - 6} y={-62} width={13} height={50} rx={6} fill="#fff" />)}
    <rect x={-52} y={0} width={30} height={14} rx={7} fill="#fff" transform="rotate(-30,-30,6)" />
  </g>
);

/** Vaso sanguíneo de lado (tubo) con glóbulos rojos que corren; ancho = 0..1 */
const VasoTubo: React.FC<{ y: number; ancho: number; x0?: number; x1?: number }> = ({ y, ancho, x0 = 0, x1 = 1080 }) => {
  const f = useCurrentFrame();
  const h = 70 + ancho * 130;
  return (
    <g>
      <rect x={x0} y={y - h / 2 - 34} width={x1 - x0} height={h + 68} fill="#e8707a" stroke={INK} strokeWidth={7} />
      <rect x={x0} y={y - h / 2} width={x1 - x0} height={h} fill="#7a1a2a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }).map((_, i) => {
        const xx = x0 + ((i * 140 + f * (6 + ancho * 8)) % (x1 - x0));
        return <g key={i} transform={`translate(${xx},${y + (rnd(i) - 0.5) * h * 0.5})`}><ellipse rx={30} ry={20} fill="#ff4a5a" stroke={INK} strokeWidth={4} /><ellipse rx={12} ry={7} fill="#c8303a" /></g>;
      })}
      <path d={`M${x0},${y - h / 2 - 24} L${x1},${y - h / 2 - 24}`} stroke="#fff" strokeWidth={6} opacity={0.4} />
    </g>
  );
};

/** Célula grande en corte: membrana, núcleo y orgánulos */
const CelulaGrande: React.FC<{ x: number; y: number; s?: number; mala?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, mala = false, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse rx={430} ry={380} fill={mala ? '#e8c8f4' : '#ffe0e6'} stroke={INK} strokeWidth={10} />
      <ellipse rx={410} ry={360} fill="none" stroke={mala ? '#c08ae0' : '#f4a0b0'} strokeWidth={14} />
      <ellipse cx={-130} cy={-90} rx={120} ry={100} fill={mala ? '#8a4ac0' : '#c8608a'} stroke={INK} strokeWidth={7} />
      <circle cx={-110} cy={-110} r={36} fill={mala ? '#5a2a80' : '#8a3a5a'} />
      {[[180, -120], [220, 140], [-200, 180], [40, 220], [260, 10]].map(([ox, oy], i) => (
        <g key={i} transform={`translate(${ox},${oy + Math.sin(f / 8 + i) * 6}) rotate(${i * 40})`}>
          <ellipse rx={56} ry={26} fill="#ffb04a" stroke={INK} strokeWidth={5} />
          <path d="M-40,0 q10,-14 20,0 q10,14 20,0 q10,-14 20,0" fill="none" stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {children}
    </g>
  );
};

/** Ratoncito de laboratorio */
const Raton: React.FC<{ x: number; y: number; s?: number; feliz?: number }> = ({ x, y, s = 1, feliz = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.abs(Math.sin(f / 4)) * -10 * feliz}) scale(${s})`}>
      <path d={`M120,40 Q220,${40 + Math.sin(f / 5) * 30} 260,-20`} fill="none" stroke="#f0a0b0" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={20} cy={20} rx={130} ry={90} fill="#f4f4f8" {...P} />
      <circle cx={-90} cy={-60} r={46} fill="#f4f4f8" {...P} />
      <circle cx={-90} cy={-60} r={26} fill="#f8b8c8" />
      <circle cx={-10} cy={-80} r={46} fill="#f4f4f8" {...P} />
      <circle cx={-10} cy={-80} r={26} fill="#f8b8c8" />
      <ellipse cx={-90} cy={10} rx={80} ry={66} fill="#f4f4f8" {...P} />
      <Ojitos x={-90} y={-4} sep={26} r={12} tipo={feliz > 0.5 ? 'feliz' : 'normal'} piel="#f4f4f8" />
      <circle cx={-165} cy={22} r={12} fill="#f07a90" stroke={INK} strokeWidth={4} />
      {[-1, 1].map((sg) => <path key={sg} d={`M-160,${30} l-50,${sg * 14}`} stroke={INK} strokeWidth={3} />)}
    </g>
  );
};

/** Gráfica de supervivencia dibujada: dos curvas que bajan, la azul se queda más arriba */
const Curvas: React.FC<{ x: number; y: number; w: number; h: number; t: number }> = ({ x, y, w, h, t }) => {
  const curva = (k: number) => Array.from({ length: 21 }).map((_, i) => {
    const u = i / 20;
    return `${i ? 'L' : 'M'}${(x + u * w * t).toFixed(1)},${(y - h + h * (1 - Math.exp(-u * t * k)) * 0.9).toFixed(1)}`;
  }).join(' ');
  return (
    <g>
      <path d={`M${x},${y - h - 20} L${x},${y} L${x + w + 20},${y}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={curva(2.2)} fill="none" stroke="#c8ccd8" strokeWidth={14} strokeLinecap="round" />
      <path d={curva(1.0)} fill="none" stroke={AZUL} strokeWidth={14} strokeLinecap="round" />
      {t > 0.9 && <g><circle cx={x + w} cy={y - h + h * (1 - Math.exp(-1)) * 0.9} r={14} fill={AZUL} stroke={INK} strokeWidth={4} /><circle cx={x + w} cy={y - h + h * (1 - Math.exp(-2.2)) * 0.9} r={14} fill="#c8ccd8" stroke={INK} strokeWidth={4} /></g>}
    </g>
  );
};

/** Lupa grande con contenido recortado */
const LupaZoom: React.FC<{ x: number; y: number; r: number; o?: number; children: React.ReactNode; id: string }> = ({ x, y, r, o = 1, children, id }) => (
  <g opacity={o}>
    <line x1={x + r * 0.7} y1={y + r * 0.7} x2={x + r * 1.25} y2={y + r * 1.25} stroke={INK} strokeWidth={46} strokeLinecap="round" />
    <line x1={x + r * 0.7} y1={y + r * 0.7} x2={x + r * 1.25} y2={y + r * 1.25} stroke="#7a4a2a" strokeWidth={30} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r} fill="#fffaf0" />
    <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={22} />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#c8ccd8" strokeWidth={10} />
  </g>
);

/** Farmacia: anaqueles con cajas y frascos, mostrador y cruz verde */
const Farmacia: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const cols = ['#3f9fe0', '#ff7a3c', '#3fb85a', '#f59ac0', '#ffd23f', '#9a7ae0'];
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#d8eef0" />
      <rect x={-400} y={1440} width={1880} height={900} fill="#9ac8c0" {...P} />
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${k * 560 - 20},560)`}>
          <rect x={0} y={0} width={540} height={800} fill="#f4ecd8" {...P} />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={10} y={180 + r * 190} width={520} height={16} fill="#c8a070" stroke={INK} strokeWidth={4} />
              {Array.from({ length: 6 }).map((_, i) => {
                const c = cols[(i + r + k) % cols.length];
                return i % 2 ? <g key={i}><rect x={30 + i * 84} y={90 + r * 190} width={60} height={90} rx={12} fill={c} stroke={INK} strokeWidth={4} /><rect x={36 + i * 84} y={78 + r * 190} width={48} height={18} rx={4} fill="#fff" stroke={INK} strokeWidth={4} /></g>
                  : <g key={i}><rect x={24 + i * 84} y={100 + r * 190} width={72} height={80} fill={c} stroke={INK} strokeWidth={4} /><rect x={36 + i * 84} y={120 + r * 190} width={48} height={18} fill="#fff" opacity={0.85} /></g>;
              })}
            </g>
          ))}
        </g>
      ))}
      {/* cruz verde que parpadea */}
      <g transform="translate(540,470)">
        <circle r={70} fill="#3fb85a" opacity={0.25 + 0.15 * Math.sin(f / 5)} />
        <path d="M-20,-56 L20,-56 L20,-20 L56,-20 L56,20 L20,20 L20,56 L-20,56 L-20,20 L-56,20 L-56,-20 L-20,-20 Z" fill="#3fb85a" {...P} strokeWidth={5} />
      </g>
      <rect x={-100} y={1300} width={1280} height={200} fill="#5a8ac0" {...P} />
      <rect x={-100} y={1290} width={1280} height={30} fill="#7aaae0" {...P} strokeWidth={5} />
      {children}
    </g>
  );
};

/** Archivo clínico: muebles de cajones, carpetas y computadora con filas de datos */
const Archivo: React.FC<{ filas?: number; children?: React.ReactNode }> = ({ filas = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3a4a6a" />
      <rect x={-400} y={1440} width={1880} height={900} fill="#2a3448" {...P} />
      {[-80, 140, 860, 1080].map((x, k) => (
        <g key={k} transform={`translate(${x},640)`}>
          <rect x={-100} y={0} width={200} height={800} fill="#8a9ab8" {...P} />
          {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-84} y={20 + r * 195} width={168} height={170} rx={8} fill="#aab8d0" stroke={INK} strokeWidth={5} /><rect x={-30} y={90 + r * 195} width={60} height={16} rx={8} fill="#5a6a88" /></g>)}
          {k === 1 && <g transform={`translate(0,${-40 - Math.abs(Math.sin(f / 7)) * 10})`}><rect x={-70} y={-40} width={140} height={50} fill="#f4c860" stroke={INK} strokeWidth={5} /></g>}
        </g>
      ))}
      {/* computadora */}
      <g transform="translate(540,900)">
        <rect x={-230} y={-170} width={460} height={320} rx={20} fill="#2a2a38" {...P} />
        <rect x={-206} y={-146} width={412} height={272} rx={8} fill="#e8f4ff" />
        {Array.from({ length: 7 }).map((_, i) => {
          const w = ip(filas * 10 - i, [0, 1], [0, 1]);
          return <g key={i}><rect x={-186} y={-126 + i * 36} width={24} height={24} rx={6} fill={i % 3 === 0 ? AZUL : '#c8ccd8'} /><rect x={-150} y={-120 + i * 36} width={320 * w * (0.6 + rnd(i) * 0.4)} height={14} rx={7} fill="#8a9ab8" /></g>;
        })}
        <rect x={-30} y={150} width={60} height={80} fill="#5a5a6a" stroke={INK} strokeWidth={5} />
        <rect x={-140} y={220} width={280} height={30} rx={10} fill="#5a5a6a" stroke={INK} strokeWidth={5} />
      </g>
      {children}
    </g>
  );
};

/** Globo terráqueo con pin que cae (sin letras) */
const Globo: React.FC<{ x: number; y: number; s?: number; pin?: number }> = ({ x, y, s = 1, pin = 0 }) => {
  const f = useCurrentFrame();
  const g = f * 1.5;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={300} fill="#3f8fe0" {...P} />
      <clipPath id="globoP"><circle r={296} /></clipPath>
      <g clipPath="url(#globoP)">
        <path d={`M${-340 + (g % 40)},-120 q80,-60 160,-20 q40,60 120,40 q60,-40 140,10 l40,120 q-80,40 -140,10 q-60,60 -120,20 q-80,-20 -120,40 l-80,-60 Z`} fill="#5ac870" stroke={INK} strokeWidth={6} />
        <path d="M40,-20 q30,-10 40,10 q-6,40 -22,80 q-14,-30 -26,-50 Z" fill="#e8c070" stroke={INK} strokeWidth={5} />
        <path d="M-260,140 q60,-30 120,10 q40,60 0,120 q-80,10 -140,-40 Z" fill="#5ac870" stroke={INK} strokeWidth={6} />
      </g>
      <ellipse cx={-120} cy={-170} rx={70} ry={30} fill="#fff" opacity={0.35} transform="rotate(-30,-120,-170)" />
      {pin > 0 && <g transform={`translate(58,${30 - (1 - Math.min(1, pin)) * 300})`}>
        <ellipse cx={0} cy={4} rx={20} ry={8} fill="#000" opacity={0.3} />
        <path d="M0,0 C-50,-60 -50,-120 0,-130 C50,-120 50,-60 0,0 Z" fill="#ff3a4a" {...P} strokeWidth={6} />
        <circle cx={0} cy={-90} r={16} fill="#fff" stroke={INK} strokeWidth={4} />
      </g>}
    </g>
  );
};

/** Silueta del cuerpo con órganos para el recorrido de la metástasis */
const Silueta: React.FC<{ x: number; y: number; s?: number; t: number; bloquea?: number }> = ({ x, y, s = 1, t, bloquea = 0 }) => {
  const dest: [number, number, string][] = [[-60, -470, '#f59ac0'], [70, -230, '#e8a0a0'], [-80, -40, '#a8503a'], [60, 120, '#e8707a']];
  const org = [0, -120];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-560} r={110} fill="#bfe3f5" {...P} />
      <path d="M-170,-430 Q-200,-200 -160,120 L-120,520 L-30,520 L0,200 L30,520 L120,520 L160,120 Q200,-200 170,-430 Q0,-480 -170,-430 Z" fill="#bfe3f5" {...P} />
      <path d="M-170,-420 L-280,40 M170,-420 L280,40" stroke={INK} strokeWidth={70} strokeLinecap="round" />
      <path d="M-170,-420 L-280,40 M170,-420 L280,40" stroke="#bfe3f5" strokeWidth={56} strokeLinecap="round" />
      {dest.map(([dx, dy, c], i) => <ellipse key={i} cx={dx} cy={dy} rx={i === 0 ? 70 : 60} ry={i === 0 ? 50 : 46} fill={c} stroke={INK} strokeWidth={5} />)}
      <CelulaMala x={org[0]} y={org[1]} s={0.35} />
      {dest.map(([dx, dy], i) => {
        const k = Math.max(0, Math.min(1, t * 4 - i));
        const ex = org[0] + (dx - org[0]) * k * (bloquea > 0 ? 0.5 : 1), ey = org[1] + (dy - org[1]) * k * (bloquea > 0 ? 0.5 : 1);
        return <g key={'a' + i}>
          <path d={`M${org[0]},${org[1]} L${ex},${ey}`} stroke="#ff3a4a" strokeWidth={10} strokeDasharray="20 12" strokeLinecap="round" opacity={k > 0 ? 1 : 0} />
          {bloquea > 0 && k > 0.9 && <Tache x={ex} y={ey} s={0.55 * bloquea} />}
        </g>;
      })}
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // La pastilla azul podría ayudar…
  const f = useCurrentFrame();
  const z = ip(f, [8, 34], [1, 3.4]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [8, 34], [540, 700])} cy={ip(f, [8, 34], [1080, 1020])} s={z}>
        <Sala piso={1500}>
          <Sillon x={540} y={1420} w={620} c="#8a4a2a" />
          <Persona r={CHEMA} x={480} y={1220} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.4] }}
            brazoI={abajoI} brazoD={{ e: [220, 60], m: [270, -40], mano: 'abierta' }} />
          <Azulita x={480 + 0.8 * 270} y={1220 - 0.8 * 90} s={0.38} r={-15} />
        </Sala>
      </Cam>
      <Impacto x={540} y={1000} t={(f - 32) / 14} r={300} c="#fff" />
    </Stage>
  );
};

const P2: React.FC = () => { // a frenar el cáncer.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 14 && f < 26 ? 10 : 0);
  const llega = ip(f, [0, 16], [900, 700]);
  return (
    <Info c={['#4a8ad0', '#13284a']} tarjeta={false} cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 54], [1.05, 1.12])}>
      <TejidoBase />
      <Azulita x={330} y={1120} s={1.15} brazos="alto" ojos="enojo" />
      <CelulaMala x={llega} y={1080} s={1.2} ojos={f > 16 ? 'susto' : 'enojo'} boca={f > 16 ? 'o' : 'grande'} />
      <Impacto x={520} y={1080} t={(f - 14) / 14} r={200} c={COL} />
      <Callout x={llega} y={1180} tx={720} ty={1500} t="Cáncer" o={pop(f, 20)} />
    </Info>
  );
};

/** fondo de tejido rosado con células sanas para infografías del cuerpo */
const TejidoBase: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`translate(${(i % 4) * 300 + (Math.floor(i / 4) % 2) * 150 - 40},${520 + Math.floor(i / 4) * 330 + Math.sin(f / 10 + i) * 6})`}>
          <ellipse rx={130} ry={110} fill="#f4a0b0" stroke="#c8607a" strokeWidth={6} opacity={0.5} />
          <circle r={34} fill="#c8607a" opacity={0.5} />
        </g>
      ))}
    </g>
  );
};

const P3: React.FC = () => { // Pero lo raro es cómo lo haría:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 66], [1.05, 1.18])}>
        <Consultorio piso={1640}>
          <Persona r={CHEMA} x={330} y={1360} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.6] }}
            brazoI={abajoI} brazoD={{ e: [200, -40], m: [120, -230 + Math.sin(f / 3) * 10], mano: 'abierta' }} />
          <Persona r={LUPE} x={790} y={1360} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -40], mano: 'señala' }} brazoD={abajoD} />
          <Azulita x={560} y={1220} s={0.32} />
          {[0, 1, 2].map((k) => (
            <text key={k} x={250 + k * 90} y={860 - Math.abs(Math.sin(f / 6 + k)) * 30} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill={COL} stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={pop(f, k * 8)}>?</text>
          ))}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // dejando a las células malas
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8a2a4a', '#2a0814']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 12, 45], [2.2, 1.1, 1.05])}>
        <TejidoCuerpo>
          {[[300, 900], [760, 980], [520, 1280], [260, 1420], [820, 1460]].map(([x, y], i) => <CelulaMala key={i} x={x} y={y} s={0.85} seed={i} />)}
        </TejidoCuerpo>
      </Cam>
      <Impacto x={540} y={1080} t={(f - 6) / 14} r={260} c="#fff" />
    </Stage>
  );
};

const P5: React.FC = () => { // sin colesterol.
  const f = useCurrentFrame();
  return (
    <Info c={['#f0b040', '#5a3008']} cy={1080}>
      <CelulaMala x={360} y={1060} s={1.1} ojos="susto" boca="triste" />
      {/* plato vacío */}
      <g transform="translate(360,1360)">
        <ellipse rx={170} ry={50} fill="#fff" {...P} />
        <ellipse rx={110} ry={30} fill="#e8e8f0" />
      </g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${780},${780 + i * 220})`}>
        <Colesterol x={0} y={0} s={1.3 * pop(f, i * 5)} seed={i} />
        {f > 18 + i * 4 && <Tache x={70} y={-50} s={0.6} />}
      </g>)}
      <Callout x={780} y={780} tx={700} ty={620} t="Colesterol" o={pop(f, 6)} />
    </Info>
  );
};

const P6: React.FC = () => { // El sildenafil,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e8f6f8', '#6a9aa0']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 33], [1000, 1040])} s={ip(f, [0, 33], [1.25, 1.35])}>
        <Farmacia>
          <g transform={`translate(540,1180) scale(${pop(f, 2)})`}>
            <rect x={-190} y={-130} width={380} height={230} fill="#fff" {...P} />
            <path d="M-190,-60 L190,-60" stroke={AZUL} strokeWidth={30} />
            <path d="M-190,-130 L-150,-170 L230,-170 L190,-130 Z" fill="#e8f0f8" {...P} strokeWidth={5} />
            <path d="M190,-130 L230,-170 L230,60 L190,100 Z" fill="#c8d8e8" {...P} strokeWidth={5} />
            <Azulita x={0} y={30} s={0.5} />
          </g>
        </Farmacia>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // el famoso Viagra,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 40], [1.1, 1.2])}>
        <Sala piso={1500}>
          <Sillon x={540} y={1430} w={720} c="#8a4a2a" />
          <Persona r={CHEMA} x={380} y={1240} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0], rubor: 1 }}
            brazoI={abajoI} brazoD={{ e: [200, 80], m: [260, 20], mano: 'abierta' }} />
          <Persona r={ROSA} x={720} y={1250} s={0.72} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0], rubor: 1 }}
            brazoI={{ e: [-200, 60], m: [-120, -80], mano: 'abierta' }} brazoD={abajoD} />
          <Corazones x={550} y={880} n={5} o={pop(f, 6)} />
          <Azulita x={560} y={1140} s={0.3} lentes={1} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // se creó para relajar los vasos sanguíneos.
  const f = useCurrentFrame();
  const a = ip(f, [20, 60], [0, 1]);
  return (
    <Info c={['#d05a6a', '#3a0e1a']} tarjeta={false} cy={1080}>
      <VasoTubo y={1050} ancho={a} />
      {[-1, 1].map((sg) => <path key={sg} d={`M540,${1050 + sg * (110 + a * 80)} l0,${sg * 70} m-30,${-sg * 30} l30,${sg * 30} l30,${-sg * 30}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={a} />)}
      <Azulita x={540} y={1440} s={0.7} brazos="arriba" />
      <Callout x={240} y={1050} tx={320} ty={640} t="Vaso sanguíneo" o={pop(f, 8)} />
      <Callout x={840} y={1050} tx={760} ty={720} t={a > 0.5 ? 'Relajado' : 'Apretado'} o={pop(f, 20)} />
    </Info>
  );
};

const P9: React.FC = () => { // Científicos del Instituto Weizmann,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 55], [500, 580])} cy={1060} s={ip(f, [0, 55], [1.1, 1.18])}>
        <Laboratorio>
          <Microscopio x={760} y={1200} s={1} />
          <Persona r={LUPE} x={420} y={1300} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.2] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [300, -60], mano: 'abierta' }} />
          <g transform={`translate(${740},${880}) scale(${pop(f, 14) * 0.55})`}><CelulaMala x={0} y={0} /></g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // en Israel,
  const f = useCurrentFrame();
  return (
    <Info c={['#3a6ad0', '#0a1840']} tarjeta={false} cy={1080} s={ip(f, [0, 28], [1.0, 1.12])}>
      <Globo x={540} y={1080} s={1.1} pin={ip(f, [2, 14], [0, 1])} />
      <Impacto x={540 + 58 * 1.1} y={1080 + 30 * 1.1} t={(f - 14) / 12} r={140} c="#fff" />
    </Info>
  );
};

const P11: React.FC = () => { // vieron que además activa un mensajero
  const f = useCurrentFrame();
  const t = ip(f, [8, 40], [0, 1]);
  return (
    <Info c={['#5ac8a0', '#0e3a2a']} cy={1080}>
      <Paso x={170} y={600} n={1} s={pop(f, 0)} />
      <Azulita x={ip(f, [0, 30], [200, 380])} y={1100} s={0.75} brazos="arriba" />
      <path d="M520,1100 L620,1100 m-26,-26 l26,26 l-26,26" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={t} />
      <g transform={`translate(800,${1140}) scale(${1.4 * pop(f, 26)})`}><Mensajero color="#7ed957" /></g>
      <Impacto x={800} y={1100} t={(f - 26) / 14} r={160} c={COL} />
      <Callout x={800} y={1020} tx={700} ty={720} t="Mensajero" o={pop(f, 34)} />
    </Info>
  );
};

const P12: React.FC = () => { // dentro de la célula.
  const f = useCurrentFrame();
  return (
    <Info c={['#5ac8a0', '#0e3a2a']} tarjeta={false} cy={1080} s={ip(f, [0, 43], [1.5, 1.0])}>
      <CelulaGrande x={540} y={1080} s={1.05}>
        <g transform={`translate(${120 + Math.sin(f / 6) * 30},60) scale(0.9)`}><Mensajero color="#7ed957" /></g>
      </CelulaGrande>
      <Callout x={-200 + 540} y={1080 - 90} tx={260} ty={1560} t="Célula" o={pop(f, 10)} />
    </Info>
  );
};

const P13: React.FC = () => { // Ese mensajero frena
  const f = useCurrentFrame();
  return (
    <Info c={['#5ac8a0', '#0e3a2a']} cy={1080}>
      <Paso x={170} y={600} n={2} s={1} />
      <g transform="translate(420,1150) scale(1.5)"><Mensajero color="#7ed957" sobre={false} /></g>
      <Alto x={740} y={1000} s={1.1 * pop(f, 6)} />
      <Impacto x={740} y={1000} t={(f - 6) / 14} r={160} c="#fff" />
    </Info>
  );
};

const P14: React.FC = () => { // al camioncito que reparte el colesterol.
  const f = useCurrentFrame();
  const fr = ip(f, [36, 46], [0, 1]);
  const x = ip(f, [0, 40], [-100, 560]);
  return (
    <Info c={['#5ac8a0', '#0e3a2a']} tarjeta={false} cy={1080} s={ip(f, [0, 70], [1.0, 1.1])}>
      {/* carretera dentro de la célula */}
      <CelulaGrande x={540} y={1000} s={1.15} />
      <rect x={-200} y={1230} width={1480} height={140} fill="#5a5a6a" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-160 + i * 200} y={1292} width={100} height={14} fill="#fff" />)}
      <Camion x={x} y={1260} s={0.9} frena={fr} />
      <g transform="translate(900,1150) scale(0.8)"><Mensajero color="#7ed957" sobre={false} /></g>
      <Alto x={920} y={880} s={0.6} />
      <Callout x={Math.max(140, x - 80)} y={1100} tx={Math.max(140, x - 80) + 60} ty={640} t="Reparte colesterol" o={pop(f, 12)} />
    </Info>
  );
};

const P15: React.FC = () => { // Y sin colesterol,
  const f = useCurrentFrame();
  const v = ip(f, [0, 30], [0.8, 0.05]);
  return (
    <Info c={['#7a6ad8', '#1a1040']} cy={1080}>
      <Paso x={170} y={600} n={3} s={1} />
      <CelulaMala x={380} y={1100} s={1.1} flaca={ip(f, [0, 30], [0, 1])} ojos="sueño" boca="triste" />
      {/* tanque de colesterol que se vacía */}
      <g transform="translate(800,1080)">
        <rect x={-90} y={-220} width={180} height={440} rx={30} fill="#fff" {...P} />
        <rect x={-70} y={200 - 400 * v} width={140} height={400 * v} rx={16} fill={COL} />
        <rect x={-90} y={-220} width={180} height={440} rx={30} fill="none" {...P} />
        <Colesterol x={0} y={-300} s={0.9} ojos="susto" />
      </g>
    </Info>
  );
};

const P16: React.FC = () => { // a las células del cáncer les cuesta escaparse
  const f = useCurrentFrame();
  const empuja = Math.abs(Math.sin(f / 5));
  return (
    <Info c={['#d05a6a', '#3a0e1a']} tarjeta={false} cy={1080} s={ip(f, [0, 74], [1.0, 1.08])}>
      <VasoTubo y={760} ancho={0.6} x0={-200} x1={1280} />
      <TejidoBase />
      {/* la célula intenta colarse por la pared del vaso */}
      <CelulaMala x={540} y={1000 - empuja * 30} s={0.9} estira={0.3 + empuja * 0.3} flaca={0.7} ojos="enojo" boca="plana" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${470 + k * 70},${1150 + k * 6} l0,40`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5 * empuja} />)}
      <CelulaMala x={240} y={1380} s={0.6} seed={3} flaca={0.7} ojos="sueño" boca="triste" />
      <CelulaMala x={820} y={1400} s={0.6} seed={5} flaca={0.7} ojos="sueño" boca="triste" />
      {f > 40 && <Tache x={700} y={880} s={pop(f, 40)} />}
    </Info>
  );
};

const P17: React.FC = () => { // y viajar a otros órganos.
  const f = useCurrentFrame();
  return (
    <Info c={['#4a8ad0', '#13284a']} cy={1080}>
      <Silueta x={540} y={1120} s={1} t={ip(f, [0, 30], [0, 1])} bloquea={pop(f, 32)} />
    </Info>
  );
};

const P18: React.FC = () => { // En ratones funcionó todavía mejor
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 65], [1120, 1100])} s={ip(f, [0, 65], [1.25, 1.35])}>
        <Laboratorio>
          {/* jaula */}
          <rect x={250} y={1000} width={580} height={340} rx={20} fill="#e8f4ff" fillOpacity={0.5} {...P} />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${290 + i * 62},1000 L${290 + i * 62},1340`} stroke="#8a9ab8" strokeWidth={6} />)}
          <Raton x={540} y={1250} s={0.85} feliz={ip(f, [20, 30], [0, 1])} />
          {f > 30 && <Palomita x={780} y={960} s={pop(f, 30)} />}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // junto con estatinas.
  const f = useCurrentFrame();
  const j = ip(f, [0, 16], [0, 1]);
  return (
    <Info c={['#f0b040', '#5a3008']} cy={1080}>
      <Azulita x={540 - 300 * (1 - j) - 150} y={1000} s={0.8} brazos="arriba" r={10} />
      <g transform={`translate(${540 + 300 * (1 - j) + 150},1000) rotate(-10) scale(0.8)`}>
        <ellipse cx={0} cy={86} rx={110} ry={16} fill="#000" opacity={0.2} />
        <ellipse rx={110} ry={80} fill="#fff" {...P} />
        <path d="M-90,0 L90,0" stroke="#c8ccd8" strokeWidth={8} />
        <Ojitos y={-20} sep={26} r={14} tipo="feliz" piel="#fff" />
      </g>
      <Impacto x={540} y={940} t={(f - 14) / 14} r={180} c={COL} />
      <Callout x={690} y={1060} tx={760} ty={1400} t="Estatina" o={pop(f, 18)} />
      <Callout x={390} y={1060} tx={300} ty={1400} t="Sildenafil" o={pop(f, 24)} />
    </Info>
  );
};

const P20: React.FC = () => { // Y en registros médicos de Israel,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 58], [1.1, 1.2])}>
        <Archivo filas={ip(f, [0, 50], [0, 1])}>
          <Persona r={LUPE} x={540} y={1560} s={0.6} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -0.8] }}
            brazoI={{ e: [-220, 40], m: [-260, -100], mano: 'abierta' }} brazoD={abajoD} />
        </Archivo>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // los pacientes con cáncer que la tomaban sobrevivían más.
  const f = useCurrentFrame();
  return (
    <Info c={['#4ab070', '#0a2a18']} cy={1080}>
      <Curvas x={180} y={1450} w={720} h={720} t={ip(f, [6, 70], [0.05, 1])} />
      <Azulita x={820} y={800} s={0.45 * pop(f, 60)} brazos="arriba" />
      <Callout x={880} y={1450 - 720 + 720 * (1 - Math.exp(-1)) * 0.9} tx={760} ty={1560} t="Con la pastilla" o={pop(f, 70)} s={0.9} />
      <Corazones x={300} y={620} n={3} o={pop(f, 80)} />
    </Info>
  );
};

const P22: React.FC = () => { // Ojo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={760} cy={ip(f, [0, 24], [1100, 1060])} s={ip(f, [0, 24], [1.5, 1.7])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={760} y={1300} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba' }}
            brazoI={{ e: [-200, 20], m: [-140, -200], mano: 'señala', rot: 0 }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <Impacto x={540} y={900} t={(f - 2) / 12} r={240} c="#fff" />
    </Stage>
  );
};

const P23: React.FC = () => { // falta probarlo en ensayos con humanos,
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} cy={1080}>
      {/* portapapeles con 3 fases */}
      <g transform="translate(540,1080)">
        <rect x={-260} y={-380} width={520} height={720} rx={30} fill="#c8955a" {...P} />
        <rect x={-220} y={-330} width={440} height={640} fill="#fff" stroke={INK} strokeWidth={5} />
        <rect x={-80} y={-410} width={160} height={70} rx={16} fill="#8a8aa0" {...P} strokeWidth={5} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0,${-200 + i * 190})`}>
            <rect x={-180} y={-50} width={100} height={100} rx={14} fill="#f4f6f8" stroke={INK} strokeWidth={5} />
            {i === 0 && <g transform="translate(70,0) scale(0.32)"><Raton x={0} y={0} /></g>}
            {i === 1 && <g transform="translate(70,0) scale(0.3)"><CelulaMala x={0} y={0} /></g>}
            {i === 2 && <g transform="translate(70,0)"><circle cx={0} cy={-30} r={30} fill="#f1b38a" stroke={INK} strokeWidth={5} /><path d="M-50,50 Q0,-20 50,50 Z" fill={AZUL} stroke={INK} strokeWidth={5} /></g>}
            {i < 2 ? <Palomita x={-130} y={0} s={0.8 * pop(f, 6 + i * 8)} /> : <g opacity={0.5 + 0.5 * Math.sin(f / 4)}><circle cx={-130} cy={0} r={30} fill="none" stroke="#ff7a3c" strokeWidth={8} strokeDasharray="10 8" /></g>}
          </g>
        ))}
      </g>
      <Callout x={610} y={1180} tx={760} ty={1560} t="Humanos: pendiente" o={pop(f, 30)} s={0.9} />
    </Info>
  );
};

const P24: React.FC = () => { // así que nada de automedicarse.
  const f = useCurrentFrame();
  const mano = ip(f, [0, 20], [0, 1]);
  const pega = f > 24 && f < 34;
  const [sx, sy] = shake(f, pega ? 8 : 0);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540 + sx} cy={1060 + sy} s={ip(f, [0, 65], [1.15, 1.25])}>
        <Sala piso={1500}>
          {/* buró con frasco */}
          <rect x={430} y={1200} width={220} height={300} fill="#8a5a34" {...P} />
          <g transform={`translate(540,1140)`}>
            <rect x={-40} y={-70} width={80} height={110} rx={14} fill="#ff9a3c" fillOpacity={0.8} stroke={INK} strokeWidth={5} />
            <rect x={-46} y={-96} width={92} height={32} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
          </g>
          <Persona r={CHEMA} x={260} y={1240} s={0.75} cabeza={{ boca: pega ? 'o' : 'sonrisa', cejas: pega ? 'arriba' : 'picaro', mira: [1, 0.4] }}
            brazoI={abajoI} brazoD={{ e: [220, 60], m: [220 + mano * 140, 0 + (pega ? 40 : 0)], mano: 'abierta' }} />
          <Persona r={ROSA} x={830} y={1250} s={0.72} cabeza={{ boca: f > 24 ? 'plana' : 'sonrisa', cejas: f > 24 ? 'enojo' : 'normal', mira: [-1, 0] }}
            brazoI={{ e: [-200, 20], m: [ip(f, [14, 24], [-150, -360]), ip(f, [14, 24], [-120, -20])], mano: 'abierta' }} brazoD={abajoD} />
          {f > 26 && <Tache x={540} y={900} s={pop(f, 26)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // Así que esa pastillita podría tener un trabajo secreto:
  const f = useCurrentFrame();
  const l = ip(f, [40, 60], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 115], [1080, 1040])} s={ip(f, [0, 30, 115], [1.0, 1.15, 1.25])}>
        {/* callejón nocturno de espías: muros, farol y luz */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#1a2240" />
        {Array.from({ length: 10 }).map((_, i) => Array.from({ length: 14 }).map((_, j) => <rect key={i + '-' + j} x={-100 + i * 140 + (j % 2) * 70} y={500 + j * 70} width={130} height={60} fill="#2a3458" stroke="#141a30" strokeWidth={4} />))}
        <rect x={-400} y={1480} width={1880} height={800} fill="#141a30" {...P} />
        <path d="M540,520 L260,1480 L820,1480 Z" fill="#ffe08a" opacity={0.18} />
        <g transform="translate(540,520)"><rect x={-50} y={-30} width={100} height={60} rx={10} fill="#2a2a38" {...P} strokeWidth={5} /><circle cy={30} r={26} fill="#ffe08a" stroke={INK} strokeWidth={5} /></g>
        <Azulita x={540} y={1320} s={1.15} lentes={l} brazos="cadera" ojos="normal" />
        {f > 62 && [0, 1, 2, 3].map((k) => <circle key={k} cx={300 + k * 160} cy={1420 + Math.sin(f / 4 + k) * 10} r={8} fill="#fff" opacity={0.4} />)}
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // guardia de frontera.
  const f = useCurrentFrame();
  const g = ip(f, [0, 14], [0, 1]);
  return (
    <Info c={['#d05a6a', '#3a0e1a']} tarjeta={false} cy={1080} s={ip(f, [0, 99], [1.0, 1.08])}>
      <VasoTubo y={720} ancho={0.6} x0={-200} x1={1280} />
      <TejidoBase />
      {/* caseta y pluma de frontera en la pared del vaso */}
      <g transform="translate(540,900)">
        <rect x={-500} y={-20} width={1000} height={30} fill="#ffd23f" {...P} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-490 + i * 100} y={-20} width={50} height={30} fill="#1a1218" />)}
      </g>
      <Azulita x={540} y={1140} s={1.05} lentes={1} gorra={g} brazos="alto" ojos="enojo" />
      {[[220, 1420], [860, 1430]].map(([x, y], i) => <CelulaMala key={i} x={x - (f > 30 ? Math.min(60, (f - 30) * 3) * (i ? -1 : 1) : 0) * -1} y={y} s={0.75} seed={i} ojos="susto" boca="o" flaca={0.4} />)}
      <Impacto x={540} y={1100} t={(f - 12) / 14} r={220} c={COL} />
      {f > 50 && <g transform={`translate(300,700) scale(${pop(f, 50)})`}><Persona r={CHEMA} x={0} y={0} s={0.35} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojoGuino: f > 70 }} brazoI={abajoI} brazoD={{ e: [220, 0], m: [180, -180], mano: 'abierta' }} /></g>}
    </Info>
  );
};

// cortes justo antes de cada trozo de frase (tiempos.json × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [44, P2, 'destello'], [98, P3, 'barrido'], [164, P4, 'zoom'], [209, P5, 'barrido'], [252, P6, 'iris'], [285, P7, 'barrido'],
  [325, P8, 'zoom'], [404, P9, 'barrido'], [459, P10, 'iris'], [487, P11, 'barrido'], [555, P12, 'zoom'], [598, P13, 'empuje'],
  [641, P14, 'barrido'], [711, P15, 'destello'], [747, P16, 'barrido'], [821, P17, 'empuje'], [876, P18, 'barrido'], [941, P19, 'destello'],
  [984, P20, 'fundido'], [1042, P21, 'barrido'], [1145, P22, 'destello'], [1169, P23, 'barrido'], [1229, P24, 'empuje'], [1294, P25, 'fundido'], [1409, P26, 'destello'],
];
const CLAVES = ['cáncer', 'colesterol', 'Viagra', 'Weizmann', 'mensajero', 'camioncito', 'escaparse', 'estatinas', 'sobrevivían', 'humanos', 'frontera'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
