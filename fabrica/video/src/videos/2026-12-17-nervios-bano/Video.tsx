/**
 * ¿Por qué los nervios te mandan al baño? (2026-12-17, tarea diaria: pregunta de la gente) — 46,2 s + remate
 * Receta «ilustrativa»: 27 planos de 1-3 s. Gancho: Vale en la línea de salida → zoom extremo a la panza →
 * intestino que recibe la orden del cerebro (Impacto). Infografías a color: eje cerebro-intestino con cable,
 * nervio vago con etiqueta, mensajeros por un vaso, sala de control en alarma, hormona CRF, gráfica de serotonina,
 * colon con ondas de peristalsis, agua que no alcanza a absorberse, cueva, león, jefe = león, calendario y consultorio.
 * Estilo v6: <Realce> + <Caricatura>. Protagonista: Vale (con El Godín de jefe y la Dra. Lupe).
 * Fuentes: Cleveland Clinic, Well+Good (gastroenterólogo), Healthline.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import { Hormona } from '../../lib/Utileria';
import { Consultorio } from '../../lib/Invierno';
import { Reloj, Comedor, Vela, Plato, SalaControl } from '../../lib/Escenarios';
import { Bano, Parque, Aula } from '../../lib/Escenas2';
import { Oficina, CalendarioPared } from '../../lib/Lugares';
import { Cerebro, Intestino, Mensajero, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Info, Palomita, Tache, VasoTubo } from '../../lib/Cancer';
import { Ejes } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 1442;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const TRIPA = '#f48aa0', TRIPAS = '#d0607a';
const NERVIO = '#ffd23f';
type Br = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const abajoI: Br = { e: [-230, 200], m: [-200, 380] };
const abajoD: Br = { e: [230, 200], m: [200, 380] };
const panza: Br = { e: [-150, 230], m: [40, 300], mano: 'abierta' };

// ======================= utilería =======================
/** Cerebro de Cuerpo.tsx colocado y escalado */
const Cer: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados' | 'sueño'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste'; mira?: [number, number]; audifonos?: boolean }> = ({ x, y, s = 1, ...r }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Cerebro {...r} /></g>
);
const Tripa: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo' | 'cerrados' | 'sueño'; mueve?: number }> = ({ x, y, s = 1, ...r }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Intestino {...r} /></g>
);
const Men: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Mensajero color={c} /></g>
);

/** Inodoro de frente con tapa abierta */
const Inodoro: React.FC<{ x: number; y: number; s?: number; cara?: boolean }> = ({ x, y, s = 1, cara = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={220} ry={30} fill="#000" opacity={0.2} />
    <rect x={-150} y={-330} width={300} height={200} rx={24} fill="#f4f6f8" {...P} />
    <rect x={60} y={-310} width={50} height={20} rx={8} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
    <path d="M-170,-40 Q-170,-120 0,-120 Q170,-120 170,-40 Q160,60 90,110 L110,240 L-110,240 L-90,110 Q-160,60 -170,-40 Z" fill="#f4f6f8" {...P} />
    <ellipse cx={0} cy={-50} rx={140} ry={56} fill="#dfe6ee" {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-40} rx={96} ry={34} fill="#8ad0ff" />
    <path d="M-120,-80 Q-110,30 -60,90" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
    {cara && <g transform="translate(0,40)"><Ojitos sep={44} r={20} tipo="susto" piel="#f4f6f8" /><Boquita y={44} tipo="o" w={22} /></g>}
  </g>
);

/** León caricatura de perfil (mira a la derecha); ruge = abre la boca */
const Leon: React.FC<{ x: number; y: number; s?: number; ruge?: number; corre?: number }> = ({ x, y, s = 1, ruge = 0, corre = 0 }) => {
  const f = useCurrentFrame();
  const pz = Math.sin(f / 2.2) * 30 * corre;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={250} rx={320} ry={30} fill="#000" opacity={0.2} />
      {/* cola */}
      <path d={`M-250,-20 Q-360,${-80 + pz} -330,-170`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d={`M-250,-20 Q-360,${-80 + pz} -330,-170`} fill="none" stroke="#e8a840" strokeWidth={14} strokeLinecap="round" />
      <circle cx={-330} cy={-180} r={30} fill="#a8582a" {...P} strokeWidth={5} />
      {/* patas */}
      {[-170, -90, 100, 180].map((px, i) => <rect key={i} x={px - 30} y={60} width={60} height={180} rx={28} fill="#e8a840" {...P} transform={`rotate(${(i % 2 ? 1 : -1) * pz * 0.6},${px},60)`} />)}
      {/* cuerpo */}
      <ellipse cx={0} cy={0} rx={270} ry={150} fill="#f0b84a" {...P} />
      <ellipse cx={-40} cy={-60} rx={160} ry={50} fill="#fff" opacity={0.25} />
      {/* melena */}
      <g transform="translate(240,-110)">
        {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 140} cy={Math.sin(a) * 140} r={70} fill="#b8602a" {...P} strokeWidth={5} />; })}
        <circle r={150} fill="#b8602a" />
        <circle cx={20} cy={0} r={115} fill="#f0b84a" {...P} />
        <circle cx={-90} cy={-90} r={30} fill="#f0b84a" {...P} strokeWidth={5} />
        {/* ojos enojados */}
        <ellipse cx={-10} cy={-30} rx={22} ry={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-4} cy={-26} r={11} fill={INK} />
        <ellipse cx={60} cy={-30} rx={22} ry={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={66} cy={-26} r={11} fill={INK} />
        <path d="M-40,-66 L20,-46 M90,-66 L40,-46" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <ellipse cx={90} cy={20} rx={30} ry={20} fill="#6a3020" {...P} strokeWidth={5} />
        {/* boca */}
        <path d={`M20,50 Q80,${50 + 70 * ruge} 120,40 Q80,${60 + 20 * ruge} 20,50 Z`} fill="#7a1a2a" {...P} strokeWidth={5} />
        {ruge > 0.3 && <path d="M40,52 l10,16 l10,-14 M80,50 l10,16 l10,-14" fill="#fff" stroke={INK} strokeWidth={3} />}
      </g>
    </g>
  );
};

/** Corte del colon: tubo horizontal con pared muscular; onda = posición de la contracción (0-1); bolo = posición del bolo */
const Colon: React.FC<{ y?: number; onda: number; bolo: number; agua?: number; absorbe?: number; prisa?: number }> = ({ y = 1180, onda, bolo, agua = 0, absorbe = 1, prisa = 0 }) => {
  const f = useCurrentFrame();
  const R = 210;
  const ox = -200 + onda * 1500;
  const rad = (x: number) => R - 90 * Math.exp(-((x - ox) ** 2) / (2 * 70 * 70));
  const xs = Array.from({ length: 41 }).map((_, i) => -200 + i * 37.5);
  const top = xs.map((x, i) => `${i ? 'L' : 'M'}${x},${y - rad(x)}`).join(' ');
  const bot = xs.map((x) => `L${x},${y + rad(x)}`).reverse().join(' ');
  const bx = -100 + bolo * 1300;
  return (
    <g>
      {/* pared exterior (músculo) */}
      <path d={`${top} ${bot.replace(/^L/, 'L')} Z`} fill={TRIPAS} {...P} />
      {xs.filter((_, i) => i % 2 === 0).map((x, i) => <path key={i} d={`M${x},${y - rad(x) + 10} L${x},${y - rad(x) + 50} M${x},${y + rad(x) - 10} L${x},${y + rad(x) - 50}`} stroke="#ff9ab0" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
      {/* luz del tubo */}
      <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${x},${y - rad(x) + 60}`).join(' ') + ' ' + xs.map((x) => `L${x},${y + rad(x) - 60}`).reverse().join(' ') + ' Z'} fill="#ffd8e0" stroke={INK} strokeWidth={5} />
      {/* vellosidades */}
      {xs.map((x, i) => <path key={'v' + i} d={`M${x},${y - rad(x) + 60} q8,18 0,30 M${x},${y + rad(x) - 60} q8,-18 0,-30`} stroke={TRIPA} strokeWidth={10} strokeLinecap="round" fill="none" />)}
      {/* bolo */}
      <g transform={`translate(${bx},${y})`}>
        {prisa > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${-130 - k * 40},${-40 + k * 40} l-80,0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8 * prisa} />)}
        <ellipse rx={110} ry={80} fill="#a8703a" {...P} />
        <ellipse cx={-30} cy={-30} rx={40} ry={16} fill="#fff" opacity={0.3} />
        <Ojitos y={-6} sep={30} r={16} tipo={prisa > 0 ? 'susto' : 'normal'} piel="#a8703a" />
        <Boquita y={34} tipo={prisa > 0 ? 'o' : 'sonrisa'} w={16} />
      </g>
      {/* agua: gotas que deberían salir por la pared */}
      {agua > 0 && Array.from({ length: 8 }).map((_, k) => {
        const u = ((f * 1.4 + k * 11) % 50) / 50;
        const gx = bx - 140 + k * 40;
        const sale = absorbe;
        return <Gota key={k} x={gx - u * 120 * prisa} y={y - 40 + (k % 2) * 60 - u * 230 * sale} s={1.4} o={agua * (1 - u * 0.6)} />;
      })}
    </g>
  );
};

/** Cueva prehistórica con fogata */
const Cueva: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#ff9a4a" />
      <circle cx={820} cy={760} r={120} fill="#ffe27a" opacity={0.8} />
      <path d="M-400,1500 Q200,1380 700,1460 Q1100,1520 1480,1440 L1480,2300 L-400,2300 Z" fill="#c8843a" {...P} />
      {/* palmeras / helechos */}
      {[140, 980].map((px, i) => <g key={i} transform={`translate(${px},1460)`}>
        <path d="M0,0 Q-10,-200 20,-380" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M0,0 Q-10,-200 20,-380" fill="none" stroke="#8a5a2a" strokeWidth={20} strokeLinecap="round" />
        {[-1, 1].map((sg) => [0, 1].map((k) => <path key={sg + '-' + k} d={`M20,-380 q${sg * 120},${-40 + k * 60} ${sg * 220},${40 + k * 60}`} fill="none" stroke="#3a8a3a" strokeWidth={30 - k * 6} strokeLinecap="round" />))}
      </g>)}
      {/* boca de la cueva */}
      <path d="M-400,-300 L1480,-300 L1480,900 Q1300,700 1200,1000 Q1150,1400 1480,1500 L1480,2300 L-400,2300 L-400,1500 Q-150,1420 -120,1000 Q-160,600 -400,700 Z" fill="#6a4a3a" {...P} />
      {[[0, 200], [700, 140], [300, 600], [1000, 380]].map(([rx, ry], i) => <ellipse key={i} cx={rx} cy={ry} rx={90} ry={40} fill="#5a3a2a" />)}
      {/* pinturas rupestres: manos */}
      {[[60, 980], [1040, 1180]].map(([hx, hy], i) => <g key={i} transform={`translate(${hx},${hy}) rotate(${i ? 20 : -20})`} opacity={0.6}>
        <ellipse rx={36} ry={44} fill="#c83a2a" />{[-30, -12, 6, 24].map((dx) => <rect key={dx} x={dx - 6} y={-90} width={14} height={60} rx={7} fill="#c83a2a" />)}
      </g>)}
      {/* fogata */}
      <g transform="translate(540,1660)">
        <circle r={240 + Math.sin(f / 3) * 14} fill="#ffb04a" opacity={0.25} />
        <rect x={-110} y={10} width={220} height={36} rx={16} fill="#7a4a2a" {...P} transform="rotate(12)" />
        <rect x={-110} y={10} width={220} height={36} rx={16} fill="#8a5a3a" {...P} transform="rotate(-12)" />
        <path d={`M-70,20 Q-90,-60 -20,${-140 + Math.sin(f / 2) * 14} Q0,-80 20,${-170 + Math.cos(f / 2) * 16} Q90,-60 70,20 Z`} fill="#ff7a2a" {...P} />
        <path d={`M-34,20 Q-40,-40 0,${-90 + Math.sin(f / 2) * 10} Q40,-40 34,20 Z`} fill="#ffe27a" />
      </g>
      {children}
    </g>
  );
};

/** Mochila pesada */
const Mochila: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse cx={0} cy={170} rx={150} ry={20} fill="#000" opacity={0.2} />
    <path d="M-60,-150 Q0,-210 60,-150" fill="none" stroke={INK} strokeWidth={22} />
    <rect x={-130} y={-150} width={260} height={320} rx={50} fill="#5a7ad0" {...P} />
    <rect x={-90} y={30} width={180} height={110} rx={24} fill="#4a62b0" {...P} strokeWidth={5} />
    <path d="M-100,-110 L-100,120" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.35} />
  </g>
);

/** Ojo de cerebro confundido: signos de interrogación sin texto (curvas) */
const Duda: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y - Math.abs(Math.sin(f / 6)) * 16}) scale(${s})`}>
      <path d="M-30,-40 Q-30,-80 0,-80 Q34,-80 34,-46 Q34,-20 0,-6 L0,20" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d="M-30,-40 Q-30,-80 0,-80 Q34,-80 34,-46 Q34,-20 0,-6 L0,20" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
      <circle cx={0} cy={56} r={14} fill="#fff" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Hoja de examen sobre el pupitre */
const Examen: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={12} fill="#fffaf0" {...P} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-110} y1={-140 + i * 42} x2={i % 3 === 2 ? 40 : 110} y2={-140 + i * 42} stroke="#9ab0d0" strokeWidth={9} strokeLinecap="round" />)}
    <circle cx={-110} cy={-140} r={12} fill="none" stroke="#ff3a4a" strokeWidth={5} />
  </g>
);

/** Pista de atletismo con línea de salida */
const Pista: React.FC<{ children?: React.ReactNode; y0?: number }> = ({ children, y0 = 1420 }) => (
  <g>
    <Parque camino={y0}>
      <rect x={-400} y={y0} width={1880} height={900} fill="#d8603a" {...P} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-400} y1={y0 + 120 + k * 140} x2={1480} y2={y0 + 120 + k * 140} stroke="#fff" strokeWidth={10} />)}
      {Array.from({ length: 8 }).map((_, k) => <rect key={'c' + k} x={700} y={y0 + k * 60} width={60} height={60} fill={k % 2 ? '#fff' : INK} />)}
      {children}
    </Parque>
  </g>
);

// ======================= planos =======================
const P1: React.FC = () => { // Con nervios, tu cerebro le ordena a tu intestino:
  const f = useCurrentFrame();
  const dentro = f >= 42;
  const z = ip(f, [10, 40], [1.0, 5.5]);
  const [sx, sy] = shake(f, 3);
  return (
    <Stage colores={['#ff9a6a', '#3a0a10']} bokeh={false}>
      {!dentro ? (
        <Cam cx={ip(f, [10, 40], [540, 560]) + sx * (f < 10 ? 1 : 0)} cy={ip(f, [10, 40], [1150, 1280]) + sy * (f < 10 ? 1 : 0)} s={z}>
          <Pista>
            <Persona r={VALE} x={540} y={1150} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.4], sudor: 1 }} brazoI={panza} brazoD={{ e: [180, 260], m: [40, 330], mano: 'abierta' }} />
          </Pista>
        </Cam>
      ) : (
        <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [42, 70], [1.6, 1.0])} cy={1150}>
          <Tripa x={540} y={1400} s={1.5} ojos="susto" mueve={2} />
          <Cer x={540} y={720} s={0.9} ojos="enojo" boca="grande" />
          {/* orden: rayo que baja */}
          <path d={`M540,840 L560,960 L520,1000 L560,1150`} fill="none" stroke={INK} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - lin(f, [44, 60], [0, 1]))} />
          <path d={`M540,840 L560,960 L520,1000 L560,1150`} fill="none" stroke={NERVIO} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - lin(f, [44, 60], [0, 1]))} />
          <Impacto x={540} y={1250} t={(f - 58) / 14} r={420} c="#ffd23f" />
        </Info>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // ¡vacíate!
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 8);
  return (
    <Stage colores={['#5ac0ff', '#0a2040']} bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={ip(f, [0, 33], [1.25, 1.05])}>
        <Bano lavaboY={2600}>
          <Inodoro x={540} y={1380} s={1.2 * pop(f, 0)} cara />
          {/* luz de alarma */}
          <circle cx={540} cy={820} r={70} fill="#ff3a4a" {...P} opacity={f % 8 < 4 ? 1 : 0.4} />
          <circle cx={540} cy={820} r={160} fill="#ff3a4a" opacity={f % 8 < 4 ? 0.25 : 0} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo raro es que pasa justo
  const f = useCurrentFrame();
  return (
    <Stage colores={['#9a7ad8', '#1a1030']} bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 43], [1150, 1050])} s={ip(f, [0, 43], [1.0, 1.25])}>
        <Pista>
          <Persona r={VALE} x={540} y={1180} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.6, -0.6] }} brazoI={{ e: [-200, 40], m: [-120, -140], mano: 'abierta' }} brazoD={panza} />
          <Duda x={800} y={820} s={1.3 * pop(f, 6)} />
          <Duda x={290} y={760} s={0.9 * pop(f, 14)} />
        </Pista>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // antes del examen,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7ad0a0', '#0a2a18']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 50], [1.0, 1.1])}>
        <Aula pizarron={<g><Reloj x={540} y={700} r={130} hora={ip(f, [0, 50], [8.9, 9.0])} cara ojos="normal" /></g>}>
          <Persona r={VALE} x={540} y={1300} s={0.8} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} brazoI={{ e: [-200, 200], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [200, 200], m: [100, 330], mano: 'abierta' }} />
          <rect x={160} y={1560} width={760} height={50} rx={14} fill="#a8743a" {...P} />
          <Examen x={540} y={1480} s={0.55} r={-4} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // la cita
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff7a9a', '#3a0a1a']} bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 18], [1.15, 1.05])}>
        <Comedor mesaY={1400} hora={0.1}>
          <Persona r={VALE} x={540} y={1200} s={0.8} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.5, 0.3], sudor: 1, rubor: 1 }} brazoI={panza} brazoD={{ e: [200, 200], m: [260, 330], mano: 'abierta' }} />
          <Vela x={300} y={1400} />
          <Plato x={720} y={1420} s={0.7} />
          {/* rosa en la mesa */}
          <g transform={`translate(860,1380) scale(${pop(f, 2)})`}><path d="M0,0 L0,-120" stroke="#3a8a3a" strokeWidth={12} /><circle cx={0} cy={-140} r={34} fill="#ff3a5a" {...P} /></g>
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // o la carrera.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={ip(f, [0, 36], [420, 640])} cy={1150} s={1.1}>
        <Pista>
          <Persona r={VALE} x={ip(f, [0, 36], [380, 700])} y={1180} s={0.8} inclina={12} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [1, 0] }} brazoI={{ e: [-160, 120 + Math.sin(f / 2) * 60], m: [-40, 0], mano: 'puño' }} brazoD={{ e: [180, 140 - Math.sin(f / 2) * 60], m: [320, 60], mano: 'puño' }} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${ip(f, [0, 36], [380, 700]) - 260 - k * 30},${1060 + k * 60} l-120,0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}
        </Pista>
      </Cam>
    </Stage>
  );
};

/** Eje cerebro-intestino sobre una silueta (fondo azul) */
const Eje: React.FC<{ cable: number; vago?: number; mens?: number; children?: React.ReactNode }> = ({ cable, vago = 0, mens = 0, children }) => {
  const f = useCurrentFrame();
  const d = 'M540,760 C620,900 460,1000 560,1120 C640,1220 460,1300 540,1420';
  return (
    <g>
      {/* silueta */}
      <circle cx={540} cy={720} r={200} fill="#bfe3f5" {...P} />
      <path d="M300,930 Q540,880 780,930 Q860,1300 760,1800 L320,1800 Q220,1300 300,930 Z" fill="#bfe3f5" {...P} />
      <Cer x={540} y={700} s={0.75} ojos="feliz" boca="sonrisa" />
      <Tripa x={540} y={1530} s={0.95} ojos="feliz" mueve={0.5} />
      {cable > 0 && <>
        <path d={d} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - cable)} />
        <path d={d} fill="none" stroke={NERVIO} strokeWidth={20} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - cable)} />
        {cable >= 1 && [0, 1, 2].map((k) => { const u = ((f * 2 + k * 30) % 90) / 90; const yy = 760 + u * 660; return <circle key={k} cx={540 + Math.sin(u * 9) * 60} cy={yy} r={18} fill="#fff" stroke={INK} strokeWidth={4} />; })}
      </>}
      {vago > 0 && <Callout x={600} y={1080} tx={830} ty={1230} t="Nervio vago" o={vago} s={1.2} />}
      {mens > 0 && [0, 1, 2].map((k) => { const u = ((f * 1.2 + k * 33) % 100) / 100; return <Men key={k} x={360 + Math.sin(u * 6 + k) * 20} y={800 + u * 640} s={0.5 * mens} c={['#7ed957', '#ff9a3c', '#6ec8ff'][k]} />; })}
      {children}
    </g>
  );
};

const P7: React.FC = () => { // Tu cerebro y tu intestino están conectados
  const f = useCurrentFrame();
  return (
    <Info c={['#6ec8ff', '#0a2040']} tarjeta={false} s={ip(f, [0, 67], [1.0, 1.05])} cy={1180}>
      <Eje cable={lin(f, [10, 60], [0, 1])} />
    </Info>
  );
};

const P8: React.FC = () => { // por un cable directo,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffd04a', '#4a2a08']} tarjeta={false} s={ip(f, [0, 45], [1.0, 1.15])} cy={ip(f, [0, 45], [1180, 1250])}>
      <Eje cable={1} />
      {/* enchufes en los extremos */}
      {[[540, 790], [540, 1400]].map(([px, py], i) => <g key={i} transform={`translate(${px},${py}) scale(${pop(f, 4 + i * 6)})`}>
        <rect x={-34} y={-24} width={68} height={48} rx={10} fill="#3a3a4a" {...P} strokeWidth={5} />
        <circle r={60 + Math.sin(f / 3) * 6} fill={NERVIO} opacity={0.25} />
      </g>)}
    </Info>
  );
};

const P9: React.FC = () => { // el nervio vago,
  const f = useCurrentFrame();
  return (
    <Info c={['#ffb070', '#3a1408']} tarjeta={false} s={ip(f, [0, 40], [1.1, 1.0])} cy={1180}>
      <Eje cable={1} vago={pop(f, 4)} />
    </Info>
  );
};

const P10: React.FC = () => { // y por mensajeros químicos.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff8a8a', '#3a0a10']} tarjeta={false}>
      <VasoTubo y={1150} ancho={1} x0={-300} x1={1380} />
      {[0, 1, 2, 3].map((k) => <Men key={k} x={((f * 6 + k * 290) % 1400) - 160} y={1150 + (k % 2 ? 40 : -40)} s={0.75 * pop(f, k * 4)} c={['#7ed957', '#ff9a3c', '#6ec8ff', '#d07aff'][k]} />)}
      <Callout x={540} y={1110} tx={640} ty={1520} t="Mensajeros" o={pop(f, 20)} s={1.2} />
    </Info>
  );
};

const P11: React.FC = () => { // Ante el peligro,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 6);
  return (
    <Stage colores={['#ff5a4a', '#2a0808']} bokeh={false}>
      <Cam cx={540 + sx} cy={1100 + sy} s={ip(f, [0, 30], [1.0, 1.15])}>
        <SalaControl modo={0} palanca={1}>
          <Cer x={540} y={1250} s={1.1} ojos="susto" boca="o" audifonos />
        </SalaControl>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // tu cerebro suelta una hormona del estrés
  const f = useCurrentFrame();
  const sale = lin(f, [10, 55], [0, 1]);
  return (
    <Info c={['#d07aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 62], [1.0, 1.1])} cy={1150}>
      <Cer x={540} y={850} s={1.2} ojos="enojo" boca="grande" />
      <Hormona x={ip(sale, [0, 1], [540, 540])} y={ip(sale, [0, 1], [950, 1430])} s={1.2 * pop(f, 10)} c="#ff5a4a" acc="casco" ojos="enojo" boca="grande" baila={0.5} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${470 + k * 70},${1000 + ((f * 5 + k * 20) % 80)} l0,60`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}
    </Info>
  );
};

const P13: React.FC = () => { // llamada CRF.
  const f = useCurrentFrame();
  return (
    <Info c={['#ff7a5a', '#3a0a08']} tarjeta={false} s={ip(f, [0, 60], [1.2, 1.0])} cy={1150}>
      <Hormona x={540} y={1200} s={2.2} c="#ff5a4a" acc="casco" ojos="enojo" boca="grande" baila={0.3} brazos={[-60, 60]} />
      <Callout x={600} y={1240} tx={760} ty={1600} t="CRF" o={pop(f, 8)} s={1.6} />
      <Impacto x={540} y={1200} t={f / 14} r={380} c="#ffd23f" />
    </Info>
  );
};

const P14: React.FC = () => { // En el intestino,
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9ab0', '#3a0a1a']} tarjeta={false} s={ip(f, [0, 34], [2.4, 1.0])} cy={1250}>
      <Tripa x={540} y={1250} s={2.0} ojos="normal" mueve={1} />
      <Hormona x={300} y={1000} s={0.8} c="#ff5a4a" acc="casco" ojos="enojo" boca="grande" baila={1} />
      <Impacto x={540} y={1250} t={(f - 16) / 14} r={420} c="#fff" />
    </Info>
  );
};

const P15: React.FC = () => { // esa hormona hace subir la serotonina,
  const f = useCurrentFrame();
  const h = lin(f, [10, 60], [0.15, 0.95]);
  return (
    <Info c={['#7ad8d0', '#0a2a28']} tarjeta={false} s={ip(f, [0, 73], [1.0, 1.05])}>
      <Ejes x={200} y={1600} w={680} h={760} />
      <rect x={300} y={1600 - 700 * 0.2} width={180} height={700 * 0.2} rx={14} fill="#9aa8c8" {...P} />
      <rect x={600} y={1600 - 700 * h} width={180} height={700 * h} rx={14} fill="#ffd23f" {...P} />
      <rect x={620} y={1600 - 700 * h + 14} width={30} height={Math.max(0, 700 * h - 30)} rx={10} fill="#fff" opacity={0.4} />
      <path d={`M690,${1560 - 700 * h} l0,-80 m-40,40 l40,-40 l40,40`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={h > 0.5 ? 1 : 0} />
      <Callout x={690} y={1600 - 700 * h + 40} tx={830} ty={1700} t="Serotonina" o={pop(f, 30)} s={1.1} />
      <Hormona x={390} y={760} s={0.7} c="#ff5a4a" acc="casco" ojos="feliz" boca="grande" baila={1} />
    </Info>
  );
};

const P16: React.FC = () => { // y el colon empieza a apretar
  const f = useCurrentFrame();
  return (
    <Info c={['#ff9a8a', '#3a0a10']} tarjeta={false} s={ip(f, [0, 54], [1.1, 1.0])} cy={1150}>
      <Colon y={1150} onda={lin(f, [0, 54], [0.1, 0.5])} bolo={lin(f, [0, 54], [0.3, 0.5])} />
      <Callout x={200} y={960} tx={240} ty={1520} t="Colon" o={pop(f, 4)} s={1.2} />
    </Info>
  );
};

const P17: React.FC = () => { // y a empujar como loco.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 5);
  return (
    <Info c={['#ffb04a', '#4a1a08']} tarjeta={false} s={1.05} cx={540 + sx} cy={1150 + sy}>
      <Colon y={1150} onda={((f * 0.03) % 1)} bolo={lin(f, [0, 52], [0.3, 0.95])} prisa={1} />
    </Info>
  );
};

const P18: React.FC = () => { // Con tanta prisa,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6ec8ff', '#0a2040']} bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 33], [1.0, 1.15])}>
        <Oficina mesaY={1500}>
          <Reloj x={540} y={950} r={220} hora={f * 0.6} cara ojos="normal" />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${200 + k * 230},${1300} q30,-40 60,0`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 2 + k)} />)}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // no alcanza a absorber el agua,
  const f = useCurrentFrame();
  return (
    <Info c={['#5ab0ff', '#08203a']} tarjeta={false} s={ip(f, [0, 52], [1.05, 1.15])} cy={1150}>
      <Colon y={1150} onda={0.9} bolo={lin(f, [0, 52], [0.2, 0.7])} agua={1} absorbe={0.25} prisa={1} />
      <Tache x={860} y={800} s={1.6 * pop(f, 22)} />
      <Callout x={420} y={1100} tx={240} ty={1560} t="Agua" o={pop(f, 6)} s={1.2} />
    </Info>
  );
};

const P20: React.FC = () => { // y sale todo con urgencia.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  const corre = ip(f, [0, 30], [120, 520]);
  return (
    <Stage colores={['#5ac0ff', '#0a2040']} bokeh={false}>
      <Cam cx={540 + sx} cy={1150 + sy} s={ip(f, [0, 64], [1.0, 1.15])}>
        <Bano lavaboY={2600}>
          <Inodoro x={820} y={1420} s={0.8} />
          <Persona r={VALE} x={corre} y={1200} s={0.78} inclina={14} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, 0], sudor: 1 }} brazoI={panza} brazoD={{ e: [220, 0], m: [340, -60], mano: 'abierta' }} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${corre - 250 - k * 30},${1080 + k * 60} l-120,0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // Se cree que es un sistema antiguo:
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a4a', '#3a1408']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 66], [1.25, 1.0])}>
        <Cueva>
          <Persona r={VALE} x={540} y={1250} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.4, 0.5] }} brazoI={abajoI} brazoD={{ e: [200, 160], m: [300, 280], mano: 'abierta' }} />
          {/* lanza */}
          <path d="M800,1500 L860,900" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M800,1500 L860,900" stroke="#8a5a3a" strokeWidth={12} strokeLinecap="round" />
          <path d="M860,900 L830,950 L880,940 Z M845,880 L880,940 L830,950 Z" fill="#9aa0a8" {...P} strokeWidth={5} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // para huir de un león,
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4);
  return (
    <Stage colores={['#ffb04a', '#4a1a08']} bokeh={false}>
      <Cam cx={540 + sx} cy={1180 + sy} s={1.0}>
        <Cueva>
          <Leon x={ip(f, [0, 46], [-100, 260])} y={1480} s={0.75} ruge={0.5 + 0.5 * Math.sin(f / 3)} corre={1} />
          <Persona r={VALE} x={ip(f, [0, 46], [640, 780])} y={1220} s={0.7} inclina={14} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [-1, 0], sudor: 1 }} brazoI={{ e: [-160, 100 + Math.sin(f / 2) * 60], m: [-40, -20], mano: 'abierta' }} brazoD={{ e: [180, 120 - Math.sin(f / 2) * 60], m: [320, 40], mano: 'abierta' }} />
        </Cueva>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // mejor ir ligero.
  const f = useCurrentFrame();
  return (
    <Info c={['#8ad87a', '#0a3010']} tarjeta={false} s={ip(f, [0, 26], [1.0, 1.08])}>
      <Mochila x={ip(f, [0, 20], [700, 300])} y={ip(f, [0, 20], [1100, 1520])} s={1.1} r={ip(f, [0, 20], [0, -40])} />
      <Persona r={VALE} x={ip(f, [0, 26], [620, 800])} y={1200} s={0.75} inclina={10} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0] }} brazoI={{ e: [-200, 40], m: [-260, -140], mano: 'abierta' }} brazoD={{ e: [200, 40], m: [260, -140], mano: 'abierta' }} />
      <Palomita x={860} y={760} s={1.5 * pop(f, 10)} />
    </Info>
  );
};

const P24: React.FC = () => { // Lo malo es que tu cerebro no distingue
  const f = useCurrentFrame();
  return (
    <Info c={['#c89aff', '#1a0a30']} tarjeta={false} s={ip(f, [0, 67], [1.2, 1.0])} cy={1150}>
      <Cer x={540} y={1150} s={1.6} ojos="sueño" boca="plana" mira={[Math.sin(f / 8), 0]} />
      {/* lentes */}
      <g transform="translate(540,1180) scale(1.6)">
        <circle cx={-40} cy={-30} r={42} fill="#fff" fillOpacity={0.15} stroke={INK} strokeWidth={8} />
        <circle cx={40} cy={-30} r={42} fill="#fff" fillOpacity={0.15} stroke={INK} strokeWidth={8} />
        <path d="M-2,-30 L2,-30" stroke={INK} strokeWidth={8} />
      </g>
      <Duda x={860} y={800} s={1.2 * pop(f, 8)} />
      <Duda x={230} y={860} s={0.9 * pop(f, 16)} />
    </Info>
  );
};

const P25: React.FC = () => { // entre un león y tu jefe.
  const f = useCurrentFrame();
  const jefe = f > 26;
  return (
    <Stage colores={jefe ? ['#6ec8ff', '#0a2040'] : ['#ffb04a', '#4a1a08']} bokeh={false}>
      {!jefe ? (
        <Cam cx={540} cy={1200} s={1.05}>
          <Cueva><Leon x={480} y={1480} s={0.9} ruge={1} /></Cueva>
        </Cam>
      ) : (
        <Cam cx={540} cy={1150} s={ip(f, [26, 62], [1.0, 1.15])}>
          <Oficina mesaY={1480}>
            <Persona r={GODIN} x={700} y={1180} s={0.82} cabeza={{ boca: 'grande', cejas: 'enojo', mira: [-1, 0.3] }} brazoI={{ e: [-200, 0], m: [-340, -80], mano: 'señala' }} brazoD={abajoD} />
            <Persona r={VALE} x={250} y={1260} s={0.7} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [1, -0.3], sudor: 1 }} brazoI={abajoI} brazoD={panza} />
            {[0, 1, 2].map((k) => <path key={k} d={`M${520 - k * 40},${900 + k * 50} q-40,20 -80,0`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />)}
          </Oficina>
        </Cam>
      )}
      <Impacto x={540} y={1100} t={(f - 26) / 12} r={400} c="#fff" />
    </Stage>
  );
};

const P26: React.FC = () => { // Si te pasa casi diario o con dolor,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#e86a5a', '#3a0a08']} bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 79], [1.0, 1.12])}>
        <Oficina mesaY={1500}>
          <CalendarioPared x={800} y={830} s={0.9} hojas={lin(f, [0, 60], [0, 4])} />
          {/* marcas rojas en el calendario */}
          {Array.from({ length: 10 }).map((_, k) => <path key={k} transform={`translate(${690 + (k % 5) * 54},${830 + Math.floor(k / 5) * 60}) scale(${pop(f, 6 + k * 4)})`} d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" />)}
          <Persona r={VALE} x={330} y={1250} s={0.78} inclina={-6} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} brazoI={panza} brazoD={{ e: [100, 250], m: [-40, 310], mano: 'abierta' }} />
          {[0, 1].map((k) => <path key={'r' + k} d={`M${360 + k * 70},${1430 - (f * 2 + k * 10) % 30} l16,-20 l16,20`} fill="none" stroke="#ff3a4a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />)}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // consulta al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 90], [1.0, 1.1])}>
        <Consultorio>
          <Persona r={LUPE} x={760} y={1230} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.3] }} brazoI={{ e: [-220, 100], m: [-320, 0], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={VALE} x={280} y={1250} s={0.76} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [200, 220], m: [40, 300], mano: 'abierta' }} />
          <g transform={`translate(540,1000) scale(${0.7 * pop(f, 30)})`}><Tripa x={0} y={0} s={0.8} ojos="feliz" mueve={0.3} /></g>
          <Palomita x={540} y={780} s={1.2 * pop(f, 40)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada trozo de frase (tiempos × 30 − 2)
const PLANOS: PlanoDef[] = [
  [0, P1], [92, P2, 'destello'], [125, P3, 'barrido'], [168, P4, 'barrido'], [218, P5, 'barrido'], [236, P6, 'barrido'],
  [272, P7, 'zoom'], [339, P8, 'iris'], [384, P9, 'empuje'], [425, P10, 'barrido'], [480, P11, 'destello'], [510, P12, 'zoom'],
  [573, P13, 'destello'], [634, P14, 'zoom'], [668, P15, 'barrido'], [741, P16, 'zoom'], [795, P17, 'empuje'], [850, P18, 'barrido'],
  [885, P19, 'zoom'], [938, P20, 'destello'], [1004, P21, 'fundido'], [1071, P22, 'barrido'], [1117, P23, 'barrido'], [1143, P24, 'iris'],
  [1210, P25, 'destello'], [1272, P26, 'fundido'], [1351, P27, 'barrido'],
];
const CLAVES = ['intestino:', 'examen,', 'nervio', 'CRF.', 'serotonina,', 'agua,', 'león,', 'jefe.', 'médico.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
