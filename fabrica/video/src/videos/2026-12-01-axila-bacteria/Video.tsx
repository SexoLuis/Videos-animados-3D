/**
 * ¿Por qué huele la axila? El sudor no huele: lo fabrica una bacteria (2026-12-01)
 * 12 planos sincronizados con narracion.mp3 (42,9 s) + 1,8 s de remate.
 * Protagonista: Vale (gimnasio). Secundaria: Dra. Lupe (laboratorio). La enzima = unas tijeras.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Gota, Video, PlanoDef, mix, rnd } from '../../lib/base';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Persona, REPARTO, CabezaPersona } from '../../lib/Reparto';
import { Bacteria, Gas, Cifra } from '../../lib/Utileria';
import { Gimnasio, Laboratorio, Tijeras, Cebolla, Microscopio } from '../../lib/Lugares';
import type { CabezaProps } from '../../lib/Barbudo';
import tiempos from './tiempos.json';

export const TOTAL = 1340;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const HOMINIS = '#b07aff';
const SUDOR = '#e6f2ff';

/** Vale con el brazo derecho arriba (axila visible, con camiseta de tirantes) */
const ValeBrazo: React.FC<{ x?: number; y?: number; s?: number; cabeza?: CabezaProps; arriba?: number; inclina?: number }> = ({ x = 540, y = 1250, s = 1, cabeza = {}, arriba = 1, inclina = 0 }) => (
  <Persona r={VALE} x={x} y={y} s={s} cabeza={cabeza} inclina={inclina}
    brazoD={{ e: [lin(arriba, [0, 1], [230, 250]), lin(arriba, [0, 1], [200, -80])], m: [lin(arriba, [0, 1], [200, 150]), lin(arriba, [0, 1], [380, -300])], mano: arriba > 0.5 ? 'puño' : 'abierta' }}
    brazoI={{ e: [-230, 200], m: [-170, 330] }} />
);

/** Gotita de sudor apocrino (sin olor): lechosa con carita */
const GotaSudor: React.FC<{ x: number; y: number; s?: number; ojos?: any; o?: number }> = ({ x, y, s = 1, ojos = 'feliz', o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,-60 C26,-20 44,6 44,30 A44,44 0 0 1 -44,30 C-44,6 -26,-20 0,-60 Z" fill={SUDOR} {...P} />
    <ellipse cx={-16} cy={10} rx={8} ry={14} fill="#fff" />
    <Ojitos y={26} sep={16} r={10} tipo={ojos} piel={SUDOR} />
  </g>
);

/** Molécula precursora: tres cuentas unidas; corte 0-1 separa la última (que se vuelve gas) */
const Precursor: React.FC<{ x: number; y: number; s?: number; corte?: number }> = ({ x, y, s = 1, corte = 0 }) => {
  const sep = corte * 120;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <line x1={-120} y1={0} x2={0} y2={0} stroke={INK} strokeWidth={16} />
      {corte < 0.05 && <line x1={0} y1={0} x2={120} y2={0} stroke={INK} strokeWidth={16} />}
      <circle cx={-120} cy={0} r={46} fill="#6ec8ff" {...P} />
      <circle cx={0} cy={0} r={46} fill="#7ed957" {...P} />
      <g transform={`translate(${120 + sep},${-sep * 0.6}) rotate(${corte * 90})`}>
        <circle r={46} fill={mix('#ffd23f', '#e8e040', corte)} {...P} />
        {corte > 0.3 && <Ojitos y={-4} sep={16} r={10} tipo="feliz" piel="#ffd23f" />}
      </g>
    </g>
  );
};

/** Corte de piel de la axila: capas, pelos, glándula apocrina enrollada junto al folículo */
const PielCorte: React.FC<{ gotas?: number; children?: React.ReactNode }> = ({ gotas = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3a1e30" />
      <rect x={-400} y={900} width={1880} height={70} fill="#f3a98e" {...P} />
      <rect x={-400} y={970} width={1880} height={500} fill="#f0b8a4" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-300 + i * 120},1060 q40,-30 80,0`} fill="none" stroke="#e08a80" strokeWidth={5} opacity={0.6} />)}
      <rect x={-400} y={1470} width={1880} height={600} fill="#ffd98a" {...P} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-300 + i * 140} cy={1560 + (i % 2) * 60} r={50} fill="#ffe8a8" stroke="#e8b860" strokeWidth={4} />)}
      {/* vasito sanguíneo */}
      <path d="M-400,1380 Q200,1300 500,1400 T1480,1360" fill="none" stroke={INK} strokeWidth={30} />
      <path d="M-400,1380 Q200,1300 500,1400 T1480,1360" fill="none" stroke="#e0404a" strokeWidth={18} />
      {/* folículos con pelo */}
      {[220, 540, 860].map((hx, k) => (
        <g key={hx}>
          <path d={`M${hx - 30},1300 Q${hx - 40},1100 ${hx - 20},900 L${hx + 20},900 Q${hx + 40},1100 ${hx + 30},1300 Z`} fill="#e89a8a" {...P} strokeWidth={5} />
          <path d={`M${hx},1290 Q${hx + Math.sin(f / 15 + k) * 10},900 ${hx + 30 + Math.sin(f / 12 + k) * 20},480`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d={`M${hx},1290 Q${hx + Math.sin(f / 15 + k) * 10},900 ${hx + 30 + Math.sin(f / 12 + k) * 20},480`} fill="none" stroke="#4a2a1e" strokeWidth={12} strokeLinecap="round" />
        </g>
      ))}
      {/* glándulas apocrinas (tubo enrollado) */}
      {[380, 700].map((gx, k) => (
        <g key={gx} transform={`translate(${gx},${1360 + Math.sin(f / 10 + k) * 4})`}>
          <path d="M-60,0 q30,-50 60,0 q30,50 60,0 q-30,-60 -60,-20 q-30,40 -60,-10" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
          <path d="M-60,0 q30,-50 60,0 q30,50 60,0 q-30,-60 -60,-20 q-30,40 -60,-10" fill="none" stroke="#ff9a5a" strokeWidth={22} strokeLinecap="round" />
          <path d={`M60,0 Q${k ? -140 : 140},-200 ${k ? -160 : 160},-420`} fill="none" stroke={INK} strokeWidth={24} />
          <path d={`M60,0 Q${k ? -140 : 140},-200 ${k ? -160 : 160},-420`} fill="none" stroke="#ff9a5a" strokeWidth={13} />
          <Ojitos x={0} y={30} sep={22} r={14} tipo="feliz" piel="#ff9a5a" />
        </g>
      ))}
      {gotas > 0 && Array.from({ length: 6 }).map((_, i) => {
        const p = ((f / 70 + i / 6) % 1);
        const gx = [220, 540, 860][i % 3] + 50 + Math.sin(f / 9 + i) * 14;
        return <GotaSudor key={i} x={gx} y={890 - p * 300} s={0.75} o={gotas * Math.min(1, (1 - p) * 3)} ojos={i % 2 ? 'feliz' : 'normal'} />;
      })}
      {children}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Tu sudor no huele: el olor lo fabrica una bacteria.
  const f = useCurrentFrame();
  const bac = pop(f, 50, 9, 160);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 45, 117], [540, 540, 640])} cy={ip(f, [0, 45, 117], [1060, 1060, 1000])} s={ip(f, [0, 45, 117], [2.3, 2.0, 1.45])}>
        <Gimnasio>
          <ValeBrazo y={1260} arriba={ip(f, [30, 50], [0, 1])} cabeza={{ boca: f < 45 ? 'o' : 'ondulada', cejas: f < 45 ? 'arriba' : 'preocupado', mira: f < 45 ? [0, 0] : [1, -0.6], sudor: 1 }} />
          <Gota x={470 + Math.sin(f / 5) * 3} y={960 + (f * 2) % 60} s={0.9} />
          <g transform={`translate(720,1060) scale(${bac})`}>
            <Bacteria x={0} y={0} s={0.55} c={HOMINIS} ojos="feliz" boca="grande" baila={0.5} />
          </g>
          {f > 65 && <Gas x={820} y={900} s={0.45 * ip(f, [65, 85], [0, 1])} cara={false} />}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que basta una sola enzima para apestar.
  const f = useCurrentFrame();
  const abre = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={ip(f, [0, 123], [1040, 1000])} s={ip(f, [0, 123], [1.0, 1.15])}>
        <circle cx={540} cy={1050} r={330} fill="#fff6a0" opacity={0.12 + 0.05 * Math.sin(f / 6)} />
        <path d={`M300,520 L780,520 L900,1500 L180,1500 Z`} fill="#fff6a0" opacity={0.06} />
        <Tijeras x={540} y={1050} s={1.3 * pop(f, 5)} r={-20 + Math.sin(f / 10) * 6} abre={abre} c="#ff5aa0" cara />
        <Cifra x={540} y={1600} texto="1" s={0.9 * pop(f, 30)} />
        {f > 60 && <Gas x={840} y={760} s={0.5 * ip(f, [60, 80], [0, 1])} cara={false} />}
        {f > 70 && <Gas x={240} y={800} s={0.4 * ip(f, [70, 90], [0, 1])} cara={false} />}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // En la axila tienes glándulas especiales que sueltan un sudor más espeso, sin olor.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 80, 163], [1300, 1250, 920])} s={ip(f, [0, 80, 163], [1.5, 1.4, 1.1])}>
        <PielCorte gotas={ip(f, [70, 100], [0, 1])} />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Ahí viven bacterias que se lo comen. Casi todas son inofensivas.
  const f = useCurrentFrame();
  const come = (i: number) => ip(f, [20 + i * 8, 50 + i * 8], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 128], [900, 940])} s={ip(f, [0, 64, 128], [1.25, 1.3, 1.1])}>
        <PielCorte gotas={0}>
          {[[200, 760, '#7ed957'], [420, 700, '#6ad0c0'], [660, 760, '#a8e06a'], [880, 700, '#ffb0d0']].map(([x, y, c], i) => (
            <g key={i}>
              <GotaSudor x={(x as number) + 90 - come(i) * 80} y={y as number} s={0.6 * (1 - come(i))} o={1 - come(i)} />
              <Bacteria x={x as number} y={y as number} s={0.55 * pop(f, i * 5)} c={c as string} ojos={f > 64 ? 'feliz' : 'normal'} boca={come(i) > 0.3 && come(i) < 0.9 ? 'o' : 'sonrisa'}
                baila={f > 64 ? 0.4 : 0.1} seed={i} flor={f > 70 && i % 2 === 0} />
            </g>
          ))}
        </PielCorte>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Pero una, llamada Staphylococcus hominis, tiene una enzima
  const f = useCurrentFrame();
  const foco = ip(f, [0, 20], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 60, 127], [1.0, 1.35, 1.45])}>
        {[[200, 860, '#7ed957'], [880, 860, '#6ad0c0'], [260, 1250, '#a8e06a'], [820, 1250, '#ffb0d0']].map(([x, y, c], i) => (
          <Bacteria key={i} x={x as number} y={y as number} s={0.55} c={mix(c as string, '#2a2030', foco * 0.6)} ojos="susto" boca="o" seed={i} />
        ))}
        <path d="M400,-200 L680,-200 L800,1300 L280,1300 Z" fill="#fff6a0" opacity={0.14 * foco} />
        <ellipse cx={540} cy={1260} rx={260} ry={50} fill="#fff6a0" opacity={0.25 * foco} />
        <g transform={`translate(${540 + shake(f, 2)[0]},1060)`}>
          <Bacteria x={0} y={0} s={1.2 * pop(f, 0, 8)} c={HOMINIS} ojos="enojo" boca="sonrisa" baila={0.15} />
          {f > 85 && <Tijeras x={170} y={-60} s={0.6 * pop(f, 85)} r={-30} abre={0.5 + 0.5 * Math.sin(f / 3)} c="#ff5aa0" />}
        </g>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // que corta esas moléculas y libera tioalcoholes.
  const f = useCurrentFrame();
  const corte = ip(f, [50, 62], [0, 1]);
  const cierra = f > 40 && f < 60 ? (f - 40) / 20 : f >= 60 ? 0.1 : 1;
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1000} s={ip(f, [0, 50, 102], [1.1, 1.35, 1.2])}>
        <g transform={`translate(${shake(f, corte > 0 && corte < 1 ? 6 : 0)[0]},0)`}>
          <Precursor x={460} y={1050} s={1.2} corte={corte} />
        </g>
        <Tijeras x={ip(f, [0, 40], [900, 700])} y={ip(f, [0, 40], [800, 990])} s={0.9} r={-60} abre={1 - cierra} c="#ff5aa0" />
        <Bacteria x={200} y={1400} s={0.7} c={HOMINIS} ojos={corte > 0.5 ? 'feliz' : 'normal'} boca="grande" baila={corte} />
        {f > 64 && <Gas x={720 + (f - 64) * 1.2} y={760 - (f - 64) * 2} s={0.55 * ip(f, [64, 80], [0, 1])} cara />}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Son gases que huelen a cebolla y azufre,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1020} s={ip(f, [0, 80], [1.25, 1.05])}>
        <Gas x={540} y={1050} s={1.6 * pop(f, 0)} cara c="#c8d84a" />
        <Cebolla x={ip(f, [20, 40], [-200, 240])} y={1450} s={0.95} />
        <g transform={`translate(${ip(f, [40, 60], [1300, 840])},1450) scale(${0.9})`}>
          {/* azufre: cristal amarillo con carita */}
          <path d="M0,-120 L100,-40 L80,90 L-80,90 L-100,-40 Z" fill="#ffd23f" {...P} />
          <path d="M0,-120 L0,90 M-100,-40 L100,-40" stroke="#e0a800" strokeWidth={6} />
          <Ojitos y={0} sep={30} r={16} tipo="enojo" piel="#ffd23f" />
          <Boquita y={50} tipo="plana" w={20} />
        </g>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // y tu nariz los detecta en cantidades diminutas.
  const f = useCurrentFrame();
  const llega = ip(f, [0, 55], [0, 1]);
  const huele = f > 58;
  const [sx, sy] = shake(f, huele ? 5 : 0);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 103], [1080, 1050]) + sy} s={ip(f, [0, 55, 70, 103], [2.6, 2.6, 2.2, 2.1])}>
        <g transform="translate(540,1050)">
          <CabezaPersona r={VALE} boca={huele ? 'ondulada' : 'sonrisa'} cejas={huele ? 'enojo' : 'normal'} mira={huele ? [0, 0.6] : [0.6, 0.3]} sudor={huele ? 1 : 0} />
        </g>
        {/* partícula diminuta que entra a la nariz */}
        {llega < 1 && <g transform={`translate(${ip(f, [0, 55], [760, 548])},${ip(f, [0, 55], [1220, 1080])}) scale(0.14)`}><Gas x={0} y={0} cara c="#c8d84a" /></g>}
        {huele && [0, 1, 2].map((k) => <path key={k} d={`M${700 + k * 40},${1000 - k * 30} l${30 + k * 10},-40`} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" opacity={pop(f, 58 + k * 3)} />)}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Investigadores de la Universidad de York lo comprobaron:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 95], [460, 560])} cy={ip(f, [0, 95], [1020, 1000])} s={ip(f, [0, 95], [1.15, 1.25])}>
        <Laboratorio>
          <Persona r={LUPE} x={420} y={1240} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.4] }}
            brazoD={{ e: [250, 120], m: [330, 120], mano: 'abierta' }} />
          <Microscopio x={800} y={1080} s={0.9} />
          {/* placa de Petri con bacteria verde */}
          <ellipse cx={780} cy={1395} rx={130} ry={30} fill="#dff4ff" {...P} strokeWidth={5} />
          <Bacteria x={780} y={1370} s={0.3} c="#7ed957" ojos="normal" boca="sonrisa" baila={0.3} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // le dieron esa enzima a bacterias que no olían,
  const f = useCurrentFrame();
  const entrega = ip(f, [20, 60], [0, 1]);
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1060} s={ip(f, [0, 90], [1.4, 1.55])}>
        <ellipse cx={540} cy={1250} rx={420} ry={90} fill="#dff4ff" {...P} />
        <ellipse cx={540} cy={1240} rx={380} ry={70} fill="#eafaf0" />
        {[[380, 1150], [540, 1110], [700, 1150]].map(([x, y], i) => (
          <Bacteria key={i} x={x} y={y} s={0.6} c="#7ed957" ojos={entrega > 0.8 && i === 1 ? 'susto' : 'feliz'} boca="sonrisa" flor={i !== 1} seed={i} baila={0.2} />
        ))}
        <Tijeras x={lin(entrega, [0, 1], [1000, 620])} y={lin(entrega, [0, 1], [700, 1010])} s={0.55} r={-50} abre={0.3} c="#ff5aa0" />
        {/* mano de la doctora entregando */}
        <g transform={`translate(${lin(entrega, [0, 1], [1100, 720])},${lin(entrega, [0, 1], [640, 960])})`}>
          <rect x={0} y={-30} width={300} height={60} rx={30} fill="#f4f6f8" {...P} transform="rotate(-35)" />
          <circle cx={0} cy={0} r={40} fill={LUPE.piel} {...P} />
        </g>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // y empezaron a apestar.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1020} s={ip(f, [0, 51], [1.2, 1.05])}>
        <Laboratorio>
          <Persona r={LUPE} x={540} y={1260} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.5], sudor: 1 }}
            brazoD={{ e: [180, 60], m: [30, -150], mano: 'puño' }} brazoI={{ e: [-230, 180], m: [-150, 300] }} />
          <ellipse cx={540} cy={1395} rx={130} ry={30} fill="#dff4ff" {...P} strokeWidth={5} />
          <Bacteria x={540} y={1370} s={0.3} c="#7ed957" ojos="feliz" boca="grande" baila={0.5} />
        </Laboratorio>
        {[[300, 900], [780, 860], [540, 700]].map(([x, y], i) => <Gas key={i} x={x} y={y - f * 0.8} s={0.55 * pop(f, i * 6)} cara={i === 2} />)}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que no eres tú: es tu compañera de cuarto en la axila.
  const f = useCurrentFrame();
  const camara = f > 40;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 60, 161], [540, 600, 620])} cy={ip(f, [0, 60, 161], [1020, 980, 960])} s={ip(f, [0, 60, 161], [1.15, 1.45, 1.55])}>
        <Gimnasio>
          <ValeBrazo y={1260} arriba={1} cabeza={{ boca: camara ? 'culpable' : 'sonrisa', cejas: camara ? 'picaro' : 'arriba', mira: camara ? [0, 0] : [1, -0.6], ojoGuino: f > 120 }} />
          <g transform="translate(715,1050)">
            <Bacteria x={0} y={0} s={0.5 * pop(f, 15)} c={HOMINIS} ojos="feliz" boca="grande" baila={0.4} gorro />
          </g>
          {/* manita de la bacteria que saluda */}
          {f > 30 && <path d={`M760,1030 l${40 + Math.sin(f / 3) * 10},-50`} stroke={INK} strokeWidth={16} strokeLinecap="round" />}
          {f > 30 && <path d={`M760,1030 l${40 + Math.sin(f / 3) * 10},-50`} stroke={HOMINIS} strokeWidth={8} strokeLinecap="round" />}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [117, P2, 'destello'], [240, P3, 'zoom'], [403, P4, 'fundido'], [531, P5, 'iris'], [658, P6, 'barrido'],
  [760, P7, 'zoom'], [840, P8, 'barrido'], [943, P9, 'empuje'], [1038, P10, 'zoom'], [1128, P11, 'destello'], [1179, P12, 'barrido'],
];
const CLAVES = ['bacteria', 'enzima', 'glándulas', 'espeso', 'inofensivas', 'hominis', 'tioalcoholes', 'cebolla', 'diminutas', 'York', 'apestar', 'compañera'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
