/**
 * PRUEBA estilo «caricatura tipo palitos» — ¿Por qué ves mejor en la oscuridad después de unos minutos? (2026-12-01), ~37 s.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ip, lin, pop, shake, Video, PlanoDef } from '../../lib/base';
import { PStage, PCam, Oscuridad, Polvo, CabezaPalito, Palito, Pasillo, Sombra, Alerta, Ondas, TINTA, hash, flicker, puntaLinterna } from '../../palitos/Palitos';
import { Cifra } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1104;
const st = { stroke: TINTA, strokeWidth: 6, strokeLinejoin: 'round' as const };
const COLS = ['#e8453a', '#5ac85a', '#3f7fe0'];

/** Cono (célula de la retina) con casco de color */
const ConoCel: React.FC<{ x: number; y: number; s?: number; c: string; brazo?: number }> = ({ x, y, s = 1, c, brazo = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-150 L70,60 L-70,60 Z" fill="#d8dce4" {...st} />
    <path d="M0,-150 L28,-66 L-28,-66 Z" fill={c} {...st} strokeWidth={4} />
    <ellipse cx={-16} cy={-10} rx={6} ry={9} fill={TINTA} /><ellipse cx={16} cy={-10} rx={6} ry={9} fill={TINTA} />
    <path d={`M40,10 l${40 + brazo * 10},${-20 - brazo * 30}`} stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
    <path d="M-30,60 L-30,110 M30,60 L30,110" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** Bastón (célula de la retina): alto y delgado, con visor nocturno */
const BastonCel: React.FC<{ x: number; y: number; s?: number; mareado?: boolean; bombea?: number }> = ({ x, y, s = 1, mareado = false, bombea = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${mareado ? Math.sin(f / 4) * 14 : 0},0,110)`}>
      <rect x={-34} y={-200} width={68} height={260} rx={34} fill="#3a4a7a" {...st} />
      <rect x={-40} y={-150} width={80} height={36} rx={12} fill="#1a2030" {...st} strokeWidth={4} />
      {mareado ? [-14, 14].map((dx) => <path key={dx} d={`M${dx - 8},-132 l16,0 M${dx},-140 l0,16`} stroke="#fff" strokeWidth={4} />)
        : [-14, 14].map((dx) => <circle key={dx} cx={dx} cy={-132} r={9} fill="#7eff8a" />)}
      <path d={`M30,-40 l${40},${-10 + Math.sin(f / 3) * 30 * bombea}`} stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
      <path d="M-18,60 L-18,110 M18,60 L18,110" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Tanque de pigmento (rodopsina, morado) con nivel 0-1 */
const Tanque: React.FC<{ x: number; y: number; nivel: number }> = ({ x, y, nivel }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-70} y={-260} width={140} height={280} rx={20} fill="#1a1e28" {...st} />
    <rect x={-56} y={-246 + 252 * (1 - nivel)} width={112} height={252 * nivel} rx={14} fill="#8a4ad0" />
    <rect x={-50} y={-240} width={18} height={240} rx={8} fill="#fff" opacity={0.12} />
  </g>
);

/** Reloj de pared simple (manecillas) */
const RelojP: React.FC<{ x: number; y: number; min: number }> = ({ x, y, min }) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={110} fill="#d8dce4" {...st} strokeWidth={8} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-92} x2={0} y2={-78} stroke={TINTA} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-80} stroke={TINTA} strokeWidth={8} strokeLinecap="round" transform={`rotate(${min * 6})`} />
    <line x1={0} y1={0} x2={0} y2={-50} stroke={TINTA} strokeWidth={10} strokeLinecap="round" transform={`rotate(${min * 0.5})`} />
    <circle r={10} fill={TINTA} />
  </g>
);

/** Trapeador con cubeta (la «silueta» del final) */
const Trapeador: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-80,0 L80,0 L66,-140 L-66,-140 Z" fill="#5a6a7a" {...st} />
    <line x1={10} y1={-140} x2={40} y2={-620} stroke="#8a6a4a" strokeWidth={16} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-30 + i * 8},-150 q${-10 + i * 3},40 ${-20 + i * 6},70`} stroke="#c8ccd4" strokeWidth={8} fill="none" strokeLinecap="round" />)}
  </g>
);

const P1: React.FC = () => { // Al apagar la luz quedas ciego, pero en minutos vuelves a ver.
  const f = useCurrentFrame();
  const off = f > 22;
  const p = { x: 540, y: 1650, s: 1.25, aim: -105, torch: true, mochila: true, expr: (off ? 'alerta' : 'neutral') as any, eyeSize: off ? lin(f, [22, 110], [0.8, 1.6]) : 1 };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage>
      <PCam cx={540} cy={ip(f, [0, 125], [1150, 1050])} s={ip(f, [0, 125], [1.0, 1.3])}>
        <Pasillo vy={760} fluo={0} />
        <Palito {...p} />
        <Oscuridad luces={off ? [] : [{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 1100, abre: 16 }]} opacidad={off && f < 50 ? ip(f, [22, 28, 50], [0.5, 0.97, 0.5]) : 0.82} forzar={off && f < 50} />
        {off && f < 70 && [-24, 24].map((dx) => <ellipse key={dx} cx={540 + dx} cy={1650 - 1.25 * 420} rx={8} ry={12} fill="#fff" opacity={0.85} />)}
      </PCam>
    </PStage>
  );
};

const P2: React.FC = () => { // Tus ojos tienen dos equipos: los conos, para la luz y los colores, y los bastones, para la oscuridad.
  const f = useCurrentFrame();
  return (
    <PStage bg="#118ab2">
      <PCam cx={540} cy={1050} s={ip(f, [0, 205], [1.15, 1.0])} ruido={0.5}>
        {/* ojo gigante al fondo */}
        <circle cx={540} cy={760} r={330} fill="#e8ecf2" {...st} strokeWidth={10} />
        <circle cx={540} cy={760} r={150} fill="#4a6a8a" {...st} />
        <circle cx={540} cy={760} r={70} fill={TINTA} />
        <circle cx={500} cy={720} r={22} fill="#fff" />
        {/* equipo de los conos (izquierda) y de los bastones (derecha) */}
        {COLS.map((c, i) => f > 55 && <ConoCel key={i} x={150 + i * 130} y={1480} s={0.9 * pop(f, 55 + i * 5)} c={c} />)}
        {[0, 1, 2].map((i) => f > 128 && <BastonCel key={'b' + i} x={700 + i * 130} y={1480} s={0.95 * pop(f, 128 + i * 5)} />)}
        <Oscuridad luces={[{ tipo: 'punto', x: 300, y: 1400, r: 420, fuerza: f > 55 ? 0.9 : 0 }, { tipo: 'punto', x: 830, y: 1400, r: 420, fuerza: f > 128 ? 0.5 : 0 }, { tipo: 'punto', x: 540, y: 760, r: 500, fuerza: 0.7 }]} opacidad={0.75} />
      </PCam>
    </PStage>
  );
};

const P3: React.FC = () => { // Los conos se ajustan primero, en los primeros minutos.
  const f = useCurrentFrame();
  const sube = ip(f, [10, 70], [0, 0.35]);
  return (
    <PStage bg="#118ab2">
      <PCam cx={540} cy={1100} s={ip(f, [0, 100], [1.1, 1.2])}>
        {COLS.map((c, i) => <ConoCel key={i} x={250 + i * 200} y={1450} s={1.1} c={c} brazo={Math.abs(Math.sin(f / 3 + i))} />)}
        {/* medidor de visión */}
        <rect x={860} y={800} width={110} height={600} rx={50} fill="#1a1e28" {...st} />
        <rect x={874} y={800 + 586 * (1 - sube)} width={82} height={586 * sube} rx={40} fill="#ffd690" />
        <RelojP x={300} y={860} min={ip(f, [0, 100], [0, 5])} />
        <Oscuridad luces={[{ tipo: 'punto', x: 450, y: 1350, r: 520, fuerza: 0.6 + sube }]} opacidad={0.8} />
      </PCam>
    </PStage>
  );
};

const P4: React.FC = () => { // Pero los bastones necesitan fabricar un pigmento llamado rodopsina, y tardan unos treinta minutos en estar casi al máximo.
  const f = useCurrentFrame();
  const nivel = ip(f, [20, 210], [0.05, 0.92], (x) => x);
  return (
    <PStage bg="#118ab2">
      <PCam cx={540} cy={1120} s={ip(f, [0, 230], [1.05, 1.0])}>
        {[0, 1, 2].map((i) => <Tanque key={i} x={240 + i * 300} y={1480} nivel={nivel} />)}
        {[0, 1, 2].map((i) => <BastonCel key={i} x={360 + i * 300} y={1500} s={0.75} bombea={1} />)}
        <RelojP x={540} y={760} min={ip(f, [20, 210], [0, 30])} />
        {f > 150 && <Cifra x={540} y={1050} texto="30 min" s={0.65 * pop(f, 150)} />}
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1350, r: 560 + nivel * 400, fuerza: 0.6 + nivel * 0.3 }, { tipo: 'punto', x: 540, y: 760, r: 260, fuerza: 0.7 }]} opacidad={0.82} calido="#c8a0ff" />
      </PCam>
    </PStage>
  );
};

const P5: React.FC = () => { // Y una luz brillante lo deshace en un instante.
  const f = useCurrentFrame();
  const flash = lin(f, [20, 24, 50], [0, 1, 0]);
  const vacio = f > 24;
  return (
    <PStage bg="#118ab2">
      <PCam cx={540} cy={1150} s={1.0}>
        {[0, 1, 2].map((i) => <Tanque key={i} x={240 + i * 300} y={1480} nivel={vacio ? 0.04 : 0.92} />)}
        {[0, 1, 2].map((i) => <BastonCel key={i} x={360 + i * 300} y={1500} s={0.75} mareado={vacio} />)}
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1300, r: 760, fuerza: 0.9 }]} opacidad={0.8} />
      </PCam>
      <rect width={1080} height={1920} fill="#fffbe8" opacity={flash} />
    </PStage>
  );
};

const P6: React.FC = () => { // Por eso los astrónomos usan linternas rojas: la luz roja tenue casi no lo gasta.
  const f = useCurrentFrame();
  const p = { x: 420, y: 1650, s: 1.0, aim: 40, torch: true, expr: 'alivio' as any, turn: 0.3 };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage bg="#3a0ca3">
      <PCam cx={ip(f, [0, 170], [560, 600])} cy={ip(f, [0, 170], [1380, 1340])} s={ip(f, [0, 170], [1.4, 1.5])}>
        <rect x={-300} y={-300} width={1700} height={2400} fill="#3a0ca3" />
        {Array.from({ length: 80 }).map((_, i) => <circle key={i} cx={hash(i) * 1080} cy={hash(i + 9) * 1300} r={1.5 + hash(i + 3) * 3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />)}
        <rect x={-300} y={1650} width={1700} height={600} fill="#2d6a4f" />
        {/* telescopio */}
        <g transform="translate(760,1650)">
          <path d="M-60,0 L0,-260 L60,0 M0,-260 L0,0" stroke={TINTA} strokeWidth={12} fill="none" />
          <g transform="translate(0,-280) rotate(-40)">
            <rect x={-40} y={-30} width={320} height={60} rx={20} fill="#c8ccd4" {...st} />
            <rect x={260} y={-40} width={60} height={80} rx={12} fill="#a8acb4" {...st} />
          </g>
        </g>
        <Palito {...p} />
        <Oscuridad luces={[{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 700, abre: 22, fuerza: 0.85 }, { tipo: 'punto', x: 420, y: 1450, r: 380, fuerza: 0.5 }]} opacidad={0.5} calido="#ff3a2a" />
      </PCam>
    </PStage>
  );
};

const P7: React.FC = () => { // Así que antes de buscar al monstruo... dale media hora a tus ojos. (+ remate)
  const f = useCurrentFrame();
  // 0-90 sus ojos se adaptan y aparece una silueta al fondo · 90-120 enciende la linterna: era un trapeador · 120+ alivio… y en lo oscuro parpadean unos ojos
  const ve = ip(f, [0, 90], [0.97, 0.6]);
  const on = f > 95;
  const p = { x: 380, y: 1650, s: 1.15, aim: -70, torch: true, mochila: true, expr: (f < 95 ? 'miedo' : f < 130 ? 'alivio' : 'alerta') as any, turn: f > 140 ? 0 : 0.5, sudor: f < 95 };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage>
      <PCam cx={ip(f, [0, 95, 179], [560, 600, 520])} cy={ip(f, [0, 179], [1150, 1050])} s={ip(f, [0, 95, 179], [1.0, 1.1, 1.3])}>
        <Pasillo vy={760} fluo={0} />
        <Trapeador x={720} y={1260} s={0.9} />
        {!on && <Sombra x={720} y={1260} s={0.9} o={0.9} />}
        <Palito {...p} />
        <Oscuridad luces={on ? [{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 1100, abre: 18 }] : []} opacidad={on ? 0.8 : ve} />
        {f > 150 && [-22, 22].map((dx) => <ellipse key={dx} cx={180 + dx} cy={1000} rx={10} ry={(f % 36) < 4 ? 1 : 6} fill="#fff3a0" />)}
      </PCam>
    </PStage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [125, P2, 'zoom'], [330, P3, 'fundido'], [430, P4, 'barrido'], [660, P5, 'fundido'], [755, P6, 'iris'], [925, P7, 'fundido'],
];
const CLAVES = ['ciego', 'equipos', 'conos', 'bastones', 'primero', 'rodopsina', 'treinta', 'instante', 'rojas', 'monstruo', 'media'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
