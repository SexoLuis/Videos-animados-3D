/**
 * ¿Cuánto engordas de verdad en Navidad? (2026-12-21, tanda navideña pedida por el usuario).
 * Protagonista: Ximena (de suéter navideño). Secundarios: Kevin y Doña Chela (su abuela).
 * Ciencia: Yanovski et al., NEJM 2000 (195 adultos, NIH): +0,37 kg en las fiestas, +0,48 kg netos en feb-mar, no se pierde.
 * Glucógeno: ≈3 g de agua por g; la sal retiene agua; ese peso de agua se va en días; la grasa se queda.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef, Zzz, shake } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Posada, CalleNavidad, NocheNevada, Sala, Sillon, Pinata, OllaPonche, Pino } from '../../lib/Invierno';
import { Laboratorio, Gimnasio, Cocina, CalendarioPared, Mancuerna } from '../../lib/Lugares';
import { Bano } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita } from '../../lib/Anatomia';
import { Ejes, Etiq } from '../../lib/Ciencia';
import { H2O, Bola, DefsX } from '../2026-12-17-nervios-bano/Video';
import tiempos from './tiempos.json';

export const TOTAL = 1875;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const XIME: Rasgos = { ...REPARTO.ximena, ropa: 'navideno', color: '#d8303a', colorS: '#b0242e', color2: '#f4f1ea' };
const XIME_CASA: Rasgos = REPARTO.ximena;
const KEVIN: Rasgos = { ...REPARTO.kevin, ropa: 'navideno', color: '#2f7a5a', colorS: '#226048', color2: '#f4f1ea' };
const CHELA: Rasgos = { ...REPARTO.chela, ropa: 'mandil', color: '#c8303a', colorS: '#a02430', color2: '#f4ecd8', manga: 'corta' };
const AMARILLO = '#ffd23f', GRASA = '#ffe08a', GLUC = '#c8a0ff';
const FONT = 'Poppins, sans-serif';

// =============== utilería ===============
/** Báscula de baño con pantalla de números */
const Bascula: React.FC<{ x: number; y: number; s?: number; kg: string; cara?: 'feliz' | 'susto' | 'enojo' | 'normal'; loca?: boolean }> = ({ x, y, s = 1, kg, cara, loca = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={70} rx={240} ry={26} fill="#000" opacity={0.3} />
      <rect x={-220} y={-60} width={440} height={130} rx={40} fill="#e8ecf4" {...P} />
      <rect x={-200} y={-50} width={400} height={30} rx={14} fill="#fff" opacity={0.6} />
      <rect x={-110} y={-30} width={220} height={74} rx={14} fill="#1a2a2a" {...P} strokeWidth={5} />
      <text x={0} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={loca && Math.floor(f / 3) % 2 ? '#ff5a5a' : '#7affd9'}>{kg}</text>
      {cara && <g transform="translate(0,-130)"><Ojitos sep={60} r={30} tipo={cara} piel="#e8ecf4" /></g>}
    </g>
  );
};

/** Tamal con hoja y carita */
const Tamal: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'feliz' | 'susto' | 'normal' | 'cerrados'; abierto?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', abierto = true }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={100} rx={110} ry={16} fill="#000" opacity={0.25} />
    <path d="M-120,90 Q-140,-40 -40,-130 L40,-130 Q140,-40 120,90 Z" fill="#d8c070" {...P} />
    {abierto && <path d="M-80,70 Q-90,-30 -20,-100 L20,-100 Q90,-30 80,70 Z" fill="#ffd87a" {...P} strokeWidth={5} />}
    <path d="M-100,60 L-60,-100 M100,60 L60,-100" stroke="#a89040" strokeWidth={5} />
    <ellipse cx={-30} cy={-40} rx={24} ry={10} fill="#fff" opacity={0.5} />
    <Ojitos y={10} sep={28} r={15} tipo={ojos} piel="#ffd87a" />
    <Boquita y={46} tipo={ojos === 'susto' ? 'o' : 'sonrisa'} w={14} />
  </g>
);

/** Buñuelo con azúcar */
const Bunuelo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={150} ry={110} fill="#e8a040" {...P} />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-100 + rnd(i) * 200} cy={-60 + rnd(i + 3) * 120} r={12} fill="#c8802a" />)}
    {Array.from({ length: 22 }).map((_, i) => <circle key={'a' + i} cx={-110 + rnd(i + 9) * 220} cy={-70 + rnd(i + 11) * 140} r={4} fill="#fff" />)}
    <Ojitos y={0} sep={34} r={16} tipo="feliz" piel="#e8a040" /><Boquita y={36} tipo="sonrisa" w={16} />
  </g>
);

/** Pantalón de mezclilla; cierra 0-1 (0 = botón lejos del ojal) */
const Pantalon: React.FC<{ x: number; y: number; s?: number; cierra?: number; cara?: boolean; boton?: number }> = ({ x, y, s = 1, cierra = 0, cara = false, boton = 0 }) => {
  const g = (1 - cierra) * 60;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={430} rx={230} ry={24} fill="#000" opacity={0.25} />
      <path d={`M${-180 - g},-60 L${180 + g},-60 L200,420 L40,420 L0,120 L-40,420 L-200,420 Z`} fill="#3f6fae" {...P} />
      <path d={`M${-180 - g},-60 L${180 + g},-60 L${180 + g},-10 L${-180 - g},-10 Z`} fill="#2f5a92" {...P} strokeWidth={5} />
      <path d="M-160,30 Q-120,90 -60,60 M160,30 Q120,90 60,60" fill="none" stroke="#ffd23f" strokeWidth={5} strokeDasharray="10 8" />
      <path d="M0,-10 L0,110" stroke={INK} strokeWidth={5} />
      <circle cx={-g - 10 + boton * 300} cy={-36 - boton * 400} r={18} fill="#c8a040" {...P} strokeWidth={4} />
      <rect x={g - 6} y={-46} width={20} height={20} rx={6} fill="#1a2a4a" />
      {cara && <g transform="translate(0,220)"><Ojitos sep={60} r={30} tipo="feliz" piel="#3f6fae" /><Boquita y={60} tipo="sonrisa" w={24} /></g>}
    </g>
  );
};

/** Salero con carita */
const Salero: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70,-110 L70,-110 L90,140 L-90,140 Z" fill="#eef6ff" fillOpacity={0.9} {...P} />
    <rect x={-90} y={40} width={180} height={100} fill="#fff" />
    <path d="M-90,40 L90,40" stroke={INK} strokeWidth={4} />
    <path d="M-80,-110 Q0,-200 80,-110 Z" fill="#c8ccd8" {...P} />
    {[-30, 0, 30].map((dx) => <circle key={dx} cx={dx} cy={-140} r={6} fill={INK} />)}
    <Ojitos y={-20} sep={30} r={16} tipo="feliz" piel="#eef6ff" />
  </g>
);

/** Cristal de sal (cubo) */
const Sal: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30,-20 L10,-40 L40,-20 L0,0 Z" fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M-30,-20 L0,0 L0,40 L-30,20 Z" fill="#d8e4f0" stroke={INK} strokeWidth={4} />
    <path d="M0,0 L40,-20 L40,20 L0,40 Z" fill="#b8c8dc" stroke={INK} strokeWidth={4} />
  </g>
);

/** Adipocito: célula con gota de grasa grande (g 0-1 = tamaño de la gota) */
const Adipocito: React.FC<{ x: number; y: number; s?: number; g: number; ojos?: 'feliz' | 'susto' | 'normal' | 'sueño'; cobija?: boolean }> = ({ x, y, s = 1, g, ojos = 'feliz', cobija = false }) => {
  const f = useCurrentFrame();
  const R = 200 + g * 70;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <DefsAd />
      <ellipse cx={0} cy={R + 30} rx={R} ry={30} fill="#000" opacity={0.3} />
      <circle r={R} fill="#ffd8a8" {...P} strokeWidth={8} />
      <circle r={R - 26} fill="url(#ad-gota)" stroke="#d8a040" strokeWidth={5} />
      <ellipse cx={-R * 0.35} cy={-R * 0.4} rx={R * 0.25} ry={R * 0.12} fill="#fff" opacity={0.6} transform={`rotate(-30,${-R * 0.35},${-R * 0.4})`} />
      {/* núcleo aplastado contra la membrana */}
      <ellipse cx={R * 0.72} cy={R * 0.5} rx={44} ry={22} fill="#8a6ad8" stroke={INK} strokeWidth={4} transform={`rotate(-40,${R * 0.72},${R * 0.5})`} />
      <Ojitos y={-10 + Math.sin(f / 10) * 3} sep={50} r={26} tipo={ojos} piel={GRASA} />
      <Boquita y={50} tipo={ojos === 'susto' ? 'o' : 'sonrisa'} w={22} />
      {cobija && <g>
        <path d={`M${-R},${R * 0.25} Q0,${R * 0.05} ${R},${R * 0.25} L${R * 0.9},${R * 0.75} Q0,${R * 1.05} ${-R * 0.9},${R * 0.75} Z`} fill="#e8453a" {...P} />
        {[-0.5, 0, 0.5].map((k) => <path key={k} d={`M${k * R - 30},${R * 0.5} l30,-30 l30,30`} fill="none" stroke="#fff" strokeWidth={8} />)}
      </g>}
    </g>
  );
};
const DefsAd: React.FC = () => (
  <defs>
    <radialGradient id="ad-gota" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.6" stopColor="#ffe08a" /><stop offset="1" stopColor="#e8b040" /></radialGradient>
    <radialGradient id="ad-musc" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#ff9a9a" /><stop offset="1" stopColor="#b8303a" /></radialGradient>
    <radialGradient id="ad-hig" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#c86a5a" /><stop offset="1" stopColor="#6a2a24" /></radialGradient>
  </defs>
);

/** Gránulo de glucógeno (racimo ramificado) con n moléculas de agua pegadas */
const Glucogeno: React.FC<{ x: number; y: number; s?: number; agua?: number; seed?: number }> = ({ x, y, s = 1, agua = 0, seed = 0 }) => {
  const f = useCurrentFrame();
  const bolas = Array.from({ length: 13 }).map((_, i) => { const a = i * 2.4 + seed, r = 18 + (i % 4) * 16; return [Math.cos(a) * r, Math.sin(a) * r] as [number, number]; });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {bolas.map(([bx, by], i) => <line key={'l' + i} x1={0} y1={0} x2={bx} y2={by} stroke={INK} strokeWidth={4} />)}
      {bolas.map(([bx, by], i) => <Bola key={i} x={bx} y={by} r={13} c={GLUC} w={3} />)}
      {Array.from({ length: Math.round(agua * 9) }).map((_, k) => {
        const a = k * 0.7 + f / 40, r = 110 + Math.sin(f / 6 + k) * 6;
        return <H2O key={'w' + k} x={Math.cos(a) * r} y={Math.sin(a) * r} s={0.9} />;
      })}
    </g>
  );
};

/** Gráfica del estudio: peso relativo de sept → ene → mar → sept (t 0-1 dibuja) */
const GraficaPeso: React.FC<{ t: number; hasta?: number }> = ({ t, hasta = 3 }) => {
  const x0 = 170, y0 = 1380, w = 780, h = 560;
  const pts: [number, number][] = [[0, 0], [0.2, 0.02], [0.33, 0.37], [0.5, 0.48], [0.66, 0.48], [1, 0.48]].slice(0, hasta === 3 ? 6 : 4) as [number, number][];
  const X = (u: number) => x0 + u * w, Y = (k: number) => y0 - 80 - (k / 0.6) * (h - 160);
  const n = pts.length;
  const lim = t * (pts[n - 1][0]);
  const vis = pts.filter(([u]) => u <= lim);
  const ult = pts.find(([u]) => u > lim);
  if (ult && vis.length) { const a = vis[vis.length - 1]; const k = (lim - a[0]) / (ult[0] - a[0]); vis.push([lim, a[1] + (ult[1] - a[1]) * k]); }
  const meses = [['sep', 0], ['ene', 0.33], ['mar', 0.5], ['sep', 1]] as [string, number][];
  return (
    <g>
      <rect x={70} y={620} width={940} height={920} rx={40} fill="#fff7ea" {...P} strokeWidth={8} />
      <rect x={70 + X(0.2) - x0 + 100} y={660} width={X(0.33) - X(0.2)} height={y0 - 660} fill="#e8453a" opacity={0.12} />
      <Ejes x={x0} y={y0} w={w} h={h} xl="meses" yl="kg extra" />
      {meses.filter(([, u]) => u <= (hasta === 3 ? 1 : 0.5)).map(([m, u], i) => <Etiq key={i} x={X(u)} y={y0 + 40} t={m} s={0.8} c="#7a6a5a" />)}
      {vis.length > 1 && <path d={vis.map(([u, k], i) => `${i ? 'L' : 'M'}${X(u).toFixed(1)},${Y(k).toFixed(1)}`).join(' ')} fill="none" stroke="#e8303a" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />}
      {vis.length > 0 && (() => { const [u, k] = vis[vis.length - 1]; return <circle cx={X(u)} cy={Y(k)} r={16} fill={AMARILLO} stroke={INK} strokeWidth={5} />; })()}
    </g>
  );
};

/** Bloque de «medio kilo» con carita */
const Medio: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'susto' | 'normal' }> = ({ x, y, s = 1, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-110,-50 L110,-50 L130,60 L-130,60 Z" fill={GRASA} {...P} />
    <path d="M-110,-50 L110,-50 L100,-30 L-100,-30 Z" fill="#fff" opacity={0.5} />
    <Ojitos y={6} sep={30} r={14} tipo={ojos} piel={GRASA} />
  </g>
);

/** Persona tipo ícono (para «195 adultos») */
const Monito: React.FC<{ x: number; y: number; s?: number; c: string }> = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cy={-46} r={20} fill="#f1b38a" stroke={INK} strokeWidth={4} />
    <path d="M-26,40 Q-30,-20 0,-22 Q30,-20 26,40 Z" fill={c} stroke={INK} strokeWidth={4} />
  </g>
);

/** Tarjeta */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

/** Mesa de la posada con tamales y buñuelos (en coordenadas del mundo) */
const MesaPosada: React.FC<{ y?: number }> = ({ y = 1380 }) => (
  <g>
    <rect x={-200} y={y} width={1480} height={40} fill="#c8a070" {...P} />
    <rect x={-200} y={y + 40} width={1480} height={500} fill="#e8453a" {...P} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-200 + i * 130},${y + 40} l65,60 l65,-60`} fill="#fff" stroke={INK} strokeWidth={4} />)}
    <Tamal x={700} y={y - 70} s={0.55} />
    <Tamal x={800} y={y - 60} s={0.5} r={10} ojos="normal" />
    <Bunuelo x={160} y={y - 30} s={0.5} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Cuánto engordas… (Ximena en la posada comiendo tamal)
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 27], [1120, 1200])} s={ip(f, [0, 27], [1.0, 1.25])}>
        <Posada piso={1440}>
          <Persona r={XIME} x={540} y={1180} s={0.95} cabeza={{ boca: f % 14 < 7 ? 'mastica' : 'sonrisa', cejas: 'arriba', mira: [0.4, 0.2] }}
            brazoD={{ e: [210, 120], m: [110, -40], mano: 'puño' }} brazoI={{ e: [-200, 220], m: [-40, 300], mano: 'abierta' }} panza={0.3} />
          <Tamal x={540 + 125} y={1180 - 80} s={0.35} r={-15} />
        </Posada>
        <MesaPosada y={1440} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // …de verdad en Navidad? (zoom extremo a la panza → adipocito)
  const f = useCurrentFrame();
  if (f < 12) {
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 12], [1200, 1420])} s={ip(f, [0, 12], [1.25, 6])}>
          <Posada piso={1440}><Persona r={XIME} x={540} y={1180} s={0.95} cabeza={{ boca: 'o', cejas: 'arriba' }} panza={0.3} /></Posada>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [6, 12], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 12;
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1060} s={ip(g, [0, 20], [1.8, 1.0])}>
        <Adipocito x={540} y={1060} s={1.2} g={lin(g, [0, 30], [0.2, 0.6])} ojos="susto" />
        {[[200, 760], [880, 800], [180, 1400], [900, 1380]].map(([ax, ay], i) => <Adipocito key={i} x={ax} y={ay} s={0.5} g={0.3} ojos="sueño" />)}
      </Cam>
      {g > 0 && <Impacto x={540} y={1060} t={g / 12} r={320} c="#fff6a0" />}
      <Callout x={540} y={1000} tx={640} ty={1560} t="Adipocito" o={lin(g, [6, 14], [0, 1])} s={1.0} />
      <Escala texto="100 µm" o={lin(g, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // Spoiler: (sube a la báscula en el baño)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 29], [1.0, 1.08])}>
        <Bano lavaboY={1380}>
          <Persona r={XIME_CASA} x={540} y={ip(f, [0, 10], [1040, 1000])} s={0.85} mov={salto(f, 0, 60)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1] }} {...pose('encoge', f)} />
        </Bano>
        <Bascula x={540} y={1560} s={0.9} kg={`${(60 + Math.floor(f * 1.7) % 9).toFixed(0)},${f % 10}`} loca />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // no son cinco kilos…
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 45], [1.0, 1.1])}>
        <Cifra x={540} y={1000} texto="+5 kg" s={1.3 * pop(f, 0)} />
        {[0, 1, 2, 3, 4].map((k) => <Medio key={k} x={300 + k * 120} y={1340 - (k % 2) * 30} s={0.55 * pop(f, 6 + k * 3)} ojos="susto" />)}
      </Cam>
      <Tache x={540} y={1060} s={1.8 * pop(f, 20)} />
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // es medio.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={ip(f, [0, 39], [1.1, 1.0])}>
        <Cifra x={540} y={880} texto="0,5 kg" s={1.2 * pop(f, 0)} />
        <Medio x={540} y={1260} s={1.6 * pop(f, 6)} ojos="feliz" />
      </Cam>
      <Palomita x={840} y={640} s={pop(f, 14)} />
    </LaminaDoc>
  );
};

const P6: React.FC = () => { // Y ese es el problema.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 55], [1000, 940])} s={ip(f, [0, 55], [1.0, 1.25])}>
        <CalleNavidad suelo={1400}>
          <Persona r={XIME} x={420} y={1040} s={0.85} mov={susto(f, 10)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.4] }} {...pose('encoge', f)} />
          <Persona r={KEVIN} x={790} y={1070} s={0.8} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} {...pose('señala', f)} />
        </CalleNavidad>
      </Cam>
      <g transform={`translate(620,640) scale(${pop(f, 12)})`}>
        <circle r={90} fill="#ff3a4a" opacity={0.3 + 0.2 * Math.sin(f / 2)} />
        <path d="M0,-70 L70,60 L-70,60 Z" fill={AMARILLO} {...P} />
        <rect x={-8} y={-24} width={16} height={50} rx={6} fill={INK} /><circle cy={42} r={8} fill={INK} />
      </g>
    </Stage>
  );
};

const P7: React.FC = () => { // Entre posadas, (piñata)
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 32], [0.95, 1.05])}>
        <Posada piso={1440}>
          <Pinata x={540} y={620} s={0.8} cuerda={200} />
          <Persona r={XIME} x={300} y={1080} s={0.8} mov={salto(f, 4, 120)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, -1] }} {...pose('celebra', f)} />
          <Persona r={KEVIN} x={780} y={1090} s={0.78} mov={rebote(f, 1.4, 0.6)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-0.6, -1] }} brazoD={{ e: [190, -40], m: [120, -260], mano: 'puño' }} brazoI={pose('celebra', f).brazoI} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // tamales,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 23], [1.0, 1.1])}>
        <rect x={-300} y={1300} width={1680} height={700} fill="#8a5a3a" {...P} />
        <OllaPonche x={540} y={1240} s={1.1} />
        {[[-200, 0], [0, -30], [200, 0], [-100, 100], [100, 100]].map(([dx, dy], i) => <Tamal key={i} x={540 + dx} y={1060 + dy - 200} s={0.6 * pop(f, i * 3)} r={(i - 2) * 8} ojos={i % 2 ? 'normal' : 'feliz'} />)}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // buñuelos
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1060} s={ip(f, [0, 18], [1.05, 1.15])}>
        <ellipse cx={540} cy={1260} rx={420} ry={90} fill="#f4f1ea" {...P} />
        {[0, 1, 2].map((k) => <Bunuelo key={k} x={540 + (k - 1) * 30} y={1180 - k * 70} s={1.0 * pop(f, k * 4)} />)}
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={300 + rnd(i) * 480} cy={760 + ((f * 6 + i * 50) % 400)} r={6} fill="#fff" />)}
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // y el recalentado, (Doña Chela con la olla)
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Cocina barraY={1380}>
          <Persona r={CHELA} x={400} y={1040} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [200, 140], m: [220, 40], mano: 'abierta' }} brazoI={{ e: [-150, 160], m: [60, 60], mano: 'abierta' }} />
          <g transform={`translate(${400 + 140},${1040 + 20})`}><OllaPonche x={0} y={0} s={0.6} /></g>
          <Persona r={XIME_CASA} x={820} y={1070} s={0.8} mov={salto(f, 6, 80)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('celebra', f)} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // juras que subiste cinco kilos. (pantalón que no cierra)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 72], [1.0, 1.15])}>
        <Recamara hora={1} camaY={1250}>
          <Persona r={XIME_CASA} x={540} y={980} s={0.85} mov={rebote(f, 2, 1)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0, 1] }}
            brazoI={{ e: [-180, 250], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [180, 250], m: [60, 330], mano: 'puño' }} alto={380} />
          <Pantalon x={540} y={980 + 330} s={0.62} cierra={0.25 + 0.15 * Math.sin(f / 3)} />
        </Recamara>
      </Cam>
      <Cifra x={830} y={640} texto="+5?" s={0.6 * pop(f, 20)} />
    </Stage>
  );
};

const P12: React.FC = () => { // Pero un estudio de los Institutos Nacionales de Salud de Estados Unidos
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 112], [1000, 960])} s={ip(f, [0, 112], [1.0, 1.12])}>
        <Laboratorio>
          <Persona r={REPARTO.ramiro} x={380} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.3] }} brazoD={{ e: [190, 150], m: [140, 60], mano: 'abierta' }} />
          <g transform="translate(560,1100) rotate(-8)"><rect x={-60} y={-80} width={120} height={160} rx={10} fill="#fff" {...P} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <line key={k} x1={-40} x2={40} y1={-50 + k * 30} y2={-50 + k * 30} stroke="#6ec8ff" strokeWidth={6} />)}</g>
          <Bascula x={800} y={1360} s={0.6} kg="72,4" />
        </Laboratorio>
      </Cam>
      {/* edificio institucional con bandera */}
      <g transform={`translate(800,640) scale(${0.7 * pop(f, 10)})`}>
        <rect x={-200} y={-100} width={400} height={220} fill="#e8ecf4" {...P} />
        <path d="M-230,-100 L0,-220 L230,-100 Z" fill="#c8ccd8" {...P} />
        {[-150, -75, 0, 75, 150].map((cx) => <rect key={cx} x={cx - 18} y={-80} width={36} height={190} fill="#fff" stroke={INK} strokeWidth={4} />)}
        <line x1={0} y1={-220} x2={0} y2={-330} stroke={INK} strokeWidth={8} />
        <rect x={0} y={-330} width={110} height={66} fill="#3f6fae" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((k) => <rect key={k} x={0} y={-330 + 22 * k} width={110} height={11} fill="#e8453a" opacity={0.9} />)}
      </g>
    </Stage>
  );
};

const P13: React.FC = () => { // pesó a casi doscientos adultos
  const f = useCurrentFrame();
  const n = Math.round(ip(f, [0, 50], [0, 195]));
  const cols = ['#e8453a', '#3f7fe0', '#4ccf6a', '#ffd23f', '#8a7ae0'];
  return (
    <LaminaDoc tono="noche">
      {Array.from({ length: Math.min(n, 120) }).map((_, i) => <Monito key={i} x={130 + (i % 12) * 75} y={620 + Math.floor(i / 12) * 85} s={0.75} c={cols[i % 5]} />)}
      <Cifra x={540} y={1560} texto={`${n}`} s={0.8} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // antes y después de las fiestas:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Tarjeta x={290} y={950} s={pop(f, 0) * 1.2} c="#e6f6ff">
        <g transform="translate(0,-10) scale(0.55)"><CalendarioPared x={0} y={0} s={1} /></g>
        <Bascula x={0} y={120} s={0.4} kg="70,0" />
      </Tarjeta>
      <Tarjeta x={790} y={950} s={pop(f, 20) * 1.2} c="#ffe6e6">
        <g transform="translate(0,-60) scale(0.7)"><Pino x={0} y={0} s={0.5} luces /></g>
        <Bascula x={0} y={120} s={0.4} kg="70,4" />
      </Tarjeta>
      <path d={`M450,950 L${ip(f, [10, 26], [450, 620])},950`} stroke={AMARILLO} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${ip(f, [10, 26], [450, 620]) - 10},920 l30,30 l-30,30`} fill="none" stroke={AMARILLO} strokeWidth={14} strokeLinecap="round" opacity={lin(f, [10, 14], [0, 1])} />
      <Persona r={XIME} x={540} y={1460} s={0.55} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -1] }} {...pose('piensa', f)} />
    </Stage>
  );
};

const P15: React.FC = () => { // en promedio subieron menos de medio kilo.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <GraficaPeso t={ip(f, [0, 70], [0, 0.55])} hasta={2} />
      <Cifra x={540} y={570 + 0 * f} texto="+0,37 kg" s={0.55 * pop(f, 50)} />
      <Callout x={170 + 0.33 * 780} y={1380 - 80 - (0.37 / 0.6) * 400} tx={700} ty={1200} t="Fiestas" o={lin(f, [40, 50], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // Entonces, ¿por qué te aprieta el pantalón? (el botón sale volando)
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 40 && f < 56 ? 6 * (1 - (f - 40) / 16) : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 82], [1000, 1060]) + sy} s={ip(f, [0, 82], [1.0, 1.2])}>
        <Recamara hora={1} camaY={1250} tono={0.3}>
          <Persona r={XIME_CASA} x={540} y={980} s={0.85} cabeza={f > 40 ? { boca: 'o', cejas: 'arriba', mira: [1, -1] } : { boca: 'dientes', cejas: 'enojo', sudor: 1, mira: [0, 1] }}
            brazoI={{ e: [-180, 250], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [180, 250], m: [60, 330], mano: 'puño' }} alto={380} />
          <Pantalon x={540} y={980 + 330} s={0.62} cierra={lin(f, [0, 38], [0.2, 0.95])} boton={lin(f, [40, 60], [0, 1])} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // Mucho de lo que ves en la báscula es agua.
  const f = useCurrentFrame();
  const nivel = lin(f, [0, 60], [0, 1]);
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={1.0}>
        <Bascula x={540} y={1400} s={1.5} kg="+2,1" cara="susto" />
        {/* columna de agua encima de la báscula */}
        <rect x={360} y={1310 - 600 * nivel} width={360} height={600 * nivel} fill="#6ec8ff" opacity={0.75} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 8 }).map((_, i) => <H2O key={i} x={400 + (i % 4) * 90} y={1260 - Math.floor(i / 4) * 140 - (f * 2 + i * 30) % 80} s={1.4} o={nivel > 0.1 + i * 0.1 ? 1 : 0} />)}
      </Cam>
      <Callout x={540} y={1100} tx={760} ty={640} t="Agua" o={lin(f, [16, 26], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // Cada gramo de azúcar que guardas (zoom extremo: brazo → músculo → glucógeno)
  const f = useCurrentFrame();
  if (f < 14) {
    return (
      <Stage fondo="ambar">
        <Cam cx={ip(f, [0, 14], [540, 720])} cy={ip(f, [0, 14], [1000, 1080])} s={ip(f, [0, 14], [1.0, 5])}>
          <Persona r={XIME} x={540} y={1000} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoD={{ e: [200, 140], m: [180, -60], mano: 'puño' }} />
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [8, 14], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 14;
  return (
    <LaminaDoc tono="vino">
      <DefsAd />
      <Cam cx={540} cy={1060} s={ip(g, [0, 20], [1.6, 1.0])}>
        {/* fibra muscular en corte con estrías */}
        <rect x={60} y={640} width={960} height={840} rx={120} fill="url(#ad-musc)" {...P} strokeWidth={8} />
        {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={100 + i * 56} y1={660} x2={100 + i * 56} y2={1460} stroke="#ffc0c0" strokeWidth={10} opacity={0.5} />)}
        <ellipse cx={300} cy={760} rx={60} ry={28} fill="#8a6ad8" stroke={INK} strokeWidth={4} />
        {[[320, 1000], [560, 900], [760, 1120], [440, 1260], [780, 820]].map(([gx, gy], i) => <Glucogeno key={i} x={gx} y={gy} s={0.9 * pop(g, i * 3)} seed={i} />)}
      </Cam>
      {g > 0 && <Impacto x={540} y={1060} t={g / 12} r={320} c="#fff6a0" />}
      <Callout x={560} y={900} tx={720} ty={560} t="Glucógeno" o={lin(g, [8, 16], [0, 1])} s={1.1} />
      <Escala texto="1 µm" o={lin(g, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // en el músculo y el hígado
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <DefsAd />
      <g transform={`translate(300,1000) scale(${pop(f, 0)})`}>
        <path d="M-150,-60 Q-160,-200 0,-210 Q160,-200 150,-60 Q170,120 0,210 Q-170,120 -150,-60 Z" fill="url(#ad-musc)" {...P} />
        {[-80, -30, 20, 70].map((dx) => <path key={dx} d={`M${dx},-190 Q${dx + 20},0 ${dx},190`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.5} />)}
        <Carita x={0} y={-20} k={1.6} ojos="feliz" boca="sonrisa" piel="#d8505a" />
        <Glucogeno x={0} y={110} s={0.5} />
      </g>
      <g transform={`translate(790,1000) scale(${pop(f, 20)})`}>
        <path d="M-200,-40 Q-160,-170 40,-160 Q200,-150 190,-60 Q150,60 20,140 Q-140,180 -200,-40 Z" fill="url(#ad-hig)" {...P} />
        <ellipse cx={-60} cy={-90} rx={70} ry={20} fill="#fff" opacity={0.3} />
        <Carita x={0} y={-30} k={1.6} ojos="feliz" boca="sonrisa" piel="#a8483a" />
        <Glucogeno x={10} y={70} s={0.5} seed={3} />
      </g>
      <Callout x={300} y={1000} tx={200} ty={620} t="Músculo" o={lin(f, [4, 10], [0, 1])} s={1.1} />
      <Callout x={790} y={1000} tx={820} ty={1500} t="Hígado" o={lin(f, [22, 28], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // se queda con unos tres gramos de agua,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={ip(f, [0, 55], [1.0, 1.12])}>
        <Glucogeno x={540} y={1040} s={1.9} agua={lin(f, [4, 40], [0, 1])} />
      </Cam>
      <Cifra x={300} y={1560} texto="1 g" s={0.5 * pop(f, 6)} />
      <Cifra x={760} y={1560} texto="3 g" s={0.5 * pop(f, 30)} />
      <Callout x={540 + 190} y={1040 - 120} tx={760} ty={600} t="Agua" o={lin(f, [26, 34], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // y la sal de la cena
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={1.0}>
        <rect x={-300} y={1300} width={1680} height={700} fill="#8a5a3a" {...P} />
        <Tamal x={540} y={1180} s={1.2} ojos="susto" />
        <Salero x={700} y={720} s={1.0} r={150 + Math.sin(f / 2) * 15} />
        {Array.from({ length: 10 }).map((_, i) => <Sal key={i} x={600 + rnd(i) * 80 - 40} y={820 + ((f * 9 + i * 30) % 260)} s={0.45} r={i * 30} />)}
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // te hace retener todavía más. (sodio atrae agua al tejido)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 64], [1.0, 1.1])}>
        <rect x={60} y={660} width={960} height={820} rx={60} fill="#ffd8c0" {...P} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => { const cx = 170 + (i % 4) * 250, cy = 780 + Math.floor(i / 4) * 260, k = 1 + 0.18 * lin(f, [10, 60], [0, 1]);
          return <g key={i} transform={`translate(${cx},${cy}) scale(${k})`}><circle r={90} fill="#ffb8b0" stroke={INK} strokeWidth={5} /><circle cx={10} cy={-6} r={24} fill="#8a6ad8" stroke={INK} strokeWidth={3} /></g>; })}
        {Array.from({ length: 6 }).map((_, i) => <Sal key={i} x={300 + i * 100} y={1060 + Math.sin(f / 5 + i) * 20} s={0.7} r={i * 20} />)}
        {Array.from({ length: 10 }).map((_, i) => { const u = ((f * 1.5 + i * 14) % 60) / 60; return <H2O key={'h' + i} x={120 + i * 90 + (540 - (120 + i * 90)) * u * 0.4} y={700 + u * 320} s={1.0} o={1 - u * 0.3} />; })}
      </Cam>
      <Callout x={500} y={1060} tx={600} ty={1580} t="Sodio: atrapa agua" o={lin(f, [14, 24], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // Eso se va en unos días.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <CalendarioPared x={300} y={900} s={0.9 * pop(f, 0)} hojas={1} />
      <Bascula x={760} y={1260} s={0.9} kg={`+${ip(f, [0, 40], [2.1, 0.4]).toFixed(1).replace('.', ',')}`} cara="feliz" />
      {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${720 + k * 30},${1100 - ((f * 4 + k * 40) % 300)})`} opacity={0.8}><path d="M0,-30 C20,-6 30,6 30,16 A30,30 0 0 1 -30,16 C-30,6 -20,-6 0,-30 Z" fill="#6ec8ff" stroke={INK} strokeWidth={4} /></g>)}
    </Stage>
  );
};

const P24: React.FC = () => { // Lo raro es lo otro: (sala con pino)
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 51], [1000, 900])} s={ip(f, [0, 51], [1.0, 1.35])}>
        <Sala piso={1500}>
          <Pino x={860} y={1120} s={0.9} luces />
          <Persona r={XIME} x={460} y={1050} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'picaro', mira: [1, -0.4] }} {...pose('piensa', f)} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // ese medio kilo de grasa (la gota crece)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1060} s={ip(f, [0, 45], [1.0, 1.08])}>
        <Adipocito x={540} y={1060} s={1.2} g={lin(f, [0, 40], [0.1, 1])} ojos="feliz" />
        {Array.from({ length: 6 }).map((_, i) => { const u = ((f * 1.2 + i * 10) % 50) / 50; return <circle key={i} cx={100 + i * 40 + u * 300} cy={700 + i * 120} r={16} fill={GRASA} stroke={INK} strokeWidth={4} opacity={1 - u} />; })}
      </Cam>
      <Callout x={540} y={1060} tx={640} ty={1580} t="Triglicéridos" o={lin(f, [10, 18], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P26: React.FC = () => { // casi nunca se va. (se acomoda con su cobija)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1060} s={1.0}>
        <Adipocito x={540} y={1060} s={1.2} g={1} ojos="sueño" cobija />
      </Cam>
      <Zzz x={820} y={700} s={1.2} />
    </LaminaDoc>
  );
};

const P27: React.FC = () => { // Un año después, en promedio, seguía ahí.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <GraficaPeso t={ip(f, [0, 70], [0.5, 1])} hasta={3} />
      <Cifra x={540} y={570} texto="+0,48 kg" s={0.55 * pop(f, 50)} />
      <Callout x={170 + 780} y={1380 - 80 - (0.48 / 0.6) * 400} tx={760} ty={1470} t="Sigue ahí" o={lin(f, [56, 66], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P28: React.FC = () => { // Y Navidad tras Navidad, se van sumando.
  const f = useCurrentFrame();
  const n = Math.min(6, 1 + Math.floor(f / 13));
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1100} s={1.0}>
        {Array.from({ length: n }).map((_, i) => <Medio key={i} x={460 + (i % 2) * 20} y={1500 - i * 120} s={1.0 * pop(f, i * 13)} ojos={i === n - 1 ? 'susto' : 'feliz'} />)}
        <Pino x={850} y={1360} s={0.7} luces />
      </Cam>
      <Cifra x={820} y={600} texto={`${2026 + n - 1}`} s={0.6} />
    </Stage>
  );
};

const P29: React.FC = () => { // El truco no es dejar el tamal: (abrazo al tamal en la cocina)
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 65], [1000, 960])} s={ip(f, [0, 65], [1.05, 1.2])}>
        <Cocina barraY={1380}>
          <Persona r={XIME} x={520} y={1040} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.3 }} brazoI={{ e: [-170, 200], m: [-20, 230], mano: 'abierta' }} brazoD={{ e: [170, 200], m: [20, 230], mano: 'abierta' }} />
          <Tamal x={520} y={1040 + 230} s={0.55} ojos="feliz" />
          <Persona r={CHELA} x={860} y={1080} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('pulgar', f)} />
        </Cocina>
      </Cam>
      <Palomita x={240} y={640} s={pop(f, 20)} />
    </Stage>
  );
};

const P30: React.FC = () => { // es moverte, (caminata en la nieve)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <NocheNevada suelo={1400} nieve={30}>
          <Persona r={{ ...XIME_CASA, ropa: 'chamarra', color: '#3fb8a8', colorS: '#2a9488', color2: '#f4f1ea' }} x={ip(f, [0, 25], [380, 600])} y={1060} s={0.85} mov={rebote(f, 2.5, 1)}
            cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={{ e: [-200, 100 + Math.sin(f / 2) * 60], m: [-120, 220], mano: 'puño' }} brazoD={{ e: [200, 100 - Math.sin(f / 2) * 60], m: [120, 220], mano: 'puño' }} />
        </NocheNevada>
      </Cam>
    </Stage>
  );
};

const P31: React.FC = () => { // dormir bien
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.05}>
        <Sala piso={1500}>
          <Sillon x={540} y={1180} w={860} c="#3f6fae" />
          <Persona r={XIME_CASA} x={540} y={1100} s={0.8} inclina={-12} cabeza={{ boca: 'sonrisa', dormido: true }} />
          <path d="M290,1230 Q540,1170 790,1230 L820,1420 Q540,1470 260,1420 Z" fill="#e8453a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />{[380, 540, 700].map((x) => <path key={x} d={`M${x - 30},1330 l30,-30 l30,30`} fill="none" stroke="#fff" strokeWidth={8} />)}
        </Sala>
      </Cam>
      <Zzz x={740} y={700} s={1.2} />
    </Stage>
  );
};

const P32: React.FC = () => { // y volver a tu rutina en enero.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Gimnasio piso={1480}>
          <CalendarioPared x={820} y={640} s={0.55} cara mira={-1} />
          <Persona r={{ ...XIME_CASA, ropa: 'tirantes', color: '#ff5aa0', colorS: '#d83a80', manga: 'ninguna' }} x={380} y={1060} s={0.85} mov={rebote(f, 1.6, 0.6)}
            cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [200, 60], m: [150, -150 - Math.abs(Math.sin(f / 5)) * 60], mano: 'puño' }} brazoI={{ e: [-200, 220], m: [-200, 380], mano: 'puño' }} />
          <Mancuerna x={380 + 150 * 0.85} y={1060 + (-150 - Math.abs(Math.sin(f / 5)) * 60) * 0.85} s={0.6} />
          <Persona r={{ ...REPARTO.kevin, ropa: 'tirantes', manga: 'ninguna' }} x={760} y={1090} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('pulgar', f)} />
        </Gimnasio>
      </Cam>
      <Cifra x={820} y={560} texto="1" s={0.5} />
    </Stage>
  );
};

const P33: React.FC = () => { // Tu báscula exagera… (báscula con cara, números locos)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 51], [1150, 1220])} s={ip(f, [0, 51], [1.1, 1.3])}>
        <Bano lavaboY={1380}>
          <Persona r={XIME_CASA} x={300} y={1110} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'enojo', mira: [1, 1] }} {...pose('jarras', f)} />
        </Bano>
        <Bascula x={640} y={1480} s={1.0} kg={`${(60 + (Math.floor(f / 2) * 7) % 30)}`} cara={Math.floor(f / 8) % 2 ? 'susto' : 'enojo'} loca />
      </Cam>
    </Stage>
  );
};

const P34: React.FC = () => { // pero tu pantalón tiene memoria. (remate en la calle navideña)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 126], [1000, 960])} s={ip(f, [0, 126], [1.0, 1.1])}>
        <CalleNavidad suelo={1400}>
          <Persona r={XIME} x={360} y={1040} s={0.85} cabeza={f > 60 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'o', cejas: 'arriba', mira: [1, 0] }}
            {...(f > 60 ? pose('pulgar', f) : pose('encoge', f))} />
          <Pantalon x={790} y={1040} s={0.55} cierra={1} cara />
        </CalleNavidad>
      </Cam>
      <g transform={`translate(780,${700})`} opacity={lin(f, [10, 20], [0, 1])}>
        {[[-160, 120, 16], [-110, 70, 24]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" {...P} strokeWidth={5} />)}
        <ellipse rx={170} ry={110} fill="#fff" {...P} />
        <Tamal x={-60} y={-10} s={0.32} /><Bunuelo x={60} y={0} s={0.3} />
      </g>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [27, P2, 'zoom'], [75, P3, 'destello'], [104, P4, 'barrido'], [149, P5, 'iris'], [188, P6, 'barrido'], [243, P7, 'destello'], [275, P8, 'empuje'],
  [298, P9, 'barrido'], [316, P10, 'iris'], [351, P11, 'barrido'], [423, P12, 'fundido'], [535, P13, 'zoom'], [604, P14, 'barrido'], [663, P15, 'iris'],
  [754, P16, 'barrido'], [836, P17, 'destello'], [915, P18, 'zoom'], [970, P19, 'barrido'], [1019, P20, 'zoom'], [1072, P21, 'barrido'], [1102, P22, 'empuje'],
  [1166, P23, 'fundido'], [1212, P24, 'barrido'], [1263, P25, 'zoom'], [1308, P26, 'iris'], [1359, P27, 'barrido'], [1443, P28, 'empuje'], [1527, P29, 'destello'],
  [1592, P30, 'barrido'], [1617, P31, 'fundido'], [1642, P32, 'barrido'], [1698, P33, 'destello'], [1749, P34, 'zoom'],
];
const CLAVES = ['Navidad?', 'Spoiler:', 'medio.', 'problema.', 'posadas,', 'tamales,', 'recalentado,', 'Salud', 'doscientos', 'fiestas:', 'kilo.', 'pantalón?', 'agua.',
  'azúcar', 'tres', 'sal', 'días.', 'raro', 'grasa', 'seguía', 'sumando.', 'tamal:', 'moverte,', 'enero.', 'exagera…', 'memoria.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
