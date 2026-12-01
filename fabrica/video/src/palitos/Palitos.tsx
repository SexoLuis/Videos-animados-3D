/**
 * Estilo «caricatura tipo palitos» (PRUEBA, no es el estilo por defecto de la fábrica).
 * Cómic / novela gráfica oscura: personaje de cabeza blanca enorme y cuerpo de líneas, linterna,
 * oscuridad con conos de luz, tinta que "hierve", grano, trama y viñeta. Vertical 1080×1920.
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';

export const TINTA = '#0b0c0e';
export const frac = (x: number) => x - Math.floor(x);
export const hash = (n: number) => frac(Math.sin(n * 12.9898 + 78.233) * 43758.5453);
export const flicker = (f: number, seed = 0) => (hash(Math.floor(f / 2) + seed * 100) > 0.93 ? 0.35 : 1) * (0.92 + 0.08 * Math.sin(f / 3 + seed));

// ---------------------------------------------------------------- escenario base
/**
 * Lienzo del estilo: escena dentro de un filtro de tinta (semilla cada 4 fotogramas), y encima
 * trama de puntos, grano animado, gradación azul y viñeta.
 */
export const PStage: React.FC<{ children: React.ReactNode; bg?: string; tinta?: boolean }> = ({ children, bg = '#0d1118', tinta = true }) => {
  const f = useCurrentFrame();
  const id = 'pt' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, background: bg }}>
      <defs>
        <filter id={id + 'ink'} filterUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={Math.floor(f / 4) % 50} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={3.2} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={id + 'grano'} filterUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={f % 60} />
          <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.5 0" />
        </filter>
        <pattern id={id + 'trama'} width={9} height={9} patternUnits="userSpaceOnUse">
          <circle cx={4.5} cy={4.5} r={1.6} fill="#000" />
        </pattern>
        <radialGradient id={id + 'vin'} cx="50%" cy="50%" r="72%">
          <stop offset="0.65" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      <g filter={tinta ? `url(#${id}ink)` : undefined}>{children}</g>
      <rect width={1080} height={1920} fill={`url(#${id}trama)`} opacity={0.07} />
      <rect width={1080} height={1920} fill="#ffcf8a" opacity={0.10} style={{ mixBlendMode: 'soft-light' }} />
      <rect width={1080} height={1920} filter={`url(#${id}grano)`} opacity={0.09} style={{ mixBlendMode: 'overlay' }} />
      <rect width={1080} height={1920} fill={`url(#${id}vin)`} />
    </svg>
  );
};

/** Cámara con ruido suave */
export const PCam: React.FC<{ cx: number; cy: number; s: number; r?: number; ruido?: number; children: React.ReactNode }> = ({ cx, cy, s, r = 0, ruido = 1, children }) => {
  const f = useCurrentFrame();
  const nx = (Math.sin(f / 23) * 4 + Math.sin(f / 11) * 2) * ruido, ny = (Math.cos(f / 19) * 3 + Math.sin(f / 13) * 2) * ruido;
  return <g transform={`translate(${540 + nx},${960 + ny}) rotate(${r + Math.sin(f / 37) * 0.3 * ruido}) scale(${s}) translate(${-cx},${-cy})`}>{children}</g>;
};

// ---------------------------------------------------------------- luz y oscuridad
export type Luz =
  | { tipo: 'cono'; x: number; y: number; ang: number; largo?: number; abre?: number; fuerza?: number }
  | { tipo: 'punto'; x: number; y: number; r: number; fuerza?: number };

/** Capa de oscuridad con agujeros de luz (máscara) y, encima, el resplandor cálido en modo screen. */
/** Cuánto oscurece la capa de sombra (el usuario pidió escenas claras y de colores llamativos) */
export const NIVEL_SOMBRA = 0.3;
export const Oscuridad: React.FC<{ luces: Luz[]; opacidad?: number; calido?: string; forzar?: boolean }> = ({ luces, opacidad = 0.82, calido = '#ffd690', forzar = false }) => {
  const id = 'os' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const conos = luces.map((l, i) => {
    if (l.tipo === 'punto') return null;
    const L = l.largo ?? 1300, A = ((l.abre ?? 26) * Math.PI) / 180, a = (l.ang * Math.PI) / 180;
    const p1 = [l.x + Math.cos(a - A) * L, l.y + Math.sin(a - A) * L], p2 = [l.x + Math.cos(a + A) * L, l.y + Math.sin(a + A) * L];
    return { i, d: `M${l.x},${l.y} L${p1[0]},${p1[1]} Q${l.x + Math.cos(a) * L * 1.12},${l.y + Math.sin(a) * L * 1.12} ${p2[0]},${p2[1]} Z`, ex: l.x + Math.cos(a) * L, ey: l.y + Math.sin(a) * L, l };
  });
  return (
    <g>
      <defs>
        {conos.map((c) => c && (
          <linearGradient key={c.i} id={`${id}g${c.i}`} gradientUnits="userSpaceOnUse" x1={c.l.x} y1={c.l.y} x2={c.ex} y2={c.ey}>
            <stop offset="0" stopColor="#000" stopOpacity={c.l.fuerza ?? 1} /><stop offset="0.75" stopColor="#000" stopOpacity={(c.l.fuerza ?? 1) * 0.5} /><stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        ))}
        {conos.map((c) => c && (
          <linearGradient key={'w' + c.i} id={`${id}w${c.i}`} gradientUnits="userSpaceOnUse" x1={c.l.x} y1={c.l.y} x2={c.ex} y2={c.ey}>
            <stop offset="0" stopColor={calido} stopOpacity={0.4 * (c.l.fuerza ?? 1)} /><stop offset="1" stopColor={calido} stopOpacity="0" />
          </linearGradient>
        ))}
        {luces.map((l, i) => l.tipo === 'punto' && (
          <radialGradient key={'p' + i} id={`${id}p${i}`}>
            <stop offset="0" stopColor="#000" stopOpacity={l.fuerza ?? 1} /><stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        ))}
        <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={6000} height={6000}>
          <rect x={-2000} y={-2000} width={6000} height={6000} fill="#fff" />
          {conos.map((c) => c && <path key={c.i} d={c.d} fill={`url(#${id}g${c.i})`} />)}
          {luces.map((l, i) => l.tipo === 'punto' && <circle key={'p' + i} cx={l.x} cy={l.y} r={l.r} fill={`url(#${id}p${i})`} />)}
        </mask>
      </defs>
      <rect x={-2000} y={-2000} width={6000} height={6000} fill="#140a2a" opacity={forzar ? opacidad : opacidad * NIVEL_SOMBRA} mask={`url(#${id}m)`} />
      <g style={{ mixBlendMode: 'screen' }}>
        {conos.map((c) => c && <path key={'w' + c.i} d={c.d} fill={`url(#${id}w${c.i})`} />)}
      </g>
    </g>
  );
};

/** Polvo flotante (solo se nota dentro de la luz si se dibuja encima de ella) */
export const Polvo: React.FC<{ x0: number; y0: number; w: number; h: number; n?: number }> = ({ x0, y0, w, h, n = 40 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: 'screen' }}>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + hash(i) * w + Math.sin(f / 30 + i) * 14, y = y0 + frac(hash(i + 7) + f * 0.0012 * (1 + hash(i + 3))) * h;
        return <circle key={i} cx={x} cy={y} r={1.5 + hash(i + 9) * 2.5} fill="#fff3c8" opacity={0.25 + 0.4 * hash(i + 11)} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- personaje
export type Expr = 'neutral' | 'alerta' | 'miedo' | 'dormido' | 'alivio';

/** Cabeza blanca enorme (radio 82), centrada en (0,0). turn -1..1 gira la mirada. */
export const CabezaPalito: React.FC<{ expr?: Expr; turn?: number; eyeSize?: number; luzDesde?: number; sudor?: boolean; mirada?: [number, number] }> = ({ expr = 'neutral', turn = 0, eyeSize = 1, luzDesde = -1, sudor = false, mirada = [0, 0] }) => {
  const f = useCurrentFrame();
  const id = 'cb' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const bl = expr !== 'dormido' && (f + 17) % 97 < 4 ? 0.15 : 1;
  const miedo = expr === 'miedo';
  const ex = 22, eo = turn * 34;
  const es = (miedo ? 1.6 : expr === 'alerta' ? 1.25 : 1) * eyeSize;
  return (
    <g>
      <defs>
        <radialGradient id={id + 'r'} cx={luzDesde < 0 ? '38%' : '62%'} cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e9ecf1" /><stop offset="1" stopColor="#a9b2c0" />
        </radialGradient>
        <linearGradient id={id + 's'} x1={luzDesde < 0 ? '0' : '1'} y1="0" x2={luzDesde < 0 ? '1' : '0'} y2="0.3">
          <stop offset="0.45" stopColor="#25304a" stopOpacity="0" /><stop offset="1" stopColor="#25304a" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id={id + 'c'}><circle r={82} /></clipPath>
      </defs>
      <circle r={82} fill={`url(#${id}r)`} />
      <circle r={82} fill={`url(#${id}s)`} />
      <g clipPath={`url(#${id}c)`} stroke="#25304a" strokeWidth={3} opacity={0.55}>
        {[0, 1, 2, 3, 4].map((k) => {
          const x = -luzDesde * (44 + k * 8);
          return <line key={k} x1={x} y1={-40 + k * 18} x2={x + -luzDesde * 26} y2={-22 + k * 18} />;
        })}
      </g>
      <circle r={82} fill="none" stroke={TINTA} strokeWidth={8.5} />
      {/* ojos */}
      {[-1, 1].map((sg) => {
        const x = sg * ex + eo + mirada[0] * 6, y = -6 + mirada[1] * 6;
        if (expr === 'dormido' || bl < 0.5) return <path key={sg} d={`M${x - 9},${y} Q${x},${y + 6} ${x + 9},${y}`} fill="none" stroke={TINTA} strokeWidth={5} strokeLinecap="round" />;
        return (
          <g key={sg}>
            <ellipse cx={x} cy={y} rx={7.5 * es} ry={11.5 * es} fill={TINTA} />
            {(miedo || expr === 'alerta') && <circle cx={x - 2.5 * es} cy={y - 4 * es} r={2.4 * es} fill="#fff" />}
          </g>
        );
      })}
      {/* cejas preocupadas (extremo interior más alto) */}
      {(miedo || expr === 'alerta') && [-1, 1].map((sg) => (
        <path key={'c' + sg} d={`M${sg * 34 + eo},${-34} L${sg * 10 + eo},${-44}`} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
      ))}
      {/* boca */}
      {miedo ? (
        <g transform={`translate(${eo * 0.8},34)`}>
          <ellipse rx={14} ry={18} fill="#5a0e14" stroke={TINTA} strokeWidth={4} />
          <ellipse cx={0} cy={9} rx={8} ry={5} fill="#c0404a" />
        </g>
      ) : expr === 'alivio' ? (
        <path d={`M${-14 + eo * 0.8},30 Q${eo * 0.8},40 ${14 + eo * 0.8},30`} fill="none" stroke={TINTA} strokeWidth={4.5} strokeLinecap="round" />
      ) : expr === 'dormido' ? (
        <ellipse cx={eo * 0.8} cy={34} rx={7} ry={5} fill="#3a1418" />
      ) : (
        <path d={`M${-10 + eo * 0.8},32 L${10 + eo * 0.8},32`} stroke={TINTA} strokeWidth={4.5} strokeLinecap="round" />
      )}
      {sudor && <path transform={`translate(${-luzDesde * 70},${-30 + ((f * 1.2) % 30)})`} d="M0,-14 C6,-4 9,2 9,8 A9,9 0 0 1 -9,8 C-9,2 -6,-4 0,-14 Z" fill="#cfe6ff" stroke={TINTA} strokeWidth={3} />}
    </g>
  );
};

/** Linterna (origen en la mano, apunta a `ang` grados) */
export const Linterna: React.FC<{ ang: number; on?: boolean }> = ({ ang, on = true }) => (
  <g transform={`rotate(${ang})`}>
    <rect x={-6} y={-9} width={46} height={18} rx={4} fill={TINTA} />
    <rect x={36} y={-12} width={12} height={24} rx={3} fill={TINTA} />
    <rect x={46} y={-10} width={4} height={20} fill={on ? '#fff6cf' : '#555'} />
    {on && <circle cx={50} cy={0} r={9} fill="#fff6cf" opacity={0.6} />}
  </g>
);

export interface PalitoProps {
  x: number; y: number; s?: number; phase?: number; walk?: number; turn?: number; expr?: Expr; eyeSize?: number;
  aim?: number; torch?: boolean; armUp?: number; lean?: number; mochila?: boolean; sudor?: boolean; mirada?: [number, number]; luzDesde?: number;
}
/** Personaje completo de pie (pies en y). Devuelve también la posición de la linterna vía `puntaLinterna`. */
export const puntaLinterna = (p: PalitoProps): [number, number] => {
  const s = p.s ?? 1;
  const sh = [p.x + (p.lean ?? 0) * 40 * s, p.y - 322 * s];
  const a = ((p.aim ?? 0) * Math.PI) / 180;
  return [sh[0] + 30 * s + Math.cos(a) * 150 * s, sh[1] + 10 * s + Math.sin(a) * 150 * s];
};
export const Palito: React.FC<PalitoProps> = ({ x, y, s = 1, phase = 0, walk = 0, turn = 0, expr = 'neutral', eyeSize = 1, aim = 0, torch = false, armUp = 0, lean = 0, mochila = false, sudor = false, mirada, luzDesde = -1 }) => {
  const t = phase * Math.PI * 2;
  const th = 0.27 * walk;
  const pierna = (sg: number) => {
    const a1 = Math.sin(t + (sg > 0 ? 0 : Math.PI)) * th;
    const flex = Math.max(0, Math.sin(t + (sg > 0 ? 0 : Math.PI) + 1.2)) * 0.5 * walk;
    const k = [Math.sin(a1) * 95, Math.cos(a1) * 95];
    const a2 = a1 - flex;
    const pie = [k[0] + Math.sin(a2) * 95, k[1] + Math.cos(a2) * 95];
    return { k, pie };
  };
  const L = pierna(1), R = pierna(-1);
  const hipY = -Math.max(L.pie[1], R.pie[1]);
  const neck: [number, number] = [lean * 40, hipY - 142];
  const sh: [number, number] = [neck[0], neck[1] + 10];
  const a = (aim * Math.PI) / 180;
  const elbow: [number, number] = [sh[0] + 30 + Math.cos(a + 0.5) * 70, sh[1] + Math.sin(a + 0.5) * 70];
  const mano: [number, number] = [sh[0] + 30 + Math.cos(a) * 150, sh[1] + 10 + Math.sin(a) * 150];
  const elbow2: [number, number] = armUp > 0 ? [sh[0] - 70, sh[1] + 10 - armUp * 20] : [sh[0] - 34 + Math.sin(t) * 8 * walk, sh[1] + 70];
  const mano2: [number, number] = armUp > 0 ? [sh[0] - 90, sh[1] - 60 - armUp * 50] : [sh[0] - 40 - Math.sin(t) * 18 * walk, sh[1] + 140];
  const st = { stroke: TINTA, strokeWidth: 11, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={90} ry={14} fill="#000" opacity={0.35} />
      {mochila && (
        <g transform={`translate(${neck[0] - 30},${neck[1] + 40})`}>
          <rect x={-48} y={0} width={70} height={100} rx={18} fill="#3a3632" stroke={TINTA} strokeWidth={5} />
          <path d="M-48,26 Q-14,40 22,26" fill="none" stroke={TINTA} strokeWidth={4} />
          <rect x={-38} y={52} width={42} height={30} rx={8} fill="#4a4540" stroke={TINTA} strokeWidth={4} />
        </g>
      )}
      {[L, R].map((p, i) => <path key={i} d={`M0,${hipY} L${p.k[0]},${hipY + p.k[1]} L${p.pie[0]},${hipY + p.pie[1]}`} {...st} />)}
      {[L, R].map((p, i) => <path key={'z' + i} d={`M${p.pie[0] - 4},${hipY + p.pie[1]} l26,0`} stroke={TINTA} strokeWidth={16} strokeLinecap="round" />)}
      <path d={`M0,${hipY} L${neck[0]},${neck[1]}`} {...st} />
      <path d={`M${sh[0]},${sh[1]} L${elbow2[0]},${elbow2[1]} L${mano2[0]},${mano2[1]}`} {...st} />
      {armUp > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${mano2[0]},${mano2[1]} l${-10 + k * 10},-22`} stroke={TINTA} strokeWidth={6} strokeLinecap="round" />)}
      <path d={`M${sh[0]},${sh[1]} L${elbow[0]},${elbow[1]} L${mano[0]},${mano[1]}`} {...st} />
      {torch && <g transform={`translate(${mano[0]},${mano[1]})`}><Linterna ang={aim} /></g>}
      <g transform={`translate(${neck[0] + turn * 6},${neck[1] - 82})`}>
        <CabezaPalito expr={expr} turn={turn} eyeSize={eyeSize} sudor={sudor} mirada={mirada} luzDesde={luzDesde} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- escenarios
/** Pasillo en perspectiva de un punto (punto de fuga en vx,vy). Muy detallado; dibujar antes del personaje. */
export const Pasillo: React.FC<{ vx?: number; vy?: number; fluo?: number }> = ({ vx = 540, vy = 900, fluo = 1 }) => {
  const f = useCurrentFrame();
  const W = 1080, H = 1920;
  // marco del fondo
  const bw = 230, bh = 330, bx = vx - bw / 2, by = vy - bh * 0.62;
  const pared = '#f2c14e', zocalo = '#2a9d8f';
  const st = { stroke: TINTA, strokeWidth: 5, strokeLinejoin: 'round' as const };
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  return (
    <g>
      {/* techo */}
      <polygon points={`0,0 ${W},0 ${bx + bw},${by} ${bx},${by}`} fill="#f7ede2" {...st} />
      {Array.from({ length: 6 }).map((_, i) => {
        const t = 1 - Math.pow(0.62, i + 1);
        return <line key={i} x1={lerp(0, bx, t)} y1={lerp(0, by, t)} x2={lerp(W, bx + bw, t)} y2={lerp(0, by, t)} stroke={TINTA} strokeWidth={3} />;
      })}
      <polygon points={`${lerp(0, bx, 0.35)},${lerp(0, by, 0.35)} ${lerp(W, bx + bw, 0.35) - 120},${lerp(0, by, 0.35)} ${lerp(W, bx + bw, 0.5) - 90},${lerp(0, by, 0.5)} ${lerp(0, bx, 0.5) + 60},${lerp(0, by, 0.5)}`} fill="#06080c" />
      {/* fluorescente */}
      <rect x={vx - 90} y={lerp(0, by, 0.62)} width={180} height={18} rx={6} fill={fluo > 0.6 ? '#eaf4ff' : '#6a7480'} {...st} strokeWidth={4} />
      {/* paredes */}
      <polygon points={`0,0 ${bx},${by} ${bx},${by + bh} 0,${H}`} fill={pared} {...st} />
      <polygon points={`${W},0 ${bx + bw},${by} ${bx + bw},${by + bh} ${W},${H}`} fill="#e9a93c" {...st} />
      {/* zócalos */}
      <polygon points={`0,${H * 0.62} ${bx},${by + bh * 0.62} ${bx},${by + bh} 0,${H}`} fill={zocalo} {...st} />
      <polygon points={`${W},${H * 0.62} ${bx + bw},${by + bh * 0.62} ${bx + bw},${by + bh} ${W},${H}`} fill="#21867a" {...st} />
      {/* suelo */}
      <polygon points={`0,${H} ${bx},${by + bh} ${bx + bw},${by + bh} ${W},${H}`} fill="#b5754a" {...st} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={vx + (i - 4) * 260} y1={H} x2={bx + bw / 2 + (i - 4) * 26} y2={by + bh} stroke={TINTA} strokeWidth={2} opacity={0.6} />)}
      {/* fondo: ventana con luna y ramas */}
      <rect x={bx} y={by} width={bw} height={bh} fill="#e76f51" {...st} />
      <rect x={bx + bw * 0.22} y={by + bh * 0.12} width={bw * 0.56} height={bh * 0.42} fill="#5aa9e6" {...st} strokeWidth={4} />
      <circle cx={bx + bw * 0.62} cy={by + bh * 0.24} r={14} fill="#f4f0d8" />
      <path d={`M${bx + bw * 0.22},${by + bh * 0.4} q30,-20 60,-10 q20,-24 46,-18`} stroke={TINTA} strokeWidth={4} fill="none" />
      {/* puertas a los lados */}
      {[0.18, 0.55].map((t, i) => {
        const x1 = lerp(0, bx, t), x2 = lerp(0, bx, t + 0.16);
        const y1t = lerp(H * 0.22, by + bh * 0.2, t), y2t = lerp(H * 0.22, by + bh * 0.2, t + 0.16);
        const y1b = lerp(H, by + bh, t), y2b = lerp(H, by + bh, t + 0.16);
        return (
          <g key={i}>
            <polygon points={`${x1},${y1t} ${x2},${y2t} ${x2},${y2b} ${x1},${y1b}`} fill="#d62828" {...st} />
            {[0.33, 0.66].map((k) => <line key={k} x1={lerp(x1, x2, k)} y1={lerp(y1t, y2t, k)} x2={lerp(x1, x2, k)} y2={lerp(y1b, y2b, k)} stroke={TINTA} strokeWidth={2} opacity={0.6} />)}
            <circle cx={lerp(x1, x2, 0.82)} cy={lerp(lerp(y1t, y1b, 0.55), lerp(y2t, y2b, 0.55), 0.82)} r={6 * (1 - t * 0.6)} fill="#c8a040" stroke={TINTA} strokeWidth={2} />
          </g>
        );
      })}
      {/* tubería en la pared derecha */}
      <line x1={W} y1={120} x2={bx + bw} y2={by + 20} stroke={TINTA} strokeWidth={26} />
      <line x1={W} y1={120} x2={bx + bw} y2={by + 20} stroke="#5a5048" strokeWidth={16} />
      {/* pintura descascarada y humedad */}
      {Array.from({ length: 10 }).map((_, i) => {
        const t = hash(i) * 0.8, x = lerp(0, bx, t), y = lerp(H * 0.15, by + bh * 0.1, t) + hash(i + 3) * lerp(H * 0.4, bh * 0.4, t);
        const r = 30 * (1 - t * 0.8);
        return <polygon key={i} points={`${x},${y} ${x + r},${y + r * 0.3} ${x + r * 0.7},${y + r} ${x - r * 0.3},${y + r * 0.8}`} fill="#f6d27a" stroke={TINTA} strokeWidth={2} />;
      })}
      {[0.1, 0.4].map((t, i) => <rect key={'h' + i} x={lerp(0, bx, t) + 10} y={lerp(H * 0.2, by, t)} width={18 * (1 - t)} height={lerp(H * 0.4, bh * 0.4, t)} fill="#c98f2a" opacity={0.35} />)}
      {/* charco que refleja la ventana */}
      <ellipse cx={vx + 120} cy={H - 260} rx={170} ry={30} fill="#5aa9e6" opacity={0.5} />
      {/* escombros */}
      {Array.from({ length: 12 }).map((_, i) => <polygon key={'e' + i} points={`${120 + hash(i) * 840},${H - 120 - hash(i + 1) * 200} l${10 + hash(i + 2) * 20},-6 l6,14 l-18,6 Z`} fill="#8d6e63" stroke={TINTA} strokeWidth={2} />)}
      {/* tablón apoyado */}
      <polygon points={`${W - 160},${H * 0.66} ${W - 120},${H * 0.66} ${W - 40},${H - 80} ${W - 80},${H - 80}`} fill="#5a4030" {...st} />
    </g>
  );
};

/** Recámara oscura vista de frente: pared, ventana con luna, cama con persona acostada (cabeza en x,y) */
export const RecamaraOscura: React.FC<{ children?: React.ReactNode; luna?: number }> = ({ children, luna = 1 }) => {
  const st = { stroke: TINTA, strokeWidth: 5, strokeLinejoin: 'round' as const };
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={1900} fill="#8ecae6" />
      <rect x={-400} y={1100} width={1880} height={400} fill="#ffb703" {...st} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = -300 + hash(i) * 1600, y = 100 + hash(i + 5) * 900, r = 20 + hash(i + 2) * 26;
        return <polygon key={i} points={`${x},${y} ${x + r},${y + r * 0.3} ${x + r * 0.7},${y + r} ${x - r * 0.3},${y + r * 0.8}`} fill="#a9d6ec" stroke={TINTA} strokeWidth={2} />;
      })}
      {/* ventana */}
      <rect x={640} y={300} width={300} height={380} fill="#3a2f8a" {...st} />
      <circle cx={860} cy={390} r={34} fill="#f4f0d8" opacity={luna} />
      <path d="M640,560 q60,-40 110,-20 q40,-50 90,-30" stroke={TINTA} strokeWidth={6} fill="none" />
      <line x1={790} y1={300} x2={790} y2={680} stroke={TINTA} strokeWidth={6} /><line x1={640} y1={490} x2={940} y2={490} stroke={TINTA} strokeWidth={6} />
      {/* puerta con perchero */}
      <rect x={60} y={460} width={300} height={700} fill="#e76f51" {...st} />
      <circle cx={320} cy={820} r={10} fill="#c8a040" stroke={TINTA} strokeWidth={3} />
      <rect x={-400} y={1500} width={1880} height={600} fill="#b5754a" />
      {children}
    </g>
  );
};

/** Cama de perfil con el personaje acostado (cabeza en (hx,hy)); ojos y expresión configurables */
export const CamaAcostado: React.FC<{ hx: number; hy: number; expr?: Expr; mirada?: [number, number]; respira?: number; sudor?: boolean; vacia?: boolean }> = ({ hx, hy, expr = 'dormido', mirada, respira = 1, sudor, vacia = false }) => {
  const f = useCurrentFrame();
  const st = { stroke: TINTA, strokeWidth: 6, strokeLinejoin: 'round' as const };
  const r = Math.sin(f / 18) * 8 * respira;
  return (
    <g>
      <rect x={hx - 200} y={hy + 40} width={900} height={120} rx={10} fill="#9c6644" {...st} />
      <rect x={hx - 230} y={hy - 160} width={50} height={330} rx={8} fill="#9c6644" {...st} />
      <path d={`M${hx - 140},${hy + 20} Q${hx - 160},${hy - 40} ${hx - 80},${hy - 50} L${hx + 40},${hy - 40} Q${hx + 90},${hy - 20} ${hx + 70},${hy + 30} Z`} fill="#ffffff" {...st} />
      {!vacia && (
        <g transform={`translate(${hx - 20},${hy - 60}) rotate(-80)`}>
          <CabezaPalito expr={expr} mirada={mirada} sudor={sudor} luzDesde={1} />
        </g>
      )}
      <path d={`M${hx + 50},${hy + 46 - r} Q${hx + 300},${hy - 40 - r} ${hx + 560},${hy - 10} L${hx + 700},${hy + 50} L${hx + 50},${hy + 60} Z`} fill="#e63946" {...st} />
      <path d={`M${hx + 80},${hy + 30 - r} Q${hx + 320},${hy - 30 - r} ${hx + 560},${hy}`} fill="none" stroke="#ff8a95" strokeWidth={8} />
    </g>
  );
};

/** Silueta amenazante negra sólida con ojos brillantes */
export const Sombra: React.FC<{ x: number; y: number; s?: number; o?: number; brazos?: number }> = ({ x, y, s = 1, o = 1, brazos = 0 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 9) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d={`M-120,0 C-140,-200 -150,-420 -110,-560 C-80,-680 80,-680 110,-560 C150,-420 140,-200 120,0 C80,${-20 + w} 40,${10 - w} 0,-10 C-40,${10 + w} -80,${-20 - w} -120,0 Z`} fill="#000" />
      {[-1, 1].map((sg) => (
        <path key={sg} d={`M${sg * 100},-480 C${sg * 200},${-400 + w * brazos} ${sg * 230},${-250 + brazos * 60} ${sg * (230 + brazos * 40)},${-120 + brazos * 40}`} fill="none" stroke="#000" strokeWidth={26} strokeLinecap="round" />
      ))}
      {[-1, 1].map((sg) => [0, 1, 2].map((k) => (
        <path key={sg + '-' + k} d={`M${sg * (230 + brazos * 40)},${-120 + brazos * 40} l${sg * (10 + k * 14)},${30 - k * 6}`} stroke="#000" strokeWidth={10} strokeLinecap="round" />
      )))}
      {[-34, 34].map((ex) => <ellipse key={ex} cx={ex} cy={-560} rx={14} ry={8} fill="#fff3c0" opacity={0.95} />)}
      {[-34, 34].map((ex) => <circle key={'g' + ex} cx={ex} cy={-560} r={30} fill="#fff3c0" opacity={0.15} />)}
    </g>
  );
};

/** Marca de alerta tipo «!» en trazos de cómic (sin texto) */
export const Alerta: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[-40, 0, 40].map((a, i) => <path key={i} transform={`rotate(${a})`} d="M0,-60 L0,-110" stroke="#fff3c0" strokeWidth={10} strokeLinecap="round" />)}
  </g>
);

/** Ondas (sonido/temblor) */
export const Ondas: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#fff3c0' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} fill="none">
      {[0, 1, 2].map((k) => {
        const p = ((f + k * 10) % 30) / 30;
        return <path key={k} d={`M${30 + p * 60},-${30 + p * 40} Q${50 + p * 80},0 ${30 + p * 60},${30 + p * 40}`} stroke={c} strokeWidth={6} opacity={1 - p} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Humo que se arrastra (blobs con desenfoque) */
export const Humo: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 600, o = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse key={i} cx={x + hash(i) * w + Math.sin(f / 40 + i) * 40} cy={y - hash(i + 4) * 80 + Math.cos(f / 50 + i) * 20} rx={120 + hash(i + 2) * 120} ry={50 + hash(i + 3) * 40} fill="#8a96a8" opacity={0.25} style={{ filter: 'blur(18px)' }} />
      ))}
    </g>
  );
};
