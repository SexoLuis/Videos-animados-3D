/**
 * Una de cada cinco personas nace sin este músculo: el piramidal (2026-12-12) — 45,8 s + remate
 * Protagonista: Vale. Secundaria: la Dra. Lupe; cameo de otras personas del reparto.
 * Estudio: Short y col., Journal of Anatomy (dic-2026, Universidad de Adelaida): con elastografía por ultrasonido, al contraerse
 * el piramidal la línea alba se pone >50 % más rígida. Preliminar. 1 de cada 5 nace sin él; diástasis en 6 de cada 10 embarazos.
 * Nada explícito: el abdomen es una lámina anatómica de músculos (sin piel ni genitales), con un pantalón que tapa debajo.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Cifra } from '../../lib/Utileria';
import { Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { Gimnasio, Laboratorio, Microscopio } from '../../lib/Lugares';
import { Aula } from '../../lib/Escenas2';
import { FilaMujeres } from '../../lib/Mujeres';
import tiempos from './tiempos.json';

export const TOTAL = 1427;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const ROJO = '#e8505b', ROJO_S = '#c23a48';

// ---------- utilería propia ----------
/** El piramidal: triangulito rojo con fibras y ojitos. */
const Piramide: React.FC<{ x: number; y: number; s?: number; aprieta?: number; ojos?: 'normal' | 'feliz' | 'triste' | 'esfuerzo'; casco?: boolean; r?: number; o?: number }> =
  ({ x, y, s = 1, aprieta = 0, ojos = 'normal', casco = false, r = 0, o = 1 }) => {
    const f = useCurrentFrame();
    const sx = 1 - aprieta * 0.18, sy = 1 + aprieta * 0.12;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * sx},${s * sy})`} opacity={o}>
        {aprieta > 0.3 && <circle cx={0} cy={10} r={110} fill="#ffd23f" opacity={0.25 * aprieta} />}
        <path d="M0,-90 L80,60 Q0,76 -80,60 Z" fill={ROJO} {...P} />
        <path d="M0,-90 L80,60 Q40,70 20,72 Z" fill={ROJO_S} />
        {[-40, -16, 8, 32].map((fx) => <path key={fx} d={`M${fx * 0.2},-70 L${fx},56`} stroke="#fff" strokeOpacity={0.45} strokeWidth={4} />)}
        {casco && <g><path d="M-44,-40 Q0,-110 44,-40 Z" fill="#ffd23f" {...P} strokeWidth={5} /><rect x={-54} y={-46} width={108} height={12} rx={6} fill="#ffd23f" stroke={INK} strokeWidth={4} /></g>}
        {ojos === 'feliz'
          ? [-18, 18].map((ex) => <path key={ex} d={`M${ex - 10},6 Q${ex},-6 ${ex + 10},6`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />)
          : ojos === 'esfuerzo'
            ? [-18, 18].map((ex, i) => <path key={ex} d={`M${ex - 10},${i ? -4 : 6} L${ex + 10},0 L${ex - 10},${i ? 6 : -4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" transform={i ? `scale(-1,1) translate(${-2 * ex},0)` : ''} />)
            : [-18, 18].map((ex) => (
              <g key={ex}><circle cx={ex} cy={0} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex + 2} cy={1 + (ojos === 'triste' ? 3 : 0)} r={6} fill={INK} /><circle cx={ex + 4} cy={-2} r={2} fill="#fff" /></g>
            ))}
        {ojos === 'triste'
          ? <path d="M-10,34 Q0,26 10,34" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          : <path d={`M-12,26 Q0,${ojos === 'esfuerzo' ? 30 : 40} 12,26`} fill={ojos === 'esfuerzo' ? '#fff' : 'none'} stroke={INK} strokeWidth={4} strokeLinecap="round" />}
        {aprieta > 0.5 && [0, 1].map((k) => <path key={k} d={`M${k ? 90 : -90},${-20 + Math.sin(f / 3) * 4} l${k ? 24 : -24},-10 M${k ? 92 : -92},${10} l${k ? 26 : -26},0`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}
      </g>
    );
  };

/** Lámina del abdomen (músculos): rectos en dos columnas, la costura central (línea alba) y el piramidal abajo. */
const Abdomen: React.FC<{ x: number; y: number; s?: number; piramidal?: number; aprieta?: number; firme?: number; separa?: number; panza?: number; brillo?: number; ombligo?: number }> =
  ({ x, y, s = 1, piramidal = 1, aprieta = 0, firme = 0, separa = 0, panza = 0, brillo = 0, ombligo = 0 }) => {
    const f = useCurrentFrame();
    const g = 14 + separa * 70; // medio ancho del hueco central
    const ond = (1 - firme) * 14;
    const w = 260 + panza * 70;
    const costura = Array.from({ length: 13 }).map((_, k) => `${(Math.sin(k * 1.6 + f / 6) * ond).toFixed(1)},${-420 + k * 66}`).join(' L');
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {/* contorno del torso */}
        <path d={`M${-w},-460 Q${-w - 40 - panza * 60},0 ${-w + 20},420 L${w - 20},420 Q${w + 40 + panza * 60},0 ${w},-460 Z`} fill="#f2c0a0" {...P} />
        <path d={`M${-w + 30},-430 Q${-w - 10 - panza * 60},0 ${-w + 40},400`} fill="none" stroke="#e0a080" strokeWidth={30} opacity={0.6} />
        {/* rectos del abdomen */}
        {[-1, 1].map((lado) => (
          <g key={lado}>
            {[0, 1, 2, 3].map((k) => {
              const x0 = lado < 0 ? -g - 170 - panza * 40 : g;
              return (
                <g key={k}>
                  <rect x={x0} y={-420 + k * 190} width={170 + panza * 40} height={176} rx={40} fill={ROJO} {...P} />
                  <rect x={x0 + 20} y={-404 + k * 190} width={50} height={40} rx={16} fill="#fff" opacity={0.25} />
                  {[0, 1, 2].map((q) => <line key={q} x1={x0 + 40 + q * 45} y1={-400 + k * 190} x2={x0 + 40 + q * 45} y2={-266 + k * 190} stroke="#fff" strokeOpacity={0.3} strokeWidth={5} />)}
                </g>
              );
            })}
          </g>
        ))}
        {/* línea alba */}
        <rect x={-g} y={-440} width={g * 2} height={820} fill="#f8f1e4" opacity={separa > 0 ? 0.9 : 0} />
        <path d={`M${costura}`} fill="none" stroke={firme > 0.5 ? '#fff6a0' : '#fff'} strokeWidth={14 + brillo * 10} strokeLinecap="round" />
        <path d={`M${costura}`} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="10 14" />
        {brillo > 0 && <path d={`M${costura}`} fill="none" stroke="#ffd23f" strokeWidth={50} opacity={0.25 * brillo} strokeLinecap="round" />}
        {/* ombligo */}
        <g opacity={1}>
          <ellipse cx={0} cy={-60} rx={18 + ombligo * 10} ry={24 + ombligo * 10} fill="#c87a5a" stroke={INK} strokeWidth={5} />
          {ombligo > 0 && <circle cx={0} cy={-60} r={60} fill="none" stroke="#ffd23f" strokeWidth={8} strokeDasharray="14 10" opacity={ombligo} />}
        </g>
        {/* piramidal o su hueco */}
        {piramidal > 0
          ? <Piramide x={0} y={290} s={0.95 * piramidal} aprieta={aprieta} ojos={aprieta > 0.5 ? 'esfuerzo' : 'feliz'} />
          : <path d="M0,200 L76,342 Q0,356 -76,342 Z" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 12" />}
        {/* pantalón que tapa abajo */}
        <path d={`M${-w - 30},380 L${w + 30},380 L${w + 40},620 L${-w - 40},620 Z`} fill="#3f5aa8" {...P} />
        <rect x={-w - 30} y={380} width={2 * w + 60} height={44} fill="#2e4488" stroke={INK} strokeWidth={5} />
        <rect x={-30} y={386} width={60} height={32} rx={6} fill="#ffd23f" stroke={INK} strokeWidth={4} />
      </g>
    );
  };

/** Monitor de ultrasonido con imagen gris en abanico */
const Monitor: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-20} y={180} width={40} height={180} fill="#5a5a6a" {...P} strokeWidth={5} />
      <rect x={-120} y={350} width={240} height={30} rx={10} fill="#5a5a6a" {...P} strokeWidth={5} />
      <rect x={-220} y={-170} width={440} height={360} rx={24} fill="#3a3a48" {...P} />
      <rect x={-195} y={-145} width={390} height={310} rx={10} fill="#0b0e1e" />
      <path d="M0,-130 L170,140 Q0,170 -170,140 Z" fill="#5a6070" opacity={0.6} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 260 * (0.3 + rnd(i + 3))} cy={-80 + rnd(i + 9) * 210} r={3 + rnd(i + 2) * 5} fill="#c8c8d0" opacity={0.3 + 0.3 * Math.sin(f / 4 + i)} />)}
      <g opacity={t}><path d="M0,30 L50,120 Q0,128 -50,120 Z" fill="#e8e8f0" opacity={0.85} /></g>
      <line x1={-170} y1={-130 + ((f * 4) % 270)} x2={170} y2={-130 + ((f * 4) % 270)} stroke="#7affd9" strokeWidth={3} opacity={0.5} />
    </g>
  );
};

/** Maceta con brote que crece */
const Brote: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M0,0 Q${-10},${-120 * t} 0,${-200 * t}`} fill="none" stroke="#3fa85a" strokeWidth={14} strokeLinecap="round" />
    <path d={`M0,${-120 * t} q-80,-40 -110,-10 q40,40 110,10 Z`} fill="#7ed957" {...P} strokeWidth={5} opacity={t > 0.3 ? 1 : 0} />
    <path d={`M0,${-190 * t} q80,-50 110,-20 q-40,45 -110,20 Z`} fill="#7ed957" {...P} strokeWidth={5} opacity={t > 0.6 ? 1 : 0} />
    <path d="M-90,0 L90,0 L70,140 L-70,140 Z" fill="#d0704a" {...P} />
    <rect x={-100} y={-20} width={200} height={34} rx={8} fill="#e08a5a" {...P} strokeWidth={5} />
  </g>
);

/** Insignia de triangulito sobre la panza de alguien */
const Insignia: React.FC<{ x: number; y: number; s?: number; tiene?: boolean; o?: number }> = ({ x, y, s = 1, tiene = true, o = 1 }) =>
  tiene ? <Piramide x={x} y={y} s={0.4 * s} ojos="feliz" o={o} /> : (
    <g transform={`translate(${x},${y}) scale(${0.4 * s})`} opacity={o}>
      <path d="M0,-90 L80,60 Q0,76 -80,60 Z" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="18 14" />
      <text x={0} y={40} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill="#fff">?</text>
    </g>
  );

const FILA5: Rasgos[] = [REPARTO.oficinista, REPARTO.pareja, REPARTO.abuelo, REPARTO.leo, VALE];

// =============== planos ===============
const P1: React.FC = () => { // Una de cada cinco personas nace sin este músculo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 25, 104], [880, 560, 540])} cy={ip(f, [0, 25, 104], [1300, 1120, 1100])} s={ip(f, [0, 25, 104], [2.2, 1.0, 1.05])}>
        <Gimnasio piso={1560}>
          {FILA5.map((r, i) => {
            const o = pop(f, i * 3);
            const yo = 1300 + (i % 2) * 30;
            return (
              <g key={i} opacity={o}>
                <Persona r={r} x={130 + i * 205} y={yo} s={0.46} cabeza={{ boca: i === 4 ? 'o' : 'sonrisa', cejas: i === 4 ? 'arriba' : 'normal', mira: i === 4 ? [-1, 0.6] : [0, 0] }}
                  brazoI={{ e: [-220, 200], m: [-190, 380] }} brazoD={{ e: [220, 200], m: [190, 380] }} />
                <Insignia x={130 + i * 205} y={yo + 160} s={1} tiene={i !== 4} o={pop(f, 20 + i * 4)} />
              </g>
            );
          })}
        </Gimnasio>
      </Cam>
      {f > 50 && <Cifra x={540} y={720} texto="1 de 5" s={0.6 * pop(f, 50)} />}
    </Stage>
  );
};

const P2: React.FC = () => { // Se llama piramidal, y durante siglos lo creímos inútil.
  const f = useCurrentFrame();
  const triste = f > 60;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 132], [1080, 1040])} s={ip(f, [0, 132], [1.05, 1.15])}>
        <Aula piso={1560} pizarron={
          <g>
            <path d="M540,640 L700,920 L380,920 Z" fill="none" stroke="#fff" strokeWidth={10} />
            <path d="M540,640 L540,920 M380,920 L700,920" stroke="#fff" strokeWidth={5} strokeDasharray="12 10" />
          </g>
        }>
          {/* polvo y telarañas: lo olvidamos siglos */}
          <path d="M60,560 Q160,600 140,700 M60,560 Q120,640 60,740 M60,620 Q100,640 110,620" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={4} />
          <Piramide x={380} y={1360} s={1.3 * pop(f, 5)} ojos={triste ? 'triste' : 'normal'} />
          {triste && Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={300 + rnd(i) * 160} cy={1200 + ((f * 2 + i * 40) % 200)} r={6} fill="#c8b8a0" opacity={0.6} />)}
          <Persona r={LUPE} x={820} y={1400} s={0.8} cabeza={{ boca: triste ? 'triste' : 'sonrisa', cejas: triste ? 'preocupado' : 'arriba', mira: [-1, 0.3] }}
            brazoI={{ e: [-220, 60], m: [-310, 0], mano: 'abierta' }} brazoD={abajoD} />
          {/* reloj de arena */}
          <g transform={`translate(160,1420) rotate(${f > 30 ? Math.min(180, (f - 30) * 6) : 0})`}>
            <path d="M-50,-80 L50,-80 L0,0 L50,80 L-50,80 L0,0 Z" fill="#cfe8ff" {...P} strokeWidth={5} />
            <path d="M-30,-60 L30,-60 L0,-10 Z" fill="#ffd23f" />
            <rect x={-60} y={-96} width={120} height={18} rx={6} fill="#a8663a" stroke={INK} strokeWidth={4} />
            <rect x={-60} y={78} width={120} height={18} rx={6} fill="#a8663a" stroke={INK} strokeWidth={4} />
          </g>
        </Aula>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo raro es que es más común en las mujeres.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 96], [560, 520])} cy={1100} s={ip(f, [0, 96], [1.15, 1.05])}>
        <Gimnasio piso={1600}>
          <FilaMujeres x0={170} y={1330} dx={245} s={0.5} f0={0} n={4} mira={[0, -0.4]} boca="grande" />
          {[0, 1, 2, 3].map((i) => <Insignia key={i} x={170 + i * 245} y={1330 + (i % 2) * 30 + 165} s={1.05} o={pop(f, 25 + i * 6)} />)}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Es un triangulito chiquito, abajo del ombligo, pegado a la costura central del abdomen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 60, 100, 165], [1000, 1000, 1080, 1230, 1100])} s={ip(f, [0, 30, 60, 100, 165], [1.0, 1.0, 1.25, 1.5, 1.0])}>
        <TejidoCuerpo tono={0.2}>
          <Abdomen x={540} y={1120} s={0.95} ombligo={ip(f, [45, 60, 90, 100], [0, 1, 1, 0])} brillo={ip(f, [100, 125], [0, 1])} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Un estudio nuevo de la Universidad de Adelaida lo midió con ultrasonido.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 135], [520, 560])} cy={1080} s={ip(f, [0, 135], [1.0, 1.1])}>
        <Consultorio piso={1600}>
          <Monitor x={280} y={1060} s={0.85} t={ip(f, [50, 80], [0, 1])} />
          <Persona r={LUPE} x={820} y={1380} s={0.76} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.3] }}
            brazoI={{ e: [-220, 60], m: [-320, -40], mano: 'señala' }} brazoD={abajoD} />
          {/* sonda */}
          <g transform={`translate(${560 + Math.sin(f / 8) * 30},1460) rotate(-20)`}>
            <rect x={-26} y={-110} width={52} height={130} rx={20} fill="#e8e8f0" {...P} strokeWidth={5} />
            <path d="M-34,20 L34,20 L24,60 L-24,60 Z" fill="#7ab8d8" {...P} strokeWidth={5} />
            <path d="M0,-110 Q-60,-200 -160,-260" fill="none" stroke={INK} strokeWidth={10} />
          </g>
          {[0, 1, 2].map((k) => <path key={k} d={`M${470 + k * 0},${1560 + k * 30} q90,-30 180,0`} fill="none" stroke="#7affd9" strokeWidth={5} opacity={0.4 + 0.4 * Math.sin(f / 4 - k)} />)}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Cuando el piramidal se contrae, esa costura se pone más de un cincuenta por ciento más firme.
  const f = useCurrentFrame();
  const a = ip(f, [20, 50], [0, 1]);
  const [sx, sy] = shake(f, f > 40 && f < 60 ? 5 : 0);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={ip(f, [0, 30, 177], [1260, 1180, 1100]) + sy} s={ip(f, [0, 30, 177], [1.4, 1.1, 1.0])}>
        <TejidoCuerpo tono={0.6}>
          <Abdomen x={540} y={1120} s={0.95} aprieta={a} firme={a} brillo={a} />
        </TejidoCuerpo>
      </Cam>
      {f > 75 && <Cifra x={540} y={720} texto="+50%" s={0.75 * pop(f, 75)} />}
    </Stage>
  );
};

const P7: React.FC = () => { // Funciona como un tensor que aprieta la faja de tu abdomen.
  const f = useCurrentFrame();
  const tira = Math.abs(Math.sin(f / 9));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 112], [540, 560])} cy={ip(f, [0, 112], [1100, 1150])} s={ip(f, [0, 112], [1.0, 1.15])}>
        <Gimnasio piso={1600}>
          <Persona r={VALE} x={540} y={1180} s={0.85} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0.6] }}
            brazoI={{ e: [-240, 80], m: [-150, -60], mano: 'puño' }} brazoD={{ e: [240, 80], m: [150, -60], mano: 'puño' }} />
          {/* faja con agujetas */}
          <g transform={`translate(540,${1180 + 0.85 * 300})`}>
            <rect x={-150 + tira * 12} y={-60} width={300 - tira * 24} height={130} rx={20} fill="#ff9ab0" {...P} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-20 + tira * 4},${-40 + k * 30} L${20 - tira * 4},${-25 + k * 30} M${20 - tira * 4},${-40 + k * 30} L${-20 + tira * 4},${-25 + k * 30}`} stroke="#fff" strokeWidth={6} />)}
            <path d={`M0,70 Q-40,${150 + tira * 20} -120,${200 + tira * 10}`} fill="none" stroke="#fff" strokeWidth={6} />
            <path d={`M0,70 Q40,${150 + tira * 20} 120,${200 + tira * 10}`} fill="none" stroke="#fff" strokeWidth={6} />
          </g>
          <Piramide x={540 - 150 - tira * 10} y={1700} s={0.8 * pop(f, 6)} aprieta={tira} ojos="esfuerzo" r={-10} />
          <Piramide x={540 + 150 + tira * 10} y={1700} s={0.8 * pop(f, 10)} aprieta={tira} ojos="esfuerzo" r={10} />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Los investigadores sospechan que ayuda en el embarazo,
  const f = useCurrentFrame();
  const pz = ip(f, [10, 70], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 85], [0.95, 1.05])}>
        <TejidoCuerpo tono={0.1}>
          <Abdomen x={540} y={1120} s={0.9} panza={pz} separa={pz * 0.6} aprieta={0.6 * Math.abs(Math.sin(f / 8))} firme={0.5} />
          {f > 50 && [0, 1, 2].map((i) => <path key={i} transform={`translate(${300 + i * 240},${720 + Math.sin(f / 8 + i) * 12}) scale(${0.9 * pop(f, 50 + i * 5)})`} d="M0,12 C-30,-18 -50,8 0,40 C50,8 30,-18 0,12 Z" fill="#ff7aa0" stroke={INK} strokeWidth={4} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // cuando seis de cada diez mujeres tienen separación abdominal.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 116], [1120, 1080])} s={ip(f, [0, 116], [1.0, 1.08])}>
        <Consultorio piso={1640}>
          {Array.from({ length: 10 }).map((_, i) => {
            const fila = Math.floor(i / 5), col = i % 5;
            const on = i < 6 && f > 30 + i * 6;
            return (
              <g key={i} transform={`translate(${160 + col * 190},${1040 + fila * 300}) scale(${pop(f, i * 3)})`}>
                <circle cx={0} cy={-70} r={46} fill={on ? '#ff9ab0' : '#8a8aa0'} {...P} strokeWidth={5} />
                <path d="M-70,90 Q-70,-20 0,-20 Q70,-20 70,90 Z" fill={on ? '#ff5a7a' : '#6a6a80'} {...P} strokeWidth={5} />
                {on && <path d="M-6,-10 L-6,80 M6,-10 L6,80" stroke="#fff" strokeWidth={5} />}
              </g>
            );
          })}
        </Consultorio>
      </Cam>
      {f > 60 && <Cifra x={540} y={720} texto="6 de 10" s={0.6 * pop(f, 60)} />}
    </Stage>
  );
};

const P10: React.FC = () => { // Todavía es preliminar, pero promete.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 77], [520, 560])} cy={1100} s={ip(f, [0, 77], [1.08, 1.15])}>
        <Laboratorio>
          <Microscopio x={260} y={1150} s={0.8} />
          <Brote x={540} y={1300} s={0.9} t={ip(f, [25, 65], [0.05, 1])} />
          <Persona r={LUPE} x={840} y={1390} s={0.76} cabeza={{ boca: f > 40 ? 'sonrisa' : 'plana', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-220, 40], m: [-200, -170], mano: 'señala', rot: -10 }} brazoD={abajoD} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que, si tienes el tuyo, no es inútil:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 25, 96], [980, 1080, 1100])} s={ip(f, [0, 25, 96], [1.6, 1.1, 1.15])}>
        <Gimnasio piso={1600}>
          <Persona r={VALE} x={540} y={1220} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.8] }}
            brazoI={abajoI} brazoD={{ e: [180, 260], m: [40, 330], mano: 'señala', rot: 40 }} />
          <Piramide x={540} y={1530} s={0.75 * pop(f, 30)} ojos="feliz" />
          {f > 30 && Array.from({ length: 6 }).map((_, i) => <path key={i} transform={`translate(${540 + Math.cos(i) * 170},${1500 + Math.sin(i) * 110}) scale(${0.5 + 0.3 * Math.abs(Math.sin(f / 5 + i))})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#fff6a0" stroke={INK} strokeWidth={4} />)}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // es tu cinturón de seguridad de fábrica.
  const f = useCurrentFrame();
  const clic = ip(f, [10, 35], [0, 1]);
  const guino = f > 50;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 50, 130], [540, 540, 540])} cy={ip(f, [0, 50, 130], [1100, 1020, 1000])} s={ip(f, [0, 50, 130], [1.0, 1.25, 1.3])}>
        <Gimnasio piso={1600}>
          <Persona r={VALE} x={540} y={1260} s={0.88} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'puño', rot: -30 } : abajoD} />
          {/* cinturón de seguridad diagonal */}
          <path d={`M${380},${1210} L${380 + 330 * clic},${1210 + 300 * clic}`} stroke="#3a3a48" strokeWidth={46} strokeLinecap="round" />
          <path d={`M${380},${1210} L${380 + 330 * clic},${1210 + 300 * clic}`} stroke="#5a5a6a" strokeWidth={30} strokeLinecap="round" />
          {clic > 0.95 && <g transform="translate(710,1510)"><rect x={-40} y={-26} width={80} height={52} rx={10} fill="#c8c8d0" {...P} strokeWidth={5} /><rect x={-20} y={-10} width={40} height={20} rx={4} fill="#ff3a4a" /></g>}
          <Piramide x={270} y={1440} s={0.6 * pop(f, 20)} ojos="feliz" casco />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [104, P2, 'barrido'], [236, P3, 'destello'], [332, P4, 'zoom'], [497, P5, 'barrido'], [632, P6, 'zoom'],
  [810, P7, 'empuje'], [922, P8, 'iris'], [1008, P9, 'barrido'], [1124, P10, 'fundido'], [1201, P11, 'zoom'], [1297, P12, 'destello'],
];
const CLAVES = ['cinco', 'inútil', 'mujeres', 'costura', 'ultrasonido', 'cincuenta', 'tensor', 'embarazo', 'separación', 'preliminar', 'tuyo', 'cinturón'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
