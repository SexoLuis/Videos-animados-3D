/**
 * ¿Por qué a los hombres se les cae el pelo? (2026-12-13, pedido del usuario; guion aprobado: empieza con la pregunta y sigue con humor) — 45 s + remate
 * Receta «ilustrativa» muy cartoon: 23 planos, zooms extremos de la cabeza al cuero cabelludo y al folículo, metáforas literales
 * (rueda de reconocimiento, fábrica de hormonas, desalojo de pelos con maletas, suéter encogido, durazno, árbol genealógico, cuñado con cebolla).
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: el barbudo (nuevo: prop `calvo` en su cabeza). Con la Dra. Lupe, Don Chema (abuelo) y El Godín (cuñado).
 * Datos: DHT = testosterona + 5-alfa-reductasa; folículos genéticamente sensibles de frente y coronilla se miniaturizan ciclo a ciclo;
 * herencia poligénica con el gen del receptor de andrógenos en el cromosoma X (vía materna).
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Hormona } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Bano } from '../../lib/Escenas2';
import { Laboratorio, Cebolla } from '../../lib/Lugares';
import { Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita, LupaZoom } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1403;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora, CHEMA = REPARTO.abuelo, CUNADO = REPARTO.oficinista;
const MAMA: Rasgos = { ...REPARTO.pareja, nombre: 'Mamá', pelo: '#4a3a3a', ropa: 'sueter', color: '#e8705a', colorS: '#c85a48', manga: 'larga' };
const PAPA: Rasgos = { ...REPARTO.oficinista, nombre: 'Papá', peinado: 'calvo', bigote: '#2a1e18', ropa: 'camisa', color: '#5a8ac0', colorS: '#4a72a0', extras: [] };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const DHT = '#ff6a3c', TESTO = '#3f8fe0', PIEL = '#f1b38a', PELO = '#1d191a', COL = '#ffd23f';

// ======================= utilería =======================
/** Zoom extremo a (x,y) de «fuera»; al llegar, destello y aparece «dentro» */
const ZoomIn: React.FC<{ dur?: number; x: number; y: number; fuera: React.ReactNode; children: React.ReactNode }> = ({ dur = 14, x, y, fuera, children }) => {
  const f = useCurrentFrame();
  if (f < dur) {
    const k = Math.pow(lin(f, [0, dur], [0, 1]), 2);
    return (
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <AbsoluteFill style={{ transform: `scale(${1 + k * 9})`, transformOrigin: `${x}px ${y}px` }}>{fuera}</AbsoluteFill>
        <AbsoluteFill style={{ background: '#fff', opacity: lin(f, [dur - 5, dur], [0, 0.95]) }} />
      </AbsoluteFill>
    );
  }
  const g = f - dur;
  return (
    <AbsoluteFill style={{ background: '#2a0814', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${ip(g, [0, 10], [0.5, 1])})` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: '#fff', opacity: lin(g, [0, 9], [0.95, 0]) }} />
    </AbsoluteFill>
  );
};

/** DHT: hormona naranja con lentes oscuros (la villana simpática) */
const Dht: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'enojo' | 'normal'; acc?: 'lentes' | 'casco' | 'gorro' | 'corona'; baila?: number; brazos?: [number, number]; rot?: number }> =
  ({ x, y, s = 1, ojos = 'enojo', acc = 'lentes', baila = 0.5, brazos = [20, -20], rot = 0 }) => (
    <Hormona x={x} y={y} s={s} c={DHT} acc={acc} ojos={ojos} boca={ojos === 'enojo' ? 'grande' : 'sonrisa'} baila={baila} brazos={brazos} rot={rot} />
  );

/** Pelito con ojitos (un cabello caricatura); maleta = se va de mudanza */
const Pelito: React.FC<{ x: number; y: number; s?: number; L?: number; grosor?: number; maleta?: boolean; ojos?: 'feliz' | 'triste' | 'susto'; r?: number }> =
  ({ x, y, s = 1, L = 220, grosor = 1, maleta = false, ojos = 'feliz', r = 0 }) => {
    const f = useCurrentFrame();
    const w = 26 * grosor;
    const ond = Math.sin(f / 5 + x) * 10;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <path d={`M0,0 Q${ond},${-L / 2} ${ond * 0.4},${-L}`} fill="none" stroke={INK} strokeWidth={w + 10} strokeLinecap="round" />
        <path d={`M0,0 Q${ond},${-L / 2} ${ond * 0.4},${-L}`} fill="none" stroke={PELO} strokeWidth={w} strokeLinecap="round" />
        <path d={`M${-w * 0.2},-10 Q${ond - w * 0.2},${-L / 2} ${ond * 0.4 - w * 0.2},${-L + 10}`} fill="none" stroke="#5a5256" strokeWidth={Math.max(2, w * 0.2)} strokeLinecap="round" />
        {grosor > 0.5 && <g transform={`translate(${ond * 0.6},${-L * 0.62})`}>
          <circle cx={-10} cy={0} r={9} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={10} cy={0} r={9} fill="#fff" stroke={INK} strokeWidth={3} />
          <circle cx={-10} cy={ojos === 'triste' ? 3 : 1} r={4} fill={INK} /><circle cx={10} cy={ojos === 'triste' ? 3 : 1} r={4} fill={INK} />
          {ojos === 'triste' && <path d="M-18,-12 L-4,-8 M18,-12 L4,-8" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
        </g>}
        {maleta && <g transform="translate(34,-40)"><rect x={-28} y={-22} width={56} height={44} rx={8} fill="#c8955a" stroke={INK} strokeWidth={4} /><path d="M-10,-22 l0,-10 l20,0 l0,10" fill="none" stroke={INK} strokeWidth={4} /><path d="M-28,0 L28,0" stroke="#8a5a34" strokeWidth={4} /></g>}
      </g>
    );
  };

/** Cuero cabelludo en corte: epidermis, dermis, grasa y folículos; enc[i] 0..1 = cuánto se encogió cada folículo; dht = hormonas pegadas */
const CorteCuero: React.FC<{ enc?: number[]; antenas?: number; dht?: number; ojos?: boolean; barba?: boolean }> = ({ enc = [0, 0, 0], antenas = 0, dht = 0, ojos = true, barba = false }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#cfe6f8" />
      {/* capas */}
      <rect x={-400} y={820} width={1880} height={70} fill="#e8a888" stroke={INK} strokeWidth={6} />
      <rect x={-400} y={890} width={1880} height={540} fill="#f4c0b0" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-300 + i * 140},${960 + (i % 3) * 120} q40,-20 80,0 q40,20 80,0`} fill="none" stroke="#e8a090" strokeWidth={5} />)}
      <rect x={-400} y={1430} width={1880} height={600} fill="#ffe8a8" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={'g' + i} cx={-200 + (i % 7) * 220 + (Math.floor(i / 7) % 2) * 110} cy={1520 + Math.floor(i / 7) * 160} r={70} fill="#fff4c8" stroke="#e8c870" strokeWidth={5} />)}
      {/* vaso sanguíneo */}
      <path d="M-400,1380 Q200,1330 540,1390 T1480,1360" fill="none" stroke={INK} strokeWidth={44} />
      <path d="M-400,1380 Q200,1330 540,1390 T1480,1360" fill="none" stroke="#d8303a" strokeWidth={30} />
      <path d="M-400,1374 Q200,1324 540,1384 T1480,1354" fill="none" stroke="#ff8a8a" strokeWidth={8} />
      {/* folículos */}
      {[230, 540, 850].map((x, i) => {
        const e = enc[i] ?? 0;
        const prof = 480 * (1 - e * 0.6), ancho = 110 * (1 - e * 0.55);
        const L = (barba ? 360 : 280) * (1 - e * 0.8), g = 1 - e * 0.8;
        return (
          <g key={i}>
            {/* vaina */}
            <path d={`M${x - ancho / 2},860 L${x - ancho * 0.45},${860 + prof} Q${x},${860 + prof + ancho * 0.9} ${x + ancho * 0.45},${860 + prof} L${x + ancho / 2},860 Z`} fill="#f8d8c8" stroke={INK} strokeWidth={6} />
            {/* bulbo con papila */}
            <ellipse cx={x} cy={860 + prof} rx={ancho * 0.62} ry={ancho * 0.55} fill="#e88a7a" stroke={INK} strokeWidth={6} />
            <ellipse cx={x} cy={860 + prof + 10} rx={ancho * 0.28} ry={ancho * 0.24} fill="#c8505a" />
            {/* glándula sebácea */}
            <ellipse cx={x + ancho * 0.7} cy={980} rx={34 * (1 - e * 0.3)} ry={24} fill="#ffe08a" stroke={INK} strokeWidth={4} />
            {/* tallo del pelo */}
            <path d={`M${x},${860 + prof - 20} L${x},860 Q${x + Math.sin(f / 6 + i) * 12},${860 - L / 2} ${x + Math.sin(f / 6 + i) * 6},${860 - L}`} fill="none" stroke={INK} strokeWidth={30 * g + 8} strokeLinecap="round" />
            <path d={`M${x},${860 + prof - 20} L${x},860 Q${x + Math.sin(f / 6 + i) * 12},${860 - L / 2} ${x + Math.sin(f / 6 + i) * 6},${860 - L}`} fill="none" stroke={e > 0.8 ? '#a89a8a' : PELO} strokeWidth={30 * g} strokeLinecap="round" />
            {/* receptores (antenas) */}
            {antenas > 0 && [-1, 1].map((sg) => (
              <g key={sg} transform={`translate(${x + sg * ancho * 0.6},${860 + prof - ancho * 0.2}) rotate(${sg * 40}) scale(${antenas})`}>
                <path d="M0,0 L0,-40 M0,-40 l-14,-16 M0,-40 l14,-16" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
                <circle cx={0} cy={-44} r={6} fill={COL} stroke={INK} strokeWidth={3} />
              </g>
            ))}
            {dht > 0 && [-1, 1].map((sg) => <Dht key={'d' + sg} x={x + sg * ancho * 0.6 + sg * 40 * (1 - dht) + sg * 50} y={860 + prof - ancho * 0.2 - 90 - (1 - dht) * 200} s={0.32} baila={0.2} />)}
            {ojos && <g transform={`translate(${x},${860 + prof})`}><Ojitos y={-4} sep={ancho * 0.22} r={Math.max(6, ancho * 0.12)} tipo={e > 0.5 ? 'sueño' : 'feliz'} piel="#e88a7a" /></g>}
          </g>
        );
      })}
    </g>
  );
};

/** Lavadora con ventana redonda y suéter que gira */
const Lavadora: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x + Math.sin(f * 1.3) * 4 * (t < 1 ? 1 : 0)},${y}) scale(${s})`}>
      <rect x={-200} y={-230} width={400} height={460} rx={30} fill="#f4f6f8" {...P} />
      <rect x={-200} y={-230} width={400} height={90} rx={30} fill="#c8d0dc" {...P} />
      {[-120, -60].map((cx) => <circle key={cx} cx={cx} cy={-185} r={18} fill="#8a9ab8" stroke={INK} strokeWidth={4} />)}
      <rect x={40} y={-205} width={120} height={40} rx={8} fill="#3fb8a8" stroke={INK} strokeWidth={4} />
      <text x={100} y={-176} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={30} fill="#fff">90°</text>
      <circle cx={0} cy={40} r={150} fill="#8a9ab8" {...P} />
      <circle cx={0} cy={40} r={120} fill="#bfe3f5" stroke={INK} strokeWidth={6} />
      <g transform={`translate(0,40) rotate(${f * 14})`}>
        <path d="M-60,-40 L-20,-50 Q0,-36 20,-50 L60,-40 L80,0 L50,10 L50,50 L-50,50 L-50,10 L-80,0 Z" fill="#e8453a" stroke={INK} strokeWidth={5} transform={`scale(${1 - t * 0.6})`} />
      </g>
      {[0, 1, 2].map((k) => <circle key={k} cx={-60 + k * 50} cy={20 + ((f * 3 + k * 30) % 100)} r={10} fill="#fff" opacity={0.7} />)}
      <ellipse cx={-50} cy={-10} rx={40} ry={16} fill="#fff" opacity={0.6} transform="rotate(-30,-50,-10)" />
    </g>
  );
};

/** Suéter suelto (para sostener) */
const Sueter: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90,-80 L-30,-100 Q0,-76 30,-100 L90,-80 L140,0 L90,20 L90,110 L-90,110 L-90,20 L-140,0 Z" fill="#e8453a" {...P} />
    <path d="M-30,-100 Q0,-60 30,-100" fill="none" stroke={INK} strokeWidth={5} />
    {[-50, 0, 50].map((xx) => <path key={xx} d={`M${xx - 20},30 l20,20 l20,-20`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} />)}
    <rect x={-90} y={90} width={180} height={20} fill="#c8352a" />
  </g>
);

/** Durazno con pelusa */
const Durazno: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id="durG" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#ffd8a0" /><stop offset="0.6" stopColor="#ff9a5a" /><stop offset="1" stopColor="#e85a4a" /></radialGradient></defs>
      <path d="M0,-150 C110,-160 170,-60 160,30 C150,130 70,170 0,160 C-70,170 -150,130 -160,30 C-170,-60 -110,-160 0,-150 Z" fill="url(#durG)" {...P} />
      <path d="M0,-150 Q-20,0 0,160" fill="none" stroke="#c84a3a" strokeWidth={6} opacity={0.6} />
      {Array.from({ length: 40 }).map((_, i) => { const a = (i / 40) * Math.PI * 2; const R = 160; return <path key={i} d={`M${Math.cos(a) * R},${Math.sin(a) * R} l${Math.cos(a) * 12 + Math.sin(f / 4 + i) * 3},${Math.sin(a) * 12}`} stroke="#ffe8c8" strokeWidth={3} strokeLinecap="round" />; })}
      <path d="M0,-150 Q10,-200 40,-210" fill="none" stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" />
      <path d="M30,-200 Q100,-250 140,-190 Q80,-170 30,-200 Z" fill="#5ac870" {...P} strokeWidth={5} />
      <ellipse cx={-60} cy={-80} rx={40} ry={18} fill="#fff" opacity={0.45} transform="rotate(-30,-60,-80)" />
      <Ojitos y={10} sep={40} r={18} tipo="feliz" piel="#ff9a5a" />
      <Boquita y={60} tipo="sonrisa" w={30} />
    </g>
  );
};

/** Marco de retrato con persona (árbol genealógico) */
const Retrato: React.FC<{ x: number; y: number; s?: number; r: Rasgos | 'barbudo'; calvo?: number; brillo?: number }> = ({ x, y, s = 1, r, calvo = 0, brillo = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {brillo > 0 && <circle r={230} fill={COL} opacity={0.35 * brillo} />}
    <rect x={-170} y={-200} width={340} height={400} rx={24} fill="#c8955a" {...P} />
    <rect x={-140} y={-170} width={280} height={340} rx={14} fill="#bfe3f5" stroke={INK} strokeWidth={5} />
    <clipPath id={'rt' + x + '-' + y}><rect x={-140} y={-170} width={280} height={340} rx={14} /></clipPath>
    <g clipPath={`url(#rt${x}-${y})`}>
      {r === 'barbudo' ? <Barbudo x={0} y={200} s={0.62} cabeza={{ boca: 'o', cejas: 'arriba', calvo }} brazoI={abajoI} brazoD={abajoD} />
        : <Persona r={r} x={0} y={180} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal' }} brazoI={abajoI} brazoD={abajoD} />}
    </g>
  </g>
);

/** Cromosoma X pequeño */
const CromoX: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-24, 24].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-26} y={-110} width={52} height={220} rx={26} fill="#f59ac0" {...P} />{[-70, -30, 40, 80].map((yy, i) => <rect key={i} x={-24} y={yy} width={48} height={12} fill={i % 2 ? '#c2557f' : '#7ed957'} />)}<rect x={-26} y={-110} width={52} height={220} rx={26} fill="none" {...P} /></g>)}
    <circle r={20} fill="#c2557f" stroke={INK} strokeWidth={4} />
  </g>
);

/** Fábrica: tubo de entrada, máquina enzima con engranes y tubo de salida */
const Maquina: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-170} y={-200} width={340} height={360} rx={30} fill="#8a9ab8" {...P} />
      <rect x={-140} y={-170} width={280} height={140} rx={16} fill="#2a3448" stroke={INK} strokeWidth={5} />
      {[-60, 60].map((gx, i) => (
        <g key={gx} transform={`translate(${gx},-100) rotate(${(i ? -1 : 1) * f * 6})`}>
          {Array.from({ length: 8 }).map((_, k) => <rect key={k} x={-10} y={-56} width={20} height={20} fill="#ffd23f" stroke={INK} strokeWidth={3} transform={`rotate(${k * 45})`} />)}
          <circle r={42} fill="#ffd23f" stroke={INK} strokeWidth={5} /><circle r={14} fill="#2a3448" />
        </g>
      ))}
      <Ojitos y={40} sep={40} r={20} tipo="feliz" piel="#8a9ab8" />
      <Boquita y={100} tipo="sonrisa" w={34} />
      {[0, 1, 2].map((k) => { const p = (f / 20 + k / 3) % 1; return <circle key={k} cx={130 + p * 30} cy={-230 - p * 140} r={20 + p * 30} fill="#e8e8f0" opacity={0.7 * (1 - p)} />; })}
    </g>
  );
};

/** Escena «fuera»: el barbudo en el baño (para zooms) */
const BarbudoBano: React.FC<{ calvo?: number; boca?: 'o' | 'sonrisa' }> = ({ calvo = 0.4, boca = 'o' }) => (
  <Stage fondo="verdoso" bokeh={false}>
    <Cam cx={540} cy={1060} s={1.15}>
      <Bano>
        <Barbudo x={540} y={1340} s={0.9} cabeza={{ boca, cejas: 'preocupado', mira: [0, -1], calvo }} brazoI={abajoI} brazoD={abajoD} />
      </Bano>
    </Cam>
  </Stage>
);

// ======================= planos =======================
const P1: React.FC = () => { // ¿Por qué a los hombres se les cae el pelo?
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 20, 72], [1000, 1040, 960])} s={ip(f, [0, 20, 72], [1.0, 1.15, 2.3])}>
        <Bano>
          <Barbudo x={540} y={1340} s={0.9} cabeza={{ boca: f > 30 ? 'o' : 'sonrisa', cejas: f > 30 ? 'preocupado' : 'normal', mira: [0, -1], calvo: 0.35, sudor: f > 40 ? 1 : 0 }}
            brazoI={{ e: [-200, 0], m: [-120, -220], mano: 'abierta' }} brazoD={abajoD} />
          {/* pelos que caen */}
          {Array.from({ length: 7 }).map((_, i) => {
            const p = lin(f - i * 6, [0, 40], [0, 1]);
            return p > 0 && p < 1 ? <path key={i} d={`M${440 + i * 30},${880 + p * 300} q10,-20 0,-40`} fill="none" stroke={PELO} strokeWidth={5} strokeLinecap="round" transform={`rotate(${p * 200},${440 + i * 30},${870 + p * 300})`} /> : null;
          })}
        </Bano>
      </Cam>
      <Impacto x={540} y={760} t={(f - 58) / 12} r={300} c="#fff" />
    </Stage>
  );
};

const P2: React.FC = () => { // Spoiler:
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f < 12 ? 8 : 0);
  return (
    <Stage colores={['#ff5a4a', '#4a0a08']} bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 29], [1.2, 1.3])}>
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M540,1080 L${540 + Math.cos((i / 12) * Math.PI * 2 + f / 20) * 1400},${1080 + Math.sin((i / 12) * Math.PI * 2 + f / 20) * 1400} L${540 + Math.cos(((i + 0.5) / 12) * Math.PI * 2 + f / 20) * 1400},${1080 + Math.sin(((i + 0.5) / 12) * Math.PI * 2 + f / 20) * 1400} Z`} fill="#fff" opacity={0.1} />)}
        {/* sirena de alerta */}
        <g transform={`translate(540,${860}) scale(${pop(f, 0)})`}>
          <rect x={-110} y={60} width={220} height={50} rx={10} fill="#2a2a38" {...P} />
          <path d="M-90,60 L-90,-40 Q0,-140 90,-40 L90,60 Z" fill={f % 8 < 4 ? '#ff3a4a' : '#ff9a8a'} {...P} />
          <ellipse cx={-30} cy={-30} rx={20} ry={40} fill="#fff" opacity={0.5} />
          {f % 8 < 4 && [0, 1, 2].map((k) => <path key={k} d={`M${-160 - k * 30},${-40 + k * 40} l-60,${-20 + k * 20}`} stroke="#ffe08a" strokeWidth={12} strokeLinecap="round" />)}
          {f % 8 < 4 && [0, 1, 2].map((k) => <path key={'d' + k} d={`M${160 + k * 30},${-40 + k * 40} l60,${-20 + k * 20}`} stroke="#ffe08a" strokeWidth={12} strokeLinecap="round" />)}
        </g>
        <Barbudo x={540} y={1560} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', calvo: 0.35 }} brazoI={{ e: [-200, 0], m: [-160, -200], mano: 'abierta' }} brazoD={{ e: [200, 0], m: [160, -200], mano: 'abierta' }} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // no es por la gorra
  const f = useCurrentFrame();
  const quita = ip(f, [12, 26], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 34], [1.3, 1.45])}>
        <Sala piso={1500}>
          <Barbudo x={540} y={1340} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', calvo: 0.35 }} brazoI={abajoI} brazoD={{ e: [200, -40], m: [140, -260 - quita * 60], mano: 'abierta' }} />
          {/* gorra */}
          <g transform={`translate(${540 + quita * 120},${960 - quita * 160}) rotate(${-quita * 20})`}>
            <path d="M-150,0 Q-150,-130 0,-134 Q150,-130 150,0 Z" fill="#3fb8a8" {...P} />
            <path d="M-160,0 L260,0 Q290,0 290,24 L-160,24 Z" fill="#2a8a7a" {...P} strokeWidth={5} />
            <circle cx={0} cy={-132} r={14} fill="#2a8a7a" stroke={INK} strokeWidth={4} />
          </g>
          {f > 20 && <Tache x={760} y={760} s={pop(f, 20)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // ni por pensar demasiado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 53], [1.2, 1.3])}>
        <Sala piso={1500}>
          <Barbudo x={480} y={1340} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -1], sudor: 1, calvo: 0.35 }}
            brazoI={abajoI} brazoD={{ e: [200, -40], m: [60, -150], mano: 'puño' }} />
          {/* burbuja de pensamiento con engranes que echan humo */}
          <g transform={`translate(800,${720}) scale(${pop(f, 2)})`}>
            {[[-160, 200, 16], [-120, 150, 26]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" {...P} strokeWidth={5} />)}
            <ellipse rx={180} ry={130} fill="#fff" {...P} />
            {[[-60, 0, 1], [60, -20, -1], [10, 60, 1]].map(([gx, gy, d], i) => (
              <g key={i} transform={`translate(${gx},${gy}) rotate(${d * f * 10})`}>
                {Array.from({ length: 8 }).map((_, k) => <rect key={k} x={-8} y={-44} width={16} height={16} fill="#8a9ab8" stroke={INK} strokeWidth={3} transform={`rotate(${k * 45})`} />)}
                <circle r={32} fill="#8a9ab8" stroke={INK} strokeWidth={4} /><circle r={10} fill="#fff" />
              </g>
            ))}
            {[0, 1].map((k) => { const p = (f / 18 + k / 2) % 1; return <circle key={k} cx={100 + p * 40} cy={-120 - p * 120} r={24 + p * 30} fill="#c8ccd8" opacity={0.8 * (1 - p)} />; })}
          </g>
          {f > 26 && <Tache x={800} y={720} s={1.3 * pop(f, 26)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // El culpable se llama DHT,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [30, 60], [540, 540])} cy={ip(f, [30, 60], [1100, 1060])} s={ip(f, [0, 30, 60, 79], [1.0, 1.0, 1.6, 1.65])}>
        {/* rueda de reconocimiento: pared con líneas de estatura */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a3a4a" />
        {Array.from({ length: 9 }).map((_, i) => <g key={i}><path d={`M-400,${700 + i * 90} L1480,${700 + i * 90}`} stroke="#5a5a6a" strokeWidth={4} /></g>)}
        <rect x={-400} y={1500} width={1880} height={800} fill="#2a2a34" {...P} />
        {[[200, TESTO, 'ninguno'], [540, DHT, 'lentes'], [880, '#7ed957', 'moño']].map(([x, c, a], i) => (
          i === 1 ? <Dht key={i} x={540} y={1260} s={1.1} ojos={f > 30 ? 'enojo' : 'normal'} baila={0} />
            : <Hormona key={i} x={x as number} y={1260} s={1.0} c={c as string} acc={a as 'ninguno' | 'moño'} ojos="normal" boca="plana" />
        ))}
        <path d="M540,500 L380,1500 L700,1500 Z" fill="#ffe08a" opacity={ip(f, [20, 30], [0, 0.3])} />
        <Callout x={540} y={1180} tx={660} ty={1460} t="DHT" o={pop(f, 32)} s={1.4} />
      </Cam>
      <Impacto x={540} y={1100} t={(f - 30) / 14} r={280} c="#ff3a4a" />
    </Stage>
  );
};

const P6: React.FC = () => { // una hormona que fabricas con tu testosterona.
  const f = useCurrentFrame();
  const t = lin(f, [0, 34], [0, 1]), t2 = lin(f, [36, 70], [0, 1]);
  return (
    <Stage colores={['#5ac8a0', '#0e3a2a']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 77], [1.0, 1.08])}>
        <Laboratorio mesa={false}>
          {/* banda transportadora */}
          <rect x={-200} y={1360} width={1480} height={40} rx={20} fill="#5a5a6a" {...P} />
          {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-160 + ((i * 130 + f * 4) % 1560)} cy={1380} r={14} fill="#8a8aa0" stroke={INK} strokeWidth={3} />)}
          <Maquina x={540} y={1180} s={1.0} />
          {t < 1 && <Hormona x={ip(f, [0, 34], [80, 380])} y={1230} s={0.6} c={TESTO} acc="ninguno" ojos="feliz" baila={0.4} />}
          {f > 36 && <Dht x={ip(f, [36, 70], [700, 920])} y={1230} s={0.65 * pop(f, 36)} ojos="enojo" />}
          <Callout x={200} y={1170} tx={140} ty={760} t="Testosterona" o={pop(f, 4) * (1 - t2)} />
          <Callout x={540} y={1000} tx={500} ty={740} t="Enzima" o={pop(f, 20)} />
          <Callout x={860} y={1170} tx={820} ty={860} t="DHT" o={pop(f, 44)} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Y aquí viene lo cruel:
  const f = useCurrentFrame();
  const rayo = f > 10 && f < 18;
  return (
    <Stage colores={rayo ? ['#e8e8ff', '#5a5a8a'] : ['#2a2a4a', '#08081a']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 50], [1000, 960])} s={ip(f, [0, 50], [1.6, 2.2])}>
        <Sala piso={1500}>
          <Barbudo x={540} y={1340} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0], sudor: 1, calvo: 0.35 }} brazoI={abajoI} brazoD={abajoD} />
        </Sala>
      </Cam>
      {rayo && <path d="M820,440 L760,640 L820,640 L730,880" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />}
    </Stage>
  );
};

const P8: React.FC = () => { // la misma hormona que te llena de barba
  const f = useCurrentFrame();
  const g = ip(f, [8, 50], [0, 1]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 64], [1.4, 1.5])}>
        <Sala piso={1500}>
          <Barbudo x={540} y={1400} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0], calvo: 0.35 }} brazoI={abajoI} brazoD={abajoD} />
          {/* barba que crece: mechones extra */}
          {Array.from({ length: 9 }).map((_, i) => {
            const a = Math.PI * (0.15 + (i / 8) * 0.7);
            return <path key={i} d={`M${540 + Math.cos(a) * 130},${1220 + Math.sin(a) * 120} q${Math.cos(a) * 30},${30 * g} ${Math.cos(a) * 20 * g},${90 * g}`} fill={PELO} stroke={INK} strokeWidth={5} opacity={g} />;
          })}
          {/* la DHT regando la barba */}
          <g transform="translate(800,1000)">
            <Dht x={0} y={0} s={0.7} ojos="feliz" baila={0.2} brazos={[40, -60]} />
            <g transform="translate(-80,30) rotate(-20)"><path d="M-60,-30 L40,-30 L40,40 L-60,40 Z" fill="#5ac870" {...P} strokeWidth={5} /><path d="M-60,-10 L-150,30" stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle cx={-150} cy={30} r={14} fill="#5ac870" stroke={INK} strokeWidth={4} /></g>
            {Array.from({ length: 6 }).map((_, k) => <circle key={k} cx={-240 + ((f * 4 + k * 20) % 80) * -1} cy={60 + ((f * 6 + k * 30) % 120)} r={7} fill="#7ac8ff" />)}
          </g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // te desaloja el pelo de la frente y la coronilla.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#cfe6f8', '#5a7a9a']} bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 87], [1.0, 1.1])}>
        {/* coronilla vista desde arriba: un «terreno» redondo */}
        <ellipse cx={540} cy={1140} rx={440} ry={300} fill={PIEL} {...P} />
        <ellipse cx={540} cy={1140} rx={440} ry={300} fill="none" stroke={PELO} strokeWidth={60} opacity={0.9} />
        <ellipse cx={400} cy={1040} rx={120} ry={50} fill="#fff" opacity={0.4} />
        {/* pelitos que se van con maleta */}
        {Array.from({ length: 6 }).map((_, i) => {
          const sale = lin(f - i * 8, [10, 60], [0, 1]);
          return <Pelito key={i} x={380 + i * 70 + sale * (i < 3 ? -420 : 420)} y={1200 - (i % 2) * 80 - sale * 60} s={0.8} L={180} maleta ojos="triste" r={(i < 3 ? -1 : 1) * 10} />;
        })}
        {/* la DHT con aviso de desalojo */}
        <g transform={`translate(540,${820}) scale(${pop(f, 4)})`}>
          <Dht x={0} y={0} s={0.75} ojos="enojo" baila={0.1} brazos={[60, -60]} />
          <g transform="translate(110,-30) rotate(10)"><rect x={-60} y={-80} width={120} height={150} fill="#fffaf0" {...P} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-40} y={-56 + k * 30} width={80 - (k % 2) * 20} height={10} rx={5} fill="#c8ccd8" />)}<circle cx={30} cy={44} r={16} fill="#ff3a4a" stroke={INK} strokeWidth={3} /></g>
        </g>
        <Callout x={240} y={1140} tx={200} ty={1560} t="Frente" o={pop(f, 20)} />
        <Callout x={760} y={1180} tx={800} ty={1560} t="Coronilla" o={pop(f, 30)} />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Ahí hay folículos programados para reaccionar a ella. (zoom: cabeza → cuero cabelludo en corte)
  const f = useCurrentFrame() - 14;
  return (
    <ZoomIn dur={14} x={540} y={1340 - 0.9 * 200 * 1.15 - 120} fuera={<BarbudoBano calvo={0.4} />}>
      <Stage colores={['#cfe6f8', '#5a7a9a']} bokeh={false}>
        <Cam cx={540} cy={1180} s={ip(f, [0, 77], [1.0, 1.08])}>
          <CorteCuero antenas={pop(f, 20)} />
          <Callout x={540} y={1340} tx={560} ty={1600} t="Folículo" o={pop(f, 6)} />
          <Callout x={600} y={1290} tx={760} ty={1700} t="Receptores" o={pop(f, 26)} />
        </Cam>
      </Stage>
    </ZoomIn>
  );
};

const P11: React.FC = () => { // Cada vez que la DHT se pega,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#cfe6f8', '#5a7a9a']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60], [1180, 1240])} s={ip(f, [0, 60], [1.1, 1.4])}>
        <CorteCuero antenas={1} dht={ip(f, [4, 30], [0, 1])} />
        {[230, 540, 850].map((x, i) => <Impacto key={i} x={x} y={1240} t={(f - 30 - i * 3) / 12} r={110} c={COL} />)}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // el folículo se encoge,
  const f = useCurrentFrame();
  const e = lin(f, [0, 45], [0, 0.7]);
  const ciclo = 1 + Math.floor(lin(f, [0, 45], [0, 2.99]));
  return (
    <Stage colores={['#cfe6f8', '#5a7a9a']} bokeh={false}>
      <Cam cx={540} cy={1200} s={1.3}>
        <CorteCuero antenas={1} dht={1} enc={[e, e, e]} />
      </Cam>
      <Cifra x={540} y={600} texto={`Ciclo ${ciclo}`} s={0.45} />
    </Stage>
  );
};

const P13: React.FC = () => { // como suéter lavado con agua caliente.
  const f = useCurrentFrame();
  const t = ip(f, [0, 36], [0, 1]);
  return (
    <Stage colores={['#bfe3f5', '#3a6a8a']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.05, 1.15])}>
        {/* lavandería */}
        <rect x={-400} y={-300} width={1880} height={1800} fill="#e8f4f8" />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-400 + i * 140} y={500} width={136} height={1000} fill={i % 2 ? '#d8eef4' : '#e8f4f8'} />)}
        <rect x={-400} y={1500} width={1880} height={800} fill="#8ab8c8" {...P} />
        <Lavadora x={330} y={1260} s={0.95} t={t} />
        <Barbudo x={800} y={1400} s={0.75} cabeza={{ boca: f > 36 ? 'o' : 'sonrisa', cejas: f > 36 ? 'arriba' : 'normal', mira: [-1, 0.2], calvo: 0.4 }}
          brazoI={{ e: [-200, 60], m: [-150, -60], mano: 'abierta' }} brazoD={abajoD} />
        {f > 36 && <Sueter x={800 - 0.75 * 150} y={1400 - 0.75 * 90} s={0.28 * pop(f, 36)} />}
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // El pelo sale más fino y corto,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#cfe6f8', '#5a7a9a']} bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 67], [1.15, 1.05])}>
        <CorteCuero enc={[0, 0.45 * pop(f, 10), 0.85 * pop(f, 22)]} />
        {[230, 540, 850].map((x, i) => <g key={i} transform={`translate(${x},620)`}><circle r={44} fill={['#3fb85a', '#ffb04a', '#ff3a4a'][i]} stroke={INK} strokeWidth={5} opacity={pop(f, i * 12)} /><text y={16} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke" opacity={pop(f, i * 12)}>{i + 1}</text></g>)}
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // hasta volverse pelusa de durazno.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 65], [1.15, 1.25])}>
        <Sala piso={1500}>
          <Barbudo x={330} y={1360} s={0.8} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, 0], calvo: 0.75 }} brazoI={abajoI} brazoD={{ e: [200, 40], m: [260, -20], mano: 'abierta' }} />
          <Durazno x={800} y={1060} s={0.85 * pop(f, 4)} />
          <LupaZoom x={330} y={830} r={120 * pop(f, 24)} id="lzP" o={pop(f, 24)}>
            <rect x={200} y={700} width={260} height={260} fill={PIEL} />
            {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${220 + (i % 6) * 40},${760 + Math.floor(i / 6) * 70} l${(i % 3) - 1 * 4},-26`} stroke="#8a7a6a" strokeWidth={3} strokeLinecap="round" />)}
          </LupaZoom>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // ¿Y la herencia?
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8955a', '#3a2008']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 31], [1.3, 1.0])}>
        {/* pared con papel tapiz y árbol */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#e8d8b8" />
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-400 + i * 120},400 l0,1400`} stroke="#d8c8a0" strokeWidth={30} />)}
        <path d="M540,1700 L540,1000 M540,1300 L300,900 M540,1300 L780,900" stroke="#6a4a2a" strokeWidth={30} strokeLinecap="round" />
        <Retrato x={300} y={800} s={0.75} r={CHEMA} />
        <Retrato x={780} y={800} s={0.75} r={PAPA} />
        <Retrato x={540} y={1360} s={0.75} r="barbudo" calvo={0.4} />
        <text x={540} y={1110} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={120} fill={COL} stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={pop(f, 6)}>?</text>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // No culpes solo a tu abuelo materno:
  const f = useCurrentFrame();
  const t = lin(f, [10, 50], [0, 1]);
  const pos = t < 0.5 ? [300 + (540 - 300) * (t * 2) * 0, 800 + 380 * t * 2] : [300 + (540 - 300) * ((t - 0.5) * 2), 1180 + 200 * ((t - 0.5) * 2)];
  return (
    <Stage colores={['#c8955a', '#3a2008']} bokeh={false}>
      <Cam cx={540} cy={1080} s={1.0}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#e8d8b8" />
        <Retrato x={300} y={760} s={0.62} r={CHEMA} brillo={1} />
        <Retrato x={300} y={1180} s={0.62} r={MAMA} />
        <Retrato x={780} y={1180} s={0.62} r={PAPA} />
        <Retrato x={540} y={1560} s={0.62} r="barbudo" calvo={0.4} />
        <path d="M300,890 L300,1050 M300,1310 L520,1440" fill="none" stroke="#ff3a4a" strokeWidth={10} strokeDasharray="20 12" strokeDashoffset={-f * 3} />
        <CromoX x={pos[0]} y={pos[1]} s={0.4} />
        <Callout x={300} y={680} tx={520} ty={640} t="Abuelo materno" o={pop(f, 4)} />
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // tu papá también puso su granito.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8955a', '#3a2008']} bokeh={false}>
      <Cam cx={ip(f, [0, 70], [700, 660])} cy={1220} s={ip(f, [0, 70], [1.3, 1.4])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#e8d8b8" />
        <Retrato x={300} y={1180} s={0.62} r={MAMA} />
        <Retrato x={780} y={1180} s={0.62} r={PAPA} brillo={1} />
        <Retrato x={540} y={1560} s={0.62} r="barbudo" calvo={0.4} />
        {/* granitos (piezas de ADN) que caen del papá al hijo */}
        {Array.from({ length: 5 }).map((_, i) => {
          const p = lin(f - i * 8, [0, 30], [0, 1]);
          return p > 0 && p < 1 ? <g key={i} transform={`translate(${780 - p * 220 + i * 6},${1300 + p * 200}) rotate(${p * 300})`}><rect x={-14} y={-8} width={28} height={16} rx={8} fill={['#7ed957', '#ffd23f', '#3f8fe0', '#ff7a5a', '#f59ac0'][i]} stroke={INK} strokeWidth={3} /></g> : null;
        })}
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Hay tratamientos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 30], [1.3, 1.4])}>
        <Bano>
          {/* repisa con frascos y pastillas */}
          <rect x={160} y={880} width={760} height={24} fill="#c8a070" {...P} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${260 + i * 180},${800}) scale(${pop(f, i * 4)})`}>
            <rect x={-44} y={-70} width={88} height={150} rx={14} fill={['#ff9a3c', '#3f9fe0', '#7ed957', '#f59ac0'][i]} fillOpacity={0.85} stroke={INK} strokeWidth={5} />
            <rect x={-50} y={-96} width={100} height={34} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
            <rect x={-30} y={-30} width={60} height={50} rx={6} fill="#fff" opacity={0.85} />
            <ellipse cx={-20} cy={-50} rx={10} ry={30} fill="#fff" opacity={0.4} />
          </g>)}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P20: React.FC = () => { // pero los receta un dermatólogo,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 52], [1.1, 1.2])}>
        <Consultorio piso={1640}>
          <Barbudo x={330} y={1400} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, -0.4], calvo: 0.45 }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={790} y={1380} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.6] }}
            brazoI={{ e: [-220, -60], m: [-330, -190], mano: 'abierta' }} brazoD={{ e: [220, 60], m: [260, -40], mano: 'abierta' }} />
          {/* lupa sobre la coronilla */}
          <g transform={`translate(${430 + Math.sin(f / 6) * 20},1020)`}><circle r={64} fill="#bfe3f5" fillOpacity={0.4} stroke={INK} strokeWidth={10} /><line x1={46} y1={-46} x2={100} y2={-100} stroke={INK} strokeWidth={18} strokeLinecap="round" /></g>
          {/* receta */}
          <g transform={`translate(${790 + 0.75 * 260},${1380 - 0.75 * 90}) rotate(8) scale(${pop(f, 20)})`}>
            <rect x={-50} y={-70} width={100} height={130} fill="#fff" stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={-34} y={-50 + k * 24} width={68 - (k % 2) * 20} height={8} rx={4} fill="#8a9ab8" />)}
            <path d="M-30,40 q10,-14 20,0 q10,14 20,0" fill="none" stroke="#3f6ad0" strokeWidth={4} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // no tu cuñado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={600} cy={1060} s={ip(f, [0, 36], [1.2, 1.3])}>
        <Sala piso={1500}>
          <Persona r={CUNADO} x={780} y={1340} s={0.8} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [-1, 0] }}
            brazoI={{ e: [-220, 0], m: [-330, -120], mano: 'abierta' }} brazoD={abajoD} />
          <Cebolla x={780 - 0.8 * 330} y={1340 - 0.8 * 170} s={0.7} />
          <Barbudo x={260} y={1360} s={0.75} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, 0], calvo: 0.45 }} brazoI={abajoI} brazoD={{ e: [200, 0], m: [200, -120], mano: 'abierta' }} />
          {f > 10 && <Tache x={520} y={880} s={1.2 * pop(f, 10)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // Mientras tanto, presume la barba:
  const f = useCurrentFrame();
  const peina = Math.sin(f / 4);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 64], [1100, 1060])} s={ip(f, [0, 64], [1.4, 1.6])}>
        <Bano>
          <Barbudo x={540} y={1400} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.4, 0], calvo: 0.45 }}
            brazoI={abajoI} brazoD={{ e: [200, 60], m: [130 + peina * 30, -40 + peina * 40], mano: 'puño' }} />
          {/* peine */}
          <g transform={`translate(${540 + 0.95 * (130 + peina * 30) + 10},${1400 + 0.95 * (-40 + peina * 40) - 70}) rotate(-70)`}>
            <rect x={-70} y={-14} width={140} height={28} rx={8} fill="#ff7a3c" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 9 }).map((_, k) => <rect key={k} x={-62 + k * 15} y={14} width={6} height={30} fill="#ff7a3c" stroke={INK} strokeWidth={2} />)}
          </g>
          {/* destellos en la barba */}
          {[0, 1, 2, 3].map((k) => { const p = ((f / 14 + k / 4) % 1); return <path key={k} transform={`translate(${430 + k * 70},${1230 + (k % 2) * 60}) scale(${Math.sin(p * Math.PI)})`} d="M0,-26 L6,-6 L26,0 L6,6 L0,26 L-6,6 L-26,0 L-6,-6 Z" fill="#fff" stroke={INK} strokeWidth={3} />; })}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // es la misma hormona en horas extra.
  const f = useCurrentFrame();
  const cierre = f > 70;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60, 119], [1180, 1120, 1080])} s={ip(f, [0, 60, 119], [1.5, 1.3, 1.25])}>
        <Bano>
          <Barbudo x={540} y={1400} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0], calvo: 0.45, ojoGuino: cierre && f > 90 }}
            brazoI={abajoI} brazoD={cierre ? { e: [200, -20], m: [200, -200], mano: 'abierta' } : abajoD} />
          {/* la DHT con casco trabajando en la barba */}
          <g transform={`translate(${620 + Math.sin(f / 6) * 30},1250)`}>
            <Dht x={0} y={0} s={0.42} ojos="feliz" acc="casco" baila={0.3} brazos={[60, -70]} />
            <path d={`M30,-10 l40,${-20 + Math.sin(f) * 10}`} stroke="#8a8aa0" strokeWidth={8} strokeLinecap="round" />
          </g>
          <Reloj x={850} y={820} r={90} hora={20 + f / 15} cara={false} />
          {[0, 1].map((k) => { const p = ((f / 20 + k / 2) % 1); return <circle key={k} cx={680 + k * 40} cy={1150 - p * 80} r={8} fill="#7ac8ff" opacity={1 - p} />; })}
        </Bano>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos.json × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [72, P2, 'destello'], [101, P3, 'barrido'], [135, P4, 'barrido'], [188, P5, 'iris'], [267, P6, 'barrido'], [344, P7, 'destello'],
  [394, P8, 'barrido'], [458, P9, 'empuje'], [545, P10, 'zoom'], [636, P11, 'barrido'], [696, P12, 'zoom'], [747, P13, 'barrido'],
  [807, P14, 'fundido'], [874, P15, 'barrido'], [939, P16, 'iris'], [970, P17, 'barrido'], [1032, P18, 'empuje'], [1102, P19, 'barrido'],
  [1132, P20, 'barrido'], [1184, P21, 'destello'], [1220, P22, 'barrido'], [1284, P23, 'zoom'],
];
const CLAVES = ['pelo', 'gorra', 'DHT', 'cruel', 'barba', 'folículos', 'encoge', 'durazno', 'herencia', 'materno', 'papá', 'dermatólogo', 'cuñado', 'barba', 'extra'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
