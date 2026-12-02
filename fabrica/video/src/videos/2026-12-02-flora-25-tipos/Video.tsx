/**
 * No existe una sola flora íntima normal: hay 25 tipos (2026-12-02) — 49,8 s + remate
 * Protagonista: Sofi (en bata y toalla en la cabeza, en el baño). Secundaria: la Dra. Lupe.
 * Todo con metáforas: bacterias con ojitos (lactobacilos = bastoncitos verdes; Gardnerella = bolita morada con antifaz que resulta buena),
 * placas de Petri como "vecindarios". Nada explícito, nunca genitales.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import type { CabezaProps } from '../../lib/Barbudo';
import { Gas, Cifra } from '../../lib/Utileria';
import { Microscopio, Laboratorio } from '../../lib/Lugares';
import { Helice } from '../../lib/Nadador';
import { Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { Bano, Aula, Bacilo, Gardnerella, PlacaPetri, Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1547;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
const SOFI_B: Rasgos = { ...SOFI, peinado: 'chongo', ropa: 'albornoz', color: '#f7b8d2', colorS: '#e091b3', color2: '#fde3ee', manga: 'larga' };
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
const MORADO = '#9a6ae0';
const COLORES = ['#7ed957', '#6ac8a0', '#a8e06a', '#ffd23f', '#6ec8ff', '#ff8ac0', '#ffb04a', '#c8e86a'];

/** Toalla enrollada en la cabeza */
const Turbante: React.FC = () => (
  <g>
    <path d="M-168,-56 C-200,-170 -110,-262 0,-262 C120,-262 200,-176 168,-56 Q0,-176 -168,-56 Z" fill="#fff4f8" {...P} />
    <path d="M-150,-96 C-70,-196 70,-206 150,-120" fill="none" stroke="#e8c8d6" strokeWidth={12} strokeLinecap="round" />
    <path d="M-120,-170 C-40,-238 70,-236 130,-190" fill="none" stroke="#e8c8d6" strokeWidth={12} strokeLinecap="round" />
    <path d="M50,-250 C100,-320 196,-300 188,-236 C176,-196 120,-212 96,-236 Z" fill="#fff4f8" {...P} />
  </g>
);
const Sofi: React.FC<{ x: number; y: number; s?: number; cabeza?: CabezaProps; brazoI?: Brazo; brazoD?: Brazo; toalla?: boolean; r?: Rasgos }> = ({ toalla = true, r = SOFI_B, ...p }) => {
  const s = p.s ?? 1;
  return (
    <g>
      <Persona r={r} {...p} />
      {toalla && <g transform={`translate(${p.x},${p.y}) scale(${s}) translate(0,-200)`}><Turbante /></g>}
    </g>
  );
};

/** Gotita de ácido láctico (blanca, con ojitos) */
const Lactico: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,-40 C18,-10 28,4 28,16 A28,28 0 0 1 -28,16 C-28,4 -18,-10 0,-40 Z" fill="#fffaf0" {...P} strokeWidth={4} />
    <circle cx={-8} cy={10} r={4} fill={INK} /><circle cx={8} cy={10} r={4} fill={INK} />
    <path d="M-6,22 q6,6 12,0" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Chispa de inflamación */
const Chispa: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const k = 0.7 + 0.3 * Math.abs(Math.sin(f / 4 + seed));
  return <path transform={`translate(${x},${y}) scale(${s * k})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#ff6a3a" stroke={INK} strokeWidth={3} />;
};

/** Piezas de rompecabezas (faltan respuestas) */
const Pieza: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = '#ffd23f', r = 0 }) => (
  <path transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} d="M-50,-50 L-12,-50 Q-14,-74 0,-74 Q14,-74 12,-50 L50,-50 L50,-12 Q74,-14 74,0 Q74,14 50,12 L50,50 L-50,50 Z" fill={c} {...P} />
);

/** Cartel de "se busca" (sin texto) con la Gardnerella */
const CartelBuscada: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-200} y={-260} width={400} height={500} rx={10} fill="#f0d8a0" {...P} />
    <path d="M-200,-260 L-170,-230 M200,-260 L170,-230 M-200,240 L-170,210 M200,240 L170,210" stroke="#c8a060" strokeWidth={8} />
    {[-160, -110].map((ly) => <rect key={ly} x={-150} y={ly - 120} width={300} height={22} rx={8} fill="#8a5a3a" opacity={0.6} />)}
    <rect x={-140} y={-170} width={280} height={260} rx={10} fill="#fff4d8" stroke={INK} strokeWidth={4} />
    {children}
    {[150, 190].map((ly) => <rect key={ly} x={-140} y={ly - 20} width={280} height={18} rx={8} fill="#8a5a3a" opacity={0.5} />)}
    <circle cx={0} cy={-246} r={12} fill="#e8303a" stroke={INK} strokeWidth={3} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // No existe una sola flora íntima normal: hay veinticinco tipos.
  const f = useCurrentFrame();
  const corte = f > 60;
  const n = Math.round(lin(f, [92, 140], [1, 25]));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      {!corte ? (
        <Cam cx={540} cy={ip(f, [0, 60], [930, 980])} s={ip(f, [0, 60], [2.2, 1.9])}>
          <Bano lavaboY={1440}>
            <Sofi x={540} y={1250} cabeza={{ boca: f < 20 ? 'sonrisa' : 'o', cejas: f < 20 ? 'normal' : 'arriba', mira: [0, 0] }}
              brazoD={{ e: [200, 60], m: [120, -80], mano: 'abierta' }} />
          </Bano>
        </Cam>
      ) : (
        <Cam cx={540} cy={1060} s={ip(f, [60, 80, 156], [1.8, 1.05, 1.0])}>
          <TejidoCuerpo tono={0}>
            {Array.from({ length: 25 }).map((_, i) => {
              const cx = 140 + (i % 5) * 200, cy = 640 + Math.floor(i / 5) * 190;
              return <g key={i} opacity={pop(f, 62 + i * 2)}><PlacaPetri x={cx} y={cy} s={0.78} c={COLORES[i % 8]} c2={COLORES[(i * 3 + 2) % 8]} seed={i} n={5 + (i % 4)} /></g>;
            })}
          </TejidoCuerpo>
          {f > 90 && <g><circle cx={540} cy={1640} r={170} fill="#ffd23f" opacity={0.15} /><Cifra x={540} y={1720} texto={`${n}`} s={1.1 * pop(f, 90)} /></g>}
        </Cam>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo sorprendente es que ni la bacteria más temida es siempre mala.
  const f = useCurrentFrame();
  const quita = ip(f, [80, 110], [1, 0]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 70, 144], [1.3, 1.15, 1.3])}>
        <TejidoCuerpo tono={0.3}>
          {/* pared de corcho del tablero de "se busca" */}
          <rect x={60} y={560} width={960} height={980} rx={20} fill="#b8804a" {...P} />
          {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={90 + rnd(i) * 900} cy={590 + rnd(i + 5) * 920} r={4} fill="#8a5a2a" />)}
          <CartelBuscada x={540} y={1040} s={1}>
            <Gardnerella x={0} y={-30} s={1.1} c={MORADO} antifaz={quita} ojos={quita > 0.5 ? 'normal' : 'feliz'} boca={quita > 0.5 ? 'plana' : 'grande'} enojo={quita > 0.5} halo={quita < 0.2} />
          </CartelBuscada>
          {/* reflector */}
          <path d="M540,300 L240,1540 L840,1540 Z" fill="#fff6c0" opacity={0.08} />
          {quita < 0.5 && [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={360 + k * 90} cy={760 + Math.sin(f / 5 + k) * 20} r={10} fill="#ffd23f" opacity={0.8} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Durante años, los médicos dividieron la flora íntima en dos:
  const f = useCurrentFrame();
  const linea = ip(f, [50, 100], [0, 1]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 120], [1000, 1040])} s={ip(f, [0, 120], [1.05, 1.18])}>
        <Aula piso={1480} pizarron={
          <g>
            <line x1={540} y1={510} x2={540} y2={510 + 540 * linea} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
            <g opacity={ip(f, [90, 110], [0, 1])}>
              <path d="M240,660 l40,40 l90,-90" fill="none" stroke="#7ed957" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M720,610 l100,100 M820,610 l-100,100" stroke="#ff5a5a" strokeWidth={18} strokeLinecap="round" />
            </g>
            {/* dibujitos de gis */}
            <g opacity={0.8}>
              <rect x={260} y={800} width={36} height={80} rx={18} fill="none" stroke="#fff" strokeWidth={6} />
              <rect x={320} y={790} width={36} height={80} rx={18} fill="none" stroke="#fff" strokeWidth={6} />
              <ellipse cx={770} cy={840} rx={56} ry={44} fill="none" stroke="#fff" strokeWidth={6} />
            </g>
          </g>
        }>
          <Persona r={LUPE} x={860} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, -0.2] }}
            brazoI={{ e: [-210, -40], m: [-300, -220 + Math.sin(f / 5) * 20], mano: 'puño' }} />
          {/* escritorio */}
          <rect x={-200} y={1400} width={700} height={36} rx={8} fill="#a8774e" {...P} />
          <rect x={-200} y={1436} width={700} height={300} fill="#8a5e3a" {...P} />
          <g transform="translate(300,1400)"><circle cx={0} cy={-40} r={40} fill="#ff5a5a" {...P} strokeWidth={5} /><path d="M0,-80 q10,-20 24,-14" fill="none" stroke="#3a8a2a" strokeWidth={8} /></g>
          <g transform="translate(80,1400)">{[0, 1, 2].map((k) => <rect key={k} x={-60} y={-24 - k * 24} width={120} height={22} rx={4} fill={['#3f7fe0', '#ed5446', '#ffd23f'][k]} stroke={INK} strokeWidth={4} />)}</g>
        </Aula>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // buena, dominada por lactobacilos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 69], [1.25, 1.1])}>
        <TejidoCuerpo tono={0}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#2a8a5a" opacity={0.35} />
          <circle cx={540} cy={1080} r={460} fill="#7ed957" opacity={0.12} />
          {Array.from({ length: 7 }).map((_, i) => (
            <Bacilo key={i} x={200 + (i % 4) * 220 + (Math.floor(i / 4) ? 110 : 0)} y={900 + Math.floor(i / 4) * 330} s={0.85 * pop(f, i * 3)} rot={(i % 2 ? 1 : -1) * 12}
              c={['#7ed957', '#a8e06a', '#6ac8a0'][i % 3]} halo baila={0.5} seed={i} escudo={i === 3} />
          ))}
          {Array.from({ length: 6 }).map((_, k) => { const p = ((f / 40 + k / 6) % 1); return <Lactico key={k} x={150 + k * 150} y={1500 - p * 300} s={0.7} o={1 - p} />; })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // o mala, dominada por una bacteria llamada Gardnerella.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 108], [1.1, 1.3])}>
        <TejidoCuerpo tono={1}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#3a1a4a" opacity={0.4} />
          {/* nubarrón y rayos */}
          <g transform="translate(540,620)"><ellipse rx={300} ry={90} fill="#4a3a5a" {...P} /><ellipse cx={-150} cy={-40} rx={140} ry={80} fill="#4a3a5a" /><ellipse cx={120} cy={-50} rx={160} ry={90} fill="#4a3a5a" /></g>
          {f % 40 < 6 && <path d="M520,700 L480,820 L540,820 L500,940" fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinejoin="round" />}
          <Gardnerella x={540} y={1060} s={1.6 * pop(f, 6)} c={MORADO} antifaz={1} enojo boca="plana" />
          {[[260, 1300], [820, 1320], [380, 1500], [700, 1520]].map(([gx, gy], i) => <Gardnerella key={i} x={gx} y={gy} s={0.6 * pop(f, 20 + i * 5)} c={mix(MORADO, '#6a4ab0', i * 0.2)} antifaz={1} enojo boca="plana" seed={i} baila={0.3} />)}
          {[0, 1, 2].map((k) => <Gas key={k} x={250 + k * 280} y={900 - ((f * 1.5 + k * 40) % 120)} s={0.4} c="#a8a050" cara={false} o={0.7} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Un estudio de la Universidad de Maryland revisó los genes de esas comunidades, no solo sus nombres.
  const f = useCurrentFrame();
  const zoom = ip(f, [40, 90], [0, 1]);
  const cae = ip(f, [130, 165], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={lin(zoom, [0, 1], [540, 520])} cy={lin(zoom, [0, 1], [1100, 1000])} s={lin(zoom, [0, 1], [1.0, 1.2])}>
        <Laboratorio>
          <Microscopio x={260} y={1080} s={1} />
          <Persona r={LUPE} x={740} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0.3] }} brazoI={{ e: [-220, 100], m: [-330, 40], mano: 'abierta' }} />
        </Laboratorio>
        {/* círculo de aumento con la bacteria y su ADN */}
        <g transform={`translate(560,760) scale(${pop(f, 50)})`}>
          <circle r={260} fill="#000" opacity={0.25} cy={12} />
          <circle r={250} fill="#fff4d8" {...P} />
          <Gardnerella x={-80} y={20} s={0.9} c={MORADO} boca="o" />
          <Bacilo x={130} y={20} s={0.7} rot={10} />
          <Helice x={-80} y={20} h={140} w={34} o={ip(f, [80, 110], [0, 1])} />
          <Helice x={130} y={20} h={110} w={26} o={ip(f, [90, 120], [0, 1])} />
          {/* etiquetas de nombre (en blanco) que se caen */}
          {[[-80, -100], [130, -110]].map(([ex, ey], i) => (
            <g key={i} transform={`translate(${ex},${ey + cae * 260}) rotate(${cae * (i ? 40 : -40)})`} opacity={1 - cae}>
              <rect x={-70} y={-24} width={140} height={48} rx={10} fill="#fff" {...P} strokeWidth={4} />
              <rect x={-50} y={-6} width={100} height={12} rx={6} fill="#c8ccd8" />
            </g>
          ))}
          <circle r={250} fill="none" stroke="#c8a060" strokeWidth={12} />
        </g>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Encontró veinticinco tipos distintos, y seis estaban dominados por Gardnerella.
  const f = useCurrentFrame();
  const seis = [3, 7, 11, 14, 18, 22];
  const marca = ip(f, [95, 130], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 174], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.1}>
          <rect x={60} y={500} width={960} height={1100} rx={30} fill="#2a1830" opacity={0.6} {...P} />
          {Array.from({ length: 25 }).map((_, i) => {
            const cx = 160 + (i % 5) * 190, cy = 640 + Math.floor(i / 5) * 200;
            const g = seis.includes(i);
            return <g key={i} opacity={pop(f, i * 2)}><PlacaPetri x={cx} y={cy} s={0.74} c={g ? mix(COLORES[i % 8], MORADO, marca) : COLORES[i % 8]} c2={g ? mix(COLORES[(i + 3) % 8], '#7a4ac0', marca) : COLORES[(i + 3) % 8]} seed={i} n={6} brillo={g ? marca : 0} /></g>;
          })}
        </TejidoCuerpo>
        {marca > 0.3 && <Cifra x={540} y={1760} texto="6" s={1.0 * pop(f, 100)} />}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Pero no se portaban igual: uno tenía poca inflamación y producía ácido láctico, como los buenos.
  const f = useCurrentFrame();
  const foco = ip(f, [55, 95], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={lin(foco, [0, 1], [540, 740])} cy={lin(foco, [0, 1], [1060, 1120])} s={lin(foco, [0, 1], [1.0, 1.5])}>
        <TejidoCuerpo tono={0.4}>
          {[0, 1, 2, 3, 4].map((i) => {
            const gx = 180 + (i % 3) * 260, gy = 820 + Math.floor(i / 3) * 420;
            return (
              <g key={i}>
                <circle cx={gx} cy={gy} r={150} fill="#ff6a3a" opacity={0.12 + 0.05 * Math.sin(f / 4 + i)} />
                <Gardnerella x={gx} y={gy} s={0.7} c={MORADO} enojo boca="plana" llamas seed={i} />
                {[0, 1, 2].map((k) => <Chispa key={k} x={gx - 90 + k * 90} y={gy + 110} s={0.6} seed={k + i} />)}
              </g>
            );
          })}
          {/* la buena: poca inflamación y ácido láctico, con lactobacilos de amigos */}
          <g>
            <circle cx={760} cy={1240} r={220} fill="#7ed957" opacity={0.15} />
            <Gardnerella x={760} y={1240} s={0.9} c={MORADO} halo ojos="feliz" boca="grande" baila={0.4} />
            <Bacilo x={560} y={1300} s={0.55} rot={-15} halo baila={0.4} seed={1} />
            <Bacilo x={960} y={1300} s={0.55} rot={15} halo baila={0.4} seed={2} c="#a8e06a" />
            {Array.from({ length: 5 }).map((_, k) => { const p = ((f / 30 + k / 5) % 1); return <Lactico key={k} x={680 + k * 40} y={1120 - p * 260} s={0.6} o={(1 - p) * ip(f, [80, 100], [0, 1])} />; })}
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Todavía falta saber qué significa para la salud.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 96], [1.15, 1.3])}>
        <Laboratorio mesa={false}>
          <Persona r={LUPE} x={360} y={1250} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.4] }} brazoD={{ e: [220, 0], m: [300, -120], mano: 'puño' }} />
          <Lupa x={660} y={900} s={1.1}><PlacaPetri x={0} y={0} s={0.9} c={MORADO} c2="#7ed957" seed={3} /></Lupa>
          {/* rompecabezas incompleto */}
          <g transform="translate(760,1340)">
            <Pieza x={-110} y={0} s={0.9} c="#7ed957" /><Pieza x={0} y={0} s={0.9} c={MORADO} r={90} />
            <rect x={60} y={-45} width={90} height={90} rx={8} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
            <Pieza x={lin(Math.sin(f / 10), [-1, 1], [200, 230])} y={-160 + Math.sin(f / 8) * 20} s={0.9} c="#ffd23f" r={20} />
          </g>
          <rect x={-200} y={1420} width={1480} height={600} fill="#16343a" />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Si hay mal olor, picazón o ardor, ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 117], [560, 520])} cy={1040} s={ip(f, [0, 117], [1.15, 1.3])}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={330} y={1260} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoD={{ e: [200, 60], m: [170, -150], mano: 'señala' }} />
          <Sofi x={790} y={1290} s={0.85} toalla={false} r={{ ...SOFI, ropa: 'sudadera', color: '#8a7ae0', colorS: '#6a5ac0', color2: '#f4f1ea', manga: 'larga' }}
            cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} />
          {/* tres señales: olor, picazón (chispitas), ardor (llamita) */}
          {[['olor', 22], ['pica', 34], ['arde', 56]].map(([t, t0], i) => (
            <g key={i} transform={`translate(${380 + i * 170},${740}) scale(${pop(f, t0 as number)})`}>
              <circle r={70} fill="#fff" {...P} />
              {t === 'olor' && <Gas x={0} y={10} s={0.25} c="#c8c070" cara={false} />}
              {t === 'pica' && [0, 1, 2].map((k) => <Chispa key={k} x={-30 + k * 30} y={(k % 2) * 20 - 10} s={0.5} seed={k} />)}
              {t === 'arde' && <path d="M0,40 C-40,40 -44,0 -20,-30 C-14,-10 0,-10 0,-22 C0,-50 16,-60 10,-80 C44,-56 50,-20 38,6 C30,28 18,40 0,40 Z" fill="#ff6a3a" stroke={INK} strokeWidth={5} />}
            </g>
          ))}
          <g transform={`translate(560,520) scale(${pop(f, 80)})`}>
            <circle r={110} fill="#fff" opacity={0.15} />
            <circle r={70} fill="#fff" {...P} />
            <path d="M-18,-48 L18,-48 L18,-18 L48,-18 L48,18 L18,18 L18,48 L-18,48 L-18,18 L-48,18 L-48,-18 L-18,-18 Z" fill="#e8453a" {...P} strokeWidth={5} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que tus bacterias no son buenas o malas: depende de lo que hacen.
  const f = useCurrentFrame();
  const guino = f > 110;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 197], [540, 520])} cy={ip(f, [0, 197], [1080, 1000])} s={ip(f, [0, 80, 197], [1.0, 1.3, 1.5])}>
        <Bano lavaboY={1440}>
          <Sofi x={540} y={1250} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', mira: [0, 0], ojoGuino: guino && f < 170 }}
            brazoD={{ e: [220, 40], m: [190, -130], mano: 'puño' }} />
          {/* reflejo en el espejo: el equipo de bacterias bailando */}
          <g opacity={0.9}>
            <Bacilo x={340} y={640} s={0.45} rot={-10} baila={0.6} seed={1} />
            <Gardnerella x={760} y={640} s={0.5} c={MORADO} halo ojos="feliz" boca="grande" baila={0.6} seed={2} />
          </g>
        </Bano>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [156, P2, 'barrido'], [300, P3, 'destello'], [420, P4, 'zoom'], [489, P5, 'barrido'], [597, P6, 'iris'],
  [774, P7, 'zoom'], [948, P8, 'empuje'], [1137, P9, 'fundido'], [1233, P10, 'barrido'], [1350, P11, 'destello'],
];
const CLAVES = ['veinticinco', 'temida', 'dos', 'lactobacilos', 'Gardnerella', 'genes', 'seis', 'inflamación', 'láctico', 'salud', 'médico', 'hacen'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
