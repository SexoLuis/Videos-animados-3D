/**
 * Tu forma de caminar delata cómo está tu cuerpo entero (2026-12-02) — 44,8 s + remate
 * Protagonista: Doña Rosa (caminando en el parque). Secundarios: la Dra. Lupe, un robot de IA y Don Chema.
 * Estudio del Instituto Weizmann (Nature Medicine, nov-2026): modelo de marcha 3D, ~3 300 adultos, señales de 18 sistemas.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { Parque, Lab3D, Robot, Esqueleto, Icono, Lupa } from '../../lib/Escenas2';
import type { IconoT } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1398;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ROSA = REPARTO.abuela, LUPE = REPARTO.doctora, CHEMA = REPARTO.abuelo;
const ROSA_PASEO: Rasgos = { ...ROSA, ropa: 'sudadera', color: '#9a5ab8', colorS: '#7a4098', color2: '#f4ecd8', manga: 'larga', extras: ['perlas'] };
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };

/** Persona caminando: piernas con pantalón y tenis que se mueven bajo el torso, rebote y brazos que se balancean */
const Caminante: React.FC<{ r: Rasgos; x: number; y: number; s?: number; vel?: number; cabeza?: any; pantalon?: string; tenis?: string; brazos?: boolean; brazoD?: Brazo; huellas?: boolean }> = ({ r, x, y, s = 1, vel = 1, cabeza = {}, pantalon = '#3a4a7a', tenis = '#ff5a7a', brazos = true, brazoD, huellas = false }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 6 * vel);
  const bob = Math.abs(Math.cos(f / 6 * vel)) * 10;
  const pierna = (sg: number) => {
    const ang = sg * a * 22;
    return (
      <g transform={`translate(${sg * 60},400) rotate(${ang})`}>
        <rect x={-46} y={0} width={92} height={320} rx={36} fill={pantalon} {...P} />
        <path d="M-56,300 L60,300 Q90,300 90,330 L90,350 L-56,350 Z" fill={tenis} {...P} />
        <rect x={-56} y={340} width={146} height={16} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y - bob * s}) scale(${s})`}>
      <ellipse cx={0} cy={770 + bob} rx={200} ry={24} fill="#000" opacity={0.2} />
      {pierna(-1)}{pierna(1)}
      <Persona r={r} x={0} y={0} cabeza={cabeza}
        brazoI={brazos ? { e: [-210, 200 - a * 20], m: [-170 - a * 60, 380], mano: 'puño' } : undefined}
        brazoD={brazoD ?? (brazos ? { e: [210, 200 + a * 20], m: [170 + a * 60, 380], mano: 'puño' } : undefined)} />
    </g>
  );
};

/** Huella de tenis */
const Huella: React.FC<{ x: number; y: number; s?: number; o?: number; brillo?: boolean }> = ({ x, y, s = 1, o = 1, brillo = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {brillo && <ellipse rx={70} ry={30} fill="#7affd9" opacity={0.35} />}
    <ellipse rx={46} ry={18} fill={brillo ? '#7affd9' : '#c8a060'} stroke={INK} strokeWidth={3} />
    {[-24, -8, 8].map((hx) => <circle key={hx} cx={hx + 40} cy={-10} r={6} fill={brillo ? '#7affd9' : '#c8a060'} stroke={INK} strokeWidth={2} />)}
  </g>
);

/** Rayo de escaneo que recorre el cuerpo */
const Escaneo: React.FC<{ x: number; y0: number; y1: number; w?: number; p: number }> = ({ x, y0, y1, w = 520, p }) => {
  const y = y0 + (y1 - y0) * p;
  return <g opacity={p > 0 && p < 1 ? 1 : 0}><rect x={x - w / 2} y={y - 60} width={w} height={60} fill="#7affd9" opacity={0.18} /><line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke="#7affd9" strokeWidth={8} /></g>;
};

/** Pastel (edad) y báscula (peso) en tarjetas */
const Tarjeta: React.FC<{ x: number; y: number; s?: number; c?: string; children?: React.ReactNode }> = ({ x, y, s = 1, c = '#f4f1ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-130} y={-150} width={260} height={300} rx={20} fill={c} {...P} />
    {children}
  </g>
);
const Pastel: React.FC = () => (
  <g>
    <rect x={-80} y={-20} width={160} height={90} rx={12} fill="#f59ac0" {...P} strokeWidth={5} />
    <path d="M-80,-6 q20,18 40,0 q20,18 40,0 q20,18 40,0 q20,18 40,0" fill="#fff" stroke={INK} strokeWidth={4} />
    {[-40, 0, 40].map((vx) => <g key={vx}><rect x={vx - 6} y={-64} width={12} height={44} fill="#6ec8ff" stroke={INK} strokeWidth={3} /><ellipse cx={vx} cy={-76} rx={8} ry={13} fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
const Bascula: React.FC = () => (
  <g>
    <rect x={-90} y={-30} width={180} height={90} rx={18} fill="#c8d4e4" {...P} strokeWidth={5} />
    <rect x={-50} y={-14} width={100} height={36} rx={8} fill="#2a3a5a" stroke={INK} strokeWidth={4} />
    <path d="M-30,10 L20,-4" stroke="#7affd9" strokeWidth={5} />
  </g>
);

/** Semáforo de aviso */
const Semaforo: React.FC<{ x: number; y: number; s?: number; luz: number }> = ({ x, y, s = 1, luz }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={150} width={28} height={300} fill="#3a3a4a" {...P} strokeWidth={4} />
    <rect x={-70} y={-170} width={140} height={330} rx={30} fill="#2a2a36" {...P} />
    {['#ff5a5a', '#ffd23f', '#7ed957'].map((c, i) => <g key={c}>{luz === i && <circle cx={0} cy={-100 + i * 100} r={70} fill={c} opacity={0.25} />}<circle cx={0} cy={-100 + i * 100} r={40} fill={luz === i ? c : mix(c, '#222', 0.7)} stroke={INK} strokeWidth={4} /></g>)}
  </g>
);

const ICONOS: IconoT[] = ['azucar', 'corazon', 'luna', 'pulmon', 'hueso', 'cerebro', 'rinon', 'ojo', 'musculo', 'gota', 'estomago', 'termometro', 'azucar', 'corazon', 'pulmon', 'hueso', 'cerebro', 'musculo'];
const COLS = ['#ffe8a0', '#ffd0d8', '#d8e0ff', '#ffe0f0', '#f4f1ea', '#ffd8ec', '#ffd8d0', '#e0f4ff', '#ffd8d8', '#ffe0e0', '#ffe0e8', '#fff0d0'];

// =============== planos ===============
const P1: React.FC = () => { // Tu forma de caminar delata cómo está tu cuerpo entero.
  const f = useCurrentFrame();
  const scan = ip(f, [40, 95], [0, 1], (t) => t);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 108], [540, 560])} cy={ip(f, [0, 40, 108], [760, 1060, 1100])} s={ip(f, [0, 40, 108], [2.0, 1.1, 1.0])}>
        <Parque camino={1540}>
          {[0, 1, 2, 3].map((k) => <Huella key={k} x={80 + k * 120} y={1620 + (k % 2) * 40} s={0.8} o={0.6} />)}
          <Caminante r={ROSA_PASEO} x={560} y={880} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.5, 0] }} />
          {/* rayitos de movimiento */}
          {[0, 1, 2].map((k) => <line key={k} x1={300} x2={370} y1={1000 + k * 60} y2={1000 + k * 60} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
          <Escaneo x={560} y0={680} y1={1560} p={scan} />
          {[['cerebro', 560, 640, 45], ['corazon', 430, 1020, 60], ['pulmon', 700, 1000, 65], ['estomago', 560, 1180, 75], ['hueso', 470, 1400, 85], ['musculo', 660, 1420, 90]].map(([t, ix, iy, t0], i) => (
            <g key={i} opacity={ip(f, [t0 as number, (t0 as number) + 8], [0, 1])}><Icono x={ix as number} y={iy as number} s={0.55 * pop(f, t0 as number)} t={t as IconoT} c={COLS[i]} /></g>
          ))}
        </Parque>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y no hablo solo de tus piernas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 69], [1560, 1500, 1200])} s={ip(f, [0, 30, 69], [2.0, 1.9, 1.1])}>
        <Parque camino={1540}>
          {[0, 1, 2, 3, 4].map((k) => <Huella key={k} x={-60 + k * 140} y={1650 + (k % 2) * 40} s={0.9} brillo={k > 2} />)}
          <Caminante r={ROSA_PASEO} x={540} y={900} s={0.85} vel={1.2} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 1] }} />
          {f > 35 && <g opacity={ip(f, [35, 50], [0, 1])}>
            {[[300, 900, 'corazon'], [780, 900, 'cerebro'], [260, 1180, 'pulmon'], [820, 1180, 'luna']].map(([ix, iy, t], i) => <Icono key={i} x={ix as number} y={iy as number} s={0.5 * pop(f, 38 + i * 4)} t={t as IconoT} c={COLS[i + 2]} />)}
          </g>}
        </Parque>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // En Israel, científicos del Instituto Weizmann grabaron en tres dimensiones a más de tres mil adultos caminando.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [110, 190], [0, 3000]));
  const cast = [REPARTO.oficinista, REPARTO.deportista, REPARTO.abuelo, REPARTO.pareja];
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 213], [520, 580])} cy={1080} s={ip(f, [0, 100, 213], [1.2, 1.0, 1.05])}>
        <Lab3D piso={1480}>
          {cast.map((r, i) => {
            const x = ((f * 3.5 + i * 330) % 1500) - 200;
            return (
              <g key={i}>
                <Caminante r={r} x={x} y={900 + (i % 2) * 20} s={0.45} vel={1 + i * 0.1} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} />
                <g opacity={0.8}><Esqueleto x={x} y={1080 + (i % 2) * 20} s={0.62} fase={f / 6 * (1 + i * 0.1)} /></g>
              </g>
            );
          })}
        </Lab3D>
        {f > 110 && <g><circle cx={540} cy={1660} r={150} fill="#7affd9" opacity={0.12} /><Cifra x={540} y={1730} texto={n.toLocaleString('es-MX')} s={0.8 * pop(f, 110)} /></g>}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Una inteligencia artificial aprendió a leer cada movimiento:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 114], [1.25, 1.1])}>
        <Lab3D piso={1520}>
          {/* pantalla grande con la traza del esqueleto */}
          <rect x={120} y={560} width={840} height={520} rx={30} fill="#2a2a36" {...P} />
          <rect x={150} y={590} width={780} height={460} rx={16} fill="#0e2a2e" />
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={150} x2={930} y1={620 + i * 56} y2={620 + i * 56} stroke="#1e4a4e" strokeWidth={3} />)}
          <g opacity={0.35}>{[0, 1, 2].map((k) => <Esqueleto key={k} x={340 + k * 120} y={860} s={0.5} fase={f / 6 - k} c="#7affd9" />)}</g>
          <Esqueleto x={700} y={860} s={0.55} fase={f / 6} />
          <path d={Array.from({ length: 30 }).map((_, k) => `${k ? 'L' : 'M'}${170 + k * 25},${1010 + Math.sin(k * 0.6 + f / 5) * 22}`).join(' ')} fill="none" stroke="#ffd23f" strokeWidth={5} />
          <Robot x={540} y={1250} s={0.85} ojos="escanea" brazo={0.4} />
        </Lab3D>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // cadera, torso, brazos y pasos.
  const f = useCurrentFrame();
  const partes = ['cadera', 'torso', 'brazos', 'pies'];
  const t = [2, 22, 38, 62];
  const act = t.filter((x) => f >= x).length - 1;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 90], [1.1, 1.2])}>
        <Lab3D piso={1520}>
          <circle cx={540} cy={1060} r={420} fill="#7affd9" opacity={0.06} />
          <Esqueleto x={540} y={1100} s={1.3} fase={f / 6} resalta={act >= 0 ? [partes[act]] : []} />
          {act >= 0 && <g transform={`translate(880,${[1060, 820, 880, 1430][act]})`}><Lupa x={0} y={0} s={0.6 * pop(f, t[act])}><circle r={60} fill="#ffd23f" opacity={0.5} /></Lupa></g>}
        </Lab3D>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Ese andar se relacionó con señales de dieciocho sistemas del cuerpo, desde el azúcar y el corazón hasta el sueño.
  const f = useCurrentFrame();
  const destaca: Record<number, number> = { 0: 133, 1: 152, 2: 184 }; // azúcar, corazón, luna
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 207], [1.15, 1.0])}>
        <TejidoCuerpo tono={0.2}>
          <Esqueleto x={540} y={1100} s={0.9} fase={f / 6} />
          {ICONOS.map((ic, i) => {
            const a = (i / 18) * Math.PI * 2 - Math.PI / 2;
            const ix = 540 + Math.cos(a) * 400, iy = 1080 + Math.sin(a) * 520;
            const t0 = 20 + i * 4;
            const grande = destaca[i] !== undefined && f > destaca[i];
            return (
              <g key={i}>
                <line x1={540} y1={1040} x2={ix} y2={iy} stroke="#7affd9" strokeOpacity={0.35 * pop(f, t0)} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-f * 2} />
                <Icono x={ix} y={iy} s={(grande ? 0.8 : 0.5) * pop(f, t0) * (grande ? 1 + 0.1 * Math.sin(f / 3) : 1)} t={ic} c={COLS[i % 12]} />
              </g>
            );
          })}
          {f > 60 && <Cifra x={540} y={1110} texto="18" s={0.9 * pop(f, 60)} o={0.95} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Las piernas hablaban más del metabolismo; el torso, del sueño y los hábitos.
  const f = useCurrentFrame();
  const segunda = f > 78;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 153], [1.05, 1.12])}>
        <TejidoCuerpo tono={0.3}>
          <rect x={-400} y={-300} width={940} height={2600} fill="#ff8a3a" opacity={segunda ? 0.04 : 0.12} />
          <rect x={540} y={-300} width={940} height={2600} fill="#3a4a9a" opacity={segunda ? 0.25 : 0.06} />
          <line x1={540} y1={480} x2={540} y2={1700} stroke="#fff" strokeOpacity={0.3} strokeWidth={6} strokeDasharray="20 14" />
          <g opacity={segunda ? 0.5 : 1}>
            <Esqueleto x={290} y={1100} s={0.85} fase={f / 6} resalta={['pies']} />
            <Icono x={160} y={1580} s={0.55 * pop(f, 10)} t="estomago" c="#ffe0e8" />
            <Icono x={420} y={1580} s={0.55 * pop(f, 18)} t="azucar" c="#ffe8a0" />
            {[0, 1, 2].map((k) => <path key={k} transform={`translate(${200 + k * 90},${720 - ((f * 2 + k * 20) % 60)}) scale(0.5)`} d="M0,40 C-40,40 -44,0 -20,-30 C-14,-10 0,-10 0,-22 C0,-50 16,-60 10,-80 C44,-56 50,-20 38,6 C30,28 18,40 0,40 Z" fill="#ff6a3a" stroke={INK} strokeWidth={6} />)}
          </g>
          <g opacity={segunda ? 1 : 0.5}>
            <Esqueleto x={790} y={1100} s={0.85} fase={f / 6 + 1} resalta={segunda ? ['torso'] : []} />
            <Icono x={660} y={1580} s={0.55 * pop(f, 80)} t="luna" c="#d8e0ff" />
            {/* taza de café = hábitos */}
            <g transform={`translate(920,1590) scale(${0.9 * pop(f, 100)})`}>
              <circle r={70} fill="#fff0d0" {...P} />
              <path d="M-30,-20 L30,-20 L24,30 L-24,30 Z" fill="#8a5a3a" stroke={INK} strokeWidth={5} />
              <path d="M30,-10 q22,4 16,24 q-4,10 -20,8" fill="none" stroke={INK} strokeWidth={6} />
            </g>
            {segunda && [0, 1].map((k) => <g key={k} transform={`translate(${740 + k * 110},${700 - ((f + k * 20) % 50)})`}>{[0, 1].map((z) => <path key={z} d={`M${z * 24},${-z * 30} h22 l-22,22 h22`} fill="none" stroke="#fff" strokeWidth={6} />)}</g>)}
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y sumó información aunque ya se supiera la edad y el peso.
  const f = useCurrentFrame();
  const suma = ip(f, [20, 60], [0, 1]);
  const barra = ip(f, [55, 100], [0.45, 0.8]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 114], [1.1, 1.2])}>
        <TejidoCuerpo tono={0.4}>
          <rect x={-400} y={1420} width={1880} height={900} fill="#5a3424" {...P} />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-400} x2={1480} y1={1460 + i * 60} y2={1460 + i * 60} stroke="#000" strokeOpacity={0.25} strokeWidth={4} />)}
          <Tarjeta x={220} y={1240} s={0.85}><Pastel /></Tarjeta>
          <Tarjeta x={540} y={1240} s={0.85}><Bascula /></Tarjeta>
          <g transform={`translate(${lin(suma, [0, 1], [1100, 860])},1240) rotate(${(1 - suma) * 20})`}>
            <Tarjeta x={0} y={0} s={0.85} c="#dff8f0">{[0, 1, 2].map((k) => <Huella key={k} x={-50 + k * 50} y={60 - k * 60} s={0.7} brillo />)}</Tarjeta>
          </g>
          {/* gráfica de precisión que sube */}
          <g transform="translate(540,760)">
            <rect x={-300} y={-200} width={600} height={300} rx={20} fill="#f4f1ea" {...P} />
            <rect x={-200} y={60 - 220 * 0.45} width={120} height={220 * 0.45} rx={8} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
            <rect x={60} y={60 - 220 * barra} width={120} height={220 * barra} rx={8} fill="#7ed957" stroke={INK} strokeWidth={4} />
            <line x1={-260} x2={260} y1={62} y2={62} stroke={INK} strokeWidth={6} />
            {barra > 0.7 && <path d="M120,-200 l0,-30 M100,-210 l20,-20 l20,20" fill="none" stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />}
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Todavía no sirve para diagnosticar a nadie, pero podría avisar antes de que algo falle.
  const f = useCurrentFrame();
  const aviso = f > 75;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 159], [560, 520])} cy={1040} s={ip(f, [0, 159], [1.15, 1.25])}>
        <Consultorio piso={1440}>
          <Persona r={LUPE} x={300} y={1260} s={0.85} cabeza={{ boca: aviso ? 'sonrisa' : 'plana', cejas: aviso ? 'normal' : 'enojo', mira: [1, 0] }}
            brazoD={aviso ? { e: [200, 60], m: [170, -150], mano: 'señala' } : { e: [230, 40], m: [330, 0], mano: 'abierta' }} />
          <Robot x={720} y={1080} s={0.7} ojos={aviso ? 'feliz' : 'susto'} brazo={aviso ? 0 : 0.6} />
          {!aviso && <g transform="translate(860,820) rotate(-20)"><path d="M0,0 Q-40,60 -20,140 Q0,180 30,150 Q60,110 20,60" fill="none" stroke={INK} strokeWidth={10} /><circle cx={-20} cy={150} r={18} fill="#c8ccd8" stroke={INK} strokeWidth={4} /></g>}
          {aviso && <Semaforo x={900} y={760} s={0.6 * pop(f, 76)} luz={1} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Así que cuidado: tu caminado te está echando de cabeza.
  const f = useCurrentFrame();
  const guino = f > 100;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 171], [560, 520])} cy={ip(f, [0, 171], [1140, 1080])} s={ip(f, [0, 70, 171], [1.0, 1.2, 1.4])}>
        <Parque camino={1540}>
          {[0, 1, 2, 3, 4, 5].map((k) => <Huella key={k} x={-40 + k * 110} y={1640 + (k % 2) * 40} s={0.8} brillo />)}
          <Persona r={CHEMA} x={900} y={1230} s={0.6} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} brazoD={{ e: [200, 40], m: [180, -130 + Math.sin(f / 4) * 20], mano: 'abierta' }} />
          {/* robot espía detrás del arbusto con libreta */}
          <Robot x={170} y={1160} s={0.5} ojos="escanea" libreta />
          <ellipse cx={170} cy={1420} rx={170} ry={90} fill="#3a9a3a" {...P} />
          <Caminante r={ROSA_PASEO} x={560} y={880} s={0.85} vel={guino ? 0.3 : 1}
            cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [-1, 0], ojoGuino: guino && f < 160 }}
            brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [108, P2, 'barrido'], [177, P3, 'zoom'], [390, P4, 'iris'], [504, P5, 'destello'], [594, P6, 'zoom'],
  [801, P7, 'barrido'], [954, P8, 'empuje'], [1068, P9, 'fundido'], [1227, P10, 'destello'],
];
const CLAVES = ['caminar', 'piernas', 'Weizmann', 'mil', 'artificial', 'cadera', 'dieciocho', 'sueño', 'metabolismo', 'torso', 'edad', 'diagnosticar', 'avisar', 'cabeza'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
