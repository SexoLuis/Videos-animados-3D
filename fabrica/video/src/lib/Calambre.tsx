/**
 * Calambre (25-dic-2026, «calambre-noche»): PiernaReal (pierna de lado con corte: tibia, gemelo, tendón de Aquiles y nervio; el pie gira y el músculo se acorta),
 * Nudo (músculo hecho nudo), Pastilla (cápsula personaje), Fantasma, Ficha (pared de sospechosos) y CamaFrente (cama larga donde descansa la pierna).
 * Poner <DefsP /> una vez por plano. PiernaReal con r = -90 queda acostada: rodilla a la izquierda, pie a la derecha, espinilla arriba.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsP: React.FC = () => (
  <defs>
    <linearGradient id="ca-mu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff8a80" /><stop offset="0.5" stopColor="#e0404e" /><stop offset="1" stopColor="#98203a" /></linearGradient>
    <linearGradient id="ca-hu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.6" stopColor="#f2e6c4" /><stop offset="1" stopColor="#c8b488" /></linearGradient>
    <linearGradient id="ca-te" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d8c8b8" /></linearGradient>
    <linearGradient id="ca-gh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b8c8f0" /></linearGradient>
    <filter id="ca-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);

/** Pierna de lado (rodilla arriba, dedos a la derecha). pie = grados (+ punta hacia abajo, - punta hacia la espinilla); t 0-1 tensión; corte 0-1 enseña el interior;
 *  hincha 0-1; rojo 0-1; pulso 0-1 = chispa por el nervio (-1 = no); r = giro de toda la pierna (la carita queda derecha) */
export const PiernaReal: React.FC<{ x: number; y: number; s?: number; r?: number; pie?: number; t?: number; corte?: number; piel?: string; pielS?: string; ojos?: Ojos; boca?: BocaP; hincha?: number; rojo?: number; pulso?: number; cara?: boolean; pantalon?: string }> =
  ({ x, y, s = 1, r = 0, pie = 0, t = 0, corte = 1, piel = '#e8b088', pielS = '#cc9068', ojos = 'normal', boca = 'sonrisa', hincha = 0, rojo = 0, pulso = -1, cara = true, pantalon }) => {
    const f = useCurrentFrame();
    const v = t > 0.7 ? Math.sin(f * 2.4) * 5 : 0, b = t * 46 + hincha * 90, c = mix(piel, '#ff4a4a', rojo * 0.75), cS = mix(pielS, '#c01a2a', rojo * 0.75);
    const a = (pie * Math.PI) / 180, tx = -92 * Math.cos(a) - 52 * Math.sin(a), ty = 330 - 92 * Math.sin(a) + 52 * Math.cos(a);
    const y1 = 60 + (ty - 382) * 0.9 - t * 60; // borde inferior del vientre muscular: sube si el pie apunta abajo
    const w = 98 + (60 - y1) * 0.34 + t * 26, my = (-430 + y1) / 2;
    const pierna = `M-150,-600 L140,-600 Q172,-500 138,-420 Q${132 + hincha * 50},-200 ${82 + hincha * 50},60 Q72,220 74,330 A78,78 0 0 1 -72,350 Q-66,190 ${-104 - hincha * 40},70 Q${-236 - b},-90 ${-216 - b},-250 Q${-200 - b * 0.5},-400 -132,-470 Q-140,-540 -150,-600 Z`;
    const musc = `M-52,-440 C${-110 - w},${my - 150} ${-106 - w},${my + 110} -84,${y1} C-20,${my + 150} 30,${my - 60} -30,-440 Z`;
    return (
      <g transform={`translate(${x + v},${y}) rotate(${r}) scale(${s})`}>
        <g transform={`rotate(${pie},0,330)`}>
          <path d="M-40,270 Q-128,330 -116,410 Q-104,440 -40,438 L270,440 Q350,436 344,392 Q330,352 250,338 Q130,322 74,262 Z" fill={c} {...P} strokeWidth={11} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${300 - i * 34},${376 - i * 8} q-14,18 -6,40`} fill="none" stroke={cS} strokeWidth={8} strokeLinecap="round" />)}<path d="M306,366 q28,4 32,24 q-22,8 -38,-4 z" fill="#ffe0d8" stroke={INK} strokeWidth={4} />
          <path d="M-86,416 Q60,404 250,424" fill="none" stroke={cS} strokeWidth={14} strokeLinecap="round" opacity={0.7} />
          {corte > 0 && <g opacity={corte}><path d="M-60,330 Q-104,350 -92,392 Q-60,416 0,390 L150,398 L292,406 Q316,396 296,376 L170,352 Q100,340 50,300 Z" fill="url(#ca-hu)" {...P} strokeWidth={6} /><path d="M40,336 L34,390 M120,346 L112,396 M200,360 L194,400" stroke="#b8a478" strokeWidth={6} strokeLinecap="round" /></g>}
        </g>
        <path d={pierna} fill={c} {...P} strokeWidth={12} />
        <path d={`M${-196 - b},-300 Q${-214 - b},-120 -130,30`} fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.45} /><path d="M112,-380 Q104,-160 56,120 L54,300" fill="none" stroke={cS} strokeWidth={20} strokeLinecap="round" opacity={0.7} />
        {corte > 0 && <g opacity={corte}>
          <path d="M-20,-586 Q-52,-500 -40,-470 Q30,-430 104,-474 Q116,-520 88,-586 Z" fill="url(#ca-hu)" {...P} strokeWidth={7} />
          <path d="M-34,-448 Q30,-470 100,-446 Q92,-390 66,-340 L40,240 Q44,300 30,322 L-24,322 Q-34,290 -12,230 L12,-330 Q-30,-390 -34,-448 Z" fill="url(#ca-hu)" {...P} strokeWidth={7} />
          <path d={`M-84,${y1 - 40} Q-70,${(y1 + ty) / 2} ${tx},${ty}`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={`M-84,${y1 - 40} Q-70,${(y1 + ty) / 2} ${tx},${ty}`} fill="none" stroke="url(#ca-te)" strokeWidth={32} strokeLinecap="round" />
          <path d={`M-84,${y1 - 40} Q-72,${(y1 + ty) / 2} ${tx + 0.1},${ty}`} fill="none" stroke="#c8b8a8" strokeWidth={5} strokeLinecap="round" />
          {t > 0.4 && <path d={musc} fill="#ff3a3a" opacity={0.75 * t} filter="url(#ca-bl)" />}
          <path d={musc} fill="url(#ca-mu)" {...P} strokeWidth={10} />
          {[-0.75, -0.4, 0, 0.4].map((k) => <path key={k} d={`M-44,-410 C${-84 - w * (0.5 + k)},${my - 120} ${-84 - w * (0.5 + k)},${my + 100} -82,${y1 - 34}`} fill="none" stroke={k < 0 ? '#8a1a34' : '#ffc4bc'} strokeWidth={6} opacity={0.65} strokeLinecap="round" />)}
          {t > 0.7 && [-1, 0, 1].map((k) => <path key={k} d={`M${-150 - w * 0.4},${my + k * 90 + 30} q46,-26 120,8`} fill="none" stroke="#6a0a24" strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}
          <path d={`M10,-600 Q-20,-470 -10,-380 Q0,${my - 70} -52,${my - 40} M-10,-380 Q40,-100 0,180`} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={`M10,-600 Q-20,-470 -10,-380 Q0,${my - 70} -52,${my - 40} M-10,-380 Q40,-100 0,180`} fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" />
          {pulso >= 0 && (() => { const q = Math.min(1, pulso), px = q < 0.5 ? 10 - q * 40 : -10 - (q - 0.5) * 84, py = q < 0.5 ? -600 + q * 440 : -380 + (q - 0.5) * 2 * (my + 340); return <g transform={`translate(${px},${py})`}><circle r={74} fill="#fff27a" opacity={0.8} filter="url(#ca-bl)" /><path d="M0,-56 L14,-16 L54,-20 L22,8 L36,50 L0,24 L-36,50 L-22,8 L-54,-20 L-14,-16 Z" fill="#fff27a" {...P} transform={`rotate(${f * 14})`} /></g>; })()}
          {cara && <g transform={`translate(${-78 - w * 0.42},${my}) rotate(${-r})`}><Ojitos y={-14} sep={38} r={29} tipo={ojos} piel="#e8505b" /><Boquita y={38} tipo={boca} w={28} /></g>}
        </g>}
        {pantalon && <path d="M-176,-620 L170,-620 L176,-440 Q0,-400 -178,-440 Z" fill={pantalon} {...P} strokeWidth={11} />}
      </g>
    );
  };

/** Músculo hecho nudo (pretzel) con carita. k 0-1 = qué tan apretado */
export const Nudo: React.FC<{ x: number; y: number; s?: number; k?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, k = 1, ojos = 'susto', boca = 'grande' }) => {
  const f = useCurrentFrame(), a = 1.18 - k * 0.18, z = k > 0.8 ? Math.sin(f * 2.2) * 7 : 0;
  const T: React.FC<{ d: string }> = ({ d }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={152} /><path d={d} stroke="#a82040" strokeWidth={128} /><path d={d} stroke="#e84a54" strokeWidth={104} transform="translate(-6,-8)" /><path d={d} stroke="#ffb8b0" strokeWidth={9} transform="translate(-26,-26)" /><path d={d} stroke="#8a1a34" strokeWidth={8} transform="translate(12,14)" opacity={0.7} /><path d={d} stroke="#ffb8b0" strokeWidth={6} transform="translate(-6,-6)" opacity={0.7} /></g>;
  return (
    <g transform={`translate(${x + z},${y}) scale(${s * a},${s * a})`}>
      <circle r={380} fill="#ff4a4a" opacity={0.5} filter="url(#ca-bl)" />
      {[-1, 1].map((g) => <path key={g} d={`M${g * 330},${g * 150} L${g * 560},${g * 250}`} stroke={INK} strokeWidth={104} strokeLinecap="round" />)}{[-1, 1].map((g) => <path key={g} d={`M${g * 330},${g * 150} L${g * 560},${g * 250}`} stroke="#f4e8dc" strokeWidth={80} strokeLinecap="round" />)}
      <T d="M-360,-160 Q-200,-230 -20,-40 Q170,170 250,40 Q320,-130 150,-210" /><T d="M150,-210 Q-60,-270 -190,-60 Q-290,140 -110,210 Q40,250 190,90" /><T d="M-360,-160 Q-250,-210 -120,-120" /><T d="M10,-8 Q170,170 250,40" /><T d="M-110,210 Q60,250 340,160" />
      <circle r={150} cx={-10} cy={0} fill="#e84a54" {...P} strokeWidth={12} /><path d="M-110,-60 Q-86,-114 -30,-122" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
      <g transform="translate(-10,0)"><Ojitos y={-22} sep={56} r={42} tipo={ojos} piel="#e84a54" /><Boquita y={66} tipo={boca} w={44} /></g>
    </g>
  );
};

/** Cápsula de dos colores con carita; falsa = lentes y bigote de broma; guantes = boxeadora (g = lado del golpe) */
export const Pastilla: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; c2?: string; ojos?: Ojos; boca?: BocaP; falsa?: boolean; guantes?: number; golpe?: number; letra?: string }> = ({ x, y, s = 1, r = 0, c = '#3fb8a8', c2 = '#f4f6f8', ojos = 'normal', boca = 'sonrisa', falsa = false, guantes = 0, golpe = 0, letra }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.abs(Math.sin(f / 5 + x)) * -12}) rotate(${r}) scale(${s})`}>
      <ellipse cy={300} rx={140} ry={22} fill="#000" opacity={0.3} />
      {[-1, 1].map((g) => <g key={g}><path d={`M${g * 54},210 L${g * 60},290`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><ellipse cx={g * 74} cy={292} rx={44} ry={22} fill={c} {...P} /></g>)}
      <rect x={-130} y={-250} width={260} height={480} rx={130} fill={c2} {...P} strokeWidth={12} /><path d="M-130,30 L130,30 L130,100 A130,130 0 0 1 -130,100 Z" fill={c} {...P} strokeWidth={10} /><path d="M-88,-110 Q-88,-190 -36,-210 M-92,70 L-92,120" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.85} /><path d="M104,-110 L104,0" stroke="#000" strokeWidth={16} strokeLinecap="round" opacity={0.1} />
      <Ojitos y={-96} sep={50} r={38} tipo={ojos} piel={c2} />
      {falsa ? <g><g fill="none" stroke={INK} strokeWidth={13}><circle cx={-50} cy={-96} r={50} /><circle cx={50} cy={-96} r={50} /></g><ellipse cy={-56} rx={26} ry={32} fill="#f1b38a" {...P} /><path d="M0,-28 Q-30,-46 -84,-10 Q-40,14 0,-6 Q40,14 84,-10 Q30,-46 0,-28 Z" fill="#3a2416" {...P} /></g> : <Boquita y={-24} tipo={boca} w={36} />}
      {letra && <text y={158} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={104} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">{letra}</text>}
      {guantes !== 0 && [-1, 1].map((g) => { const ade = g === Math.sign(guantes), hx = g * 170 + (ade ? guantes * (30 + golpe * 110) : 0); return <g key={g}><path d={`M${g * 118},40 L${hx},${ade ? 0 : 60}`} stroke={INK} strokeWidth={36} strokeLinecap="round" /><circle cx={hx} cy={ade ? -10 : 50} r={62} fill="#e8303a" {...P} strokeWidth={10} /><path d={`M${hx - 30},${ade ? -34 : 26} q14,-18 34,-16`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>; })}
    </g>
  );
};

/** Fantasma de sábana. sube 0-1 = la sábana se levanta */
export const Fantasma: React.FC<{ x: number; y: number; s?: number; sube?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, sube = 0, ojos = 'susto', boca = 'o' }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5) * 18;
  return (
    <g transform={`translate(${x},${y - sube * 520 + Math.sin(f / 9) * 14}) rotate(${sube * 24}) scale(${s})`}>
      <ellipse rx={300} ry={380} fill="#cfe0ff" opacity={0.35} filter="url(#ca-bl)" />
      <path d={`M-220,330 Q-250,-40 -190,-200 Q-120,-350 0,-350 Q120,-350 190,-200 Q250,-40 220,330 Q${170 + w},270 120,330 Q${70 - w},390 20,330 Q${-30 + w},270 -80,330 Q${-150 - w},390 -220,330 Z`} fill="url(#ca-gh)" {...P} strokeWidth={12} />
      {[-1, 1].map((g) => <path key={g} d={`M${g * 214},-40 Q${g * 340},${-120 + w} ${g * 330},${-190 + w} Q${g * 270},-190 ${g * 196},-150`} fill="#eef3ff" {...P} strokeWidth={11} />)}
      <path d="M-120,-230 Q-90,-300 -20,-310" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" /><path d="M-130,120 Q-120,220 -136,290 M40,140 Q52,220 40,290 M150,80 Q164,180 160,270" fill="none" stroke="#98a8d8" strokeWidth={10} strokeLinecap="round" />
      <Ojitos y={-120} sep={66} r={48} tipo={ojos} piel="#eef3ff" /><Boquita y={-10} tipo={boca} w={48} />
    </g>
  );
};

/** Pared de rueda de reconocimiento con líneas de estatura */
export const Ficha: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g><rect x={-400} y={-400} width={1880} height={2800} fill="#8a98b8" />{Array.from({ length: 15 }).map((_, i) => <g key={i}><path d={`M-400,${420 + i * 90} L1480,${420 + i * 90}`} stroke={i % 2 ? '#a8b4d0' : '#5a688a'} strokeWidth={i % 2 ? 6 : 11} />{i % 2 === 0 && <text x={52} y={404 + i * 90} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill="#4a587a">{210 - i * 10}</text>}</g>)}
    <rect x={-400} y={1560} width={1880} height={900} fill="#4a4a66" {...P} strokeWidth={11} />{[200, 540, 880].map((k) => <path key={k} d={`M${k - 120},-20 L${k - 300},1700 L${k + 300},1700 L${k + 120},-20 Z`} fill="#fff6c0" opacity={0.13} />)}{children}</g>
);

/** Colchón largo en primer plano (y = borde de arriba) */
export const CamaFrente: React.FC<{ y?: number; c?: string }> = ({ y = 1430, c = '#5a7ae0' }) => (
  <g><path d={`M-400,${y} Q540,${y - 40} 1480,${y} L1480,2500 L-400,2500 Z`} fill="#f4f1ea" {...P} strokeWidth={12} /><path d={`M-400,${y + 110} Q540,${y + 70} 1480,${y + 110} L1480,2500 L-400,2500 Z`} fill={c} {...P} strokeWidth={11} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-300 + i * 200},${y + 130} q30,200 -20,500`} fill="none" stroke="#000" strokeOpacity={0.14} strokeWidth={16} strokeLinecap="round" />)}</g>
);
