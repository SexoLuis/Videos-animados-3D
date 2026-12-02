/**
 * El frío obliga a tus riñones a fabricar más orina (2026-12-02) — 42,6 s + remate
 * Protagonista: Don Chema (frío de diciembre, posada). Secundaria: Doña Rosa.
 * Interior del cuerpo: riñones-frijol con ojitos, glóbulos rojos apretujados, llave de paso en los vasos,
 * manómetro de presión, hormona «guardiana de la compuerta» que se congela y vejiga que se llena.
 * v2 (pedido del usuario): escenarios detallados de lib/Invierno (calle navideña, interior del cuerpo, posada) y más utilería.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Hormona, Nieve } from '../../lib/Utileria';
import { Reloj, Comedor, Ventana } from '../../lib/Escenarios';
import { Cocina } from '../../lib/Lugares';
import { CalleNavidad, TejidoCuerpo, NocheNevada, Posada, OllaPonche, Vaho, Carambanos } from '../../lib/Invierno';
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

/** Chema con chamarra y bufanda */
const Chema: React.FC<{ x: number; y: number; s?: number; cabeza?: any; brazoI?: any; brazoD?: any; tiembla?: number; vaho?: boolean }> = ({ x, y, s = 1, cabeza = {}, brazoI, brazoD, tiembla = 0, vaho = false }) => {
  const f = useCurrentFrame();
  const [sx] = shake(f, tiembla * 4);
  return (
    <g transform={`translate(${sx},0)`}>
      <Persona r={CHEMA_FRIO} x={x} y={y} s={s} cabeza={cabeza} brazoI={brazoI} brazoD={brazoD} />
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <path d="M-110,-20 Q0,30 110,-20 L118,22 Q0,74 -118,22 Z" fill="#ed5446" {...P} />
        {[-80, -40, 0, 40, 80].map((bx) => <line key={bx} x1={bx} y1={0} x2={bx + 6} y2={34} stroke="#fff" strokeOpacity={0.35} strokeWidth={6} />)}
        <path d="M50,20 l16,120 l40,-8 l-20,-112 Z" fill="#ed5446" {...P} strokeWidth={5} />
        {[60, 80].map((ly) => <line key={ly} x1={56} x2={96} y1={ly + 40} y2={ly + 34} stroke="#fff" strokeWidth={5} opacity={0.6} />)}
        {/* gorrito de lana */}
        <g transform="translate(0,-330)">
          <path d="M-120,-10 Q-120,-150 0,-156 Q120,-150 120,-10 Z" fill="#7a5ad0" {...P} />
          {[-70, -35, 0, 35, 70].map((gx) => <line key={gx} x1={gx} y1={-130} x2={gx + 5} y2={-30} stroke="#000" strokeOpacity={0.15} strokeWidth={10} />)}
          <rect x={-132} y={-36} width={264} height={48} rx={22} fill="#b8a0f0" {...P} />
          <circle cx={0} cy={-160} r={30} fill="#fff" {...P} />
        </g>
      </g>
      {vaho && <Vaho x={x + 20 * s} y={y - 105 * s} s={s} cada={34} />}
    </g>
  );
};

/** Uréter: tubo de riñón a vejiga con gotitas que bajan por dentro */
const Ureter: React.FC<{ d: string; vel?: number }> = ({ d, vel = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#f4c0a0" strokeWidth={24} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#ffe27a" strokeWidth={12} strokeLinecap="round" strokeDasharray="10 34" strokeDashoffset={-f * 4 * vel} />
    </g>
  );
};

/** Vasos que entran al riñón (arteria roja y vena azul) */
const VasosRinon: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip = false }) => {
  const sg = flip ? -1 : 1;
  return (
    <g>
      {[['#e8303a', -26], ['#5a6ac0', 26]].map(([c, dy], i) => (
        <g key={i}>
          <path d={`M${x + sg * 40},${y + (dy as number)} L${540 - sg * 30},${y + (dy as number)}`} fill="none" stroke={INK} strokeWidth={30} />
          <path d={`M${x + sg * 40},${y + (dy as number)} L${540 - sg * 30},${y + (dy as number)}`} fill="none" stroke={c as string} strokeWidth={20} />
        </g>
      ))}
    </g>
  );
};

/** Glándula suprarrenal como gorrito amarillo sobre el riñón */
const Suprarrenal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x},${y}) scale(${s})`} d="M-60,20 Q-50,-40 0,-50 Q50,-40 60,20 Q0,0 -60,20 Z" fill="#ffc83d" {...P} strokeWidth={5} />
);

/** Plaqueta y leucocito */
const Plaqueta: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r})`}><ellipse rx={26} ry={14} fill="#ffd23f" stroke={INK} strokeWidth={4} /><ellipse cx={-6} cy={-4} rx={8} ry={3} fill="#fff" opacity={0.6} /></g>
);
const Leucocito: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M0,-60 Q40,${-64 + Math.sin(f / 6) * 6} 58,-20 Q70,30 30,56 Q-10,72 -46,46 Q-72,10 -54,-30 Q-40,-58 0,-60 Z`} fill="#f4f1ea" {...P} />
      {[[-14, -10], [14, 6], [-4, 20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={14} fill="#c8a0e0" stroke={INK} strokeWidth={3} />)}
      <Ojitos y={-26} sep={18} r={12} tipo="susto" piel="#f4f1ea" />
    </g>
  );
};

/** Hueso de cadera estilizado (pelvis) alrededor de la vejiga */
const Pelvis: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-1, 1].map((sg) => <path key={sg} transform={`scale(${sg},1)`} d="M40,-260 Q260,-320 330,-160 Q360,-60 260,20 Q200,80 220,170 L150,190 Q120,100 60,60 Q20,40 20,-60 Z" fill="#f4ecd8" {...P} />)}
    {[-1, 1].map((sg) => <ellipse key={'o' + sg} cx={sg * 190} cy={-120} rx={60} ry={40} fill="#e0d4b8" />)}
    <path d="M-60,-300 L60,-300 L44,-60 L-44,-60 Z" fill="#e8dcc0" {...P} />
  </g>
);

/** Sirena giratoria */
const Sirena: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = (f * 12) % 360;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`rotate(${a})`}><path d="M0,0 L300,-80 L300,80 Z" fill="#ff5a5a" opacity={0.15} /><path d="M0,0 L-300,-80 L-300,80 Z" fill="#ff5a5a" opacity={0.15} /></g>
      <rect x={-50} y={0} width={100} height={30} rx={6} fill="#3a3a4a" {...P} strokeWidth={5} />
      <path d="M-40,0 L-40,-50 Q0,-90 40,-50 L40,0 Z" fill="#ff5a5a" {...P} strokeWidth={5} />
      <ellipse cx={-14} cy={-46} rx={8} ry={14} fill="#fff" opacity={0.6} />
    </g>
  );
};

/** Bota con calcetín (el pie) */
const Pie: React.FC<{ x: number; y: number; s?: number; frio?: number }> = ({ x, y, s = 1, frio = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-60,-220 L60,-220 L60,-40 Q180,-40 200,30 L200,60 L-60,60 Z" fill={mix('#f0c8a0', '#c8d4f0', frio * 0.7)} {...P} />
    <rect x={-70} y={-240} width={140} height={60} rx={14} fill="#ed5446" {...P} strokeWidth={5} />
    {[-40, 0, 40].map((bx) => <line key={bx} x1={bx} y1={-236} x2={bx} y2={-184} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} />)}
    {[110, 140, 165, 185].map((tx, i) => <circle key={i} cx={tx} cy={-14 + i * 6} r={14} fill="#dff1ff" opacity={frio} stroke={INK} strokeWidth={3} />)}
  </g>
);

/** Viento helado (líneas que cruzan) */
const Viento: React.FC<{ o?: number }> = ({ o = 1 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: 6 }).map((_, i) => { const x = ((f * 14 + i * 330) % 1900) - 400; const y = 700 + i * 170; return <path key={i} d={`M${x},${y} q80,-30 160,0 q60,20 100,-10`} fill="none" stroke="#dff4ff" strokeOpacity={0.6} strokeWidth={7} strokeLinecap="round" />; })}</g>;
};

/** Corazón y pulmones simplificados (centro caliente) */
const CentroCaliente: React.FC<{ s?: number; o?: number }> = ({ s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  const b = 1 + Math.max(0, Math.sin(f / 4)) * 0.08;
  return (
    <g transform={`scale(${s})`} opacity={o}>
      {[-1, 1].map((sg) => <path key={sg} transform={`scale(${sg},1)`} d="M20,-90 Q110,-110 110,0 Q110,90 40,90 Q20,60 20,-90 Z" fill="#f59ac0" {...P} strokeWidth={5} />)}
      <g transform={`translate(0,10) scale(${b})`}><path d="M0,40 C-70,0 -60,-50 -26,-50 C-10,-50 0,-36 0,-26 C0,-36 10,-50 26,-50 C60,-50 70,0 0,40 Z" fill="#e8303a" {...P} strokeWidth={5} /></g>
    </g>
  );
};

/** Ladrillos para el cuarto de interrogatorio */
const MuroLadrillo: React.FC<{ c?: string }> = ({ c = '#4a3040' }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill={c} />
    {Array.from({ length: 40 }).map((_, r) => Array.from({ length: 14 }).map((_, k) => <rect key={r + '-' + k} x={-400 + k * 150 + (r % 2) * 75} y={-290 + r * 60} width={140} height={50} rx={6} fill={mix(c, '#fff', 0.06 + ((r * 7 + k * 3) % 5) * 0.012)} />))}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // El frío obliga a tus riñones a fabricar más orina.
  const f = useCurrentFrame();
  const corte = f > 34;
  const lleno = ip(f, [50, 104], [0.15, 0.75]);
  return (
    <Stage fondo="noche" bokeh={false}>
      {!corte ? (
        <Cam cx={540} cy={930} s={ip(f, [0, 34], [2.2, 1.9])}>
          <CalleNavidad suelo={1400}>
            <Chema x={540} y={1200} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0] }} tiembla={1} vaho
              brazoI={{ e: [-120, 200], m: [100, 150], mano: 'puño' }} brazoD={{ e: [120, 200], m: [-100, 160], mano: 'puño' }} />
          </CalleNavidad>
        </Cam>
      ) : (
        <Cam cx={540} cy={1080} s={ip(f, [34, 50, 105], [1.7, 1.2, 1.25])}>
          <TejidoCuerpo tono={0.3}>
            <VasosRinon x={300} y={900} /><VasosRinon x={780} y={900} flip />
            <rect x={500} y={-300} width={80} height={2600} fill="#c8404a" {...P} />
            <Ureter d="M330,1030 C340,1200 460,1260 500,1360" vel={2} />
            <Ureter d="M750,1030 C740,1200 620,1260 580,1360" vel={2} />
            <Suprarrenal x={290} y={760} s={0.9} /><Suprarrenal x={790} y={760} s={0.9} />
            <Rinon x={300} y={900} s={0.9} ojos="susto" boca="o" late={1} />
            <Rinon x={780} y={900} s={0.9} flip ojos="susto" boca="o" late={1} />
            <Vejiga x={540} y={1460} s={0.9} nivel={lleno} ojos={lleno > 0.6 ? 'susto' : 'normal'} boca={lleno > 0.6 ? 'o' : 'sonrisa'} tiembla={lleno > 0.6 ? 1 : 0} />
          </TejidoCuerpo>
        </Cam>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que no tomaste más agua que ayer.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 96], [540, 600])} cy={1060} s={ip(f, [0, 96], [1.2, 1.45])}>
        <Comedor mesaY={1320} hora={2.2} tono={0.3}>
          <Chema x={460} y={1180} s={0.95} cabeza={{ boca: 'ondulada', cejas: f > 40 ? 'preocupado' : 'arriba', mira: [1, -0.2] }}
            brazoD={{ e: [220, 120], m: [300, 20], mano: 'abierta' }} />
        </Comedor>
        <g transform={`translate(800,1310) scale(${pop(f, 10)})`}><VasoAgua x={0} y={0} s={0.7} /></g>
        <g transform="translate(980,1310)"><path d="M-50,-200 L40,-200 Q60,-160 50,-100 L50,0 L-60,0 L-60,-150 Q-70,-180 -50,-200 Z" fill="#dff4ff" opacity={0.6} {...P} /><path d="M-56,-110 L46,-110 L50,0 L-60,0 Z" fill="#6ec8ff" opacity={0.8} /></g>
        <g opacity={pop(f, 40)}><circle cx={800} cy={860} r={80} fill="#ffd23f" opacity={0.15} /><text x={800} y={900} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={120} fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke">1</text></g>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // El culpable es tu termostato.
  const f = useCurrentFrame();
  const v = ip(f, [20, 50], [0.8, 0.1]);
  const sw = Math.sin(f / 14) * 6;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 69], [1.6, 1.25])}>
        <MuroLadrillo />
        {/* rayas de estatura (sin números) */}
        {Array.from({ length: 10 }).map((_, k) => <line key={k} x1={160} x2={920} y1={700 + k * 80} y2={700 + k * 80} stroke="#fff" strokeOpacity={k % 2 ? 0.12 : 0.25} strokeWidth={k % 2 ? 4 : 8} />)}
        {/* lámpara colgante que se balancea */}
        <g transform={`rotate(${sw},540,-300)`}>
          <line x1={540} y1={-300} x2={540} y2={470} stroke={INK} strokeWidth={6} />
          <path d="M540,500 L180,1560 L900,1560 Z" fill="#fff6c0" opacity={0.16} />
          <path d="M470,500 L610,500 L580,450 L500,450 Z" fill="#3a3a4a" {...P} />
          <ellipse cx={540} cy={506} rx={30} ry={12} fill="#fff6c0" />
        </g>
        <Termostato x={540} y={1060} v={v} ojos={f > 40 ? 'susto' : 'normal'} boca={f > 40 ? 'o' : 'sonrisa'} />
        {f > 40 && [0, 1, 2].map((k) => <Gota key={k} x={700 + k * 20} y={900 + ((f * 2 + k * 15) % 40)} s={0.8} />)}
        {/* mesa de interrogatorio */}
        <rect x={60} y={1360} width={960} height={40} rx={10} fill="#5a4a5a" {...P} />
        <rect x={100} y={1400} width={30} height={500} fill="#3a2a40" {...P} strokeWidth={4} /><rect x={950} y={1400} width={30} height={500} fill="#3a2a40" {...P} strokeWidth={4} />
        <g transform="translate(220,1360)"><path d="M-40,-80 L40,-80 L34,0 L-34,0 Z" fill="#f4f1ea" {...P} strokeWidth={5} /><rect x={-36} y={-74} width={72} height={10} fill="#6b3a1e" /></g>
        <g transform="translate(800,1350) rotate(-6)"><rect x={-110} y={-20} width={220} height={20} fill="#e8c070" {...P} strokeWidth={4} /><rect x={-104} y={-34} width={208} height={18} fill="#f4f1ea" {...P} strokeWidth={4} /></g>
        <g transform="translate(620,1330) rotate(30)"><circle r={36} fill="#bfe3f5" fillOpacity={0.5} stroke={INK} strokeWidth={8} /><rect x={30} y={-8} width={70} height={16} rx={6} fill="#6a4a3a" {...P} strokeWidth={4} /></g>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Al sentir frío, tu cuerpo cierra los vasos sanguíneos de la piel, las manos y los pies,
  const f = useCurrentFrame();
  const cierra = ip(f, [45, 95], [0, 1]);
  const ancho = lin(cierra, [0, 1], [70, 26]);
  const vasos = 'M-60,260 L-60,60 Q-60,0 -110,-60 L-110,-170 M-60,60 Q-30,0 -30,-200 M-60,60 Q20,0 50,-170 M-60,60 Q-120,0 -190,-60 M-110,-60 Q-150,-40 -170,-10 M50,-100 Q100,-60 150,-40';
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 150], [1.05, 1.2])}>
        <NocheNevada suelo={1500} muneco={false} farol={false} nieve={14} />
        <rect x={-400} y={-300} width={1880} height={2600} fill="#0b0e1e" opacity={0.35} />
        <Viento o={0.4 + cierra * 0.6} />
        {/* mano grande con puño de chamarra */}
        <g transform="translate(500,1040)">
          <path d="M-240,260 L-230,-40 Q-230,-90 -190,-90 Q-150,-90 -150,-40 L-150,-180 Q-150,-230 -110,-230 Q-70,-230 -70,-180 L-70,-230 Q-70,-280 -30,-280 Q10,-280 10,-230 L10,-190 Q10,-240 50,-240 Q90,-240 90,-190 L90,0 Q140,-80 190,-60 Q230,-40 200,20 L120,200 Q90,260 60,260 Z"
            fill={mix('#f0c8a0', '#c8d4f0', cierra * 0.7)} {...P} />
          {[[-190, -60], [-110, -200], [-30, -250], [50, -210]].map(([nx, ny], i) => <rect key={i} x={nx - 18} y={ny - 22} width={36} height={30} rx={12} fill={mix('#ffe0d0', '#e0f0ff', cierra)} stroke={INK} strokeWidth={3} />)}
          {[[-150, -40], [-70, -170], [10, -190]].map(([lx, ly], i) => <path key={i} d={`M${lx - 14},${ly} q14,8 28,0`} fill="none" stroke={INK} strokeOpacity={0.4} strokeWidth={4} />)}
          <path d={vasos} fill="none" stroke={INK} strokeWidth={ancho * 0.5 + 10} strokeLinecap="round" />
          <path d={vasos} fill="none" stroke="#e8303a" strokeWidth={ancho * 0.5} strokeLinecap="round" />
          <path d={vasos} fill="none" stroke="#ff8a90" strokeWidth={Math.max(2, ancho * 0.12)} strokeLinecap="round" strokeDasharray="20 30" strokeDashoffset={-f * 2 * (1 - cierra)} />
          <Llave x={-60} y={150} s={0.7} cierra={cierra} />
          {[[-190, -90], [-110, -230], [-30, -280], [50, -240], [190, -60]].map(([cx, cy], i) => <Copito key={i} x={cx} y={cy} s={0.35 * cierra} />)}
          {/* puño de la chamarra */}
          <path d="M-270,240 L150,240 L170,420 L-290,420 Z" fill="#3f6fae" {...P} />
          <rect x={-280} y={232} width={440} height={50} rx={16} fill="#2f5a90" {...P} strokeWidth={5} />
        </g>
        <Pie x={820} y={1560} s={0.6} frio={cierra} />
        <Llave x={780} y={1440} s={0.45} cierra={cierra} />
      </Cam>
    </Stage>
  );
};

/** Copito de nieve pequeño */
const Copito: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 60, 120].map((a) => <line key={a} x1={0} y1={-50} x2={0} y2={50} stroke="#dff4ff" strokeWidth={14} strokeLinecap="round" transform={`rotate(${a})`} />)}
    <circle r={12} fill="#fff" stroke={INK} strokeWidth={4} />
  </g>
);

const P5: React.FC = () => { // para guardar el calor en el centro.
  const f = useCurrentFrame();
  const centro = ip(f, [10, 60], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 90], [1.25, 1.1])}>
        <TejidoCuerpo frio={0.8}>
          <Nieve n={16} />
          <g transform="translate(540,1080)">
            <circle cx={0} cy={-330} r={110} fill="#9fd0ff" {...P} />
            <rect x={-150} y={-210} width={300} height={420} rx={80} fill="#9fd0ff" {...P} />
            <rect x={-260} y={-190} width={90} height={380} rx={45} fill="#9fd0ff" {...P} />
            <rect x={170} y={-190} width={90} height={380} rx={45} fill="#9fd0ff" {...P} />
            <rect x={-130} y={200} width={110} height={360} rx={50} fill="#9fd0ff" {...P} />
            <rect x={20} y={200} width={110} height={360} rx={50} fill="#9fd0ff" {...P} />
            {[[-215, 190], [215, 190], [-75, 560], [75, 560]].map(([cx, cy], i) => <Copito key={i} x={cx} y={cy} s={0.45} />)}
            <circle cx={0} cy={0} r={280 * centro} fill="#ff6a3a" opacity={0.25} />
            <ellipse cx={0} cy={0} rx={130 * centro} ry={180 * centro} fill="#ff8a3a" opacity={0.9} {...P} strokeWidth={5} />
            <CentroCaliente s={0.9 * centro} />
            {[0, 1, 2].map((k) => { const p = ((f / 30 + k / 3) % 1); return <circle key={k} r={140 + p * 200} fill="none" stroke="#ffb04a" strokeWidth={6} opacity={0.5 * (1 - p) * centro} />; })}
            <Ojitos y={-330} sep={36} r={24} tipo="feliz" piel="#9fd0ff" />
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Toda esa sangre se amontona adentro y la presión sube.
  const f = useCurrentFrame();
  const apr = ip(f, [10, 70], [0, 1]);
  const v = ip(f, [60, 105], [0.3, 0.85]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 114], [1.15, 1.25])}>
        <TejidoCuerpo tono={1}>
          {/* vaso por dentro */}
          <rect x={-400} y={820} width={1880} height={480} fill="#a8303a" {...P} />
          <rect x={-400} y={840} width={1880} height={60} fill="#c84a52" />
          {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-380 + i * 140},1290 q40,-30 80,0`} fill="none" stroke="#7a1a24" strokeWidth={6} />)}
          {Array.from({ length: 9 }).map((_, i) => {
            const x = lin(apr, [0, 1], [-60 + i * 160, 220 + i * 80]) + Math.sin(f / 5 + i) * 6;
            return <Globulo key={i} x={x} y={1060 + (i % 2 ? -70 : 70) * (0.5 + apr * 0.5)} s={0.85} rot={Math.sin(f / 8 + i) * 15} ojos={apr > 0.6 ? 'susto' : 'feliz'} boca={apr > 0.6 ? 'o' : 'sonrisa'} />;
          })}
          {[0, 1, 2, 3].map((k) => <Plaqueta key={k} x={lin(apr, [0, 1], [100 + k * 260, 300 + k * 140])} y={1000 + (k % 2) * 130} r={f * 2 + k * 40} />)}
          <Leucocito x={lin(apr, [0, 1], [900, 820])} y={1060} s={0.8} />
          {/* tubería al manómetro */}
          <rect x={526} y={1300} width={28} height={120} fill="#c8ccd8" {...P} strokeWidth={4} />
          <Manometro x={540} y={1530} s={0.85} v={v} ojos={v > 0.7 ? 'susto' : 'normal'} />
          {[0, 90, 180, 270].map((a) => <circle key={a} cx={540 + Math.cos((a * Math.PI) / 180) * 112} cy={1530 + Math.sin((a * Math.PI) / 180) * 112} r={7} fill="#8a9ac8" stroke={INK} strokeWidth={3} />)}
          {v > 0.7 && [0, 1, 2].map((k) => <path key={k} d={`M${700 + k * 30},${1420 - k * 20} l30,-30`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Tus riñones lo notan y sueltan líquido para bajarla.
  const f = useCurrentFrame();
  const suelta = f > 40;
  const v = ip(f, [50, 100], [0.85, 0.45]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 102], [1.3, 1.15])}>
        <TejidoCuerpo tono={0.2}>
          <VasosRinon x={330} y={920} /><VasosRinon x={750} y={920} flip />
          <rect x={500} y={-300} width={80} height={2600} fill="#c8404a" {...P} />
          <Ureter d="M360,1040 C370,1220 460,1300 500,1420" vel={suelta ? 3 : 0.3} />
          <Ureter d="M720,1040 C710,1220 620,1300 580,1420" vel={suelta ? 3 : 0.3} />
          <Suprarrenal x={320} y={790} s={0.8} /><Suprarrenal x={760} y={790} s={0.8} />
          <Rinon x={330} y={920} s={0.8} ojos={suelta ? 'feliz' : 'normal'} boca={suelta ? 'grande' : 'o'} />
          <Rinon x={750} y={920} s={0.8} flip ojos={suelta ? 'feliz' : 'normal'} boca={suelta ? 'grande' : 'o'} />
          {suelta && [0, 1, 2].map((k) => { const p = ((f / 12 + k / 3) % 1); return <g key={k}><Gota x={390 - p * 20} y={1000 + p * 60} s={0.8} o={1 - p} /><Gota x={690 + p * 20} y={1000 + p * 60} s={0.8} o={1 - p} /></g>; })}
          <Vejiga x={540} y={1530} s={0.65} nivel={ip(f, [40, 100], [0.3, 0.6])} ojos="normal" />
          <g transform="translate(870,1420)"><Manometro x={0} y={0} s={0.5} v={v} ojos={v < 0.6 ? 'feliz' : 'susto'} /></g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y algunos estudios sugieren que se frena una hormona que te ayuda a aguantar.
  const f = useCurrentFrame();
  const hielo = ip(f, [55, 100], [0, 1]);
  const abre = ip(f, [70, 120], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 129], [1.1, 1.3])}>
        <TejidoCuerpo frio={hielo * 0.8}>
          {/* canal con agua y presa de concreto */}
          <rect x={-400} y={1240} width={1880} height={600} fill="#2a6a9a" {...P} />
          {Array.from({ length: 5 }).map((_, r) => <path key={r} d={Array.from({ length: 20 }).map((_, i) => `${i ? 'L' : 'M'}${-400 + i * 100},${1300 + r * 100 + Math.sin(i + f / 8 + r) * 8}`).join(' ')} fill="none" stroke="#9fd8ff" strokeWidth={6} opacity={0.6} />)}
          <rect x={120} y={1120} width={840} height={140} rx={12} fill="#9aa4b8" {...P} />
          {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={160 + i * 70} cy={1145} r={7} fill="#5a6a7a" />)}
          {Array.from({ length: 6 }).map((_, i) => <line key={'g' + i} x1={150 + i * 140} y1={1170} x2={170 + i * 140} y2={1250} stroke="#7a8496" strokeWidth={5} />)}
          <rect x={420} y={lin(abre, [0, 1], [1130, 1000])} width={240} height={260} fill="#8a9ac8" {...P} />
          {[0, 1, 2].map((k) => <line key={k} x1={430} x2={650} y1={lin(abre, [0, 1], [1130, 1000]) + 60 + k * 70} y2={lin(abre, [0, 1], [1130, 1000]) + 60 + k * 70} stroke="#5a6a9a" strokeWidth={6} />)}
          {abre > 0.1 && [0, 1, 2, 3].map((k) => { const p = ((f / 10 + k / 4) % 1); return <Gota key={k} x={470 + k * 50} y={1270 + p * 220} s={1.1} o={1 - p} />; })}
          {abre > 0.1 && <path d={`M420,1260 Q540,${1300 + Math.sin(f / 3) * 10} 660,1260 L700,1500 L380,1500 Z`} fill="#6ec8ff" opacity={0.5} />}
          {/* hormona guardiana con casco, se congela */}
          <g opacity={pop(f, 5)}>
            <Hormona x={540} y={880} s={0.9} c={mix('#ffd23f', '#9fd0ff', hielo)} acc="casco" ojos={hielo > 0.6 ? 'sueño' : 'feliz'} boca={hielo > 0.6 ? 'triste' : 'sonrisa'} brazos={hielo > 0.6 ? [60, -60] : [-40, 40]} />
          </g>
          <rect x={380} y={730} width={320} height={300} rx={30} fill="#cfeaff" opacity={0.45 * hielo} stroke="#fff" strokeWidth={6} strokeOpacity={hielo} />
          <path d="M410,760 l60,0 M410,780 l30,0 M660,980 l-40,0" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={hielo} />
          {[[380, 730], [700, 730], [380, 1030], [700, 1030]].map(([cx, cy], i) => <Copito key={i} x={cx} y={cy} s={0.4 * hielo} />)}
          <Carambanos x0={130} x1={950} y={1260} n={12} />
          <Nieve n={16} o={hielo} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Resultado: vejiga llena en minutos.
  const f = useCurrentFrame();
  const n = ip(f, [20, 80], [0.2, 0.95]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 96], [1.0, 1.25])}>
        <TejidoCuerpo tono={0.6}>
          <Pelvis x={540} y={1180} s={1.25} />
          <Ureter d="M260,620 C300,800 400,880 440,960" vel={3} />
          <Ureter d="M820,620 C780,800 680,880 640,960" vel={3} />
          <Vejiga x={540} y={1100} s={1.4} nivel={n} ojos={n > 0.7 ? 'susto' : 'normal'} boca={n > 0.7 ? 'o' : 'sonrisa'} tiembla={n > 0.7 ? 1 : 0} />
          {n > 0.7 && <Sirena x={540} y={760} s={0.9} />}
          <Reloj x={860} y={1560} r={100} hora={10 + f / 20} ojos="normal" />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Se llama diuresis por frío.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 69], [1000, 940])} s={ip(f, [0, 69], [1.4, 1.7])}>
        <CalleNavidad suelo={1400}>
          <Chema x={540} y={1180} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.6, 0.4], sudor: 1 }} tiembla={0.8} vaho
            brazoI={{ e: [-150, 230], m: [20, 380], mano: 'abierta' }} brazoD={{ e: [150, 230], m: [-20, 380], mano: 'abierta' }} />
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Ojo: no dejes de tomar agua por miedo al baño, porque puedes deshidratarte.
  const f = useCurrentFrame();
  const acepta = f > 95;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 150], [560, 520])} cy={1040} s={ip(f, [0, 150], [1.15, 1.3])}>
        <Cocina barraY={1380}>
          <Ventana x={420} y={430} w={240} h={260} hora={2} cortina="#c86a4a" />
          <Persona r={ROSA} x={330} y={1220} s={0.9} cabeza={{ boca: acepta ? 'sonrisa' : 'plana', cejas: acepta ? 'normal' : 'enojo', mira: [1, 0] }}
            brazoD={{ e: [210, 60], m: [300, -40], mano: 'abierta' }} brazoI={!acepta ? { e: [-200, 40], m: [-170, -160], mano: 'señala' } : undefined} />
          <Chema x={800} y={1240} s={0.9} cabeza={{ boca: acepta ? 'sonrisa' : 'ondulada', cejas: acepta ? 'arriba' : 'preocupado', mira: [-1, 0] }}
            brazoI={acepta ? { e: [-200, 100], m: [-110, -40], mano: 'abierta' } : { e: [-220, 200], m: [-120, 160], mano: 'abierta' }} />
        </Cocina>
        <VasoAgua x={acepta ? 700 : 620} y={acepta ? 1150 : 1180} s={0.55} />
        <OllaPonche x={130} y={1380} s={0.7} />
        <g transform="translate(960,1380)"><path d="M-50,-200 L40,-200 Q60,-160 50,-100 L50,0 L-60,0 L-60,-150 Q-70,-180 -50,-200 Z" fill="#dff4ff" opacity={0.6} {...P} /><path d="M-56,-110 L46,-110 L50,0 L-60,0 Z" fill="#6ec8ff" opacity={0.8} /></g>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que en la posada, la fila del baño tiene explicación científica.
  const f = useCurrentFrame();
  const guino = f > 100;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 80, 178], [540, 560, 700])} cy={ip(f, [0, 178], [1060, 1080])} s={ip(f, [0, 80, 178], [0.95, 1.1, 1.35])}>
        <Posada piso={1440} papelY={700}>
          {/* puerta del baño con corona y rollo de papel */}
          <rect x={40} y={840} width={280} height={600} rx={10} fill="#8a5a3a" {...P} />
          <rect x={70} y={880} width={220} height={240} rx={8} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={6} />
          <rect x={70} y={1160} width={220} height={240} rx={8} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={6} />
          <circle cx={290} cy={1150} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
          <g transform="translate(180,1000)"><circle r={44} fill="#fff" {...P} strokeWidth={5} /><circle r={14} fill="#c8ccd8" {...P} strokeWidth={4} /><path d="M40,0 L40,70 L10,60 Z" fill="#fff" stroke={INK} strokeWidth={4} /></g>
          {/* fila */}
          <Persona r={VALE} x={420} y={1220} s={0.62} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [-1, 0], sudor: 1 }} />
          <Persona r={GODIN} x={600} y={1230} s={0.62} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} />
          <Persona r={ROSA} x={780} y={1235} s={0.62} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} />
          <Chema x={960} y={1215} s={0.66} cabeza={{ boca: guino ? 'grande' : 'dientes', cejas: guino ? 'picaro' : 'preocupado', mira: [0, 0], ojoGuino: guino && f < 160, sudor: guino ? 0 : 1 }}
            brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
          <OllaPonche x={1240} y={1480} s={0.6} />
          <rect x={-400} y={1490} width={1880} height={600} fill="#3a1a30" opacity={0.5} />
        </Posada>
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
