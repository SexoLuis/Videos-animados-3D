/**
 * ¿Por qué salen las ojeras? (2026-12-14, guion del usuario; estilo predeterminado: barbudo cartoon v6 + láminas científicas) — 54,1 s + remate
 * Rehecho tras descartar la versión «estilo Instagram». Misma voz (Jarnathan, ElevenLabs).
 * Receta «ilustrativa»: 28 planos de 1-3 s, cada trozo de frase ilustrado, escenarios propios (oficina, recámara, baño con pepinos,
 * parque con polen, consultorio) e infografías a color (piel fina vs gruesa, mapa del rostro, vasos que se transparentan,
 * rueda de sospechosos, melanocito, hundimiento con sombra, alergia, frotar → oscurecer). Protagonista: El Godín (con la Dra. Lupe,
 * Don Chema y Doña Rosa). Fuentes: Cleveland Clinic, Mayo Clinic, StatPearls.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, BurbujaSueno, Cobija, Zzz } from '../../lib/Utileria';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Oficina } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Paso, Palomita, Tache } from '../../lib/Cancer';
import { Etiq } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1676;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora, CHEMA = REPARTO.abuelo, ROSA = REPARTO.abuela;
const GODIN_PIJAMA: Rasgos = { ...GODIN, ropa: 'playera', color: '#5a7ac8', colorS: '#3a5aa8', manga: 'larga', extras: [] };
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const camaI: Br = { e: [-210, 220], m: [-140, 300] };
const camaD: Br = { e: [210, 220], m: [140, 300] };
const tallarI: Br = { e: [-170, 120], m: [-60, -230], mano: 'puño' };
const tallarD: Br = { e: [170, 120], m: [60, -230], mano: 'puño' };
const PIEL = '#f1b38a';

// ======================= utilería =======================
/** Corte de piel caricatura: superficie con grosor variable (fino a la izq.), vasos morados debajo y grasa */
const CorteOjera: React.FC<{ y0?: number; fino?: number; trans?: number; hueco?: number; sombra?: number; hinchado?: number; melanina?: number; irrita?: number; caras?: boolean }> =
  ({ y0 = 900, fino = 1, trans = 0, hueco = 0, sombra = 0, hinchado = 0, melanina = 0, irrita = 0, caras = true }) => {
    const f = useCurrentFrame();
    const sup = (x: number) => y0 + 14 * Math.sin(x / 130) + hueco * 120 * Math.exp(-(((x - 420) / 150) ** 2));
    const gro = (x: number) => 40 + (1 - fino) * 120 + fino * 160 * Math.min(1, Math.max(0, (x - 400) / 500));
    const pts = (fn: (x: number) => number) => Array.from({ length: 57 }).map((_, i) => { const x = -200 + i * 26; return `${x},${fn(x).toFixed(1)}`; }).join(' L');
    const dSup = 'M' + pts(sup), dBase = pts((x) => sup(x) + gro(x));
    const vena = (k: number) => 'M' + pts((x) => sup(x) + gro(x) + 34 + k * 46 + 10 * Math.sin(x / 70 + k));
    return (
      <g>
        <rect x={-300} y={y0 - 60} width={1700} height={1300} fill="#5a1e26" />
        {/* grasa */}
        {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={-150 + (i % 12) * 115 + (Math.floor(i / 12) % 2) * 55} cy={y0 + 330 + Math.floor(i / 12) * 95} r={52} fill="#f2cf72" stroke="#c8963a" strokeWidth={5} />)}
        {/* músculo */}
        <path d={`${dSup} L1300,${y0 + 360} L-200,${y0 + 360} Z`} fill="#b4474a" />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={'M' + pts((x) => sup(x) + gro(x) + 20 + i * 14)} fill="none" stroke="#ffb0a8" strokeWidth={3} opacity={0.35} />)}
        {/* vasos morados */}
        {[0, 1, 2].map((k) => <g key={k}><path d={vena(k)} fill="none" stroke={INK} strokeWidth={30 + hinchado * 22} strokeLinecap="round" /><path d={vena(k)} fill="none" stroke={k === 1 ? '#5a4ab8' : '#7a3a9a'} strokeWidth={22 + hinchado * 22} strokeLinecap="round" />
          <path d={vena(k)} fill="none" stroke="#d8c8ff" strokeWidth={4} strokeDasharray="30 50" strokeDashoffset={-f * 4} opacity={0.6} /></g>)}
        {caras && [[240, 0], [560, 1]].map(([x, k]) => { const y = sup(x) + gro(x) + 34 + k * 46 + 10 * Math.sin(x / 70 + k); return <g key={x} transform={`translate(${x},${y}) scale(${1 + hinchado * .4})`}><Ojitos y={-2} sep={16} r={9} tipo={hinchado > .5 ? 'susto' : 'feliz'} piel="#6a3a9a" /><Boquita y={12} tipo={hinchado > .5 ? 'o' : 'sonrisa'} w={8} /></g>; })}
        {/* piel (dermis + epidermis), translúcida donde es fina */}
        <path d={`${dSup} L${dBase.split(' L').reverse().join(' L')} Z`} fill="#f2b8a2" opacity={1 - trans * 0.55} stroke={INK} strokeWidth={5} />
        <path d={`${dSup} L${pts((x) => sup(x) + 14).split(' L').reverse().join(' L')} Z`} fill="#fad8c4" opacity={1 - trans * 0.5} />
        {melanina > 0 && Array.from({ length: 70 }).map((_, i) => { const x = -100 + rnd(i) * 760; return <circle key={'m' + i} cx={x} cy={sup(x) + 16 + rnd(i + 3) * 10} r={5 + rnd(i + 5) * 4} fill="#6a3a1e" opacity={melanina * Math.max(0, 1 - (x - 450) / 300)} />; })}
        {irrita > 0 && <ellipse cx={380} cy={sup(380) + 10} rx={260} ry={40} fill="#ff4a4a" opacity={0.35 * irrita} />}
        {/* tinte azul en la superficie */}
        <ellipse cx={330} cy={sup(330) + 6} rx={300} ry={30} fill="#5a4ab8" opacity={0.35 * trans} />
        {/* sombra del hundimiento */}
        {sombra > 0 && <ellipse cx={440} cy={sup(420) + 4} rx={160} ry={34} fill="#1a1020" opacity={0.6 * sombra} />}
        <path d={dSup} fill="none" stroke={INK} strokeWidth={6} />
        <path d={'M' + pts((x) => sup(x) - 6)} fill="none" stroke="#fff" strokeWidth={6} opacity={0.4} />
      </g>
    );
  };

/** Ojo grande de frente con ojera (escala 1 = 600 px de ancho) */
const OjoGrande: React.FC<{ x: number; y: number; s?: number; ojera?: number; color?: string; mira?: number }> = ({ x, y, s = 1, ojera = 1, color = '#6a4a8a', mira = 0 }) => {
  const f = useCurrentFrame();
  const bl = (f + 20) % 90 < 4 ? 0.1 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-600} y={-500} width={1200} height={1100} fill={PIEL} />
      <ellipse cx={0} cy={210} rx={300} ry={90} fill={color} opacity={0.55 * ojera} />
      <ellipse cx={0} cy={250} rx={240} ry={50} fill={color} opacity={0.4 * ojera} />
      <path d="M-280,40 Q0,-220 280,40 Q0,200 -280,40 Z" fill="#fff" stroke={INK} strokeWidth={10} />
      <g clipPath="url(#ojoClip)">
        <defs><clipPath id="ojoClip"><path d="M-280,40 Q0,-220 280,40 Q0,200 -280,40 Z" /></clipPath></defs>
        <circle cx={mira * 40} cy={30} r={110 * bl} fill="#7a4a24" stroke={INK} strokeWidth={6} />
        <circle cx={mira * 40} cy={30} r={52 * bl} fill={INK} />
        <circle cx={mira * 40 - 30} cy={0} r={22} fill="#fff" />
      </g>
      <path d="M-280,40 Q0,-220 280,40" fill="none" stroke={INK} strokeWidth={14} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-220 + i * 55} y1={-60 + Math.abs(i - 4) * 18} x2={-240 + i * 60} y2={-110 + Math.abs(i - 4) * 14} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
      <path d="M-260,120 Q0,240 260,120" fill="none" stroke="#c88068" strokeWidth={8} />
    </g>
  );
};

/** Almohada kawaii */
const Almohada: React.FC<{ x: number; y: number; s?: number; no?: boolean; duerme?: boolean }> = ({ x, y, s = 1, no = false, duerme = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${no ? Math.sin(f / 2) * 8 : Math.sin(f / 15) * 2})`}>
      <path d="M-170,-90 Q0,-120 170,-90 Q200,0 170,90 Q0,120 -170,90 Q-200,0 -170,-90 Z" fill="#f4f6fc" {...P} />
      <path d="M-140,-70 Q0,-92 120,-74" fill="none" stroke="#fff" strokeWidth={10} opacity={0.8} />
      <Ojitos y={-6} sep={40} r={18} tipo={duerme ? 'cerrados' : 'normal'} piel="#f4f6fc" />
      <Boquita y={36} tipo={no ? 'plana' : 'sonrisa'} w={16} />
    </g>
  );
};

/** Pepino en rodaja */
const Pepino: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={60} fill="#3a8a3a" {...P} /><circle r={48} fill="#c8f0a0" />
    {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={Math.cos(i * .8) * 26} cy={Math.sin(i * .8) * 26} rx={5} ry={9} fill="#f4ffe0" transform={`rotate(${i * 46},${Math.cos(i * .8) * 26},${Math.sin(i * .8) * 26})`} />)}
  </g>
);

/** ADN caricatura */
const ADN: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: 13 }).map((_, i) => { const yy = -240 + i * 40, a = i * .55 + f / 8; return <line key={i} x1={Math.sin(a) * 80} x2={-Math.sin(a) * 80} y1={yy} y2={yy} stroke={i % 2 ? '#ffb44a' : '#5ad0ff'} strokeWidth={10} />; })}
      {[1, -1].map((sd) => <path key={sd} d={'M' + Array.from({ length: 49 }).map((_, i) => { const yy = -240 + i * 10, a = i * .1375 + f / 8; return `${(sd * Math.sin(a) * 80).toFixed(1)},${yy}`; }).join(' L')} fill="none" stroke={sd > 0 ? '#ff6a9a' : '#8a7aff'} strokeWidth={18} strokeLinecap="round" />)}
      <g transform="translate(0,-300)"><circle r={60} fill="#ffb0d0" {...P} /><Ojitos y={-6} sep={20} r={11} tipo="feliz" piel="#ffb0d0" /><Boquita y={22} tipo="grande" w={12} /></g>
    </g>
  );
};

/** Melanocito caricatura con gránulos */
const Melanocito: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: 6 }).map((_, i) => { const a = i / 6 * Math.PI * 2 + Math.sin(f / 12 + i) * .1; return <g key={i}><path d={`M0,0 Q${Math.cos(a + .3) * 90},${Math.sin(a + .3) * 90} ${Math.cos(a) * 170},${Math.sin(a) * 170}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M0,0 Q${Math.cos(a + .3) * 90},${Math.sin(a + .3) * 90} ${Math.cos(a) * 170},${Math.sin(a) * 170}`} fill="none" stroke="#a8724a" strokeWidth={20} strokeLinecap="round" /><circle cx={Math.cos(a) * 170} cy={Math.sin(a) * 170} r={14} fill="#5a341a" /></g>; })}
      <circle r={90} fill="#c8946a" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 60 * rnd(i)} cy={Math.sin(i * 2.4) * 60 * rnd(i)} r={7} fill="#5a341a" />)}
      <Ojitos y={-10} sep={28} r={15} tipo="normal" piel="#c8946a" /><Boquita y={30} tipo="sonrisa" w={14} />
    </g>
  );
};

/** Polen villano oscuro */
const Polen: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + k) * 10}) scale(${s}) rotate(${f * 2 + k * 30})`}>
      {Array.from({ length: 14 }).map((_, i) => { const a = i / 14 * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 40} y1={Math.sin(a) * 40} x2={Math.cos(a) * 64} y2={Math.sin(a) * 64} stroke={INK} strokeWidth={10} strokeLinecap="round" />; })}
      <circle r={46} fill="#4a4540" {...P} />
      <g transform={`rotate(${-(f * 2 + k * 30)})`}><Ojitos y={-6} sep={16} r={10} tipo="enojo" piel="#4a4540" /><Boquita y={18} tipo="sonrisa" w={10} /></g>
    </g>
  );
};

/** Antifaz y orejas de mapache sobre una cabeza de Persona (cx, cy = centro de la cara; s = escala de la persona) */
const Mapache: React.FC<{ cx: number; cy: number; s: number; o?: number }> = ({ cx, cy, s, o = 1 }) => (
  <g transform={`translate(${cx},${cy}) scale(${s})`} opacity={o}>
    {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * 120} cy={-170} rx={50} ry={62} fill="#8a8a92" {...P} transform={`rotate(${sd * 25},${sd * 120},-170)`} /><ellipse cx={sd * 120} cy={-165} rx={26} ry={36} fill="#3a3a42" transform={`rotate(${sd * 25},${sd * 120},-165)`} /></g>)}
    <path d="M-150,-40 Q-100,-90 -30,-50 Q0,-36 30,-50 Q100,-90 150,-40 Q140,20 70,20 Q20,14 0,0 Q-20,14 -70,20 Q-140,20 -150,-40 Z" fill="#1e1c24" opacity={0.85} />
  </g>
);

/** Rostro de frente simplificado para el mapa de grosor */
const MapaRostro: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={300} ry={380} fill={PIEL} {...P} />
    {[-1, 1].map((sd) => <g key={sd}>
      <ellipse cx={sd * 110} cy={-60} rx={70} ry={40} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={sd * 110} cy={-60} r={24} fill="#5a3418" />
      <ellipse cx={sd * 110} cy={0} rx={90} ry={30} fill="#ff7a3c" opacity={0.75 * t} />
      <ellipse cx={sd * 170} cy={120} rx={90} ry={80} fill="#3fb85a" opacity={0.45 * t} />
    </g>)}
    <ellipse cx={0} cy={-250} rx={200} ry={70} fill="#3fb85a" opacity={0.45 * t} />
    <path d="M-10,0 Q-30,90 0,100 Q30,90 10,0" fill="none" stroke={INK} strokeWidth={6} />
    <path d="M-80,200 Q0,250 80,200" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
  </g>
);

// ======================= planos =======================
const cabezaDe = (x: number, y: number, s: number) => [x, y - 200 * s] as const;

const P1: React.FC = () => { // No todas las ojeras
  const f = useCurrentFrame();
  const [, hy] = cabezaDe(520, 1230, 0.9);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 39], [hy + 30, hy + 60])} s={ip(f, [0, 39], [2.1, 1.7])}>
        <Oficina>
          <Persona r={GODIN} x={520} y={1230} s={0.9} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.35, ojeras: 1 }} brazoI={abajoI} brazoD={{ e: [230, 120], m: [180, -20], mano: 'puño' }} />
        </Oficina>
      </Cam>
      <Impacto x={540} y={1000} t={f / 14} r={260} c="#fff" />
    </Stage>
  );
};

const P2: React.FC = () => { // son por dormir poco.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 37], [1.1, 1.18])}>
        <Recamara hora={2}>
          <Persona r={GODIN_PIJAMA} x={420} y={1100} s={0.8} cabeza={{ boca: 'plana', cejas: 'cansado', ojeras: 1, mira: [1, -0.5] }} brazoI={camaI} brazoD={{ e: [210, 100], m: [260, -40], mano: 'abierta' }} />
          <Cobija />
          <Reloj x={830} y={760} r={110} hora={3 + f / 40} cara ojos="normal" />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // De hecho, podrías estar intentando solucionar
  const f = useCurrentFrame();
  const [hx, hy] = cabezaDe(500, 1250, 0.88);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 71], [1.1, 1.2])}>
        <Bano>
          <Persona r={GODIN} x={500} y={1250} s={0.88} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojeras: 1 }} brazoI={{ e: [-200, 60], m: [-120, -120], mano: 'abierta' }} brazoD={{ e: [200, 60], m: [120, -120], mano: 'abierta' }} />
          {[-1, 1].map((sd) => <Pepino key={sd} x={hx + sd * 54 * 0.88} y={hy - 28 * 0.88} s={0.5 * pop(f, 8 + (sd + 1) * 6)} />)}
          {/* cucharas frías y crema */}
          <g transform="translate(820,1340)"><rect x={-40} y={-90} width={80} height={120} rx={14} fill="#ff9ab0" {...P} /><rect x={-30} y={-110} width={60} height={26} rx={8} fill="#fff" {...P} strokeWidth={4} /></g>
        </Bano>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // algo que no tiene nada que ver con el sueño.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 93], [1.0, 1.08])}>
        <Recamara hora={2}>
          <Almohada x={540} y={1120} s={1.4 * pop(f, 0)} no />
          <Zzz x={760} y={880} />
        </Recamara>
      </Cam>
      {f > 40 && <Tache x={820} y={720} s={1.2 * pop(f, 40)} />}
    </Stage>
  );
};

const P5: React.FC = () => { // Debajo de tus ojos, (zoom a la cara → al ojo)
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 14 && f < 24 ? 8 : 0);
  return (
    <Stage colores={['#f1b38a', '#c87a5a']} bokeh={false}>
      <Cam cx={540 + sx} cy={1000 + sy} s={ip(f, [0, 16], [0.45, 1.0])}>
        <OjoGrande x={540} y={1000} s={1.4} ojera={1} />
      </Cam>
      <Impacto x={540} y={1300} t={(f - 14) / 14} r={280} c="#fff" />
      <Callout s={1.4} x={540} y={1300} tx={700} ty={1560} t="Ojera" o={pop(f, 18)} />
    </Stage>
  );
};

const P6: React.FC = () => { // la piel es mucho más delgada
  const f = useCurrentFrame();
  return (
    <Info c={['#e07a5a', '#3a1208']} tarjeta={false} s={ip(f, [0, 49], [1.0, 1.06])}>
      <CorteOjera y0={860} fino={ip(f, [0, 24], [0.3, 1])} caras={false} />
      <path d="M240,812 L240,900 M220,812 L260,812 M220,900 L260,900" stroke="#ffd23f" strokeWidth={8} opacity={pop(f, 14)} />
      <path d="M860,860 L860,1060 M840,860 L880,860 M840,1060 L880,1060" stroke="#ffd23f" strokeWidth={8} opacity={pop(f, 24)} />
      <Callout s={1.4} x={240} y={880} tx={180} ty={1480} t="Párpado: < 1 mm" o={pop(f, 16)} />
      <Callout s={1.4} x={860} y={960} tx={760} ty={1620} t="Mejilla" o={pop(f, 28)} />
    </Info>
  );
};

const P7: React.FC = () => { // que en otras partes del rostro.
  const f = useCurrentFrame();
  return (
    <Info c={['#e07a5a', '#3a1208']}>
      <MapaRostro x={540} y={1100} s={1.1 * pop(f, 0)} t={ip(f, [6, 30], [0, 1])} />
      <Callout s={1.3} x={540 - 121} y={1100} tx={180} ty={1560} t="La más fina" o={pop(f, 20)} />
      <Callout s={1.3} x={540 + 187} y={1232} tx={760} ty={1600} t="Más gruesa" o={pop(f, 30)} />
    </Info>
  );
};

const P8: React.FC = () => { // Por eso, los vasos sanguíneos
  const f = useCurrentFrame();
  return (
    <Info c={['#5a4ab8', '#120a30']} tarjeta={false} s={ip(f, [0, 48], [1.15, 1.0])}>
      <CorteOjera y0={760} caras />
      <Callout s={1.4} x={300} y={900} tx={360} ty={1540} t="Vasos sanguíneos" o={pop(f, 10)} />
    </Info>
  );
};

const P9: React.FC = () => { // pueden transparentarse
  const f = useCurrentFrame();
  return (
    <Info c={['#5a4ab8', '#120a30']} tarjeta={false} s={ip(f, [0, 41], [1.0, 1.15])} cy={ip(f, [0, 41], [1080, 900])}>
      <CorteOjera y0={760} caras trans={ip(f, [4, 30], [0, 1])} />
      {[0, 1, 2].map((k) => <circle key={k} cx={330} cy={720} r={40 + ((f * 3 + k * 40) % 120)} fill="none" stroke="#c8b8ff" strokeWidth={6} opacity={1 - ((f * 3 + k * 40) % 120) / 120} />)}
    </Info>
  );
};

const P10: React.FC = () => { // y darle a esa zona un aspecto oscuro o azulado.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#f1b38a', '#c87a5a']} bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 100], [0.95, 1.05])}>
        <OjoGrande x={540} y={1000} s={1.3} ojera={ip(f, [0, 40], [0.4, 1.4])} color={f > 50 ? '#4a4aa8' : '#6a4a8a'} />
      </Cam>
      {['#8a6aa8', '#6a4a8a', '#4a4aa8'].map((c, i) => <rect key={c} x={220 + i * 230} y={1560} width={180} height={110} rx={20} fill={c} {...P} opacity={pop(f, 30 + i * 8)} />)}
    </Stage>
  );
};

const P11: React.FC = () => { // Pero hay más culpables:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 51], [1.05, 1.12])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#4a4a5a" />
        {Array.from({ length: 9 }).map((_, i) => <g key={i}><line x1={-400} x2={1480} y1={600 + i * 110} y2={600 + i * 110} stroke="#6a6a7a" strokeWidth={6} /><Etiq x={60} y={590 + i * 110} t={`${2.2 - i * .1}`.slice(0, 3)} s={0.7} c="#9a9aaa" /></g>)}
        <rect x={-400} y={1500} width={1880} height={800} fill="#2a2a38" {...P} />
        <g transform={`translate(260,1150) scale(${0.8 * pop(f, 2)})`}><ADN x={0} y={60} s={0.9} /></g>
        <g transform={`translate(560,1150) scale(${0.8 * pop(f, 10)})`}><Melanocito x={0} y={0} s={0.9} /></g>
        <g transform={`translate(850,1150) scale(${0.8 * pop(f, 18)})`}><MapaRostro x={0} y={0} s={0.45} t={0} /></g>
        {[260, 560, 850].map((x, i) => <g key={x} opacity={pop(f, 6 + i * 8)}><rect x={x - 70} y={1400} width={140} height={60} rx={10} fill="#f4f1ea" {...P} strokeWidth={4} /><Etiq x={x} y={1442} t={`${i + 1}`} s={1.1} /></g>)}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // la genética,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 26], [1.05, 1.1])}>
        <Sala>
          {/* retrato familiar */}
          <Persona r={CHEMA} x={250} y={1200} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal', ojeras: 1 }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={ROSA} x={820} y={1200} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal', ojeras: 1 }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={GODIN} x={540} y={1260} s={0.7} cabeza={{ boca: 'grande', cejas: 'arriba', ojeras: 1 }} brazoI={{ e: [-230, 40], m: [-300, -40], mano: 'abierta' }} brazoD={{ e: [230, 40], m: [300, -40], mano: 'abierta' }} />
        </Sala>
      </Cam>
      <ADN x={900} y={700} s={0.5 * pop(f, 4)} />
    </Stage>
  );
};

const P13: React.FC = () => { // la pigmentación de la piel
  const f = useCurrentFrame();
  return (
    <Info c={['#c87a4a', '#3a1a08']} tarjeta={false}>
      <CorteOjera y0={1050} caras={false} melanina={ip(f, [6, 30], [0, 1])} />
      <Melanocito x={420} y={1250} s={0.9 * pop(f, 0)} />
      <Callout s={1.4} x={330} y={1080} tx={300} ty={700} t="Melanina" o={pop(f, 16)} />
    </Info>
  );
};

const P14: React.FC = () => { // y hasta la forma de tu rostro.
  const f = useCurrentFrame();
  const perfil = (x: number, hueco: number, ojo = '#5a3418') => (
    <g transform={`translate(${x},1100)`}>
      <path d={`M-40,-360 Q120,-360 150,-200 Q160,-120 130,-80 Q${130 - hueco * 50},-20 150,40 Q190,90 160,150 Q190,200 140,240 Q100,300 40,330 L-150,330 L-150,-300 Z`} fill={PIEL} {...P} />
      <ellipse cx={90} cy={-110} rx={26} ry={18} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={104} cy={-110} r={10} fill={ojo} />
      {hueco > 0 && <ellipse cx={110} cy={-40} rx={40} ry={18} fill="#3a2030" opacity={0.5 * hueco} />}
    </g>
  );
  return (
    <Info c={['#c87a4a', '#3a1a08']}>
      {perfil(240, 0)}
      {perfil(640, ip(f, [6, 30], [0, 1]))}
      <Etiq x={270} y={1530} t="Plano" s={1.1} o={pop(f, 10)} />
      <Etiq x={670} y={1530} t="Hundido" s={1.1} o={pop(f, 20)} />
    </Info>
  );
};

const P15: React.FC = () => { // Algunas personas tienen una especie de hundimiento
  const f = useCurrentFrame();
  return (
    <Info c={['#7a6ad8', '#1a1040']} tarjeta={false} s={ip(f, [0, 80], [1.0, 1.1])}>
      <CorteOjera y0={860} caras={false} hueco={ip(f, [6, 50], [0, 1])} />
      <path d="M420,700 L420,850" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" opacity={pop(f, 40)} />
      <path d="M396,826 L420,856 L444,826" fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={pop(f, 40)} />
      <Callout s={1.4} x={420} y={980} tx={560} ty={1580} t="Hundimiento" o={pop(f, 30)} />
    </Info>
  );
};

const P16: React.FC = () => { // debajo de los ojos que produce sombras.
  const f = useCurrentFrame();
  const l = ip(f, [4, 30], [0, 1]);
  return (
    <Info c={['#2a2a4a', '#0a0a18']} tarjeta={false}>
      <path d={`M-100,300 L300,300 L760,1000 L200,1000 Z`} fill="#fff6c0" opacity={0.18 * l} />
      <g transform="translate(140,260)" opacity={pop(f, 0)}><path d="M-80,0 L80,0 L50,60 L-50,60 Z" fill="#ffd23f" {...P} /><circle cx={0} cy={70} r={24} fill="#fff6c0" /></g>
      <CorteOjera y0={860} caras={false} hueco={1} sombra={l} />
      <Callout s={1.4} x={440} y={870} tx={640} ty={700} t="Sombra" o={pop(f, 30)} />
    </Info>
  );
};

const P17: React.FC = () => { // Y si tienes alergias,
  const f = useCurrentFrame();
  const estornudo = f > 22 && f < 34;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 36], [1.1, 1.2])}>
        <Parque>
          <Persona r={GODIN} x={500} y={1240} s={0.86} inclina={estornudo ? 14 : 0} cabeza={{ boca: estornudo ? 'abierta' : 'o', cejas: 'preocupado', parpado: estornudo ? 1 : 0.3, ojeras: 1, rubor: 0.8 }} brazoI={abajoI} brazoD={{ e: [200, 60], m: [80, -110], mano: 'abierta' }} />
          {Array.from({ length: 6 }).map((_, k) => <Polen key={k} x={200 + k * 140} y={700 + (k % 2) * 120} s={0.5} k={k} />)}
          {estornudo && <Impacto x={560} y={1030} t={(f - 22) / 12} r={200} c="#fff" />}
        </Parque>
      </Cam>
    </Stage>
  );
};

const P18: React.FC = () => { // la inflamación y la congestión
  const f = useCurrentFrame();
  return (
    <Info c={['#c84050', '#3a0410']} tarjeta={false} s={ip(f, [0, 51], [1.0, 1.08])}>
      <CorteOjera y0={760} caras hinchado={ip(f, [4, 34], [0, 1])} trans={1} />
      {Array.from({ length: 4 }).map((_, k) => <Polen key={k} x={200 + k * 200} y={620} s={0.55} k={k} />)}
      {Array.from({ length: 12 }).map((_, i) => { const ph = ((f / 30 + rnd(i)) % 1); return <circle key={i} cx={200 + rnd(i + 3) * 700} cy={700 + ph * 200} r={10} fill="#d0b8ff" opacity={(1 - ph) * 0.8} />; })}
      <Callout s={1.4} x={600} y={960} tx={560} ty={1580} t="Histamina" o={pop(f, 20)} />
    </Info>
  );
};

const P19: React.FC = () => { // pueden empeorar las ojeras.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#f1b38a', '#c87a5a']} bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <OjoGrande x={540} y={1000} s={1.3} ojera={ip(f, [0, 40], [1, 2])} />
      </Cam>
      <g transform="translate(900,820)" opacity={pop(f, 4)}>
        <rect x={-40} y={-200} width={80} height={400} rx={40} fill="#2a2a38" {...P} />
        <rect x={-26} y={180 - 360 * ip(f, [0, 40], [0.4, 0.95])} width={52} height={360 * ip(f, [0, 40], [0.4, 0.95])} rx={26} fill="#6a4a8a" />
      </g>
    </Stage>
  );
};

const P20: React.FC = () => { // Además, frotarte los ojos constantemente
  const f = useCurrentFrame();
  const w = Math.sin(f / 2.5) * 20;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 84], [1040, 980])} s={ip(f, [0, 84], [1.15, 1.35])}>
        <Oficina>
          <Persona r={GODIN} x={540} y={1260} s={0.88} cabeza={{ boca: 'dientes', cejas: 'cansado', parpado: 1, ojeras: 1 }}
            brazoI={{ ...tallarI, m: [tallarI.m[0] + w, tallarI.m[1]] }} brazoD={{ ...tallarD, m: [tallarD.m[0] - w, tallarD.m[1]] }} />
        </Oficina>
      </Cam>
      {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 40},${760 - k * 20} l20,-30 l20,30`} fill="none" stroke="#ff4a4a" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 3 + k)} />)}
    </Stage>
  );
};

const P21: React.FC = () => { // puede irritar la piel y favorecer que se oscurezca.
  const f = useCurrentFrame();
  return (
    <Info c={['#c87a4a', '#3a1a08']} tarjeta={false}>
      <CorteOjera y0={980} caras={false} irrita={ip(f, [4, 40], [0, 1]) * (1 - ip(f, [60, 90], [0, 0.6]))} melanina={ip(f, [50, 85], [0, 1])} />
      <g transform={`translate(${380 + Math.sin(f / 3) * 140},${800})`} opacity={1 - ip(f, [44, 54], [0, 1])}>
        <rect x={-60} y={-500} width={120} height={500} rx={60} fill={PIEL} {...P} /><rect x={-40} y={-60} width={80} height={56} rx={16} fill="#f6d8c8" {...P} strokeWidth={4} />
      </g>
      <Paso x={170} y={650} n={1} s={pop(f, 4)} c="#ff4a4a" />
      <Paso x={170} y={820} n={2} s={pop(f, 50)} c="#6a3a1e" />
      <Callout s={1.4} x={380} y={990} tx={600} ty={1560} t={f < 50 ? 'Irritación' : 'Se oscurece'} o={pop(f, 14)} />
    </Info>
  );
};

const P22: React.FC = () => { // Así que puedes dormir ocho horas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 63], [1.08, 1.15])}>
        <Recamara hora={2}>
          <Persona r={GODIN_PIJAMA} x={420} y={1110} s={0.8} inclina={-10} cabeza={{ dormido: true, boca: 'sonrisa', ojeras: 1 }} brazoI={camaI} brazoD={camaD} />
          <Cobija />
          <Zzz x={560} y={860} />
          <Reloj x={830} y={760} r={110} hora={22 + lin(f, [0, 63], [0, 8])} cara={false} />
        </Recamara>
      </Cam>
      <Cifra x={540} y={640} texto="8 h" s={0.7 * pop(f, 6)} />
    </Stage>
  );
};

const P23: React.FC = () => { // tomar agua
  const f = useCurrentFrame();
  const [hx, hy] = cabezaDe(500, 1250, 0.88);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1040} s={1.25}>
        <Sala>
          <Persona r={GODIN} x={500} y={1250} s={0.88} cabeza={{ boca: 'o', cejas: 'arriba', ojeras: 1, mira: [0.5, -0.5] }} brazoI={abajoI} brazoD={{ e: [200, 60], m: [80, -120], mano: 'puño' }} />
          <g transform={`translate(${hx + 70},${hy + 80}) rotate(-30)`}><path d="M-40,-80 L40,-80 L32,80 L-32,80 Z" fill="#bfe6ff" opacity={0.85} {...P} /><rect x={-34} y={-30 + f} width={68} height={100 - f} fill="#5ab0ff" opacity={0.6} /></g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // y acostarte temprano…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.1}>
        <Recamara hora={1.3}>
          <Persona r={GODIN_PIJAMA} x={420} y={1110} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', ojeras: 1 }} brazoI={camaI} brazoD={{ e: [210, 60], m: [280, -60], mano: 'abierta' }} />
          <Cobija />
          <Reloj x={830} y={760} r={110} hora={21} cara />
        </Recamara>
      </Cam>
      <Cifra x={540} y={640} texto="9:00" s={0.6 * pop(f, 4)} />
    </Stage>
  );
};

const P25: React.FC = () => { // y seguir teniendo ojeras.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60], [1060, 980])} s={ip(f, [0, 20, 60], [1.1, 1.45, 1.5])}>
        <Bano>
          <Persona r={GODIN_PIJAMA} x={540} y={1260} s={0.88} cabeza={{ boca: f > 16 ? 'abierta' : 'sonrisa', cejas: f > 16 ? 'preocupado' : 'arriba', ojeras: 1.4, sudor: f > 16 ? 1 : 0 }} brazoI={abajoI} brazoD={{ e: [230, 60], m: [200, -40], mano: 'señala', rot: -40 }} />
        </Bano>
      </Cam>
      {f > 16 && <Impacto x={540} y={900} t={(f - 16) / 14} r={240} c="#fff" />}
    </Stage>
  );
};

const P26: React.FC = () => { // Porque a veces no tienes cara de cansado.
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 4));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 75], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          <Persona r={GODIN} x={340} y={1300 - b * 20} s={0.75} cabeza={{ boca: 'grande', cejas: 'arriba', ojeras: 1 }} brazoI={{ e: [-230, -40], m: [-160, -250], mano: 'puño' }} brazoD={{ e: [230, -40], m: [160, -250], mano: 'puño' }} />
          <Persona r={LUPE} x={790} y={1300} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 60], m: [-300, -40], mano: 'abierta' }} brazoD={abajoD} />
          {f > 30 && <Palomita x={560} y={800} s={pop(f, 30)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // ¡Simplemente tu genética decidió darte
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 63], [1.0, 1.1])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a4a6a" />
        <rect x={-400} y={1380} width={1880} height={900} fill="#5a5a6a" {...P} />
        {/* caja de juguete «de fábrica» */}
        <g transform={`translate(540,1100) scale(${pop(f, 0)})`}>
          <rect x={-300} y={-420} width={600} height={760} rx={30} fill="#ff7a3c" {...P} />
          <rect x={-250} y={-360} width={500} height={600} rx={20} fill="#bfe6ff" opacity={0.6} {...P} strokeWidth={4} />
          <Persona r={GODIN} x={0} y={-40} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'arriba', ojeras: 1.2 }} brazoI={abajoI} brazoD={abajoD} />
          <rect x={-300} y={250} width={600} height={90} fill="#ffd23f" {...P} />
        </g>
        <ADN x={900} y={760} s={0.45 * pop(f, 10)} />
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // el modo mapache de fábrica!
  const f = useCurrentFrame();
  const m = ip(f, [4, 20], [0, 1]);
  const s = 0.9, x = 540, y = 1250, hx = x, hy = y - 200 * s;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 108], [1080, 1000, 980])} s={ip(f, [0, 30, 108], [1.1, 1.35, 1.4])}>
        <Sala>
          <Persona r={GODIN} x={x} y={y} s={s} cabeza={{ boca: 'grande', cejas: 'picaro', ojeras: 1, ojoGuino: f > 50 }} brazoI={{ e: [-200, 40], m: [-120, -150], mano: 'abierta' }} brazoD={{ e: [200, 40], m: [120, -150], mano: 'abierta' }} />
          <Mapache cx={hx} cy={hy} s={s} o={m} />
          {/* cola de mapache */}
          <g transform={`translate(${x + 230},${y + 300}) rotate(${-30 + Math.sin(f / 4) * 12})`} opacity={m}>
            {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={k * 50} cy={-k * 20} rx={40} ry={34} fill={k % 2 ? '#3a3a42' : '#9a9aa2'} {...P} strokeWidth={4} />)}
          </g>
        </Sala>
      </Cam>
      <Impacto x={540} y={900} t={(f - 6) / 14} r={260} c="#ffd23f" />
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [39, P2, 'barrido'], [76, P3, 'destello'], [147, P4, 'barrido'], [240, P5, 'zoom'], [278, P6, 'zoom'], [327, P7, 'barrido'],
  [384, P8, 'zoom'], [432, P9, 'iris'], [473, P10, 'empuje'], [573, P11, 'destello'], [624, P12, 'barrido'], [650, P13, 'zoom'], [692, P14, 'empuje'],
  [756, P15, 'zoom'], [838, P16, 'iris'], [909, P17, 'barrido'], [945, P18, 'zoom'], [996, P19, 'destello'], [1059, P20, 'barrido'], [1143, P21, 'zoom'],
  [1239, P22, 'fundido'], [1302, P23, 'barrido'], [1325, P24, 'empuje'], [1367, P25, 'destello'], [1428, P26, 'barrido'], [1505, P27, 'zoom'], [1568, P28, 'destello'],
];
const CLAVES = ['ojeras', 'sueño.', 'delgada', 'transparentarse', 'azulado.', 'genética,', 'pigmentación', 'hundimiento', 'sombras.', 'alergias,', 'congestión', 'frotarte', 'oscurezca.', 'ocho', 'cansado.', 'mapache'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
