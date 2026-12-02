/**
 * Tener abdominales grandes no te protege del dolor de espalda (2026-12-02) — 43,4 s + remate
 * Protagonista: El Godín (en el gimnasio, presumiendo cuadritos). Secundarias: Vale y la Dra. Lupe.
 * Estudio PLOS Digital Health (nov-2026): tomografías de 10 835 personas; músculo igual, proporción músculo/grasa un poco menor con dolor.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Gimnasio, Mancuerna } from '../../lib/Lugares';
import { Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { SalaTomografia, Balanza, Grasita, Musculito, Columna, CorteTomografia, RayoDolor, Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1355;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const GODIN_GYM: Rasgos = { ...GODIN, ropa: 'tirantes', color: '#3f7fe0', colorS: '#2f5ab0', manga: 'ninguna', accesorio: '#ffd23f', extras: [] };
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };

/** Cuadritos del abdomen sobre la playera (coordenadas de hombros de Persona) */
const Cuadritos: React.FC<{ x: number; y: number; s?: number; brillo?: number }> = ({ x, y, s = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {brillo > 0 && <ellipse cx={0} cy={250} rx={130} ry={150} fill="#fff6c0" opacity={0.2 * brillo} />}
      {[0, 1, 2].map((r) => [-1, 1].map((c) => (
        <rect key={r + '' + c} x={c < 0 ? -78 : 6} y={150 + r * 72} width={72} height={64} rx={20} fill="#5a8af0" stroke="#1a3a8a" strokeWidth={5} />
      )))}
      {brillo > 0 && <path transform={`translate(70,${160 + (f % 30)}) scale(${0.6 + 0.3 * Math.sin(f / 4)})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff" opacity={brillo} />}
    </g>
  );
};

/** Godín de gimnasio con cuadritos */
const Godin: React.FC<{ x: number; y: number; s?: number; cabeza?: any; brazoI?: Brazo; brazoD?: Brazo; cuadritos?: boolean; brillo?: number; dolor?: number }> = ({ x, y, s = 1, cabeza = {}, brazoI, brazoD, cuadritos = true, brillo = 0, dolor = 0 }) => {
  const f = useCurrentFrame();
  const [sx] = shake(f, dolor * 6);
  return (
    <g transform={`translate(${sx},0)`}>
      {dolor > 0 && <g transform={`translate(${x + 150 * s},${y + 300 * s})`}><RayoDolor x={0} y={0} s={0.9 * s * dolor} r={20} /></g>}
      <Persona r={GODIN_GYM} x={x} y={y} s={s} cabeza={cabeza} brazoI={brazoI} brazoD={brazoD} />
      {cuadritos && <Cuadritos x={x} y={y} s={s} brillo={brillo} />}
      {/* toalla en el hombro */}
      <path transform={`translate(${x},${y}) scale(${s})`} d="M-150,-20 Q-120,-40 -90,-20 L-110,160 L-170,150 Z" fill="#fff" {...P} strokeWidth={5} />
    </g>
  );
};

/** Personita simple (para multitudes) */
const Personita: React.FC<{ x: number; y: number; s?: number; i: number; dolor?: boolean }> = ({ x, y, s = 1, i, dolor = false }) => {
  const f = useCurrentFrame();
  const piel = ['#f1b38a', '#c8885a', '#a8673f', '#f0c8a0', '#e8b088'][i % 5];
  const ropa = ['#ed5446', '#3f7fe0', '#4ccf6a', '#ffc83d', '#8a7ae0', '#3fb8a8'][(i * 2) % 6];
  const pelo = ['#1d191a', '#6a3a1e', '#b8b8c0', '#3a2416'][i % 4];
  const b = Math.sin(f / 7 + i) * 3;
  return (
    <g transform={`translate(${x},${y + b}) scale(${s})`}>
      <path d="M-60,160 L-60,60 Q-60,20 0,20 Q60,20 60,60 L60,160 Z" fill={ropa} {...P} strokeWidth={5} />
      <circle cx={0} cy={-30} r={50} fill={piel} {...P} strokeWidth={5} />
      <path d="M-50,-40 Q-50,-86 0,-86 Q50,-86 50,-40 Q30,-62 0,-60 Q-30,-62 -50,-40 Z" fill={pelo} />
      <circle cx={-16} cy={-30} r={6} fill={INK} /><circle cx={16} cy={-30} r={6} fill={INK} />
      <path d={dolor ? 'M-14,-6 q14,-10 28,0' : 'M-14,-8 q14,12 28,0'} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {dolor && <RayoDolor x={50} y={110} s={0.45} r={15} />}
    </g>
  );
};

/** Caja de regalo que tiembla y se abre */
const Regalo: React.FC<{ x: number; y: number; s?: number; abre?: number }> = ({ x, y, s = 1, abre = 0 }) => {
  const f = useCurrentFrame();
  const [sx] = shake(f, (1 - abre) * 5);
  return (
    <g transform={`translate(${x + sx},${y}) scale(${s})`}>
      <circle cx={0} cy={-120} r={160 * abre} fill="#ffd23f" opacity={0.25} />
      <rect x={-120} y={-100} width={240} height={200} rx={10} fill="#ed5446" {...P} />
      <rect x={-20} y={-100} width={40} height={200} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      <g transform={`translate(0,${-100 - abre * 120}) rotate(${abre * -25})`}>
        <rect x={-136} y={-50} width={272} height={50} rx={8} fill="#ff6a5a" {...P} />
        <rect x={-20} y={-50} width={40} height={50} fill="#ffd23f" stroke={INK} strokeWidth={4} />
        <path d="M0,-50 Q-60,-110 -70,-60 Q-50,-40 0,-50 Q60,-110 70,-60 Q50,-40 0,-50 Z" fill="#ffd23f" {...P} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Pastel de cumpleaños (edad) y báscula (peso) pequeños */
const Pastelito: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={60} rx={10} fill="#f59ac0" {...P} strokeWidth={5} />
    <path d="M-60,-30 q15,14 30,0 q15,14 30,0 q15,14 30,0 q15,14 30,0" fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x={-5} y={-74} width={10} height={34} fill="#6ec8ff" stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-84} rx={7} ry={11} fill="#ffd23f" stroke={INK} strokeWidth={3} />
  </g>
);
const Bascula: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-30} width={140} height={50} rx={14} fill="#c8d4e4" {...P} strokeWidth={5} />
    <rect x={-30} y={-22} width={60} height={26} rx={6} fill="#2a3a5a" stroke={INK} strokeWidth={3} />
    <line x1={-14} y1={-10} x2={10} y2={-16} stroke="#7affd9" strokeWidth={4} />
  </g>
);

/** Eslabones de cadena que se rompen */
const Cadena: React.FC<{ x0: number; x1: number; y: number; rompe?: number }> = ({ x0, x1, y, rompe = 0 }) => {
  const n = 6;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + (i + 0.5) * ((x1 - x0) / n);
        const off = i < n / 2 ? -rompe * 40 : rompe * 40;
        return <ellipse key={i} cx={x + off} cy={y + (i === n / 2 - 1 || i === n / 2 ? rompe * 30 : 0)} rx={40} ry={22} fill="none" stroke={INK} strokeWidth={18} />;
      })}
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + (i + 0.5) * ((x1 - x0) / n);
        const off = i < n / 2 ? -rompe * 40 : rompe * 40;
        return <ellipse key={'c' + i} cx={x + off} cy={y + (i === n / 2 - 1 || i === n / 2 ? rompe * 30 : 0)} rx={40} ry={22} fill="none" stroke="#c8ccd8" strokeWidth={8} />;
      })}
    </g>
  );
};

/** Escudo con cuadritos */
const EscudoCuadritos: React.FC<{ x: number; y: number; s?: number; grieta?: number; r?: number }> = ({ x, y, s = 1, grieta = 0, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,-150 L120,-110 Q120,60 0,150 Q-120,60 -120,-110 Z" fill="#c8a060" {...P} />
    {[0, 1, 2].map((rr) => [-1, 1].map((c) => <rect key={rr + '' + c} x={c < 0 ? -78 : 6} y={-90 + rr * 64} width={72} height={56} rx={18} fill="#8a5a3a" stroke={INK} strokeWidth={4} />))}
    {grieta > 0 && <path d={`M-10,-150 L10,-80 L-20,-20 L20,40 L-6,${40 + grieta * 110}`} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Tener abdominales grandes no te protege del dolor de espalda.
  const f = useCurrentFrame();
  const dolor = ip(f, [62, 72], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60, 117], [1130, 1140, 1100])} s={ip(f, [0, 60, 117], [2.0, 1.6, 1.4])}>
        <Gimnasio piso={1600}>
          <Godin x={540} y={1100} cabeza={dolor > 0.5 ? { boca: 'dientes', cejas: 'preocupado', mira: [0.6, 0], sudor: 1 } : { boca: 'grande', cejas: 'picaro', mira: [0, 0] }}
            brazoI={dolor > 0.5 ? { e: [-200, 200], m: [-120, 300], mano: 'abierta' } : { e: [-240, -40], m: [-180, -200], mano: 'puño' }}
            brazoD={dolor > 0.5 ? { e: [240, 240], m: [150, 330], mano: 'abierta' } : { e: [240, -40], m: [180, -200], mano: 'puño' }} brillo={1 - dolor} dolor={dolor} />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo que sí cambia te va a sorprender.
  const f = useCurrentFrame();
  const abre = ip(f, [60, 80], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560} cy={1080} s={ip(f, [0, 90], [1.2, 1.35])}>
        <Gimnasio piso={1600}>
          <Persona r={VALE} x={360} y={1220} s={0.9} cabeza={{ boca: abre > 0.5 ? 'o' : 'sonrisa', cejas: 'picaro', mira: [1, 0.3] }}
            brazoD={{ e: [200, 80], m: [300, 0], mano: 'señala' }} />
          <Regalo x={780} y={1440} s={0.9} abre={abre} />
          {abre > 0.5 && [0, 1, 2, 3, 4].map((k) => { const p = ((f - 60) / 30 + k / 5) % 1; return <circle key={k} cx={780 + Math.cos(k * 1.3) * p * 200} cy={1300 - p * 300} r={10} fill={['#ffd23f', '#ff5aa0', '#6ec8ff'][k % 3]} opacity={1 - p} />; })}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un estudio revisó tomografías del abdomen de más de diez mil personas.
  const f = useCurrentFrame();
  const desliza = ip(f, [10, 70], [0, 1]);
  const n = Math.round(lin(f, [70, 125], [0, 10000]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 141], [1080, 1120])} s={ip(f, [0, 141], [1.05, 1.15])}>
        <SalaTomografia desliza={desliza}>
          <g transform="translate(40,1060) rotate(-90)"><Persona r={{ ...GODIN, ropa: 'bata', color: '#bfe3f5', colorS: '#9fc8e0', color2: '#bfe3f5', manga: 'corta', extras: [] }} x={0} y={0} s={0.55} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0, -1], parpado: 0.4 }} /></g>
        </SalaTomografia>
        {/* pila de cortes */}
        {f > 60 && [0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${200 + k * 30},${1640 - k * 26}) scale(0.32)`} opacity={pop(f, 60 + k * 6)}><CorteTomografia x={0} y={0} /></g>)}
        {f > 70 && <Cifra x={700} y={1730} texto={n.toLocaleString('es-MX')} s={0.62} />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Compararon a quienes tenían dolor de espalda baja con personas de su misma edad, sexo y peso.
  const f = useCurrentFrame();
  const une = ip(f, [100, 150], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 165], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.1}>
          <rect x={40} y={560} width={1000} height={1060} rx={30} fill="#1a1022" opacity={0.6} {...P} />
          <line x1={540} y1={600} x2={540} y2={1580} stroke="#fff" strokeOpacity={0.3} strokeWidth={6} strokeDasharray="20 16" />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <Personita x={300} y={720 + r * 300} s={0.85 * pop(f, r * 8)} i={r * 2} dolor />
              <Personita x={780} y={720 + r * 300} s={0.85 * pop(f, 30 + r * 8)} i={r * 2} />
              <line x1={370} x2={370 + 340 * une} y1={790 + r * 300} y2={790 + r * 300} stroke="#ffd23f" strokeWidth={8} strokeDasharray="16 12" />
            </g>
          ))}
          <g opacity={ip(f, [110, 140], [0, 1])}>
            <Pastelito x={380} y={1560} s={0.8} />
            <g transform="translate(540,1540)"><circle r={36} fill="#ff8ac0" stroke={INK} strokeWidth={4} /><circle cx={30} cy={10} r={36} fill="#6ec8ff" stroke={INK} strokeWidth={4} opacity={0.9} /></g>
            <Bascula x={720} y={1550} s={0.9} />
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // El tamaño de los músculos abdominales era prácticamente igual.
  const f = useCurrentFrame();
  const late = 1 + Math.sin(f / 6) * 0.04;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 111], [1.15, 1.05])}>
        <SalaTomografia desliza={1} />
        <rect x={-400} y={-300} width={1880} height={2600} fill="#0b0e1e" opacity={0.7} />
        <g transform="translate(290,1060)"><CorteTomografia x={0} y={0} s={0.95} musculo={late} /><RayoDolor x={170} y={-180} s={0.5} /></g>
        <g transform="translate(790,1060)"><CorteTomografia x={0} y={0} s={0.95} musculo={late} /></g>
        <g opacity={pop(f, 40)}><rect x={505} y={1020} width={70} height={18} rx={8} fill="#7ed957" stroke={INK} strokeWidth={4} /><rect x={505} y={1070} width={70} height={18} rx={8} fill="#7ed957" stroke={INK} strokeWidth={4} /></g>
        {[290, 790].map((cx) => <circle key={cx} cx={cx} cy={1060} r={240} fill="none" stroke="#7ed957" strokeWidth={6} opacity={0.4 + 0.3 * Math.sin(f / 5)} />)}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // La diferencia estaba en la proporción: quienes tenían dolor tenían un poco menos de músculo por cada parte de grasa abdominal.
  const f = useCurrentFrame();
  const inc = ip(f, [150, 210], [0, 0.35]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 240], [1060, 1100])} s={ip(f, [0, 240], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.5}>
          <rect x={-400} y={1500} width={1880} height={800} fill="#3a1a14" opacity={0.6} />
          <Balanza x={540} y={1020} s={1.15} inclina={inc}
            izq={<g><Musculito x={-40} y={0} s={0.55} pose="flexiona" /><Musculito x={40} y={-10} s={0.55} pose="flexiona" seed={1} /></g>}
            der={<g><Grasita x={-50} y={0} s={0.8} /><Grasita x={50} y={0} s={0.8} seed={1} />{inc > 0.2 && <Grasita x={0} y={-60} s={0.7} seed={2} ojos="normal" boca="o" />}</g>} />
          <RayoDolor x={140} y={700} s={0.7} />
          {f > 150 && <Cifra x={300} y={1720} texto="0,353" s={0.55 * pop(f, 150)} />}
          {f > 170 && <Cifra x={790} y={1720} texto="0,376" s={0.55 * pop(f, 170)} />}
          {f > 170 && <g transform="translate(790,1560)" opacity={pop(f, 170)}><circle r={34} fill="#7ed957" stroke={INK} strokeWidth={4} /><path d="M-14,0 l10,10 l18,-20" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>}
          {f > 150 && <g transform="translate(300,1560)" opacity={pop(f, 150)}><RayoDolor x={0} y={0} s={0.4} /></g>}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // La diferencia fue pequeña, y no prueba que la grasa cause el dolor.
  const f = useCurrentFrame();
  const rompe = ip(f, [55, 80], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 123], [1.15, 1.25])}>
        <Consultorio piso={1440}>
          <Persona r={LUPE} x={280} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoD={{ e: [220, 0], m: [300, -90], mano: 'puño' }} />
          <Lupa x={560} y={830} s={0.9}><g transform="scale(1.6)"><rect x={-40} y={-6} width={36} height={12} rx={4} fill="#e8505b" stroke={INK} strokeWidth={2} /><rect x={4} y={-6} width={40} height={12} rx={4} fill="#ffd86a" stroke={INK} strokeWidth={2} /></g></Lupa>
          <Grasita x={600} y={1340} s={1.1} ojos={rompe > 0.5 ? 'feliz' : 'normal'} boca={rompe > 0.5 ? 'grande' : 'o'} />
          <Cadena x0={680} x1={900} y={1340} rompe={rompe} />
          <RayoDolor x={960} y={1320} s={0.8} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Quizá importa más cómo trabaja cada músculo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 96], [1.2, 1.05])}>
        <TejidoCuerpo tono={0.8}>
          <Columna x={540} y={620} s={1.05} n={9} />
          {/* músculos como cuerdas de tienda que sostienen la columna */}
          {[[220, 800, 'flexiona'], [860, 820, 'flexiona'], [200, 1200, 'duerme'], [880, 1220, 'flexiona'], [300, 1560, 'flexiona'], [780, 1560, 'normal']].map(([mx, my, pose], i) => (
            <g key={i}>
              <line x1={540} y1={(my as number) - 40} x2={mx as number} y2={my as number} stroke={INK} strokeWidth={14} />
              <line x1={540} y1={(my as number) - 40} x2={mx as number} y2={my as number} stroke={pose === 'duerme' ? '#8a8a9a' : '#e8505b'} strokeWidth={8} strokeDasharray={pose === 'duerme' ? '10 10' : undefined} />
              <Musculito x={mx as number} y={my as number} s={0.75 * pop(f, i * 6)} pose={pose as any} seed={i} />
            </g>
          ))}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Si el dolor baja a la pierna o no se quita, ve al médico.
  const f = useCurrentFrame();
  const baja = ip(f, [20, 60], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 117], [560, 520])} cy={1040} s={ip(f, [0, 117], [1.15, 1.28])}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={280} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} brazoD={{ e: [200, 60], m: [170, -150], mano: 'señala' }} />
          <Persona r={GODIN} x={800} y={1290} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0], sudor: 1 }}
            brazoD={{ e: [220, 220], m: [120, 330], mano: 'abierta' }} />
          {/* lámina: silueta con rayo que baja por la pierna */}
          <g transform="translate(540,700)" opacity={pop(f, 5)}>
            <rect x={-130} y={-170} width={260} height={360} rx={12} fill="#f4f1ea" {...P} />
            <circle cx={0} cy={-120} r={30} fill="#bfe3f5" stroke={INK} strokeWidth={4} />
            <rect x={-44} y={-86} width={88} height={130} rx={24} fill="#bfe3f5" stroke={INK} strokeWidth={4} />
            <rect x={-40} y={40} width={34} height={120} rx={14} fill="#bfe3f5" stroke={INK} strokeWidth={4} /><rect x={6} y={40} width={34} height={120} rx={14} fill="#bfe3f5" stroke={INK} strokeWidth={4} />
            <path d={`M20,20 L30,${20 + baja * 50} L16,${40 + baja * 60} L28,${60 + baja * 90}`} fill="none" stroke="#e8303a" strokeWidth={8} strokeLinejoin="round" />
            <circle cx={22} cy={20} r={16} fill="#ff3a3a" opacity={0.4 + 0.3 * Math.sin(f / 3)} />
          </g>
          <g transform={`translate(800,560) scale(${pop(f, 80)})`}>
            <circle r={100} fill="#fff" opacity={0.15} /><circle r={64} fill="#fff" {...P} />
            <path d="M-16,-44 L16,-44 L16,-16 L44,-16 L44,16 L16,16 L16,44 L-16,44 L-16,16 L-44,16 L-44,-16 L-16,-16 Z" fill="#e8453a" {...P} strokeWidth={5} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Así que los cuadritos no son un escudo para tu espalda.
  const f = useCurrentFrame();
  const grieta = ip(f, [40, 70], [0, 1]);
  const guino = f > 100;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 155], [560, 520])} cy={ip(f, [0, 155], [1120, 1020])} s={ip(f, [0, 70, 155], [1.1, 1.35, 1.5])}>
        <Gimnasio piso={1600}>
          <Persona r={VALE} x={900} y={1250} s={0.75} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0], ojoGuino: false }} brazoI={{ e: [-200, 100], m: [-120, -30], mano: 'abierta' }} />
          <Godin x={480} y={1130} cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', mira: [0, 0], ojoGuino: guino && f < 150 }}
            brazoI={{ e: [-200, 120], m: [-90, 220], mano: 'puño' }} brazoD={guino ? { e: [240, 60], m: [200, -110], mano: 'puño' } : undefined} cuadritos />
          <EscudoCuadritos x={330} y={1360} s={0.75} grieta={grieta} r={-10} />
          {grieta > 0.5 && <RayoDolor x={640} y={1440} s={0.5} />}
          <Mancuerna x={760} y={1570} s={0.8} c="#e8453a" />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [117, P2, 'barrido'], [207, P3, 'zoom'], [348, P4, 'empuje'], [513, P5, 'iris'], [624, P6, 'destello'],
  [864, P7, 'barrido'], [987, P8, 'zoom'], [1083, P9, 'fundido'], [1200, P10, 'destello'],
];
const CLAVES = ['abdominales', 'espalda', 'sorprender', 'tomografías', 'mil', 'dolor', 'igual', 'proporción', 'menos', 'pequeña', 'trabaja', 'pierna', 'médico', 'escudo'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
