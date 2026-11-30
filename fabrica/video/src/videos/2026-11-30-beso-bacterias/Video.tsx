/**
 * Un beso de 10 segundos pasa 80 millones de bacterias (2026-11-30) — 35 s
 * Protagonistas: El Godín y Vale (pareja). Secundaria: Dra. Lupe como científica. Beso tierno, nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, INK, SW, mix, rnd, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Bacteria, Corazon, Corazones, Cifra, Gas } from '../../lib/Utileria';
import { Tapiz, Piso, Planta } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const VERDE: Rasgos = { ...LUPE, piel: '#9ab868', pielS: '#7a9850', cachete: '#b8c870' };
const CA = ['#7ed957', '#6ad0c0', '#a8e06a'], CB = ['#b07aff', '#ff8ab0', '#c890ff'];

/** Parque de fondo */
const Parque: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#2a3a66" />
      <circle cx={820} cy={520} r={70} fill="#fff2c0" {...P} />
      {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={300 + rnd(i + 3) * 400} r={3 + rnd(i + 5) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 10 + i)} />)}
      {[[-60, 1100, 1.2], [1120, 1080, 1.1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
          <rect x={-30} y={0} width={60} height={400} fill="#5a3a2a" {...P} />
          {[[0, -60, 150], [-90, 30, 110], [90, 30, 110]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill="#2f6a3a" {...P} />)}
        </g>
      ))}
      <rect x={-400} y={1450} width={1880} height={900} fill="#24502e" />
      {/* farola */}
      <rect x={880} y={800} width={24} height={700} fill="#3a3a4a" {...P} strokeWidth={4} />
      <path d="M850,800 L934,800 L920,740 L864,740 Z" fill="#ffe08a" {...P} strokeWidth={4} />
      <circle cx={892} cy={790} r={90} fill="#ffe08a" opacity={0.12} />
      {children}
      {/* banca */}
      <rect x={140} y={1380} width={800} height={40} rx={12} fill="#a0683a" {...P} />
      <rect x={180} y={1420} width={26} height={140} fill="#5a3a2a" {...P} strokeWidth={4} />
      <rect x={874} y={1420} width={26} height={140} fill="#5a3a2a" {...P} strokeWidth={4} />
    </g>
  );
};

/** Pareja en la banca. beso 0-1 acerca las cabezas */
const Pareja: React.FC<{ beso?: number; g?: any; v?: any; gBrazoD?: any; vBrazoI?: any }> = ({ beso = 0, g = {}, v = {}, gBrazoD, vBrazoI }) => (
  <>
    <Persona r={GODIN} x={380 + beso * 40} y={1100} s={0.8} cabeza={{ boca: beso > 0.6 ? 'o' : 'sonrisa', dormido: beso > 0.6, ...g }} inclina={beso * 16}
      brazoD={gBrazoD ?? { e: [230, 220], m: [150, 300] }} />
    <Persona r={VALE} x={700 - beso * 40} y={1100} s={0.8} cabeza={{ boca: beso > 0.6 ? 'o' : 'sonrisa', dormido: beso > 0.6, ...v }} inclina={-beso * 16}
      brazoI={vBrazoI ?? { e: [-230, 220], m: [-150, 300] }} />
  </>
);

/** Puente de bacterias entre dos bocas */
const Puente: React.FC<{ x1: number; x2: number; y: number; n?: number; c1?: string[]; c2?: string[]; alto?: number }> = ({ x1, x2, y, n = 8, c1 = CA, c2 = CB, alto = 60 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const p = ((f * 1.5 + i * (100 / n)) % 100) / 100;
        const dir = i % 2 ? 1 : -1;
        const pp = dir > 0 ? p : 1 - p;
        const x = x1 + (x2 - x1) * pp, yy = y - Math.sin(pp * Math.PI) * alto;
        return <Bacteria key={i} x={x} y={yy} s={0.32} c={(dir > 0 ? c1 : c2)[i % 3]} ojos="feliz" boca="sonrisa" seed={i} />;
      })}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Un beso de diez segundos pasa ochenta millones de bacterias.
  const f = useCurrentFrame();
  const beso = ip(f, [0, 20], [0, 1]);
  const n = Math.round(lin(f, [40, 95], [0, 80]));
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40], [1050, 860])} s={ip(f, [0, 40], [1.0, 1.7])}>
        <Parque>
          <Pareja beso={beso} />
          <Corazones x={540} y={760} n={4} o={lin(f, [0, 20], [0, 1])} />
          {f > 30 && <Puente x1={440} x2={640} y={1030} n={10} />}
        </Parque>
      </Cam>
      {f > 40 && <Cifra x={540} y={1560} texto={`${n}.000.000`} s={0.55} />}
    </Stage>
  );
};

const P2: React.FC = () => { // Así lo calcularon científicos con veintiún parejas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1050} s={ip(f, [0, 103], [1.05, 0.98])}>
        <rect x={-300} y={-200} width={1680} height={1700} fill="#24524a" />
        <Tapiz y0={-200} y1={1500} color="#2e6a60" />
        <Piso y={1500} color="#1a3a34" />
        {Array.from({ length: 21 }).map((_, i) => (
          <g key={i} transform={`translate(${170 + (i % 7) * 125},${700 + Math.floor(i / 7) * 150}) scale(${pop(f, i * 2) * 0.9})`}>
            <Corazon x={0} y={0} s={0.5} c={['#ff5a7a', '#ff8ab0', '#ffb04a'][i % 3]} cara />
          </g>
        ))}
        <Cifra x={540} y={1300} texto="21" s={0.8} />
        <Persona r={LUPE} x={ip(f, [20, 45], [1300, 900])} y={1450} s={0.7} cabeza={{ boca: 'sonrisa', mira: [-1, -0.4] }} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Uno tomaba un yogur con bacterias marcadas, se besaban... y las rastreaban en la otra boca.
  const f = useCurrentFrame();
  const bebe = ip(f, [0, 30], [0, 1]);
  const beso = ip(f, [80, 100], [0, 1]) * (1 - ip(f, [125, 140], [0, 1]));
  const busca = f > 125;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 80, 192], [440, 540, 700])} cy={ip(f, [0, 192], [920, 900])} s={ip(f, [0, 80, 192], [1.4, 1.15, 1.35])}>
        <Parque>
          <Pareja beso={beso} g={f < 80 ? { boca: 'o', mira: [0, -0.5] } : {}} gBrazoD={f < 80 ? { e: [220, 60], m: [80, -80], mano: 'puño', rot: -20 } : undefined} />
          {f < 80 && (
            <g transform={`translate(${380 + 80 + 40},${870}) rotate(${-50 * bebe})`}>
              <rect x={-40} y={-120} width={80} height={130} rx={18} fill="#ffd0e0" {...P} />
              <rect x={-30} y={-150} width={60} height={34} rx={8} fill="#ff5aa0" {...P} strokeWidth={4} />
              <circle cx={0} cy={-50} r={18} fill="#fff6a0" {...P} strokeWidth={3} />
            </g>
          )}
          {f > 40 && f < 125 && <Bacteria x={430} y={820} s={0.35} c="#7ed957" marca seed={1} ojos="feliz" boca="sonrisa" />}
          {beso > 0.5 && <Puente x1={450} x2={630} y={1030} n={6} />}
          {busca && (
            <g>
              <Persona r={LUPE} x={ip(f, [125, 145], [1300, 960])} y={1150} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, -0.2] }}
                brazoI={{ e: [-200, 40], m: [-230, -90], mano: 'puño' }} />
              <g transform={`translate(${ip(f, [125, 145], [1300, 960]) - 230},${900}) rotate(20)`}>
                <circle r={70} fill="#cfeaff" fillOpacity={0.35} {...P} strokeWidth={10} />
                <rect x={-10} y={70} width={20} height={100} rx={8} fill="#6b4a3a" {...P} strokeWidth={5} />
              </g>
              <Bacteria x={700} y={860} s={0.4} c="#7ed957" marca seed={2} ojos="susto" boca="o" />
            </g>
          )}
        </Parque>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Y descubrieron algo romántico... y un poco asqueroso:
  const f = useCurrentFrame();
  const asco = f > 62;
  return (
    <Stage fondo={asco ? 'verdoso' : 'ciruela'}>
      <Cam cx={540} cy={ip(f, [0, 125], [960, 900])} s={ip(f, [0, 62, 125], [1.3, 1.4, 1.6])}>
        <Persona r={asco ? VERDE : LUPE} x={540} y={1150} s={1.0}
          cabeza={asco ? { boca: 'ondulada', cejas: 'preocupado', mira: [0.5, 0.4] } : { boca: 'sonrisa', cejas: 'arriba', ojoGuino: false, mira: [0, -0.5], rubor: 1 }}
          brazoD={asco ? { e: [200, 60], m: [60, -110], mano: 'abierta', rot: -30 } : undefined} />
        {!asco && <Corazones x={540} y={760} n={5} />}
        {asco && <Gas x={760} y={760} s={0.5} cara={false} />}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // las parejas que se besan nueve veces al día terminan con bacterias de saliva muy parecidas.
  const f = useCurrentFrame();
  const fase1 = f < 90;
  const k = Math.min(9, Math.floor(f / 10) + 1);
  const beso = fase1 ? Math.max(0, Math.sin((f % 10) / 10 * Math.PI)) : 0;
  const mezcla = ip(f, [100, 160], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      {fase1 ? (
        <Cam cx={540} cy={920} s={1.35}>
          <Parque><Pareja beso={beso * 0.9} /></Parque>
          <Cifra x={540} y={1430} texto={`${k}`} s={0.9 * (1 + beso * 0.1)} />
        </Cam>
      ) : (
        <Cam cx={540} cy={1050} s={ip(f, [90, 175], [1.1, 1.0])}>
          <circle cx={300 + mezcla * 110} cy={1050} r={260} fill="#fff" opacity={0.06} />
          <circle cx={780 - mezcla * 110} cy={1050} r={260} fill="#fff" opacity={0.06} />
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i / 8) * Math.PI * 2 + f / 40;
            return <Bacteria key={'a' + i} x={300 + mezcla * 110 + Math.cos(ang) * 150} y={1050 + Math.sin(ang) * 150} s={0.5}
              c={mix(CA[i % 3], '#6ad0c0', mezcla)} ojos="feliz" boca="sonrisa" seed={i} />;
          })}
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i / 8) * Math.PI * 2 - f / 40;
            return <Bacteria key={'b' + i} x={780 - mezcla * 110 + Math.cos(ang) * 150} y={1050 + Math.sin(ang) * 150} s={0.5}
              c={mix(CB[i % 3], '#6ad0c0', mezcla)} ojos="feliz" boca="sonrisa" seed={i + 9} />;
          })}
          {mezcla > 0.9 && <Corazon x={540} y={1050} s={0.6} cara />}
        </Cam>
      )}
    </Stage>
  );
};

const P6: React.FC = () => { // Tranquilo: la mayoría son bacterias normales de la boca.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1050} s={ip(f, [0, 105], [1.05, 1.0])}>
        {[[260, 1000, '#7ed957'], [540, 940, '#b07aff'], [820, 1000, '#6ad0c0'], [400, 1250, '#ff8ab0'], [680, 1250, '#a8e06a']].map(([x, y, c], i) => (
          <Bacteria key={i} x={x as number} y={y as number} s={0.75 * pop(f, i * 4)} c={c as string} casco ojos="feliz" boca="sonrisa" baila={0.3} seed={i} />
        ))}
        <Persona r={LUPE} x={ip(f, [10, 30], [1300, 900])} y={1500} s={0.6} cabeza={{ boca: 'sonrisa', mira: [-1, -0.3] }}
          brazoI={{ e: [-200, 40], m: [-180, -120], mano: 'puño' }} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Así que tu pareja no solo te roba el corazón... también te roba la flora. (+ remate)
  const f = useCurrentFrame();
  // 0-75 el corazón vuela de Godín a Vale · 90-160 una bacteria con flor cruza · 160+ Godín mira a cámara
  const roba = ip(f, [20, 70], [0, 1]);
  const flor = ip(f, [90, 150], [0, 1]);
  const camara = f > 160;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 160, 225], [540, 540, 430])} cy={ip(f, [0, 225], [960, 880])} s={ip(f, [0, 160, 225], [1.15, 1.15, 1.5])}>
        <Parque>
          <Pareja g={{ boca: camara ? 'culpable' : 'o', cejas: camara ? 'picaro' : 'arriba', mira: camara ? [0, 0] : [1, 0] }}
            v={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0], ojoGuino: f > 60 }}
            vBrazoI={{ e: [-200, 60], m: [-140, -60], mano: 'abierta' }} />
          <Corazon x={380 + roba * 210} y={1150 - roba * 260 - Math.sin(roba * Math.PI) * 140} s={0.6} cara />
          {flor > 0 && flor < 1 && <Bacteria x={380 + flor * 320} y={720 - Math.sin(flor * Math.PI) * 140} s={0.42} c="#7ed957" flor ojos="feliz" boca="sonrisa" />}
          {flor >= 1 && <Bacteria x={700} y={720} s={0.42} c="#7ed957" flor ojos="feliz" boca="grande" baila={0.4} />}
        </Parque>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [125, P2, 'barrido'], [228, P3, 'zoom'], [420, P4, 'destello'], [545, P5, 'barrido'], [720, P6, 'iris'], [825, P7, 'fundido'],
];
const CLAVES = ['ochenta', 'veintiún', 'yogur', 'marcadas', 'romántico', 'asqueroso', 'nueve', 'parecidas', 'normales', 'corazón', 'flora'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
