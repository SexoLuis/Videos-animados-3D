/**
 * Toronja (26-dic-2026): Toronja (fruta con cara = metáfora de los senos, nada explícito; `bolita`, `hoyo`, `gota`, `gorro`, `mono`), BrasierCuna (brasier de
 * frente cuyas copas cargan dos toronjas; `cojin` sube a la chica), CorteToronja (corte circular con glándulas, conductos y grasa), Brote (maceta con botón que crece),
 * Bomba (de aire), Copiadora (fotocopiadora con cara), ManoG y PieG (mano y pie grandes de frente), Calcetin, Tienda (de ropa) y Cojin.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Tubo } from './Piezas';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
export const TC = '#ff9a5a', TC2 = '#ff8a9a';

export const DefsT: React.FC = () => (
  <defs>
    <radialGradient id="tr-gr" cx="36%" cy="28%" r="82%"><stop offset="0" stopColor="#fff2a8" /><stop offset="1" stopColor="#f0b42a" /></radialGradient>
    <radialGradient id="tr-gl" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#ffe0ec" /><stop offset="0.6" stopColor="#ff8ab4" /><stop offset="1" stopColor="#c83a72" /></radialGradient>
    <linearGradient id="tr-br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b48aff" /><stop offset="1" stopColor="#6a3ac0" /></linearGradient>
    <linearGradient id="tr-ba" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f09a5a" /><stop offset="1" stopColor="#a04a1e" /></linearGradient>
    <linearGradient id="tr-me" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#c0cade" /><stop offset="1" stopColor="#8290ac" /></linearGradient>
    <filter id="tr-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

export const Toronja: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; seed?: number; bolita?: number; hoyo?: number; gota?: number; acc?: 'gorro' | 'mono' | 'ninguno'; brazos?: 'arriba' | 'abraza' | 'no'; patas?: boolean; sombra?: boolean; bota?: boolean; corre?: boolean }> =
  ({ x, y, s = 1, r = 0, c = TC, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], seed = 0, bolita = 0, hoyo = 0, gota = 0, acc = 'ninguno', brazos = 'no', patas = false, sombra = true, bota = true, corre = false }) => {
    const f = useCurrentFrame(), w = Math.sin(f / 7 + seed * 2), id = 'to' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const pz = corre ? Math.sin(f / 1.6 + seed) * 44 : 0;
    return (
      <g transform={`translate(${x},${y + (bota ? w * 5 : 0)}) rotate(${r}) scale(${s * (1 - w * 0.012)},${s * (1 + w * 0.012)})`}>
        <defs><radialGradient id={id} cx="35%" cy="27%" r="80%"><stop offset="0" stopColor={mix(c, '#fff', 0.55)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={mix(c, '#8a1a3a', 0.5)} /></radialGradient></defs>
        {sombra && <ellipse cx={8} cy={patas ? 236 : 168} rx={140} ry={20} fill="#000" opacity={0.26} />}
        {patas && [-1, 1].map((k) => <g key={k}><Tubo d={`M${k * 50},140 L${k * 54 + k * pz},214`} w={20} c={mix(c, '#7a2a1a', 0.25)} brillo={false} /><ellipse cx={k * 54 + k * pz + 14} cy={224} rx={38} ry={20} fill="#fff" {...P} /></g>)}
        {brazos !== 'no' && [-1, 1].map((k) => <Tubo key={k} d={brazos === 'arriba' ? `M${k * 140},10 Q${k * 210},-20 ${k * (206 + w * 12)},${-110 - w * 12}` : `M${k * 140},20 Q${k * 220},70 ${k * 130},110`} w={22} c={mix(c, '#7a2a1a', 0.2)} />)}
        <circle r={160} fill={`url(#${id})`} {...P} strokeWidth={9} />
        {Array.from({ length: 24 }).map((_, i) => { const a = rnd(i + seed) * 6.28, q = 84 + rnd(i + 7) * 60; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={4.5} fill="#8a2a1a" opacity={0.28} />; })}
        <ellipse cx={-66} cy={-96} rx={44} ry={21} fill="#fff" opacity={0.75} transform="rotate(-34,-66,-96)" />
        <path d="M0,-156 q-4,-22 8,-40" stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M8,-176 Q56,-226 112,-190 Q66,-150 8,-176 Z" fill="#5ac05a" {...P} /><path d="M20,-178 Q60,-192 96,-190" stroke="#2f7a3a" strokeWidth={5} fill="none" />
        {hoyo > 0 && <g transform={`translate(98,-28) scale(${hoyo})`}><ellipse rx={42} ry={36} fill="#a83a3a" opacity={0.55} /><ellipse cx={5} cy={4} rx={26} ry={22} fill="#6a1a2a" opacity={0.7} /><path d="M-40,-14 Q0,-54 42,-10" stroke="#fff" strokeOpacity={0.55} strokeWidth={8} fill="none" strokeLinecap="round" />{[-1, 0, 1].map((k) => <path key={k} d={`M${54 + Math.abs(k) * -6},${k * 28} l22,${k * 9}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}</g>}
        {bolita > 0 && <g transform={`translate(104,-62) scale(${bolita})`}><circle r={35} fill="#e0506a" {...P} strokeWidth={7} /><circle cx={-11} cy={-12} r={9} fill="#fff" opacity={0.8} /></g>}
        {[-1, 1].map((k) => <circle key={k} cx={k * 92} cy={44} r={20} fill="#f0506a" opacity={0.5} />)}
        <Ojitos y={-6} sep={50} r={35} tipo={ojos} mira={mira} piel={c} /><Boquita y={66} tipo={boca} w={34} />
        {gota > 0 && <path d="M0,-34 C16,-10 26,6 26,20 A26,26 0 0 1 -26,20 C-26,6 -16,-10 0,-34 Z" fill="#8adcf8" {...P} transform={`translate(0,${166 + gota * 110}) scale(${Math.min(1.5, 0.7 + gota)})`} />}
        {acc === 'gorro' && <g transform="translate(0,-112)"><path d="M-104,16 Q-90,-84 0,-90 Q90,-84 104,16 Z" fill="#3f7fe0" {...P} strokeWidth={8} /><path d="M40,10 Q150,-6 196,34 Q130,46 34,30 Z" fill="#2a5fb8" {...P} strokeWidth={7} /><circle cy={-90} r={12} fill="#ffd23f" {...P} /></g>}
        {acc === 'mono' && <g transform="translate(-70,-140) rotate(-20)"><path d="M0,0 L-62,-38 L-62,38 Z M0,0 L62,-38 L62,38 Z" fill="#ff4a8a" {...P} strokeWidth={7} /><circle r={17} fill="#ffd23f" {...P} /></g>}
      </g>
    );
  };

export const Cojin: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-120,-34 Q0,-62 120,-34 Q136,0 120,38 Q0,64 -120,38 Q-136,0 -120,-34 Z" fill="#fff4d8" {...P} strokeWidth={8} /><path d="M-94,-16 Q0,-40 94,-16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /><Ojitos y={2} sep={24} r={15} tipo="feliz" /><Boquita y={18} tipo="sonrisa" w={14} /></g>
);

/** Brasier de frente en el que descansan dos toronjas (izquierda grande, derecha chica). cojin 0-1 entra bajo la chica; ancho 0-1 = copa ajustada */
export const BrasierCuna: React.FC<{ x: number; y: number; s?: number; cojin?: number; grande?: number; chica?: number; vacio?: boolean; ojosG?: Ojos; ojosC?: Ojos; bocaC?: BocaP; ganchos?: boolean }> = ({ x, y, s = 1, cojin = 0, grande = 1.08, chica = 0.78, vacio = false, ojosG = 'feliz', ojosC = 'normal', bocaC = 'plana' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-1, 1].map((k) => <g key={k}><Tubo d={`M${k * 250},-10 Q${k * 290},-300 ${k * 210},-640`} w={34} c="#8a5ae0" /><rect x={k * 270 - 30} y={-250} width={60} height={42} rx={10} fill="#ffd23f" {...P} strokeWidth={6} /></g>)}
    <path d="M-440,60 Q0,20 440,60 L440,150 Q0,190 -440,150 Z" fill="#5a2ab0" {...P} strokeWidth={9} />
    {!vacio && <><Toronja x={-206} y={-60} s={grande} sombra={false} bota={false} ojos={ojosG} boca="grande" c={TC2} mira={[0.6, 0]} /><Toronja x={206} y={-10 - cojin * 66 + (1 - chica) * 40} s={chica} sombra={false} bota={false} ojos={ojosC} boca={bocaC} mira={[-0.6, -0.3]} seed={2} /></>}
    {cojin > 0 && <Cojin x={206 + (1 - cojin) * 420} y={78} s={1.1} />}
    {[-1, 1].map((k) => <g key={k}><path d={`M${k * 20},${k < 0 ? 50 : 50} Q${k * 206},${vacio ? -120 : 74} ${k * 404},20 Q${k * 420},220 ${k * 206},236 Q${k * 20},230 ${k * 20},50 Z`} fill="url(#tr-br)" {...P} strokeWidth={10} /><path d={`M${k * 40},${vacio ? 40 : 74} Q${k * 206},${vacio ? -84 : 104} ${k * 384},52`} stroke="#e0ccff" strokeWidth={15} strokeDasharray="4 26" strokeLinecap="round" fill="none" /><path d={`M${k * 70},130 Q${k * 206},${220} ${k * 340},130`} stroke="#fff" strokeOpacity={0.25} strokeWidth={12} fill="none" strokeLinecap="round" /></g>)}
    <g transform="translate(0,72)"><path d="M0,0 L-48,-30 L-48,30 Z M0,0 L48,-30 L48,30 Z" fill="#ff4a8a" {...P} strokeWidth={7} /><circle r={14} fill="#ffd23f" {...P} strokeWidth={5} /></g>
  </g>
);

/** Corte circular: grasa alrededor, racimos de glándulas y conductos que convergen abajo. brilla = qué se ilumina */
export const CorteToronja: React.FC<{ x: number; y: number; s?: number; brilla?: 'glandula' | 'conducto' | 'grasa' | null; caras?: boolean }> = ({ x, y, s = 1, brilla = null, caras = true }) => {
  const f = useCurrentFrame();
  const R: [number, number][] = [[-270, -60], [-190, -230], [0, -300], [190, -230], [270, -60]];
  const at = (k: string) => (brilla && brilla !== k ? 0.55 : 1), pu = 0.6 + 0.4 * Math.sin(f / 4);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={450} fill="#c85a4a" {...P} strokeWidth={14} /><circle r={420} fill="#ffb08a" stroke={INK} strokeWidth={5} /><circle r={396} fill="#ffe08a" {...P} strokeWidth={6} />
      <g opacity={at('grasa')}>{Array.from({ length: 74 }).map((_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.6) / 74) * 366; return <g key={i}><circle cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={41 + Math.sin(f / 9 + i) * 2} fill="url(#tr-gr)" stroke="#b87a1a" strokeWidth={5} /><ellipse cx={Math.cos(a) * q - 12} cy={Math.sin(a) * q - 14} rx={10} ry={6} fill="#fff" opacity={0.8} /></g>; })}{brilla === 'grasa' && Array.from({ length: 74 }).map((_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.6) / 74) * 366; return i % 5 === 1 && q > 200 ? <g key={i} transform={`translate(${Math.cos(a) * q},${Math.sin(a) * q})`}><Ojitos y={2} sep={13} r={9} tipo="feliz" /><Boquita y={14} tipo="sonrisa" w={8} /></g> : null; })}</g>
      {brilla === 'conducto' && R.map(([a, b], i) => <path key={i} d={`M${a},${b} Q${a * 0.5},${b * 0.1 + 80} 0,340`} stroke="#fff27a" strokeWidth={84} fill="none" opacity={0.55 * pu} filter="url(#tr-bl)" />)}
      <g opacity={at('conducto')}>{R.map(([a, b], i) => <g key={i}><Tubo d={`M${a},${b} Q${a * 0.5},${b * 0.1 + 80} ${(i - 2) * 16},350`} w={26} c="#ffd0dc" borde={13} /><path d={`M${a},${b} Q${a * 0.5},${b * 0.1 + 80} ${(i - 2) * 16},350`} stroke="#fff" strokeWidth={10} strokeDasharray="14 30" strokeDashoffset={-f * 3} fill="none" strokeLinecap="round" /></g>)}</g>
      <g opacity={at('glandula')}>{R.map(([a, b], i) => <g key={i} transform={`translate(${a},${b}) scale(${1 + (brilla === 'glandula' ? 0.07 * Math.sin(f / 4 + i) : 0)})`}>{brilla === 'glandula' && <circle r={104} fill="#ff5aa0" opacity={0.7 * pu} filter="url(#tr-bl)" />}{[[0, -46], [-46, -16], [46, -16], [-30, 36], [30, 36], [0, 0]].map(([u, v], k) => <circle key={k} cx={u} cy={v} r={36} fill="url(#tr-gl)" {...P} strokeWidth={5} />)}{caras && <><Ojitos y={-8} sep={22} r={16} tipo={brilla === 'glandula' ? 'normal' : 'feliz'} piel="#ff8ab4" /><Boquita y={20} tipo="sonrisa" w={14} /></>}</g>)}</g>
    </g>
  );
};

/** Maceta con un botón que crece k 0-1.3 */
export const Brote: React.FC<{ x: number; y: number; s?: number; k: number; c?: string; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; seed?: number }> = ({ x, y, s = 1, k, c = TC, ojos = 'cerrados', boca = 'plana', mira, seed = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cy={236} rx={190} ry={26} fill="#000" opacity={0.3} />
    <Tubo d={`M0,30 Q${-20 + seed * 20},${-60 - k * 60} 0,${-120 - k * 150}`} w={22} c="#5ac05a" />{[-1, 1].map((q) => <path key={q} d={`M0,${-30 - k * 30} q${q * 60},-60 ${q * 120},-24 q${-q * 40},56 ${-q * 120},24 Z`} fill="#6ad06a" {...P} />)}
    <Toronja x={0} y={-150 - k * 215} s={0.42 + k * 0.62} c={c} ojos={ojos} boca={boca} mira={mira} sombra={false} bota={false} seed={seed} />
    <path d="M-150,30 L150,30 L112,230 L-112,230 Z" fill="url(#tr-ba)" {...P} strokeWidth={10} /><rect x={-172} y={-6} width={344} height={60} rx={14} fill="url(#tr-ba)" {...P} strokeWidth={10} /><path d="M-150,12 L60,12" stroke="#fff" strokeOpacity={0.5} strokeWidth={11} strokeLinecap="round" />
  </g>
);

/** Bomba de aire de piso; baja 0-1 */
export const Bomba: React.FC<{ x: number; y: number; s?: number; baja: number }> = ({ x, y, s = 1, baja }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-9} y={-330 + baja * 130} width={18} height={250} fill="#c8d0e0" {...P} /><rect x={-90} y={-356 + baja * 130} width={180} height={44} rx={22} fill="#e8303a" {...P} strokeWidth={9} /><rect x={-44} y={-130} width={88} height={330} rx={16} fill="#3f7fe0" {...P} strokeWidth={10} /><path d="M-22,-104 L-22,160" stroke="#fff" strokeOpacity={0.6} strokeWidth={12} strokeLinecap="round" /><rect x={-110} y={196} width={220} height={34} rx={14} fill="#2a3a6a" {...P} strokeWidth={9} /></g>
);

/** Fotocopiadora con cara; luz 0-1 recorre el cristal */
export const Copiadora: React.FC<{ x: number; y: number; s?: number; luz?: number; ojos?: Ojos; boca?: BocaP; children?: React.ReactNode }> = ({ x, y, s = 1, luz = 0, ojos = 'susto', boca = 'o', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cy={430} rx={420} ry={36} fill="#000" opacity={0.3} /><rect x={-340} y={-40} width={680} height={460} rx={30} fill="#dfe6f2" {...P} strokeWidth={12} /><rect x={-340} y={300} width={680} height={120} rx={26} fill="#8a9ac0" {...P} strokeWidth={10} />
    <path d="M-370,-40 L-330,-130 L330,-130 L370,-40 Z" fill="#aab8d4" {...P} strokeWidth={12} /><path d="M-300,-58 L-276,-112 L276,-112 L300,-58 Z" fill="#7ae8ff" {...P} strokeWidth={7} /><path d={`M${-270 + luz * 480},-60 l12,-50 l50,0 l-12,50 Z`} fill="#fff" opacity={0.95} />
    <path d="M-330,-140 L-370,-330 L330,-330 L330,-140 Z" fill="#c8d2e6" {...P} strokeWidth={12} opacity={0.97} />
    <Ojitos y={70} sep={90} r={52} tipo={ojos} piel="#dfe6f2" /><Boquita y={160} tipo={boca} w={50} /><rect x={-230} y={226} width={460} height={34} rx={14} fill={INK} />{[0, 1, 2].map((k) => <circle key={k} cx={230 + k * 34} cy={0} r={12} fill={['#e8303a', '#ffd23f', '#4cc06a'][k]} {...P} strokeWidth={4} />)}{children}
  </g>
);

/** Mano abierta de frente (dedos arriba). izq = pulgar a la derecha */
export const ManoG: React.FC<{ x: number; y: number; s?: number; r?: number; piel?: string; izq?: boolean; una?: string }> = ({ x, y, s = 1, r = 0, piel = '#f0c09a', izq = false, una = '#ff7aa8' }) => {
  const D: [number, number, number, number][] = [[-96, -40, -128, -250], [-34, -70, -44, -330], [32, -70, 42, -316], [92, -40, 120, -226]];
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${izq ? s : -s},${s})`}>
      <path d="M-104,130 L-120,520 L120,520 L104,130 Z" fill="#6ec8ff" {...P} strokeWidth={11} /><rect x={-130} y={190} width={260} height={66} rx={26} fill="#a8e0ff" {...P} strokeWidth={9} />
      <path d="M100,70 Q180,30 226,-60" stroke={INK} strokeWidth={88} strokeLinecap="round" fill="none" />
      {D.map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} L${c},${d}`} stroke={INK} strokeWidth={78} strokeLinecap="round" />)}
      <path d="M-134,-40 Q-140,130 -96,186 L96,186 Q150,100 132,-40 Q0,-110 -134,-40 Z" fill={piel} {...P} strokeWidth={11} />
      <path d="M96,76 Q176,34 224,-58" stroke={piel} strokeWidth={66} strokeLinecap="round" fill="none" />
      {D.map(([a, b, c, d], i) => <g key={i}><path d={`M${a * 0.98},${b + 50} L${c},${d}`} stroke={piel} strokeWidth={57} strokeLinecap="round" /><path d={`M${(a + c) / 2 - 16},${(b + d) / 2} q16,9 32,0`} stroke={mix(piel, '#7a3a1a', 0.45)} strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={c} cy={d - 6} rx={18} ry={23} fill={una} stroke={INK} strokeWidth={4} /></g>)}
      <path d="M40,150 Q56,60 118,40 M-96,60 Q-10,10 90,-10" stroke={mix(piel, '#7a3a1a', 0.4)} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Pie visto desde arriba con dedos */
export const PieG: React.FC<{ x: number; y: number; s?: number; izq?: boolean; piel?: string }> = ({ x, y, s = 1, izq = false, piel = '#f0c09a' }) => (
  <g transform={`translate(${x},${y}) scale(${izq ? -s : s},${s})`}>
    <path d="M-86,-140 Q-110,0 -70,150 Q-60,290 20,296 Q96,290 88,150 Q80,40 124,-100 Q60,-190 -86,-140 Z" fill={piel} {...P} strokeWidth={11} />
    {[[-62, -196, 50], [14, -226, 36], [66, -206, 32], [106, -172, 29], [136, -128, 25]].map(([a, b, q], i) => <g key={i}><ellipse cx={a} cy={b} rx={q} ry={q * 1.25} fill={piel} {...P} strokeWidth={9} /><ellipse cx={a} cy={b - q * 0.55} rx={q * 0.55} ry={q * 0.5} fill="#ff7aa8" stroke={INK} strokeWidth={4} /></g>)}
    <path d="M-60,-100 Q-70,20 -40,120" stroke="#fff" strokeOpacity={0.55} strokeWidth={16} fill="none" strokeLinecap="round" /><g transform="translate(6,60)"><Ojitos sep={30} r={20} tipo="feliz" /><Boquita y={28} tipo="sonrisa" w={18} /></g>
  </g>
);

export const Calcetin: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; c2?: string; dis?: 'rayas' | 'puntos' | 'rombos'; ojos?: Ojos; boca?: BocaP; largo?: number }> = ({ x, y, s = 1, r = 0, c = '#e8303a', c2 = '#fff', dis = 'rayas', ojos = 'normal', boca = 'sonrisa', largo = 1 }) => {
  const id = 'cl' + React.useId().replace(/[^a-zA-Z0-9]/g, ''), h = 250 * largo;
  const d = `M-80,${-h} L80,${-h} L80,40 Q90,80 170,96 Q244,116 230,176 Q222,214 150,214 L-10,210 Q-90,200 -80,90 Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <clipPath id={id}><path d={d} /></clipPath><path d={d} fill={c} {...P} strokeWidth={11} />
      <g clipPath={`url(#${id})`}>{dis === 'rayas' && [0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-120} y={-h + 70 + k * 84} width={420} height={36} fill={c2} />)}{dis === 'puntos' && Array.from({ length: 26 }).map((_, k) => <circle key={k} cx={-60 + (k % 5) * 66} cy={-h + 90 + Math.floor(k / 5) * 82 + (k % 2) * 30} r={18} fill={c2} />)}{dis === 'rombos' && Array.from({ length: 24 }).map((_, k) => <path key={k} d="M0,-40 L30,0 L0,40 L-30,0 Z" fill={c2} transform={`translate(${-70 + (k % 4) * 80},${-h + 100 + Math.floor(k / 4) * 92})`} />)}<path d="M150,60 L300,60 L300,260 L170,260 Z M-120,130 Q-10,130 -10,240 L-120,240 Z" fill={mix(c, '#000', 0.3)} /></g>
      <rect x={-94} y={-h - 26} width={188} height={56} rx={18} fill={c2} {...P} strokeWidth={9} /><circle cy={-h * 0.36} r={76} fill={c} opacity={0.94} /><Ojitos y={-h * 0.4} sep={34} r={26} tipo={ojos} piel={c} /><Boquita y={-h * 0.4 + 48} tipo={boca} w={24} />
    </g>
  );
};

/** Tienda de ropa con percheros y probador */
export const Tienda: React.FC<{ children?: React.ReactNode; piso?: number }> = ({ children, piso = 1480 }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#2f8a8a" />{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-400 + i * 140} y={-300} width={70} height={2600} fill="#fff" opacity={0.07} />)}
    <rect x={-400} y={piso} width={1880} height={900} fill="#d8a878" {...P} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-300 + i * 480},${piso} L${-460 + i * 560},2300`} stroke="#a87848" strokeWidth={7} />)}
    <path d="M-100,560 L1180,560" stroke={INK} strokeWidth={26} /><path d="M-100,560 L1180,560" stroke="url(#tr-me)" strokeWidth={14} /><path d="M-100,554 L1180,554" stroke="#e8eef8" strokeWidth={6} />
    {[['#ff7aa8', 20], ['#ffd23f', 150], ['#6ec8ff', 930], ['#7ed957', 1060]].map(([c, x], i) => <g key={i} transform={`translate(${x},560)`}><path d="M0,0 L0,40 L-70,80 L70,80 L0,40" stroke={INK} strokeWidth={9} fill="none" strokeLinejoin="round" /><path d="M-70,80 L-110,170 L-70,190 L-70,360 L70,360 L70,190 L110,170 L70,80 Q0,120 -70,80 Z" fill={c as string} {...P} strokeWidth={9} /><path d="M-46,200 L-46,330" stroke="#fff" strokeOpacity={0.5} strokeWidth={12} strokeLinecap="round" /></g>)}
    {children}
  </g>
);
