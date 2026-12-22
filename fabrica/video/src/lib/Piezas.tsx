/**
 * Piezas sueltas reutilizables (22-dic-2026): Tubo (línea gruesa con contorno), Piernas, Celular, Flama, BebeEnvuelto,
 * Flechota, Gotita (gota de color con carita), HojaCal (hoja de calendario), Tarj (tarjeta), Mosquito y Cafe.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { CabezaPersona, Persona, Rasgos } from './Reparto';
import { Ojitos, Boquita, Ojos } from './Cuerpo';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export type BocaP = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

/** Línea gruesa redondeada con contorno de tinta y brillo */
export const Tubo: React.FC<{ d: string; w: number; c: string; brillo?: boolean; borde?: number }> = ({ d, w, c, brillo = true, borde = 12 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={w + borde} /><path d={d} stroke={c} strokeWidth={w} />
    {brillo && <path d={d} stroke="#fff" strokeOpacity={0.22} strokeWidth={w * 0.22} transform={`translate(${-w * 0.2},${-w * 0.1})`} />}
  </g>
);

/** Piernas de frente desde la cadera (x,y). cruza 0-1: las cruza apretadas. */
export const Piernas: React.FC<{ x: number; y: number; s?: number; c?: string; cruza?: number; zapato?: string; largo?: number }> = ({ x, y, s = 1, c = '#3f5aa8', cruza = 0, zapato = '#e8453a', largo = 420 }) => {
  const pie = (sg: number) => sg * (80 - cruza * 190), rod = (sg: number) => sg * (84 - cruza * 96);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={largo + 34} rx={230} ry={30} fill="#000" opacity={0.25} />
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <path d={`M${pie(sg) - 30},${largo} q${sg * 10},-34 40,-26 q50,10 ${sg > 0 ? 60 : 30},44 l-110,0 z`} fill={zapato} {...P} />
          <Tubo d={`M${sg * 70},0 Q${sg * 96},${largo * 0.25} ${rod(sg)},${largo * 0.5} L${pie(sg)},${largo - 20}`} w={92} c={sg > 0 ? c : mix(c, '#000', 0.14)} />
        </g>
      ))}
      <path d="M-122,-60 L122,-60 L128,30 Q0,80 -128,30 Z" fill={c} {...P} />
    </g>
  );
};

/** Celular con hora o cronómetro grande; suena = vibra con alarma */
export const Celular: React.FC<{ x: number; y: number; s?: number; r?: number; texto: string; suena?: boolean; color?: string; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, texto, suena = false, color = '#2f6ae0', ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const v = suena ? Math.sin(f * 2.2) * 7 : 0;
  return (
    <g transform={`translate(${x + v},${y}) rotate(${r + v}) scale(${s})`}>
      {suena && [-1, 1].map((sg) => [0, 1, 2].map((k) => <path key={sg + '' + k} d={`M${sg * (210 + k * 44)},${-80 - k * 24} Q${sg * (250 + k * 50)},0 ${sg * (210 + k * 44)},${80 + k * 24}`} fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 3 + k))} />))}
      <rect x={-150} y={-270} width={320} height={570} rx={50} fill="#000" opacity={0.3} />
      <rect x={-160} y={-280} width={320} height={560} rx={50} fill="#2a2a36" {...P} strokeWidth={8} />
      <rect x={-136} y={-250} width={272} height={500} rx={32} fill={suena ? mix('#e8303a', '#ffb03a', 0.5 + 0.5 * Math.sin(f / 3)) : color} />
      <path d="M-120,-236 L10,-236 L-120,60 Z" fill="#fff" opacity={0.16} />
      <text y={-70} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={92} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{texto}</text>
      <Ojitos y={50} sep={50} r={34} tipo={ojos} piel={color} /><Boquita y={126} tipo={suena ? 'grande' : 'sonrisa'} w={36} />
    </g>
  );
};

export const Flama: React.FC<{ x: number; y: number; s?: number; cara?: boolean }> = ({ x, y, s = 1, cara = true }) => {
  const f = useCurrentFrame();
  const k = Math.sin(f / 3 + x) * 10;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={130} cy={-20} fill="#ff8a3a" opacity={0.2} />
      <path d={`M0,100 C-110,96 -100,-10 -40,-50 C-44,-10 -20,-10 -14,-40 C-10,-90 ${20 + k},-120 ${10 + k},-160 C80,-110 110,-30 90,30 C80,80 50,100 0,100 Z`} fill="#ff6a2a" {...P} />
      <path d={`M0,92 C-56,90 -56,30 -20,6 C-10,30 10,10 ${12 + k * 0.4},-30 C50,10 60,86 0,92 Z`} fill="#ffd23f" />
      {cara && <g><Ojitos y={38} sep={20} r={13} tipo="enojo" piel="#ffd23f" /><Boquita y={68} tipo="grande" w={13} /></g>}
    </g>
  );
};

/** Gota de cualquier color con carita */
export const Gotita: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: Ojos; boca?: BocaP; cara?: boolean }> = ({ x, y, s = 1, c = '#ffd84a', ojos = 'feliz', boca = 'sonrisa', cara = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-92 C30,-40 62,-6 62,36 A62,62 0 0 1 -62,36 C-62,-6 -30,-40 0,-92 Z" fill={c} {...P} />
    <path d="M-38,20 Q-36,-10 -16,-34" stroke="#fff" strokeOpacity={0.75} strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d="M-40,62 Q0,96 44,56" stroke={mix(c, '#000', 0.25)} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
    {cara && <g><Ojitos y={24} sep={22} r={15} tipo={ojos} piel={c} /><Boquita y={52} tipo={boca} w={14} /></g>}
  </g>
);

export const BEBE_R: Rasgos = { nombre: 'Bebe', piel: '#f6d4bc', pielS: '#e0b49a', cachete: '#f5958f', peinado: 'rapado', pelo: '#c8402a', peloBrillo: '#f07a50',
  ropa: 'playera', color: '#6ec8ff', colorS: '#4aa4e0', manga: 'corta', cara: [128, 124], iris: '#3a7a4a' };
export const BebeEnvuelto: React.FC<{ x: number; y: number; s?: number; r?: Rasgos; dormido?: boolean }> = ({ x, y, s = 1, r = BEBE_R, dormido = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${-14 + Math.sin(f / 12) * 4}) scale(${s})`}>
      <ellipse cy={110} rx={100} ry={122} fill="#ffd23f" {...P} /><path d="M-80,60 Q0,140 80,60" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={10} />
      <path d="M-96,34 Q-106,-66 0,-76 Q106,-66 96,34 Q60,0 0,-4 Q-60,0 -96,34 Z" fill="#ffe88a" {...P} strokeWidth={5} />
      <g transform="translate(0,-4) scale(0.52)"><CabezaPersona r={r} boca="sonrisa" dormido={dormido} /></g>
    </g>
  );
};

/** Flecha gruesa con contorno que late. r = giro (0 = hacia abajo) */
export const Flechota: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; o?: number }> = ({ x, y, s = 1, r = 0, c = '#ffd23f', o = 1 }) => {
  const f = useCurrentFrame();
  return <g opacity={o} transform={`translate(${x},${y}) rotate(${r}) scale(${s}) translate(0,${Math.sin(f / 4) * 14})`}><path d="M-34,-110 L34,-110 L34,10 L84,10 L0,110 L-84,10 L-34,10 Z" fill={c} {...P} strokeWidth={8} /><path d="M-18,-92 L-18,16" stroke="#fff" strokeOpacity={0.6} strokeWidth={10} strokeLinecap="round" /></g>;
};

/** Hoja de calendario con palomita, número o contenido */
export const HojaCal: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, c = '#e8453a', children }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-112} y={-112} width={240} height={260} rx={24} fill="#000" opacity={0.25} />
    <rect x={-120} y={-120} width={240} height={256} rx={24} fill="#fffaf0" {...P} /><path d="M-120,-60 L-120,-96 Q-120,-120 -96,-120 L96,-120 Q120,-120 120,-96 L120,-60 Z" fill={c} {...P} />
    {[-60, 60].map((dx) => <rect key={dx} x={dx - 9} y={-142} width={18} height={44} rx={9} fill="#c8ccd8" {...P} strokeWidth={4} />)}
    <g transform="translate(0,40)">{children}</g>
  </g>
);

export const Tarj: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={-176} width={400} height={390} rx={50} fill="#000" opacity={0.25} /><rect x={-200} y={-190} width={400} height={390} rx={50} fill={c} {...P} strokeWidth={8} />
    <rect x={-160} y={-170} width={320} height={20} rx={10} fill="#fff" opacity={0.6} />{children}
  </g>
);

export const Mosquito: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-1, 1].map((sg) => <ellipse key={sg} cx={sg * 46} cy={-46} rx={56} ry={24} fill="#dff4ff" fillOpacity={0.8} stroke={INK} strokeWidth={4} transform={`rotate(${sg * (-34 + Math.sin(f * 2.4) * 24)},0,-20)`} />)}
      {[-24, 0, 24].map((dx) => <path key={dx} d={`M${dx},30 l${dx},40 l${dx * 0.4},30`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <ellipse rx={50} ry={40} fill="#6a5a8a" {...P} /><path d="M0,24 L0,76" stroke={INK} strokeWidth={9} strokeLinecap="round" /><Ojitos y={-8} sep={20} r={15} tipo="feliz" piel="#6a5a8a" />
    </g>
  );
};

/** Persona de cuerpo entero: igual que <Persona> más piernas (pantalón de color `pantalon`). Para que nadie quede como busto flotante. */
export const Pers: React.FC<React.ComponentProps<typeof Persona> & { pantalon?: string; zapato?: string }> = ({ pantalon = '#3a4a7a', zapato, ...p }) => {
  const s = p.s ?? 1;
  return <g><Piernas x={p.x} y={p.y + (p.mov?.dy ?? 0) * s + 415 * s} s={s * 1.16} c={pantalon} zapato={zapato} /><Persona {...p} /></g>;
};
