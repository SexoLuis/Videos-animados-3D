/**
 * ¿Por qué te pica… ahí? Y no es lo que crees (2026-12-12, guion y pedido del usuario) — 52,6 s + remate
 * Protagonista: Sofi (en bata, en el baño). Secundarias: la Dra. Lupe y Doña Rosa (cameo de «remedios de la abuela»).
 * Fuentes: NHS (cuidado de la piel vulvar), Asociación Británica de Dermatólogos, AAFP, NAMS (ver fuentes.md).
 * Nada explícito: la comezón se muestra con rayitas de zigzag en la cadera, la piel como corte de capas y los culpables
 * (jabón floral, toallitas, detergente) como villanos caricatura.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Bacteria, BurbujaSueno } from '../../lib/Utileria';
import { Consultorio, OllaPonche, Sala } from '../../lib/Invierno';
import { Bano, Balanza, Bacilo, Gardnerella, Lupa, Parque } from '../../lib/Escenas2';
import { Cocina } from '../../lib/Lugares';
import tiempos from './tiempos.json';

export const TOTAL = 1631;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI: Rasgos = { ...REPARTO.pareja, peinado: 'chongo', ropa: 'albornoz', color: '#f7b8d2', colorS: '#e091b3', color2: '#fde3ee', manga: 'larga' };
const LUPE = REPARTO.doctora, ROSA = REPARTO.abuela;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
type Ojos = 'normal' | 'feliz' | 'sueño' | 'cerrados' | 'susto' | 'enojo';

// ---------- utilería propia ----------
const Flor: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = '#ff9ab0', r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-18} rx={12} ry={18} fill={c} stroke={INK} strokeWidth={3} transform={`rotate(${a})`} />)}
    <circle r={10} fill="#ffd23f" stroke={INK} strokeWidth={3} />
  </g>
);

const CaraVillano: React.FC<{ y?: number; malo?: number; ojos?: Ojos }> = ({ y = 0, malo = 1, ojos = 'normal' }) => (
  <g transform={`translate(0,${y})`}>
    {[-22, 22].map((ex, i) => (
      <g key={ex}>
        {ojos === 'feliz'
          ? <path d={`M${ex - 12},4 Q${ex},-8 ${ex + 12},4`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          : <g><circle cx={ex} cy={0} r={13} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex + (i ? -3 : 3)} cy={2} r={6} fill={INK} /></g>}
        {malo > 0 && <path d={`M${ex - 16},${-16 - (i ? 0 : 8) * malo} L${ex + 16},${-16 - (i ? 8 : 0) * malo}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />}
      </g>
    ))}
    <path d={malo > 0 ? 'M-20,26 Q0,40 22,22' : 'M-18,24 Q0,38 18,24'} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** El villano: jabón rosa con flores */
const Jabon: React.FC<{ x: number; y: number; s?: number; r?: number; malo?: number; ojos?: Ojos; disfraz?: number; burbujas?: boolean }> =
  ({ x, y, s = 1, r = 0, malo = 1, ojos = 'normal', disfraz = 0, burbujas = true }) => {
    const f = useCurrentFrame();
    return (
      <g transform={`translate(${x},${y + Math.sin(f / 7) * 6}) rotate(${r}) scale(${s})`}>
        {burbujas && Array.from({ length: 6 }).map((_, i) => {
          const p = ((f / 40 + i / 6) % 1);
          return <circle key={i} cx={-90 + i * 36 + Math.sin(f / 8 + i) * 10} cy={-80 - p * 160} r={8 + rnd(i) * 10} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={3} opacity={1 - p} />;
        })}
        <rect x={-110} y={-70} width={220} height={140} rx={50} fill="#ff9ab0" {...P} />
        <rect x={-90} y={-56} width={120} height={22} rx={11} fill="#fff" opacity={0.45} />
        <path d="M60,-60 Q110,-40 104,40" fill="none" stroke="#e07090" strokeWidth={14} strokeLinecap="round" />
        <Flor x={-62} y={26} s={0.55} c="#fff6a0" /><Flor x={66} y={-20} s={0.45} c="#c8a0ff" />
        <CaraVillano y={-4} malo={malo} ojos={ojos} />
        {disfraz > 0 && (
          <g opacity={disfraz}>
            {/* sombrero de flores y bigote falso */}
            <path d="M-120,-60 Q0,-110 120,-60 L90,-70 Q0,-170 -90,-70 Z" fill="#7ed957" {...P} strokeWidth={5} />
            {[-60, -20, 25, 65].map((fx, i) => <Flor key={i} x={fx} y={-108 + Math.abs(fx) * 0.2} s={0.6} c={['#ff5a7a', '#ffd23f', '#ff9ab0', '#c8a0ff'][i]} />)}
            <path d="M-40,18 Q-20,6 0,16 Q20,6 40,18 Q20,30 0,24 Q-20,30 -40,18 Z" fill="#3a2a1e" stroke={INK} strokeWidth={3} />
          </g>
        )}
      </g>
    );
  };

/** Paquete de toallitas húmedas con carita */
const Toallitas: React.FC<{ x: number; y: number; s?: number; malo?: number }> = ({ x, y, s = 1, malo = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-110} y={-80} width={220} height={160} rx={30} fill="#9ad8f0" {...P} />
      <rect x={-60} y={-80} width={120} height={36} rx={14} fill="#6ab8d8" stroke={INK} strokeWidth={5} />
      <path d={`M-30,-80 Q${Math.sin(f / 6) * 10},${-150} 30,-80`} fill="#fff" stroke={INK} strokeWidth={4} />
      <Flor x={70} y={40} s={0.4} c="#ff9ab0" />
      <CaraVillano y={6} malo={malo} />
    </g>
  );
};

/** Botella de detergente con carita */
const Detergente: React.FC<{ x: number; y: number; s?: number; malo?: number }> = ({ x, y, s = 1, malo = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-90,-90 L90,-90 Q110,-90 110,-60 L110,110 Q110,130 90,130 L-90,130 Q-110,130 -110,110 L-110,-60 Q-110,-90 -90,-90 Z" fill="#ff7a3c" {...P} />
    <rect x={-40} y={-140} width={80} height={54} rx={10} fill="#3f7fe0" {...P} />
    <path d="M40,-80 Q110,-80 100,10" fill="none" stroke={INK} strokeWidth={16} />
    <rect x={-80} y={-30} width={160} height={110} rx={16} fill="#fff6a0" stroke={INK} strokeWidth={4} />
    <path d="M-60,40 l20,-30 l20,30 l20,-30 l20,30" fill="none" stroke="#ff3a4a" strokeWidth={5} />
    <CaraVillano y={-56} malo={malo} />
  </g>
);

/** Corte de piel (capas) — grosor y enrojecimiento ajustables */
const PielCorte: React.FC<{ x: number; y: number; w?: number; grosor?: number; rojo?: number; brillo?: number }> = ({ x, y, w = 760, grosor = 1, rojo = 0, brillo = 0 }) => {
  const f = useCurrentFrame();
  const h = 70 * grosor;
  const capas = ['#f5c8a8', '#eeb898', '#e8a888', '#f0d0b8'];
  const mezcla = (c: string) => {
    const t = rojo * 0.6, A = parseInt(c.slice(1), 16), B = 0xff4a4a;
    const ch = (sh: number) => Math.round(((A >> sh) & 255) * (1 - t) + ((B >> sh) & 255) * t);
    return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
  };
  return (
    <g transform={`translate(${x},${y})`}>
      {capas.map((c, i) => (
        <path key={i} d={`M${-w / 2},${i * h} ${Array.from({ length: 9 }).map((_, k) => `Q${-w / 2 + (k + 0.5) * w / 9},${i * h - 14 + Math.sin(k + i + f / 20) * 6} ${-w / 2 + (k + 1) * w / 9},${i * h}`).join(' ')} L${w / 2},${(i + 1) * h} L${-w / 2},${(i + 1) * h} Z`}
          fill={mezcla(c)} stroke={INK} strokeWidth={4} />
      ))}
      {Array.from({ length: 8 }).map((_, k) => <ellipse key={k} cx={-w / 2 + 50 + k * (w - 100) / 7} cy={h * 1.5 + (k % 2) * 30} rx={20} ry={12} fill="#f8e0d0" stroke={INK} strokeWidth={3} opacity={0.8} />)}
      {brillo > 0 && Array.from({ length: 5 }).map((_, k) => <path key={k} transform={`translate(${-w / 2 + 80 + k * 150},${-30 - Math.abs(Math.sin(f / 6 + k)) * 20}) scale(${0.5 * brillo})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff6a0" stroke={INK} strokeWidth={4} />)}
      {rojo > 0.3 && Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M${-w / 2 + 70 + k * 120},${-10 - 20 * Math.abs(Math.sin(f / 4 + k))} l14,-24 l14,24 l14,-24`} fill="none" stroke="#ff3a4a" strokeWidth={7} strokeLinecap="round" opacity={rojo} />)}
    </g>
  );
};

/** Rayitas de comezón (zigzags que vibran) */
const Comezon: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[[-60, -20, -30], [0, -50, 0], [60, -20, 30]].map(([dx, dy, a], i) => (
        <path key={i} transform={`translate(${dx + Math.sin(f * 1.7 + i) * 4},${dy}) rotate(${a})`} d="M0,0 l10,-16 l10,16 l10,-16 l10,16" fill="none" stroke="#ff3a4a" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </g>
  );
};

/** Fogata con leños */
const Fogata: React.FC<{ x: number; y: number; s?: number; fuerza?: number }> = ({ x, y, s = 1, fuerza = 1 }) => {
  const f = useCurrentFrame();
  const k = 0.7 + 0.5 * fuerza;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-80} r={160 * k} fill="#ffb04a" opacity={0.18} />
      {[[-80, 20], [80, 20]].map(([lx, r], i) => <rect key={i} x={-110} y={-18} width={220} height={36} rx={18} fill="#8a5a3a" {...P} transform={`translate(${lx * 0.3},10) rotate(${i ? -r : r})`} />)}
      <path d={`M-70,0 Q-90,${-120 * k} -20,${-200 * k + Math.sin(f / 3) * 12} Q-10,${-120 * k} 10,${-150 * k} Q40,${-230 * k + Math.sin(f / 4) * 14} 70,${-90 * k} Q90,-40 70,0 Z`} fill="#ff5a2a" {...P} />
      <path d={`M-36,0 Q-46,${-80 * k} 0,${-130 * k + Math.sin(f / 3) * 8} Q36,${-80 * k} 36,0 Z`} fill="#ffd23f" />
    </g>
  );
};

const Leño: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r})`}>
    <rect x={-70} y={-20} width={140} height={40} rx={20} fill="#a8703a" {...P} strokeWidth={5} />
    <ellipse cx={70} cy={0} rx={14} ry={20} fill="#e0b880" stroke={INK} strokeWidth={4} />
  </g>
);

/** Rascador (mano de madera) */
const Rascador: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-10} y={-160} width={20} height={240} rx={10} fill="#c89060" {...P} strokeWidth={5} />
    <path d="M-34,-160 Q-40,-210 -20,-214 L-18,-190 M-12,-190 L-10,-222 M0,-190 L2,-224 M12,-190 L14,-220 M22,-186 L30,-210" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M-30,-150 Q0,-200 34,-150 Z" fill="#c89060" {...P} strokeWidth={5} />
  </g>
);

const Icono: React.FC<{ x: number; y: number; t: 'fuego' | 'olor' | 'gota'; s?: number }> = ({ x, y, t, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={78} fill="#fff" {...P} />
      {t === 'fuego' && <path d="M-30,40 Q-50,-10 -6,-56 Q0,-20 16,-30 Q50,0 30,40 Z" fill="#ff5a2a" stroke={INK} strokeWidth={5} />}
      {t === 'olor' && [-26, 0, 26].map((dx, i) => <path key={i} d={`M${dx},44 q-16,-20 0,-40 q16,-20 0,-44`} fill="none" stroke="#7a9a3a" strokeWidth={9} strokeLinecap="round" transform={`translate(0,${Math.sin(f / 5 + i) * 4})`} />)}
      {t === 'gota' && <path d="M0,-52 Q36,0 36,18 A36,36 0 0 1 -36,18 Q-36,0 0,-52 Z" fill="#e8f0b0" stroke={INK} strokeWidth={5} />}
    </g>
  );
};

/** Bocadillo de comentario (sin texto: tres puntitos o corazón) */
const Bocadillo: React.FC<{ x: number; y: number; s?: number; c?: string; corazon?: boolean }> = ({ x, y, s = 1, c = '#fff', corazon }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-100,-60 Q-100,-90 -70,-90 L70,-90 Q100,-90 100,-60 L100,20 Q100,50 70,50 L-20,50 L-50,90 L-46,50 L-70,50 Q-100,50 -100,20 Z" fill={c} {...P} />
    {corazon
      ? <path d="M0,20 C-40,-8 -30,-50 0,-30 C30,-50 40,-8 0,20 Z" fill="#ff5a7a" stroke={INK} strokeWidth={4} />
      : [-40, 0, 40].map((dx) => <circle key={dx} cx={dx} cy={-20} r={12} fill={INK} />)}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Te pica ahí abajo y ya estás pensando lo peor?
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 20, 92], [540, 540, 560])} cy={ip(f, [0, 20, 92], [1000, 1080, 1060])} s={ip(f, [0, 20, 92], [1.6, 1.08, 1.14])}>
        <Bano lavaboY={1460}>
          <g transform={`translate(${sx},${sy})`}>
            <Persona r={SOFI} x={420} y={1290} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.4], sudor: 1 }}
              brazoI={abajoI} brazoD={{ e: [250, 220], m: [210, 330], mano: 'abierta', rot: Math.sin(f * 1.2) * 25 }} />
          </g>
          <Comezon x={640} y={1600} s={1.1} />
          <BurbujaSueno x={830} y={770} s={0.8 * pop(f, 30)} desdeX={600} desdeY={1020} o={pop(f, 30)}>
            <Bacteria x={0} y={0} s={1.2} c="#7ed957" ojos="enojo" boca="grande" />
          </BurbujaSueno>
        </Bano>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Respira: a veces la culpable no es una infección,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 113], [1.05, 1.15])}>
        <Consultorio piso={1600}>
          <Persona r={LUPE} x={700} y={1360} s={0.8} cabeza={{ boca: f < 40 ? 'o' : 'plana', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-230, 40], m: f > 40 ? [-300, -80 + Math.sin(f / 3) * 30] as [number, number] : [-200, -120], mano: 'abierta' }} brazoD={abajoD} />
          {f < 40 && [0, 1, 2].map((i) => <circle key={i} cx={560 - i * 40} cy={1100 - ((f * 3 + i * 30) % 100)} r={14} fill="#bfe3f5" stroke={INK} strokeWidth={3} opacity={0.7} />)}
          <g opacity={pop(f, 40)}><Gardnerella x={260} y={1300} s={1.1} halo ojos="feliz" boca="sonrisa" /></g>
          {f > 60 && <path d="M150,1180 L370,1420 M370,1180 L150,1420" stroke="#ff3a4a" strokeWidth={22} strokeLinecap="round" opacity={0.85 * pop(f, 60)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // es tu jabón con olor a flores.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 59], [1100, 1060])} s={ip(f, [0, 10, 59], [1.6, 1.15, 1.2])}>
        <Bano lavaboY={1460}>
          {Array.from({ length: 10 }).map((_, i) => <Flor key={i} x={200 + rnd(i) * 680} y={800 + rnd(i + 5) * 500 - ((f * 2 + i * 30) % 120)} s={0.6 + rnd(i + 2) * 0.4} c={['#ff9ab0', '#fff6a0', '#c8a0ff'][i % 3]} r={f * 2 + i * 40} />)}
          <Jabon x={540} y={1250} s={1.5 * pop(f, 0)} malo={ip(f, [10, 30], [0, 1])} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Sí, ese que huele riquísimo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 75], [520, 560])} cy={1060} s={ip(f, [0, 75], [1.1, 1.22])}>
        <Bano lavaboY={1460}>
          <Persona r={SOFI} x={460} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.6, rubor: 1 }}
            brazoI={abajoI} brazoD={{ e: [220, 60], m: [150, -40], mano: 'abierta' }} />
          <Jabon x={640} y={1060} s={0.45} malo={0} ojos="feliz" burbujas={false} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${600 - i * 30},${1000 - i * 20} q-30,-30 0,-60 q30,-30 0,-60`} fill="none" stroke="#ff9ab0" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(f / 5 + i)} />)}
          {f > 20 && [0, 1, 2].map((i) => <Flor key={i} x={330 + i * 70} y={820 - i * 30 - (f % 40)} s={0.5} c="#ff9ab0" />)}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // La piel de esa zona es de las más delicadas del cuerpo,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 93], [1060, 1100])} s={ip(f, [0, 93], [1.0, 1.1])}>
        <Sala piso={1640}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#1a1020" opacity={0.6} />
          <PielCorte x={540} y={900} w={800} grosor={1.6} />
          <PielCorte x={540} y={1380} w={800} grosor={0.55 * pop(f, 25)} brillo={pop(f, 30)} />
          {/* pluma: lo delicado */}
          <g transform={`translate(${880 + Math.sin(f / 10) * 30},${1300 + Math.sin(f / 7) * 20}) rotate(${-30 + Math.sin(f / 9) * 15})`} opacity={pop(f, 40)}>
            <path d="M0,0 Q40,-80 10,-170 Q-30,-80 0,0 Z" fill="#fff" {...P} strokeWidth={4} />
            <line x1={0} y1={20} x2={10} y2={-160} stroke={INK} strokeWidth={4} />
          </g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y entre jabones perfumados, toallitas húmedas y detergente fuerte en la ropa interior,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 151], [1080, 1120])} s={ip(f, [0, 151], [1.0, 1.08])}>
        <Bano lavaboY={1460}>
          {/* tendedero con ropa interior (simple, sin detalle) */}
          <line x1={-100} y1={1000} x2={1180} y2={1000} stroke={INK} strokeWidth={6} />
          {[180, 540, 900].map((cx, i) => (
            <g key={i} transform={`translate(${cx},1000) rotate(${Math.sin(f / 10 + i) * 4})`}>
              <path d="M-60,0 L60,0 L50,60 Q0,80 -50,60 Z" fill={['#ffd0e0', '#bfe3f5', '#fff6a0'][i]} stroke={INK} strokeWidth={5} />
              <rect x={-8} y={-16} width={16} height={26} rx={4} fill="#c89060" stroke={INK} strokeWidth={3} />
            </g>
          ))}
          <Jabon x={200} y={1300} s={0.85 * pop(f, 10)} />
          <Toallitas x={540} y={1310} s={0.85 * pop(f, 48)} />
          <Detergente x={880} y={1290} s={0.8 * pop(f, 82)} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // la estás irritando sin darte cuenta.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 72], [1.05, 1.18])}>
        <Sala piso={1700}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#2a0810" opacity={0.6} />
          <PielCorte x={540} y={1260} w={820} grosor={0.8} rojo={ip(f, [5, 50], [0, 1])} />
          {/* nube de perfume que cae */}
          {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={200 + i * 95 + Math.sin(f / 6 + i) * 20} cy={820 + ((f * 3 + i * 40) % 380)} r={34 + rnd(i) * 20} fill="#ff9ab0" opacity={0.35} />)}
          <Jabon x={300} y={800} s={0.55} />
          <Toallitas x={780} y={790} s={0.5} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y rascarte es como echarle leña al fuego:
  const f = useCurrentFrame();
  const t = lin(f, [30, 60], [0, 1]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 82], [1.05, 1.12])}>
        <Parque>
          <Persona r={SOFI} x={300} y={1300} s={0.72} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 0.3] }}
            brazoI={abajoI} brazoD={{ e: [240, 230], m: [200, 330 + Math.sin(f * 1.4) * 30], mano: 'abierta' }} />
          <Comezon x={460} y={1560} s={0.8} />
          <Fogata x={800} y={1540} s={1.0} fuerza={0.4 + t * 0.8} />
          {t < 1 && <Leño x={lin(f, [30, 60], [560, 780])} y={1200 + Math.sin(t * Math.PI) * -200 + t * 300} r={t * 200} />}
        </Parque>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // irritas más, pica más, y entras en un círculo del que ni el mejor rascador sale.
  const f = useCurrentFrame();
  const a = f * 2.2;
  const items: [string, number][] = [['comezon', 0], ['mano', 120], ['fuego', 240]];
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 160], [1.0, 1.1])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a1018" />
        <g transform="translate(540,1140)">
          <circle r={300} fill="none" stroke="#ffd23f" strokeWidth={26} strokeDasharray="120 40" transform={`rotate(${a})`} />
          {[0, 120, 240].map((d) => <path key={d} d="M-28,-18 L0,22 L28,-18 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} transform={`rotate(${a + d + 60}) translate(300,0) rotate(0)`} />)}
          {items.map(([k, d], i) => {
            const ang = ((a + d) * Math.PI) / 180;
            const x = Math.cos(ang) * 300, y = Math.sin(ang) * 300;
            return (
              <g key={i} transform={`translate(${x},${y}) scale(${pop(f, i * 10)})`}>
                <circle r={90} fill="#fff" {...P} />
                {k === 'comezon' && <Comezon x={-20} y={30} s={0.9} />}
                {k === 'mano' && <g><circle r={34} fill="#c8885a" stroke={INK} strokeWidth={5} />{[-20, -6, 8, 22].map((fx) => <rect key={fx} x={fx - 7} y={-62 + Math.abs(Math.sin(f / 2)) * 8} width={14} height={34} rx={7} fill="#c8885a" stroke={INK} strokeWidth={4} />)}</g>}
                {k === 'fuego' && <Fogata x={0} y={50} s={0.4} fuerza={1} />}
              </g>
            );
          })}
          {f > 130 && <g transform={`rotate(${f * 6})`}><Rascador x={0} y={60} s={0.9 * pop(f, 130)} /></g>}
        </g>
      </Cam>
    </Stage>
  );
};

const Bacilos: React.FC<{ n?: number; ojos?: Ojos; caen?: number }> = ({ n = 3, ojos = 'feliz', caen = 0 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <Bacilo key={i} x={-60 + i * 60} y={-50 + caen * (200 + i * 80)} s={0.55} rot={-10 + i * 10 + caen * 90} ojos={ojos} boca={ojos === 'feliz' ? 'sonrisa' : 'o'} seed={i} />)}</g>
);

const P10: React.FC = () => { // Esa zona tiene su propio equilibrio y se limpia sola;
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 100], [1080, 1040])} s={ip(f, [0, 100], [1.0, 1.08])}>
        <Sala piso={1700}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#0e2a26" opacity={0.6} />
          <Balanza x={540} y={1040} s={1.15} inclina={Math.sin(f / 15) * 0.08} izq={<Bacilos />} der={<Bacilos />} />
          {f > 50 && Array.from({ length: 6 }).map((_, i) => <path key={i} transform={`translate(${200 + i * 140},${880 + Math.sin(f / 6 + i) * 20}) scale(${0.5 * pop(f, 50 + i * 4)})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff6a0" stroke={INK} strokeWidth={4} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // entre más productos le echas, más la desbalanceas.
  const f = useCurrentFrame();
  const inc = ip(f, [20, 70], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 94], [1.05, 1.0])}>
        <Sala piso={1700}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#1a1020" opacity={0.6} />
          <Balanza x={540} y={1040} s={1.15} inclina={-inc}
            izq={<g><Jabon x={-30} y={-80} s={0.4 * pop(f, 5)} burbujas={false} /><Toallitas x={50} y={-70} s={0.35 * pop(f, 15)} /></g>}
            der={<Bacilos ojos={inc > 0.5 ? 'susto' : 'feliz'} caen={lin(f, [55, 90], [0, 1])} />} />
          <Detergente x={lin(f, [0, 25], [260, 240])} y={lin(f, [0, 25], [500, 720])} s={0.45} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Eso sí: si además hay ardor, mal olor o flujo raro, ahí sí toca revisión,
  const f = useCurrentFrame();
  const revision = f > 116;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 173], [540, 560])} cy={1060} s={ip(f, [0, 173], [1.0, 1.1])}>
        <Consultorio piso={1600}>
          <Icono x={220} y={900} t="fuego" s={0.9 * pop(f, 44)} />
          <Icono x={460} y={860} t="olor" s={0.9 * pop(f, 66)} />
          <Icono x={700} y={900} t="gota" s={0.9 * pop(f, 86)} />
          <Persona r={LUPE} x={540} y={1360} s={0.82} cabeza={{ boca: revision ? 'sonrisa' : 'plana', cejas: 'arriba', mira: [0, -0.6] }}
            brazoI={{ e: [-230, 40], m: [-200, -170], mano: 'señala', rot: -10 }}
            brazoD={revision ? { e: [240, 60], m: [320, -20], mano: 'abierta' } : abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // no remedios de la abuela.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 41], [560, 520])} cy={ip(f, [0, 41], [1080, 1040])} s={ip(f, [0, 41], [1.1, 1.25])}>
        <Cocina>
          <Persona r={ROSA} x={540} y={1320} s={0.85} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [1, 0], sudor: 1 }}
            brazoI={abajoI} brazoD={{ e: [230, 120], m: [250, 20], mano: 'abierta' }} />
          <OllaPonche x={820} y={1460} s={0.8} />
          <path d="M700,1250 L940,1500 M940,1250 L700,1500" stroke="#ff3a4a" strokeWidth={22} strokeLinecap="round" opacity={pop(f, 12)} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Así que antes de culpar a una infección, revisa tu jabón:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 109], [520, 600])} cy={1080} s={ip(f, [0, 109], [1.05, 1.2])}>
        <Bano lavaboY={1460}>
          <Persona r={SOFI} x={380} y={1300} s={0.82} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, 0.2] }}
            brazoI={abajoI} brazoD={{ e: [230, 80], m: [300, 0], mano: 'abierta' }} />
          <Jabon x={760} y={1300} s={0.7} malo={ip(f, [70, 90], [0, 1])} ojos={f < 70 ? 'feliz' : 'normal'} />
          <Lupa x={lin(f, [40, 100], [560, 740])} y={1260 + Math.sin(f / 7) * 20} s={1.1} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // a veces el enemigo viene disfrazado de jardín.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 88], [1100, 1060])} s={ip(f, [0, 88], [1.0, 1.25])}>
        <Parque>
          {Array.from({ length: 12 }).map((_, i) => <Flor key={i} x={60 + i * 90} y={1500 + (i % 2) * 40 + Math.sin(f / 8 + i) * 6} s={0.7} c={['#ff5a7a', '#ffd23f', '#ff9ab0', '#c8a0ff'][i % 4]} />)}
          <Jabon x={540} y={1250} s={1.3} disfraz={pop(f, 8)} malo={1} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // ¿Te ha pasado? Cuéntame en los comentarios.
  const f = useCurrentFrame();
  const guino = f > 40;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40, 128], [1100, 1020, 1000])} s={ip(f, [0, 40, 128], [1.0, 1.25, 1.3])}>
        <Bano lavaboY={1460}>
          <Persona r={SOFI} x={540} y={1300} s={0.88} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'señala', rot: -10 } : abajoD} />
          <Bocadillo x={250} y={940} s={0.7 * pop(f, 20)} />
          <Bocadillo x={840} y={900} s={0.6 * pop(f, 35)} c="#ffe27a" corazon />
        </Bano>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [92, P2, 'barrido'], [205, P3, 'destello'], [264, P4, 'zoom'], [339, P5, 'iris'], [432, P6, 'barrido'],
  [583, P7, 'zoom'], [655, P8, 'barrido'], [737, P9, 'destello'], [898, P10, 'iris'], [998, P11, 'empuje'],
  [1092, P12, 'barrido'], [1265, P13, 'destello'], [1306, P14, 'barrido'], [1415, P15, 'zoom'], [1503, P16, 'destello'],
];
const CLAVES = ['pica', 'infección', 'jabón', 'riquísimo', 'delicadas', 'perfumados', 'irritando', 'leña', 'círculo', 'equilibrio', 'desbalanceas', 'revisión', 'abuela', 'jabón', 'jardín', 'comentarios'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
