import React from 'react';
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { Def, Muneco, Pose, POSE_REPOSO, ANG } from './Muneco';

// ======================================================================
// REPARTO ORIGINAL
// ======================================================================
export const PROTAGONISTA: Def = {
  id: 'prota', nombre: 'Protagonista', descripcion: 'Curioso, entusiasta, siempre con una pregunta.',
  piel: ['#fbd3a6', '#e7ac86', '#e9a08f'], escala: 1, ancho: 1, cabeza: 1, cara: 'ovalada',
  ojos: 'gafas', cejas: { color: '#111111', grosor: 7 },
  pelo: { tipo: 'picos', color: '#272a28', luz: '#363a37' }, extras: [],
  arriba: { tipo: 'raglan', c1: '#e01b25', c1s: '#a8131d', c2: '#ffffff', c2s: '#e4dbe6', manga: 'corta' },
  abajo: { tipo: 'cargo', c: '#3c3c3c', cl: '#4b4b4b', cs: '#2b2b2b' },
  zapatos: { tipo: 'tenis', c: '#ffffff', cs: '#161616', suela: '#161616' },
};

export const VALE: Def = {
  id: 'vale', nombre: 'Vale', descripcion: 'Atrevida y rápida; inventa planes en segundos.',
  piel: ['#d9a27a', '#bb8159', '#c97f6c'], escala: 0.97, ancho: 0.94, cabeza: 1, cara: 'fina',
  ojos: 'normales', pestanas: true, cejas: { color: '#2a1810', grosor: 6 },
  pelo: { tipo: 'rizos', color: '#3a2216', luz: '#5b3826', acento: '#18b7a8' }, extras: ['aros'], iris: '#8a5a2b',
  arriba: { tipo: 'chaqueta', c1: '#f2b632', c1s: '#c98d14', c2: '#1fb5a5', c2s: '#148a7e', c3: '#ffffff', manga: 'larga' },
  abajo: { tipo: 'vaquero', c: '#6f9fd8', cl: '#8fb7e6', cs: '#4f7fbf', cinturon: '#6b3e22', roto: true },
  zapatos: { tipo: 'tenis', c: '#ff7aa8', cs: '#d94f80', suela: '#ffffff', plataforma: true },
};

export const TOMI: Def = {
  id: 'tomi', nombre: 'Tomi', descripcion: 'Grandote y tranquilo; el que siempre trae música.',
  piel: ['#8a5536', '#6d3f26', '#a0604a'], escala: 1.04, ancho: 1.14, cabeza: 1.02, cara: 'redonda',
  ojos: 'normales', cejas: { color: '#120c09', grosor: 10 },
  pelo: { tipo: 'rapado', color: '#161210', luz: '#3a302a' }, extras: ['auriculares'], iris: '#3b2314',
  arriba: { tipo: 'sudadera', c1: '#2fa35a', c1s: '#1f7a41', manga: 'larga', franjas: '#ffffff' },
  abajo: { tipo: 'corto', c: '#c9a66b', cl: '#dcbd86', cs: '#a8854d', cordon: '#ffffff' },
  zapatos: { tipo: 'tenis', c: '#ffffff', cs: '#e23b3b', suela: '#e23b3b', calcetin: '#ffffff' },
};

export const INES: Def = {
  id: 'ines', nombre: 'Profe Inés', descripcion: 'Científica del barrio; explica todo con un experimento.',
  piel: ['#f2c7a5', '#d9a17d', '#e39a8a'], escala: 1.02, ancho: 1, cabeza: 0.98, cara: 'adulta',
  ojos: 'gafasRect', montura: '#c0392b', cejas: { color: '#8e919b', grosor: 6 },
  pelo: { tipo: 'mono', color: '#a9adb8', luz: '#d2d5dd', acento: '#f7c331' }, extras: ['aretes', 'arrugas'], iris: '#4f7a5a', labios: '#b8323f',
  arriba: { tipo: 'bata', c1: '#ffffff', c1s: '#dfe4ea', c2: '#7b4fc9', c2s: '#5b36a0', manga: 'larga' },
  abajo: { tipo: 'vaquero', c: '#2e3a59', cl: '#3e4c70', cs: '#212a42' },
  zapatos: { tipo: 'botas', c: '#7a4524', cs: '#5a3018', suela: '#2a1a10' },
};

export const BRUNO: Def = {
  id: 'bruno', nombre: 'Bruno', descripcion: 'El hermano pequeño; nunca se está quieto.',
  piel: ['#f6c9a0', '#dfa77c', '#ec9a86'], escala: 0.74, ancho: 1.02, cabeza: 1.22, cara: 'redonda',
  ojos: 'normales', cejas: { color: '#8a4320', grosor: 6 },
  pelo: { tipo: 'gorro', color: '#c8642a', luz: '#e07c3e', acento: '#2f6fd6', acento2: '#ffffff' }, extras: ['pecas', 'tirita'], iris: '#3d7fc1',
  arriba: { tipo: 'peto', c1: '#3f6fb5', c1s: '#2c5390', c2: '#ffd23f', c2s: '#d9a90f', c3: '#2b3a67', manga: 'corta' },
  abajo: { tipo: 'corto', c: '#3f6fb5', cl: '#5a8bd0', cs: '#2c5390' },
  zapatos: { tipo: 'tenis', c: '#46b34a', cs: '#2e8a33', suela: '#ffffff', calcetin: '#ffffff' },
};

export const REPARTO = [INES, VALE, PROTAGONISTA, TOMI, BRUNO];

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ======================================================================
// ACCIONES (devuelven la pose para el fotograma local f)
// ======================================================================
type Accion = 'saludo' | 'salto' | 'puno' | 'explica' | 'saltitos' | 'reposo';

const base = (f: number, semilla: number): Pose => {
  const parp = [40 + semilla * 7, 120 + semilla * 5];
  const ojo = parp.reduce((o, p) => Math.min(o, interpolate(Math.abs(f - p), [0, 3], [0, 1], clamp)), 1);
  return { ...POSE_REPOSO, resp: Math.sin((f + semilla * 10) / 14), ojo, incl: Math.sin((f + semilla * 13) / 22) * 2 };
};
const hablar = (f: number, ini: number, fin: number) =>
  f >= ini && f < fin ? 0.2 + 0.8 * Math.abs(Math.sin(f * 0.55) * Math.sin(f * 0.21 + 1)) : 0.45;

export const poseAccion = (accion: Accion, f: number, semilla = 0): { pose: Pose; salto: number } => {
  const p = base(f, semilla);
  let salto = 0;
  if (accion === 'saludo') {
    const t = interpolate(f, [8, 22, 62, 76], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const ond = Math.sin((f - 20) / 3.2) * 20 * interpolate(f, [18, 26, 58, 66], [0, 1, 1, 0], clamp);
    p.izq = { a1: lerp(ANG.izq.a1, 228, t), a2: lerp(ANG.izq.a2, 272, t) + ond, abierta: t > 0.5 };
    p.incl += -6 * t;
    p.ceja = 5 * t;
    p.boca = hablar(f, 14, 70);
  } else if (accion === 'salto' || accion === 'saltitos') {
    const saltos = accion === 'salto' ? [[14, 26, 38]] : [[10, 18, 26], [32, 40, 48]];
    let aire = 0;
    for (const [a, b, c] of saltos) {
      salto = Math.max(salto, interpolate(f, [a, b, c], [0, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) }) * (accion === 'salto' ? 1 : 0.55));
      aire = Math.max(aire, interpolate(f, [a, a + 4, c - 4, c], [0, 1, 1, 0], clamp));
    }
    const brazos = accion === 'salto' ? aire : interpolate(f, [6, 12, 50, 58], [0, 1, 1, 0], clamp);
    p.izq = { a1: lerp(ANG.izq.a1, 228, brazos), a2: lerp(ANG.izq.a2, 272, brazos), abierta: brazos > 0.5 };
    p.der = { a1: lerp(ANG.der.a1, -48, brazos), a2: lerp(ANG.der.a2, -92, brazos), abierta: brazos > 0.5 };
    p.ceja = 9 * brazos;
    p.boca = 0.45 + 0.4 * brazos;
    p.pelo = Math.sin(f / 3) * 1.5 * aire;
    p.peloY = interpolate(f, [12, 20, 30, 40], [0, 8, -8, 0], clamp) * (accion === 'salto' ? 1 : 0.5);
  } else if (accion === 'puno') {
    // levanta el puño dos veces
    const t = interpolate(f, [8, 18, 60, 72], [0, 1, 1, 0], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
    const bombeo = Math.max(0, Math.sin((f - 18) / 4)) * 14 * interpolate(f, [18, 24, 52, 60], [0, 1, 1, 0], clamp);
    p.der = { a1: lerp(ANG.der.a1, -40, t), a2: lerp(ANG.der.a2, -100, t) - bombeo, abierta: false };
    p.incl += 4 * t;
    p.ceja = 6 * t;
    p.boca = hablar(f, 20, 60);
    p.mirada = 0.4 * t;
  } else if (accion === 'explica') {
    // levanta la mano abierta como quien explica algo
    const t = interpolate(f, [8, 22, 60, 74], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const gesto = Math.sin(f / 7) * 8 * interpolate(f, [22, 28, 54, 60], [0, 1, 1, 0], clamp);
    p.izq = { a1: lerp(ANG.izq.a1, 160, t), a2: lerp(ANG.izq.a2, 250, t) + gesto, abierta: t > 0.5 };
    p.incl += -3 * t;
    p.ceja = 4 * t + Math.max(0, gesto) * 0.3;
    p.boca = hablar(f, 16, 66);
  }
  return { pose: p, salto };
};

// ======================================================================
// HOJA DE PERSONAJES (imagen fija, con nombres)
// ======================================================================
const FONDO = '#f3ede2';
const FuentePoppins: React.FC = () => (
  <style>{`@font-face{font-family:'Poppins';font-weight:800;src:url('${staticFile('fuentes/poppins-latin-800-normal.woff2')}') format('woff2');}`}</style>
);

const Situar: React.FC<{ k: Def; x: number; suelo: number; esc: number; pose: Pose; salto?: number; entrada?: number }> = ({
  k, x, suelo, esc, pose, salto = 0, entrada = 1,
}) => {
  const s = esc * k.escala;
  const sx = 1 + pose.resp * -0.003;
  const sy = 1 + pose.resp * 0.006;
  return (
    <g transform={`translate(${x} ${suelo - salto * 140 * s + (1 - entrada) * 400})`}>
      <ellipse cx={0} cy={-8 * s} rx={300 * s * k.ancho * (1 - salto * 0.4)} ry={26 * s} fill="rgba(60,40,20,.18)" />
      <g transform={`scale(${s * sx} ${s * sy}) translate(-443 -1577)`}>
        <Muneco k={k} pose={pose} />
      </g>
    </g>
  );
};

export const HojaReparto: React.FC = () => {
  const W = 3000;
  const suelo = 1360;
  const xs = [380, 940, 1500, 2080, 2620];
  return (
    <AbsoluteFill style={{ background: FONDO }}>
      <FuentePoppins />
      <svg width={W} height={1600}>
        <defs>
          <pattern id="tramaH" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="3.2" fill="#e6dbc8" />
          </pattern>
        </defs>
        <rect width={W} height={1600} fill="url(#tramaH)" />
        {REPARTO.map((k, i) => (
          <Situar key={k.id} k={k} x={xs[i]} suelo={suelo} esc={0.8} pose={POSE_REPOSO} />
        ))}
        {REPARTO.map((k, i) => (
          <g key={k.id}>
            <text x={xs[i]} y={suelo + 92} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={60} fill="#1b1b1b">{k.nombre}</text>
            {k.descripcion.split('; ').map((linea, j) => (
              <text key={j} x={xs[i]} y={suelo + 146 + j * 40} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={500} fontSize={30} fill="#5a5045">
                {j === 0 ? linea + ';' : linea.charAt(0).toUpperCase() + linea.slice(1)}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ======================================================================
// VIDEO DE PRESENTACIÓN (vertical)
// ======================================================================
const SOLO = 84; // fotogramas por personaje
const PRESENTACION: Array<{ k: Def; accion: Accion; color: string }> = [
  { k: PROTAGONISTA, accion: 'saludo', color: '#ffd9a0' },
  { k: VALE, accion: 'salto', color: '#a8ece4' },
  { k: TOMI, accion: 'puno', color: '#bfe8b9' },
  { k: INES, accion: 'explica', color: '#d9c8f5' },
  { k: BRUNO, accion: 'saltitos', color: '#bcd5ff' },
];
export const DURACION_REPARTO = SOLO * PRESENTACION.length + 150;

const Fondo: React.FC<{ color: string; f: number }> = ({ color, f }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <defs>
      <pattern id="tramaV" width="28" height="28" patternUnits="userSpaceOnUse">
        <circle cx="14" cy="14" r="3.2" fill="#e2d6c2" />
      </pattern>
      <radialGradient id={`halo-${color}`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor={color} />
        <stop offset="1" stopColor={color} stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1080" height="1920" fill={FONDO} />
    <rect width="1080" height="1920" fill="url(#tramaV)" />
    <circle cx={540} cy={860} r={600 + Math.sin(f / 30) * 15} fill={`url(#halo-${color})`} />
  </svg>
);

export const VideoReparto: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const marca = (
    <div style={{
      position: 'absolute', bottom: 150, width: '100%', textAlign: 'center',
      fontFamily: 'Poppins', fontWeight: 800, fontSize: 44, color: 'rgba(255,255,255,.9)',
      textShadow: '0 0 4px rgba(0,0,0,.9), 0 2px 10px rgba(0,0,0,.6)', WebkitTextStroke: '1.5px rgba(0,0,0,.55)',
    }}>@CortoYCurioso</div>
  );

  const i = Math.floor(f / SOLO);
  if (i < PRESENTACION.length) {
    // presentación individual
    const { k, accion, color } = PRESENTACION[i];
    const lf = f - i * SOLO;
    const entrada = spring({ frame: lf, fps, config: { damping: 11, stiffness: 140 } });
    const { pose, salto } = poseAccion(accion, lf, i);
    const cortina = interpolate(lf, [0, 7], [1, 0], clamp); // barrido de entrada
    const esc = 0.86 * (k.escala < 0.9 ? 1.18 : 1); // al pequeño lo acercamos un poco más
    return (
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <FuentePoppins />
        <Fondo color={color} f={f} />
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(540 0) scale(${0.7 + 0.3 * entrada}) translate(-540 0)`} style={{ transformOrigin: '540px 1660px' }}>
            <Situar k={k} x={540} suelo={1660} esc={esc} pose={pose} salto={salto} entrada={entrada} />
          </g>
        </svg>
        <div style={{ position: 'absolute', inset: 0, background: color, transform: `translateX(${(1 - cortina) * 100}%)` }} />
        {marca}
      </AbsoluteFill>
    );
  }

  // foto de grupo
  const g = f - PRESENTACION.length * SOLO;
  const orden = [INES, VALE, PROTAGONISTA, TOMI, BRUNO];
  const xs = [150, 340, 540, 745, 935];
  const cortina = interpolate(g, [0, 8], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <FuentePoppins />
      <Fondo color="#ffe2b8" f={f} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {orden.map((k, j) => {
          const entrada = spring({ frame: g - j * 5, fps, config: { damping: 11, stiffness: 140 } });
          // al final saltan todos juntos
          const { pose, salto } = poseAccion(g > 90 ? 'salto' : 'reposo', g > 90 ? g - 90 + j * 2 : g, j);
          return <Situar key={k.id} k={k} x={xs[j]} suelo={1520} esc={0.4} pose={pose} salto={salto} entrada={entrada} />;
        })}
      </svg>
      <div style={{ position: 'absolute', inset: 0, background: '#ffe2b8', transform: `translateX(${(1 - cortina) * 100}%)` }} />
      {marca}
    </AbsoluteFill>
  );
};
