/**
 * Piezas sobre la vista (2026-12-01): calle detallada con parada de autobús, desenfoque de miope,
 * ojo en corte, ojo de frente (macro con párpados), retina con imagen y cámara antigua de cajón.
 * Todo en coordenadas de lienzo 1080x1920, contorno INK y colores planos con luces y sombras.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, lin, rnd } from './base';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

/** Desenfoque de miope: copias desplazadas en círculo + bruma. (feGaussianBlur no sale en el render) */
export const Borroso: React.FC<{ v: number; bruma?: string; children: React.ReactNode }> = ({ v, bruma = '#dff1ff', children }) => {
  if (v < 0.5) return <g>{children}</g>;
  const d = v * 2.4;
  return (
    <g>
      <g opacity={0.42}>{children}</g>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <g key={i} transform={`translate(${Math.cos(a) * d},${Math.sin(a) * d})`} opacity={0.16}>{children}</g>;
      })}
      <rect x={-600} y={-600} width={2400} height={3200} fill={bruma} opacity={Math.min(0.32, v * 0.035)} />
    </g>
  );
};

/** Nube */
const Nube: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,30 Q-130,-20 -80,-24 Q-70,-70 -20,-60 Q10,-96 60,-64 Q110,-70 112,-20 Q150,-10 130,30 Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-100,24 Q0,40 120,22" fill="none" stroke="#d6ecfa" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Edificio con ventanas, toldo y azotea */
const Edificio: React.FC<{ x: number; y: number; w: number; c: string; cs: string; toldo?: string; seed: number }> = ({ x, y, w, c, cs, toldo, seed }) => {
  const h = 1180 - y;
  const cols = Math.max(2, Math.floor(w / 80));
  const filas = Math.floor((h - 220) / 110);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={c} {...P} />
      <rect x={x + w * 0.72} y={y + 4} width={w * 0.28 - 4} height={h - 8} fill={cs} />
      <rect x={x - 10} y={y - 24} width={w + 20} height={30} rx={6} fill={cs} {...P} strokeWidth={5} />
      {rnd(seed) > 0.4 && <g><rect x={x + w * 0.2} y={y - 90} width={50} height={66} fill="#8a8aa0" {...P} strokeWidth={4} /><path d={`M${x + w * 0.2 - 8},${y - 90} h66`} stroke={INK} strokeWidth={6} /></g>}
      {Array.from({ length: filas }).map((_, r) => Array.from({ length: cols }).map((__, k) => {
        const wx = x + 22 + k * ((w - 44) / cols), wy = y + 40 + r * 110;
        const luz = rnd(seed * 7 + r * 3 + k) > 0.55;
        return (
          <g key={`${r}-${k}`}>
            <rect x={wx} y={wy} width={(w - 44) / cols - 18} height={70} rx={6} fill={luz ? '#ffe9a8' : '#a8d8f0'} stroke={INK} strokeWidth={4} />
            <path d={`M${wx + 6},${wy + 60} l${(w - 44) / cols - 34},-48`} stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
            <rect x={wx - 4} y={wy + 68} width={(w - 44) / cols - 10} height={8} fill={cs} stroke={INK} strokeWidth={3} />
          </g>
        );
      }))}
      {toldo && (
        <g>
          <path d={`M${x + 10},${h + y - 190} h${w - 20} l20,60 h${-w - 20} Z`} fill={toldo} {...P} strokeWidth={5} />
          {Array.from({ length: Math.floor(w / 40) }).map((_, i) => <path key={i} d={`M${x + 10 + i * 40 + 20},${h + y - 190} l${i * 1.2},60 h20 l${-i * 1.2},-60 Z`} fill="#fff" opacity={0.8} />)}
          <rect x={x + w * 0.3} y={h + y - 120} width={w * 0.4} height={120} fill="#5a3a2a" {...P} strokeWidth={5} />
          <rect x={x + w * 0.34} y={h + y - 108} width={w * 0.32} height={56} fill="#a8d8f0" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** Árbol de calle */
const Arbol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 30) * 1.5})`}>
      <path d="M-16,0 L-10,-170 L10,-170 L16,0 Z" fill="#8a5a3a" {...P} />
      {[[-60, -230, 80], [50, -240, 85], [0, -300, 95], [-20, -200, 70], [60, -180, 60]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#3fae5a' : '#4ccf6a'} {...P} />
      ))}
      {[[-40, -300], [20, -330], [70, -240]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={16} fill="#7ee08e" />)}
    </g>
  );
};

/**
 * Calle con cielo, nubes, sol, edificios, árboles, farola y parada del 27.
 * blur desenfoca lo lejano (todo lo que no es la banqueta). children se dibujan delante, en la banqueta.
 */
export const Calle: React.FC<{ blur: number; children?: React.ReactNode; bus?: number }> = ({ blur, children, bus = -1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-600} y={-600} width={2400} height={1800} fill="#8fd6ff" />
      <rect x={-600} y={420} width={2400} height={400} fill="#b4e4ff" />
      <rect x={-600} y={700} width={2400} height={500} fill="#d4f0ff" />
      <Borroso v={blur}>
        <g transform="translate(860,520)">
          <circle r={90} fill="#ffd23f" {...P} />
          {Array.from({ length: 10 }).map((_, i) => { const a = i / 10 * Math.PI * 2 + f / 120; return <line key={i} x1={Math.cos(a) * 112} y1={Math.sin(a) * 112} x2={Math.cos(a) * 150} y2={Math.sin(a) * 150} stroke="#ffd23f" strokeWidth={12} strokeLinecap="round" />; })}
        </g>
        <Nube x={180 + (f * 0.6) % 300} y={560} s={0.9} />
        <Nube x={620 - (f * 0.4) % 200} y={680} s={0.6} />
        {/* ciudad lejana */}
        {[[-200, 760, 180], [-20, 700, 140], [140, 740, 160], [620, 720, 150], [780, 760, 200], [1000, 700, 180]].map(([x, y, w], i) => (
          <rect key={i} x={x} y={y} width={w} height={500} fill={['#9fb8d8', '#b0c4e0', '#a4bcdc'][i % 3]} stroke={INK} strokeWidth={4} />
        ))}
        <Edificio x={-180} y={760} w={300} c="#f4a261" cs="#d98848" toldo="#e8453a" seed={1} />
        <Edificio x={140} y={830} w={240} c="#e76f51" cs="#c4553a" seed={2} />
        <Edificio x={660} y={700} w={260} c="#2a9d8f" cs="#1f7a70" toldo="#ffd23f" seed={3} />
        <Edificio x={940} y={790} w={320} c="#e9c46a" cs="#c9a44a" seed={4} />
        <Arbol x={430} y={1180} s={0.9} />
        <Arbol x={1060} y={1190} s={0.75} />
        {/* parada del 27 con banca */}
        <g transform="translate(800,880)">
          <rect x={-10} y={0} width={20} height={300} fill="#6a6a7a" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-12} r={72} fill="#3f7fe0" {...P} />
          <circle cx={0} cy={-12} r={56} fill="none" stroke="#fff" strokeWidth={6} />
          <text x={0} y={14} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={66} fill="#fff">27</text>
          <rect x={30} y={210} width={170} height={20} rx={6} fill="#c8884f" {...P} strokeWidth={4} />
          <path d="M50,230 v60 M180,230 v60" stroke={INK} strokeWidth={8} />
        </g>
        {/* farola */}
        <g transform="translate(560,1180)">
          <rect x={-8} y={-420} width={16} height={420} fill="#3a3a4a" stroke={INK} strokeWidth={4} />
          <path d="M0,-420 q60,-30 90,0" fill="none" stroke={INK} strokeWidth={12} />
          <path d="M70,-424 h44 l-8,26 h-28 Z" fill="#ffe27a" {...P} strokeWidth={4} />
        </g>
        {/* autobús que pasa */}
        {bus >= 0 && bus <= 1 && (
          <g transform={`translate(${lin(bus, [0, 1], [1500, -900])},1010)`}>
            <rect x={0} y={0} width={620} height={190} rx={26} fill="#ff8a3d" {...P} />
            {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={40 + k * 112} y={26} width={90} height={70} rx={10} fill="#a8d8f0" stroke={INK} strokeWidth={4} />)}
            <rect x={0} y={120} width={620} height={18} fill="#fff" opacity={0.7} />
            {[120, 500].map((x) => <circle key={x} cx={x} cy={190} r={40} fill="#2a2a34" {...P} />)}
          </g>
        )}
      </Borroso>
      {/* banqueta y calle (siempre nítidas: están cerca) */}
      <rect x={-600} y={1180} width={2400} height={130} fill="#c8c4cc" {...P} />
      {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={-560 + i * 110} y1={1180} x2={-580 + i * 110} y2={1310} stroke="#a8a4ac" strokeWidth={5} />)}
      <rect x={-600} y={1310} width={2400} height={26} fill="#8a8690" {...P} strokeWidth={5} />
      <rect x={-600} y={1336} width={2400} height={900} fill="#5a5a66" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-560 + i * 220} y={1560} width={120} height={18} rx={8} fill="#f4f1ea" />)}
      {children}
    </g>
  );
};

/** Vista en primera persona: calle borrosa enmarcada por párpados (a = abertura 0..1) */
export const VistaPOV: React.FC<{ blur: number; a: number }> = ({ blur, a }) => {
  const f = useCurrentFrame();
  const h = (1 - a) * 760;
  return (
    <g>
      <g transform={`translate(${Math.sin(f / 25) * 10},${Math.sin(f / 31) * 8 - 200}) scale(1.25) translate(-110,-40)`}><Calle blur={blur} /></g>
      <path d={`M-100,-100 H1180 V${180 + h} Q540,${380 + h} -100,${180 + h} Z`} fill="#2a1418" />
      <path d={`M-100,2020 H1180 V${1740 - h * 0.8} Q540,${1540 - h * 0.8} -100,${1740 - h * 0.8} Z`} fill="#2a1418" />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 40 + i * 76, y = 180 + h + Math.sin((x / 1080) * Math.PI) * 190;
        return <line key={i} x1={x} y1={y - 12} x2={x + (x - 540) * 0.06} y2={y + 46} stroke="#2a1418" strokeWidth={12} strokeLinecap="round" />;
      })}
    </g>
  );
};

/**
 * Ojo en corte (de lado). Rayos que entran por la izquierda, cristalino, retina con mancha.
 * a = abertura de los párpados (1 abierto, ~0.3 entrecerrado). foco = x donde se cruzan los rayos (miopía: antes de la retina).
 */
export const OjoCorte: React.FC<{ a: number; foco?: number; rayos?: number; piel?: string; iris?: string }> = ({ a, foco = 640, rayos = 1, piel = '#f1b38a', iris = '#6b3a20' }) => {
  const f = useCurrentFrame();
  const cy = 1050, lx = 360, rx = 830;
  const ys = [-130, -90, -45, 0, 45, 90, 130];
  const pasa = (y: number) => Math.abs(y) <= a * 140 + 4;
  const k = (rx - foco) / (foco - lx);
  const mancha = Math.max(...ys.filter(pasa).map((y) => Math.abs(y))) * k + 8;
  const lid = (1 - a) * 150;
  return (
    <g>
      {/* nervio óptico */}
      <path d={`M${rx + 10},${cy - 46} Q${rx + 120},${cy - 60} ${rx + 260},${cy - 30} L${rx + 260},${cy + 40} Q${rx + 120},${cy + 60} ${rx + 10},${cy + 46} Z`} fill="#f6c08a" {...P} />
      <path d={`M${rx + 40},${cy - 20} Q${rx + 140},${cy - 26} ${rx + 250},${cy - 8}`} fill="none" stroke="#e0a070" strokeWidth={6} />
      {/* globo */}
      <circle cx={600} cy={cy} r={262} fill="#fdf3ee" {...P} />
      <path d={`M${600 + 262 * Math.cos(-1.1)},${cy + 262 * Math.sin(-1.1)} A262,262 0 0 1 ${600 + 262 * Math.cos(1.1)},${cy + 262 * Math.sin(1.1)}`} fill="none" stroke="#c0506a" strokeWidth={14} />
      <path d={`M${600 + 240 * Math.cos(-1.05)},${cy + 240 * Math.sin(-1.05)} A240,240 0 0 1 ${600 + 240 * Math.cos(1.05)},${cy + 240 * Math.sin(1.05)}`} fill="none" stroke="#f08aa0" strokeWidth={26} />
      <ellipse cx={600} cy={cy + 150} rx={200} ry={70} fill="#f2dcd4" opacity={0.6} />
      <ellipse cx={520} cy={cy - 170} rx={90} ry={34} fill="#fff" opacity={0.8} />
      {/* venitas */}
      {[[-1.9, 0], [2.0, 1], [-2.4, 2], [2.5, 3]].map(([ang, s], i) => {
        const x0 = 600 + 258 * Math.cos(ang), y0 = cy + 258 * Math.sin(ang);
        return <path key={i} d={`M${x0},${y0} q${-Math.cos(ang) * 30},${-Math.sin(ang) * 24 + (s % 2 ? 10 : -10)} ${-Math.cos(ang) * 60},${-Math.sin(ang) * 40}`} fill="none" stroke="#e05a6a" strokeWidth={4} strokeLinecap="round" />;
      })}
      <circle cx={rx - 14} cy={cy} r={14} fill="#ffd23f" stroke={INK} strokeWidth={3} />
      {/* córnea, iris y cristalino */}
      <path d={`M${lx - 30},${cy - 130} Q${lx - 100},${cy} ${lx - 30},${cy + 130}`} fill="#cfeaff" fillOpacity={0.7} {...P} strokeWidth={5} />
      <rect x={lx - 22} y={cy - 150} width={20} height={88} rx={8} fill={iris} stroke={INK} strokeWidth={4} />
      <rect x={lx - 22} y={cy + 62} width={20} height={88} rx={8} fill={iris} stroke={INK} strokeWidth={4} />
      <ellipse cx={lx + 14} cy={cy} rx={36} ry={112} fill="#bde3ff" {...P} strokeWidth={5} />
      <ellipse cx={lx + 4} cy={cy - 50} rx={9} ry={28} fill="#fff" opacity={0.85} />
      {/* rayos */}
      <g opacity={rayos}>
        {ys.map((y, i) => {
          const ok = pasa(y);
          const d = ok ? `M-200,${cy + y} L${lx},${cy + y} L${rx},${cy - y * k}` : `M-200,${cy + y} L${180},${cy + y}`;
          return (
            <g key={i} opacity={ok ? 1 : 0.45}>
              <path d={d} fill="none" stroke="#ffd23f" strokeWidth={22} strokeLinecap="round" opacity={0.25} />
              <path d={d} fill="none" stroke="#ffe27a" strokeWidth={8} strokeLinecap="round" strokeDasharray="34 16" strokeDashoffset={-f * 4} />
              {!ok && <circle cx={180} cy={cy + y} r={10 + Math.sin(f / 3 + i) * 3} fill="#fff" opacity={0.7} />}
            </g>
          );
        })}
        <g transform={`translate(${foco},${cy}) rotate(${f * 3}) scale(${1 + Math.sin(f / 4) * 0.15})`}>
          <path d="M0,-26 L6,-6 L26,0 L6,6 L0,26 L-6,6 L-26,0 L-6,-6 Z" fill="#fff" stroke="#ffd23f" strokeWidth={4} />
        </g>
      </g>
      {/* mancha en la retina */}
      <ellipse cx={rx - 4} cy={cy} rx={34} ry={mancha + 14} fill="#ffd23f" opacity={0.25} />
      <ellipse cx={rx - 4} cy={cy} rx={20} ry={mancha} fill="#ffd23f" opacity={0.85} stroke={INK} strokeWidth={4} />
      {/* párpados de lado */}
      <path d={`M150,${cy - 520} L290,${cy - 520} L290,${cy - 300 + lid} Q240,${cy - 140 + lid} 160,${cy - 150 + lid} Z`} fill={piel} {...P} />
      <path d={`M150,${cy + 520} L290,${cy + 520} L290,${cy + 300 - lid * 0.9} Q240,${cy + 140 - lid * 0.9} 160,${cy + 150 - lid * 0.9} Z`} fill={piel} {...P} />
      {[0, 1, 2].map((i) => <line key={i} x1={170 + i * 22} y1={cy - 150 + lid + i * 4} x2={150 + i * 26} y2={cy - 120 + lid + i * 6} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

/** Ojo de frente (macro): almendra con iris estriado; entre 0..1 cierra los párpados; rayos que entran a la pupila */
export const OjoFrente: React.FC<{ x: number; y: number; s?: number; entre: number; piel?: string; pielS?: string; iris?: string; rayos?: boolean; mira?: number }> = ({ x, y, s = 1, entre, piel = '#f1b38a', pielS = '#dc9670', iris = '#6b3a20', rayos = true, mira = 0 }) => {
  const f = useCurrentFrame();
  const sup = -150 + entre * 120, inf = 150 - entre * 85;
  const n = Math.round(9 - entre * 6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-800} y={-800} width={1600} height={1600} fill={piel} />
      <ellipse cx={0} cy={420} rx={600} ry={200} fill={pielS} opacity={0.35} />
      <path d="M-420,-260 Q0,-420 420,-260" fill="none" stroke={pielS} strokeWidth={30} strokeLinecap="round" />
      <path d="M-300,-330 Q0,-400 300,-330" fill="none" stroke="#3a2414" strokeWidth={46} strokeLinecap="round" />
      <defs><clipPath id="almendra"><path d={`M-330,0 Q0,${sup * 1.9} 330,0 Q0,${inf * 1.9} -330,0 Z`} /></clipPath></defs>
      <path d="M-330,0 Q0,-285 330,0 Q0,285 -330,0 Z" fill="#fff" />
      <g clipPath="url(#almendra)">
        <path d="M-330,0 Q0,-285 330,0 Q0,285 -330,0 Z" fill="#fff" />
        <circle cx={mira * 60} cy={0} r={130} fill={iris} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 24 }).map((_, i) => { const a = i / 24 * Math.PI * 2; return <line key={i} x1={mira * 60 + Math.cos(a) * 60} y1={Math.sin(a) * 60} x2={mira * 60 + Math.cos(a) * 124} y2={Math.sin(a) * 124} stroke="#fff" strokeOpacity={0.18} strokeWidth={6} />; })}
        <circle cx={mira * 60} cy={0} r={130} fill="none" stroke={INK} strokeOpacity={0.4} strokeWidth={14} />
        <circle cx={mira * 60} cy={0} r={58} fill={INK} />
        <circle cx={mira * 60 - 40} cy={-46} r={26} fill="#fff" />
        <circle cx={mira * 60 + 44} cy={40} r={10} fill="#fff" />
        <path d="M-300,40 Q0,200 300,40" fill="none" stroke="#e8eef6" strokeWidth={24} />
      </g>
      {/* párpados */}
      <path d={`M-360,-800 H360 V0 L330,0 Q0,${sup * 1.9} -330,0 L-360,0 Z`} fill={piel} />
      <path d={`M-360,800 H360 V0 L330,0 Q0,${inf * 1.9} -330,0 L-360,0 Z`} fill={piel} />
      <path d={`M-330,0 Q0,${sup * 1.9} 330,0`} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
      <path d={`M-330,0 Q0,${inf * 1.9} 330,0`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M-300,${sup * 1.9 * 0.55 - 40} Q0,${sup * 1.9 - 50} 300,${sup * 1.9 * 0.55 - 40}`} fill="none" stroke={pielS} strokeWidth={8} strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => {
        const t = (i + 1) / 10, px = -330 + t * 660, py = 2 * t * (1 - t) * sup * 1.9;
        return <path key={i} d={`M${px},${py} q${(px) * 0.06},-30 ${(px) * 0.1},-56`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />;
      })}
      {/* rayos hacia la pupila */}
      {rayos && Array.from({ length: n }).map((_, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1);
        const yy = (t - 0.5) * (sup * -1.2 + inf * 1.2) * 0.9;
        return <line key={i} x1={-560} y1={yy - 260} x2={mira * 60} y2={yy * 0.15} stroke="#ffe27a" strokeWidth={9} strokeDasharray="30 16" strokeDashoffset={-f * 4} opacity={0.9} />;
      })}
    </g>
  );
};

/** Retina vista de frente con la imagen del letrero del 27: blur grande = borroso, 0 = nítido */
export const Retina: React.FC<{ x: number; y: number; s?: number; blur: number }> = ({ x, y, s = 1, blur }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={360} fill="#f08a7a" {...P} />
    <circle r={330} fill="#f4a08a" />
    <circle cx={150} cy={20} r={56} fill="#ffd8a0" stroke={INK} strokeWidth={5} />
    {[[-0.5, 1], [0.4, -1], [2.6, 1], [3.6, -1], [1.6, 1], [4.6, -1]].map(([a, sg], i) => (
      <path key={i} d={`M150,20 Q${150 + Math.cos(a) * 120},${20 + Math.sin(a) * 120 + sg * 40} ${150 + Math.cos(a) * 320},${20 + Math.sin(a) * 260}`} fill="none" stroke="#c0304a" strokeWidth={i % 2 ? 10 : 14} strokeLinecap="round" />
    ))}
    <circle cx={-60} cy={0} r={40} fill="#e0705a" opacity={0.6} />
    <g transform="translate(-60,0) rotate(180)">
      <Borroso v={blur} bruma="#f4a08a">
        <circle r={110} fill="#3f7fe0" stroke={INK} strokeWidth={6} />
        <circle r={86} fill="none" stroke="#fff" strokeWidth={8} />
        <text x={0} y={34} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={100} fill="#fff">27</text>
      </Borroso>
    </g>
  </g>
);

/** Cámara antigua de cajón en corte, con árbol afuera y la imagen de cabeza en el vidrio esmerilado del fondo */
export const CamaraCaja: React.FC<{ t: number; cara?: boolean }> = ({ t, cara = true }) => {
  const f = useCurrentFrame();
  const ArbolMini = () => (
    <g>
      <rect x={-18} y={0} width={36} height={170} fill="#8a5a3a" {...P} />
      {[[-50, -40, 70], [50, -50, 74], [0, -110, 84]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i === 2 ? '#4ccf6a' : '#3fae5a'} {...P} />)}
      {[[-40, -70], [30, -20], [10, -140], [60, -80]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={14} fill="#e8453a" stroke={INK} strokeWidth={4} />)}
    </g>
  );
  return (
    <g>
      <g transform="translate(70,860)">
        <circle r={70} fill="#ffd23f" {...P} />
        {Array.from({ length: 8 }).map((_, i) => { const a = i / 8 * Math.PI * 2 + f / 60; return <line key={i} x1={Math.cos(a) * 88} y1={Math.sin(a) * 88} x2={Math.cos(a) * 120} y2={Math.sin(a) * 120} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />; })}
      </g>
      <g transform="translate(170,1080)"><ArbolMini /></g>
      <rect x={-200} y={1250} width={560} height={40} rx={10} fill="#7ac47a" {...P} strokeWidth={5} />
      {/* caja de madera */}
      <rect x={440} y={850} width={540} height={460} rx={18} fill="#b8783f" {...P} />
      {[900, 960, 1180, 1250].map((y, i) => <path key={i} d={`M460,${y} q120,${i % 2 ? 12 : -12} 240,0 t240,0`} fill="none" stroke="#9a5f2c" strokeWidth={5} />)}
      {[[440, 850], [980, 850], [440, 1310], [980, 1310]].map(([x, y], i) => <rect key={i} x={x - 22} y={y - 22} width={44} height={44} rx={8} fill="#e0b040" stroke={INK} strokeWidth={4} />)}
      <rect x={480} y={890} width={460} height={380} rx={10} fill="#22140e" />
      {/* vidrio esmerilado del fondo */}
      <rect x={880} y={900} width={46} height={360} rx={6} fill="#e8e4dc" opacity={0.9} stroke={INK} strokeWidth={4} />
      {/* lente de latón */}
      <rect x={404} y={1030} width={50} height={100} rx={10} fill="#e0b040" {...P} strokeWidth={5} />
      <rect x={392} y={1046} width={20} height={68} rx={6} fill="#c8962a" stroke={INK} strokeWidth={4} />
      <circle cx={442} cy={1080} r={8} fill="#fff" />
      {/* tripié */}
      {[[560, 500], [710, 710], [860, 920]].map(([x0, x1], i) => (
        <g key={i}>
          <path d={`M${x0},1310 L${x1},1600`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d={`M${x0},1310 L${x1},1600`} stroke="#8a5a3a" strokeWidth={9} strokeLinecap="round" />
          <circle cx={(x0 + x1) / 2} cy={1455} r={10} fill="#e0b040" stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {/* rayos que se cruzan en el agujerito */}
      <g opacity={t}>
        {[[170, 950, 903, 1230], [170, 1230, 903, 940], [170, 1090, 903, 1085]].map(([x0, y0, x1, y1], i) => (
          <g key={i}>
            <path d={`M${x0},${y0} L442,1080 L${x1},${y1}`} fill="none" stroke="#ffd23f" strokeWidth={20} opacity={0.22} />
            <path d={`M${x0},${y0} L442,1080 L${x1},${y1}`} fill="none" stroke="#ffe27a" strokeWidth={7} strokeDasharray="26 14" strokeDashoffset={-f * 4} />
          </g>
        ))}
        <g transform="translate(903,1100) scale(0.4,-0.4)" opacity={lin(t, [0.4, 1], [0, 1])}><ArbolMini /></g>
      </g>
      {cara && (
        <g transform="translate(710,820)">
          <rect x={-100} y={-74} width={200} height={74} rx={16} fill="#d08f50" {...P} strokeWidth={5} />
          {[-40, 40].map((x) => <g key={x}><ellipse cx={x} cy={-38} rx={20} ry={22} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={x - 6} cy={-36} r={10} fill={INK} /><circle cx={x - 10} cy={-42} r={3} fill="#fff" /></g>)}
        </g>
      )}
    </g>
  );
};
