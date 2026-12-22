/**
 * Oído y viaje en avión (22-dic-2026): corte del oído medio con trompa de Eustaquio, tímpano de frente, «airitos» (moléculas de aire
 * con cara), cabeza de perfil con la ruta oído-nariz, trompa de cerca, cabina de avión, avión por fuera y aeropuerto.
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

/** Molécula de aire con carita. empuja -1/1 = brazos estirados hacia ese lado */
export const Airito: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: Ojos; boca?: BocaN; empuja?: -1 | 0 | 1; seed?: number }> = ({ x, y, s = 1, c = '#6ec8ff', ojos = 'feliz', boca = 'sonrisa', empuja = 0, seed = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 4 + seed) * 5;
  return (
    <g transform={`translate(${x + (empuja ? b * empuja : 0)},${y + (empuja ? 0 : b)}) scale(${s})`}>
      {empuja !== 0 && [-16, 18].map((dy) => <g key={dy}>
        <path d={`M${empuja * 34},${dy} L${empuja * 78},${dy - 6}`} stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d={`M${empuja * 34},${dy} L${empuja * 78},${dy - 6}`} stroke={c} strokeWidth={11} strokeLinecap="round" />
      </g>)}
      <circle r={46} fill={c} {...P} />
      <path d="M10,-42 A44,44 0 0 1 10,42 A60,60 0 0 0 10,-42 Z" fill={mix(c, '#0a3a7a', 0.35)} opacity={0.7} />
      <ellipse cx={-17} cy={-24} rx={13} ry={7} fill="#fff" opacity={0.85} />
      <Ojitos y={-4} sep={17} r={11} tipo={ojos} piel={c} mira={[empuja * 0.8, 0]} />
      <Boquita y={18} tipo={boca} w={10} />
    </g>
  );
};

/** Trayecto de la trompa dentro de OidoCorte (t 0 = nariz, 1 = oído medio) */
export const rutaTrompa = (t: number): [number, number] => {
  const p0 = [930, 1560], p1 = [830, 1380], p2 = [790, 1230], p3 = [660, 1110], u = 1 - t;
  return [0, 1].map((i) => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i]) as [number, number];
};
const D_TROMPA = 'M640,1096 C790,1230 830,1380 930,1560';

/**
 * Corte del oído en coordenadas de lienzo: pabellón (izq.) → canal → tímpano (x≈450) → oído medio con huesecillos → caracol (der.),
 * y la trompa de Eustaquio que baja a la nariz (≈930,1560). hunde -1..1 = tímpano hacia adentro; abre 0-1 = luz de la trompa; hincha 0-1 = gripa.
 */
export const OidoCorte: React.FC<{ hunde?: number; abre?: number; hincha?: number; vibra?: number; cara?: Ojos; caraBoca?: BocaN; dolor?: number; resalta?: 'timpano' | 'medio' | 'trompa' | null; children?: React.ReactNode }> =
  ({ hunde = 0, abre = 0, hincha = 0, vibra = 0, cara = 'normal', caraBoca = 'sonrisa', dolor = 0, resalta = null, children }) => {
    const f = useCurrentFrame();
    const id = 'oc' + uid(useId());
    const h = hunde * 95 + Math.sin(f * 1.4) * 14 * vibra;
    const cx = 470 + h; // centro del tímpano
    const pul = 0.6 + 0.4 * Math.sin(f / 4);
    const timp = `M440,868 Q${430 + h * 1.9 + 40},1000 470,1142`;
    const ancho = 14 + 50 * abre - 8 * hincha;
    return (
      <g>
        <defs>
          <linearGradient id={id + 't'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb0a0" /><stop offset="1" stopColor="#c8485a" /></linearGradient>
          <linearGradient id={id + 'h'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d8" /><stop offset="1" stopColor="#d8b080" /></linearGradient>
          <linearGradient id={id + 'c'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a1626" /><stop offset="0.5" stopColor="#8a2a3c" /><stop offset="1" stopColor="#4a0e1e" /></linearGradient>
          <radialGradient id={id + 'm'} cx="45%" cy="40%" r="70%"><stop offset="0" stopColor="#a83a58" /><stop offset="1" stopColor="#4a0e24" /></radialGradient>
          <radialGradient id={id + 'k'} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ffe0f0" /><stop offset="1" stopColor="#b070d8" /></radialGradient>
          <linearGradient id={id + 'p'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd8b8" /><stop offset="1" stopColor="#e0986a" /></linearGradient>
          <filter id={id + 'b'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
        </defs>
        {/* tejido y hueso temporal */}
        <path d="M60,480 Q540,420 1300,470 L1300,1900 L120,1900 Q20,1500 60,1200 Z" fill={`url(#${id}t)`} {...P} />
        <path d="M180,560 Q600,500 1300,560 L1300,820 Q900,760 700,790 Q560,800 440,830 L180,850 Z" fill={`url(#${id}h)`} {...P} strokeWidth={5} />
        <path d="M180,1170 L460,1180 Q560,1230 640,1260 Q700,1400 780,1640 L300,1640 Q180,1400 180,1170 Z" fill={`url(#${id}h)`} {...P} strokeWidth={5} />
        {Array.from({ length: 46 }).map((_, i) => { const arriba = i < 26; const x = arriba ? 220 + rnd(i) * 840 : 240 + rnd(i) * 360, y = arriba ? 580 + rnd(i + 9) * 160 : 1260 + rnd(i + 9) * 330; return <ellipse key={i} cx={x} cy={y} rx={8 + rnd(i + 3) * 14} ry={6 + rnd(i + 5) * 9} fill="#b88850" opacity={0.45} />; })}
        {/* pabellón */}
        <path d="M150,640 Q-60,520 -150,760 Q-190,980 -80,1140 Q-40,1300 60,1330 Q150,1330 150,1180 Z" fill={`url(#${id}p)`} {...P} strokeWidth={8} />
        <path d="M110,720 Q-20,640 -80,800 Q-110,940 -30,1040" fill="none" stroke="#b8704a" strokeWidth={18} strokeLinecap="round" />
        <path d="M100,1230 Q40,1260 20,1200" fill="none" stroke="#b8704a" strokeWidth={12} strokeLinecap="round" />
        {/* canal */}
        <path d={`M-60,880 Q200,860 440,868 L470,1142 Q200,1130 -60,1120 Z`} fill={`url(#${id}c)`} {...P} />
        <path d="M-60,880 Q200,860 440,868 L442,890 Q200,884 -60,904 Z" fill="#f4b89a" /><path d="M-60,1120 Q200,1130 470,1142 L468,1120 Q200,1108 -60,1096 Z" fill="#f4b89a" />
        {[40, 100, 160, 220].map((x, i) => <path key={x} d={`M${x},890 q${8 + Math.sin(f / 10 + i) * 5},26 2,46`} fill="none" stroke="#5a3a2a" strokeWidth={5} strokeLinecap="round" />)}
        {/* trompa */}
        {resalta === 'trompa' && <path d={D_TROMPA} fill="none" stroke="#ffd23f" strokeWidth={200} strokeLinecap="round" opacity={0.35 * pul} filter={`url(#${id}b)`} />}
        <path d={D_TROMPA} fill="none" stroke={INK} strokeWidth={140 + 50 * hincha} strokeLinecap="round" />
        <path d={D_TROMPA} fill="none" stroke={mix('#ff9ab0', '#e8303a', hincha * 0.7)} strokeWidth={128 + 50 * hincha} strokeLinecap="round" />
        <path d={D_TROMPA} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.35} transform="translate(38,-24)" strokeDasharray="60 30" />
        <path d={D_TROMPA} fill="none" stroke={mix('#ffc8d4', '#ff7a80', hincha)} strokeWidth={ancho + 34} strokeLinecap="round" />
        <path d={D_TROMPA} fill="none" stroke="#4a0e24" strokeWidth={Math.max(6, ancho)} strokeLinecap="round" />
        {/* oído medio (el «cuartito») */}
        {resalta === 'medio' && <ellipse cx={600} cy={990} rx={240} ry={220} fill="#ffd23f" opacity={0.45 * pul} filter={`url(#${id}b)`} />}
        <path d="M440,868 Q560,770 690,830 Q800,890 770,1010 Q760,1110 690,1150 Q580,1210 470,1142 Q500,1000 440,868 Z" fill={`url(#${id}m)`} {...P} strokeWidth={8} />
        <path d="M480,860 Q570,800 680,850" fill="none" stroke="#fff" strokeWidth={9} opacity={0.3} strokeLinecap="round" />
        {/* boca de la trompa */}
        <ellipse cx={672} cy={1118} rx={14 + ancho * 0.45} ry={12 + ancho * 0.35} fill="#2a0612" stroke={INK} strokeWidth={4} transform="rotate(40,672,1118)" />
        {/* caracol y canales semicirculares */}
        {[[890, 760, 70, 40, -30], [930, 745, 44, 78, 10], [850, 770, 50, 66, -50]].map(([x, y, rx, ry, r], i) => <g key={i} transform={`rotate(${r},${x},${y})`}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={32} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke="#d8a0ea" strokeWidth={20} /></g>)}
        <circle cx={900} cy={950} r={122} fill={`url(#${id}k)`} {...P} strokeWidth={7} />
        <path d={Array.from({ length: 70 }).map((_, i) => { const a = i * 0.24, r = 108 - i * 1.45; return `${i ? 'L' : 'M'}${(900 - Math.cos(a) * r).toFixed(1)},${(950 + Math.sin(a) * r).toFixed(1)}`; }).join(' ')} fill="none" stroke="#7a3aa8" strokeWidth={9} strokeLinecap="round" />
        <path d="M1000,900 Q1080,860 1300,850 M1010,940 Q1100,910 1300,900" stroke={INK} strokeWidth={30} fill="none" /><path d="M1000,900 Q1080,860 1300,850 M1010,940 Q1100,910 1300,900" stroke="#ffd23f" strokeWidth={19} fill="none" />
        {/* huesecillos: martillo, yunque y estribo */}
        <g strokeLinecap="round" strokeLinejoin="round">
          {[[INK, 34], ['#fff0d0', 22]].map(([c, w], i) => <g key={i} fill="none" stroke={c as string} strokeWidth={w as number}>
            <path d={`M${cx + 6},1010 L${540 + h * 0.6},900 L${566 + h * 0.5},870`} /><path d={`M${600 + h * 0.4},880 L${640 + h * 0.4},910 L${650 + h * 0.4},985`} />
            <path d={`M${650 + h * 0.4},985 L${706 + h * 0.3},955 M${650 + h * 0.4},985 L${706 + h * 0.3},1012 M${710 + h * 0.3},945 L${710 + h * 0.3},1022`} strokeWidth={(w as number) * 0.62} />
          </g>)}
          <circle cx={566 + h * 0.5} cy={866} r={26} fill="#fff0d0" {...P} strokeWidth={5} /><circle cx={606 + h * 0.4} cy={884} r={24} fill="#ffe8c0" {...P} strokeWidth={5} />
        </g>
        {/* tímpano */}
        {(resalta === 'timpano' || dolor > 0) && <path d={timp} fill="none" stroke={dolor > 0 ? '#ff3a3a' : '#ffd23f'} strokeWidth={90} opacity={0.6 * pul} filter={`url(#${id}b)`} />}
        <path d={timp} fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" />
        <path d={timp} fill="none" stroke={mix('#ffe4ea', '#ff5a5a', dolor)} strokeWidth={30} strokeLinecap="round" />
        <path d={timp} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} transform="translate(-7,0)" />
        <g transform={`translate(${462 + h * 0.95},1004)`}>
          <ellipse rx={40} ry={56} fill={mix('#ffe4ea', '#ff7a7a', dolor)} {...P} strokeWidth={5} />
          <Ojitos y={-12} sep={16} r={12} tipo={cara} piel="#ffe4ea" /><Boquita y={22} tipo={caraBoca} w={11} />
        </g>
        {children}
      </g>
    );
  };

/** Tímpano visto de frente (membrana nacarada con el mango del martillo, cono de luz y vasos). r base 300 */
export const TimpanoFrente: React.FC<{ x: number; y: number; s?: number; vibra?: number; ojos?: Ojos; boca?: BocaN }> = ({ x, y, s = 1, vibra = 0, ojos = 'feliz', boca = 'grande' }) => {
  const f = useCurrentFrame();
  const id = 'tf' + uid(useId());
  const k = 1 + Math.sin(f * 1.5) * 0.025 * vibra;
  return (
    <g transform={`translate(${x},${y}) scale(${s * k})`}>
      <defs><radialGradient id={id} cx="42%" cy="36%" r="70%"><stop offset="0" stopColor="#fffaf6" /><stop offset="0.7" stopColor="#f4c8d0" /><stop offset="1" stopColor="#c8788c" /></radialGradient></defs>
      <circle r={350} fill="#c8604a" {...P} strokeWidth={9} /><circle r={322} fill="#f0b090" {...P} strokeWidth={5} />
      <circle r={296} fill={`url(#${id})`} {...P} strokeWidth={7} />
      {[90, 150, 210, 262].map((r, i) => <circle key={r} r={r + Math.sin(f / 2 + i) * 6 * vibra} fill="none" stroke="#e09aac" strokeWidth={5} opacity={0.5} />)}
      {[0.4, 1.3, 2.6, 3.7, 4.6, 5.6].map((a, i) => <path key={i} d={`M${Math.cos(a) * 292},${Math.sin(a) * 292} q${-Math.cos(a) * 50 + 14},${-Math.sin(a) * 50} ${-Math.cos(a) * 90},${-Math.sin(a) * 90 + 10}`} fill="none" stroke="#e0485a" strokeWidth={5} strokeLinecap="round" opacity={0.75} />)}
      <path d="M-70,-230 L4,-10" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M-70,-230 L4,-10" stroke="#fff0d0" strokeWidth={28} strokeLinecap="round" />
      <path d="M20,20 L150,210 L70,236 Z" fill="#fff" opacity={0.75} />
      <Ojitos x={0} y={40} sep={86} r={46} tipo={ojos} piel="#f4c8d0" /><Boquita x={0} y={150} tipo={boca} w={46} />
    </g>
  );
};

/** Trompa de Eustaquio de cerca: dos paredes de mucosa con cilios que se abren (abre 0-1); hincha 0-1 = inflamada con moco; musculo 0-1 = músculo jalando */
export const TrompaCerca: React.FC<{ abre?: number; hincha?: number; musculo?: number; cara?: Ojos; caraBoca?: BocaN; children?: React.ReactNode }> = ({ abre = 0, hincha = 0, musculo = 0, cara = 'normal', caraBoca = 'plana', children }) => {
  const f = useCurrentFrame();
  const id = 'tc' + uid(useId());
  const g = 8 + abre * 150; // mitad de la luz
  const pared = (sg: number) => {
    const y0 = 1060 + sg * g;
    const ond = (x: number) => y0 + sg * (Math.sin(x / 90) * 14 + (hincha ? Math.sin(x / 60 + sg) * 20 * hincha : 0));
    const pts = Array.from({ length: 35 }).map((_, i) => -400 + i * 56);
    const linea = pts.map((x, i) => `${i ? 'L' : 'M'}${x},${ond(x).toFixed(1)}`).join(' ');
    const c = mix('#ffa8bc', '#f0404e', hincha * 0.75);
    return (
      <g key={sg}>
        <path d={`${linea} L1560,${1060 + sg * 1100} L-400,${1060 + sg * 1100} Z`} fill="#8a2440" />
        <path d={`${linea} L1560,${y0 + sg * 210} L-400,${y0 + sg * 210} Z`} fill={`url(#${id}${sg > 0 ? 'a' : 'b'})`} {...P} strokeWidth={8} />
        {pts.map((x, i) => <g key={i}><line x1={x} y1={ond(x)} x2={x + 2} y2={ond(x) + sg * 92} stroke={mix(c, '#7a1030', 0.45)} strokeWidth={4} opacity={0.7} /><circle cx={x + 28} cy={ond(x + 28) + sg * 62} r={11} fill="#b03a6a" opacity={0.75} /></g>)}
        {abre > 0.15 && Array.from({ length: 70 }).map((_, i) => { const x = -400 + i * 28; return <path key={'c' + i} d={`M${x},${ond(x)} q${Math.sin(f / 4 + i * 0.5) * 9},${-sg * 14} ${Math.sin(f / 4 + i * 0.5) * 16},${-sg * 24}`} fill="none" stroke="#ffe0e8" strokeWidth={4} strokeLinecap="round" />; })}
        {/* cartílago / músculo */}
        <rect x={-400} y={sg > 0 ? y0 + 240 : y0 - 400} width={1960} height={160} fill={sg > 0 ? '#bfe0f0' : mix('#e05060', '#ff3040', musculo)} {...P} strokeWidth={7} />
        {sg < 0 && Array.from({ length: 5 }).map((_, i) => <path key={'m' + i} d={`M-400,${y0 - 376 + i * 28} Q540,${y0 - 376 + i * 28 - 14 * musculo} 1560,${y0 - 376 + i * 28}`} fill="none" stroke="#ffb0b0" strokeWidth={6} opacity={0.55} />)}
        {sg > 0 && Array.from({ length: 26 }).map((_, i) => <ellipse key={'k' + i} cx={-360 + i * 74} cy={y0 + 290 + (i % 2) * 58} rx={16} ry={11} fill="#7ab0cc" opacity={0.8} />)}
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={id + 'a'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#ffc8d4', '#ff6a6a', hincha)} /><stop offset="1" stopColor={mix('#f07090', '#c01a30', hincha)} /></linearGradient>
        <linearGradient id={id + 'b'} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={mix('#ffc8d4', '#ff6a6a', hincha)} /><stop offset="1" stopColor={mix('#f07090', '#c01a30', hincha)} /></linearGradient>
      </defs>
      <rect x={-400} y={-100} width={1960} height={2200} fill="#3a0a1e" />
      {pared(-1)}{pared(1)}
      {children}
      <g transform={`translate(540,${1060 - g - 100})`}><Ojitos sep={56} r={32} tipo={cara} piel="#ff9ab0" /></g>
      <g transform={`translate(540,${1060 + g + 70})`}><Boquita tipo={caraBoca} w={34} /></g>
    </g>
  );
};

/** Cabeza de perfil (mira a la derecha) con oído, trompa y cavidad nasal. t 0-1 = luz que viaja de la nariz al oído */
export const CabezaOidoNariz: React.FC<{ x: number; y: number; s?: number; t?: number; piel?: string; abre?: number }> = ({ x, y, s = 1, t = 0, piel = '#e0a878', abre = 0 }) => {
  const f = useCurrentFrame();
  const id = 'cn' + uid(useId());
  const px = 96 - 116 * t, py = 72 - 58 * t;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <radialGradient id={id} cx="40%" cy="30%" r="80%"><stop offset="0" stopColor={mix(piel, '#fff', 0.35)} /><stop offset="1" stopColor={mix(piel, '#5a2a10', 0.2)} /></radialGradient>
        <filter id={id + 'b'} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <path d="M-150,170 Q-210,40 -170,-90 Q-120,-230 30,-230 Q170,-220 200,-90 Q210,-30 240,20 Q250,40 225,48 L215,80 Q225,110 200,120 Q210,150 170,160 Q140,170 120,170 L110,300 L-110,300 Z" fill={`url(#${id})`} {...P} />
      <path d="M-172,-60 Q-150,-250 40,-246 Q180,-236 204,-96 Q150,-150 60,-150 Q-60,-150 -80,-60 Q-110,-20 -172,-60 Z" fill="#4a2a18" {...P} strokeWidth={5} />
      {/* cavidad nasal con cornetes, boca y garganta */}
      <path d="M222,38 Q200,-12 150,-14 Q100,-14 84,30 L84,170 Q80,230 84,300 L52,300 Q50,200 52,120 Q48,20 80,-14 Q130,-46 184,-30 Q214,-16 236,24 Z" fill="#7a1a34" {...P} strokeWidth={4} />
      <path d="M222,38 L96,50 L92,64 L214,62 Z" fill="#ffd0c0" {...P} strokeWidth={3} />
      {[-10, 10, 28].map((yy) => <path key={yy} d={`M112,${yy} q44,-14 84,4`} fill="none" stroke="#ff9ab0" strokeWidth={10} strokeLinecap="round" />)}
      <path d="M212,92 Q150,74 104,84 L104,130 Q160,112 206,104 Z" fill="#e0506a" {...P} strokeWidth={3} />
      {/* trompa */}
      <path d="M-20,14 Q40,34 88,66" fill="none" stroke="#ffd23f" strokeWidth={46} strokeLinecap="round" opacity={0.35 + 0.2 * Math.sin(f / 4)} filter={`url(#${id}b)`} />
      <path d="M-20,14 Q40,34 88,66" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M-20,14 Q40,34 88,66" fill="none" stroke="#ff9ab0" strokeWidth={18} strokeLinecap="round" />
      <path d="M-20,14 Q40,34 88,66" fill="none" stroke="#4a0e24" strokeWidth={4 + 8 * abre} strokeLinecap="round" />
      {/* oído */}
      <circle cx={-34} cy={8} r={26} fill="#a83a58" {...P} strokeWidth={4} /><path d="M-52,-8 Q-44,8 -52,24" fill="none" stroke="#ffe4ea" strokeWidth={6} strokeLinecap="round" />
      <path d="M-66,-34 Q-112,-50 -112,6 Q-110,46 -78,52 Q-60,50 -62,24 Z" fill={mix(piel, '#fff', 0.15)} {...P} strokeWidth={5} /><path d="M-76,-16 Q-98,-20 -96,10 Q-94,30 -80,30" fill="none" stroke="#a86a40" strokeWidth={6} strokeLinecap="round" />
      {t > 0 && <><circle cx={px} cy={py} r={22} fill="#9af0ff" opacity={0.6} filter={`url(#${id}b)`} /><circle cx={px} cy={py} r={9} fill="#6ec8ff" stroke={INK} strokeWidth={3} /></>}
      <circle cx={164} cy={-60} r={11} fill={INK} /><circle cx={168} cy={-64} r={4} fill="#fff" /><path d="M140,-92 q24,-14 48,0" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

/** Nube caricatura */
export const Nube: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-130,40 Q-190,30 -170,-20 Q-150,-60 -100,-46 Q-80,-110 -10,-100 Q50,-100 64,-50 Q130,-66 150,-10 Q160,40 110,40 Z" fill="#fff" {...P} strokeWidth={5} />
    <path d="M-130,40 Q-40,14 110,40 Z" fill="#cfe4f8" />
  </g>
);

/** Cielo de día con nubes que pasan (vel) */
export const Cielo: React.FC<{ vel?: number; sube?: number; children?: React.ReactNode; tarde?: boolean }> = ({ vel = 4, sube = 0, children, tarde = false }) => {
  const f = useCurrentFrame();
  const id = 'ci' + uid(useId());
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tarde ? '#5a4ab0' : '#1a5ab8'} /><stop offset="1" stopColor={tarde ? '#ffb070' : '#9adcff'} /></linearGradient></defs>
      <rect x={-600} y={-600} width={2300} height={3200} fill={`url(#${id})`} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 1500 - ((f * vel * (0.6 + rnd(i) * 0.8) + rnd(i + 4) * 2000) % 2000), y = ((480 + i * 170 - f * sube * (0.7 + rnd(i + 2))) % 1900 + 1900) % 1900 + 100;
        return <Nube key={i} x={x} y={y} s={0.6 + rnd(i + 6) * 0.8} o={0.92} />;
      })}
      {children}
    </g>
  );
};

/** Avión por fuera con carita (mira a la derecha). r = inclinación; ruedas 0-1 */
export const Avion: React.FC<{ x: number; y: number; s?: number; r?: number; ruedas?: number; ojos?: Ojos; boca?: BocaN }> = ({ x, y, s = 1, r = 0, ruedas = 0, ojos = 'feliz', boca = 'sonrisa' }) => {
  const f = useCurrentFrame();
  const id = 'av' + uid(useId());
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 9) * 8}) rotate(${r}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.55" stopColor="#eef4fa" /><stop offset="1" stopColor="#9ab4cc" /></linearGradient></defs>
      <path d="M-60,-40 L-190,-210 L-110,-210 L70,-50 Z" fill="#b8c8d8" {...P} />
      <path d="M-380,-40 L-470,-230 L-380,-230 L-270,-70 Z" fill="#ff5a5a" {...P} strokeWidth={8} />
      {ruedas > 0 && [-110, 250].map((wx) => <g key={wx} transform={`translate(${wx},${70 + ruedas * 50})`}><rect x={-8} y={-60} width={16} height={60} fill="#6a7a8a" {...P} strokeWidth={4} /><circle r={30} fill="#2a2a36" {...P} /><circle r={12} fill="#c8ccd8" /></g>)}
      <path d="M-430,-60 Q-300,-104 200,-104 Q390,-96 420,0 Q400,86 200,92 L-120,92 Q-330,60 -430,-60 Z" fill={`url(#${id})`} {...P} strokeWidth={8} />
      <path d="M-392,-30 Q-200,30 416,14 Q414,30 404,40 Q-200,60 -340,8 Z" fill="#2f6ae0" />
      {Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={-250 + i * 52} y={-62} width={32} height={42} rx={14} fill="#6ec8ff" {...P} strokeWidth={4} /><path d={`M${-244 + i * 52},-34 L${-230 + i * 52},-56`} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>)}
      <g transform="translate(290,-34)"><Ojitos sep={42} r={32} tipo={ojos} piel="#eef4fa" mira={[0.7, 0.4]} /></g><Boquita x={330} y={34} tipo={boca} w={24} />
      <path d="M40,30 L-160,220 L-60,220 L170,40 Z" fill="#dce6f0" {...P} strokeWidth={8} />
      <g transform="translate(20,140)"><rect x={-70} y={-34} width={140} height={68} rx={32} fill="#ff5a5a" {...P} /><ellipse cx={66} cy={0} rx={14} ry={30} fill="#2a2a36" {...P} strokeWidth={4} /></g>
    </g>
  );
};

/** Cabina de avión: paneles, ventanillas ovaladas con cielo, compartimentos, asientos detrás de los pasajeros (asientos = x de cada uno) y mesita delante. noche = luz baja */
export const Cabina: React.FC<{ asientos?: number[]; asientoY?: number; children?: React.ReactNode; noche?: boolean; baja?: number; delante?: React.ReactNode }> = ({ asientos = [540], asientoY = 1000, children, noche = false, baja = 0, delante }) => {
  const f = useCurrentFrame();
  const id = 'cb' + uid(useId());
  const p = noche ? '#3a4a78' : '#c8d8e8', p2 = noche ? '#2a3660' : '#a8bccf';
  return (
    <g>
      <defs><clipPath id={id}>{[-160, 140, 440, 740, 1040].map((x) => <rect key={x} x={x + 14} y={654} width={152} height={222} rx={70} />)}</clipPath></defs>
      <rect x={-500} y={-400} width={2100} height={2800} fill={p} />
      {/* compartimentos de equipaje */}
      <path d="M-500,-400 L1600,-400 L1600,470 Q540,540 -500,470 Z" fill={noche ? '#4a5a8a' : '#e8f0f8'} {...P} />
      {[-180, 180, 540, 900, 1260].map((x) => <line key={x} x1={x} y1={-400} x2={x} y2={506} stroke={p2} strokeWidth={8} />)}
      {[0, 360, 720, 1080].map((x) => <g key={x}><rect x={x - 40} y={452} width={80} height={20} rx={10} fill="#8a9ab0" {...P} strokeWidth={4} /></g>)}
      <rect x={-500} y={560} width={2100} height={16} fill={noche ? '#6a8aff' : '#fff'} opacity={0.6} />
      {/* ventanillas */}
      {[-160, 140, 440, 740, 1040].map((x) => <rect key={x} x={x - 6} y={634} width={192} height={262} rx={90} fill={noche ? '#5a6a9a' : '#f4f8fc'} {...P} />)}
      <g clipPath={`url(#${id})`}>
        <rect x={-300} y={600} width={1600} height={320} fill={noche ? '#141a40' : '#5ab8f4'} />
        {noche ? Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-160 + rnd(i) * 1400} cy={650 + rnd(i + 5) * 230} r={3 + rnd(i + 2) * 3} fill="#fff" />)
          : [0, 1, 2, 3].map((k) => <Nube key={k} x={1300 - ((f * 7 + k * 420) % 1700)} y={720 + (k % 2) * 90 - baja * ((f * 2) % 60)} s={0.55} />)}
        {[-160, 140, 440, 740, 1040].map((x) => <path key={x} d={`M${x + 30},840 L${x + 90},660 L${x + 120},660 L${x + 60},860 Z`} fill="#fff" opacity={0.25} />)}
      </g>
      <rect x={-500} y={960} width={2100} height={1400} fill={p2} {...P} /><rect x={-500} y={960} width={2100} height={34} fill={noche ? '#4a5a8a' : '#dce8f2'} />
      {/* asientos */}
      {asientos.map((x) => <g key={x} transform={`translate(${x},${asientoY})`}>
        <path d="M-210,560 L-190,-160 Q-180,-300 -100,-310 L100,-310 Q180,-300 190,-160 L210,560 Z" fill="#2f5ab0" {...P} strokeWidth={8} />
        <path d="M-150,-150 Q-140,-270 -80,-274 L80,-274 Q140,-270 150,-150 Q0,-120 -150,-150 Z" fill="#4a7ae0" {...P} strokeWidth={5} />
        <path d="M-150,540 L-140,-100 Q0,-70 140,-100 L150,540" fill="#3a68c8" />
        <rect x={-120} y={-296} width={240} height={90} rx={20} fill="#fff" opacity={0.85} stroke={INK} strokeWidth={4} />
      </g>)}
      {children}
      {/* respaldos de adelante */}
      {asientos.map((x) => <g key={'d' + x}>
        <path d={`M${x - 230},2300 L${x - 210},${asientoY + 440} Q${x - 200},${asientoY + 390} ${x - 150},${asientoY + 385} L${x + 150},${asientoY + 385} Q${x + 200},${asientoY + 390} ${x + 210},${asientoY + 440} L${x + 230},2300 Z`} fill="#274c98" {...P} strokeWidth={8} />
        <rect x={x - 130} y={asientoY + 430} width={260} height={150} rx={14} fill="#1a2440" {...P} strokeWidth={5} /><path d={`M${x - 110},${asientoY + 550} l60,-60 l50,34 l70,-60`} fill="none" stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />
      </g>)}
      {delante}
      {noche && <rect x={-500} y={-400} width={2100} height={2800} fill="#0a1040" opacity={0.18} />}
    </g>
  );
};

/** Sala de espera del aeropuerto: ventanal con aviones, tablero con filas, asientos y maletas */
export const Aeropuerto: React.FC<{ children?: React.ReactNode; piso?: number; banca?: boolean }> = ({ children, piso = 1440, banca = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#4a5a7a" />
      <rect x={-60} y={500} width={1200} height={760} fill="#8ad4ff" {...P} strokeWidth={10} />
      {[0, 1, 2].map((k) => <Nube key={k} x={1300 - ((f * 1.6 + k * 480) % 1600)} y={600 + k * 80} s={0.6} />)}
      <rect x={-60} y={1090} width={1200} height={170} fill="#8a94a4" /><path d="M-60,1180 L1140,1180" stroke="#fff" strokeWidth={10} strokeDasharray="70 50" />
      <Avion x={(f * 3) % 1700 - 300} y={960} s={0.46} r={-6} />
      {[340, 740].map((x) => <rect key={x} x={x} y={500} width={18} height={760} fill="#2a3448" {...P} strokeWidth={4} />)}
      <path d="M20,1240 L260,520 L320,520 L80,1240 Z" fill="#fff" opacity={0.13} />
      <rect x={-400} y={1260} width={1880} height={piso - 1260} fill="#3a4866" {...P} />
      <rect x={-400} y={piso} width={1880} height={900} fill="#c8ccd8" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-400 + i * 240},${piso} l-160,900`} stroke="#a8aebc" strokeWidth={6} />)}
      {[-20, 1090].map((x, i) => <g key={x} transform={`translate(${x},${piso + 60})`}>
        <rect x={-14} y={-260} width={10} height={90} fill="#5a6474" /><rect x={14} y={-260} width={10} height={90} fill="#5a6474" /><rect x={-20} y={-272} width={52} height={16} rx={8} fill="#2a2a36" />
        <rect x={-90} y={-180} width={190} height={240} rx={22} fill={i ? '#ffd23f' : '#ff5a8a'} {...P} />{[-40, 6, 52].map((dx) => <rect key={dx} x={dx} y={-170} width={8} height={220} fill="#000" opacity={0.14} />)}
        <circle cx={-60} cy={68} r={14} fill="#2a2a36" /><circle cx={70} cy={68} r={14} fill="#2a2a36" />
      </g>)}
      {children}
      {/* respaldos de la fila de enfrente */}
      {banca && [-240, 130, 500, 870, 1240].map((x) => <g key={'b' + x}><rect x={x - 170} y={piso + 20} width={340} height={360} rx={46} fill="#2fb5a6" {...P} strokeWidth={8} /><rect x={x - 136} y={piso + 50} width={272} height={150} rx={26} fill="#5ad0c2" {...P} strokeWidth={4} /></g>)}
      {banca && <rect x={-400} y={piso + 330} width={1880} height={34} fill="#5a6474" {...P} />}
    </g>
  );
};
