/**
 * Tu sangre cambia de química según el día de tu ciclo (2026-12-12) — 41,9 s + remate
 * Protagonista: Sofi. Secundaria: la Dra. Lupe; cameo de un robot del laboratorio y de otras mujeres del reparto.
 * Estudio: Universidad de Aarhus (Nature Medicine, 2026): ~3 000 proteínas, 2 760 mujeres, 198 varían con el ciclo, 75 predicen la fase.
 * Pedido del 12-dic: más detalle por plano (fondos con utilería, personajes secundarios, cifras, partículas).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Mensajero } from '../../lib/Cuerpo';
import { Cifra, Hormona } from '../../lib/Utileria';
import { TejidoCuerpo, Consultorio, Sala } from '../../lib/Invierno';
import { Laboratorio, Cocina, TuboSangre, Microscopio } from '../../lib/Lugares';
import { Lab3D, Robot, Lupa } from '../../lib/Escenas2';
import { Utero } from '../../lib/Intimo';
import { RuedaCiclo, Proteina, BolaCristal, RelojChecador, FilaMujeres, FASES } from '../../lib/Mujeres';
import tiempos from './tiempos.json';

export const TOTAL = 1312;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
const SOFI_CASA: Rasgos = { ...SOFI, ropa: 'sudadera', color: '#f59ac0', colorS: '#d87aa0', manga: 'larga' };
const LUPE_MAGA: Rasgos = { ...LUPE, color: '#6a4ab0', colorS: '#523a90', color2: '#ffd23f' };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };

/** Hoja de análisis: renglones con barritas; `sello` = sello rojo sin texto */
const Hoja: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={10} fill="#fffdf4" {...P} />
    <rect x={-150} y={-200} width={300} height={50} rx={10} fill="#3fb8a8" {...P} strokeWidth={4} />
    {Array.from({ length: 8 }).map((_, k) => (
      <g key={k}>
        <line x1={-120} y1={-120 + k * 38} x2={-20} y2={-120 + k * 38} stroke="#b8c0d0" strokeWidth={8} strokeLinecap="round" />
        <rect x={0} y={-130 + k * 38} width={40 + rnd(k) * 80} height={18} rx={6} fill={rnd(k + 3) > 0.7 ? '#ff6a6a' : '#7ed957'} />
      </g>
    ))}
  </g>
);

/** Ola de plasma (relleno) */
const Ola: React.FC<{ y: number; amp: number; c: string; fase?: number }> = ({ y, amp, c, fase = 0 }) => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: 14 }).map((_, i) => `L${-300 + i * 130},${y + Math.sin(f / 12 + i * 0.7 + fase) * amp}`).join(' ');
  return <path d={`M-300,2400 ${pts} L1500,2400 Z`} fill={c} {...P} />;
};

// =============== planos ===============
const P1: React.FC = () => { // Tu sangre cambia de química según el día de tu ciclo.
  const f = useCurrentFrame();
  const dia = lin(f, [0, 98], [3, 20]);
  const fase = dia < 5 ? 0 : dia < 13 ? 1 : dia < 16 ? 2 : 3;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 98], [520, 560])} cy={ip(f, [0, 25, 98], [980, 1060, 1040])} s={ip(f, [0, 25, 98], [1.7, 1.15, 1.22])}>
        <Cocina barraY={1420}>
          <RuedaCiclo x={790} y={760} s={0.62} dia={dia} ojos="feliz" />
          <Persona r={SOFI_CASA} x={360} y={1360} s={0.9} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.6] }}
            brazoI={abajoI} brazoD={{ e: [220, 120], m: [130, 30], mano: 'abierta' }} />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = f / 20 + (i * Math.PI * 2) / 5;
            return <Proteina key={i} x={360 + Math.cos(a) * 300} y={1080 + Math.sin(a) * 120} s={0.6 * pop(f, 10 + i * 5)} c="#ffb0c0" gorro={FASES[(fase + i) % 4]} seed={i} />;
          })}
          <TuboSangre x={720} y={1400} s={0.8} nivel={0.7} tapa="#f59ac0" />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y lo raro es que casi nadie lo toma en cuenta al leer tus análisis.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 128], [480, 580])} cy={1060} s={ip(f, [0, 128], [1.05, 1.15])}>
        <Laboratorio>
          <Robot x={360} y={1300} s={1.0} ojos="escanea" brazo={Math.sin(f / 10)} libreta />
          <Hoja x={640} y={1050} s={0.7} r={8} />
          <g transform="translate(860,820)">
            <RuedaCiclo x={0} y={0} s={0.35} dia={lin(f, [0, 128], [0, 28])} ojos={f > 60 ? 'susto' : 'normal'} />
          </g>
          <Microscopio x={900} y={1400} s={0.9} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un equipo de la Universidad de Aarhus revisó casi tres mil proteínas
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [15, 95], [0, 3000]));
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 125], [1100, 1040])} s={ip(f, [0, 125], [1.0, 1.1])}>
        <Lab3D piso={1480}>
          <Persona r={LUPE} x={300} y={1360} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.5] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [300, -120], mano: 'señala', rot: 30 }} />
          {Array.from({ length: 12 }).map((_, i) => (
            <Proteina key={i} x={560 + (i % 4) * 140} y={880 + Math.floor(i / 4) * 170} s={0.52 * pop(f, 10 + i * 4)} c={['#ffb0c0', '#ffd8a0', '#c8e0ff', '#d8c8ff'][i % 4]} gorro={FASES[i % 4]} seed={i} ojos={i % 3 ? 'feliz' : 'normal'} />
          ))}
        </Lab3D>
      </Cam>
      {f > 12 && <Cifra x={540} y={700} texto={n.toLocaleString('en-US').replace(',', ' ')} s={0.6 * pop(f, 12)} />}
    </Stage>
  );
};

const P4: React.FC = () => { // en la sangre de dos mil setecientas sesenta mujeres.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [25, 90], [0, 2760]));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 111], [1.15, 1.0])}>
        <Laboratorio mesa={false}>
          {/* gradilla con tubos */}
          <rect x={120} y={1430} width={840} height={60} rx={10} fill="#8a6a4a" {...P} />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} opacity={pop(f, i * 3)}><TuboSangre x={160 + i * 70} y={1420} s={0.55} nivel={0.5 + rnd(i) * 0.3} tapa={FASES[i % 4]} /></g>
          ))}
          <FilaMujeres x0={160} y={1180} dx={190} s={0.48} f0={6} mira={[0, -0.6]} />
        </Laboratorio>
      </Cam>
      {f > 22 && <Cifra x={540} y={700} texto={n.toLocaleString('en-US').replace(',', ' ')} s={0.6 * pop(f, 22)} />}
    </Stage>
  );
};

const P5: React.FC = () => { // Ciento noventa y ocho subían y bajaban siguiendo el ciclo, como una marea.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 141], [1.05, 1.0])}>
        <TejidoCuerpo tono={0.6}>
          <Ola y={1250} amp={70} c="#a8303a" />
          {Array.from({ length: 7 }).map((_, i) => {
            const x = 60 + i * 160;
            const y = 1190 + Math.sin(f / 12 + i * 0.7) * 70;
            return <Proteina key={i} x={x} y={y} s={0.6} c={['#ffb0c0', '#ffd8a0', '#c8e0ff'][i % 3]} gorro={FASES[i % 4]} seed={i} ojos="feliz" boca="grande" rot={Math.cos(f / 12 + i * 0.7) * 20} />;
          })}
          <Ola y={1420} amp={50} c="#c8404a" fase={1.5} />
          <RuedaCiclo x={860} y={820} s={0.35} dia={(f / 5) % 28} ojos="feliz" />
        </TejidoCuerpo>
      </Cam>
      {f > 4 && <Cifra x={420} y={720} texto="198" s={0.65 * pop(f, 4)} />}
    </Stage>
  );
};

const P6: React.FC = () => { // No son solo hormonas:
  const f = useCurrentFrame();
  const aparta = ip(f, [15, 40], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 42], [1.3, 1.2])}>
        <TejidoCuerpo tono={0.3}>
          <Hormona x={540 - aparta * 260} y={1100} s={0.95} c="#ff7ab0" acc="corona" ojos="feliz" boca="grande" baila={0.3} />
          <Hormona x={540 + aparta * 260} y={1140} s={0.85} c="#8a7ae0" acc="moño" ojos="feliz" boca="sonrisa" baila={0.3} seed={2} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // también hay mensajeros del sistema inmune y factores de crecimiento.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 117], [460, 620])} cy={1100} s={ip(f, [0, 117], [1.1, 1.05])}>
        <TejidoCuerpo tono={0.2} frio={0.2}>
          <Hormona x={120} y={1400} s={0.5} c="#ff7ab0" acc="corona" />
          <Hormona x={960} y={1420} s={0.45} c="#8a7ae0" acc="moño" seed={2} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${300 + i * 140 + lin(f, [0, 117], [0, 60])},${1050 + (i % 2) * 70}) scale(${1.2 * pop(f, 4 + i * 5)})`}>
              <Mensajero color="#7ed957" />
            </g>
          ))}
          {/* factores de crecimiento: brotes con ojitos */}
          {[0, 1].map((i) => {
            const g = pop(f, 60 + i * 10);
            return (
              <g key={'b' + i} transform={`translate(${780 + i * 150},${1300})`}>
                <path d={`M0,0 L0,${-140 * g}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
                <path d={`M0,0 L0,${-140 * g}`} stroke="#5fae3a" strokeWidth={9} strokeLinecap="round" />
                <ellipse cx={-36} cy={-130 * g} rx={40 * g} ry={20 * g} fill="#7ed957" {...P} strokeWidth={4} transform={`rotate(-30,-36,${-130 * g})`} />
                <ellipse cx={36} cy={-150 * g} rx={40 * g} ry={20 * g} fill="#7ed957" {...P} strokeWidth={4} transform={`rotate(30,36,${-150 * g})`} />
                <circle cx={0} cy={0} r={36} fill="#a8e06a" {...P} strokeWidth={5} />
                <Ojitos y={-4} sep={12} r={8} tipo="feliz" piel="#a8e06a" />
              </g>
            );
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Varias se relacionan con la endometriosis y los miomas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 98], [1080, 1040])} s={ip(f, [0, 98], [1.0, 1.15])}>
        <TejidoCuerpo tono={0.4}>
          <Utero x={540} y={1120} s={1.0} capa={0.6} ojos="normal" boca="o" />
          {[[400, 1000], [690, 1180], [620, 960]].map(([mx, my], i) => (
            <g key={i} opacity={pop(f, 40 + i * 8)}>
              <circle cx={mx} cy={my} r={26 * pop(f, 40 + i * 8)} fill="#d0607a" {...P} strokeWidth={4} />
            </g>
          ))}
          <Lupa x={lin(f, [0, 98], [300, 760])} y={1300 + Math.sin(f / 8) * 20} s={0.9} />
          {[0, 1].map((i) => <Proteina key={'p' + i} x={180 + i * 720} y={1450} s={0.38} gorro={FASES[i + 1]} ojos="normal" boca="o" seed={i} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Con setenta y cinco de ellas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 46], [1.2, 1.1])}>
        <Lab3D piso={1480}>
          {Array.from({ length: 10 }).map((_, i) => (
            <Proteina key={i} x={150 + (i % 5) * 190} y={1050 + Math.floor(i / 5) * 220} s={0.55 * pop(f, i * 2)} gorro={FASES[i % 4]} seed={i} ojos="feliz" />
          ))}
        </Lab3D>
      </Cam>
      <Cifra x={540} y={760} texto="75" s={0.8 * pop(f, 2)} />
    </Stage>
  );
};

const P10: React.FC = () => { // los científicos podían adivinar en qué fase del ciclo estaba cada mujer.
  const f = useCurrentFrame();
  const dia = (f / 4) % 28;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 140], [540, 600])} cy={ip(f, [0, 140], [1100, 1040])} s={ip(f, [0, 140], [1.0, 1.15])}>
        <Sala piso={1540}>
          <rect x={160} y={1250} width={760} height={50} rx={10} fill="#6a3a6a" {...P} />
          <rect x={200} y={1300} width={680} height={260} fill="#8a4a8a" {...P} />
          {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={240 + i * 85} cy={1430} r={14} fill="#ffd23f" opacity={0.7} />)}
          <Persona r={LUPE_MAGA} x={780} y={1230} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0.4] }}
            brazoI={{ e: [-220, 80], m: [-300, 20], mano: 'abierta' }} brazoD={abajoD} />
          <BolaCristal x={430} y={1100} s={0.9}>
            <RuedaCiclo x={0} y={-20} s={0.45} dia={dia} cara={false} />
          </BolaCristal>
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Por eso, si te sacan sangre, anota qué día de tu ciclo es.
  const f = useCurrentFrame();
  const escribe = f > 50;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 120], [500, 580])} cy={1060} s={ip(f, [0, 120], [1.05, 1.18])}>
        <Consultorio piso={1520}>
          <Persona r={SOFI} x={330} y={1340} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: escribe ? [0.5, 1] : [1, 0] }}
            brazoI={abajoI} brazoD={escribe ? { e: [200, 160], m: [140, 80], mano: 'puño' } : { e: [230, 120], m: [380, 140], mano: 'abierta' }} />
          {escribe && <g transform={`translate(${330 + 140 * 0.85},${1340 + 80 * 0.85 - 50}) rotate(-10)`}>
            <rect x={-60} y={-80} width={120} height={150} rx={8} fill="#fffdf4" {...P} strokeWidth={4} />
            <RuedaCiclo x={0} y={-10} s={0.18} dia={14} cara={false} />
            <path d={`M30,60 L${70 + Math.sin(f / 2) * 6},10`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </g>}
          <Persona r={LUPE} x={800} y={1340} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.3] }}
            brazoI={{ e: [-220, 120], m: [-280, 60], mano: 'abierta' }} brazoD={abajoD} />
          <TuboSangre x={800 - 280 * 0.85} y={1340 + 60 * 0.85 - 40} s={0.7} nivel={0.6} tapa="#f59ac0" />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Tu cuerpo no está loco:
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f < 25 ? 4 : 0);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={1040 + sy} s={ip(f, [0, 46], [1.25, 1.35])}>
        <Sala piso={1540}>
          <Persona r={SOFI_CASA} x={540} y={1340} s={0.9} cabeza={{ boca: f > 25 ? 'sonrisa' : 'ondulada', cejas: f > 25 ? 'normal' : 'preocupado', mira: [0, 0] }}
            brazoI={abajoI} brazoD={abajoD} />
          {[0, 1, 2, 3].map((i) => {
            const a = f / 6 + i * 1.6;
            return <Hormona key={i} x={540 + Math.cos(a) * 360} y={(Math.sin(a) < 0 ? 1180 : 1260) + Math.sin(a) * 120} s={0.4} c={FASES[i]} acc={i % 2 ? 'moño' : 'corona'} baila={0.5} seed={i} />;
          })}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // solo trabaja por turnos.
  const f = useCurrentFrame();
  const golpe = (f % 24) / 24 < 0.25 ? 1 : 0;
  const guino = f > 55;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 55, 100], [600, 480, 470])} cy={ip(f, [0, 55, 100], [1060, 1000, 990])} s={ip(f, [0, 55, 100], [1.0, 1.3, 1.36])}>
        <Sala piso={1540}>
          <RelojChecador x={760} y={1180} s={0.75} golpe={golpe} />
          {[0, 1, 2].map((i) => <Proteina key={i} x={ip(f, [0, 60], [1200, 700]) + i * 120} y={1420} s={0.35} gorro={FASES[i]} seed={i} ojos="feliz" />)}
          <Persona r={SOFI_CASA} x={380} y={1340} s={0.9} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [98, P2, 'barrido'], [226, P3, 'iris'], [351, P4, 'empuje'], [462, P5, 'zoom'], [603, P6, 'destello'], [645, P7, 'barrido'],
  [762, P8, 'zoom'], [860, P9, 'destello'], [906, P10, 'iris'], [1046, P11, 'barrido'], [1166, P12, 'fundido'], [1212, P13, 'destello'],
];
const CLAVES = ['química', 'análisis', 'proteínas', 'mujeres', 'marea', 'hormonas', 'inmune', 'endometriosis', 'setenta', 'adivinar', 'anota', 'loco', 'turnos'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
