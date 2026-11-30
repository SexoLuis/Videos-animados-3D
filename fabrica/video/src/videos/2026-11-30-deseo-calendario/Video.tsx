/**
 * Tu deseo tiene calendario (2026-11-30) — 35 s
 * Protagonista: Vale. Secundarias: Sofi y la Dra. Lupe. Hormonas: Estrógeno (corona) y Progesterona (lentes).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, INK, SW, mix, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Hormona, Corazon, Corazones, Cifra } from '../../lib/Utileria';
import { Recamara } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
const ESTRO = '#ffc83d', PROGE = '#6ec8ff';

/** Calendario de pared con días numerados (las cifras se permiten); corazones en los días marcados */
const Calendario: React.FC<{ x: number; y: number; s?: number; marcados?: number[]; hoy?: number }> = ({ x, y, s = 1, marcados = [], hoy }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-300} width={660} height={600} rx={24} fill="#f4f1ea" {...P} />
    <rect x={-330} y={-300} width={660} height={110} rx={24} fill="#e8453a" {...P} />
    {[-200, 200].map((rx) => <rect key={rx} x={rx - 12} y={-330} width={24} height={70} rx={12} fill="#c8ccd8" {...P} strokeWidth={4} />)}
    {Array.from({ length: 28 }).map((_, i) => {
      const cx = -270 + (i % 7) * 90, cy = -140 + Math.floor(i / 7) * 110;
      const m = marcados.includes(i + 1);
      return (
        <g key={i}>
          <rect x={cx - 38} y={cy - 40} width={76} height={86} rx={10} fill={hoy === i + 1 ? '#ffe08a' : '#fff'} stroke="#d8d0c0" strokeWidth={3} />
          <text x={cx} y={cy + 6} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={34} fill="#5a4a4a">{i + 1}</text>
          {m && <Corazon x={cx + 22} y={cy + 26} s={0.28} />}
        </g>
      );
    })}
  </g>
);

/** Medidor vertical de ganas, con corazón arriba */
const Medidor: React.FC<{ x: number; y: number; nivel: number; s?: number }> = ({ x, y, nivel, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-360} width={120} height={600} rx={60} fill="#2a1a2a" {...P} />
    <rect x={-44} y={-344 + 568 * (1 - nivel)} width={88} height={568 * nivel} rx={44} fill={mix('#ff9ab0', '#ff3a6a', nivel)} />
    <Corazon x={0} y={-430} s={0.9 + nivel * 0.3} c={mix('#c8a0b0', '#ff3a6a', nivel)} />
  </g>
);

/** Montaña rusa: un carrito-corazón recorre una vía que sube y baja; amp 0 = vía plana */
const MontañaRusa: React.FC<{ amp: number }> = ({ amp }) => {
  const f = useCurrentFrame();
  const yv = (x: number) => 1150 + Math.sin(x / 120) * 220 * amp;
  const d = Array.from({ length: 60 }).map((_, i) => { const x = -100 + i * 22; return `${i ? 'L' : 'M'}${x},${yv(x)}`; }).join(' ');
  const cx = -100 + ((f * 9) % 1300);
  const ang = Math.atan2(yv(cx + 5) - yv(cx - 5), 10) * 180 / Math.PI;
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => { const x = -60 + i * 110; return <line key={i} x1={x} y1={yv(x)} x2={x} y2={1600} stroke="#6b4a3a" strokeWidth={10} />; })}
      <path d={d} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#e8453a" strokeWidth={18} strokeLinecap="round" />
      <g transform={`translate(${cx},${yv(cx) - 60}) rotate(${ang})`}>
        <rect x={-70} y={-10} width={140} height={60} rx={14} fill="#3f7fe0" {...P} />
        <Corazon x={0} y={-30} s={0.6} cara />
        {[-40, 40].map((wx) => <circle key={wx} cx={wx} cy={56} r={16} fill={INK} />)}
      </g>
    </g>
  );
};

/** Blíster de pastillas con ojitos (anticonceptivo hormonal) */
const Blister: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <rect x={-150} y={-100} width={300} height={200} rx={26} fill="#c8ccd8" {...P} />
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-105 + (i % 6) * 42} cy={i < 6 ? 30 : 74} r={15} fill={i % 3 ? '#ff9ab0' : '#fff'} {...P} strokeWidth={3} />)}
    <circle cx={-40} cy={-46} r={20} fill="#fff" {...P} strokeWidth={4} /><circle cx={40} cy={-46} r={20} fill="#fff" {...P} strokeWidth={4} />
    <circle cx={-40} cy={-42} r={9} fill={INK} /><circle cx={40} cy={-42} r={9} fill={INK} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Tu deseo tiene calendario, y lo marcan tus hormonas.
  const f = useCurrentFrame();
  const marc = [10, 11, 12, 13].filter((d, i) => f > 50 + i * 10);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 115], [1050, 980])} s={ip(f, [0, 115], [1.25, 1.05])}>
        <Calendario x={540} y={1000} s={1.25} marcados={marc} />
        <Hormona x={ip(f, [30, 50], [1200, 880])} y={1380} s={0.7} c={ESTRO} acc="corona" ojos="feliz" brazos={[20, -100]} baila={0.3} />
        <Hormona x={ip(f, [35, 55], [-150, 200])} y={1400} s={0.6} c={PROGE} acc="lentes" ojos="normal" />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // En muchas mujeres, las ganas suben en los días antes de la ovulación.
  const f = useCurrentFrame();
  const nivel = ip(f, [20, 110], [0.25, 0.9]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1000} s={1.0}>
        <Recamara hora={0.4}>
          <Persona r={VALE} x={400} y={1150} s={0.85} cabeza={{ boca: nivel > 0.7 ? 'grande' : 'sonrisa', cejas: nivel > 0.7 ? 'picaro' : 'normal', mira: [1, -0.4], rubor: nivel }}
            brazoD={{ e: [250, 100], m: [320, -40], mano: 'abierta' }} />
        </Recamara>
        <Medidor x={830} y={1120} nivel={nivel} s={0.8} />
        <Corazones x={400} y={700} n={4} o={lin(f, [70, 100], [0, 1])} />
        <Cifra x={830} y={560} texto={String(Math.round(ip(f, [10, 110], [3, 13])))} s={0.6} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Ahí el estrógeno está en su punto más alto, y los estudios lo relacionan con más deseo.
  const f = useCurrentFrame();
  const sube = ip(f, [0, 60], [0, 1]);
  return (
    <Stage fondo="ambar">
      <Cam cx={ip(f, [0, 90, 170], [540, 540, 640])} cy={ip(f, [0, 90, 170], [1150, 1000, 1050])} s={ip(f, [0, 90, 170], [1.0, 1.1, 1.0])}>
        {/* podio que sube */}
        <rect x={340} y={1600 - sube * 500} width={400} height={sube * 500 + 400} rx={20} fill="#c8a060" {...P} />
        <Cifra x={540} y={1650 - sube * 200} texto="1" s={0.7} />
        <Hormona x={540} y={1450 - sube * 500 - 110} s={1.0} c={ESTRO} acc="corona" ojos="feliz" boca="grande" brazos={[-110, 110]} baila={0.5} />
        <Corazones x={540} y={900 - sube * 300} n={6} />
        {f > 95 && (
          <g opacity={pop(f, 95)}>
            <Persona r={LUPE} x={ip(f, [95, 115], [1300, 900])} y={1350} s={0.75} cabeza={{ boca: 'sonrisa', mira: [-1, -0.2] }}
              brazoI={{ e: [-210, 60], m: [-160, -100], mano: 'abierta' }} />
            <g transform={`translate(${ip(f, [95, 115], [1300, 900]) - 160},1240) rotate(-10)`}>
              <rect x={-60} y={-80} width={120} height={160} rx={10} fill="#c8a060" {...P} strokeWidth={5} />
              <rect x={-46} y={-60} width={92} height={120} fill="#fff" />
              {[0, 1, 2].map((k) => <line key={k} x1={-34} x2={30} y1={-36 + k * 30} y2={-36 + k * 30} stroke="#7a7a8a" strokeWidth={5} />)}
            </g>
          </g>
        )}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Después llega la progesterona, que le baja el volumen.
  const f = useCurrentFrame();
  const baja = ip(f, [40, 90], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1050} s={ip(f, [0, 110], [1.1, 1.0])}>
        {/* perilla de volumen gigante */}
        <g transform="translate(540,1150)">
          <circle r={220} fill="#2a2a3a" {...P} />
          {Array.from({ length: 11 }).map((_, i) => {
            const a = (-135 + i * 27) * Math.PI / 180;
            return <circle key={i} cx={Math.sin(a) * 270} cy={-Math.cos(a) * 270} r={14} fill={i / 10 <= 1 - baja * 0.8 ? '#ff5a7a' : '#4a4a5a'} {...P} strokeWidth={3} />;
          })}
          <g transform={`rotate(${135 - baja * 220})`}>
            <circle r={160} fill="#c8ccd8" {...P} />
            <rect x={-14} y={-150} width={28} height={70} rx={10} fill="#e8453a" {...P} strokeWidth={4} />
          </g>
        </g>
        <Hormona x={ip(f, [0, 30], [-200, 230])} y={760} s={0.85} c={PROGE} acc="lentes" ojos={baja > 0.5 ? 'feliz' : 'normal'} brazos={[20, 70 - baja * 40]} />
        <Hormona x={850} y={ip(f, [50, 90], [760, 860])} s={0.6 * (1 - baja * 0.3)} c={ESTRO} acc="corona" ojos={baja > 0.5 ? 'sueño' : 'feliz'} boca={baja > 0.5 ? 'plana' : 'grande'} />
        <Corazon x={540} y={1150} s={0.9 - baja * 0.5} c={mix('#ff3a6a', '#8a7a8a', baja)} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Lo curioso: con anticonceptivos hormonales, ese sube y baja casi desaparece.
  const f = useCurrentFrame();
  const aplana = ip(f, [60, 120], [0, 0.88]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 160], [1150, 1100])} s={ip(f, [0, 160], [0.95, 1.05])}>
        <MontañaRusa amp={1 - aplana} />
        <Blister x={ip(f, [30, 60], [1300, 760])} y={ip(f, [30, 60], [700, 760])} s={0.85} r={Math.sin(f / 6) * 6} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Y no es igual en todas: cada cuerpo tiene su propio ritmo.
  const f = useCurrentFrame();
  const gente = [{ r: VALE, x: 200, t: 5 }, { r: SOFI, x: 540, t: 9 }, { r: LUPE, x: 880, t: 14 }];
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1050} s={ip(f, [0, 110], [1.05, 0.98])}>
        {gente.map((g, i) => (
          <g key={i} opacity={pop(f, i * 8)}>
            <Persona r={g.r} x={g.x} y={1250} s={0.55} cabeza={{ boca: 'sonrisa', mira: [0, -1] }} />
            <Corazon x={g.x} y={880 - Math.abs(Math.sin(f / g.t)) * 120} s={0.55 + Math.abs(Math.sin(f / g.t)) * 0.25} />
          </g>
        ))}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Así que si un día quieres y otro no... no estás loca: es tu agenda hormonal. (+ remate)
  const f = useCurrentFrame();
  const quiere = f < 40 || (f > 75 && f < 110);
  const choque = f > 150 && f < 200;
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 150, 260], [540, 540, 500])} cy={ip(f, [0, 260], [1050, 960])} s={ip(f, [0, 150, 260], [1.0, 1.05, 1.35])}>
        <Recamara hora={0.5}>
          <Persona r={VALE} x={460} y={1150} s={0.85}
            cabeza={f < 120 ? { boca: quiere ? 'grande' : 'plana', cejas: quiere ? 'picaro' : 'cansado', rubor: quiere ? 1 : 0, mira: [0.5, -0.2] }
              : { boca: 'sonrisa', cejas: 'picaro', mira: [0, 0], ojoGuino: f > 220 }}
            brazoI={f > 120 ? { e: [-260, 60], m: [-280, -100], mano: 'abierta' } : undefined}
            brazoD={f > 120 ? { e: [260, 60], m: [280, -100], mano: 'abierta' } : undefined} />
        </Recamara>
        {f < 120 && <Corazon x={460} y={680} s={quiere ? 0.9 : 0.4} c={quiere ? '#ff3a6a' : '#8a7a8a'} />}
        {f > 130 && (
          <g>
            <Hormona x={ip(f, [130, 155], [-150, 450])} y={ip(f, [150, 175], [720, 660])} s={0.55} c={ESTRO} acc="corona" ojos="feliz" brazos={[20, choque ? -130 : -20]} />
            <Hormona x={ip(f, [130, 155], [1230, 630])} y={ip(f, [150, 175], [720, 660])} s={0.55} c={PROGE} acc="lentes" ojos="feliz" brazos={[choque ? 130 : 20, -20]} />
            {choque && <g transform="translate(540,610)">{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.8) * 70} y2={Math.sin(i * 0.8) * 70} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" transform={`translate(${Math.cos(i * 0.8) * 30},${Math.sin(i * 0.8) * 30})`} />)}</g>}
          </g>
        )}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [115, P2, 'barrido'], [240, P3, 'zoom'], [410, P4, 'destello'], [520, P5, 'empuje'], [680, P6, 'iris'], [790, P7, 'barrido'],
];
const CLAVES = ['calendario', 'ovulación', 'estrógeno', 'deseo', 'progesterona', 'anticonceptivos', 'desaparece', 'ritmo', 'loca', 'hormonal'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
