/**
 * Un espermograma perfecto no garantiza ser papá (2026-12-12) — 47,8 s + remate
 * Protagonista: el barbudo (con Sofi y la Dra. Lupe).
 * Estudio: Wayne State (nov-2026): 327 hombres con espermograma normal; más ADN mitocondrial en el esperma = más tiempo
 * para lograr embarazo. Asociación, no causalidad.
 * Metáforas: nadadores con pilas en el cuello, mochila que se vacía antes de la carrera, maleta de más. Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Nadador, Helice } from '../../lib/Nadador';
import { TejidoCuerpo, Consultorio, Sala } from '../../lib/Invierno';
import { Laboratorio, Microscopio } from '../../lib/Lugares';
import { Aula, Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1490;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora, SOFI = REPARTO.pareja;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
type Ojos = 'normal' | 'feliz' | 'sueño' | 'cerrados' | 'susto' | 'enojo';
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

// ---------- utilería propia ----------
/** Pila con carita (mitocondria) */
const Pila: React.FC<{ x: number; y: number; s?: number; r?: number; carga?: number; cara?: boolean }> = ({ x, y, s = 1, r = 0, carga = 1, cara = true }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-22} y={-14} width={44} height={28} rx={6} fill="#3a3a48" {...P} strokeWidth={4} />
    <rect x={-19} y={-11} width={38 * carga} height={22} rx={4} fill="#7ed957" />
    <rect x={22} y={-6} width={7} height={12} rx={2} fill="#ffd23f" stroke={INK} strokeWidth={3} />
    {cara && <g><circle cx={-6} cy={-2} r={3} fill={INK} /><circle cx={6} cy={-2} r={3} fill={INK} /><path d="M-5,5 Q0,9 5,5" fill="none" stroke={INK} strokeWidth={2.5} /></g>}
  </g>
);

/** Nadador con pilas en el cuello, mochila o maleta opcionales (mismo sistema de coordenadas que Nadador). */
const NadadorPilas: React.FC<{
  x: number; y: number; s?: number; rot?: number; seed?: number; vel?: number; pilas?: number; mochila?: number; maleta?: number;
  gorro?: string; googles?: boolean; ojos?: Ojos; boca?: BocaN; sudor?: number; brillo?: number;
}> = ({ x, y, s = 1, rot = 0, seed = 0, vel = 1, pilas = 0, mochila = 0, maleta = 0, gorro, googles, ojos = 'normal', boca = 'sonrisa', sudor = 0, brillo = 0 }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 6 + seed) * 4;
  return (
    <g>
      {maleta > 0 && (
        <g transform={`translate(${x},${y + bob}) rotate(${rot}) scale(${s})`}>
          <path d="M-80,0 Q-180,40 -250,90" fill="none" stroke={INK} strokeWidth={8} />
          <g transform={`translate(-330,${100 + Math.sin(f / 4 + seed) * 6}) scale(${maleta})`}>
            <rect x={-90} y={-70} width={180} height={140} rx={18} fill="#a8663a" {...P} />
            <rect x={-90} y={-12} width={180} height={18} fill="#7a4424" stroke={INK} strokeWidth={4} />
            <path d="M-30,-70 L-30,-95 L30,-95 L30,-70" fill="none" stroke={INK} strokeWidth={10} />
            {[-70, 70].map((cx) => <circle key={cx} cx={cx} cy={78} r={14} fill="#3a3a48" stroke={INK} strokeWidth={4} />)}
            <g transform="translate(0,40) scale(0.9)"><Helice x={0} y={0} h={60} w={14} o={1} /></g>
          </g>
        </g>
      )}
      <Nadador x={x} y={y} s={s} rot={rot} seed={seed} vel={vel} gorro={gorro} googles={googles} ojos={ojos} boca={boca} sudor={sudor} />
      <g transform={`translate(${x},${y + bob}) rotate(${rot}) scale(${s})`}>
        {brillo > 0 && <circle cx={-66} cy={0} r={60} fill="#ffe680" opacity={0.35 * brillo} />}
        {pilas > 0 && [-82, -50].map((px, i) => <Pila key={i} x={px} y={-2} s={0.55 * pop(f, 0) * pilas} r={90} cara={false} />)}
        {mochila > 0 && (
          <g transform={`translate(-60,-46) scale(${mochila})`}>
            <rect x={-34} y={-40} width={68} height={70} rx={16} fill="#ff5a7a" {...P} strokeWidth={5} />
            <rect x={-22} y={0} width={44} height={22} rx={6} fill="#e03a5a" stroke={INK} strokeWidth={4} />
            <path d="M-20,-40 Q0,-60 20,-40" fill="none" stroke={INK} strokeWidth={6} />
          </g>
        )}
      </g>
    </g>
  );
};

/** Hoja de resultados (sin texto: palomitas verdes y barras) */
const Hoja: React.FC<{ x: number; y: number; s?: number; r?: number; checks?: number }> = ({ x, y, s = 1, r = 0, checks = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={14} fill="#a8663a" {...P} />
    <rect x={-125} y={-170} width={250} height={350} rx={6} fill="#fbf8ef" stroke={INK} strokeWidth={4} />
    <rect x={-50} y={-215} width={100} height={36} rx={8} fill="#c8c8d0" {...P} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(0,${-110 + i * 78})`}>
        <rect x={-100} y={-10} width={120} height={18} rx={9} fill="#c8d4e4" />
        {checks > i * 0.25 && <path d="M50,-4 L70,16 L108,-26" fill="none" stroke="#3fb85a" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    ))}
  </g>
);

/** Cuna con móvil (bebé que no llega) */
const Cuna: React.FC<{ x: number; y: number; s?: number; vacia?: boolean }> = ({ x, y, s = 1, vacia = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`rotate(${Math.sin(f / 20) * 8},0,-300)`}>
        <line x1={0} y1={-420} x2={0} y2={-300} stroke={INK} strokeWidth={6} />
        <line x1={-90} y1={-300} x2={90} y2={-300} stroke={INK} strokeWidth={6} />
        {[-90, 0, 90].map((mx, i) => (
          <g key={i}><line x1={mx} y1={-300} x2={mx} y2={-250} stroke={INK} strokeWidth={4} />
            <circle cx={mx} cy={-232} r={20} fill={['#ffd23f', '#6ec8ff', '#ff9ab0'][i]} stroke={INK} strokeWidth={4} /></g>
        ))}
      </g>
      <rect x={-200} y={-120} width={400} height={160} rx={20} fill="#f4e4c8" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-180 + i * 44} y={-200} width={14} height={100} fill="#f4e4c8" stroke={INK} strokeWidth={4} />)}
      <rect x={-210} y={-214} width={420} height={22} rx={10} fill="#d8b890" {...P} strokeWidth={5} />
      <rect x={-200} y={40} width={22} height={70} fill="#d8b890" stroke={INK} strokeWidth={4} />
      <rect x={178} y={40} width={22} height={70} fill="#d8b890" stroke={INK} strokeWidth={4} />
      {vacia && <path d="M-150,-100 Q0,-60 150,-100" fill="none" stroke="#c8b8e8" strokeWidth={30} strokeLinecap="round" />}
    </g>
  );
};

/** Pista de carreras líquida (carriles) */
const Pista: React.FC<{ y: number; n?: number; h?: number }> = ({ y, n = 3, h = 220 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <rect x={-400} y={y + i * h} width={1880} height={h} fill={i % 2 ? '#2a6aa8' : '#3a7ac0'} />
          <line x1={-400} y1={y + i * h} x2={1480} y2={y + i * h} stroke="#fff" strokeWidth={8} strokeDasharray="30 30" strokeDashoffset={f * 4} />
        </g>
      ))}
      <rect x={-400} y={y + n * h} width={1880} height={20} fill="#fff" />
    </g>
  );
};

/** Óvulo: círculo grande con corona y carita tranquila */
const Ovulo: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos }> = ({ x, y, s = 1, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + Math.sin(f / 15) * 0.02)})`}>
      <circle r={190} fill="#ffe0a8" opacity={0.4} />
      <circle r={160} fill="#ffd9b0" {...P} />
      <circle r={120} fill="#ffc890" opacity={0.6} />
      {ojos === 'feliz'
        ? [-40, 40].map((ex) => <path key={ex} d={`M${ex - 18},-10 Q${ex},-30 ${ex + 18},-10`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />)
        : [-40, 40].map((ex) => <circle key={ex} cx={ex} cy={-14} r={12} fill={INK} />)}
      <path d="M-26,30 Q0,50 26,30" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const Estrellita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x},${y}) scale(${s})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff6a0" stroke={INK} strokeWidth={4} />
);

// =============== planos ===============
const P1: React.FC = () => { // Un espermograma perfecto no garantiza que vayas a ser papá.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 25, 124], [380, 520, 540])} cy={ip(f, [0, 25, 124], [1000, 1080, 1060])} s={ip(f, [0, 25, 124], [1.9, 1.05, 1.12])}>
        <Consultorio piso={1580}>
          <Hoja x={360} y={1060} s={1.0 * pop(f, 0)} r={-6} checks={lin(f, [5, 35], [0, 1.01])} />
          {f > 40 && <Cifra x={360} y={780} texto="100%" s={0.45 * pop(f, 40)} />}
          <Barbudo x={760} y={1350} s={0.78} cabeza={{ boca: f < 70 ? 'grande' : 'o', cejas: f < 70 ? 'arriba' : 'preocupado', mira: [-1, -0.2] }}
            brazoI={f < 70 ? { e: [-230, 40], m: [-180, -150], mano: 'puño' } : abajoI} brazoD={abajoD} />
          <Cuna x={330} y={1640} s={0.42 * pop(f, 60)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es dónde se esconde el problema:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 87], [520, 560])} cy={1080} s={ip(f, [0, 87], [1.05, 1.15])}>
        <Sala piso={1580}>
          <Barbudo x={330} y={1340} s={0.72} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0.3] }}
            brazoI={abajoI} brazoD={{ e: [230, 60], m: [150, -60], mano: 'abierta' }} />
          <Persona r={SOFI} x={780} y={1360} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0.4] }} brazoI={abajoI} brazoD={abajoD} />
          <Lupa x={lin(f, [0, 87], [380, 720])} y={1500 + Math.sin(f / 7) * 30} s={0.9} />
          {f > 30 && <text x={560} y={900} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={140 * pop(f, 30)} fill="#ffd23f" stroke={INK} strokeWidth={7}>?</text>}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // en el motor del espermatozoide.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 65], [540, 420])} cy={1080} s={ip(f, [0, 65], [1.0, 1.6])}>
        <TejidoCuerpo tono={0.3}>
          <NadadorPilas x={640} y={1080} s={2.0} seed={1} vel={1.4} brillo={0.5 + 0.5 * Math.sin(f / 4)} ojos="normal" boca="sonrisa" />
          {/* engranes del motor */}
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${508 + i * 40},${1040 + i * 60}) rotate(${(i ? -1 : 1) * f * 8}) scale(${0.6 * pop(f, 10 + i * 6)})`}>
              <circle r={40} fill="#ffd23f" {...P} strokeWidth={5} />
              {Array.from({ length: 8 }).map((_, k) => <rect key={k} x={-8} y={-58} width={16} height={22} fill="#ffd23f" stroke={INK} strokeWidth={4} transform={`rotate(${k * 45})`} />)}
              <circle r={12} fill={INK} />
            </g>
          ))}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Cada espermatozoide nada gracias a sus mitocondrias, unas pilas diminutas en su cuello.
  const f = useCurrentFrame();
  const z = ip(f, [90, 130], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 90, 130, 173], [540, 540, 470, 460])} cy={ip(f, [0, 90, 130], [1100, 1100, 1060])} s={ip(f, [0, 90, 130, 173], [1.0, 1.0, 1.8, 1.9])}>
        <TejidoCuerpo tono={0.1}>
          {[0, 1, 2].map((i) => (
            <NadadorPilas key={i} x={(-150 + ((f * 4 + i * 420) % 1300))} y={760 + i * 260} s={0.7} seed={i} vel={1.5} pilas={pop(f, 30)} ojos="feliz" boca="grande" gorro={['#ff5a7a', '#ffd23f', '#3fb8a8'][i]} />
          ))}
          <NadadorPilas x={640} y={1110} s={1.5} seed={4} vel={1.6} pilas={pop(f, 40)} brillo={z} ojos="feliz" boca="grande" />
          {f > 50 && [0, 1, 2, 3].map((i) => <Pila key={i} x={260 + i * 70} y={1380 + Math.sin(f / 8 + i) * 10} s={1.3 * pop(f, 50 + i * 6)} carga={0.4 + rnd(i) * 0.6} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Al madurar, debería deshacerse de casi todo el ADN de esas pilas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 129], [1.25, 1.1])}>
        <TejidoCuerpo tono={0.2}>
          <NadadorPilas x={700} y={1100} s={1.7} seed={2} vel={1} pilas={1} ojos="normal" boca="sonrisa" />
          {/* hélices de ADN que salen volando de las pilas */}
          {Array.from({ length: 6 }).map((_, i) => {
            const t = lin(f, [20 + i * 12, 80 + i * 12], [0, 1]);
            if (t <= 0) return null;
            const ang = -2.2 + i * 0.45;
            return <g key={i} opacity={1 - t * 0.6} transform={`translate(${588 + Math.cos(ang) * t * 420},${1100 + Math.sin(ang) * t * 420}) rotate(${t * 200 + i * 30})`}><Helice x={0} y={0} h={90} w={22} o={1} /></g>;
          })}
          {f > 20 && <Cifra x={540} y={1620} texto={`${Math.round(lin(f, [20, 110], [100, 3]))}%`} s={0.55} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // como quien vacía la mochila antes de una carrera.
  const f = useCurrentFrame();
  const vacia = lin(f, [15, 55], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 80], [500, 560])} cy={ip(f, [0, 80], [1150, 1100])} s={ip(f, [0, 80], [1.2, 1.05])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#1a2a4a" />
        {/* gradas con público */}
        {Array.from({ length: 4 }).map((_, r) => (
          <g key={r}>
            <rect x={-400} y={540 + r * 90} width={1880} height={90} fill={r % 2 ? '#3a3a5a' : '#4a4a6a'} />
            {Array.from({ length: 14 }).map((_, k) => <circle key={k} cx={-300 + k * 130 + (r % 2) * 60} cy={570 + r * 90 + Math.abs(Math.sin(f / 5 + k + r)) * -12} r={26} fill={['#ff9ab0', '#ffd23f', '#6ec8ff', '#7ed957'][(k + r) % 4]} stroke={INK} strokeWidth={4} />)}
          </g>
        ))}
        <Pista y={920} n={3} h={240} />
        <rect x={180} y={900} width={20} height={760} fill="#fff" />
        <NadadorPilas x={480} y={1280} s={1.2} seed={3} vel={0.8} pilas={1} mochila={1 - vacia * 0.999} ojos={vacia > 0.9 ? 'feliz' : 'normal'} boca="grande" googles gorro="#ff5a7a" />
        {/* cosas que salen de la mochila */}
        {Array.from({ length: 5 }).map((_, i) => {
          const t = lin(f, [15 + i * 7, 60 + i * 7], [0, 1]);
          if (t <= 0 || t >= 1) return null;
          return <g key={i} transform={`translate(${410 - t * (150 + i * 60)},${1220 - Math.sin(t * Math.PI) * 320 + t * 200}) rotate(${t * 360})`}><Helice x={0} y={0} h={60} w={14} o={1} /></g>;
        })}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Un estudio de la Universidad Wayne State revisó a trescientos veintisiete hombres con resultados normales.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [60, 120], [0, 327]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 182], [520, 560])} cy={1100} s={ip(f, [0, 182], [1.0, 1.1])}>
        <Laboratorio>
          <Microscopio x={330} y={1170} s={0.9} />
          <Persona r={LUPE} x={760} y={1360} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.2] }}
            brazoI={{ e: [-220, 60], m: [-300, 0], mano: 'señala' }} brazoD={abajoD} />
          {f > 100 && [0, 1, 2, 3, 4].map((i) => <Hoja key={i} x={140 + i * 200} y={1660} s={0.42 * pop(f, 100 + i * 5)} r={-8 + i * 4} checks={1.01} />)}
        </Laboratorio>
      </Cam>
      {f > 55 && <Cifra x={540} y={720} texto={String(n)} s={0.7 * pop(f, 55)} />}
    </Stage>
  );
};

const P8: React.FC = () => { // Los que guardaban más ADN mitocondrial tardaban más en lograr un embarazo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 142], [520, 620])} cy={1100} s={ip(f, [0, 142], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.2}>
          <Ovulo x={880} y={1100} s={0.85} />
          <NadadorPilas x={lin(f, [0, 110], [200, 600])} y={880} s={1.0} seed={1} vel={2} pilas={1} ojos="feliz" boca="grande" gorro="#3fb8a8" googles />
          <NadadorPilas x={lin(f, [0, 142], [470, 540])} y={1360} s={1.0} seed={2} vel={0.4} pilas={1} maleta={pop(f, 10)} ojos="sueño" boca="triste" sudor={1} gorro="#ffd23f" />
          {f > 110 && <Corazones x={760} y={880} n={3} o={lin(f, [110, 125], [0, 1])} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Ojo: es una asociación, todavía no prueba que lo cause.
  const f = useCurrentFrame();
  const g = ip(f, [40, 80], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 20, 118], [940, 1040, 1040])} s={ip(f, [0, 20, 118], [1.4, 1.05, 1.12])}>
        <Aula piso={1560} pizarron={
          <g>
            <g transform="translate(280,760) scale(0.7)"><Pila x={0} y={0} s={2.4} carga={0.3} /></g>
            <g transform="translate(780,760) scale(0.7)"><Ovulo x={0} y={0} s={0.5} ojos="normal" /></g>
            <path d={`M360,760 L${360 + 340 * g},760`} stroke="#fff" strokeWidth={10} strokeDasharray="24 20" />
            {f > 70 && <text x={530} y={720} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130 * pop(f, 70)} fill="#ffd23f" stroke={INK} strokeWidth={6}>?</text>}
          </g>
        }>
          <Persona r={LUPE} x={540} y={1400} s={0.82} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0] }}
            brazoI={{ e: [-220, 40], m: [-200, -170], mano: 'señala', rot: -10 }} brazoD={abajoD} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Pero podría convertirse en un análisis nuevo para parejas que no saben por qué no llega el bebé.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 167], [540, 520])} cy={ip(f, [0, 167], [1080, 1040])} s={ip(f, [0, 167], [1.0, 1.12])}>
        <Consultorio piso={1600}>
          <Microscopio x={170} y={1180} s={0.6} />
          <Persona r={LUPE} x={420} y={1360} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI}
            brazoD={{ e: [220, 40], m: [260, -60], mano: 'abierta' }} />
          <Barbudo x={760} y={1380} s={0.62} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={SOFI} x={960} y={1390} s={0.6} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [-1, -0.2] }} brazoI={abajoI} brazoD={abajoD} />
          {f > 90 && <Cuna x={600} y={1000} s={0.5 * pop(f, 90)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // O sea: tus nadadores pueden verse perfectos...
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 97], [1.3, 1.1])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#1a2a4a" />
        <Pista y={1260} n={2} h={240} />
        {/* podio */}
        <rect x={290} y={1080} width={500} height={180} rx={10} fill="#ffd23f" {...P} />
        {[0, 1, 2].map((i) => (
          <NadadorPilas key={i} x={360 + i * 180} y={960 - (i === 1 ? 40 : 0)} s={0.85} rot={-90} seed={i} vel={1} pilas={1} googles gorro={['#ff5a7a', '#3fb8a8', '#8a7ae0'][i]} ojos="feliz" boca="grande" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => <Estrellita key={i} x={200 + rnd(i) * 680} y={760 + rnd(i + 9) * 300} s={0.6 + 0.4 * Math.abs(Math.sin(f / 6 + i))} />)}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // y aun así cargar maleta de más.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 30 && f < 50 ? 6 : 0);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 40, 126], [560, 580, 580]) + sx} cy={ip(f, [0, 40, 126], [1100, 1020, 990]) + sy} s={ip(f, [0, 40, 126], [1.0, 1.25, 1.32])}>
        <Sala piso={1580}>
          <Barbudo x={680} y={1330} s={0.85} cabeza={{ boca: f > 50 ? 'sonrisa' : 'o', cejas: f > 50 ? 'picaro' : 'arriba', ojoGuino: f > 60, mira: [0, 0] }}
            brazoI={abajoI} brazoD={f > 50 ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : abajoD} />
          <NadadorPilas x={lin(f, [0, 126], [380, 410])} y={1300} s={0.6} seed={5} vel={0.5} pilas={1} maleta={pop(f, 10) * 0.8} ojos="sueño" boca="triste" sudor={1} gorro="#ffd23f" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [122, P2, 'barrido'], [209, P3, 'zoom'], [274, P4, 'iris'], [447, P5, 'empuje'], [576, P6, 'barrido'],
  [656, P7, 'fundido'], [838, P8, 'zoom'], [980, P9, 'barrido'], [1099, P10, 'iris'], [1265, P11, 'destello'], [1362, P12, 'zoom'],
];
const CLAVES = ['perfecto', 'problema', 'motor', 'mitocondrias', 'ADN', 'mochila', 'trescientos', 'embarazo', 'asociación', 'análisis', 'nadadores', 'maleta'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
