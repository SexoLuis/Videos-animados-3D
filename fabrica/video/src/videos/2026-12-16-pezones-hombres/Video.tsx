/**
 * ¿Por qué los hombres tienen pezones? (2026-12-16, tarea diaria: pregunta de la gente) — 44,7 s + remate
 * Receta «ilustrativa»: 25 planos, cada trozo de frase ilustrado. Gancho: el barbudo en la playa (con playera) → zoom
 * al pecho → plano azul (blueprint) del cuerpo con los dos puntitos, con Impacto. Infografías a color: gemelos idénticos
 * en la panza, mamelucos azul/rosa, calendario, el mismo plano para todos los embriones, líneas de leche, línea de tiempo
 * semanas 4-6 vs 7, interruptor y cromosoma masculino, goma de borrar floja (la evolución), corte de pecho con tejido
 * mamario, consultorio y fábrica con cadena de montaje (modelo de fábrica).
 * Nada de desnudos: los pezones solo como puntitos en planos, embriones y maniquíes.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: el barbudo (con Sofi y la Dra. Lupe).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Consultorio, Sala, Sillon, Playa } from '../../lib/Invierno';
import { Reloj } from '../../lib/Escenarios';
import { Gimnasio, Mancuerna, CalendarioPared } from '../../lib/Lugares';
import { Lazo } from '../../lib/Mujeres';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache, Paso } from '../../lib/Cancer';
import tiempos from './tiempos.json';

export const TOTAL = 1396;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
const AZULP = '#2a6ad0', ROSA = '#ff8ab8', AZULB = '#5ab0ff';
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };

// ======================= utilería =======================
/** Signo de interrogación dibujado (no texto) */
const Pregunta: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#ffd23f' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-50,-60 Q-50,-120 0,-120 Q55,-120 55,-65 Q55,-25 15,-5 Q0,5 0,35" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
    <path d="M-50,-60 Q-50,-120 0,-120 Q55,-120 55,-65 Q55,-25 15,-5 Q0,5 0,35" fill="none" stroke={c} strokeWidth={30} strokeLinecap="round" />
    <circle cx={0} cy={90} r={24} fill={c} stroke={INK} strokeWidth={6} />
  </g>
);

/** Embrión caricatura de lado (frijolito con cabezota, ojitos y colita); acc: 'gorra' azul, 'moño' rosa */
const Embrion: React.FC<{ x: number; y: number; s?: number; acc?: 'gorra' | 'moño' | 'no'; ojos?: 'feliz' | 'susto' | 'sueño'; puntos?: number; r?: number }> = ({ x, y, s = 1, acc = 'no', ojos = 'feliz', puntos = 0, r = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 9 + x) * 6;
  return (
    <g transform={`translate(${x},${y + b}) scale(${s}) rotate(${r})`}>
      <ellipse cx={10} cy={20} rx={150} ry={40} fill="#000" opacity={0.15} transform="translate(0,170)" />
      <path d="M-40,140 Q-150,120 -150,0 Q-150,-150 0,-160 Q140,-160 140,-30 Q140,60 70,110 Q40,150 0,150 Q-20,190 -60,200 Q-80,170 -40,140 Z" fill="#ffc0b0" {...P} />
      <path d="M-120,-60 Q-110,-130 -30,-140" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      <path d="M20,80 Q60,40 90,70" fill="none" stroke="#e8908a" strokeWidth={8} strokeLinecap="round" />
      {/* bracito y piernita (yemas) */}
      <ellipse cx={30} cy={60} rx={26} ry={18} fill="#ffb0a0" {...P} strokeWidth={4} />
      <ellipse cx={-50} cy={120} rx={24} ry={16} fill="#ffb0a0" {...P} strokeWidth={4} />
      {/* ojitos */}
      {ojos === 'sueño' ? [-10, 60].map((ex) => <path key={ex} d={`M${ex - 16},-40 q16,12 32,0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)
        : [-10, 60].map((ex) => <g key={ex}><ellipse cx={ex} cy={-40} rx={18} ry={ojos === 'susto' ? 26 : 22} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={ex + 3} cy={-38} r={10} fill={INK} /><circle cx={ex - 1} cy={-43} r={4} fill="#fff" /></g>)}
      <path d={ojos === 'susto' ? 'M15,10 a12,12 0 1 0 0.1,0' : 'M5,5 Q25,22 45,5'} fill={ojos === 'susto' ? INK : 'none'} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={-40} cy={0} r={14} fill="#ff8a9a" opacity={0.6} /><circle cx={95} cy={0} r={14} fill="#ff8a9a" opacity={0.6} />
      {puntos > 0 && [0, 1].map((k) => <circle key={k} cx={35 + k * 40} cy={40} r={7 * puntos} fill="#c0506a" stroke={INK} strokeWidth={3} />)}
      {acc === 'gorra' && <g><path d="M-120,-110 Q-60,-200 60,-180 Q120,-160 130,-110 Z" fill={AZULB} {...P} /><path d="M100,-120 Q170,-120 190,-100 Q150,-90 110,-100 Z" fill="#2a7ad0" {...P} strokeWidth={5} /></g>}
      {acc === 'moño' && <g transform="translate(-30,-160)"><path d="M0,0 L-60,-35 L-60,35 Z M0,0 L60,-35 L60,35 Z" fill={ROSA} {...P} strokeWidth={5} /><circle r={16} fill="#ff5a9a" {...P} strokeWidth={5} /></g>}
    </g>
  );
};

/** Silueta frontal de embrión/bebé (lámina) con líneas de leche (t) y pezones (pz) */
const SiluetaEmbrion: React.FC<{ x: number; y: number; s?: number; lineas?: number; pz?: number; c?: string; brillo?: number }> = ({ x, y, s = 1, lineas = 0, pz = 0, c = '#ffc8b8', brillo = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={470} rx={230} ry={30} fill="#000" opacity={0.2} />
      <circle cx={0} cy={-300} r={170} fill={c} {...P} />
      <path d="M-120,-160 Q-190,40 -150,260 Q-120,420 0,440 Q120,420 150,260 Q190,40 120,-160 Q0,-200 -120,-160 Z" fill={c} {...P} />
      <ellipse cx={-200} cy={-40} rx={50} ry={90} fill={c} {...P} transform="rotate(25,-200,-40)" />
      <ellipse cx={200} cy={-40} rx={50} ry={90} fill={c} {...P} transform="rotate(-25,200,-40)" />
      <ellipse cx={-80} cy={430} rx={50} ry={70} fill={c} {...P} /><ellipse cx={80} cy={430} rx={50} ry={70} fill={c} {...P} />
      <path d="M-120,-380 Q-60,-450 20,-440" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.55} />
      {[-60, 60].map((ex) => <g key={ex}><ellipse cx={ex} cy={-310} rx={26} ry={30} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={ex + 2} cy={-306} r={13} fill={INK} /><circle cx={ex - 4} cy={-314} r={5} fill="#fff" /></g>)}
      <path d="M-30,-220 Q0,-196 30,-220" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      {/* líneas de leche: de la axila a la ingle */}
      {lineas > 0 && [-1, 1].map((k) => (
        <g key={k}>
          <path d={`M${k * 130},-110 Q${k * 120},120 ${k * 50},380`} fill="none" stroke="#ffd23f" strokeWidth={30} strokeLinecap="round" opacity={0.35 + 0.15 * Math.sin(f / 5)} strokeDasharray={700} strokeDashoffset={700 * (1 - lineas)} />
          <path d={`M${k * 130},-110 Q${k * 120},120 ${k * 50},380`} fill="none" stroke="#ff9a3c" strokeWidth={10} strokeLinecap="round" strokeDasharray="22 16" opacity={lineas > 0.05 ? 1 : 0} />
        </g>
      ))}
      {pz > 0 && [-1, 1].map((k) => (
        <g key={'p' + k}>
          {brillo > 0 && <circle cx={k * 105} cy={-20} r={44 + Math.sin(f / 4) * 6} fill="#ffd23f" opacity={0.4 * brillo} />}
          <circle cx={k * 105} cy={-20} r={18 * pz} fill="#c0506a" stroke={INK} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};

/** Plano azul (blueprint) con cuadrícula y una silueta de torso trazada en blanco con dos puntitos */
const PlanoAzul: React.FC<{ x: number; y: number; s?: number; t?: number; pz?: number }> = ({ x, y, s = 1, t = 1, pz = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-380} y={-460} width={760} height={920} rx={18} fill="#000" opacity={0.25} transform="translate(14,18)" />
    <rect x={-380} y={-460} width={760} height={920} rx={18} fill={AZULP} {...P} />
    {Array.from({ length: 15 }).map((_, i) => <line key={i} x1={-380 + i * 54} y1={-460} x2={-380 + i * 54} y2={460} stroke="#fff" strokeOpacity={0.12} strokeWidth={2} />)}
    {Array.from({ length: 18 }).map((_, i) => <line key={'h' + i} x1={-380} y1={-460 + i * 54} x2={380} y2={-460 + i * 54} stroke="#fff" strokeOpacity={0.12} strokeWidth={2} />)}
    <g fill="none" stroke="#e8f4ff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={2600} strokeDashoffset={2600 * (1 - t)}>
      <circle cx={0} cy={-300} r={100} />
      <path d="M-40,-205 L-40,-170 Q-200,-160 -240,-80 L-290,260 M40,-205 L40,-170 Q200,-160 240,-80 L290,260" />
      <path d="M-210,-60 Q-200,150 -170,380 L170,380 Q200,150 210,-60" />
    </g>
    {[-1, 1].map((k) => <g key={k} opacity={pz}>
      <circle cx={k * 100} cy={0} r={16} fill="#ffd23f" stroke="#e8f4ff" strokeWidth={5} />
      <circle cx={k * 100} cy={0} r={34} fill="none" stroke="#ffd23f" strokeWidth={3} strokeDasharray="8 8" />
    </g>)}
    {/* esquina técnica */}
    <rect x={180} y={360} width={180} height={80} fill="none" stroke="#e8f4ff" strokeWidth={4} />
    <line x1={180} y1={400} x2={360} y2={400} stroke="#e8f4ff" strokeWidth={3} />
  </g>
);

/** Línea de tiempo por semanas (1-9) con franja de pezones 4-6 y marca de semana 7 */
const LineaSemanas: React.FC<{ x: number; y: number; s?: number; franja?: number; marca7?: number; cursor?: number }> = ({ x, y, s = 1, franja = 0, marca7 = 0, cursor = -1 }) => {
  const W = 100;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-470} y={-40} width={940} height={80} rx={40} fill="#fffaf0" {...P} />
      {franja > 0 && <rect x={-450 + 3 * W} y={-34} width={3 * W * franja} height={68} rx={30} fill={ROSA} />}
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i}>
          <line x1={-400 + i * W} y1={-40} x2={-400 + i * W} y2={40} stroke={INK} strokeWidth={i === 6 && marca7 > 0 ? 0 : 3} opacity={0.3} />
          <text x={-400 + i * W} y={110} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={56} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{i + 1}</text>
        </g>
      ))}
      {marca7 > 0 && <g transform={`translate(${-400 + 6 * W},0) scale(${marca7})`}>
        <circle r={56} fill={AZULB} {...P} />
        <path d="M-14,-30 L0,-6 L14,-30 M0,-6 L0,30" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </g>}
      {cursor >= 0 && <path transform={`translate(${-400 + cursor * W},-70)`} d="M-26,-40 L26,-40 L0,0 Z" fill="#ffd23f" {...P} strokeWidth={5} />}
    </g>
  );
};

/** Tablero con interruptor de palanca (on 0-1) y foco */
const Interruptor: React.FC<{ x: number; y: number; s?: number; on: number; cara?: boolean }> = ({ x, y, s = 1, on, cara = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {on > 0.5 && <circle cx={0} cy={-330} r={150 + Math.sin(f / 3) * 10} fill="#ffe27a" opacity={0.45} />}
      <path d="M-70,-330 A90,90 0 1 1 70,-330 Q50,-280 45,-240 L-45,-240 Q-50,-280 -70,-330 Z" fill={on > 0.5 ? '#ffe27a' : '#d8dce4'} {...P} />
      <rect x={-50} y={-240} width={100} height={50} rx={10} fill="#a0a0b0" {...P} strokeWidth={5} />
      <path d="M0,-190 L0,-130" stroke={INK} strokeWidth={8} />
      <rect x={-170} y={-130} width={340} height={420} rx={40} fill="#f4f1ea" {...P} />
      <rect x={-60} y={-40} width={120} height={240} rx={30} fill="#c8ccd8" {...P} />
      <g transform={`rotate(${ip(on, [0, 1], [160, 20])},0,80)`}>
        <rect x={-22} y={-60} width={44} height={140} rx={20} fill={on > 0.5 ? '#3fb85a' : '#ff5a5a'} {...P} />
      </g>
      {cara && <g>{[-60, 60].map((ex) => <g key={ex}><ellipse cx={ex} cy={-70} rx={20} ry={22} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex} cy={-66} r={9} fill={INK} /></g>)}</g>}
    </g>
  );
};

/** Cromosoma masculino caricatura (forma de Y) con banda brillante = el gen */
const CromoY: React.FC<{ x: number; y: number; s?: number; brillo?: number; ojos?: 'feliz' | 'susto' }> = ({ x, y, s = 1, brillo = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 8) * 8}) scale(${s})`}>
      <path d="M-40,0 L-170,-260 Q-190,-310 -140,-320 Q-100,-326 -80,-290 L0,-130 L80,-290 Q100,-326 140,-320 Q190,-310 170,-260 L40,0 L40,300 Q40,350 0,350 Q-40,350 -40,300 Z" fill={AZULB} {...P} />
      <path d="M-150,-290 L-60,-110" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
      {[60, 120, 240].map((yy) => <line key={yy} x1={-38} y1={yy} x2={38} y2={yy} stroke="#2a6ad0" strokeWidth={10} />)}
      {brillo > 0 && <circle cx={0} cy={180} r={70 + Math.sin(f / 3) * 8} fill="#ffd23f" opacity={0.5 * brillo} />}
      <rect x={-42} y={160} width={84} height={40} fill="#ffd23f" {...P} strokeWidth={5} />
      {[-34, 34].map((ex) => <g key={ex}><ellipse cx={ex} cy={-30} rx={20} ry={ojos === 'susto' ? 28 : 22} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={ex} cy={-26} r={9} fill={INK} /></g>)}
      <path d="M-18,20 Q0,36 18,20" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Mameluco de bebé colgado */
const Mameluco: React.FC<{ x: number; y: number; s?: number; c: string; r?: number }> = ({ x, y, s = 1, c, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r},0,-160)`}>
    <path d="M0,-200 L0,-160" stroke={INK} strokeWidth={6} />
    <path d="M-30,-170 Q0,-190 30,-170" fill="none" stroke="#a0a0b0" strokeWidth={10} strokeLinecap="round" />
    <path d="M-60,-150 Q0,-120 60,-150 L150,-100 L120,-30 L80,-50 L80,120 Q70,170 20,170 L10,120 L-10,120 L-20,170 Q-70,170 -80,120 L-80,-50 L-120,-30 L-150,-100 Z" fill={c} {...P} />
    {[0, 40, 80].map((yy) => <circle key={yy} cx={0} cy={-80 + yy} r={9} fill="#fff" stroke={INK} strokeWidth={3} />)}
  </g>
);

/** Goma de borrar con cara (la «evolución» floja) */
const Goma: React.FC<{ x: number; y: number; s?: number; r?: number; sueno?: boolean }> = ({ x, y, s = 1, r = 0, sueno = false }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-150} y={-80} width={300} height={160} rx={30} fill="#ff9ab8" {...P} />
    <rect x={30} y={-80} width={120} height={160} rx={0} fill="#5ab0ff" {...P} />
    <rect x={-150} y={-80} width={300} height={160} rx={30} fill="none" {...P} />
    {sueno ? [-90, -20].map((ex) => <path key={ex} d={`M${ex - 18},-10 q18,14 36,0`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />)
      : [-90, -20].map((ex) => <g key={ex}><ellipse cx={ex} cy={-10} rx={18} ry={20} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex} cy={-6} r={8} fill={INK} /></g>)}
    <path d={sueno ? 'M-75,35 a14,10 0 1 0 0.1,0' : 'M-80,30 Q-55,46 -30,30'} fill={sueno ? INK : 'none'} stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Corte del pecho (lámina): piel, grasa, tejido mamario, músculo, costillas */
const CortePecho: React.FC<{ x: number; y: number; s?: number; bolita?: number; resalta?: number }> = ({ x, y, s = 1, bolita = 0, resalta = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <linearGradient id="pmGrasa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe8a0" /><stop offset="1" stopColor="#f4c860" /></linearGradient>
        <linearGradient id="pmMus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e86a6a" /><stop offset="1" stopColor="#b8404a" /></linearGradient>
      </defs>
      <rect x={-470} y={-430} width={940} height={860} rx={50} fill="#000" opacity={0.25} transform="translate(14,18)" />
      <rect x={-470} y={-430} width={940} height={860} rx={50} fill="#5a3a4a" {...P} />
      {/* costillas */}
      {[0, 1, 2].map((k) => <ellipse key={k} cx={-300 + k * 300} cy={330} rx={110} ry={60} fill="#f4f1ea" {...P} />)}
      {/* músculo pectoral */}
      <path d="M-470,120 Q0,60 470,120 L470,250 Q0,200 -470,250 Z" fill="url(#pmMus)" {...P} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-440 + i * 78},140 q30,40 60,90`} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={5} />)}
      {/* grasa */}
      <path d="M-470,-260 Q0,-300 470,-260 L470,120 Q0,60 -470,120 Z" fill="url(#pmGrasa)" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-420 + rnd(i) * 840} cy={-200 + rnd(i + 5) * 260} r={26 + rnd(i + 2) * 16} fill="#fff4c0" stroke="#d8a840" strokeWidth={3} />)}
      {/* tejido mamario (lobulillos y conductos bajo el pezón) */}
      <g opacity={1}>
        {resalta > 0 && <ellipse cx={0} cy={-120} rx={240} ry={140} fill="#ff8ab8" opacity={0.3 * resalta + 0.1 * Math.sin(f / 5)} />}
        {Array.from({ length: 7 }).map((_, i) => {
          const a = -Math.PI + (i / 6) * Math.PI;
          const lx = Math.cos(a) * 170, ly = -110 - Math.sin(-a) * 0 + Math.abs(Math.sin(a)) * 60;
          return <g key={i}>
            <path d={`M0,-250 Q${lx * 0.4},${-200} ${lx},${ly}`} fill="none" stroke="#e85a8a" strokeWidth={10} strokeLinecap="round" />
            {[0, 1, 2].map((j) => <circle key={j} cx={lx + (j - 1) * 22} cy={ly + (j % 2) * 18} r={18} fill="#ff9ac0" stroke={INK} strokeWidth={4} />)}
          </g>;
        })}
      </g>
      {/* piel con el pezón */}
      <path d="M-470,-330 Q0,-360 470,-330 L470,-260 Q0,-300 -470,-260 Z" fill="#f1b38a" {...P} />
      <path d="M-40,-350 Q0,-390 40,-350 Z" fill="#c0707a" {...P} strokeWidth={5} />
      {bolita > 0 && <g transform={`translate(160,-60) scale(${bolita})`}>
        <circle r={50 + Math.sin(f / 4) * 4} fill="#ffd23f" opacity={0.4} />
        <circle r={30} fill="#b06aa0" {...P} strokeWidth={5} />
      </g>}
    </g>
  );
};

/** Maniquí gris de tienda (silueta, sin detalle) con dos puntitos estampados */
const Maniqui: React.FC<{ x: number; y: number; s?: number; pz?: number }> = ({ x, y, s = 1, pz = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-12} y={180} width={24} height={120} fill="#7a7a8a" {...P} strokeWidth={4} />
    <ellipse cx={0} cy={300} rx={80} ry={18} fill="#5a5a6a" {...P} strokeWidth={4} />
    <circle cx={0} cy={-230} r={60} fill="#c8ccd8" {...P} />
    <path d="M-30,-175 L-30,-150 Q-140,-140 -150,-60 Q-150,80 -100,190 L100,190 Q150,80 150,-60 Q140,-140 30,-150 L30,-175 Z" fill="#c8ccd8" {...P} />
    {[-1, 1].map((k) => <circle key={k} cx={k * 60} cy={-40} r={11 * pz} fill="#c0506a" stroke={INK} strokeWidth={3} />)}
  </g>
);

/** Brazo robot de fábrica que baja a estampar */
const BrazoRobot: React.FC<{ x: number; y: number; baja: number }> = ({ x, y, baja }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-60} y={-40} width={120} height={60} rx={10} fill="#ffb02a" {...P} />
    <rect x={-22} y={20} width={44} height={120 + baja * 120} fill="#ffc84a" {...P} />
    <rect x={-70} y={140 + baja * 120} width={140} height={44} rx={10} fill="#3a3a4a" {...P} />
    <circle cx={0} cy={20} r={20} fill="#a0a0b0" {...P} strokeWidth={4} />
  </g>
);

/** Fábrica: fondo con tubos, engranes y una banda transportadora */
const Fabrica: React.FC<{ children?: React.ReactNode; banda?: number }> = ({ children, banda = 1380 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#4a5a7a" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-400 + i * 200} y={-300} width={100} height={banda + 300} fill="#52648a" />)}
      <path d="M-400,520 L1480,520" stroke="#8a9ab8" strokeWidth={40} /><path d="M-400,520 L1480,520" stroke={INK} strokeWidth={4} />
      {[[160, 760, 90], [920, 700, 70]].map(([gx, gy, gr], k) => <g key={k} transform={`translate(${gx},${gy}) rotate(${(k ? -1 : 1) * f * 2})`}>
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-gr * 0.18} y={-gr * 1.25} width={gr * 0.36} height={gr * 0.4} fill="#a8b0c8" {...P} strokeWidth={4} transform={`rotate(${i * 45})`} />)}
        <circle r={gr} fill="#a8b0c8" {...P} /><circle r={gr * 0.35} fill="#4a5a7a" {...P} strokeWidth={4} />
      </g>)}
      <rect x={-400} y={banda} width={1880} height={70} fill="#2a2a34" {...P} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={-400 + ((i * 90 + f * 4) % 1880)} cy={banda + 35} r={22} fill="#6a6a7a" stroke={INK} strokeWidth={3} />)}
      <rect x={-400} y={banda + 70} width={1880} height={900} fill="#3a3040" />
      {children}
    </g>
  );
};

/** Pantalla con barra de progreso trabada */
const Pantalla: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-200} width={600} height={400} rx={30} fill="#2a2a34" {...P} />
      <rect x={-270} y={-170} width={540} height={340} rx={14} fill="#3a7ae0" />
      <g transform={`translate(0,-40) rotate(${f * 6})`}>{Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={0} cy={-50} r={10} fill="#fff" opacity={(i + 1) / 8} transform={`rotate(${i * 45})`} />)}</g>
      <rect x={-220} y={60} width={440} height={50} rx={25} fill="#fff" {...P} strokeWidth={4} />
      <rect x={-216} y={64} width={432 * v} height={42} rx={21} fill="#3fb85a" />
      <rect x={-40} y={200} width={80} height={90} fill="#3a3a4a" {...P} /><rect x={-140} y={280} width={280} height={30} rx={10} fill="#3a3a4a" {...P} />
    </g>
  );
};

/** Estetoscopio colgado del cuello (dibujado sobre la doctora) */
const Esteto: React.FC<{ x: number; y: number; s?: number; tx: number; ty: number }> = ({ x, y, s = 1, tx, ty }) => (
  <g>
    <path d={`M${x - 60 * s},${y} Q${x - 70 * s},${y + 120 * s} ${x},${y + 150 * s} Q${(x + tx) / 2},${y + 200 * s} ${tx},${ty}`} fill="none" stroke="#3a3a4a" strokeWidth={12 * s} strokeLinecap="round" />
    <circle cx={tx} cy={ty} r={26 * s} fill="#c8ccd8" stroke={INK} strokeWidth={5} />
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Los hombres tienen pezones
  const f = useCurrentFrame();
  const bx = 540, by = 1320, s = 0.85;
  const z = ip(f, [4, 28], [1.0, 3.0]);
  const dentro = f >= 32;
  return (
    <Stage fondo="noche" bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [6, 30], [540, bx + 80 * s])} cy={ip(f, [6, 30], [1080, by + 170 * s])} s={z}>
          <Playa horizonte={1060}>
            <g transform="translate(860,1500)"><path d="M0,0 L0,-520" stroke="#8a5428" strokeWidth={16} /><path d="M-220,-500 Q0,-640 220,-500 Z" fill="#ff5a5a" {...P} /><path d="M-80,-540 Q0,-600 80,-540 L0,-500 Z" fill="#fff" opacity={0.6} /></g>
            <Barbudo x={bx} y={by} s={s} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1] }} brazoI={{ e: [-210, 160], m: [-60, 90], mano: 'señala' }} brazoD={abajoD} />
          </Playa>
        </Cam>
      ) : (
        <Info c={['#5ab0ff', '#0a1a4a']} tarjeta={false} s={ip(f, [32, 50], [1.4, 1.05])}>
          <PlanoAzul x={540} y={1150} s={0.95} t={ip(f, [32, 44], [0.4, 1])} pz={pop(f, 36)} />
          <Impacto x={540} y={1150} t={(f - 32) / 14} r={460} />
        </Info>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // porque todos empezamos igual en la panza.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab8', '#4a0a2a']} tarjeta={false} s={ip(f, [0, 80], [1.15, 1.0])}>
      <circle cx={540} cy={1150} r={430} fill="#ffd0d8" {...P} />
      <circle cx={540} cy={1150} r={380} fill="#ffe8ec" stroke="#ff9ab8" strokeWidth={10} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={540 + Math.cos(i + f / 30) * 340} cy={1150 + Math.sin(i + f / 30) * 340} r={14} fill="#fff" opacity={0.6} />)}
      <path d="M540,1420 Q520,1480 560,1540" fill="none" stroke="#e85a8a" strokeWidth={18} strokeLinecap="round" />
      <Embrion x={390} y={1130} s={0.95 * pop(f, 2)} />
      <Embrion x={700} y={1130} s={0.95 * pop(f, 8)} />
      <path d="M520,1060 L560,1060 M520,1090 L560,1090" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={pop(f, 20)} />
    </Info>
  );
};

const P3: React.FC = () => { // Pero lo raro es que se forman
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 55], [1.0, 1.1])}>
        <Consultorio>
          <Persona r={LUPE} x={300} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [300, -80], mano: 'señala' }} />
          <Barbudo x={780} y={1300} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, -0.3] }} brazoI={{ e: [-200, 60], m: [-60, -230], mano: 'abierta' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <Pregunta x={900} y={680} s={pop(f, 10)} />
    </Stage>
  );
};

const P4: React.FC = () => { // antes de que tu cuerpo decida
  const f = useCurrentFrame();
  return (
    <Info c={['#a08ae8', '#1a0a4a']} tarjeta={false} s={ip(f, [0, 42], [1.0, 1.1])}>
      <path d="M540,1180 L250,820 M540,1180 L830,820" stroke="#fff" strokeWidth={14} strokeDasharray="30 20" strokeLinecap="round" opacity={pop(f, 8)} />
      <circle cx={250} cy={760} r={110} fill={AZULB} {...P} opacity={pop(f, 10)} />
      <circle cx={830} cy={760} r={110} fill={ROSA} {...P} opacity={pop(f, 12)} />
      <Pregunta x={250} y={760} s={0.6 * pop(f, 14)} c="#fff" />
      <Pregunta x={830} y={760} s={0.6 * pop(f, 16)} c="#fff" />
      <Embrion x={540} y={1300} s={1.1} ojos="susto" r={Math.sin(f / 6) * 6} />
    </Info>
  );
};

const P5: React.FC = () => { // si eres niño o niña.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffd0a0', '#5a2a10']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 57], [1.05, 1.0])}>
        <Sala>
          <path d="M60,700 Q540,780 1020,700" fill="none" stroke="#8a5428" strokeWidth={8} />
          <Mameluco x={330} y={900} s={1.1 * pop(f, 0)} c={AZULB} r={Math.sin(f / 8) * 6} />
          <Mameluco x={750} y={900} s={1.1 * pop(f, 10)} c={ROSA} r={-Math.sin(f / 8) * 6} />
          <Barbudo x={300} y={1460} s={0.6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -1] }} brazoI={abajoI} brazoD={{ e: [200, 0], m: [180, -180], mano: 'señala' }} />
          <Persona r={SOFI} x={780} y={1460} s={0.6} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, -1] }} brazoI={{ e: [-200, 0], m: [-180, -180], mano: 'señala' }} brazoD={abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // En las primeras semanas,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#5a1a08']} tarjeta={false} s={ip(f, [0, 46], [1.0, 1.08])}>
      <CalendarioPared x={540} y={1000} s={1.5 * pop(f, 0)} hojas={1} cara mira={Math.sin(f / 10)} />
      <Embrion x={820} y={1420} s={0.6} />
    </Info>
  );
};

const P7: React.FC = () => { // todos los embriones usan el mismo plano,
  const f = useCurrentFrame();
  return (
    <Info c={['#5ab0ff', '#0a1a4a']} tarjeta={false} cx={ip(f, [0, 70], [540, 560])} s={ip(f, [0, 70], [1.0, 1.08])}>
      <PlanoAzul x={540} y={960} s={0.62} t={ip(f, [0, 30], [0, 1])} />
      <Embrion x={280} y={1490} s={0.75} acc="gorra" />
      <Embrion x={800} y={1490} s={0.75} acc="moño" />
      <path d="M320,1330 Q360,1250 420,1220 M760,1330 Q720,1250 660,1220" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 14" opacity={pop(f, 20)} />
      <Palomita x={280} y={1240} s={pop(f, 40)} /><Palomita x={800} y={1240} s={pop(f, 44)} />
    </Info>
  );
};

const P8: React.FC = () => { // con dos líneas de leche en el pecho.
  const f = useCurrentFrame();
  return (
    <Info c={['#ffc060', '#5a2a00']} tarjeta={false} s={ip(f, [0, 66], [1.0, 1.1])} cy={ip(f, [0, 66], [1080, 1050])}>
      <SiluetaEmbrion x={540} y={1130} s={1.15} lineas={ip(f, [4, 40], [0, 1])} />
      <Callout x={540 + 140} y={1130 + 80} tx={560} ty={1660} t="Línea de leche" o={pop(f, 30)} s={1.2} />
      <Paso x={180} y={700} n={2} s={1.0 * pop(f, 36)} c="#ff9a3c" />
    </Info>
  );
};

const P9: React.FC = () => { // Los pezones aparecen
  const f = useCurrentFrame();
  const z = ip(f, [0, 20], [1.0, 1.25]);
  return (
    <Info c={['#ff9ab8', '#4a0a2a']} tarjeta={false} cy={ip(f, [0, 20], [1080, 1070])} s={z}>
      <SiluetaEmbrion x={540} y={1130} s={1.15} lineas={1} pz={pop(f, 14)} brillo={1} />
      <Impacto x={540 - 105 * 1.15} y={1130 - 20 * 1.15} t={(f - 14) / 12} r={80} c="#ffd23f" />
      <Impacto x={540 + 105 * 1.15} y={1130 - 20 * 1.15} t={(f - 14) / 12} r={80} c="#ffd23f" />
    </Info>
  );
};

const P10: React.FC = () => { // entre la cuarta y la sexta semana.
  const f = useCurrentFrame();
  return (
    <Info c={['#8ad0ff', '#0a2a4a']} tarjeta={false}>
      <LineaSemanas x={540} y={1300} s={1.0} franja={ip(f, [6, 30], [0, 1])} cursor={ip(f, [0, 60], [3, 5])} />
      <SiluetaEmbrion x={540} y={880} s={0.55} lineas={1} pz={1} />
      <Callout x={640} y={1300} tx={680} ty={1580} t="Semanas 4 a 6" o={pop(f, 24)} s={1.1} />
    </Info>
  );
};

const P11: React.FC = () => { // El interruptor que vuelve niño al embrión,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a4a6a', '#0a0e1e']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 74], [1.0, 1.12])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#2a3450" />
        {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={-60 + i * 200} y={560} width={140} height={90} rx={10} fill="#3a4a6a" {...P} strokeWidth={4} /><circle cx={-20 + i * 200} cy={605} r={14} fill={i % 2 ? '#3fb85a' : '#ff5a5a'} opacity={0.5 + 0.5 * Math.sin(f / 4 + i)} /></g>)}
        <rect x={-400} y={1500} width={1880} height={800} fill="#1a2238" {...P} />
        <Interruptor x={400} y={1150} s={1.15 * pop(f, 0)} on={0} />
        <Embrion x={800} y={1380} s={0.7} acc="no" ojos="feliz" />
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // un gen del cromosoma masculino,
  const f = useCurrentFrame();
  return (
    <Info c={['#5ab0ff', '#0a1a4a']} tarjeta={false} s={ip(f, [0, 55], [1.0, 1.1])}>
      <CromoY x={540} y={1100} s={1.1 * pop(f, 0)} brillo={ip(f, [16, 30], [0, 1])} />
      <Callout x={540 + 40} y={1100 + 180 * 1.1} tx={800} ty={1540} t="Gen" o={pop(f, 24)} s={1.3} />
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={200 + rnd(i) * 680} cy={700 + rnd(i + 4) * 900} r={10} fill="#fff" opacity={0.3} />)}
    </Info>
  );
};

const P13: React.FC = () => { // se enciende hasta la séptima.
  const f = useCurrentFrame();
  const on = f > 26 ? 1 : 0;
  return (
    <Info c={on ? ['#ffe27a', '#5a3a00'] : ['#8a9ab8', '#1a2238']} tarjeta={false}>
      <Interruptor x={300} y={950} s={0.85} on={ip(f, [20, 28], [0, 1])} />
      <LineaSemanas x={540} y={1460} s={1.0} franja={1} marca7={pop(f, 30)} cursor={ip(f, [0, 30], [5, 6])} />
      <Embrion x={780} y={900} s={0.75} acc={on ? 'gorra' : 'no'} ojos={on ? 'feliz' : 'sueño'} puntos={1} />
      {on > 0 && <Impacto x={300} y={1020} t={(f - 26) / 12} r={200} c="#fff" />}
    </Info>
  );
};

const P14: React.FC = () => { // Para entonces,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#4a1a08']} tarjeta={false} s={ip(f, [0, 26], [1.1, 1.0])}>
      <Reloj x={540} y={1050} r={300} hora={ip(f, [0, 26], [2, 4.5])} cara ojos="normal" />
    </Info>
  );
};

const P15: React.FC = () => { // los pezones ya estaban puestos.
  const f = useCurrentFrame();
  const baja = Math.max(0, Math.sin(Math.min(1, f / 18) * Math.PI));
  return (
    <Info c={['#ff9ab8', '#4a0a2a']} tarjeta={false} s={ip(f, [0, 62], [1.0, 1.06])}>
      <SiluetaEmbrion x={540} y={1180} s={0.95} lineas={0.3} pz={f > 12 ? 1 : 0} />
      <BrazoRobot x={540 - 100} y={520 + baja * 0} baja={baja * 1.6} />
      <Palomita x={860} y={760} s={1.6 * pop(f, 24)} />
    </Info>
  );
};

const P16: React.FC = () => { // Y como no estorban,
  const f = useCurrentFrame();
  const sube = Math.sin(f / 5) * 0.5 + 0.5;
  return (
    <Stage colores={['#6a4a8a', '#140a24']} bokeh={false}>
      <Cam cx={540} cy={1080} s={1.05}>
        <Gimnasio>
          <Barbudo x={540} y={1280} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', sudor: 1 }}
            brazoI={{ e: [-240, 20 - sube * 60], m: [-250, -150 - sube * 120], mano: 'puño' }} brazoD={{ e: [240, 20 - sube * 60], m: [250, -150 - sube * 120], mano: 'puño' }} />
          <Mancuerna x={540 - 250 * 0.85} y={1280 + (-150 - sube * 120) * 0.85} s={0.7} r={90} />
          <Mancuerna x={540 + 250 * 0.85} y={1280 + (-150 - sube * 120) * 0.85} s={0.7} r={90} />
        </Gimnasio>
      </Cam>
      <Palomita x={880} y={620} s={1.4 * pop(f, 10)} />
    </Stage>
  );
};

const P17: React.FC = () => { // la evolución nunca se molestó en quitarlos.
  const f = useCurrentFrame();
  const gx = ip(f, [0, 30], [800, 640]), gy = ip(f, [0, 30], [700, 860]);
  const duerme = f > 50;
  return (
    <Info c={['#5ab0ff', '#0a1a4a']} tarjeta={false} s={ip(f, [0, 80], [1.0, 1.08])}>
      <PlanoAzul x={480} y={1180} s={0.72} />
      <g transform={`translate(${duerme ? ip(f, [50, 75], [0, 260]) : 0},${duerme ? ip(f, [50, 75], [0, 520]) : 0})`}>
        <Goma x={gx} y={gy} s={1.1} r={duerme ? 20 : -15} sueno={duerme} />
      </g>
      {duerme && <g opacity={pop(f, 60)}>
        {[0, 1, 2].map((k) => <text key={k} x={760 + k * 40} y={1300 - k * 60 - ((f * 1.5) % 30)} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={50 + k * 12} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">z</text>)}
      </g>}
      <Tache x={200} y={700} s={1.3 * pop(f, 70)} />
    </Info>
  );
};

const P18: React.FC = () => { // Ojo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 22], [540, 360])} cy={ip(f, [0, 22], [1080, 920])} s={ip(f, [0, 22], [1.0, 1.5])}>
        <Consultorio>
          <Persona r={LUPE} x={360} y={1260} s={0.9} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.5, -0.3] }} brazoI={abajoI} brazoD={{ e: [200, -40], m: [140, -280], mano: 'señala' }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // debajo hay tejido mamario de verdad.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab8', '#3a0a20']} tarjeta={false} s={ip(f, [0, 76], [1.25, 1.0])} cy={ip(f, [0, 76], [900, 1080])}>
      <CortePecho x={540} y={1130} s={1.0} resalta={ip(f, [20, 40], [0, 1])} />
      <Callout x={540} y={1130 - 345} tx={760} ty={650} t="Piel" o={pop(f, 6)} s={1.15} />
      <Callout x={540 - 60} y={1130 - 80} tx={560} ty={1610} t="Tejido mamario" o={pop(f, 22)} s={1.0} />
      <Callout x={540 - 300} y={1130 + 180} tx={340} ty={1700} t="Músculo" o={pop(f, 40)} s={1.15} />
    </Info>
  );
};

const P20: React.FC = () => { // Los hombres también pueden tener cáncer de mama,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 72], [1.0, 1.08])}>
        <Consultorio>
          <Persona r={LUPE} x={300} y={1280} s={0.85} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 40], m: [300, -60], mano: 'abierta' }} />
          <Barbudo x={790} y={1320} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [-1, 0] }} brazoI={{ e: [-200, 120], m: [-60, 40], mano: 'abierta' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <g transform={`translate(0,0)`}><Lazo x={560} y={720} s={0.9 * pop(f, 8)} ojos="normal" /></g>
    </Stage>
  );
};

const P21: React.FC = () => { // así que si notas una bolita,
  const f = useCurrentFrame();
  const z = ip(f, [16, 36], [1.0, 1.5]);
  const bx = 540, by = 1300, s = 0.9;
  return (
    <Stage colores={['#8ad0e8', '#0a2a3a']} bokeh={false}>
      <Cam cx={ip(f, [16, 36], [540, bx + 40 * s])} cy={ip(f, [16, 36], [1080, by - 20])} s={z}>
        <Sala>
          <Barbudo x={bx} y={by} s={s} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.5, 1] }} brazoI={{ e: [-160, 200], m: [70, 110], mano: 'abierta' }} brazoD={abajoD} />
        </Sala>
      </Cam>
      <g transform={`translate(${820},${640}) scale(${pop(f, 30)})`}>
        <circle r={120} fill="#fffaf0" {...P} />
        <circle r={36} fill="#b06aa0" {...P} strokeWidth={5} />
        <circle r={60 + Math.sin(f / 4) * 6} fill="none" stroke="#ffd23f" strokeWidth={8} />
        <rect x={80} y={70} width={40} height={130} rx={18} fill="#8a5428" {...P} transform="rotate(-40,80,70)" />
      </g>
    </Stage>
  );
};

const P22: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 40], [1.1, 1.0])}>
        <Consultorio>
          <Persona r={LUPE} x={320} y={1280} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [230, 80], m: [400, 40], mano: 'abierta' }} />
          <Esteto x={320} y={1300} s={0.85} tx={320 + 400 * 0.85 + 20} ty={1280 + 40 * 0.85} />
          <Barbudo x={780} y={1320} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      <Palomita x={880} y={640} s={1.4 * pop(f, 12)} />
    </Stage>
  );
};

const P23: React.FC = () => { // En resumen:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e89ab8', '#3a0e20']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 29], [1.0, 1.06])}>
        <Sala>
          <Sillon x={540} y={1260} w={900} />
          <Barbudo x={380} y={1240} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={SOFI} x={720} y={1240} s={0.75} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-180, 20], m: [-120, -220], mano: 'señala' }} brazoD={abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // son el modelo de fábrica
  const f = useCurrentFrame();
  const paso = (f * 4) % 300;
  return (
    <Stage colores={['#6a7aa8', '#101828']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 40], [1.0, 1.1])}>
        <Fabrica banda={1380}>
          {[-1, 0, 1, 2, 3].map((k) => {
            const mx = -60 + k * 300 + paso;
            return <Maniqui key={k} x={mx} y={1080} s={0.95} pz={mx > 440 ? 1 : 0} />;
          })}
          <BrazoRobot x={480} y={480} baja={Math.max(0, Math.sin((paso / 300) * Math.PI * 2)) * 2.2} />
        </Fabrica>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // que nadie quiso actualizar.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5ab0ff', '#0a1a3a']} bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.0, 1.05])}>
        <Sala>
          <Pantalla x={540} y={820} s={0.95} v={ip(f, [0, 30], [0.6, 0.99])} />
          <Barbudo x={330} y={1440} s={0.7} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [1, -1] }} brazoI={{ e: [-220, -20], m: [-300, -160], mano: 'abierta' }} brazoD={{ e: [220, -20], m: [300, -160], mano: 'abierta' }} />
          <Persona r={SOFI} x={780} y={1440} s={0.7} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0], parpado: 0.3 }} brazoI={{ e: [-200, 120], m: [-60, 140], mano: 'puño' }} brazoD={abajoD} />
        </Sala>
      </Cam>
      <Cifra x={540} y={640} texto="99%" s={0.55 * pop(f, 20)} />
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [41, P2, 'zoom'], [122, P3, 'barrido'], [177, P4, 'iris'], [219, P5, 'barrido'], [276, P6, 'destello'],
  [322, P7, 'zoom'], [393, P8, 'empuje'], [459, P9, 'zoom'], [494, P10, 'barrido'], [564, P11, 'iris'], [638, P12, 'zoom'],
  [693, P13, 'destello'], [752, P14, 'fundido'], [778, P15, 'zoom'], [840, P16, 'barrido'], [875, P17, 'iris'], [956, P18, 'destello'],
  [978, P19, 'zoom'], [1054, P20, 'barrido'], [1126, P21, 'empuje'], [1176, P22, 'barrido'], [1215, P23, 'fundido'], [1244, P24, 'zoom'],
  [1284, P25, 'destello'],
];
const CLAVES = ['pezones', 'antes', 'plano,', 'leche', 'sexta', 'interruptor', 'séptima.', 'evolución', 'mamario', 'cáncer', 'médico.', 'fábrica'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
