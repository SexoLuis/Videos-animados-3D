/**
 * Cebolla y ojo (23-dic-2026): CebollaX (entera, con actitud), CebollaMitad (corte con anillos), Cuchillo (afilado o sin filo), Tabla,
 * CelulasCebolla (células con vacuola y citoplasma), GasMalo (syn-propanetial-S-óxido), CorneaCapas (córnea con terminaciones nerviosas),
 * OjoMacro (ojo de frente con glándula lagrimal), Lagrimones (llanto sobre un <Persona>) y Refri.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsC: React.FC = () => (
  <defs>
    <radialGradient id="cb-ent" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#f0b8f0" /><stop offset="0.5" stopColor="#b85ac0" /><stop offset="1" stopColor="#6a2478" /></radialGradient>
    <radialGradient id="cb-mit" cx="50%" cy="55%" r="65%"><stop offset="0" stopColor="#fffff4" /><stop offset="1" stopColor="#f0dcf4" /></radialGradient>
    <linearGradient id="cb-hoja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#aab4c4" /><stop offset="0.55" stopColor="#eef4fa" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
    <radialGradient id="cb-gas" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#f4ffb0" /><stop offset="0.6" stopColor="#c4e03a" /><stop offset="1" stopColor="#7a9a10" /></radialGradient>
    <radialGradient id="cb-cel" cx="40%" cy="35%" r="80%"><stop offset="0" stopColor="#fbeaff" /><stop offset="1" stopColor="#d8a0e4" /></radialGradient>
    <radialGradient id="cb-vac" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#e0faff" /><stop offset="1" stopColor="#6ac0e8" /></radialGradient>
    <radialGradient id="cb-iris" cx="50%" cy="50%" r="50%"><stop offset="0.3" stopColor="#3a1c0c" /><stop offset="0.75" stopColor="#8a5028" /><stop offset="1" stopColor="#3a1c0c" /></radialGradient>
    <radialGradient id="cb-bola" cx="50%" cy="45%" r="60%"><stop offset="0.5" stopColor="#ffffff" /><stop offset="1" stopColor="#e8c8c8" /></radialGradient>
    <linearGradient id="cb-refri" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8f4fa" /><stop offset="1" stopColor="#a8c4d4" /></linearGradient>
    <filter id="cb-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
  </defs>
);

/** Cebolla morada entera con cara. casco = casco militar */
export const CebollaX: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; casco?: boolean; mira?: [number, number]; frio?: number }> = ({ x, y, s = 1, r = 0, ojos = 'enojo', boca = 'plana', casco = false, mira = [0, 0], frio = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={176} rx={160} ry={22} fill="#000" opacity={0.3} />
    {[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0,0 q6,16 -2,34" transform={`translate(${a * 0.6},160) rotate(${-a * 0.6})`} stroke="#c8a070" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <path d="M-16,-190 Q-30,-250 -8,-270 M4,-190 Q10,-260 34,-262 M-4,-196 Q-6,-250 10,-284" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-16,-190 Q-30,-250 -8,-270 M4,-190 Q10,-260 34,-262 M-4,-196 Q-6,-250 10,-284" stroke="#d8b078" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M0,-210 C30,-140 190,-120 190,24 C190,130 100,170 0,170 C-100,170 -190,130 -190,24 C-190,-120 -30,-140 0,-210 Z" fill="url(#cb-ent)" {...P} strokeWidth={9} />
    {[-130, -70, 70, 130].map((dx) => <path key={dx} d={`M${dx * 0.08},-190 Q${dx * 1.5},0 ${dx * 0.4},164`} fill="none" stroke="#5a1a68" strokeWidth={5} opacity={0.55} />)}
    <path d="M-140,-30 Q-120,-100 -56,-130" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.65} />
    {frio > 0 && <path d="M-186,0 Q-170,-110 -60,-140 L0,-200 L60,-140 Q170,-110 186,0 Q150,-40 120,-6 Q90,-50 50,-10 Q0,-56 -50,-10 Q-90,-50 -120,-6 Q-150,-40 -186,0 Z" fill="#e8f8ff" stroke={INK} strokeWidth={5} opacity={frio} />}
    <Ojitos y={20} sep={58} r={40} tipo={ojos} mira={mira} piel="#b85ac0" /><Boquita y={96} tipo={boca} w={42} />
    {casco && <g><path d="M-172,-40 Q-170,-200 0,-204 Q170,-200 172,-40 Q0,-80 -172,-40 Z" fill="#6a8a3a" {...P} strokeWidth={8} /><path d="M-190,-34 Q0,-86 190,-34 L186,-14 Q0,-62 -186,-14 Z" fill="#4a6a24" {...P} />{[[-90, -120], [20, -150], [90, -100]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={32} ry={18} fill="#4a6a24" opacity={0.7} />)}<path d="M-110,-150 Q-60,-184 -10,-186" stroke="#fff" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" /></g>}
  </g>
);

/** Media cebolla vista de frente con anillos */
export const CebollaMitad: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaP; cara?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'susto', boca = 'o', cara = true }) => {
  const d = 'M0,-200 C26,-150 190,-130 190,20 C190,130 100,170 0,170 C-100,170 -190,130 -190,20 C-190,-130 -26,-150 0,-200 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d={d} fill="#8a3a98" {...P} strokeWidth={9} />
      {[0.93, 0.78, 0.63, 0.48, 0.33].map((q, i) => <path key={q} d={d} transform={`translate(0,${(1 - q) * 30}) scale(${q})`} fill={i % 2 ? '#fdf6ff' : 'url(#cb-mit)'} stroke={i ? '#c88ad4' : '#a85ab8'} strokeWidth={7} />)}
      <path d="M-120,-40 Q-100,-90 -50,-110" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-24,168 L24,168 L14,196 L-14,196 Z" fill="#c8a070" {...P} strokeWidth={5} />
      {cara && <g><Ojitos y={0} sep={52} r={36} tipo={ojos} piel="#f4e4f8" /><Boquita y={78} tipo={boca} w={32} /></g>}
    </g>
  );
};

/** Cuchillo de chef horizontal con la punta a la izquierda y filo abajo. filo=false: mellado y oxidado */
export const Cuchillo: React.FC<{ x: number; y: number; s?: number; r?: number; filo?: boolean; brillo?: number }> = ({ x, y, s = 1, r = 0, filo = true, brillo = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d={filo ? 'M-330,30 Q-250,-54 -60,-60 L130,-60 L130,56 Q-120,70 -330,30 Z' : 'M-320,30 Q-250,-54 -60,-60 L130,-60 L130,56 L96,50 L78,66 L40,48 L14,68 L-26,50 L-58,66 L-100,46 L-134,60 L-180,40 L-214,50 L-260,30 Z'} fill={filo ? 'url(#cb-hoja)' : '#9a9088'} {...P} strokeWidth={8} />
    {filo ? <path d="M-300,28 Q-120,58 120,46" stroke="#fff" strokeWidth={7} fill="none" /> : [[-200, 0, 26], [-90, -20, 34], [30, 0, 30], [90, -34, 18]].map(([a, b, q], i) => <ellipse key={i} cx={a} cy={b} rx={q} ry={q * 0.5} fill="#b8602a" opacity={0.75} />)}
    <path d="M-220,-20 Q-150,-42 -40,-46" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />
    <rect x={126} y={-70} width={34} height={136} rx={8} fill="#c8ccd8" {...P} /><rect x={156} y={-54} width={220} height={92} rx={34} fill="#5a3424" {...P} strokeWidth={8} />
    {[210, 266, 322].map((a) => <circle key={a} cx={a} cy={-8} r={11} fill="#ffd23f" stroke={INK} strokeWidth={4} />)}
    {brillo > 0 && <g transform={`translate(-210,-6) scale(${brillo})`}><path d="M0,-90 L14,-14 L90,0 L14,14 L0,90 L-14,14 L-90,0 L-14,-14 Z" fill="#fff" stroke="#ffd23f" strokeWidth={5} /></g>}
  </g>
);

export const Tabla: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 760 }) => (
  <g transform={`translate(${x},${y})`}><rect x={-w / 2 + 10} y={16} width={w} height={56} rx={26} fill="#000" opacity={0.3} /><rect x={-w / 2} y={0} width={w} height={56} rx={24} fill="#e0a45a" {...P} strokeWidth={8} /><path d={`M${-w / 2 + 40},18 L${w / 2 - 60},18 M${-w / 2 + 80},36 L${w / 2 - 160},36`} stroke="#b87a34" strokeWidth={6} strokeLinecap="round" /></g>
);

/** Molécula del ingrediente (a = precursor con azufre, b = enzima) */
export const Ingrediente: React.FC<{ x: number; y: number; s?: number; t: 'a' | 'b'; ojos?: Ojos }> = ({ x, y, s = 1, t, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x + Math.sin(f / 9 + x) * 6},${y + Math.cos(f / 8 + y) * 6}) scale(${s})`}>
      {t === 'a' ? <g><circle cx={-34} cy={22} r={20} fill="#6ec8ff" {...P} strokeWidth={5} /><circle cx={34} cy={22} r={20} fill="#ff6a5a" {...P} strokeWidth={5} /><circle r={36} fill="#ffd23f" {...P} /><Ojitos y={-4} sep={16} r={11} tipo={ojos} piel="#ffd23f" /><Boquita y={16} w={11} /></g>
        : <g><path d="M0,0 L44,-26 A52,52 0 1 0 44,26 Z" fill="#ff5aa0" {...P} /><ellipse cx={-20} cy={-30} rx={16} ry={7} fill="#fff" opacity={0.7} /><Ojitos x={-10} y={-12} sep={15} r={11} tipo={ojos} piel="#ff5aa0" /></g>}
    </g>
  );
};

/** Dos filas de células de cebolla (paredes gruesas). rompe 0-1 = grieta central que mezcla todo */
export const CelulasCebolla: React.FC<{ rompe?: number; ojos?: Ojos }> = ({ rompe = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <DefsC />
      <rect x={-600} y={-300} width={2300} height={2600} fill="#6a2a7a" />
      {[-2, -1, 0, 1].map((r) => [-1, 0, 1].map((c) => {
        const cx = 540 + c * 660 + (r % 2 ? 330 : 0), cy = 1220 + r * 480; const sep = (cx < 540 ? -1 : cx > 540 ? 1 : 0) * rompe * 70;
        const roto = rompe > 0 && Math.abs(cx - 540) < 340;
        return (
          <g key={r + '-' + c} transform={`translate(${cx + sep},${cy}) rotate(${sep * 0.06})`}>
            <path d="M-300,-150 Q-310,-215 -240,-215 L240,-215 Q310,-215 300,-150 L306,150 Q306,215 240,215 L-240,215 Q-306,215 -306,150 Z" fill="url(#cb-cel)" stroke={INK} strokeWidth={26} strokeLinejoin="round" /><path d="M-300,-150 Q-310,-215 -240,-215 L240,-215 Q310,-215 300,-150 L306,150 Q306,215 240,215 L-240,215 Q-306,215 -306,150 Z" fill="none" stroke="#f4d8a0" strokeWidth={13} />
            <path d="M-250,-170 Q-100,-190 40,-184" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} />
            <ellipse cx={70} cy={10} rx={176} ry={150} fill="url(#cb-vac)" {...P} strokeWidth={7} strokeDasharray={roto ? '40 26' : undefined} opacity={roto ? 1 - rompe * 0.4 : 1} /><ellipse cx={10} cy={-80} rx={46} ry={18} fill="#fff" opacity={0.8} transform="rotate(-24,10,-80)" />
            <circle cx={-228} cy={-110} r={42} fill="#9a5ac8" {...P} strokeWidth={5} /><circle cx={-228} cy={-110} r={15} fill="#5a2a80" />
            <Ingrediente x={30 - (roto ? rompe * 130 : 0)} y={-10} s={1.05} t="b" ojos={ojos} /><Ingrediente x={140 - (roto ? rompe * 190 : 0)} y={64} s={0.8} t="b" ojos={ojos} />
            <Ingrediente x={-216 + (roto ? rompe * 160 : 0)} y={20} s={0.95} t="a" ojos={ojos} /><Ingrediente x={-190 + (roto ? rompe * 220 : 0)} y={140} s={0.85} t="a" ojos={ojos} />
          </g>
        );
      }))}
      {rompe > 0 && <path d={`M${540 - rompe * 60},300 L${510 - rompe * 30},700 L${550 - rompe * 60},1000 L${500 - rompe * 20},1360 L540,1800 L${590 + rompe * 30},1360 L${540 + rompe * 60},1000 L${590 + rompe * 30},700 L${540 + rompe * 50},300 Z`} fill="#fff6c0" opacity={0.75 + 0.15 * Math.sin(f / 2)} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
    </g>
  );
};

/** Nube del gas irritante con cara de villano y moléculas alrededor */
export const GasMalo: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; o?: number; seed?: number }> = ({ x, y, s = 1, ojos = 'enojo', boca = 'grande', o = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const b = (k: number) => Math.sin(f / 7 + k + seed) * 8;
  const pt: [number, number, number][] = [[-100, 20, 74], [-50, -50, 82], [40, -62, 88], [108, 6, 76], [50, 54, 84], [-46, 58, 78]];
  return (
    <g transform={`translate(${x},${y + b(0)}) scale(${s})`} opacity={o}>
      <circle r={190} fill="#d8f03a" opacity={0.25} filter="url(#cb-bl)" />
      {pt.map(([a, c, r], i) => <circle key={i} cx={a} cy={c} r={r + b(i) * 0.6 + 7} fill={INK} />)}{pt.map(([a, c, r], i) => <circle key={'i' + i} cx={a} cy={c} r={r + b(i) * 0.6} fill="url(#cb-gas)" />)}<circle r={84} fill="#c4e03a" />
      <path d="M-104,-20 Q-90,-80 -40,-100" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} />
      <Ojitos y={-14} sep={44} r={31} tipo={ojos} piel="#c4e03a" /><Boquita y={50} tipo={boca} w={36} />
    </g>
  );
};

/** Córnea por capas (corte): lágrima, epitelio con terminaciones nerviosas, Bowman, estroma con láminas de colágeno y endotelio. alarma 0-1 */
export const CorneaCapas: React.FC<{ y0?: number; alarma?: number; caras?: boolean }> = ({ y0 = 860, alarma = 0, caras = true }) => {
  const f = useCurrentFrame();
  const nx = [90, 315, 540, 765, 990];
  const col = mix('#ffd23f', '#ff4a3a', alarma * (0.5 + 0.5 * Math.sin(f / 2)));
  return (
    <g>
      <DefsC />
      <rect x={-500} y={-400} width={2100} height={y0 + 460} fill="#8ad0f0" />
      {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={((k * 330 + f * 2) % 1600) - 250} cy={y0 - 330 + (k % 3) * 90} rx={90} ry={26} fill="#fff" opacity={0.28} />)}
      <path d={`M-500,${y0 - 30} Q-200,${y0 - 48 + Math.sin(f / 8) * 8} 100,${y0 - 32} T700,${y0 - 32} T1600,${y0 - 32} L1600,${y0 + 40} L-500,${y0 + 40} Z`} fill="#bfeaff" stroke="#fff" strokeWidth={5} />
      {[0, 1, 2, 3].map((r) => Array.from({ length: 17 }).map((_, c) => <g key={r + '-' + c}><rect x={-500 + c * 126 + (r % 2) * 63} y={y0 + r * 66} width={122} height={62} rx={r < 2 ? 28 : 20} fill={['#ffe4d8', '#ffd4c8', '#ffc4b8', '#ffb0a8'][r]} stroke="#a84a5a" strokeWidth={5} /><ellipse cx={-438 + c * 126 + (r % 2) * 63} cy={y0 + 31 + r * 66} rx={17} ry={11} fill="#c86a8a" /></g>))}
      <rect x={-500} y={y0 + 266} width={2100} height={34} fill="#ffe8c0" stroke={INK} strokeWidth={5} />
      <rect x={-500} y={y0 + 300} width={2100} height={480} fill="#a8d8e8" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 10 }).map((_, k) => <path key={k} d={`M-500,${y0 + 334 + k * 44} Q0,${y0 + 316 + k * 44} 540,${y0 + 334 + k * 44} T1600,${y0 + 334 + k * 44}`} stroke={k % 2 ? '#e8faff' : '#6ab0c8'} strokeWidth={12} fill="none" opacity={0.75} />)}
      <rect x={-500} y={y0 + 780} width={2100} height={500} fill="#5a90b8" stroke={INK} strokeWidth={5} />{Array.from({ length: 16 }).map((_, c) => <rect key={c} x={-460 + c * 130} y={y0 + 786} width={124} height={48} rx={12} fill="#c8a0e0" stroke={INK} strokeWidth={4} />)}
      {/* nervio y sus ramas */}
      {[[INK, 40], [mix(col, '#a86a00', 0.2), 26], ['#fff6b0', 6]].map(([c, w], q) => (
        <g key={q} fill="none" stroke={c as string} strokeLinecap="round" transform={q === 2 ? 'translate(-5,-6)' : undefined}>
          <path d={`M-500,${y0 + 560} Q100,${y0 + 480} 540,${y0 + 540} T1600,${y0 + 520}`} strokeWidth={w as number} />
          {nx.map((x, i) => <path key={i} d={`M${x + 30},${y0 + 520} Q${x + 60},${y0 + 380} ${x},${y0 + 270} L${x},${y0 + 90}`} strokeWidth={(w as number) * 0.72} />)}
          {nx.map((x, i) => <path key={'r' + i} d={`M${x},${y0 + 240} Q${x - 70},${y0 + 190} ${x - 76},${y0 + 110} M${x},${y0 + 220} Q${x + 70},${y0 + 170} ${x + 76},${y0 + 110}`} strokeWidth={(w as number) * 0.5} />)}
        </g>))}
      {nx.map((x, i) => { const p = ((f * 1.8 + i * 14) % 46) / 46; return <circle key={i} cx={x + p * 10} cy={y0 + 120 + p * 380} r={16} fill="#fff" stroke={col} strokeWidth={7} opacity={alarma} />; })}
      {nx.map((x, i) => <g key={'c' + i} transform={`translate(${x + (alarma ? Math.sin(f * 1.9 + i) * 6 : 0)},${y0 + 66})`}><circle r={62} fill={col} opacity={0.35 * alarma} filter="url(#cb-bl)" /><circle r={48} fill={col} {...P} strokeWidth={7} /><ellipse cx={-16} cy={-26} rx={14} ry={7} fill="#fff" opacity={0.8} />{caras && <g><Ojitos y={-6} sep={20} r={15} tipo={alarma > 0.3 ? 'susto' : 'normal'} mira={[0, -1]} piel={col} /><Boquita y={24} tipo={alarma > 0.3 ? 'grande' : 'sonrisa'} w={15} /></g>}</g>)}
    </g>
  );
};

/** Ojo de frente, macro. irrita 0-1 = venitas rojas; lagrima 0-1 = película y chorro; glandula 0-1 = glándula lagrimal visible con conductos */
export const OjoMacro: React.FC<{ piel?: string; pielS?: string; irrita?: number; lagrima?: number; glandula?: number; abre?: number }> = ({ piel = '#9a6038', pielS = '#7c4a28', irrita = 0, lagrima = 0, glandula = 0, abre = 1 }) => {
  const f = useCurrentFrame();
  const id = 'oj' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const a = 250 * abre, b = 210 * abre;
  const alm = `M110,1080 Q540,${1080 - a * 2} 970,1080 Q540,${1080 + b * 2} 110,1080 Z`;
  const nivel = 1080 + b - lagrima * (a + b) * 0.62;
  return (
    <g>
      <DefsC />
      <rect x={-600} y={-400} width={2300} height={2800} fill={piel} />
      <ellipse cx={540} cy={1560} rx={760} ry={220} fill={pielS} opacity={0.5} filter="url(#cb-bl)" /><ellipse cx={540} cy={820} rx={620} ry={120} fill={pielS} opacity={0.45} filter="url(#cb-bl)" />
      <path d="M60,560 Q540,380 1040,590" fill="none" stroke={INK} strokeWidth={96} strokeLinecap="round" />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${90 + i * 48},${560 - Math.sin(i / 19 * Math.PI) * 84} q30,-30 46,-54`} stroke="#4a3430" strokeWidth={8} strokeLinecap="round" />)}
      <defs><clipPath id={id}><path d={alm} /></clipPath></defs>
      <path d={alm} fill="url(#cb-bola)" />
      <g clipPath={`url(#${id})`}>
        {irrita > 0 && Array.from({ length: 16 }).map((_, i) => { const izq = i % 2 === 0; const x0 = izq ? 120 : 960, y0 = 960 + i * 16; const sg = izq ? 1 : -1; return <path key={i} d={`M${x0},${y0} q${sg * 60},${-20 + rnd(i) * 40} ${sg * 110},${-10 + rnd(i + 4) * 20} t${sg * 90},${-20 + rnd(i + 8) * 40}`} stroke="#e8303a" strokeWidth={5 + rnd(i) * 4} fill="none" strokeLinecap="round" opacity={irrita * 0.85} />; })}
        <circle cx={540} cy={1070} r={196} fill="url(#cb-iris)" stroke={INK} strokeWidth={12} />
        {Array.from({ length: 48 }).map((_, i) => { const t = i / 48 * Math.PI * 2; return <line key={i} x1={540 + Math.cos(t) * 92} y1={1070 + Math.sin(t) * 92} x2={540 + Math.cos(t) * (160 + rnd(i) * 26)} y2={1070 + Math.sin(t) * (160 + rnd(i) * 26)} stroke={i % 2 ? '#d89a5a' : '#5a3014'} strokeWidth={6} opacity={0.7} />; })}
        <circle cx={540} cy={1070} r={86} fill="#120a0c" /><circle cx={472} cy={994} r={42} fill="#fff" /><circle cx={608} cy={1140} r={18} fill="#fff" opacity={0.9} />
        <path d={`M110,${1080 - a * 0.7} Q540,${1080 - a * 1.5} 970,${1080 - a * 0.7} L970,700 L110,700 Z`} fill="#000" opacity={0.16} />
        {lagrima > 0 && <g><path d={`M60,${nivel} Q300,${nivel - 26 + Math.sin(f / 5) * 14} 540,${nivel} T1020,${nivel + Math.sin(f / 6) * 10} L1020,1600 L60,1600 Z`} fill="#6ec8ff" opacity={0.55} stroke="#fff" strokeWidth={8} />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={200 + i * 84} cy={1270 - ((f * 2 + i * 31) % 220)} r={8 + (i % 3) * 4} fill="#fff" opacity={0.6} />)}</g>}
      </g>
      <path d={alm} fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" /><path d={`M110,1080 Q540,${1080 - a * 2} 970,1080`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => { const t = (i + 1) / 10, px = 110 + t * 860, py = 1080 - 2 * t * (1 - t) * a * 2; const q = t - 0.5; return <path key={i} d={`M${px},${py} q${q * 40},-60 ${q * 150},-104`} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />; })}
      <path d={`M120,960 Q540,${1080 - a * 2 - 70} 960,960`} fill="none" stroke={pielS} strokeWidth={16} strokeLinecap="round" /><path d="M170,1240 Q540,1440 910,1240" fill="none" stroke={pielS} strokeWidth={14} strokeLinecap="round" />
      {glandula > 0 && <g opacity={glandula}>
        <circle cx={850} cy={706} r={150} fill="#8af0ff" opacity={0.45} filter="url(#cb-bl)" />
        {[0, 1, 2, 3].map((k) => { const d = `M${790 + k * 40},760 Q${770 + k * 40},830 ${740 + k * 52},${870 + k * 22}`; return <g key={k} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={24} /><path d={d} stroke="#6ec8ff" strokeWidth={13} strokeDasharray="20 10" strokeDashoffset={-f * 3} /></g>; })}
        {[[770, 690, 54], [840, 650, 62], [916, 690, 56], [880, 744, 52], [806, 742, 50]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + Math.sin(f / 4 + i) * 4} fill={i % 2 ? '#ffb8a8' : '#ff9a90'} {...P} />)}
        <Ojitos x={846} y={700} sep={32} r={22} tipo="normal" piel="#ff9a90" /><Boquita x={846} y={740} tipo="sonrisa" w={20} /></g>}
      {lagrima > 0.3 && [0, 1, 2, 3].map((k) => { const p = ((f * 1.5 + k * 16) % 64) / 64; const x = 330 + k * 140; return <path key={k} transform={`translate(${x},${1300 + p * 620}) scale(${1.2 + 0.5 * (k % 2)})`} d="M0,-64 C22,-26 44,0 44,28 A44,44 0 0 1 -44,28 C-44,0 -22,-26 0,-64 Z" fill="#6ec8ff" {...P} strokeWidth={5} />; })}
    </g>
  );
};

/** Llanto exagerado sobre la cara de un <Persona x y s>: dos chorros y gotas que saltan */
export const Lagrimones: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y - 200 * s}) scale(${s})`} opacity={k}>
      {[-1, 1].map((sg) => { const w = Math.sin(f / 3 + sg) * 5; const d = `M${sg * 52},8 Q${sg * 76 + w},60 ${sg * 72},150`; return (
        <g key={sg} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={34} /><path d={d} stroke="#6ec8ff" strokeWidth={23} /><path d={d} stroke="#fff" strokeWidth={7} strokeDasharray="22 26" strokeDashoffset={-f * 7} opacity={0.85} />
          {[0, 1, 2].map((q) => { const p = ((f * 1.3 + q * 9 + (sg > 0 ? 4 : 0)) % 27) / 27; return <path key={q} transform={`translate(${sg * (90 + p * 170)},${-20 - Math.sin(p * Math.PI) * 90 + p * 170}) rotate(${sg * -40}) scale(${0.6 + q * 0.12})`} d="M0,-22 C10,-6 16,4 16,13 A16,16 0 0 1 -16,13 C-16,4 -10,-6 0,-22 Z" fill="#6ec8ff" stroke={INK} strokeWidth={5} opacity={1 - p * 0.4} />; })}</g>); })}
    </g>
  );
};

/** Refrigerador. abre 0-1 puerta; children = lo que hay adentro (coordenadas locales, centro 0,0) */
export const Refri: React.FC<{ x: number; y: number; s?: number; abre?: number; children?: React.ReactNode }> = ({ x, y, s = 1, abre = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-270} y={-520} width={560} height={1060} rx={50} fill="#000" opacity={0.3} /><rect x={-280} y={-540} width={560} height={1060} rx={50} fill="url(#cb-refri)" {...P} strokeWidth={10} />
    <rect x={-236} y={-496} width={472} height={972} rx={30} fill="#d8f4ff" {...P} /><rect x={-236} y={-496} width={472} height={260} fill="#fff" opacity={0.45} />
    {[-230, 250].map((sy) => <g key={sy}><rect x={-236} y={sy} width={472} height={18} fill="#a8d0e4" {...P} strokeWidth={4} /></g>)}
    <g transform="translate(-130,-300)"><rect x={-36} y={-70} width={72} height={140} rx={12} fill="#fff" {...P} strokeWidth={5} /><path d="M-36,-70 L0,-110 L36,-70 Z" fill="#6ec8ff" {...P} strokeWidth={5} /></g><g transform="translate(20,-278)"><rect x={-60} y={-50} width={120} height={96} rx={14} fill="#ffb03a" {...P} strokeWidth={5} /><circle cx={-20} cy={-6} r={12} fill="#e08a1a" /><circle cx={22} cy={14} r={9} fill="#e08a1a" /></g><g transform="translate(150,-290)"><circle r={50} fill="#e8303f" {...P} strokeWidth={5} /><path d="M0,-48 q10,-26 30,-26" stroke="#3a8a3a" strokeWidth={9} fill="none" /></g>
    {[0, 1, 2].map((k) => <circle key={k} cx={-150 + k * 140} cy={350} r={58} fill={['#4cba6a', '#ff8a3a', '#e8303f'][k]} {...P} strokeWidth={5} />)}
    {children}
    <path d={`M280,-500 L${280 + abre * 230},-560 L${280 + abre * 230},560 L280,490 Z`} fill="#c4dce8" {...P} strokeWidth={10} />{abre > 0.3 && <rect x={280 + abre * 200} y={-120} width={16} height={220} rx={8} fill="#8aa0b0" {...P} strokeWidth={4} />}
  </g>
);
