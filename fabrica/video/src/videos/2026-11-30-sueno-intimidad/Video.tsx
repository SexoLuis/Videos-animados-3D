/**
 * ¿Por qué da sueño después de la intimidad? (2026-11-30) — 35 s
 * Protagonistas: el barbudo y Sofi. Secundaria: Dra. Lupe (detective). Hormonas: Prolactina (gorro de dormir) y Oxitocina.
 * Tono educativo, sin nada explícito: la intimidad se sugiere con corazones y fuegos artificiales.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Cerebro } from '../../lib/Cuerpo';
import { Reloj } from '../../lib/Escenarios';
import { Hormona, Corazones, Corazon, Cifra, CamaPareja, Zzz } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
const PROLACTINA = '#a98bf0', OXITOCINA = '#ff8ab0';

/** Pareja en la cama: barbudo a la izquierda, Sofi a la derecha */
const Pareja: React.FC<{ b: any; s: any; bInc?: number; sInc?: number; sDx?: number; bBrazoD?: any; sBrazoI?: any; encima?: React.ReactNode; hora?: number }> = ({ b, s, bInc = 0, sInc = 0, sDx = 0, bBrazoD, sBrazoI, encima, hora = 2 }) => (
  <CamaPareja hora={hora} cobija="#7a4a9a"
    personas={<>
      <Persona r={SOFI} x={720 + sDx} y={1090} s={0.8} cabeza={s} inclina={sInc} brazoI={sBrazoI ?? { e: [-210, 220], m: [-140, 300] }} brazoD={{ e: [210, 220], m: [140, 300] }} />
      <Barbudo x={380} y={1080} s={0.82} cabeza={b} inclina={bInc} brazoI={{ e: [-230, 220], m: [-150, 300] }} brazoD={bBrazoD ?? { e: [230, 220], m: [150, 300] }} />
    </>}
    encima={encima} />
);

/** Fuegos artificiales (el clímax, sugerido) */
const Fuegos: React.FC<{ t0?: number }> = ({ t0 = 0 }) => {
  const f = useCurrentFrame() - t0;
  const cs = ['#ff5aa0', '#ffd23f', '#6ec8ff', '#a98bf0'];
  return (
    <g>
      {[[300, 700, 0], [760, 620, 8], [540, 900, 16], [220, 1050, 22], [860, 980, 28]].map(([x, y, d], k) => {
        const p = lin(f - d, [0, 24], [0, 1]);
        if (p <= 0 || p >= 1) return null;
        return (
          <g key={k} transform={`translate(${x},${y})`} opacity={1 - p}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return <line key={i} x1={Math.cos(a) * 40 * p} y1={Math.sin(a) * 40 * p} x2={Math.cos(a) * 170 * p} y2={Math.sin(a) * 170 * p} stroke={cs[(k + i) % 4]} strokeWidth={12} strokeLinecap="round" />;
            })}
            <circle r={26 * (1 - p)} fill="#fff" />
          </g>
        );
      })}
    </g>
  );
};

const P1: React.FC = () => { // Después de la intimidad, tu cerebro suelta su propio somnífero.
  const f = useCurrentFrame();
  if (f < 62) {
    const duerme = f > 26;
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <Cam cx={ip(f, [0, 62], [540, 440])} cy={ip(f, [0, 62], [980, 900])} s={ip(f, [0, 62], [1.0, 1.35])}>
          <Pareja hora={2} b={{ boca: duerme ? 'abierta' : 'sonrisa', dormido: duerme, cejas: duerme ? 'cansado' : 'normal', mira: [1, 0] }} bInc={duerme ? -14 : 0}
            s={{ boca: duerme ? 'o' : 'sonrisa', cejas: duerme ? 'arriba' : 'normal', mira: [-1, 0] }}
            encima={<>
              <Corazones x={560} y={760} o={lin(f, [0, 20], [1, 0])} />
              {duerme && <Zzz x={420} y={700} />}
            </>} />
        </Cam>
      </Stage>
    );
  }
  const g = f - 62;
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1000} s={ip(g, [0, 68], [1.3, 1.05])}>
        <g transform="translate(540,1080) scale(1.5)"><Cerebro ojos={g > 30 ? 'sueño' : 'normal'} boca={g > 30 ? 'bostezo' : 'sonrisa'} mira={[0, -1]} /></g>
        {/* gotero gigante de somnífero */}
        <g transform={`translate(540,${ip(g, [0, 18], [380, 560])})`}>
          <rect x={-40} y={-200} width={80} height={180} rx={20} fill="#3a2a5a" {...P} />
          <path d="M-46,-20 L46,-20 L20,60 L-20,60 Z" fill="#e8eef8" opacity={0.85} {...P} />
          <rect x={-30} y={-10} width={60} height={50} rx={6} fill={PROLACTINA} />
        </g>
        {Array.from({ length: 4 }).map((_, k) => {
          const p = ((g * 1.5 + k * 18) % 70) / 70;
          return g > 14 ? <path key={k} transform={`translate(540,${640 + p * 260})`} d="M0,-22 C10,-6 16,4 16,13 A16,16 0 0 1 -16,13 C-16,4 -10,-6 0,-22 Z" fill={PROLACTINA} {...P} strokeWidth={4} opacity={1 - p * 0.6} /> : null;
        })}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y ojo: no les pasa solo a los hombres.
  const f = useCurrentFrame();
  const cae = ip(f, [30, 60], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 80], [640, 580])} cy={920} s={1.35}>
        <Pareja b={{ boca: 'abierta', dormido: true }} bInc={-14}
          s={{ boca: f < 30 ? 'bostezo' : 'o', dormido: f > 30, cejas: 'cansado', parpado: f < 30 ? 0.5 : 0 }} sInc={-cae * 24} sDx={-cae * 60}
          encima={<><Zzz x={420} y={700} /><Zzz x={690} y={640} o={cae} /></>} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Tras el clímax, la prolactina se dispara y se queda alta por más de una hora.
  const f = useCurrentFrame();
  const sube = ip(f, [45, 75], [0, 1]);
  const nivel = 0.15 + sube * 0.7;
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1000} s={ip(f, [0, 155], [1.0, 1.08])}>
        <Fuegos />
        {/* medidor de prolactina */}
        <rect x={140} y={620} width={150} height={820} rx={75} fill="#14101c" {...P} />
        <rect x={160} y={620 + 800 * (1 - nivel) + 10} width={110} height={800 * nivel - 10} rx={55} fill={PROLACTINA} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={300} y={700 + i * 180} width={40} height={8} rx={4} fill="#fff" opacity={0.5} />)}
        {Array.from({ length: 5 }).map((_, k) => {
          const y = ip(f, [40 + k * 5, 70 + k * 5], [1500, 760 + (k % 2) * 90]);
          return <Hormona key={k} x={460 + (k % 3) * 140} y={y + Math.sin(f / 6 + k) * 10} s={0.5} c={PROLACTINA} acc="gorro" ojos="feliz" seed={k} rot={Math.sin(f / 8 + k) * 6} />;
        })}
        {f > 90 && <Reloj x={820} y={1350} r={110} hora={ip(f, [90, 155], [10, 11.2])} />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Esta hormona apaga el deseo, como diciendo: "misión cumplida".
  const f = useCurrentFrame();
  const palanca = ip(f, [15, 30], [0, 1]);
  const ok = pop(f, 80);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1050} s={ip(f, [0, 130], [1.1, 1.0])}>
        {/* tablero con un gran interruptor de corazón */}
        <rect x={180} y={720} width={420} height={560} rx={40} fill="#2a2a3a" {...P} />
        <g transform={`translate(390,${900 + palanca * 200})`}>
          <rect x={-80} y={-60} width={160} height={120} rx={26} fill={palanca > 0.5 ? '#555a70' : '#ff5a7a'} {...P} />
          <Corazon x={0} y={0} s={0.55} c={palanca > 0.5 ? '#8a8ea0' : '#ffd0dc'} />
        </g>
        <Corazon x={390} y={600} s={1.1} c={palanca > 0.5 ? '#6a6e80' : '#ff5a7a'} o={1 - palanca * 0.4} />
        <Hormona x={770} y={ip(f, [0, 15], [1050, 1000])} s={1.1} c={PROLACTINA} acc="gorro" ojos={f > 80 ? 'feliz' : 'normal'} boca="sonrisa"
          brazos={f < 30 ? [-60 - palanca * 40, 20] : f > 80 ? [20, -110] : [20, -20]} />
        {/* "misión cumplida": sello con palomita */}
        <g transform={`translate(780,700) scale(${ok}) rotate(-12)`}>
          <circle r={100} fill="#7ed957" {...P} />
          <path d="M-48,0 L-12,36 L52,-34" fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Además, la oxitocina te relaja y te hace sentir apegado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={900} s={ip(f, [0, 120], [1.2, 1.35])}>
        <Pareja b={{ boca: 'sonrisa', dormido: true }} bInc={-8} s={{ boca: 'sonrisa', dormido: true }} sInc={-22} sDx={-70}
          encima={<>
            <circle cx={540} cy={860} r={300 + Math.sin(f / 8) * 20} fill={OXITOCINA} opacity={0.12} />
            <Corazones x={540} y={720} n={4} c={OXITOCINA} />
            <Hormona x={ip(f, [0, 30], [1100, 820])} y={640} s={0.55} c={OXITOCINA} acc="moño" ojos="feliz" brazos={[-70, 70]} baila={0.4} />
          </>} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Los científicos aún no confirman que esto cause el sueño, pero la prolactina es la sospechosa número uno.
  const f = useCurrentFrame();
  const foco = lin(f, [100, 115], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 100, 190], [380, 540, 640])} cy={1050} s={ip(f, [0, 100, 190], [1.0, 0.95, 1.2])}>
        {/* rueda de reconocimiento */}
        <rect x={-300} y={500} width={1680} height={1000} fill="#2a2a44" />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-300} y={560 + i * 140} width={1680} height={6} fill="#fff" opacity={0.15} />)}
        <path d={`M640,300 L840,300 L${1060 + 0},1500 L${420},1500 Z`} fill="#fff6c0" opacity={0.18 * foco} />
        <Hormona x={330} y={1150} s={0.75} c="#6ec8ff" ojos="normal" boca="plana" />
        <Hormona x={640} y={1150} s={0.8} c={PROLACTINA} acc="gorro" ojos={foco > 0.5 ? 'susto' : 'normal'} boca={foco > 0.5 ? 'o' : 'plana'} />
        <Hormona x={940} y={1150} s={0.75} c={OXITOCINA} acc="moño" ojos="normal" boca="plana" />
        <g opacity={foco}><Cifra x={640} y={860} texto="1" s={0.8} /></g>
        <Persona r={LUPE} x={ip(f, [0, 40], [-200, 120])} y={1300} s={0.8} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [1, 0] }}
          brazoD={{ e: [220, 60], m: [300, -40], mano: 'puño' }} />
        {/* lupa */}
        <g transform={`translate(${ip(f, [0, 40], [-200, 120]) + 260},${1240 - 20}) rotate(-20)`}>
          <circle r={56} fill="#cfeaff" fillOpacity={0.35} {...P} strokeWidth={10} />
          <rect x={-10} y={56} width={20} height={90} rx={8} fill="#6b4a3a" {...P} strokeWidth={5} />
        </g>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Así que si tu pareja se duerme... no es aburrimiento: es química. (+ remate)
  const f = useCurrentFrame();
  // 0-60 Sofi despierta empuja al dormido · 60-110 se rinde · 110-170 lo arropa · 170-245 mira a cámara y también se duerme
  const pica = f < 60 ? Math.abs(Math.sin(f / 4)) : 0;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 170, 245], [560, 600, 700])} cy={ip(f, [0, 245], [920, 860])} s={ip(f, [0, 170, 245], [1.15, 1.25, 1.5])}>
        <Pareja b={{ boca: 'abierta', dormido: true }} bInc={-14 + pica * 4}
          s={f < 110 ? { boca: f < 60 ? 'ondulada' : 'plana', cejas: f < 60 ? 'enojo' : 'cansado', mira: [-1, 0.2] }
            : f < 200 ? { boca: 'sonrisa', cejas: 'normal', mira: f < 170 ? [-1, 0.2] : [0, 0], ojoGuino: f > 180 } : { boca: 'sonrisa', dormido: true }}
          sInc={f > 200 ? -16 : 0}
          sBrazoI={f < 60 ? { e: [-200, 120], m: [-300 - pica * 30, 60], mano: 'señala', rot: -90 } : undefined}
          encima={<>
            <Zzz x={420} y={700} />
            {f > 200 && <Zzz x={720} y={660} />}
            {f > 120 && f < 200 && <Corazon x={560} y={ip(f, [120, 160], [900, 760])} s={0.5} />}
          </>} />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [130, P2, 'barrido'], [210, P3, 'destello'], [365, P4, 'zoom'], [495, P5, 'fundido'], [615, P6, 'iris'], [805, P7, 'barrido'],
];
const CLAVES = ['somnífero', 'hombres', 'prolactina', 'hora', 'deseo', 'cumplida', 'oxitocina', 'apegado', 'sueño', 'uno', 'química'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
