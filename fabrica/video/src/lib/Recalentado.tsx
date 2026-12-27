/**
 * Recalentado (27-dic-2026, almidón resistente): ArrozP, PapaP y PastaP (comida con cara; `frio` 0-1 pone escarcha), Nudo (almidón apretado = personaje; `suelto`, `lentes`), CadenaG (cadenas de glucosa que se
 * ordenan con `k`), EnzimaT (enzima-tijera), MicroO (microondas), Topper, Barritas (3.1 g vs 4.3 g), PanzaG (barriga-globo) y DefsRe.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type C = { x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; mira?: [number, number]; frio?: number };

export const DefsRe: React.FC = () => (
  <defs>
    <radialGradient id="re-pa" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#f4cc8a" /><stop offset="0.55" stopColor="#d09a52" /><stop offset="1" stopColor="#8a5a2a" /></radialGradient>
    <linearGradient id="re-pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5ac8e8" /><stop offset="1" stopColor="#1f6ab0" /></linearGradient>
    <linearGradient id="re-pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a6a" /><stop offset="1" stopColor="#c0303a" /></linearGradient>
    <radialGradient id="re-gl" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.55" stopColor="#ffd86a" /><stop offset="1" stopColor="#e0962a" /></radialGradient>
    <linearGradient id="re-me" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c4cede" /><stop offset="1" stopColor="#7a88a4" /></linearGradient>
    <filter id="re-bl" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);

const Escarcha: React.FC<{ k: number; r: number }> = ({ k, r }) => <g opacity={k}>{Array.from({ length: 7 }).map((_, i) => { const a = -2.9 + i * 0.44; return <g key={i} transform={`translate(${Math.cos(a) * r},${Math.sin(a) * r * 0.8}) scale(${0.7 + rnd(i) * 0.5})`}>{[0, 60, 120].map((q) => <path key={q} d="M0,-36 L0,36 M-13,-26 L0,-14 L13,-26 M-13,26 L0,14 L13,26" stroke={INK} strokeWidth={17} strokeLinecap="round" transform={`rotate(${q})`} />)}{[0, 60, 120].map((q) => <path key={q} d="M0,-36 L0,36 M-13,-26 L0,-14 L13,-26 M-13,26 L0,14 L13,26" stroke="#e8faff" strokeWidth={8} strokeLinecap="round" transform={`rotate(${q})`} />)}</g>; })}</g>;

/** Tazón de arroz */
export const ArrozP: React.FC<C> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], frio = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={196} rx={180} ry={24} fill="#000" opacity={0.3} /><path d="M-206,-10 Q-190,-190 -30,-206 Q180,-206 206,-10 Z" fill={mix('#fffaf0', '#d4ecff', frio)} {...P} strokeWidth={12} />
    {Array.from({ length: 30 }).map((_, i) => { const a = 3.3 + rnd(i) * 2.8, q = 40 + rnd(i + 9) * 120; return <ellipse key={i} cx={Math.cos(a) * q} cy={-12 + Math.sin(a) * q} rx={23} ry={10} fill="#fff" stroke="#c8b898" strokeWidth={5} transform={`rotate(${rnd(i + 3) * 180},${Math.cos(a) * q},${-12 + Math.sin(a) * q})`} />; })}{[[-70, -120, '#ff8a3a'], [60, -140, '#6ac04a'], [100, -60, '#ff8a3a'], [-120, -50, '#6ac04a']].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={15} fill={c as string} {...P} strokeWidth={6} />)}
    <path d="M-226,-14 L226,-14 Q214,170 80,194 L-80,194 Q-214,170 -226,-14 Z" fill="url(#re-pl)" {...P} strokeWidth={13} /><path d="M-190,20 Q-176,110 -110,150" stroke="#fff" strokeOpacity={0.7} strokeWidth={17} fill="none" strokeLinecap="round" /><Ojitos y={62} sep={58} r={40} tipo={ojos} mira={mira} piel="#3f9ad0" /><Boquita y={130} tipo={boca} w={36} />{frio > 0 && <Escarcha k={frio} r={215} />}</g>
);

export const PapaP: React.FC<C> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], frio = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={206} rx={170} ry={24} fill="#000" opacity={0.3} /><path d="M-60,-200 C70,-240 200,-150 206,-10 C212,130 120,206 -10,204 C-150,204 -214,120 -206,0 C-200,-110 -150,-174 -60,-200 Z" fill="url(#re-pa)" {...P} strokeWidth={13} />{frio > 0 && <path d="M-60,-200 C70,-240 200,-150 206,-10 C212,130 120,206 -10,204 C-150,204 -214,120 -206,0 C-200,-110 -150,-174 -60,-200 Z" fill="#8ad0ff" opacity={frio * 0.45} />}
    {[[-130, -90], [90, -150], [150, 60], [-90, 150], [60, 160], [-10, -160]].map(([a, b], i) => <path key={i} d={`M${a - 17},${b} q17,14 34,0`} stroke="#6a4018" strokeWidth={9} fill="none" strokeLinecap="round" />)}<path d="M-160,-40 Q-146,-120 -80,-156" stroke="#fff" strokeOpacity={0.75} strokeWidth={19} fill="none" strokeLinecap="round" /><Ojitos y={-6} sep={66} r={46} tipo={ojos} mira={mira} piel="#d09a52" /><Boquita y={78} tipo={boca} w={42} />{frio > 0 && <Escarcha k={frio} r={210} />}</g>
);

/** Plato hondo de espagueti con albóndiga */
export const PastaP: React.FC<C> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], frio = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><ellipse cy={196} rx={190} ry={24} fill="#000" opacity={0.3} /><path d="M-200,10 Q-210,-120 -110,-150 Q0,-200 110,-150 Q210,-120 200,10 Z" fill={INK} stroke={INK} strokeWidth={22} strokeLinejoin="round" /><path d="M-200,10 Q-210,-120 -110,-150 Q0,-200 110,-150 Q210,-120 200,10 Z" fill={mix('#ffd86a', '#b8dcf0', frio * 0.6)} />
    {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-180 + i * 30},0 q${40 + i * 3},${-90 - (i % 3) * 40} ${80 - i * 12},${-20 - (i % 4) * 20} q-50,30 10,${70 + (i % 3) * 10}`} fill="none" stroke={i % 2 ? '#c8901a' : '#fff0b0'} strokeWidth={9} strokeLinecap="round" />)}<path d="M-110,-110 Q0,-190 110,-110 Q80,-50 0,-60 Q-80,-50 -110,-110 Z" fill="#e8402a" {...P} strokeWidth={9} /><circle cy={-156} r={52} fill="#8a4a2a" {...P} strokeWidth={10} /><path d={`M-26,-172 q12,-20 30,-20`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7 + 0.1 * Math.sin(f / 6)} />
    <path d="M-236,-6 L236,-6 Q220,150 90,194 L-90,194 Q-220,150 -236,-6 Z" fill="url(#re-pr)" {...P} strokeWidth={13} /><path d="M-198,26 Q-180,110 -116,150" stroke="#fff" strokeOpacity={0.7} strokeWidth={17} fill="none" strokeLinecap="round" /><Ojitos y={62} sep={58} r={40} tipo={ojos} mira={mira} piel="#e05a4a" /><Boquita y={130} tipo={boca} w={36} />{frio > 0 && <Escarcha k={frio} r={220} />}</g>;
};

const Hex: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M46,0 L23,40 L-23,40 L-46,0 L-23,-40 L23,-40 Z" fill="url(#re-gl)" {...P} strokeWidth={9} /><path d="M-28,-6 L-14,-27 L10,-27" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;

/** Cadenas de glucosa: k=0 onduladas y sueltas, k=1 rectas, juntas y con puentes */
export const CadenaG: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame(), N = 10, F = 5;
  const pt = (r: number, i: number): [number, number] => { const sep = 215 - 90 * k; return [90 + i * 100 + (1 - k) * Math.sin(r * 2 + f / 16) * 40, 1060 + (r - 2) * sep + (1 - k) * Math.sin(i * 0.9 + r * 1.7 + f / 9) * 78]; };
  return <g>{k > 0.5 && <rect x={0} y={760} width={1080} height={600} rx={130} fill="#8ae8ff" opacity={(k - 0.5) * 0.7} filter="url(#re-bl)" />}{k > 0.4 && Array.from({ length: F - 1 }).map((_, r) => Array.from({ length: N }).map((_, i) => { const [a, b] = pt(r, i), [c, d] = pt(r + 1, i); return <path key={r + '-' + i} d={`M${a},${b} L${c},${d}`} stroke="#fff" strokeWidth={11} strokeDasharray="12 12" opacity={(k - 0.4) / 0.6} />; }))}
    {Array.from({ length: F }).map((_, r) => { const d = Array.from({ length: N }).map((_, i) => pt(r, i).join(',')).join(' L'); return <g key={r}><path d={`M${d}`} stroke={INK} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d={`M${d}`} stroke="#ff9a4a" strokeWidth={17} fill="none" strokeLinejoin="round" />{Array.from({ length: N }).map((_, i) => { const [a, b] = pt(r, i); return <Hex key={i} x={a} y={b} r={(1 - k) * (i * 23 + f)} />; })}</g>; })}</g>;
};

/** Nudo de almidón: bola de cuerda dorada con cara. suelto 0-1 = cabos que cuelgan */
export const Nudo: React.FC<C & { lentes?: boolean; vapor?: boolean; brazos?: 'arriba' | 'cruz' | 'no'; maleta?: boolean; aprieta?: number }> = ({ x, y, s = 1, r = 0, ojos = 'normal', boca = 'sonrisa', mira = [0, 0], lentes = false, vapor = false, brazos = 'no', maleta = false, aprieta = 0 }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 5) * 12, q = 1 - aprieta * 0.05 * (1 + Math.sin(f / 2));
  const v = ['M-190,-40 Q-60,-210 170,-110', 'M-204,40 Q-20,-150 200,-20', 'M-160,130 Q40,-50 204,70', 'M-90,190 Q90,70 160,150', 'M-150,-130 Q30,10 -40,200', 'M-30,-206 Q150,-30 90,186', 'M80,-196 Q220,-20 180,110'];
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * q})`}><ellipse cy={226} rx={180} ry={24} fill="#000" opacity={0.25} />
    {vapor && [-110, 0, 110].map((a, i) => <path key={a} d={`M${a},-230 q28,-40 0,-80 q-28,-40 0,-80`} transform={`translate(0,${-((f * 3 + i * 17) % 50)})`} stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.75} />)}
    {[-1, 1].map((g) => { const d = `M${g * 150},120 Q${g * 290},${130 + w} ${g * 270},${230 - w}`; return <g key={g} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={56} /><path d={d} stroke="#ffc24a" strokeWidth={34} /></g>; })}
    {brazos === 'arriba' && [-1, 1].map((g) => { const d = `M${g * 180},-20 Q${g * 300},-40 ${g * 280},${-190 + w}`; return <g key={'b' + g} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={48} /><path d={d} stroke="#ffc24a" strokeWidth={28} /><circle cx={g * 280} cy={-200 + w} r={34} fill="#fff" {...P} strokeWidth={9} /></g>; })}
    <circle r={214} fill="url(#re-gl)" {...P} strokeWidth={14} />{v.map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={52} /><path d={d} stroke={i % 2 ? '#ffc24a' : '#ffd86a'} strokeWidth={35} /><path d={d} stroke="#fff" strokeOpacity={0.65} strokeWidth={8} transform="translate(-6,-9)" /></g>)}
    <ellipse cy={18} rx={150} ry={112} fill="#ffd86a" {...P} strokeWidth={11} /><Ojitos y={-6} sep={62} r={44} tipo={ojos} mira={mira} piel="#ffd86a" /><Boquita y={74} tipo={boca} w={40} />
    {lentes && <g><path d="M-130,-52 L-8,-52 L-16,26 Q-66,56 -118,22 Z M130,-52 L8,-52 L16,26 Q66,56 118,22 Z" fill={INK} {...P} /><path d="M-108,-38 l46,0 l-36,50 z M28,-38 l46,0 l-36,50 z" fill="#fff" opacity={0.5} /><path d="M-14,-44 L14,-44" stroke={INK} strokeWidth={16} /></g>}
    {maleta && <g transform="translate(236,150)"><path d="M-34,-60 q0,-38 34,-38 q34,0 34,38" stroke={INK} strokeWidth={16} fill="none" /><rect x={-84} y={-60} width={168} height={124} rx={20} fill="#e8453a" {...P} strokeWidth={11} /><path d="M-84,-4 L84,-4" stroke={INK} strokeWidth={8} /><rect x={-17} y={-20} width={34} height={32} rx={7} fill="#ffd23f" {...P} /></g>}</g>;
};

/** Enzima: tijera metálica con cara. abre 0-1 */
export const EnzimaT: React.FC<C & { abre?: number; rota?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'grande', mira = [0, 0], abre = 0.5, rota = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{[-1, 1].map((g) => <g key={g} transform={`rotate(${g * (8 + abre * 24)})`}><path d={rota ? `M${-g * 24},20 L${-g * 10},-150 L${g * 26},-176 L${g * 34},20 Z` : `M${-g * 24},20 L${-g * 6},-290 Q${g * 34},-200 ${g * 34},20 Z`} fill="url(#re-me)" {...P} strokeWidth={11} /><path d={`M${g * 4},30 L${-g * 60},130`} stroke={INK} strokeWidth={52} strokeLinecap="round" /><path d={`M${g * 4},30 L${-g * 60},130`} stroke="#b05ae0" strokeWidth={30} strokeLinecap="round" /><circle cx={-g * 92} cy={196} r={72} fill="none" stroke={INK} strokeWidth={54} /><circle cx={-g * 92} cy={196} r={72} fill="none" stroke="#b05ae0" strokeWidth={32} /></g>)}
    <circle cy={20} r={94} fill="#c88af4" {...P} strokeWidth={12} /><path d="M-64,-8 Q-52,-46 -14,-58" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /><Ojitos y={8} sep={36} r={28} tipo={ojos} mira={mira} piel="#c88af4" /><Boquita y={60} tipo={boca} w={28} /></g>
);

/** Microondas con ventana; children giran dentro (origen = centro del plato) */
export const MicroO: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; seg?: number }> = ({ x, y, s = 1, children, seg = 30 }) => {
  const f = useCurrentFrame(), v = Math.sin(f * 2.2) * 3;
  return <g transform={`translate(${x + v},${y}) scale(${s})`}><rect x={-470} y={-300} width={940} height={620} rx={56} fill="#e8ecf6" {...P} strokeWidth={15} /><rect x={-430} y={-254} width={640} height={528} rx={40} fill="#4a2a1a" {...P} strokeWidth={12} /><rect x={-410} y={-234} width={600} height={488} rx={30} fill="#ffb03a" /><circle cx={-110} r={250} fill="#fff2a0" opacity={0.7 + 0.15 * Math.sin(f / 3)} filter="url(#re-bl)" /><ellipse cx={-110} cy={196} rx={230} ry={36} fill="#dff4ff" fillOpacity={0.8} {...P} strokeWidth={9} /><g transform="translate(-110,40)">{children}</g>
    {[0, 1, 2].map((i) => <path key={i} d={`M-400,${-150 + i * 150} q40,-46 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0`} transform={`translate(${Math.sin(f / 2 + i) * 10},0)`} stroke="#ff5a2a" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6} />)}<path d="M-370,-200 L-230,-200 L-370,40 Z" fill="#fff" opacity={0.25} />
    <rect x={244} y={-254} width={190} height={110} rx={16} fill="#0c1a14" {...P} strokeWidth={9} /><text x={339} y={-172} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={66} fill="#7eff8a">{`0:${String(seg).padStart(2, '0')}`}</text>{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={276 + (i % 3) * 62} cy={-84 + Math.floor(i / 3) * 66} r={23} fill="#a8b4cc" {...P} />)}<rect x={250} y={150} width={180} height={94} rx={24} fill="#e8453a" {...P} strokeWidth={10} /></g>;
};

/** Topper con tapa; tapa 0-1 = cerrada */
export const Topper: React.FC<{ x: number; y: number; s?: number; tapa?: number; c?: string; ojos?: Ojos; boca?: BocaP; children?: React.ReactNode }> = ({ x, y, s = 1, tapa = 1, c = '#3fc8a0', ojos = 'feliz', boca = 'grande', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={206} rx={300} ry={26} fill="#000" opacity={0.3} />{children}<path d="M-280,-90 L280,-90 L246,170 Q240,200 200,200 L-200,200 Q-240,200 -246,170 Z" fill="#d8f4ff" fillOpacity={0.82} {...P} strokeWidth={13} /><path d="M-240,-50 L-216,140" stroke="#fff" strokeWidth={22} strokeLinecap="round" /><Ojitos y={30} sep={72} r={48} tipo={ojos} piel="#d8f4ff" /><Boquita y={116} tipo={boca} w={44} /><g transform={`translate(0,${-104 - (1 - tapa) * 330}) rotate(${(1 - tapa) * -16})`}><rect x={-310} y={-40} width={620} height={74} rx={26} fill={c} {...P} strokeWidth={13} /><path d="M-270,-16 L120,-16" stroke="#fff" strokeOpacity={0.7} strokeWidth={13} strokeLinecap="round" /></g></g>
);

/** Dos barras: papa recién hecha 3.1 g vs papa fría 4.3 g de almidón resistente (Harvard Health). k 0-1 crece */
export const Barritas: React.FC<{ k: number }> = ({ k }) => {
  const T = (x: number, y: number, t: string, n: number, c = '#fff') => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={n} fill={c} stroke={INK} strokeWidth={14} paintOrder="stroke">{t}</text>;
  return <g><rect x={90} y={560} width={900} height={1090} rx={60} fill="#1a2458" fillOpacity={0.9} {...P} strokeWidth={15} />{T(540, 670, 'Almidón resistente', 74, '#ffd86a')}{[0, 1, 2, 3].map((i) => <path key={i} d={`M160,${1450 - i * 140} L920,${1450 - i * 140}`} stroke="#fff" strokeOpacity={0.16} strokeWidth={6} />)}
    {([[330, 3.1, '#ff8a4a', 'Papa caliente'], [750, 4.3, '#5ad0ff', 'Papa fría']] as [number, number, string, string][]).map(([x, v, c, t]) => <g key={t}><rect x={x - 120} y={1450 - v * 125 * k} width={240} height={v * 125 * k} rx={22} fill={c} {...P} strokeWidth={13} /><path d={`M${x - 82},${1450 - v * 125 * k + 40} L${x - 82},1410`} stroke="#fff" strokeOpacity={0.6} strokeWidth={20} strokeLinecap="round" />{T(x, 1450 - v * 125 * k - 30, `${(v * k).toFixed(1)} g`, 88)}{T(x, 1560, t, 56, c)}</g>)}<path d="M150,1450 L930,1450" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>;
};
