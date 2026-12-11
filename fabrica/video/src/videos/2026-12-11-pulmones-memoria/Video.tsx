/**
 * Tus pulmones tienen su propia alarma y memoria (2026-12-11, extra) — 46,7 s + remate
 * Protagonista: El Godín. Secundaria: la Dra. Lupe.
 * Estudio: UCLA / eLife (dic-2026): el pulmón fabrica C3 en ~4 h; C3 «entrena» a los macrófagos alveolares (en ratones).
 * Metáforas: pulmones con sirena, proteína C3 con sirena, macrófagos aspiradora, gimnasio de entrenamiento,
 * guardia que reconoce al ladrón, ratón de laboratorio. Ambiente de invierno y gripa.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita, Pulmones } from '../../lib/Cuerpo';
import { Cifra, Zzz } from '../../lib/Utileria';
import { Reloj } from '../../lib/Escenarios';
import { TejidoCuerpo, Consultorio, CalleNavidad, Vaho } from '../../lib/Invierno';
import { Gimnasio, Mancuerna, TuboSangre } from '../../lib/Lugares';
import { Lab3D } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1456;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const GODIN_ABRIGO: Rasgos = { ...GODIN, ropa: 'sueter', color: '#3f6fae', colorS: '#2f5a90', color2: '#f4f1ea', manga: 'larga', extras: [] };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
type OjosT = 'normal' | 'feliz' | 'sueño' | 'cerrados' | 'susto' | 'enojo';

// ---------- utilería propia ----------
/** Sirena giratoria (origen en la base) */
const Sirena: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {on && <circle cx={0} cy={-40} r={160} fill="#ff3a4a" opacity={0.15 + 0.12 * Math.sin(f / 2)} />}
      {on && [0, 180].map((a) => <path key={a} d="M0,-40 L-70,-320 L70,-320 Z" fill="#ff5a5a" opacity={0.22} transform={`rotate(${(f * 12) % 360 + a},0,-40)`} />)}
      <rect x={-56} y={-10} width={112} height={28} rx={6} fill="#4a4a5a" {...P} strokeWidth={5} />
      <path d="M-42,-10 Q-42,-90 0,-90 Q42,-90 42,-10 Z" fill={on && f % 10 < 5 ? '#ff3a4a' : '#ff8a8a'} {...P} strokeWidth={5} />
      <ellipse cx={-14} cy={-58} rx={10} ry={18} fill="#fff" opacity={0.6} />
    </g>
  );
};

/** Pulmones de la biblioteca colocados, con sirena opcional */
const PulmonesX: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT; boca?: 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande'; sirena?: boolean; gorro?: boolean; escudo?: boolean }> =
  ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', sirena = false, gorro = false, escudo = false }) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {sirena && <Sirena x={0} y={-230} s={0.9} />}
      <Pulmones periodo={2} ojos={ojos} boca={boca} />
      {gorro && <g transform="translate(0,-232)"><path d="M-60,0 Q0,-60 60,0 Z" fill="#e8303a" {...P} strokeWidth={5} /><rect x={-70} y={-8} width={140} height={22} rx={10} fill="#fff" {...P} strokeWidth={4} /><circle cx={30} cy={-44} r={14} fill="#fff" {...P} strokeWidth={4} /></g>}
      {escudo && <g transform="translate(230,120)"><path d="M0,-60 L60,-45 Q60,30 0,66 Q-60,30 -60,-45 Z" fill="#6ec8ff" {...P} /><path d="M0,-36 L0,44 M-36,0 L36,0" stroke="#fff" strokeWidth={12} /></g>}
    </g>
  );

/** Microbio de gripa: bolita azul con picos y antifaz */
const Microbio: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: OjosT; antifaz?: boolean }> = ({ x, y, s = 1, seed = 0, ojos = 'enojo', antifaz = true }) => {
  const f = useCurrentFrame();
  const c = '#8a7ae0';
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 8}) scale(${s}) rotate(${f * 1.5 + seed * 40})`}>
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <line x1={0} y1={-60} x2={0} y2={-90} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          <circle cx={0} cy={-92} r={13} fill="#ff8a9a" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <g transform={`rotate(${-(f * 1.5 + seed * 40)})`}>
        <circle r={66} fill={c} {...P} />
        {antifaz && <path d="M-60,-22 Q-30,-40 0,-18 Q30,-40 60,-22 L56,12 Q30,22 0,4 Q-30,22 -56,12 Z" fill={INK} />}
        <Ojitos y={-6} sep={24} r={12} tipo={ojos} piel={antifaz ? INK : c} />
        <Boquita y={34} tipo="grande" w={14} />
      </g>
    </g>
  );
};

/** Anticuerpo en forma de Y con cara */
const Anticuerpo: React.FC<{ x: number; y: number; s?: number; rot?: number; ojos?: OjosT; boca?: 'sonrisa' | 'o' | 'plana' | 'triste' | 'grande' }> = ({ x, y, s = 1, rot = 0, ojos = 'normal', boca = 'o' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {[[-1], [1]].map(([k]) => (
      <g key={k}>
        <line x1={0} y1={0} x2={k * 90} y2={-120} stroke={INK} strokeWidth={56} strokeLinecap="round" />
        <line x1={0} y1={0} x2={k * 90} y2={-120} stroke="#ffd23f" strokeWidth={40} strokeLinecap="round" />
      </g>
    ))}
    <line x1={0} y1={0} x2={0} y2={150} stroke={INK} strokeWidth={60} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={150} stroke="#ffd23f" strokeWidth={44} strokeLinecap="round" />
    <Ojitos y={40} sep={14} r={10} tipo={ojos} piel="#ffd23f" />
    <Boquita y={84} tipo={boca} w={10} />
  </g>
);

/** Proteína C3: gotita naranja con ojitos; sirena opcional; silbato de entrenador opcional */
const C3: React.FC<{ x: number; y: number; s?: number; sirena?: boolean; silbato?: boolean; ojos?: OjosT; seed?: number }> = ({ x, y, s = 1, sirena = false, silbato = false, ojos = 'feliz', seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6 + seed) * 6}) scale(${s})`}>
      {sirena && <Sirena x={0} y={-80} s={0.6} />}
      <path d="M-80,10 Q-90,-70 -10,-80 Q70,-90 86,-10 Q96,70 10,80 Q-70,90 -80,10 Z" fill="#ff9a3c" {...P} />
      {[[-40, 40], [40, 30], [10, -50]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={9} fill="#e07a20" />)}
      <ellipse cx={-30} cy={-50} rx={20} ry={10} fill="#fff" opacity={0.5} />
      <Ojitos y={-8} sep={26} r={14} tipo={ojos} piel="#ff9a3c" />
      <Boquita y={28} tipo={silbato ? 'o' : 'grande'} w={14} />
      {silbato && <g transform="translate(34,30)"><rect x={0} y={-12} width={54} height={26} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} /><circle cx={50} cy={10} r={16} fill="#c8ccd8" {...P} strokeWidth={4} /></g>}
    </g>
  );
};

/** Macrófago: blob morado claro con manguera de aspiradora; gorra de guardia opcional */
const Macrofago: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT; boca?: 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande'; gorra?: boolean; manguera?: [number, number]; seed?: number; mancuerna?: number }> =
  ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', gorra = false, manguera, seed = 0, mancuerna }) => {
    const f = useCurrentFrame();
    const w = 1 + Math.sin(f / 7 + seed) * 0.05;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {manguera && (
          <g>
            <path d={`M60,20 Q${manguera[0] * 0.6},${manguera[1] * 0.2 + 120} ${manguera[0]},${manguera[1]}`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
            <path d={`M60,20 Q${manguera[0] * 0.6},${manguera[1] * 0.2 + 120} ${manguera[0]},${manguera[1]}`} fill="none" stroke="#6a6a7a" strokeWidth={20} strokeLinecap="round" strokeDasharray="10 8" />
            <rect x={manguera[0] - 40} y={manguera[1] - 16} width={80} height={32} rx={8} fill="#3a3a4a" {...P} strokeWidth={5} />
          </g>
        )}
        <g transform={`scale(${w},${1 / w})`}>
          <path d="M-110,20 Q-130,-80 -40,-100 Q30,-130 100,-80 Q150,-20 120,60 Q90,120 0,110 Q-100,110 -110,20 Z" fill="#c8a0e8" {...P} />
          <path d="M-90,60 Q-120,90 -100,120 M100,70 Q130,100 110,130" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <circle cx={30} cy={40} r={30} fill="#9a6ac8" opacity={0.6} />
          <ellipse cx={-50} cy={-70} rx={26} ry={12} fill="#fff" opacity={0.45} />
          <Ojitos y={-20} sep={34} r={20} tipo={ojos} piel="#c8a0e8" />
          <Boquita y={30} tipo={boca} w={18} />
          {gorra && <g transform="translate(0,-92)"><path d="M-80,10 Q0,-70 80,10 Z" fill="#2a3a66" {...P} strokeWidth={5} /><path d="M40,6 L120,14 L112,30 L40,22 Z" fill="#2a3a66" {...P} strokeWidth={4} /><circle cx={0} cy={-14} r={12} fill="#ffd23f" {...P} strokeWidth={3} /></g>}
        </g>
        {mancuerna !== undefined && <Mancuerna x={0} y={-150 - mancuerna * 60} s={0.8} r={0} c="#3a3a4a" />}
      </g>
    );
  };

/** Racimo de alvéolos (fondo) */
const Alveolos: React.FC<{ tono?: number }> = ({ tono = 0 }) => {
  const f = useCurrentFrame();
  const c = mix('#f59aaa', '#ff7a7a', tono);
  return (
    <g>
      {Array.from({ length: 22 }).map((_, i) => {
        const cx = -200 + (i % 6) * 300 + (Math.floor(i / 6) % 2) * 150, cy = 500 + Math.floor(i / 6) * 330;
        const r = 150 * (1 + 0.04 * Math.sin(f / 14 + i));
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill={c} {...P} />
            <circle cx={cx} cy={cy} r={r * 0.78} fill={mix(c, '#ffffff', 0.25)} />
            <path d={`M${cx - r * 0.5},${cy - r * 0.3} Q${cx},${cy - r * 0.6} ${cx + r * 0.4},${cy - r * 0.35}`} fill="none" stroke="#d0607a" strokeWidth={5} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/** Ratón de laboratorio */
const Raton: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT; boca?: 'sonrisa' | 'o' | 'triste' | 'plana' }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M120,40 Q220,${40 + Math.sin(f / 6) * 30} 260,-20`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d={`M120,40 Q220,${40 + Math.sin(f / 6) * 30} 260,-20`} fill="none" stroke="#f5a0b0" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={40} cy={30} rx={120} ry={80} fill="#f4f1ea" {...P} />
      {[-1, 1].map((k) => <g key={k}><circle cx={-60 + k * 50} cy={-90} r={46} fill="#f4f1ea" {...P} /><circle cx={-60 + k * 50} cy={-90} r={28} fill="#f5a0b0" /></g>)}
      <circle cx={-60} cy={-20} r={78} fill="#f4f1ea" {...P} />
      <circle cx={-130} cy={-6} r={12} fill="#f5a0b0" {...P} strokeWidth={4} />
      <Ojitos x={-70} y={-30} sep={24} r={13} tipo={ojos} piel="#f4f1ea" />
      <Boquita x={-80} y={14} tipo={boca} w={12} />
    </g>
  );
};

/** Cartel de «se busca» con el retrato del microbio (sin texto) */
const Cartel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-4)`}>
    <rect x={-150} y={-190} width={300} height={380} rx={8} fill="#f4e4c0" {...P} />
    <rect x={-110} y={-150} width={220} height={220} fill="#e8d4a8" {...P} strokeWidth={4} />
    <Microbio x={0} y={-40} s={0.8} />
    {[110, 140].map((yy) => <line key={yy} x1={-100} y1={yy} x2={100} y2={yy} stroke="#a88a5a" strokeWidth={10} strokeLinecap="round" />)}
    <circle cx={0} cy={-176} r={10} fill="#e8303a" {...P} strokeWidth={3} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Tus pulmones tienen su propia alarma, y además tienen memoria.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 134], [1060, 1100])} s={ip(f, [0, 25, 134], [1.7, 1.2, 1.25])}>
        <TejidoCuerpo tono={0.3}>
          <PulmonesX x={540} y={1150} s={1.5} ojos={f > 70 ? 'feliz' : 'susto'} boca={f > 70 ? 'grande' : 'o'} sirena />
          {f > 70 && <g transform={`translate(850,${1380 + Math.sin(f / 6) * 8}) rotate(10) scale(${pop(f, 70)})`}>
            <rect x={-70} y={-90} width={140} height={180} rx={10} fill="#f4f1ea" {...P} />
            <rect x={-70} y={-90} width={26} height={180} fill="#e8303a" {...P} strokeWidth={4} />
            {[0, 1, 2, 3].map((k) => <line key={k} x1={-30} y1={-50 + k * 34} x2={50} y2={-50 + k * 34} stroke="#a8b0c8" strokeWidth={8} strokeLinecap="round" />)}
          </g>}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que esa memoria no está en los anticuerpos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 130], [1.0, 1.12])}>
        <TejidoCuerpo tono={0.1} frio={0.4}>
          {[0, 1, 2].map((i) => (
            <Anticuerpo key={i} x={260 + i * 280} y={1100 + (i % 2) * 60} s={0.9 * pop(f, i * 6)} rot={Math.sin(f / 8 + i) * 10}
              ojos={f > 85 ? 'normal' : 'feliz'} boca={f > 85 ? 'o' : 'sonrisa'} />
          ))}
          {f > 85 && [0, 1, 2].map((i) => <text key={i} x={260 + i * 280} y={880} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill="#fff" opacity={pop(f, 85 + i * 4)}>?</text>)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Cuando respiras un microbio, en unas cuatro horas
  const f = useCurrentFrame();
  const mx = ip(f, [0, 40], [950, 560]), my = ip(f, [0, 40], [800, 1050]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 99], [600, 520])} cy={1060} s={ip(f, [0, 99], [1.1, 1.25])}>
        <CalleNavidad suelo={1500}>
          <Persona r={GODIN_ABRIGO} x={420} y={1380} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.3] }} brazoI={abajoI} brazoD={abajoD} />
          <Vaho x={500} y={1180} s={0.8} cada={30} />
          {f < 45 && <Microbio x={mx} y={my} s={0.35} />}
          <Reloj x={850} y={800} r={110} hora={9 + lin(f, [40, 99], [0, 4])} cara ojos="normal" />
        </CalleNavidad>
      </Cam>
      {f > 50 && <Cifra x={540} y={680} texto="4 h" s={0.55 * pop(f, 50)} />}
    </Stage>
  );
};

const P4: React.FC = () => { // el pulmón fabrica una proteína llamada C3.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 83], [1.0, 1.12])}>
        <TejidoCuerpo tono={0.5}>
          <rect x={-100} y={1300} width={1280} height={60} rx={20} fill="#4a4a5a" {...P} />
          {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-60 + i * 150} cy={1330} r={18} fill="#8a90a8" stroke={INK} strokeWidth={4} />)}
          {[0, 1, 2, 3].map((i) => <C3 key={i} x={(f * 5 + i * 300) % 1300 - 100} y={1210} s={0.6} seed={i} />)}
          <PulmonesX x={540} y={900} s={0.9} ojos="feliz" boca="grande" />
        </TejidoCuerpo>
      </Cam>
      {f > 50 && <Cifra x={540} y={720} texto="C3" s={0.6 * pop(f, 50)} />}
    </Stage>
  );
};

const P5: React.FC = () => { // Es la sirena.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 5);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 48], [1.4, 1.6])}>
        <TejidoCuerpo tono={0.8}>
          <C3 x={540} y={1150} s={1.5} sirena ojos="enojo" />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Esa sirena despierta a los macrófagos,
  const f = useCurrentFrame();
  const desp = f > 30;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 68], [1.0, 1.15])}>
        <Alveolos tono={0.3} />
        <C3 x={830} y={870} s={0.6} sirena ojos="enojo" />
        <Macrofago x={420} y={1260 - (desp ? pop(f, 30) * 40 : 0)} s={1.1} ojos={desp ? 'susto' : 'cerrados'} boca={desp ? 'o' : 'bostezo'} />
        {!desp && <Zzz x={560} y={1080} s={1} />}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // las aspiradoras que viven dentro de tus alvéolos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 91], [480, 600])} cy={1100} s={ip(f, [0, 91], [1.1, 1.2])}>
        <Alveolos tono={0.2} />
        <Macrofago x={360} y={1240} s={1.0} ojos="enojo" boca="grande" manguera={[380, -40]} />
        {[0, 1, 2].map((i) => {
          const p = ((f + i * 25) % 75) / 75;
          return <Microbio key={i} x={1000 - p * (1000 - 740)} y={1100 + i * 50 - p * 80 + 60} s={0.45 * (1 - p * 0.7)} seed={i} ojos="susto" />;
        })}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y aquí viene lo bueno: el C3 los entrena.
  const f = useCurrentFrame();
  const sube = (k: number) => Math.max(0, Math.sin(f / 8 + k));
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 113], [1.15, 1.05])}>
        <Gimnasio piso={1500}>
          <Macrofago x={300} y={1300} s={0.95} ojos="enojo" boca="grande" mancuerna={sube(0)} seed={1} />
          <Macrofago x={760} y={1320} s={0.9} ojos="enojo" boca="grande" mancuerna={sube(1.5)} seed={2} />
          <C3 x={540} y={820} s={0.9 * pop(f, 40)} silbato ojos="feliz" />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Pasada la amenaza, los macrófagos se quedan más alertas, como un guardia que ya conoce al ladrón.
  const f = useCurrentFrame();
  const llega = f > 90;
  const mx = ip(f, [90, 130], [1250, 860]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 90, 177], [460, 520, 620])} cy={1100} s={ip(f, [0, 90, 177], [1.2, 1.05, 1.15])}>
        <Alveolos tono={0.1} />
        <Cartel x={240} y={880} s={0.8 * pop(f, 50)} />
        <Macrofago x={520} y={1290} s={0.95} gorra ojos={llega ? 'enojo' : 'normal'} boca={llega ? 'grande' : 'sonrisa'} manguera={llega ? [330, -60] : undefined} />
        {llega && <Microbio x={mx} y={1150} s={0.42} ojos={f > 125 ? 'susto' : 'enojo'} />}
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // En ratones sin C3, el entrenamiento falló y el pulmón se dañó más.
  const f = useCurrentFrame();
  const malo = f > 75;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 154], [1080, 1040])} s={ip(f, [0, 154], [1.05, 1.15])}>
        <Lab3D piso={1500}>
          <Raton x={380} y={1330} s={1.0} ojos={malo ? 'susto' : 'normal'} boca={malo ? 'triste' : 'sonrisa'} />
          <g opacity={pop(f, 20)}>
            <C3 x={800} y={880} s={0.55} />
            <line x1={700} y1={780} x2={900} y2={980} stroke={INK} strokeWidth={40} strokeLinecap="round" />
            <line x1={700} y1={780} x2={900} y2={980} stroke="#ff3a4a" strokeWidth={24} strokeLinecap="round" />
          </g>
          <g transform="translate(800,1270)" opacity={pop(f, 45)}>
            <Macrofago x={0} y={0} s={0.55} ojos="sueño" boca="bostezo" mancuerna={0} />
          </g>
          {malo && <g transform="translate(560,1020)" opacity={pop(f, 75)}>
            <PulmonesX x={0} y={0} s={0.45} ojos="susto" boca="triste" />
            <path d="M-80,-40 l30,30 l-20,30 l30,30" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>}
        </Lab3D>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Falta comprobarlo en personas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 49], [980, 1040])} s={ip(f, [0, 49], [1.35, 1.2])}>
        <Consultorio piso={1520}>
          <Persona r={LUPE} x={360} y={1330} s={0.88} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [1, 0] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [200, -170], mano: 'señala', rot: -10 }} />
          <Persona r={GODIN} x={790} y={1350} s={0.82} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // pero cambia la idea de que solo la sangre defiende tus pulmones.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 119], [1.0, 1.1])}>
        <Consultorio piso={1520}>
          <TuboSangre x={260} y={1200} s={1.6 * pop(f, 4)} nivel={0.7} />
          <g transform={`translate(260,${960 + Math.sin(f / 6) * 8})`} opacity={pop(f, 4)}><Ojitos y={0} sep={20} r={13} tipo="feliz" piel="#eef6ff" /></g>
          <PulmonesX x={700} y={1150} s={0.85 * pop(f, 50)} ojos="feliz" boca="grande" escudo />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Así que cada gripe que superas deja a tus pulmones un poco más mañosos.
  const f = useCurrentFrame();
  const guino = f > 90;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 90, 191], [560, 480, 470])} cy={ip(f, [0, 90, 191], [1080, 1000, 990])} s={ip(f, [0, 90, 191], [1.0, 1.3, 1.38])}>
        <CalleNavidad suelo={1500}>
          <Persona r={GODIN_ABRIGO} x={440} y={1380} s={0.9} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : abajoD} />
          <Vaho x={520} y={1160} s={0.8} cada={40} />
          <PulmonesX x={700} y={860} s={0.5 * pop(f, 10)} ojos="feliz" boca="grande" gorro />
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [134, P2, 'barrido'], [264, P3, 'fundido'], [363, P4, 'zoom'], [446, P5, 'destello'], [494, P6, 'iris'], [562, P7, 'zoom'],
  [653, P8, 'barrido'], [766, P9, 'empuje'], [943, P10, 'barrido'], [1097, P11, 'iris'], [1146, P12, 'zoom'], [1265, P13, 'destello'],
];
const CLAVES = ['alarma', 'anticuerpos', 'cuatro', 'C3', 'sirena', 'macrófagos', 'bueno', 'entrena', 'guardia', 'ratones', 'personas', 'sangre', 'mañosos'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
