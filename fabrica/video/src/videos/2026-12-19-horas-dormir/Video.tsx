/**
 * ¿Cuántas horas necesitas dormir de verdad? (2026-12-19, tarea diaria; pregunta real de la gente).
 * Protagonista: Mariana (pijama de noche, chamarra de día). Secundarios: Kevin («duermo seis y estoy perfecto») y el Dr. Ramiro.
 * Explicación: Van Dongen 2003 (6 h × 14 días ≈ hasta 2 noches sin dormir), limpieza glinfática, hipocampo → corteza, DEC2.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Zzz, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, salto, rebote } from '../../lib/Reparto';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Oficina, Laboratorio, CalendarioPared, Tijeras } from '../../lib/Lugares';
import { Consultorio } from '../../lib/Invierno';
import { Cobija, Cifra } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita } from '../../lib/Anatomia';
import { CerebroReal, CabezaCorte, MonitorReal } from '../../lib/Neuro';
import { Ejes, Etiq } from '../../lib/Ciencia';
import { Helice } from '../../lib/Nadador';
import tiempos from './tiempos.json';

export const TOTAL = 2277;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const MARI_PIJ: Rasgos = { ...REPARTO.mariana, ropa: 'playera', color: '#b79aff', colorS: '#957ae0', manga: 'larga', extras: [] };
const MARI: Rasgos = REPARTO.mariana;
const KEVIN: Rasgos = REPARTO.kevin;
const RAMIRO: Rasgos = REPARTO.ramiro;
const LUPE: Rasgos = REPARTO.doctora;
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'bata', color: '#f4f6f8', colorS: '#d4dae2', color2: '#e8323c', extras: ['gafete'] };
const VOL1: Rasgos = { ...REPARTO.memo, lentes: false, ropa: 'playera', color: '#6ec8ff', colorS: '#4aa4e0', manga: 'corta', extras: [] };
const VOL2: Rasgos = { ...REPARTO.beto, ropa: 'playera', color: '#7ed957', colorS: '#5ab83a', manga: 'corta', extras: [] };
const VOL3: Rasgos = { ...REPARTO.chela, lentes: false, ropa: 'playera', color: '#ffb04a', colorS: '#e0902a', manga: 'corta', extras: [] };

// =============== utilería ===============
const Celular: React.FC<{ x: number; y: number; s?: number; r?: number; luz?: number }> = ({ x, y, s = 1, r = 0, luz = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {luz > 0 && <ellipse cx={0} cy={0} rx={200} ry={240} fill="#8ad8ff" opacity={0.18 * luz} />}
      <rect x={-56} y={-100} width={112} height={200} rx={20} fill="#1d1d2a" {...P} />
      <rect x={-46} y={-86} width={92} height={160} rx={10} fill={luz > 0 ? '#6ec8ff' : '#2a2a3a'} />
      {luz > 0 && Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-38 + (i % 3) * 28} y={-76 + Math.floor(i / 3) * 30 + ((f * 3) % 30) * (i > 3 ? 1 : 0)} width={20} height={20} rx={5}
        fill={['#ff5aa0', '#ffd23f', '#7ed957', '#ff7a3c', '#b07aff', '#fff'][i]} opacity={luz} />)}
      {luz > 0 && <rect x={-38} y={-6} width={76} height={64} rx={6} fill="#fff" opacity={0.6 * luz} />}
      <circle cx={0} cy={87} r={6} fill="#4a4a5a" />
    </g>
  );
};
/** Reloj digital de buró (la hora es cifra) */
const RelojDig: React.FC<{ x: number; y: number; s?: number; t: string; parpadea?: boolean }> = ({ x, y, s = 1, t, parpadea = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-130} y={-60} width={260} height={120} rx={22} fill="#1a1a24" {...P} />
      <rect x={-112} y={-44} width={224} height={88} rx={12} fill="#2a0a10" />
      <text x={0} y={28} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={76} fill="#ff3a4a" opacity={parpadea && Math.floor(f / 10) % 2 ? 0.3 : 1}>{t}</text>
    </g>
  );
};
const Taza: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1].map((k) => <path key={k} d={`M${-14 + k * 28},-70 q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} transform={`translate(0,${-((f * 1.5 + k * 20) % 30)})`} />)}
      <path d="M48,-30 q46,0 40,30 q-4,26 -44,22" fill="none" stroke={INK} strokeWidth={14} />
      <path d="M-50,-60 L50,-60 L42,40 Q0,56 -42,40 Z" fill="#f4f1ea" {...P} />
      <path d="M-46,-40 L46,-40" stroke="#6a3a1a" strokeWidth={12} />
      <path d="M-30,-10 q8,-14 16,0 q8,14 16,0" fill="none" stroke="#e8323c" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};
/** Barra de horas 0-10 con zona ideal 7-9 (cifras) */
const BarraHoras: React.FC<{ y: number; llena: number; zona?: number; marca?: number; o?: number }> = ({ y, llena, zona = 0, marca = -1, o = 1 }) => {
  const x0 = 120, w = 840, px = (h: number) => x0 + (h / 10) * w;
  return (
    <g opacity={o}>
      <rect x={x0 - 14} y={y - 64} width={w + 28} height={128} rx={40} fill="#1a1a24" {...P} />
      <rect x={x0} y={y - 46} width={(Math.min(llena, 10) / 10) * w} height={92} rx={28} fill={llena >= 7 ? '#7ed957' : '#ff7a3c'} />
      {zona > 0 && <rect x={px(7)} y={y - 56} width={px(9) - px(7)} height={112} rx={16} fill="#aef04e" opacity={0.35 * zona} stroke="#aef04e" strokeWidth={6} />}
      {Array.from({ length: 11 }).map((_, i) => <g key={i}><line x1={px(i)} x2={px(i)} y1={y + 46} y2={y + 70} stroke="#fff" strokeWidth={5} />
        <text x={px(i)} y={y + 118} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill={i >= 7 && i <= 9 && zona > 0 ? '#aef04e' : '#fff'} stroke={INK} strokeWidth={6} paintOrder="stroke">{i}</text></g>)}
      {marca >= 0 && <path d={`M${px(marca)},${y - 70} l-26,-44 l52,0 Z`} fill="#ffd23f" {...P} />}
    </g>
  );
};
/** Cama con Mariana (hombros y=1060) */
const EnCama: React.FC<{ r?: Rasgos; cabeza: any; brazoI?: any; brazoD?: any; inclina?: number; cabezaDy?: number; x?: number; hora?: number; mov?: any; children?: React.ReactNode; tono?: number; cobija?: string }> =
  ({ r = MARI_PIJ, cabeza, brazoI, brazoD, inclina = 0, cabezaDy = 0, x = 540, hora = 1, mov, children, tono = 0, cobija = '#6a4ab8' }) => (
  <Recamara hora={hora} tono={tono}>
    <Persona r={r} x={x} y={1060} s={0.95} cabeza={cabeza} inclina={inclina} cabezaDy={cabezaDy} mov={mov}
      brazoI={brazoI ?? { e: [-250, 220], m: [-170, 300] }} brazoD={brazoD ?? { e: [250, 220], m: [170, 300] }} />
    <Cobija c={cobija} />
    {children}
  </Recamara>
);
/** Neurona con dendritas y carita */
const Neurona: React.FC<{ x: number; y: number; s?: number; c?: string; ojos?: any; boca?: any; seed?: number }> = ({ x, y, s = 1, c = '#ffb0d0', ojos = 'cerrados', boca = 'sonrisa', seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2 + seed, L = 150 + rnd(i + seed * 7) * 80, w = Math.sin(f / 20 + i) * 8;
        const d = `M0,0 Q${Math.cos(a + 0.3) * L * 0.5 + w},${Math.sin(a + 0.3) * L * 0.5} ${Math.cos(a) * L},${Math.sin(a) * L}`;
        return <g key={i}><path d={d} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={d} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" /></g>;
      })}
      <circle r={70} fill={c} {...P} />
      <circle cx={-20} cy={-24} r={22} fill="#fff" opacity={0.45} />
      <Carita x={0} y={4} k={1.1} ojos={ojos} boca={boca} piel={c} />
    </g>
  );
};
/** Basurita (desecho de proteína) con cara */
const Basura: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: any }> = ({ x, y, s = 1, r = 0, ojos = 'susto' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,-20 L-10,-44 L30,-34 L46,0 L28,34 L-20,38 L-46,12 Z" fill="#a88a4a" {...P} strokeWidth={5} />
    <circle cx={-14} cy={-14} r={8} fill="#c8a860" /><circle cx={18} cy={18} r={6} fill="#8a6a30" />
    <Carita x={0} y={-2} k={0.7} ojos={ojos} boca="o" piel="#a88a4a" />
  </g>
);
/** Batería con nivel 0-1 */
const Bateria: React.FC<{ x: number; y: number; s?: number; nivel: number; rayo?: boolean }> = ({ x, y, s = 1, nivel, rayo = false }) => {
  const f = useCurrentFrame();
  const c = nivel > 0.6 ? '#7ed957' : nivel > 0.3 ? '#ffd23f' : '#ff3a4a';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={300} ry={160} fill={c} opacity={0.15} />
      <rect x={-230} y={-110} width={440} height={220} rx={36} fill="#1a1a24" {...P} />
      <rect x={210} y={-44} width={40} height={88} rx={12} fill="#1a1a24" {...P} />
      <rect x={-208} y={-88} width={396 * Math.max(0.02, nivel)} height={176} rx={22} fill={c} />
      <rect x={-200} y={-80} width={396 * Math.max(0.02, nivel) - 16} height={30} rx={14} fill="#fff" opacity={0.35} />
      {rayo && <path transform={`scale(${1 + 0.08 * Math.sin(f / 3)})`} d="M20,-90 L-50,10 L0,10 L-20,90 L60,-20 L10,-20 Z" fill="#fff6a0" {...P} strokeWidth={5} />}
    </g>
  );
};
/** Tarjeta de crédito con cerebro (el saldo es cifra) */
const Tarjeta: React.FC<{ x: number; y: number; s?: number; r?: number; saldo: string; rojo?: number }> = ({ x, y, s = 1, r = 0, saldo, rojo = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <defs><linearGradient id="tarjG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7a5ae8" /><stop offset="1" stopColor="#2a1a7a" /></linearGradient></defs>
    <rect x={-360} y={-210} width={720} height={420} rx={44} fill="url(#tarjG)" {...P} strokeWidth={8} />
    <path d="M-360,-80 Q0,-200 360,-60 L360,-20 Q0,-160 -360,-40 Z" fill="#fff" opacity={0.12} />
    <rect x={-290} y={-110} width={110} height={84} rx={14} fill="#ffd23f" {...P} strokeWidth={5} />
    <path d="M-290,-68 L-180,-68 M-235,-110 L-235,-26" stroke="#c89a20" strokeWidth={4} />
    <g transform="translate(240,-110) scale(0.22)"><CerebroReal x={0} y={0} izq="normal" der="normal" caras={false} ondas={false} sombra={false} /></g>
    <text x={-290} y={120} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={96} fill={rojo > 0.5 ? '#ff6a7a' : '#fff'} stroke={INK} strokeWidth={8} paintOrder="stroke">{saldo}</text>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-290 + k * 130} y={150} width={100} height={20} rx={8} fill="#fff" opacity={0.4} />)}
  </g>
);
/** Moneda «1 h» */
const Moneda: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <circle r={56} fill="#ffc83d" {...P} /><circle r={40} fill="none" stroke="#e0a020" strokeWidth={6} />
    <text x={0} y={16} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={44} fill="#8a5a10">1h</text>
  </g>
);
/** Luna con carita */
const Luna: React.FC<{ x: number; y: number; s?: number; ojos?: any }> = ({ x, y, s = 1, ojos = 'cerrados' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={80} fill="#fff0a0" opacity={0.25} />
    <path d="M30,-70 A72,72 0 1,0 30,70 A56,56 0 1,1 30,-70 Z" fill="#ffe27a" {...P} />
    <Carita x={-18} y={0} k={0.7} ojos={ojos} boca="sonrisa" piel="#ffe27a" />
  </g>
);
/** Panel crema de gráfica sobre lámina */
const Pizarra: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={70} y={520} width={940} height={1060} rx={40} fill="#000" opacity={0.3} transform="translate(14,18)" />
    <rect x={70} y={520} width={940} height={1060} rx={40} fill="#fbf6ec" {...P} strokeWidth={8} />
    {children}
  </g>
);
// gráfica de lapsos (Van Dongen 2003): eje x días 1-14, y lapsos
const GX = 230, GY = 1360, GW = 680, GH = 700;
const curva6 = (t: number) => { // t 0..1 avance
  const pts: string[] = [];
  const n = Math.max(1, Math.floor(t * 40));
  for (let i = 0; i <= n; i++) { const u = i / 40; pts.push(`${GX + u * GW},${GY - GH * (0.08 + 0.66 * Math.pow(u, 0.85))}`); }
  return 'M' + pts.join(' L');
};
const Grafica: React.FC<{ t: number; linea2?: number; siente?: number; punta?: boolean }> = ({ t, linea2 = 0, siente = 0, punta = true }) => {
  const f = useCurrentFrame();
  const yTope = GY - GH * 0.74;
  const u = Math.min(1, Math.floor(t * 40) / 40), py = GY - GH * (0.08 + 0.66 * Math.pow(u, 0.85));
  return (
    <g>
      <Ejes x={GX} y={GY} w={GW} h={GH} grid={4} />
      <Etiq x={GX} y={GY + 60} t="1" s={1.1} /><Etiq x={GX + GW} y={GY + 60} t="14" s={1.1} />
      {linea2 > 0 && <g opacity={linea2}><line x1={GX} x2={GX + GW} y1={yTope} y2={yTope} stroke="#e8323c" strokeWidth={8} strokeDasharray="22 14" />
        <Luna x={GX + 60} y={yTope - 70} s={0.45} ojos="susto" /><Luna x={GX + 150} y={yTope - 70} s={0.45} ojos="susto" /></g>}
      {siente > 0 && <path d={`M${GX},${GY - GH * 0.12} C${GX + GW * 0.2},${GY - GH * 0.2} ${GX + GW * 0.5},${GY - GH * 0.16} ${GX + GW * siente},${GY - GH * 0.17}`} fill="none" stroke="#3f8ae0" strokeWidth={14} strokeLinecap="round" />}
      <path d={curva6(t)} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
      <path d={curva6(t)} fill="none" stroke="#ff7a3c" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      {punta && t > 0.02 && <g transform={`translate(${GX + u * GW},${py})`}><circle r={26 + 4 * Math.sin(f / 3)} fill="#ff7a3c" {...P} /><Carita x={0} y={0} k={0.55} ojos={u > 0.6 ? 'susto' : 'sueño'} boca={u > 0.6 ? 'o' : 'plana'} piel="#ff7a3c" /></g>}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Cuántas horas necesitas dormir de verdad? Spoiler:
  const f = useCurrentFrame();
  if (f < 58) {
    const z = ip(f, [0, 32, 56], [1.0, 1.05, 5.5]);
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={ip(f, [0, 32, 56], [600, 600, 540])} cy={ip(f, [0, 32, 56], [1000, 980, 830])} s={z}>
          <EnCama hora={1} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.4, 0.5], ojeras: 0.5 }}
            brazoD={{ e: [210, 160], m: [80, -40], mano: 'abierta', rot: -30 }}>
            <RelojDig x={960} y={1140} s={0.55} t="1:00" parpadea />
            <Celular x={630} y={930} s={0.8} r={-12} />
            <ellipse cx={540} cy={860} rx={150} ry={170} fill="#8ad8ff" opacity={0.15} />
          </EnCama>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [50, 57], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 58;
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1060} s={ip(g, [0, 20], [1.6, 1.05])}>
        <CerebroReal x={540} y={1060} s={1.05} izq="normal" der="normal" />
      </Cam>
      <Impacto x={540} y={1060} t={g / 18} r={320} />
      {g > 22 && <g transform={`translate(540,1560) scale(${pop(g, 22)})`}>
        <Cifra x={0} y={70} texto="6 h" s={1.4} />
        {g > 34 && <g transform={`scale(${pop(g, 34)})`}><g opacity={0.9}><path d="M-250,-130 L250,60 M250,-130 L-250,60" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M-250,-130 L250,60 M250,-130 L-250,60" stroke="#ff3a4a" strokeWidth={16} strokeLinecap="round" /></g></g>}
      </g>}
    </LaminaDoc>
  );
};

const P2: React.FC = () => { // seis no alcanzan,
  const f = useCurrentFrame();
  const llena = ip(f, [0, 22], [0, 6]);
  return (
    <Stage fondo="noche">
      <Luna x={540} y={720} s={1.2 * pop(f, 0)} ojos={f > 25 ? 'susto' : 'cerrados'} />
      <BarraHoras y={1080} llena={llena} marca={7} />
      {f > 24 && <g>
        <rect x={120 + 0.6 * 840} y={1034} width={0.1 * 840} height={92} fill="#ff3a4a" opacity={0.5 + 0.4 * Math.sin(f / 2)} />
        <Tache x={120 + 0.65 * 840} y={1300} s={pop(f, 24) * 1.3} />
      </g>}
    </Stage>
  );
};

const P3: React.FC = () => { // aunque jures que sí.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 49], [1000, 930])} s={ip(f, [0, 49], [1.0, 1.25])}>
        <Oficina vapor={false}>
          <Persona r={KEVIN} x={540} y={1060} s={0.95} mov={rebote(f, 0.5, 0.4)}
            cabeza={{ boca: 'grande', cejas: 'arriba', ojeras: 1, mira: [0, 0] }}
            brazoD={{ e: [270, 40], m: [250, -200], mano: 'abierta', rot: 0 }} brazoI={{ e: [-150, 250], m: [40, 220], mano: 'abierta', rot: 80 }} />
        </Oficina>
        <Taza x={250} y={1320} s={1} />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Los expertos en sueño coinciden:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 65], [1.1, 1.0])}>
        <Laboratorio mesa>
          {[[LUPE, 220, 0], [RAMIRO, 540, 8], [ANA, 860, 16]].map(([r, x, d], i) => (
            <Persona key={i} r={r as Rasgos} x={x as number} y={1060} s={0.68} mov={salto(f, 20 + (d as number), 60, 14)}
              cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0, 0] }} {...pose('pulgar', f + i * 5)} />
          ))}
        </Laboratorio>
        {[220, 540, 860].map((x, i) => <Palomita key={x} x={x} y={560} s={pop(f, 24 + i * 6) * 0.9} />)}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // un adulto necesita siete horas o más.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={960} s={1.0}>
        <EnCama hora={1.5} cabeza={{ boca: 'sonrisa', dormido: true }} inclina={-8} cabezaDy={20} mov={rebote(f, 0.12, 0.2)}>
          <Zzz x={680} y={680} s={0.9} />
        </EnCama>
      </Cam>
      <rect x={0} y={1440} width={1080} height={300} fill="#000" opacity={0.35} />
      <BarraHoras y={1520} llena={ip(f, [6, 50], [0, 7])} marca={7} />
    </Stage>
  );
};

const P6: React.FC = () => { // Lo ideal, entre siete y nueve.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Reloj x={540} y={720} r={170} hora={ip(f, [0, 76], [23, 30])} ojos="feliz" />
      <BarraHoras y={1120} llena={ip(f, [0, 40], [7, 9])} zona={lin(f, [6, 20], [0, 1])} />
      <Palomita x={120 + 0.8 * 840} y={1360} s={pop(f, 30) * 1.4} />
    </Stage>
  );
};

const P7: React.FC = () => { // «Pero yo duermo seis y estoy perfecto».
  const f = useCurrentFrame();
  const tic = f > 40 && Math.floor(f / 4) % 3 === 0;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 73], [540, 560])} cy={ip(f, [0, 73], [980, 900])} s={ip(f, [0, 73], [1.0, 1.3])}>
        <Oficina>
          <Persona r={KEVIN} x={540} y={1060} s={0.95} inclina={tic ? 4 : 0}
            cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojeras: 1, parpado: tic ? 0.5 : 0.15, mira: [0, 0] }}
            brazoD={{ e: [270, 190], m: [250, 20 + Math.sin(f / 5) * 8], mano: 'pulgar' }} brazoI={{ e: [-260, 170], m: [-200, 40], mano: 'puño' }} />
          <Taza x={330} y={1080} s={0.8} r={-10} />
          {[0, 1, 2].map((k) => <Taza key={k} x={720 + k * 90} y={1330} s={0.6} />)}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Mmm…
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 38], [960, 860])} s={ip(f, [0, 38], [1.05, 1.5])}>
        <Laboratorio>
          <Persona r={RAMIRO} x={540} y={1080} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'picaro', mira: [-0.5, -0.3] }} {...pose('piensa', f)} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // En un estudio famoso, investigadores de Pensilvania
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 89], [500, 580])} cy={980} s={1.0}>
        <Laboratorio>
          <MonitorReal x={760} y={760} s={0.62} pico={0.3} />
          <Persona r={RAMIRO} x={320} y={1080} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} {...pose('señala', f)} />
          <Persona r={LUPE} x={800} y={1180} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }}
            brazoD={{ e: [220, 160], m: [90, 60], mano: 'abierta' }} brazoI={{ e: [-200, 200], m: [-80, 80], mano: 'puño' }} />
          {/* tablero de notas */}
          <g transform={`translate(${800 - 10},${1180 - 30}) rotate(-8)`}><rect x={-60} y={-80} width={120} height={160} rx={10} fill="#c89060" {...P} strokeWidth={4} /><rect x={-48} y={-60} width={96} height={128} fill="#fff" />
            {[0, 1, 2, 3].map((k) => <line key={k} x1={-36} x2={36} y1={-40 + k * 26} y2={-40 + k * 26} stroke="#9aa" strokeWidth={5} />)}</g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const CamaLab: React.FC<{ x: number; y: number; r: Rasgos; s?: number; despierta?: boolean }> = ({ x, y, r, s = 1, despierta = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-40} width={300} height={260} rx={20} fill="#e8ecf4" {...P} />
    <rect x={-120} y={-20} width={240} height={90} rx={30} fill="#fff" {...P} strokeWidth={4} />
    <g transform="translate(0,-10) scale(0.5)"><CabezaPersona r={r} boca={despierta ? 'o' : 'bostezo'} dormido={!despierta} ojeras={despierta ? 1 : 0.3} /></g>
    <rect x={-150} y={70} width={300} height={170} rx={16} fill="#6a8ac8" {...P} />
    {[-30, 30].map((dx) => <path key={dx} d={`M${dx},-70 Q${dx * 3},-200 ${dx > 0 ? 160 : -160},-260`} fill="none" stroke="#ffd23f" strokeWidth={6} />)}
  </g>
);

const P10: React.FC = () => { // dejaron dormir a unos voluntarios solo seis horas
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 86], [0.95, 1.08])}>
        <Laboratorio mesa={false}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#0a1030" opacity={0.45} />
          <CamaLab x={220} y={1180} r={VOL1} s={0.9} />
          <CamaLab x={540} y={1260} r={VOL2} s={0.95} />
          <CamaLab x={860} y={1180} r={VOL3} s={0.9} />
          {[220, 540, 860].map((x, i) => <Zzz key={x} x={x + 60} y={1020 - i % 2 * 40} s={0.6} />)}
        </Laboratorio>
      </Cam>
      <RelojDig x={540} y={640} s={1.1} t={`${Math.min(6, Math.floor(ip(f, [10, 70], [0, 6])))}:00`} />
      <Cifra x={540} y={900} texto="6 h" s={0.7 * pop(f, 60)} />
    </Stage>
  );
};

const P11: React.FC = () => { // durante dos semanas.
  const f = useCurrentFrame();
  const dias = Math.min(14, Math.floor(ip(f, [0, 45], [0, 14])));
  return (
    <Stage fondo="ciruela">
      <g transform={`translate(540,1060) scale(1.6)`}>
        <rect x={-260} y={-230} width={520} height={460} rx={22} fill="#f4f1ea" {...P} />
        <rect x={-260} y={-230} width={520} height={110} rx={22} fill="#3f8ae0" {...P} />
        {[-140, 140].map((rx) => <rect key={rx} x={rx - 10} y={-256} width={20} height={56} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />)}
        {Array.from({ length: 14 }).map((_, i) => {
          const cx = -225 + (i % 7) * 70, cy = -90 + Math.floor(i / 7) * 120;
          return <g key={i}><rect x={cx} y={cy} width={60} height={90} rx={8} fill={i < dias ? '#e8ddd0' : '#fff'} stroke="#d0c4b4" strokeWidth={3} />
            <text x={cx + 30} y={cy + 34} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={26} fill="#4a4a5a">{i + 1}</text>
            {i < dias && <path d={`M${cx + 30},${cy + 50} m-8,-10 a18,18 0 1,0 18,24 a14,14 0 1,1 -18,-24 Z`} fill="#3a4aa8" />}
          </g>;
        })}
      </g>
      <Cifra x={540} y={1640} texto={`${dias}`} s={0.8} />
    </Stage>
  );
};

const P12: React.FC = () => { // Al final, su cerebro rendía tan mal
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Pizarra>
        <Grafica t={lin(f, [0, 66], [0, 1])} />
      </Pizarra>
      <Callout x={GX + 6} y={GY - GH * 0.5} tx={GX + 90} ty={GY - GH * 0.98} t="Lapsos de atención" o={lin(f, [8, 18], [0, 1])} s={1.3} />
      <Callout x={GX + GW * 0.5} y={GY - GH * 0.44} tx={GX + GW * 0.6} ty={GY - GH * 0.15} t="6 h por noche" o={lin(f, [40, 50], [0, 1])} s={1.3} />
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // como el de alguien que pasó hasta dos noches sin dormir.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Pizarra>
        <Grafica t={1} linea2={lin(f, [4, 20], [0, 1])} />
        {f > 50 && <Impacto x={GX + GW} y={GY - GH * 0.74} t={(f - 50) / 18} r={90} c="#e8323c" />}
      </Pizarra>
      <Callout x={GX + GW * 0.75} y={GY - GH * 0.74} tx={GX + GW * 0.62} ty={GY - GH * 0.95} t="2 noches sin dormir" o={lin(f, [18, 28], [0, 1])} s={1.25} />
      <g transform={`translate(880,1440) scale(${pop(f, 30) * 0.45})`}><CabezaPersona r={VOL1} boca="ondulada" cejas="preocupado" ojeras={1} parpado={0.6} /></g>
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // Y lo peor: ellos se sentían casi normales.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Pizarra>
        <Grafica t={1} linea2={1} siente={lin(f, [36, 90], [0, 1])} punta={false} />
      </Pizarra>
      <Callout x={GX + GW * 0.3} y={GY - GH * 0.18} tx={GX + GW * 0.32} ty={GY - GH * 0.4} t="Sueño que sentían" o={lin(f, [60, 70], [0, 1])} s={1.05} />
      {f < 36 && <rect width={1080} height={1920} fill="#000" opacity={0.25} />}
      <g transform={`translate(${ip(f, [0, 20], [1300, 880])},1440) scale(0.5)`}>
        <CabezaPersona r={VOL2} boca="sonrisa" cejas="normal" ojeras={1} />
      </g>
      <Palomita x={1000} y={1320} s={pop(f, 74) * 0.7} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // O sea, el cansancio te engaña.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 81], [980, 940])} s={ip(f, [0, 81], [1.0, 1.1])}>
        <Oficina>
          <Persona r={KEVIN} x={540} y={1080} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', ojeras: 1, mira: [0.4, 0] }} {...pose('paz', f)} />
          {/* su cerebro detrás, en realidad dormido */}
          <g transform={`translate(810,640) scale(${0.36 * pop(f, 20)})`}>
            {[0.25, 0.5].map((k, i) => <circle key={i} cx={-560 * k} cy={540 * k} r={50 + i * 30} fill="#fff" {...P} />)}
            <circle r={420} fill="#fff" {...P} strokeWidth={12} />
            <CerebroReal x={0} y={0} s={1.05} izq="dormido" der="dormido" />
          </g>
          <Zzz x={900} y={480} s={0.8} o={lin(f, [30, 40], [0, 1])} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // ¿Por qué pasa?
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 14, 34], [540, 540, 540])} cy={ip(f, [0, 14, 34], [960, 900, 800])} s={ip(f, [0, 14, 34], [1.0, 1.1, 5])}>
        <EnCama hora={2} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -1] }} {...pose('piensa', f)}>
          {[0, 1, 2].map((k) => <text key={k} x={380 + k * 140} y={600 - Math.abs(Math.sin(f / 6 + k)) * 30} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={90}
            fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={lin(f, [k * 5, k * 5 + 6], [0, 1])}>?</text>)}
        </EnCama>
      </Cam>
      <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [26, 33], [0, 0.9])} />
    </Stage>
  );
};

const P17: React.FC = () => { // Mientras duermes, tu cerebro saca la basura,
  const f = useCurrentFrame();
  const enCabeza = f < 26;
  if (enCabeza) {
    return (
      <LaminaDoc tono="noche">
        <Cam cx={ip(f, [0, 26], [560, 600])} cy={ip(f, [0, 26], [1000, 890])} s={ip(f, [0, 26], [1.6, 4.2])}>
          <CabezaCorte x={540} y={1060} s={1.4} abre={1} brillo={0.4} />
        </Cam>
        <Callout x={560} y={900} tx={760} ty={620} t="Cerebro dormido" o={lin(f, [2, 8], [0, 1]) * lin(f, [22, 26], [1, 0])} s={1.0} />
      </LaminaDoc>
    );
  }
  const g = f - 26;
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1050} s={ip(g, [0, 50], [1.25, 1.0])}>
        {/* líquido que lava entre neuronas */}
        {Array.from({ length: 5 }).map((_, i) => {
          const y = 640 + i * 190, off = (g * 9 + i * 80) % 400;
          return <path key={i} d={`M${-200 - off},${y} q100,-40 200,0 t200,0 t200,0 t200,0 t200,0 t200,0 t200,0`} fill="none" stroke="#6ec8ff" strokeWidth={54} strokeLinecap="round" opacity={0.35} />;
        })}
        <Neurona x={280} y={820} s={0.9} seed={0.5} />
        <Neurona x={790} y={1010} s={0.95} c="#ffc0a0" seed={1.4} />
        <Neurona x={330} y={1330} s={0.85} c="#d0b0ff" seed={2.2} />
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 120 + ((i * 170 + g * (7 + i)) % 1100) - 50, y = 700 + rnd(i + 3) * 760;
          return <Basura key={i} x={x} y={y} s={0.75} r={g * 6 + i * 40} ojos={i % 2 ? 'susto' : 'enojo'} />;
        })}
        {/* recogedor/escoba de líquido */}
        <g transform={`translate(${ip(g, [0, 65], [-100, 1100])},${1180}) rotate(-20)`}><path d="M0,-80 L60,80 L-60,80 Z" fill="#6ec8ff" {...P} /><Carita x={0} y={30} k={0.8} ojos="feliz" boca="grande" piel="#6ec8ff" /></g>
      </Cam>
      <Callout x={280} y={820} tx={420} ty={560} t="Neurona" o={lin(g, [4, 12], [0, 1])} s={1.0} />
      <Callout x={600} y={1210} tx={700} ty={1460} t="Líquido de limpieza" o={lin(g, [14, 22], [0, 1])} s={0.95} />
      <Callout x={720} y={760} tx={660} ty={560} t="Desechos" o={lin(g, [24, 32], [0, 1])} s={1.0} />
      <Escala texto="50 µm" o={lin(g, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // guarda los recuerdos del día
  const f = useCurrentFrame();
  const hipo: [number, number] = [592, 1190], cortex: [number, number] = [560, 760];
  return (
    <LaminaDoc tono="noche">
      <CabezaCorte x={540} y={1150} s={2.6} abre={1} />
      {/* hipocampo */}
      <g transform={`translate(${hipo[0]},${hipo[1]})`}>
        <ellipse rx={110} ry={50} fill="#ffd23f" opacity={0.3 + 0.2 * Math.sin(f / 3)} />
        <path d="M-80,10 Q-60,-40 0,-30 Q60,-20 70,20 Q60,50 30,30" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M-80,10 Q-60,-40 0,-30 Q60,-20 70,20 Q60,50 30,30" fill="none" stroke="#ffb04a" strokeWidth={18} strokeLinecap="round" />
      </g>
      {/* archiveros en la corteza */}
      {[-1, 0, 1].map((k) => (
        <g key={k} transform={`translate(${cortex[0] + k * 170},${cortex[1]})`}>
          <rect x={-60} y={-60} width={120} height={120} rx={10} fill="#8a6a4a" {...P} strokeWidth={5} />
          <rect x={-50} y={-50 + (Math.floor(f / 12 + k) % 3 === 0 ? -14 : 0)} width={100} height={46} rx={6} fill="#b08a5a" stroke={INK} strokeWidth={4} />
          <rect x={-50} y={4} width={100} height={46} rx={6} fill="#b08a5a" stroke={INK} strokeWidth={4} />
          <rect x={-12} y={-34} width={24} height={8} rx={3} fill={INK} /><rect x={-12} y={22} width={24} height={8} rx={3} fill={INK} />
        </g>
      ))}
      {/* recuerdos (tarjetas con foto) viajando */}
      {Array.from({ length: 4 }).map((_, i) => {
        const p = ((f + i * 10) % 40) / 40, dest = cortex[0] + (i % 3 - 1) * 170;
        const x = hipo[0] + (dest - hipo[0]) * p, y = hipo[1] + (cortex[1] + 40 - hipo[1]) * p - Math.sin(p * Math.PI) * 60;
        return <g key={i} transform={`translate(${x},${y}) rotate(${Math.sin(f / 5 + i) * 12}) scale(${0.9 - p * 0.3})`} opacity={p > 0.92 ? 0 : 1}>
          <rect x={-46} y={-36} width={92} height={72} rx={8} fill="#fff" {...P} strokeWidth={4} />
          <rect x={-36} y={-26} width={72} height={40} fill={['#6ec8ff', '#7ed957', '#ff8ac0', '#ffd23f'][i]} />
          <circle cx={-14} cy={-10} r={8} fill="#fff6a0" />
        </g>;
      })}
      <Callout x={hipo[0]} y={hipo[1]} tx={330} ty={1460} t="Hipocampo" o={lin(f, [4, 12], [0, 1])} s={1.05} />
      <Callout x={cortex[0] - 170} y={cortex[1] - 60} tx={260} ty={560} t="Corteza" o={lin(f, [16, 24], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // y recarga tu atención.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <CerebroReal x={540} y={880} s={0.72} izq="normal" der="normal" />
      {[0, 1, 2].map((k) => { const p = ((f + k * 8) % 24) / 24; return <circle key={k} cx={540} cy={1200 - p * 120} r={14} fill="#fff6a0" opacity={1 - p} />; })}
      <Bateria x={540} y={1270} s={0.85} nivel={ip(f, [0, 50], [0.15, 1])} rayo />
      <Callout x={540} y={680} tx={600} ty={560} t="Corteza prefrontal" o={lin(f, [8, 16], [0, 1])} s={0.9} />
      <Cifra x={540} y={1510} texto={`${Math.round(ip(f, [0, 50], [15, 100]))}%`} s={0.5} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // Si le recortas la noche,
  const f = useCurrentFrame();
  const corte = lin(f, [16, 34], [0, 1]);
  return (
    <Stage fondo="noche">
      {/* la noche como tira de cielo con luna y estrellas */}
      <g transform={`translate(0,${corte * 40})`}>
        <rect x={90} y={820} width={900} height={300} rx={30} fill="#1b2a6a" {...P} />
        {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={130 + rnd(i) * 820} cy={850 + rnd(i + 4) * 240} r={5 + rnd(i + 2) * 5} fill="#fff6c8" />)}
        <Luna x={300} y={970} s={0.9} />
      </g>
      <g transform={`translate(${corte * 160},${corte * 260}) rotate(${corte * 18},800,970)`} opacity={1 - lin(f, [36, 44], [0, 1])}>
        <rect x={700} y={820} width={290} height={300} rx={30} fill="#2a3a8a" {...P} />
      </g>
      <Tijeras x={ip(f, [0, 16, 34], [1200, 720, 720])} y={ip(f, [16, 34], [790, 1150])} s={1.3} r={90} abre={Math.abs(Math.sin(f / 3))} cara />
    </Stage>
  );
};

const P21: React.FC = () => { // cada día se acumula una deuda de sueño,
  const f = useCurrentFrame();
  const n = Math.min(5, Math.floor(lin(f, [4, 70], [0, 5.99])));
  return (
    <Stage fondo="ciruela">
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} opacity={i < n ? 1 : 0.15} transform={`translate(${180 + i * 180},${780})`}>
          <Luna x={0} y={-90} s={0.5} ojos={i < n ? 'sueño' : 'cerrados'} />
          <g transform="translate(0,90) rotate(-90)"><Bateria x={0} y={0} s={0.5} nivel={0.6 - i * 0.1} /></g>
        </g>
      ))}
      <Cifra x={540} y={1340} texto={`-${n} h`} s={1.2 * (n > 0 ? 1 : 0)} />
      <g transform="translate(540,1560) scale(0.5)">
        <CerebroReal x={0} y={0} s={1} izq="dormido" der="dormido" />
      </g>
    </Stage>
  );
};

const P22: React.FC = () => { // como una tarjeta de crédito que nunca terminas de pagar.
  const f = useCurrentFrame();
  const saldo = Math.round(ip(f, [10, 80], [5, 14]));
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Oficina vapor={false}>
          <Persona r={KEVIN} x={540} y={1250} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', ojeras: 1, sudor: 1, mira: [0, -0.8] }} {...pose('encoge', f)} mov={susto(f, 60)} />
        </Oficina>
        <Tarjeta x={540} y={740} s={0.95 * pop(f, 2)} r={Math.sin(f / 8) * 3} saldo={`-${saldo} h`} rojo={1} />
        {f > 60 && [0, 1, 2].map((k) => <path key={k} transform={`translate(${300 + k * 240},${560 - ((f - 60 + k * 8) % 30)})`} d="M0,-26 L0,10 M0,24 L0,26" stroke="#ff3a4a" strokeWidth={14} strokeLinecap="round" />)}
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // ¿Y los que de verdad duermen poco?
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 58], [960, 880])} s={ip(f, [0, 58], [1.0, 1.3])}>
        <Oficina vapor={false}>
          <Persona r={KEVIN} x={540} y={1060} s={0.95} mov={salto(f, 14, 70, 16)} cabeza={{ boca: 'grande', cejas: 'arriba', ojeras: 0.8, mira: [0.6, -0.6] }} {...pose('celebra', f)} />
          {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${360 + i * 120},${700 - (i % 2) * 50}) scale(${0.6 + 0.3 * Math.sin(f / 4 + i)})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#ffd23f" />)}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // Existen, pero son rarísimos:
  const f = useCurrentFrame();
  const pieles = ['#7a4a2e', '#f0c09a', '#c8885a', '#f4d0b0', '#9a6038', '#e8b890'];
  const brillo = lin(f, [30, 44], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1040} s={ip(f, [30, 70], [1.0, 1.35])}>
        {Array.from({ length: 80 }).map((_, i) => {
          const c = i % 10, r = Math.floor(i / 10), x = 110 + c * 96 + (r % 2) * 20, y = 620 + r * 120;
          const elegido = i === 46;
          return <g key={i} transform={`translate(${x},${y}) scale(${pop(f, (c + r) * 0.8) * 0.9})`} opacity={elegido ? 1 : 1 - brillo * 0.55}>
            {elegido && <circle r={70} fill="#ffd23f" opacity={0.5 * brillo + 0.1 * Math.sin(f / 3)} />}
            <rect x={-30} y={10} width={60} height={50} rx={22} fill={elegido && brillo > 0.5 ? '#ffd23f' : ['#6ec8ff', '#7ed957', '#ff8ac0', '#b07aff'][i % 4]} stroke={INK} strokeWidth={4} />
            <circle r={30} fill={pieles[i % 6]} stroke={INK} strokeWidth={4} />
            <circle cx={-10} cy={-4} r={4} fill={INK} /><circle cx={10} cy={-4} r={4} fill={INK} />
          </g>;
        })}
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // tienen una mutación en un gen llamado DEC2.
  const f = useCurrentFrame();
  const yMut = 1080;
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={ip(f, [0, 60, 109], [1050, 1060, yMut])} s={ip(f, [0, 60, 109], [0.9, 1.25, 1.6])}>
        <Helice x={540} y={1050} h={1100} w={190} />
        <g transform={`translate(540,${yMut})`}>
          <ellipse rx={230} ry={70} fill="#ffd23f" opacity={lin(f, [40, 55], [0, 0.45]) * (0.8 + 0.2 * Math.sin(f / 3))} />
          {f > 45 && <g transform={`scale(${pop(f, 45)})`}><circle r={46} fill="#ffd23f" {...P} /><Carita x={0} y={0} k={0.8} ojos="feliz" boca="grande" piel="#ffd23f" /></g>}
        </g>
      </Cam>
      {f > 45 && f < 75 && <Impacto x={540} y={960 + (yMut - ip(f, [0, 60, 109], [1050, 1060, yMut])) * ip(f, [0, 60, 109], [0.9, 1.25, 1.6])} t={(f - 45) / 20} r={160} c="#ffd23f" />}
      <Callout x={720} y={720} tx={800} ty={560} t="Gen DEC2" o={lin(f, [70, 80], [0, 1])} s={1.05} />
      <Callout x={600} y={1000} tx={260} ty={1460} t="Mutación" o={lin(f, [52, 62], [0, 1])} s={1.05} />
      <Escala texto="2 nm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P26: React.FC = () => { // Lo más probable es que tú no la tengas.
  const f = useCurrentFrame();
  const triste = f > 40;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={980} s={1.0}>
        <Oficina vapor={false}>
          <Persona r={KEVIN} x={540} y={1100} s={0.92} cabeza={triste ? { boca: 'triste', cejas: 'preocupado', ojeras: 1, mira: [0.5, -0.6] } : { boca: 'o', cejas: 'arriba', ojeras: 1, mira: [0.5, -0.6] }}
            brazoD={{ e: [260, 80], m: [240, -120], mano: 'puño' }} brazoI={{ e: [-230, 200], m: [-200, 380] }} mov={triste ? undefined : rebote(f, 0.4, 0.3)} />
        </Oficina>
        {/* lupa con su ADN normal */}
        <g transform="translate(800,760)">
          <rect x={-14} y={100} width={28} height={140} rx={12} fill="#8a5a2a" {...P} transform="rotate(-30)" />
          <circle r={140} fill="#bfe6ff" {...P} strokeWidth={14} />
          <Helice x={0} y={0} h={220} w={50} />
        </g>
        {triste && <Tache x={950} y={600} s={pop(f, 40)} />}
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // Dormir de más tampoco es la meta:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={960} s={ip(f, [0, 70], [1.1, 1.0])}>
        <EnCama hora={0.55} tono={0.25} cabeza={{ boca: 'bostezo', dormido: true }} inclina={-12} cabezaDy={30} mov={rebote(f, 0.1, 0.3)}>
          {[0, 1, 2].map((k) => <Zzz key={k} x={620 + k * 70} y={720 - k * 80} s={0.7 + k * 0.2} />)}
          <RelojDig x={930} y={1140} s={0.55} t={`${12 + Math.min(2, Math.floor(f / 25))}:00`} />
        </EnCama>
      </Cam>
      <circle cx={940} cy={560} r={90} fill="#ffd23f" {...P} opacity={0.9} />
    </Stage>
  );
};

const P28: React.FC = () => { // si siempre necesitas más de nueve horas, coméntalo con tu médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 120], [1.0, 1.08])}>
        <Consultorio>
          <Persona r={MARI} x={330} y={1100} s={0.82} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, 0], parpado: 0.3 }} {...pose('encoge', f)} />
          <Persona r={RAMIRO} x={770} y={1080} s={0.86} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} {...pose(f > 70 ? 'ok' : 'piensa', f)} />
        </Consultorio>
      </Cam>
      <Cifra x={540} y={610} texto="+9 h" s={0.8 * pop(f, 6)} />
    </Stage>
  );
};

const P29: React.FC = () => { // Así que esta noche, suelta el celular…
  const f = useCurrentFrame();
  const suelta = lin(f, [40, 66], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 90], [560, 640])} cy={ip(f, [0, 90], [960, 1000])} s={ip(f, [0, 90], [1.05, 1.2])}>
        <EnCama hora={1} cabeza={{ boca: f > 66 ? 'sonrisa' : 'plana', cejas: 'normal', mira: [0.8, 0.4], parpado: 0.3 }}
          brazoD={{ e: [230, 160], m: [80 + suelta * 260, -40 + suelta * 180], mano: 'abierta', rot: -30 }}>
          <RelojDig x={960} y={1140} s={0.55} t="23:00" />
          <Celular x={630 + suelta * 300} y={930 + suelta * 170} s={0.8} r={-12 + suelta * 80} luz={1 - lin(f, [66, 76], [0, 1])} />
        </EnCama>
      </Cam>
    </Stage>
  );
};

const P30: React.FC = () => { // y págale a tu cerebro lo que le debes. (+ remate)
  const f = useCurrentFrame();
  if (f < 66) {
    return (
      <LaminaDoc tono="noche">
        <CerebroReal x={540} y={1060} s={0.9} izq="relajado" der="relajado" />
        <rect x={470} y={760} width={140} height={26} rx={12} fill={INK} />
        {Array.from({ length: 6 }).map((_, i) => {
          const p = lin(f, [i * 8, i * 8 + 18], [0, 1]);
          return p > 0 && p < 1 ? <Moneda key={i} x={540 + (1 - p) * (i % 2 ? 220 : -220)} y={540 + p * 220} s={0.8} r={f * 10} /> : null;
        })}
        <Carita x={540} y={1100} k={2.2} ojos="feliz" boca="grande" piel="#ffd0de" />
      </LaminaDoc>
    );
  }
  const g = f - 66;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(g, [0, 50], [900, 960])} s={ip(g, [0, 50], [1.3, 1.0])}>
        <EnCama hora={2} cabeza={{ boca: 'sonrisa', dormido: true }} inclina={-10} cabezaDy={24} mov={rebote(f, 0.12, 0.2)}>
          <RelojDig x={960} y={1140} s={0.55} t="23:30" />
          <Celular x={930} y={1100} s={0.5} r={70} luz={0} />
          <Zzz x={680} y={680} s={1} />
          <Luna x={250} y={600} s={0.6} />
        </EnCama>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [111, P2, 'destello'], [158, P3, 'barrido'], [207, P4, 'iris'], [272, P5, 'fundido'], [356, P6, 'zoom'],
  [434, P7, 'barrido'], [507, P8, 'destello'], [545, P9, 'empuje'], [634, P10, 'fundido'], [720, P11, 'barrido'], [771, P12, 'zoom'],
  [843, P13, 'destello'], [936, P14, 'iris'], [1040, P15, 'barrido'], [1121, P16, 'fundido'], [1155, P17, 'zoom'], [1234, P18, 'empuje'],
  [1277, P19, 'destello'], [1332, P20, 'barrido'], [1377, P21, 'iris'], [1455, P22, 'destello'], [1553, P23, 'barrido'], [1613, P24, 'fundido'],
  [1689, P25, 'zoom'], [1798, P26, 'barrido'], [1877, P27, 'fundido'], [1947, P28, 'empuje'], [2067, P29, 'iris'], [2158, P30, 'destello'],
];
const CLAVES = ['dormir', 'seis', 'jures', 'expertos', 'siete', 'nueve.', 'perfecto».', 'Pensilvania', 'semanas.', 'mal', 'noches', 'normales.', 'engaña.',
  'basura,', 'recuerdos', 'atención.', 'recortas', 'deuda', 'crédito', 'poco?', 'rarísimos:', 'DEC2.', 'tengas.', 'meta:', 'médico.', 'celular…', 'debes.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
