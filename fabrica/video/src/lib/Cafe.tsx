/**
 * Piezas de «cafe-bano» (25-dic-2026, segunda tanda): Taza (personaje, normal o descafeinada), Timbre, PuertaColon, BarrigaReal (esófago, estómago y colon en
 * corte), CelulaG, Gastrina (cadenita mensajera), Cafeina (molécula), GraficaColon (movimiento vs. minutos), Bascula y Casco. Poner <DefsC /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { ColonMarco, Megafono } from './Vientre';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsC: React.FC = () => (
  <defs>
    <linearGradient id="cf-ta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff8a6a" /><stop offset="0.5" stopColor="#f05a44" /><stop offset="1" stopColor="#b8302a" /></linearGradient>
    <linearGradient id="cf-td" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a8f0c0" /><stop offset="0.5" stopColor="#5ad08a" /><stop offset="1" stopColor="#2a9058" /></linearGradient>
    <radialGradient id="cf-ca" cx="40%" cy="35%" r="80%"><stop offset="0" stopColor="#a8643a" /><stop offset="1" stopColor="#4a2210" /></radialGradient>
    <linearGradient id="cf-es" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb0a0" /><stop offset="1" stopColor="#d04a5e" /></linearGradient>
    <radialGradient id="cf-ce" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#ffe6c0" /><stop offset="0.6" stopColor="#ffb870" /><stop offset="1" stopColor="#d87a30" /></radialGradient>
    <radialGradient id="cf-ga" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#e0fff0" /><stop offset="0.5" stopColor="#5ae0b0" /><stop offset="1" stopColor="#1a9070" /></radialGradient>
    <filter id="cf-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
);

/** Taza de café con carita; (0,0) = centro. alarma = campanas encima. descaf = verde */
export const Taza: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; vapor?: boolean; alarma?: boolean; descaf?: boolean; cara?: boolean; patas?: boolean }> =
  ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], vapor = true, alarma = false, descaf = false, cara = true, patas = false }) => {
    const f = useCurrentFrame();
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        {patas && [-1, 1].map((g) => { const k = Math.sin(f / 2.2 + g) * 16; const d = `M${g * 60},150 L${g * 62 + k},236 l${g * 36},0`; return <g key={g} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={34} /><path d={d} stroke="#ffd23f" strokeWidth={18} /></g>; })}
        {alarma && <g>{[-1, 1].map((g) => <g key={g} transform={`translate(${g * 96},-206) rotate(${g * 28 + Math.sin(f * 2.2) * 7})`}><path d="M-74,30 A74,74 0 0 1 74,30 Z" fill="#ffd23f" {...P} strokeWidth={9} /><path d="M-44,2 A48,48 0 0 1 -8,-26" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>)}<g transform={`rotate(${Math.sin(f * 2.4) * 24},0,-160)`}><path d="M0,-160 L0,-250" stroke={INK} strokeWidth={18} /><circle cy={-256} r={25} fill="#e8ecf6" {...P} strokeWidth={8} /></g></g>}
        <path d="M148,-70 Q262,-80 250,24 Q236,106 128,84" fill="none" stroke={INK} strokeWidth={60} strokeLinecap="round" /><path d="M148,-70 Q262,-80 250,24 Q236,106 128,84" fill="none" stroke={descaf ? '#4ac07a' : '#e04a3a'} strokeWidth={38} strokeLinecap="round" />
        <path d="M-164,-130 L164,-130 Q160,80 118,150 Q0,184 -118,150 Q-160,80 -164,-130 Z" fill={descaf ? 'url(#cf-td)' : 'url(#cf-ta)'} {...P} strokeWidth={11} />
        <ellipse cy={-130} rx={164} ry={40} fill="#fff4e4" {...P} strokeWidth={10} /><ellipse cy={-126} rx={138} ry={27} fill="url(#cf-ca)" stroke={INK} strokeWidth={5} /><path d="M-90,-128 q50,-16 110,-6" fill="none" stroke="#e0a878" strokeWidth={8} strokeLinecap="round" />
        <path d="M-124,-66 Q-118,30 -94,92" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.65} />
        {vapor && [-70, 0, 70].map((q, i) => { const p = ((f + i * 14) % 42) / 42; return <path key={q} d={`M${q},${-180 - p * 70} q-30,-34 0,-68 q30,-34 0,-68`} fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.7 * Math.sin(p * Math.PI)} />; })}
        {cara && <g><Ojitos y={-20} sep={56} r={40} tipo={ojos} mira={mira} piel={descaf ? '#5ad08a' : '#f05a44'} /><Boquita y={66} tipo={boca} w={40} /></g>}
      </g>
    );
  };

/** Placa de timbre; aprieta 0-1 */
export const Timbre: React.FC<{ x: number; y: number; s?: number; aprieta?: number }> = ({ x, y, s = 1, aprieta = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {aprieta > 0.5 && <circle r={190} fill="#fff27a" opacity={0.55} filter="url(#cf-bl)" />}
      <rect x={-82} y={-124} width={164} height={248} rx={44} fill="#ffd98a" {...P} strokeWidth={10} /><rect x={-62} y={-104} width={124} height={208} rx={32} fill="none" stroke="#c88a3a" strokeWidth={6} />
      <circle r={50} fill="#8a5a2a" {...P} strokeWidth={8} /><circle r={40 - aprieta * 5} cy={-8 + aprieta * 8} fill={aprieta > 0.5 ? '#ff5a4a' : '#ff8a7a'} {...P} strokeWidth={7} />
      {aprieta > 0.5 && [0, 1, 2].map((k) => { const p = ((f + k * 6) % 18) / 18; return <circle key={k} r={100 + p * 150} fill="none" stroke="#fff27a" strokeWidth={15 * (1 - p)} opacity={1 - p} />; })}
    </g>
  );
};

/** Entrada de la casa del colon: muro de tejido con puerta redonda. abre 0-1; children = quien se asoma */
export const PuertaColon: React.FC<{ x: number; y: number; s?: number; abre?: number; children?: React.ReactNode }> = ({ x, y, s = 1, abre = 0, children }) => {
  const id = 'pc' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), w = 'M-230,420 L-230,-150 A230,230 0 0 1 230,-150 L230,420 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={w} transform="translate(0,-14) scale(1.2,1.12)" fill="#ffb0a0" {...P} strokeWidth={12} />{Array.from({ length: 9 }).map((_, i) => { const a = Math.PI + (i / 8) * Math.PI; return <circle key={i} cx={Math.cos(a) * 254} cy={-160 + Math.sin(a) * 254} r={34} fill="#ff8a7a" {...P} strokeWidth={7} />; })}
      <defs><clipPath id={id}><path d={w} /></clipPath></defs>
      <path d={w} fill="#4a1028" {...P} strokeWidth={11} /><g clipPath={`url(#${id})`}>{children}</g>
      <g transform={`translate(-230,0) scale(${1 - abre * 0.86},1) translate(230,0)`}><path d={w} fill="#a85a34" {...P} strokeWidth={11} />{[-120, -10, 100].map((k) => <path key={k} d={`M${k},-330 L${k},410`} stroke="#7a3a1e" strokeWidth={9} />)}<circle cx={164} cy={80} r={25} fill="#ffd23f" {...P} strokeWidth={8} /><circle cy={-140} r={62} fill="#8ad8ff" {...P} strokeWidth={9} /><path d="M0,-200 L0,-80 M-60,-140 L60,-140" stroke={INK} strokeWidth={8} /></g>
    </g>
  );
};

const EST = 'M500,640 C520,700 560,720 590,680 C650,600 800,620 820,740 C840,880 760,960 640,962 C560,962 520,930 480,940 L470,900 C520,880 540,850 520,800 C500,760 470,720 462,640 Z';
/** Barriga: silueta, esófago, estómago con café (nivel 0-1) y colon. onda: contracción del colon */
export const BarrigaReal: React.FC<{ nivel?: number; onda?: number; gota?: number; ojosE?: Ojos; ojosC?: Ojos; bocaC?: BocaP; ojosColon?: boolean }> = ({ nivel = 0.5, onda = -1, gota = -1, ojosE = 'feliz', ojosC = 'normal', bocaC = 'plana' }) => {
  const f = useCurrentFrame(), id = 'be' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), ny = 950 - nivel * 230;
  return (
    <g>
      <path d="M150,300 Q210,420 170,760 Q120,1040 130,1300 Q140,1560 110,2300 L970,2300 Q940,1560 950,1300 Q960,1040 910,760 Q870,420 930,300 Z" fill="#ffd0b0" fillOpacity={0.3} stroke="#fff" strokeOpacity={0.7} strokeWidth={9} />
      <path d="M481,100 L481,660" stroke={INK} strokeWidth={92} /><path d="M481,100 L481,660" stroke="#e86a78" strokeWidth={72} /><path d="M481,100 L481,680" stroke="#7a1c40" strokeWidth={32} />
      <g transform="translate(12,20)" opacity={0.3} filter="url(#cf-bl)"><path d={EST} fill="#000" stroke="#000" strokeWidth={60} /></g>
      <path d={EST} fill={INK} stroke={INK} strokeWidth={66} strokeLinejoin="round" /><path d={EST} fill="#f0808a" stroke="#f0808a" strokeWidth={48} strokeLinejoin="round" /><path d={EST} fill="#7a1c40" stroke="#ffc0b8" strokeWidth={14} strokeLinejoin="round" /><path d="M481,560 L481,700" stroke="#7a1c40" strokeWidth={30} />
      <defs><clipPath id={id}><path d={EST} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><path d={`M380,${ny} ${[0, 1, 2, 3, 4, 5].map((i) => `Q${420 + i * 80},${ny + (i % 2 ? 14 : -14) * Math.sin(f / 5)} ${460 + i * 80},${ny}`).join(' ')} L900,1100 L380,1100 Z`} fill="url(#cf-ca)" stroke="#e0a878" strokeWidth={8} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={560 + rnd(i) * 220} cy={ny + 30 + ((f + i * 13) % 50)} r={7 + rnd(i + 2) * 7} fill="#e8b888" opacity={0.7} />)}</g>
      <path d="M660,618 Q770,606 818,700" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} />
      <Ojitos x={680} y={750} sep={48} r={34} tipo={ojosE} piel="#7a1c40" /><Boquita x={680} y={818} tipo="sonrisa" w={32} />
      <g transform="translate(152,520) scale(0.7)"><ColonMarco onda={onda} ojos={ojosC} boca={bocaC} /></g>
      {gota >= 0 && gota < 1 && [0, 1, 2].map((k) => { const y = 420 + gota * 380 - k * 74; return <path key={k} d="M0,-34 C14,-10 24,4 24,18 A24,24 0 0 1 -24,18 C-24,4 -14,-10 0,-34 Z" transform={`translate(481,${y}) scale(${1 - k * 0.18})`} fill="url(#cf-ca)" stroke="#ffe0b8" strokeWidth={5} />; })}
    </g>
  );
};

/** Gastrina: cadenita de cuentas con cara, gorra y megáfono opcional */
export const Gastrina: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mega?: number; seed?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', mega = 0, seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 10}) rotate(${r}) scale(${s})`}>
      {Array.from({ length: 8 }).map((_, i) => 7 - i).map((i) => <circle key={i} cx={-64 - i * 40} cy={Math.sin(f / 4 + seed + i * 0.8) * 30} r={33 - i * 1.6} fill={['#5ae0b0', '#ffd23f', '#ff8ac0', '#7ac8ff'][i % 4]} {...P} strokeWidth={8} />)}
      <circle r={86} fill="url(#cf-ga)" {...P} strokeWidth={11} /><path d="M-54,-30 Q-40,-58 -10,-64" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} />
      <Ojitos y={-6} sep={36} r={27} tipo={ojos} piel="#5ae0b0" /><Boquita y={44} tipo={boca} w={26} />
      <path d="M-66,-50 Q-56,-122 6,-120 Q62,-114 68,-50 Q0,-76 -66,-50 Z" fill="#3f7fe0" {...P} strokeWidth={8} /><path d="M10,-62 Q80,-78 122,-46 Q70,-38 14,-52 Z" fill="#2a5ab8" {...P} strokeWidth={7} />
      {mega > 0 && <Megafono x={130} y={36} s={1.1 * mega} />}
    </g>
  );
};

/** Célula G del estómago: gránulos llenos de gastrina que salen por abajo. suelta 0-1 */
export const CelulaG: React.FC<{ x: number; y: number; s?: number; suelta?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, suelta = 0, ojos = 'feliz', boca = 'grande' }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 6) * 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M-70,-330 Q-60,-370 0,-370 Q60,-370 70,-330 Q110,-190 ${230 + w},-20 Q${280 + w},190 150,250 Q0,300 -150,250 Q${-280 - w},190 ${-230 - w},-20 Q-110,-190 -70,-330 Z`} fill="url(#cf-ce)" {...P} strokeWidth={13} />
      {[-46, -16, 16, 46].map((k) => <path key={k} d={`M${k},-364 L${k + Math.sin(f / 4 + k) * 7},-416`} stroke={INK} strokeWidth={20} strokeLinecap="round" />)}{[-46, -16, 16, 46].map((k) => <path key={k} d={`M${k},-364 L${k + Math.sin(f / 4 + k) * 7},-416`} stroke="#ffd8a0" strokeWidth={9} strokeLinecap="round" />)}
      <circle cy={-30} r={112} fill="#b86ad8" {...P} strokeWidth={9} /><circle cx={-34} cy={-70} r={24} fill="#fff" opacity={0.4} /><Ojitos y={-44} sep={46} r={34} tipo={ojos} piel="#b86ad8" /><Boquita y={20} tipo={boca} w={32} />
      {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={-176 + (i % 6) * 70 + (i > 5 ? 34 : 0)} cy={136 + (i > 5 ? 68 : 0) + Math.sin(f / 5 + i) * 6} r={25} fill="url(#cf-ga)" {...P} strokeWidth={6} />)}
      {suelta > 0 && Array.from({ length: 9 }).map((_, i) => { const p = ((f * 1.7 + i * 11) % 60) / 60; return <circle key={i} cx={-180 + i * 45 + Math.sin(i * 2) * p * 90} cy={270 + p * 330} r={24} fill="url(#cf-ga)" {...P} strokeWidth={6} opacity={suelta * (1 - p * p)} />; })}
    </g>
  );
};

/** Molécula de cafeína (dos anillos) con cara */
export const Cafeina: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'plana' }) => {
  const H: [number, number][] = [[-60, -130], [60, -66], [60, 66], [-60, 130], [-176, 66], [-176, -66]], N = [[H[0], '#6aa0ff'], [H[4], '#6aa0ff'], [H[1], '#e8ecf4'], [H[2], '#e8ecf4'], [[176, -106], '#6aa0ff'], [[176, 106], '#6aa0ff'], [[240, 0], '#e8ecf4'], [[-60, -240], '#8a8a9a'], [[-280, 126], '#8a8a9a'], [[256, -200], '#8a8a9a'], [[-280, -126], '#ff6a5a'], [[-60, 240], '#ff6a5a']] as [[number, number], string][];
  const d = `M${H.map((p) => p.join(',')).join(' L')} Z M60,-66 L176,-106 L240,0 L176,106 L60,66 M-60,-130 L-60,-240 M-176,66 L-280,126 M176,-106 L256,-200 M-176,-66 L-280,-126 M-60,130 L-60,240`;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d={`M${H.map((p) => p.join(',')).join(' L')} Z`} fill="#ffd9a0" /><path d={d} fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" /><path d={d} fill="none" stroke="#f4e6d0" strokeWidth={15} strokeLinejoin="round" />
      {N.map(([[a, b], c], i) => <g key={i}><circle cx={a} cy={b} r={37} fill={c} {...P} strokeWidth={8} /><circle cx={a - 11} cy={b - 12} r={9} fill="#fff" opacity={0.8} /></g>)}
      <Ojitos x={-58} y={-18} sep={42} r={32} tipo={ojos} piel="#ffd9a0" /><Boquita x={-58} y={48} tipo={boca} w={30} />
    </g>
  );
};

/** Gráfica de movimiento del colon contra minutos. t 0-1 = cuánto se ha dibujado; sube en el minuto 4 */
export const GraficaColon: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; w?: number }> = ({ x, y, s = 1, t, c = '#ff8a3c', w = 760 }) => {
  const n = 90, pts = Array.from({ length: Math.max(2, Math.floor(n * t)) }).map((_, i) => { const m = (i / n) * 12, k = m < 4 ? 0 : 1 - Math.exp(-(m - 4) * 1.1); return [m / 12 * w, -34 - k * 190 - (Math.sin(i * 1.3) * 0.5 + rnd(i) * 0.5) * (10 + k * 54)]; }), e = pts[pts.length - 1];
  const T: React.FC<{ q: number; v: number; t: string; k?: number }> = ({ q, v, t: tx, k = 40 }) => <text x={q} y={v} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={INK}>{tx}</text>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-80} y={-390} width={w + 150} height={500} rx={44} fill="#fffaf0" {...P} strokeWidth={11} />{[1, 2, 3].map((k) => <path key={k} d={`M0,${-k * 88} L${w},${-k * 88}`} stroke="#d8d0c4" strokeWidth={5} strokeDasharray="16 14" />)}
      <rect x={w / 3 - 5} y={-330} width={10} height={330} fill="#e8303a" opacity={0.6} /><path d={`M0,-350 L0,0 L${w + 20},0`} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      {[0, 4, 8, 12].map((m) => <T key={m} q={(m / 12) * w - (m === 12 ? 26 : 0)} v={56} t={m === 12 ? '12 min' : String(m)} />)}
      <path d={`M${pts.map((p) => p.join(',')).join(' L')}`} fill="none" stroke={INK} strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" /><path d={`M${pts.map((p) => p.join(',')).join(' L')}`} fill="none" stroke={c} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" /><circle cx={e[0]} cy={e[1]} r={20} fill={c} {...P} strokeWidth={7} />
    </g>
  );
};

/** Báscula de baño con aguja; baja 0-1 */
export const Bascula: React.FC<{ x: number; y: number; s?: number; baja?: number }> = ({ x, y, s = 1, baja = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cy={150} rx={330} ry={34} fill="#000" opacity={0.3} /><path d="M-280,-60 L280,-60 L330,130 L-330,130 Z" fill="#6ec8ff" {...P} strokeWidth={12} /><rect x={-330} y={126} width={660} height={34} rx={14} fill="#3a7ab0" {...P} strokeWidth={9} />
    <path d="M-150,100 A150,130 0 0 1 150,100 Z" fill="#fff" {...P} strokeWidth={9} />{[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0,-104 L0,-84" transform={`translate(0,98) rotate(${a})`} stroke={INK} strokeWidth={8} />)}<path d="M0,0 L0,-88" transform={`translate(0,98) rotate(${50 - baja * 105})`} stroke="#e8303a" strokeWidth={13} strokeLinecap="round" /><circle cy={96} r={14} fill={INK} />
  </g>
);

export const Casco: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-130,20 Q-130,-110 0,-116 Q130,-110 130,20 Z" fill="#ffd23f" {...P} strokeWidth={10} /><path d="M-24,-124 L24,-124 L30,14 L-30,14 Z" fill="#ffb02a" {...P} strokeWidth={8} /><path d="M-170,20 Q0,-16 170,20 Q160,50 0,44 Q-160,50 -170,20 Z" fill="#ffd23f" {...P} strokeWidth={10} /><path d="M-96,-20 Q-88,-66 -54,-82" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>
);
