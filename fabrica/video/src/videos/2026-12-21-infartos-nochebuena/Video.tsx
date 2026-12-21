/**
 * ¿Por qué en Nochebuena hay más infartos? (2026-12-21, tanda navideña pedida por el usuario).
 * Protagonista: Don Chema (cena de Nochebuena, suéter navideño). Secundarios: Doña Rosa, Diego (nieto) y la Dra. Lupe.
 * Ciencia: Mohammad et al., BMJ 2018 (SWEDEHEART, 283 014 infartos): Nochebuena +37 %; Semana Santa y eventos deportivos sin aumento;
 * más en mayores de 75 y con diabetes o cardiopatía. Mecanismos posibles: sal → agua → presión; alcohol → taquicardia/arritmia;
 * estrés → adrenalina → vasoconstricción; frío → vasoconstricción. Señales de alarma y llamar a emergencias.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, CalleNavidad, NocheNevada, Sala, Sillon, Posada, OllaPonche, Pino, Vaho, LucesNavidad, Nochebuena as FlorNochebuena } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Aula, Icono, Grasita } from '../../lib/Escenas2';
import { Comedor, Reloj, Plato } from '../../lib/Escenarios';
import { Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita, Corazon, Pulmones } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita, Paso } from '../../lib/Cancer';
import { LaminaDoc, Escala, Carita, GloboRojo } from '../../lib/Anatomia';
import { Ejes, Etiq, Suprarrenal } from '../../lib/Ciencia';
import { Velocimetro, H2O, Bola, DefsX } from '../2026-12-17-nervios-bano/Video';
import tiempos from './tiempos.json';

export const TOTAL = 2005;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA: Rasgos = { ...REPARTO.abuelo, ropa: 'navideno', color: '#c8303a', colorS: '#a02028', color2: '#f4f1ea', manga: 'larga' };
const ROSA: Rasgos = { ...REPARTO.abuela, ropa: 'navideno', color: '#2f7a5a', colorS: '#21604a', color2: '#ffd23f', manga: 'larga' };
const DIEGO: Rasgos = REPARTO.diego;
const LUPE: Rasgos = REPARTO.doctora;
const ROJO = '#e8303a', AMARILLO = '#ffd23f';
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala' | 'pulgar' | 'paz' | 'ok' };
const manoPecho: Br = { e: [150, 200], m: [-20, 120], mano: 'abierta' };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };

// =============== utilería ===============
/** Tamal con hoja de maíz y carita */
const Tamal: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'feliz' | 'susto' | 'normal' }> = ({ x, y, s = 1, r = 0, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={70} rx={110} ry={14} fill="#000" opacity={0.25} />
    <path d="M-120,40 Q-130,-30 -60,-60 L80,-70 Q140,-50 130,20 Q120,60 60,64 L-80,66 Q-120,64 -120,40 Z" fill="#e8d48a" {...P} />
    <path d="M-90,30 Q-90,-30 -40,-40 L70,-46 Q100,-30 96,10 Q92,40 50,44 L-60,46 Q-90,44 -90,30 Z" fill="#ffe8a0" stroke={INK} strokeWidth={4} />
    <path d="M-120,40 L-170,80 M130,20 L180,-10" stroke="#c8b060" strokeWidth={12} strokeLinecap="round" />
    <path d="M-60,-50 Q0,-30 70,-56" fill="none" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
    <Ojitos y={0} sep={26} r={13} tipo={ojos} piel="#ffe8a0" />
    <Boquita y={26} tipo={ojos === 'susto' ? 'o' : 'sonrisa'} w={12} />
  </g>
);

/** Gorro de Santa */
const GorroSanta: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r + Math.sin(f / 8) * 4}) scale(${s})`}>
      <path d="M-150,60 Q-120,-180 60,-200 Q170,-180 190,-60 Q150,-120 90,-110 Q20,-40 150,60 Z" fill={ROJO} {...P} />
      <path d="M-120,0 Q-60,-150 50,-170" fill="none" stroke="#fff" strokeWidth={14} opacity={0.3} strokeLinecap="round" />
      <rect x={-180} y={40} width={360} height={80} rx={40} fill="#f4f6f8" {...P} />
      <circle cx={196} cy={-60} r={44} fill="#f4f6f8" {...P} />
    </g>
  );
};

/** Copa de vino o ponche */
const Copa: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; nivel?: number }> = ({ x, y, s = 1, r = 0, c = '#a8203a', nivel = 0.6 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60,-120 L60,-120 Q66,-20 0,10 Q-66,-20 -60,-120 Z" fill="#dff4ff" fillOpacity={0.6} {...P} />
    <path d={`M${-60 + (1 - nivel) * 10},${-120 + (1 - nivel) * 100} L${60 - (1 - nivel) * 10},${-120 + (1 - nivel) * 100} Q60,-20 0,6 Q-60,-20 ${-60 + (1 - nivel) * 10},${-120 + (1 - nivel) * 100} Z`} fill={c} />
    <rect x={-6} y={8} width={12} height={90} fill="#dff4ff" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={100} rx={50} ry={12} fill="#dff4ff" stroke={INK} strokeWidth={4} />
    <path d="M-44,-108 Q-46,-60 -24,-30" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Salero con carita que suelta sal */
const Salero: React.FC<{ x: number; y: number; s?: number; r?: number; echa?: number }> = ({ x, y, s = 1, r = 0, echa = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {echa > 0 && Array.from({ length: 14 }).map((_, i) => { const u = ((f * 0.06 + i / 14) % 1); return <rect key={i} x={-40 + rnd(i) * 80 + u * 20} y={-170 - u * 260} width={10} height={10} fill="#fff" stroke={INK} strokeWidth={2} opacity={echa * (1 - u)} />; })}
      <path d="M-70,100 L-80,-60 Q-80,-120 0,-130 Q80,-120 80,-60 L70,100 Z" fill="#e8f4ff" fillOpacity={0.85} {...P} />
      <rect x={-70} y={10} width={140} height={86} fill="#fff" opacity={0.9} />
      <path d="M-80,-60 Q-80,-120 0,-130 Q80,-120 80,-60 Q0,-80 -80,-60 Z" fill="#c8ccd8" {...P} />
      {[-30, 0, 30].map((dx) => <circle key={dx} cx={dx} cy={-108} r={6} fill={INK} />)}
      <Ojitos y={30} sep={28} r={15} tipo="feliz" piel="#fff" />
      <Boquita y={64} tipo="sonrisa" w={14} />
    </g>
  );
};

/** Tarjeta de crédito */
const Tarjeta: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-108} width={340} height={216} rx={24} fill="#3f6fd0" {...P} />
    <path d="M-170,-40 Q0,-100 170,-20 L170,-108 L-170,-108 Z" fill="#5a8ae8" opacity={0.7} />
    <rect x={-130} y={-50} width={70} height={52} rx={10} fill={AMARILLO} stroke={INK} strokeWidth={4} />
    <path d="M-130,-24 L-60,-24 M-96,-50 L-96,2" stroke="#c8a020" strokeWidth={3} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-130 + k * 70} y={40} width={56} height={14} rx={6} fill="#fff" opacity={0.8} />)}
    <circle cx={110} cy={-60} r={22} fill="#ff5a4a" opacity={0.9} /><circle cx={136} cy={-60} r={22} fill={AMARILLO} opacity={0.9} />
  </g>
);

/** Bolsa de compras con moño */
const Bolsa: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = ROJO, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-50,-60 Q-50,-130 0,-130 Q50,-130 50,-60" fill="none" stroke={INK} strokeWidth={10} />
    <path d="M-90,-60 L90,-60 L110,140 L-110,140 Z" fill={c} {...P} />
    <path d="M-80,-50 L-96,130" stroke="#fff" strokeWidth={10} opacity={0.3} />
    <path d="M-20,20 q-40,-40 0,-30 q40,-10 0,30 Z" fill={AMARILLO} stroke={INK} strokeWidth={4} />
  </g>
);

/** Calendario de diciembre con el 24 marcado */
const Calendario: React.FC<{ x: number; y: number; s?: number; marca?: number; cara?: boolean }> = ({ x, y, s = 1, marca = 1, cara = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={270} rx={260} ry={26} fill="#000" opacity={0.25} />
    <rect x={-240} y={-230} width={480} height={480} rx={30} fill="#fff7ea" {...P} strokeWidth={8} />
    <rect x={-240} y={-230} width={480} height={110} rx={30} fill={ROJO} {...P} strokeWidth={8} />
    {[-140, 140].map((dx) => <rect key={dx} x={dx - 14} y={-270} width={28} height={80} rx={12} fill="#c8ccd8" {...P} strokeWidth={5} />)}
    {Array.from({ length: 28 }).map((_, i) => { const cx = -200 + (i % 7) * 66, cy = -80 + Math.floor(i / 7) * 70; const es = i === 23; return <g key={i}>
      <rect x={cx - 26} y={cy - 26} width={52} height={52} rx={10} fill={es ? mix('#fff7ea', ROJO, marca) : '#efe4d0'} stroke={es && marca > 0.5 ? INK : 'none'} strokeWidth={4} />
    </g>; })}
    {cara && <g transform="translate(0,-175)"><Ojitos sep={40} r={18} tipo="normal" piel={ROJO} /></g>}
  </g>
);

/** Ambulancia */
const Ambulancia: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const on = Math.floor(f / 5) % 2 === 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={170} rx={360} ry={30} fill="#000" opacity={0.3} />
      {on && <circle cx={-60} cy={-200} r={120} fill="#ff3a4a" opacity={0.25} />}
      {!on && <circle cx={40} cy={-200} r={120} fill="#3a8aff" opacity={0.25} />}
      <rect x={-320} y={-160} width={460} height={280} rx={24} fill="#f4f6f8" {...P} />
      <path d="M140,-80 L250,-80 L320,10 L320,120 L140,120 Z" fill="#f4f6f8" {...P} />
      <path d="M160,-60 L240,-60 L290,10 L160,10 Z" fill="#9fd4ff" stroke={INK} strokeWidth={5} />
      <rect x={-320} y={20} width={640} height={40} fill={ROJO} stroke={INK} strokeWidth={5} />
      <g transform="translate(-100,-60)"><rect x={-24} y={-70} width={48} height={140} fill={ROJO} stroke={INK} strokeWidth={4} /><rect x={-70} y={-24} width={140} height={48} fill={ROJO} stroke={INK} strokeWidth={4} /></g>
      <rect x={-90} y={-200} width={60} height={40} rx={10} fill={on ? '#ff3a4a' : '#7a2a2a'} {...P} strokeWidth={4} />
      <rect x={10} y={-200} width={60} height={40} rx={10} fill={!on ? '#3a8aff' : '#2a3a6a'} {...P} strokeWidth={4} />
      {[-200, 200].map((cx) => <g key={cx}><circle cx={cx} cy={120} r={60} fill="#2a2a36" {...P} /><circle cx={cx} cy={120} r={24} fill="#c8ccd8" stroke={INK} strokeWidth={4} /></g>)}
    </g>
  );
};

/** Corazón con volumen, aorta y arterias coronarias; placa en la coronaria y estrechez 0-1 */
const CorazonReal: React.FC<{ x: number; y: number; s?: number; late?: number; aprieta?: number; placa?: boolean; ojos?: 'feliz' | 'susto' | 'normal' | 'cerrados' }> = ({ x, y, s = 1, late = 70, aprieta = 0, placa = true, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const ph = ((f / 30) * late / 60) % 1;
  const b = ph < 0.14 ? Math.sin((ph / 0.14) * Math.PI) : 0;
  const w = 26 * (1 - 0.6 * aprieta);
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + b * 0.07)})`}>
      <defs>
        <radialGradient id="ic-cor" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ff8a8a" /><stop offset="0.55" stopColor="#d8303a" /><stop offset="1" stopColor="#7a0a1a" /></radialGradient>
        <linearGradient id="ic-ao" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff9a9a" /><stop offset="1" stopColor="#b8202e" /></linearGradient>
      </defs>
      <ellipse cx={0} cy={330} rx={260} ry={30} fill="#000" opacity={0.3} />
      {/* aorta y vena cava */}
      <path d="M-30,-180 L-30,-300 Q-30,-380 60,-380 Q160,-380 170,-300 L170,-240" fill="none" stroke={INK} strokeWidth={96} strokeLinecap="round" />
      <path d="M-30,-180 L-30,-300 Q-30,-380 60,-380 Q160,-380 170,-300 L170,-240" fill="none" stroke="url(#ic-ao)" strokeWidth={82} strokeLinecap="round" />
      {[-10, 50, 110].map((dx) => <path key={dx} d={`M${dx},-400 L${dx},-470`} stroke={INK} strokeWidth={40} strokeLinecap="round" />)}
      {[-10, 50, 110].map((dx) => <path key={'r' + dx} d={`M${dx},-400 L${dx},-466`} stroke="#e85a6a" strokeWidth={26} strokeLinecap="round" />)}
      <path d="M-150,-160 L-150,-320" stroke={INK} strokeWidth={80} strokeLinecap="round" /><path d="M-150,-160 L-150,-316" stroke="#5a7ad0" strokeWidth={66} strokeLinecap="round" />
      {/* cuerpo */}
      <path d="M0,300 C-120,220 -260,90 -250,-60 C-240,-190 -120,-230 -40,-180 C-10,-160 0,-140 0,-130 C10,-160 50,-220 140,-210 C250,-190 270,-60 240,40 C200,170 90,240 0,300 Z" fill="url(#ic-cor)" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={-140} cy={-110} rx={60} ry={30} fill="#fff" opacity={0.4} transform="rotate(-30,-140,-110)" />
      {/* surco y coronarias */}
      <path d="M40,-170 Q-20,30 10,280" fill="none" stroke="#7a0a1a" strokeWidth={10} opacity={0.5} />
      <path d="M-20,-150 Q-120,-80 -180,60" fill="none" stroke={INK} strokeWidth={w + 10} strokeLinecap="round" />
      <path d="M-20,-150 Q-120,-80 -180,60" fill="none" stroke="#ff4a3a" strokeWidth={w} strokeLinecap="round" />
      <path d="M30,-160 Q-10,40 20,260" fill="none" stroke={INK} strokeWidth={w + 10} strokeLinecap="round" />
      <path d="M30,-160 Q-10,40 20,260" fill="none" stroke="#ff4a3a" strokeWidth={w} strokeLinecap="round" />
      {[[10, 0, -40, 60], [8, 120, 60, 170], [-100, -90, -150, -20]].map(([a, b2, c, d], i) => <path key={i} d={`M${a},${b2} Q${(a + c) / 2 - 20},${(b2 + d) / 2} ${c},${d}`} fill="none" stroke="#ff4a3a" strokeWidth={w * 0.5} strokeLinecap="round" />)}
      {placa && <ellipse cx={4} cy={20} rx={22} ry={16} fill={AMARILLO} stroke={INK} strokeWidth={4} />}
      {aprieta > 0 && <circle cx={10} cy={20} r={60 + Math.sin(f / 3) * 8} fill={AMARILLO} opacity={0.25 * aprieta} />}
      <g transform="translate(110,40)"><Ojitos sep={40} r={22} tipo={ojos} piel="#d8303a" /></g>
      <Boquita x={110} y={100} tipo={ojos === 'susto' ? 'o' : ojos === 'feliz' ? 'sonrisa' : 'plana'} w={18} />
    </g>
  );
};

/** Corte de arteria: adventicia, músculo liso, endotelio, luz con glóbulos; aprieta 0-1 cierra la luz; placa opcional */
const ArteriaCorte: React.FC<{ x: number; y: number; s?: number; aprieta?: number; placa?: number; agua?: number; inflada?: number }> = ({ x, y, s = 1, aprieta = 0, placa = 0, agua = 0, inflada = 0 }) => {
  const f = useCurrentFrame();
  const R = 300 * (1 + 0.08 * inflada);
  const luz = (170 * (1 - 0.55 * aprieta)) * (1 + 0.15 * inflada);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id="ic-ml" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ff9a8a" /><stop offset="1" stopColor="#b83a40" /></radialGradient></defs>
      <ellipse cx={0} cy={R + 50} rx={R} ry={36} fill="#000" opacity={0.3} />
      <circle r={R} fill="#ffe0c8" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 30 }).map((_, i) => { const a = i / 30 * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * (R - 30)},${Math.sin(a) * (R - 30)} l${Math.cos(a + 1.4) * 20},${Math.sin(a + 1.4) * 20}`} stroke="#e8b098" strokeWidth={5} />; })}
      <circle r={R - 50} fill="url(#ic-ml)" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 5 }).map((_, k) => <circle key={k} r={luz + 30 + k * ((R - 50 - luz - 30) / 5)} fill="none" stroke="#ffb0a0" strokeWidth={4} opacity={0.7} />)}
      {aprieta > 0 && <circle r={(R - 50 + luz) / 2} fill="none" stroke={AMARILLO} strokeWidth={R - 60 - luz} opacity={0.18 * aprieta} />}
      <circle r={luz + 22} fill="#fff0f0" stroke={INK} strokeWidth={5} />
      <circle r={luz} fill="#7a0a1a" />
      {placa > 0 && <path d={`M${-luz * 0.9},${-luz * 0.4} Q0,${-luz * (1 - 0.7 * placa)} ${luz * 0.9},${-luz * 0.4} A${luz},${luz} 0 0 0 ${-luz * 0.9},${-luz * 0.4} Z`} fill={AMARILLO} stroke={INK} strokeWidth={5} transform="rotate(180)" />}
      {Array.from({ length: 6 }).map((_, i) => { const a = i * 1.1 + f / 20; const rr = luz * 0.55; return <GloboRojo key={i} x={Math.cos(a) * rr * (i % 2 ? 0.4 : 1)} y={Math.sin(a) * rr * (i % 2 ? 0.4 : 1)} s={Math.min(1, luz / 170) * 0.9} r={a * 40} />; })}
      {agua > 0 && Array.from({ length: 8 }).map((_, i) => { const u = ((f * 0.02 + i / 8) % 1); const a = i * 0.8; const rr = R + 120 - u * (R + 60 - luz * 0.6); return <H2O key={'w' + i} x={Math.cos(a) * rr} y={Math.sin(a) * rr} s={1.4} o={agua * Math.min(1, (1 - u) * 3)} />; })}
    </g>
  );
};

/** Trazo de ECG; caos 0-1 lo desordena */
const ECG: React.FC<{ x: number; y: number; w: number; h?: number; caos?: number; vel?: number; c?: string }> = ({ x, y, w, h = 160, caos = 0, vel = 1, c = '#7affd9' }) => {
  const f = useCurrentFrame();
  const pts: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const px = x + (i / 200) * w;
    const t = i / 200 * 4 + f * 0.03 * vel;
    const k = t % 1;
    let v = 0;
    const irregular = caos > 0 && rnd(Math.floor(t) + 3) < caos;
    if (!irregular) v = k < 0.05 ? -0.15 : k < 0.1 ? 1 : k < 0.15 ? -0.35 : k > 0.3 && k < 0.42 ? 0.2 * Math.sin((k - 0.3) / 0.12 * Math.PI) : 0;
    else v = 0.25 * Math.sin(i * 1.7 + f) * caos + (rnd(i + Math.floor(f / 2)) - 0.5) * 0.4 * caos + (k > 0.6 && k < 0.65 ? 0.9 : 0);
    pts.push(`${i ? 'L' : 'M'}${px.toFixed(1)},${(y - v * h).toFixed(1)}`);
  }
  return (
    <g>
      <rect x={x - 30} y={y - h - 60} width={w + 60} height={h * 2 + 80} rx={24} fill="#0a1a1a" {...P} />
      {Array.from({ length: Math.floor(w / 60) }).map((_, i) => <line key={i} x1={x + i * 60} x2={x + i * 60} y1={y - h - 40} y2={y + h} stroke="#7affd9" strokeOpacity={0.12} strokeWidth={2} />)}
      {Array.from({ length: 6 }).map((_, i) => <line key={'h' + i} x1={x} x2={x + w} y1={y - h - 30 + i * 60} y2={y - h - 30 + i * 60} stroke="#7affd9" strokeOpacity={0.12} strokeWidth={2} />)}
      <path d={pts.join(' ')} fill="none" stroke={c} strokeWidth={14} opacity={0.25} strokeLinejoin="round" />
      <path d={pts.join(' ')} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** Silueta translúcida de frente con zonas de dolor (pecho → brazo izquierdo y mandíbula) */
const SiluetaDolor: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame();
  const pulso = 0.6 + 0.4 * Math.sin(f / 3);
  return (
    <g>
      <DefsX />
      <circle cx={540} cy={620} r={120} fill="url(#nx-piel)" stroke={INK} strokeWidth={8} />
      <path d="M360,760 Q540,720 720,760 L760,1300 Q540,1340 320,1300 Z" fill="url(#nx-piel)" stroke={INK} strokeWidth={8} />
      <path d="M370,790 L250,1200 M710,790 L830,1200" stroke={INK} strokeWidth={84} strokeLinecap="round" />
      <path d="M370,790 L250,1200 M710,790 L830,1200" stroke="#cfe8f6" strokeWidth={68} strokeLinecap="round" />
      <path d="M440,1310 L430,1640 M640,1310 L650,1640" stroke={INK} strokeWidth={96} strokeLinecap="round" />
      <path d="M440,1310 L430,1640 M640,1310 L650,1640" stroke="#cfe8f6" strokeWidth={80} strokeLinecap="round" />
      <g transform="translate(580,900) scale(0.32)"><Corazon bpm={110} ojos="susto" boca="o" /></g>
      <circle cx={570} cy={900} r={140 * pulso} fill={ROJO} opacity={0.35} />
      {/* dolor que baja al brazo izquierdo (derecha de la pantalla) */}
      <path d={`M600,880 Q720,820 ${720 + 110 * Math.min(1, t * 2)},${800 + 400 * Math.min(1, t * 2)}`} fill="none" stroke={ROJO} strokeWidth={22} strokeLinecap="round" strokeDasharray="30 20" opacity={lin(t, [0, 0.1], [0, 1])} />
      {t > 0.5 && <circle cx={810} cy={1150} r={70 * pulso} fill={ROJO} opacity={0.35} />}
      {/* y a la mandíbula */}
      <path d={`M560,860 Q560,780 ${545},${780 - 90 * Math.min(1, Math.max(0, t * 2 - 1))}`} fill="none" stroke={ROJO} strokeWidth={22} strokeLinecap="round" strokeDasharray="30 20" opacity={lin(t, [0.5, 0.6], [0, 1])} />
      {t > 0.9 && <ellipse cx={540} cy={690} rx={90 * pulso} ry={40 * pulso} fill={ROJO} opacity={0.35} />}
    </g>
  );
};

/** Barras del estudio sueco: riesgo relativo (Nochebuena 1,37; Semana Santa y fútbol ≈ 1) */
const Barras: React.FC<{ t: number; n?: number }> = ({ t, n = 1 }) => {
  const x0 = 170, y0 = 1420, h = 640;
  const datos: [number, string, React.ReactNode][] = [
    [1.0, '#8a9ac8', <Icono key="a" x={0} y={0} s={0.7} t="corazon" />],
    [1.37, ROJO, <Pino key="b" x={0} y={40} s={0.32} luces />],
    [1.0, '#ffb0d0', <g key="c"><ellipse rx={36} ry={46} fill="#ffe0f0" {...P} strokeWidth={5} /><path d="M-34,0 q12,-14 24,0 t24,0 t20,0" fill="none" stroke="#8a7ae0" strokeWidth={6} /></g>],
    [1.0, '#7ed957', <g key="d"><circle r={44} fill="#fff" {...P} strokeWidth={5} /><path d="M0,-16 L15,-5 L9,13 L-9,13 L-15,-5 Z" fill={INK} /></g>],
  ];
  return (
    <g>
      <rect x={70} y={560} width={940} height={1080} rx={40} fill="#fff7ea" {...P} strokeWidth={8} />
      <Ejes x={x0} y={y0} w={780} h={h} yl="riesgo" />
      <line x1={x0} x2={x0 + 780} y1={y0 - h / 1.5} y2={y0 - h / 1.5} stroke="#8a7a6a" strokeWidth={4} strokeDasharray="14 10" />
      {datos.slice(0, n).map(([v, c, ic], i) => {
        const bx = x0 + 60 + i * 185, bh = (h / 1.5) * v * Math.min(1, Math.max(0, t * 1.6 - i * 0.2));
        return <g key={i}>
          <rect x={bx} y={y0 - bh} width={130} height={bh} rx={10} fill={c} {...P} />
          <rect x={bx + 14} y={y0 - bh + 14} width={22} height={Math.max(0, bh - 28)} rx={10} fill="#fff" opacity={0.35} />
          <g transform={`translate(${bx + 65},${y0 + 80})`}>{ic}</g>
          {i === 1 && bh > h / 1.5 && <Etiq x={bx + 65} y={y0 - bh - 24} t="+37 %" s={1.3} c={ROJO} />}
        </g>;
      })}
    </g>
  );
};

/** Mesa de Nochebuena (sobre el mantel del comedor) */
const Cena: React.FC<{ y: number; n?: number }> = ({ y, n = 3 }) => (
  <g>
    <g transform={`translate(540,${y - 40})`}>
      <ellipse cx={0} cy={30} rx={170} ry={30} fill="#f4f6f8" {...P} />
      <path d="M-120,20 Q-130,-90 0,-100 Q130,-90 120,20 Z" fill="#c8783a" {...P} />
      <path d="M-80,-40 Q-40,-80 20,-80" fill="none" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
      <path d="M110,-20 L170,-60 M-110,-20 L-170,-60" stroke="#f4f1ea" strokeWidth={22} strokeLinecap="round" />
    </g>
    {Array.from({ length: n }).map((_, i) => <Tamal key={i} x={800 + (i % 2) * 70} y={y - 40 - Math.floor(i / 2) * 50} s={0.45} r={-10 + i * 8} />)}
    <FlorNochebuena x={260} y={y - 30} s={0.6} />
  </g>
);

const Tarj: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

const ComedorNavidad: React.FC<{ children?: React.ReactNode; n?: number }> = ({ children, n = 3 }) => (
  <Comedor mesaY={1320} hora={2}>
    <LucesNavidad x0={-300} y0={430} x1={1380} y1={430} n={16} caida={80} />
    <Pino x={940} y={1160} s={0.7} luces nieve={false} />
    {children}
    <g />
  </Comedor>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué en Nochebuena hay más
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={500} cy={ip(f, [0, 47], [1000, 940])} s={ip(f, [0, 47], [1.1, 1.3])}>
        <ComedorNavidad>
          <Persona r={CHEMA} x={480} y={1060} s={0.95} cabeza={{ boca: f % 16 < 8 ? 'mastica' : 'sonrisa', cejas: 'arriba', mira: [0.6, 0.4] }}
            brazoD={{ e: [210, 120], m: [110, -40], mano: 'puño' }} brazoI={{ e: [-200, 220], m: [-60, 290], mano: 'abierta' }} />
          <Tamal x={480 + 110 * 0.95} y={1060 - 70 * 0.95} s={0.35} r={-20} />
        </ComedorNavidad>
        <Cena y={1320} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // infartos? (zoom extremo al corazón)
  const f = useCurrentFrame();
  if (f < 10) {
    return (
      <Stage fondo="calor" bokeh={false}>
        <Cam cx={ip(f, [0, 10], [500, 470])} cy={ip(f, [0, 10], [940, 1160])} s={ip(f, [0, 10], [1.3, 5])}>
          <ComedorNavidad><Persona r={CHEMA} x={480} y={1060} s={0.95} cabeza={{ boca: 'o', cejas: 'arriba' }} brazoD={manoPecho} /></ComedorNavidad>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [5, 10], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 10;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1080} s={ip(g, [0, 18], [1.6, 1.0])}>
        <CorazonReal x={540} y={1140} s={1.1} late={120} ojos="susto" />
      </Cam>
      {g > 0 && <Impacto x={540} y={1100} t={g / 12} r={320} c="#fff6a0" />}
      <Callout x={430} y={1160} tx={220} ty={1580} t="Corazón" o={lin(g, [4, 10], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // No es Santa:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 35], [1.0, 1.08])}>
        <CalleNavidad suelo={1400}>
          <GorroSanta x={540} y={1040} s={1.3 * pop(f, 0)} r={-8} />
        </CalleNavidad>
      </Cam>
      <Tache x={560} y={1000} s={1.5 * pop(f, 12)} />
    </Stage>
  );
};

const P4: React.FC = () => { // es la combinación perfecta de excesos.
  const f = useCurrentFrame();
  const orb = (i: number) => { const a = f / 20 + i * Math.PI / 2; return [540 + Math.cos(a) * 300, 1080 + Math.sin(a) * 300]; };
  return (
    <LaminaDoc tono="ambar">
      <CorazonReal x={540} y={1120} s={0.6} late={100} ojos="susto" />
      {[0, 1, 2, 3].map((i) => { const [x, y] = orb(i); return <g key={i} transform={`translate(${x},${y}) scale(${pop(f, i * 12) * 0.9})`}>
        <circle r={110} fill="#fff7ea" {...P} />
        {i === 0 && <Tamal x={0} y={0} s={0.6} />}
        {i === 1 && <Copa x={0} y={20} s={0.7} />}
        {i === 2 && <Tarjeta x={0} y={0} s={0.45} r={-10} />}
        {i === 3 && <g><path d="M0,-70 L0,70 M-60,-35 L60,35 M-60,35 L60,-35" stroke="#6ec8ff" strokeWidth={14} strokeLinecap="round" /><circle r={16} fill="#fff" stroke={INK} strokeWidth={4} /></g>}
      </g>; })}
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // Un estudio en Suecia revisó más de
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 55], [1.0, 1.06])}>
        <Aula piso={1460} pizarron={<g transform={`translate(540,760) scale(${pop(f, 6)})`}>
          <rect x={-240} y={-150} width={480} height={300} fill="#2f6ad0" {...P} />
          <rect x={-120} y={-150} width={70} height={300} fill={AMARILLO} />
          <rect x={-240} y={-35} width={480} height={70} fill={AMARILLO} />
        </g>}>
          <Persona r={LUPE} x={ip(f, [0, 14], [1200, 860])} y={1080} s={0.85} mov={salto(f, 0, 90)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, -0.4] }} {...pose('señala', f)} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // doscientos ochenta mil infartos
  const f = useCurrentFrame();
  const n = Math.round(ip(f, [0, 50], [0, 63]));
  return (
    <LaminaDoc tono="noche">
      {Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${170 + (i % 9) * 92},${620 + Math.floor(i / 9) * 92}) scale(0.16)`}><Corazon bpm={60} ojos="normal" /></g>)}
      <rect x={140} y={1290} width={800} height={240} rx={40} fill="#000" opacity={0.35} />
      <Cifra x={540} y={1420} texto={`${Math.round(ip(f, [0, 50], [0, 283]))} 000`} s={0.75} />
    </LaminaDoc>
  );
};

const P7: React.FC = () => { // y encontró que en Nochebuena el riesgo sube
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 81], [1.0, 1.1])}>
        <Calendario x={380} y={1000} s={0.9 * pop(f, 0)} marca={lin(f, [16, 24], [0, 1])} />
        <g transform={`translate(800,1340) scale(0.45)`}><Corazon bpm={140} ojos="susto" boca="o" /></g>
        <path d={`M800,1180 L800,${1180 - lin(f, [30, 60], [0, 200])}`} stroke={ROJO} strokeWidth={30} strokeLinecap="round" />
        <path d={`M760,${1220 - lin(f, [30, 60], [0, 200])} L800,${1170 - lin(f, [30, 60], [0, 200])} L840,${1220 - lin(f, [30, 60], [0, 200])}`} fill="none" stroke={ROJO} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      </Cam>
      <Cifra x={380} y={1450} texto="24" s={0.6 * pop(f, 18)} />
    </Stage>
  );
};

const P8: React.FC = () => { // un treinta y siete por ciento.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Barras t={ip(f, [0, 40], [0, 1])} n={2} />
      <Callout x={415} y={1420 - 426 * 1.37 * 0.5} tx={560} ty={520} t="Nochebuena" o={lin(f, [20, 30], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P9: React.FC = () => { // Pero lo raro es que no pasa en Semana Santa
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Barras t={1} n={2} />
      <g opacity={1}><Barras t={ip(f, [0, 40], [0.12, 1])} n={3} /></g>
      <Callout x={600} y={1000} tx={560} ty={520} t="Semana Santa" o={lin(f, [16, 26], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // ni en los partidos de fútbol.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Sala piso={1500}>
          {/* tele con partido */}
          <g transform="translate(830,880)">
            <rect x={-170} y={-120} width={340} height={230} rx={16} fill="#2a2a36" {...P} />
            <rect x={-150} y={-100} width={300} height={190} fill="#3fa85a" />
            <line x1={0} y1={-100} x2={0} y2={90} stroke="#fff" strokeWidth={4} /><circle cx={0} cy={-5} r={36} fill="none" stroke="#fff" strokeWidth={4} />
            <circle cx={-60 + Math.sin(f / 6) * 60} cy={20} r={12} fill="#fff" stroke={INK} strokeWidth={3} />
            <rect x={-20} y={110} width={40} height={60} fill="#2a2a36" {...P} strokeWidth={4} />
          </g>
          <Sillon x={360} y={1200} w={640} c="#8a4a6a" />
          <Persona r={DIEGO} x={250} y={1100} s={0.72} mov={f > 20 ? salto(f, 20, 120) : undefined} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.3] }} {...pose(f > 20 ? 'celebra' : 'reposo', f)} />
          <Persona r={CHEMA} x={480} y={1120} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, -0.3] }} {...pose('pulgar', f)} />
        </Sala>
      </Cam>
      <g transform="translate(480,620) scale(0.3)"><Corazon bpm={70} ojos="feliz" boca="sonrisa" /></g>
      <Palomita x={660} y={560} s={0.6 * pop(f, 10)} />
    </Stage>
  );
};

const P11: React.FC = () => { // ¿Qué tiene diciembre?
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 50], [1.05, 1.15])}>
        <CalleNavidad suelo={1420}>
          <Calendario x={540} y={1040} s={0.85 * pop(f, 0)} marca={1} />
        </CalleNavidad>
      </Cam>
      {[0, 1, 2].map((k) => <text key={k} x={800 + k * 60} y={640 - k * 50} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90 + k * 20} fill={AMARILLO} stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [k * 8, k * 8 + 6], [0, 1])}>?</text>)}
    </Stage>
  );
};

const P12: React.FC = () => { // Primero, la cena:
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 46], [1.0, 1.08])}>
        <ComedorNavidad>
          <Persona r={ROSA} x={820} y={1060} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.3] }} brazoD={{ e: [200, 60], m: [60, -60], mano: 'abierta' }} brazoI={{ e: [-200, 60], m: [-100, -40], mano: 'abierta' }} />
          <Persona r={CHEMA} x={330} y={1080} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, 0.5] }} {...pose('celebra', f)} />
        </ComedorNavidad>
        <Cena y={1320} n={5} />
      </Cam>
      <Paso x={160} y={620} n={1} s={1.2 * pop(f, 4)} />
    </Stage>
  );
};

const P13: React.FC = () => { // mucha sal y mucha grasa.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarj x={300} y={1000} s={pop(f, 0)} c="#e6f6ff"><Salero x={0} y={30} s={0.85} r={Math.sin(f / 3) * 20 - 20} echa={1} /></Tarj>
      <Tarj x={780} y={1000} s={pop(f, 30)} c="#fff6dc"><Grasita x={0} y={10} s={1.4} ojos="feliz" /></Tarj>
      {[0, 1, 2].map((k) => <path key={k} d={`M${700 + k * 70},${1260 + ((f * 3 + k * 30) % 90)} c10,14 10,24 0,30 c-10,-6 -10,-16 0,-30 Z`} fill="#ffd86a" stroke={INK} strokeWidth={3} opacity={lin(f, [30, 40], [0, 1])} />)}
    </Stage>
  );
};

const P14: React.FC = () => { // La sal retiene agua (zoom al vaso: sodio jala agua)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={ip(f, [0, 41], [1.3, 1.0])}>
        <ArteriaCorte x={540} y={1060} s={1.05} agua={1} inflada={lin(f, [0, 41], [0, 0.6])} />
        {[0, 1, 2, 3, 4].map((i) => { const a = i * 1.25 + f / 30; return <g key={i} transform={`translate(${540 + Math.cos(a) * 110},${1060 + Math.sin(a) * 110})`}><Bola x={0} y={0} r={22} c="#c87aff" /></g>; })}
      </Cam>
      {f < 12 && <Impacto x={540} y={1060} t={f / 12} r={300} c="#fff6a0" />}
      <Callout x={650} y={1060} tx={780} ty={560} t="Sodio" o={lin(f, [6, 12], [0, 1])} s={1.0} />
      <Callout x={300} y={760} tx={180} ty={560} t="Agua" o={lin(f, [14, 20], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // y la presión sube.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <ArteriaCorte x={330} y={1100} s={0.62} inflada={0.8} />
      <Velocimetro x={760} y={1120} s={0.9} v={ip(f, [0, 36], [0.35, 0.9])} />
      {[0, 1, 2, 3].map((k) => { const a = k * Math.PI / 2 + 0.6; return <path key={k} d={`M${330 + Math.cos(a) * 250},${1100 + Math.sin(a) * 250} l${Math.cos(a) * 60},${Math.sin(a) * 60}`} stroke={AMARILLO} strokeWidth={16} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 3)} />; })}
      <Callout x={760} y={1000} tx={600} ty={600} t="Presión arterial" o={lin(f, [8, 16], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // Segundo, el alcohol de más,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 64], [1.0, 1.1])}>
        <Posada piso={1440}>
          <OllaPonche x={800} y={1360} s={0.9} />
          <Persona r={CHEMA} x={420} y={1080} s={0.85} inclina={Math.sin(f / 10) * 4} cabeza={{ boca: 'grande', cejas: 'arriba', rubor: 0.6, mira: [0.4, -0.3] }}
            brazoD={{ e: [180, 40], m: [120, -120], mano: 'puño' }} brazoI={abajoI} />
          <Copa x={420 + 120 * 0.85} y={1080 - 160 * 0.85} s={0.45} r={Math.sin(f / 6) * 10} />
        </Posada>
      </Cam>
      <Paso x={160} y={620} n={2} s={1.2 * pop(f, 4)} />
    </Stage>
  );
};

const P17: React.FC = () => { // que acelera el corazón
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <CorazonReal x={540} y={1100} s={0.95} late={ip(f, [0, 32], [80, 150])} ojos="susto" placa={false} />
      <Cifra x={820} y={600} texto={`${Math.round(ip(f, [0, 32], [70, 120]))}`} s={0.5} />
      <Callout x={720} y={1000} tx={420} ty={1560} t="Latidos por minuto" o={lin(f, [6, 14], [0, 1])} s={0.9} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // y puede desordenar su ritmo.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <ECG x={110} y={1000} w={860} h={170} caos={lin(f, [16, 30], [0, 1])} vel={1.6} c={f > 22 ? '#ff6a6a' : '#7affd9'} />
      <g transform="translate(540,1460) scale(0.4)"><Corazon bpm={150} ojos="susto" boca="o" /></g>
      <Callout x={700} y={1000} tx={600} ty={620} t="Arritmia" o={lin(f, [24, 32], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // Tercero, el estrés:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60], [1000, 920])} s={ip(f, [0, 60], [1.0, 1.2])}>
        <Sala piso={1500}>
          <Pino x={820} y={1350} s={0.9} luces nieve={false} />
          <Persona r={ROSA} x={430} y={1080} s={0.88} mov={rebote(f, 2, 0.6)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, mira: [1, 0] }}
            brazoD={{ e: [190, 120], m: [120, 0], mano: 'abierta' }} brazoI={{ e: [-190, 120], m: [-120, 0], mano: 'abierta' }} />
          {[0, 1, 2].map((k) => <g key={k} transform={`translate(${300 + k * 140},${1400 - k * 20}) rotate(${Math.sin(f / 4 + k) * 8})`}><rect x={-60} y={-60} width={120} height={120} rx={10} fill={['#3f7fe0', ROJO, '#7ed957'][k]} {...P} /><path d="M0,-60 L0,60 M-60,0 L60,0" stroke={AMARILLO} strokeWidth={12} /></g>)}
        </Sala>
      </Cam>
      <Paso x={160} y={620} n={3} s={1.2 * pop(f, 4)} />
    </Stage>
  );
};

const P20: React.FC = () => { // las compras, la familia,
  const f = useCurrentFrame();
  if (f < 22) {
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={540} cy={1000} s={1.0}>
          <CalleNavidad suelo={1420}>
            <Persona r={CHEMA} x={540} y={1120} s={0.85} mov={rebote(f, 2, 0.6)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1 }}
              brazoD={{ e: [200, 200], m: [230, 340], mano: 'puño' }} brazoI={{ e: [-200, 200], m: [-230, 340], mano: 'puño' }} />
            <Bolsa x={540 + 230 * 0.85} y={1120 + 420 * 0.85} s={0.7} c={ROJO} r={Math.sin(f / 3) * 6} />
            <Bolsa x={540 - 230 * 0.85} y={1120 + 420 * 0.85} s={0.7} c="#3f7fe0" r={-Math.sin(f / 3) * 6} />
            <Bolsa x={540 + 120} y={1120 + 470} s={0.55} c="#7ed957" />
          </CalleNavidad>
        </Cam>
      </Stage>
    );
  }
  const g = f - 22;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(g, [0, 23], [1.1, 1.0])}>
        <Posada piso={1440}>
          <Persona r={DIEGO} x={160} y={1120} s={0.7} mov={salto(g, 0, 100)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', g)} />
          <Persona r={ROSA} x={840} y={1100} s={0.75} cabeza={{ boca: 'abierta', cejas: 'enojo', mira: [-1, 0] }} {...pose('jarras', g)} />
          <Persona r={LUPE} x={660} y={1160} s={0.68} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', g)} />
          <Persona r={CHEMA} x={420} y={1140} s={0.76} mov={susto(g, 2)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1 }} {...pose('encoge', g)} />
        </Posada>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // la cuenta de la tarjeta.
  const f = useCurrentFrame();
  const largo = ip(f, [6, 45], [0, 560]);
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1060} s={1.0}>
        <Tarjeta x={540} y={760} s={1.3 * pop(f, 0)} r={-6} />
        <g transform="translate(540,900)">
          <path d={`M-150,0 L150,0 L150,${largo} ${Array.from({ length: 10 }).map((_, i) => `L${150 - (i + 0.5) * 30},${largo + (i % 2 ? 0 : 20)}`).join(' ')} L-150,${largo} Z`} fill="#fff" {...P} />
          {Array.from({ length: Math.floor(largo / 60) }).map((_, i) => <g key={i}><rect x={-120} y={30 + i * 60} width={150} height={14} rx={6} fill="#c8ccd8" /><rect x={60} y={30 + i * 60} width={60} height={14} rx={6} fill={ROJO} opacity={0.7} /></g>)}
        </g>
      </Cam>
      <g transform={`translate(860,1300) scale(0.5)`}><Corazon bpm={140} ojos="susto" boca="o" /></g>
    </Stage>
  );
};

const P22: React.FC = () => { // Tu cuerpo suelta adrenalina
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1080} s={ip(f, [0, 53], [1.2, 1.0])}>
        <g transform="translate(540,1180) scale(0.9)"><path d="M-120,40 C-200,-20 -200,-140 -110,-170 C-30,-190 40,-120 30,-40 C20,40 -40,90 -120,40 Z" fill="#c84a5a" {...P} /><path d="M-70,30 C-40,60 -10,60 10,20" stroke="#8a2a3a" strokeWidth={10} fill="none" /></g>
        <Suprarrenal x={500} y={980} s={1.5 * pop(f, 0)} suelta={lin(f, [10, 20], [0, 1])} ojos={f > 10 ? 'susto' : 'normal'} />
      </Cam>
      <Callout x={420} y={760} tx={520} ty={560} t="Glándula suprarrenal" o={lin(f, [4, 10], [0, 1])} s={0.95} />
      <Callout x={720} y={760} tx={760} ty={1560} t="Adrenalina" o={lin(f, [18, 26], [0, 1])} s={1.1} />
      <Callout x={480} y={1200} tx={220} ty={1460} t="Riñón" o={lin(f, [8, 14], [0, 1])} s={0.9} />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // y las arterias se aprietan.
  const f = useCurrentFrame();
  const ap = lin(f, [6, 30], [0, 1]);
  return (
    <LaminaDoc tono="vino">
      <ArteriaCorte x={540} y={1060} s={1.1} aprieta={ap} placa={0.5} />
      {[0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 3; const r = 380 - ap * 40; return <path key={k} d={`M${540 + Math.cos(a) * (r + 60)},${1060 + Math.sin(a) * (r + 60)} L${540 + Math.cos(a) * r},${1060 + Math.sin(a) * r}`} stroke={AMARILLO} strokeWidth={14} strokeLinecap="round" opacity={ap} />; })}
      <Callout x={540 + 260} y={1060 - 120} tx={760} ty={600} t="Músculo liso" o={lin(f, [4, 10], [0, 1])} s={1.0} />
      <Callout x={540} y={1060 + 60} tx={560} ty={1600} t="Placa" o={lin(f, [16, 24], [0, 1])} s={1.0} />
      <Escala texto="1 mm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P24: React.FC = () => { // Y cuarto, el frío,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 47], [1000, 940])} s={ip(f, [0, 47], [1.0, 1.15])}>
        <NocheNevada suelo={1380} muneco farol>
          <Persona r={CHEMA} x={560 + Math.sin(f * 2.2) * 3} y={1100} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, -0.3] }} brazosDelante
            brazoI={{ e: [-120, 160], m: [80, 140], mano: 'abierta' }} brazoD={{ e: [120, 160], m: [-80, 140], mano: 'abierta' }} />
          <Vaho x={600} y={940} s={1} cada={30} />
        </NocheNevada>
      </Cam>
      <Paso x={160} y={620} n={4} s={1.2 * pop(f, 4)} />
    </Stage>
  );
};

const P25: React.FC = () => { // que también las cierra.
  const f = useCurrentFrame();
  const t = ip(f, [0, 40], [20, -5]);
  const ap = lin(t, [-5, 20], [1, 0]);
  return (
    <LaminaDoc tono="noche">
      {/* termómetro */}
      <g transform="translate(220,1080)">
        <rect x={-34} y={-330} width={68} height={460} rx={34} fill="#fff" {...P} />
        <rect x={-16} y={-300 + (20 - t) * 8} width={32} height={420 - (20 - t) * 8} rx={16} fill="#6ec8ff" />
        <circle cx={0} cy={170} r={64} fill="#6ec8ff" {...P} />
        {Array.from({ length: 7 }).map((_, k) => <line key={k} x1={34} x2={60} y1={-290 + k * 60} y2={-290 + k * 60} stroke={INK} strokeWidth={5} />)}
      </g>
      <Cifra x={220} y={1480} texto={`${Math.round(t)}°`} s={0.5} />
      <ArteriaCorte x={680} y={1080} s={0.75} aprieta={ap} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={400 + rnd(i) * 600} cy={520 + ((f * 3 + rnd(i + 3) * 1000) % 1100)} r={8} fill="#fff" opacity={0.7} />)}
      <Callout x={680} y={1080 - 120} tx={540} ty={600} t="Vasoconstricción" o={lin(f, [14, 22], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P26: React.FC = () => { // Los más afectados fueron personas mayores de setenta y cinco años,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 112], [1.0, 1.1])}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={780} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('señala', f)} />
          <Persona r={{ ...CHEMA, ropa: 'sueter', color: '#c8a878', colorS: '#a8885a' }} x={330} y={1040} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.5] }} {...pose('encoge', f)} />
        </Consultorio>
      </Cam>
      <g transform={`translate(540,640) scale(${pop(f, 40)})`}><rect x={-170} y={-90} width={340} height={180} rx={30} fill="#fff7ea" {...P} /></g>
      <Cifra x={540} y={680} texto="75+" s={0.6 * pop(f, 44)} />
    </Stage>
  );
};

const P27: React.FC = () => { // o con diabetes o problemas del corazón.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarj x={300} y={1000} s={pop(f, 12)} c="#f0f6ff">
        {/* glucómetro con gota */}
        <rect x={-80} y={-110} width={160} height={220} rx={30} fill="#3a3a4c" {...P} />
        <rect x={-56} y={-86} width={112} height={80} rx={10} fill="#9fe8c8" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={50} r={26} fill="#6a6a7c" stroke={INK} strokeWidth={4} />
        <path d="M110,-120 C130,-90 140,-74 140,-60 A30,30 0 0 1 80,-60 C80,-74 90,-90 110,-120 Z" fill={ROJO} stroke={INK} strokeWidth={4} />
      </Tarj>
      <Tarj x={780} y={1000} s={pop(f, 36)} c="#fff0f0">
        <g transform="scale(0.55)"><CorazonReal x={0} y={60} s={0.75} placa ojos="susto" /></g>
      </Tarj>
    </Stage>
  );
};

const P28: React.FC = () => { // Si sientes presión en el pecho,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={500} cy={ip(f, [0, 54], [1000, 1040])} s={ip(f, [0, 54], [1.1, 1.5])}>
        <ComedorNavidad>
          <Persona r={CHEMA} x={480} y={1060} s={0.95} inclina={-4} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [0, 0.4] }} brazoD={manoPecho} brazoI={{ e: [-200, 200], m: [-60, 120], mano: 'abierta' }} />
        </ComedorNavidad>
        <circle cx={480} cy={1180} r={90 + Math.sin(f / 3) * 14} fill={ROJO} opacity={0.35} />
      </Cam>
      <rect width={1080} height={1920} fill={ROJO} opacity={0.08 + 0.06 * Math.sin(f / 3)} />
    </Stage>
  );
};

const P29: React.FC = () => { // dolor que baja al brazo o a la mandíbula,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <SiluetaDolor t={ip(f, [0, 70], [0, 1], (u) => u)} />
      <Callout x={830} y={1180} tx={720} ty={1560} t="Brazo izquierdo" o={lin(f, [20, 28], [0, 1])} s={1.0} />
      <Callout x={540} y={700} tx={720} ty={520} t="Mandíbula" o={lin(f, [50, 58], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P30: React.FC = () => { // falta de aire o sudor frío,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Tarj x={300} y={1000} s={pop(f, 0)} c="#f0f6ff"><g transform="scale(0.55)"><Pulmones periodo={0.6} ojos="susto" boca="o" /></g></Tarj>
      <Tarj x={780} y={1000} s={pop(f, 28)} c="#e6f6ff">
        <g transform="translate(0,20) scale(0.5)"><circle r={150} fill="#f0c8a0" {...P} /><Ojitos y={-10} sep={50} r={26} tipo="susto" piel="#f0c8a0" /><Boquita y={60} tipo="o" w={22} /></g>
        {[0, 1, 2].map((k) => <path key={k} d={`M${-90 + k * 80},${-70 + ((f * 2 + k * 20) % 60)} c12,18 14,30 0,38 c-14,-8 -12,-20 0,-38 Z`} fill="#6ec8ff" stroke={INK} strokeWidth={4} />)}
      </Tarj>
    </Stage>
  );
};

const P31: React.FC = () => { // no esperes a que acabe la cena:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Reloj x={360} y={980} r={170} hora={9 + f / 10} ojos="normal" />
      <Plato x={760} y={1080} s={1.0} montaña={0.6} />
      <Tache x={560} y={1000} s={1.6 * pop(f, 20)} />
    </LaminaDoc>
  );
};

const P32: React.FC = () => { // llama a emergencias.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <CalleNavidad suelo={1420}>
          <Ambulancia x={ip(f, [0, 30], [1500, 720])} y={1380} s={0.7} />
          <Persona r={ROSA} x={260} y={1120} s={0.8} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [150, 60], m: [40, -150], mano: 'puño' }} brazoI={pose('señala', f).brazoD} />
          <g transform={`translate(${260 + 40 * 0.8},${1120 - 150 * 0.8}) rotate(-10)`}><rect x={-26} y={-60} width={52} height={110} rx={10} fill="#2a2a36" {...P} strokeWidth={4} /><rect x={-18} y={-48} width={36} height={70} rx={4} fill="#6ec8ff" /></g>
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};

const P33: React.FC = () => { // Así que este año… el abuelo, con un tamal.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 103], [1000, 960])} s={ip(f, [0, 103], [1.0, 1.12])}>
        <Cocina barraY={1380}>
          <Persona r={ROSA} x={780} y={1060} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.3] }} brazoI={{ e: [-200, 120], m: [-260, 40], mano: 'abierta' }} />
          <Persona r={CHEMA} x={330} y={1060} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.4] }} {...pose('pulgar', f)} />
        </Cocina>
        <Plato x={560} y={1370} s={0.8} vacio />
        <Tamal x={560} y={ip(f, [10, 30], [1200, 1330])} s={0.5} ojos="feliz" />
      </Cam>
      <Cifra x={540} y={680} texto="1" s={0.6 * pop(f, 34)} />
    </Stage>
  );
};

const P34: React.FC = () => { // No con tres. (remate: Rosa le quita la mano)
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 87], [980, 940])} s={ip(f, [0, 87], [1.15, 1.25])}>
        <Cocina barraY={1380}>
          <Persona r={ROSA} x={780} y={1060} s={0.85} cabeza={f > 16 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'abierta', cejas: 'enojo', mira: [-1, 0.3] }}
            brazoI={{ e: [-200, 120], m: [-300 + (f > 8 && f < 18 ? -60 : 0), 160], mano: 'abierta' }} brazoD={f > 16 ? pose('pulgar', f).brazoD : undefined} />
          <Persona r={CHEMA} x={330} y={1060} s={0.9} mov={susto(f, 10)} cabeza={f > 12 ? { boca: 'culpable', cejas: 'preocupado', mira: [1, -0.2] } : { boca: 'grande', cejas: 'arriba', mira: [1, 0.4] }}
            brazoD={{ e: [200, 160], m: [f > 12 ? 160 : 260, f > 12 ? 300 : 250], mano: 'abierta' }} brazoI={abajoI} />
        </Cocina>
        {[0, 1, 2].map((k) => <Tamal key={k} x={500 + k * 90} y={1330 - (k === 1 ? 40 : 0)} s={0.4} ojos={f > 12 ? 'feliz' : 'susto'} r={k * 10 - 10} />)}
      </Cam>
      <Tache x={860} y={640} s={0.7 * pop(f, 12)} />
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [47, P2, 'zoom'], [77, P3, 'destello'], [112, P4, 'barrido'], [195, P5, 'iris'], [250, P6, 'zoom'], [315, P7, 'barrido'], [396, P8, 'empuje'],
  [453, P9, 'fundido'], [524, P10, 'barrido'], [574, P11, 'iris'], [624, P12, 'destello'], [670, P13, 'barrido'], [732, P14, 'zoom'], [773, P15, 'empuje'],
  [814, P16, 'barrido'], [878, P17, 'zoom'], [910, P18, 'destello'], [972, P19, 'barrido'], [1032, P20, 'iris'], [1077, P21, 'barrido'], [1126, P22, 'zoom'],
  [1179, P23, 'empuje'], [1229, P24, 'barrido'], [1276, P25, 'iris'], [1328, P26, 'barrido'], [1440, P27, 'destello'], [1520, P28, 'barrido'], [1574, P29, 'zoom'],
  [1647, P30, 'barrido'], [1709, P31, 'iris'], [1764, P32, 'destello'], [1815, P33, 'barrido'], [1918, P34, 'zoom'],
];
const CLAVES = ['infartos?', 'Santa:', 'excesos.', 'Suecia', 'infartos', 'Nochebuena', 'siete', 'Semana', 'fútbol.', 'diciembre?', 'cena:', 'sal', 'agua', 'presión',
  'alcohol', 'corazón', 'ritmo.', 'estrés:', 'compras,', 'tarjeta.', 'adrenalina', 'aprietan.', 'frío,', 'cierra.', 'setenta', 'diabetes', 'pecho,', 'brazo',
  'aire', 'esperes', 'emergencias.', 'tamal.', 'tres.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
