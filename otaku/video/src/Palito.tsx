/**
 * Personaje estilo "caricatura tipo palitos" (cómic): cabeza blanca ENORME y redonda con sombreado de cómic,
 * ojos pequeños, cuerpo de líneas negras gruesas. Ángulos en grados desde "hacia abajo":
 * 0 = abajo, 90 = derecha de la pantalla, 180 = arriba, -90 = izquierda.
 */
import React from 'react';
import { interpolate, Easing } from 'remotion';

export const BLANCO = '#f4f6fb';
export const TINTA = '#0b0c0e';
export const hash = (n: number) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

export type Pose = { bI: number; aI: number; bD: number; aD: number; pI: number; rI: number; pD: number; rD: number; inclina: number; agacha: number };
const P = (bI: number, aI: number, bD: number, aD: number, pI = -7, rI = -7, pD = 7, rD = 7, inclina = 0, agacha = 0): Pose =>
  ({ bI, aI, bD, aD, pI, rI, pD, rD, inclina, agacha });

export const POSES: Record<string, Pose> = {
  neutral: P(-12, -4, 12, 4),
  brazos_arriba: P(-128, -162, 128, 162, -10, -8, 10, 8),
  celebrar: P(-112, -150, 112, 150, -13, -4, 13, 4),
  manos_cabeza: P(-96, 166, 96, -166),
  senalar: P(-12, -6, 88, 92),
  senalar_izq: P(-88, -92, 12, 6),
  senalar_arriba: P(-12, -4, 126, 158),
  saludar: P(-12, -4, 116, 170),
  pensar: P(-28, 62, 30, 158, -7, -7, 7, 7, 3),
  leer: P(38, 100, 26, 104, -7, -7, 7, 7, 5),
  sostener: P(24, 92, -24, -92),
  encoger: P(-48, -128, 48, 128),
  victoria: P(-28, 40, 126, 172, -11, -11, 9, 9),
  correr: P(55, 115, -55, -10, 35, -10, -35, -75, 10),
  sentado: P(-12, 30, 12, -30, 85, 0, 75, -5, 0, 90),
  llorar: P(-98, 152, 98, -152),
  jalar_pelo: P(-116, 176, 116, -176, -12, -12, 12, 12),
  cruzado: P(-26, 84, 26, -84),
  agacharse: P(-56, -18, 56, 18, -68, 5, 68, -5, 0, 64),
  linterna: P(-12, -4, 60, 80),
  defensa: P(-12, -4, 70, 150),
  mirar_lejos: P(-12, -4, 150, 200, -7, -7, 7, 7, 2),
};

export type Expr = 'neutral' | 'feliz' | 'sorpresa' | 'shock' | 'emocion' | 'llora' | 'enojo' | 'pensativo' | 'nervioso' | 'enamorado' | 'serio' | 'triste' | 'orgullo' | 'alerta' | 'miedo';
export type Accesorio = 'ninguno' | 'mochila' | 'gorra' | 'lentes' | 'audifonos' | 'coleta' | 'banda' | 'moño' | 'puntas' | 'melena' | 'chongo' | 'gorro' | 'flequillo' | 'bufanda';

type Clave<T> = [number, T];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const poseEn = (claves: Clave<string>[] | string, seg: number): Pose => {
  if (typeof claves === 'string') return POSES[claves] ?? POSES.neutral;
  if (!claves.length) return POSES.neutral;
  let i = 0;
  while (i + 1 < claves.length && claves[i + 1][0] <= seg) i++;
  const act = POSES[claves[i][1]] ?? POSES.neutral;
  if (i === 0) return act;
  const prev = POSES[claves[i - 1][1]] ?? POSES.neutral;
  const t = interpolate(seg - claves[i][0], [0, 0.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.5)) });
  const o: any = {};
  for (const k of Object.keys(act)) o[k] = lerp((prev as any)[k], (act as any)[k], t);
  return o as Pose;
};
export const valorEn = <T,>(claves: Clave<T>[] | T, seg: number): T => {
  if (!Array.isArray(claves)) return claves;
  let e = (claves as Clave<T>[])[0]?.[1];
  for (const [t, x] of claves as Clave<T>[]) if (t <= seg) e = x;
  return e;
};
const nombrePose = (pose: Clave<string>[] | string, seg: number) => typeof pose === 'string' ? pose : valorEn(pose, seg);

const rad = (g: number) => (g * Math.PI) / 180;
const pt = (x: number, y: number, ang: number, l: number) => [x + Math.sin(rad(ang)) * l, y + Math.cos(rad(ang)) * l];

export type PalitoProps = {
  x: number; y: number; s?: number; f: number; fps?: number; id?: string;
  pose?: Clave<string>[] | string; expr?: Clave<Expr>[] | Expr;
  mira?: number; luz?: number; accesorio?: Accesorio | Accesorio[]; semilla?: number;
  caminar?: boolean; saltar?: boolean; temblor?: boolean; mano?: React.ReactNode;
};

export const MUSLO = 95, ESPINILLA = 95, TORSO = 142, BRAZO = 82, ANTEB = 76, RADIO = 82;

export const Palito: React.FC<PalitoProps> = ({ x, y, s = 1, f, fps = 30, id = 'p', pose = 'neutral', expr = 'neutral', mira = 0, luz = -1,
  accesorio = 'ninguno', semilla = 0, caminar = false, saltar = false, temblor = false, mano }) => {
  const seg = f / fps;
  const p = { ...poseEn(pose, seg) };
  const e = valorEn(expr, seg) as Expr;
  const acc = (Array.isArray(accesorio) ? accesorio : [accesorio]) as Accesorio[];
  const nom = nombrePose(pose, seg);
  const resp = Math.sin(f / 14 + semilla) * 2.5;
  if (caminar || nom === 'correr') {
    const w = Math.sin(f / (nom === 'correr' ? 4 : 7.3) + semilla);
    const amp = nom === 'correr' ? 34 : 16;
    p.pI = amp * w; p.pD = -amp * w; p.rI = p.pI - 14 - 16 * Math.max(0, -w); p.rD = p.pD - 14 - 16 * Math.max(0, w);
    if (nom !== 'linterna') { p.bI = -18 * w - 8; p.bD = 18 * w + 8; p.aI = p.bI + 25; p.aD = p.bD + 25; }
  }
  if (nom === 'saludar') p.aD += Math.sin(f / 3) * 22;
  if (nom === 'celebrar') { p.bI += Math.sin(f / 3) * 10; p.bD -= Math.sin(f / 3) * 10; }
  if (e === 'emocion') { p.bI += Math.sin(f / 4) * 5; p.bD -= Math.sin(f / 4) * 5; }
  const salto = saltar ? -Math.abs(Math.sin(f / 7 + semilla)) * 40 : 0;
  const tx = temblor ? Math.sin(f * 2.7) * 3.5 : 0;

  // la cadera se recoloca para que el pie más bajo toque el suelo
  const pieY = (a: number, b: number) => Math.cos(rad(a)) * MUSLO + Math.cos(rad(b)) * ESPINILLA;
  const caderaY = -Math.max(pieY(p.pI, p.rI), pieY(p.pD, p.rD)) + salto;
  const hx = 0, hy = caderaY;
  const incl = p.inclina * (mira || 1);
  const [sx, sy] = pt(hx, hy, 180 + incl, TORSO + resp * 0.4);
  const cab = pt(sx, sy, 180 + incl * 1.3, RADIO + 14);
  const [eIx, eIy] = pt(sx, sy, p.bI, BRAZO);
  const [mIx, mIy] = pt(eIx, eIy, p.aI, ANTEB);
  const [eDx, eDy] = pt(sx, sy, p.bD, BRAZO);
  const [mDx, mDy] = pt(eDx, eDy, p.aD, ANTEB);
  const [rIx, rIy] = pt(hx, hy, p.pI, MUSLO);
  const [pIx, pIy] = pt(rIx, rIy, p.rI, ESPINILLA);
  const [rDx, rDy] = pt(hx, hy, p.pD, MUSLO);
  const [pDx, pDy] = pt(rDx, rDy, p.rD, ESPINILLA);
  const linea = { stroke: TINTA, strokeWidth: 11, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  const parpadeo = ((f + semilla * 37) % 113) < 4;
  const zap = (px: number, py: number, d: number) => <path d={`M${px - 4 * d},${py} l${18 * d},0`} {...linea} strokeWidth={15} />;

  return (
    <g transform={`translate(${x + tx},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={86 + salto * 0.5} ry={15} fill="#000" opacity={0.45} />
      {acc.includes('mochila') && Math.abs(mira) > 0.45 && <Mochila x={sx - Math.sign(mira) * 64} y={sy + 22} lado={mira} />}
      <path d={`M${pIx},${pIy} L${rIx},${rIy} L${hx},${hy} L${rDx},${rDy} L${pDx},${pDy}`} {...linea} />
      {zap(pIx, pIy, mira < 0 ? -1 : (mira > 0 ? 1 : -1))}{zap(pDx, pDy, mira < 0 ? -1 : 1)}
      <path d={`M${hx},${hy} L${sx},${sy}`} {...linea} />
      {acc.includes('mochila') && <path d={`M${sx - Math.sign(mira || 1) * 8},${sy + 6} L${sx - Math.sign(mira || 1) * 40},${sy + 80}`} stroke="#3a3632" strokeWidth={7} strokeLinecap="round" />}
      <path d={`M${mIx},${mIy} L${eIx},${eIy} L${sx},${sy} L${eDx},${eDy} L${mDx},${mDy}`} {...linea} />
      <circle cx={mIx} cy={mIy} r={8} fill={TINTA} /><circle cx={mDx} cy={mDy} r={8} fill={TINTA} />
      {mano ? <g transform={`translate(${mDx},${mDy})`}>{mano}</g> : null}
      {acc.includes('bufanda') && <g><path d={`M${sx - 34},${sy - 6} Q${sx},${sy + 18} ${sx + 34},${sy - 6}`} stroke="#b8453e" strokeWidth={20} fill="none" strokeLinecap="round" /><path d={`M${sx + 18},${sy + 2} l12,70`} stroke="#b8453e" strokeWidth={16} strokeLinecap="round" /></g>}
      <Cabeza id={id} cx={cab[0]} cy={cab[1]} r={RADIO} e={e} mira={mira} luz={luz} f={f} parpadeo={parpadeo} acc={acc} />
    </g>
  );
};

const Mochila: React.FC<{ x: number; y: number; lado: number }> = ({ x, y, lado }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-30} y={0} width={60} height={88} rx={14} fill="#3a3632" stroke={TINTA} strokeWidth={6} />
    <path d="M-36,26 Q0,10 36,26" stroke={TINTA} strokeWidth={5} fill="#4a443e" />
    <rect x={-22} y={50} width={44} height={30} rx={7} fill="#4a443e" stroke={TINTA} strokeWidth={4} />
  </g>
);

/** Cabeza con gradiente radial, sombra azul suave del lado contrario a la luz y trazos de sombreado de cómic. */
export const Cabeza: React.FC<{ id: string; cx: number; cy: number; r: number; e: Expr; mira: number; luz: number; f: number; parpadeo: boolean; acc?: Accesorio[] }> =
  ({ id, cx, cy, r, e, mira, luz, f, parpadeo, acc = [] }) => {
    const R0 = RADIO, k = r / R0;
    const ox = mira * R0 * 0.3; // la cara se desplaza hacia donde mira
    const dos = Math.abs(mira) < 0.85; // de frente o 3/4: dos ojos
    const ex = dos ? R0 * 0.24 * (1 - Math.abs(mira) * 0.35) : 0, ey = -R0 * 0.04;
    const gid = `cab-${id}`;
    const sl = -luz; // lado de la sombra
    const miedo = e === 'miedo' || e === 'shock';
    const ojo = (lx: number, k: number) => {
      const X = cx + ox + lx, Y = cy + ey;
      if (parpadeo && !['feliz', 'llora', 'orgullo'].includes(e)) return <path key={k} d={`M${X - 8},${Y} q8,4 16,0`} stroke={TINTA} strokeWidth={4.5} strokeLinecap="round" fill="none" />;
      if (e === 'feliz' || e === 'orgullo') return <path key={k} d={`M${X - 9},${Y + 3} q9,-12 18,0`} stroke={TINTA} strokeWidth={5} strokeLinecap="round" fill="none" />;
      if (e === 'llora') return <path key={k} d={`M${X - 9},${Y - 1} q9,7 18,0`} stroke={TINTA} strokeWidth={5} strokeLinecap="round" fill="none" />;
      if (miedo || e === 'sorpresa') return <g key={k}><ellipse cx={X} cy={Y} rx={10.5} ry={15} fill={TINTA} /><circle cx={X + 3} cy={Y - 5} r={4} fill="#fff" /><circle cx={X - 3} cy={Y + 5} r={1.8} fill="#fff" /></g>;
      if (e === 'emocion' || e === 'enamorado') return <g key={k}><ellipse cx={X} cy={Y} rx={9} ry={13} fill={TINTA} /><circle cx={X + 2.5} cy={Y - 4} r={4.2} fill="#fff" /><circle cx={X - 3} cy={Y + 4} r={2.2} fill="#fff" /></g>;
      if (e === 'pensativo') return <g key={k}><ellipse cx={X + 2} cy={Y - 2} rx={7} ry={10.5} fill={TINTA} /></g>;
      return <ellipse key={k} cx={X} cy={Y} rx={7.5} ry={11.5} fill={TINTA} />;
    };
    const bx = cx + ox * 1.05, by = cy + R0 * 0.36;
    let boca: React.ReactNode;
    const rojo = '#5a1418', lengua = '#c4505a';
    switch (e) {
      case 'feliz': case 'emocion':
        boca = <g><path d={`M${bx - 17},${by - 5} q17,26 34,0 z`} fill={rojo} stroke={TINTA} strokeWidth={4} strokeLinejoin="round" /><path d={`M${bx - 8},${by + 9} q8,-6 16,0`} fill={lengua} /></g>; break;
      case 'shock': case 'miedo':
        boca = <g><ellipse cx={bx} cy={by + 6} rx={13} ry={17 + Math.sin(f / 2.2) * 1.5} fill={rojo} stroke={TINTA} strokeWidth={4} /><ellipse cx={bx} cy={by + 15} rx={8} ry={5} fill={lengua} /></g>; break;
      case 'sorpresa': boca = <ellipse cx={bx} cy={by + 4} rx={8} ry={10} fill={rojo} stroke={TINTA} strokeWidth={3.5} />; break;
      case 'llora': boca = <path d={`M${bx - 15},${by + 8} q15,-16 30,0 q-15,9 -30,0z`} fill={rojo} stroke={TINTA} strokeWidth={3.5} />; break;
      case 'enojo': boca = <path d={`M${bx - 14},${by + 6} q14,-10 28,0`} stroke={TINTA} strokeWidth={5} fill="none" strokeLinecap="round" />; break;
      case 'nervioso': boca = <path d={`M${bx - 14},${by} q3.5,-6 7,0 t7,0 t7,0 t7,0`} stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />; break;
      case 'orgullo': boca = <path d={`M${bx - 14},${by} q14,12 26,-6`} stroke={TINTA} strokeWidth={4.5} fill="none" strokeLinecap="round" />; break;
      case 'triste': boca = <path d={`M${bx - 11},${by + 6} q11,-9 22,0`} stroke={TINTA} strokeWidth={4.5} fill="none" strokeLinecap="round" />; break;
      case 'pensativo': boca = <path d={`M${bx - 5},${by + 2} q7,-4 13,0`} stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />; break;
      case 'serio': case 'alerta': boca = <path d={`M${bx - 9},${by + 3} h18`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />; break;
      case 'enamorado': boca = <path d={`M${bx - 12},${by - 2} q12,14 24,0`} stroke={TINTA} strokeWidth={4} fill={rojo} />; break;
      default: boca = <path d={`M${bx - 9},${by + 3} q9,${e === 'neutral' ? -3 : 5} 18,0`} stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />;
    }
    const cejas = (() => {
      const st = { stroke: TINTA, strokeWidth: 4.5, strokeLinecap: 'round' as const, fill: 'none' };
      const Y = cy + ey - 26;
      const ceja = (lx: number, tipo: string, k: number) => {
        const X = cx + ox + lx; const int = lx === 0 ? -mira || 1 : Math.sign(-lx); // dirección hacia el centro de la cara
        if (tipo === 'preocupada') return <path key={k} d={`M${X - 10 * int},${Y + 4} L${X + 9 * int},${Y - 5}`} {...st} />;
        if (tipo === 'enojo') return <path key={k} d={`M${X - 10 * int},${Y - 5} L${X + 9 * int},${Y + 5}`} {...st} />;
        if (tipo === 'alta') return <path key={k} d={`M${X - 10},${Y - 4} q10,-9 20,0`} {...st} />;
        if (tipo === 'plana') return <path key={k} d={`M${X - 10},${Y + 1} h20`} {...st} />;
        return null;
      };
      const tipo = miedo || e === 'nervioso' || e === 'triste' || e === 'llora' ? 'preocupada' : e === 'enojo' ? 'enojo' : e === 'sorpresa' || e === 'alerta' ? 'alta' : e === 'serio' ? 'plana' : e === 'pensativo' ? 'alta' : null;
      if (!tipo) return null;
      return dos ? [ceja(-ex, tipo, 0), ceja(ex, tipo, 1)] : [ceja(0, tipo, 0)];
    })();
    return (
      <g>
        <defs>
          <radialGradient id={`${gid}-r`} cx={0.5 + luz * 0.18} cy={0.36} r={0.75}>
            <stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e9ecf1" /><stop offset="1" stopColor="#a9b2c0" />
          </radialGradient>
          <linearGradient id={`${gid}-s`} x1={sl > 0 ? 0 : 1} y1={0.2} x2={sl > 0 ? 1 : 0} y2={0.8}>
            <stop offset="0.45" stopColor="#25304a" stopOpacity={0} /><stop offset="1" stopColor="#25304a" stopOpacity={0.55} />
          </linearGradient>
        </defs>
        {acc.includes('coleta') && <path d={`M${cx - (mira || 1) * r * 0.55},${cy - r * 0.55} q${-(mira || 1) * 70},0 ${-(mira || 1) * 60},${r * 1.1}`} stroke={TINTA} strokeWidth={20} strokeLinecap="round" fill="none" />}
        {acc.includes('melena') && <path d={`M${cx - r * 1.02},${cy - r * 0.2} Q${cx - r * 1.25},${cy + r * 1.2} ${cx - r * 0.7},${cy + r * 1.35} L${cx + r * 0.7},${cy + r * 1.35} Q${cx + r * 1.25},${cy + r * 1.2} ${cx + r * 1.02},${cy - r * 0.2} Z`} fill="#1a1c22" stroke={TINTA} strokeWidth={6} />}
        {acc.includes('chongo') && <circle cx={cx - (mira || 0) * r * 0.2} cy={cy - r * 1.08} r={r * 0.36} fill="#1a1c22" stroke={TINTA} strokeWidth={6} />}
        <circle cx={cx} cy={cy} r={r} fill={`url(#${gid}-r)`} />
        <circle cx={cx} cy={cy} r={r} fill={`url(#${gid}-s)`} />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = rad(90 * sl + (i - 2) * 16); const r1 = r * 0.68, r2 = r * (0.86 - (i % 2) * 0.05);
          return <path key={i} d={`M${cx + Math.sin(a) * r1},${cy - Math.cos(a) * r1 * 0.2 + (i - 2) * r * 0.2} L${cx + Math.sin(a) * r2},${cy - Math.cos(a) * r2 * 0.2 + (i - 2) * r * 0.2 + 2}`} stroke="#5d6780" strokeWidth={2.2} strokeLinecap="round" opacity={0.7} />;
        })}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={TINTA} strokeWidth={8.5 * Math.min(k, 1.5)} />
        {acc.includes('puntas') && <path d={`M${cx - r * 0.98},${cy - r * 0.12} L${cx - r * 1.05},${cy - r * 0.75} L${cx - r * 0.62},${cy - r * 0.78} L${cx - r * 0.55},${cy - r * 1.25} L${cx - r * 0.15},${cy - r * 0.95} L${cx + r * 0.1},${cy - r * 1.35} L${cx + r * 0.35},${cy - r * 0.95} L${cx + r * 0.8},${cy - r * 1.15} L${cx + r * 0.75},${cy - r * 0.7} L${cx + r * 1.1},${cy - r * 0.6} L${cx + r * 0.98},${cy - r * 0.12} Q${cx + r * 0.3},${cy - r * 0.55} ${cx - r * 0.2},${cy - r * 0.42} Q${cx - r * 0.6},${cy - r * 0.35} ${cx - r * 0.98},${cy - r * 0.12} Z`} fill="#1a1c22" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />}
        {acc.includes('flequillo') && <path d={`M${cx - r * 0.99},${cy - r * 0.05} A${r},${r} 0 0 1 ${cx + r * 0.99},${cy - r * 0.05} L${cx + r * 0.75},${cy - r * 0.4} L${cx + r * 0.45},${cy - r * 0.22} L${cx + r * 0.2},${cy - r * 0.42} L${cx - r * 0.1},${cy - r * 0.22} L${cx - r * 0.4},${cy - r * 0.42} L${cx - r * 0.7},${cy - r * 0.2} Z`} fill="#1a1c22" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />}
        {acc.includes('melena') && <path d={`M${cx - r * 0.99},${cy} A${r},${r} 0 0 1 ${cx + r * 0.99},${cy} Q${cx + r * 0.3},${cy - r * 0.62} ${cx - r * 0.1},${cy - r * 0.45} Q${cx - r * 0.6},${cy - r * 0.3} ${cx - r * 0.99},${cy} Z`} fill="#1a1c22" stroke={TINTA} strokeWidth={6} />}
        {acc.includes('gorro') && <g><path d={`M${cx - r * 1.0},${cy - r * 0.2} Q${cx - r * 0.9},${cy - r * 1.3} ${cx},${cy - r * 1.18} Q${cx + r * 0.9},${cy - r * 1.3} ${cx + r * 1.0},${cy - r * 0.2} Z`} fill="#7a3a46" stroke={TINTA} strokeWidth={6} /><rect x={cx - r * 1.04} y={cy - r * 0.34} width={r * 2.08} height={r * 0.24} rx={8} fill="#8f4a56" stroke={TINTA} strokeWidth={5} /><circle cx={cx} cy={cy - r * 1.22} r={r * 0.16} fill="#e9ecf1" stroke={TINTA} strokeWidth={4} /></g>}
        {acc.includes('gorra') && <g><path d={`M${cx - r * 0.98},${cy - r * 0.15} A${r},${r} 0 0 1 ${cx + r * 0.98},${cy - r * 0.15} Z`} fill="#2d3a5c" stroke={TINTA} strokeWidth={7} /><path d={`M${cx + (mira || 1) * r * 0.2},${cy - r * 0.2} l${(mira || 1) * r * 0.95},6 l${-(mira || 1) * 10},18 Z`} fill="#2d3a5c" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" /></g>}
        {acc.includes('banda') && <g><path d={`M${cx - r * 0.97},${cy - r * 0.32} Q${cx},${cy - r * 0.48} ${cx + r * 0.97},${cy - r * 0.32}`} stroke="#b83236" strokeWidth={16} fill="none" /><path d={`M${cx - r * 0.95},${cy - r * 0.32} l-30,-10 l6,26 z`} fill="#b83236" stroke={TINTA} strokeWidth={3} /></g>}
        {acc.includes('moño') && <path d={`M${cx + r * 0.35},${cy - r * 0.92} l-28,-26 l-6,40 z M${cx + r * 0.35},${cy - r * 0.92} l30,-22 l2,40 z`} fill="#d9467a" stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />}
        {acc.includes('audifonos') && <g><path d={`M${cx - r * 0.95},${cy} A${r * 0.98},${r * 1.05} 0 0 1 ${cx + r * 0.95},${cy}`} stroke={TINTA} strokeWidth={10} fill="none" /><rect x={cx - r - 14} y={cy - 18} width={26} height={44} rx={11} fill="#30343c" stroke={TINTA} strokeWidth={5} /><rect x={cx + r - 12} y={cy - 18} width={26} height={44} rx={11} fill="#30343c" stroke={TINTA} strokeWidth={5} /></g>}
        <g transform={`translate(${cx},${cy}) scale(${k}) translate(${-cx},${-cy})`}>
        {dos ? [ojo(-ex, 0), ojo(ex, 1)] : ojo(0, 0)}
        {cejas}
        {boca}
        {acc.includes('lentes') && <g stroke={TINTA} strokeWidth={4} fill="rgba(170,210,255,.18)">{(dos ? [-ex, ex] : [0]).map((lx) => <rect key={lx} x={cx + ox + lx - 17} y={cy + ey - 14} width={34} height={27} rx={8} />)}{dos && <path d={`M${cx + ox - ex + 17},${cy + ey - 2} H${cx + ox + ex - 17}`} />}</g>}
        {(e === 'feliz' || e === 'emocion' || e === 'enamorado') && <g fill="#e8798f" opacity={0.4}>{(dos ? [-1, 1] : [mira || 1]).map((k) => <ellipse key={k} cx={cx + ox + k * (ex + 12)} cy={cy + R0 * 0.2} rx={11} ry={5} />)}</g>}
        {(e === 'nervioso' || miedo) && <path transform={`translate(${cx + sl * R0 * 0.78},${cy - R0 * 0.42 + ((f % 36) / 36) * 10})`} d="M0,-15 C9,0 11,7 0,11 C-11,7 -9,0 0,-15Z" fill="#bfe6ff" stroke={TINTA} strokeWidth={3} />}
        {e === 'enojo' && <g transform={`translate(${cx + R0 * 0.5},${cy - R0 * 0.62}) scale(${1 + Math.sin(f / 3) * 0.1})`} stroke="#b83236" strokeWidth={5} strokeLinecap="round" fill="none"><path d="M-12,-4 q8,0 8,-8 M4,-12 q0,8 8,8 M12,4 q-8,0 -8,8 M-4,12 q0,-8 -8,-8" /></g>}
        </g>
        {e === 'llora' && <g transform={`translate(${cx},${cy}) scale(${k}) translate(${-cx},${-cy})`} fill="#9fd6ff" opacity={0.85}>{(dos ? [-ex, ex] : [0]).map((lx) => <rect key={lx} x={cx + ox + lx - 4} y={cy + ey + 4} width={8} height={30 + ((f * 2) % 26)} rx={4} />)}</g>}
      </g>
    );
  };
