/**
 * Trono (25-dic-2026, «celular-bano»): SentadoTaza (excusado de frente con alguien sentado; children = <Persona>/<Barbudo>), Cojincito (almohadilla de venas con carita; `hincha`),
 * CanalCorte (corte del canal con almohadillas, esfínteres y venas), Asiento (taza vista desde arriba con su hoyo), Manometro, CoronaR (corona), Telarana, CelMano (celular de espaldas) y PuertaB.
 * Poner <DefsT /> una vez por plano. Nada explícito: es una lámina de tejido interno o una metáfora de cojines.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsT: React.FC = () => (
  <defs>
    <radialGradient id="tr-co" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#ffb0c8" /><stop offset="0.5" stopColor="#e86a98" /><stop offset="1" stopColor="#a02a68" /></radialGradient>
    <radialGradient id="tr-hi" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#ff9aa8" /><stop offset="0.5" stopColor="#d83a78" /><stop offset="1" stopColor="#6a1a6a" /></radialGradient>
    <linearGradient id="tr-ce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b4c4dc" /></linearGradient>
    <linearGradient id="tr-or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0a0" /><stop offset="0.5" stopColor="#ffc83a" /><stop offset="1" stopColor="#d08a1a" /></linearGradient>
    <linearGradient id="tr-ti" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c8486a" /><stop offset="1" stopColor="#ff9aa8" /></linearGradient>
    <linearGradient id="tr-td" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#c8486a" /><stop offset="1" stopColor="#ff9aa8" /></linearGradient>
    <filter id="tr-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
  </defs>
);

/** Excusado de frente con persona sentada. (x,y) = asiento. children = persona con hombros en (x, y-400·s) aprox. */
export const SentadoTaza: React.FC<{ x: number; y: number; s?: number; oro?: boolean; pantalon?: string; piel?: string; children?: React.ReactNode; tiembla?: number }> = ({ x, y, s = 1, oro = false, pantalon = '#5a7ae0', piel = '#f1b38a', children, tiembla = 0 }) => {
  const f = useCurrentFrame(), v = Math.sin(f * 2.1) * 8 * tiembla, ce = oro ? 'url(#tr-or)' : 'url(#tr-ce)';
  return (
    <g>
      <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={430} rx={330} ry={40} fill="#000" opacity={0.3} />
        <rect x={-260} y={-420} width={520} height={400} rx={44} fill={ce} {...P} strokeWidth={11} /><rect x={-286} y={-462} width={572} height={76} rx={30} fill={ce} {...P} strokeWidth={11} /><rect x={150} y={-350} width={86} height={26} rx={13} fill="#c8ccd8" {...P} />
        <path d="M-270,0 Q-256,230 -140,290 L-160,420 L160,420 L140,290 Q256,230 270,0 Z" fill={ce} {...P} strokeWidth={11} /><ellipse rx={290} ry={96} fill={oro ? '#ffe27a' : '#fff'} {...P} strokeWidth={11} /></g>
      {children}
      <g transform={`translate(${x},${y}) scale(${s})`}>{[-1, 1].map((g) => <g key={g} transform={`translate(${v * g},0)`}>
        <path d={`M${g * 172},60 L${g * 186},360`} stroke={INK} strokeWidth={118} strokeLinecap="round" /><path d={`M${g * 172},60 L${g * 186},360`} stroke={mix(pantalon, '#000', 0.12)} strokeWidth={96} strokeLinecap="round" />
        <path d={`M${g * 186},352 L${g * 186},392`} stroke={INK} strokeWidth={70} /><path d={`M${g * 186},350 L${g * 186},396`} stroke={piel} strokeWidth={52} /><path d={`M${g * 186 - 72},430 Q${g * 186 - 80},370 ${g * 186},368 Q${g * 186 + 80},370 ${g * 186 + 72},430 Z`} fill="#ff8a5a" {...P} strokeWidth={9} />
        <path d={`M${g * 40},-60 Q${g * 60},-110 ${g * 160},-100 Q${g * 268},-80 ${g * 262},30 Q${g * 250},120 ${g * 168},122 Q${g * 86},116 ${g * 60},40 Z`} fill={pantalon} {...P} strokeWidth={11} /><path d={`M${g * 172 - 40},-52 Q${g * 172},-76 ${g * 172 + 36},-58`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.5} /></g>)}</g>
    </g>
  );
};

/** Celular visto por detrás, con luz hacia la cara */
export const CelMano: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#3f7fe0' }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={-190} rx={210} ry={150} fill="#9ad8ff" opacity={0.4 + 0.12 * Math.sin(f / 4)} filter="url(#tr-bl)" /><rect x={-76} y={-140} width={152} height={280} rx={30} fill={c} {...P} strokeWidth={9} /><rect x={-56} y={-118} width={62} height={76} rx={18} fill="#1a1a2a" {...P} /><circle cx={-25} cy={-96} r={13} fill="#6ec8ff" stroke="#fff" strokeWidth={3} /><circle cx={-25} cy={-64} r={13} fill="#6ec8ff" stroke="#fff" strokeWidth={3} /><path d="M52,-100 L52,90" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} /></g>;
};

/** Almohadilla de venas: cojín rosa con venas azules y carita. hincha 0-1 */
export const Cojincito: React.FC<{ x: number; y: number; s?: number; r?: number; hincha?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; brazos?: 'no' | 'arriba' | 'empuja'; seed?: number }> = ({ x, y, s = 1, r = 0, hincha = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], brazos = 'no', seed = 0 }) => {
  const f = useCurrentFrame(), k = 1 + hincha * 0.45 + Math.sin(f / 7 + seed) * 0.025, q = 1 - hincha * 0.7;
  const d = `M-190,${-150 * (1 - 0.1 * q)} Q0,${-120 - (1 - q) * 110} 190,-150 Q${150 + (1 - q) * 90},0 190,150 Q0,${120 + (1 - q) * 110} -190,150 Q${-150 - (1 - q) * 90},0 -190,-150 Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * k})`}>
      {hincha > 0.4 && <ellipse rx={250} ry={210} fill="#ff3a6a" opacity={0.5 * hincha} filter="url(#tr-bl)" />}
      {brazos === 'arriba' && [-1, 1].map((g) => <g key={g}><path d={`M${g * 160},20 Q${g * 280},0 ${g * 290},${-130 + Math.sin(f / 4) * 16}`} fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d={`M${g * 160},20 Q${g * 280},0 ${g * 290},${-130 + Math.sin(f / 4) * 16}`} fill="none" stroke="#e86a98" strokeWidth={24} strokeLinecap="round" /></g>)}
      {brazos === 'empuja' && [-50, 40].map((g) => <g key={g}><path d={`M150,${g} L300,${g - 10}`} stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d={`M150,${g} L300,${g - 10}`} stroke="#e86a98" strokeWidth={26} strokeLinecap="round" /></g>)}
      <path d={d} fill={hincha > 0.4 ? 'url(#tr-hi)' : 'url(#tr-co)'} {...P} strokeWidth={11} />
      <g fill="none" strokeLinecap="round">{['M-170,-120 Q-110,-60 -130,10 Q-150,70 -110,116', 'M168,-124 Q112,-70 132,0 Q150,70 112,120', 'M-60,-122 Q-10,-86 50,-120', 'M-70,122 Q-10,88 60,120'].map((v) => <g key={v}><path d={v} stroke="#4a2a8a" strokeWidth={15 + hincha * 14} /><path d={v} stroke="#8a7af0" strokeWidth={7 + hincha * 8} strokeDasharray="22 14" strokeDashoffset={-f * 2} /></g>)}</g>
      <path d="M-140,-96 Q-90,-112 -40,-106" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.8} />
      <Ojitos y={-14} sep={54} r={40} tipo={ojos} mira={mira} piel="#e86a98" /><Boquita y={62} tipo={boca} w={36} />
      {[[-190, -150], [190, -150], [190, 150], [-190, 150]].map(([a, b], i) => <g key={i} transform={`translate(${a},${b}) rotate(${i * 90 - 45})`}><circle r={20} fill="#ffd23f" {...P} />{[-1, 0, 1].map((j) => <path key={j} d={`M0,-16 L${j * 16},-52`} stroke="#ffd23f" strokeWidth={9} strokeLinecap="round" />)}</g>)}
    </g>
  );
};

/** Corte del canal: paredes con músculo a los lados y tres almohadillas que lo cierran. hincha 0-1; baja = px que se descuelgan */
export const CanalCorte: React.FC<{ hincha?: number; baja?: number; ojos?: Ojos; boca?: BocaP; flujo?: number }> = ({ hincha = 0, baja = 0, ojos = 'feliz', boca = 'sonrisa', flujo = 1 }) => {
  const f = useCurrentFrame();
  const lado = (g: number) => {
    const X = (v: number) => 540 + g * v, w = 40 - hincha * 14;
    return (
      <g key={g}>
        <path d={`M${X(900)},300 L${X(200)},300 Q${X(230)},700 ${X(150)},900 Q${X(110)},1200 ${X(130)},1560 Q${X(160)},1660 ${X(320)},1690 L${X(900)},1700 Z`} fill={g > 0 ? 'url(#tr-td)' : 'url(#tr-ti)'} {...P} strokeWidth={12} />
        <path d={`M${X(330)},300 Q${X(350)},720 ${X(290)},930 Q${X(260)},1240 ${X(280)},1540`} fill="none" stroke="#a82a4a" strokeWidth={44} strokeLinecap="round" opacity={0.75} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><ellipse cx={X(400)} cy={1060 + i * 92} rx={62} ry={38} fill="#d8304a" {...P} strokeWidth={8} /><path d={`M${X(400) - 34},${1052 + i * 92} q34,-20 68,0`} fill="none" stroke="#ffb0a8" strokeWidth={8} strokeLinecap="round" /></g>)}
        {[0, 1].map((i) => <ellipse key={i} cx={X(290 + i * 100)} cy={1586} rx={48} ry={38} fill="#8a1a3a" {...P} strokeWidth={8} />)}
        <path d={`M${X(470)},320 Q${X(480)},800 ${X(400)},900 Q${X(270)},930 ${X(w + 130)},${1060 + baja}`} fill="none" stroke={INK} strokeWidth={40 + hincha * 16} strokeLinecap="round" /><path d={`M${X(470)},320 Q${X(480)},800 ${X(400)},900 Q${X(270)},930 ${X(w + 130)},${1060 + baja}`} fill="none" stroke="#5a5ae0" strokeWidth={26 + hincha * 16} strokeLinecap="round" />
        <path d={`M${X(470)},320 Q${X(480)},800 ${X(400)},900 Q${X(270)},930 ${X(w + 130)},${1060 + baja}`} fill="none" stroke="#b8c0ff" strokeWidth={9} strokeDasharray="20 34" strokeDashoffset={-f * 6 * flujo} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2800} fill="#4a0f2c" />{[-1, 1].map(lado)}
      {[-1, 1].map((g) => <Cojincito key={g} x={540 + g * (150 + hincha * 14)} y={1130 + baja + Math.sin(f / 8 + g) * 4} s={0.74} r={g * 3} hincha={hincha} ojos={ojos} boca={boca} mira={[-g * 0.5, 0]} seed={g} />)}
    </g>
  );
};

/** Taza vista desde arriba: asiento con su hoyo. children van dentro del hoyo; (x,y) = centro del hoyo */
export const Asiento: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={14} cy={40} rx={410} ry={510} fill="#000" opacity={0.3} />
      <rect x={-330} y={-720} width={660} height={300} rx={50} fill="url(#tr-ce)" {...P} strokeWidth={13} /><circle cx={0} cy={-600} r={46} fill="#c8ccd8" {...P} strokeWidth={9} />
      <path d="M0,-500 C300,-500 400,-240 390,40 C376,330 210,500 0,500 C-210,500 -376,330 -390,40 C-400,-240 -300,-500 0,-500 Z" fill="url(#tr-ce)" {...P} strokeWidth={14} />
      <path d="M0,-330 C180,-330 236,-150 230,40 C220,240 130,340 0,340 C-130,340 -220,240 -230,40 C-236,-150 -180,-330 0,-330 Z" fill="#12283e" {...P} strokeWidth={13} /><ellipse cy={90} rx={150} ry={190} fill="#1e5a8a" /><ellipse cy={90} rx={60 + (f % 30) * 3} ry={76 + (f % 30) * 3.6} fill="none" stroke="#8fe0ff" strokeWidth={8} opacity={1 - (f % 30) / 30} />
      <path d="M-320,-160 Q-290,-380 -110,-440" fill="none" stroke="#fff" strokeWidth={28} strokeLinecap="round" /><path d="M330,60 Q310,280 160,410" fill="none" stroke="#8a9ab8" strokeWidth={20} strokeLinecap="round" opacity={0.5} />
      {children}
    </g>
  );
};

/** Manómetro. v 0-1 */
export const Manometro: React.FC<{ x: number; y: number; s?: number; v: number; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, v, ojos = 'normal', boca = 'o' }) => {
  const f = useCurrentFrame(), a = -120 + v * 240 + (v > 0.8 ? Math.sin(f * 2) * 5 : 0);
  const arco = (a0: number, a1: number, c: string) => { const q = (t: number) => `${Math.sin((t * Math.PI) / 180) * 236},${-Math.cos((t * Math.PI) / 180) * 236}`; return <path d={`M${q(a0)} A236,236 0 0 1 ${q(a1)}`} fill="none" stroke={c} strokeWidth={52} />; };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-50} y={280} width={100} height={150} fill="#c8a040" {...P} strokeWidth={10} /><circle r={320} fill="#c8ccd8" {...P} strokeWidth={14} /><circle r={284} fill="#fffaf0" {...P} strokeWidth={9} />{arco(-120, -40, '#5ad04a')}{arco(-40, 40, '#ffd23f')}{arco(40, 120, '#ff3a3a')}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d="M0,-262 L0,-206" stroke={INK} strokeWidth={9} transform={`rotate(${-120 + i * 30})`} />)}
      <Ojitos y={70} sep={66} r={44} tipo={ojos} piel="#fffaf0" /><Boquita y={156} tipo={boca} w={38} /><g transform={`rotate(${a})`}><path d="M-18,20 L0,-214 L18,20 Z" fill="#e8303a" {...P} strokeWidth={8} /></g><circle r={34} fill="#3a3a4a" {...P} strokeWidth={9} /><path d="M-220,-150 Q-160,-236 -60,-262" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

export const CoronaR: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-170,60 L-196,-110 L-96,-30 L0,-160 L96,-30 L196,-110 L170,60 Q0,96 -170,60 Z" fill="url(#tr-or)" {...P} strokeWidth={11} />{[[-196, -114], [0, -166], [196, -114]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={24} fill="#ff4a6a" {...P} strokeWidth={8} />)}{[-90, 0, 90].map((a) => <circle key={a} cx={a} cy={34} r={18} fill={a ? '#4ab8ff' : '#7ed957'} {...P} />)}<path d="M-140,20 L-150,-50" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} /></g>
);

/** Telaraña de esquina; g = -1 crece hacia la izquierda. Con araña */
export const Telarana: React.FC<{ x: number; y: number; s?: number; g?: number; arana?: boolean }> = ({ x, y, s = 1, g = 1, arana = false }) => {
  const f = useCurrentFrame(), h = 260 + Math.sin(f / 12) * 60;
  return <g transform={`translate(${x},${y}) scale(${s * g},${s})`} fill="none" stroke="#fff" strokeLinecap="round" opacity={0.9}>{[0, 22, 45, 68, 90].map((a) => <path key={a} d={`M0,0 L${Math.cos((a * Math.PI) / 180) * 330},${Math.sin((a * Math.PI) / 180) * 330}`} strokeWidth={7} />)}{[90, 170, 250, 320].map((r) => <path key={r} d={[0, 22, 45, 68, 90].map((a, i) => { const p = (k: number, q: number) => `${Math.cos((k * Math.PI) / 180) * q},${Math.sin((k * Math.PI) / 180) * q}`; return i ? `Q${p(a - 11, r * 0.86)} ${p(a, r)}` : `M${p(a, r)}`; }).join(' ')} strokeWidth={6} />)}
    {arana && <g transform="translate(180,0)"><path d={`M0,100 L0,${h}`} strokeWidth={5} /><g transform={`translate(0,${h + 40})`}>{[-1, 1].map((q) => [0, 1, 2].map((i) => <path key={q + '' + i} d={`M${q * 30},${-10 + i * 14} q${q * 40},${-30 + i * 16} ${q * 56},${10 + i * 22}`} stroke={INK} strokeWidth={8} />))}<circle r={46} fill="#5a4a7a" stroke={INK} strokeWidth={8} /><g stroke="none"><Ojitos y={-6} sep={18} r={15} tipo="feliz" piel="#5a4a7a" /></g></g></g>}</g>;
};

/** Puerta del baño con letrero de luna; (x,y) = centro */
export const PuertaB: React.FC<{ x: number; y: number; s?: number; c?: string; abre?: number; children?: React.ReactNode }> = ({ x, y, s = 1, c = '#e8a04a', abre = 0, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-290} y={-530} width={580} height={1080} rx={20} fill={mix(c, '#2a1020', 0.55)} {...P} strokeWidth={12} /><rect x={-250} y={-490} width={500} height={1040} fill="#2a1a3a" />{children}
    <g transform={`translate(-250,0) scale(${1 - abre * 0.75},1)`}><path d={`M0,-490 L500,${-490 + abre * 60} L500,${550 + abre * 60} L0,550 Z`} fill={c} {...P} strokeWidth={11} />{[-420, 60].map((k) => <rect key={k} x={70} y={k} width={360} height={k < 0 ? 410 : 410} rx={24} fill={mix(c, '#000', 0.1)} {...P} strokeWidth={8} />)}<circle cx={440} cy={30} r={32} fill="#ffd23f" {...P} strokeWidth={9} /><path d="M40,-460 L40,520" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.35} /></g></g>
);
