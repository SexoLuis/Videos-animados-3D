/**
 * ¿Te despiertas con la lengua blanca y aliento de vampiro? Lengua saburral (2026-12-19, guion del usuario).
 * Protagonista: Diego (en pijama). Secundarias: Ximena (su pareja) y un vampiro en la ventana.
 * Usa lo nuevo: poses, salto/susto, volumen, subtítulos recuadro y efectos reales.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Zzz, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, salto, rebote, mezclaMov } from '../../lib/Reparto';
import { Recamara, Ventana } from '../../lib/Escenarios';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Bacteria, Gas } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita } from '../../lib/Cancer';
import { LaminaDoc, Escala } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 2505;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const DIEGO: Rasgos = { ...REPARTO.diego, gorra: undefined, ropa: 'playera', color: '#ffb04a', colorS: '#e0902a', manga: 'corta', extras: [] };
const XIME: Rasgos = { ...REPARTO.ximena, lentes: false, ropa: 'playera', color: '#c89aff', colorS: '#a87ae0', manga: 'corta', extras: [] };
const VAMP: Rasgos = { nombre: 'Vlad', piel: '#dfe6f0', pielS: '#b8c4d8', cachete: '#c8a0c0', peinado: 'raya', pelo: '#1d1416', peloBrillo: '#4a3a4a',
  ropa: 'saco', color: '#1d1416', colorS: '#3a1a2a', color2: '#c0303a', accesorio: '#c0303a', manga: 'larga', iris: '#c0303a', pestañas: false };
const COLS = ['#7ed957', '#b07aff', '#6ad0c0', '#ffb04a', '#ff8ab0'];

// =============== utilería ===============
/** Interior de la boca: paladar, dientes arriba y abajo, úvula, garganta y lengua. seca 0-1, noche 0-1 */
const Boca: React.FC<{ seca?: number; noche?: number; children?: React.ReactNode; dientesBrillan?: number; saburra?: number }> = ({ seca = 0, noche = 0, children, dientesBrillan = 0, saburra = 0 }) => {
  const f = useCurrentFrame();
  const lengua = mix('#f07a8a', '#c8a090', seca);
  const lenguaS = mix('#d0506a', '#a87a6a', seca);
  return (
    <g>
      <defs>
        <radialGradient id="garganta" cx="50%" cy="38%" r="60%"><stop offset="0" stopColor="#1a0408" /><stop offset=".45" stopColor="#5a0f22" /><stop offset="1" stopColor="#8a2a3a" /></radialGradient>
        <linearGradient id="lenguaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(lengua, '#000', 0.25)} /><stop offset=".4" stopColor={lengua} /><stop offset="1" stopColor={mix(lengua, '#fff', 0.1)} /></linearGradient>
      </defs>
      <rect x={-400} y={-300} width={1880} height={2600} fill="url(#garganta)" />
      <g transform="translate(0,260)">
      {/* úvula */}
      <path d={`M500,520 Q540,${700 + Math.sin(f / 8) * 8} 580,520 Z`} fill="#c0405a" {...P} />
      <ellipse cx={540} cy={705 + Math.sin(f / 8) * 8} rx={30} ry={36} fill="#c0405a" {...P} />
      {/* paladar y encía de arriba */}
      <path d="M-200,-300 L1280,-300 L1280,560 Q540,380 -200,560 Z" fill="#d85a72" {...P} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -40 + i * 145, y = 500 - Math.sin((i / 8) * Math.PI) * 90;
        return <path key={i} d={`M${x - 60},${y - 30} L${x + 60},${y - 30} L${x + 54},${y + 90} Q${x},${y + 116} ${x - 54},${y + 90} Z`} fill="#f8f6ee" {...P} />;
      })}
      </g>
      {/* lengua */}
      <path d="M40,1950 C10,1350 230,960 540,960 C850,960 1070,1350 1040,1950 Z" fill="url(#lenguaG)" {...P} />
      <path d="M540,1010 Q520,1400 540,1900" fill="none" stroke={lenguaS} strokeWidth={14} strokeLinecap="round" />
      {Array.from({ length: 60 }).map((_, i) => {
        const x = 140 + rnd(i) * 800, y = 1040 + rnd(i + 7) * 820;
        const dentro = Math.abs(x - 540) < 420 * Math.min(1, (y - 960) / 360);
        return dentro ? <circle key={i} cx={x} cy={y} r={6 + rnd(i + 3) * 5} fill={lenguaS} opacity={0.6} /> : null;
      })}
      {/* grietas de sequedad */}
      {seca > 0.05 && [[300, 1300], [700, 1250], [520, 1550], [400, 1700], [760, 1620]].map(([x, y], i) => (
        <path key={i} d={`M${x},${y} l30,26 l-12,30 l34,24 M${x + 30},${y + 26} l40,-10`} fill="none" stroke="#7a4a3a" strokeWidth={6} strokeLinecap="round" opacity={seca} />
      ))}
      {/* capa blanca (lengua saburral): más espesa atrás */}
      {saburra > 0 && Array.from({ length: 46 }).map((_, i) => {
        const y = 1000 + Math.pow(rnd(i + 11), 1.6) * 760, an = 400 * Math.min(1, (y - 960) / 300);
        const x = 540 + (rnd(i + 4) - 0.5) * 2 * an * 0.85;
        return <ellipse key={'s' + i} cx={x} cy={y} rx={40 + rnd(i) * 50} ry={18 + rnd(i + 2) * 20} fill="#f6f2ea" opacity={saburra * (0.95 - (y - 1000) / 1100)} transform={`rotate(${rnd(i + 9) * 60 - 30},${x},${y})`} />;
      })}
      {children}
      {/* dientes de abajo (adelante) */}
      <path d="M-200,1960 Q540,1700 1280,1960 L1280,2300 L-200,2300 Z" fill="#d85a72" {...P} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -40 + i * 145, y = 1830 - Math.sin((i / 8) * Math.PI) * 80;
        return <path key={i} d={`M${x - 58},${y + 40} L${x + 58},${y + 40} L${x + 52},${y - 70} Q${x},${y - 94} ${x - 52},${y - 70} Z`} fill="#f8f6ee" {...P} />;
      })}
      {dientesBrillan > 0 && [[160, 730], [450, 660], [760, 690], [300, 1760], [800, 1760]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x},${y}) scale(${0.8 + 0.3 * Math.sin(f / 5 + i)})`} opacity={dientesBrillan} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff" />
      ))}
      <rect x={-400} y={-300} width={1880} height={2600} fill="#0a0820" opacity={noche * 0.45} />
    </g>
  );
};

/** Saliva bombera: gotita azul con casco, manguera y chorro. chorro 0-1; tose = la manguera escupe gotitas */
const Bombera: React.FC<{ x: number; y: number; s?: number; chorro?: number; dormida?: boolean; dir?: number }> = ({ x, y, s = 1, chorro = 1, dormida = false, dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {chorro > 0.02 && (
        <g>
          {Array.from({ length: 7 }).map((_, k) => {
            const p = ((f * 3 + k * 14) % 100) / 100;
            return <path key={k} d={`M${120 + p * 600},${-40 + Math.sin(p * 6 + f / 3) * 20 * chorro} q60,-30 120,0`} fill="none" stroke="#9fe4ff" strokeWidth={30 * chorro} strokeLinecap="round" opacity={0.85} />;
          })}
          <path d={`M120,-40 Q420,${-80 - 40 * chorro} ${120 + 620 * chorro},${40 + 60 * (1 - chorro)}`} fill="none" stroke="#6ec8ff" strokeWidth={44 * chorro} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      <path d="M-60,40 C-160,80 -200,200 -340,220" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M-60,40 C-160,80 -200,200 -340,220" fill="none" stroke="#e85a4a" strokeWidth={20} strokeLinecap="round" />
      <path d="M0,-120 C60,-50 90,0 90,40 A90,90 0 0 1 -90,40 C-90,0 -60,-50 0,-120 Z" fill="#6ec8ff" {...P} />
      <ellipse cx={-30} cy={-30} rx={20} ry={12} fill="#fff" opacity={0.5} />
      <Ojitos y={30} sep={28} r={18} tipo={dormida ? 'cerrados' : 'feliz'} piel="#6ec8ff" />
      <Boquita y={66} tipo={dormida ? 'o' : 'sonrisa'} w={16} />
      <g transform="translate(0,-96)">
        <path d="M-70,10 Q-70,-56 0,-56 Q70,-56 70,10 Z" fill="#e8453a" {...P} />
        <rect x={-92} y={4} width={184} height={20} rx={10} fill="#c8352a" {...P} strokeWidth={4} />
        <circle cx={0} cy={-26} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
      </g>
      <rect x={40} y={-60} width={90} height={34} rx={10} fill="#c0c4d0" {...P} strokeWidth={4} />
      {dormida && <Zzz x={60} y={-120} s={0.8} />}
    </g>
  );
};

/** Huevo podrido con ojos en espiral */
const Huevo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 5) * 10})`}>
      <path d="M0,-130 C80,-130 110,0 110,40 C110,110 60,140 0,140 C-60,140 -110,110 -110,40 C-110,0 -80,-130 0,-130 Z" fill="#d8e0b0" {...P} />
      <path d="M-100,-10 L-60,-40 L-20,0 L20,-44 L60,-4 L100,-36" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[[-60, 60], [40, 90], [70, 20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={12} fill="#a8b870" />)}
      {[-34, 34].map((ex) => (
        <g key={ex} transform={`translate(${ex},40) rotate(${f * 12})`}>
          <circle r={22} fill="#fff" {...P} strokeWidth={4} />
          <path d="M0,0 m-10,0 a10,10 0 1,0 20,0 a6,6 0 1,0 -12,0" fill="none" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <path d="M-24,96 Q0,80 24,96" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {[-60, 0, 60].map((dx, i) => <path key={i} d={`M${dx},-150 q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke="#a8c030" strokeWidth={8} strokeLinecap="round" transform={`translate(0,${-((f * 2 + i * 15) % 30)})`} />)}
    </g>
  );
};

/** Cepillo de dientes con ojitos; estira = 0-1 se alarga y se esfuerza */
const Cepillo: React.FC<{ x: number; y: number; s?: number; r?: number; estira?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo'; espuma?: number }> = ({ x, y, s = 1, r = 0, estira = 0, ojos = 'normal', espuma = 0 }) => {
  const f = useCurrentFrame();
  const L = 420 + estira * 160;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-L / 2} y={-34} width={L} height={68} rx={34} fill="#3f7fe0" {...P} />
      <rect x={-L / 2 + 30} y={-22} width={L * 0.5} height={16} rx={8} fill="#fff" opacity={0.3} />
      <rect x={L / 2 - 20} y={-30} width={150} height={60} rx={18} fill="#e8eef8" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={L / 2 - 6 + i * 15} y={-96} width={11} height={70} rx={5} fill={i % 2 ? '#ffffff' : '#9fe4ff'} {...P} strokeWidth={3} />)}
      {espuma > 0 && [[L / 2 + 40, -110, 26], [L / 2 + 90, -120, 20], [L / 2 + 130, -100, 24], [L / 2 + 60, -140, 16]].map(([cx, cy, rr], i) => (
        <circle key={i} cx={cx + Math.sin(f / 3 + i) * 6} cy={cy} r={rr * espuma} fill="#fff" {...P} strokeWidth={3} />
      ))}
      <Ojitos x={-L / 4} y={0} sep={26} r={18} tipo={ojos} piel="#3f7fe0" />
      {estira > 0.3 && [0, 1, 2].map((k) => <path key={k} d={`M${-L / 2 - 30 - k * 24},${-20 + k * 20} l-30,0`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
    </g>
  );
};

/** Baño de noche: azulejos, espejo, lavabo con llave, vaso con cepillos y ventana con luna */
const Baño: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#24425a" />
    {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 16 }).map((_, c) => (
      <rect key={r + '-' + c} x={-400 + c * 120 + (r % 2) * 60} y={-300 + r * 120} width={116} height={116} rx={6} fill={(r + c) % 3 ? '#2c4e68' : '#305672'} />
    )))}
    <Ventana x={780} y={430} w={200} h={220} hora={2} cortina="#3f8f8a" />
    <rect x={180} y={450} width={460} height={560} rx={30} fill="#c8a060" {...P} />
    <rect x={204} y={474} width={412} height={512} rx={20} fill="#9fd0e8" {...P} strokeWidth={4} />
    <path d="M240,520 L330,520 L250,620 Z" fill="#fff" opacity={0.35} />
    {children}
    {/* lavabo */}
    <path d="M60,1380 L1020,1380 L960,1520 Q540,1600 120,1520 Z" fill="#f4f6f8" {...P} />
    <ellipse cx={540} cy={1400} rx={300} ry={40} fill="#cfd8e0" {...P} strokeWidth={4} />
    <rect x={520} y={1300} width={40} height={90} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
    <path d="M540,1310 L540,1270 L640,1270 L640,1300" fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" />
    <path d="M540,1310 L540,1270 L640,1270 L640,1300" fill="none" stroke="#c8ccd8" strokeWidth={18} strokeLinecap="round" />
    <rect x={820} y={1270} width={90} height={110} rx={14} fill="#7ed957" {...P} strokeWidth={5} />
    {[840, 870].map((x, i) => <rect key={x} x={x} y={1170} width={16} height={120} rx={8} fill={['#ff5aa0', '#ffd23f'][i]} {...P} strokeWidth={3} />)}
    <rect x={150} y={1310} width={130} height={56} rx={14} fill="#f4f6f8" {...P} strokeWidth={4} transform="rotate(-8,215,1338)" />
    <rect x={260} y={1316} width={30} height={40} rx={6} fill="#3f7fe0" {...P} strokeWidth={3} transform="rotate(-8,275,1336)" />
    <rect x={-400} y={1520} width={1880} height={800} fill="#1b3044" />
  </g>
);

/** Cobija sobre la cama (cubre de y en adelante) */
const Cobija: React.FC<{ y?: number; c?: string }> = ({ y = 1240, c = '#3f6fae' }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={`M90,${y + 30} Q300,${y - 30 + Math.sin(f / 20) * 6} 540,${y} Q780,${y - 30} 990,${y + 30} L1010,1820 L70,1820 Z`} fill={c} {...P} />
      <path d={`M90,${y + 30} Q300,${y - 30} 540,${y} Q780,${y - 30} 990,${y + 30} L990,${y + 90} Q540,${y + 50} 90,${y + 90} Z`} fill="#f4f1ea" {...P} strokeWidth={5} />
      {[300, 540, 780].map((x) => <path key={x} d={`M${x},${y + 140} q-20,120 10,260`} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={14} strokeLinecap="round" />)}
    </g>
  );
};


/** Capa del vampiro (detrás de la Persona): cuello alto y vuelo rojo/negro */
const Capa: React.FC<{ x: number; y: number; s: number; abre?: number }> = ({ x, y, s, abre = 0 }) => {
  const f = useCurrentFrame();
  const w = 260 + abre * 160 + Math.sin(f / 6) * 10;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M-150,0 Q${-w},300 ${-w - 20},560 L${w + 20},560 Q${w},300 150,0 Z`} fill="#1d1416" {...P} />
      <path d={`M-130,30 Q${-w + 40},300 ${-w + 20},540 L${w - 20},540 Q${w - 40},300 130,30 Z`} fill="#b0202e" />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 60},-40 L${sg * 210},-250 L${sg * 190},-60 Z`} fill="#b0202e" {...P} />)}
    </g>
  );
};
/** Colmillos sobre la boca de una Persona en (x,y) escala s */
const Colmillos: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y - 200 * s}) scale(${s})`}>{[-1, 1].map((sg) => <path key={sg} d={`M${sg * 22 - 9},${92} L${sg * 22 + 9},${92} L${sg * 22},${118} Z`} fill="#fff" {...P} strokeWidth={3} />)}</g>
);
/** Murciélago aleteando */
const Murcielago: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 2 + seed) * 30;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-1, 1].map((sg) => <path key={sg} transform={`rotate(${sg * a})`} d={`M0,0 Q${sg * 50},-50 ${sg * 110},-20 Q${sg * 90},0 ${sg * 80},20 Q${sg * 60},5 ${sg * 50},25 Q${sg * 30},10 0,20 Z`} fill="#2a1a3a" {...P} strokeWidth={4} />)}
      <ellipse rx={26} ry={30} fill="#2a1a3a" {...P} strokeWidth={4} />
      {[-1, 1].map((sg) => <path key={'o' + sg} d={`M${sg * 10},-24 L${sg * 20},-46 L${sg * 24},-20 Z`} fill="#2a1a3a" {...P} strokeWidth={3} />)}
      {[-1, 1].map((sg) => <circle key={'e' + sg} cx={sg * 9} cy={-6} r={5} fill="#ffd23f" />)}
    </g>
  );
};
/** Pared con ventana (hueco) para ver al vampiro desde fuera */
const MuroVentana: React.FC = () => (
  <g>
    <path d="M-400,-300 H1480 V2300 H-400 Z M230,520 H850 V1300 H230 Z" fill="#2a3a66" fillRule="evenodd" />
    <path d="M230,520 H850 V1300 H230 Z" fill="none" stroke="#c8a060" strokeWidth={40} />
    <path d="M230,520 H850 V1300 H230 Z" fill="none" stroke={INK} strokeWidth={SW} />
    <path d="M190,1300 H890 V1350 H190 Z" fill="#c8a060" {...P} />
    {[-1, 1].map((sg) => <path key={sg} d={sg < 0 ? 'M150,480 Q260,900 170,1380 L100,1380 L100,480 Z' : 'M930,480 Q820,900 910,1380 L980,1380 L980,480 Z'} fill="#3f8f8a" {...P} />)}
  </g>
);
/** Cama con Diego (y opcionalmente Ximena a su lado) */
const EnCama: React.FC<{ cabeza: any; brazoI?: any; brazoD?: any; inclina?: number; cabezaDy?: number; x?: number; xime?: React.ReactNode; hora?: number; mov?: any; children?: React.ReactNode }> =
  ({ cabeza, brazoI, brazoD, inclina = 0, cabezaDy = 0, x = 540, xime, hora = 1, mov, children }) => (
  <Recamara hora={hora}>
    {xime}
    <Persona r={DIEGO} x={x} y={1060} s={0.95} cabeza={cabeza} inclina={inclina} cabezaDy={cabezaDy} mov={mov}
      brazoI={brazoI ?? { e: [-250, 220], m: [-170, 300] }} brazoD={brazoD ?? { e: [250, 220], m: [170, 300] }} />
    <Cobija />
    {children}
  </Recamara>
);
/** Papilas filiformes en corte: la "alfombra" de la lengua */
const Alfombra: React.FC<{ blanca?: number; restos?: number; celulas?: number; bacts?: number; huespedes?: number }> = ({ blanca = 1, restos = 0, celulas = 0, bacts = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M-200,1240 Q540,1200 1280,1240 L1280,2100 L-200,2100 Z" fill="#e8607a" {...P} />
      <path d="M-200,1420 Q540,1390 1280,1420 L1280,2100 L-200,2100 Z" fill="#c84060" />
      <path d="M-200,1600 Q540,1580 1280,1600 L1280,2100 L-200,2100 Z" fill="#a8304e" />
      {Array.from({ length: 22 }).map((_, i) => { const x = -120 + i * 60, y = 1470 + (i % 3) * 50; return <ellipse key={'c' + i} cx={x} cy={y} rx={22} ry={14} fill="#f07a8e" opacity={0.6} />; })}
      {Array.from({ length: 15 }).map((_, i) => {
        const x = -60 + i * 86, h = 260 + rnd(i) * 70, sw = Math.sin(f / 20 + i) * 8;
        const tip = `M${x - 34},1250 Q${x - 30},${1250 - h * 0.6} ${x + sw - 6},${1250 - h} Q${x + sw + 10},${1250 - h - 10} ${x + sw + 12},${1250 - h + 20} Q${x + 30},${1250 - h * 0.5} ${x + 34},1250 Z`;
        return (
          <g key={i}>
            <path d={tip} fill="#f48a9c" {...P} />
            <path d={`M${x - 22},${1250 - h * 0.55} Q${x - 10},${1250 - h} ${x + sw - 6},${1250 - h} Q${x + sw + 12},${1250 - h - 6} ${x + sw + 12},${1250 - h + 20} Q${x + 24},${1250 - h * 0.6} ${x + 22},${1250 - h * 0.5} Q${x},${1250 - h * 0.42} ${x - 22},${1250 - h * 0.55} Z`} fill="#f6f2ea" opacity={blanca} />
            <path d={`M${x - 18},1230 Q${x - 16},${1250 - h * 0.5} ${x - 4},${1250 - h * 0.8}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            {i % 4 === 1 && <g transform={`translate(${x},${1250 - h * 0.3}) scale(0.55)`}><Ojitos sep={20} r={12} tipo="normal" piel="#f48a9c" /><Boquita y={22} tipo="sonrisa" w={12} /></g>}
          </g>
        );
      })}
      {/* restos de comida que caen entre las papilas */}
      {restos > 0 && Array.from({ length: 9 }).map((_, i) => {
        const x = -10 + i * 120 + 40, yf = 1180 - (i % 3) * 60, p = Math.min(1, restos * 1.4 - i * 0.05);
        return p > 0 ? <g key={'r' + i} transform={`translate(${x},${ip(p, [0, 1], [500, yf])}) rotate(${i * 40 + f * 2})`}><rect x={-22} y={-16} width={44} height={32} rx={8} fill={['#e8c27a', '#8bc34a', '#c2703d', '#ffcf4a'][i % 4]} {...P} strokeWidth={4} /></g> : null;
      })}
      {/* células muertas: escamas grises con ojitos cerrados */}
      {celulas > 0 && Array.from({ length: 7 }).map((_, i) => {
        const x = 20 + i * 150, y = 1100 - (i % 2) * 90 + Math.sin(f / 15 + i) * 6, s = pop(celulas * 30, i * 3) * 0.9;
        return <g key={'m' + i} transform={`translate(${x},${y}) scale(${s}) rotate(${i * 25 - 40})`}>
          <path d="M-46,-10 L-20,-34 L26,-30 L48,0 L30,30 L-24,32 Z" fill="#c8c4c0" {...P} strokeWidth={4} />
          <circle cx={4} cy={0} r={10} fill="#9a948e" /><path d="M-22,-8 q6,5 12,0 M10,-8 q6,5 12,0" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        </g>;
      })}
      {bacts > 0 && Array.from({ length: 10 }).map((_, i) => (
        <Bacteria key={'b' + i} x={40 + i * 110} y={1060 - (i % 3) * 110} s={0.42 * pop(bacts * 40, i * 2)} c={COLS[i % 5]} baila={0.5} seed={i} ojos="feliz" boca="grande" />
      ))}
    </g>
  );
};
/** Molécula de H2S: azufre amarillo y dos hidrógenos */
const H2S: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 10) * 12})`}>
      {[-1, 1].map((sg) => <line key={sg} x1={0} y1={0} x2={sg * 70} y2={50} stroke={INK} strokeWidth={10} />)}
      <circle r={56} fill="#ffd23f" {...P} /><ellipse cx={-18} cy={-20} rx={18} ry={10} fill="#fff" opacity={0.6} />
      {[-1, 1].map((sg) => <g key={'h' + sg}><circle cx={sg * 76} cy={56} r={30} fill="#f4f4f6" {...P} /><ellipse cx={sg * 76 - 8} cy={46} rx={9} ry={5} fill="#fff" /></g>)}
      <Ojitos y={-4} sep={20} r={12} tipo="feliz" piel="#ffd23f" /><Boquita y={22} tipo="grande" w={14} />
    </g>
  );
};
/** Raspador lingual (U de plástico con mango) */
const Raspador: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70,0 Q-70,-120 0,-120 Q70,-120 70,0" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M-70,0 Q-70,-120 0,-120 Q70,-120 70,0" fill="none" stroke="#5ad8a0" strokeWidth={22} strokeLinecap="round" />
    {[-1, 1].map((sg) => <rect key={sg} x={sg * 70 - 16} y={-4} width={32} height={150} rx={14} fill="#3ab880" {...P} strokeWidth={5} />)}
    <path d="M-40,-96 Q0,-110 40,-96" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
  </g>
);
/** Tarjeta de factor de riesgo con flecha roja "empeora" */
const Tarjeta: React.FC<{ x: number; y: number; s: number; flecha: number; children: React.ReactNode }> = ({ x, y, s, flecha, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-150} y={-150} width={300} height={300} rx={40} fill="#fff7ea" {...P} strokeWidth={8} />
      <rect x={-150} y={-150} width={300} height={300} rx={40} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} transform="translate(-6,-6) scale(0.96)" />
      {children}
      {flecha > 0 && <g transform={`translate(120,-130) scale(${flecha}) translate(0,${-Math.abs(Math.sin(f / 5)) * 10})`}>
        <circle r={46} fill="#e8323c" {...P} /><path d="M0,-26 L22,4 L8,4 L8,26 L-8,26 L-8,4 L-22,4 Z" fill="#fff" />
      </g>}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Te despiertas con la lengua blanca y un aliento capaz de espantar hasta a un vampiro?
  const f = useCurrentFrame();
  if (f < 100) {
    const est = f < 40;
    const s = 0.95;
    const z = ip(f, [0, 30, 45], [1.0, 1.0, 1.9]);
    const gas = lin(f, [62, 92], [0, 1]);
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 30, 45], [1000, 1000, 870])} s={z}>
          <EnCama hora={0.2} cabeza={{ boca: 'bostezo', cejas: est ? 'cansado' : 'arriba', parpado: est ? 0.6 : 0, mira: [0, 0.3] }}
            {...(est ? pose('celebra', 0) : {})} mov={est ? rebote(f, 0.3, 0.3) : undefined}>
            {/* lengua blanca dentro del bostezo */}
            <ellipse cx={540} cy={1060 - 200 * s + 124 * s} rx={22} ry={10} fill="#f4efe6" stroke={INK} strokeWidth={3} />
            {f > 40 && f < 70 && <Impacto x={540} y={980} t={f - 40} r={110} c="#ffffff" />}
            {gas > 0 && <Gas x={560 + gas * 260} y={980 - gas * 180} s={0.4 + gas * 0.7} c="#b8d83a" />}
          </EnCama>
        </Cam>
      </Stage>
    );
  }
  const g = f - 100;
  const m = susto(g, 16);
  const huye = lin(g, [28, 54], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <circle cx={700} cy={680} r={90} fill="#fff6c8" opacity={0.9} />
      <g transform={`translate(${huye * 500},${-huye * 700}) rotate(${huye * 30},540,1150)`}>
        <Capa x={540} y={1150 - 0} s={0.8} abre={g > 16 ? 1 : 0} />
        <Persona r={VAMP} x={540} y={1150} s={0.8} mov={m} cabeza={g < 16 ? { boca: 'sonrisa', cejas: 'picaro', mira: [-0.6, 0.3] } : { boca: 'abierta', cejas: 'arriba', sudor: 1, mira: [-0.8, 0] }}
          {...pose(g < 16 ? 'reposo' : 'encoge', g)} />
        {g < 16 && <Colmillos x={540} y={1150} s={0.8} />}
      </g>
      {huye > 0.2 && [0, 1, 2].map((k) => <Murcielago key={k} x={500 + k * 120 + huye * 400} y={900 - k * 80 - huye * 500} s={0.8} seed={k} />)}
      <MuroVentana />
      <Gas x={ip(g, [0, 20], [-100, 330])} y={ip(g, [0, 20], [1250, 1050])} s={1.1} c="#b8d83a" />
    </Stage>
  );
};

const P2: React.FC = () => { // No significa necesariamente que no te laves bien los dientes.
  const f = useCurrentFrame();
  const cep = Math.sin(f / 1.6) * 26;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 100], [1000, 930])} s={ip(f, [0, 100], [1.0, 1.15])}>
        <Baño>
          <Persona r={DIEGO} x={540} y={1120} s={0.95} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }}
            brazoD={{ e: [250, 160], m: [70 + cep * 0.6, -60], mano: 'puño', rot: -20 }} brazoI={{ e: [-250, 220], m: [-170, 300] }} />
          {[[460, 1040], [610, 1030], [520, 1070], [580, 1080]].map(([x, y], i) => <circle key={i} cx={x + Math.sin(f / 3 + i) * 6} cy={y} r={16 + (i % 2) * 6} fill="#fff" {...P} strokeWidth={3} />)}
        </Baño>
        <Cepillo x={490 + cep} y={1035} s={0.45} r={180} espuma={0.8} ojos="feliz" />
        {f > 45 && <Palomita x={860} y={700} s={pop(f, 45)} />}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // El problema puede estar en lo que ocurre dentro de tu boca mientras duermes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60, 128], [980, 950, 870])} s={ip(f, [0, 60, 128], [1.0, 1.1, 3.4])}>
        <EnCama hora={2} inclina={-8} cabezaDy={30} cabeza={{ boca: 'bostezo', dormido: true }} mov={rebote(f, 0.15, 0.25)}>
          <Zzz x={640} y={700} s={1} />
        </EnCama>
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#1a0408" opacity={lin(f, [100, 128], [0, 0.9])} />
    </Stage>
  );
};

const P4: React.FC = () => { // Esa capa blanca se llama lengua saburral.
  const f = useCurrentFrame();
  const sab = lin(f, [6, 40], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 90], [1250, 1220])} s={ip(f, [0, 90], [1.25, 0.95])}>
        <Boca saburra={sab} seca={0.3} />
      </Cam>
      <Callout x={560} y={1180} tx={430} ty={990} t="Lengua saburral" o={lin(f, [44, 54], [0, 1])} s={1.3} />
    </Stage>
  );
};

const P5: React.FC = () => { // papilas… alfombra… restos de comida, células muertas y bacterias.
  const f = useCurrentFrame();
  const s = ip(f, [0, 250], [0.95, 1.12]);
  const sc = (x: number, y: number): [number, number] => [540 + (x - 540) * s, 960 + (y - 1150) * s];
  const [a1, b1] = sc(490, 1060), [a2, b2] = sc(400, 1150), [a3, b3] = sc(620, 1010), [a4, b4] = sc(700, 1060);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1150} s={s}>
        <Alfombra blanca={1} restos={lin(f, [148, 175], [0, 1])} celulas={lin(f, [184, 205], [0, 1])} bacts={lin(f, [216, 240], [0, 1])} />
      </Cam>
      <Callout x={a1} y={b1 - 40} tx={250} ty={520} t="Papilas" o={lin(f, [55, 65], [0, 1])} s={1.25} />
      {f > 100 && f < 150 && <g transform={`translate(780,600) scale(${pop(f, 100)})`}>
        <rect x={-130} y={-60} width={260} height={120} rx={14} fill="#c8403a" {...P} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-120 + i * 22} y1={60} x2={-120 + i * 22} y2={80} stroke="#c8403a" strokeWidth={8} />)}
        <rect x={-100} y={-34} width={200} height={68} rx={8} fill="none" stroke="#ffd23f" strokeWidth={6} />
      </g>}
      <Callout x={a2} y={b2} tx={430} ty={640} t="Restos de comida" o={lin(f, [150, 160], [0, 1])} s={1.05} />
      <Callout x={a3} y={b3} tx={690} ty={760} t="Células muertas" o={lin(f, [186, 196], [0, 1])} s={1.0} />
      <Callout x={a4} y={b4} tx={820} ty={560} t="Bacterias" o={lin(f, [218, 228], [0, 1])} s={1.05} />
      <Escala texto="0.5 mm" o={lin(f, [0, 12], [0, 1])} />
    </LaminaDoc>
  );
};

const P6: React.FC = () => { // Básicamente, un hotel con millones de huéspedes que nadie invitó.
  const f = useCurrentFrame();
  const parp = Math.floor(f / 8) % 2;
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={ip(f, [0, 117], [1150, 1100])} s={ip(f, [0, 117], [1.05, 0.95])}>
        <Alfombra blanca={1} restos={1} celulas={1} bacts={0} />
        {/* letrero de hotel con estrellas y H */}
        <g transform={`translate(540,800) scale(${pop(f, 2)})`}>
          <line x1={-160} y1={110} x2={-160} y2={260} stroke={INK} strokeWidth={14} /><line x1={160} y1={110} x2={160} y2={260} stroke={INK} strokeWidth={14} />
          <rect x={-240} y={-120} width={480} height={240} rx={30} fill="#2a1a4a" {...P} strokeWidth={8} />
          <text x={0} y={30} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={130} fill={parp ? '#ff5aa0' : '#ff9ad0'} stroke={INK} strokeWidth={6} paintOrder="stroke">H</text>
          {Array.from({ length: 5 }).map((_, i) => <path key={i} transform={`translate(${-150 + i * 75},85) scale(0.9)`} d="M0,-20 L6,-6 L21,-6 L9,3 L13,18 L0,9 L-13,18 L-9,3 L-21,-6 L-6,-6 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 14 }).map((_, i) => <circle key={'f' + i} cx={-230 + (i % 7) * 76} cy={i < 7 ? -112 : 112} r={7} fill={(i + Math.floor(f / 4)) % 2 ? '#ffd23f' : '#fff6c8'} />)}
        </g>
        {/* huéspedes con maleta haciendo fila */}
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 1250 - ((f * 6 + i * 150) % 1500);
          return (
            <g key={i}>
              <Bacteria x={x} y={1010 - (i % 2) * 30} s={0.5} c={COLS[i % 5]} baila={0.6} seed={i} ojos="feliz" boca="grande" gorro={i % 3 === 0} />
              <g transform={`translate(${x + 40},${1050 - (i % 2) * 30})`}><rect x={-24} y={-20} width={48} height={40} rx={8} fill={['#c2703d', '#3f7fe0', '#e8323c'][i % 3]} {...P} strokeWidth={4} /><path d="M-10,-20 L-10,-30 L10,-30 L10,-20" fill="none" stroke={INK} strokeWidth={4} /></g>
            </g>
          );
        })}
      </Cam>
    </LaminaDoc>
  );
};

const P7: React.FC = () => { // Durante el día, la saliva ayuda a limpiar todo ese desastre.
  const f = useCurrentFrame();
  const arrastre = ip(f, [30, 105], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 107], [470, 600])} cy={1250} s={0.95}>
        <Boca saburra={1 - arrastre * 0.7}>
          <ellipse cx={540} cy={1300} rx={520} ry={420} fill="#fff6c0" opacity={0.12} />
          <Bombera x={210} y={1340} s={0.9} chorro={lin(f, [6, 20], [0, 1])} />
          {[[560, 1240], [720, 1360], [640, 1480]].map(([x, y], i) => (
            <Bacteria key={i} x={x + arrastre * (700 + i * 80)} y={y - arrastre * 120} c={COLS[i]} s={0.75} ojos="susto" boca="o" seed={i} />
          ))}
          {[[620, 1300], [800, 1270], [700, 1430], [880, 1400]].map(([x, y], i) => (
            <g key={'c' + i} transform={`translate(${x + arrastre * (760 + i * 60)},${y - arrastre * 100}) rotate(${f * 6 + i * 40})`}>
              <rect x={-18} y={-14} width={36} height={28} rx={8} fill={['#e8c27a', '#8bc34a', '#c2703d', '#ffcf4a'][i]} {...P} strokeWidth={4} />
            </g>
          ))}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Pero cuando duermes, produces mucha menos saliva, la boca se seca
  const f = useCurrentFrame();
  const chorro = ip(f, [20, 60], [1, 0]);
  const seca = ip(f, [90, 120], [0, 1]);
  const tw = lin(f, [92, 127], [-200, 1300]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 127], [1250, 1300])} s={ip(f, [0, 127], [0.95, 1.05])}>
        <Boca seca={seca} noche={0.8} saburra={0.6}>
          <Bombera x={240} y={1360} s={0.9} chorro={chorro * (f > 30 ? 0.3 + 0.7 * Math.abs(Math.sin(f / 2)) : 1)} dormida={f > 60} />
          {seca > 0.3 && (
            <g transform={`translate(${tw},${1500 - Math.abs(Math.sin(f / 4)) * 50}) rotate(${f * 14})`}>
              <circle r={56} fill="none" stroke="#b08a50" strokeWidth={8} />
              {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0,0 L${Math.cos(i) * 56},${Math.sin(i) * 56} M${Math.cos(i + 0.5) * 30},${Math.sin(i + 0.5) * 30} L${Math.cos(i + 2) * 50},${Math.sin(i + 2) * 50}`} stroke="#b08a50" strokeWidth={5} />)}
            </g>
          )}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // y las bacterias aprovechan para organizar su propia fiesta nocturna.
  const f = useCurrentFrame();
  const luces = ['#ff5aa0', '#ffd23f', '#6ec8ff', '#7ed957'];
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 128], [1100, 1180])} s={ip(f, [0, 128], [1.15, 1.0])} r={Math.sin(f / 10) * 1.5}>
        <Boca seca={0.6} noche={0.6} saburra={0.8}>
          <g transform={`translate(540,${1040}) rotate(${Math.sin(f / 9) * 8})`}>
            <line x1={0} y1={-60} x2={0} y2={0} stroke={INK} strokeWidth={5} />
            <circle cy={50} r={56} fill="#c8ccd8" {...P} />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-40 + (i % 4) * 22} y={14 + Math.floor(i / 4) * 24} width={16} height={18} fill={luces[(i + Math.floor(f / 4)) % 4]} opacity={0.8} />)}
          </g>
          {Array.from({ length: 6 }).map((_, i) => <path key={'l' + i} d={`M540,1090 L${100 + i * 180},1900 L${180 + i * 180},1900 Z`} fill={luces[(i + Math.floor(f / 6)) % 4]} opacity={0.12} />)}
          {[[300, 1150], [460, 1080], [640, 1090], [790, 1170], [380, 1300], [560, 1260], [720, 1320]].map(([x, y], i) => (
            <Bacteria key={i} x={x} y={y} c={COLS[i % 5]} s={0.8 * pop(f, i * 3)} gorro baila={1} seed={i} ojos={i % 3 ? 'feliz' : 'normal'} boca="grande" />
          ))}
          {Array.from({ length: 30 }).map((_, i) => {
            const y = 800 + ((f * (3 + rnd(i) * 3) + rnd(i + 2) * 900) % 900);
            return <rect key={'k' + i} x={140 + rnd(i + 5) * 800} y={y} width={14} height={8} fill={luces[i % 4]} transform={`rotate(${f * 8 + i * 30},${140 + rnd(i + 5) * 800},${y})`} />;
          })}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // ¿Y de dónde sale ese olor horrible?
  const f = useCurrentFrame();
  const huele = ip(f, [0, 20], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={900} s={ip(f, [0, 71], [1.15, 1.3])}>
        <EnCama hora={0.3} cabeza={{ boca: f < 30 ? 'o' : 'ondulada', cejas: 'preocupado', mira: [0, 0.6], sudor: f > 30 ? 1 : 0 }}
          brazoD={{ e: [230, 150], m: [90 * huele + 170 * (1 - huele), -40 * huele + 300 * (1 - huele)], mano: 'abierta', rot: -50 }} mov={susto(f, 30)}>
          <Gas x={600} y={780} s={0.45} cara={false} c="#b8d83a" />
          {[0, 1, 2].map((k) => <text key={k} x={300 + k * 230} y={560 - Math.abs(Math.sin(f / 6 + k)) * 30} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={110}
            fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={lin(f, [k * 8, k * 8 + 8], [0, 1])}>?</text>)}
        </EnCama>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // bacterias descomponen los restos… gases de azufre… huevo podrido.
  const f = useCurrentFrame();
  const come = f < 105;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 255], [1250, 1050])} s={ip(f, [0, 110, 255], [1.25, 1.1, 0.95])}>
        <Boca seca={0.6} noche={0.6} saburra={0.7}>
          {[[330, 1250], [540, 1200], [750, 1260]].map(([x, y], i) => (
            <g key={i}>
              <Bacteria x={x} y={y} c={COLS[i]} s={0.95} ojos={come ? 'feliz' : 'cerrados'} boca={come ? 'grande' : 'o'} baila={come ? 0.3 : 0.1} seed={i} />
              {come && <rect x={x - 16 + 40} y={y + 10 - (f % 18)} width={30} height={22} rx={6} fill="#e8c27a" {...P} strokeWidth={4} opacity={1 - (f % 18) / 18} />}
            </g>
          ))}
          {!come && [[330, 1150], [540, 1100], [750, 1160]].map(([x, y], i) => {
            const p = lin(f - 105, [i * 8, i * 8 + 60], [0, 1]);
            return <Gas key={'g' + i} x={x + Math.sin(f / 7 + i) * 20} y={y - p * 380} s={0.4 + p * 0.7} o={p > 0 ? 1 : 0} c="#b8d83a" />;
          })}
        </Boca>
        {f > 112 && f < 215 && <H2S x={ip(f, [112, 130], [1300, 800])} y={720} s={pop(f, 112) * 1.1} />}
        {f > 212 && <Huevo x={ip(f, [212, 232], [1300, 820])} y={ip(f, [212, 232], [700, 760])} s={0.9} />}
      </Cam>
      {f > 120 && f < 212 && <Callout x={800} y={700} tx={560} ty={520} t="Gases de azufre" o={lin(f, [124, 134], [0, 1])} s={1.25} />}
    </Stage>
  );
};

const P12: React.FC = () => { // ¡Romántico despertar, sin duda!
  const f = useCurrentFrame();
  const gas = lin(f, [10, 30], [0, 1]);
  const cae = ip(f, [26, 46], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={600} cy={900} s={1.15}>
        <EnCama hora={0.2} x={400} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} {...pose('saluda', f)}
          xime={<g transform={`rotate(${cae * 18},800,1300)`}>
            <Persona r={XIME} x={790} y={1080} s={0.82} cabeza={f < 26 ? { boca: 'sonrisa', mira: [-1, 0] } : { boca: 'ondulada', dormido: true, cejas: 'preocupado' }}
              mov={susto(f, 24)} {...pose(f < 26 ? 'reposo' : 'encoge', f)} />
            {f > 30 && <g transform="translate(790,944)"><rect x={-30} y={-14} width={60} height={28} rx={8} fill="#ffd23f" {...P} strokeWidth={4} /><circle cx={0} cy={0} r={6} fill={INK} /></g>}
          </g>}>
          {gas > 0 && <Gas x={470 + gas * 260} y={840 - gas * 40} s={gas * 0.8} c="#b8d83a" />}
          {/* corazón que se rompe */}
          <g transform={`translate(600,600) scale(${pop(f, 2) * 0.9})`}>
            {[-1, 1].map((sg) => <path key={sg} transform={`translate(${sg * cae * 30},${cae * 40}) rotate(${sg * cae * 20})`} d={sg < 0 ? 'M0,60 C-80,0 -90,-60 -45,-70 C-20,-75 0,-55 0,-40 L-12,-10 L8,10 L-6,30 Z' : 'M0,60 C80,0 90,-60 45,-70 C20,-75 0,-55 0,-40 L-12,-10 L8,10 L-6,30 Z'} fill="#ff5a7a" {...P} />)}
          </g>
        </EnCama>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // gran parte de ese olor viene de la parte trasera de la lengua,
  const f = useCurrentFrame();
  const glow = lin(f, [80, 100], [0, 1]) * (0.7 + 0.3 * Math.sin(f / 4));
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 148], [1300, 1180])} s={ip(f, [0, 148], [0.9, 1.05])}>
        <Boca saburra={0.9} seca={0.3}>
          <defs><radialGradient id="zonaAtras"><stop offset="0" stopColor="#d8ff3a" stopOpacity={0.75} /><stop offset="1" stopColor="#d8ff3a" stopOpacity={0} /></radialGradient></defs>
          <ellipse cx={540} cy={1130} rx={360} ry={200} fill="url(#zonaAtras)" opacity={glow} />
          {glow > 0.2 && [-160, 0, 160].map((dx, i) => <path key={i} d={`M${540 + dx},1050 q-24,-40 0,-80 q24,-40 0,-80`} fill="none" stroke="#b8d83a" strokeWidth={14} strokeLinecap="round" transform={`translate(0,${-((f * 3 + i * 20) % 60)})`} opacity={glow} />)}
        </Boca>
      </Cam>
      <Callout x={540} y={1060} tx={720} ty={760} t="Parte trasera" o={lin(f, [92, 102], [0, 1])} s={1.3} />
    </Stage>
  );
};

const P14: React.FC = () => { // justo donde casi nunca llega el cepillo.
  const f = useCurrentFrame();
  const estira = Math.abs(Math.sin(f / 7));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 89], [0.95, 1.05])}>
        <Boca seca={0.5} noche={0.4} saburra={0.9}>
          {[[420, 1080], [600, 1060]].map(([x, y], i) => <Bacteria key={i} x={x} y={y} c={COLS[i]} s={0.75} ojos="feliz" boca="grande" baila={0.5} seed={i} />)}
          <Cepillo x={ip(f, [0, 20], [1500, 1000]) - estira * 60} y={1500} s={0.9} r={-160} estira={estira} ojos="enojo" />
        </Boca>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Dormir con la boca abierta, fumar y beber poca agua pueden empeorarlo.
  const f = useCurrentFrame();
  const fl = lin(f, [108, 118], [0, 1]);
  return (
    <Stage fondo="ciruela">
      <Tarjeta x={300} y={720} s={pop(f, 2) * 1.05} flecha={fl}>
        <g transform="translate(0,40) scale(0.5)"><CabezaPersona r={DIEGO} boca="bostezo" dormido /></g>
        <Zzz x={60} y={-90} s={0.5} />
      </Tarjeta>
      <Tarjeta x={780} y={720} s={pop(f, 53) * 1.05} flecha={fl}>
        <g transform="rotate(-20)">
          <rect x={-110} y={-18} width={170} height={36} rx={6} fill="#f4f4f6" {...P} strokeWidth={5} />
          <rect x={60} y={-18} width={50} height={36} rx={6} fill="#e8a04a" {...P} strokeWidth={5} />
          <circle cx={-112} cy={0} r={12} fill="#ff5a3a" />
          {[0, 1, 2].map((k) => <circle key={k} cx={-130 - k * 18} cy={-30 - ((f * 1.5 + k * 20) % 60)} r={12 + k * 4} fill="#c8c8d0" opacity={0.7} />)}
        </g>
      </Tarjeta>
      <Tarjeta x={540} y={1190} s={pop(f, 79) * 1.05} flecha={fl}>
        <path d="M-70,-100 L70,-100 L56,110 L-56,110 Z" fill="#dff4ff" fillOpacity={0.6} {...P} strokeWidth={6} />
        <path d="M-60,70 L60,70 L56,110 L-56,110 Z" fill="#6ec8ff" />
        <g transform="translate(0,-10) scale(0.9)"><Ojitos sep={22} r={13} tipo="normal" piel="#dff4ff" /><Boquita y={28} tipo="triste" w={14} /></g>
      </Tarjeta>
      <Gas x={540} y={1560} s={0.5 + fl * 0.5} c="#b8d83a" o={fl} />
    </Stage>
  );
};

const P16: React.FC = () => { // ¿La solución?
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={960} s={1.05}>
        <Baño>
          <Persona r={DIEGO} x={540} y={1120} s={0.95} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.3, -0.8] }} {...pose('piensa', f)} />
        </Baño>
        <g transform={`translate(720,520) scale(${pop(f, 4)})`}>
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 110} y1={Math.sin(i * 0.785) * 110} x2={Math.cos(i * 0.785) * 150} y2={Math.sin(i * 0.785) * 150} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />)}
          <circle r={80} fill="#ffe66a" {...P} /><rect x={-34} y={70} width={68} height={50} rx={10} fill="#c8ccd8" {...P} strokeWidth={5} />
          <ellipse cx={-26} cy={-30} rx={20} ry={12} fill="#fff" opacity={0.7} />
        </g>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // Limpia tu lengua suavemente de atrás hacia adelante, usa un raspador lingual
  const f = useCurrentFrame();
  const ciclo = (f % 26) / 26;
  const k = ciclo < 0.7 ? ciclo / 0.7 : 1 - (ciclo - 0.7) / 0.3; // atrás → adelante lento, regreso rápido
  const lenguaY = 1035;
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={ip(f, [0, 60, 148], [960, 940, 960])} s={ip(f, [0, 60, 148], [1.15, 1.6, 1.6])}>
        <Baño>
          <Persona r={DIEGO} x={540} y={1120} s={0.95} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [0, 0.7] }}
            brazoD={{ e: [250, 160], m: [80, -20 + k * 40], mano: 'puño', rot: -20 }} brazoI={{ e: [-250, 220], m: [-170, 300] }} />
        </Baño>
        {/* lengua afuera y raspador que va de atrás hacia adelante */}
        <path d={`M500,${lenguaY - 10} Q540,${lenguaY + 110} 580,${lenguaY - 10} Z`} fill="#f07a8a" {...P} strokeWidth={5} />
        <path d={`M512,${lenguaY} Q540,${lenguaY + 60 * k} 568,${lenguaY}`} fill="#f6f2ea" opacity={0.8 - ip(f, [0, 148], [0, 0.7])} />
        <Raspador x={540} y={lenguaY - 6 + k * 70} s={0.22} r={180} />
        {[0, 1, 2, 3].map((j) => {
          const p = ((f + j * 13) % 40) / 40;
          return <ellipse key={j} cx={540 + (j - 1.5) * 20} cy={lenguaY + 100 + p * 300} rx={8} ry={5} fill="#f6f2ea" opacity={1 - p} />;
        })}
        {f > 110 && [0, 1, 2].map((j) => {
          const p = ((f - 110 + j * 12) % 36) / 36;
          return <Bacteria key={'b' + j} x={600 + p * 300} y={1050 - p * 200 + p * p * 260} c={COLS[j]} s={0.3} ojos="susto" boca="o" seed={j} />;
        })}
        {/* flecha de dirección: de atrás hacia adelante */}
        <g opacity={lin(f, [20, 30], [0, 1])} transform="translate(660,1020)">
          <path d="M0,-50 L0,50" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><path d="M-22,28 L0,56 L22,28" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // y mantente hidratado.
  const f = useCurrentFrame();
  const bebe = ip(f, [0, 14], [0, 1]);
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={930} s={1.2}>
        <Baño>
          <Persona r={DIEGO} x={540} y={1120} s={0.95} cabeza={{ boca: f > 30 ? 'sonrisa' : 'plana', cejas: 'normal', parpado: f < 30 ? 0.4 : 0, mira: [0, -0.4] }} inclina={-10 * bebe}
            brazoD={{ e: [240, 160], m: [90, -60], mano: 'puño', rot: -30 }} brazoI={{ e: [-250, 220], m: [-170, 300] }} mov={f > 32 ? salto(f, 36, 60, 16) : undefined} />
          <g transform={`translate(${600},${820}) rotate(${-40 * bebe})`}>
            <rect x={-36} y={-130} width={72} height={170} rx={18} fill="#bfe6ff" fillOpacity={0.6} {...P} strokeWidth={5} />
            <rect x={-30} y={-130 + 160 * (f / 51)} width={60} height={Math.max(0, 160 - 160 * (f / 51))} rx={12} fill="#3fa8f0" opacity={0.7} />
            <rect x={-20} y={-160} width={40} height={30} rx={6} fill="#3f7fe0" {...P} strokeWidth={4} />
          </g>
        </Baño>
        {f > 30 && [0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${380 + i * 110},${760 - (i % 2) * 60}) scale(${0.6 + 0.3 * Math.sin(f / 4 + i)})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff" />)}
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // Porque una cosa es despertar con sueño… y otra despertar con aliento de dragón. (+ remate)
  const f = useCurrentFrame();
  if (f < 84) {
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={540} cy={940} s={1.1}>
          <EnCama hora={0.2} cabeza={{ boca: 'bostezo', cejas: 'cansado', parpado: 0.7 }} {...pose('celebra', f * 0.3)} mov={rebote(f, 0.25, 0.3)}>
            <Zzz x={680} y={680} s={0.9} />
          </EnCama>
        </Cam>
      </Stage>
    );
  }
  const g = f - 84;
  const fuego = lin(g, [52, 62], [0, 1]) * (1 - lin(g, [110, 125], [0, 1]));
  const culpa = g > 120;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(g, [0, 60, 150], [540, 600, 470])} cy={ip(g, [0, 150], [930, 880])} s={ip(g, [0, 60, 120, 150], [1.0, 1.05, 1.05, 1.4])}>
        <EnCama hora={0.2} x={400}
          cabeza={culpa ? { boca: 'culpable', cejas: 'picaro', mira: [0, 0], ojoGuino: g > 135 } : { boca: g > 50 ? 'bostezo' : 'sonrisa', cejas: 'arriba', mira: [1, 0] }}
          {...(culpa ? { brazoD: { e: [200, 120], m: [40, -90], mano: 'abierta', rot: -40 } } : pose('reposo', g))}
          mov={g > 48 && g < 70 ? susto(g, 48) : undefined}
          xime={<g transform={`translate(${fuego * 40},0)`}>
            <Persona r={XIME} x={790} y={1080} s={0.82} mov={susto(g, 56)} cabeza={g < 56 ? { boca: 'sonrisa', mira: [-1, 0] } : { boca: 'abierta', cejas: 'arriba', sudor: 1, mira: [-1, 0] }}
              {...pose(g < 56 ? 'reposo' : 'encoge', g)} />
            {g > 70 && <g transform="translate(790,944)"><rect x={-30} y={-14} width={60} height={28} rx={8} fill="#ffd23f" {...P} strokeWidth={4} /><circle cx={0} cy={0} r={6} fill={INK} /></g>}
          </g>}>
          {/* llamarada verde de dragón */}
          {fuego > 0 && <g transform={`translate(470,880) scale(${fuego})`}>
            {Array.from({ length: 7 }).map((_, i) => {
              const L = 260 + i * 40 + Math.sin(f / 2 + i) * 30;
              return <path key={i} d={`M0,0 Q${L * 0.5},${-60 + i * 18 + Math.sin(f / 3 + i) * 20} ${L},${-30 + i * 14} Q${L * 0.6},${10 + i * 10} 0,20 Z`} fill={i % 2 ? '#b8ff3a' : '#5ad83a'} {...P} strokeWidth={5} opacity={0.9} />;
            })}
          </g>}
          {fuego > 0 && [0, 1, 2].map((k) => <circle key={k} cx={760 + k * 60} cy={800 - ((f * 4 + k * 30) % 200)} r={18} fill="#c8c8d0" opacity={0.6} />)}
        </EnCama>
      </Cam>
      {g > 62 && g < 120 && <Murcielago x={ip(g, [62, 120], [200, 1200])} y={ip(g, [62, 120], [500, 200])} s={0.9} />}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [154, P2, 'barrido'], [264, P3, 'fundido'], [399, P4, 'zoom'], [497, P5, 'destello'], [749, P6, 'iris'],
  [886, P7, 'barrido'], [1001, P8, 'fundido'], [1128, P9, 'destello'], [1256, P10, 'barrido'], [1327, P11, 'zoom'], [1582, P12, 'destello'],
  [1657, P13, 'iris'], [1805, P14, 'empuje'], [1894, P15, 'barrido'], [2036, P16, 'destello'], [2072, P17, 'zoom'], [2220, P18, 'barrido'], [2271, P19, 'destello'],
];
const CLAVES = ['blanca', 'vampiro?', 'dientes.', 'boca', 'saburral.', 'papilas,', 'alfombra', 'bacterias.', 'hotel', 'saliva', 'seca', 'fiesta', 'horrible?', 'azufre,', 'podrido.', 'romántico', 'trasera', 'cepillo.', 'abierta,', 'solución?', 'raspador', 'hidratado.', 'dragón.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
