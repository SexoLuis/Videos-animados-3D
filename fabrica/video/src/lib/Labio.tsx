/**
 * Labios resecos (2026-12-28): LabiosP (labios con cara; `seco`, `moja`, `rojo`, `ojos`, `herida`, `pellejo`), CaraLabios (macro de boca y barbilla),
 * LenguaP (lengua mayordomo; `mono`, `charola`, `brazos`, `maleta`), CorteLab (corte de piel; `epi` grosor, `glandula`, `seco`), VientoP (aire seco ladrón),
 * BalsamoP (labial con cara; `spf`), CronoL, FresaL, PerfumeL, ProhibeL, CirculoV (círculo vicioso de 4 pasos), PuertaSalida y Pan.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, pop } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const useId = () => 'lb' + React.useId().replace(/[^a-zA-Z0-9]/g, '');

export const DefsLb: React.FC = () => (
  <defs>
    <linearGradient id="lb-pi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8cfae" /><stop offset="1" stopColor="#dda27a" /></linearGradient>
    <radialGradient id="lb-le" cx="40%" cy="28%" r="80%"><stop offset="0" stopColor="#ffb0ba" /><stop offset="0.55" stopColor="#f0687e" /><stop offset="1" stopColor="#b8344e" /></radialGradient>
    <linearGradient id="lb-me" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#eef4ff" /><stop offset="0.45" stopColor="#b8c4d8" /><stop offset="1" stopColor="#6a7690" /></linearGradient>
    <linearGradient id="lb-ba" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7af0c8" /><stop offset="0.5" stopColor="#34c094" /><stop offset="1" stopColor="#1a7a5e" /></linearGradient>
    <radialGradient id="lb-vi" cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#f4fbff" /><stop offset="0.6" stopColor="#b8d8f4" /><stop offset="1" stopColor="#6a94c8" /></radialGradient>
    <filter id="lb-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

const SUP = 'M-400,0 Q-270,-70 -180,-138 Q-110,-184 0,-128 Q110,-184 180,-138 Q270,-70 400,0 Q220,-22 110,-8 Q0,16 -110,-8 Q-220,-22 -400,0 Z';
const INF = 'M-400,0 Q-220,-4 -110,8 Q0,32 110,8 Q220,-4 400,0 Q290,150 130,200 Q0,232 -130,200 Q-290,150 -400,0 Z';
/** Labios enormes, ~800 de ancho. seco 0-1 agrieta y palidece; moja 0-1 da brillo azul y gotas; rojo 0-1 irritados. abre separa los labios */
export const LabiosP: React.FC<{ x: number; y: number; s?: number; seco?: number; moja?: number; rojo?: number; abre?: number; ojos?: Ojos | 'no'; mira?: [number, number]; herida?: boolean; pellejo?: number; lentes?: boolean; lengua?: number; children?: React.ReactNode }> =
  ({ x, y, s = 1, seco = 0, moja = 0, rojo = 0, abre = 0, ojos = 'normal', mira = [0, 0], herida = false, pellejo = 0, lentes = false, lengua, children }) => {
    const f = useCurrentFrame(), id = useId(), c = mix(mix('#e8607c', '#cf9a92', seco), '#f02a3a', rojo), cl = mix(c, '#fff', 0.35), cs = mix(c, '#3a0818', 0.4), a = abre * 90;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <defs><linearGradient id={id + 'a'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cl} /><stop offset="1" stopColor={cs} /></linearGradient><linearGradient id={id + 'b'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cs} /><stop offset="0.35" stopColor={cl} /><stop offset="1" stopColor={mix(c, '#3a0818', 0.25)} /></linearGradient>
          <clipPath id={id + 's'}><path d={SUP} /></clipPath><clipPath id={id + 'i'}><path d={INF} /></clipPath></defs>
        {rojo > 0 && <ellipse cy={30} rx={450} ry={250} fill="#ff2a2a" opacity={rojo * (0.35 + 0.1 * Math.sin(f / 3))} filter="url(#lb-bl)" />}
        {a > 0 && <path d={`M-380,0 Q0,${-a * 1.1} 380,0 Q0,${a * 1.5} -380,0 Z`} fill="#4a0a20" {...P} strokeWidth={12} />}
        {children}
        {([[INF, 'b', 'i', a * 0.7, 1], [SUP, 'a', 's', -a * 0.5, 0]] as [string, string, string, number, number][]).map(([d, g, k, dy, inf]) => <g key={k}>{!inf && lengua !== undefined && <g transform={`translate(${lengua * 235},${-20 - Math.abs(lengua) * 6}) rotate(${-lengua * 24})`}><path d="M-104,-10 Q-140,150 -70,236 Q0,290 70,236 Q140,150 104,-10 Z" fill="url(#lb-le)" {...P} strokeWidth={13} /><path d="M0,20 Q10,110 0,176" stroke="#b8344e" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-78,70 Q-86,160 -44,210" stroke="#fff" strokeOpacity={0.8} strokeWidth={17} fill="none" strokeLinecap="round" /></g>}<g transform={`translate(0,${dy})`}>
          <path d={d} fill={`url(#${id}${g})`} {...P} strokeWidth={14} />
          <g clipPath={`url(#${id}${k})`}>
            {Array.from({ length: 19 }).map((_, i) => { const q = -360 + i * 40; return <path key={i} d={inf ? `M${q},${4} q${q * 0.05},70 ${-q * 0.12},${120 + rnd(i) * 60}` : `M${q},-4 q${-q * 0.04},-50 ${-q * 0.1},${-70 - rnd(i) * 50}`} stroke={cs} strokeWidth={6 + seco * 5} strokeOpacity={0.35 + seco * 0.35} fill="none" strokeLinecap="round" />; })}
            {seco > 0.25 && Array.from({ length: 7 }).map((_, i) => { const q = -300 + i * 100, u = Math.min(1, (seco - 0.25) * 1.6), h = (inf ? 150 : 100) * u; return <path key={'g' + i} d={`M${q},${inf ? 14 : -10} l${-12},${(inf ? 1 : -1) * h * 0.4} l24,${(inf ? 1 : -1) * h * 0.25} l-16,${(inf ? 1 : -1) * h * 0.35}`} stroke="#7a1428" strokeWidth={13 * u} fill="none" strokeLinejoin="round" strokeLinecap="round" />; })}
            {moja > 0 && <g opacity={moja}><path d={d} fill="#ff9ac0" opacity={0.25} />{Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${-260 + i * 128},${inf ? 66 + rnd(i) * 70 : -56 - rnd(i + 2) * 34}) scale(${0.8 + rnd(i + 4) * 0.5})`}><ellipse rx={26} ry={20} fill="#8adcff" stroke="#3a90c8" strokeWidth={5} /><ellipse cx={-8} cy={-7} rx={9} ry={6} fill="#fff" /></g>)}</g>}
          </g>
          <path d={inf ? 'M-190,96 Q-60,140 90,118' : 'M-250,-62 Q-180,-116 -110,-128'} stroke="#fff" strokeWidth={26 - seco * 14} strokeOpacity={0.75 - seco * 0.45} fill="none" strokeLinecap="round" />
          {seco > 0.4 && Array.from({ length: 5 }).map((_, i) => { const q = -270 + i * 128 + inf * 34, w = (seco - 0.4) * 1.6; return <path key={'p' + i} transform={`translate(${q},${inf ? 92 + (i % 2) * 40 : -62 - (i % 2) * 24}) rotate(${-20 + rnd(i) * 40}) scale(${w})`} d="M-34,0 Q-8,-30 34,-16 Q20,6 30,22 Q-6,12 -34,0 Z" fill="#fff2e4" {...P} strokeWidth={7} />; })}
        </g></g>)}
        {herida && <g transform={`translate(180,${84 + a * 0.7}) rotate(-12)`}><path d="M-70,0 Q0,-46 70,0 Q0,46 -70,0 Z" fill="#8a0a1c" {...P} strokeWidth={11} /><path d="M-40,2 Q0,-16 40,2" stroke="#ff5a6a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
        {pellejo > 0 && <g transform={`translate(-150,${88 + a * 0.7}) rotate(${-pellejo * 26 + Math.sin(f / 3) * 4})`}><path d={`M-20,10 Q30,${-60 * pellejo} 110,${-96 * pellejo} Q92,${-30 * pellejo} 60,24 Z`} fill="#fff2e4" {...P} strokeWidth={10} /></g>}
        {ojos !== 'no' && <g transform={`translate(0,${-196 - a * 0.5})`}>{lentes ? <g><path d="M-150,-52 L-14,-52 L-20,20 Q-80,60 -138,14 Z M150,-52 L14,-52 L20,20 Q80,60 138,14 Z" fill="#1d1420" {...P} strokeWidth={11} /><path d="M-30,-40 L30,-40" stroke={INK} strokeWidth={16} /><path d="M-124,-34 L-84,-34 M40,-34 L80,-34" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g> : ojos === 'sueño' ? [-1, 1].map((g) => <g key={g} transform={`translate(${g * 84},0)`}><ellipse rx={58} ry={62} fill="#fff" {...P} strokeWidth={9} /><circle cx={mira[0] * 16} cy={18} r={24} fill={INK} /><path d="M-58,0 A58,62 0 0 1 58,0 Z" fill={cl} {...P} strokeWidth={9} /></g>) : <Ojitos sep={84} r={62} tipo={ojos} mira={mira} piel="#f0c09a" />}</g>}
      </g>
    );
  };

/** Macro de la cara de Ximena de la nariz a la barbilla: fondo de piel con pecas; children = los labios */
export const CaraLabios: React.FC<{ children?: React.ReactNode; fria?: number }> = ({ children, fria = 0 }) => (
  <g><rect x={-500} y={-500} width={2080} height={2900} fill="url(#lb-pi)" /><rect x={-500} y={-500} width={2080} height={2900} fill="#7ab0f0" opacity={fria * 0.25} />
    <ellipse cx={540} cy={560} rx={170} ry={190} fill="#fff" opacity={0.18} filter="url(#lb-bl)" /><path d="M372,590 Q330,680 408,704 Q470,690 540,734 Q610,690 672,704 Q750,680 708,590" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" /><ellipse cx={455} cy={690} rx={40} ry={20} fill="#6a2a20" /><ellipse cx={625} cy={690} rx={40} ry={20} fill="#6a2a20" />
    <path d="M500,756 Q490,820 506,868 M580,756 Q590,820 574,868" stroke="#c8906a" strokeWidth={14} fill="none" strokeLinecap="round" />
    <ellipse cx={60} cy={860} rx={190} ry={150} fill="#f5857f" opacity={0.35} filter="url(#lb-bl)" /><ellipse cx={1020} cy={860} rx={190} ry={150} fill="#f5857f" opacity={0.35} filter="url(#lb-bl)" />
    {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={(i % 2 ? 860 : 30) + rnd(i) * 200} cy={680 + rnd(i + 5) * 260} r={9 + rnd(i + 2) * 6} fill="#c07a50" opacity={0.7} />)}
    <path d="M330,1530 Q540,1640 750,1530" stroke="#c8906a" strokeWidth={18} fill="none" strokeLinecap="round" />{children}</g>
);

/** Lengua personaje, ~340×620, origen al centro. acc: moño de mayordomo; charola con vaso */
export const LenguaP: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; mono?: boolean; charola?: boolean; brazos?: 'saluda' | 'jarras' | 'arriba' | 'no'; maleta?: boolean; patas?: boolean }> =
  ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'grande', mira = [0, 0], mono = true, charola = false, brazos = 'jarras', maleta = false, patas = true }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 5) * 0.03;
    const A: Record<string, [number, number, number, number][]> = { jarras: [[-160, 60, -280, 130], [160, 60, 280, 130]], saluda: [[-160, 60, -270, 190], [160, 40, 290, -120 + Math.sin(f / 3) * 24]], arriba: [[-160, 40, -290, -150], [160, 40, 290, -150]], no: [] };
    const br = charola ? [[-160, 60, -290, -20], [160, 60, 270, 180]] : maleta ? [[-160, 60, -260, 200], [160, 60, 270, 210]] : A[brazos];
    const B = (d: string, k: string) => <g key={k}><path d={d} stroke={INK} strokeWidth={58} strokeLinecap="round" fill="none" /><path d={d} stroke="#f0687e" strokeWidth={34} strokeLinecap="round" fill="none" /></g>;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * (1 - w)},${s * (1 + w)})`}>
        {patas && <g><ellipse cy={410} rx={190} ry={26} fill="#000" opacity={0.3} />{[-1, 1].map((g) => <g key={g}>{B(`M${g * 70},270 L${g * 76},380`, 'p' + g)}<ellipse cx={g * 92} cy={392} rx={58} ry={28} fill="#1d1420" {...P} strokeWidth={9} /></g>)}</g>}
        {br.map(([a, b, c, d], i) => B(`M${a},${b} Q${(a + c) / 2},${Math.max(b, d) + 30} ${c},${d}`, 'b' + i))}
        <path d="M-180,240 Q-214,-60 -170,-220 Q-120,-330 0,-330 Q120,-330 170,-220 Q214,-60 180,240 Q170,310 0,310 Q-170,310 -180,240 Z" fill="url(#lb-le)" {...P} strokeWidth={13} />
        <path d="M0,-270 Q14,-200 0,-150" stroke="#b8344e" strokeWidth={13} fill="none" strokeLinecap="round" />{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={-140 + rnd(i) * 280} cy={i < 12 ? -280 + rnd(i + 4) * 90 : 150 + rnd(i + 4) * 130} r={9} fill="#ffc4cc" opacity={0.8} />)}
        <path d="M-140,-130 Q-138,-250 -70,-284" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.75} />
        <Ojitos y={-90} sep={66} r={50} tipo={ojos} mira={mira} piel="#f0687e" /><Boquita y={6} tipo={boca} w={50} />{[-1, 1].map((g) => <circle key={g} cx={g * 130} cy={-20} r={24} fill="#ff4a6a" opacity={0.5} />)}
        {mono && <g transform="translate(0,120)"><path d="M0,0 L-92,-52 L-92,52 Z M0,0 L92,-52 L92,52 Z" fill="#1d1420" {...P} strokeWidth={9} /><circle r={24} fill="#3a2a44" {...P} strokeWidth={8} /></g>}
        {charola && <g transform={`translate(-310,${-52 + Math.sin(f / 5) * 6})`}><ellipse rx={160} ry={28} fill="url(#lb-me)" {...P} strokeWidth={11} /><path d="M-58,-160 L58,-160 L44,-14 L-44,-14 Z" fill="#dff6ff" fillOpacity={0.7} {...P} strokeWidth={10} /><path d="M-52,-104 L52,-104 L42,-18 L-42,-18 Z" fill="#5ac4f8" /><path d="M-34,-140 L-28,-40" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
        {maleta && <g transform="translate(290,300)"><path d="M-36,-72 L-36,-104 L36,-104 L36,-72" fill="none" stroke={INK} strokeWidth={18} /><rect x={-96} y={-76} width={192} height={150} rx={22} fill="#e89a3a" {...P} strokeWidth={12} /><path d="M-50,-74 L-50,72 M50,-74 L50,72" stroke="#8a4a14" strokeWidth={14} /></g>}
      </g>
    );
  };

/** Corte de piel en una franja [x0, x0+w], superficie en y=S. epi = grosor de la epidermis; glandula sebácea opcional; seco agrieta la capa de arriba */
export const CorteLab: React.FC<{ x0?: number; w?: number; S?: number; epi?: number; glandula?: boolean; seco?: number; color?: string; cara?: Ojos; rojo?: number }> = ({ x0 = -60, w = 1200, S = 900, epi = 200, glandula = false, seco = 0, color = '#f4b48a', cara, rojo = 0 }) => {
  const f = useCurrentFrame(), id = useId(), n = Math.ceil(w / 92), filas = Math.max(1, Math.round(epi / 62));
  return (
    <g><clipPath id={id}><rect x={x0} y={300} width={w} height={2000} /></clipPath><g clipPath={`url(#${id})`}>
      <rect x={x0} y={S + epi} width={w} height={1400} fill={mix('#e87a86', '#e02a3a', rojo)} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${x0 - 20},${S + epi + 60 + i * 84} q${w / 4},${i % 2 ? 50 : -50} ${w / 2 + 20},0 t${w / 2 + 40},0`} stroke="#ffb4ba" strokeOpacity={0.55} strokeWidth={13} fill="none" />)}
      <path d={`M${x0 - 20},${S + epi + 590} ${Array.from({ length: n }).map((_, i) => `q46,${i % 2 ? 90 : -230} 92,0`).join(' ')}`} stroke={INK} strokeWidth={48} fill="none" /><path d={`M${x0 - 20},${S + epi + 590} ${Array.from({ length: n }).map((_, i) => `q46,${i % 2 ? 90 : -230} 92,0`).join(' ')}`} stroke="#d8203a" strokeWidth={30} fill="none" /><path d={`M${x0 - 20},${S + epi + 590} ${Array.from({ length: n }).map((_, i) => `q46,${i % 2 ? 90 : -230} 92,0`).join(' ')}`} stroke="#ff9aa4" strokeWidth={8} strokeDasharray="24 40" strokeDashoffset={-f * 4} fill="none" />
      <path d={`M${x0 - 20},${S} L${x0 + w + 20},${S} L${x0 + w + 20},${S + epi} ${Array.from({ length: n + 1 }).map(() => `q-23,${Math.min(46, epi * 0.4)} -46,0 q-23,${-Math.min(30, epi * 0.3)} -46,0`).join(' ')} Z`} fill={mix(color, '#f04a4a', rojo * 0.7)} {...P} strokeWidth={13} />
      {Array.from({ length: filas }).map((_, r) => Array.from({ length: n + 1 }).map((__, c) => <g key={r + '-' + c} transform={`translate(${x0 + c * 92 + (r % 2) * 46},${S + 34 + r * 60})`}><ellipse rx={40} ry={24} fill={mix(color, '#fff', 0.4 - r * 0.07)} stroke="#a8583a" strokeWidth={6} /><circle r={9} fill="#a8583a" /></g>))}
      {seco > 0 && Array.from({ length: n }).map((_, i) => <path key={'s' + i} d={`M${x0 + 40 + i * 92},${S - 6} l${-10},${30 * seco} l20,${24 * seco} l-12,${40 * seco}`} stroke="#7a1428" strokeWidth={13 * seco} fill="none" strokeLinejoin="round" />)}
      {glandula && <g transform={`translate(${x0 + w * 0.5},${S})`}><path d="M-26,-6 L-20,520 Q0,580 20,520 L26,-6 Z" fill="#c87a5a" {...P} strokeWidth={10} /><path d="M-8,510 L0,-190" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M-8,510 L0,-190" stroke="#7a3a1a" strokeWidth={12} strokeLinecap="round" />
        <g transform={`translate(110,300) scale(${1 + 0.05 * Math.sin(f / 5)})`}><path d="M-96,-60 L-60,-20" stroke={INK} strokeWidth={44} /><ellipse rx={108} ry={122} fill="#ffe27a" opacity={0.5} filter="url(#lb-bl)" />{[[-40, -50], [36, -58], [58, 16], [-50, 30], [6, 66], [0, 0]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={50} fill={i % 2 ? '#ffd45a' : '#ffc23a'} {...P} strokeWidth={9} />)}<Ojitos y={-8} sep={36} r={28} tipo="feliz" piel="#ffd45a" /><Boquita y={38} tipo="grande" w={26} /></g>
        {[0, 1, 2].map((i) => { const p = ((f / 34 + i / 3) % 1); return <circle key={i} cx={14} cy={240 - p * 250} r={16} fill="#ffe27a" {...P} strokeWidth={6} />; })}</g>}
      {cara && <g transform={`translate(${x0 + w / 2},${S + epi + 230})`}><Ojitos sep={64} r={50} tipo={cara} piel="#e87a86" /><Boquita y={82} tipo={cara === 'feliz' ? 'grande' : 'triste'} w={40} /></g>}
    </g></g>
  );
};

/** Aire seco: nube con cara de ladrón; sopla o jala. dir -1 mira a la izquierda */
export const VientoP: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; ojos?: Ojos; antifaz?: boolean }> = ({ x, y, s = 1, dir = -1, ojos = 'enojo', antifaz = true }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y + Math.sin(f / 7) * 12}) scale(${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${dir * 230},${40 + i * 62} q${dir * 90},${i % 2 ? 40 : -40} ${dir * 180},0 t${dir * 180},0`} stroke="#eaf6ff" strokeWidth={22} strokeOpacity={0.85} fill="none" strokeLinecap="round" strokeDasharray="120 60" strokeDashoffset={-f * 16} />)}
    <path d="M-230,110 Q-320,60 -250,-20 Q-270,-130 -150,-130 Q-100,-230 20,-190 Q130,-240 180,-130 Q290,-120 260,-10 Q330,70 230,120 Q180,190 80,150 Q0,200 -80,150 Q-180,190 -230,110 Z" fill="url(#lb-vi)" {...P} strokeWidth={14} /><path d="M-190,-70 Q-160,-110 -120,-108" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" />
    {antifaz && <path d="M-176,-40 Q-90,-84 0,-46 Q90,-84 176,-40 Q170,56 84,48 Q30,40 0,8 Q-30,40 -84,48 Q-170,56 -176,-40 Z" fill="#241a34" {...P} strokeWidth={9} />}
    <Ojitos y={-6} sep={78} r={42} tipo={ojos} mira={[dir, 0.3]} piel="#241a34" /><ellipse cx={dir * 40} cy={92} rx={34 + Math.sin(f / 2) * 4} ry={30} fill="#3a1a44" {...P} strokeWidth={10} /></g>;
};

/** Bálsamo labial con cara. spf pinta «FPS 30» */
export const BalsamoP: React.FC<{ x: number; y: number; s?: number; r?: number; spf?: boolean; ojos?: Ojos; brazos?: boolean }> = ({ x, y, s = 1, r = 0, spf = false, ojos = 'feliz', brazos = true }) => {
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 5)) * 30;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={330} rx={190} ry={26} fill="#000" opacity={0.3} />
    {brazos && [-1, 1].map((g) => { const d = `M${g * 130},60 Q${g * 220},60 ${g * 250},${-50 - b}`; return <g key={g}><path d={d} stroke={INK} strokeWidth={50} fill="none" strokeLinecap="round" /><path d={d} stroke="#34c094" strokeWidth={28} fill="none" strokeLinecap="round" /></g>; })}
    <path d="M-106,-110 L-106,-250 Q-60,-330 106,-300 L106,-110 Z" fill="#fff4dc" {...P} strokeWidth={13} /><path d="M-76,-140 L-76,-240" stroke="#fff" strokeWidth={20} strokeLinecap="round" /><rect x={-124} y={-130} width={248} height={54} rx={14} fill="url(#lb-me)" {...P} strokeWidth={12} /><rect x={-144} y={-80} width={288} height={400} rx={36} fill="url(#lb-ba)" {...P} strokeWidth={14} /><path d="M-108,-30 L-108,270" stroke="#fff" strokeOpacity={0.6} strokeWidth={20} strokeLinecap="round" />
    <Ojitos y={40} sep={56} r={44} tipo={ojos} piel="#34c094" /><Boquita y={114} tipo="grande" w={42} />
    {spf && <g transform="translate(0,222)"><rect x={-126} y={-52} width={252} height={98} rx={24} fill="#ffd23f" {...P} strokeWidth={10} /><text y={22} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={60} fill={INK}>FPS 30</text></g>}</g>;
};

export const CronoL: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-42} y={-352} width={84} height={80} rx={18} fill="#e8453a" {...P} strokeWidth={12} /><circle r={280} fill="url(#lb-me)" {...P} strokeWidth={16} /><circle r={226} fill="#fffaf0" {...P} strokeWidth={11} /><path d={`M0,0 L0,-212 A212,212 0 ${t > 0.5 ? 1 : 0} 1 ${Math.sin(t * 6.28) * 212},${-Math.cos(t * 6.28) * 212} Z`} fill="#ff9a8a" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0,-206 L0,-176" stroke={INK} strokeWidth={13} transform={`rotate(${i * 30})`} strokeLinecap="round" />)}<Ojitos y={-40} sep={64} r={44} tipo="susto" /><Boquita y={70} tipo="o" w={50} /><path d="M0,0 L0,-180" stroke="#e8303a" strokeWidth={18} strokeLinecap="round" transform={`rotate(${t * 360})`} /><circle r={22} fill={INK} /></g>;
export const FresaL: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,160 Q-150,60 -140,-50 Q-120,-120 0,-96 Q120,-120 140,-50 Q150,60 0,160 Z" fill="#f03a4a" {...P} strokeWidth={12} />{[[-70, -40], [0, -50], [70, -40], [-50, 70], [50, 70], [0, 110]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={7} ry={12} fill="#ffe27a" />)}<path d="M0,-92 L-90,-130 L-40,-134 L-20,-186 L10,-140 L70,-160 L50,-124 L96,-104 Z" fill="#4cba4a" {...P} strokeWidth={10} /><Ojitos y={0} sep={42} r={30} tipo="feliz" piel="#f03a4a" /><Boquita y={42} tipo="sonrisa" w={26} /></g>;
export const PerfumeL: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-44} y={-170} width={88} height={70} rx={12} fill="#ffd23f" {...P} strokeWidth={11} />{[0, 1, 2, 3].map((i) => { const p = (f / 26 + i / 4) % 1; return <circle key={i} cx={60 + p * 130} cy={-140 - Math.sin(i * 2) * 50 * p} r={10 + p * 14} fill="#ffc4f0" opacity={1 - p} />; })}<rect x={-130} y={-100} width={260} height={250} rx={46} fill="#c88af4" {...P} strokeWidth={12} /><path d="M-94,-50 L-94,90" stroke="#fff" strokeOpacity={0.7} strokeWidth={18} strokeLinecap="round" /><Ojitos y={0} sep={48} r={34} tipo="feliz" piel="#c88af4" /><Boquita y={60} tipo="sonrisa" w={30} /></g>; };
export const ProhibeL: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><circle r={190} fill="none" stroke={INK} strokeWidth={62} /><path d="M-134,-134 L134,134" stroke={INK} strokeWidth={62} /><circle r={190} fill="none" stroke="#f02a3a" strokeWidth={38} /><path d="M-134,-134 L134,134" stroke="#f02a3a" strokeWidth={38} /></g>;
export const PanL: React.FC<{ x: number; y: number; s?: number; parte?: number }> = ({ x, y, s = 1, parte = 0 }) => <g transform={`translate(${x},${y}) scale(${s})`}>{[-1, 1].map((g) => <g key={g} transform={`translate(${g * parte * 110},0) rotate(${g * parte * 14})`}><path d={`M0,-150 Q${g * 230},-190 ${g * 230},-60 Q${g * 220},-20 ${g * 200},0 L${g * 200},170 L0,170 L${g * 22},90 L0,20 L${g * 20},-60 Z`} fill="#c87a34" {...P} strokeWidth={13} /><path d={`M${g * 4},-116 Q${g * 196},-150 ${g * 194},-60 Q${g * 180},-30 ${g * 166},-10 L${g * 166},138 L${g * 8},138 L${g * 34},84 L${g * 12},20 L${g * 32},-60 Z`} fill="#ffe0a0" />{g < 0 ? <g><circle cx={-92} cy={-40} r={34} fill="#fff" {...P} strokeWidth={8} /><circle cx={-86} cy={-36} r={13} fill={INK} /></g> : <g><circle cx={96} cy={-40} r={34} fill="#fff" {...P} strokeWidth={8} /><circle cx={90} cy={-36} r={13} fill={INK} /></g>}</g>)}</g>;
/** Círculo vicioso: 4 pasos con flechas que giran. t = fotograma local para que aparezcan */
export const CirculoV: React.FC<{ x: number; y: number; R?: number; t: number; iconos: React.ReactNode[] }> = ({ x, y, R = 330, t, iconos }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y})`}><g opacity={0.8 + 0.2 * Math.sin(f / 5)}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${i * 90 + 27})`}><path d={`M0,${-R} A${R},${R} 0 0 1 ${Math.sin(0.5) * R},${-Math.cos(0.5) * R}`} stroke={INK} strokeWidth={58} fill="none" /><path d={`M0,${-R} A${R},${R} 0 0 1 ${Math.sin(0.5) * R},${-Math.cos(0.5) * R}`} stroke="#ffd23f" strokeWidth={34} fill="none" /><path d="M0,-62 L76,0 L0,62 Z" fill="#ffd23f" {...P} strokeWidth={12} transform={`translate(${Math.sin(0.5) * R},${-Math.cos(0.5) * R}) rotate(29)`} /></g>)}</g>{iconos.map((ic, i) => { const a = i * Math.PI / 2; return <g key={i} transform={`translate(${Math.sin(a) * R},${-Math.cos(a) * R}) scale(${pop(t, 2 + i * 7)})`}><circle r={150} fill={['#fff0d8', '#dff4ff', '#e4e0ff', '#ffe0e0'][i]} {...P} strokeWidth={13} />{ic}</g>; })}</g>; };
export const PuertaSalida: React.FC<{ x: number; y: number; s?: number; abre?: number }> = ({ x, y, s = 1, abre = 0 }) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-210} y={-720} width={420} height={730} rx={18} fill="#6a4a3a" {...P} strokeWidth={15} /><rect x={-170} y={-680} width={340} height={690} fill="#fff6b0" /><path d={`M-170,-680 L${170 - abre * 230},${-680 + abre * 40} L${170 - abre * 230},${10 + abre * 50} L-170,10 Z`} fill="#34a874" {...P} strokeWidth={13} /><circle cx={130 - abre * 220} cy={-320} r={20} fill="#ffd23f" {...P} strokeWidth={8} /><g transform="translate(0,-800)"><rect x={-170} y={-62} width={340} height={112} rx={24} fill="#1fae5a" {...P} strokeWidth={12} /><path d="M-60,-6 L50,-6 M14,-40 L56,-6 L14,30" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>;
