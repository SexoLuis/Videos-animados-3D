/** Piezas para videos de cáncer y células (sacadas de 2026-12-13-pastilla-azul-cancer): célula mala, colesterol, vaso, célula en corte,
 * silueta con metástasis, pastilla azul con accesorios, señal de alto, lupa, infografía a color (Info) con pasos y palomita/tache. */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, rnd, INK, SW } from './base';
import { Ojitos, Boquita } from './Cuerpo';
import { Pastilla } from './Intimo';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export const AZUL = '#3f9fe0', COL = '#ffd23f', MALA = '#9a4ac8';

/** Fondo de infografía a color: viñeta + puntos + tarjeta clara opcional */
export const Info: React.FC<{ c: [string, string]; cx?: number; cy?: number; s?: number; tarjeta?: boolean; children: React.ReactNode; r?: number }> = ({ c, cx = 540, cy = 1080, s = 1, tarjeta = true, children, r = 0 }) => {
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

export const Paso: React.FC<{ x: number; y: number; n: number; s?: number; c?: string }> = ({ x, y, n, s = 1, c = '#ff7a3c' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={58} fill={c} {...P} />
    <text y={24} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={70} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{n}</text>
  </g>
);

export const Palomita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={46} fill="#3fb85a" stroke={INK} strokeWidth={6} /><path d="M-20,0 L-5,17 L22,-16" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>
);

export const Tache: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={46} fill="#ff3a4a" stroke={INK} strokeWidth={6} /><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>
);

/** Pastilla azul con accesorios: lentes oscuros, gorra de guardia, brazos */
export const Azulita: React.FC<{ x: number; y: number; s?: number; r?: number; lentes?: number; gorra?: number; brazos?: 'arriba' | 'alto' | 'cadera' | 'no'; ojos?: 'feliz' | 'normal' | 'enojo' | 'susto' }> =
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
export const CelulaMala: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'enojo' | 'susto' | 'normal' | 'sueño'; boca?: 'plana' | 'triste' | 'o' | 'grande' | 'sonrisa'; flaca?: number; estira?: number }> =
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
export const Colesterol: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, seed = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 5}) scale(${s})`}>
      <circle r={40} fill={COL} stroke={INK} strokeWidth={6} />
      <ellipse cx={-14} cy={-18} rx={12} ry={6} fill="#fff" opacity={0.8} />
      <Ojitos y={2} sep={14} r={8} tipo={ojos} piel={COL} />
    </g>
  );
};

/** Señal de alto con mano (sin letras) */
export const Alto: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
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
export const VasoTubo: React.FC<{ y: number; ancho: number; x0?: number; x1?: number }> = ({ y, ancho, x0 = 0, x1 = 1080 }) => {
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
export const CelulaGrande: React.FC<{ x: number; y: number; s?: number; mala?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, mala = false, children }) => {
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

/** Lupa grande con contenido recortado */
export const LupaZoom: React.FC<{ x: number; y: number; r: number; o?: number; children: React.ReactNode; id: string }> = ({ x, y, r, o = 1, children, id }) => (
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

/** Silueta del cuerpo con órganos para el recorrido de la metástasis */
export const Silueta: React.FC<{ x: number; y: number; s?: number; t: number; bloquea?: number }> = ({ x, y, s = 1, t, bloquea = 0 }) => {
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

/** fondo de tejido rosado con células sanas para infografías del cuerpo */
export const TejidoBase: React.FC = () => {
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
