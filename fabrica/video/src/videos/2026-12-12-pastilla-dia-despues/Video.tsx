/**
 * La pastilla que todos conocen y casi nadie entiende (2026-12-12, guion y pedido del usuario) — 46,6 s + remate
 * Protagonista: Vale. Secundarias: la Dra. Lupe y El Godín (cameo del «plan de todos los viernes»).
 * Fuentes: OMS (hoja informativa y precalificación), FIGO, revisiones en PubMed (ver fuentes.md).
 * Nada explícito: la pastilla es un personaje redondo con ojitos, el óvulo vive en una casita, las infecciones son
 * bacterias caricatura y el condón aparece solo como un escudo con un sobrecito cerrado.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Bacteria, Cifra, Hormona } from '../../lib/Utileria';
import { Consultorio, TejidoCuerpo, Sala, Playa, LucesNavidad } from '../../lib/Invierno';
import { Utero } from '../../lib/Intimo';
import { Reloj } from '../../lib/Escenarios';
import { CalendarioPared } from '../../lib/Lugares';
import { RuedaCiclo } from '../../lib/Mujeres';
import { Parque } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1454;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista, LUPE = REPARTO.doctora, GODIN = REPARTO.oficinista;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
type Ojos = 'normal' | 'feliz' | 'susto' | 'cerrados' | 'enojo';

// ---------- utilería propia ----------
/** La pastilla del día después: tableta redonda con ojitos, bracitos y piernitas */
const PastillaDD: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'plana' | 'grande' | 'triste';
  brazos?: [number, number]; corre?: number; gorro?: string; sudor?: number }> =
  ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', brazos = [30, -30], corre = 0, gorro, sudor = 0 }) => {
    const f = useCurrentFrame();
    const paso = Math.sin(f / 3) * 30 * corre;
    return (
      <g transform={`translate(${x},${y + (corre ? -Math.abs(Math.sin(f / 3)) * 16 : Math.sin(f / 8) * 5)}) rotate(${r}) scale(${s})`}>
        {/* piernas */}
        {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 40},80 L${sg * 46 + (sg < 0 ? paso : -paso)},150`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
        {[-1, 1].map((sg) => <ellipse key={'z' + sg} cx={sg * 46 + (sg < 0 ? paso : -paso) + sg * 8} cy={154} rx={22} ry={12} fill="#ff5aa0" stroke={INK} strokeWidth={4} />)}
        {/* brazos */}
        {[-1, 1].map((sg, i) => <path key={'b' + sg} d={`M${sg * 100},10 L${sg * 150},${10 + brazos[i]}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
        {[-1, 1].map((sg, i) => <circle key={'m' + sg} cx={sg * 156} cy={10 + brazos[i]} r={16} fill="#fff" stroke={INK} strokeWidth={4} />)}
        {/* tableta */}
        <ellipse cx={0} cy={24} rx={110} ry={74} fill="#d8e4f0" {...P} />
        <ellipse cx={0} cy={0} rx={110} ry={74} fill="#fff" {...P} />
        <path d="M-80,-20 Q0,-60 80,-20" fill="none" stroke="#7ed957" strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={-50} cy={-36} rx={30} ry={10} fill="#fff" opacity={0.9} />
        {[-28, 28].map((ex) => (
          <g key={ex}>
            {ojos === 'feliz' ? <path d={`M${ex - 12},8 Q${ex},-6 ${ex + 12},8`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
              : ojos === 'cerrados' ? <path d={`M${ex - 12},4 L${ex + 12},4`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
                : <g><circle cx={ex} cy={4} r={ojos === 'susto' ? 15 : 13} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={ex} cy={6} r={ojos === 'susto' ? 5 : 7} fill={INK} /><circle cx={ex - 3} cy={2} r={2.5} fill="#fff" /></g>}
            {ojos === 'enojo' && <path d={`M${ex - 14},${-14 + (ex < 0 ? -4 : 4)} L${ex + 14},${-14 + (ex < 0 ? 4 : -4)}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />}
          </g>
        ))}
        {[-56, 56].map((cx) => <ellipse key={cx} cx={cx} cy={28} rx={14} ry={8} fill="#ff9ab0" opacity={0.7} />)}
        {boca === 'sonrisa' && <path d="M-16,28 Q0,42 16,28" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
        {boca === 'grande' && <path d="M-20,24 Q0,56 20,24 Z" fill="#7a2030" stroke={INK} strokeWidth={4} />}
        {boca === 'o' && <ellipse cx={0} cy={34} rx={9} ry={12} fill="#7a2030" stroke={INK} strokeWidth={4} />}
        {boca === 'plana' && <path d="M-14,34 L14,34" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
        {boca === 'triste' && <path d="M-16,40 Q0,28 16,40" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
        {gorro && <g><path d="M-70,-56 Q0,-120 70,-56 Z" fill={gorro} {...P} strokeWidth={5} /><rect x={-80} y={-62} width={160} height={16} rx={8} fill={gorro} stroke={INK} strokeWidth={4} /></g>}
        {sudor > 0 && <path transform={`translate(96,${-50 + ((f * 1.5) % 30)})`} d="M0,-14 Q10,0 10,6 A10,10 0 0 1 -10,6 Q-10,0 0,-14 Z" fill="#9ad8f0" stroke={INK} strokeWidth={3} opacity={sudor} />}
      </g>
    );
  };

/** Óvulo: círculo con corona de células y carita */
const Ovulo: React.FC<{ x: number; y: number; s?: number; ojos?: 'feliz' | 'normal' | 'sueño'; gorro?: boolean }> = ({ x, y, s = 1, ojos = 'feliz', gorro }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + Math.sin(f / 15) * 0.02)})`}>
      {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 168} cy={Math.sin(a) * 168} r={22} fill="#ffe0b8" stroke={INK} strokeWidth={4} />; })}
      <circle r={160} fill="#ffd9b0" {...P} />
      <circle r={118} fill="#ffc890" opacity={0.55} />
      {ojos === 'feliz' && [-40, 40].map((ex) => <path key={ex} d={`M${ex - 18},-10 Q${ex},-30 ${ex + 18},-10`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
      {ojos === 'sueño' && [-40, 40].map((ex) => <path key={ex} d={`M${ex - 18},-14 Q${ex},-2 ${ex + 18},-14`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
      {ojos === 'normal' && [-40, 40].map((ex) => <circle key={ex} cx={ex} cy={-14} r={12} fill={INK} />)}
      <path d="M-26,30 Q0,50 26,30" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {gorro && <g transform="rotate(-15)"><path d="M-110,-110 Q0,-200 110,-110 Q60,-260 130,-280" fill="#8a7ae0" {...P} strokeWidth={5} /><circle cx={130} cy={-280} r={22} fill="#fff" {...P} strokeWidth={4} /></g>}
    </g>
  );
};

/** Casita con puerta que se cierra */
const Casita: React.FC<{ x: number; y: number; s?: number; cierra?: number; children?: React.ReactNode }> = ({ x, y, s = 1, cierra = 0, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-300,-120 L0,-360 L300,-120 Z" fill="#e8453a" {...P} />
    <rect x={-260} y={-130} width={520} height={400} fill="#ffe8b8" {...P} />
    <rect x={-150} y={-60} width={300} height={330} rx={20} fill="#5a3a5a" {...P} />
    <g>{children}</g>
    <g transform={`translate(-150,0) scale(${Math.max(0.02, cierra)},1)`}>
      <rect x={0} y={-60} width={300} height={330} rx={20} fill="#a8663a" {...P} />
      <circle cx={260} cy={120} r={14} fill="#ffd23f" stroke={INK} strokeWidth={4} />
    </g>
    <rect x={180} y={-90} width={60} height={60} fill="#bfe3f5" stroke={INK} strokeWidth={5} />
  </g>
);

/** Señal de alto con mano (sin texto) */
const Alto: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-8} y={0} width={16} height={180} fill="#8a8aa0" stroke={INK} strokeWidth={4} />
    <path d="M-40,-96 L40,-96 L96,-40 L96,40 L40,96 L-40,96 L-96,40 L-96,-40 Z" fill="#ff3a4a" {...P} />
    <path d="M-24,40 L-24,-30 M-8,40 L-8,-50 M8,40 L8,-50 M24,40 L24,-34 M-24,40 Q-40,20 -48,0" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
  </g>
);

/** Barra de fuerza */
const Barra: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-260} y={-40} width={520} height={80} rx={40} fill="#2a2a3a" {...P} />
    <rect x={-250} y={-30} width={500 * v} height={60} rx={30} fill={v > 0.6 ? '#7ed957' : v > 0.3 ? '#ffd23f' : '#ff5a4a'} />
    <path d="M-280,0 L-320,-40 L-300,0 L-340,40 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />
  </g>
);

/** Cubito de hielo con carita que se derrite */
const Hielo: React.FC<{ x: number; y: number; s?: number; d?: number }> = ({ x, y, s = 1, d = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={120 + d * 140} ry={20 + d * 16} fill="#9ad8f0" opacity={0.8} stroke={INK} strokeWidth={4} />
    <g transform={`scale(${1 - d * 0.5},${1 - d * 0.7})`}>
      <path d="M-100,0 L-100,-180 Q-100,-200 -80,-200 L80,-200 Q100,-200 100,-180 L100,0 Z" fill="#cfeeff" {...P} />
      <path d="M-70,-170 L-20,-170" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      {[-30, 30].map((ex) => <circle key={ex} cx={ex} cy={-110} r={10} fill={INK} />)}
      <path d={d > 0.4 ? 'M-20,-60 Q0,-76 20,-60' : 'M-20,-70 Q0,-54 20,-70'} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  </g>
);

/** Escudo con sobrecito cerrado (el condón, sin mostrarlo) */
const Escudo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={210} fill="#6ec8ff" opacity={0.18} />
    <path d="M0,-170 L150,-110 Q150,80 0,180 Q-150,80 -150,-110 Z" fill="#3f7fe0" {...P} />
    <path d="M0,-140 L120,-92 Q120,60 0,146 Z" fill="#2f5ab0" />
    <rect x={-70} y={-70} width={140} height={140} rx={14} fill="#c8ccd8" stroke={INK} strokeWidth={5} />
    <path d="M-70,-50 l10,-10 l10,10 l10,-10 l10,10 l10,-10 l10,10 l10,-10 l10,10 l10,-10 l10,10 l10,-10 l10,10 l10,-10" fill="none" stroke={INK} strokeWidth={3} />
    <circle cx={0} cy={6} r={40} fill="none" stroke="#9aa0b0" strokeWidth={8} />
  </g>
);

/** Extintor en vitrina */
const Extintor: React.FC<{ x: number; y: number; s?: number; vidrio?: number }> = ({ x, y, s = 1, vidrio = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-200} y={-330} width={400} height={600} rx={20} fill="#c8c8d0" {...P} />
    <rect x={-170} y={-300} width={340} height={540} rx={10} fill="#3a3a48" />
    <rect x={-80} y={-170} width={160} height={380} rx={60} fill="#e8453a" {...P} />
    <rect x={-50} y={-240} width={60} height={80} fill="#3a3a48" {...P} strokeWidth={5} />
    <path d="M10,-220 L110,-250 L120,-220 L40,-200" fill="#3a3a48" stroke={INK} strokeWidth={5} />
    <path d="M-40,-200 Q-140,-150 -110,40" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <rect x={-60} y={-40} width={120} height={90} rx={10} fill="#fff6a0" stroke={INK} strokeWidth={4} />
    <g transform="translate(0,6) scale(0.35)"><ellipse rx={110} ry={74} fill="#fff" {...P} /><path d="M-40,10 Q0,40 40,10" fill="none" stroke={INK} strokeWidth={8} /></g>
    <rect x={-170} y={-300} width={340} height={540} rx={10} fill="#bfe3f5" opacity={0.25 * vidrio} />
    <path d="M-150,-280 L-60,-280 L-160,-120 Z" fill="#fff" opacity={0.3 * vidrio} />
  </g>
);

const Bocadillo: React.FC<{ x: number; y: number; s?: number; c?: string; signo?: string }> = ({ x, y, s = 1, c = '#fff', signo }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-100,-60 Q-100,-90 -70,-90 L70,-90 Q100,-90 100,-60 L100,20 Q100,50 70,50 L-20,50 L-50,90 L-46,50 L-70,50 Q-100,50 -100,20 Z" fill={c} {...P} />
    {signo ? <text x={0} y={10} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill={INK}>{signo}</text>
      : [-40, 0, 40].map((dx) => <circle key={dx} cx={dx} cy={-20} r={12} fill={INK} />)}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // La pastilla del día después no hace lo que tú crees, y casi nadie lo sabe.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 20, 154], [560, 540, 540])} cy={ip(f, [0, 20, 154], [1060, 1080, 1060])} s={ip(f, [0, 20, 154], [1.7, 1.05, 1.12])}>
        <Sala piso={1600}>
          <PastillaDD x={560} y={1000} s={1.3 * pop(f, 0)} ojos="feliz" boca="grande" brazos={[-60, 20]} />
          <Persona r={VALE} x={300} y={1360} s={0.7} cabeza={{ boca: f > 60 ? 'o' : 'sonrisa', cejas: 'arriba', mira: [1, -0.6] }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={GODIN} x={810} y={1370} s={0.68} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, -0.6] }} brazoI={abajoI} brazoD={abajoD} />
          {f > 70 && [0, 1, 2].map((i) => <text key={i} x={380 + i * 160} y={800 - i * 30} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110 * pop(f, 70 + i * 6)} fill="#ffd23f" stroke={INK} strokeWidth={6}>?</text>)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Primero: no interrumpe un embarazo ya iniciado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 108], [1080, 1060])} s={ip(f, [0, 108], [1.05, 1.15])}>
        <Consultorio piso={1600}>
          <Utero x={330} y={1160} s={0.85} ojos="feliz" boca="sonrisa" />
          <PastillaDD x={760} y={1220} s={0.85} ojos="normal" boca="plana" brazos={[-80, -80]} />
          {f > 40 && <path d="M520,1060 L620,1160 M620,1060 L520,1160" stroke="#ff3a4a" strokeWidth={22} strokeLinecap="round" opacity={pop(f, 40)} />}
        </Consultorio>
      </Cam>
      <Cifra x={540} y={720} texto="1" s={0.8 * pop(f, 0)} />
    </Stage>
  );
};

const P3: React.FC = () => { // Lo que hace es retrasar la ovulación, como decirle al óvulo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 113], [520, 560])} cy={1100} s={ip(f, [0, 113], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.3}>
          <Ovulo x={360} y={1120} s={0.95} ojos="normal" />
          <PastillaDD x={800} y={1200} s={0.75} ojos="enojo" boca="plana" brazos={[-90, 20]} />
          <Alto x={800} y={850} s={0.9 * pop(f, 30)} />
          {/* reloj que retrasa */}
          <g transform={`translate(360,780) rotate(${-f * 4})`} opacity={pop(f, 60)}><path d="M0,-70 A70,70 0 1 1 -66,-24" fill="none" stroke="#ffd23f" strokeWidth={12} strokeLinecap="round" /><path d="M-90,-36 L-66,-24 L-50,-50 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // hoy no sales, quédate en casa.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 62], [1100, 1060])} s={ip(f, [0, 62], [1.0, 1.15])}>
        <TejidoCuerpo tono={0}>
          <Casita x={540} y={1160} s={0.95} cierra={ip(f, [25, 45], [0, 1])}>
            <Ovulo x={0} y={110} s={0.55} ojos="sueño" gorro />
          </Casita>
          <PastillaDD x={860} y={1420} s={0.55} ojos="feliz" boca="sonrisa" brazos={[-70, 20]} gorro="#3f7fe0" />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Segundo: es una carrera contra el reloj.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 87], [500, 580])} cy={1100} s={ip(f, [0, 87], [1.05, 1.12])}>
        <Parque>
          <Reloj x={760} y={900} r={170} hora={3 + f / 20} />
          <PastillaDD x={lin(f, [0, 87], [200, 520])} y={1420} s={0.75} ojos="enojo" boca="grande" corre={1} brazos={[-30, 40]} sudor={1} />
        </Parque>
      </Cam>
      <Cifra x={540} y={720} texto="2" s={0.8 * pop(f, 0)} />
    </Stage>
  );
};

const P6: React.FC = () => { // Entre más pronto se tome, mejor funciona; cada día que pasa, pierde fuerza,
  const f = useCurrentFrame();
  const dia = Math.min(2, Math.floor(lin(f, [60, 140], [0, 2.99])));
  const v = ip(f, [60, 140], [1, 0.25]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 146], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          <PastillaDD x={540} y={1180} s={0.95} ojos={v > 0.5 ? 'feliz' : 'normal'} boca={v > 0.5 ? 'grande' : 'triste'} brazos={v > 0.5 ? [-100, -100] : [40, 40]} sudor={v < 0.5 ? 1 : 0} />
          <Barra x={540} y={850} v={v} />
        </Consultorio>
      </Cam>
      {f > 60 && <Cifra x={540} y={720} texto={`día ${dia + 1}`} s={0.55 * pop(f, 60)} />}
    </Stage>
  );
};

const P7: React.FC = () => { // como el hielo al sol.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 38], [1.15, 1.3])}>
        <Playa horizonte={1100}>
          <Hielo x={540} y={1450} s={1.1} d={lin(f, [0, 38], [0, 0.8])} />
        </Playa>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y tercero: no es un método para usar cada fin de semana,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 113], [1.05, 1.1])}>
        <Sala piso={1640}>
          <CalendarioPared x={540} y={1000} s={1.25} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${380 + (i % 2) * 320},${930 + Math.floor(i / 2) * 170})`} opacity={pop(f, 40 + i * 10)}>
              <ellipse rx={60} ry={40} fill="#fff" stroke={INK} strokeWidth={4} transform={`scale(${pop(f, 40 + i * 10)})`} />
              <path d="M-50,-40 L50,40 M50,-40 L-50,40" stroke="#ff3a4a" strokeWidth={14} strokeLinecap="round" opacity={f > 90 ? 1 : 0} />
            </g>
          ))}
          <Persona r={VALE} x={880} y={1440} s={0.6} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [-1, -0.4] }}
            brazoI={{ e: [-220, 40], m: [-260, -100], mano: 'señala', rot: -30 }} brazoD={abajoD} />
        </Sala>
      </Cam>
      <Cifra x={540} y={720} texto="3" s={0.8 * pop(f, 0)} />
    </Stage>
  );
};

const P9: React.FC = () => { // porque su carga hormonal es alta y puede desordenar tu ciclo ese mes,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 109], [1.0, 1.1])}>
        <TejidoCuerpo tono={0.5}>
          {Array.from({ length: 10 }).map((_, i) => (
            <Hormona key={i} x={240 + (i % 5) * 150 + Math.sin(f / 6 + i) * 10} y={1000 + Math.floor(i / 5) * 200 - pop(f, i * 4) * 40}
              s={0.9 * pop(f, i * 4)} c={['#ff9ab0', '#c8a0ff', '#ffd23f'][i % 3]} acc={i % 4 === 0 ? 'corona' : 'ninguno'} ojos={f > 60 ? 'susto' : 'feliz'} baila={1} seed={i} />
          ))}
          {f > 60 && <RuedaCiclo x={540} y={1540} s={0.6 * pop(f, 60)} dia={(f * 0.6) % 28} ojos="susto" />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // adelantando o atrasando tu periodo como si nada.
  const f = useCurrentFrame();
  const vaiven = Math.sin(f / 6) * 12;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 110], [1.05, 1.15])}>
        <Sala piso={1640}>
          <RuedaCiclo x={360} y={1060} s={0.9} dia={14 + vaiven} ojos="susto" />
          <Persona r={VALE} x={790} y={1380} s={0.72} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, -0.2] }} inclina={Math.sin(f / 6) * 6} brazoI={abajoI} brazoD={abajoD} />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(790,${980 - i * 10}) rotate(${f * 8 + i * 120})`} d="M60,0 q10,-14 20,0 q10,14 20,0" fill="none" stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Y ojo: tampoco protege contra infecciones, ese trabajo es solo del condón.
  const f = useCurrentFrame();
  const escudo = f > 66;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 146], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.2}>
          {Array.from({ length: 5 }).map((_, i) => {
            const x = escudo ? 980 + Math.sin(f / 5 + i) * 30 : lin(f, [10 + i * 6, 60 + i * 6], [1100, 300 + i * 60]);
            return <Bacteria key={i} x={x} y={880 + i * 140 + Math.sin(f / 4 + i) * 20} s={0.9} c={['#7ed957', '#ffb04a', '#c8a0ff'][i % 3]} ojos="enojo" boca="grande" seed={i} />;
          })}
          {!escudo && <PastillaDD x={420} y={1240} s={0.75} ojos="susto" boca="o" brazos={[-90, -90]} />}
          {escudo && <Escudo x={600} y={1180} s={1.3 * pop(f, 66)} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // En resumen: es el extintor de emergencias,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 85], [1120, 1080])} s={ip(f, [0, 85], [1.0, 1.15])}>
        <Consultorio piso={1640}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#ff3a4a" opacity={0.12 + 0.1 * Math.sin(f / 3)} />
          <Extintor x={540} y={1180} s={1.1 * pop(f, 0)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // no el plan de todos los viernes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 61], [1.05, 1.15])}>
        <Sala piso={1640}>
          <LucesNavidad x0={-100} y0={700} x1={1180} y1={720} n={14} />
          <Persona r={GODIN} x={330} y={1380} s={0.72} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [1, 0], sudor: 1 }}
            brazoI={abajoI} brazoD={{ e: [230, 120], m: [270, 40], mano: 'abierta' }} />
          <Persona r={VALE} x={790} y={1370} s={0.74} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [-1, 0] }}
            brazoI={{ e: [-230, 40], m: [-200, -160], mano: 'señala', rot: Math.sin(f / 2) * 15 }} brazoD={abajoD} />
          <PastillaDD x={560} y={1500} s={0.4} ojos="feliz" boca="sonrisa" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // ¿Lo sabías o te acabas de enterar?
  const f = useCurrentFrame();
  const guino = f > 35;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 35, 122], [1100, 1020, 1000])} s={ip(f, [0, 35, 122], [1.0, 1.25, 1.3])}>
        <Sala piso={1600}>
          <Persona r={VALE} x={540} y={1300} s={0.88} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
            brazoI={abajoI} brazoD={guino ? { e: [230, 60], m: [260, -60], mano: 'señala', rot: -10 } : abajoD} />
          <Bocadillo x={250} y={940} s={0.7 * pop(f, 10)} signo="?" />
          <Bocadillo x={840} y={920} s={0.6 * pop(f, 25)} c="#ffe27a" signo="!" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [154, P2, 'barrido'], [262, P3, 'zoom'], [375, P4, 'iris'], [437, P5, 'barrido'], [524, P6, 'destello'],
  [670, P7, 'fundido'], [708, P8, 'barrido'], [821, P9, 'zoom'], [930, P10, 'empuje'], [1040, P11, 'barrido'],
  [1186, P12, 'destello'], [1271, P13, 'barrido'], [1332, P14, 'zoom'],
];
const CLAVES = ['crees', 'embarazo', 'ovulación', 'casa', 'reloj', 'pronto', 'hielo', 'semana', 'hormonal', 'periodo', 'condón', 'extintor', 'viernes', 'enterar'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
