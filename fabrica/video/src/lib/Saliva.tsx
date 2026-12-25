/**
 * Saliva (25-dic-2026): Baba (hilo que se estira con brillo), Charco, CabezaCorteS (perfil en corte mirando a la izquierda: nariz con cornetes, lengua, paladar,
 * garganta, tráquea, esófago y glándulas; `abre` baja la mandíbula, `moco` tapa la nariz, `cierra` colapsa la garganta; rotar 90 = boca arriba, -90 = boca abajo),
 * Tumbado (cabeza dormida de lado sobre almohada con baba), Botella (con litros), Grifo (boca-llave), Planeta (la gravedad con cara) y Almohada.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { CabezaPersona, Rasgos } from './Reparto';
import type { CabezaProps } from './Barbudo';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export const SAL = '#9ae4ff';

export const DefsS: React.FC = () => (
  <defs>
    <linearGradient id="sl-ba" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8fbff" /><stop offset="0.45" stopColor="#9ae4ff" /><stop offset="1" stopColor="#4ab0e0" /></linearGradient>
    <radialGradient id="sl-pi" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#ffdcb8" /><stop offset="0.6" stopColor="#e8b088" /><stop offset="1" stopColor="#b87850" /></radialGradient>
    <radialGradient id="sl-le" cx="40%" cy="25%" r="85%"><stop offset="0" stopColor="#ffb0b8" /><stop offset="0.6" stopColor="#f0707e" /><stop offset="1" stopColor="#b83a56" /></radialGradient>
    <radialGradient id="sl-gl" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#fff6c0" /><stop offset="0.6" stopColor="#ffc84a" /><stop offset="1" stopColor="#d8842a" /></radialGradient>
    <linearGradient id="sl-al" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c0cce8" /></linearGradient>
    <linearGradient id="sl-me" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#b8c4d8" /><stop offset="1" stopColor="#7a88a4" /></linearGradient>
    <radialGradient id="sl-oc" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#a8ecff" /><stop offset="0.55" stopColor="#3a9ae8" /><stop offset="1" stopColor="#1a4a9a" /></radialGradient>
    <filter id="sl-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

/** Hilo de baba que cuelga desde (x,y). L = largo, w = grosor; gota con cara opcional en la punta */
export const Baba: React.FC<{ x: number; y: number; L: number; w?: number; cara?: Ojos }> = ({ x, y, L, w = 26, cara }) => {
  const f = useCurrentFrame(), k = Math.sin(f / 10) * Math.min(14, L * 0.05), b = w * (1.1 + Math.min(1, L / 260) * 0.5);
  if (L < 4) return null;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M${-w * 0.9},-6 Q${-w * 0.35},${L * 0.2} ${-w * 0.28 + k * 0.5},${L * 0.6} Q${-b + k},${L * 0.86} ${-b + k},${L} A${b},${b} 0 0 0 ${b + k},${L} Q${b + k},${L * 0.86} ${w * 0.28 + k * 0.5},${L * 0.6} Q${w * 0.35},${L * 0.2} ${w * 0.9},-6 Z`} fill="url(#sl-ba)" {...P} strokeWidth={Math.max(5, w * 0.28)} />
      <ellipse cx={k - b * 0.4} cy={L - b * 0.15} rx={b * 0.2} ry={b * 0.42} fill="#fff" opacity={0.95} />
      {cara && <g transform={`translate(${k},${L + b * 0.12}) scale(${b / 74})`}><Ojitos sep={27} r={20} tipo={cara} piel={SAL} /><Boquita y={34} tipo="sonrisa" w={18} /></g>}
    </g>
  );
};
export const Charco: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * k})`}><path d="M-190,0 C-210,-44 -120,-60 -70,-46 C-20,-74 70,-66 100,-42 C170,-54 220,-20 190,10 C200,46 90,56 50,40 C0,62 -90,58 -110,36 C-160,42 -196,30 -190,0 Z" fill="#7ad0f4" fillOpacity={0.9} {...P} strokeWidth={7} /><path d="M-130,-10 Q-90,-34 -30,-26" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><circle cx={70} cy={4} r={11} fill="#fff" opacity={0.8} /></g>
);
export const Almohada: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; moja?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, r = 0, c, moja = 0, ojos, boca = 'triste' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-380,-150 Q-440,-210 -340,-190 Q0,-230 340,-190 Q440,-210 380,-150 Q420,0 380,150 Q440,210 340,190 Q0,230 -340,190 Q-440,210 -380,150 Q-420,0 -380,-150 Z" fill={c ?? 'url(#sl-al)'} {...P} strokeWidth={11} />
    {moja > 0 && <g><path d="M-230,-60 C-250,-150 -60,-170 40,-140 C180,-160 290,-70 250,30 C260,130 90,160 -20,130 C-170,160 -270,60 -230,-60 Z" fill="#6ab8e8" opacity={0.75 * moja} stroke="#3a80b8" strokeWidth={7} /><path d="M-160,-70 Q-90,-120 0,-106" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8 * moja} /></g>}
    <path d="M-330,-140 Q-260,-160 -190,-150 M330,130 Q260,152 190,144" fill="none" stroke="#8a9ac0" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
    {ojos && <g><Ojitos y={-20} sep={70} r={48} tipo={ojos} piel="#e8eefa" /><Boquita y={64} tipo={boca} w={42} /></g>}
  </g>
);

/** Cabeza dormida (rot en grados) sobre almohada; la baba siempre cae hacia abajo desde la comisura */
export const Tumbado: React.FC<{ r: Rasgos; x: number; y: number; s?: number; rot?: number; L?: number; cab?: CabezaProps; w?: number; cara?: Ojos }> = ({ r, x, y, s = 1, rot = -78, L = 200, cab, w = 26, cara }) => {
  const f = useCurrentFrame(), a = (rot * Math.PI) / 180, g = rot < 0 ? -1 : 1, px = g * 30, py = 104, resp = Math.sin(f / 15) * 6;
  return (
    <g transform={`translate(${x},${y + resp}) scale(${s})`}>
      <g transform={`rotate(${rot})`}><CabezaPersona r={r} boca="abierta" cejas="normal" dormido {...cab} /></g>
      <Baba x={px * Math.cos(a) - py * Math.sin(a)} y={px * Math.sin(a) + py * Math.cos(a)} L={L} w={w} cara={cara} />
    </g>
  );
};

/** Perfil en corte, origen en el centro de la cabeza, mide ~800×1000. children: en coordenadas locales (giran con la cabeza) */
export const CabezaCorteS: React.FC<{ x: number; y: number; s?: number; rot?: number; abre?: number; moco?: number; cierra?: number; glandulas?: number; dormido?: boolean; lengua?: Ojos; bocaL?: BocaP; atras?: number; pelo?: string; children?: React.ReactNode }> =
  ({ x, y, s = 1, rot = 0, abre = 0.3, moco = 0, cierra = 0, glandulas = 0, dormido = true, lengua = 'cerrados', bocaL = 'sonrisa', atras = 0, pelo = '#241a16', children }) => {
    const f = useCurrentFrame(), j = abre * 70, th = cierra * 58, lat = 1 + 0.06 * Math.sin(f / 4);
    return (
      <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
        {/* mandíbula + cuello + cráneo */}
        <path d={`M-150,760 L-120,${500 + j * 0.5} Q-220,${500 + j} -276,${450 + j} Q-330,${400 + j} -292,${344 + j} Q-268,${322 + j} -300,${300 + j} Q-326,${262 + j} -270,${246 + j} L-60,${230 + j * 0.4} L-60,196 L-268,196 Q-334,190 -306,146 Q-296,122 -300,108 Q-420,112 -404,58 Q-370,-10 -316,-70 Q-292,-110 -298,-170 Q-290,-440 30,-450 Q372,-440 376,-110 Q376,70 300,220 Q276,330 300,760 Z`} fill="url(#sl-pi)" {...P} strokeWidth={13} />
        {/* cavidad nasal */}
        <path d="M-352,92 Q-320,-10 -190,-40 Q-20,-60 70,20 Q110,70 112,150 L56,150 Q20,96 -60,84 Q-200,74 -306,98 Z" fill="#a83a58" {...P} strokeWidth={9} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${-250 + k * 24},${40 - k * 34} Q${-150 + k * 14},${10 - k * 26} ${-30 + k * 6},${50 - k * 30}`} fill="none" stroke="#ff9aa8" strokeWidth={22} strokeLinecap="round" />)}
        {moco > 0 && <g opacity={Math.min(1, moco * 2)} transform={`translate(-215,40) scale(${moco}) translate(215,-40)`}><path d="M-346,92 Q-318,0 -200,-32 Q-90,-44 -40,10 Q-20,60 -90,78 Q-200,72 -306,96 Z" fill="#a8d84a" {...P} strokeWidth={9} /><path d="M-280,26 Q-230,-10 -170,-14" fill="none" stroke="#f0ffb0" strokeWidth={13} strokeLinecap="round" /><Ojitos x={-176} y={30} sep={38} r={25} tipo="enojo" piel="#a8d84a" /><Boquita x={-176} y={66} tipo="sonrisa" w={18} /></g>}
        {/* cavidad oral y garganta */}
        <path d={`M-290,200 Q-150,120 0,128 Q66,132 80,190 L150,300 Q176,420 176,760 L52,760 L40,${470 + j * 0.3} Q-100,${500 + j} -240,${420 + j} L-290,${248 + j} Z`} fill="#6a1430" {...P} strokeWidth={9} />
        <path d="M56,150 L112,150 Q160,200 172,330 L90,330 Q80,220 56,150 Z" fill="#6a1430" />
        {/* paladar blando y úvula */}
        <path d="M-250,176 Q-120,104 10,112 Q74,120 92,196 Q96,236 74,242 Q56,200 20,160 Q-60,132 -250,192 Z" fill="#ff9aa0" {...P} strokeWidth={8} />
        {/* tráquea (adelante) y esófago (atrás) */}
        <path d="M-28,520 L56,520 L56,770 L-28,770 Z" fill="#8adcf0" {...P} strokeWidth={8} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-26,${566 + k * 54} Q14,${584 + k * 54} 54,${566 + k * 54}`} fill="none" stroke="#eefaff" strokeWidth={18} strokeLinecap="round" />)}
        <path d="M70,500 L176,500 L176,770 L70,770 Z" fill="#c84a62" {...P} strokeWidth={8} /><path d="M106,520 L106,770 M142,520 L142,770" stroke="#8a2a44" strokeWidth={8} />
        <path d="M24,470 Q80,440 100,500 Q60,540 20,524 Z" fill="#ffcfa8" {...P} strokeWidth={7} transform={`rotate(${atras * 30},24,500)`} />
        {/* pared de atrás que se cierra */}
        {cierra > 0 && <path d={`M190,190 Q${150 - th},340 190,500 Z`} fill="#ff5a5a" {...P} strokeWidth={9} />}
        {/* lengua */}
        <g transform={`translate(${atras * 62 + cierra * 40},${j * 0.75})`}><path d="M-232,372 Q-250,270 -140,240 Q10,206 70,300 Q104,392 40,470 Q-90,500 -190,440 Q-226,420 -232,372 Z" fill="url(#sl-le)" {...P} strokeWidth={9} /><path d="M-196,300 Q-140,262 -60,256" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-150 + i * 22} cy={284 + (i % 3) * 13} r={5} fill="#c84a62" />)}<Ojitos x={-76} y={344} sep={44} r={30} tipo={lengua} piel="#f0707e" /><Boquita x={-76} y={402} tipo={bocaL} w={28} /></g>
        {/* dientes */}
        <path d="M-280,190 L-232,184 L-236,246 Q-256,256 -274,244 Z" fill="#fff" {...P} strokeWidth={7} /><path d={`M-274,${302 + j} L-234,${302 + j} L-226,${360 + j} L-268,${360 + j} Z`} fill="#fff" {...P} strokeWidth={7} />
        {/* glándulas */}
        {glandulas > 0 && [[214, 150, 1.15], [-30, 540, 0.85], [-196, 470, 0.7]].map(([a, b, q], i) => <g key={i} transform={`translate(${a},${b + (i ? j * 0.7 : 0)}) scale(${q * lat * glandulas})`}><circle r={104} fill="#ffe27a" opacity={0.5} filter="url(#sl-bl)" />{[[-44, -30], [30, -44], [54, 22], [-10, 46], [-58, 26], [0, 0]].map(([m, n], k) => <circle key={k} cx={m} cy={n} r={42} fill="url(#sl-gl)" {...P} />)}<g transform={`rotate(${-rot})`}><Ojitos y={-6} sep={25} r={19} tipo="feliz" piel="#ffc84a" /><Boquita y={24} tipo="grande" w={18} /></g></g>)}
        {/* ojo, ceja, oreja, pelo */}
        {dormido ? <path d="M-262,-92 Q-222,-66 -178,-90 M-250,-78 l-10,18 M-222,-70 l-2,20 M-194,-76 l8,18" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /> : <g><ellipse cx={-222} cy={-96} rx={34} ry={42} fill="#fff" {...P} strokeWidth={8} /><circle cx={-236} cy={-92} r={17} fill={INK} /></g>}
        <path d="M-284,-176 Q-226,-206 -166,-172" fill="none" stroke={pelo} strokeWidth={24} strokeLinecap="round" />
        <path d="M-300,-210 Q-360,-300 -300,-400 Q-280,-520 -120,-500 Q60,-560 200,-470 Q400,-420 396,-160 Q392,20 300,110 Q286,-10 236,-60 Q190,-160 120,-210 Q-60,-300 -300,-210 Z" fill={pelo} {...P} strokeWidth={12} /><path d="M-240,-300 Q-200,-420 -60,-440 M20,-440 Q200,-430 290,-290" fill="none" stroke="#7a5a48" strokeWidth={18} strokeLinecap="round" />
        {children}
      </g>
    );
  };

/** Botella que se llena. nivel 0-1; litros arriba lo pone la escena */
export const Botella: React.FC<{ x: number; y: number; s?: number; nivel: number; ojos?: Ojos }> = ({ x, y, s = 1, nivel, ojos = 'feliz' }) => {
  const f = useCurrentFrame(), id = 'bt' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), d = 'M-60,-420 L60,-420 L60,-330 Q170,-280 170,-170 L170,330 Q170,380 120,380 L-120,380 Q-170,380 -170,330 L-170,-170 Q-170,-280 -60,-330 Z', y0 = 380 - nivel * 640;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={390} rx={210} ry={26} fill="#000" opacity={0.3} />
      <path d={d} fill="#e8faff" fillOpacity={0.35} {...P} strokeWidth={13} /><clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}><path d={`M-200,${y0} ${Array.from({ length: 8 }).map((_, i) => `q25,${(i % 2 ? 1 : -1) * (14 + 6 * Math.sin(f / 4))} 50,0`).join(' ')} L200,420 L-200,420 Z`} fill="#7ad4f8" stroke="#e8fbff" strokeWidth={9} />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-130 + rnd(i) * 260} cy={380 - ((f * 3 + i * 80) % 640) * nivel} r={9 + rnd(i + 3) * 12} fill="#fff" opacity={0.5} />)}</g>
      <path d={d} fill="none" {...P} strokeWidth={13} /><path d="M-130,-150 L-130,270" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.75} />{[0, 1, 2].map((i) => <path key={i} d={`M170,${380 - (i + 1) * 213} l-66,0`} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
      <Ojitos y={120} sep={58} r={42} tipo={ojos} piel="#7ad4f8" /><Boquita y={196} tipo="grande" w={38} /></g>
  );
};

/** Llave de agua con cara. abre 0-1 gira la manija y suelta el chorro */
export const Grifo: React.FC<{ x: number; y: number; s?: number; abre: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, abre, ojos = 'normal', boca = 'plana' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {abre > 0.15 && <g><path d={`M${-296 - 0},190 Q-290,500 ${-300 - Math.sin(f / 3) * 8},900 L${-190 + Math.sin(f / 3) * 8},900 Q-196,500 -190,190 Z`} fill="url(#sl-ba)" {...P} strokeWidth={10} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-270 + i * 18},${220 + ((f * 30 + i * 170) % 560)} l0,90`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}</g>}
      <path d="M420,-60 L-130,-60 Q-330,-50 -330,160 L-330,200 L-156,200 L-156,160 Q-156,120 -110,116 L420,116 Z" fill="url(#sl-me)" {...P} strokeWidth={13} /><rect x={-346} y={176} width={206} height={44} rx={16} fill="url(#sl-me)" {...P} strokeWidth={10} /><rect x={330} y={-120} width={90} height={296} rx={20} fill="url(#sl-me)" {...P} strokeWidth={12} />
      <path d="M-280,40 Q-250,-20 -130,-24 L290,-24" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.9} />
      <rect x={66} y={-170} width={70} height={120} fill="url(#sl-me)" {...P} strokeWidth={10} /><g transform={`translate(101,-180) rotate(${-abre * 70})`}><path d="M-190,-34 Q-230,0 -190,34 L190,34 Q230,0 190,-34 Z" fill="#e8303a" {...P} strokeWidth={11} /><path d="M-170,-14 L60,-14" stroke="#fff" strokeOpacity={0.6} strokeWidth={11} strokeLinecap="round" /><circle r={42} fill="#ffd23f" {...P} strokeWidth={9} /></g>
      <Ojitos x={60} y={14} sep={60} r={42} tipo={ojos} piel="#b8c4d8" /><Boquita x={60} y={80} tipo={boca} w={32} />
    </g>
  );
};

/** Planeta Tierra = la gravedad. brazos opcionales que jalan */
export const Planeta: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; gorro?: boolean; brazo?: [number, number] }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], gorro = false, brazo }) => {
  const f = useCurrentFrame(), id = 'pt' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}><circle r={270} fill="#8ae0ff" opacity={0.25} filter="url(#sl-bl)" />
      {brazo && <g><path d={`M170,-60 Q${(170 + brazo[0]) / 2 + 40},${(brazo[1] - 60) / 2 + 60} ${brazo[0]},${brazo[1]}`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={`M170,-60 Q${(170 + brazo[0]) / 2 + 40},${(brazo[1] - 60) / 2 + 60} ${brazo[0]},${brazo[1]}`} fill="none" stroke="#3a9ae8" strokeWidth={30} strokeLinecap="round" /><circle cx={brazo[0]} cy={brazo[1]} r={38} fill="#fff" {...P} strokeWidth={9} /></g>}
      <circle r={220} fill="url(#sl-oc)" {...P} strokeWidth={13} /><clipPath id={id}><circle r={214} /></clipPath>
      <g clipPath={`url(#${id})`}><g transform={`translate(${Math.sin(f / 26) * 24},0)`}><path d="M-230,-120 Q-120,-190 -40,-140 Q10,-90 -60,-50 Q-90,0 -150,-10 Q-220,-40 -230,-120 Z M-110,60 Q-50,40 -30,90 Q-40,190 -90,200 Q-130,140 -110,60 Z M60,-170 Q170,-190 250,-90 Q240,-20 160,-40 Q100,-20 90,-80 Q40,-120 60,-170 Z M100,60 Q190,30 220,90 Q190,170 130,150 Q90,120 100,60 Z" fill="#6acb4a" stroke="#2a7a2a" strokeWidth={8} /></g></g>
      <ellipse cx={-90} cy={-130} rx={60} ry={28} fill="#fff" opacity={0.55} transform="rotate(-34,-90,-130)" />
      <Ojitos y={-10} sep={70} r={50} tipo={ojos} mira={mira} piel="#3a9ae8" /><Boquita y={82} tipo={boca} w={50} />{[-1, 1].map((g) => <circle key={g} cx={g * 130} cy={56} r={26} fill="#ff8a9a" opacity={0.7} />)}
      {gorro && <g transform="translate(20,-196) rotate(8)"><path d="M-130,20 Q-60,-190 130,-160 Q110,-60 130,20 Z" fill="#e8303a" {...P} strokeWidth={10} /><rect x={-154} y={0} width={308} height={60} rx={30} fill="#fff" {...P} strokeWidth={10} /><circle cx={136} cy={-160} r={38} fill="#fff" {...P} strokeWidth={9} /></g>}
    </g>
  );
};
export const mojado = (k: number) => mix('#ffffff', '#6ab8e8', k);
