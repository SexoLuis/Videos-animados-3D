/**
 * Tus bacterias íntimas pueden frenar la clamidia y la gonorrea (2026-12-11, extra) — 45,8 s + remate
 * Protagonista: Vale. Secundarios: la Dra. Lupe y El Godín.
 * Estudio: cuello uterino en un chip con defensas reales (Science Advances, abr-2026; U. Maryland).
 * Metáforas: lactobacilos con escudo y lentes de guardaespaldas, gérmenes villanos con antifaz, chip con canalitos.
 * Nada explícito: el condón aparece solo como sobrecito cerrado.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { BurbujaSueno } from '../../lib/Utileria';
import { TejidoCuerpo, Consultorio } from '../../lib/Invierno';
import { TuboSangre } from '../../lib/Lugares';
import { Bano, Lab3D, Bacilo, Gardnerella } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1427;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, LUPE = REPARTO.doctora, GODIN = REPARTO.oficinista;
const VALE_BATA: Rasgos = { ...VALE, ropa: 'albornoz', color: '#f59ac0', colorS: '#d87aa0', manga: 'larga', extras: [] };
const MORADO = '#9a6ae0';
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };

// ---------- utilería propia ----------
/** Germen villano: bolita con picos y antifaz. c = color */
const Germen: React.FC<{ x: number; y: number; s?: number; c?: string; seed?: number; ojos?: 'normal' | 'enojo' | 'susto' | 'feliz'; boca?: 'sonrisa' | 'o' | 'plana' | 'grande' | 'triste' }> =
  ({ x, y, s = 1, c = '#c8d84a', seed = 0, ojos = 'enojo', boca = 'grande' }) => {
    const f = useCurrentFrame();
    return (
      <g transform={`translate(${x},${y + Math.sin(f / 5 + seed) * 8}) scale(${s}) rotate(${Math.sin(f / 9 + seed) * 10})`}>
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 36})`}>
            <line x1={0} y1={-60} x2={0} y2={-96} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <line x1={0} y1={-60} x2={0} y2={-96} stroke={c} strokeWidth={6} strokeLinecap="round" />
            <circle cx={0} cy={-98} r={12} fill={c} stroke={INK} strokeWidth={4} />
          </g>
        ))}
        <circle r={70} fill={c} {...P} />
        {[[30, 30], [-34, 26], [10, -40]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={9} fill={mix(c, '#000', 0.25)} />)}
        <path d="M-64,-22 Q-32,-40 0,-18 Q32,-40 64,-22 L60,12 Q32,22 0,4 Q-32,22 -60,12 Z" fill={INK} />
        <Ojitos y={-6} sep={26} r={12} tipo={ojos} piel={INK} />
        <Boquita y={34} tipo={boca} w={16} />
      </g>
    );
  };

/** Chip de laboratorio transparente con canalitos y un trocito de tejido rosa */
const Chip: React.FC<{ x: number; y: number; s?: number; r?: number; tejido?: number }> = ({ x, y, s = 1, r = 0, tejido = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-220} y={-120} width={440} height={240} rx={24} fill="#dff4ff" opacity={0.85} {...P} />
      <path d="M-200,-60 L-80,-60 Q-40,-60 -40,-20 L-40,20 Q-40,60 0,60 L200,60" fill="none" stroke="#6ec8ff" strokeWidth={22} strokeLinecap="round" />
      <path d="M-200,-60 L-80,-60 Q-40,-60 -40,-20 L-40,20 Q-40,60 0,60 L200,60" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 18" strokeDashoffset={-f * 2} />
      <ellipse cx={100} cy={-30} rx={80} ry={50} fill="#f59ac0" opacity={tejido} {...P} strokeWidth={5} />
      {[[70, -40], [110, -20], [130, -50], [80, -10]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={10} fill="#d0607a" opacity={tejido} />)}
      {[-180, 180].map((cx) => [-90, 90].map((cy) => <circle key={cx + '-' + cy} cx={cx} cy={cy} r={12} fill="#a8c8e0" {...P} strokeWidth={3} />))}
      <ellipse cx={-120} cy={-90} rx={70} ry={10} fill="#fff" opacity={0.6} />
    </g>
  );
};

/** Célula de defensa blanca con casco */
const Defensa: React.FC<{ x: number; y: number; s?: number; seed?: number; ojos?: 'normal' | 'feliz' | 'enojo' | 'susto' }> = ({ x, y, s = 1, seed = 0, ojos = 'feliz' }) => {
  const f = useCurrentFrame();
  const w = 1 + Math.sin(f / 6 + seed) * 0.06;
  return (
    <g transform={`translate(${x},${y}) scale(${s * w},${s / w})`}>
      <path d="M-70,10 Q-80,-60 -10,-70 Q60,-80 76,-10 Q86,60 20,70 Q-60,80 -70,10 Z" fill="#f4f6f8" {...P} />
      <circle cx={10} cy={14} r={22} fill="#c8a0e0" opacity={0.6} />
      <path d="M-56,-30 Q0,-110 60,-30 Z" fill="#3f7fe0" {...P} strokeWidth={5} />
      <Ojitos y={-6} sep={22} r={12} tipo={ojos} piel="#f4f6f8" />
      <Boquita y={26} tipo="sonrisa" w={12} />
    </g>
  );
};

/** Jeringa (vacuna) con tache rojo opcional */
const Jeringa: React.FC<{ x: number; y: number; s?: number; tache?: number }> = ({ x, y, s = 1, tache = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform="rotate(-35)">
      <rect x={-30} y={-160} width={60} height={240} rx={10} fill="#eef6ff" {...P} />
      <rect x={-24} y={-40} width={48} height={110} fill="#7ed957" opacity={0.8} />
      <rect x={-50} y={-180} width={100} height={22} rx={8} fill="#c8ccd8" {...P} strokeWidth={5} />
      <rect x={-8} y={-250} width={16} height={72} fill="#c8ccd8" {...P} strokeWidth={4} />
      <rect x={-40} y={-262} width={80} height={18} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} />
      <line x1={0} y1={80} x2={0} y2={170} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={80} x2={0} y2={170} stroke="#e8ecf4" strokeWidth={4} strokeLinecap="round" />
    </g>
    {tache > 0 && [[-1, 1], [1, 1]].map(([a], i) => (
      <g key={i} opacity={tache}>
        <line x1={-150 * a} y1={-150} x2={(-150 + 300 * tache) * a} y2={-150 + 300 * tache} stroke={INK} strokeWidth={46} strokeLinecap="round" />
        <line x1={-150 * a} y1={-150} x2={(-150 + 300 * tache) * a} y2={-150 + 300 * tache} stroke="#ff3a4a" strokeWidth={28} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** Sobrecito cerrado de condón con escudo (sin mostrar nada más) */
const Sobrecito: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-110} y={-110} width={220} height={220} rx={14} fill="#c8ccd8" {...P} />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-110 + i * 22} y1={-110} x2={-110 + i * 22 + 11} y2={-100} stroke={INK} strokeWidth={3} />)}
    <circle r={62} fill="none" stroke="#9aa0b8" strokeWidth={10} />
    <ellipse cx={-50} cy={-70} rx={40} ry={12} fill="#fff" opacity={0.6} />
    <Ojitos y={0} sep={24} r={14} tipo="feliz" piel="#c8ccd8" />
    <Boquita y={34} tipo="sonrisa" w={14} />
    <g transform="translate(90,80)"><path d="M0,-40 L40,-30 Q40,20 0,44 Q-40,20 -40,-30 Z" fill="#6ec8ff" {...P} strokeWidth={5} /><path d="M0,-24 L0,30 M-24,0 L24,0" stroke="#fff" strokeWidth={8} /></g>
  </g>
);

/** Atomizador desinfectante */
const Spray: React.FC<{ x: number; y: number; s?: number; r?: number; nube?: number }> = ({ x, y, s = 1, r = 0, nube = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {nube > 0 && [0, 1, 2, 3].map((k) => <circle key={k} cx={110 + k * 40} cy={-150 - k * 6 + Math.sin(f / 3 + k) * 8} r={20 + k * 10} fill="#dff4ff" opacity={0.6 * nube} />)}
      <rect x={-50} y={-60} width={100} height={170} rx={20} fill="#3fb8a8" {...P} />
      <rect x={-34} y={-20} width={68} height={70} rx={10} fill="#f4f1ea" {...P} strokeWidth={4} />
      <rect x={-24} y={-110} width={48} height={52} fill="#e8ecf4" {...P} strokeWidth={5} />
      <path d="M-24,-110 L-24,-140 L70,-140 L80,-122 L24,-122 L24,-110 Z" fill="#e8ecf4" {...P} strokeWidth={5} />
      <path d="M-24,-90 Q-70,-80 -60,-30" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Lentes oscuros + auricular para un Bacilo (en coordenadas del bacilo) */
const Guarda: React.FC<{ x: number; y: number; s?: number; rot?: number; seed?: number }> = ({ x, y, s = 1, rot = 0, seed = 0 }) => (
  <g>
    <Bacilo x={x} y={y} s={s} rot={rot} escudo seed={seed} ojos="feliz" boca="plana" />
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-46} y={-38} width={40} height={30} rx={8} fill="#14121c" {...P} strokeWidth={4} />
      <rect x={6} y={-38} width={40} height={30} rx={8} fill="#14121c" {...P} strokeWidth={4} />
      <line x1={-6} y1={-26} x2={6} y2={-26} stroke={INK} strokeWidth={6} />
      <path d="M50,-20 Q66,10 40,40" fill="none" stroke="#3a3a4a" strokeWidth={5} />
      <circle cx={50} cy={-20} r={8} fill="#3a3a4a" />
    </g>
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Tus bacterias íntimas pueden frenar la clamidia y la gonorrea.
  const f = useCurrentFrame();
  const rebota = Math.max(0, Math.sin(f / 6)) * 30;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 112], [1060, 1100])} s={ip(f, [0, 25, 112], [1.6, 1.1, 1.18])}>
        <TejidoCuerpo tono={0.15}>
          {[0, 1, 2].map((i) => <Bacilo key={i} x={300 + i * 180} y={1200 + (i % 2) * 40} s={0.9 * pop(f, i * 4)} rot={-8 + i * 8} escudo seed={i} ojos="enojo" boca="plana" />)}
          <Germen x={820 + rebota} y={950} s={0.75 * pop(f, 30)} c="#c8d84a" seed={1} ojos="susto" boca="o" />
          <Germen x={860 + rebota * 0.6} y={1380} s={0.65 * pop(f, 55)} c="#ff8a5a" seed={2} ojos="susto" boca="o" />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que no todas las bacterias sirven igual.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 111], [480, 560])} cy={1060} s={ip(f, [0, 111], [1.05, 1.15])}>
        <Bano lavaboY={1440}>
          <Persona r={VALE_BATA} x={330} y={1330} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.7] }}
            brazoI={abajoI} brazoD={{ e: [220, 120], m: [120, 20], mano: 'abierta' }} />
          <BurbujaSueno x={760} y={820} s={1.05 * pop(f, 8)} desdeX={480} desdeY={1050} o={pop(f, 8)}>
            <Bacilo x={-70} y={0} s={0.55} escudo ojos="enojo" boca="plana" />
            <Gardnerella x={80} y={20} s={0.55} c={MORADO} ojos="sueño" boca="bostezo" />
          </BurbujaSueno>
        </Bano>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Científicos de Maryland fabricaron un cuello uterino en miniatura,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 115], [1080, 1020])} s={ip(f, [0, 115], [1.05, 1.2])}>
        <Lab3D piso={1460}>
          <Persona r={LUPE} x={330} y={1340} s={0.88} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.4] }}
            brazoI={abajoI} brazoD={{ e: [230, 60], m: [330, -40], mano: 'abierta' }} />
          <Chip x={330 + 330 * 0.88 + 120} y={1340 - 40 * 0.88 - 120 + Math.sin(f / 8) * 8} s={0.7 * pop(f, 10)} r={-8} tejido={lin(f, [30, 70], [0, 1])} />
        </Lab3D>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // dentro de un chip, con células y defensas reales.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 105], [420, 640])} cy={1100} s={ip(f, [0, 30, 105], [1.0, 2.0, 2.1])}>
        <Lab3D piso={1600}>
          <Chip x={540} y={1100} s={1.9} tejido={1} />
          {[0, 1, 2].map((i) => <Defensa key={i} x={650 + i * 90} y={1010 + (i % 2) * 50} s={0.4 * pop(f, 40 + i * 8)} seed={i} />)}
        </Lab3D>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Luego le pusieron distintas floras y le soltaron las infecciones.
  const f = useCurrentFrame();
  const cols = ['#7ed957', '#a8e06a', MORADO];
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 116], [1.0, 1.1])}>
        <Lab3D piso={1500}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Chip x={540} y={900 + i * 260} s={0.75} tejido={1} />
              {i < 2 ? <Bacilo x={300} y={880 + i * 260} s={0.55 * pop(f, 6 + i * 10)} c={cols[i]} ojos="feliz" />
                : <Gardnerella x={300} y={890 + i * 260} s={0.6 * pop(f, 26)} c={MORADO} ojos="sueño" boca="bostezo" />}
            </g>
          ))}
          {[0, 1, 2].map((i) => {
            const t = lin(f, [60 + i * 8, 95 + i * 8], [0, 1]);
            return t > 0 ? <Germen key={'g' + i} x={760} y={480 + t * (420 + i * 260 - 480 + 380)} s={0.38} seed={i} c={i % 2 ? '#ff8a5a' : '#c8d84a'} /> : null;
          })}
        </Lab3D>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Cuando mandaba una bacteria llamada Lactobacillus crispatus, la infección casi no avanzaba.
  const f = useCurrentFrame();
  const choca = (k: number) => {
    const p = ((f + k * 30) % 60) / 60;
    return p < 0.5 ? 900 - p * 2 * 260 : 640 + (p - 0.5) * 2 * 260;
  };
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 162], [1080, 1040])} s={ip(f, [0, 40, 162], [1.3, 1.05, 1.12])}>
        <TejidoCuerpo tono={0} frio={0.15}>
          <g transform={`translate(0,0)`}>
            {[0, 1, 2].map((i) => <Bacilo key={i} x={260 + i * 150} y={1120 + (i % 2) * 120} s={0.85} rot={-6 + i * 6} escudo halo={i === 1} seed={i} ojos="feliz" boca="grande" baila={0.3} c={i === 1 ? '#5fc46a' : '#7ed957'} />)}
          </g>
          {f > 50 && [0, 1].map((k) => <Germen key={k} x={choca(k)} y={1000 + k * 260} s={0.55} seed={k} c={k ? '#ff8a5a' : '#c8d84a'} ojos={choca(k) < 700 ? 'susto' : 'enojo'} boca={choca(k) < 700 ? 'o' : 'grande'} />)}
          {f > 50 && [0, 1].map((k) => choca(k) < 680 && <path key={'c' + k} d={`M${560},${960 + k * 260} l30,-30 l10,40 l30,-20`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Con floras menos protectoras, la infección se ponía mucho peor.
  const f = useCurrentFrame();
  const n = Math.min(9, 2 + Math.floor(f / 12));
  const rojo = lin(f, [20, 100], [0.2, 1]);
  const [sx, sy] = shake(f, f > 60 ? 4 : 0);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 120], [1.0, 1.12])}>
        <TejidoCuerpo tono={rojo}>
          <Gardnerella x={300} y={1320} s={0.8} c={MORADO} ojos="sueño" boca="bostezo" />
          {Array.from({ length: n }).map((_, i) => (
            <Germen key={i} x={180 + rnd(i) * 720} y={800 + rnd(i + 7) * 500} s={0.42 * pop(f, i * 12)} seed={i} c={i % 2 ? '#ff8a5a' : '#c8d84a'} />
          ))}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Ojo: esto es un modelo de laboratorio, no una vacuna.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 20, 113], [960, 1060, 1060])} s={ip(f, [0, 20, 113], [1.4, 1.1, 1.15])}>
        <Consultorio piso={1520}>
          <Persona r={LUPE} x={330} y={1340} s={0.88} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [1, 0] }}
            brazoI={abajoI} brazoD={{ e: [230, 60], m: [330, -40], mano: 'abierta' }} />
          <Chip x={330 + 330 * 0.88 + 100} y={1340 - 40 * 0.88 - 110} s={0.55} r={-8} />
          <Jeringa x={800} y={1060} s={0.85 * pop(f, 50)} tache={lin(f, [80, 100], [0, 1])} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // El condón y las pruebas siguen siendo tu mejor defensa.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 101], [1080, 1040])} s={ip(f, [0, 101], [1.05, 1.15])}>
        <Consultorio piso={1520}>
          <Sobrecito x={340} y={1060 + Math.sin(f / 7) * 10} s={1.0 * pop(f, 4)} r={-8} />
          <g opacity={pop(f, 30)}>
            <TuboSangre x={740} y={1150} s={1.5 * pop(f, 30)} nivel={0.6} tapa="#3fb8a8" />
            <g transform="translate(860,960)" opacity={pop(f, 55)}>
              <circle r={50} fill="#5fc46a" {...P} />
              <path d="M-22,0 L-6,18 L24,-18" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Y si notas olor fuerte, ardor o flujo raro, ve al médico.
  const f = useCurrentFrame();
  const entra = ip(f, [60, 100], [-300, 330]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 130], [400, 560])} cy={1060} s={ip(f, [0, 130], [1.2, 1.05])}>
        <Consultorio piso={1520}>
          <Persona r={LUPE} x={800} y={1340} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }}
            brazoI={{ e: [-220, 40], m: [-260, -80], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={VALE} x={entra} y={1340} s={0.85} cabeza={{ boca: f > 100 ? 'sonrisa' : 'ondulada', cejas: f > 100 ? 'normal' : 'preocupado', mira: [1, 0] }}
            brazoI={abajoI} brazoD={{ e: [230, 60], m: [260, -60], mano: 'abierta', rot: -20 }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que la próxima vez que alguien diga que las bacterias son sucias,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 111], [1.0, 1.12])}>
        <Bano lavaboY={1440}>
          <Persona r={GODIN} x={330} y={1340} s={0.82} cabeza={{ boca: 'triste', cejas: 'enojo', mira: [1, 0] }}
            brazoI={abajoI} brazoD={{ e: [230, 80], m: [300, 0], mano: 'puño' }} />
          <Spray x={330 + 300 * 0.82 + 30} y={1340 - 10} s={0.8} r={10} nube={f % 30 < 15 ? 1 : 0} />
          <Persona r={VALE} x={830} y={1340} s={0.82} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [-1, 0] }}
            brazoI={{ e: [-200, 120], m: [-60, 140] }} brazoD={{ e: [200, 120], m: [60, 140] }} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // dile que algunas son guardaespaldas.
  const f = useCurrentFrame();
  const guino = f > 60;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60, 126], [1080, 990, 980])} s={ip(f, [0, 60, 126], [1.0, 1.3, 1.38])}>
        <Bano lavaboY={1440}>
          <Persona r={VALE} x={540} y={1330} s={0.85} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : abajoD} />
          <Guarda x={ip(f, [0, 20], [-100, 230])} y={1200} s={0.75} rot={6} seed={1} />
          <Guarda x={ip(f, [6, 26], [1200, 850])} y={1200} s={0.75} rot={-6} seed={2} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [112, P2, 'barrido'], [223, P3, 'iris'], [338, P4, 'zoom'], [443, P5, 'empuje'], [559, P6, 'destello'], [726, P7, 'zoom'],
  [846, P8, 'barrido'], [959, P9, 'iris'], [1060, P10, 'barrido'], [1190, P11, 'fundido'], [1301, P12, 'destello'],
];
const CLAVES = ['clamidia', 'igual', 'miniatura', 'chip', 'infecciones', 'crispatus', 'peor', 'vacuna', 'condón', 'médico', 'sucias', 'guardaespaldas'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
