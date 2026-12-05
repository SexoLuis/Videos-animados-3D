/**
 * ¿Qué es un chupetón? (2026-12-05) — 46,2 s + remate
 * Protagonista: Vale. Secundarios: El Godín (el «remitente») y la Dra. Lupe.
 * Chupetón = moretón por succión: se rompen capilares, la sangre queda bajo la piel; en el cuello la piel es delgada;
 * rojo → morado → verde/amarillo al degradarse la hemoglobina; dura de días a ~2 semanas; frío las primeras horas ayuda
 * un poco; caso rarísimo en Nueva Zelanda asociado a un pequeño derrame (Healthline, MedlinePlus, NBC News).
 * Nada explícito: no se muestra el beso; solo la marca en el cuello y el interior de la piel.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Bano, Parque, Lupa } from '../../lib/Escenas2';
import { Consultorio, TejidoCuerpo, Sala, Sillon } from '../../lib/Invierno';
import { CalendarioPared } from '../../lib/Lugares';
import tiempos from './tiempos.json';

export const TOTAL = 1441;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista;
const GODIN = REPARTO.oficinista;
const LUPE = REPARTO.doctora;
const ROJO = '#e8303a', MORADO = '#7a3a9a', VERDE = '#8ab84a', AMARILLO = '#e8c84a';

// ---------- utilería propia ----------
/** Marca del chupetón en el cuello (color c) */
const Marca: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = MORADO, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-15)`} opacity={o}>
    <ellipse rx={34} ry={22} fill={c} opacity={0.85} />
    <ellipse rx={22} ry={13} fill={mix(c, '#000', 0.2)} opacity={0.6} />
    {[[-14, -6], [10, 4], [2, -10], [-4, 8]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={3} fill={mix(c, '#000', 0.35)} />)}
  </g>
);
// posición del cuello de una Persona (lado derecho de la pantalla)
const cuello = (x: number, y: number, s: number): [number, number] => [x + 48 * s, y - 36 * s];

/** Glóbulo rojo con ojitos */
const Globulo: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; c?: string; rot?: number }> = ({ x, y, s = 1, ojos = 'normal', c = ROJO, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx={46} ry={40} fill={c} {...P} strokeWidth={5} />
    <ellipse rx={24} ry={18} fill={mix(c, '#000', 0.2)} />
    <Ojitos y={-2} sep={16} r={10} tipo={ojos} piel={c} />
  </g>
);

/** Capilar: tubito con glóbulos que corren; roto 0-1 lo parte por la mitad */
const Capilar: React.FC<{ x: number; y: number; w?: number; roto?: number; rot?: number }> = ({ x, y, w = 600, roto = 0, rot = 0 }) => {
  const f = useCurrentFrame();
  const gap = roto * 60;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      {[-1, 1].map((sg) => (
        <g key={sg} transform={`translate(${sg * gap},0) rotate(${sg * roto * 8})`}>
          <path d={`M0,0 L${sg * w / 2},0`} stroke={INK} strokeWidth={58} strokeLinecap="round" />
          <path d={`M0,0 L${sg * w / 2},0`} stroke="#ff8a9a" strokeWidth={46} strokeLinecap="round" />
          <path d={`M${sg * 10},-12 L${sg * (w / 2 - 20)},-12`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
        </g>
      ))}
      {roto < 0.5 && [0, 1, 2, 3].map((k) => { const p = ((f * 4 + k * 150) % w) - w / 2; return <circle key={k} cx={p} cy={0} r={14} fill={ROJO} stroke={INK} strokeWidth={3} />; })}
      {roto > 0.3 && [0, 1, 2].map((k) => <line key={'r' + k} x1={0} y1={0} x2={Math.cos(k * 2 + 0.5) * 70 * roto} y2={Math.sin(k * 2 + 0.5) * 70 * roto} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />)}
    </g>
  );
};

/** Ventosa (succión) que jala la piel hacia arriba */
const Ventosa: React.FC<{ x: number; y: number; jala: number }> = ({ x, y, jala }) => (
  <g transform={`translate(${x},${y - jala * 50})`}>
    <path d="M-110,0 Q-110,-120 0,-120 Q110,-120 110,0 Z" fill="#ff8ac0" {...P} />
    <rect x={-30} y={-220} width={60} height={110} rx={20} fill="#c8508a" {...P} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-50 + k * 50},${-150 - jala * 30} l0,-40 m-14,14 l14,-14 l14,14`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={jala} />)}
  </g>
);

/** Capa de piel (vista en corte) con grosor g */
const Piel: React.FC<{ y: number; g: number; tono?: string; bulto?: number }> = ({ y, g, tono = '#e8b088', bulto = 0 }) => (
  <g>
    <path d={`M-200,${y} L${540 - 160},${y} Q540,${y - bulto * 90} ${540 + 160},${y} L1280,${y} L1280,${y + g} L-200,${y + g} Z`} fill={tono} {...P} />
    <path d={`M-200,${y + 10} L1280,${y + 10}`} stroke={mix(tono, '#fff', 0.3)} strokeWidth={6} opacity={0.6} />
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-100 + i * 120} cy={y + g * 0.55} r={5} fill={mix(tono, '#000', 0.2)} />)}
  </g>
);

/** Semáforo con ojitos; luz = índice encendido (0 rojo, 1 morado, 2 verde, 3 amarillo) */
const Semaforo: React.FC<{ x: number; y: number; s?: number; luz: number }> = ({ x, y, s = 1, luz }) => {
  const cols = [ROJO, MORADO, VERDE, AMARILLO];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-20} y={300} width={40} height={500} fill="#4a4a5a" {...P} />
      <rect x={-110} y={-260} width={220} height={580} rx={40} fill="#2a2a3a" {...P} />
      {cols.map((c, i) => (
        <g key={i} transform={`translate(0,${-190 + i * 132})`}>
          {i === luz && <circle r={80} fill={c} opacity={0.35} />}
          <circle r={56} fill={i === luz ? c : mix(c, '#000', 0.65)} {...P} strokeWidth={5} />
          {i === luz && <><Ojitos y={-4} sep={20} r={12} tipo="feliz" piel={c} /><Boquita y={24} tipo="sonrisa" w={12} /></>}
        </g>
      ))}
    </g>
  );
};

/** Limpiador (glóbulo blanco) con casco y escoba */
const Limpiador: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 4 + seed);
  return (
    <g transform={`translate(${x},${y + Math.abs(b) * -10}) scale(${s})`}>
      <path d="M-70,-10 Q-80,-80 -10,-80 Q60,-90 70,-20 Q90,50 20,70 Q-60,80 -70,-10 Z" fill="#f4f6f8" {...P} />
      <circle cx={-20} cy={20} r={18} fill="#c8d0e0" />
      <Ojitos y={-20} sep={22} r={13} tipo="feliz" piel="#f4f6f8" />
      <path d="M-56,-60 Q-50,-120 0,-118 Q50,-120 56,-60 Z" fill="#ffd23f" {...P} strokeWidth={5} />
      <g transform={`translate(70,10) rotate(${-30 + b * 25})`}>
        <rect x={-6} y={-110} width={12} height={130} rx={5} fill="#a06a3a" {...P} strokeWidth={4} />
        <path d="M-30,16 L30,16 L42,64 L-42,64 Z" fill="#ffd23f" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};

const BolsaHielo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={90} ry={70} fill="#6ec8ff" {...P} />
    <rect x={-30} y={-96} width={60} height={34} rx={8} fill="#3f7fe0" {...P} strokeWidth={5} />
    {[[-30, -10], [20, 10], [-5, 30]].map(([cx, cy], i) => <rect key={i} x={cx - 16} y={cy - 16} width={32} height={32} rx={6} fill="#e8f6ff" stroke={INK} strokeWidth={3} transform={`rotate(${i * 20},${cx},${cy})`} />)}
  </g>
);

const Tache: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[45, -45].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-70} y={-14} width={140} height={28} rx={12} fill={ROJO} {...P} strokeWidth={5} /></g>)}
  </g>
);

const Kiwi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 30},60 L${sg * 34 + Math.sin(f / 3) * 6 * sg},110`} stroke="#e0a040" strokeWidth={10} strokeLinecap="round" />)}
      <ellipse rx={100} ry={74} fill="#8a6a4a" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-70 + i * 18},${-30 + (i % 3) * 20} l10,14`} stroke="#6a4a30" strokeWidth={4} />)}
      <circle cx={80} cy={-40} r={44} fill="#8a6a4a" {...P} />
      <path d="M118,-36 L230,-10 L120,-22 Z" fill="#e8d0a0" {...P} strokeWidth={4} />
      <circle cx={90} cy={-50} r={8} fill={INK} /><circle cx={92} cy={-53} r={3} fill="#fff" />
    </g>
  );
};

const Sobre: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-60} width={180} height={120} rx={10} fill="#fff6e0" {...P} />
    <path d="M-90,-60 L0,10 L90,-60" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={40} y={-46} width={36} height={40} fill={MORADO} stroke={INK} strokeWidth={3} />
    <path d="M-30,16 Q0,40 30,16" fill="none" stroke={ROJO} strokeWidth={6} strokeLinecap="round" />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Un chupetón es un moretón hecho con la boca.
  const f = useCurrentFrame();
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.3]) : ip(f, [8, 94], [1.3, 1.45]);
  const [sx, sy] = f < 24 ? shake(f * 0.5, 8 * Math.exp(-f / 6)) : [0, 0];
  const X = 520, Y = 1500, S = 1.6;
  const [nx, ny] = cuello(X, Y, S);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={600 + sx} cy={1180 + sy} s={z}>
        <Bano lavaboY={1700}>
          <Persona r={VALE} x={X} y={Y} s={S} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.5], sudor: 1 }}
            brazoD={{ e: [220, 120], m: [110, -10], mano: 'señala' }} />
          <Marca x={nx} y={ny} s={S * 0.9} c={MORADO} o={lin(f, [6, 16], [0, 1])} />
          {f > 20 && <circle cx={nx} cy={ny} r={70 + Math.sin(f / 3) * 8} fill="none" stroke="#ffd23f" strokeWidth={10} opacity={0.8} />}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es cómo cambia de color, como un semáforo.
  const f = useCurrentFrame();
  const luz = Math.min(3, Math.floor(lin(f, [40, 115], [0, 3.99])));
  const X = 330, Y = 1400, S = 0.9;
  const [nx, ny] = cuello(X, Y, S);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 122], [520, 580])} cy={1160} s={ip(f, [0, 122], [1.05, 1.12])}>
        <Parque camino={1560}>
          <Semaforo x={800} y={1000} s={0.85} luz={f < 40 ? -1 : luz} />
          <Persona r={VALE} x={X} y={Y} s={S} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.4] }}
            brazoD={{ e: [200, 100], m: [60, -20], mano: 'abierta' }} />
          <Marca x={nx} y={ny} s={S * 0.9} c={[ROJO, MORADO, VERDE, AMARILLO][Math.max(0, f < 40 ? 1 : luz)]} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Al succionar la piel, el vacío revienta vasitos diminutos llamados capilares.
  const f = useCurrentFrame();
  const jala = Math.abs(Math.sin(f / 10)) * lin(f, [0, 20], [0, 1]);
  const roto = ip(f, [60, 80], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 158], [1.0, 1.12])}>
        <TejidoCuerpo tono={0.2}>
          <Ventosa x={540} y={880} jala={f < 80 ? jala : 0.3} />
          <Piel y={900} g={170} bulto={f < 80 ? jala : 0.3} />
          <Capilar x={540} y={1260} w={760} roto={roto} />
          <Capilar x={540} y={1520} w={640} roto={ip(f, [75, 95], [0, 1])} rot={-6} />
        </TejidoCuerpo>
        {f > 60 && f < 80 && <circle cx={540} cy={1260} r={(f - 60) * 12} fill="none" stroke="#fff" strokeWidth={10} opacity={1 - (f - 60) / 20} />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // La sangre se sale y queda atrapada bajo la piel.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 101], [1.05, 1.15])}>
        <TejidoCuerpo tono={0.2}>
          <Piel y={860} g={170} />
          <Capilar x={540} y={1450} w={760} roto={1} />
          {Array.from({ length: 9 }).map((_, i) => {
            const p = lin(f, [i * 5, 50 + i * 5], [0, 1]);
            return <Globulo key={i} x={540 + (rnd(i) - 0.5) * 520 * p} y={1450 - p * (340 + rnd(i + 4) * 120)} s={0.9} ojos={p > 0.9 ? 'susto' : 'normal'} rot={i * 20 + f} />;
          })}
          {/* rejita: la piel los deja atrapados */}
          {f > 50 && Array.from({ length: 8 }).map((_, i) => <line key={i} x1={240 + i * 85} y1={1030} x2={240 + i * 85} y2={1060 + Math.sin(f / 5 + i) * 6} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={lin(f, [50, 60], [0, 1])} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // En el cuello se nota más, porque ahí la piel es delgadita.
  const f = useCurrentFrame();
  const X = 700, Y = 1420, S = 0.85;
  const [nx, ny] = cuello(X, Y, S);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 103], [540, 620])} cy={1140} s={ip(f, [0, 103], [1.05, 1.2])}>
        <Consultorio piso={1640}>
          <Persona r={VALE} x={X} y={Y} s={S} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} />
          <Marca x={nx} y={ny} s={S * 0.9} c={MORADO} />
          <Persona r={LUPE} x={270} y={1420} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.2] }}
            brazoD={{ e: [220, -20], m: [330, -120], mano: 'abierta' }} />
          {f > 15 && (
            <g transform={`translate(${nx + 60},${ny - 300}) scale(${pop(f, 15)})`}>
              <circle r={170} fill="#fff" {...P} />
              <g clipPath="circle(160px)">
                <rect x={-160} y={-160} width={320} height={320} fill="#7a1e3a" />
                <rect x={-160} y={-160} width={320} height={60} fill="#e8b088" stroke={INK} strokeWidth={4} />
                {[0, 1, 2, 3].map((k) => <Globulo key={k} x={-90 + k * 60} y={-60 + (k % 2) * 30} s={0.5} />)}
              </g>
              <circle r={170} fill="none" stroke={INK} strokeWidth={14} />
              <rect x={-20} y={170} width={40} height={140} rx={16} fill="#a06a3a" {...P} transform="rotate(-30)" />
            </g>
          )}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Primero se ve rojo, luego morado.
  const f = useCurrentFrame();
  const c = mix(ROJO, MORADO, lin(f, [30, 55], [0, 1]));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 80], [1.1, 1.25])}>
        <TejidoCuerpo tono={0.1}>
          <Piel y={880} g={140} />
          <g transform="translate(540,1250)">
            <ellipse rx={300} ry={200} fill={c} opacity={0.3} />
            <path d="M-260,0 Q-260,-170 -40,-170 Q220,-190 260,-20 Q290,160 40,170 Q-250,180 -260,0 Z" fill={c} {...P} />
            <Ojitos y={-20} sep={60} r={30} tipo={f < 40 ? 'normal' : 'susto'} piel={c} />
            <Boquita y={60} tipo={f < 40 ? 'sonrisa' : 'o'} w={26} />
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Después, tu cuerpo desarma esa sangre, y la mancha se pone verde y amarilla.
  const f = useCurrentFrame();
  const t = lin(f, [60, 150], [0, 1]);
  const c = t < 0.5 ? mix(MORADO, VERDE, t * 2) : mix(VERDE, AMARILLO, (t - 0.5) * 2);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 156], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.1}>
          <Piel y={860} g={140} />
          <g transform={`translate(540,1260) scale(${1 - t * 0.35})`}>
            <path d="M-260,0 Q-260,-170 -40,-170 Q220,-190 260,-20 Q290,160 40,170 Q-250,180 -260,0 Z" fill={c} {...P} />
            <Ojitos y={-20} sep={60} r={30} tipo="feliz" piel={c} />
          </g>
          <Limpiador x={ip(f, [0, 40], [-100, 230])} y={1480} s={0.9} />
          <Limpiador x={ip(f, [0, 40], [1180, 850])} y={1500} s={0.9} seed={2} />
          {f > 40 && Array.from({ length: 8 }).map((_, i) => {
            const p = ((f - 40 + i * 12) % 60) / 60;
            return <rect key={i} x={540 + Math.cos(i) * (150 + p * 250) - 12} y={1260 + Math.sin(i) * (100 + p * 200) - 12} width={24} height={24} rx={5}
              fill={i % 2 ? VERDE : AMARILLO} stroke={INK} strokeWidth={3} opacity={1 - p} transform={`rotate(${f * 4 + i * 40},${540 + Math.cos(i) * (150 + p * 250)},${1260 + Math.sin(i) * (100 + p * 200)})`} />;
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Tarda de unos días a dos semanas en desaparecer.
  const f = useCurrentFrame();
  const t = lin(f, [0, 98], [0, 1]);
  const X = 380, Y = 1420, S = 0.95;
  const [nx, ny] = cuello(X, Y, S);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 98], [1.05, 1.12])}>
        <Sala piso={1760}>
          <CalendarioPared x={800} y={900} s={0.7} cara hojas={t} />
          <Persona r={VALE} x={X} y={Y} s={S} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.6] }} />
          <Marca x={nx} y={ny} s={S * 0.9 * (1 - t * 0.6)} c={mix(VERDE, AMARILLO, t)} o={1 - t * 0.7} />
          {/* bufanda */}
          <path d={`M${X - 110},${Y - 30} Q${X},${Y + 20} ${X + 110},${Y - 30} L${X + 120},${Y + 20} Q${X},${Y + 70} ${X - 120},${Y + 20} Z`} fill="#ff5aa0" {...P} />
          <rect x={X + 50} y={Y + 10} width={46} height={150} rx={12} fill="#ff5aa0" {...P} />
          {f > 30 && <Cifra x={800} y={1300} texto="14" s={0.6 * pop(f, 30)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // El frío en las primeras horas ayuda un poco; los trucos caseros, casi nada.
  const f = useCurrentFrame();
  const X = 330, Y = 1440, S = 0.9;
  const [nx, ny] = cuello(X, Y, S);
  const trucos = f > 78;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 70, 100, 155], [430, 430, 620, 620])} cy={1160} s={ip(f, [0, 155], [1.15, 1.08])}>
        <Sala piso={1760}>
          <Sillon x={420} y={1300} w={820} c="#4a6a8a" />
          <Persona r={VALE} x={X} y={Y} s={S} cabeza={{ boca: f < 40 ? 'dientes' : 'sonrisa', cejas: 'arriba', mira: [0.6, 0] }}
            brazoD={{ e: [220, 60], m: [80, -40] }} />
          <BolsaHielo x={nx + 30} y={ny + 10} s={0.55} r={-20} />
          {f < 78 && [0, 1, 2].map((k) => <path key={k} d={`M${nx + 90 + k * 20},${ny - 60} l0,-40`} stroke="#bfe6ff" strokeWidth={6} strokeLinecap="round" opacity={0.6} transform={`translate(0,${-((f * 2 + k * 10) % 30)})`} />)}
          {trucos && (
            <g>
              {/* cuchara fría, pasta de dientes y plátano, con tache */}
              <g transform={`translate(700,1000) scale(${pop(f, 80)})`}><ellipse rx={30} ry={42} fill="#c8ccd8" {...P} strokeWidth={5} /><rect x={-8} y={36} width={16} height={130} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} /></g>
              <g transform={`translate(860,1020) rotate(20) scale(${pop(f, 86)})`}><rect x={-34} y={-90} width={68} height={170} rx={14} fill="#fff" {...P} strokeWidth={5} /><rect x={-34} y={-20} width={68} height={40} fill="#3f9fe0" /><rect x={-16} y={-112} width={32} height={26} rx={4} fill="#e8303a" {...P} strokeWidth={4} /></g>
              <g transform={`translate(780,1220) rotate(-20) scale(${pop(f, 92)})`}><path d="M-110,0 Q0,90 110,-10 Q0,50 -110,0 Z" fill="#ffd23f" {...P} strokeWidth={5} /></g>
              {f > 105 && <Tache x={780} y={1100} s={1.4 * pop(f, 105)} />}
            </g>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Y ojo: en Nueva Zelanda, un caso rarísimo se relacionó con un pequeño derrame.
  const f = useCurrentFrame();
  const burb = pop(f, 50);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 164], [520, 580])} cy={1150} s={ip(f, [0, 164], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={300} y={1420} s={0.9} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.4] }}
            brazoD={{ e: [220, -40], m: [300, -180], mano: 'señala' }} />
          <Kiwi x={800} y={1500} s={0.9 * pop(f, 8)} />
          {burb > 0 && (
            <BurbujaSueno x={760} y={880} s={0.95 * burb} desdeX={420} desdeY={1150}>
              {/* arteria con un coagulito */}
              <path d="M-180,0 L180,0" stroke={INK} strokeWidth={76} strokeLinecap="round" />
              <path d="M-180,0 L180,0" stroke="#e8505b" strokeWidth={62} strokeLinecap="round" />
              {[0, 1].map((k) => <circle key={k} cx={-150 + ((f * 3 + k * 70) % 140)} cy={0} r={12} fill={ROJO} stroke={INK} strokeWidth={3} />)}
              <g transform={`translate(30,0) scale(${pop(f, 80)})`}><circle r={30} fill="#7a1020" {...P} strokeWidth={4} /><Ojitos y={-4} sep={12} r={8} tipo="enojo" piel="#7a1020" /></g>
              {f > 95 && <g transform={`translate(0,-100) scale(${pop(f, 95)})`}><path d="M0,-50 L50,40 L-50,40 Z" fill="#ffd23f" {...P} strokeWidth={5} /><rect x={-5} y={-18} width={10} height={34} rx={4} fill={INK} /><circle cx={0} cy={28} r={6} fill={INK} /></g>}
            </BurbujaSueno>
          )}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que, la próxima vez, recuerda: es un moretón... con remitente.
  const f = useCurrentFrame();
  const X = 340, Y = 1450, S = 0.95;
  const [nx, ny] = cuello(X, Y, S);
  const guino = f > 140;
  const sobre = lin(f, [60, 110], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 210], [1200, 1150])} s={ip(f, [0, 210], [1.18, 1.08])}>
        <Sala piso={1760}>
          <Persona r={VALE} x={X} y={Y} s={S} cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'enojo', mira: guino ? [0, 0] : [1, 0], ojoGuino: guino && f < 170 }}
            brazoD={{ e: [220, 40], m: [80, -30], mano: 'señala' }} />
          <Marca x={nx} y={ny} s={S * 0.9} c={MORADO} />
          <Persona r={GODIN} x={800} y={1470} s={0.9} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [-1, 0], sudor: 1, rubor: 1 }}
            brazoI={{ e: [-200, 120], m: [-120, 40], mano: 'abierta' }} />
          {sobre > 0 && <Sobre x={ip(f, [60, 110], [nx + 40, 620])} y={ip(f, [60, 110], [ny, 980])} s={0.3 + sobre * 0.7} r={-10 + sobre * 20} />}
          {f > 110 && [0, 1].map((k) => <Gota key={k} x={900 + k * 30} y={1080 + ((f * 2 + k * 20) % 40)} s={0.8} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [94, P2, 'barrido'], [216, P3, 'zoom'], [374, P4, 'empuje'], [475, P5, 'iris'], [578, P6, 'zoom'],
  [658, P7, 'fundido'], [814, P8, 'barrido'], [912, P9, 'destello'], [1067, P10, 'iris'], [1231, P11, 'destello'],
];
const CLAVES = ['moretón', 'semáforo.', 'capilares.', 'atrapada', 'delgadita.', 'morado.', 'verde', 'semanas', 'frío', 'nada.', 'derrame.', 'remitente.'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
