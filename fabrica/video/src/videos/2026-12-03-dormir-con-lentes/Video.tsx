/**
 * Dormir con lentes de contacto multiplica el riesgo de infección (2026-12-03) — 42,8 s + remate
 * Protagonista: Leo (hoy sin sus lentes de pasta: usa lentes de contacto). Secundaria: la Dra. Lupe.
 * Fuente principal: CDC, MMWR 2018 (riesgo 6-8 veces mayor; ~1/3 de usuarios duerme o toma siestas con ellos).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix, Zzz } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Bacteria, Cifra } from '../../lib/Utileria';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { OjoFrente, Borroso } from '../../lib/Vista';
import { Sala, Sillon, Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import tiempos from './tiempos.json';

export const TOTAL = 1338;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo, LUPE = REPARTO.doctora;
const LEO_C: Rasgos = { ...LEO, lentes: false, lentesPasta: undefined };
const LEO_PIJAMA: Rasgos = { ...LEO_C, ropa: 'playera', color: '#6ec8ff', colorS: '#4aa8e0', manga: 'corta', extras: [] };
const MICROBIOS = ['#7ed957', '#ff8ac0', '#ffd23f', '#6ac8a0', '#c8a0ff'];
/** y de una curva cuadrática simétrica (extremos y0, control yc) en t∈[0,1] */
const curva = (t: number, y0: number, yc: number) => (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * yc + t * t * y0;

// ---------- utilería ----------
/** Lente de contacto (domo azul translúcido con brillo) */
const LenteContacto: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean }> = ({ x, y, s = 1, r = 0, cara = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-100,20 Q0,-90 100,20 Q0,-30 -100,20 Z" fill="#9fdcff" fillOpacity={0.55} {...P} strokeWidth={5} />
    <path d="M-60,-20 Q-20,-50 20,-48" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
    {cara && <g><circle cx={-20} cy={-10} r={6} fill={INK} /><circle cx={20} cy={-10} r={6} fill={INK} /><path d="M-10,4 q10,8 20,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>}
  </g>
);

/** Estuche de lentes: dos copitas con tapa, con carita */
const Estuche: React.FC<{ x: number; y: number; s?: number; abre?: number }> = ({ x, y, s = 1, abre = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-160} y={-40} width={320} height={80} rx={40} fill="#6ec8ff" {...P} />
    {[-1, 1].map((sg) => (
      <g key={sg} transform={`translate(${sg * 90},0)`}>
        <ellipse rx={66} ry={60} cy={-10} fill="#fff" {...P} />
        <ellipse rx={50} ry={44} cy={-10} fill="#bfefff" stroke={INK} strokeWidth={4} />
        <g transform={`translate(0,${-60 - abre * 60}) rotate(${sg * abre * 40})`}><ellipse rx={70} ry={22} fill={sg < 0 ? '#3f7fe0' : '#ed5446'} {...P} strokeWidth={5} /></g>
      </g>
    ))}
    <Ojitos y={20} sep={30} r={12} tipo="feliz" piel="#6ec8ff" />
  </g>
);

/** Burbujita de oxígeno (azul clara, con brillo) */
const Oxigeno: React.FC<{ x: number; y: number; r?: number; o?: number; triste?: boolean }> = ({ x, y, r = 26, o = 1, triste = false }) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle r={r} fill="#cfefff" fillOpacity={0.7} stroke={INK} strokeWidth={4} />
    <ellipse cx={-r * 0.35} cy={-r * 0.35} rx={r * 0.25} ry={r * 0.14} fill="#fff" />
    {r > 20 && <g><circle cx={-r * 0.25} cy={r * 0.05} r={3.5} fill={INK} /><circle cx={r * 0.25} cy={r * 0.05} r={3.5} fill={INK} /><path d={triste ? `M${-r * 0.2},${r * 0.45} q${r * 0.2},-8 ${r * 0.4},0` : `M${-r * 0.2},${r * 0.3} q${r * 0.2},8 ${r * 0.4},0`} fill="none" stroke={INK} strokeWidth={3} /></g>}
  </g>
);

/** Corte de la superficie del ojo: córnea curva con lente encima y microbios atrapados en medio */
const CorteCornea: React.FC<{ lente: number; fiesta: number; asfixia?: number }> = ({ lente, fiesta, asfixia = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* globo del ojo (curva grande) */}
      <path d="M-200,1700 Q540,600 1280,1700 L1280,2300 L-200,2300 Z" fill="#fdf3ee" {...P} />
      <path d="M-120,1640 Q540,700 1200,1640" fill="none" stroke="#f08aa0" strokeWidth={22} opacity={0.6} />
      {/* venitas y el iris asomando dentro del ojo */}
      <ellipse cx={540} cy={1900} rx={360} ry={260} fill="#6b3a20" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 16 }).map((_, i) => { const an = Math.PI + (i / 15) * Math.PI; return <line key={i} x1={540 + Math.cos(an) * 160} y1={1900 + Math.sin(an) * 120} x2={540 + Math.cos(an) * 340} y2={1900 + Math.sin(an) * 240} stroke="#fff" strokeOpacity={0.2} strokeWidth={8} />; })}
      <ellipse cx={540} cy={1930} rx={150} ry={110} fill={INK} />
      {[[-60, 1500, 1], [1060, 1480, -1], [120, 1700, 1], [960, 1700, -1]].map(([vx, vy, sg], i) => <path key={i} d={`M${vx},${vy} q${(sg as number) * 60},-20 ${(sg as number) * 110},10 q${(sg as number) * 30},10 ${(sg as number) * 60},-14`} fill="none" stroke="#e05a6a" strokeWidth={6} strokeLinecap="round" />)}
      {/* córnea (capa transparente) */}
      <path d="M-200,1700 Q540,600 1280,1700 L1280,1640 Q540,520 -200,1640 Z" fill="#cfeaff" fillOpacity={0.8} stroke={INK} strokeWidth={5} />
      {/* rubor rojo de irritación cuando se asfixia */}
      <path d="M-200,1700 Q540,600 1280,1700" fill="none" stroke="#ff5a5a" strokeWidth={30} opacity={0.35 * asfixia} />
      {/* lente encima */}
      {lente > 0 && <path d={`M-140,${1600 - (1 - lente) * 400} Q540,${420 - (1 - lente) * 400} 1220,${1600 - (1 - lente) * 400}`} fill="none" stroke={INK} strokeWidth={46} opacity={lente} />}
      {lente > 0 && <path d={`M-140,${1600 - (1 - lente) * 400} Q540,${420 - (1 - lente) * 400} 1220,${1600 - (1 - lente) * 400}`} fill="none" stroke="#9fdcff" strokeWidth={34} opacity={lente} />}
      {lente > 0 && <path d={`M100,${1290 - (1 - lente) * 400} Q340,${900 - (1 - lente) * 400} 520,${860 - (1 - lente) * 400}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8 * lente} />}
      {/* microbios atrapados en el hueco */}
      {fiesta > 0 && MICROBIOS.map((c, i) => {
        const t = 0.15 + i * 0.17;
        const x = -140 + t * 1360, y = curva(t, 1620, 470);
        return <Bacteria key={i} x={x} y={y + Math.sin(f / 5 + i) * 6} s={0.6 * fiesta} c={c} ojos="feliz" boca="grande" baila={0.4} seed={i} gorro={i % 2 === 0} />;
      })}
      {fiesta > 0.5 && [0, 1, 2, 3].map((k) => { const p = ((f / 30 + k / 4) % 1); return <path key={k} d={`M${200 + k * 220},${1260 - p * 160} q14,-18 0,-36 q-14,-18 0,-36`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5 * (1 - p)} />; })}
    </g>
  );
};

/** Persona-icono para el "1 de cada 3" */
const Icono: React.FC<{ x: number; y: number; s?: number; c: string; duerme?: boolean }> = ({ x, y, s = 1, c, duerme = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {duerme && <circle cx={0} cy={60} r={170} fill="#ff5a5a" opacity={0.15} />}
    <circle cx={0} cy={-80} r={70} fill="#f1b38a" {...P} />
    <path d="M-110,160 L-110,40 Q-110,-10 0,-10 Q110,-10 110,40 L110,160 Z" fill={c} {...P} />
    {duerme ? (
      <g><path d="M-36,-84 q14,12 28,0 M8,-84 q14,12 28,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /><LenteContacto x={-22} y={-100} s={0.22} /><LenteContacto x={22} y={-100} s={0.22} /></g>
    ) : (
      <g><circle cx={-22} cy={-86} r={9} fill={INK} /><circle cx={22} cy={-86} r={9} fill={INK} /></g>
    )}
    <path d="M-20,-50 q20,12 40,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Edificio de salud pública con cruz (sin texto) */
const EdificioSalud: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-320} y={-260} width={640} height={460} fill="#e8ecf4" {...P} />
    <rect x={-340} y={-290} width={680} height={40} fill="#3a6aa8" {...P} />
    {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => <rect key={r + '-' + c} x={-280 + c * 118} y={-220 + r * 110} width={80} height={70} rx={8} fill="#9fd4ff" stroke={INK} strokeWidth={4} />))}
    <rect x={-60} y={100} width={120} height={100} fill="#3a6aa8" {...P} strokeWidth={5} />
    <g transform="translate(0,-360)"><circle r={60} fill="#fff" {...P} /><path d="M-14,-40 L14,-40 L14,-14 L40,-14 L40,14 L14,14 L14,40 L-14,40 L-14,14 L-40,14 L-40,-14 L-14,-14 Z" fill="#3a6aa8" stroke={INK} strokeWidth={4} /></g>
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Dormir con lentes de contacto multiplica el riesgo de infección.
  const f = useCurrentFrame();
  const macro = f > 48;
  const n = Math.min(32, 2 ** Math.floor(lin(f, [70, 118], [0, 5.9])));
  return (
    <Stage fondo="noche" bokeh={false}>
      {!macro ? (
        <Cam cx={ip(f, [0, 48], [480, 460])} cy={ip(f, [0, 48], [1080, 1100])} s={ip(f, [0, 48], [1.6, 1.9])}>
          <Recamara hora={2} camaY={1380}>
            <g transform="translate(540,1180) rotate(-80)"><Persona r={LEO_PIJAMA} x={0} y={0} s={0.7} cabeza={{ dormido: true, boca: 'o' }} /></g>
            <path d="M330,1150 Q600,1110 930,1170 L940,1400 L320,1400 Z" fill="#3f6fae" {...P} />
            <Zzz x={300} y={1060} s={1} />
            {/* brillo de lente en el ojo cerrado */}
            <circle cx={410} cy={1090} r={16 + Math.sin(f / 4) * 3} fill="#9fdcff" opacity={0.7} />
          </Recamara>
        </Cam>
      ) : (
        <Cam cx={540} cy={1060} s={ip(f, [48, 70, 120], [1.6, 1.0, 1.05])}>
          <TejidoCuerpo tono={0.4}>
            <g transform="translate(540,980) scale(1.2)"><circle r={300} fill="#fdf3ee" {...P} /><circle r={130} fill="#6b3a20" stroke={INK} strokeWidth={6} /><circle r={58} fill={INK} /><circle cx={-40} cy={-46} r={24} fill="#fff" /><path d="M-260,-30 Q0,-330 260,-30" fill="none" stroke="#9fdcff" strokeWidth={26} opacity={0.8} /></g>
            {Array.from({ length: n }).map((_, i) => {
              const a = rnd(i) * Math.PI * 2, r = 200 + rnd(i + 3) * 260;
              return <Bacteria key={i} x={540 + Math.cos(a) * r} y={980 + Math.sin(a) * r * 0.9} s={0.32} c={MICROBIOS[i % 5]} ojos="feliz" boca="grande" baila={0.3} seed={i} />;
            })}
          </TejidoCuerpo>
          {f > 70 && <Cifra x={540} y={1700} texto={`×${n}`} s={0.9} />}
        </Cam>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // Incluso una siesta cuenta.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 57], [1.15, 1.3])}>
        <Sala piso={1560}>
          <Sillon x={540} y={1180} w={840} c="#3fb8a8" />
          <g transform="translate(560,1260) rotate(-75)"><Persona r={{ ...LEO_C }} x={0} y={0} s={0.6} cabeza={{ dormido: true, boca: 'o' }} /></g>
          <Zzz x={330} y={1150} s={0.8} />
          <Reloj x={850} y={820} r={90} hora={3 + f / 40} ojos="sueño" />
          <LenteContacto x={420} y={1000} s={0.5 * pop(f, 15)} cara />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Según los CDC de Estados Unidos, el riesgo de infección en la córnea sube de seis a ocho veces.
  const f = useCurrentFrame();
  const fase2 = f > 70;
  const barra = ip(f, [100, 160], [1, 7]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 70, 190], [980, 1060, 1080])} s={ip(f, [0, 70, 190], [1.0, 1.05, 1.1])}>
        {!fase2 ? (
          <g>
            <rect x={-400} y={-300} width={1880} height={2600} fill="#5ab0e8" />
            <circle cx={880} cy={560} r={70} fill="#ffe26a" {...P} />
            <rect x={-400} y={1300} width={1880} height={1000} fill="#6ac04a" {...P} />
            <EdificioSalud x={540} y={1100} s={1} />
            {[-260, 340].map((tx) => <g key={tx} transform={`translate(${540 + tx},1320)`}><rect x={-14} y={-80} width={28} height={110} fill="#8a5a3a" {...P} strokeWidth={4} /><circle cx={0} cy={-150} r={90} fill="#3a9a3a" {...P} /></g>)}
          </g>
        ) : (
          <TejidoCuerpo tono={0.2}>
            <rect x={120} y={560} width={840} height={900} rx={30} fill="#f4f1ea" {...P} />
            <line x1={180} x2={900} y1={1360} y2={1360} stroke={INK} strokeWidth={8} />
            {/* barra sin dormir con lentes */}
            <rect x={240} y={1360 - 90} width={200} height={90} rx={10} fill="#7ed957" stroke={INK} strokeWidth={5} />
            <g transform="translate(340,1440)"><circle r={50} fill="#ffd23f" stroke={INK} strokeWidth={4} /><circle cx={-16} cy={-6} r={6} fill={INK} /><circle cx={16} cy={-6} r={6} fill={INK} /></g>
            {/* barra durmiendo con lentes */}
            <rect x={620} y={1360 - 90 * barra} width={200} height={90 * barra} rx={10} fill="#ff5a5a" stroke={INK} strokeWidth={5} />
            <g transform="translate(720,1440)"><circle r={50} fill="#ffd23f" stroke={INK} strokeWidth={4} /><path d="M-26,-6 q10,8 20,0 M6,-6 q10,8 20,0" fill="none" stroke={INK} strokeWidth={5} /></g>
            {barra > 5.5 && <Cifra x={720} y={700} texto="6-8×" s={0.6 * pop(f, 150)} />}
          </TejidoCuerpo>
        )}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // La córnea toma oxígeno del aire, y con el ojo cerrado y un lente encima, casi se asfixia.
  const f = useCurrentFrame();
  const cierra = ip(f, [60, 90], [0, 1]);
  const lente = ip(f, [95, 115], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 173], [1150, 1200])} s={ip(f, [0, 173], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.2}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#1a3a6a" opacity={0.4} />
          <CorteCornea lente={lente} fiesta={0} asfixia={lente} />
          {/* burbujas de oxígeno que bajan hacia la córnea */}
          {Array.from({ length: 8 }).map((_, k) => {
            const p = ((f / 50 + k / 8) % 1);
            const x = 120 + k * 120;
            const yTop = 560, yHit = curva((x + 200) / 1480, 1640, 520) - 40;
            const bloqueado = lente > 0.5 || cierra > 0.6;
            const y = bloqueado ? Math.min(yTop + p * 600, yHit - 160) : yTop + p * (yHit - yTop);
            return <Oxigeno key={k} x={x} y={y} r={38} o={bloqueado ? 0.9 : 1 - p * 0.6} triste={bloqueado} />;
          })}
          {/* párpado que baja */}
          <path d={`M-400,-300 L1480,-300 L1480,${-300 + cierra * 900} Q540,${-200 + cierra * 1000} -400,${-300 + cierra * 900} Z`} fill="#f1b38a" {...P} />
          {cierra > 0.5 && Array.from({ length: 8 }).map((_, i) => <line key={i} x1={60 + i * 130} y1={500} x2={50 + i * 130} y2={560} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
          {/* carita de la córnea */}
          <g transform="translate(540,1300)"><Ojitos y={0} sep={50} r={26} tipo={lente > 0.5 ? 'susto' : 'feliz'} piel="#cfeaff" /><Boquita y={50} tipo={lente > 0.5 ? 'o' : 'sonrisa'} w={20} /></g>
          {lente > 0.5 && <Gota x={660} y={1260 + (f * 2) % 30} s={1} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Además, los microbios se quedan atrapados entre el lente y el ojo, en un lugar tibio y húmedo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 172], [500, 580])} cy={ip(f, [0, 172], [1200, 1180])} s={ip(f, [0, 172], [1.3, 1.15])}>
        <TejidoCuerpo tono={0.6}>
          <CorteCornea lente={1} fiesta={pop(f, 10)} asfixia={0.6} />
          {/* termómetro tibio y gotitas de humedad */}
          <g transform="translate(900,760)" opacity={pop(f, 110)}>
            <rect x={-20} y={-120} width={40} height={180} rx={20} fill="#fff" {...P} strokeWidth={5} />
            <rect x={-10} y={-40} width={20} height={90} fill="#ff8a3a" />
            <circle cy={70} r={34} fill="#ff8a3a" {...P} strokeWidth={5} />
          </g>
          {[0, 1, 2].map((k) => <Gota key={k} x={160 + k * 60} y={760 + ((f * 2 + k * 20) % 60)} s={0.9} o={pop(f, 130)} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Algunas de esas infecciones dejan cicatrices y hasta pérdida de visión.
  const f = useCurrentFrame();
  const blur = ip(f, [50, 110], [0, 9]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 131], [1.1, 1.0])}>
        <Borroso v={blur} bruma="#e8f0ff">
          <Recamara hora={0.3} camaY={1400}>
            <Persona r={LUPE} x={760} y={1300} s={0.7} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} brazoI={{ e: [-200, 40], m: [-160, -140], mano: 'abierta' }} />
          </Recamara>
        </Borroso>
        {/* ojo con cicatriz (mancha blanquecina) en primer plano */}
        <g transform={`translate(300,760) scale(${0.55 * pop(f, 10)})`}>
          <circle r={210} fill="#fdf3ee" {...P} />
          <circle r={110} fill="#6b3a20" stroke={INK} strokeWidth={6} />
          <circle r={48} fill={INK} />
          <ellipse cx={30} cy={-20} rx={70} ry={50} fill="#f4f6f8" opacity={ip(f, [30, 70], [0, 0.85])} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-200 + k * 40},${-60 + k * 30} q30,10 60,-6`} fill="none" stroke="#e05a6a" strokeWidth={6} />)}
        </g>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Y alrededor de un tercio de quienes usan lentes admite dormir o tomar siestas con ellos.
  const f = useCurrentFrame();
  const marca = f > 40;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 160], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.1}>
          <rect x={60} y={620} width={960} height={900} rx={30} fill="#1a1022" opacity={0.6} {...P} />
          {Array.from({ length: 9 }).map((_, i) => {
            const duerme = marca && i % 3 === 1;
            return <Icono key={i} x={230 + (i % 3) * 310} y={780 + Math.floor(i / 3) * 280} s={0.62 * pop(f, i * 3)} c={['#ed5446', '#3f7fe0', '#4ccf6a', '#ffc83d', '#8a7ae0', '#3fb8a8'][i % 6]} duerme={duerme} />;
          })}
        </TejidoCuerpo>
        {marca && <Cifra x={540} y={1720} texto="1/3" s={0.9 * pop(f, 40)} />}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Si amaneces con el ojo rojo, con dolor o viendo borroso, quítate los lentes y ve al médico.
  const f = useCurrentFrame();
  const consultorio = f > 120;
  const quita = ip(f, [90, 115], [0, 1]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      {!consultorio ? (
        <Cam cx={540} cy={ip(f, [0, 120], [1000, 1060])} s={ip(f, [0, 120], [1.5, 1.3])}>
          <Recamara hora={0.4} camaY={1500}>
            <Persona r={LEO_PIJAMA} x={540} y={1260} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0], sudor: 1 }}
              brazoD={{ e: [200, 40], m: [100, -150], mano: quita > 0.3 ? 'puño' : 'abierta' }} />
            {/* ojo rojo */}
            <circle cx={490} cy={1030} r={46} fill="#ff5a5a" opacity={0.35 + 0.15 * Math.sin(f / 3)} />
            {[0, 1, 2].map((k) => <path key={k} d={`M${450 + k * 20},${1010 + k * 10} q20,6 30,-4`} fill="none" stroke="#e8303a" strokeWidth={4} />)}
            {/* rayitos de dolor */}
            {f > 30 && [0, 1].map((k) => <path key={k} d={`M${380 - k * 30},${960 - k * 40} l20,30 l-16,4 l22,30`} fill="none" stroke="#ffd23f" strokeWidth={7} strokeLinejoin="round" />)}
            {quita > 0 && <LenteContacto x={lin(quita, [0, 1], [520, 760])} y={lin(quita, [0, 1], [1030, 900])} s={0.45} r={quita * 40} />}
          </Recamara>
        </Cam>
      ) : (
        <Cam cx={540} cy={1040} s={ip(f, [120, 180], [1.2, 1.28])}>
          <Consultorio piso={1420}>
            <Persona r={LUPE} x={320} y={1260} s={0.88} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} brazoD={{ e: [200, 60], m: [170, -150], mano: 'señala' }} />
            <Persona r={LEO_C} x={790} y={1290} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} />
            <g transform={`translate(560,560) scale(${pop(f, 125)})`}>
              <circle r={100} fill="#fff" opacity={0.15} /><circle r={64} fill="#fff" {...P} />
              <path d="M-16,-44 L16,-44 L16,-16 L44,-16 L44,16 L16,16 L16,44 L-16,44 L-16,16 L-44,16 L-44,-16 L-16,-16 Z" fill="#e8453a" {...P} strokeWidth={5} />
            </g>
          </Consultorio>
        </Cam>
      )}
    </Stage>
  );
};

const P9: React.FC = () => { // Así que antes de dormir, los lentes a su estuche.
  const f = useCurrentFrame();
  const guarda = ip(f, [30, 70], [0, 1]);
  const guino = f > 100;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 155], [1100, 1040])} s={ip(f, [0, 70, 155], [1.0, 1.3, 1.45])}>
        <Recamara hora={2} camaY={1500}>
          <Persona r={LEO_PIJAMA} x={540} y={1180} s={0.9} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', mira: [0, 0], ojoGuino: guino && f < 150 }}
            brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : { e: [220, 160], m: [260, 260], mano: 'abierta' }} />
          <rect x={720} y={1420} width={300} height={30} rx={8} fill="#6b4a3a" {...P} />
          <Estuche x={860} y={1370} s={0.6} abre={1 - ip(f, [70, 90], [0, 1])} />
          {guarda < 1 && [0, 1].map((k) => <LenteContacto key={k} x={lin(guarda, [0, 1], [640 + k * 40, 806 + k * 108])} y={lin(guarda, [0, 1], [1260, 1340])} s={0.3} cara />)}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [120, P2, 'barrido'], [177, P3, 'destello'], [367, P4, 'zoom'], [540, P5, 'empuje'], [712, P6, 'fundido'],
  [843, P7, 'barrido'], [1003, P8, 'zoom'], [1183, P9, 'destello'],
];
const CLAVES = ['multiplica', 'siesta', 'ocho', 'oxígeno', 'asfixia', 'atrapados', 'cicatrices', 'tercio', 'médico', 'estuche'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
