/**
 * La menopausia no llega poco a poco: llega de golpe (2026-12-12) — 45,4 s + remate
 * Protagonista: Doña Rosa. Secundarios: la Dra. Lupe y Don Chema.
 * Estudio: Instituto Weizmann (Nature Medicine, oct-2026): >300 millones de análisis de >1 millón de mujeres; 52 de 90 cambian
 * de golpe en la última regla; AMH y estradiol bajan ~15 y ~12 años antes; sin escalón en hombres; con terapia hormonal, saltos menores.
 * Metáfora central: la escalera con un escalón gigante. Pedido del 12-dic: más detalle por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra, Hormona } from '../../lib/Utileria';
import { TejidoCuerpo, Consultorio, Sala } from '../../lib/Invierno';
import { TuboSangre, CalendarioPared } from '../../lib/Lugares';
import { Lab3D, Aula, Parque, Grasita, Lupa } from '../../lib/Escenas2';
import { Pastilla } from '../../lib/Intimo';
import { Escalera, FilaMujeres, Higado, Rinon, Hueso, FASES } from '../../lib/Mujeres';
import tiempos from './tiempos.json';

export const TOTAL = 1417;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ROSA = REPARTO.abuela, LUPE = REPARTO.doctora, CHEMA = REPARTO.abuelo;
const ROSA_PASEO: Rasgos = { ...ROSA, ropa: 'sueter', color: '#e8607a', colorS: '#c84860', color2: '#f4ecd8', extras: ['perlas'] };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const PIE = 400; // distancia de hombros a pies en escala 1

/** Abanico que se agita en la mano */
const Abanico: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${-30 + Math.sin(f / 2) * 25}) scale(${s})`}>
      <path d="M0,0 L-110,-120 A160,160 0 0 1 110,-120 Z" fill="#ff7ab0" {...P} />
      {[-80, -40, 0, 40, 80].map((dx) => <line key={dx} x1={0} y1={0} x2={dx} y2={-150} stroke="#c8406a" strokeWidth={4} />)}
      <circle r={10} fill={INK} />
    </g>
  );
};

/** Marco de foto con un recuerdo (contenido) */
const Marco: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-110} y={-130} width={220} height={260} rx={8} fill="#c8963a" {...P} />
    <rect x={-86} y={-106} width={172} height={212} fill="#cfe8f8" {...P} strokeWidth={4} />
    <g>{children}</g>
  </g>
);

/** Hoja grande de calendario: cuadritos; el día `ultimo` lleva gotita roja y banderita a cuadros */
const HojaCalendario: React.FC<{ x: number; y: number; s?: number; marca?: number }> = ({ x, y, s = 1, marca = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-330} width={600} height={660} rx={20} fill="#f4f1ea" {...P} />
      <rect x={-300} y={-330} width={600} height={110} rx={20} fill="#e8607a" {...P} />
      {[-200, 200].map((cx) => <rect key={cx} x={cx - 14} y={-370} width={28} height={80} rx={10} fill="#8a90a8" {...P} strokeWidth={4} />)}
      {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 7 }).map((_, c) => {
        const i = r * 7 + c;
        return <rect key={i} x={-270 + c * 78} y={-195 + r * 98} width={66} height={84} rx={8} fill={i < 17 ? '#e8e4dc' : '#fff'} stroke={INK} strokeWidth={3} />;
      }))}
      {/* día 17: la última regla */}
      <g transform="translate(-270,-195)" opacity={marca}>
        <g transform={`translate(${3 * 78 + 33},${2 * 98 + 46}) scale(${0.6 + 0.4 * marca})`}>
          <path d="M0,-30 C20,-6 26,8 26,18 A26,26 0 0 1 -26,18 C-26,8 -20,-6 0,-30 Z" fill="#e8303a" {...P} strokeWidth={4} />
          <circle r={58} fill="none" stroke="#e8303a" strokeWidth={8} strokeDasharray={`${364 * marca} 400`} />
        </g>
        <g transform={`translate(${3 * 78 + 70},${2 * 98 - 30}) rotate(${Math.sin(f / 5) * 6})`}>
          <line x1={0} y1={0} x2={0} y2={90} stroke={INK} strokeWidth={8} />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={r + '-' + c} x={c * 16} y={r * 14} width={16} height={14} fill={(r + c) % 2 ? '#fff' : INK} />))}
        </g>
      </g>
    </g>
  );
};

/** Pastel de cumpleaños con velitas */
const Pastel: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={0} cy={80} rx={190} ry={30} fill="#c8ccd8" {...P} strokeWidth={5} />
      <rect x={-150} y={-40} width={300} height={120} rx={20} fill="#ffb0c0" {...P} />
      <path d="M-150,-10 Q-120,20 -90,-10 Q-60,20 -30,-10 Q0,20 30,-10 Q60,20 90,-10 Q120,20 150,-10" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      {[-90, -30, 30, 90].map((cx, i) => (
        <g key={cx}>
          <rect x={cx - 8} y={-110} width={16} height={70} fill={FASES[i]} {...P} strokeWidth={3} />
          <path d={`M${cx},${-150 + Math.sin(f / 3 + i) * 3} C${cx + 12},-130 ${cx + 10},-115 ${cx},-112 C${cx - 10},-115 ${cx - 12},-130 ${cx},${-150 + Math.sin(f / 3 + i) * 3} Z`} fill="#ffb03a" stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/** Cojín para amortiguar */
const Cojin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,-30 Q-130,-60 -90,-60 L90,-60 Q130,-60 120,-30 L120,30 Q130,60 90,60 L-90,60 Q-130,60 -120,30 Z" fill="#8a7ae0" {...P} />
    {[-60, 0, 60].map((dx) => <circle key={dx} cx={dx} cy={0} r={8} fill="#6a5ac0" />)}
  </g>
);

/** Periódico en las manos (Don Chema) */
const Periodico: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-6)`}>
    <rect x={-120} y={-80} width={240} height={160} rx={6} fill="#f4f1ea" {...P} />
    <line x1={0} y1={-80} x2={0} y2={80} stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3].map((k) => <g key={k}><line x1={-100} y1={-50 + k * 30} x2={-20} y2={-50 + k * 30} stroke="#a8b0c0" strokeWidth={8} /><line x1={20} y1={-50 + k * 30} x2={100} y2={-50 + k * 30} stroke="#a8b0c0" strokeWidth={8} /></g>)}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // La menopausia no llega poco a poco:
  const f = useCurrentFrame();
  const x = ip(f, [0, 82], [300, 520]);
  const yEsc = 1350 + Math.floor((x - (-200)) / 200) * 18;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={x + 60} cy={ip(f, [0, 25, 82], [1000, 1080, 1100])} s={ip(f, [0, 25, 82], [1.6, 1.15, 1.2])}>
        <Parque camino={1600}>
          <Escalera x0={-200} y0={1350} n={10} w={200} h={18} c="#d8a878" />
          <Persona r={ROSA_PASEO} x={x} y={yEsc - PIE * 0.75 + Math.abs(Math.sin(f / 5)) * -8} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.3] }}
            brazoI={{ e: [-220, 220], m: [-170, 380 + Math.sin(f / 5) * 20] }} brazoD={{ e: [220, 220], m: [170, 380 - Math.sin(f / 5) * 20] }} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // llega de golpe.
  const f = useCurrentFrame();
  const cae = ip(f, [4, 16], [0, 1]);
  const [sx, sy] = shake(f, f > 15 && f < 30 ? 10 : 0);
  const yTop = 1100, yBot = 1100 + 40 + 360;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={560 + sx} cy={ip(f, [0, 48], [1100, 1220]) + sy} s={ip(f, [0, 48], [1.1, 1.2])}>
        <Parque camino={1700}>
          <Escalera x0={-200} y0={yTop} n={4} w={460} h={40} k={1} salto={10} c="#d8a878" />
          <Persona r={ROSA_PASEO} x={ip(f, [0, 16], [380, 640])} y={(cae < 1 ? yTop + (yBot - yTop) * cae * cae : yBot) - PIE * 0.75} s={0.75}
            cabeza={{ boca: cae > 0.5 ? 'o' : 'sonrisa', cejas: 'arriba', mira: [0, -0.5], sudor: cae }}
            brazoI={{ e: [-230, 60], m: [-300, -80], mano: 'abierta' }} brazoD={{ e: [230, 60], m: [300, -80], mano: 'abierta' }} />
          {f > 18 && <Abanico x={640 + 300 * 0.75} y={yBot - PIE * 0.75 - 80 * 0.75} s={0.6} />}
        </Parque>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo raro es que tu cuerpo empieza a prepararla quince años antes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 136], [460, 600])} cy={1060} s={ip(f, [0, 136], [1.05, 1.15])}>
        <Sala piso={1540}>
          <Marco x={640} y={760} s={0.8} r={-4}><Hormona x={0} y={10} s={0.5} c="#ff7ab0" acc="corona" /></Marco>
          <Marco x={900} y={800} s={0.8} r={5}><Hormona x={0} y={10} s={0.5} c="#8a7ae0" acc="moño" /></Marco>
          <CalendarioPared x={700} y={1150} s={0.7} cara mira={-0.6} hojas={lin(f, [30, 130], [0, 6])} />
          <Persona r={ROSA} x={330} y={1340} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.5] }}
            brazoI={abajoI} brazoD={{ e: [220, 60], m: [320, -60], mano: 'señala', rot: 40 }} />
        </Sala>
      </Cam>
      {f > 70 && <Cifra x={600} y={640} texto="15" s={0.8 * pop(f, 70)} />}
    </Stage>
  );
};

const P4: React.FC = () => { // Un equipo del Instituto Weizmann revisó más de trescientos millones de análisis
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 147], [1120, 1060])} s={ip(f, [0, 147], [1.0, 1.1])}>
        <Lab3D piso={1480}>
          {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 6 - r }).map((_, c) => {
            const i = r * 6 + c;
            return <g key={i} opacity={pop(f, 8 + i * 2)}><TuboSangre x={560 + c * 80 + r * 40} y={1440 - r * 150} s={0.6} nivel={0.4 + rnd(i) * 0.4} tapa={FASES[i % 4]} /></g>;
          }))}
          <Persona r={LUPE} x={260} y={1340} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.6] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [300, -120], mano: 'señala', rot: 30 }} />
        </Lab3D>
      </Cam>
      {f > 70 && <Cifra x={540} y={700} texto="300 000 000" s={0.38 * pop(f, 70)} />}
    </Stage>
  );
};

const P5: React.FC = () => { // de sangre de un millón de mujeres.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 58], [1.1, 0.95])}>
        <Sala piso={1600}>
          <FilaMujeres x0={60} y={1100} dx={160} s={0.38} f0={0} n={7} mira={[0, -0.5]} boca="o" />
          <FilaMujeres x0={140} y={1320} dx={160} s={0.42} f0={6} n={6} mira={[0, -0.5]} />
        </Sala>
      </Cam>
      {f > 14 && <Cifra x={540} y={700} texto="1 000 000" s={0.45 * pop(f, 14)} />}
    </Stage>
  );
};

const P6: React.FC = () => { // Primero, las hormonas de la fertilidad empiezan a bajar en silencio, años antes.
  const f = useCurrentFrame();
  const paso = (k: number) => Math.min(6, Math.floor(Math.max(0, f - k * 10) / 24));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 161], [420, 680])} cy={ip(f, [0, 161], [1150, 1300])} s={ip(f, [0, 161], [1.15, 1.1])}>
        <TejidoCuerpo tono={0.2}>
          <Escalera x0={-100} y0={1250} n={8} w={180} h={50} c="#b88ac8" />
          {[0, 1].map((k) => {
            const p = paso(k);
            const hx = -10 + p * 180 + k * 70 + Math.min(1, ((f - k * 10) % 24) / 24) * 0;
            const hy = 1250 + p * 50 - 150 - Math.abs(Math.sin(f / 4 + k)) * 14;
            return <Hormona key={k} x={hx} y={hy} s={0.95} c={k ? '#8a7ae0' : '#ff7ab0'} acc={k ? 'moño' : 'corona'} ojos="normal" boca="plana" brazos={[60, -60]} seed={k} />;
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Luego, justo en la última regla,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 67], [1.0, 1.15])}>
        <Sala piso={1600}>
          <HojaCalendario x={540} y={1060} s={1.0} marca={ip(f, [15, 45], [0, 1])} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // cincuenta y dos de noventa análisis dan un salto de escalón.
  const f = useCurrentFrame();
  const t = lin(f, [20, 100], [0, 1]);
  const linea = (k: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40; if (u > t) break;
      const x = 160 + u * 760;
      const y = 700 + k * 60 + (u > 0.55 ? 150 : 0) + Math.sin(i * 1.3 + k) * 4;
      pts.push(`${i ? 'L' : 'M'}${x},${y}`);
    }
    return pts.join(' ');
  };
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 123], [1040, 1000])} s={ip(f, [0, 123], [1.0, 1.12])}>
        <Aula piso={1560} pizarron={
          <g>
            <line x1={160} y1={620} x2={160} y2={960} stroke="#fff" strokeWidth={6} />
            <line x1={160} y1={960} x2={930} y2={960} stroke="#fff" strokeWidth={6} />
            <line x1={578} y1={620} x2={578} y2={960} stroke="#ff8a8a" strokeWidth={4} strokeDasharray="12 10" />
            {[0, 1, 2].map((k) => <path key={k} d={linea(k)} fill="none" stroke={FASES[k + 1]} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />)}
          </g>
        }>
          <Persona r={LUPE} x={820} y={1520} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.6, -0.8] }}
            brazoI={{ e: [-220, 40], m: [-200, -180], mano: 'señala', rot: -20 }} brazoD={abajoD} />
          <Persona r={ROSA} x={220} y={1540} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={abajoD} />
        </Aula>
      </Cam>
      {f > 50 && <Cifra x={540} y={600} texto="52 / 90" s={0.5 * pop(f, 50)} />}
    </Stage>
  );
};

const P9: React.FC = () => { // Cambian los huesos, el hígado, los riñones y las grasas de la sangre.
  const f = useCurrentFrame();
  const org = [
    { t: 14, el: (o: number) => <Hueso x={250} y={1000 + (1 - o) * 60} s={0.75 * o} r={-15} ojos="susto" boca="o" /> },
    { t: 40, el: (o: number) => <Higado x={780} y={980 + (1 - o) * 60} s={0.9 * o} ojos="susto" boca="o" /> },
    { t: 64, el: (o: number) => <Rinon x={300} y={1380 + (1 - o) * 60} s={0.9 * o} ojos="susto" boca="o" /> },
    { t: 91, el: (o: number) => <Grasita x={780} y={1380 + (1 - o) * 60} s={1.4 * o} ojos="susto" boca="o" /> },
  ];
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 133], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.5}>
          <Escalera x0={-200} y0={1150} n={4} w={420} h={30} k={1} salto={6} c="#b8606a" />
          {org.map((o, i) => <g key={i}>{o.el(pop(f, o.t))}</g>)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // En los hombres de la misma edad no aparece ese escalón.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={1.0}>
        <Parque camino={1650}>
          {/* izquierda: Rosa con su escalón */}
          <g>
            <Escalera x0={-200} y0={1150} n={3} w={260} h={30} k={1} salto={8} c="#d8a878" />
            <Persona r={ROSA_PASEO} x={250} y={1150 + 30 + 240 - PIE * 0.55} s={0.55} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [1, 0] }}
              brazoI={abajoI} brazoD={{ e: [220, 100], m: [330, 20], mano: 'señala', rot: 20 }} />
          </g>
          <rect x={530} y={300} width={20} height={2000} fill="#fff" {...P} strokeWidth={4} />
          {/* derecha: Chema en terreno plano */}
          <g>
            <rect x={550} y={1250} width={900} height={1200} fill="#9ac878" {...P} />
            <Persona r={CHEMA} x={ip(f, [0, 97], [720, 860])} y={1250 - PIE * 0.55} s={0.55} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.3, 0.8] }}
              brazoI={{ e: [-200, 140], m: [-100, 100] }} brazoD={{ e: [200, 140], m: [100, 100] }} />
            <Periodico x={ip(f, [0, 97], [720, 860])} y={1250 - PIE * 0.55 + 70} s={0.45} />
          </g>
        </Parque>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Y en las mujeres con terapia hormonal, el salto fue más pequeño, aunque eso aún falta confirmarlo.
  const f = useCurrentFrame();
  const duda = f > 125;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 169], [500, 580])} cy={1080} s={ip(f, [0, 169], [1.05, 1.15])}>
        <Consultorio piso={1560}>
          <Escalera x0={380} y0={1420} n={3} w={260} h={40} k={1} salto={2.2} c="#d8a878" />
          <Cojin x={380 + 260 * 1 + 130} y={1420 + 40 + 88 - 40} s={0.8 * pop(f, 50)} />
          <Persona r={ROSA} x={270} y={1360} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0.2] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={LUPE} x={820} y={1300} s={0.8} cabeza={{ boca: duda ? 'plana' : 'sonrisa', cejas: duda ? 'preocupado' : 'normal', mira: [-1, 0] }}
            brazoI={{ e: [-220, 60], m: [-300, -40], mano: 'abierta' }} brazoD={abajoD} />
          <Pastilla x={820 - 300 * 0.8} y={1300 - 40 * 0.8 - 60} s={0.45 * pop(f, 10)} r={-10} />
          {duda && <Lupa x={600 + Math.sin(f / 8) * 30} y={1050} s={0.9 * pop(f, 125)} />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que no es la edad:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 52], [1.2, 1.3])}>
        <Sala piso={1560}>
          <Pastel x={ip(f, [10, 40], [620, 900])} y={1200} s={0.8} r={ip(f, [10, 40], [0, 20])} />
          <Persona r={ROSA} x={380} y={1340} s={0.9} inclina={Math.sin(f / 4) * 6} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0, 0] }}
            brazoI={abajoI} brazoD={{ e: [220, 40], m: [200, -160], mano: 'señala', rot: Math.sin(f / 3) * 20 }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // es un cambio de etapa, y se puede acompañar.
  const f = useCurrentFrame();
  const guino = f > 60;
  const sube = ip(f, [0, 144], [0, 1]);
  return (
    <Stage colores={['#ff9a5a', '#3a1a30']} bokeh>
      <Cam cx={ip(f, [0, 60, 144], [560, 420, 420])} cy={ip(f, [0, 60, 144], [1060, 980, 970])} s={ip(f, [0, 60, 144], [1.0, 1.3, 1.36])}>
        <circle cx={880} cy={760} r={140} fill="#ffd23f" opacity={0.9} {...P} />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={-200 + i * 260} y={1500 - i * 50} width={264} height={1200} fill={i % 2 ? '#c8906a' : '#d8a878'} {...P} />
        ))}
        <path d={`M-200,${1500 - 160} ${Array.from({ length: 6 }).map((_, i) => `L${-200 + (i + 1) * 260},${1500 - i * 50 - 160}`).join(' ')}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d={`M-200,${1500 - 160} ${Array.from({ length: 6 }).map((_, i) => `L${-200 + (i + 1) * 260},${1500 - i * 50 - 160}`).join(' ')}`} fill="none" stroke="#e8c070" strokeWidth={10} strokeLinecap="round" />
        <Persona r={LUPE} x={200 + sube * 30} y={1450 - PIE * 0.62 - sube * 6} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazoI={abajoI} brazoD={{ e: [220, 160], m: [300, 160] }} />
        <Persona r={ROSA_PASEO} x={420 + sube * 30} y={1400 - PIE * 0.75 - sube * 6} s={0.75} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
          brazoI={{ e: [-220, 160], m: [-300, 160] }} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : { e: [220, 160], m: [300, 160] }} />
        <Persona r={CHEMA} x={660 + sube * 30} y={1350 - PIE * 0.66 - sube * 6} s={0.66} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} brazoI={{ e: [-220, 160], m: [-300, 160] }} brazoD={abajoD} />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [82, P2, 'destello'], [130, P3, 'barrido'], [266, P4, 'iris'], [413, P5, 'zoom'], [471, P6, 'fundido'], [632, P7, 'barrido'],
  [699, P8, 'zoom'], [822, P9, 'destello'], [955, P10, 'barrido'], [1052, P11, 'iris'], [1221, P12, 'empuje'], [1273, P13, 'destello'],
];
const CLAVES = ['menopausia', 'golpe', 'quince', 'trescientos', 'millón', 'silencio', 'última', 'escalón', 'huesos', 'hombres', 'hormonal', 'edad', 'acompañar'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
