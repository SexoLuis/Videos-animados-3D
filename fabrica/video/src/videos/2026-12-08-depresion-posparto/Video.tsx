/**
 * Depresión posparto (2026-12-08) — voz y guion del usuario (ElevenLabs «Dan», 60,4 s) + remate
 * Protagonista: Caro (personaje nuevo: mamá primeriza, chongo despeinado y sudadera). Secundarias: Doña Rosa (la mamá
 * que la cuida, con su cuchara) y la Dra. Lupe. Metáforas: nube de tormenta sobre la cabeza, hormonas que caen por un
 * tobogán, batería al 1 %, pesa de culpa, corazón que se agrieta, máscara de teatro tachada; final: alguien la cuida.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef , mix } from '../../lib/base';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita, Cerebro } from '../../lib/Cuerpo';
import { Hormona, Corazones, Corazon } from '../../lib/Utileria';
import { Icono, RayoDolor } from '../../lib/Escenas2';
import { Sala, Sillon, Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Recamara, Reloj, SalaControl, Ventana } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1870;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
const ROSA = REPARTO.abuela;
const ESTROGENO = '#ff8ac0';
const PROGESTERONA = '#ffb04a';

/** Caro: mamá primeriza (nueva en el reparto) */
const CARO: Rasgos = {
  nombre: 'Caro', piel: '#e2a77c', pielS: '#c4885e', cachete: '#ec7c7c', peinado: 'chongo', pelo: '#4a2a1c', peloBrillo: '#6e4430',
  pestañas: true, labios: '#c0566a', ropa: 'sudadera', color: '#4fb3c4', colorS: '#368f9e', manga: 'larga', iris: '#4a2c18', extras: ['aros'],
};

// ---------- utilería propia ----------
/** Bebé envuelto en su cobijita; llora = 0-1 (boca abierta y ondas) */
const Bebe: React.FC<{ x: number; y: number; s?: number; llora?: number; duerme?: boolean; r?: number; c?: string }> = ({ x, y, s = 1, llora = 0, duerme = false, r = 0, c = '#f7c6d9' }) => {
  const f = useCurrentFrame();
  const mece = Math.sin(f / 10) * 4;
  return (
    <g transform={`translate(${x},${y}) rotate(${r + mece}) scale(${s})`}>
      {llora > 0 && [0, 1, 2].map((k) => {
        const p = ((f * 2 + k * 20) % 60) / 60;
        return <path key={k} d={`M${-150 - p * 60},${-60 - k * 30} q-20,30 0,60 M${150 + p * 60},${-60 - k * 30} q20,30 0,60`} fill="none" stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" opacity={(1 - p) * llora} />;
      })}
      {/* cobijita */}
      <path d="M-120,10 Q-130,-80 -60,-110 L60,-110 Q130,-80 120,10 Q110,110 0,130 Q-110,110 -120,10 Z" fill={c} {...P} />
      <path d="M-110,0 Q0,60 110,0" fill="none" stroke={mix(c, '#000', 0.2)} strokeWidth={8} strokeLinecap="round" />
      {[[-60, 60], [30, 80], [70, 30]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill="#fff" opacity={0.7} />)}
      {/* cara */}
      <circle cx={0} cy={-80} r={78} fill="#f3c19c" {...P} />
      <path d="M-14,-158 q14,-22 26,-4" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={-44} cy={-60} r={14} fill="#f0857f" opacity={0.7} />
      <circle cx={44} cy={-60} r={14} fill="#f0857f" opacity={0.7} />
      {duerme || llora > 0.5
        ? <g>{[-1, 1].map((sg) => <path key={sg} d={`M${sg * 28 - 14},-90 Q${sg * 28},${llora > 0.5 ? -100 : -80} ${sg * 28 + 14},-90`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}</g>
        : <Ojitos y={-90} sep={28} r={14} tipo="normal" piel="#f3c19c" />}
      {llora > 0.5
        ? <ellipse cx={0} cy={-46} rx={20 + Math.sin(f) * 3} ry={16} fill="#7a2030" stroke={INK} strokeWidth={5} />
        : <path d="M-12,-48 Q0,-38 12,-48" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};

/** Lágrimas que caen de los dos ojos de una Persona (x, y = hombros; s = su escala) */
const Lagrimas: React.FC<{ x: number; y: number; s?: number; o?: number; chorro?: number }> = ({ x, y, s = 1, o = 1, chorro = 0 }) => {
  const f = useCurrentFrame();
  if (o <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[-1, 1].map((sg) => (
        <g key={sg}>
          {chorro > 0 && <path d={`M${sg * 54},-206 q${sg * 60},20 ${sg * (100 + 40 * chorro)},${120 + Math.sin(f / 2) * 8}`} fill="none" stroke="#7fd0ff" strokeWidth={22 * chorro} strokeLinecap="round" opacity={0.85} />}
          {[0, 1, 2].map((k) => {
            const p = ((f * 1.8 + k * 18 + (sg > 0 ? 9 : 0)) % 54) / 54;
            return <path key={k} transform={`translate(${sg * (54 + p * 20)},${-200 + p * 170})`} d="M0,-18 Q13,0 0,12 Q-13,0 0,-18 Z" fill="#7fd0ff" stroke={INK} strokeWidth={3} opacity={1 - p * 0.6} />;
          })}
        </g>
      ))}
    </g>
  );
};

/** Cuchara de madera */
const Cuchara: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-12} y={-10} width={24} height={200} rx={12} fill="#c8925a" {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-60} rx={48} ry={66} fill="#d8a66a" {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-60} rx={28} ry={42} fill="#b8844a" />
  </g>
);

/** Nube de tormenta con carita (crece con a 0-1); rayos si tormenta */
const NubeTormenta: React.FC<{ x: number; y: number; s?: number; a?: number; tormenta?: boolean }> = ({ x, y, s = 1, a = 1, tormenta = true }) => {
  const f = useCurrentFrame();
  if (a <= 0.01) return null;
  const rayo = tormenta && f % 40 < 6;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 12) * 8}) scale(${s * a})`}>
      {tormenta && Array.from({ length: 10 }).map((_, i) => {
        const p = ((f * 2.2 + i * 13) % 70) / 70;
        return <line key={i} x1={-150 + i * 32} x2={-158 + i * 32} y1={70 + p * 260} y2={100 + p * 260} stroke="#7fb8ff" strokeWidth={6} strokeLinecap="round" opacity={1 - p} />;
      })}
      {rayo && <path d="M20,60 L-30,170 L10,170 L-20,280 L70,140 L30,140 L60,60 Z" fill="#ffe14a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {rayo && <circle r={260} fill="#fff6a0" opacity={0.15} />}
      <path d="M-200,60 Q-240,-10 -170,-40 Q-160,-120 -70,-110 Q-20,-170 60,-120 Q150,-150 180,-60 Q250,-40 220,40 Q230,90 160,90 L-150,90 Q-220,100 -200,60 Z" fill="#5a5f78" {...P} />
      <path d="M-150,-30 Q-90,-60 -40,-40" fill="none" stroke="#7a809a" strokeWidth={12} strokeLinecap="round" />
      <Ojitos y={10} sep={46} r={20} tipo="enojo" piel="#5a5f78" />
      <Boquita y={50} tipo="triste" w={20} />
    </g>
  );
};

/** Batería con nivel 0-1 (roja y parpadeante si está baja) */
const Bateria: React.FC<{ x: number; y: number; s?: number; nivel: number }> = ({ x, y, s = 1, nivel }) => {
  const f = useCurrentFrame();
  const baja = nivel < 0.2;
  const c = baja ? '#e8303a' : nivel < 0.5 ? '#ffb04a' : '#7ed957';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {baja && <circle r={170} fill="#e8303a" opacity={0.18 + 0.12 * Math.sin(f / 3)} />}
      <rect x={-140} y={-70} width={260} height={140} rx={24} fill="#2a2a3a" {...P} />
      <rect x={120} y={-30} width={30} height={60} rx={8} fill="#2a2a3a" {...P} strokeWidth={5} />
      <rect x={-124} y={-54} width={Math.max(10, 228 * nivel)} height={108} rx={14} fill={c} opacity={baja && f % 20 < 10 ? 0.4 : 1} />
      <Ojitos x={-10} y={-4} sep={36} r={16} tipo={baja ? 'sueño' : 'feliz'} piel={c} />
    </g>
  );
};

/** Pesa de hierro (culpa) */
const Pesa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,-150 Q0,-200 40,-150" fill="none" stroke={INK} strokeWidth={26} />
    <path d="M-40,-150 Q0,-200 40,-150" fill="none" stroke="#5a5a6a" strokeWidth={14} />
    <path d="M-130,40 L-90,-140 L90,-140 L130,40 Z" fill="#3a3a4a" {...P} />
    <path d="M-80,-120 L-100,10" stroke="#6a6a7a" strokeWidth={12} strokeLinecap="round" />
    <Ojitos y={-50} sep={36} r={16} tipo="enojo" piel="#3a3a4a" />
  </g>
);

/** Máscara de teatro (drama) */
const Mascara: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,-110 Q0,-150 120,-110 Q130,40 0,140 Q-130,40 -120,-110 Z" fill="#f4ecd8" {...P} />
    <path d="M-80,-40 Q-50,-70 -20,-30 Q-50,-20 -80,-40 Z M80,-40 Q50,-70 20,-30 Q50,-20 80,-40 Z" fill={INK} />
    <path d="M-50,80 Q0,20 50,80 Q0,60 -50,80 Z" fill={INK} />
    <path d="M-90,-80 Q-60,-110 -30,-90 M90,-80 Q60,-110 30,-90" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M-60,-10 q-6,24 0,40" stroke="#7fd0ff" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Señal de prohibido (círculo rojo con diagonal) que se dibuja con a 0-1 */
const Prohibido: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={a > 0 ? 1 : 0}>
    <circle r={190} fill="none" stroke={INK} strokeWidth={50} strokeDasharray={`${1200 * a} 1200`} />
    <circle r={190} fill="none" stroke="#e8303a" strokeWidth={34} strokeDasharray={`${1200 * a} 1200`} />
    {a > 0.6 && <><line x1={-134} y1={134} x2={134} y2={-134} stroke={INK} strokeWidth={50} /><line x1={-134} y1={134} x2={134} y2={-134} stroke="#e8303a" strokeWidth={34} /></>}
  </g>
);

/** Corazón que se agrieta (grieta 0-1) */
const CorazonRoto: React.FC<{ x: number; y: number; s?: number; grieta: number }> = ({ x, y, s = 1, grieta }) => {
  const sep = grieta * 26;
  const mitad = (lado: number) => (
    <g transform={`translate(${lado * sep},${sep * 0.4}) rotate(${lado * grieta * 8})`}>
      <path d={lado < 0 ? 'M0,-60 Q-40,-130 -110,-100 Q-170,-60 -130,20 Q-80,90 0,150 L-20,90 L20,40 L-20,-10 L10,-40 Z' : 'M0,-60 Q40,-130 110,-100 Q170,-60 130,20 Q80,90 0,150 L-20,90 L20,40 L-20,-10 L10,-40 Z'}
        fill="#ff5a7a" {...P} />
      <ellipse cx={lado * 80} cy={-60} rx={22} ry={12} fill="#fff" opacity={0.5} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {grieta < 0.05 ? <Corazon x={0} y={0} s={1.5} /> : <>{mitad(-1)}{mitad(1)}</>}
    </g>
  );
};

/** Taza humeante */
const Taza: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1].map((k) => <path key={k} d={`M${-20 + k * 40},${-80 - ((f + k * 15) % 30)} q14,-20 0,-40 q-14,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}
      <path d="M60,-30 Q110,-30 100,10 Q90,40 56,30" fill="none" stroke={INK} strokeWidth={22} />
      <path d="M60,-30 Q110,-30 100,10 Q90,40 56,30" fill="none" stroke="#e8453a" strokeWidth={10} />
      <path d="M-70,-60 L70,-60 L56,50 Q0,70 -56,50 Z" fill="#e8453a" {...P} />
      <ellipse cx={0} cy={-60} rx={70} ry={16} fill="#7a4a2a" {...P} strokeWidth={5} />
      <Corazon x={0} y={0} s={0.35} cara={false} />
    </g>
  );
};

/** Cuna de madera con móvil de estrellas */
const Cuna: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <line x1={0} y1={-560} x2={0} y2={-470} stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${Math.sin(f / 20) * 10},0,-470)`}>
        <line x1={-160} y1={-470} x2={160} y2={-470} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        {[-150, -50, 50, 150].map((xx, i) => (
          <g key={i}>
            <line x1={xx} y1={-470} x2={xx} y2={-400 + (i % 2) * 40} stroke={INK} strokeWidth={4} />
            <path transform={`translate(${xx},${-380 + (i % 2) * 40}) rotate(${f * 2 + i * 40}) scale(0.5)`} d="M0,-40 L12,-12 L40,-10 L18,10 L26,40 L0,24 L-26,40 L-18,10 L-40,-10 L-12,-12 Z"
              fill={['#ffd23f', '#7fd0ff', '#ff8ac0', '#7ed957'][i]} stroke={INK} strokeWidth={6} />
          </g>
        ))}
      </g>
      {children}
      <rect x={-280} y={-60} width={560} height={180} rx={20} fill="#c8925a" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-250 + i * 66} y={-40} width={22} height={140} rx={8} fill="#a8723a" stroke={INK} strokeWidth={4} />)}
      <rect x={-300} y={-80} width={600} height={34} rx={14} fill="#d8a66a" {...P} strokeWidth={5} />
      <rect x={-290} y={110} width={40} height={130} rx={10} fill="#a8723a" {...P} strokeWidth={5} />
      <rect x={250} y={110} width={40} height={130} rx={10} fill="#a8723a" {...P} strokeWidth={5} />
    </g>
  );
};

/** Guitarra (algo que antes disfrutaba); gris = pierde el color */
const Guitarra: React.FC<{ x: number; y: number; s?: number; gris?: number; r?: number }> = ({ x, y, s = 1, gris = 0, r = -20 }) => {
  const c = mix('#e8803a', '#7a7a80', gris), c2 = mix('#c8602a', '#5a5a60', gris);
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-18} y={-380} width={36} height={300} rx={8} fill={mix('#6a3a1e', '#4a4a50', gris)} {...P} strokeWidth={5} />
      <rect x={-30} y={-440} width={60} height={80} rx={12} fill={mix('#4a2a14', '#3a3a40', gris)} {...P} strokeWidth={5} />
      <path d="M0,-120 Q-110,-130 -100,-30 Q-90,30 -120,80 Q-130,190 0,190 Q130,190 120,80 Q90,30 100,-30 Q110,-130 0,-120 Z" fill={c} {...P} />
      <circle cx={0} cy={20} r={40} fill={INK} />
      <rect x={-50} y={110} width={100} height={20} rx={6} fill={c2} stroke={INK} strokeWidth={4} />
      {gris > 0.5 && [0, 1, 2].map((k) => <path key={k} d={`M${-60 + k * 50},${-60 + k * 30} q20,-10 40,0`} fill="none" stroke="#bbb" strokeWidth={6} strokeLinecap="round" opacity={gris} />)}
    </g>
  );
};

/** Caballete con lienzo pintado (gris = pierde el color) */
const Caballete: React.FC<{ x: number; y: number; s?: number; gris?: number }> = ({ x, y, s = 1, gris = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,300 L0,-260 L120,300 M0,-260 L0,300" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M-120,300 L0,-260 L120,300 M0,-260 L0,300" fill="none" stroke="#a8723a" strokeWidth={10} strokeLinecap="round" />
    <rect x={-170} y={-220} width={340} height={280} rx={8} fill="#f4f1ea" {...P} />
    <circle cx={60} cy={-140} r={40} fill={mix('#ffd23f', '#9a9aa0', gris)} />
    <path d="M-150,40 L-60,-80 L10,0 L70,-50 L150,40 Z" fill={mix('#7ed957', '#8a8a90', gris)} />
    <path d="M-150,40 L-60,-80 L10,0" fill="none" stroke={mix('#36a852', '#6a6a70', gris)} strokeWidth={6} />
  </g>
);

// brazos útiles
const CARGA = { brazoI: { e: [-170, 220] as [number, number], m: [-40, 260] as [number, number], mano: 'abierta' as const }, brazoD: { e: [170, 220] as [number, number], m: [40, 250] as [number, number], mano: 'abierta' as const } };
const ABRAZA = { brazoI: { e: [-150, 230] as [number, number], m: [60, 200] as [number, number], mano: 'puño' as const }, brazoD: { e: [150, 230] as [number, number], m: [-60, 190] as [number, number], mano: 'puño' as const } };

// =============== planos ===============
const P1: React.FC = () => { // Tener un bebé es maravilloso… eso dicen.
  const f = useCurrentFrame();
  const duda = f > 68;
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.25]) : ip(f, [8, 100], [1.25, 1.1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1180} s={z}>
        <Recamara hora={0.4} tono={0.3}>
          <Persona r={CARO} x={540} y={1300} s={1.05} inclina={duda ? 0 : Math.sin(f / 10) * 4}
            cabeza={{ boca: duda ? 'ondulada' : 'sonrisa', cejas: duda ? 'preocupado' : 'arriba', mira: duda ? [0.6, -0.3] : [0, 0.6], parpado: duda ? 0.35 : 0 }} {...CARGA} />
          <Bebe x={540} y={1560} s={0.95 * pop(f, 4)} />
          <Corazones x={540} y={880} n={6} o={duda ? lin(f, [68, 80], [1, 0]) : lin(f, [6, 20], [0, 1])} c="#ff8ac0" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={120 + rnd(i) * 840} y={500 + ((f * (3 + rnd(i + 3) * 3) + i * 90) % 1100)} width={18} height={30} rx={4}
              fill={['#ffd23f', '#7fd0ff', '#ff8ac0', '#7ed957'][i % 4]} stroke={INK} strokeWidth={3} transform={`rotate(${f * 4 + i * 40},${130 + rnd(i) * 840},${520 + ((f * 4 + i * 90) % 1100)})`}
              opacity={duda ? 0 : 1} />
          ))}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero nadie te avisa que después del parto puedes terminar llorando porque se cayó una cuchara.
  const f = useCurrentFrame();
  const cae = ip(f, [100, 118], [0, 1]);
  const llora = lin(f, [120, 130], [0, 1]);
  const [sx] = f > 118 && f < 128 ? shake(f, 6) : [0, 0];
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 118, 158], [540, 560, 540])} cy={ip(f, [0, 118, 158], [1150, 1300, 1160])} s={ip(f, [0, 118, 130, 158], [1.0, 1.25, 1.1, 1.18])}>
        <g transform={`translate(${sx},0)`}>
          <Cocina barraY={1380}>
            <Persona r={CARO} x={420} y={1230} s={0.95} cabeza={{ boca: llora > 0.5 ? 'abierta' : 'plana', cejas: llora > 0.5 ? 'preocupado' : 'cansado', mira: f < 118 ? [0.8, 0.5] : [0.5, 0.8], parpado: llora > 0.5 ? 0 : 0.4 }}
              brazoI={{ e: [-200, 230], m: [-120, 360] }} brazoD={llora > 0.5 ? { e: [180, 40], m: [70, -120], mano: 'abierta' } : { e: [230, 180], m: [330, 150], mano: 'puño' }} />
            <Lagrimas x={420} y={1230} s={0.95} o={llora} chorro={llora} />
            <Cuchara x={ip(cae, [0, 1], [740, 790])} y={ip(cae, [0, 1], [1290, 1720]) - (f > 118 ? Math.abs(Math.sin((f - 118) / 3)) * 40 * Math.max(0, 1 - (f - 118) / 20) : 0)} s={0.8} r={ip(cae, [0, 1], [-30, 250])} />
            {f > 118 && f < 134 && [0, 1, 2, 3].map((k) => <line key={k} x1={790 + Math.cos(k * 1.2) * 50} y1={1740 + Math.sin(k * 1.2) * -30} x2={790 + Math.cos(k * 1.2) * 100} y2={1740 - Math.sin(k * 1.2) * 70} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
          </Cocina>
        </g>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // ¡Y ni siquiera era tu cuchara!
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 57], [1.15, 1.02])}>
        <Cocina barraY={1380}>
          <Persona r={CARO} x={320} y={1240} s={0.85} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [0, -0.4] }} {...ABRAZA} />
          <Lagrimas x={320} y={1240} s={0.85} chorro={1} />
          <Persona r={ROSA} x={800} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }}
            brazoD={{ e: [220, 40], m: [200, -110], mano: 'puño' }} brazoI={{ e: [-210, 200], m: [-180, 340] }} />
          <Cuchara x={800 + 200 * 0.85} y={1260 - 150} s={0.6 * pop(f, 4)} r={10 + Math.sin(f / 4) * 10} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Pero detrás de esos cambios de humor puede haber algo mucho más serio.
  const f = useCurrentFrame();
  const nube = ip(f, [20, 70], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 122], [1180, 1120])} s={ip(f, [0, 70, 122], [1.0, 1.08, 1.22])}>
        <Sala piso={1800}>
          <Sillon x={540} y={1340} w={900} c="#5a6a9a" />
          <Persona r={CARO} x={540} y={1430} s={1.0} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0, 0.6], parpado: 0.3 }}
            brazoI={{ e: [-200, 230], m: [-60, 300] }} brazoD={{ e: [200, 230], m: [60, 300] }} />
          <NubeTormenta x={540} y={880} s={0.8} a={nube} tormenta={f > 60} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Después de dar a luz, los niveles de estrógeno y progesterona disminuyen bruscamente.
  const f = useCurrentFrame();
  const cae = ip(f, [100, 140], [0, 1]);
  const y0 = 1060, y1 = 1680;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 100, 152], [1.0, 1.05, 1.12])}>
        <TejidoCuerpo tono={0.3}>
          {/* tobogán: meseta alta y caída brusca */}
          <path d={`M-100,${y0 + 60} L560,${y0 + 60} Q660,${y0 + 60} 700,${y0 + 240} L800,${y1 - 40} Q830,${y1 + 40} 1180,${y1 + 40} L1180,1900 L-100,1900 Z`} fill="#c8a0e0" {...P} />
          <path d={`M-100,${y0 + 40} L560,${y0 + 40} Q680,${y0 + 40} 720,${y0 + 230} L820,${y1 - 60} Q850,${y1 + 20} 1180,${y1 + 20}`} fill="none" stroke="#fff" strokeWidth={10} opacity={0.6} />
          {[0, 1].map((i) => {
            const t = Math.max(0, cae - i * 0.15) / (1 - i * 0.15);
            const x = f < 100 ? 260 + i * 200 + Math.sin(f / 8 + i) * 10 : ip(t, [0, 0.3, 1], [260 + i * 200, 640, 740 + i * 130]);
            const y = f < 100 ? y0 - 40 : ip(t, [0, 0.3, 1], [y0 - 40, y0 + 40, y1 - 120]);
            return <Hormona key={i} x={x} y={y} s={0.75 * pop(f, 8 + i * 10)} c={i ? PROGESTERONA : ESTROGENO} acc={i ? 'moño' : 'corona'}
              ojos={f > 100 ? 'susto' : 'feliz'} boca={f > 100 ? 'o' : 'sonrisa'} brazos={f > 100 ? [-70, 70] : [20, -20]} rot={f > 100 ? 20 * t : 0} seed={i} />;
          })}
          {f > 136 && [0, 1, 2].map((k) => <line key={k} x1={850 + k * 120} y1={y1 - 20} x2={830 + k * 140} y2={y1 - 80} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" opacity={lin(f, [136, 152], [1, 0])} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Estos cambios, junto con la falta de sueño, el estrés y la recuperación física,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 138], [1.05, 1.15])}>
        <Recamara hora={2} tono={0}>
          <Reloj x={850} y={760} r={70} hora={3 + f / 60} />
          <Persona r={CARO} x={500} y={1280} s={0.95} inclina={Math.sin(f / 14) * 6}
            cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.6, mira: [0, 0.4], sudor: f > 100 ? 1 : 0 }} {...CARGA} />
          <Bebe x={500} y={1520} s={0.9} llora={1} />
          {/* íconos: sueño, estrés, recuperación */}
          <g transform={`translate(230,690) scale(${pop(f, 58)})`}><circle r={78} fill="#2a3a66" {...P} /><Icono x={0} y={0} s={1.1} t="luna" c="#ffd23f" /></g>
          <g transform={`translate(520,640) scale(${pop(f, 76)})`}><circle r={78} fill="#7a2432" {...P} /><RayoDolor x={0} y={0} s={0.6} /></g>
          <g transform={`translate(780,960) scale(${pop(f, 98)})`}>
            <circle r={78} fill="#24524a" {...P} />
            <rect x={-50} y={-18} width={100} height={36} rx={18} fill="#f4d4b0" stroke={INK} strokeWidth={5} transform="rotate(-30)" />
            <rect x={-18} y={-14} width={36} height={28} rx={6} fill="#e8c094" stroke={INK} strokeWidth={3} transform="rotate(-30)" />
          </g>
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // pueden contribuir a desarrollar depresión posparto.
  const f = useCurrentFrame();
  const apaga = ip(f, [20, 70], [0, 0.4]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 94], [1.15, 1.0])}>
        <SalaControl modo={1} atenua={apaga}>
          <g transform={`translate(540,1120) scale(1.25)`}>
            <Cerebro ojos={f > 40 ? 'sueño' : 'normal'} boca={f > 40 ? 'triste' : 'plana'} audifonos />
          </g>
          <NubeTormenta x={540} y={810} s={0.55} a={ip(f, [10, 50], [0, 1])} />
        </SalaControl>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // ¿Y cómo se manifiesta? No siempre es llorar.
  const f = useCurrentFrame();
  const no = f > 45;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1170} s={ip(f, [0, 83], [1.0, 1.1])}>
        <Consultorio piso={1640}>
          <Persona r={CARO} x={310} y={1380} s={0.82} cabeza={{ boca: 'plana', cejas: 'cansado', mira: [1, -0.2], parpado: 0.3 }}
            brazoI={{ e: [-200, 230], m: [-60, 300] }} brazoD={{ e: [200, 230], m: [60, 300] }} />
          <Persona r={LUPE} x={790} y={1360} s={0.85} inclina={no ? Math.sin(f / 3) * 6 : 0}
            cabeza={{ boca: no ? 'plana' : 'o', cejas: 'arriba', mira: [-1, 0] }}
            brazoD={no ? { e: [220, 40], m: [180 + Math.sin(f / 2.5) * 40, -120], mano: 'señala' } : { e: [210, 120], m: [150, 0], mano: 'abierta' }} />
          {/* gota de lágrima gigante tachada */}
          <g transform={`translate(560,820) scale(${0.9 * pop(f, 6)})`}>
            <path d="M0,-150 Q110,0 0,110 Q-110,0 0,-150 Z" fill="#7fd0ff" {...P} />
            <ellipse cx={-30} cy={-10} rx={16} ry={30} fill="#fff" opacity={0.6} />
          </g>
          <Prohibido x={560} y={810} s={0.8} a={ip(f, [45, 65], [0, 1])} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Algunas mujeres sienten ansiedad constante, irritabilidad, culpa,
  const f = useCurrentFrame();
  const t1 = 0, t2 = 87, t3 = 124; // ansiedad, irritabilidad, culpa (relativo al plano)
  const fase = f < t2 ? 0 : f < t3 ? 1 : 2;
  const [sx] = fase === 0 ? shake(f, 4) : [0, 0];
  const rojo = fase === 1 ? lin(f, [t2, t2 + 10], [0, 1]) : 0;
  const pesaY = fase === 2 ? ip(f, [t3, t3 + 12], [300, 880]) : 300;
  const agacha = fase === 2 ? lin(f, [t3 + 10, t3 + 16], [0, 1]) : 0;
  return (
    <Stage fondo={fase === 1 ? 'calor' : 'ciruela'} bokeh={false}>
      <Cam cx={540 + sx} cy={1180} s={ip(f, [t1, t2 - 1, t2, t3 - 1, t3, 140], [1.05, 1.15, 1.2, 1.25, 1.05, 1.1])}>
        <Sala piso={1800}>
          <Persona r={CARO} x={540} y={1380 + agacha * 60} s={1.0}
            cabeza={{ boca: fase === 0 ? 'dientes' : fase === 1 ? 'grande' : 'triste', cejas: fase === 1 ? 'enojo' : 'preocupado', mira: fase === 2 ? [0, 0.8] : [0, 0], sudor: fase === 0 ? 1 : 0, rubor: rojo }}
            {...ABRAZA} />
          {fase === 0 && <g transform="translate(830,1000) scale(0.7)"><Corazon x={0} y={0} s={1.4 + Math.abs(Math.sin(f / 2)) * 0.25} /></g>}
          {fase === 0 && [0, 1, 2].map((k) => <path key={k} d={`M${260 - k * 20},${880 + k * 60} q-30,15 0,30 q30,15 0,30`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />)}
          {fase === 1 && [-1, 1].map((sg) => [0, 1].map((k) => {
            const p = ((f * 3 + k * 25) % 50) / 50;
            return <path key={sg + '' + k} d={`M${540 + sg * 160},${900 - p * 200} q${sg * 20},-30 0,-60 q${-sg * 20},-30 0,-60`} fill="none" stroke="#f4f1ea" strokeWidth={14} strokeLinecap="round" opacity={(1 - p) * 0.8} />;
          }))}
          {fase === 2 && <Pesa x={540} y={pesaY} s={0.8} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // agotamiento extremo o pierden el interés por cosas que antes disfrutaban.
  const f = useCurrentFrame();
  const nivel = ip(f, [0, 50], [0.6, 0.02]);
  const gris = ip(f, [60, 110], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 55, 127], [540, 540, 540])} cy={ip(f, [0, 55, 127], [1050, 1150, 1180])} s={ip(f, [0, 55, 127], [1.25, 1.05, 1.0])}>
        <Sala piso={1800}>
          <Guitarra x={190} y={1640} s={0.8} gris={gris} />
          <Caballete x={890} y={1430} s={0.75} gris={gris} />
          <Persona r={CARO} x={540} y={1420} s={0.95} inclina={-6}
            cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.7, mira: f > 60 ? [-0.8, 0.3] : [0, 0] }}
            brazoI={{ e: [-200, 240], m: [-170, 380] }} brazoD={{ e: [200, 240], m: [170, 380] }} />
          <Bateria x={540} y={820} s={0.9 * pop(f, 2)} nivel={nivel} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Y lo más importante:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 46], [1250, 1100])} s={ip(f, [0, 46], [1.0, 1.35])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={540} y={1360} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }}
            brazoD={{ e: [220, 40], m: [210, -140], mano: 'señala' }} />
          <g transform={`translate(780,820) scale(${pop(f, 6) * 0.8})`}>
            <path d="M0,-80 L22,-24 L80,-20 L34,16 L50,74 L0,42 L-50,74 L-34,16 L-80,-20 L-22,-24 Z" fill="#ffd23f" {...P} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // pueden amar a su bebé profundamente y aun así sentirse emocionalmente destrozadas.
  const f = useCurrentFrame();
  const corte = 70; // «y aun así…» (42,92 s)
  const grieta = ip(f, [corte + 10, corte + 30], [0, 1]);
  return (
    <Stage fondo={f < corte ? 'ciruela' : 'noche'} bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, corte, 165], [1.0, 1.1, 1.2])}>
        <Recamara hora={f < corte ? 0.4 : 2} tono={f < corte ? 0.4 : 0}>
          <Persona r={CARO} x={540} y={1300} s={1.0}
            cabeza={{ boca: f < corte ? 'sonrisa' : 'ondulada', cejas: f < corte ? 'arriba' : 'preocupado', mira: [0, 0.6], parpado: f < corte ? 0 : 0.3 }} {...CARGA} />
          <Bebe x={540} y={1550} s={0.9} duerme />
          {f > corte + 20 && <Lagrimas x={540} y={1300} s={1.0} o={lin(f, [corte + 20, corte + 30], [0, 1])} />}
          <Corazones x={540} y={880} n={5} o={f < corte ? lin(f, [4, 20], [0, 1]) : lin(f, [corte, corte + 8], [1, 0])} c="#ff8ac0" />
          <CorazonRoto x={820} y={800} s={0.8 * (f < corte ? pop(f, 30) : 1)} grieta={grieta} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // La depresión posparto no es un berrinche ni una exageración.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1170} s={ip(f, [0, 107], [1.0, 1.12])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={300} y={1380} s={0.85} inclina={f > 50 ? Math.sin(f / 3) * 5 : 0}
            cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, -0.3] }}
            brazoD={{ e: [220, 60], m: [300, -40], mano: 'señala' }} />
          <Mascara x={740} y={960} s={0.9 * pop(f, 10)} />
          <Prohibido x={740} y={960} s={0.85} a={ip(f, [50, 75], [0, 1])} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Es una condición médica que necesita atención.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1170} s={ip(f, [0, 85], [1.12, 1.02])}>
        <Consultorio piso={1640}>
          <Persona r={CARO} x={320} y={1380} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [1, -0.2] }}
            brazoI={{ e: [-200, 230], m: [-60, 300] }} brazoD={{ e: [200, 230], m: [60, 300] }} />
          <Persona r={LUPE} x={790} y={1360} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }}
            brazoI={{ e: [-220, 120], m: [-330, 60], mano: 'abierta' }} />
          {/* cruz médica */}
          <g transform={`translate(560,820) scale(${pop(f, 8) * 0.9})`}>
            <circle r={150} fill="#7ed957" opacity={0.25} />
            <path d="M-40,-110 L40,-110 L40,-40 L110,-40 L110,40 L40,40 L40,110 L-40,110 L-40,40 L-110,40 L-110,-40 L-40,-40 Z" fill="#f4f6f8" {...P} />
            <path d="M-26,-96 L26,-96 L26,-26 L96,-26 L96,26 L26,26 L26,96 L-26,96 L-26,26 L-96,26 L-96,-26 L-26,-26 Z" fill="#3fb8a8" />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Porque después de dar a luz, no solamente nace un bebé…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 95], [1300, 1200])} s={ip(f, [0, 95], [1.25, 1.05])}>
        <Recamara hora={1.5} tono={0.1}>
          <Cuna x={540} y={1500} s={1.0}>
            <circle cx={0} cy={-120} r={260} fill="#ffe9a0" opacity={0.12 + 0.05 * Math.sin(f / 8)} />
            <Bebe x={0} y={-130} s={0.85} r={-80} duerme />
          </Cuna>
          {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={200 + rnd(i) * 680} cy={700 + rnd(i + 4) * 500} r={4 + rnd(i + 1) * 5} fill="#ffe9a0" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />)}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // también comienza una etapa en la que la mamá necesita que alguien cuide de ella. + remate
  const f = useCurrentFrame();
  const cobija = ip(f, [90, 118], [0, 1]);
  const mira = f > 140;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 200], [1160, 1200])} s={ip(f, [0, 150, 200], [1.0, 1.1, 1.2])}>
        <Sala piso={1800}>
          <Ventana x={150} y={620} w={240} h={280} hora={0.5} />
          <Sillon x={540} y={1340} w={900} c="#c86a4a" />
          <Persona r={ROSA} x={830} y={1330} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.2] }}
            brazoI={{ e: [-200, 120], m: [-260, 20], mano: 'abierta' }} />
          <Persona r={CARO} x={460} y={1430} s={0.95}
            cabeza={{ boca: 'sonrisa', cejas: mira ? 'arriba' : 'normal', mira: mira ? [0, 0] : [0.6, 0], parpado: mira ? 0 : 0.2 }} {...ABRAZA} />
          {/* cobija que la envuelve */}
          <g opacity={cobija > 0 ? 1 : 0} transform={`translate(0,${(1 - cobija) * -500})`}>
            <path d="M200,1480 Q460,1420 720,1480 L740,1800 L180,1800 Z" fill="#7ed957" {...P} />
            <path d="M200,1480 Q460,1420 720,1480 L720,1530 Q460,1470 200,1530 Z" fill="#f4f1ea" {...P} strokeWidth={5} />
          </g>
          <Taza x={830 - 260 * 0.8} y={1330 + 30} s={0.7 * pop(f, 60)} />
          <Corazones x={460} y={900} n={5} o={lin(f, [115, 135], [0, 1])} c="#ff8ac0" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [100, P2, 'barrido'], [258, P3, 'destello'], [315, P4, 'fundido'], [433, P5, 'zoom'], [586, P6, 'barrido'],
  [725, P7, 'zoom'], [820, P8, 'barrido'], [905, P9, 'iris'], [1045, P10, 'empuje'], [1173, P11, 'destello'],
  [1218, P12, 'fundido'], [1383, P13, 'barrido'], [1490, P14, 'iris'], [1578, P15, 'fundido'], [1673, P16, 'zoom'],
];
const CLAVES = ['maravilloso…', 'cuchara.', 'cuchara!', 'serio.', 'estrógeno', 'sueño,', 'posparto.', 'llorar.', 'ansiedad', 'culpa,', 'agotamiento', 'importante:', 'bebé', 'destrozadas.', 'berrinche', 'médica', 'nace', 'cuide'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
