/**
 * El frío obliga a tus riñones a fabricar más orina (2026-12-02) — 42,6 s + remate
 * Protagonista: Don Chema (frío de diciembre, posada). Secundaria: Doña Rosa.
 * Interior del cuerpo: riñones-frijol con ojitos, glóbulos rojos apretujados, llave de paso en los vasos,
 * manómetro de presión, hormona «guardiana de la compuerta» que se congela y vejiga que se llena.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Hormona, Nieve } from '../../lib/Utileria';
import { Reloj } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1333;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA = REPARTO.abuelo, ROSA = REPARTO.abuela, GODIN = REPARTO.oficinista, VALE = REPARTO.deportista;
const CHEMA_FRIO = { ...CHEMA, color: '#3f6fae', colorS: '#2f5a90', color2: '#ed5446' }; // chamarra azul
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

// ---------- utilería propia ----------
/** Riñón con forma de frijol, ojitos y boquita */
const Rinon: React.FC<{ x: number; y: number; s?: number; flip?: boolean; ojos?: Ojos; boca?: BocaN; late?: number }> = ({ x, y, s = 1, flip = false, ojos = 'normal', boca = 'sonrisa', late = 0 }) => {
  const f = useCurrentFrame();
  const k = 1 + Math.sin(f / 4) * 0.04 * late;
  return (
    <g transform={`translate(${x},${y}) scale(${(flip ? -s : s) * k},${s * k})`}>
      <path d="M-20,-150 C70,-160 120,-80 110,0 C100,90 50,160 -30,150 C-100,140 -110,70 -70,40 C-40,20 -40,-20 -70,-40 C-110,-80 -90,-145 -20,-150 Z" fill="#c8504a" {...P} />
      <path d="M60,-110 C100,-60 100,40 60,110" fill="none" stroke="#e8807a" strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={-10} cy={-110} rx={30} ry={13} fill="#fff" opacity={0.4} />
      <g transform={`scale(${flip ? -1 : 1},1)`}>
        <Ojitos x={flip ? -20 : 20} y={-20} sep={28} r={20} tipo={ojos} piel="#c8504a" />
        <Boquita x={flip ? -20 : 20} y={36} tipo={boca} w={16} />
      </g>
    </g>
  );
};

/** Vejiga con ojitos que se llena de líquido amarillo claro */
const Vejiga: React.FC<{ x: number; y: number; s?: number; nivel?: number; ojos?: Ojos; boca?: BocaN; tiembla?: number }> = ({ x, y, s = 1, nivel = 0.3, ojos = 'normal', boca = 'sonrisa', tiembla = 0 }) => {
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, tiembla * 6);
  const k = 0.85 + nivel * 0.3;
  const top = 130 - 260 * nivel;
  return (
    <g transform={`translate(${x + sx},${y + sy}) scale(${s * k})`}>
      <defs><clipPath id="vejigaClip"><path d="M0,-130 C90,-130 130,-60 130,10 C130,90 70,130 0,130 C-70,130 -130,90 -130,10 C-130,-60 -90,-130 0,-130 Z" /></clipPath></defs>
      <path d="M0,-130 C90,-130 130,-60 130,10 C130,90 70,130 0,130 C-70,130 -130,90 -130,10 C-130,-60 -90,-130 0,-130 Z" fill="#f4a0b8" />
      <g clipPath="url(#vejigaClip)">
        <path d={`M-140,${top} Q-70,${top - 10 + Math.sin(f / 4) * 8} 0,${top} Q70,${top + 10 - Math.sin(f / 4) * 8} 140,${top} L140,140 L-140,140 Z`} fill="#ffe27a" opacity={0.85} />
      </g>
      <path d="M0,-130 C90,-130 130,-60 130,10 C130,90 70,130 0,130 C-70,130 -130,90 -130,10 C-130,-60 -90,-130 0,-130 Z" fill="none" {...P} />
      <ellipse cx={-50} cy={-70} rx={30} ry={14} fill="#fff" opacity={0.45} />
      <Ojitos y={-10} sep={36} r={22} tipo={ojos} piel="#f4a0b8" />
      <Boquita y={44} tipo={boca} w={18} />
      {tiembla > 0.5 && <Gota x={110} y={-90 + (f * 2) % 30} s={0.9} />}
    </g>
  );
};

/** Glóbulo rojo: disco con hundido al centro y ojitos */
const Globulo: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; rot?: number }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx={70} ry={58} fill="#e8303a" {...P} />
    <ellipse rx={40} ry={30} fill="#c8202a" opacity={0.5} />
    <ellipse cx={-26} cy={-30} rx={18} ry={8} fill="#fff" opacity={0.5} />
    <Ojitos y={-6} sep={20} r={14} tipo={ojos} piel="#e8303a" />
    <Boquita y={24} tipo={boca} w={12} />
  </g>
);

/** Manómetro con aguja (v: 0-1) y carita */
const Manometro: React.FC<{ x: number; y: number; s?: number; v: number; ojos?: Ojos }> = ({ x, y, s = 1, v, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const a = -120 + 240 * v + Math.sin(f / 2) * 2 * v;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={150} fill="#f4f6f8" {...P} />
      <path d="M-104,60 A120,120 0 0 1 -60,-104" fill="none" stroke="#4ccf6a" strokeWidth={22} />
      <path d="M-60,-104 A120,120 0 0 1 60,-104" fill="none" stroke="#ffd23f" strokeWidth={22} />
      <path d="M60,-104 A120,120 0 0 1 104,60" fill="none" stroke="#ff5a5a" strokeWidth={22} />
      <g transform={`rotate(${a})`}><path d="M-10,0 L0,-120 L10,0 Z" fill={INK} /></g>
      <circle r={18} fill={INK} />
      <Ojitos y={70} sep={30} r={16} tipo={ojos} piel="#f4f6f8" />
    </g>
  );
};

/** Llave de paso (válvula) con manija que gira */
const Llave: React.FC<{ x: number; y: number; s?: number; cierra: number }> = ({ x, y, s = 1, cierra }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-40} y={-50} width={80} height={100} rx={16} fill="#c8ccd8" {...P} />
    <rect x={-8} y={-110} width={16} height={60} fill="#8a9ac8" {...P} strokeWidth={4} />
    <g transform={`translate(0,-110) rotate(${cierra * 90})`}><rect x={-70} y={-14} width={140} height={28} rx={14} fill="#ed5446" {...P} strokeWidth={5} /></g>
  </g>
);

/** Termostato redondo de pared con carita; la aguja va de caliente (rojo) a frío (azul) */
const Termostato: React.FC<{ x: number; y: number; s?: number; v: number; ojos?: Ojos; boca?: BocaN }> = ({ x, y, s = 1, v, ojos = 'normal', boca = 'sonrisa' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={190} fill="#000" opacity={0.25} cy={14} />
    <circle r={180} fill="#e8ecf4" {...P} />
    <path d="M-130,80 A150,150 0 0 1 130,80" fill="none" stroke="url(#tgrad)" strokeWidth={26} strokeLinecap="round" />
    <defs><linearGradient id="tgrad"><stop offset="0" stopColor="#3fa0ff" /><stop offset="1" stopColor="#ff4a3a" /></linearGradient></defs>
    <circle r={110} fill={mix('#3fa0ff', '#ff6a4a', v)} {...P} />
    <ellipse cx={-40} cy={-60} rx={30} ry={14} fill="#fff" opacity={0.45} />
    <g transform={`rotate(${-70 + 140 * v})`}><line x1={0} y1={-120} x2={0} y2={-160} stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>
    <Ojitos y={-10} sep={36} r={24} tipo={ojos} piel={mix('#3fa0ff', '#ff6a4a', v)} />
    <Boquita y={46} tipo={boca} w={20} />
  </g>
);

/** Vaso de agua */
const VasoAgua: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-70,-230 L70,-230 L56,0 L-56,0 Z" fill="#e6f4ff" opacity={0.5} />
      <path d={`M-64,-160 Q-30,${-168 + Math.sin(f / 4) * 6} 0,-160 Q30,${-152 + Math.sin(f / 4) * 6} 64,-160 L56,0 L-56,0 Z`} fill="#6ec8ff" />
      <path d="M-70,-230 L70,-230 L56,0 L-56,0 Z" fill="none" {...P} />
      <line x1={-44} y1={-205} x2={-36} y2={-30} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** Calle nevada de noche con farol y casas con luces navideñas */
const CalleNevada: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[[-60, 700, '#7a4a6a'], [330, 760, '#4a5a8a'], [720, 690, '#6a4a3a']].map(([hx, hy, c], i) => (
        <g key={i}>
          <rect x={hx as number} y={hy as number} width={380} height={700} fill={c as string} {...P} />
          <path d={`M${(hx as number) - 20},${hy} L${(hx as number) + 190},${(hy as number) - 120} L${(hx as number) + 400},${hy} Z`} fill="#eef4ff" {...P} />
          <rect x={(hx as number) + 120} y={(hy as number) + 120} width={140} height={120} rx={8} fill="#ffcf4a" {...P} strokeWidth={5} />
          {Array.from({ length: 7 }).map((_, k) => <circle key={k} cx={(hx as number) + 20 + k * 56} cy={(hy as number) + 20 + (k % 2) * 14} r={10} fill={['#ff5a5a', '#4ccf6a', '#ffd23f', '#6ec8ff'][(k + i + Math.floor(f / 10)) % 4]} stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      <path d="M-300,1380 Q540,1330 1400,1380 L1400,2100 L-300,2100 Z" fill="#eef4ff" {...P} />
      {children}
      <Nieve n={34} y0={0} />
    </g>
  );
};

/** Papel picado de posada (sin letras) */
const PapelPicado: React.FC<{ y: number }> = ({ y }) => {
  const f = useCurrentFrame();
  const cols = ['#ff5aa0', '#ffd23f', '#4ccf6a', '#3f7fe0', '#ff9a3c', '#8a7ae0'];
  return (
    <g>
      <path d={`M-100,${y} Q540,${y + 60} 1180,${y}`} fill="none" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => {
        const x = -40 + i * 120, yy = y + 30 - Math.abs(i - 4.5) * 5;
        return (
          <g key={i} transform={`translate(${x},${yy}) rotate(${Math.sin(f / 10 + i) * 6})`}>
            <path d="M-46,0 L46,0 L46,90 L30,80 L15,90 L0,80 L-15,90 L-30,80 L-46,90 Z" fill={cols[i % 6]} stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={36} r={12} fill="#000" opacity={0.25} />
          </g>
        );
      })}
    </g>
  );
};

/** Chema con chamarra y bufanda */
const Chema: React.FC<{ x: number; y: number; s?: number; cabeza?: any; brazoI?: any; brazoD?: any; tiembla?: number }> = ({ x, y, s = 1, cabeza = {}, brazoI, brazoD, tiembla = 0 }) => {
  const f = useCurrentFrame();
  const [sx] = shake(f, tiembla * 4);
  return (
    <g transform={`translate(${sx},0)`}>
      <Persona r={CHEMA_FRIO} x={x} y={y} s={s} cabeza={cabeza} brazoI={brazoI} brazoD={brazoD} />
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <path d="M-110,-20 Q0,30 110,-20 L118,22 Q0,74 -118,22 Z" fill="#ed5446" {...P} />
        <path d="M50,20 l16,120 l40,-8 l-20,-112 Z" fill="#ed5446" {...P} strokeWidth={5} />
        {[60, 80].map((ly) => <line key={ly} x1={56} x2={96} y1={ly + 40} y2={ly + 34} stroke="#fff" strokeWidth={5} opacity={0.6} />)}
      </g>
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // El frío obliga a tus riñones a fabricar más orina.
  const f = useCurrentFrame();
  const corte = f > 34;
  const lleno = ip(f, [50, 104], [0.15, 0.75]);
  return (
    <Stage fondo="noche" bokeh={false}>
      {!corte ? (
        <Cam cx={540} cy={930} s={ip(f, [0, 34], [2.2, 1.9])}>
          <CalleNevada><Chema x={540} y={1200} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0] }} tiembla={1}
            brazoI={{ e: [-120, 200], m: [100, 150], mano: 'puño' }} brazoD={{ e: [120, 200], m: [-100, 160], mano: 'puño' }} /></CalleNevada>
        </Cam>
      ) : (
        <Cam cx={540} cy={1080} s={ip(f, [34, 50, 105], [1.7, 1.2, 1.25])}>
          <Rinon x={300} y={900} s={0.9} ojos="susto" boca="o" late={1} />
          <Rinon x={780} y={900} s={0.9} flip ojos="susto" boca="o" late={1} />
          {[0, 1, 2, 3].map((k) => {
            const p = ((f / 14 + k / 4) % 1);
            return <g key={k}><Gota x={lin(p, [0, 1], [340, 520])} y={lin(p, [0, 1], [1040, 1300])} s={0.9} /><Gota x={lin(p, [0, 1], [740, 560])} y={lin(p, [0, 1], [1040, 1300])} s={0.9} /></g>;
          })}
          <Vejiga x={540} y={1450} s={0.9} nivel={lleno} ojos={lleno > 0.6 ? 'susto' : 'normal'} boca={lleno > 0.6 ? 'o' : 'sonrisa'} tiembla={lleno > 0.6 ? 1 : 0} />
        </Cam>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que no tomaste más agua que ayer.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={ip(f, [0, 96], [540, 600])} cy={1060} s={ip(f, [0, 96], [1.2, 1.45])}>
        <rect x={-300} y={1380} width={1700} height={600} fill="#5a3424" {...P} />
        <Chema x={480} y={1180} s={0.95} cabeza={{ boca: 'ondulada', cejas: f > 40 ? 'preocupado' : 'arriba', mira: [1, -0.2] }}
          brazoD={{ e: [220, 120], m: [300, 20], mano: 'abierta' }} />
        <g transform={`translate(${800},${1110}) scale(${pop(f, 10)})`}><VasoAgua x={0} y={0} s={0.7} /></g>
        <text x={800} y={880} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={110} fill="#ffd23f" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={pop(f, 40)}>1</text>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // El culpable es tu termostato.
  const f = useCurrentFrame();
  const v = ip(f, [20, 50], [0.8, 0.1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 69], [1.6, 1.25])}>
        {/* reflector de interrogatorio */}
        <path d="M540,440 L240,1500 L840,1500 Z" fill="#fff6c0" opacity={0.18} />
        <Termostato x={540} y={1060} v={v} ojos={f > 40 ? 'susto' : 'normal'} boca={f > 40 ? 'o' : 'sonrisa'} />
        <rect x={140} y={1350} width={800} height={40} rx={10} fill="#3a2a40" {...P} />
        {[0, 1, 2, 3].map((k) => <line key={k} x1={200} x2={880} y1={1420 + k * 70} y2={1420 + k * 70} stroke="#fff" strokeOpacity={0.2} strokeWidth={6} />)}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Al sentir frío, tu cuerpo cierra los vasos sanguíneos de la piel, las manos y los pies,
  const f = useCurrentFrame();
  const cierra = ip(f, [45, 95], [0, 1]);
  const ancho = lin(cierra, [0, 1], [70, 26]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 135], [1.05, 1.2])}>
        <Nieve n={18} o={0.6} />
        {/* mano grande */}
        <g transform="translate(540,1080)">
          <path d="M-240,260 L-230,-40 Q-230,-90 -190,-90 Q-150,-90 -150,-40 L-150,-180 Q-150,-230 -110,-230 Q-70,-230 -70,-180 L-70,-230 Q-70,-280 -30,-280 Q10,-280 10,-230 L10,-190 Q10,-240 50,-240 Q90,-240 90,-190 L90,0 Q140,-80 190,-60 Q230,-40 200,20 L120,200 Q90,260 60,260 Z"
            fill={mix('#f0c8a0', '#c8d4f0', cierra * 0.7)} {...P} />
          {/* vasos sanguíneos */}
          <path d="M-60,260 L-60,60 Q-60,0 -110,-60 L-110,-170 M-60,60 Q-30,0 -30,-200 M-60,60 Q20,0 50,-170" fill="none" stroke={INK} strokeWidth={ancho * 0.5 + 10} strokeLinecap="round" />
          <path d="M-60,260 L-60,60 Q-60,0 -110,-60 L-110,-170 M-60,60 Q-30,0 -30,-200 M-60,60 Q20,0 50,-170" fill="none" stroke="#e8303a" strokeWidth={ancho * 0.5} strokeLinecap="round" />
          <Llave x={-60} y={150} s={0.7} cierra={cierra} />
          {/* escarcha en las puntas */}
          {[[-190, -90], [-110, -230], [-30, -280], [50, -240]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={22} fill="#dff1ff" opacity={cierra * 0.9} stroke={INK} strokeWidth={3} />)}
        </g>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // para guardar el calor en el centro.
  const f = useCurrentFrame();
  const centro = ip(f, [10, 60], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1080} s={ip(f, [0, 90], [1.25, 1.1])}>
        {/* silueta del cuerpo: extremidades frías, centro caliente */}
        <g transform="translate(540,1080)">
          <circle cx={0} cy={-330} r={110} fill="#9fd0ff" {...P} />
          <rect x={-150} y={-210} width={300} height={420} rx={80} fill="#9fd0ff" {...P} />
          <rect x={-260} y={-190} width={90} height={380} rx={45} fill="#9fd0ff" {...P} />
          <rect x={170} y={-190} width={90} height={380} rx={45} fill="#9fd0ff" {...P} />
          <rect x={-130} y={200} width={110} height={360} rx={50} fill="#9fd0ff" {...P} />
          <rect x={20} y={200} width={110} height={360} rx={50} fill="#9fd0ff" {...P} />
          <circle cx={0} cy={0} r={260 * centro} fill="#ff6a3a" opacity={0.35} />
          <ellipse cx={0} cy={0} rx={110 * centro} ry={160 * centro} fill="#ff8a3a" opacity={0.85} {...P} strokeWidth={5} />
          <Ojitos y={-330} sep={36} r={24} tipo="feliz" piel="#9fd0ff" />
        </g>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Toda esa sangre se amontona adentro y la presión sube.
  const f = useCurrentFrame();
  const apr = ip(f, [10, 70], [0, 1]);
  const v = ip(f, [60, 105], [0.3, 0.85]);
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 114], [1.15, 1.25])}>
        {/* tubo (vaso) */}
        <rect x={-100} y={860} width={1300} height={400} fill="#a8303a" {...P} />
        <rect x={-100} y={880} width={1300} height={50} fill="#c84a52" />
        {Array.from({ length: 9 }).map((_, i) => {
          const x = lin(apr, [0, 1], [-60 + i * 160, 220 + i * 80]) + Math.sin(f / 5 + i) * 6;
          return <Globulo key={i} x={x} y={1060 + (i % 2 ? -60 : 60) * (0.5 + apr * 0.5)} s={0.85} rot={Math.sin(f / 8 + i) * 15} ojos={apr > 0.6 ? 'susto' : 'feliz'} boca={apr > 0.6 ? 'o' : 'sonrisa'} />;
        })}
        <Manometro x={540} y={1530} s={0.85} v={v} ojos={v > 0.7 ? 'susto' : 'normal'} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Tus riñones lo notan y sueltan líquido para bajarla.
  const f = useCurrentFrame();
  const suelta = f > 40;
  const v = ip(f, [50, 100], [0.85, 0.45]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1060} s={ip(f, [0, 102], [1.3, 1.15])}>
        <Rinon x={330} y={920} s={0.8} ojos={suelta ? 'feliz' : 'normal'} boca={suelta ? 'grande' : 'o'} />
        <Rinon x={750} y={920} s={0.8} flip ojos={suelta ? 'feliz' : 'normal'} boca={suelta ? 'grande' : 'o'} />
        {suelta && [0, 1, 2, 3, 4].map((k) => {
          const p = ((f / 12 + k / 5) % 1);
          return <g key={k}><Gota x={lin(p, [0, 1], [380, 300])} y={lin(p, [0, 1], [1060, 1420])} s={1} /><Gota x={lin(p, [0, 1], [700, 780])} y={lin(p, [0, 1], [1060, 1420])} s={1} /></g>;
        })}
        <Manometro x={540} y={1450} s={0.6} v={v} ojos={v < 0.6 ? 'feliz' : 'susto'} />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y algunos estudios sugieren que se frena una hormona que te ayuda a aguantar.
  const f = useCurrentFrame();
  const hielo = ip(f, [55, 100], [0, 1]);
  const abre = ip(f, [70, 120], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1060} s={ip(f, [0, 129], [1.1, 1.3])}>
        {/* compuerta (presa) */}
        <rect x={140} y={1180} width={800} height={60} rx={10} fill="#6a7a9a" {...P} />
        <rect x={420} y={lin(abre, [0, 1], [1240, 1120])} width={240} height={260} fill="#8a9ac8" {...P} />
        {abre > 0.1 && [0, 1, 2].map((k) => { const p = ((f / 10 + k / 3) % 1); return <Gota key={k} x={480 + k * 60} y={1400 + p * 200} s={1.1} o={1 - p} />; })}
        {/* hormona guardiana con casco, se congela */}
        <g opacity={pop(f, 5)}>
          <Hormona x={540} y={940} s={0.9} c={mix('#ffd23f', '#9fd0ff', hielo)} acc="casco" ojos={hielo > 0.6 ? 'sueño' : 'feliz'} boca={hielo > 0.6 ? 'triste' : 'sonrisa'} brazos={hielo > 0.6 ? [60, -60] : [-40, 40]} />
        </g>
        <rect x={380} y={790} width={320} height={300} rx={30} fill="#cfeaff" opacity={0.45 * hielo} stroke="#fff" strokeWidth={6} strokeOpacity={hielo} />
        <path d="M410,820 l60,0 M410,840 l30,0" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={hielo} />
        <Nieve n={14} o={hielo} />
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Resultado: vejiga llena en minutos.
  const f = useCurrentFrame();
  const n = ip(f, [20, 80], [0.2, 0.95]);
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 96], [1.0, 1.25])}>
        <Vejiga x={540} y={1100} s={1.4} nivel={n} ojos={n > 0.7 ? 'susto' : 'normal'} boca={n > 0.7 ? 'o' : 'sonrisa'} tiembla={n > 0.7 ? 1 : 0} />
        <Reloj x={850} y={1520} r={100} hora={10 + f / 20} ojos="normal" />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Se llama diuresis por frío.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 69], [1000, 940])} s={ip(f, [0, 69], [1.4, 1.7])}>
        <CalleNevada>
          <Chema x={540} y={1180} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.6, 0.4], sudor: 1 }} tiembla={0.8}
            brazoI={{ e: [-150, 230], m: [20, 380], mano: 'abierta' }} brazoD={{ e: [150, 230], m: [-20, 380], mano: 'abierta' }} />
        </CalleNevada>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Ojo: no dejes de tomar agua por miedo al baño, porque puedes deshidratarte.
  const f = useCurrentFrame();
  const acepta = f > 95;
  return (
    <Stage fondo="ambar">
      <Cam cx={ip(f, [0, 150], [560, 520])} cy={1040} s={ip(f, [0, 150], [1.15, 1.3])}>
        <rect x={-300} y={1360} width={1700} height={600} fill="#6a4a22" {...P} />
        <Persona r={ROSA} x={330} y={1220} s={0.9} cabeza={{ boca: acepta ? 'sonrisa' : 'plana', cejas: acepta ? 'normal' : 'enojo', mira: [1, 0] }}
          brazoD={{ e: [210, 60], m: [300, -40], mano: 'abierta' }} brazoI={!acepta ? { e: [-200, 40], m: [-170, -160], mano: 'señala' } : undefined} />
        <VasoAgua x={acepta ? 700 : 620} y={acepta ? 1150 : 1180} s={0.55} />
        <Chema x={800} y={1240} s={0.9} cabeza={{ boca: acepta ? 'sonrisa' : 'ondulada', cejas: acepta ? 'arriba' : 'preocupado', mira: [-1, 0] }}
          brazoI={acepta ? { e: [-200, 100], m: [-110, -40], mano: 'abierta' } : { e: [-220, 200], m: [-120, 160], mano: 'abierta' }} />
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que en la posada, la fila del baño tiene explicación científica.
  const f = useCurrentFrame();
  const guino = f > 100;
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 80, 178], [540, 560, 700])} cy={ip(f, [0, 178], [1060, 1080])} s={ip(f, [0, 80, 178], [0.95, 1.1, 1.35])}>
        <PapelPicado y={700} />
        {/* puerta del baño con rollo de papel */}
        <rect x={60} y={840} width={260} height={560} rx={10} fill="#8a5a3a" {...P} />
        <circle cx={280} cy={1080} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
        <g transform="translate(190,960)"><circle r={44} fill="#fff" {...P} strokeWidth={5} /><circle r={14} fill="#c8ccd8" {...P} strokeWidth={4} /></g>
        {/* fila */}
        <Persona r={VALE} x={420} y={1220} s={0.62} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [-1, 0], sudor: 1 }} />
        <Persona r={GODIN} x={600} y={1230} s={0.62} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} />
        <Persona r={ROSA} x={780} y={1235} s={0.62} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} />
        <Chema x={960} y={1215} s={0.66} cabeza={{ boca: guino ? 'grande' : 'dientes', cejas: guino ? 'picaro' : 'preocupado', mira: [0, 0], ojoGuino: guino && f < 160, sudor: guino ? 0 : 1 }}
          brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
        <rect x={-300} y={1480} width={1800} height={500} fill="#3a1a30" />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [105, P2, 'barrido'], [201, P3, 'iris'], [270, P4, 'zoom'], [420, P5, 'fundido'], [495, P6, 'empuje'],
  [609, P7, 'barrido'], [711, P8, 'zoom'], [840, P9, 'destello'], [936, P10, 'barrido'], [1005, P11, 'fundido'], [1155, P12, 'destello'],
];
const CLAVES = ['riñones', 'orina', 'agua', 'termostato', 'vasos', 'pies', 'centro', 'sangre', 'presión', 'líquido', 'hormona', 'aguantar', 'vejiga', 'diuresis', 'deshidratarte', 'posada', 'científica'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
