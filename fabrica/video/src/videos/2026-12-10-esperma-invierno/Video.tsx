/**
 * ¿Por qué en diciembre tus espermatozoides nadan más lento? (2026-12-10) — 45,6 s + remate
 * Protagonista: El Godín. Secundaria: la Dra. Lupe.
 * Estudio: 15 581 aspirantes a donante en Dinamarca y Florida (Reproductive Biology and Endocrinology, 2026).
 * Metáforas: «nadadores» con bufanda y gorro navideño, velocímetro que baja, rueda de sospechosos, ponche.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Cifra, Nieve } from '../../lib/Utileria';
import { Nadador } from '../../lib/Nadador';
import { TejidoCuerpo, Consultorio, Playa, NocheNevada, Sala, OllaPonche, Pino, LucesNavidad, CalleNavidad } from '../../lib/Invierno';
import { Laboratorio, Microscopio, Mancuerna, Oficina, CalendarioPared } from '../../lib/Lugares';
import { Balanza, Lupa, Aula } from '../../lib/Escenas2';
import { Plato } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1421;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const GODIN_SUETER: Rasgos = { ...GODIN, ropa: 'sueter', color: '#d0404a', colorS: '#a8303a', color2: '#f4f1ea', manga: 'larga', extras: [] };
const GODIN_PLAYA: Rasgos = { ...GODIN, ropa: 'playera', color: '#ffb04a', colorS: '#e08a2a', manga: 'corta', extras: [] };
const GORROS = ['#ff5a7a', '#ffd23f', '#3fb8a8', '#8a7ae0', '#ff9a3c', '#6ec8ff'];

// ---------- utilería propia ----------
/** Nadador abrigado: bufanda y gorro navideño opcionales. */
const NadadorFrio: React.FC<{ x: number; y: number; s?: number; rot?: number; seed?: number; vel?: number; bufanda?: string; navidad?: boolean;
  ojos?: 'normal' | 'feliz' | 'sueño' | 'susto' | 'cerrados' | 'enojo'; boca?: 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande'; sudor?: number; lentes?: boolean; flip?: boolean }> =
  ({ x, y, s = 1, rot = 0, seed = 0, vel = 0.3, bufanda, navidad = false, ojos = 'sueño', boca = 'plana', sudor = 0, lentes = false, flip = false }) => {
    const f = useCurrentFrame();
    const bob = Math.sin(f / 6 + seed) * 4;
    const ondea = Math.sin(f / 5 + seed) * 12;
    return (
      <g>
        <Nadador x={x} y={y} s={s} rot={rot} seed={seed} vel={vel} ojos={ojos} boca={boca} sudor={sudor} flip={flip} gorro={navidad ? undefined : undefined} />
        <g transform={`translate(${x},${y + bob}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
          {bufanda && (
            <g>
              <path d={`M-72,-4 L-118,${30 + ondea} L-96,${44 + ondea} L-60,10 Z`} fill={bufanda} {...P} strokeWidth={5} />
              <rect x={-84} y={-34} width={34} height={70} rx={12} fill={bufanda} {...P} strokeWidth={5} />
              {[-22, 0, 22].map((dy) => <line key={dy} x1={-82} y1={dy} x2={-52} y2={dy} stroke="#fff" strokeWidth={5} opacity={0.7} />)}
            </g>
          )}
          {navidad && (
            <g>
              <path d="M-50,-40 Q0,-74 52,-40 Q30,-120 -10,-128 Q-40,-90 -50,-40 Z" fill="#e8303a" {...P} strokeWidth={5} />
              <rect x={-58} y={-50} width={116} height={24} rx={12} fill="#fff" {...P} strokeWidth={4} />
              <circle cx={-14} cy={-128} r={14} fill="#fff" {...P} strokeWidth={4} />
            </g>
          )}
          {lentes && (
            <g>
              <rect x={-10} y={-14} width={36} height={28} rx={8} fill="#1d191a" {...P} strokeWidth={4} />
              <rect x={32} y={-14} width={36} height={28} rx={8} fill="#1d191a" {...P} strokeWidth={4} />
              <line x1={26} y1={-4} x2={32} y2={-4} stroke={INK} strokeWidth={5} />
            </g>
          )}
        </g>
      </g>
    );
  };

/** Sol con cara */
const Sol: React.FC<{ x: number; y: number; s?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo'; boca?: 'sonrisa' | 'o' | 'grande' | 'plana' | 'triste'; lentes?: boolean }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'grande', lentes = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 20) * 4})`}>
      <circle r={190} fill="#ffd23f" opacity={0.25} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d="M-18,-118 L0,-170 L18,-118 Z" fill="#ffb300" {...P} strokeWidth={5} transform={`rotate(${i * 30 + f * 0.8})`} />
      ))}
      <circle r={110} fill="#ffd23f" {...P} />
      <ellipse cx={-40} cy={-50} rx={30} ry={16} fill="#fff6b0" opacity={0.8} />
      <Ojitos y={-10} sep={38} r={22} tipo={ojos} piel="#ffd23f" />
      {lentes && <g><rect x={-74} y={-34} width={64} height={44} rx={14} fill="#1d191a" /><rect x={10} y={-34} width={64} height={44} rx={14} fill="#1d191a" /><line x1={-10} y1={-20} x2={10} y2={-20} stroke={INK} strokeWidth={8} /></g>}
      <Boquita y={46} tipo={boca} w={26} />
      <circle cx={-70} cy={30} r={14} fill="#ff8a5a" opacity={0.6} /><circle cx={70} cy={30} r={14} fill="#ff8a5a" opacity={0.6} />
    </g>
  );
};

/** Copo de nieve grande con cara (sin texto) */
const Copo: React.FC<{ x: number; y: number; s?: number; tachado?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'triste' }> = ({ x, y, s = 1, tachado = 0, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${f * 0.6})`}>
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 60})`}>
          <line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={-150} stroke="#dff4ff" strokeWidth={16} strokeLinecap="round" />
          <path d="M-40,-120 L0,-90 L40,-120" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-40,-120 L0,-90 L40,-120" fill="none" stroke="#dff4ff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <g transform={`rotate(${-f * 0.6})`}>
        <circle r={62} fill="#dff4ff" {...P} />
        <Ojitos y={-6} sep={24} r={15} tipo={ojos === 'triste' ? 'normal' : ojos} piel="#dff4ff" />
        <Boquita y={26} tipo={ojos === 'triste' ? 'triste' : 'o'} w={14} />
      </g>
      {tachado > 0 && (
        <g transform={`rotate(${-f * 0.6})`} opacity={tachado}>
          <line x1={-180} y1={-180} x2={-180 + 360 * tachado} y2={-180 + 360 * tachado} stroke={INK} strokeWidth={46} strokeLinecap="round" />
          <line x1={-180} y1={-180} x2={-180 + 360 * tachado} y2={-180 + 360 * tachado} stroke="#ff3a4a" strokeWidth={28} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Velocímetro con aguja (v 0-1) y cara */
const Velocimetro: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const a = -120 + v * 240;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={240} fill="#2a2a3a" {...P} strokeWidth={10} />
      <circle r={210} fill="#f4f1ea" {...P} />
      {[['#ff6a5a', -120, -40], ['#ffd23f', -40, 40], ['#7ed957', 40, 120]].map(([c, a0, a1]) => {
        const r = 175, p0 = ((a0 as number) - 90) * Math.PI / 180, p1 = ((a1 as number) - 90) * Math.PI / 180;
        return <path key={c as string} d={`M${Math.cos(p0) * r},${Math.sin(p0) * r} A${r},${r} 0 0 1 ${Math.cos(p1) * r},${Math.sin(p1) * r}`} fill="none" stroke={c as string} strokeWidth={34} />;
      })}
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={0} y1={-150} x2={0} y2={-126} stroke={INK} strokeWidth={6} transform={`rotate(${-120 + i * 20})`} />)}
      <g transform={`rotate(${a})`}>
        <path d="M-14,0 L0,-160 L14,0 Z" fill="#e8303a" {...P} strokeWidth={5} />
      </g>
      <circle r={30} fill="#2a2a3a" {...P} />
      <Ojitos y={80} sep={34} r={18} tipo={v < 0.35 ? 'sueño' : 'feliz'} piel="#f4f1ea" />
    </g>
  );
};

/** Taza humeante */
const Taza: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-20, 10].map((dx, i) => <path key={i} d={`M${dx},-70 q-14,-24 0,-48 q14,-24 0,-48`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(f / 6 + i)} />)}
      <path d="M-50,-60 L50,-60 L42,40 Q40,56 24,56 L-24,56 Q-40,56 -42,40 Z" fill="#e8303a" {...P} />
      <path d="M50,-36 Q90,-30 84,6 Q78,30 46,24" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <path d="M50,-36 Q90,-30 84,6 Q78,30 46,24" fill="none" stroke="#e8303a" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={0} cy={-60} rx={50} ry={12} fill="#7a4a2a" {...P} strokeWidth={4} />
    </g>
  );
};

/** Mapa de un país-mancha con bandera de color (sin texto) */
const Pin: React.FC<{ x: number; y: number; c: string; o?: number }> = ({ x, y, c, o = 1 }) => (
  <g transform={`translate(${x},${y - (1 - o) * 80})`} opacity={o}>
    <path d="M0,0 C-40,-50 -40,-100 0,-110 C40,-100 40,-50 0,0 Z" fill={c} {...P} />
    <circle cx={0} cy={-72} r={16} fill="#fff" {...P} strokeWidth={4} />
  </g>
);

const brazoAbajo = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };

// =============== planos ===============
const P1: React.FC = () => { // En diciembre, tus espermatozoides nadan más lento.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 30, 108], [1.6, 1.15, 1.25])}>
        <TejidoCuerpo tono={0.1} frio={1}>
          {[0, 1, 2, 3, 4].map((i) => (
            <NadadorFrio key={i} x={-120 + ((f * (0.6 + rnd(i) * 0.4) + i * 260) % 1350)} y={760 + i * 170} s={0.7} seed={i}
              bufanda={GORROS[i % 6]} ojos={i % 2 ? 'sueño' : 'cerrados'} boca={i % 2 ? 'bostezo' : 'plana'} vel={0.25} />
          ))}
        </TejidoCuerpo>
        <Nieve n={40} />
      </Cam>
      <Copo x={860} y={620} s={0.55 * pop(f, 6)} ojos="feliz" />
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que pasa hasta en Florida, donde nunca hace frío.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 130], [500, 600])} cy={1060} s={ip(f, [0, 130], [1.0, 1.12])}>
        <Playa horizonte={1180}>
          <Sol x={820} y={620} s={0.9} lentes ojos="feliz" boca="grande" />
          <Persona r={GODIN_PLAYA} x={330} y={1380} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.4], sudor: 1 }}
            brazoD={{ e: [240, 60], m: [380, -40], mano: 'señala', rot: 60 }} brazoI={brazoAbajo} />
          {[0, 1, 2].map((i) => (
            <NadadorFrio key={i} x={640 + i * 140 + lin(f, [0, 130], [0, 40])} y={1290 + i * 60} s={0.45} seed={i} lentes ojos="sueño" boca="plana" vel={0.25} sudor={1} />
          ))}
        </Playa>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un estudio revisó muestras de más de quince mil donantes en Dinamarca y Florida.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [10, 90], [0, 15581]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 152], [1080, 1000])} s={ip(f, [0, 152], [1.05, 1.15])}>
        <Laboratorio>
          <Persona r={LUPE} x={300} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.6] }}
            brazoD={{ e: [220, 160], m: [330, 120] }} brazoI={brazoAbajo} />
          <g transform="translate(780,1360)">
            <rect x={-200} y={-30} width={400} height={50} rx={10} fill="#8a6a4a" {...P} strokeWidth={5} />
            {Array.from({ length: 7 }).map((_, i) => (
              <g key={i} transform={`translate(${-170 + i * 57},${-30 - pop(f, 6 + i * 6) * 0})`} opacity={pop(f, 6 + i * 6)}>
                <rect x={-16} y={-90} width={32} height={90} rx={12} fill="#dff4ff" {...P} strokeWidth={4} />
                <rect x={-12} y={-44} width={24} height={40} rx={8} fill="#f4f1ea" />
                <rect x={-18} y={-104} width={36} height={18} rx={4} fill={GORROS[i % 6]} {...P} strokeWidth={4} />
              </g>
            ))}
          </g>
        </Laboratorio>
      </Cam>
      {f > 8 && <Cifra x={540} y={700} texto={n.toLocaleString('en-US').replace(',', ' ')} s={0.55 * pop(f, 8)} />}
      <Pin x={330} y={880} c="#e8303a" o={lin(f, [95, 110], [0, 1])} />
      <Pin x={750} y={880} c="#3f7fe0" o={lin(f, [120, 135], [0, 1])} />
    </Stage>
  );
};

const P4: React.FC = () => { // En junio y julio había más espermatozoides rápidos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 108], [1.25, 1.05])}>
        <TejidoCuerpo tono={0.7}>
          <Sol x={830} y={640} s={0.7} ojos="feliz" boca="grande" lentes />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = -200 + ((f * 18 + i * 300) % 1500);
            return (
              <g key={i}>
                {[0, 1, 2].map((k) => <line key={k} x1={x - 300 - k * 40} y1={800 + i * 150 + (k - 1) * 30} x2={x - 200 - k * 40} y2={800 + i * 150 + (k - 1) * 30} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
                <Nadador x={x} y={800 + i * 150} s={0.6} gorro={GORROS[i % 6]} googles seed={i} vel={2.5} ojos="feliz" boca="grande" />
              </g>
            );
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // En diciembre y enero, los menos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 72], [1200, 1180])} s={ip(f, [0, 72], [1.3, 1.45])}>
        <NocheNevada suelo={1420} muneco farol>
          {[0, 1, 2].map((i) => (
            <NadadorFrio key={i} x={300 + i * 230 + lin(f, [0, 72], [0, 12])} y={1250 + (i % 2) * 70} s={0.55} seed={i} bufanda={GORROS[(i + 2) % 6]} ojos="sueño" boca={i === 1 ? 'bostezo' : 'triste'} vel={0.15} />
          ))}
        </NocheNevada>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Y la cantidad casi no cambió:
  const f = useCurrentFrame();
  const mueve = Math.sin(f / 8) * 3 * lin(f, [0, 50], [1, 0.2]);
  const grupo = (navidad: boolean) => (
    <g>{[0, 1, 2].map((i) => <NadadorFrio key={i} x={-60 + i * 60} y={-30 - (i % 2) * 40} s={0.28} rot={-90} seed={i} bufanda={navidad ? '#3fb8a8' : undefined} lentes={!navidad} ojos="feliz" boca="sonrisa" vel={0.6} />)}</g>
  );
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 69], [1.1, 1.2])}>
        <Aula piso={1560}>
          <Balanza x={540} y={1010} s={1.25} inclina={mueve} izq={grupo(false)} der={grupo(true)} />
          <Sol x={210} y={1310} s={0.4} />
          <Copo x={870} y={1310} s={0.5} ojos="feliz" />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // lo que bajó fue la velocidad.
  const f = useCurrentFrame();
  const v = ip(f, [8, 50], [0.92, 0.22]);
  const [sx, sy] = shake(f - 50, f > 50 && f < 60 ? 6 : 0);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={1040 + sy} s={ip(f, [0, 69], [1.0, 1.2])}>
        <TejidoCuerpo tono={0.3} frio={0.6}>
          <Velocimetro x={540} y={940} s={1.15} v={v} />
          <NadadorFrio x={ip(f, [0, 69], [260, 420])} y={1380} s={0.6} seed={2} bufanda="#ff5a7a" ojos="sueño" boca="triste" vel={lin(f, [0, 50], [2, 0.2])} sudor={1} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Como en Florida sigue el calor, el frío no lo explica todo.
  const f = useCurrentFrame();
  const tacha = lin(f, [70, 88], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 111], [500, 580])} cy={1040} s={ip(f, [0, 111], [1.05, 1.15])}>
        <Aula piso={1540} pizarron={
          <g>
            <Sol x={300} y={780} s={0.8} ojos="feliz" />
            <Copo x={760} y={780} s={0.95} tachado={tacha} ojos={tacha > 0.5 ? 'triste' : 'normal'} />
          </g>
        }>
          <Persona r={LUPE} x={800} y={1500} s={0.8} cabeza={{ boca: tacha > 0.5 ? 'plana' : 'sonrisa', cejas: tacha > 0.5 ? 'picaro' : 'normal', mira: [-0.6, -0.8] }}
            brazoI={{ e: [-220, 40], m: [-200, -180], mano: 'señala', rot: -20 }} brazoD={{ e: [230, 200], m: [200, 380] }} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Los autores sospechan de la luz del sol, la comida o el ejercicio.
  const f = useCurrentFrame();
  const foco = f < 55 ? 0 : f < 85 ? 1 : 2;
  const xs = [250, 540, 820];
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 126], [0.92, 1.0])}>
        <rect x={-400} y={-300} width={1880} height={2600} fill="#2a2a3a" />
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i}><line x1={-400} y1={700 + i * 100} x2={1480} y2={700 + i * 100} stroke="#4a4a5e" strokeWidth={6} /></g>
        ))}
        <rect x={-400} y={1450} width={1880} height={900} fill="#3a3a4a" {...P} />
        {xs.map((x, i) => <path key={i} d={`M${x - 40},300 L${x + 40},300 L${x + 200},1460 L${x - 200},1460 Z`} fill="#fff6c0" opacity={foco === i ? 0.22 : 0.05} />)}
        <g opacity={pop(f, 4)}><Sol x={xs[0]} y={1180} s={0.62} ojos={foco === 0 ? 'susto' : 'normal'} boca={foco === 0 ? 'o' : 'plana'} /></g>
        <g opacity={pop(f, 55)}>
          <Plato x={xs[1]} y={1300} s={1.1} montaña={0.8} />
          <Ojitos x={xs[1]} y={1180} sep={30} r={20} tipo={foco === 1 ? 'susto' : 'normal'} piel="#d88a44" />
        </g>
        <g opacity={pop(f, 85)}>
          <Mancuerna x={xs[2]} y={1250} s={1.0} r={-15} />
          <Ojitos x={xs[2]} y={1170} sep={30} r={20} tipo={foco === 2 ? 'susto' : 'normal'} piel="#3a3a4a" />
        </g>
        <Lupa x={xs[foco]} y={980 + Math.sin(f / 6) * 20} s={1.1} />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Ojo: no midieron embarazos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 68], [960, 900])} s={ip(f, [0, 20, 68], [1.5, 1.3, 1.4])}>
        <Consultorio piso={1500}>
          <Persona r={LUPE} x={540} y={1260} s={0.95} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0] }}
            brazoD={{ e: [220, 40], m: [200, -170], mano: 'señala', rot: -10 }} brazoI={brazoAbajo} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // y otros expertos dudan que cambie la fertilidad real.
  const f = useCurrentFrame();
  const duda = Math.sin(f / 10) * 10;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 100], [1.0, 1.12])}>
        <Consultorio piso={1500}>
          {[260, 820].map((x, i) => (
            <Persona key={i} r={{ ...LUPE, peinado: i ? 'calvo' : 'raya', pelo: '#5a5a6a', peloBrillo: '#8a8a9a', labios: undefined, pestañas: false, extras: ['gafete'], piel: i ? '#f0c8a0' : '#c8885a', pielS: i ? '#d8a47c' : '#aa6c42', bigote: i ? '#5a5a6a' : undefined }}
              x={x} y={1400} s={0.72} inclina={i ? -duda : duda} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [i ? -1 : 1, 0] }}
              brazoI={{ e: [-220, 120], m: [-120, 60] }} brazoD={{ e: [220, 120], m: [120, 60] }} />
          ))}
          <Balanza x={540} y={980} s={0.9} inclina={Math.sin(f / 7) * 8} izq={<Nadador x={0} y={-30} s={0.25} rot={-90} ojos="normal" />} der={<Copo x={0} y={-40} s={0.22} />} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Más bien sirve para leer mejor un análisis de semen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 97], [480, 580])} cy={1040} s={ip(f, [0, 97], [1.05, 1.18])}>
        <Laboratorio>
          <CalendarioPared x={830} y={700} s={1.1} cara mira={Math.sin(f / 10)} hojas={lin(f, [10, 70], [0, 3])} />
          <Microscopio x={640} y={1400} s={1.2} />
          <Persona r={LUPE} x={340} y={1330} s={0.8} inclina={10} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.5] }}
            brazoD={{ e: [220, 160], m: [300, 80] }} brazoI={brazoAbajo} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Así que si tus nadadores andan lentos estas fiestas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 94], [1.0, 1.12])}>
        <Sala piso={1560}>
          <Pino x={880} y={1480} s={1.0} luces />
          <LucesNavidad x0={-100} y0={520} x1={1180} y1={540} n={14} />
          <Persona r={GODIN_SUETER} x={430} y={1340} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.6], sudor: 0.6 }}
            brazoI={brazoAbajo} brazoD={{ e: [230, 120], m: [150, 40] }} />
          {[0, 1, 2].map((i) => <NadadorFrio key={i} x={620 + i * 110} y={720 + Math.sin(f / 8 + i) * 20 + i * 60} s={0.36} seed={i} navidad ojos="sueño" boca="bostezo" vel={0.2} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // no es flojera: es temporada.
  const f = useCurrentFrame();
  const guino = f > 40;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 120], [1050, 960, 940])} s={ip(f, [0, 30, 120], [1.05, 1.4, 1.5])}>
        <Sala piso={1560}>
          <Pino x={900} y={1480} s={1.0} luces />
          <Persona r={GODIN_SUETER} x={470} y={1340} s={0.85} cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={brazoAbajo} brazoD={{ e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 }} />
          <Taza x={720} y={1240} s={0.9} />
          {[0, 1].map((i) => <NadadorFrio key={i} x={660 + i * 130} y={830 + Math.sin(f / 7 + i) * 14} s={0.36} seed={i + 3} navidad bufanda="#3fb8a8" ojos="feliz" boca="grande" vel={0.4} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [108, P2, 'barrido'], [238, P3, 'iris'], [390, P4, 'destello'], [498, P5, 'fundido'], [570, P6, 'zoom'], [636, P7, 'zoom'],
  [704, P8, 'barrido'], [815, P9, 'iris'], [942, P10, 'empuje'], [1010, P11, 'barrido'], [1110, P12, 'zoom'], [1207, P13, 'fundido'], [1301, P14, 'destello'],
];
const CLAVES = ['diciembre', 'Florida', 'quince', 'rápidos', 'menos', 'cantidad', 'velocidad', 'frío', 'sol', 'embarazos', 'fertilidad', 'análisis', 'nadadores', 'temporada'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
