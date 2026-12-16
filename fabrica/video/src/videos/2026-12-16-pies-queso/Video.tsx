/**
 * ¿Por qué los pies huelen a queso? (2026-12-16, tarea diaria: pregunta de la gente) — 45,6 s + remate
 * Receta «ilustrativa»: 26 planos de 1-3 s, cada trozo de frase ilustrado. Gancho: Doña Rosa se quita el zapato →
 * zoom extremo a la planta del pie → lámina de la piel con poros, sudor y bacterias (Impacto).
 * Infografías a color: planta del pie con 250 000 glándulas, gráfica de glándulas por cm² (planta vs espalda),
 * zapato-spa, Brevibacterium con etiqueta, cava de quesos (las primas), gases con olor a queso/vinagre/ajo,
 * pasos 1-2-3 (lava y seca, alterna, algodón), hongo y consultorio, remate: el pie como quesería artesanal.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Doña Rosa (con Don Chema y la Dra. Lupe).
 * Fuentes: The Conversation, ScienceFocus, Wikipedia (foot odor), Discover.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra, Gas } from '../../lib/Utileria';
import { Sala, Sillon, Consultorio } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Bano, Aula, Bacilo, Lupa } from '../../lib/Escenas2';
import { Laboratorio, Cocina } from '../../lib/Lugares';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache, Paso } from '../../lib/Cancer';
import { Ejes, NarizOlor } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1422;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ROSA = REPARTO.abuela, CHEMA = REPARTO.abuelo, LUPE = REPARTO.doctora;
const PIELP = '#f0c09a', PIELPS = '#d89c74';
const BREVI = '#ff9a3c';
const QUESO = '#ffd04a', QUESOS = '#e8a820';
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };

// ======================= utilería =======================
/** Ondas de olor verdes que suben desde (x,y) */
const Olor: React.FC<{ x: number; y: number; s?: number; c?: string; n?: number; o?: number }> = ({ x, y, s = 1, c = '#9ad84a', n = 3, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: n }).map((_, k) => {
        const u = ((f * 1.2 + k * 18) % 54) / 54;
        const dx = (k - (n - 1) / 2) * 70;
        return <g key={k} transform={`translate(${dx},${-u * 160})`} opacity={1 - u}>
          <path d="M0,0 q-26,-30 0,-60 q26,-30 0,-60 q-26,-30 0,-60" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M0,0 q-26,-30 0,-60 q26,-30 0,-60 q-26,-30 0,-60" fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" />
        </g>;
      })}
    </g>
  );
};

/** Pie de perfil (mira a la derecha), planta abajo; origen en el centro de la planta */
const Pie: React.FC<{ x: number; y: number; s?: number; r?: number; calcetin?: string; dedos?: number }> = ({ x, y, s = 1, r = 0, calcetin, dedos = 0 }) => {
  const f = useCurrentFrame();
  const c = calcetin ?? PIELP;
  const w = Math.sin(f / 4) * 6 * dedos;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      <ellipse cx={0} cy={70} rx={260} ry={22} fill="#000" opacity={0.18} />
      <path d="M-230,-330 L-110,-330 L-100,-140 Q-40,-100 90,-80 Q210,-60 250,-10 Q270,40 220,60 L-190,60 Q-260,40 -255,-40 Q-250,-150 -230,-330 Z" fill={c} {...P} />
      <path d="M-200,-300 L-150,-300 L-140,-120 Q-90,-80 60,-60 L40,-30 Q-140,-60 -200,-140 Z" fill="#fff" opacity={0.2} />
      <path d="M-190,60 Q-100,30 80,40 L220,60 Z" fill={mix(c, '#000', 0.15)} />
      {!calcetin && <ellipse cx={-120} cy={-120} rx={20} ry={14} fill={PIELPS} />}
      {/* dedos */}
      {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={180 - k * 40} cy={-46 + k * 8 + (k % 2 ? w : -w)} rx={30 - k * 3} ry={26 - k * 2} fill={c} {...P} strokeWidth={5} />)}
      <ellipse cx={226} cy={-24 + w} rx={38} ry={32} fill={c} {...P} strokeWidth={5} />
      {!calcetin && <path d="M240,-40 q10,8 4,18" fill="none" stroke="#fff" strokeWidth={5} opacity={0.7} strokeLinecap="round" />}
    </g>
  );
};

/** Zapato tenis de perfil (mira a la derecha); abre = cuánto sale vapor */
const Zapato: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; vapor?: number; cara?: 'feliz' | 'mareado' | 'no' }> = ({ x, y, s = 1, r = 0, c = '#3f7fe0', vapor = 0, cara = 'no' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      <ellipse cx={0} cy={70} rx={270} ry={22} fill="#000" opacity={0.2} />
      {vapor > 0 && <Olor x={-120} y={-150} s={0.9} o={vapor} />}
      <path d="M-240,-170 Q-200,-200 -120,-190 L-60,-120 Q40,-110 150,-70 Q260,-40 260,20 L-250,20 Q-270,-90 -240,-170 Z" fill={c} {...P} />
      <path d="M-180,-170 Q-140,-150 -110,-185" fill="none" stroke={INK} strokeWidth={6} />
      <ellipse cx={-170} cy={-178} rx={60} ry={18} fill="#2a1a24" {...P} strokeWidth={5} />
      <path d="M-250,20 L262,20 Q270,60 230,66 L-240,66 Q-262,60 -250,20 Z" fill="#f4f1ea" {...P} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-60 + k * 40},${-118 + k * 8} l30,-14`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}
      <path d="M-40,-40 Q60,-30 120,0" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
      <path d="M-220,-120 Q-180,-150 -140,-140" fill="none" stroke="#fff" strokeWidth={8} opacity={0.35} strokeLinecap="round" />
      {cara !== 'no' && <g transform="translate(120,-30)">
        {cara === 'feliz' ? <><circle cx={-24} cy={0} r={9} fill={INK} /><circle cx={24} cy={0} r={9} fill={INK} /><path d="M-18,22 Q0,36 18,22" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></>
          : <><path d={`M-34,-8 l20,16 m0,-16 l-20,16 M14,-8 l20,16 m0,-16 l-20,16`} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 4 % 360},0,0)`} /><path d="M-16,26 q8,-8 16,0 q8,8 16,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></>}
      </g>}
    </g>
  );
};

/** Planta del pie vista desde abajo (dedos arriba); n = cuántos poros visibles (0-1) */
const PlantaPie: React.FC<{ x: number; y: number; s?: number; poros?: number; brillo?: number }> = ({ x, y, s = 1, poros = 0, brillo = 0 }) => {
  const f = useCurrentFrame();
  const id = 'pp' + Math.round(x) + Math.round(y);
  const pts = Array.from({ length: 140 }).map((_, i) => [(rnd(i) - 0.5) * 300, (rnd(i + 50) - 0.5) * 760] as [number, number]);
  const dentro = (px: number, py: number) => (px * px) / (150 * 150) + ((py - 20) * (py - 20)) / (380 * 380) < 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id={id} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffdcc0" /><stop offset="1" stopColor={PIELPS} /></radialGradient></defs>
      <path d="M-40,-330 Q130,-360 160,-160 Q180,0 130,180 Q110,380 0,400 Q-120,400 -130,240 Q-140,100 -150,-40 Q-170,-300 -40,-330 Z" fill={`url(#${id})`} {...P} />
      {/* arco */}
      <path d="M-150,-20 Q-90,60 -110,200" fill="none" stroke={PIELPS} strokeWidth={30} strokeLinecap="round" opacity={0.7} />
      {/* dedos */}
      {[[-60, -390, 52], [25, -410, 40], [85, -385, 34], [128, -350, 30], [158, -300, 26]].map(([cx, cy, r], i) =>
        <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 1.2} fill="#ffd2b4" {...P} strokeWidth={5} />)}
      {brillo > 0 && <path d="M-40,-330 Q130,-360 160,-160 Q180,0 130,180 Q110,380 0,400 Q-120,400 -130,240 Q-140,100 -150,-40 Q-170,-300 -40,-330 Z" fill="#7ed957" opacity={0.25 * brillo + 0.08 * Math.sin(f / 4)} />}
      {pts.filter(([px, py]) => dentro(px, py)).map(([px, py], i, arr) => i / arr.length < poros &&
        <circle key={i} cx={px} cy={py} r={7} fill="#6ec8ff" stroke={INK} strokeWidth={2.5} />)}
      <ellipse cx={-50} cy={-250} rx={40} ry={18} fill="#fff" opacity={0.35} />
    </g>
  );
};

/** Lámina: corte de la piel de la planta con capa córnea gruesa, poros de sudor y glándula ecrina enrollada */
const PielLamina: React.FC<{ y?: number; escamas?: number; sudor?: number; hongo?: number; pela?: number }> = ({ y = 1180, escamas = 1, sudor = 1, hongo = 0, pela = 0 }) => {
  const f = useCurrentFrame();
  const sup = (x: number) => y + Math.sin(x / 70) * 14 + Math.sin(x / 23) * 4;
  const d = 'M-200,' + sup(-200) + Array.from({ length: 30 }).map((_, k) => ` L${-200 + k * 55},${sup(-200 + k * 55)}`).join('') + ' L1400,2400 L-200,2400 Z';
  return (
    <g>
      <defs>
        <linearGradient id="pielL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe0c4" /><stop offset="0.25" stopColor="#f6b89a" /><stop offset="0.6" stopColor="#ef9ea8" /><stop offset="1" stopColor="#c86a7a" /></linearGradient>
      </defs>
      <path d={d} fill="url(#pielL)" {...P} />
      {/* capa córnea en láminas */}
      {[0, 1, 2, 3].map((k) => <path key={k} d={'M-200,' + (sup(-200) + 26 + k * 24) + Array.from({ length: 30 }).map((_, j) => ` L${-200 + j * 55},${sup(-200 + j * 55) + 26 + k * 24}`).join('')} fill="none" stroke="#d8906a" strokeWidth={5} opacity={0.6} />)}
      {/* ductos y glándulas ecrinas */}
      {[220, 540, 860].map((gx, i) => {
        const gy = y + 520;
        return <g key={i}>
          <path d={`M${gx},${sup(gx)} q30,80 0,160 q-30,80 0,160 q30,60 0,${gy - sup(gx) - 320}`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
          <path d={`M${gx},${sup(gx)} q30,80 0,160 q-30,80 0,160 q30,60 0,${gy - sup(gx) - 320}`} fill="none" stroke="#9ad8ff" strokeWidth={14} strokeLinecap="round" />
          <g transform={`translate(${gx},${gy + 40})`}>
            {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={Math.cos(k * 1.3) * 40} cy={Math.sin(k * 1.3) * 26} rx={50} ry={30} fill="#7ac0f0" {...P} strokeWidth={5} />)}
            <ellipse cx={-14} cy={-12} rx={18} ry={8} fill="#fff" opacity={0.5} />
          </g>
          {sudor > 0 && [0, 1].map((k) => {
            const u = ((f + k * 22 + i * 9) % 44) / 44;
            return <Gota key={k} x={gx + Math.sin(u * 8) * 10} y={gy - u * (gy - sup(gx)) + 20} s={1.4} o={sudor * (u < 0.95 ? 1 : 0)} />;
          })}
          {sudor > 0 && <Gota x={gx + 20} y={sup(gx) - 30 - Math.abs(Math.sin(f / 8 + i)) * 20} s={2.2} o={sudor} />}
        </g>;
      })}
      {/* escamas de piel muerta */}
      {escamas > 0 && Array.from({ length: 9 }).map((_, k) => {
        const ex = 60 + k * 115 + rnd(k) * 40;
        return <path key={k} transform={`translate(${ex},${sup(ex) - 10 - pela * k % 3 * 30}) rotate(${(rnd(k + 9) - 0.5) * 40 + pela * 30})`} d="M-34,0 Q-20,-22 10,-18 Q36,-14 34,2 Q10,12 -34,0 Z" fill="#fff2dc" stroke={INK} strokeWidth={4} opacity={escamas} />;
      })}
      {/* hongo: filamentos que se meten en la piel */}
      {hongo > 0 && Array.from({ length: 6 }).map((_, k) => {
        const hx = 120 + k * 170;
        const dd = `M${hx},${sup(hx)} q-30,60 10,120 q40,50 -10,110 M${hx + 5},${sup(hx) + 60} q50,20 60,70 M${hx},${sup(hx) + 150} q-60,20 -70,60`;
        return <g key={k}>
          <path d={dd} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - hongo)} />
          <path d={dd} fill="none" stroke="#e8e070" strokeWidth={7} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - hongo)} />
        </g>;
      })}
    </g>
  );
};

/** Rueda de queso con rebanada abierta y agujeros; cara opcional */
const Queso: React.FC<{ x: number; y: number; s?: number; cara?: boolean; corteza?: string }> = ({ x, y, s = 1, cara = false, corteza = '#e89a3c' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={110} rx={250} ry={30} fill="#000" opacity={0.2} />
      <path d="M-230,-40 L-230,60 Q0,150 230,60 L230,-40 Z" fill={corteza} {...P} />
      <ellipse cx={0} cy={-40} rx={230} ry={90} fill={QUESO} {...P} />
      <path d="M0,-40 L230,-40 L230,60 L0,40 Z" fill={QUESO} {...P} strokeWidth={5} />
      <path d="M0,-40 L130,-114 Q200,-90 230,-40 Z" fill="#2a1a24" opacity={0.5} />
      {[[60, 0, 16], [150, 20, 12], [190, -10, 10], [100, 30, 9]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 1.2} fill={QUESOS} stroke={INK} strokeWidth={3} />)}
      {[[-120, -50, 18], [-40, -70, 12], [-150, -10, 10], [-60, -20, 14]].map(([cx, cy, r], i) => <ellipse key={'t' + i} cx={cx} cy={cy} rx={r * 1.4} ry={r * 0.7} fill={QUESOS} stroke={INK} strokeWidth={3} />)}
      <ellipse cx={-100} cy={-80} rx={60} ry={14} fill="#fff" opacity={0.35} />
      {cara && <g transform={`translate(-80,40) rotate(${Math.sin(f / 6) * 4})`}>
        <circle cx={-30} cy={0} r={12} fill={INK} /><circle cx={30} cy={0} r={12} fill={INK} />
        <circle cx={-26} cy={-4} r={4} fill="#fff" /><circle cx={34} cy={-4} r={4} fill="#fff" />
        <path d="M-20,24 Q0,40 20,24" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </g>}
    </g>
  );
};

/** Botella de vinagre */
const Vinagre: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse cx={0} cy={180} rx={120} ry={20} fill="#000" opacity={0.2} />
    <rect x={-30} y={-260} width={60} height={50} rx={10} fill="#c8402a" {...P} />
    <path d="M-30,-210 L30,-210 L30,-150 Q100,-110 100,-40 L100,170 Q100,190 80,190 L-80,190 Q-100,190 -100,170 L-100,-40 Q-100,-110 -30,-150 Z" fill="#e8d070" fillOpacity={0.9} {...P} />
    <rect x={-100} y={-10} width={200} height={110} fill="#f4f1ea" {...P} strokeWidth={5} />
    <path d="M-60,40 Q0,10 60,40 Q0,80 -60,40 Z" fill="#8ab84a" stroke={INK} strokeWidth={4} />
    <path d="M-70,-60 L-70,150" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.4} />
  </g>
);

/** Cabeza de ajo con carita */
const Ajo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse cx={0} cy={130} rx={150} ry={20} fill="#000" opacity={0.2} />
    <path d="M-20,-150 Q0,-200 20,-150 L14,-110 L-14,-110 Z" fill="#e8dcc0" {...P} strokeWidth={5} />
    <path d="M0,-120 Q-160,-90 -150,30 Q-140,130 0,130 Q140,130 150,30 Q160,-90 0,-120 Z" fill="#f8f2e4" {...P} />
    {[-80, -30, 30, 80].map((dx, i) => <path key={i} d={`M${dx * 0.4},-110 Q${dx},0 ${dx * 0.6},125`} fill="none" stroke="#d8c8b0" strokeWidth={5} />)}
    <path d="M-110,-40 Q-120,20 -90,60" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
    <path d="M-40,-10 l20,10 l-20,10 M40,-10 l-20,10 l20,10" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-20,50 q10,-10 20,0 q10,10 20,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Toalla doblada */
const Toalla: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#ff8ab0' }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-140} y={-60} width={280} height={120} rx={30} fill={c} {...P} />
    <path d="M-140,-10 L140,-10 M-140,30 L140,30" stroke="#fff" strokeWidth={8} opacity={0.6} />
    <path d="M-120,-40 Q0,-56 120,-40" fill="none" stroke="#fff" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
  </g>
);

/** Calcetín */
const Calcetin: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#f4f1ea' }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <path d="M-60,-220 L60,-220 L60,20 Q60,60 110,70 Q200,90 200,140 Q200,190 120,190 L-20,190 Q-60,190 -60,140 Z" fill={c} {...P} />
    <rect x={-60} y={-220} width={120} height={60} fill="#ff7a5a" {...P} strokeWidth={5} />
    <path d="M-60,-150 L60,-150 M-60,-130 L60,-130" stroke="#3f9fe0" strokeWidth={8} />
    <path d="M80,190 Q140,150 200,150" fill="none" stroke="#ff7a5a" strokeWidth={30} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Planta de algodón */
const Algodon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,200 L0,-60 M0,40 Q-60,0 -90,-60 M0,0 Q60,-20 90,-80" fill="none" stroke="#6a4a2a" strokeWidth={14} strokeLinecap="round" />
    {[[0, -100], [-100, -100], [100, -120]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx},${cy})`}>
      <path d="M-40,30 L0,50 L40,30" fill="#4a8a3a" {...P} strokeWidth={4} />
      {[[-24, 0], [24, 0], [0, -22], [0, 14]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={30} fill="#fff" {...P} strokeWidth={4} />)}
      {[[-24, 0], [24, 0], [0, -22], [0, 14]].map(([a, b], j) => <circle key={'i' + j} cx={a} cy={b} r={25} fill="#fff" />)}
    </g>)}
  </g>
);

/** Cava de quesos: muros de piedra, repisas de madera con ruedas */
const Cava: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#5a4636" />
      {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => (
        <rect key={r + '-' + c} x={-400 + c * 170 + (r % 2) * 85} y={-300 + r * 100} width={160} height={90} rx={18} fill="#6e5844" stroke="#3a2a20" strokeWidth={4} opacity={0.9} />
      )))}
      <path d="M180,-300 Q540,380 900,-300" fill="#3a2a20" opacity={0.4} />
      {[700, 1030, 1360].map((sy, i) => <g key={i}>
        <rect x={-300} y={sy} width={1680} height={34} fill="#a8743a" {...P} />
        {Array.from({ length: 6 }).map((_, k) => <g key={k} transform={`translate(${-60 + k * 230},${sy - 70})`}>
          <path d="M-90,-30 L-90,50 Q0,80 90,50 L90,-30 Z" fill={k % 2 ? '#e8a03c' : '#d8c070'} {...P} strokeWidth={5} />
          <ellipse cx={0} cy={-30} rx={90} ry={30} fill={k % 2 ? '#f0b850' : '#ecd890'} {...P} strokeWidth={5} />
          <ellipse cx={-30} cy={-38} rx={30} ry={8} fill="#fff" opacity={0.3} />
        </g>)}
      </g>)}
      {/* farol cálido */}
      <circle cx={540} cy={560} r={220 + Math.sin(f / 6) * 10} fill="#ffc870" opacity={0.18} />
      <rect x={510} y={500} width={60} height={90} rx={12} fill="#ffd870" {...P} strokeWidth={5} />
      {children}
    </g>
  );
};

/** Interior del zapato como spa: azulejos, jacuzzi de sudor y vapor */
const ZapatoSpa: React.FC<{ children?: React.ReactNode; tibio?: number }> = ({ children, tibio = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#2a4a8a" />
      {/* pared del zapato vista por dentro: costuras */}
      <path d="M-400,560 Q540,380 1480,560" fill="none" stroke="#1a2a5a" strokeWidth={60} />
      {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={-300 + i * 100} y1={500} x2={-280 + i * 100} y2={520} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
      {/* plantilla (piso) */}
      <rect x={-400} y={1360} width={1880} height={1000} fill="#c8b090" {...P} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-300 + (i % 10) * 170 + (Math.floor(i / 10) % 2) * 80} cy={1430 + Math.floor(i / 10) * 90} r={14} fill="#a89070" />)}
      {/* jacuzzi de sudor */}
      <ellipse cx={540} cy={1360} rx={440} ry={110} fill="#6ec8ff" {...P} />
      <ellipse cx={540} cy={1350} rx={400} ry={84} fill="#9ad8ff" />
      {Array.from({ length: 10 }).map((_, i) => {
        const u = ((f * 1.6 + i * 13) % 60) / 60;
        return <circle key={i} cx={200 + rnd(i) * 680} cy={1360 - u * 40} r={10 + 10 * u} fill="#fff" opacity={0.7 * (1 - u)} stroke={INK} strokeWidth={2} />;
      })}
      {/* vapor */}
      {Array.from({ length: 7 }).map((_, i) => {
        const u = ((f * 1.2 + i * 17) % 100) / 100;
        return <circle key={'v' + i} cx={180 + i * 120 + Math.sin(u * 6 + i) * 30} cy={1240 - u * 600} r={50 + u * 70} fill="#fff" opacity={0.25 * (1 - u) * tibio} />;
      })}
      {/* termómetro */}
      <g transform="translate(940,820)">
        <rect x={-30} y={-200} width={60} height={300} rx={30} fill="#fff" {...P} />
        <rect x={-14} y={-140 + (1 - tibio) * 140} width={28} height={240 - (1 - tibio) * 140} rx={14} fill="#ff5a3a" />
        <circle cx={0} cy={120} r={50} fill="#ff5a3a" {...P} />
      </g>
      {children}
    </g>
  );
};

/** Gráfica de barras de glándulas por cm² (planta ≈ 600, espalda ≈ 60) */
const Barras: React.FC<{ t: number }> = ({ t }) => {
  const datos: [string, number, string][] = [['#ff9a3c', 1, 'Planta'], ['#7a9ac8', 0.18, 'Brazo'], ['#9a7ac8', 0.12, 'Espalda']];
  return (
    <g>
      <Ejes x={170} y={1500} w={760} h={720} />
      {datos.map(([c, v, n], i) => {
        const h = 680 * v * Math.max(0, Math.min(1, t * 3 - i * 0.4));
        return <g key={i}>
          <rect x={230 + i * 240} y={1500 - h} width={170} height={h} rx={14} fill={c} {...P} />
          <rect x={250 + i * 240} y={1500 - h + 14} width={30} height={Math.max(0, h - 30)} rx={10} fill="#fff" opacity={0.3} />
          <Callout x={315 + i * 240} y={1500 - h + 10} tx={315 + i * 240 + (i === 0 ? 120 : 40)} ty={1500 - h - 70 - i * 10} t={n} o={t > 0.6 ? 1 : 0} s={1} />
        </g>;
      })}
    </g>
  );
};

/** Hongo caricatura (dermatofito): bolita amarilla con filamentos y antifaz */
const Hongo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y - Math.abs(Math.sin(f / 6)) * 14}) scale(${s})`}>
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M0,0 q${Math.cos(k) * 80},${Math.sin(k) * 60 + 40} ${Math.cos(k + 0.4) * 140},${Math.sin(k + 0.4) * 100 + 60}`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={'c' + k} d={`M0,0 q${Math.cos(k) * 80},${Math.sin(k) * 60 + 40} ${Math.cos(k + 0.4) * 140},${Math.sin(k + 0.4) * 100 + 60}`} fill="none" stroke="#e8e070" strokeWidth={7} strokeLinecap="round" />)}
      <circle r={90} fill="#e8e070" {...P} />
      <ellipse cx={-30} cy={-40} rx={30} ry={14} fill="#fff" opacity={0.4} />
      <path d="M-70,-20 Q0,-50 70,-20 L60,10 Q0,-10 -60,10 Z" fill={INK} />
      <circle cx={-30} cy={-8} r={9} fill="#fff" /><circle cx={30} cy={-8} r={9} fill="#fff" />
      <path d="M-26,40 Q0,26 26,40" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// ======================= planos =======================
const P1: React.FC = () => { // Tus pies huelen a queso porque tienen bacterias
  const f = useCurrentFrame();
  const dentro = f >= 40;
  const z = ip(f, [8, 38], [1.0, 5.0]);
  return (
    <Stage colores={['#9a6ab8', '#1a0e24']} bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [8, 38], [540, 800])} cy={ip(f, [8, 38], [1100, 1600])} s={z}>
          <Sala>
            <Sillon x={420} y={1180} w={760} />
            <Persona r={ROSA} x={360} y={1250} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.6] }} brazoI={abajoI} brazoD={{ e: [220, 60], m: [300, -60], mano: 'abierta' }} />
            <Pie x={760} y={1600} s={0.75} r={-12} dedos={1} />
            <Olor x={800} y={1480} s={0.8} />
            <Zapato x={250} y={1640} s={0.5} r={-20} />
          </Sala>
        </Cam>
      ) : (
        <Info c={['#ffb070', '#4a1a10']} tarjeta={false} s={ip(f, [40, 66], [1.5, 1.05])} cy={1180}>
          <PielLamina y={1120} sudor={0.6} />
          {[180, 420, 660, 900].map((bx, i) => <Bacilo key={i} x={bx} y={1000} s={0.9} rot={(i - 1.5) * 14} c={BREVI} baila={1} seed={i} ojos="feliz" boca="grande" />)}
          <Impacto x={540} y={1050} t={(f - 40) / 14} r={440} c="#ffd23f" />
        </Info>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // parientes de las del queso.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffc04a', '#5a2a08']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 42], [1.0, 1.08])}>
        <Cava>
          <Queso x={700} y={1330} s={1.1 * pop(f, 0)} cara />
          <Bacilo x={300} y={1220} s={1.2} c={BREVI} rot={14} ojos="feliz" boca="grande" baila={0.5} />
          <Bacilo x={600} y={1110} s={0.8} c="#ffb860" rot={-10} ojos="feliz" boca="sonrisa" baila={0.6} seed={2} />
          <Bacilo x={880} y={1130} s={0.8} c="#ffb860" rot={10} ojos="feliz" boca="sonrisa" baila={0.6} seed={4} />
          {/* corazones de familia */}
          {[0, 1, 2].map((k) => <path key={k} transform={`translate(${440 + k * 140},${960 - ((f * 2 + k * 20) % 80)}) scale(${0.8 * pop(f, 8 + k * 5)})`} d="M0,20 C-40,-10 -30,-44 0,-26 C30,-44 40,-10 0,20 Z" fill="#ff5a7a" stroke={INK} strokeWidth={4} />)}
        </Cava>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo raro es que el sudor,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5ad0c0', '#0a2a28']} bokeh={false}>
      <Cam cx={ip(f, [0, 57], [540, 600])} cy={1080} s={ip(f, [0, 57], [1.0, 1.12])}>
        <Laboratorio>
          <Persona r={LUPE} x={330} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'picaro', mira: [1, -0.3] }} brazoI={abajoI} brazoD={{ e: [220, 0], m: [300, -180], mano: 'abierta' }} />
          {/* tubo de ensayo con una gota de sudor */}
          <g transform={`translate(${330 + 300 * 0.85},${1260 - 180 * 0.85 - 120}) rotate(${Math.sin(f / 8) * 6})`}>
            <rect x={-34} y={-150} width={68} height={240} rx={34} fill="#dff4ff" fillOpacity={0.7} {...P} />
            <path d="M-28,20 L28,20 L28,56 A28,28 0 0 1 -28,56 Z" fill="#6ec8ff" />
            <rect x={-20} y={-130} width={10} height={160} rx={5} fill="#fff" opacity={0.6} />
          </g>
          <g transform={`translate(780,1000) scale(${1.6 * pop(f, 10)})`}>
            <Gota x={0} y={0} s={4} />
            <circle cx={-18} cy={10} r={7} fill={INK} /><circle cx={18} cy={10} r={7} fill={INK} />
            <path d="M-12,34 Q0,44 12,34" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          </g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // solito, casi no huele.
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2a4a']} tarjeta={false} s={ip(f, [0, 58], [1.0, 1.08])}>
      <g transform={`translate(380,1120) scale(${2.2})`}>
        <Gota x={0} y={0} s={5} />
        <circle cx={-22} cy={20} r={8} fill={INK} /><circle cx={22} cy={20} r={8} fill={INK} />
        <path d="M-14,48 Q0,58 14,48" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
      <NarizOlor x={880} y={1000} s={1.3} o={0} />
      <path d="M560,1080 q40,-30 80,0 q40,30 80,0" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeDasharray="10 22" opacity={0.6} />
      <Palomita x={540} y={1560} s={1.8 * pop(f, 20)} />
      <Cifra x={540} y={760} texto="0" s={0.9 * pop(f, 26)} />
    </Info>
  );
};

const P5: React.FC = () => { // Cada pie tiene unas doscientas cincuenta mil glándulas de sudor,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a6a', '#4a1408']} tarjeta={false} s={ip(f, [0, 120], [1.15, 1.0])}>
      <PlantaPie x={540} y={1240} s={1.05} poros={lin(f, [10, 100], [0, 1])} />
      <Callout x={560} y={1300} tx={620} ty={1600} t="Glándulas" o={pop(f, 50)} s={1.3} />
      <Cifra x={540} y={650} texto="250 000" s={0.62 * pop(f, 40)} />
    </Info>
  );
};

const P6: React.FC = () => { // más que casi cualquier parte del cuerpo.
  const f = useCurrentFrame();
  return (
    <Info c={['#7ad89a', '#0a3018']} s={ip(f, [0, 72], [1.0, 1.04])}>
      <Barras t={lin(f, [0, 40], [0, 1])} />
      <g transform="translate(860,700) scale(0.5)"><Pie x={0} y={0} s={0.8} /></g>
    </Info>
  );
};

const P7: React.FC = () => { // Encierras ese sudor en un zapato tibio
  const f = useCurrentFrame();
  const mete = ip(f, [6, 40], [0, 1]);
  return (
    <Stage colores={['#ff9a5a', '#3a1008']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 85], [1080, 1250])} s={ip(f, [0, 85], [1.0, 1.25])}>
        <Sala>
          <Persona r={CHEMA} x={380} y={1200} s={0.8} inclina={-8} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 1] }} brazoI={{ e: [140, 260], m: [300, 380], mano: 'puño' }} brazoD={{ e: [260, 240], m: [380, 400], mano: 'puño' }} />
          <Zapato x={620} y={1620} s={0.75} c="#3a6ad0" />
          <g opacity={1 - mete * 0.95}><Pie x={ip(f, [6, 40], [700, 660])} y={ip(f, [6, 40], [1450, 1590])} s={0.62} /></g>
          <Gota x={760} y={1500 - ((f * 3) % 60)} s={2} o={1 - mete} />
          {/* termómetro tibio */}
          <g transform={`translate(900,1260) scale(${0.6 * pop(f, 30)})`}>
            <rect x={-30} y={-200} width={60} height={300} rx={30} fill="#fff" {...P} />
            <rect x={-14} y={ip(f, [30, 70], [60, -150])} width={28} height={ip(f, [30, 70], [40, 250])} rx={14} fill="#ff5a3a" />
            <circle cx={0} cy={120} r={50} fill="#ff5a3a" {...P} />
          </g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // todo el día,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd04a', '#5a3008']} bokeh={false}>
      <Cam cx={540} cy={1080} s={1.0}>
        <Cocina barraY={1640}>
          <Reloj x={540} y={800} r={200} hora={ip(f, [0, 24], [8, 20])} cara ojos="sueño" />
          <Persona r={CHEMA} x={540} y={1330} s={0.75} cabeza={{ boca: 'plana', cejas: 'cansado', sudor: 1 }} brazoI={abajoI} brazoD={abajoD} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // y se vuelve un spa para bacterias.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5a8ae0', '#0a1a3a']} bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 70], [1.15, 1.0])}>
        <ZapatoSpa>
          <Bacilo x={330} y={1300} s={0.9} c={BREVI} rot={-20} ojos="cerrados" boca="sonrisa" />
          <Toalla x={330} y={1150} s={0.5} c="#fff" />
          <Bacilo x={560} y={1310} s={0.85} c="#ffb860" rot={10} ojos="feliz" boca="grande" baila={0.3} seed={1} />
          <Bacilo x={780} y={1300} s={0.9} c={BREVI} rot={18} ojos="cerrados" boca="sonrisa" seed={3} />
          <Toalla x={790} y={1150} s={0.5} c="#ff8ab0" r={10} />
          {/* rodajas de pepino en los ojos de una */}
          <circle cx={760} cy={1265} r={18} fill="#8ad84a" stroke={INK} strokeWidth={4} /><circle cx={800} cy={1272} r={18} fill="#8ad84a" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => <Bacilo key={k} x={-40 + k * 380 + rnd(k) * 60} y={ip(f, [0, 30], [800, 1400]) + k * 0 - 200} s={0.5 * pop(f, 6 + k * 6)} c="#ffb860" rot={k * 30 + f * 3} ojos="feliz" boca="grande" seed={k} />)}
        </ZapatoSpa>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Ahí viven las Brevibacterium,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffa060', '#3a1008']} tarjeta={false} s={ip(f, [0, 60], [1.6, 1.0])} cy={ip(f, [0, 60], [1250, 1100])}>
      <PielLamina y={1300} sudor={0.8} />
      <g>
        <ellipse cx={540} cy={1000} rx={360} ry={360} fill="#fff" opacity={0.12} />
        <Bacilo x={540} y={1040} s={2.2} c={BREVI} rot={-8} ojos="feliz" boca="grande" baila={0.3} />
        {/* gorrito de chef: el «maestro quesero» */}
        <g transform="translate(540,780)">
          <rect x={-70} y={-20} width={140} height={60} fill="#fff" {...P} />
          {[-50, 0, 50].map((dx, i) => <circle key={i} cx={dx} cy={-50} r={50} fill="#fff" {...P} />)}
          {[-50, 0, 50].map((dx, i) => <circle key={'i' + i} cx={dx} cy={-44} r={44} fill="#fff" />)}
        </g>
        <Bacilo x={220} y={1200} s={0.7} c="#ffb860" rot={-20} seed={2} baila={0.6} ojos="feliz" boca="sonrisa" />
        <Bacilo x={870} y={1210} s={0.7} c="#ffb860" rot={20} seed={5} baila={0.6} ojos="feliz" boca="sonrisa" />
      </g>
      <Callout x={220} y={1200} tx={260} ty={1580} t="Brevibacterium" o={pop(f, 14)} s={1.3} />
    </Info>
  );
};

const P11: React.FC = () => { // primas de las que maduran la corteza de algunos quesos.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffc04a', '#4a2008']} bokeh={false}>
      <Cam cx={ip(f, [0, 87], [460, 640])} cy={1100} s={ip(f, [0, 87], [1.0, 1.15])}>
        <Cava>
          <Queso x={620} y={1640} s={1.3} corteza="#e8783c" />
          {/* bacterias en la corteza */}
          {[0, 1, 2, 3].map((k) => <Bacilo key={k} x={380 + k * 120} y={1640 + 40 + (k % 2) * 20} s={0.38} c="#ff7a3c" rot={(k - 1.5) * 20} ojos="feliz" boca="grande" baila={0.8} seed={k} />)}
          <Bacilo x={180} y={1300} s={0.9} c={BREVI} rot={12} ojos="feliz" boca="grande" baila={0.5} />
          <Persona r={ROSA} x={860} y={1240} s={0.75} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0.5] }} brazoI={{ e: [-220, 40], m: [-330, -80], mano: 'señala' }} brazoD={abajoD} />
        </Cava>
      </Cam>
      <Callout x={600} y={1710} tx={330} ty={1560} t="Corteza" o={pop(f, 30)} s={1.2} />
    </Stage>
  );
};

const P12: React.FC = () => { // Se comen piel muerta
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#4a1a08']} tarjeta={false} s={ip(f, [0, 36], [1.2, 1.1])} cy={1150}>
      <PielLamina y={1200} sudor={0.3} />
      {[260, 540, 820].map((bx, i) => <g key={i}>
        <Bacilo x={bx} y={1050} s={1.0} c={BREVI} rot={(i - 1) * 12} ojos="feliz" boca={f % 10 < 5 ? 'grande' : 'o'} seed={i} />
        <path transform={`translate(${bx + 50},${1110}) rotate(${-20 + i * 10}) scale(${1 - lin(f, [0, 36], [0, 0.8])})`} d="M-34,0 Q-20,-22 10,-18 Q36,-14 34,2 Q10,12 -34,0 Z" fill="#fff2dc" stroke={INK} strokeWidth={4} />
      </g>)}
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={300 + k * 120 + Math.sin(f / 3 + k) * 20} cy={980 - ((f * 3 + k * 9) % 60)} r={6} fill="#fff2dc" stroke={INK} strokeWidth={2} />)}
      <Callout x={140} y={1180} tx={240} ty={1500} t="Piel muerta" o={pop(f, 6)} s={1.2} />
    </Info>
  );
};

const P13: React.FC = () => { // y sudor,
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2a4a']} tarjeta={false} s={ip(f, [0, 23], [1.1, 1.2])}>
      <PielLamina y={1260} escamas={0} sudor={1} />
      <Bacilo x={540} y={1080} s={1.6} c={BREVI} ojos="cerrados" boca="o" />
      {/* popote a una gota */}
      <path d="M560,1110 L700,1200" stroke="#ff5a7a" strokeWidth={16} strokeLinecap="round" />
      <Gota x={720} y={1240} s={3 * (1 - lin(f, [0, 23], [0, 0.5]))} />
    </Info>
  );
};

const P14: React.FC = () => { // y sueltan gases
  const f = useCurrentFrame();
  return (
    <Info c={['#c8d84a', '#2a3008']} tarjeta={false}>
      <PielLamina y={1340} escamas={0.6} sudor={0.4} />
      {[300, 780].map((bx, i) => <Bacilo key={i} x={bx} y={1180} s={1.1} c={BREVI} rot={(i ? 1 : -1) * 10} ojos="cerrados" boca="sonrisa" seed={i} />)}
      {[0, 1, 2].map((k) => <Gas key={k} x={300 + k * 240} y={ip(f, [0, 33], [1100, 800]) - k * 40} s={0.9 * pop(f, k * 5)} />)}
    </Info>
  );
};

const Olorcito: React.FC<{ c: [string, string]; hijo: React.ReactNode; gas?: string }> = ({ c, hijo, gas = '#c8d84a' }) => {
  const f = useCurrentFrame();
  return (
    <Info c={c} tarjeta={false} s={ip(f, [0, 30], [1.15, 1.0])}>
      <Gas x={300} y={1300} s={1.6} c={gas} />
      <g transform={`translate(680,1120) scale(${pop(f, 2)})`}>{hijo}</g>
      <Olor x={680} y={1350} s={0.8} c={gas} />
    </Info>
  );
};
const P15: React.FC = () => <Olorcito c={['#ffd04a', '#4a3008']} hijo={<Queso x={0} y={0} s={1.0} cara />} gas="#ffe070" />; // con olor a queso,
const P16: React.FC = () => <Olorcito c={['#c8e070', '#2a3a08']} hijo={<Vinagre x={0} y={0} s={1.2} r={8} />} gas="#d8e870" />; // a vinagre
const P17: React.FC = () => <Olorcito c={['#e8d0ff', '#2a1a3a']} hijo={<Ajo x={0} y={0} s={1.4} r={-6} />} gas="#d8c8f0" />; // y a ajo.

const P18: React.FC = () => { // La solución:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#c8a070', '#3a2008']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 34], [1.0, 1.06])}>
        <Aula pizarron={<g>
          <Paso x={260} y={640} n={1} s={1.2 * pop(f, 4)} />
          <Paso x={540} y={640} n={2} s={1.2 * pop(f, 9)} />
          <Paso x={820} y={640} n={3} s={1.2 * pop(f, 14)} />
          <g transform="translate(540,900) scale(0.35)"><Pie x={0} y={0} s={1} /></g>
        </g>}>
          <Persona r={LUPE} x={760} y={1400} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.5] }} brazoI={{ e: [-220, -40], m: [-330, -240], mano: 'señala' }} brazoD={abajoD} />
          <Persona r={ROSA} x={250} y={1500} s={0.65} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.6] }} brazoI={abajoI} brazoD={{ e: [200, 40], m: [160, -120], mano: 'abierta' }} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // lava y seca bien entre los dedos,
  const f = useCurrentFrame();
  const seca = f > 36;
  return (
    <Stage colores={['#5ac0d0', '#0a2a30']} bokeh={false}>
      <Cam cx={ip(f, [0, 74], [540, 640])} cy={ip(f, [0, 74], [1100, 1300])} s={ip(f, [0, 74], [1.0, 1.3])}>
        <Bano>
          <Persona r={ROSA} x={330} y={1200} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 1] }} brazoI={{ e: [140, 240], m: [380, 360], mano: 'abierta' }} brazoD={{ e: [260, 260], m: [460, 380], mano: 'abierta' }} />
          {/* tina con agua */}
          <rect x={460} y={1520} width={520} height={160} rx={40} fill="#f4f6f8" {...P} />
          <rect x={480} y={1530} width={480} height={50} rx={20} fill="#6ec8ff" />
          <Pie x={720} y={1480} s={0.55} dedos={1} />
          {!seca && [0, 1, 2, 3].map((k) => { const u = ((f + k * 9) % 36) / 36; return <circle key={k} cx={640 + k * 50} cy={1420 - u * 80} r={16} fill="#fff" stroke={INK} strokeWidth={3} opacity={1 - u} />; })}
          {seca && <Toalla x={ip(f, [36, 74], [780, 840]) + Math.sin(f / 2) * 20} y={1420} s={0.5} r={-20} c="#ff8ab0" />}
        </Bano>
      </Cam>
      <Paso x={940} y={560} n={1} s={1.1 * pop(f, 4)} />
    </Stage>
  );
};

const P20: React.FC = () => { // alterna zapatos
  const f = useCurrentFrame();
  const cual = f < 16;
  return (
    <Info c={['#ffa0c8', '#3a0a24']} tarjeta={false}>
      <Zapato x={540} y={cual ? 1000 : 1460} s={0.9} c="#3f7fe0" cara={cual ? 'feliz' : 'mareado'} vapor={cual ? 0 : 0.6} />
      <Zapato x={540} y={cual ? 1460 : 1000} s={0.9} c="#e8503a" cara={cual ? 'mareado' : 'feliz'} vapor={cual ? 0.6 : 0} />
      <path d={`M${180},${1000} C80,1150 80,1300 180,1460`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
      <path d={`M${900},${1460} C1000,1300 1000,1150 900,1000`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
      <Paso x={140} y={560} n={2} s={1.1} />
    </Info>
  );
};

const P21: React.FC = () => { // y usa calcetines de algodón.
  const f = useCurrentFrame();
  return (
    <Info c={['#8ad87a', '#0a3010']} tarjeta={false} s={ip(f, [0, 54], [1.0, 1.06])}>
      <Algodon x={300} y={1200} s={1.3 * pop(f, 0)} />
      <Calcetin x={720} y={1150} s={1.3 * pop(f, 10)} r={8} />
      <Palomita x={860} y={820} s={1.5 * pop(f, 26)} />
      <Paso x={140} y={560} n={3} s={1.1} />
    </Info>
  );
};

const P22: React.FC = () => { // Si hay comezón o la piel se pela,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage colores={['#e86a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540 + sx} cy={1100 + sy} s={1.05}>
        <Sala>
          <Sillon x={540} y={1180} w={800} c="#4a6a9a" />
          <Persona r={CHEMA} x={380} y={1240} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 1], sudor: 1 }} brazoI={abajoI} brazoD={{ e: [240, 220], m: [360 + Math.sin(f) * 30, 360], mano: 'abierta' }} />
          <Pie x={700} y={1580} s={0.62} r={-8} dedos={1} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${640 + k * 40},${1440 - (f * 2 + k * 10) % 30} l16,-20 l16,20`} fill="none" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />)}
        </Sala>
      </Cam>
      <g transform="translate(820,720)"><Lupa x={0} y={0} s={1.5} r={130}>
        <g transform="translate(-540,-1180)"><PielLamina y={1180} escamas={1} sudor={0} pela={ip(f, [0, 60], [0, 1])} /></g>
      </Lupa></g>
    </Stage>
  );
};

const P23: React.FC = () => { // puede ser hongo:
  const f = useCurrentFrame();
  return (
    <Info c={['#e8e070', '#3a3008']} tarjeta={false} s={ip(f, [0, 31], [1.3, 1.05])} cy={1150}>
      <PielLamina y={1260} escamas={0.8} sudor={0.2} hongo={lin(f, [0, 26], [0, 1])} />
      <Hongo x={540} y={1020} s={1.4 * pop(f, 4)} />
      <Callout x={300} y={1360} tx={340} ty={1620} t="Hongo" o={pop(f, 10)} s={1.3} />
    </Info>
  );
};

const P24: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 43], [1.0, 1.08])}>
        <Consultorio>
          <Persona r={LUPE} x={760} y={1230} s={0.8} inclina={10} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 1] }} brazoI={{ e: [-220, 160], m: [-330, 300], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={CHEMA} x={260} y={1230} s={0.75} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [1, 0.5] }} brazoI={abajoI} brazoD={abajoD} />
          <Pie x={470} y={1580} s={0.55} r={-6} />
          <Lupa x={600} y={1500} s={0.9 * pop(f, 6)} r={40} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // Así que, técnicamente,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a6ab8', '#1a0e24']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 53], [1100, 980])} s={ip(f, [0, 53], [1.0, 1.35])}>
        <Sala>
          <Sillon x={540} y={1180} w={820} />
          <Persona r={ROSA} x={400} y={1260} s={0.8} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [1, 0.2] }} brazoI={{ e: [-200, 100], m: [-60, -20], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={CHEMA} x={760} y={1280} s={0.78} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0.3] }} brazoI={abajoI} brazoD={abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // tus pies están haciendo queso artesanal.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffc04a', '#4a2008']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 120], [1.05, 0.95])}>
        <Cava>
          <Pie x={500} y={1420} s={1.1} dedos={1} />
          <Olor x={420} y={1180} s={0.8} />
          {/* bacterias queseras con gorrito sobre el pie */}
          {[0, 1, 2].map((k) => <Bacilo key={k} x={300 + k * 150} y={1230 - k * 20} s={0.45} c={BREVI} rot={(k - 1) * 15} ojos="feliz" boca="grande" baila={1} seed={k} />)}
          {/* ruedas de queso que salen en fila */}
          <Queso x={ip(f, [20, 60], [760, 860])} y={1680} s={0.55 * pop(f, 20)} />
          <Queso x={ip(f, [50, 90], [760, 860])} y={1540} s={0.45 * pop(f, 50)} />
          <Queso x={ip(f, [80, 110], [760, 870])} y={1420} s={0.38 * pop(f, 80)} />
          <Persona r={ROSA} x={190} y={1000} s={0.55} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 1] }} brazoI={abajoI} brazoD={{ e: [200, -20], m: [280, -160], mano: 'abierta' }} />
          <Persona r={CHEMA} x={850} y={1000} s={0.55} cabeza={{ boca: 'dientes', cejas: 'arriba', mira: [-1, 1] }} brazoI={{ e: [-200, 40], m: [-220, -120], mano: 'abierta' }} brazoD={abajoD} />
        </Cava>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [65, P2, 'destello'], [107, P3, 'barrido'], [164, P4, 'zoom'], [222, P5, 'iris'], [344, P6, 'barrido'],
  [416, P7, 'empuje'], [501, P8, 'fundido'], [525, P9, 'zoom'], [596, P10, 'zoom'], [657, P11, 'barrido'], [744, P12, 'zoom'],
  [780, P13, 'barrido'], [803, P14, 'destello'], [836, P15, 'barrido'], [863, P16, 'barrido'], [886, P17, 'destello'], [917, P18, 'iris'],
  [951, P19, 'barrido'], [1025, P20, 'empuje'], [1056, P21, 'barrido'], [1110, P22, 'destello'], [1174, P23, 'zoom'], [1205, P24, 'barrido'],
  [1248, P25, 'fundido'], [1301, P26, 'destello'],
];
const CLAVES = ['queso', 'sudor,', 'doscientas', 'zapato', 'Brevibacterium,', 'gases', 'solución:', 'hongo:', 'artesanal.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
