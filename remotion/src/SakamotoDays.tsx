import React from 'react';
import {
  AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/900.css';
import '@fontsource/bebas-neue/400.css';
import tiempos from '../public/sakamoto/tiempos.json';

// Noticia de anime: Sakamoto Days T2 (Netflix, 18-ene-2027). Todo el arte es original y dibujado en código.
const FPS = 30;
export const DURACION_SAKAMOTO = Math.ceil(tiempos.duracion * FPS);
const T = 10; // fotogramas de transición
const CORTES = [0, ...tiempos.escenas.slice(1).map((e) => Math.round((e.inicio_voz - 0.2) * FPS)), DURACION_SAKAMOTO];

const ROJO = '#ff2d3d';
const AMARILLO = '#ffd400';
const TINTA = '#0b0b10';
const POP = 'Poppins, sans-serif';
const BEBAS = '"Bebas Neue", Poppins, sans-serif';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

// ---------- piezas comunes ----------
const LineasVelocidad: React.FC<{ color?: string; cx?: number; cy?: number; n?: number; op?: number }> = ({ color = '#fff', cx = 540, cy = 860, n = 70, op = 0.18 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: n }).map((_, i) => {
        const ang = (i / n) * Math.PI * 2 + rnd(i) * 0.05;
        const r0 = 260 + rnd(i + 3, Math.floor(f / 2)) * 260;
        const ancho = 0.012 + rnd(i + 9) * 0.02;
        const p = (a: number, r: number) => `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`;
        return <polygon key={i} points={`${p(ang - ancho, 1600)} ${p(ang + ancho, 1600)} ${p(ang, r0)}`} fill={color} opacity={op} />;
      })}
    </svg>
  );
};

const Trama: React.FC<{ color?: string; op?: number }> = ({ color = '#000', op = 0.25 }) => (
  <AbsoluteFill style={{ backgroundImage: `radial-gradient(${color} 28%, transparent 30%)`, backgroundSize: '22px 22px', opacity: op }} />
);

const Fondo: React.FC<{ a: string; b: string; children?: React.ReactNode }> = ({ a, b, children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(110% 70% at 50% 40%, ${a} 0%, ${b} 100%)`, overflow: 'hidden' }}>
    {children}
    <AbsoluteFill style={{ boxShadow: 'inset 0 0 260px rgba(0,0,0,.75)' }} />
  </AbsoluteFill>
);

const Pop: React.FC<{ d?: number; children: React.ReactNode; style?: React.CSSProperties; desde?: 'abajo' | 'izq' | 'der' | 'escala' }> = ({ d = 0, children, style, desde = 'escala' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - d, fps, config: { damping: 12, stiffness: 170 } });
  const tr = desde === 'abajo' ? `translateY(${(1 - s) * 160}px)` : desde === 'izq' ? `translateX(${(1 - s) * -1100}px)`
    : desde === 'der' ? `translateX(${(1 - s) * 1100}px)` : `scale(${0.3 + 0.7 * s})`;
  return <div style={{ ...style, opacity: Math.min(1, s * 1.5), transform: `${style?.transform ?? ''} ${tr}` }}>{children}</div>;
};

const Etiqueta: React.FC<{ texto: string; fondo?: string; color?: string; tam?: number; rot?: number }> = ({ texto, fondo = AMARILLO, color = TINTA, tam = 44, rot = -3 }) => (
  <div style={{ display: 'inline-block', background: fondo, color, font: `900 ${tam}px ${POP}`, letterSpacing: 3,
    padding: '10px 30px', transform: `rotate(${rot}deg)`, border: `5px solid ${TINTA}`, boxShadow: `10px 10px 0 ${TINTA}`, textTransform: 'uppercase' }}>
    {texto}
  </div>
);

// Cabecera fija tipo noticiero
const Cabecera: React.FC = () => {
  const f = useCurrentFrame();
  const parpadeo = Math.floor(f / 15) % 2 === 0 ? 1 : 0.35;
  const texto = 'SAKAMOTO DAYS T2 • 18 DE ENERO DE 2027 • SOLO EN NETFLIX • NOTICIAS ANIME • ';
  return (
    <div style={{ position: 'absolute', top: 110, left: 0, width: 1080 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 50 }}>
        <div style={{ background: ROJO, color: '#fff', font: `900 34px ${POP}`, padding: '8px 22px', letterSpacing: 2, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#fff', opacity: parpadeo }} />EN VIVO
        </div>
        <div style={{ background: '#fff', color: TINTA, font: `800 34px ${POP}`, padding: '8px 22px', letterSpacing: 2 }}>NOTICIAS ANIME</div>
      </div>
      <div style={{ marginTop: 14, background: 'rgba(0,0,0,.72)', borderTop: `4px solid ${AMARILLO}`, height: 58, overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div style={{ font: `700 32px ${POP}`, color: '#fff', lineHeight: '58px', transform: `translateX(${-((f * 5) % 1400)}px)` }}>
          {texto.repeat(4)}
        </div>
      </div>
    </div>
  );
};

// ---------- escenas ----------
const Escena1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const golpe = spring({ frame: f - 2, fps, config: { damping: 9, stiffness: 220 } });
  const temblor = f < 14 ? Math.sin(f * 3) * (14 - f) : 0;
  return (
    <Fondo a="#b3001b" b="#2a0006">
      <LineasVelocidad op={0.22} />
      <Trama op={0.18} />
      <AbsoluteFill style={{ transform: `translate(${temblor}px, ${temblor * 0.6}px)` }}>
        <div style={{ position: 'absolute', top: 430, width: '100%', textAlign: 'center', transform: `scale(${2.4 - 1.4 * golpe}) rotate(-6deg)`, opacity: Math.min(1, golpe * 2) }}>
          <Etiqueta texto="¡Última hora!" fondo={AMARILLO} tam={78} rot={0} />
        </div>
        <Pop d={14} style={{ position: 'absolute', top: 660, width: '100%', textAlign: 'center' }}>
          <div style={{ font: `400 250px/0.86 ${BEBAS}`, color: '#fff', letterSpacing: 6, WebkitTextStroke: `6px ${TINTA}`, paintOrder: 'stroke fill',
            textShadow: `14px 14px 0 ${TINTA}` }}>SAKAMOTO<br /><span style={{ color: AMARILLO }}>DAYS</span></div>
        </Pop>
        <Pop d={30} desde="abajo" style={{ position: 'absolute', top: 1150, width: '100%', textAlign: 'center' }}>
          <Etiqueta texto="Temporada 2" fondo="#fff" tam={58} rot={3} />
        </Pop>
      </AbsoluteFill>
    </Fondo>
  );
};

const Escena2: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const giro = spring({ frame: f - 6, fps, config: { damping: 14 } });
  const dia = Math.round(interpolate(f, [8, 40], [1, 18], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <Fondo a="#1c1c2e" b="#05050a">
      <LineasVelocidad color={ROJO} op={0.12} cy={820} />
      <div style={{ position: 'absolute', top: 400, left: 190, width: 700, height: 760, perspective: 1600 }}>
        <div style={{ width: '100%', height: '100%', transform: `rotateX(${(1 - giro) * 90}deg) rotate(${Math.sin(f / 30) * 1.5}deg)`, transformOrigin: 'top center',
          background: '#fff', border: `8px solid ${TINTA}`, boxShadow: `22px 22px 0 ${ROJO}`, borderRadius: 26, overflow: 'hidden' }}>
          <div style={{ background: ROJO, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `400 150px ${BEBAS}`, color: '#fff', letterSpacing: 10 }}>ENERO</div>
          <div style={{ textAlign: 'center', font: `400 400px/1.05 ${BEBAS}`, color: TINTA }}>{dia}</div>
          <div style={{ textAlign: 'center', font: `800 80px ${POP}`, color: TINTA, letterSpacing: 8, marginTop: -30 }}>2027</div>
        </div>
        {[0, 1].map((i) => <div key={i} style={{ position: 'absolute', top: -34, left: 170 + i * 300, width: 36, height: 80, background: '#9aa0ad', border: `6px solid ${TINTA}`, borderRadius: 18 }} />)}
      </div>
      <Pop d={42} desde="abajo" style={{ position: 'absolute', top: 1220, width: '100%', textAlign: 'center' }}>
        <Etiqueta texto="Solo en Netflix" fondo={ROJO} color="#fff" tam={56} />
      </Pop>
    </Fondo>
  );
};

// Tienda de barrio con una mira que la recorre: el asesino retirado
const Escena3: React.FC = () => {
  const f = useCurrentFrame();
  const mx = 540 + Math.sin(f / 22) * 260;
  const my = 830 + Math.cos(f / 17) * 120;
  const fija = interpolate(f, [100, 125], [0, 1], clamp);
  const x = mx * (1 - fija) + 540 * fija;
  const y = my * (1 - fija) + 860 * fija;
  return (
    <Fondo a="#ffb703" b="#d65a00">
      <Trama op={0.16} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* tienda */}
        <g stroke={TINTA} strokeWidth={10} strokeLinejoin="round">
          <rect x={150} y={560} width={780} height={640} fill="#fff7e6" />
          <rect x={130} y={500} width={820} height={130} fill={ROJO} />
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${130 + i * 102.5},630 q51,70 102.5,0`} fill={i % 2 ? '#fff' : ROJO} />)}
          <rect x={210} y={760} width={300} height={300} fill="#9fd8ff" />
          <rect x={590} y={760} width={260} height={440} fill="#7cc4f0" />
          <circle cx={820} cy={990} r={12} fill={TINTA} />
          {/* estantes */}
          {[0, 1, 2].map((i) => <line key={i} x1={220} x2={500} y1={850 + i * 80} y2={850 + i * 80} strokeWidth={7} />)}
          {[0, 1, 2].map((i) => [0, 1, 2, 3, 4].map((k) => <rect key={`${i}-${k}`} x={232 + k * 54} y={808 + i * 80} width={36} height={42} fill={[AMARILLO, ROJO, '#2ec4b6', '#fff', '#8338ec'][(i + k) % 5]} strokeWidth={5} />))}
        </g>
        <text x={540} y={590} textAnchor="middle" fontFamily="Bebas Neue" fontSize={90} fill="#fff" letterSpacing={8}>TIENDA</text>
        {/* mira */}
        <g transform={`translate(${x},${y})`} stroke={ROJO} strokeWidth={9} fill="none" opacity={0.95}>
          <circle r={150} /><circle r={18} fill={ROJO} />
          <line x1={-220} x2={-60} y1={0} y2={0} /><line x1={60} x2={220} y1={0} y2={0} />
          <line y1={-220} y2={-60} x1={0} x2={0} /><line y1={60} y2={220} x1={0} x2={0} />
        </g>
      </svg>
      <Pop d={8} desde="izq" style={{ position: 'absolute', top: 330, left: 60 }}>
        <Etiqueta texto="Asesino retirado" tam={52} />
      </Pop>
      <Pop d={110} style={{ position: 'absolute', top: 1220, width: '100%', textAlign: 'center' }}>
        <Etiqueta texto="¡Vuelve a la acción!" fondo={ROJO} color="#fff" tam={58} rot={2} />
      </Pop>
    </Fondo>
  );
};

// La academia JCC y el misterioso X
const Escena4: React.FC = () => {
  const f = useCurrentFrame();
  const glitch = Math.floor(f / 3) % 7 === 0 ? 14 : 0;
  const lupaX = interpolate(f, [10, 70, 130, 200], [200, 820, 300, 540], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <Fondo a="#14213d" b="#02040a">
      <LineasVelocidad color="#4cc9f0" op={0.08} cy={700} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <g transform="translate(54,175) scale(0.9)"><g stroke="#4cc9f0" strokeWidth={6} fill="#0d1b33">
          <polygon points="540,430 900,600 180,600" />
          <rect x={200} y={600} width={680} height={520} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={240 + i * 124} y={660} width={60} height={360} fill="#16325c" />)}
          <rect x={470} y={960} width={140} height={160} fill="#02040a" />
          <rect x={120} y={1120} width={840} height={36} />
        </g>
        <text x={540} y={575} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill={AMARILLO} letterSpacing={14}>JCC</text></g>
      </svg>
      {/* X misteriosa */}
      <div style={{ position: 'absolute', top: 300, width: '100%', textAlign: 'center' }}>
        <Pop d={110}>
          <div style={{ position: 'relative', display: 'inline-block', font: `400 250px/1 ${BEBAS}`, color: ROJO,
            textShadow: `${glitch}px 0 #4cc9f0, ${-glitch}px 0 ${AMARILLO}, 0 0 60px rgba(255,45,61,.8)` }}>X<span style={{ fontSize: 130, color: '#fff' }}>?</span></div>
        </Pop>
      </div>
      {/* lupa */}
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(${lupaX},${900 + Math.sin(f / 10) * 30})`}>
          <circle r={110} fill="rgba(255,255,255,.12)" stroke="#fff" strokeWidth={16} />
          <line x1={78} y1={78} x2={200} y2={200} stroke="#fff" strokeWidth={30} strokeLinecap="round" />
        </g>
      </svg>
      <Pop d={10} desde="der" style={{ position: 'absolute', top: 1240, width: '100%', textAlign: 'center' }}>
        <Etiqueta texto="Academia de asesinos" fondo="#4cc9f0" tam={52} rot={-2} />
      </Pop>
    </Fondo>
  );
};

const Escena5: React.FC = () => {
  const items: [string, string][] = [['Dirección', 'Daisuke Nakajima'], ['Tráiler', 'Ya disponible ✔'], ['Póster oficial', 'Revelado ✔']];
  return (
    <Fondo a="#3a0ca3" b="#0b0320">
      <LineasVelocidad op={0.1} />
      <Trama color="#fff" op={0.06} />
      <Pop d={2} style={{ position: 'absolute', top: 380, width: '100%', textAlign: 'center' }}>
        <Etiqueta texto="Lo que sabemos" tam={60} />
      </Pop>
      {items.map(([k, v], i) => (
        <Pop key={k} d={14 + i * 34} desde={i % 2 ? 'der' : 'izq'} style={{ position: 'absolute', top: 580 + i * 230, left: 90, width: 900 }}>
          <div style={{ background: '#fff', border: `7px solid ${TINTA}`, boxShadow: `14px 14px 0 ${i === 0 ? ROJO : i === 1 ? AMARILLO : '#4cc9f0'}`,
            borderRadius: 22, padding: '22px 36px', transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)` }}>
            <div style={{ font: `800 34px ${POP}`, color: ROJO, letterSpacing: 4, textTransform: 'uppercase' }}>{k}</div>
            <div style={{ font: `900 62px ${POP}`, color: TINTA }}>{v}</div>
          </div>
        </Pop>
      ))}
    </Fondo>
  );
};

const Escena6: React.FC = () => {
  const f = useCurrentFrame();
  const late = 1 + Math.sin(f / 5) * 0.04;
  return (
    <Fondo a="#b3001b" b="#2a0006">
      <LineasVelocidad op={0.2} />
      <Trama op={0.15} />
      <Pop d={2} style={{ position: 'absolute', top: 400, width: '100%', textAlign: 'center' }}>
        <div style={{ font: `400 200px/0.9 ${BEBAS}`, color: '#fff', WebkitTextStroke: `6px ${TINTA}`, paintOrder: 'stroke fill', textShadow: `12px 12px 0 ${TINTA}`, transform: `scale(${late})` }}>
          ¿LA VAS<br /><span style={{ color: AMARILLO }}>A VER?</span>
        </div>
      </Pop>
      {[['SÍ 🔥', '#fff', -8, 120], ['¡CLARO!', AMARILLO, 6, 600]].map(([t, c, r, x], i) => (
        <Pop key={i} d={20 + i * 12} desde="abajo" style={{ position: 'absolute', top: 870, left: x as number }}>
          <div style={{ position: 'relative', background: c as string, border: `7px solid ${TINTA}`, borderRadius: 40, padding: '24px 44px',
            font: `900 64px ${POP}`, color: TINTA, transform: `rotate(${r}deg)`, boxShadow: `10px 10px 0 ${TINTA}` }}>{t}</div>
        </Pop>
      ))}
      <Pop d={44} style={{ position: 'absolute', top: 1180, width: '100%', textAlign: 'center' }}>
        <Etiqueta texto="Te leo en comentarios 💬" fondo="#fff" tam={46} rot={-2} />
      </Pop>
    </Fondo>
  );
};

// ---------- subtítulos ----------
type Pal = { t: string; a: number; b: number };
const grupos: Pal[][] = [];
for (const e of tiempos.escenas) {
  let g: Pal[] = [];
  for (const p of e.palabras as Pal[]) {
    g.push(p);
    if (g.length >= 3 || /[.,:;!?]$/.test(p.t)) { grupos.push(g); g = []; }
  }
  if (g.length) grupos.push(g);
}

const Subtitulos: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const gi = grupos.findIndex((g, i) => t >= g[0].a && t < (grupos[i + 1] ? Math.min(grupos[i + 1][0].a, g[g.length - 1].b + 0.25) : g[g.length - 1].b + 0.4));
  if (gi < 0) return null;
  const g = grupos[gi];
  const ent = interpolate(t - g[0].a, [0, 0.09], [0.85, 1], clamp);
  return (
    <div style={{ position: 'absolute', top: 1400, width: '100%', display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
      gap: '0 30px', boxSizing: 'border-box', transform: `scale(${ent})`, padding: '0 60px',
      font: `900 80px ${POP}`, color: '#fff', textTransform: 'uppercase',
      WebkitTextStroke: `12px ${TINTA}`, paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.6)' }}>
      {g.map((p, i) => {
        const activa = t >= p.a && (i === g.length - 1 || t < g[i + 1].a);
        return <span key={i} style={{ color: activa ? AMARILLO : '#fff', display: 'inline-block', transform: activa ? 'scale(1.08)' : 'none' }}>{p.t}</span>;
      })}
    </div>
  );
};

const MarcaDeAgua: React.FC = () => (
  <div style={{ position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', font: `800 44px ${POP}`, color: 'rgba(255,255,255,.85)',
    textShadow: '0 2px 8px rgba(0,0,0,.8), 0 0 2px #000' }}>@CortoYCurioso</div>
);

// ---------- audio ----------
const hablando = (t: number) => tiempos.escenas.some((e) => t > e.inicio_voz - 0.1 && t < e.inicio_voz + e.dur_voz + 0.15);
const volumenMusica = (f: number) => {
  const t = f / FPS;
  let s = 0; for (let k = -4; k <= 4; k++) s += hablando(t + k / FPS) ? 0.13 : 0.45;
  return (s / 9) * interpolate(f, [0, 15, DURACION_SAKAMOTO - 30, DURACION_SAKAMOTO], [0, 1, 1, 0], clamp);
};

// ---------- composición ----------
const Panel: React.FC<{ children: React.ReactNode; primera?: boolean; i: number }> = ({ children, primera, i }) => {
  const f = useCurrentFrame();
  const e = primera ? 1 : interpolate(f, [0, T], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const dir = i % 2 ? 1 : -1;
  const flash = primera ? 0 : interpolate(f, [0, 3, T], [0.9, 0.6, 0], clamp);
  return (
    <AbsoluteFill style={{ clipPath: `polygon(0 0, ${e * 140}% 0, ${e * 140 - 40}% 100%, 0 100%)`, transform: `translateX(${(1 - e) * dir * 120}px)` }}>
      {children}
      <AbsoluteFill style={{ background: '#fff', opacity: flash }} />
    </AbsoluteFill>
  );
};

const ESCENAS = [Escena1, Escena2, Escena3, Escena4, Escena5, Escena6];

export const SakamotoDays: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    {ESCENAS.map((E, i) => (
      <Sequence key={i} from={CORTES[i]} durationInFrames={CORTES[i + 1] - CORTES[i] + (i < ESCENAS.length - 1 ? T : 0)}>
        <Panel primera={i === 0} i={i}><E /></Panel>
      </Sequence>
    ))}
    <Cabecera />
    <Subtitulos />
    <MarcaDeAgua />
    <Audio src={staticFile('sakamoto/narracion.wav')} />
    <Audio src={staticFile('sakamoto/musica.wav')} volume={volumenMusica} />
  </AbsoluteFill>
);
