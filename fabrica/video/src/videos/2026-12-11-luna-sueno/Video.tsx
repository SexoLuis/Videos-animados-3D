/**
 * La Luna podría retrasar tu hora de dormir (2026-12-11) — 43,6 s + remate
 * Protagonista: Sofi. Secundarios: el barbudo (dormido) y la Dra. Lupe.
 * Estudio: «Lunar gravity predicts sleep timing», PNAS (1-dic-2026), 12 597 noches en Seattle, comunidades toba/qom y monos tití.
 * Metáforas: Luna con cara (y con antifaz en luna nueva), Sol-Tierra-Luna alineados, la Luna jalando la Tierra con una cuerda,
 * mareas vivas, reloj que se adelanta, lupa buscando al verdadero sospechoso, celular encendido.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita, Rayo } from '../../lib/Cuerpo';
import { Cifra, CamaPareja, Zzz } from '../../lib/Utileria';
import { Reloj, Recamara } from '../../lib/Escenarios';
import { Playa } from '../../lib/Invierno';
import { Laboratorio } from '../../lib/Lugares';
import { Aula, Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1362;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
const SOFI_PIJAMA = { ...SOFI, color: '#3fb8a8', colorS: '#2a948a', manga: 'larga' as const };
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const camaI = { e: [-210, 220] as [number, number], m: [-140, 300] as [number, number] };
const camaD = { e: [210, 220] as [number, number], m: [140, 300] as [number, number] };

// ---------- utilería propia ----------
type OjosT = 'normal' | 'feliz' | 'sueño' | 'cerrados' | 'susto' | 'enojo';
type BocaT = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

/** Luna con cara. nueva 0 = llena y luminosa, 1 = luna nueva (oscura, solo el borde). */
const Luna: React.FC<{ x: number; y: number; s?: number; nueva?: number; antifaz?: boolean; ojos?: OjosT; boca?: BocaT; mira?: [number, number]; silba?: boolean; brazo?: [number, number] }> =
  ({ x, y, s = 1, nueva = 0, antifaz = false, ojos = 'feliz', boca = 'sonrisa', mira = [0, 0], silba = false, brazo }) => {
    const f = useCurrentFrame();
    const c = mix('#fff2c0', '#262a44', nueva), cr = mix('#e8d890', '#1c2036', nueva);
    return (
      <g transform={`translate(${x},${y + Math.sin(f / 18) * 6}) scale(${s})`}>
        <circle r={290} fill="#fff6c8" opacity={0.18 * (1 - nueva)} />
        <circle r={220} fill="#fff6c8" opacity={0.22 * (1 - nueva)} />
        {brazo && (
          <g>
            <path d={`M120,80 Q${brazo[0] * 0.5 + 60},${brazo[1] * 0.5 + 100} ${brazo[0]},${brazo[1]}`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
            <path d={`M120,80 Q${brazo[0] * 0.5 + 60},${brazo[1] * 0.5 + 100} ${brazo[0]},${brazo[1]}`} fill="none" stroke={c} strokeWidth={20} strokeLinecap="round" />
            <circle cx={brazo[0]} cy={brazo[1]} r={30} fill={c} {...P} />
          </g>
        )}
        <circle r={160} fill={c} stroke={nueva > 0.5 ? '#8a9ad0' : INK} strokeWidth={nueva > 0.5 ? 8 : SW} />
        {nueva > 0.5 && <circle r={168} fill="none" stroke={INK} strokeWidth={4} />}
        {[[-70, -70, 30], [60, -90, 20], [80, 60, 34], [-90, 70, 22], [0, 110, 16]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={cr} stroke={INK} strokeWidth={3} opacity={0.8} />)}
        <ellipse cx={-60} cy={-110} rx={40} ry={16} fill="#fff" opacity={0.5 * (1 - nueva)} transform="rotate(-25,-60,-110)" />
        {antifaz && (
          <g>
            <path d="M-150,-30 Q-80,-60 0,-36 Q80,-60 150,-30 L150,30 Q80,46 0,24 Q-80,46 -150,30 Z" fill="#14121c" {...P} strokeWidth={5} />
            <path d="M150,-10 Q200,-30 220,10" fill="none" stroke="#14121c" strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
        <Ojitos y={-4} sep={56} r={30} tipo={ojos} mira={mira} piel={antifaz ? '#14121c' : c} />
        <circle cx={-100} cy={50} r={22} fill="#ff9a8a" opacity={0.5 * (1 - nueva * 0.6)} />
        <circle cx={100} cy={50} r={22} fill="#ff9a8a" opacity={0.5 * (1 - nueva * 0.6)} />
        {silba ? (
          <g>
            <circle cx={30} cy={74} r={16} fill="#7a2030" {...P} strokeWidth={5} />
            {[0, 1].map((k) => {
              const p = (f / 30 + k * 0.5) % 1;
              return <g key={k} transform={`translate(${80 + p * 140},${40 - p * 160})`} opacity={1 - p}>
                <circle r={16} fill="#fff" {...P} strokeWidth={4} />
                <rect x={10} y={-56} width={8} height={56} fill={INK} />
              </g>;
            })}
          </g>
        ) : <Boquita y={74} tipo={boca} w={28} />}
      </g>
    );
  };

/** Sol con cara */
const Sol: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT; boca?: BocaT }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'grande' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 20) * 4})`}>
      <circle r={190} fill="#ffd23f" opacity={0.25} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d="M-18,-118 L0,-170 L18,-118 Z" fill="#ffb300" {...P} strokeWidth={5} transform={`rotate(${i * 30 + f * 0.8})`} />
      ))}
      <circle r={110} fill="#ffd23f" {...P} />
      <ellipse cx={-40} cy={-50} rx={30} ry={16} fill="#fff6b0" opacity={0.8} />
      <Ojitos y={-10} sep={38} r={22} tipo={ojos} piel="#ffd23f" />
      <Boquita y={46} tipo={boca} w={26} />
    </g>
  );
};

/** Tierra con cara; estira = abultamiento por marea (0-1) */
const Tierra: React.FC<{ x: number; y: number; s?: number; estira?: number; cara?: boolean; ojos?: OjosT; boca?: BocaT; children?: React.ReactNode }> =
  ({ x, y, s = 1, estira = 0, cara = true, ojos = 'normal', boca = 'sonrisa', children }) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {estira > 0 && <ellipse rx={200 + estira * 90} ry={200 - estira * 20} fill="#5ab0ff" opacity={0.45} stroke="#9ad0ff" strokeWidth={5} />}
      <circle r={200} fill="#3f8fe0" {...P} />
      <path d="M-150,-90 Q-110,-150 -40,-130 Q0,-90 -40,-40 Q-90,0 -130,-20 Q-170,-50 -150,-90 Z" fill="#5fc46a" {...P} strokeWidth={5} />
      <path d="M40,-40 Q100,-80 150,-30 Q170,40 120,90 Q90,140 40,120 Q60,60 20,30 Q10,-10 40,-40 Z" fill="#5fc46a" {...P} strokeWidth={5} />
      <path d="M-120,80 Q-80,60 -60,100 Q-70,150 -110,140 Z" fill="#5fc46a" {...P} strokeWidth={5} />
      <ellipse cx={-80} cy={-140} rx={50} ry={18} fill="#fff" opacity={0.35} transform="rotate(-30,-80,-140)" />
      {cara && <><Ojitos y={-10} sep={48} r={26} tipo={ojos} piel="#3f8fe0" /><Boquita y={60} tipo={boca} w={24} /></>}
      {children}
    </g>
  );

/** Celular que ilumina la cara (on 0-1) */
const Celular: React.FC<{ x: number; y: number; s?: number; on?: number; r?: number }> = ({ x, y, s = 1, on = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 L-260,-260 L260,-260 Z" fill="#9ad8ff" opacity={0.18 * on} />
    <rect x={-50} y={-90} width={100} height={180} rx={16} fill="#2a2a3a" {...P} />
    <rect x={-40} y={-76} width={80} height={140} rx={8} fill={mix('#14121c', '#9ad8ff', on)} />
    {on > 0.5 && [0, 1, 2].map((k) => <rect key={k} x={-30} y={-64 + k * 34} width={60} height={22} rx={6} fill="#fff" opacity={0.7} />)}
  </g>
);

/** Mono tití caricatura */
const Mono: React.FC<{ x: number; y: number; s?: number; ojos?: OjosT }> = ({ x, y, s = 1, ojos = 'sueño' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 12) * 5})`}>
      <path d="M60,60 Q170,80 150,-20 Q130,-90 90,-50" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M60,60 Q170,80 150,-20 Q130,-90 90,-50" fill="none" stroke="#c8703a" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={0} cy={70} rx={80} ry={70} fill="#c8703a" {...P} />
      {[-1, 1].map((k) => <circle key={k} cx={k * 92} cy={-30} r={30} fill="#c8703a" {...P} />)}
      <circle cx={0} cy={-20} r={90} fill="#c8703a" {...P} />
      <ellipse cx={0} cy={0} rx={62} ry={56} fill="#f0c8a0" {...P} strokeWidth={4} />
      <Ojitos y={-10} sep={26} r={16} tipo={ojos} piel="#f0c8a0" />
      <Boquita y={30} tipo={ojos === 'sueño' ? 'bostezo' : 'sonrisa'} w={12} />
    </g>
  );
};

/** Alfiler de mapa */
const Pin: React.FC<{ x: number; y: number; c: string; o?: number }> = ({ x, y, c, o = 1 }) => (
  <g transform={`translate(${x},${y - (1 - o) * 80})`} opacity={o}>
    <path d="M0,0 C-40,-50 -40,-100 0,-110 C40,-100 40,-50 0,0 Z" fill={c} {...P} />
    <circle cx={0} cy={-72} r={16} fill="#fff" {...P} strokeWidth={4} />
  </g>
);

/** Estrellas parpadeando */
const Estrellas: React.FC<{ n?: number; y1?: number }> = ({ n = 40, y1 = 1500 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, i) => {
    const x = -300 + rnd(i) * 1700, y = 380 + rnd(i + 50) * (y1 - 380);
    const r = 3 + rnd(i + 9) * 6;
    return <circle key={i} cx={x} cy={y} r={r} fill="#fff6d0" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />;
  })}</g>;
};

/** Techos de la ciudad de noche con ventanas encendidas */
const Techos: React.FC<{ y?: number }> = ({ y = 1350 }) => (
  <g>
    {[[-300, 260, 200, '#2a2240'], [-60, 340, 300, '#33284a'], [260, 220, 180, '#2a2240'], [460, 300, 360, '#3a2c52'], [740, 260, 240, '#2a2240'], [980, 400, 300, '#33284a']].map(([x, w, h, c], i) => (
      <g key={i}>
        <rect x={x as number} y={y - (h as number)} width={w as number} height={(h as number) + 800} fill={c as string} {...P} />
        <path d={`M${(x as number) - 20},${y - (h as number)} L${(x as number) + (w as number) / 2},${y - (h as number) - 90} L${(x as number) + (w as number) + 20},${y - (h as number)} Z`} fill="#4a2a3a" {...P} />
        {[0, 1].map((r) => [0, 1, 2].map((k) => (
          <rect key={r + '-' + k} x={(x as number) + 30 + k * ((w as number) - 80) / 2} y={y - (h as number) + 50 + r * 110} width={46} height={60} rx={6}
            fill={rnd(i * 7 + r * 3 + k) > 0.45 ? '#ffd36a' : '#1c1830'} stroke={INK} strokeWidth={4} />
        )))}
      </g>
    ))}
    <rect x={-400} y={y + 200} width={1880} height={800} fill="#1c1628" />
  </g>
);

const Espacio: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#0b0e1e" opacity={0.5} />
    <Estrellas n={70} y1={2000} />
    {children}
  </g>
);

const cama = (sofi: React.ReactNode, encima?: React.ReactNode, barbudo?: React.ReactNode) => (
  <CamaPareja hora={2.4} cobija="#4a5aa8" personas={<>{barbudo}{sofi}</>} encima={encima} />
);
const sofiCama = (cab: object, x = 700, brazos?: { i?: object; d?: object }) => (
  <Persona r={SOFI_PIJAMA} x={x} y={1090} s={0.8} cabeza={cab} brazoI={(brazos?.i as typeof camaI) ?? camaI} brazoD={(brazos?.d as typeof camaD) ?? camaD} />
);
const barbudoDormido = <Barbudo x={360} y={1110} s={0.78} inclina={-12} cabeza={{ dormido: true, boca: 'bostezo', cejas: 'normal' }} brazoI={{ e: [-230, 220], m: [-150, 300] }} brazoD={{ e: [230, 220], m: [150, 300] }} />;

// =============== planos ===============
const P1: React.FC = () => { // La Luna podría retrasar tu hora de dormir.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 87], [640, 600])} cy={ip(f, [0, 25, 87], [960, 1020, 1000])} s={ip(f, [0, 25, 87], [1.7, 1.2, 1.25])}>
        {cama(sofiCama({ boca: 'o', cejas: 'arriba', mira: [0.6, -0.8], parpado: 0 }, 560),
          <g>
            <Luna x={820} y={720} s={0.62 * pop(f, 6)} ojos="feliz" boca="sonrisa" mira={[-1, 0.5]} brazo={[-260, 40]} />
            <Reloj x={420} y={700} r={90} hora={11 + lin(f, [10, 87], [0, 0.9])} cara ojos="normal" />
          </g>)}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y lo raro es que pasa hasta en luna nueva, cuando ni se ve.
  const f = useCurrentFrame();
  const nueva = ip(f, [20, 60], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 122], [1.0, 1.15])}>
        <Estrellas n={50} y1={1300} />
        <Luna x={ip(f, [0, 122], [380, 700])} y={800} s={0.95} nueva={nueva} antifaz={nueva > 0.6} ojos={nueva > 0.6 ? 'normal' : 'feliz'} mira={[1, 0]} boca={nueva > 0.6 ? 'plana' : 'sonrisa'} />
        <Techos y={1420} />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un estudio reciente revisó más de doce mil noches de sueño
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [20, 85], [0, 12597]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 112], [1080, 1020])} s={ip(f, [0, 112], [1.05, 1.15])}>
        <Laboratorio>
          <Persona r={LUPE} x={300} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.4] }}
            brazoD={{ e: [220, 60], m: [330, -60], mano: 'señala', rot: 40 }} brazoI={abajoI} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${640 + (i % 3) * 140},${1180 + Math.floor(i / 3) * 140})`} opacity={pop(f, 10 + i * 8)}>
              <rect x={-55} y={-45} width={110} height={90} rx={12} fill="#2a3a66" {...P} strokeWidth={5} />
              <circle cx={10} cy={-5} r={22} fill="#fff2c0" {...P} strokeWidth={4} /><circle cx={22} cy={-12} r={18} fill="#2a3a66" />
            </g>
          ))}
        </Laboratorio>
      </Cam>
      {f > 18 && <Cifra x={540} y={740} texto={n.toLocaleString('en-US').replace(',', ' ')} s={0.55 * pop(f, 18)} />}
    </Stage>
  );
};

const P4: React.FC = () => { // en Seattle, en comunidades indígenas de Argentina y hasta en monos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 133], [1080, 1120])} s={ip(f, [0, 133], [1.0, 1.1])}>
        <Espacio>
          <Tierra x={540} y={1080} s={1.55} cara={false} />
          <Pin x={400} y={880} c="#e8303a" o={pop(f, 2)} />
          <Pin x={500} y={1300} c="#ffd23f" o={pop(f, 66)} />
          <g opacity={pop(f, 98)}><Mono x={790} y={1260} s={0.75 * pop(f, 98)} ojos="sueño" /></g>
          <Luna x={880} y={720} s={0.35} ojos="feliz" mira={[-1, 1]} />
        </Espacio>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Cada quince días, el Sol, la Tierra y la Luna se alinean
  const f = useCurrentFrame();
  const al = ip(f, [40, 100], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 114], [1.05, 0.95])}>
        <Espacio>
          <Sol x={120} y={1100} s={1.1} ojos="feliz" />
          <Tierra x={560} y={1100} s={0.6} ojos="normal" boca="o" />
          <g opacity={0.6 * al}><line x1={120} y1={1100} x2={920} y2={1100} stroke="#fff6c8" strokeWidth={6} strokeDasharray="20 20" /></g>
          <Luna x={920} y={1100 - (1 - al) * 380} s={0.42} ojos="feliz" mira={[-1, 0]} />
        </Espacio>
      </Cam>
      {f < 75 && <Cifra x={540} y={720} texto="15" s={0.8 * pop(f, 4)} o={lin(f, [60, 75], [1, 0])} />}
    </Stage>
  );
};

const P6: React.FC = () => { // y la gravedad jala más fuerte:
  const f = useCurrentFrame();
  const jala = 0.5 + 0.5 * Math.sin(f / 5);
  const [sx, sy] = shake(f, 3);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1100 + sy} s={ip(f, [0, 68], [1.1, 1.25])}>
        <Espacio>
          <Tierra x={330} y={1100} s={0.85} estira={0.3 + jala * 0.5} ojos="susto" boca="o" />
          <path d={`M${330 + 0.85 * 290},1100 Q600,${1120 + jala * 20} ${800 - jala * 20},1110`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d={`M${330 + 0.85 * 290},1100 Q600,${1120 + jala * 20} ${800 - jala * 20},1110`} fill="none" stroke="#e8b060" strokeWidth={10} strokeLinecap="round" strokeDasharray="18 12" />
          <Luna x={880 + jala * 20} y={1040} s={0.5} ojos="enojo" boca="grande" brazo={[-160, 140]} />
        </Espacio>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // son las mareas vivas.
  const f = useCurrentFrame();
  const sube = ip(f, [0, 40], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 50], [1.2, 1.05])}>
        <Playa horizonte={1180}>
          <Luna x={760} y={700} s={0.45} ojos="feliz" boca="grande" />
          {[0, 1, 2].map((k) => {
            const yy = 1500 - sube * 180 + k * 110;
            return (
              <path key={k} d={`M-400,${yy} ${Array.from({ length: 12 }).map((_, i) => `Q${-340 + i * 160},${yy - 60 + Math.sin(f / 6 + i + k) * 20} ${-260 + i * 160},${yy}`).join(' ')} L1480,${yy + 900} L-400,${yy + 900} Z`}
                fill={['#3f8fe0', '#2f78c8', '#2464aa'][k]} {...P} />
            );
          })}
        </Playa>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y justo esas noches,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 64], [1100, 1060])} s={ip(f, [0, 64], [1.1, 1.25])}>
        {cama(sofiCama({ boca: 'plana', cejas: 'cansado', mira: [0, -1] }),
          <g><Luna x={230} y={640} s={0.4} ojos="feliz" mira={[1, 1]} /><Zzz x={300} y={880} s={0.8} /></g>, barbudoDormido)}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // la gente se dormía de veinte a treinta minutos más tarde.
  const f = useCurrentFrame();
  const h = 11 + lin(f, [0, 97], [0, 0.5]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 97], [1.25, 1.05])}>
        <Recamara hora={2.4} tono={0.2}>
          <Reloj x={540} y={1060} r={230} hora={h} cara ojos="sueño" />
          <Luna x={880} y={1350} s={0.3} ojos="feliz" mira={[-1, -1]} />
        </Recamara>
      </Cam>
      {f > 18 && <Cifra x={540} y={680} texto="+20-30" s={0.5 * pop(f, 18)} />}
    </Stage>
  );
};

const P10: React.FC = () => { // No era la luz: con luna nueva pasaba igual.
  const f = useCurrentFrame();
  const nueva = ip(f, [20, 45], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={600} cy={ip(f, [0, 87], [1000, 1060])} s={ip(f, [0, 87], [1.25, 1.15])}>
        {cama(sofiCama({ boca: 'plana', cejas: 'cansado', mira: [0.6, -1] }),
          <g>
            <path d="M780,560 L420,1240 L1100,1240 Z" fill="#fff6c8" opacity={0.18 * (1 - nueva)} />
            <Luna x={800} y={640} s={0.45} nueva={nueva} antifaz={nueva > 0.6} ojos="normal" mira={[-1, 1]} boca="plana" />
          </g>, barbudoDormido)}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Ojo: los autores no prueban que la gravedad sea la causa;
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 118], [520, 580])} cy={1040} s={ip(f, [0, 20, 118], [1.35, 1.1, 1.15])}>
        <Aula piso={1540} pizarron={
          <g>
            <Tierra x={330} y={780} s={0.45} ojos="normal" boca="o" />
            <Luna x={720} y={780} s={0.42} ojos="normal" boca="plana" />
            <text x={525} y={830} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={180} fill="#fff" opacity={pop(f, 40)}>?</text>
          </g>
        }>
          <Persona r={LUPE} x={800} y={1500} s={0.8} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [-0.6, -0.4] }}
            brazoI={{ e: [-220, 40], m: [-200, -180], mano: 'señala', rot: -20 }} brazoD={abajoD} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // quizá sea otra cosa que sube y baja con las mareas.
  const f = useCurrentFrame();
  const ola = Math.sin(f / 10) * 60;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 98], [1.0, 1.1])}>
        <Playa horizonte={1180}>
          <path d={`M-400,${1400 + ola} ${Array.from({ length: 12 }).map((_, i) => `Q${-340 + i * 160},${1340 + ola + Math.sin(f / 6 + i) * 20} ${-260 + i * 160},${1400 + ola}`).join(' ')} L1480,2300 L-400,2300 Z`} fill="#2f78c8" {...P} />
          {[[300, '#ffd23f'], [760, '#7ed957']].map(([x, c], i) => (
            <g key={i} transform={`translate(${x},${1150 + ola * 0.9 + i * 30})`}>
              {i === 0 ? <g transform="scale(0.9)"><Rayo /></g> : (
                <g>
                  <path d="M-70,60 L-70,-10 A70,70 0 0 1 70,-10 L70,60 L30,60 L30,-10 A30,30 0 0 0 -30,-10 L-30,60 Z" fill="#e8303a" {...P} />
                  <rect x={-70} y={40} width={40} height={24} fill="#d8dce8" {...P} strokeWidth={4} />
                  <rect x={30} y={40} width={40} height={24} fill="#d8dce8" {...P} strokeWidth={4} />
                  <Ojitos y={-30} sep={22} r={12} tipo="normal" piel="#e8303a" />
                </g>
              )}
            </g>
          ))}
          <Lupa x={300 + Math.sin(f / 14) * 220 + 230} y={1000 + ola * 0.5} s={1.2} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Así que si no te puedes dormir, échale la culpa a la Luna…
  const f = useCurrentFrame();
  const culpa = f > 60;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 112], [600, 640])} cy={ip(f, [0, 112], [1060, 1000])} s={ip(f, [0, 112], [1.1, 1.3])}>
        {cama(sofiCama({ boca: culpa ? 'plana' : 'ondulada', cejas: culpa ? 'enojo' : 'cansado', mira: [0.8, -1] }, 700,
          culpa ? { d: { e: [230, 20], m: [300, -200], mano: 'señala', rot: -30 } } : undefined),
          <Luna x={830} y={640} s={0.45} ojos="normal" mira={culpa ? [-1, -1] : [-1, 1]} silba={culpa} />, barbudoDormido)}
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // pero apaga el celular.
  const f = useCurrentFrame();
  const on = f < 22 ? 1 : 0;
  const guino = f > 50;
  const hx = 700 + (-40) * 0.8, hy = 1090 + 80 * 0.8;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 100], [700, 690])} cy={ip(f, [0, 100], [1000, 940])} s={ip(f, [0, 100], [1.35, 1.6])}>
        {cama(sofiCama({ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: guino ? [0, 0] : [-0.3, 0.8] }, 700,
          { i: { e: [-200, 200], m: [-40, 80] }, d: guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : camaD }),
          <g>
            <Celular x={hx} y={hy - 30} s={0.55} on={on} r={-10} />
            <Luna x={930} y={620} s={0.35} ojos="feliz" boca="grande" mira={[-1, 1]} />
          </g>, barbudoDormido)}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [87, P2, 'fundido'], [209, P3, 'barrido'], [321, P4, 'zoom'], [454, P5, 'iris'], [568, P6, 'zoom'], [636, P7, 'destello'],
  [686, P8, 'barrido'], [750, P9, 'zoom'], [847, P10, 'fundido'], [934, P11, 'barrido'], [1052, P12, 'iris'], [1150, P13, 'empuje'], [1262, P14, 'destello'],
];
const CLAVES = ['Luna', 'nueva', 'doce', 'monos', 'alinean', 'gravedad', 'mareas', 'treinta', 'luz', 'prueban', 'otra', 'culpa', 'celular'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
