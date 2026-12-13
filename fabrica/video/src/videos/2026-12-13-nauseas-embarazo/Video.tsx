/**
 * Las náuseas del embarazo te las manda tu bebé (2026-12-13, guion del usuario) — 56,3 s + remate
 * Estilo v6: <Realce> + <Caricatura>; explicación en láminas caricaturescas (lib/Histologia.tsx).
 * Protagonista: Vale embarazada. Secundarias: la Dra. Lupe y Sofi (embarazada, «ya acostumbrada»).
 * Fuente: Fejzo y col., Nature 2023/2024 (GDF15 fetal-placentario, receptor GFRAL en el área postrema). Ver fuentes.md.
 * Nada explícito: el bebé es una silueta simple en la panza / placenta; el vómito solo se sugiere (cubeta, cara verde).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cerebro, Estomago } from '../../lib/Cuerpo';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Comedor, Plato } from '../../lib/Escenarios';
import { Caricatura, Impacto, Rejilla, Acabado, Callout, FONDO_LAMINA } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1744;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE: Rasgos = { ...REPARTO.deportista, ropa: 'sudadera', color: '#9ad0e8', colorS: '#78b0c8', color2: '#f4f1ea', manga: 'larga', extras: [] };
const VALE_VERDE: Rasgos = { ...VALE, piel: '#c8d89a', pielS: '#a8b878', cachete: '#b8c878' };
const SOFI: Rasgos = { ...REPARTO.pareja, ropa: 'sudadera', color: '#f59ac0', colorS: '#d87aa0', color2: '#f4f1ea', manga: 'larga' };
const LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const panzaI = { e: [-220, 220] as [number, number], m: [-90, 330] as [number, number], mano: 'abierta' as const };
const PANZA = 1;

// ---------- utilería propia ----------
/** Molécula de GDF15: cápsula morada con contorno grueso y brillo */
const GDF: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-34} y={-16} width={68} height={32} rx={16} fill="#9a5ad8" stroke={INK} strokeWidth={5} />
    <rect x={0} y={-16} width={34} height={32} rx={16} fill="#c89aff" stroke={INK} strokeWidth={5} />
    <ellipse cx={-14} cy={-6} rx={10} ry={4} fill="#fff" opacity={0.7} />
  </g>
);

/** Silueta simple de bebé (feto) para la panza o la lámina */
const Bebe: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-10,-70 C40,-80 70,-30 60,20 C55,60 20,80 -20,70 C-50,60 -60,30 -40,10 C-60,-10 -50,-60 -10,-70 Z" fill="#f4c8b0" stroke={INK} strokeWidth={5} />
    <circle cx={-14} cy={-36} r={34} fill="#f4c8b0" stroke={INK} strokeWidth={5} />
    <path d="M-24,-36 q6,6 12,0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <ellipse cx={-26} cy={-50} rx={8} ry={4} fill="#fff" opacity={0.6} />
  </g>
);

/** Placenta: disco rojo con vasos ramificados y cordón */
const Placenta: React.FC<{ x: number; y: number; s?: number; pulso?: number }> = ({ x, y, s = 1, pulso = 0 }) => {
  const f = useCurrentFrame();
  const k = 1 + Math.sin(f / 6) * 0.02 * (1 + pulso);
  return (
    <g transform={`translate(${x},${y}) scale(${s * k})`}>
      <ellipse cx={8} cy={16} rx={220} ry={150} fill="#000" opacity={0.3} />
      <ellipse rx={220} ry={150} fill="#c8404a" stroke={INK} strokeWidth={7} />
      <ellipse cx={-10} cy={-10} rx={190} ry={124} fill="#d85a62" />
      {Array.from({ length: 7 }).map((_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return <path key={i} d={`M0,0 Q${Math.cos(a + 0.4) * 90},${Math.sin(a + 0.4) * 60} ${Math.cos(a) * 170},${Math.sin(a) * 110}`} fill="none" stroke="#7a1a2a" strokeWidth={10} strokeLinecap="round" />;
      })}
      <circle r={30} fill="#7a1a2a" stroke={INK} strokeWidth={5} />
      <ellipse cx={-90} cy={-70} rx={50} ry={16} fill="#fff" opacity={0.45} transform="rotate(-15,-90,-70)" />
    </g>
  );
};

/** Vaso sanguíneo grueso (curva) con glóbulos que corren */
const Vaso: React.FC<{ d: string; w?: number }> = ({ d, w = 110 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + 16} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#c84a5a" strokeWidth={w} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#f08a96" strokeWidth={w * 0.6} strokeLinecap="round" opacity={0.6} />
      <path d={d} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.35} strokeDasharray="60 90" strokeDashoffset={-f * 6} />
    </g>
  );
};

/** Sirena de alarma */
const Sirena: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 0 }) => {
  const f = useCurrentFrame();
  const b = on * (0.5 + 0.5 * Math.abs(Math.sin(f / 3)));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {on > 0 && <g opacity={b}>{[-1, 1].map((sg) => <path key={sg} d={`M0,-40 L${sg * 260},-160 L${sg * 260},80 Z`} fill="#ff3a4a" opacity={0.3} />)}</g>}
      <rect x={-70} y={20} width={140} height={34} rx={8} fill="#3a3a48" stroke={INK} strokeWidth={5} />
      <path d="M-56,20 L-56,-30 Q0,-100 56,-30 L56,20 Z" fill={on > 0 ? '#ff3a4a' : '#8a3a44'} stroke={INK} strokeWidth={6} />
      <ellipse cx={-22} cy={-30} rx={12} ry={20} fill="#fff" opacity={0.6} />
      {on > 0 && <circle cx={0} cy={-20} r={90} fill="#ff5a6a" opacity={0.25 * b} />}
    </g>
  );
};

/** Medidor (semicírculo) con aguja v 0..1 */
const Medidor: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const a = Math.PI * (1 - v);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-130,0 A130,130 0 0 1 130,0 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} />
      <path d="M-110,0 A110,110 0 0 1 -55,-95" fill="none" stroke="#7ed957" strokeWidth={22} />
      <path d="M-55,-95 A110,110 0 0 1 55,-95" fill="none" stroke="#ffd23f" strokeWidth={22} />
      <path d="M55,-95 A110,110 0 0 1 110,0" fill="none" stroke="#ff5a4a" strokeWidth={22} />
      <line x1={0} y1={0} x2={Math.cos(a) * 100} y2={-Math.sin(a) * 100} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle r={14} fill={INK} />
    </g>
  );
};

/** Sobre (mensaje) */
const Sobre: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#fff6e0" stroke={INK} strokeWidth={5} />
    <path d="M-60,-40 L0,8 L60,-40" fill="none" stroke={INK} strokeWidth={5} />
    <path d="M0,18 C-14,6 -10,-8 0,-2 C10,-8 14,6 0,18 Z" fill="#ff5a7a" stroke={INK} strokeWidth={3} />
  </g>
);

/** Taza de café humeante */
const Cafe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 30},-70 q-16,-24 0,-48 q16,-24 0,-48`} fill="none" stroke="#c8c8d0" strokeWidth={8} strokeLinecap="round" opacity={0.6} transform={`translate(0,${-((f * 2 + i * 15) % 30)})`} />)}
      <path d="M-70,-60 L70,-60 L56,60 Q0,76 -56,60 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} />
      <path d="M70,-30 Q120,-20 100,30 Q90,50 60,40" fill="none" stroke={INK} strokeWidth={10} />
      <ellipse cx={0} cy={-60} rx={70} ry={14} fill="#6a3a1e" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Ícono de compartir */
const Compartir: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={80} fill="#3fb85a" {...P} />
    <circle cx={-28} cy={0} r={14} fill="#fff" /><circle cx={28} cy={-30} r={14} fill="#fff" /><circle cx={28} cy={30} r={14} fill="#fff" />
    <path d="M-28,0 L28,-30 M-28,0 L28,30" stroke="#fff" strokeWidth={8} />
  </g>
);

/** Lámina de fondo gris con cuadrícula, con cámara */
const Lamina: React.FC<{ cx: number; cy: number; s: number; children: React.ReactNode }> = ({ cx, cy, s, children }) => (
  <Stage colores={FONDO_LAMINA} bokeh={false}>
    <Rejilla />
    <Cam cx={cx} cy={cy} s={s}>{children}</Cam>
    <Acabado />
  </Stage>
);

// =============== planos ===============
const P1: React.FC = () => { // Las náuseas del embarazo no las provoca tu cuerpo:
  const f = useCurrentFrame();
  const verde = f > 20;
  const [sx, sy] = shake(f, f > 20 && f < 40 ? 5 : 0);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 20, 93], [960, 1060, 1040]) + sy} s={ip(f, [0, 20, 93], [1.8, 1.1, 1.15])}>
        <Sala piso={1640}>
          <Persona r={verde ? VALE_VERDE : VALE} x={540} y={1300} s={0.85} panza={PANZA}
            cabeza={{ boca: verde ? 'ondulada' : 'plana', cejas: 'preocupado', parpado: 0.3, sudor: verde ? 1 : 0, mejillasLlenas: verde ? 0.5 : 0 }}
            brazoI={panzaI} brazoD={{ e: [220, 60], m: [110, -150], mano: 'abierta' }} />
          {verde && [0, 1, 2].map((i) => <path key={i} transform={`translate(540,${980 - i * 8}) rotate(${f * 8 + i * 120})`} d="M70,0 q10,-14 20,0 q10,14 20,0" fill="none" stroke="#7ed957" strokeWidth={7} strokeLinecap="round" />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // te las manda tu bebé.
  const f = useCurrentFrame();
  const t = lin(f, [15, 50], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 52], [1260, 1240])} s={ip(f, [0, 52], [1.35, 1.45])}>
        <Sala piso={1640}>
          <Persona r={VALE_VERDE} x={540} y={1300} s={0.85} panza={PANZA} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.8] }} brazoI={panzaI} brazoD={abajoD} />
          {/* ventanita en la panza con el bebé */}
          <circle cx={540} cy={1560} r={110} fill="#f8d8c8" stroke={INK} strokeWidth={6} opacity={0.95} />
          <Bebe x={545} y={1575} s={0.9} />
          <Sobre x={540 + t * 180} y={1500 - t * 420} s={0.7 * pop(f, 15)} r={-15 + t * 30} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Desde las primeras semanas, la placenta suelta en tu sangre una hormona llamada GDF15.
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1080} s={ip(f, [0, 156], [1.0, 1.08])}>
      <Vaso d="M-200,1500 C200,1460 500,1560 1280,1420" w={130} />
      <Placenta x={460} y={1010} s={1.1 * pop(f, 0)} pulso={1} />
      {Array.from({ length: 7 }).map((_, i) => {
        const t = ((f - 30 - i * 12) / 70);
        if (t <= 0) return null;
        const tt = t % 1;
        const x = 460 + (rnd(i) - 0.5) * 180 + tt * (380 + i * 30), y = 1080 + tt * 420;
        return <GDF key={i} x={x} y={y} s={pop(f, 30 + i * 12)} r={f * 3 + i * 40} />;
      })}
      <Callout x={330} y={950} tx={260} ty={720} t="Placenta" o={pop(f, 15)} />
      <Callout x={760} y={1300} tx={820} ty={1720} t="GDF15" o={pop(f, 110)} />
    </Lamina>
  );
};

const P4: React.FC = () => { // Y ojo con esto: la placenta es tejido del bebé,
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1080} s={ip(f, [0, 135], [1.1, 1.0])}>
      <Placenta x={360} y={1040} s={0.85} />
      <path d={`M360,1040 C${520},${900 + Math.sin(f / 8) * 20} ${560},${1240} 760,1080`} fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
      <path d={`M360,1040 C${520},${900 + Math.sin(f / 8) * 20} ${560},${1240} 760,1080`} fill="none" stroke="#e0a0b0" strokeWidth={26} strokeLinecap="round" />
      <circle cx={800} cy={1060} r={150} fill="#f8e0e6" stroke={INK} strokeWidth={6} />
      <Bebe x={810} y={1080} s={1.5 * pop(f, 10)} />
      <Impacto x={560} y={1080} t={(f - 60) / 18} r={180} c="#ffe08a" />
      {f > 60 && <path d="M360,880 C460,780 700,780 800,880" fill="none" stroke="#ffcf5a" strokeWidth={10} strokeDasharray="20 14" strokeLinecap="round" opacity={pop(f, 60)} />}
      <Callout x={360} y={1180} tx={300} ty={1420} t="Placenta" o={pop(f, 20)} />
      <Callout x={830} y={1200} tx={780} ty={1420} t="Bebé" o={pop(f, 30)} />
    </Lamina>
  );
};

const P5: React.FC = () => { // así que casi toda esa hormona viene de él, no de ti.
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1140} s={1.1}>
      {/* chorro grande desde el bebé, gotita desde la mamá */}
      <circle cx={300} cy={820} r={130} fill="#f8e0e6" stroke={INK} strokeWidth={6} />
      <Bebe x={305} y={840} s={1.2} />
      <g transform="translate(780,820)"><circle r={130} fill="#e8d8f0" stroke={INK} strokeWidth={6} />
        <Persona r={VALE} x={0} y={70} s={0.32} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={abajoI} brazoD={abajoD} /></g>
      {Array.from({ length: 12 }).map((_, i) => { const t = ((f / 30 + i / 12) % 1); return <GDF key={i} x={300 + (rnd(i) - 0.5) * 120} y={980 + t * 560} s={0.9} r={i * 30 + f * 4} o={1 - t * 0.3} />; })}
      {[0].map((i) => { const t = ((f / 60) % 1); return <GDF key={'m' + i} x={780} y={980 + t * 560} s={0.6} r={f * 4} />; })}
      {f > 70 && <path d="M690,1180 L870,1380 M870,1180 L690,1380" stroke="#ff3a4a" strokeWidth={0} />}
      <Callout x={300} y={1300} tx={360} ty={1620} t="Casi toda" o={pop(f, 10)} />
      <Callout x={780} y={1300} tx={720} ty={1520} t="Muy poca" o={pop(f, 60)} />
    </Lamina>
  );
};

const P6: React.FC = () => { // La sangre la lleva hasta una zona del cerebro que funciona como detector de venenos,
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={ip(f, [0, 144], [1200, 1060])} s={ip(f, [0, 144], [1.0, 1.15])}>
      <Vaso d="M200,1900 C220,1560 620,1480 560,1200 C540,1080 560,1020 560,980" w={100} />
      {Array.from({ length: 6 }).map((_, i) => {
        const t = ((f / 50 + i / 6) % 1);
        const y = 1900 - t * 920, x = 200 + Math.sin(t * Math.PI) * 330 + t * 160;
        return <GDF key={i} x={x} y={y} s={0.8} r={f * 4 + i * 60} />;
      })}
      <g transform="translate(560,820) scale(1.15)"><Cerebro ojos="normal" boca="plana" /></g>
      <circle cx={560} cy={1000} r={46} fill="#ff5a6a" stroke={INK} strokeWidth={5} opacity={0.6 + 0.4 * Math.sin(f / 4)} />
      <Callout x={560} y={1000} tx={600} ty={1220} t="Detector de venenos" s={0.7} o={pop(f, 70)} />
    </Lamina>
  );
};

const P7: React.FC = () => { // una alarma que está hecha para avisarte si algo malo entró a tu cuerpo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 131], [1.0, 1.08])}>
        <Comedor mesaY={1400}>
          <Persona r={VALE} x={540} y={1180} s={0.78} panza={0} cabeza={{ boca: f > 60 ? 'o' : 'sonrisa', cejas: f > 60 ? 'arriba' : 'normal', mira: [0, 0.6] }} brazoI={abajoI}
            brazoD={{ e: [220, 160], m: [140, 320], mano: 'puño' }} />
          <Plato x={540} y={1440} s={0.9} montaña={0.4} />
          {/* comida echada a perder: ondas verdes y moscas */}
          {[0, 1, 2].map((i) => <path key={i} d={`M${500 + i * 40},1380 q-20,-30 0,-60 q20,-30 0,-60`} fill="none" stroke="#7a9a3a" strokeWidth={9} strokeLinecap="round" opacity={0.85} transform={`translate(0,${-((f * 2 + i * 20) % 40)})`} />)}
          <Sirena x={850} y={820} s={0.9 * pop(f, 50)} on={f > 60 ? 1 : 0} />
          <g transform="translate(240,800)" opacity={pop(f, 30)}><path d="M-40,60 L-40,-20 Q-40,-60 0,-60 Q40,-60 40,-20 L40,60 Z" fill="#7ed957" stroke={INK} strokeWidth={5} /><rect x={-16} y={-90} width={32} height={34} fill="#7ed957" stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={6} r={20} fill="#fff" stroke={INK} strokeWidth={4} /><path d="M-10,0 L10,14 M10,0 L-10,14" stroke={INK} strokeWidth={4} /></g>
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Al recibir la hormona, enciende la alarma completa:
  const f = useCurrentFrame();
  const on = f > 45 ? 1 : 0;
  const [sx, sy] = shake(f, on ? 6 : 0);
  return (
    <Lamina cx={540 + sx} cy={1000 + sy} s={ip(f, [0, 104], [1.0, 1.15])}>
      <g transform="translate(540,1100) scale(1.3)"><Cerebro ojos={on ? 'susto' : 'normal'} boca={on ? 'o' : 'plana'} /></g>
      {[0, 1, 2].map((i) => { const t = lin(f, [i * 8, 40 + i * 8], [0, 1]); return t < 1 ? <GDF key={i} x={300 + i * 200 + (540 - 300 - i * 200) * t} y={1500 - t * 380} s={0.9} r={f * 6} /> : null; })}
      <Sirena x={540} y={790} s={1.0} on={on} />
      <Impacto x={540} y={1250} t={(f - 44) / 18} r={200} c="#ff8a9a" />
    </Lamina>
  );
};

const P9: React.FC = () => { // náusea,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 27], [1.5, 1.6])}>
        <Sala piso={1640}>
          <Persona r={VALE_VERDE} x={540} y={1300} s={0.85} panza={PANZA} inclina={Math.sin(f / 4) * 8}
            cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.5, sudor: 1 }} brazoI={panzaI} brazoD={{ e: [220, 60], m: [110, -150], mano: 'abierta' }} />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(540,${960 - i * 8}) rotate(${f * 12 + i * 120})`} d="M80,0 q10,-14 20,0 q10,14 20,0" fill="none" stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // asco a la comida, a los olores,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 66], [1.05, 1.15])}>
        <Comedor mesaY={1420}>
          <Persona r={VALE_VERDE} x={380} y={1200} s={0.78} panza={PANZA} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [1, 0.4] }} brazoI={abajoI}
            brazoD={{ e: [230, 60], m: [330, 0], mano: 'abierta' }} />
          <Plato x={lin(f, [10, 40], [700, 820])} y={1450} s={0.9} montaña={0.6} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${780 + i * 40},1380 q-20,-30 0,-60 q20,-30 0,-60`} fill="none" stroke="#7a9a3a" strokeWidth={9} strokeLinecap="round" opacity={0.85} transform={`translate(0,${-((f * 3 + i * 20) % 40)})`} />)}
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // y a veces vómito.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 58], [1.1, 1.2])}>
        <Sala piso={1640}>
          <Persona r={VALE_VERDE} x={480} y={1220} s={0.82} panza={PANZA} cabeza={{ boca: 'plana', cejas: 'preocupado', mejillasLlenas: 1, sudor: 1, parpado: 0.3 }}
            brazoI={panzaI} brazoD={{ e: [220, 120], m: [300, 260], mano: 'abierta' }} />
          {/* cubeta */}
          <g transform="translate(800,1480)">
            <path d="M-110,-90 L110,-90 L80,110 L-80,110 Z" fill="#3f7fe0" stroke={INK} strokeWidth={6} />
            <ellipse cx={0} cy={-90} rx={110} ry={26} fill="#2f5ab0" stroke={INK} strokeWidth={6} />
            <path d="M-100,-90 Q0,-230 100,-90" fill="none" stroke={INK} strokeWidth={8} />
            <ellipse cx={-50} cy={-30} rx={16} ry={40} fill="#fff" opacity={0.35} />
          </g>
          <Impacto x={480} y={1000} t={(f - 10) / 16} r={150} c="#c8f08a" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Por eso no a todas les pega igual: importa cuánta hormona manda el bebé y
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 141], [1.0, 1.06])}>
        <Sala piso={1640}>
          <Persona r={VALE_VERDE} x={280} y={1260} s={0.62} panza={PANZA} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1 }} brazoI={panzaI} brazoD={abajoD} />
          <Persona r={SOFI} x={800} y={1260} s={0.62} panza={PANZA} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={panzaI} brazoD={abajoD} />
          <Medidor x={280} y={860} s={0.9 * pop(f, 50)} v={lin(f, [50, 100], [0, 0.92])} />
          <Medidor x={800} y={860} s={0.9 * pop(f, 60)} v={lin(f, [60, 110], [0, 0.3])} />
          {Array.from({ length: 8 }).map((_, i) => <GDF key={i} x={180 + (i % 4) * 66} y={1400 + Math.floor(i / 4) * 60 + Math.sin(f / 5 + i) * 8} s={0.55 * pop(f, 90 + i * 3)} r={i * 40} />)}
          {Array.from({ length: 2 }).map((_, i) => <GDF key={'s' + i} x={760 + i * 80} y={1420 + Math.sin(f / 5 + i) * 8} s={0.55 * pop(f, 95 + i * 3)} r={i * 40} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // qué tan acostumbrado estaba tu cuerpo a ella antes del embarazo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 109], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          <Persona r={{ ...SOFI }} x={420} y={1320} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} brazoI={abajoI} brazoD={abajoD} />
          {/* antes del embarazo: ya convivía con la hormona */}
          {Array.from({ length: 6 }).map((_, i) => { const a = f / 25 + (i / 6) * Math.PI * 2; return <GDF key={i} x={420 + Math.cos(a) * 260} y={1080 + Math.sin(a) * 160} s={0.6 * pop(f, i * 4)} r={f * 3} />; })}
          <Persona r={LUPE} x={860} y={1360} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={{ e: [-220, 40], m: [-300, -60], mano: 'abierta' }} brazoD={abajoD} />
          <g transform="translate(840,830)" opacity={pop(f, 30)}>
            <rect x={-90} y={-80} width={180} height={160} rx={14} fill="#fff" stroke={INK} strokeWidth={5} />
            <rect x={-90} y={-80} width={180} height={40} rx={14} fill="#ff5a7a" stroke={INK} strokeWidth={5} />
            <path d="M-50,20 L50,20 M-60,20 L-40,0 M-60,20 L-40,40" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Si ya la tenías alta, casi ni lo notas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 81], [1.1, 1.2])}>
        <Comedor mesaY={1420}>
          <Persona r={SOFI} x={540} y={1200} s={0.82} panza={PANZA} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0.6] }} brazoI={abajoI}
            brazoD={{ e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 }} />
          <Plato x={540} y={1460} s={0.9} montaña={0.7} />
          <Medidor x={830} y={840} s={0.7} v={0.15} />
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Así que si el café te revuelve el estómago, no eres exagerada:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 115], [1.05, 1.12])}>
        <Sala piso={1640}>
          <Persona r={f > 40 ? VALE_VERDE : VALE} x={360} y={1260} s={0.8} panza={PANZA} cabeza={{ boca: f > 40 ? 'ondulada' : 'sonrisa', cejas: f > 40 ? 'preocupado' : 'normal', mira: [1, 0] }}
            brazoI={panzaI} brazoD={{ e: [230, 60], m: [300, -40], mano: 'abierta' }} />
          <Cafe x={680} y={1000} s={0.75} />
          <g transform={`translate(800,1350) rotate(${f > 40 ? Math.sin(f / 3) * 25 : 0}) scale(0.7)`} opacity={pop(f, 30)}><Estomago ojos={f > 40 ? 'susto' : 'normal'} boca={f > 40 ? 'o' : 'plana'} amasa={1} /></g>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // tu bebé te está mandando mensajes… por la sangre. Compártelo con una embarazada.
  const f = useCurrentFrame();
  const guino = f > 110;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 110, 214], [1100, 1040, 1020])} s={ip(f, [0, 110, 214], [1.0, 1.2, 1.25])}>
        <Sala piso={1640}>
          <Persona r={VALE} x={540} y={1300} s={0.88} panza={PANZA} cabeza={{ boca: guino ? 'sonrisa' : 'sonrisa', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: guino ? [0, 0] : [0, 0.8] }}
            brazoI={panzaI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'señala', rot: -10 } : abajoD} />
          {Array.from({ length: 4 }).map((_, i) => { const t = ((f / 60 + i / 4) % 1); return <Sobre key={i} x={540 + Math.sin(t * 6 + i) * 120} y={1560 - t * 640} s={0.45} r={Math.sin(f / 8 + i) * 15} />; })}
          {guino && <Compartir x={860} y={860} s={pop(f, 110)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada frase (alineación por energía; la enumeración se corta en sus pausas: 31.08, 31.99, 34.19)
const PLANOS: PlanoDef[] = [
  [0, P1], [93, P2, 'zoom'], [145, P3, 'barrido'], [301, P4, 'iris'], [436, P5, 'barrido'], [550, P6, 'empuje'],
  [694, P7, 'barrido'], [825, P8, 'destello'], [931, P9, 'zoom'], [958, P10, 'barrido'], [1024, P11, 'destello'],
  [1082, P12, 'fundido'], [1223, P13, 'barrido'], [1334, P14, 'zoom'], [1415, P15, 'barrido'], [1530, P16, 'destello'],
];
const CLAVES = ['náuseas', 'bebé', 'GDF15', 'tejido', 'él', 'venenos', 'alarma', 'completa', 'náusea', 'asco', 'vómito', 'igual', 'acostumbrado', 'notas', 'exagerada', 'mensajes'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
