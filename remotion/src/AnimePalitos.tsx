import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/900.css';
import '@fontsource/bebas-neue/400.css';

// Noticia anime en estilo "caricatura tipo palitos": un muñeco con linterna recorre un pasillo
// oscuro e ilumina, una a una, imágenes OFICIALES (AniList) de lo que cuenta la narración.
export const FPS = 30;
export const POP = 'Poppins, sans-serif';
export const BEBAS = '"Bebas Neue", Poppins, sans-serif';
export const TINTA = '#0b0c0e';
// Marca de agua de la página de anime (NO usar @CortoYCurioso en los videos de anime)
// Volumen de la música de fondo (el usuario la pidió más baja que el 50 % inicial)
export const VOL_MUSICA = 0.18;
export const MARCA_ANIME = '@Podrias olvidar a tu ex pero jamás esta escena';
export const AMARILLO = '#ffd400';
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const frac = (n: number) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

// ---------- estaciones: una pared con un cuadro por bloque de la noticia ----------
type Est = { t: number; img: string; w: number; h: number; pos?: string; nota?: string[] };
export type EstCfg = { frase: number; img: string; ancho?: boolean; pos?: string; nota?: string[]; modo?: 'libro'; contador?: number };
type Tiempos = { duracion: number; lead: number; frases: { t: string; a: number; b: number }[]; palabras: { t: string; a: number; b: number }[] };
export type Cfg = {
  T: Tiempos; carpeta: string; voz: string; musica: string; credito: string;
  est: EstCfg[];           // cuadros; el primero con frase 0
  luzFrase: number;        // frase en la que se enciende la linterna
  finFrase: number;        // frase del plano final (mira a cámara)
  sorpresas: number[];     // frases con gesto de alerta
  sobresaltos: [number, number][]; // [frase, retraso s] con líneas de impacto y temblor
  sombra?: [number, number] | null; // [frase en que aparece (con retraso 0.2), frase en que se va]
};
const PASO = 1250;
const EX = (i: number) => 900 + i * PASO; // centro X del cuadro en el mundo
const CY = 735; // centro Y del cuadro
const SUELO = 1660;
const ESC = 1.12; // escala del muñeco

// posición de la cámara y del muñeco en el tiempo (con el recorrido entre cuadros)
const ease = Easing.inOut(Easing.cubic);
const recorrido = (EST: Est[], t: number) => {
  let i = 0;
  for (let k = 1; k < EST.length; k++) if (t >= EST[k].t - 0.6) i = k;
  if (i === 0) return { cam: EX(0), est: 0, mov: 0 };
  const a = EST[i].t - 0.6, b = EST[i].t + 0.45;
  const p = interpolate(t, [a, b], [0, 1], { ...clamp, easing: ease });
  return { cam: EX(i - 1) + PASO * p, est: p > 0.5 ? i : i - 1, mov: t < b ? Math.sin(p * Math.PI) : 0 };
};

// ---------- muñeco (rig de cinemática directa) ----------
export type Rig = { phase: number; walk: number; aim: number; expr: 'neutral' | 'alert' | 'scared'; eye: number; blink: boolean; torch: number; frente: number; lean: number;
  obj?: 'linterna' | 'nada' | 'palomitas'; mochila?: boolean; sentado?: boolean; espalda?: boolean; bufanda?: number; brazoB?: number };
export const L = { torso: 142, muslo: 95, tibia: 95, brazo: 62, cab: 82 };

export const piernas = (r: Rig) => {
  const amp = 0.27 + 0.33 * r.walk;
  const pie = (ph: number) => {
    const a = amp * Math.sin(ph) * Math.max(r.walk, 0.0001 + r.walk);
    const k = r.walk * Math.max(0, Math.sin(ph - 1.2)) * 0.9;
    const rod = { x: Math.sin(a) * L.muslo, y: Math.cos(a) * L.muslo };
    const p = { x: rod.x + Math.sin(a - k) * L.tibia, y: rod.y + Math.cos(a - k) * L.tibia };
    return { rod, p };
  };
  if (r.sentado) {
    const s1 = { rod: { x: 92, y: 8 }, p: { x: 104, y: 104 } }, s2 = { rod: { x: 86, y: 12 }, p: { x: 92, y: 106 } };
    return { A: s1, B: s2, alto: 106 };
  }
  const A = pie(r.phase), B = pie(r.phase + Math.PI);
  return { A, B, alto: Math.max(A.p.y, B.p.y) };
};
// hombro y punta de la linterna en coordenadas locales (cadera = 0,0 antes de escalar)
export const hombro = (r: Rig) => ({ x: r.lean * 30, y: -L.torso + 14 });
const puntaLinterna = (r: Rig) => {
  const h = hombro(r);
  return { x: h.x + Math.cos(r.aim) * (L.brazo * 2 + 52), y: h.y + Math.sin(r.aim) * (L.brazo * 2 + 52) };
};

export const Muneco: React.FC<{ r: Rig; x: number; y: number; s: number; f: number }> = ({ r, x, y, s, f }) => {
  const pl = piernas(r);
  const cadY = -pl.alto; // la cadera se recoloca para que el pie más bajo toque el suelo
  const h = hombro(r);
  const cabeza = { x: h.x + r.lean * 18, y: h.y - L.cab - 22 + Math.sin(f / 18) * 2 * (1 - r.walk) };
  const mano = { x: h.x + Math.cos(r.aim) * L.brazo * 2, y: h.y + Math.sin(r.aim) * L.brazo * 2 };
  const codo = { x: h.x + Math.cos(r.aim) * L.brazo + 4, y: h.y + Math.sin(r.aim) * L.brazo + 8 };
  const bAng = r.brazoB ?? 1.75 + Math.sin(r.phase) * 0.6 * r.walk;
  const manoB = { x: h.x + Math.cos(bAng) * L.brazo * 1.9, y: h.y + Math.sin(bAng) * L.brazo * 1.9 };
  const ln = { stroke: TINTA, strokeWidth: 11, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  const ojoRx = 7.5 * r.eye, ojoRy = (r.blink ? 1.5 : 11.5) * r.eye;
  const deg = (a: number) => (a * 180) / Math.PI;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) translate(0,${cadY})`}>
      {/* sombra */}
      <ellipse cx={0} cy={pl.alto + 4} rx={70} ry={10} fill="#000" opacity={0.45} />
      {/* brazo trasero y mochila */}
      <path d={`M${h.x},${h.y} L${manoB.x},${manoB.y}`} {...ln} />
      {r.mochila !== false && <g transform={`translate(${h.x - 34},${h.y + 18}) rotate(${-4 + r.lean * 6})`}>
        <rect x={-42} y={0} width={52} height={96} rx={14} fill="#3a3632" stroke={TINTA} strokeWidth={7} />
        <path d="M-42,22 Q-16,6 10,22" fill="#4a4540" stroke={TINTA} strokeWidth={6} />
        <rect x={-34} y={52} width={30} height={28} rx={6} fill="#4a4540" stroke={TINTA} strokeWidth={5} />
      </g>}
      {/* piernas */}
      {[pl.B, pl.A].map((p, i) => (
        <g key={i}>
          <path d={`M0,0 L${p.rod.x},${p.rod.y} L${p.p.x},${p.p.y}`} {...ln} />
          <path d={`M${p.p.x - 6},${p.p.y} L${p.p.x + 26},${p.p.y}`} {...ln} strokeWidth={17} />
        </g>
      ))}
      {/* torso */}
      <path d={`M0,0 L${h.x},${h.y - 10}`} {...ln} />
      {/* brazo con linterna */}
      <path d={`M${h.x},${h.y} L${codo.x},${codo.y} L${mano.x},${mano.y}`} {...ln} />
      {(r.obj ?? 'linterna') === 'palomitas' && (
        <g transform={`translate(${mano.x},${mano.y - 30})`}>
          {[-26, -10, 6, 22].map((cx, k) => <circle key={k} cx={cx} cy={-34 + (k % 2) * 6} r={13} fill="#fff4cc" stroke={TINTA} strokeWidth={3} />)}
          <path d="M-38,-30 L38,-30 L28,52 L-28,52 Z" fill="#fff" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          {[-22, 0, 22].map((cx) => <path key={cx} d={`M${cx - 6},-30 L${cx + 6},-30 L${cx * 0.75 + 4},52 L${cx * 0.75 - 4},52 Z`} fill="#d7263d" />)}
        </g>
      )}
      {(r.obj ?? 'linterna') === 'linterna' && <g transform={`translate(${mano.x},${mano.y}) rotate(${deg(r.aim)})`}>
        <rect x={-8} y={-11} width={58} height={22} rx={5} fill="#15161a" stroke={TINTA} strokeWidth={4} />
        <rect x={44} y={-17} width={16} height={34} rx={4} fill="#22242a" stroke={TINTA} strokeWidth={4} />
        <ellipse cx={60} cy={0} rx={5} ry={14} fill={r.torch > 0.5 ? '#fff6cf' : '#555'} />
        {r.torch > 0.5 && <circle cx={64} cy={0} r={9} fill="#fffbe6" opacity={0.9} />}
      </g>}
      {r.bufanda !== undefined && (
        <g>
          <path d={`M${h.x - 26},${h.y - 14} q26,14 52,0`} stroke="#c81d25" strokeWidth={22} strokeLinecap="round" fill="none" />
          <path d={`M${h.x - 20},${h.y - 8} C${h.x - 80},${h.y - 4 + Math.sin(r.bufanda) * 20} ${h.x - 130},${h.y + 10 + Math.sin(r.bufanda + 1.3) * 28} ${h.x - 190},${h.y + Math.sin(r.bufanda + 2.4) * 36}`}
            stroke="#c81d25" strokeWidth={20} strokeLinecap="round" fill="none" />
          <path d={`M${h.x - 20},${h.y - 8} C${h.x - 80},${h.y - 4 + Math.sin(r.bufanda) * 20} ${h.x - 130},${h.y + 10 + Math.sin(r.bufanda + 1.3) * 28} ${h.x - 190},${h.y + Math.sin(r.bufanda + 2.4) * 36}`}
            stroke={TINTA} strokeWidth={4} fill="none" opacity={0.6} transform="translate(0,9)" />
        </g>
      )}
      {/* cabeza */}
      <g transform={`translate(${cabeza.x},${cabeza.y})`}>
        <circle r={L.cab} fill="url(#cabezaG)" stroke={TINTA} strokeWidth={8.5} />
        <path d={`M${-L.cab + 8},10 A${L.cab - 8},${L.cab - 8} 0 0 0 ${-10},${L.cab - 6}`} stroke="url(#sombraG)" strokeWidth={22} fill="none" opacity={0.55} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-62 + k * 10},${18 + k * 12} l14,-10`} stroke="#25304a" strokeWidth={3.5} opacity={0.45} strokeLinecap="round" />)}
        {/* ojos: perfil (1 ojo) → 3/4 (2 ojos) según "frente" */}
        {r.espalda ? null : r.frente < 0.5 ? (
          <ellipse cx={58} cy={-6} rx={ojoRx} ry={ojoRy} fill={TINTA} />
        ) : (
          <>
            <ellipse cx={-14} cy={-6} rx={ojoRx} ry={ojoRy} fill={TINTA} />
            <ellipse cx={26} cy={-6} rx={ojoRx} ry={ojoRy} fill={TINTA} />
          </>
        )}
        {r.expr === 'scared' && !r.espalda && (
          <>
            {(r.frente < 0.5 ? [58] : [-14, 26]).map((cx) => <circle key={cx} cx={cx + 2} cy={-10} r={3} fill="#fff" />)}
            {(r.frente < 0.5 ? [58] : [-14, 26]).map((cx) => <path key={`c${cx}`} d={`M${cx - 12},-30 L${cx + 12},-38`} stroke={TINTA} strokeWidth={5} strokeLinecap="round" transform={`scale(${cx < 6 ? -1 : 1},1) translate(${cx < 6 ? -2 * cx : 0},0)`} />)}
            <path d={r.frente < 0.5 ? 'M48,26 q10,16 24,2 q-8,-8 -24,-2 Z' : 'M-4,28 q12,22 26,0 q-12,-8 -26,0 Z'} fill="#5a0d12" stroke={TINTA} strokeWidth={4} />
            <path d="M-50,-40 q-6,12 0,16 q6,-4 0,-16 Z" fill="#bfe6ff" stroke={TINTA} strokeWidth={3} transform={`translate(0,${(f % 30) * 0.6})`} />
          </>
        )}
        {r.expr === 'alert' && (
          <g stroke={TINTA} strokeWidth={6} strokeLinecap="round">
            <path d="M18,-120 l6,-34" /><path d="M48,-112 l20,-26" /><path d="M-12,-118 l-6,-32" />
          </g>
        )}
      </g>
    </g>
  );
};

// ---------- pared (vista frontal, paleta fría) ----------
const Pared: React.FC<{ x0: number; ancho: number }> = ({ x0, ancho }) => {
  const parches = Array.from({ length: 40 }).map((_, i) => {
    const x = x0 + Math.floor(frac(i) * ancho);
    const y = 180 + frac(i + 40) * 820;
    const r = 30 + frac(i + 80) * 60;
    const pts = Array.from({ length: 9 }).map((__, k) => {
      const a = (k / 9) * Math.PI * 2; const rr = r * (0.6 + frac(i * 9 + k) * 0.6);
      return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr * 0.7}`;
    }).join(' ');
    return pts;
  });
  return (
    <svg width={ancho} height={1920} viewBox={`${x0} 0 ${ancho} 1920`} style={{ position: 'absolute', left: x0, top: 0 }}>
      <rect x={x0} y={0} width={ancho} height={1180} fill="#4d5968" />
      {parches.map((p, i) => (
        <g key={i}>
          <polygon points={p} fill="#000" opacity={0.25} transform="translate(5,6)" />
          <polygon points={p} fill="#6a7686" stroke={TINTA} strokeWidth={3} />
        </g>
      ))}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = x0 + frac(i + 300) * ancho;
        return <rect key={i} x={x} y={0} width={10 + frac(i + 7) * 26} height={300 + frac(i + 9) * 600} fill="#2a3340" opacity={0.28} />;
      })}
      <rect x={x0} y={1180} width={ancho} height={300} fill="#3a5a57" />
      <rect x={x0} y={1168} width={ancho} height={16} fill={TINTA} />
      <rect x={x0} y={1470} width={ancho} height={24} fill={TINTA} />
      <rect x={x0} y={1494} width={ancho} height={430} fill="#1d2228" />
      {Array.from({ length: Math.ceil(ancho / 180) + 2 }).map((_, i) => {
        const x = Math.floor(x0 / 180) * 180 + i * 180;
        return <line key={i} x1={x} y1={1494} x2={x + (x - x0 - ancho / 2) * 0.25} y2={1920} stroke="#0f1216" strokeWidth={4} />;
      })}
      <line x1={x0} x2={x0 + ancho} y1={1560} y2={1560} stroke="#0f1216" strokeWidth={3} />
      <line x1={x0} x2={x0 + ancho} y1={1700} y2={1700} stroke="#0f1216" strokeWidth={3} />
      {/* tubería superior */}
      <rect x={x0} y={40} width={ancho} height={26} fill="#2c333c" stroke={TINTA} strokeWidth={5} />
      {Array.from({ length: Math.ceil(ancho / 400) + 1 }).map((_, i) => <rect key={i} x={Math.floor(x0 / 400) * 400 + i * 400} y={30} width={22} height={46} fill="#3b434d" stroke={TINTA} strokeWidth={4} />)}
    </svg>
  );
};

// ---------- cuadro con imagen oficial ----------
const Cuadro: React.FC<{ e: Est; i: number; luz: number; carpeta: string }> = ({ e, i, luz, carpeta }) => {
  const x = EX(i) - e.w / 2, y = CY - e.h / 2;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: e.w, height: e.h, transform: `rotate(${(frac(i + 5) - 0.5) * 3}deg) scale(${1 + 0.04 * luz})` }}>
      <div style={{ position: 'absolute', inset: -26, background: '#5b3b22', border: `7px solid ${TINTA}`, boxShadow: '18px 22px 0 rgba(0,0,0,.45)' }} />
      <div style={{ position: 'absolute', inset: -10, background: TINTA }} />
      <Img src={staticFile(`${carpeta}/${e.img}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: e.pos ?? '50% 50%', display: 'block', position: 'absolute', inset: 0 }} />
      {e.nota && (
        <div style={{ position: 'absolute', right: e.w > 600 ? 90 : -40, bottom: -70, transform: 'rotate(5deg)', background: '#f3ead2', border: `5px solid ${TINTA}`,
          padding: '10px 24px', boxShadow: '8px 10px 0 rgba(0,0,0,.5)', textAlign: 'center' }}>
          <div style={{ position: 'absolute', top: -18, left: '35%', width: 90, height: 30, background: 'rgba(255,230,150,.75)', transform: 'rotate(-6deg)' }} />
          <div style={{ font: `400 64px/1 ${BEBAS}`, color: '#b3121f', letterSpacing: 2 }}>{e.nota[0]}</div>
          <div style={{ font: `800 30px ${POP}`, color: TINTA }}>{e.nota[1]}</div>
        </div>
      )}
    </div>
  );
};

// ---------- amenaza: silueta negra sólida con ojos ----------
export const Sombra: React.FC<{ x: number; p: number; f: number }> = ({ x, p, f }) => {
  if (p <= 0) return null;
  const sub = (1 - p) * 700;
  const ond = (k: number) => Math.sin(f / 7 + k) * 10;
  return (
    <svg width={900} height={1500} viewBox="-450 0 900 1500" style={{ position: 'absolute', left: x - 450, top: 180 + sub, overflow: 'visible' }}>
      <path fill="#000" d={`M-260,1500 C-280,1100 -240,700 -170,520 C-150,380 -120,300 -60,260 C-20,180 40,180 80,260 C140,300 170,400 190,520 C250,700 290,1100 270,1500 Z`} filter="url(#borde)" />
      <path d={`M-150,560 C-260,640 -330,760 ${-360 + ond(1)},900 M-360,900 l-30,60 M-360,900 l-6,70 M-360,900 l24,60`} stroke="#000" strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d={`M170,560 C280,620 340,700 ${370 + ond(2)},820 M370,820 l40,40 M370,820 l14,60 M370,820 l-16,56`} stroke="#000" strokeWidth={26} strokeLinecap="round" fill="none" />
      {[-34, 44].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={330} rx={22} ry={11} fill="#ff2a2a" opacity={0.6} filter="url(#brillo)" />
          <ellipse cx={ex} cy={330} rx={14} ry={6} fill="#ffe1e1" />
        </g>
      ))}
    </svg>
  );
};

// ---------- subtítulos ----------
export const crearPalitos = (cfg: Cfg) => {
const fr = (i: number) => cfg.T.frases[i].a; // inicio (s) de la frase i
const duracion = Math.ceil(cfg.T.duracion * FPS);
const EST: Est[] = cfg.est.map((e) => ({ t: e.frase === 0 ? 0 : fr(e.frase), img: e.img, w: e.ancho ? 880 : 560, h: e.ancho ? 560 : 790, pos: e.pos, nota: e.nota }));
const estSombra = cfg.sombra ? Math.max(0, EST.filter((e) => e.t <= fr(cfg.sombra![0]) + 0.01).length - 1) : 0;
type Pal = { t: string; a: number; b: number };
const grupos: Pal[][] = [];
{
  let g: Pal[] = [];
  for (const p of cfg.T.palabras as Pal[]) {
    g.push(p);
    if (g.length >= 3 || /[.,:;!?]$/.test(p.t)) { grupos.push(g); g = []; }
  }
  if (g.length) grupos.push(g);
}
const Subtitulos: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const gi = grupos.findIndex((g, i) => t >= g[0].a && t < (grupos[i + 1] ? Math.min(grupos[i + 1][0].a, g[g.length - 1].b + 0.3) : g[g.length - 1].b + 0.5));
  if (gi < 0) return null;
  const g = grupos[gi];
  const ent = interpolate(t - g[0].a, [0, 0.09], [0.85, 1], clamp);
  return (
    <div style={{ position: 'absolute', top: 190, width: '100%', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 26px',
      transform: `scale(${ent})`, padding: '0 60px', boxSizing: 'border-box', font: `900 74px ${POP}`, color: '#fff', textTransform: 'uppercase',
      WebkitTextStroke: `12px ${TINTA}`, paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.6)' }}>
      {g.map((p, i) => {
        const activa = t >= p.a && (i === g.length - 1 || t < g[i + 1].a);
        return <span key={i} style={{ color: activa ? AMARILLO : '#fff', display: 'inline-block', transform: activa ? 'scale(1.08)' : 'none' }}>{p.t}</span>;
      })}
    </div>
  );
};

// ---------- composición ----------
const Comp: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / FPS;
  const rec = recorrido(EST, t);
  const fin = fr(cfg.finFrase) - 0.2; // plano final: el muñeco mira a cámara

  // cámara
  const entrada = interpolate(t, [0.2, 2.2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const zFinal = interpolate(t, [fin, fin + 1.2], [0, 1], { ...clamp, easing: ease });
  const tEst = t - EST[rec.est].t;
  const ruido = Math.sin(f / 23) * 6 + Math.sin(f / 37) * 4;
  const pulso = (a: number, d: number) => (t >= a ? interpolate(t, [a, a + d], [1, 0], clamp) : 0);
  const sobresalto = cfg.sobresaltos.reduce((acc, [k, d]) => acc + pulso(fr(k) + d, d > 0 ? 0.6 : 0.5), 0);
  const temblor = Math.sin(f * 2.3) * 14 * sobresalto;
  // el muñeco va 390 px a la izquierda del cuadro
  const mx = rec.cam - 390 - (1 - entrada) * 760;
  const camX = rec.cam - 60 + ruido + temblor + zFinal * (mx - rec.cam + 260);
  const camY = 960 + zFinal * 260 + Math.cos(f / 29) * 4;
  const zoom = 1 + Math.min(0.05, Math.max(0, tEst) * 0.012) * (1 - rec.mov) + zFinal * 0.32;

  // estado del muñeco
  const caminando = Math.max(rec.mov, t < 2.2 ? Math.sin(entrada * Math.PI) : 0);
  const asustado = !!cfg.sombra && t > fr(cfg.sombra[0]) + 0.5 && t < fr(cfg.sombra[1]) + 0.3;
  const sorpresa = cfg.sorpresas.some((k) => t > fr(k) && t < fr(k) + 1.15);
  const linterna = t < fr(cfg.luzFrase) - 0.1 ? 0 : (asustado && Math.floor(f / 3) % 4 === 0 ? 0.2 : 1);
  const hb = { x: mx + 0, y: SUELO - (L.torso - 14 + 95 * 2) * ESC };
  const objetivo = { x: EX(rec.est) + (rec.mov > 0 ? 0 : Math.sin(f / 40) * 40), y: CY + Math.cos(f / 33) * 30 };
  const aimCuadro = Math.atan2(objetivo.y - hb.y, objetivo.x - hb.x);
  const aim = interpolate(zFinal, [0, 1], [aimCuadro, 1.2]);
  const rig: Rig = {
    phase: mx / 42, walk: caminando, aim,
    expr: asustado ? 'scared' : sorpresa ? 'alert' : 'neutral',
    eye: asustado ? 1.5 : 1, blink: f % 97 < 4, torch: linterna, frente: zFinal > 0.5 ? 1 : 0, lean: caminando * 0.5 - (asustado ? 0.35 : 0),
  };
  const pl = piernas(rig);
  const tip = puntaLinterna(rig);
  const tipW = { x: mx + tip.x * ESC, y: SUELO + (tip.y - pl.alto) * ESC };
  const golpeTip = { x: objetivo.x, y: objetivo.y };
  const radioLuz = 330 + 40 * Math.sin(f / 11) * (asustado ? 1 : 0.2);
  const parpadeoTubo = frac(Math.floor(f / 3)) > 0.82 ? 0.35 : 1;

  // fundido desde negro
  const negro = interpolate(f, [0, 12], [1, 0], clamp);
  const x0 = camX - 760, ancho = 1520;
  const pS = !cfg.sombra ? 0 : interpolate(t, [fr(cfg.sombra[0]) + 0.2, fr(cfg.sombra[0]) + 1.1], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) }) * interpolate(t, [fr(cfg.sombra[1]) + 0.1, fr(cfg.sombra[1]) + 0.8], [1, 0], clamp);
  const ang = Math.atan2(golpeTip.y - tipW.y, golpeTip.x - tipW.x);
  const dist = Math.hypot(golpeTip.x - tipW.x, golpeTip.y - tipW.y) + 200;
  const ab = 0.28;
  const cono = `${tipW.x},${tipW.y} ${tipW.x + Math.cos(ang - ab) * dist},${tipW.y + Math.sin(ang - ab) * dist} ${tipW.x + Math.cos(ang + ab) * dist},${tipW.y + Math.sin(ang + ab) * dist}`;
  const seed = Math.floor(f / 4);
  const revelado = rec.mov > 0 ? 1 - rec.mov : interpolate(t, [fr(cfg.luzFrase) - 0.1, fr(cfg.luzFrase) + 0.4], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: '#02040b', overflow: 'hidden' }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <defs>
          <radialGradient id="cabezaG" cx="0.62" cy="0.35" r="0.75">
            <stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e9ecf1" /><stop offset="1" stopColor="#a9b2c0" />
          </radialGradient>
          <linearGradient id="sombraG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#25304a" /><stop offset="1" stopColor="#25304a" stopOpacity="0" /></linearGradient>
          <filter id="tinta" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={seed} />
            <feDisplacementMap in="SourceGraphic" scale={3.2} />
          </filter>
          <filter id="borde"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={seed} /><feDisplacementMap in="SourceGraphic" scale={30} /></filter>
          <filter id="brillo"><feGaussianBlur stdDeviation={8} /></filter>
        </defs>
      </svg>

      {/* MUNDO */}
      <AbsoluteFill style={{ transform: `translate(540px,960px) scale(${zoom}) translate(${-camX}px,${-camY}px)`, transformOrigin: '0 0' }}>
        <Pared x0={x0} ancho={ancho} />
        {EST.map((e, i) => Math.abs(EX(i) - camX) < 1500 && (
          <Cuadro key={i} carpeta={cfg.carpeta} e={e} i={i} luz={rec.est === i && linterna > 0.5 ? spring({ frame: Math.round((t - e.t) * fps), fps, config: { damping: 14 } }) : 0} />
        ))}
        <svg width={ancho} height={1920} viewBox={`${x0} 0 ${ancho} 1920`} style={{ position: 'absolute', left: x0, top: 0, filter: 'url(#tinta)' }}>
          <Muneco r={rig} x={mx} y={SUELO} s={ESC} f={f} />
        </svg>
        {/* oscuridad con huecos de luz */}
        <svg width={ancho} height={1920} viewBox={`${x0} 0 ${ancho} 1920`} style={{ position: 'absolute', left: x0, top: 0 }}>
          <defs>
            <radialGradient id="hueco"><stop offset="0" stopColor="#000" /><stop offset="0.6" stopColor="#000" stopOpacity="0.85" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
            <linearGradient id="conoG" gradientUnits="userSpaceOnUse" x1={tipW.x} y1={tipW.y} x2={golpeTip.x + Math.cos(ang) * 200} y2={golpeTip.y + Math.sin(ang) * 200}>
              <stop offset="0" stopColor="#000" stopOpacity="0.9" /><stop offset="0.8" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" />
            </linearGradient>
            <filter id="suave"><feGaussianBlur stdDeviation={18} /></filter>
            <mask id="oscuridad" maskUnits="userSpaceOnUse" x={x0} y={0} width={ancho} height={1920}>
              <rect x={x0} y={0} width={ancho} height={1920} fill="#fff" />
              {/* charco del fluorescente sobre el muñeco */}
              <ellipse cx={mx + 40} cy={1300} rx={420} ry={560} fill="url(#hueco)" opacity={0.7 * parpadeoTubo} />
              {linterna > 0 && (
                <g opacity={linterna} filter="url(#suave)">
                  <polygon points={cono} fill="url(#conoG)" />
                  <circle cx={golpeTip.x} cy={golpeTip.y} r={radioLuz * 1.45} fill="url(#hueco)" />
                  <rect x={EX(rec.est) - EST[rec.est].w / 2 - 40} y={CY - EST[rec.est].h / 2 - 40} width={EST[rec.est].w + 80} height={EST[rec.est].h + 80} fill="#000" opacity={0.92 * revelado} />
                </g>
              )}
            </mask>
          </defs>
          <rect x={x0} y={0} width={ancho} height={1920} fill="#02040b" opacity={0.74} mask="url(#oscuridad)" />
          {/* luz cálida encima */}
          {linterna > 0 && (
            <g style={{ mixBlendMode: 'screen' }} opacity={0.35 * linterna} filter="url(#suave)">
              <polygon points={cono} fill="#ffd690" opacity={0.35} />
              <circle cx={golpeTip.x} cy={golpeTip.y} r={radioLuz * 0.9} fill="#ffd690" opacity={0.25} />
            </g>
          )}
          {/* polvo dentro del haz */}
          {linterna > 0 && Array.from({ length: 34 }).map((_, i) => {
            const k = (i * 0.37 + f * 0.004 * (1 + frac(i))) % 1;
            const px = tipW.x + (golpeTip.x - tipW.x) * k + Math.sin(f / 20 + i) * 30 + (frac(i + 3) - 0.5) * 140 * k;
            const py = tipW.y + (golpeTip.y - tipW.y) * k + Math.cos(f / 25 + i) * 20 + (frac(i + 8) - 0.5) * 140 * k;
            return <circle key={i} cx={px} cy={py} r={1.5 + frac(i + 1) * 2.5} fill="#fff3c8" opacity={0.6 * linterna} />;
          })}
          {/* tubo fluorescente */}
          <rect x={mx - 120} y={95} width={300} height={22} rx={8} fill="#dff6ff" opacity={parpadeoTubo} />
          <rect x={mx - 140} y={85} width={340} height={14} fill="#2c333c" stroke={TINTA} strokeWidth={4} />
        </svg>
        <Sombra x={EX(estSombra) + 360} p={pS} f={f} />
        {/* líneas de impacto en los sobresaltos */}
        {sobresalto > 0.05 && (
          <svg width={ancho} height={1920} viewBox={`${x0} 0 ${ancho} 1920`} style={{ position: 'absolute', left: x0, top: 0 }}>
            {Array.from({ length: 40 }).map((_, i) => {
              const a = (i / 40) * Math.PI * 2; const r0 = 520 + frac(i + seed) * 200;
              const cx = camX, cy = camY;
              return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * 1400} y2={cy + Math.sin(a) * 1400} stroke="#000" strokeWidth={10 + frac(i) * 14} opacity={0.7 * sobresalto} />;
            })}
          </svg>
        )}
        {/* signos de pregunta al final */}
        {zFinal > 0.6 && [0, 1, 2].map((k) => {
          const s = spring({ frame: Math.round((t - fin - 1 - k * 0.25) * fps), fps, config: { damping: 10 } });
          return <div key={k} style={{ position: 'absolute', left: mx + 40 + (k - 1) * 120, top: SUELO - 720 - (k % 2) * 60, transform: `scale(${s}) rotate(${(k - 1) * 14}deg)`,
            font: `400 130px ${BEBAS}`, color: AMARILLO, WebkitTextStroke: `5px ${TINTA}`, paintOrder: 'stroke fill' }}>?</div>;
        })}
      </AbsoluteFill>

      {/* acabado de cómic */}
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(#000 28%, transparent 30%)', backgroundSize: '9px 9px', opacity: 0.07 }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(40,70,140,.25), rgba(10,20,50,.25))', mixBlendMode: 'soft-light' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.35 }}>
        <filter id="grano"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={f % 50} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width={1080} height={1920} filter="url(#grano)" />
      </svg>
      <AbsoluteFill style={{ boxShadow: 'inset 0 0 300px 60px rgba(0,0,0,.85)' }} />

      {/* rótulo, subtítulos y marca */}
      <div style={{ position: 'absolute', top: 70, left: 50, display: 'flex', gap: 14 }}>
        <div style={{ background: '#e0202e', color: '#fff', font: `900 32px ${POP}`, padding: '6px 18px', border: `4px solid ${TINTA}`, transform: 'rotate(-2deg)' }}>NOTICIAS ANIME</div>
      </div>
      <Subtitulos />
      <div style={{ position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', font: `800 36px/1.15 ${POP}`, color: 'rgba(255,255,255,.88)', textShadow: '0 2px 8px rgba(0,0,0,.9), 0 0 2px #000' }}>{MARCA_ANIME}</div>
      <div style={{ position: 'absolute', bottom: 108, width: '100%', textAlign: 'center', font: `700 20px ${POP}`, color: 'rgba(255,255,255,.45)' }}>{cfg.credito}</div>
      <AbsoluteFill style={{ background: '#000', opacity: negro }} />

      <Sequence from={Math.round(cfg.T.lead * FPS)}><Audio src={staticFile(`${cfg.carpeta}/${cfg.voz}`)} /></Sequence>
      <Audio src={staticFile(`${cfg.carpeta}/${cfg.musica}`)} volume={(fx) => VOL_MUSICA * interpolate(fx, [0, 15, duracion - 30, duracion], [0, 1, 1, 0], clamp)} />
    </AbsoluteFill>
  );
};

return { Comp, duracion };
};
