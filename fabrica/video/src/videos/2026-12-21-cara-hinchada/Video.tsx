/**
 * ¿Por qué cuando despiertas tienes la cara hinchada? (2026-12-21, pedido del usuario: guion humorístico, 1:10).
 * Protagonista: Ana (en albornoz al despertar). Secundarios: Diego (su roomie) y la Dra. Lupe.
 * Ciencia: retención normal de líquido durante la noche (Cleveland Clinic); acostado, el líquido intersticial ya no baja a los pies y
 * el drenaje linfático (que avanza con la contracción muscular) va más lento; la piel del párpado es de las más delgadas; la sal retiene
 * agua; se quita al levantarse; almohada extra, menos sal, frío. Alarma: dura días, duele, ronchas → médico; falta de aire → urgencias.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, CalleNavidad } from '../../lib/Invierno';
import { Cocina, Gimnasio } from '../../lib/Lugares';
import { Bano, Parque, RayoDolor } from '../../lib/Escenas2';
import { Recamara, Reloj, Plato } from '../../lib/Escenarios';
import { Cifra, Cobija } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita } from '../../lib/Anatomia';
import { H2O, Bola, DefsX } from '../2026-12-17-nervios-bano/Video';
import tiempos from './tiempos.json';

export const TOTAL = 2122;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const ANA_B: Rasgos = { ...REPARTO.ana, ropa: 'albornoz', color: '#f59ac0', colorS: '#d87aa0', color2: '#fff0f6', manga: 'larga' };
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'sudadera', color: '#7a5ad0', colorS: '#5a3ab0', color2: '#f4f1ea', manga: 'larga' };
const ANA_G: Rasgos = { ...REPARTO.ana, ropa: 'tirantes', color: '#3fb8a8', colorS: '#2a9888', manga: 'ninguna', accesorio: '#ff5aa0' };
const DIEGO: Rasgos = REPARTO.diego;
const LUPE: Rasgos = REPARTO.doctora;
const AGUA = '#4ab8f0';

// =============== utilería ===============
/** Cabeza de Ana hinchada: h 0-1 (bolsas bajo los ojos, cachetes de hámster, cara más ancha) */
const CaraHinchada: React.FC<{ x: number; y: number; s?: number; h: number; r?: Rasgos; boca?: 'sonrisa' | 'o' | 'ondulada' | 'plana' | 'grande' | 'dientes' | 'abierta'; cejas?: 'normal' | 'arriba' | 'preocupado' | 'cansado' | 'picaro'; parpado?: number; guino?: boolean; mira?: [number, number] }> =
  ({ x, y, s = 1, h, r = ANA_B, boca = 'o', cejas = 'preocupado', parpado = 0.35, guino = false, mira = [0, 0] }) => {
    const piel = r.piel, pielS = r.pielS;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {/* cachetes de hámster por detrás del contorno */}
        {h > 0 && [-1, 1].map((sg) => <ellipse key={sg} cx={sg * (110 + 22 * h)} cy={70} rx={44 + 40 * h} ry={40 + 34 * h} fill={piel} {...P} />)}
        <g transform={`scale(${1 + 0.12 * h},${1 + 0.03 * h})`}>
          <CabezaPersona r={r} boca={boca} cejas={cejas} parpado={parpado * (1 + h)} ojoGuino={guino} mira={mira} parpadea={!guino} />
        </g>
        {h > 0 && [-1, 1].map((sg) => <ellipse key={'c' + sg} cx={sg * (110 + 22 * h)} cy={70} rx={40 + 38 * h} ry={36 + 32 * h} fill={piel} />)}
        {h > 0 && [-1, 1].map((sg) => <ellipse key={'r' + sg} cx={sg * (120 + 22 * h)} cy={74} rx={26 + 14 * h} ry={16 + 8 * h} fill={r.cachete} opacity={0.75} />)}
        {/* bolsas bajo los ojos */}
        {h > 0 && [-1, 1].map((sg) => (
          <g key={'b' + sg}>
            <path d={`M${sg * 60 - 44},${10} Q${sg * 60},${10 + 46 * h} ${sg * 60 + 44},${10}`} fill={mix(piel, '#b07aa0', 0.25)} stroke={INK} strokeWidth={5} />
            <path d={`M${sg * 60 - 30},${18 + 6 * h} Q${sg * 60},${18 + 30 * h} ${sg * 60 + 30},${18 + 6 * h}`} fill="none" stroke={pielS} strokeWidth={4} />
            <ellipse cx={sg * 60 - 14} cy={16 + 12 * h} rx={10} ry={4} fill="#fff" opacity={0.6} />
          </g>
        ))}
      </g>
    );
  };

/** Abeja con carita que niega con la cabeza */
const Abeja: React.FC<{ x: number; y: number; s?: number; niega?: number }> = ({ x, y, s = 1, niega = 1 }) => {
  const f = useCurrentFrame();
  const ala = Math.sin(f * 1.8) * 20;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5) * 10}) scale(${s})`}>
      <ellipse cx={-30} cy={-70} rx={60} ry={30} fill="#e8f6ff" opacity={0.85} {...P} strokeWidth={4} transform={`rotate(${-20 + ala},-30,-70)`} />
      <ellipse cx={40} cy={-74} rx={60} ry={30} fill="#e8f6ff" opacity={0.85} {...P} strokeWidth={4} transform={`rotate(${20 - ala},40,-74)`} />
      <path d="M-110,10 L-150,20 L-110,32 Z" fill={INK} />
      <ellipse rx={120} ry={80} fill="#ffd23f" {...P} />
      {[-60, -10, 40].map((dx) => <path key={dx} d={`M${dx},-76 Q${dx + 16},0 ${dx},76`} stroke={INK} strokeWidth={22} fill="none" />)}
      <g transform={`translate(${100 + Math.sin(f / 3) * 12 * niega},-10)`}>
        <circle r={60} fill="#ffd23f" {...P} />
        <path d="M-20,-56 q-10,-40 -30,-50 M20,-56 q10,-40 30,-50" fill="none" stroke={INK} strokeWidth={5} />
        <circle cx={-50} cy={-106} r={9} fill={INK} /><circle cx={50} cy={-106} r={9} fill={INK} />
        <Ojitos y={-6} sep={22} r={13} tipo="normal" piel="#ffd23f" mira={[Math.sin(f / 3) * 0.6, 0]} />
        <Boquita y={26} tipo="plana" w={14} />
      </g>
    </g>
  );
};

/** Bomba de bicicleta con manguera; bombea 0-1 */
const Bomba: React.FC<{ x: number; y: number; s?: number; b: number; hacia: [number, number] }> = ({ x, y, s = 1, b, hacia }) => (
  <g>
    <path d={`M${x},${y + 230 * s} Q${(x + hacia[0]) / 2},${y + 420 * s} ${hacia[0]},${hacia[1]}`} fill="none" stroke={INK} strokeWidth={22} />
    <path d={`M${x},${y + 230 * s} Q${(x + hacia[0]) / 2},${y + 420 * s} ${hacia[0]},${hacia[1]}`} fill="none" stroke="#3a3a4c" strokeWidth={12} />
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-30} y={-40} width={60} height={270} rx={12} fill="#e8453a" {...P} />
      <rect x={-20} y={-30} width={14} height={240} rx={6} fill="#fff" opacity={0.35} />
      <rect x={-90} y={230} width={180} height={26} rx={10} fill="#3a3a4c" {...P} strokeWidth={5} />
      <g transform={`translate(0,${-b * 90})`}>
        <rect x={-8} y={-140} width={16} height={110} fill="#c8ccd8" {...P} strokeWidth={4} />
        <rect x={-90} y={-170} width={180} height={36} rx={16} fill="#3a3a4c" {...P} strokeWidth={5} />
      </g>
    </g>
  </g>
);

/** Sapo con ojos saltones */
const Sapo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const g = 1 + 0.12 * Math.abs(Math.sin(f / 4));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cy={150} rx={200} ry={24} fill="#000" opacity={0.25} />
      <ellipse cy={30} rx={190} ry={120} fill="#6cc04a" {...P} />
      <ellipse cy={90 * g} rx={110 * g} ry={50 * g} fill="#d8f0a0" {...P} strokeWidth={5} />
      {[-1, 1].map((sg) => <g key={sg} transform={`translate(${sg * 90},-80)`}>
        <circle r={70} fill="#6cc04a" {...P} />
        <circle r={52} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={sg * 8} cy={6} r={28} fill={INK} /><circle cx={sg * 8 - 10} cy={-6} r={10} fill="#fff" />
      </g>)}
      <path d="M-120,40 Q0,100 120,40" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/** Hámster con cachetes llenos */
const Hamster: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 4) * 6}) scale(${s})`}>
      <ellipse cy={170} rx={190} ry={24} fill="#000" opacity={0.25} />
      {[-1, 1].map((sg) => <circle key={sg} cx={sg * 100} cy={-130} r={46} fill="#e8a060" {...P} />)}
      {[-1, 1].map((sg) => <circle key={'i' + sg} cx={sg * 100} cy={-130} r={24} fill="#f4a0a8" />)}
      <ellipse cy={30} rx={170} ry={150} fill="#e8a060" {...P} />
      <ellipse cy={90} rx={110} ry={80} fill="#fff0dc" />
      {[-1, 1].map((sg) => <ellipse key={'c' + sg} cx={sg * 140} cy={40} rx={90} ry={80} fill="#f4c08a" {...P} />)}
      {[-1, 1].map((sg) => <ellipse key={'r' + sg} cx={sg * 150} cy={60} rx={34} ry={20} fill="#f5857f" opacity={0.7} />)}
      <Ojitos y={-40} sep={46} r={22} tipo="feliz" piel="#e8a060" />
      <ellipse cy={10} rx={18} ry={12} fill="#f4708a" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Silueta de cuerpo con agua; nivel = qué fracción está llena; acostada rota 90°; reparto 0 = agua abajo (pies), 1 = pareja */
const SiluetaAgua: React.FC<{ x: number; y: number; s?: number; acostada?: boolean; reparto?: number; nivel?: number; cara?: boolean }> = ({ x, y, s = 1, acostada = false, reparto = 0, nivel = 0.6, cara = true }) => {
  const f = useCurrentFrame();
  const forma = 'M0,-470 m-90,0 a90,90 0 1,0 180,0 a90,90 0 1,0 -180,0 M-150,-350 Q-170,-360 -200,-320 L-260,40 Q-262,70 -230,74 L-190,70 L-160,-120 L-150,120 L-110,520 L-20,520 L0,180 L20,520 L110,520 L150,120 L160,-120 L190,70 L230,74 Q262,70 260,40 L200,-320 Q170,-360 150,-350 Z';
  const n = 28;
  return (
    <g transform={`translate(${x},${y}) rotate(${acostada ? -90 : 0}) scale(${s})`}>
      <path d={forma} fill="#dff2fb" fillOpacity={0.85} stroke={INK} strokeWidth={8} fillRule="nonzero" />
      {/* gotas */}
      {Array.from({ length: n }).map((_, i) => {
        const yAbajo = 260 + rnd(i) * 240, yParejo = -520 + rnd(i + 3) * 1000;
        const yy = yAbajo + (yParejo - yAbajo) * reparto + Math.sin(f / 8 + i) * 6;
        const xx = (rnd(i + 7) - 0.5) * (yy > 150 ? 180 : yy < -380 ? 120 : 260);
        return <g key={i} transform={`translate(${xx},${yy}) rotate(${acostada ? 90 : 0})`}><path d="M0,-20 C12,-6 18,4 18,10 A18,18 0 0 1 -18,10 C-18,4 -12,-6 0,-20 Z" fill={AGUA} stroke={INK} strokeWidth={3} /></g>;
      })}
      {cara && <g transform={`translate(0,-470) rotate(${acostada ? 90 : 0})`}><Carita x={0} y={0} k={1.6} ojos={reparto > 0.5 ? 'sueño' : 'feliz'} boca={reparto > 0.5 ? 'o' : 'sonrisa'} piel="#dff2fb" /></g>}
    </g>
  );
};

/** Lámina de células con líquido intersticial y moléculas de agua */
const Intersticio: React.FC<{ agua?: number; caras?: boolean }> = ({ agua = 1, caras = true }) => {
  const f = useCurrentFrame();
  const cel: [number, number, number][] = [[260, 760, 150], [620, 700, 170], [900, 900, 140], [380, 1100, 160], [760, 1220, 150], [230, 1440, 140], [600, 1520, 150], [950, 1450, 130]];
  return (
    <g>
      <DefsX />
      <rect x={-400} y={-300} width={1880} height={2600} fill="#b8e4f8" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-100,${500 + i * 90} Q540,${460 + i * 90 + Math.sin(i) * 40} 1200,${520 + i * 90}`} stroke="#fff" strokeWidth={8} opacity={0.25} fill="none" />)}
      {cel.map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx},${cy + Math.sin(f / 14 + i) * 5})`}>
          <ellipse cx={8} cy={r * 0.9} rx={r} ry={20} fill="#000" opacity={0.12} />
          <path d={Array.from({ length: 13 }).map((_, k) => { const a = (k / 12) * Math.PI * 2, rr = r * (0.9 + 0.1 * Math.sin(a * 3 + i)); return `${k ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr * 0.86).toFixed(1)}`; }).join(' ') + ' Z'} fill="#ffc8d8" stroke={INK} strokeWidth={6} />
          <ellipse cx={-r * 0.2} cy={-r * 0.1} rx={r * 0.34} ry={r * 0.28} fill="#c86aa0" stroke={INK} strokeWidth={4} />
          <ellipse cx={-r * 0.3} cy={-r * 0.2} rx={r * 0.12} ry={r * 0.07} fill="#fff" opacity={0.6} />
          <ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.3} ry={r * 0.1} fill="#fff" opacity={0.45} />
          {caras && <Carita x={r * 0.3} y={r * 0.3} k={1} ojos="feliz" boca="o" piel="#ffc8d8" />}
        </g>
      ))}
      {Array.from({ length: Math.round(22 * agua) }).map((_, i) => {
        const x = 80 + rnd(i) * 920 + Math.sin(f / 10 + i) * 14, y = 560 + rnd(i + 9) * 1060 + Math.cos(f / 12 + i) * 14;
        return <H2O key={'h' + i} x={x} y={y} s={1.3} />;
      })}
    </g>
  );
};

/** Vaso linfático con válvulas; flujo = avance del líquido (0 = estancado); aprieta = músculos */
const VasoLinf: React.FC<{ flujo: number; aprieta: number; duerme?: boolean }> = ({ flujo, aprieta, duerme = false }) => {
  const f = useCurrentFrame();
  const y = 1080, R = 110 - 26 * aprieta * Math.abs(Math.sin(f / 6));
  const vx = [200, 540, 880];
  const desp = (f * 6 * flujo) % 340;
  return (
    <g>
      <DefsX />
      {/* músculos arriba y abajo */}
      {[-1, 1].map((sg) => (
        <g key={sg} transform={`translate(540,${y + sg * (R + 140)}) scale(1,${1 + 0.1 * aprieta * Math.abs(Math.sin(f / 6))})`}>
          <rect x={-760} y={-110} width={1520} height={220} rx={110} fill="url(#nx-musc)" {...P} />
          {Array.from({ length: 20 }).map((_, k) => <path key={k} d={`M${-700 + k * 74},-96 q14,96 0,192`} stroke="#ffa0a0" strokeWidth={6} fill="none" opacity={0.6} />)}
          <ellipse cx={-300} cy={-60} rx={180} ry={20} fill="#fff" opacity={0.3} />
          <Carita x={sg * 260} y={0} k={1.4} ojos={duerme ? 'cerrados' : 'feliz'} boca={duerme ? 'plana' : 'grande'} piel="#e05a6a" />
        </g>
      ))}
      {/* tubo */}
      <rect x={-300} y={y - R} width={1700} height={R * 2} fill="#f0fff4" fillOpacity={0.6} stroke={INK} strokeWidth={8} />
      <rect x={-300} y={y - R + 10} width={1700} height={16} fill="#fff" opacity={0.6} />
      {/* líquido (linfa) con H2O */}
      <rect x={-300} y={y - R + 30} width={1700} height={R * 2 - 40} fill="#d8f6c0" opacity={0.6} />
      {Array.from({ length: 9 }).map((_, i) => <H2O key={i} x={-120 + i * 170 + desp} y={y + Math.sin(i * 2) * (R - 50)} s={1.4} />)}
      {/* válvulas */}
      {vx.map((x) => {
        const abre = flujo > 0 ? 0.5 + 0.5 * Math.abs(Math.sin(f / 6)) : 0;
        return <g key={x}>
          <path d={`M${x - 20},${y - R} L${x + 40 * (1 - abre * 0.2)},${y - 8 - abre * 50}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d={`M${x - 20},${y - R} L${x + 40 * (1 - abre * 0.2)},${y - 8 - abre * 50}`} stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />
          <path d={`M${x - 20},${y + R} L${x + 40 * (1 - abre * 0.2)},${y + 8 + abre * 50}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d={`M${x - 20},${y + R} L${x + 40 * (1 - abre * 0.2)},${y + 8 + abre * 50}`} stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />
        </g>;
      })}
      {flujo > 0 && [0, 1].map((k) => <path key={'a' + k} d={`M${380 + k * 340},${y + R + 330} l120,0 l-30,-24 M${500 + k * 340},${y + R + 330} l-30,24`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" />)}
      {duerme && <Zzz x={820} y={y - R - 300} s={1.2} />}
    </g>
  );
};

/** Corte de piel: grosor de epidermis+dermis (escala px); gotas = charco debajo */
const CortePielX: React.FC<{ x: number; y: number; w: number; grosor: number; charco?: number }> = ({ x, y, w, grosor, charco = 0 }) => {
  const f = useCurrentFrame();
  const ep = grosor * 0.18, de = grosor * 0.82;
  const bulto = charco * 60;
  const top = (k: number) => `M${x},${y} Q${x + w / 2},${y - bulto * 2 * k} ${x + w},${y}`;
  return (
    <g>
      {/* charco de agua bajo la piel */}
      {charco > 0 && <ellipse cx={x + w / 2} cy={y + grosor - bulto * 0.2} rx={w * 0.36} ry={bulto * 1.1 + 10} fill={AGUA} opacity={0.75} stroke={INK} strokeWidth={4} />}
      <path d={`${top(1)} L${x + w},${y + ep} Q${x + w / 2},${y + ep - bulto * 2} ${x},${y + ep} Z`} fill="#f4c0a0" stroke={INK} strokeWidth={6} />
      <path d={`M${x},${y + ep} Q${x + w / 2},${y + ep - bulto * 2} ${x + w},${y + ep} L${x + w},${y + ep + de} Q${x + w / 2},${y + ep + de - bulto * 1.2} ${x},${y + ep + de} Z`} fill="#ffd8d0" stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.max(2, Math.round(de / 26)) }).map((_, k) => <path key={k} d={`M${x + 10},${y + ep + 16 + k * 24} q${w / 4},-12 ${w / 2},0 t${w / 2 - 20},0`} stroke="#f0a0a0" strokeWidth={4} fill="none" opacity={0.6} />)}
      <path d={`M${x + 20},${y + ep * 0.4} L${x + w - 20},${y + ep * 0.4}`} stroke="#fff" strokeWidth={6} opacity={0.4} />
      <rect x={x} y={y + ep + de} width={w} height={60} fill="#ffe89a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.round(w / 70) }).map((_, k) => <circle key={k} cx={x + 35 + k * 70} cy={y + ep + de + 30} r={22} fill="#fff4c0" stroke={INK} strokeWidth={3} />)}
      {charco > 0 && Array.from({ length: 4 }).map((_, k) => <H2O key={'w' + k} x={x + w * 0.3 + k * w * 0.13} y={y + grosor + Math.sin(f / 6 + k) * 6} s={0.9} />)}
    </g>
  );
};

/** Salero con carita */
const Salero: React.FC<{ x: number; y: number; s?: number; r?: number; sacude?: boolean }> = ({ x, y, s = 1, r = 0, sacude = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r + (sacude ? Math.sin(f / 2) * 14 : 0)}) scale(${s})`}>
      <path d="M-70,-60 L70,-60 L86,150 L-86,150 Z" fill="#f4f6fa" fillOpacity={0.9} {...P} />
      <rect x={-70} y={40} width={156} height={110} fill="#fff" opacity={0} />
      <path d="M-80,40 L80,40 L86,150 L-86,150 Z" fill="#ffffff" stroke={INK} strokeWidth={4} />
      <path d="M-70,-60 Q0,-150 70,-60 Z" fill="#c8ccd8" {...P} />
      {[-30, 0, 30].map((dx) => <circle key={dx} cx={dx} cy={-90} r={6} fill={INK} />)}
      <Ojitos y={-10} sep={26} r={14} tipo="feliz" piel="#f4f6fa" />
      <Boquita y={24} tipo="sonrisa" w={14} />
      {sacude && [0, 1, 2, 3, 4].map((k) => <rect key={k} x={-30 + k * 14} y={-140 - ((f * 6 + k * 20) % 120)} width={10} height={10} fill="#fff" stroke={INK} strokeWidth={2} transform={`rotate(45,${-25 + k * 14},${-135 - ((f * 6 + k * 20) % 120)})`} />)}
    </g>
  );
};

/** Taco con carita */
const Taco: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120,40 Q0,-170 120,40 Z" fill="#f4c860" {...P} />
    <path d="M-100,20 Q-60,-60 0,-74 Q60,-60 100,20" fill="none" stroke="#7ed957" strokeWidth={18} strokeLinecap="round" />
    <path d="M-80,24 Q0,-50 80,24" fill="none" stroke="#c8402a" strokeWidth={22} strokeLinecap="round" />
    <path d="M-120,40 Q0,-170 120,40" fill="none" stroke={INK} strokeWidth={6} />
    <Ojitos y={10} sep={22} r={11} tipo="feliz" piel="#f4c860" />
  </g>
);

/** Almohadas (n apiladas) */
const Almohadas: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 2 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, k) => (
      <g key={k} transform={`translate(0,${-k * 70})`}>
        <path d="M-170,-40 Q-190,0 -170,40 Q0,60 170,40 Q190,0 170,-40 Q0,-60 -170,-40 Z" fill={k ? '#e0e8ff' : '#fff'} {...P} />
        <path d="M-130,-20 Q0,-36 130,-20" stroke="#c8d0f0" strokeWidth={6} fill="none" />
      </g>
    ))}
  </g>
);

/** Tazón de agua con hielos */
const TazonHielo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-150,-20 L150,-20 Q140,120 0,130 Q-140,120 -150,-20 Z" fill="#e8ecf4" {...P} />
      <ellipse cy={-20} rx={150} ry={34} fill="#8ad8ff" {...P} />
      {[[-60, -24, 10], [30, -30, -16], [80, -14, 24]].map(([dx, dy, rr], i) => <g key={i} transform={`translate(${dx},${dy + Math.sin(f / 6 + i) * 4}) rotate(${rr})`}><rect x={-26} y={-22} width={52} height={44} rx={8} fill="#e8f8ff" stroke={INK} strokeWidth={4} /><rect x={-18} y={-16} width={18} height={8} rx={3} fill="#fff" /></g>)}
      {[0, 1, 2].map((k) => <path key={k} d={`M${-90 + k * 90},-80 q-12,-24 0,-48`} stroke="#bfe8ff" strokeWidth={6} fill="none" opacity={0.7} transform={`translate(0,${-((f + k * 10) % 30)})`} />)}
    </g>
  );
};

/** Ambulancia */
const Ambulancia: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const on = Math.floor(f / 5) % 2;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cy={170} rx={330} ry={24} fill="#000" opacity={0.3} />
      <rect x={-300} y={-140} width={440} height={270} rx={24} fill="#f4f6fa" {...P} />
      <path d="M140,-80 L240,-80 L300,10 L300,130 L140,130 Z" fill="#f4f6fa" {...P} />
      <path d="M160,-60 L230,-60 L276,10 L160,10 Z" fill="#8ad0ff" stroke={INK} strokeWidth={5} />
      <rect x={-300} y={20} width={600} height={36} fill="#e8303a" />
      <path d="M-110,-90 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40 v-40 h40 Z" fill="#e8303a" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={-180} width={120} height={40} rx={10} fill={on ? '#ff3a4a' : '#3a8aff'} {...P} strokeWidth={5} />
      <circle cx={on ? -30 : 30} cy={-160} r={70} fill={on ? '#ff3a4a' : '#3a8aff'} opacity={0.3} />
      {[-180, 200].map((wx) => <g key={wx}><circle cx={wx} cy={130} r={52} fill="#2a2a36" {...P} /><circle cx={wx} cy={130} r={20} fill="#c8ccd8" /></g>)}
    </g>
  );
};

/** Globo de cumpleaños con la cara de Ana */
const Globo: React.FC<{ x: number; y: number; s?: number; c?: string; cara?: boolean }> = ({ x, y, s = 1, c = '#ff5a8a', cara = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 10 + x) * 10}) scale(${s})`}>
      <path d={`M0,150 Q${Math.sin(f / 8) * 30},300 0,460`} stroke="#fff" strokeWidth={4} fill="none" />
      <ellipse rx={120} ry={145} fill={c} {...P} />
      <path d="M-14,140 L14,140 L0,162 Z" fill={c} {...P} strokeWidth={4} />
      <ellipse cx={-46} cy={-60} rx={28} ry={50} fill="#fff" opacity={0.45} transform="rotate(20,-46,-60)" />
      {cara && <g><Ojitos y={0} sep={34} r={18} tipo="feliz" piel={c} /><Boquita y={44} tipo="sonrisa" w={20} /></g>}
    </g>
  );
};

/** Tarjeta */
const Tarj: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

const BanoAna: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Bano lavaboY={1460}>
    {/* espejo grande */}
    <rect x={190} y={470} width={700} height={760} rx={40} fill="#bfe6f5" {...P} />
    <path d="M240,520 L420,520 L260,760 Z" fill="#fff" opacity={0.35} />
    {children}
  </Bano>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué cuando despiertas
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 48], [1000, 960])} s={ip(f, [0, 48], [1.0, 1.15])}>
        <Recamara hora={0} camaY={1300}>
          <Persona r={ANA_B} x={540} y={1060} s={0.85} mov={salto(f, 14, 90)} cabeza={f < 14 ? { dormido: true, boca: 'plana' } : { boca: 'o', cejas: 'arriba', parpado: 0.5 }} {...pose(f < 14 ? 'reposo' : 'encoge', f)} />
          <Cobija y={1260} c="#f59ac0" />
        </Recamara>
      </Cam>
      <g transform={`translate(880,${720 + Math.sin(f * 2) * 6}) rotate(${Math.sin(f * 2) * 8})`}><Reloj x={0} y={0} r={90} hora={7} ojos="feliz" /></g>
      {f < 14 && <Zzz x={700} y={760} s={1} />}
    </Stage>
  );
};

const P2: React.FC = () => { // tienes la cara hinchada? (primer plano en el espejo + zoom extremo)
  const f = useCurrentFrame();
  const h = ip(f, [0, 20], [0.2, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 39], [1.0, 1.25])}>
        <BanoAna>
          <CaraHinchada x={540} y={1000} s={2.2} h={h} cejas="preocupado" boca="o" />
        </BanoAna>
      </Cam>
      {f > 18 && <Impacto x={540} y={1000} t={(f - 18) / 14} r={420} c="#fff6a0" />}
      <Callout x={410} y={1060} tx={600} ty={1560} t="Párpado hinchado" o={lin(f, [20, 28], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P3: React.FC = () => { // Tranquilo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <BanoAna>
          <Persona r={DIEGO} x={ip(f, [0, 12], [1150, 780])} y={1060} s={0.8} mov={rebote(f, 1, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('ok', f)} />
          <Persona r={ANA_B} x={330} y={1080} s={0.82} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, 0], parpado: 0.5 }} {...pose('encoge', f)} />
        </BanoAna>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // no te picó una abeja…
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Parque camino={1500}>
        <Abeja x={540} y={1000} s={1.6 * pop(f, 0)} niega={1} />
        {/* flor */}
        <g transform="translate(220,1380)">
          <path d="M0,0 L0,200" stroke="#3fa040" strokeWidth={14} />
          {Array.from({ length: 6 }).map((_, k) => <ellipse key={k} cx={Math.cos(k * 1.05) * 46} cy={Math.sin(k * 1.05) * 46} rx={34} ry={22} fill="#ff8ac0" {...P} strokeWidth={4} transform={`rotate(${k * 60},${Math.cos(k * 1.05) * 46},${Math.sin(k * 1.05) * 46})`} />)}
          <circle r={30} fill="#ffd23f" {...P} strokeWidth={5} />
        </g>
      </Parque>
      <Tache x={860} y={700} s={pop(f, 14)} />
    </Stage>
  );
};

const P5: React.FC = () => { // es agua. (zoom extremo: párpado → líquido entre células)
  const f = useCurrentFrame();
  if (f < 10) {
    return (
      <Stage fondo="grisMorado" bokeh={false}>
        <Cam cx={ip(f, [0, 10], [540, 410])} cy={ip(f, [0, 10], [1000, 1060])} s={ip(f, [0, 10], [1.0, 6])}>
          <BanoAna><CaraHinchada x={540} y={1000} s={2.2} h={1} /></BanoAna>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [5, 10], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 10;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(g, [0, 20], [1.6, 1.0])}>
        <Intersticio agua={1} />
      </Cam>
      {g > 0 && <Impacto x={540} y={1080} t={g / 12} r={320} c="#fff6a0" />}
      <Escala texto="20 µm" o={lin(g, [0, 6], [0, 1])} />
    </Stage>
  );
};

const P6: React.FC = () => { // Te ves al espejo
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 29], [1000, 980])} s={ip(f, [0, 29], [1.0, 1.08])}>
        <BanoAna>
          {/* reflejo hinchado */}
          <g opacity={0.9}><CaraHinchada x={540} y={800} s={0.95} h={1} boca="ondulada" /></g>
          <Persona r={ANA_B} x={540} y={1300} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -1] }} {...pose('encoge', f)} />
        </BanoAna>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // y parece que te inflaron con bomba de bicicleta:
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 6));
  const h = ip(f, [0, 80], [0.4, 1.4], L);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <BanoAna>
          <Persona r={DIEGO} x={820} y={1120} s={0.78} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [-1, 0.4] }} brazoI={{ e: [-180, 80], m: [-150, -60], mano: 'puño' }} brazoD={{ e: [-60, 120], m: [-120, -40], mano: 'puño' }} />
        </BanoAna>
        <Bomba x={700} y={ 1000} s={0.9} b={b} hacia={[440, 1160]} />
        <CaraHinchada x={380} y={900} s={1.15} h={h} boca="o" cejas="arriba" />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // ojos de sapo
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <CaraHinchada x={320} y={1040} s={1.1} h={1} boca="ondulada" />
      <Sapo x={790} y={1060} s={0.95 * pop(f, 0)} />
      <path d="M520,860 Q560,820 620,860" stroke="#fff" strokeWidth={8} fill="none" strokeDasharray="12 10" />
    </Stage>
  );
};

const P9: React.FC = () => { // y cachetes de hámster.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <CaraHinchada x={320} y={1040} s={1.1} h={1.3} boca="plana" cejas="cansado" />
      <Hamster x={800} y={1060} s={0.95 * pop(f, 0)} />
      <Cifra x={540} y={1560} texto="=" s={0.6 * pop(f, 14)} />
    </Stage>
  );
};

const P10: React.FC = () => { // Más de la mitad de tu cuerpo es agua,
  const f = useCurrentFrame();
  const n = ip(f, [0, 60], [0, 0.6], L);
  return (
    <LaminaDoc tono="petroleo">
      <defs><clipPath id="ch-cuerpo"><path d="M540,500 m-90,0 a90,90 0 1,0 180,0 a90,90 0 1,0 -180,0 M390,620 L330,1000 L380,1010 L400,860 L410,1080 L450,1480 L530,1480 L540,1160 L550,1480 L630,1480 L670,1080 L680,860 L700,1010 L750,1000 L690,620 Z" /></clipPath></defs>
      <path d="M540,500 m-90,0 a90,90 0 1,0 180,0 a90,90 0 1,0 -180,0 M390,620 L330,1000 L380,1010 L400,860 L410,1080 L450,1480 L530,1480 L540,1160 L550,1480 L630,1480 L670,1080 L680,860 L700,1010 L750,1000 L690,620 Z" fill="#dff2fb" stroke={INK} strokeWidth={8} />
      <g clipPath="url(#ch-cuerpo)">
        <rect x={300} y={1480 - n * 1080} width={480} height={1100} fill={AGUA} />
        <path d={`M300,${1480 - n * 1080} ${Array.from({ length: 13 }).map((_, k) => `Q${320 + k * 40},${1480 - n * 1080 + (k % 2 ? 14 : -14) + Math.sin(f / 4) * 4} ${340 + k * 40},${1480 - n * 1080}`).join(' ')}`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} />
      </g>
      <Carita x={540} y={510} k={1.5} ojos="feliz" boca="o" piel="#dff2fb" />
      <Cifra x={860} y={1060} texto={`${Math.round(n * 100)} %`} s={0.6} />
      <Callout x={600} y={1300} tx={760} ty={1560} t="Agua corporal" o={lin(f, [20, 30], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P11: React.FC = () => { // y una parte anda suelta entre tus células.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 74], [1.0, 1.12])}>
        <Intersticio agua={1} />
      </Cam>
      <Callout x={530} y={940} tx={620} ty={560} t="Líquido intersticial" o={lin(f, [6, 14], [0, 1])} s={1.05} />
      <Callout x={380} y={1100} tx={240} ty={1620} t="Célula" o={lin(f, [24, 32], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P12: React.FC = () => { // De día estás parado
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1000} s={ip(f, [0, 39], [1.0, 1.06])}>
        <Parque camino={1440}>
          <Persona r={ANA} x={540} y={1030} s={0.9} mov={rebote(f, 0.6, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.4, 0] }} {...pose('jarras', f)} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // y la gravedad la jala hacia tus pies.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <SiluetaAgua x={460} y={1020} s={0.95} reparto={ip(f, [0, 50], [0.7, 0], L)} />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(820,${700 + k * 220 + ((f * 3) % 60)})`}><path d="M0,-50 L0,50 M-30,20 L0,56 L30,20" stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" fill="none" /></g>)}
      <Cifra x={820} y={600} texto="g" s={0.5} />
      <Callout x={460} y={1460} tx={620} ty={1600} t="Se junta abajo" o={lin(f, [30, 40], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // Pero en la noche te acuestas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 56], [960, 1040])} s={ip(f, [0, 56], [1.0, 1.15])}>
        <Recamara hora={2} camaY={1300}>
          <g transform={`translate(540,1060) rotate(${ip(f, [0, 20], [0, -78])})`}>
            <Persona r={ANA_B} x={0} y={0} s={0.78} cabeza={{ dormido: f > 20, boca: 'plana' }} />
          </g>
          <Cobija y={1220} c="#7a5ad0" />
        </Recamara>
      </Cam>
      {f > 24 && <Zzz x={760} y={760} s={1} />}
    </Stage>
  );
};

const P15: React.FC = () => { // y esa agua se reparte parejo…
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <SiluetaAgua x={540} y={1060} s={0.95} acostada reparto={ip(f, [0, 45], [0, 1], L)} />
      <Callout x={540} y={1060} tx={700} ty={600} t="Se reparte" o={lin(f, [20, 30], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // incluida tu cara.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <rect x={60} y={560} width={460} height={1080} rx={40} fill="#ffd23f" opacity={0.15} {...P} strokeWidth={5} />
      <rect x={560} y={560} width={460} height={1080} rx={40} fill={AGUA} opacity={0.18} {...P} strokeWidth={5} />
      <SiluetaAgua x={290} y={1130} s={0.8} reparto={0} cara />
      <SiluetaAgua x={800} y={1130} s={0.42} acostada reparto={1} cara />
            <Impacto x={800 - 0.42 * 470} y={1130} t={f / 16} r={120} c="#fff6a0" />
      <Callout x={290} y={1450} tx={170} ty={620} t="De día" o={lin(f, [0, 8], [0, 1])} s={0.95} />
      <Callout x={800} y={1130} tx={760} ty={620} t="De noche" o={lin(f, [6, 14], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // Además, el drenaje se pone flojo:
  const f = useCurrentFrame();
  const gota = (f % 45) / 45;
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1060} s={ip(f, [0, 70], [1.0, 1.12])}>
        {/* tubo con llave que gotea lento */}
        <rect x={-200} y={760} width={760} height={120} rx={30} fill="#9aa8b8" {...P} />
        <rect x={-200} y={770} width={760} height={24} fill="#fff" opacity={0.3} />
        <rect x={520} y={700} width={120} height={240} rx={20} fill="#8a98a8" {...P} />
        <path d="M580,940 L580,1020" stroke={INK} strokeWidth={60} /><path d="M580,940 L580,1018" stroke="#9aa8b8" strokeWidth={46} />
        <g transform={`translate(580,${1050 + gota * 300})`} opacity={1 - gota * 0.6}><path d="M0,-30 C18,-8 26,6 26,16 A26,26 0 0 1 -26,16 C-26,6 -18,-8 0,-30 Z" fill={AGUA} stroke={INK} strokeWidth={4} /></g>
        {/* coladera con caracol */}
        <ellipse cx={580} cy={1460} rx={200} ry={50} fill="#5a6878" {...P} />
        {[-120, -60, 0, 60, 120].map((dx) => <line key={dx} x1={580 + dx} y1={1430} x2={580 + dx} y2={1490} stroke={INK} strokeWidth={6} />)}
        <g transform={`translate(${300 + f * 0.6},1420)`}>
          <path d="M-60,30 L80,30 Q100,30 100,10 L90,-20" fill="#c8e070" {...P} strokeWidth={5} />
          <circle cx={0} cy={-20} r={56} fill="#c88a4a" {...P} strokeWidth={5} />
          <path d="M0,-20 m-30,0 a30,30 0 1,1 30,30 a18,18 0 1,1 -18,-18" fill="none" stroke={INK} strokeWidth={5} />
          <path d="M80,-20 l10,-50 M95,-15 l26,-40" stroke={INK} strokeWidth={5} /><circle cx={90} cy={-72} r={8} fill={INK} /><circle cx={122} cy={-58} r={8} fill={INK} />
        </g>
        <Zzz x={720} y={1250} s={0.9} />
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // tu sistema linfático,
  const f = useCurrentFrame();
  const nodos: [number, number][] = [[480, 640], [600, 640], [430, 760], [650, 760], [540, 900], [470, 1150], [610, 1150], [500, 1380], [580, 1380]];
  return (
    <LaminaDoc tono="noche">
      <path d="M540,520 m-90,0 a90,90 0 1,0 180,0 a90,90 0 1,0 -180,0 M390,640 L330,1020 L380,1030 L400,880 L410,1100 L450,1500 L530,1500 L540,1180 L550,1500 L630,1500 L670,1100 L680,880 L700,1030 L750,1020 L690,640 Z" fill="#dff2fb" fillOpacity={0.85} stroke={INK} strokeWidth={8} />
      <path d={`M480,640 L540,900 L600,640 M430,760 L540,900 L650,760 M540,900 L470,1150 L500,1380 M540,900 L610,1150 L580,1380 M480,640 L470,560 M600,640 L610,560`} stroke="#3fb85a" strokeWidth={10} fill="none" strokeDasharray="1600" strokeDashoffset={ip(f, [0, 40], [1600, 0], L)} />
      {nodos.map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${pop(f, i * 3)})`}><ellipse rx={20} ry={14} fill="#7ed957" stroke={INK} strokeWidth={4} /><ellipse cx={-6} cy={-4} rx={7} ry={3} fill="#fff" opacity={0.7} /></g>)}
      <Callout x={480} y={640} tx={260} ty={560} t="Ganglios" o={lin(f, [14, 22], [0, 1])} s={1.0} />
      <Callout x={610} y={1150} tx={760} ty={1560} t="Vasos linfáticos" o={lin(f, [24, 32], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // la tubería del líquido sobrante,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={0.9}>
        <VasoLinf flujo={0.6} aprieta={0.2} />
      </Cam>
      <Callout x={540} y={1080} tx={640} ty={560} t="Vaso linfático" o={lin(f, [4, 12], [0, 1])} s={1.0} />
      <Callout x={232} y={1040} tx={300} ty={1640} t="Válvula" o={lin(f, [20, 28], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P20: React.FC = () => { // funciona con el movimiento de tus músculos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={0.9}>
        <VasoLinf flujo={1.4} aprieta={1} />
      </Cam>
      <Callout x={540} y={860} tx={620} ty={560} t="Músculo que aprieta" o={lin(f, [8, 16], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P21: React.FC = () => { // Si no te mueves, el agua se estanca.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={0.9}>
        <VasoLinf flujo={0} aprieta={0} duerme />
      </Cam>
      <Tache x={860} y={1640} s={0.7 * pop(f, 30)} />
      <Callout x={540} y={1080} tx={260} ty={560} t="Linfa estancada" o={lin(f, [16, 24], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P22: React.FC = () => { // ¿Y por qué en los ojos?
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 50], [1000, 940])} s={ip(f, [0, 50], [1.0, 1.15])}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={790} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.4] }} brazoD={{ e: [150, 80], m: [60, -80], mano: 'abierta' }} />
          <Persona r={ANA} x={340} y={1060} s={0.78} cabeza={{ boca: 'o' }} />
        </Consultorio>
        <CaraHinchada x={340} y={820} s={0.78} h={1} boca="o" cejas="arriba" r={ANA} />
        {/* lupa */}
        <g transform={`translate(${ip(f, [0, 20], [700, 400])},${ip(f, [0, 20], [900, 800])})`}>
          <circle r={90} fill="#bfe6ff" fillOpacity={0.3} stroke={INK} strokeWidth={12} />
          <path d="M64,64 L160,160" stroke="#8a5a3a" strokeWidth={28} strokeLinecap="round" />
        </g>
      </Cam>
      {[0, 1].map((k) => <text key={k} x={820 + k * 60} y={640 - k * 50} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={100} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [k * 8, k * 8 + 6], [0, 1])}>?</text>)}
    </Stage>
  );
};

const P23: React.FC = () => { // Porque ahí la piel es de las más delgadas: (párpado vs espalda)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <rect x={60} y={600} width={460} height={1000} rx={40} fill="#fff7ea" {...P} strokeWidth={6} />
      <rect x={560} y={600} width={460} height={1000} rx={40} fill="#fff7ea" {...P} strokeWidth={6} />
      <g transform={`scale(1,${pop(f, 0)})`} style={{ transformOrigin: '290px 900px' }}>
        <CortePielX x={110} y={880} w={360} grosor={40} />
      </g>
      <g opacity={lin(f, [12, 18], [0, 1])}><CortePielX x={610} y={760} w={360} grosor={420} /></g>
      <Carita x={290} y={760} k={1.6} ojos="feliz" boca="o" piel="#fff7ea" />
      <Carita x={790} y={680} k={1.2} ojos="normal" boca="plana" piel="#fff7ea" />
      <Cifra x={290} y={1300} texto="0,5 mm" s={0.36} />
      <Cifra x={790} y={1480} texto="4 mm" s={0.36} />
      <Callout x={290} y={900} tx={330} ty={1460} t="Párpado" o={lin(f, [6, 14], [0, 1])} s={1.0} />
      <Callout x={900} y={900} tx={880} ty={1660} t="Espalda" o={lin(f, [20, 28], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P24: React.FC = () => { // cualquier charquito se nota.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={ip(f, [0, 60], [1.1, 1.0])}>
        <CortePielX x={100} y={1000} w={880} grosor={110} charco={ip(f, [0, 40], [0.1, 1.4])} />
      </Cam>
      <Callout x={540} y={880} tx={660} ty={600} t="Bolsa bajo el ojo" o={lin(f, [16, 24], [0, 1])} s={1.0} />
      <Callout x={420} y={1130} tx={470} ty={1560} t="Líquido acumulado" o={lin(f, [28, 36], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P25: React.FC = () => { // Si cenaste con mucha sal, peor:
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 69], [1.0, 1.1])}>
        <Cocina barraY={1380}>
          <Persona r={ANA} x={330} y={1040} s={0.85} cabeza={{ boca: f % 16 < 8 ? 'mastica' : 'sonrisa', cejas: 'arriba', mira: [0.6, 0.4] }} brazoD={{ e: [200, 120], m: [110, -40], mano: 'puño' }} />
          <Taco x={330 + 120} y={1040 - 60} s={0.45} r={-20} />
          <Persona r={DIEGO} x={780} y={1060} s={0.8} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [-1, 0] }} {...pose('pulgar', f)} />
        </Cocina>
        <Plato x={560} y={1380} s={0.8} montaña={0.6} />
        {[0, 1, 2].map((k) => <Taco key={k} x={470 + k * 90} y={1350} s={0.35} />)}
        <Salero x={700} y={1260} s={0.55} sacude />
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // la sal atrapa agua.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      {[[380, 960], [720, 1240]].map(([cx, cy], i) => (
        <g key={i}>
          <g transform={`translate(${cx},${cy}) scale(${pop(f, i * 10)})`}>
            <circle r={110} fill="#ffd23f" opacity={0.2} />
            <Bola x={0} y={0} r={56} c="#9a7ad0" w={5} />
            <Carita x={0} y={-4} k={1.3} ojos="enojo" boca="grande" piel="#9a7ad0" />
          </g>
          {Array.from({ length: 6 }).map((_, k) => {
            const a = (k / 6) * Math.PI * 2 + f / 30, rr = ip(f, [i * 10, i * 10 + 30], [300, 120]);
            return <H2O key={k} x={cx + Math.cos(a) * rr} y={cy + Math.sin(a) * rr} s={1.3} />;
          })}
        </g>
      ))}
      <Callout x={380} y={960} tx={560} ty={620} t="Sodio" o={lin(f, [6, 14], [0, 1])} s={1.05} />
      <Callout x={720} y={1240} tx={560} ty={1600} t="Agua retenida" o={lin(f, [22, 30], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P27: React.FC = () => { // La buena noticia:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={1.0}>
        <Gimnasio piso={1480}>
          <Persona r={ANA_G} x={540} y={1060} s={0.9} mov={salto(f, 4, 140)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} />
        </Gimnasio>
      </Cam>
      <Palomita x={860} y={640} s={pop(f, 10)} />
    </Stage>
  );
};

const P28: React.FC = () => { // en cuanto te levantas y te mueves,
  const f = useCurrentFrame();
  const paso = Math.sin(f / 3);
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={ip(f, [0, 52], [1.0, 1.08])}>
        <Gimnasio piso={1480}>
          <Persona r={ANA_G} x={540} y={1060} s={0.9} mov={rebote(f, 2.2, 1)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }}
            brazoI={{ e: [-180, 160 + paso * 50], m: [-80, 60 - paso * 60], mano: 'puño' }} brazoD={{ e: [180, 160 - paso * 50], m: [80, 60 + paso * 60], mano: 'puño' }} />
        </Gimnasio>
      </Cam>
      {[0, 1, 2].map((k) => <path key={k} d={`M${200 - k * 30},${900 + k * 80} l-90,0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}
    </Stage>
  );
};

const P29: React.FC = () => { // la gravedad vuelve a trabajar y te desinflas.
  const f = useCurrentFrame();
  const h = ip(f, [20, 80], [1.2, 0], L);
  return (
    <LaminaDoc tono="petroleo">
      <SiluetaAgua x={260} y={1100} s={0.62} reparto={ip(f, [0, 50], [1, 0], L)} />
      <CaraHinchada x={720} y={1040} s={1.0} h={h} boca={h < 0.3 ? 'sonrisa' : 'o'} cejas={h < 0.3 ? 'arriba' : 'preocupado'} parpado={h < 0.3 ? 0 : 0.35} r={ANA_G} />
      {h > 0.1 && [0, 1, 2].map((k) => <path key={k} d={`M${860 + k * 30},${900 - k * 40} q30,-10 50,10`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} transform={`translate(${(f * 4) % 40},0)`} />)}
      <Callout x={260} y={1400} tx={330} ty={600} t="Baja a las piernas" o={lin(f, [8, 16], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P30: React.FC = () => { // El truco:
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Cocina barraY={1380}>
          <Persona r={DIEGO} x={ip(f, [0, 10], [-100, 380])} y={1060} s={0.85} mov={salto(f, 0, 100)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} {...pose('señala', f)} />
          <Persona r={ANA} x={780} y={1060} s={0.82} mov={susto(f, 8)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} {...pose('encoge', f)} />
        </Cocina>
      </Cam>
      {f > 8 && <g transform={`translate(380,640) scale(${pop(f, 8)})`}>{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 70} y1={Math.sin(i * 0.785) * 70} x2={Math.cos(i * 0.785) * 100} y2={Math.sin(i * 0.785) * 100} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
        <circle r={54} fill="#ffe66a" {...P} /><rect x={-22} y={46} width={44} height={34} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /></g>}
    </Stage>
  );
};

const P31: React.FC = () => { // una almohada extra, menos sal en la noche y agua fría en la cara.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Tarj x={290} y={800} s={pop(f, 0)} c="#e8f0ff">
        <Almohadas x={0} y={60} s={0.8} n={2} />
        <g transform="translate(0,-40) scale(0.32)"><CabezaPersona r={ANA_B} boca="sonrisa" dormido /></g>
      </Tarj>
      <Tarj x={790} y={800} s={pop(f, 38)} c="#fff0f0">
        <Salero x={0} y={10} s={0.8} />
        <Tache x={70} y={-70} s={0.6 * pop(f, 50)} />
      </Tarj>
      <Tarj x={540} y={1300} s={pop(f, 73)} c="#e6f8ff">
        <TazonHielo x={0} y={20} s={0.85} />
      </Tarj>
    </Stage>
  );
};

const P32: React.FC = () => { // Si la hinchazón dura días, duele o trae ronchas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarj x={290} y={800} s={pop(f, 0)}>
        <rect x={-110} y={-90} width={220} height={190} rx={16} fill="#fff" {...P} strokeWidth={5} />
        <rect x={-110} y={-90} width={220} height={50} rx={12} fill="#e8453a" {...P} strokeWidth={5} />
        {Array.from({ length: Math.min(9, 1 + Math.floor(f / 5)) }).map((_, k) => <path key={k} d={`M${-80 + (k % 3) * 60},${-20 + Math.floor(k / 3) * 40} l24,24 m0,-24 l-24,24`} stroke="#e8303a" strokeWidth={6} />)}
      </Tarj>
      <Tarj x={790} y={800} s={pop(f, 45)}>
        <g transform="scale(0.45)"><CaraHinchada x={0} y={40} s={1} h={1} boca="ondulada" r={ANA} /></g>
        <RayoDolor x={90} y={-80} s={0.8} />
      </Tarj>
      <Tarj x={540} y={1300} s={pop(f, 78)} c="#ffeef0">
        <circle r={120} fill="#f6d4bc" {...P} />
        {[[-50, -40], [30, -60], [50, 30], [-30, 50], [0, 0]].map(([dx, dy], i) => <g key={i}><circle cx={dx} cy={dy} r={22} fill="#ff6a7a" stroke={INK} strokeWidth={3} /><circle cx={dx - 6} cy={dy - 6} r={6} fill="#fff" opacity={0.6} /></g>)}
      </Tarj>
    </Stage>
  );
};

const P33: React.FC = () => { // ve al médico;
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={760} y={980} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={ANA} x={ip(f, [0, 16], [-100, 320])} y={1000} s={0.85} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} {...pose('encoge', f)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P34: React.FC = () => { // y si te cuesta respirar, a urgencias.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <CalleNavidad suelo={1420}>
          <Ambulancia x={ip(f, [0, 30], [1500, 640])} y={1300} s={0.85} />
          <Persona r={DIEGO} x={260} y={1080} s={0.8} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [200, -40], m: [120, -200], mano: 'abierta' }} brazoI={{ e: [-150, 40], m: [-60, -80], mano: 'abierta' }} />
        </CalleNavidad>
      </Cam>
      <Tarj x={830} y={680} s={0.55 * pop(f, 20)} c="#ffeef0">
        <g transform="translate(0,10)">
          {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 20},-90 Q${sg * 130},-80 ${sg * 110},60 Q${sg * 80},120 ${sg * 20},80 Z`} fill="#f59aaa" {...P} />)}
          <path d="M0,-130 L0,-50" stroke={INK} strokeWidth={14} />
        </g>
        <Tache x={90} y={-90} s={0.5} />
      </Tarj>
    </Stage>
  );
};

const P35: React.FC = () => { // Si no… es tu cara imitando un globo de cumpleaños. (remate)
  const f = useCurrentFrame();
  const fin = f > 60;
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={ip(f, [0, 160], [1000, 960])} s={ip(f, [0, 160], [1.0, 1.1])}>
        <Parque camino={1460}>
          {/* banderines y pastel */}
          {Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M${60 + k * 110},560 l50,0 l-25,60 Z`} fill={['#ff5a8a', '#ffd23f', '#3fb8e8', '#7ed957'][k % 4]} {...P} strokeWidth={4} />)}
          <path d="M40,560 Q540,600 1040,560" stroke={INK} strokeWidth={5} fill="none" />
          <Persona r={DIEGO} x={850} y={1100} s={0.78} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, -0.4] }} {...pose('celebra', f)} />
          <Persona r={ANA} x={370} y={1120} s={0.85} cabeza={{ boca: 'o' }} />
        </Parque>
        <CaraHinchada x={370} y={1120 - 0.85 * 235} s={0.85} h={1.1} r={ANA} boca={fin ? 'sonrisa' : 'o'} cejas={fin ? 'picaro' : 'arriba'} guino={fin} parpado={fin ? 0 : 0.35} />
        <Globo x={620} y={720} s={0.8} c="#ff5a8a" cara />
        <Globo x={130} y={700} s={0.6} c="#3fb8e8" />
        <Globo x={960} y={760} s={0.6} c="#ffd23f" />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [48, P2, 'zoom'], [87, P3, 'barrido'], [118, P4, 'destello'], [163, P5, 'zoom'], [197, P6, 'barrido'], [226, P7, 'empuje'], [308, P8, 'destello'],
  [331, P9, 'barrido'], [389, P10, 'iris'], [461, P11, 'zoom'], [535, P12, 'barrido'], [574, P13, 'empuje'], [647, P14, 'fundido'], [703, P15, 'iris'],
  [754, P16, 'destello'], [802, P17, 'barrido'], [873, P18, 'zoom'], [919, P19, 'empuje'], [968, P20, 'barrido'], [1048, P21, 'fundido'], [1117, P22, 'destello'],
  [1167, P23, 'barrido'], [1245, P24, 'zoom'], [1306, P25, 'barrido'], [1375, P26, 'iris'], [1431, P27, 'destello'], [1467, P28, 'barrido'], [1519, P29, 'empuje'],
  [1606, P30, 'destello'], [1635, P31, 'barrido'], [1762, P32, 'iris'], [1858, P33, 'barrido'], [1888, P34, 'empuje'], [1961, P35, 'zoom'],
];
const CLAVES = ['hinchada?', 'Tranquilo:', 'abeja…', 'espejo', 'bicicleta:', 'sapo', 'hámster.', 'agua,', 'células.', 'gravedad', 'acuestas,', 'cara.', 'flojo:',
  'linfático,', 'tubería', 'músculos.', 'estanca.', 'ojos?', 'delgadas:', 'charquito', 'sal,', 'atrapa', 'noticia:', 'desinflas.', 'truco:', 'almohada', 'fría',
  'días,', 'médico;', 'urgencias.', 'globo'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
