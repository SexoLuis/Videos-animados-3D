/**
 * Pigmento (26-dic-2026, «popo-cafe»): Globito (glóbulo rojo personaje; `viejo` = jubilado con boina, bigote y bastón; `casco`, `caja` = trabajando),
 * Moleculin (pigmento de cuatro anillos con carita; `artista` = boina y pincel), HigadoReal (hígado con vesícula y conducto), Macro (macrófago mecánico),
 * OllaC (olla que pasa de amarillo a café), GorroChef, Betabel, Espinaca, Cubeta, Barra (plastilina), Caballete y Campana (charola con tapa).
 * Poner <DefsPg /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsPg: React.FC = () => (
  <defs>
    <radialGradient id="pg-gl" cx="34%" cy="26%" r="85%"><stop offset="0" stopColor="#ff8a80" /><stop offset="0.5" stopColor="#e8303e" /><stop offset="1" stopColor="#94101e" /></radialGradient>
    <radialGradient id="pg-ho" cx="50%" cy="60%" r="60%"><stop offset="0" stopColor="#f0505a" /><stop offset="1" stopColor="#b41828" /></radialGradient>
    <radialGradient id="pg-hi" cx="32%" cy="22%" r="95%"><stop offset="0" stopColor="#e88a70" /><stop offset="0.5" stopColor="#b84838" /><stop offset="1" stopColor="#6a1a1e" /></radialGradient>
    <radialGradient id="pg-ve" cx="34%" cy="26%" r="85%"><stop offset="0" stopColor="#d8f27a" /><stop offset="0.6" stopColor="#7ab83a" /><stop offset="1" stopColor="#3a6a1a" /></radialGradient>
    <radialGradient id="pg-ma" cx="34%" cy="26%" r="90%"><stop offset="0" stopColor="#e8d0ff" /><stop offset="0.55" stopColor="#a878e8" /><stop offset="1" stopColor="#5a3aa0" /></radialGradient>
    <radialGradient id="pg-be" cx="34%" cy="24%" r="90%"><stop offset="0" stopColor="#f080b0" /><stop offset="0.5" stopColor="#b02060" /><stop offset="1" stopColor="#560a34" /></radialGradient>
    <linearGradient id="pg-ac" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6a7488" /><stop offset="0.3" stopColor="#e8eef8" /><stop offset="1" stopColor="#5a6478" /></linearGradient>
    <filter id="pg-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="28" /></filter>
  </defs>
);
const Linea: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 14} /><path d={d} stroke={c} strokeWidth={w} /></g>;

/** Glóbulo rojo personaje; radio 130. gasta 0-1 = pálido, con grietas */
export const Globito: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; viejo?: boolean; casco?: boolean; caja?: boolean; gasta?: number; brazo?: 'saluda' | 'pinta' | 'no'; patas?: boolean; seed?: number }> =
  ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], viejo = false, casco = false, caja = false, gasta = 0, brazo = 'no', patas = false, seed = 0 }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 4 + seed);
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        {patas && [-1, 1].map((g) => <g key={g}><Linea d={`M${g * 50},100 L${g * 58},${186 + g * w * 12}`} w={22} c="#c01828" /><ellipse cx={g * 66} cy={192 + g * w * 12} rx={34} ry={17} fill={viejo ? '#5ab8e8' : '#3a2a2a'} {...P} strokeWidth={7} /></g>)}
        {brazo === 'saluda' && <Linea d={`M108,20 Q180,0 ${190 + w * 18},-90`} w={22} c="#e8303e" />}
        {brazo === 'pinta' && <g><Linea d={`M108,30 Q170,20 ${200 + w * 10},${-20 + w * 34}`} w={22} c="#e8303e" /><g transform={`translate(${206 + w * 10},${-20 + w * 34}) rotate(${50 + w * 16})`}><rect x={-10} y={-90} width={20} height={130} rx={9} fill="#e8b060" {...P} /><rect x={-20} y={-118} width={40} height={40} rx={6} fill="#c8ccd8" {...P} /><path d="M-24,-118 L24,-118 L18,-176 Q0,-196 -18,-176 Z" fill="#8a4a22" {...P} /></g></g>}
        {viejo && <g><Linea d="M-108,30 Q-160,60 -168,100" w={22} c="#e8303e" /><Linea d="M-168,210 L-168,84 Q-168,44 -204,50 Q-222,56 -218,78" w={13} c="#a8683a" /></g>}
        <circle r={130} fill="url(#pg-gl)" {...P} strokeWidth={10} /><ellipse cy={14} rx={90} ry={82} fill="url(#pg-ho)" opacity={0.95} />
        {gasta > 0 && <g opacity={gasta}><circle r={126} fill="#c8a8a0" opacity={0.55} /><path d="M-104,-60 L-70,-40 L-84,-14 L-52,6 M96,-70 L70,-48 L88,-22 M30,120 L22,92 L44,78" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>}
        <path d="M-96,-46 Q-72,-96 -20,-108" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.75} />
        <ellipse cx={-76} cy={36} rx={19} ry={12} fill="#ffb0a8" opacity={0.7} /><ellipse cx={76} cy={36} rx={19} ry={12} fill="#ffb0a8" opacity={0.7} />
        <Ojitos y={-8} sep={42} r={30} tipo={ojos} mira={mira} piel="#e8303e" />
        {viejo && <g><circle cx={-42} cy={-6} r={39} fill="#fff" fillOpacity={0.14} stroke={INK} strokeWidth={8} /><circle cx={42} cy={-6} r={39} fill="#fff" fillOpacity={0.14} stroke={INK} strokeWidth={8} /><path d="M0,36 Q-28,20 -56,46 Q-34,66 0,50 Q34,66 56,46 Q28,20 0,36 Z" fill="#fff" {...P} /><path d="M-70,-52 q26,-18 52,-4 M70,-52 q-26,-18 -52,-4" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>}
        <Boquita y={viejo ? 68 : 48} tipo={boca} w={viejo ? 20 : 28} />
        {viejo && <g><path d="M-124,-74 Q-110,-168 10,-164 Q120,-160 132,-84 Q70,-112 0,-108 Q-70,-106 -124,-74 Z" fill="#4a6a8a" {...P} strokeWidth={9} /><path d="M84,-104 Q160,-104 172,-70 Q130,-66 96,-82 Z" fill="#3a5470" {...P} strokeWidth={8} /><path d="M-86,-104 Q-50,-140 0,-144" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} /></g>}
        {casco && <g><path d="M-112,-66 Q-104,-172 0,-174 Q104,-172 112,-66 Z" fill="#ffd23f" {...P} strokeWidth={9} /><rect x={-136} y={-80} width={272} height={28} rx={14} fill="#ffb82a" {...P} strokeWidth={8} /><path d="M-20,-172 L-20,-84 M20,-172 L20,-84" stroke="#e89a1a" strokeWidth={9} /></g>}
        {caja && <g transform={`translate(0,${116 + w * 4})`}><rect x={-72} y={-34} width={144} height={92} rx={14} fill="#6ec8ff" {...P} strokeWidth={9} /><text y={32} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={56} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">O₂</text></g>}
      </g>
    );
  };

/** Pigmento de cuatro anillos (como la bilirrubina). c = color; ancho ≈ 520 */
export const Moleculin: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; artista?: boolean; brazos?: boolean; seed?: number }> =
  ({ x, y, s = 1, r = 0, c = '#ffd23f', ojos = 'feliz', boca = 'grande', mira = [0, 0], artista = false, brazos = true, seed = 0 }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 4 + seed);
    const an: [number, number, number][] = [[-214, 50, 18], [-76, -14, -6], [76, -14, 6], [214, 50, -18]];
    const pent = (q: number) => Array.from({ length: 5 }).map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return `${i ? 'L' : 'M'}${Math.cos(a) * q},${Math.sin(a) * q}`; }).join(' ') + ' Z';
    const os = mix(c, '#3a1408', 0.42), cl = mix(c, '#ffffff', 0.5);
    return (
      <g transform={`translate(${x},${y + w * 6}) rotate(${r}) scale(${s})`}>
        {brazos && <g><Linea d="M-46,64 L-52,150" w={20} c={os} /><Linea d="M46,64 L52,150" w={20} c={os} /><ellipse cx={-60} cy={156} rx={30} ry={16} fill={os} {...P} /><ellipse cx={60} cy={156} rx={30} ry={16} fill={os} {...P} /></g>}
        <Linea d="M-214,50 L-76,-14 L76,-14 L214,50" w={26} c={os} />
        <Linea d="M-262,86 L-300,130 M262,86 L300,130" w={16} c={os} />{[-1, 1].map((g) => <circle key={g} cx={g * 304} cy={136} r={24} fill="#ff6a5a" {...P} strokeWidth={8} />)}
        {an.map(([a, b, q], i) => <g key={i} transform={`translate(${a},${b}) rotate(${q + w * 3 * (i % 2 ? 1 : -1)})`}><path d={pent(96)} fill={c} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d={pent(70)} fill={mix(c, '#3a1408', 0.16)} /><path d="M-56,-24 L-6,-68" stroke={cl} strokeWidth={13} strokeLinecap="round" />{(i === 0 || i === 3) && <circle cy={74} r={17} fill="#6e8cff" {...P} strokeWidth={6} />}</g>)}
        <Ojitos y={-20} sep={62} r={36} tipo={ojos} mira={mira} piel={c} /><Boquita y={42} tipo={boca} w={36} />
        {artista && <g><path d="M-130,-92 Q-120,-196 20,-190 Q150,-180 128,-104 Q60,-130 -20,-116 Q-90,-108 -130,-92 Z" fill="#e8303a" {...P} strokeWidth={10} /><path d="M10,-188 q4,-34 26,-36" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M-90,-120 Q-60,-160 0,-164" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.6} />
          <path d="M0,16 Q-26,2 -46,26 M0,16 Q26,2 46,26" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" /></g>}
      </g>
    );
  };

/** Hígado con vesícula y conducto que baja. gota 0-1 = bilis que sale. Centro del hígado en (x,y), ancho ≈ 760 */
export const HigadoReal: React.FC<{ x: number; y: number; s?: number; gota?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; aprieta?: number }> = ({ x, y, s = 1, gota = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], aprieta = 0 }) => {
  const f = useCurrentFrame(), v = 1 + Math.sin(f / 9) * 0.012;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Linea d="M-60,250 Q60,250 70,330 L70,560" w={48} c="#5a9a2a" /><path d="M-60,250 Q60,250 70,330 L70,560" fill="none" stroke="#c8f06a" strokeWidth={18} strokeLinecap="round" strokeDasharray="30 34" strokeDashoffset={-f * 5} opacity={gota} />
      <Linea d="M120,130 Q110,220 72,290" w={34} c="#5a9a2a" />
      <g transform={`scale(${v})`}>
        <path d="M-380,40 Q-400,-170 -180,-200 Q60,-240 260,-170 Q400,-120 390,-50 Q330,20 190,50 Q80,80 20,150 Q-60,220 -200,210 Q-360,200 -380,40 Z" fill="url(#pg-hi)" {...P} strokeWidth={13} />
        <path d="M70,-206 Q50,-80 96,70" fill="none" stroke="#6a1a1e" strokeWidth={13} strokeLinecap="round" /><path d="M86,-200 Q68,-80 110,50" fill="none" stroke="#f0a890" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        <path d="M-330,-40 Q-310,-140 -190,-158" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.6} /><path d="M200,-140 Q270,-126 310,-96" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.45} />
        {[[-300, 100], [-230, 150], [-60, -150], [180, -60], [260, -70], [-340, 30], [-20, 130]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={17} ry={11} fill="#6a1a1e" opacity={0.35} />)}
        <Ojitos x={-140} y={-20} sep={66} r={42} tipo={ojos} mira={mira} piel="#b84838" /><Boquita x={-140} y={66} tipo={boca} w={42} />
      </g>
      <g transform={`translate(-60,232) scale(${1 - aprieta * 0.14},${1 + aprieta * 0.06})`}><path d="M20,-50 Q-60,-70 -130,0 Q-180,70 -110,110 Q-30,130 20,40 Q50,0 20,-50 Z" fill="url(#pg-ve)" {...P} strokeWidth={11} /><path d="M-116,20 Q-90,-20 -50,-30" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75} /></g>
    </g>
  );
};

/** Macrófago mecánico con llave inglesa. radio ≈ 230 */
export const Macro: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; gira?: number }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], gira = 0 }) => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2, q = 210 + (i % 2 ? 42 : -6) + Math.sin(f / 7 + i * 1.7) * 12; return [Math.cos(a) * q, Math.sin(a) * q * 0.94]; });
  const d = pts.map((p, i) => { const n = pts[(i + 1) % 12]; return `${i ? '' : `M${(p[0] + pts[11][0]) / 2},${(p[1] + pts[11][1]) / 2} `}Q${p[0]},${p[1]} ${(p[0] + n[0]) / 2},${(p[1] + n[1]) / 2}`; }).join(' ') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={d} fill="url(#pg-ma)" {...P} strokeWidth={12} /><ellipse cx={90} cy={96} rx={86} ry={66} fill="#6a3ab0" opacity={0.75} /><ellipse cx={70} cy={80} rx={30} ry={20} fill="#b890f0" opacity={0.7} />
      {[[-130, 80, 22], [-90, 130, 16], [-20, 160, 20], [140, -40, 18]].map(([a, b, q], i) => <circle key={i} cx={a} cy={b} r={q} fill="#ffb0e0" stroke={INK} strokeWidth={5} />)}
      <path d="M-160,-70 Q-130,-140 -60,-160" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.7} />
      <Ojitos y={-50} sep={64} r={44} tipo={ojos} mira={mira} piel="#a878e8" /><Boquita y={36} tipo={boca} w={42} />
      <path d="M-150,-130 Q-130,-220 0,-226 Q130,-220 150,-130 Q70,-160 0,-160 Q-70,-160 -150,-130 Z" fill="#3f7fe0" {...P} strokeWidth={10} /><path d="M90,-150 Q210,-160 230,-110 Q160,-100 100,-126 Z" fill="#2a5ab0" {...P} strokeWidth={9} />
      <g transform={`translate(230,40) rotate(${gira})`}><rect x={-20} y={-190} width={40} height={210} rx={16} fill="url(#pg-ac)" {...P} strokeWidth={9} /><path d="M-54,-268 L-22,-240 L22,-240 L54,-268 Q74,-200 24,-176 L-24,-176 Q-74,-200 -54,-268 Z" fill="url(#pg-ac)" {...P} strokeWidth={9} /><circle r={42} cy={10} fill="#a878e8" {...P} strokeWidth={10} /></g>
    </g>
  );
};

export const GorroChef: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-46,0 L-50,-50 Q-100,-60 -84,-108 Q-66,-142 -34,-124 Q-10,-164 28,-128 Q76,-146 86,-100 Q92,-60 50,-50 L46,0 Z" fill="#fff" {...P} strokeWidth={8} /><path d="M-46,-14 L46,-14" stroke="#b8c4d8" strokeWidth={8} /><path d="M-18,-60 L-20,-96 M18,-60 L22,-96" stroke="#c8d4e4" strokeWidth={7} strokeLinecap="round" /></g>;

/** Olla grande con guiso. k 0-1 = de amarillo a café */
export const OllaC: React.FC<{ x: number; y: number; s?: number; k?: number; cara?: boolean }> = ({ x, y, s = 1, k = 0, cara = true }) => {
  const f = useCurrentFrame(), c = mix('#ffd23f', '#7a3e1a', k);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-150, -50, 50, 150].map((a, i) => <path key={a} d={`M${a - 40},300 Q${a - 54},240 ${a + Math.sin(f / 3 + i) * 12},${196} Q${a + 54},240 ${a + 40},300 Z`} fill={i % 2 ? '#ffb02a' : '#ff6a2a'} {...P} strokeWidth={7} />)}
      {[-1, 1].map((g) => <path key={g} d={`M${g * 250},20 q${g * 80},0 ${g * 76},50 q${-g * 4},40 ${-g * 80},36`} fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />)}{[-1, 1].map((g) => <path key={g} d={`M${g * 250},20 q${g * 80},0 ${g * 76},50 q${-g * 4},40 ${-g * 80},36`} fill="none" stroke="#c8d0e0" strokeWidth={22} strokeLinecap="round" />)}
      <path d="M-270,-40 L-240,190 Q-230,236 -170,236 L170,236 Q230,236 240,190 L270,-40 Z" fill="url(#pg-ac)" {...P} strokeWidth={12} />
      <ellipse cy={-40} rx={280} ry={72} fill="#d8e0ee" {...P} strokeWidth={12} /><ellipse cy={-34} rx={240} ry={52} fill={c} {...P} strokeWidth={8} />
      {[0, 1, 2, 3, 4].map((i) => { const p = ((f * 1.6 + i * 13) % 40) / 40; return <circle key={i} cx={-150 + i * 76} cy={-36 - p * 26} r={10 + p * 22} fill={mix(c, '#ffffff', 0.35)} stroke={INK} strokeWidth={5} opacity={1 - p * 0.7} />; })}
      {[0, 1, 2].map((i) => { const p = ((f + i * 22) % 66) / 66; return <path key={'v' + i} d="M0,0 q-34,-46 0,-92 q34,-46 0,-92" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.5 * Math.sin(p * Math.PI)} transform={`translate(${-120 + i * 120},${-110 - p * 90})`} />; })}
      {cara && <g><Ojitos y={76} sep={66} r={38} tipo="feliz" piel="#c8d0e0" /><Boquita y={136} tipo="grande" w={38} /></g>}
    </g>
  );
};

export const Betabel: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; manos?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], manos = true }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 6) * 5;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[-26, 0, 26].map((a, i) => <g key={a} transform={`rotate(${a + w * (i - 1)},0,-150)`}><path d="M0,-150 L0,-260" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M0,-150 L0,-260" stroke="#d83a7a" strokeWidth={20} strokeLinecap="round" /><path d="M0,-440 Q-80,-370 -60,-280 Q-30,-230 0,-230 Q30,-230 60,-280 Q80,-370 0,-440 Z" fill={i === 1 ? '#5ab84a' : '#3a9a3a'} {...P} strokeWidth={9} /><path d="M0,-410 L0,-240 M0,-340 l-34,-20 M0,-300 l34,-20" stroke="#d83a7a" strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}
      {manos && [-1, 1].map((g) => <Linea key={g} d={`M${g * 160},20 Q${g * 250},10 ${g * 240},${-90 + w * g * 3}`} w={24} c="#b02060" />)}
      <path d="M0,-170 Q180,-170 190,0 Q180,140 60,190 Q20,210 0,290 Q-20,210 -60,190 Q-180,140 -190,0 Q-180,-170 0,-170 Z" fill="url(#pg-be)" {...P} strokeWidth={12} />
      <path d="M-120,120 q60,34 120,30 M130,96 q-20,30 -60,42" fill="none" stroke="#560a34" strokeWidth={8} strokeLinecap="round" opacity={0.7} /><path d="M-140,-40 Q-130,-110 -60,-134" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.7} />
      <Ojitos y={-20} sep={62} r={42} tipo={ojos} mira={mira} piel="#b02060" /><Boquita y={64} tipo={boca} w={40} />
    </g>
  );
};

export const Espinaca: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; c?: string }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', c = '#3aa04a' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><Linea d="M0,120 Q6,220 -10,290" w={28} c="#a8d86a" /><path d="M0,-260 Q110,-200 120,-90 Q190,-20 150,80 Q110,170 0,170 Q-110,170 -150,80 Q-190,-20 -120,-90 Q-110,-200 0,-260 Z" fill={c} {...P} strokeWidth={12} /><path d="M0,-210 L0,170 M0,-120 L70,-160 M0,-120 L-70,-160 M0,110 L100,70 M0,110 L-100,70" stroke="#a8e07a" strokeWidth={11} strokeLinecap="round" fill="none" /><path d="M-110,-30 Q-100,-120 -60,-170" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.5} /><Ojitos y={-30} sep={52} r={36} tipo={ojos} piel={c} /><Boquita y={36} tipo={boca} w={34} /></g>
);

/** Cubeta de chapopote que escurre */
export const Cubeta: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#16121c' }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-180,-120 Q0,-380 180,-120" fill="none" stroke={INK} strokeWidth={26} /><path d="M-180,-120 Q0,-380 180,-120" fill="none" stroke="#c8d0e0" strokeWidth={12} /><path d="M-190,-120 L-150,200 L150,200 L190,-120 Z" fill="#ffb02a" {...P} strokeWidth={12} /><path d="M-170,30 L170,30 L162,100 L-162,100 Z" fill="#2a2430" /><ellipse cy={-120} rx={194} ry={54} fill={c} {...P} strokeWidth={12} />{[[-120, 130, 44], [-30, 210 + Math.sin(f / 8) * 14, 54], [80, 160, 46]].map(([a, L, w], i) => <path key={i} d={`M${a - w / 2},-90 L${a - w / 2},${L - 90} A${w / 2},${w / 2} 0 0 0 ${a + w / 2},${L - 90} L${a + w / 2},-90 Z`} fill={c} {...P} strokeWidth={8} />)}<path d="M-120,-134 Q-60,-156 0,-150" fill="none" stroke="#8a8aa8" strokeWidth={13} strokeLinecap="round" /></g>;
};

/** Barra de plastilina con estrías */
export const Barra: React.FC<{ x: number; y: number; s?: number; r?: number; c: string }> = ({ x, y, s = 1, r = 0, c }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-150} y={-46} width={300} height={92} rx={34} fill={c} {...P} strokeWidth={10} />{[-20, 2, 24].map((k) => <path key={k} d={`M-126,${k} L126,${k}`} stroke={mix(c, '#3a2a3a', 0.25)} strokeWidth={6} strokeLinecap="round" />)}<path d="M-116,-30 L40,-30" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /></g>;

/** Caballete con lienzo; children van centrados en el lienzo */
export const Caballete: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x},${y}) scale(${s})`}><Linea d="M0,-330 L-190,460 M0,-330 L190,460 M0,-330 L0,420" w={26} c="#a8683a" /><rect x={-230} y={-260} width={460} height={470} rx={12} fill="#000" opacity={0.25} transform="translate(12,16)" /><rect x={-230} y={-260} width={460} height={470} rx={12} fill="#fffaf0" {...P} strokeWidth={12} /><rect x={-260} y={206} width={520} height={36} rx={12} fill="#c8874a" {...P} strokeWidth={10} />{children}</g>;

/** Charola con campana. abre 0-1 la levanta; children = lo que hay debajo */
export const Campana: React.FC<{ x: number; y: number; s?: number; abre?: number; children?: React.ReactNode }> = ({ x, y, s = 1, abre = 0, children }) => <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={30} rx={350} ry={60} fill="#aab4c8" {...P} strokeWidth={12} /><ellipse cy={14} rx={320} ry={46} fill="url(#pg-ac)" {...P} strokeWidth={8} />{children}<g transform={`translate(${abre * 130},${-abre * 330}) rotate(${abre * 24})`}><path d="M-280,10 Q-280,-300 0,-306 Q280,-300 280,10 Q0,50 -280,10 Z" fill="url(#pg-ac)" {...P} strokeWidth={13} /><circle cy={-330} r={34} fill="#ffd23f" {...P} strokeWidth={10} /><path d="M-210,-60 Q-190,-200 -80,-244" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.9} /></g></g>;
