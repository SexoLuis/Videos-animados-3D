/**
 * Utilería y personajes secundarios reutilizables (mismo estilo: colores planos, contorno INK, ojitos).
 * Bacteria, Gas, Hormona (con accesorios), Corazon, Cifra (número grande permitido), BurbujaSueno,
 * Cobija y CamaPareja (recámara con una o dos personas sentadas en la cama).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, Zzz, rnd } from './base';
import { Ojitos, Boquita } from './Cuerpo';
import { Recamara } from './Escenarios';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
type OjosT = 'normal' | 'feliz' | 'susto' | 'cerrados' | 'sueño' | 'enojo';
type BocaT = 'sonrisa' | 'grande' | 'o' | 'plana' | 'triste' | 'bostezo';

/** Bacteria gelatinosa con pelitos. baila 0-1 hace que rebote. marca = brillo de bacteria "marcada" */
export const Bacteria: React.FC<{ x: number; y: number; s?: number; c?: string; gorro?: boolean; ojos?: OjosT; boca?: BocaT; baila?: number; seed?: number; marca?: boolean; flor?: boolean; casco?: boolean }> = ({ x, y, s = 1, c = '#7ed957', gorro = false, ojos = 'feliz', boca = 'grande', baila = 0, seed = 0, marca = false, flor = false, casco = false }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 4 + seed)) * 26 * baila;
  const sq = 1 + Math.sin(f / 4 + seed) * 0.08 * baila;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s * sq},${s / sq}) rotate(${Math.sin(f / 6 + seed) * 8 * baila})`}>
      {marca && <circle r={110 + Math.sin(f / 3) * 8} fill="#fff6a0" opacity={0.35} />}
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2 + seed;
        return <path key={i} d={`M${Math.cos(a) * 62},${Math.sin(a) * 52} q${Math.cos(a + 0.6) * 18},${Math.sin(a + 0.6) * 18} ${Math.cos(a) * 34},${Math.sin(a) * 30}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      })}
      <ellipse rx={70} ry={58} fill={c} {...P} />
      <ellipse cx={-24} cy={-26} rx={22} ry={11} fill="#fff" opacity={0.4} />
      {[[30, 22], [-36, 24], [10, -34]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={7} fill={mix(c, '#000', 0.25)} />)}
      <Ojitos y={-6} sep={22} r={15} tipo={ojos as any} piel={c} />
      <Boquita y={26} tipo={boca} w={18} />
      {gorro && (
        <g transform="translate(14,-58) rotate(14)">
          <path d="M-26,0 L0,-62 L26,0 Z" fill={['#ff5aa0', '#ffd23f', '#6ec8ff'][seed % 3]} {...P} strokeWidth={4} />
          <circle cx={0} cy={-64} r={9} fill="#fff" {...P} strokeWidth={3} />
        </g>
      )}
      {casco && <path d="M-50,-36 Q-50,-86 0,-86 Q50,-86 50,-36 Z" fill="#ffd23f" {...P} strokeWidth={4} />}
      {marca && <path d="M-6,-70 L-6,-120 L30,-108 L-6,-96" fill="#ff5aa0" {...P} strokeWidth={4} />}
      {flor && (
        <g transform="translate(70,-10) rotate(-20)">
          <line x1={0} y1={0} x2={0} y2={-80} stroke="#3a8a2a" strokeWidth={8} />
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-100} rx={14} ry={22} fill="#ff8ab0" {...P} strokeWidth={3} transform={`rotate(${a},0,-80)`} />)}
          <circle cx={0} cy={-80} r={12} fill="#ffd23f" {...P} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

/** Nube de gas con líneas de olor */
export const Gas: React.FC<{ x: number; y: number; s?: number; o?: number; cara?: boolean; c?: string }> = ({ x, y, s = 1, o = 1, cara = true, c = '#c8d84a' }) => {
  const f = useCurrentFrame();
  const bolas: [number, number, number][] = [[-60, 0, 60], [0, -30, 70], [60, 0, 60], [-20, 30, 55], [40, 34, 50]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {bolas.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={c} {...P} />)}
      {bolas.map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r - 6} fill={c} />)}
      {cara && <Ojitos y={0} sep={26} r={14} tipo="feliz" piel={c} />}
      {cara && <Boquita y={30} tipo="sonrisa" w={16} />}
      {[-50, 0, 50].map((dx, i) => <path key={i} d={`M${dx},-90 q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke={mix(c, '#000', 0.2)} strokeWidth={8} strokeLinecap="round" transform={`translate(0,${-((f * 2 + i * 15) % 30)})`} opacity={0.8} />)}
    </g>
  );
};

export type Accesorio = 'gorro' | 'corona' | 'capa' | 'casco' | 'lentes' | 'moño' | 'ninguno';
/** Hormona / molécula con personalidad: gota redondeada con patrón de hexágonos, ojitos y accesorio. */
export const Hormona: React.FC<{ x: number; y: number; s?: number; c: string; acc?: Accesorio; ojos?: OjosT; boca?: BocaT; brazos?: [number, number]; baila?: number; seed?: number; rot?: number }> = ({ x, y, s = 1, c, acc = 'ninguno', ojos = 'feliz', boca = 'sonrisa', brazos = [20, -20], baila = 0, seed = 0, rot = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 5 + seed)) * 20 * baila;
  const cs = mix(c, '#000', 0.22);
  return (
    <g transform={`translate(${x},${y - b}) scale(${s}) rotate(${rot})`}>
      {acc === 'capa' && <path d={`M-60,-40 Q-120,${80 + Math.sin(f / 4) * 10} -90,140 L90,140 Q120,${80 - Math.sin(f / 4) * 10} 60,-40 Z`} fill="#e8453a" {...P} />}
      {/* brazos */}
      {[-1, 1].map((sg, i) => (
        <g key={sg} transform={`translate(${sg * 78},10) rotate(${brazos[i]})`}>
          <path d={`M0,0 L${sg * 46},40`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d={`M0,0 L${sg * 46},40`} stroke={c} strokeWidth={13} strokeLinecap="round" />
          <circle cx={sg * 48} cy={42} r={14} fill={c} {...P} strokeWidth={4} />
        </g>
      ))}
      <path d="M0,-96 C70,-96 100,-50 100,10 C100,80 60,110 0,110 C-60,110 -100,80 -100,10 C-100,-50 -70,-96 0,-96 Z" fill={c} {...P} />
      <path d="M-100,10 C-100,80 -60,110 0,110 C60,110 100,80 100,10 C80,70 -80,70 -100,10 Z" fill={cs} opacity={0.6} />
      {[[-46, -50], [40, -58], [56, 30], [-60, 44]].map(([hx, hy], i) => (
        <path key={i} transform={`translate(${hx},${hy})`} d="M-14,0 L-7,-12 L7,-12 L14,0 L7,12 L-7,12 Z" fill="none" stroke={cs} strokeWidth={4} />
      ))}
      <ellipse cx={-36} cy={-60} rx={24} ry={12} fill="#fff" opacity={0.4} />
      <Ojitos y={0} sep={32} r={20} tipo={ojos as any} piel={c} />
      <Boquita y={46} tipo={boca} w={22} />
      {acc === 'gorro' && (
        <g>
          <path d="M-80,-70 Q-20,-140 70,-90 Q120,-60 130,10 L110,20 Q100,-40 60,-60 Q0,-90 -80,-40 Z" fill="#6a5ac0" {...P} />
          <circle cx={122} cy={24} r={20} fill="#fff" {...P} strokeWidth={4} />
          <rect x={-90} y={-62} width={160} height={28} rx={14} fill="#fff" {...P} strokeWidth={4} transform="rotate(-10,-10,-48)" />
        </g>
      )}
      {acc === 'corona' && <path d="M-56,-86 L-56,-140 L-28,-110 L0,-150 L28,-110 L56,-140 L56,-86 Z" fill="#ffd23f" {...P} />}
      {acc === 'casco' && (
        <g>
          <path d="M-90,-50 Q-90,-130 0,-130 Q90,-130 90,-50 Z" fill="#ffd23f" {...P} />
          <rect x={-104} y={-56} width={208} height={18} rx={9} fill="#e0b800" {...P} strokeWidth={4} />
        </g>
      )}
      {acc === 'lentes' && (
        <g fill="#cfeaff" fillOpacity={0.2} stroke={INK} strokeWidth={6}>
          <circle cx={-32} cy={0} r={28} /><circle cx={32} cy={0} r={28} /><path d="M-4,-4 Q0,-10 4,-4" fill="none" />
        </g>
      )}
      {acc === 'moño' && (
        <g transform="translate(40,-84) rotate(15)">
          <path d="M0,0 L-36,-22 L-36,22 Z M0,0 L36,-22 L36,22 Z" fill="#ff5aa0" {...P} strokeWidth={4} />
          <circle r={10} fill="#ff5aa0" {...P} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** Corazón plano con contorno */
export const Corazon: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; cara?: boolean }> = ({ x, y, s = 1, c = '#ff5a7a', o = 1, cara = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,60 C-30,35 -80,10 -80,-25 C-80,-55 -50,-70 -25,-62 C-12,-58 -4,-50 0,-40 C4,-50 12,-58 25,-62 C50,-70 80,-55 80,-25 C80,10 30,35 0,60 Z" fill={c} {...P} />
    <ellipse cx={-40} cy={-30} rx={14} ry={8} fill="#fff" opacity={0.5} transform="rotate(-30,-40,-30)" />
    {cara && <Ojitos y={-10} sep={20} r={11} tipo="feliz" piel={c} />}
  </g>
);

/** Corazones que suben flotando */
export const Corazones: React.FC<{ x: number; y: number; n?: number; o?: number; c?: string }> = ({ x, y, n = 5, o = 1, c = '#ff5a7a' }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, i) => {
        const p = ((f * 1.2 + i * (90 / n)) % 90) / 90;
        return <Corazon key={i} x={x + Math.sin(p * 6 + i) * 60 + (i - n / 2) * 30} y={y - p * 360} s={0.35 + p * 0.25} o={1 - p} c={c} />;
      })}
    </g>
  );
};

/** Cifra grande dorada con contorno (las cifras sí se permiten en escena). */
export const Cifra: React.FC<{ x: number; y: number; texto: string; s?: number; o?: number }> = ({ x, y, texto, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <defs>
      <linearGradient id="cifraG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset=".5" stopColor="#ffb300" /><stop offset="1" stopColor="#e88a00" /></linearGradient>
    </defs>
    <text x={0} y={0} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={190} stroke={INK} strokeWidth={22} strokeLinejoin="round" fill={INK}>{texto}</text>
    <text x={0} y={0} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={190} fill="url(#cifraG)">{texto}</text>
  </g>
);

/** Burbuja de pensamiento/sueño con contenido dentro */
export const BurbujaSueno: React.FC<{ x: number; y: number; s?: number; desdeX: number; desdeY: number; children?: React.ReactNode; o?: number }> = ({ x, y, s = 1, desdeX, desdeY, children, o = 1 }) => (
  <g opacity={o}>
    {[0.25, 0.5].map((k, i) => <circle key={i} cx={desdeX + (x - desdeX) * k} cy={desdeY + (y - desdeY) * k} r={14 + i * 12} fill="#fff" {...P} strokeWidth={5} />)}
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[[-110, 0, 90], [-40, -60, 100], [60, -60, 100], [120, 10, 90], [40, 60, 100], [-60, 60, 95]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" {...P} />)}
      {[[-110, 0, 84], [-40, -60, 94], [60, -60, 94], [120, 10, 84], [40, 60, 94], [-60, 60, 89]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r} fill="#fff" />)}
      {children}
    </g>
  </g>
);

/** Cobija sobre la cama (cubre de y hacia abajo) */
export const Cobija: React.FC<{ y?: number; c?: string }> = ({ y = 1240, c = '#3f6fae' }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={`M90,${y + 30} Q300,${y - 30 + Math.sin(f / 20) * 6} 540,${y} Q780,${y - 30} 990,${y + 30} L1010,1820 L70,1820 Z`} fill={c} {...P} />
      <path d={`M90,${y + 30} Q300,${y - 30} 540,${y} Q780,${y - 30} 990,${y + 30} L990,${y + 90} Q540,${y + 50} 90,${y + 90} Z`} fill="#f4f1ea" {...P} strokeWidth={5} />
      {[300, 540, 780].map((x) => <path key={x} d={`M${x},${y + 140} q-20,120 10,260`} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={14} strokeLinecap="round" />)}
    </g>
  );
};

/** Recámara con cama; dentro van las personas (sentadas, hombros ~y=1060) y encima la cobija. */
export const CamaPareja: React.FC<{ hora?: number; tono?: number; cobija?: string; personas: React.ReactNode; encima?: React.ReactNode; lluvia?: boolean }> = ({ hora = 2, tono = 0, cobija = '#3f6fae', personas, encima, lluvia }) => (
  <Recamara hora={hora} tono={tono} lluvia={lluvia}>
    {personas}
    <Cobija c={cobija} />
    {encima}
  </Recamara>
);

/** Zzz reexportado para comodidad */
export { Zzz };

/** Nieve cayendo (copos blancos desde y0) */
export const Nieve: React.FC<{ n?: number; o?: number; y0?: number }> = ({ n = 40, o = 1, y0 = 440 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, i) => {
        const y = y0 + ((f * (1.5 + rnd(i) * 2) + rnd(i + 3) * 1600) % (1920 - y0));
        const x = rnd(i + 1) * 1080 + Math.sin(f / 25 + i) * 30;
        return <circle key={i} cx={x} cy={y} r={5 + rnd(i + 2) * 8} fill="#fff" opacity={0.55 + rnd(i + 5) * 0.4} />;
      })}
    </g>
  );
};
