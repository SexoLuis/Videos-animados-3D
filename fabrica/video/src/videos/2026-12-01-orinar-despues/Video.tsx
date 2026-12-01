/**
 * ¿Sirve orinar después de la intimidad? (2026-12-01) — 35 s
 * Protagonista: Sofi (con el barbudo). Secundaria: Dra. Lupe. Sin anatomía explícita: la uretra es una pista corta
 * y un tobogán; la vejiga, un globo con ojitos.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, INK, SW, mix, rnd, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Bacteria, Corazones, Corazon, Cifra, CamaPareja } from '../../lib/Utileria';
import { Laboratorio } from '../../lib/Lugares';
import { Tapiz, Piso } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
const SOFI_BATA = { ...SOFI, ropa: 'albornoz' as const, color: '#f4c8d8', colorS: '#e0a8bc', manga: 'larga' as const };

/** Vejiga: globo rosado con ojitos */
const Vejiga: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'susto' | 'feliz' }> = ({ x, y, s = 1, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + Math.sin(f / 10) * 0.02)})`}>
      <path d="M0,-130 C90,-130 130,-60 130,10 C130,90 70,130 0,130 C-70,130 -130,90 -130,10 C-130,-60 -90,-130 0,-130 Z" fill="#f4a0b8" {...P} />
      <ellipse cx={-50} cy={-70} rx={30} ry={14} fill="#fff" opacity={0.45} />
      {[-36, 36].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={0} rx={22} ry={ojos === 'susto' ? 30 : 26} fill="#fff" {...P} strokeWidth={5} />
          {ojos === 'feliz' ? <path d={`M${ex - 14},4 Q${ex},-12 ${ex + 14},4`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /> : <circle cx={ex} cy={ojos === 'susto' ? -2 : 4} r={ojos === 'susto' ? 8 : 11} fill={INK} />}
        </g>
      ))}
      <path d={ojos === 'susto' ? 'M-14,60 Q0,46 14,60 Q0,72 -14,60 Z' : 'M-24,54 Q0,74 24,54'} fill={ojos === 'susto' ? '#7a2030' : 'none'} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Pista corta con meta a cuadros */
const Pista: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g>
    <rect x={x0} y={y - 60} width={x1 - x0} height={120} rx={20} fill="#c0553f" {...P} />
    {Array.from({ length: Math.floor((x1 - x0) / 80) }).map((_, i) => <rect key={i} x={x0 + 20 + i * 80} y={y - 4} width={40} height={8} rx={4} fill="#fff" opacity={0.7} />)}
    {Array.from({ length: 6 }).map((_, i) => <rect key={'m' + i} x={x1 - 40 + (i % 2) * 20} y={y - 60 + Math.floor(i / 2) * 40} width={20} height={40} fill={i % 3 ? '#fff' : INK} />)}
  </g>
);

/** Puerta de baño */
const PuertaBaño: React.FC<{ x: number; y: number; abre?: number }> = ({ x, y, abre = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-150} y={-420} width={300} height={560} rx={12} fill="#2a1a20" {...P} />
    <rect x={-150} y={-420} width={300 * (1 - abre * 0.8)} height={560} rx={12} fill="#c8a070" {...P} />
    <circle cx={-150 + 300 * (1 - abre * 0.8) - 40} cy={-140} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
    {/* ícono de baño: gota (sin texto) */}
    <path d="M0,-360 C18,-330 28,-312 28,-298 A28,28 0 0 1 -28,-298 C-28,-312 -18,-330 0,-360 Z" fill="#6ec8ff" {...P} strokeWidth={4} opacity={1 - abre} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // La uretra de una mujer mide apenas cuatro centímetros.
  const f = useCurrentFrame();
  const mide = ip(f, [20, 60], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 115], [1050, 1000])} s={ip(f, [0, 115], [1.15, 1.0])}>
        <Laboratorio mesa={false}>
          <Persona r={LUPE} x={300} y={1200} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.3] }}
            brazoD={{ e: [230, 100], m: [330, 40], mano: 'puño' }} />
          {/* cinta métrica */}
          <g transform="translate(560,1060)">
            <rect x={0} y={-40} width={420 * mide} height={80} rx={10} fill="#ffd23f" {...P} />
            {Array.from({ length: Math.floor(20 * mide) }).map((_, i) => <line key={i} x1={20 + i * 20} y1={-40} x2={20 + i * 20} y2={i % 5 ? -20 : 0} stroke={INK} strokeWidth={4} />)}
            <rect x={-40} y={-60} width={70} height={120} rx={18} fill="#e8453a" {...P} />
          </g>
          {f > 55 && <Cifra x={760} y={880} texto="4 cm" s={0.75 * pop(f, 55)} />}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Por eso las bacterias tienen un camino muy corto hasta la vejiga.
  const f = useCurrentFrame();
  const corre = ip(f, [20, 80], [0, 1], (x) => x);
  return (
    <Stage fondo="ciruela">
      <Cam cx={500} cy={1110} s={ip(f, [0, 115], [1.3, 1.4])}>
        <Pista x0={160} x1={620} y={1150} />
        <Vejiga x={820} y={1080} s={0.9} ojos={corre > 0.8 ? 'susto' : 'normal'} />
        {[0, 1, 2].map((k) => (
          <Bacteria key={k} x={180 + corre * 400 - k * 70} y={1100 - Math.abs(Math.sin(f / 3 + k)) * 30} s={0.5} c={['#7ed957', '#b07aff', '#6ad0c0'][k]} ojos="feliz" boca="grande" seed={k} />
        ))}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Y durante las relaciones, algunas pueden empujarse justo hacia la entrada.
  const f = useCurrentFrame();
  if (f < 60) {
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <Cam cx={540} cy={960} s={1.2}>
          <CamaPareja hora={2} cobija="#7a4a9a"
            personas={<>
              <Persona r={SOFI} x={650} y={1090} s={0.8} inclina={-10} cabeza={{ boca: 'sonrisa', dormido: true }} />
              <Barbudo x={420} y={1080} s={0.82} inclina={10} cabeza={{ boca: 'sonrisa', dormido: true }} />
            </>}
            encima={<Corazones x={540} y={780} n={5} />} />
        </Cam>
      </Stage>
    );
  }
  const g = f - 60;
  const empuja = ip(g, [10, 50], [0, 1]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(g, [0, 80], [520, 640])} cy={1120} s={ip(g, [0, 80], [1.3, 1.45])}>
        {/* entrada: arco con alfombra roja */}
        <path d="M640,1250 L640,950 Q760,840 880,950 L880,1250 Z" fill="#2a1a2a" {...P} />
        <rect x={600} y={1240} width={320} height={30} rx={10} fill="#c0553f" {...P} strokeWidth={4} />
        {/* carrito chocón que empuja */}
        <g transform={`translate(${200 + empuja * 220},1160)`}>
          <rect x={-90} y={-40} width={180} height={90} rx={30} fill="#ff5aa0" {...P} />
          <Corazon x={0} y={-60} s={0.45} />
        </g>
        {[0, 1].map((k) => <Bacteria key={k} x={420 + empuja * 230 + k * 60} y={1120 - k * 60} s={0.45} c={['#7ed957', '#6ad0c0'][k]} ojos={empuja > 0.5 ? 'susto' : 'feliz'} boca="o" seed={k} />)}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // La idea de orinar después es simple: el chorro las arrastra de regreso, como un tobogán en reversa.
  const f = useCurrentFrame();
  const agua = lin(f, [60, 80], [0, 1]);
  const baja = ip(f, [80, 160], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 190], [1000, 1080])} s={ip(f, [0, 190], [1.05, 0.98])}>
        {/* tobogán de parque acuático */}
        <path d="M860,700 C860,900 300,950 300,1150 C300,1350 760,1380 760,1600" fill="none" stroke={INK} strokeWidth={150} strokeLinecap="round" />
        <path d="M860,700 C860,900 300,950 300,1150 C300,1350 760,1380 760,1600" fill="none" stroke="#3f7fe0" strokeWidth={132} strokeLinecap="round" />
        <path d="M860,700 C860,900 300,950 300,1150 C300,1350 760,1380 760,1600" fill="none" stroke="#9fe4ff" strokeWidth={60 * agua} strokeLinecap="round" strokeDasharray="60 40" strokeDashoffset={-f * 12} opacity={0.9} />
        <Vejiga x={880} y={600} s={0.6} ojos={agua > 0 ? 'feliz' : 'normal'} />
        {[0, 1, 2].map((k) => {
          // posición sobre la curva (aproximada) bajando con el chorro
          const t = Math.min(1, baja + k * 0.08);
          const a = 1 - t;
          const x = a * a * a * 860 + 3 * a * a * t * 860 + 3 * a * t * t * 300 + t * t * t * 300;
          const y = a * a * a * 700 + 3 * a * a * t * 900 + 3 * a * t * t * 950 + t * t * t * 1150;
          const t2 = Math.max(0, (baja - 0.6) / 0.4);
          const fx = t2 > 0 ? 300 + (760 - 300) * t2 : x, fy = t2 > 0 ? 1150 + (1600 - 1150) * t2 : y;
          return <Bacteria key={k} x={fx} y={fy - 40} s={0.4} c={['#7ed957', '#b07aff', '#6ad0c0'][k]} ojos={baja > 0.2 ? 'susto' : 'feliz'} boca="o" seed={k} />;
        })}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // ¿Funciona? La evidencia es más débil de lo que crees: pocos estudios, y pequeños.
  const f = useCurrentFrame();
  const sale = ip(f, [40, 70], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 185], [540, 620])} cy={1050} s={ip(f, [0, 100, 185], [1.0, 1.0, 1.25])}>
        <Laboratorio>
          <Persona r={LUPE} x={300} y={1150} s={0.85} cabeza={{ boca: f > 80 ? 'ondulada' : 'sonrisa', cejas: f > 80 ? 'preocupado' : 'arriba', mira: [1, 0.5] }}
            brazoD={{ e: [230, 120], m: [380, 60], mano: 'abierta' }} />
          {/* mesa con la "pila" de estudios: una hojita */}
          <rect x={560} y={1220} width={420} height={40} rx={10} fill="#8a5a3a" {...P} />
          <g transform={`translate(760,${1220 - sale * 30})`}>
            <rect x={-30} y={-40} width={60} height={40} rx={4} fill="#fff" {...P} strokeWidth={4} />
            <line x1={-18} y1={-26} x2={18} y2={-26} stroke="#8a8a9a" strokeWidth={4} /><line x1={-18} y1={-14} x2={10} y2={-14} stroke="#8a8a9a" strokeWidth={4} />
          </g>
          {/* lupa gigante */}
          {f > 80 && (
            <g transform={`translate(${ip(f, [80, 110], [1100, 800])},1120) rotate(-20)`}>
              <circle r={90} fill="#cfeaff" fillOpacity={0.3} {...P} strokeWidth={12} />
              <rect x={-12} y={90} width={24} height={130} rx={10} fill="#6b4a3a" {...P} strokeWidth={5} />
            </g>
          )}
          {f > 120 && <Cifra x={760} y={880} texto="1" s={0.75 * pop(f, 120)} />}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Pero no hace daño. Y si las infecciones se repiten, ve al médico.
  const f = useCurrentFrame();
  if (f < 38) {
    return (
      <Stage fondo="ciruela">
        <Cam cx={540} cy={1000} s={1.1}>
          <g transform={`translate(540,1000) scale(${pop(f, 2)})`}>
            <circle r={190} fill="#7ed957" {...P} />
            <path d="M-90,0 L-24,66 L100,-64" fill="none" stroke="#fff" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </Cam>
      </Stage>
    );
  }
  const g = f - 38;
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1060} s={ip(g, [0, 92], [0.98, 1.08])}>
        <rect x={-300} y={-200} width={1680} height={1700} fill="#2a5a5a" />
        <Tapiz y0={-200} y1={1450} color="#3a7070" />
        <Piso y={1500} color="#1f3a3a" />
        <Persona r={LUPE} x={300} y={1150} s={0.9} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} brazoD={{ e: [220, 80], m: [340, 20], mano: 'abierta' }} />
        <Persona r={SOFI} x={790} y={1200} s={0.8} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [-1, 0] }} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Así que después del romance... una visita rápida al baño. (+ remate)
  const f = useCurrentFrame();
  // 0-60 Sofi en bata camina de puntitas · 60-90 entra y la puerta se cierra · 90-130 cadena · 130+ sale feliz con pulgar
  const camina = ip(f, [0, 60], [0, 1]);
  const abre = f < 60 ? 0 : f < 75 ? lin(f, [60, 70], [0, 1]) : f < 90 ? lin(f, [75, 88], [1, 0]) : f < 130 ? 0 : lin(f, [130, 140], [0, 1]);
  const dentro = f >= 72 && f < 135;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 60, 175], [440, 640, 660])} cy={ip(f, [0, 175], [1000, 920])} s={ip(f, [0, 130, 175], [1.0, 1.1, 1.35])}>
        <rect x={-300} y={-200} width={1680} height={1700} fill="#4a2a4a" />
        <Tapiz y0={-200} y1={1450} color="#5a3a5a" />
        <Piso y={1500} color="#2e1a24" />
        <PuertaBaño x={820} y={1380} abre={abre} />
        {!dentro && (
          <Persona r={SOFI_BATA} x={f < 135 ? 260 + camina * 420 : 680} y={1150 - Math.abs(Math.sin(f / 3)) * (f < 60 ? 14 : 0)} s={0.75}
            cabeza={f < 135 ? { boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] } : { boca: 'grande', cejas: 'normal', mira: [0, 0], ojoGuino: f > 150 }}
            brazoD={f >= 135 ? { e: [230, 40], m: [260, -110], mano: 'puño' } : undefined} />
        )}
        {f > 95 && f < 130 && [0, 1, 2].map((k) => {
          const p = ((f - 95 + k * 8) % 24) / 24;
          return <circle key={k} cx={820 + (k - 1) * 40} cy={1000 - p * 80} r={14} fill="#9fe4ff" opacity={1 - p} />;
        })}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [115, P2, 'barrido'], [230, P3, 'fundido'], [370, P4, 'zoom'], [560, P5, 'barrido'], [745, P6, 'destello'], [875, P7, 'iris'],
];
const CLAVES = ['cuatro', 'vejiga', 'relaciones', 'entrada', 'orinar', 'tobogán', 'débil', 'pequeños', 'daño', 'médico', 'romance', 'baño'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
