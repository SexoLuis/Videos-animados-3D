/**
 * Tu mamografía también puede ver tu corazón (2026-12-12) — 46,2 s + remate
 * Protagonista: Tere (nueva, 48 años). Secundaria: la Dra. Lupe; cameo de otras mujeres del reparto.
 * Estudio: Mount Sinai (RSNA, dic-2026): 277 mujeres con calcificación arterial mamaria; la carta explicativa llevó a 2,5 veces
 * más consultas y 11 vs 1 casos nuevos de enfermedad coronaria. Preliminar. La AHA aclara que no tener calcio no significa riesgo bajo.
 * Nada explícito: la mamografía es una máquina y la radiografía una mancha gris abstracta con arterias. Pedido del 12-dic: más detalle.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Cerebro, Ojitos } from '../../lib/Cuerpo';
import { Cifra, Corazones } from '../../lib/Utileria';
import { TejidoCuerpo, Consultorio, Sala } from '../../lib/Invierno';
import { Aula, Lupa } from '../../lib/Escenas2';
import { TERE, TERE_BATA, Mamografo, Radiografia, Carta, Hospital, Lazo, Arteria, CorazonX, FilaMujeres } from '../../lib/Mujeres';
import tiempos from './tiempos.json';

export const TOTAL = 1439;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };

/** Cortina de consultorio (para esconder corazones) */
const Cortina: React.FC<{ x: number; y: number; abre?: number; c?: string }> = ({ x, y, abre = 0, c = '#6ec8ff' }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-20} y={-20} width={300} height={16} rx={6} fill="#8a90a8" {...P} strokeWidth={4} />
    <path d={`M0,0 ${Array.from({ length: 6 }).map((_, i) => `Q${(i + 0.5) * 40 * (1 - abre * 0.7)},30 ${(i + 1) * 40 * (1 - abre * 0.7)},0`).join(' ')} L${240 * (1 - abre * 0.7)},420 L0,420 Z`} fill={c} {...P} />
  </g>
);

/** Cielo nocturno con estrellas */
const Cielo: React.FC = () => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={420 + rnd(i + 40) * 700} r={3 + rnd(i + 7) * 5} fill="#fff6d0" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />)}</g>;
};

// =============== planos ===============
const P1: React.FC = () => { // Tu mamografía también puede ver tu corazón.
  const f = useCurrentFrame();
  const brillo = ip(f, [5, 30], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 30, 91], [260, 480, 500])} cy={ip(f, [0, 30, 91], [800, 1000, 990])} s={ip(f, [0, 30, 91], [2.0, 1.15, 1.2])}>
        <Consultorio piso={1560}>
          <Mamografo x={500} y={1540} s={0.95} brillo={brillo} corazon={pop(f, 35)} />
          <Persona r={TERE_BATA} x={780} y={1300} s={0.8} cabeza={{ boca: f > 35 ? 'o' : 'sonrisa', cejas: 'arriba', mira: [-1, -0.4] }} brazoI={abajoI} brazoD={abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que casi nunca te lo dicen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 94], [1.1, 1.2])}>
        <Sala piso={1560}>
          <Persona r={TERE} x={400} y={1340} s={0.88} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0.4] }}
            brazoI={abajoI} brazoD={{ e: [230, 120], m: [300, 60], mano: 'abierta' }} />
          <Carta x={400 + 300 * 0.88 + 60} y={1340 + 60 * 0.88 - 90} s={0.7} abre={ip(f, [10, 40], [0, 1])} check r={-8} />
          <g transform={`translate(850,${1480 - pop(f, 50) * 90})`}>
            <CorazonX x={0} y={0} s={0.4} ojos="susto" boca="o" />
          </g>
          <rect x={700} y={1430} width={340} height={160} rx={20} fill="#8a4a6a" {...P} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // En la imagen, a veces aparecen puntitos blancos en las arterias del pecho:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 133], [540, 560])} cy={ip(f, [0, 133], [1060, 1000])} s={ip(f, [0, 133], [1.0, 1.2])}>
        <Consultorio piso={1600}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#0b0e1e" opacity={0.55} />
          <Radiografia x={540} y={1040} s={1.15} puntos={lin(f, [30, 110], [0, 1])} />
          <Lupa x={lin(f, [40, 133], [380, 700])} y={1000 + Math.sin(f / 8) * 40} s={1.0} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // es calcio pegado a sus paredes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 71], [1.3, 1.1])}>
        <TejidoCuerpo tono={0.4}>
          <Arteria y={1100} w={360} vel={0.6} seed={1} calcio={ip(f, [5, 50], [0, 1])} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Se llama calcificación arterial mamaria,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 89], [1040, 1000])} s={ip(f, [0, 89], [1.05, 1.15])}>
        <Aula piso={1560} pizarron={
          <g>
            <path d="M160,900 C300,760 420,820 560,700 S800,640 920,620" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
            <path d="M420,820 C480,880 560,900 640,960" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
            {[[240, 830], [360, 790], [470, 760], [600, 690], [720, 660], [520, 880]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={14 * pop(f, 10 + i * 6)} fill="#fff" stroke="#ffd23f" strokeWidth={4} />
            ))}
          </g>
        }>
          <Persona r={LUPE} x={820} y={1520} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.6, -0.8] }}
            brazoI={{ e: [-220, 40], m: [-200, -180], mano: 'señala', rot: -20 }} brazoD={abajoD} />
          <Persona r={TERE} x={240} y={1540} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, -0.8] }} brazoI={abajoI} brazoD={abajoD} />
        </Aula>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y se ha relacionado con más riesgo de infarto y de derrame.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, f > 50 ? 4 : 0);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={1100 + sy} s={ip(f, [0, 108], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.7}>
          <g opacity={pop(f, 30)}><CorazonX x={320} y={1150} s={0.75 * pop(f, 30)} bpm={140} ojos="susto" boca="o" sirena /></g>
          <g transform={`translate(780,1130) scale(${0.65 * pop(f, 75)})`} opacity={pop(f, 75)}>
            <Cerebro ojos="susto" boca="o" />
          </g>
          {f > 75 && <g transform="translate(780,880)"><path d="M0,-50 L50,40 L-50,40 Z" fill="#ffd23f" {...P} strokeWidth={5} /><rect x={-5} y={-22} width={10} height={36} fill={INK} /><circle cx={0} cy={26} r={6} fill={INK} /></g>}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // En un estudio del hospital Mount Sinai,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 67], [1180, 1100])} s={ip(f, [0, 67], [1.15, 1.0])}>
        <Cielo />
        <Hospital x={540} y={1500} s={1.05} />
        <rect x={-400} y={1500} width={1880} height={900} fill="#2a2a3a" {...P} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-300 + i * 400} y={1600} width={200} height={20} fill="#ffd23f" />)}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // doscientas setenta y siete mujeres con esos puntitos recibieron una carta.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [0, 60], [0, 277]));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 137], [1.0, 1.06])}>
        <Sala piso={1640}>
          <FilaMujeres x0={140} y={1260} dx={200} s={0.5} f0={4} mira={[0, -0.8]} boca="o" />
          {[0, 1, 2, 3, 4].map((i) => {
            const t = lin(f, [70 + i * 6, 100 + i * 6], [0, 1]);
            return t > 0 ? <Carta key={i} x={140 + i * 200} y={560 + t * 420} s={0.32} r={Math.sin(f / 6 + i) * 15} /> : null;
          })}
        </Sala>
      </Cam>
      <Cifra x={540} y={720} texto={String(n)} s={0.65 * pop(f, 2)} />
    </Stage>
  );
};

const P9: React.FC = () => { // A la mitad les explicaron qué significaban.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 86], [1.05, 1.12])}>
        <rect x={-400} y={-300} width={940} height={2600} fill="#3a6a6a" />
        <rect x={540} y={-300} width={940} height={2600} fill="#4a4a5a" />
        <rect x={530} y={-300} width={20} height={2600} fill="#fff" {...P} strokeWidth={4} />
        <Carta x={270} y={1000} s={0.9} abre={ip(f, [10, 40], [0, 1])} corazon />
        <Carta x={810} y={1000} s={0.9} abre={ip(f, [10, 40], [0, 1])} />
        <Persona r={TERE} x={270} y={1480} s={0.55} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -1] }} brazoI={abajoI} brazoD={abajoD} />
        <Persona r={{ ...REPARTO.pareja, color: '#f0b040', colorS: '#d09020' }} x={810} y={1480} s={0.55} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0, -1] }} brazoI={abajoI} brazoD={abajoD} />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Ellas fueron al médico dos veces y media más,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 83], [600, 520])} cy={1080} s={ip(f, [0, 83], [1.1, 1.0])}>
        <Consultorio piso={1600}>
          {/* puerta del consultorio */}
          <rect x={820} y={820} width={260} height={780} fill="#8a5a3a" {...P} />
          <circle cx={850} cy={1220} r={16} fill="#ffd23f" {...P} strokeWidth={4} />
          <g transform="translate(950,760)"><rect x={-40} y={-40} width={80} height={80} rx={10} fill="#ff3a4a" {...P} strokeWidth={4} /><rect x={-10} y={-26} width={20} height={52} fill="#fff" /><rect x={-26} y={-10} width={52} height={20} fill="#fff" /></g>
          <FilaMujeres x0={120} y={1300} dx={150} s={0.46} f0={0} mira={[1, 0]} />
        </Consultorio>
      </Cam>
      {f > 20 && <Cifra x={540} y={720} texto="×2.5" s={0.65 * pop(f, 20)} />}
    </Stage>
  );
};

const P11: React.FC = () => { // y les encontraron once casos de enfermedad del corazón escondida.
  const f = useCurrentFrame();
  const abre = ip(f, [60, 90], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 122], [1080, 1040])} s={ip(f, [0, 122], [1.05, 1.15])}>
        <Consultorio piso={1600}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <g transform={`translate(${170 + i * 260},1180)`}>
                <CorazonX x={60} y={0} s={0.32} ojos={abre > 0.5 ? 'susto' : 'normal'} boca="o" />
              </g>
              <Cortina x={110 + i * 260} y={960} abre={abre} c={['#6ec8ff', '#ff9ab0', '#a8e06a'][i]} />
            </g>
          ))}
          <Persona r={LUPE} x={880} y={1340} s={0.8} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-220, 60], m: [-320, -20], mano: 'abierta' }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
      {f > 30 && <Cifra x={540} y={720} texto="11" s={0.8 * pop(f, 30)} />}
    </Stage>
  );
};

const P12: React.FC = () => { // Ojo: el estudio es preliminar, y no tener puntitos no garantiza nada.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 20, 148], [960, 1060, 1060])} s={ip(f, [0, 20, 148], [1.35, 1.05, 1.12])}>
        <Consultorio piso={1600}>
          <Radiografia x={380} y={1000} s={0.6} sinPuntos />
          <g transform="translate(380,1000)" opacity={pop(f, 80)}>
            <CorazonX x={0} y={0} s={0.3 * pop(f, 80)} ojos="normal" boca="plana" />
            <text x={110} y={-30} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={120} fill="#fff" stroke={INK} strokeWidth={6}>?</text>
          </g>
          <Persona r={LUPE} x={820} y={1340} s={0.82} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [-1, -0.3] }}
            brazoI={{ e: [-220, 40], m: [-200, -170], mano: 'señala', rot: 10 }} brazoD={abajoD} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Así que en tu próxima mamografía, pregunta también por tu corazón:
  const f = useCurrentFrame();
  const pregunta = f > 60;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 120], [520, 600])} cy={1060} s={ip(f, [0, 120], [1.0, 1.12])}>
        <Consultorio piso={1560}>
          <Mamografo x={240} y={1540} s={0.75} brillo={0.6} corazon={pop(f, 70)} />
          <Persona r={TERE_BATA} x={560} y={1320} s={0.82} cabeza={{ boca: pregunta ? 'sonrisa' : 'plana', cejas: 'arriba', mira: [1, 0] }}
            brazoI={abajoI} brazoD={pregunta ? { e: [220, 40], m: [200, -170], mano: 'abierta' } : abajoD} />
          <Persona r={LUPE} x={880} y={1330} s={0.8} cabeza={{ boca: pregunta ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          {pregunta && <CorazonX x={720} y={880} s={0.35 * pop(f, 70)} ojos="feliz" boca="grande" />}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // es un dos por uno.
  const f = useCurrentFrame();
  const guino = f > 40;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 40, 90], [540, 520, 520])} cy={ip(f, [0, 40, 90], [1060, 990, 980])} s={ip(f, [0, 40, 90], [1.05, 1.32, 1.38])}>
        <Sala piso={1560}>
          <Persona r={TERE} x={520} y={1340} s={0.9} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : abajoD} />
          <Lazo x={230} y={1080 + Math.sin(f / 6) * 10} s={0.55 * pop(f, 4)} />
          <CorazonX x={820} y={1080} s={0.32 * pop(f, 10)} ojos="feliz" boca="grande" />
          <Corazones x={820} y={980} n={4} o={lin(f, [20, 40], [0, 1])} />
        </Sala>
      </Cam>
      {f > 8 && <Cifra x={540} y={720} texto="2×1" s={0.7 * pop(f, 8)} />}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [91, P2, 'barrido'], [185, P3, 'iris'], [318, P4, 'zoom'], [389, P5, 'barrido'], [478, P6, 'destello'], [586, P7, 'fundido'],
  [653, P8, 'empuje'], [790, P9, 'barrido'], [876, P10, 'zoom'], [959, P11, 'iris'], [1081, P12, 'barrido'], [1229, P13, 'zoom'], [1349, P14, 'destello'],
];
const CLAVES = ['corazón', 'nunca', 'puntitos', 'calcio', 'mamaria', 'Sinai', 'carta', 'mitad', 'médico', 'once', 'preliminar', 'pregunta', 'dos'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
