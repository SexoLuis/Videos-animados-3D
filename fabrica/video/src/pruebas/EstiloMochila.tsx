/**
 * PRUEBA de estilo (referencia del usuario, 1-dic-2026) — versión detallada, todo en código.
 * Personaje blanco de cabeza redonda y trazo fino sobre un paisaje "pintado" por capas:
 * cada capa tiene su desenfoque (CSS blur) para dar profundidad de campo, y la textura de pincel
 * se hace con cientos de pinceladas pequeñas generadas con números pseudoaleatorios fijos.
 */
import React from 'react';
import { AbsoluteFill, registerRoot, Composition, useCurrentFrame, interpolate } from 'remotion';

const K = '#141414';
const rnd = (i: number) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const W = 1080, H = 1920;

// ---------------------------------------------------------------- utilidades de pincel
/** Pinceladas: manchas alargadas semitransparentes dentro de un rectángulo */
const Pinceladas: React.FC<{ n: number; x: number; y: number; w: number; h: number; colores: string[]; seed: number; largo?: number; grueso?: number; ang?: number; op?: number }> = ({ n, x, y, w, h, colores, seed, largo = 40, grueso = 10, ang = 0, op = 0.5 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const px = x + rnd(seed + i * 3) * w, py = y + rnd(seed + i * 3 + 1) * h;
      const l = largo * (0.5 + rnd(seed + i * 7)), g = grueso * (0.6 + rnd(seed + i * 11) * 0.8);
      const a = ang + (rnd(seed + i * 13) - 0.5) * 40;
      return <ellipse key={i} cx={px} cy={py} rx={l / 2} ry={g / 2} transform={`rotate(${a},${px},${py})`} fill={colores[i % colores.length]} opacity={op * (0.6 + rnd(seed + i * 17) * 0.4)} />;
    })}
  </g>
);

/** Hoja de dos tonos con nervadura */
const Hoja: React.FC<{ x: number; y: number; r: number; s: number; c: string; c2?: string; nervio?: boolean }> = ({ x, y, r, s, c, c2, nervio = true }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 C12,-13 34,-14 56,0 C34,13 12,13 0,0 Z" fill={c} />
    {c2 && <path d="M0,0 C12,-13 34,-14 56,0 Z" fill={c2} />}
    {nervio && <path d="M2,0 L54,0 M18,0 l8,-6 M30,0 l8,-6 M18,0 l8,6 M30,0 l8,6" stroke="#000" strokeOpacity={0.18} strokeWidth={1.2} fill="none" />}
    <path d="M0,0 l-10,1" stroke={c} strokeWidth={2} />
  </g>
);

// ---------------------------------------------------------------- capas del paisaje
const Nube: React.FC<{ x: number; y: number; s: number; seed: number }> = ({ x, y, s, seed }) => {
  const puffs = Array.from({ length: 22 }).map((_, i) => {
    const a = rnd(seed + i) * Math.PI;
    const d = 60 + rnd(seed + i + 50) * 170;
    return { cx: Math.cos(a) * d * 1.4, cy: -Math.sin(a) * d * 0.55 + 20, r: 50 + rnd(seed + i + 90) * 60 };
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {puffs.map((p, i) => <circle key={'b' + i} cx={p.cx} cy={p.cy + 18} r={p.r} fill="#b9d2ea" />)}
      {puffs.map((p, i) => <circle key={'m' + i} cx={p.cx} cy={p.cy + 6} r={p.r * 0.96} fill="#e3eef8" />)}
      {puffs.map((p, i) => <circle key={'t' + i} cx={p.cx - 6} cy={p.cy - 4} r={p.r * 0.82} fill="#ffffff" />)}
      <rect x={-330} y={46} width={660} height={60} fill="#b9d2ea" opacity={0.6} rx={30} />
      <Pinceladas n={40} x={-300} y={-120} w={600} h={180} colores={['#ffffff', '#d4e4f4']} seed={seed + 300} largo={60} grueso={14} op={0.45} />
    </g>
  );
};

const Cielo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f7fd8" /><stop offset="0.45" stopColor="#5fb2ee" /><stop offset="0.8" stopColor="#a9daf8" /><stop offset="1" stopColor="#d8f0fc" />
        </linearGradient>
        <radialGradient id="sol" cx="0.12" cy="0.06" r="0.75"><stop offset="0" stopColor="#fffdf0" stopOpacity="1" /><stop offset="0.3" stopColor="#ffffff" stopOpacity="0.55" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={1320} fill="url(#cielo)" />
      <Pinceladas n={120} x={0} y={0} w={W} h={1250} colores={['#3f96e4', '#7cc4f4', '#5aaaec']} seed={11} largo={120} grueso={18} ang={-8} op={0.18} />
      <rect width={W} height={1320} fill="url(#sol)" />
      <Nube x={170 + f * 0.25} y={420} s={1.0} seed={1} />
      <Nube x={860 - f * 0.18} y={820} s={1.15} seed={2} />
      <Nube x={330 + f * 0.1} y={1040} s={0.55} seed={3} />
      <Nube x={1010 - f * 0.08} y={1130} s={0.45} seed={4} />
      <Nube x={600} y={1190} s={0.3} seed={5} />
    </g>
  );
};

const Mar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5aa4e4" /><stop offset="0.15" stopColor="#2f7fd0" /><stop offset="1" stopColor="#164f9a" /></linearGradient></defs>
      {/* islas lejanas con bruma */}
      <path d="M-40,1218 Q90,1110 210,1120 Q300,1128 380,1170 Q440,1196 520,1222 Z" fill="#7aa090" />
      <path d="M-40,1222 Q120,1160 260,1170 Q380,1182 470,1222 Z" fill="#5a9070" />
      <Pinceladas n={60} x={0} y={1130} w={460} h={90} colores={['#4a8060', '#6aa07a', '#88b098']} seed={40} largo={20} grueso={8} op={0.6} />
      <path d="M-40,1222 Q120,1160 260,1170 Q380,1182 470,1222 Z" fill="#bcd8e8" opacity={0.25} />
      <path d="M640,1222 Q700,1205 760,1212 Q800,1218 830,1222 Z" fill="#8aa8b8" />
      <rect y={1220} width={W} height={440} fill="url(#mar)" />
      <rect y={1218} width={W} height={8} fill="#d8eefc" opacity={0.7} />
      {/* reflejo del sol y olas */}
      {Array.from({ length: 90 }).map((_, i) => {
        const y = 1232 + Math.pow(rnd(i + 3), 1.4) * 420;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / 7 + i));
        return <rect key={i} x={rnd(i) * W} y={y} width={(14 + rnd(i + 5) * 70) * (1 + (y - 1230) / 300)} height={2 + (y - 1230) / 120} rx={2} fill="#e6f4ff" opacity={0.25 + 0.45 * tw * rnd(i + 9)} />;
      })}
      <Pinceladas n={80} x={0} y={1240} w={W} h={400} colores={['#2a6fc0', '#1f5aa8', '#4a90d8']} seed={60} largo={80} grueso={6} op={0.4} />
    </g>
  );
};

const Carretera: React.FC = () => (
  <g>
    <defs><linearGradient id="asfalto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a9aa0" /><stop offset="1" stopColor="#4e4e56" /></linearGradient></defs>
    <path d="M-40,1410 Q300,1310 700,1336 Q1000,1356 1120,1426 L1120,1920 L-40,1920 Z" fill="url(#asfalto)" />
    <Pinceladas n={160} x={0} y={1380} w={W} h={540} colores={['#6a6a72', '#8a8a92', '#55555c']} seed={80} largo={50} grueso={6} op={0.35} />
    {/* raya pintada gastada */}
    {Array.from({ length: 14 }).map((_, i) => { const t = i / 14; const x = 180 + t * 640, y = 1640 - Math.sin(t * Math.PI * 0.55) * 200; return <path key={i} d={`M${x},${y} l40,-10`} stroke="#f4f4f0" strokeWidth={26 - t * 12} strokeLinecap="round" opacity={0.8 - rnd(i) * 0.3} />; })}
    {/* grietas */}
    {[[300, 1780], [700, 1600], [900, 1820]].map(([x, y], i) => <path key={i} d={`M${x},${y} l20,-14 l10,8 l22,-18 m-32,10 l6,16`} stroke="#3a3a40" strokeWidth={3} fill="none" />)}
    {/* valla de contención: viga ondulada sobre postes */}
    {Array.from({ length: 10 }).map((_, i) => {
      const x = -30 + i * 130; const y = 1304 + Math.abs(x - 500) * 0.055;
      return <g key={i}><rect x={x} y={y} width={16} height={92} fill="#b4b4ba" stroke="#6a6a70" strokeWidth={2} /><rect x={x + 10} y={y} width={6} height={92} fill="#8a8a90" /></g>;
    })}
    <path d="M-40,1316 Q320,1240 700,1262 Q1000,1278 1120,1342" fill="none" stroke="#7a7a80" strokeWidth={34} />
    <path d="M-40,1310 Q320,1234 700,1256 Q1000,1272 1120,1336" fill="none" stroke="#d8d8dc" strokeWidth={22} />
    <path d="M-40,1304 Q320,1228 700,1250 Q1000,1266 1120,1330" fill="none" stroke="#f4f4f6" strokeWidth={6} />
  </g>
);

const Acantilado: React.FC = () => (
  <g>
    <defs><linearGradient id="roca" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5e3a" /><stop offset="0.7" stopColor="#c89064" /><stop offset="1" stopColor="#e0b084" /></linearGradient></defs>
    <clipPath id="formaRoca"><path d="M-20,660 Q70,680 130,880 Q200,1090 270,1420 L330,1720 L-20,1780 Z" /></clipPath>
    <path d="M-20,660 Q70,680 130,880 Q200,1090 270,1420 L330,1720 L-20,1780 Z" fill="url(#roca)" />
    <g clipPath="url(#formaRoca)">
    {/* estratos y planos de roca */}
    {Array.from({ length: 16 }).map((_, i) => {
      const y = 720 + i * 66, x = 40 + i * 14;
      return <path key={i} d={`M${x - 80},${y} l${120 + rnd(i) * 60},${-20 - rnd(i + 1) * 20} l${20},${50} l${-110},${30} Z`} fill={['#7a4e2c', '#a87048', '#d4a070'][i % 3]} opacity={0.55} />;
    })}
    {[[60, 900], [120, 1120], [180, 1340], [90, 1500]].map(([x, y], i) => <path key={i} d={`M${x},${y} l18,40 l-8,30 l20,50`} stroke="#5a361e" strokeWidth={4} fill="none" />)}
    <Pinceladas n={120} x={0} y={680} w={300} h={1080} colores={['#e8b88a', '#9a6a42', '#c89064']} seed={140} largo={40} grueso={8} ang={70} op={0.4} />
    </g>
    {/* musgo y hierbas: cientos de hojitas */}
    {Array.from({ length: 420 }).map((_, i) => {
      const t = rnd(i + 900); const y = 660 + t * 1100; const xmax = 40 + (y - 660) * 0.26;
      const x = -20 + rnd(i + 950) * xmax * (rnd(i + 990) > 0.3 ? 1 : 1.4);
      return <Hoja key={i} x={x} y={y} r={rnd(i + 1000) * 360} s={0.35 + rnd(i + 1100) * 0.55} c={['#4f9a3a', '#7ac44a', '#3a7a2e', '#a8d850', '#2e6a26'][i % 5]} nervio={false} />;
    })}
    {/* matas de pasto al pie */}
    {Array.from({ length: 30 }).map((_, i) => { const x = 160 + rnd(i + 2000) * 200, y = 1500 + rnd(i + 2100) * 220; return <path key={i} d={`M${x},${y} q-6,-40 -18,-60 M${x},${y} q2,-46 8,-70 M${x},${y} q10,-36 26,-52`} stroke={['#5aa83a', '#7ac44a', '#3a7a2e'][i % 3]} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
  </g>
);

/** Rayos de sol en diagonal */
const Rayos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: 'screen' }}>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${40 + i * 90},-40 L${180 + i * 120},-40 L${900 + i * 220},2000 L${600 + i * 160},2000 Z`} fill="#fffbe0" opacity={0.07 + 0.03 * Math.sin(f / 20 + i)} />
      ))}
    </g>
  );
};

/** Copa del árbol del primer plano: ramas, hojas negras de sombra, hojas iluminadas */
const Copa: React.FC = () => {
  const f = useCurrentFrame();
  const hojas = Array.from({ length: 420 }).map((_, i) => {
    const t = rnd(i + 100);
    let x = 120 + t * 1000, y: number;
    if (x > 880) y = -20 + rnd(i + 300) * 900; // cae por la derecha
    else y = -40 + rnd(i + 300) * (60 + Math.pow(t, 2) * 420);
    x += (rnd(i + 200) - 0.5) * 80;
    const capa = rnd(i + 500);
    const sombra = capa < 0.34;
    const pal = [['#9ccc2a', '#c4e24a'], ['#6aa626', '#8cc23a'], ['#4a8a22', '#6aa62e'], ['#c8e050', '#e0f07a']][Math.floor(rnd(i + 600) * 4)];
    const viento = Math.sin(f / 18 + x / 140) * 3 * (0.5 + y / 900);
    return { x: x + viento, y, r: rnd(i + 700) * 360 + viento * 2, s: 1.1 + rnd(i + 800) * 1.4, c: sombra ? '#0f130e' : pal[0], c2: sombra ? '#1c241a' : pal[1], sombra };
  });
  return (
    <g>
      <path d="M1100,-20 Q900,60 700,40 Q500,20 300,-30" fill="none" stroke="#2a1e14" strokeWidth={26} strokeLinecap="round" />
      <path d="M1100,200 Q1010,260 980,420 Q960,560 1010,700" fill="none" stroke="#2a1e14" strokeWidth={20} strokeLinecap="round" />
      <path d="M760,46 Q700,110 620,130" fill="none" stroke="#2a1e14" strokeWidth={12} strokeLinecap="round" />
      {hojas.filter((h) => h.sombra).map((h, i) => <Hoja key={'s' + i} x={h.x} y={h.y} r={h.r} s={h.s} c={h.c} c2={h.c2} nervio={false} />)}
      {hojas.filter((h) => !h.sombra).map((h, i) => <Hoja key={'l' + i} x={h.x} y={h.y} r={h.r} s={h.s} c={h.c} c2={h.c2} />)}
    </g>
  );
};

/** Matorral oscuro del primer plano inferior */
const Matorral: React.FC = () => (
  <g>
    {Array.from({ length: 220 }).map((_, i) => (
      <Hoja key={i} x={rnd(i + 3000) * W} y={1790 + Math.pow(rnd(i + 3100), 0.7) * 200} r={rnd(i + 3200) * 360} s={1 + rnd(i + 3300) * 1.6} c={['#1a2416', '#24331c', '#3a5226', '#0f150c'][i % 4]} nervio={false} />
    ))}
  </g>
);

// ---------------------------------------------------------------- personaje
const Viajero: React.FC = () => {
  const f = useCurrentFrame();
  const resp = Math.sin(f / 16) * 3;
  const parp = (f % 96) < 4 ? 0.12 : 1;
  const mira = Math.sin(f / 50) * 4;
  const L = { stroke: K, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const T = { stroke: K, strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const };
  return (
    <g transform={`translate(540,${1350 + resp}) scale(1.18)`}>
      {/* saco de dormir enrollado */}
      <path d="M-206,44 Q-214,-12 -150,-22 L150,-22 Q214,-12 206,44 Q204,92 150,98 L-150,98 Q-204,92 -206,44 Z" fill="#2c3f78" {...L} />
      <path d="M-206,44 Q-214,-12 -150,-22 L-120,-22 Q-170,0 -168,48 Q-166,90 -130,98 L-150,98 Q-204,92 -206,44 Z" fill="#22325f" />
      <path d="M-200,38 q16,-26 36,0 q-12,24 -30,6 q-2,-8 8,-10" fill="none" stroke="#141f40" strokeWidth={4} />
      <path d="M-130,8 Q0,-8 130,8" fill="none" stroke="#4e68b8" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      <path d="M-120,60 Q0,74 120,60" fill="none" stroke="#1a2650" strokeWidth={3} />
      {[-90, 90].map((x) => <g key={x}><rect x={x - 12} y={-26} width={24} height={128} rx={6} fill="#6a4a2a" {...L} strokeWidth={2.5} /><rect x={x - 9} y={30} width={18} height={14} rx={2} fill="#c8a040" stroke={K} strokeWidth={2} /></g>)}
      {/* cuerpo de la mochila detrás */}
      <path d="M-134,70 L-150,470 Q0,490 150,470 L134,70 Z" fill="#7a4428" {...L} />
      <path d="M-150,470 Q0,490 150,470 L146,430 Q0,450 -146,430 Z" fill="#5a3018" />
      {/* torso */}
      <path d="M-128,92 Q-126,46 -80,38 L80,38 Q126,46 128,92 L120,540 L-120,540 Z" fill="#f6f6f6" {...L} />
      <path d="M68,42 Q126,46 128,92 L120,540 L78,540 Q94,300 68,42 Z" fill="#d8d8d8" />
      <path d="M-128,92 Q-126,46 -80,38" fill="none" stroke="#ffffff" strokeWidth={0} />
      <path d="M-100,60 Q-112,200 -104,330" {...T} stroke="#cfcfcf" strokeWidth={3} />
      <path d="M-40,64 L-14,70 M14,70 L40,64" {...T} />
      <path d="M-8,120 Q0,128 8,120" {...T} stroke="#bdbdbd" />
      {/* brazo derecho (del personaje) colgando */}
      <path d="M128,96 Q164,180 160,330 Q158,430 150,520 L116,520 Q122,420 120,330 Z" fill="#e4e4e4" {...L} />
      <path d="M150,300 q-10,10 -24,6" {...T} stroke="#a8a8a8" />
      {/* cuello */}
      <path d="M-22,-12 L-24,42 Q0,52 24,42 L22,-12 Z" fill="#ececec" {...L} />
      <path d="M8,-10 L10,44" stroke="#cfcfcf" strokeWidth={5} />
      {/* tirantes con hebillas y red */}
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <path d={`M${sg * 92},40 Q${sg * 122},52 ${sg * 114},124 L${sg * 102},310 Q${sg * 92},338 ${sg * 70},328 L${sg * 62},144 Q${sg * 60},72 ${sg * 92},40 Z`} fill="#8e8e94" {...L} />
          <path d={`M${sg * 104},60 Q${sg * 112},120 ${sg * 100},300`} {...T} stroke="#b4b4ba" strokeDasharray="6 6" />
          <path d={`M${sg * 72},150 Q${sg * 76},230 ${sg * 74},320`} {...T} stroke="#6a6a70" strokeDasharray="6 6" />
          <rect x={sg > 0 ? 66 : -102} y={196} width={36} height={20} rx={4} fill="#3a3a40" stroke={K} strokeWidth={2} />
          <path d={`M${sg * 100},248 L${sg * 70},258 L${sg * 72},330 L${sg * 100},320 Z`} fill="#cacace" {...L} strokeWidth={2.5} />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${sg * 100},${256 + k * 13} L${sg * 72},${266 + k * 13}`} stroke={K} strokeWidth={1.1} />)}
          {[0, 1].map((k) => <path key={'v' + k} d={`M${sg * (78 + k * 10)},${256 - k * 3} L${sg * (80 + k * 10)},${326 - k * 3}`} stroke={K} strokeWidth={1.1} />)}
        </g>
      ))}
      {/* brazo izquierdo que agarra el tirante */}
      <path d="M-128,98 Q-162,150 -152,300 Q-148,380 -122,334 Q-114,262 -102,212 L-72,162 L-98,132 Z" fill="#f2f2f2" {...L} />
      <path d="M-150,250 q14,6 26,0" {...T} stroke="#b0b0b0" />
      <path d="M-96,150 Q-62,118 -50,150 Q-44,202 -70,232 Q-102,254 -114,210 Z" fill="#f6f6f6" {...L} />
      <path d="M-72,150 Q-60,168 -62,198 M-84,160 Q-76,180 -80,204" {...T} />
      <path d="M-100,190 q-8,14 -2,30" {...T} stroke="#c0c0c0" strokeWidth={3} />
      {/* cabeza */}
      <g transform={`translate(0,-172) rotate(${Math.sin(f / 30) * 2})`}>
        <circle r={172} fill="#ffffff" />
        <path d="M-172,0 A172,172 0 0 0 70,158 Q-110,150 -150,-50 Q-162,-24 -172,0 Z" fill="#dedede" />
        <path d="M-172,0 A172,172 0 0 0 20,170 Q-70,160 -130,90 Z" fill="#cfcfcf" opacity={0.5} />
        <ellipse cx={60} cy={-90} rx={50} ry={30} fill="#ffffff" />
        <circle r={172} fill="none" {...L} />
        <path d={`M${-50 + mira},-160 Q${-36 + mira},0 ${-46 + mira},162`} {...T} stroke="#c4c4c4" strokeWidth={1.6} />
        <path d="M-164,22 Q0,32 164,12" {...T} stroke="#c4c4c4" strokeWidth={1.6} />
        <ellipse cx={-108 + mira} cy={22} rx={12.5} ry={29 * parp} fill={K} />
        <ellipse cx={42 + mira} cy={20} rx={12.5} ry={29 * parp} fill={K} />
        <ellipse cx={-110 + mira} cy={10} rx={3} ry={6 * parp} fill="#fff" opacity={0.6} />
        <ellipse cx={40 + mira} cy={8} rx={3} ry={6 * parp} fill="#fff" opacity={0.6} />
        {/* mechón con dos puntas */}
        <g transform={`rotate(${Math.sin(f / 11) * 4},96,-150)`}>
          <path d="M54,-154 Q96,-236 162,-214 Q134,-204 140,-186 Q176,-196 196,-170 Q168,-168 164,-150 Q206,-120 184,-50 Q160,-110 116,-120 Q126,-146 54,-154 Z" fill="#ffffff" {...L} />
          <path d="M108,-170 Q146,-150 168,-96" {...T} stroke="#cfcfcf" strokeWidth={5} />
          <path d="M120,-196 Q140,-190 150,-178" {...T} stroke="#d8d8d8" strokeWidth={3} />
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- escena
const Lienzo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>{children}</svg>
);

const Escena: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 150], [1.0, 1.06]);
  const cam = (prof: number) => ({ transform: `scale(${1 + (zoom - 1) * prof}) translateX(${Math.sin(f / 60) * 6 * prof}px)`, transformOrigin: '540px 1100px' });
  return (
    <AbsoluteFill style={{ background: '#7cc4f4', overflow: 'hidden' }}>
      <AbsoluteFill style={{ filter: 'blur(6px)', ...cam(0.4) }}><Lienzo><Cielo /><Mar /></Lienzo></AbsoluteFill>
      <AbsoluteFill style={{ filter: 'blur(3.5px)', ...cam(0.7) }}><Lienzo><Carretera /><Acantilado /></Lienzo></AbsoluteFill>
      <AbsoluteFill style={{ ...cam(1) }}><Lienzo><Rayos /></Lienzo></AbsoluteFill>
      <AbsoluteFill style={{ filter: 'drop-shadow(0 0 1px rgba(255,255,255,.6))', ...cam(1) }}><Lienzo><Viajero /></Lienzo></AbsoluteFill>
      <AbsoluteFill style={{ filter: 'blur(4px)', ...cam(1.3) }}><Lienzo><Matorral /></Lienzo></AbsoluteFill>
      <AbsoluteFill style={{ ...cam(1.2) }}><Lienzo><Copa /></Lienzo></AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 15% 5%, rgba(255,250,220,.35), rgba(255,255,255,0) 45%)' }} />
      <div style={{ position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 40,
        color: 'rgba(255,255,255,.92)', WebkitTextStroke: '1.5px rgba(0,0,0,.55)', textShadow: '0 2px 8px rgba(0,0,0,.5)' }}>@CortoYCurioso</div>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Video" component={Escena} durationInFrames={150} fps={30} width={W} height={H} />);
